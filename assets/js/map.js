// Community resource map (tender T-20260481 §3.3), Living Well version. Leaflet + OpenStreetMap
// tiles, no API key. Pins and list stay in sync; if the map cannot load, the list still works.
import { boot, t, tx, esc, icon } from './app.js?v=living-well-brief-31';
import { PLACES, CATEGORIES, DISTRICTS } from './tender.js?v=living-well-brief-31';
import { drawPins } from './shared/pins.js?v=living-well-brief-31';

const urlCat = new URLSearchParams(location.search).get('cat');
const state = { q: '', cat: CATEGORIES.includes(urlCat) ? urlCat : 'all', district: 'all', view: 'both', selected: null };
let map = null;
let markers = {};
let layer = null;
let popupFor = null;
let shown = [];
const number = (p) => PLACES.indexOf(p) + 1;

function matches(p) {
  const q = state.q.trim().toLocaleLowerCase();
  const text = ['en', 'hant', 'hans'].map((l) => `${p.name[l]} ${p.desc[l]} ${p.services[l]} ${DISTRICTS[p.district][l]}`).join(' ').toLocaleLowerCase();
  return (!q || text.includes(q)) && (state.cat === 'all' || p.cat === state.cat) && (state.district === 'all' || p.district === state.district);
}

function card(p) {
  return `<li><article class="place-card${state.selected === p.id ? ' is-selected' : ''}" id="card-${p.id}" data-place="${p.id}">
    <span class="place-card__num" aria-hidden="true">${number(p)}</span>
    <div class="place-card__body">
      <p class="card__kicker"><span class="tag">${esc(t(`cat.${p.cat}`))}</span><span>${esc(tx(DISTRICTS[p.district]))}</span></p>
      <h2 class="place-card__title">${esc(tx(p.name))}</h2>
      <p class="place-card__address">${icon('map-pin')}<span>${esc(tx(p.address))}</span></p>
      <div class="place-card__actions">
        ${map ? `<button type="button" class="btn btn--secondary" data-show="${p.id}">${icon('map-pin')}${esc(t('map.showOnMap'))}</button>` : ''}
        <a class="btn btn--primary" href="place.html?id=${p.id}">${esc(t('map.details'))}<span class="sr-only">: ${esc(tx(p.name))}</span>${icon('arrow-right', 'icon--end')}</a>
      </div>
    </div>
  </article></li>`;
}

function select(id, { pan = false, scroll = false } = {}) {
  state.selected = id;
  document.querySelectorAll('.place-card').forEach((c) => c.classList.toggle('is-selected', c.dataset.place === id));
  Object.entries(markers).forEach(([key, m]) => m.getElement()?.classList.toggle('is-selected', key === id));
  const p = PLACES.find((x) => x.id === id);
  if (map && p && pan) { popupFor = id; map.setView([p.lat, p.lng], Math.max(map.getZoom(), 16)); redraw(); }
  if (scroll) document.getElementById(`card-${id}`)?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function update() {
  const list = PLACES.filter(matches);
  document.getElementById('place-count').textContent = t('map.count', { n: list.length });
  document.getElementById('place-list').innerHTML = list.length ? list.map(card).join('') : `<li class="empty-note">${esc(t('map.none'))}</li>`;
  if (!map) return;
  shown = list;
  if (list.length) map.fitBounds(list.map((p) => [p.lat, p.lng]), { padding: [40, 40], maxZoom: 14 });
  redraw();
  if (state.selected && !list.some((p) => p.id === state.selected)) state.selected = null;
  select(state.selected);
}

function initMap() {
  map?.remove();
  map = null;
  markers = {};
  const box = document.getElementById('resource-map');
  if (!window.L) { box.innerHTML = `<p class="map-fallback">${icon('warning-circle')}${esc(t('map.unavailable'))}</p>`; return; }
  map = L.map(box, { scrollWheelZoom: false });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
  layer = L.layerGroup().addTo(map);
  map.on('zoomend', redraw);
}

// Pins that would overlap are grouped (shared/pins.js); every pin is 44px.
function redraw() {
  if (!map) return;
  markers = drawPins(map, layer, shown, {
    pinClass: 'lw-pin', number, label: (p) => tx(p.name),
    groupLabel: (n) => t('map.group', { n }),
    onPick: (p) => select(p.id, { scroll: true }),
  });
  Object.entries(markers).forEach(([id, m]) => {
    const p = PLACES.find((x) => x.id === id);
    m.bindPopup(`<strong>${esc(tx(p.name))}</strong><br>${esc(t(`cat.${p.cat}`))}<br><a href="place.html?id=${p.id}">${esc(t('map.details'))}</a>`);
    m.getElement()?.classList.toggle('is-selected', id === state.selected);
  });
  if (popupFor && markers[popupFor]) { markers[popupFor].openPopup(); popupFor = null; }
}

function render() {
  document.title = `${t('map.title')} | MHAP`;
  const opts = (all, items) => `<option value="all">${esc(all)}</option>${items.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}`;
  document.getElementById('page').innerHTML = `
    <nav class="breadcrumb" aria-label="${esc(t('ui.breadcrumb'))}"><ol>
      <li><a href="v1.html">${esc(t('nav.home'))}</a></li>
      <li><a href="v1.html#resources">${esc(t('nav.resources'))}</a></li>
      <li><span aria-current="page">${esc(t('map.title'))}</span></li></ol></nav>
    <header class="page-intro map-intro">
      <h1>${esc(t('map.title'))}</h1>
      <p>${esc(t('map.intro'))}</p>
    </header>
    <form class="map-filters" id="map-form" role="search">
      <div class="map-field map-field--search"><label for="place-q">${esc(t('map.search'))}</label><input class="input" type="search" id="place-q" value="${esc(state.q)}" autocomplete="off"></div>
      <div class="map-field"><label for="place-cat">${esc(t('map.type'))}</label><div class="select-wrap"><select class="input" id="place-cat">${opts(t('map.allTypes'), CATEGORIES.map((c) => [c, t(`cat.${c}`)]))}</select></div></div>
      <div class="map-field"><label for="place-district">${esc(t('map.district'))}</label><div class="select-wrap"><select class="input" id="place-district">${opts(t('map.allDistricts'), Object.keys(DISTRICTS).map((d) => [d, tx(DISTRICTS[d])]))}</select></div></div>
      <button type="reset" class="btn btn--secondary map-clear">${esc(t('map.clear'))}</button>
    </form>
    <div class="map-toolbar">
      <p class="results-status" id="place-count" aria-live="polite"></p>
      <div class="filter-group" role="group" aria-label="${esc(t('map.view'))}">
        <button type="button" class="filter-btn" data-view="both" aria-pressed="${state.view === 'both'}">${esc(t('map.viewBoth'))}</button>
        <button type="button" class="filter-btn" data-view="list" aria-pressed="${state.view === 'list'}">${esc(t('map.viewList'))}</button>
      </div>
    </div>
    <div class="map-layout${state.view === 'list' ? ' is-list-only' : ''}">
      <ol class="place-list" id="place-list"></ol>
      <div class="map-frame"><div id="resource-map" role="region" aria-label="${esc(t('map.region'))}"></div></div>
    </div>
    <p class="map-note">${icon('info')}<span>${esc(t('map.sample'))}</span></p>`;
  document.getElementById('place-cat').value = state.cat;
  document.getElementById('place-district').value = state.district;
  initMap();
  update();
  if (focusPlace) { select(focusPlace, { pan: true, scroll: true }); focusPlace = null; }
}
// map.html?place=<id> (from a place page's "View on map") opens with that place selected.
let focusPlace = new URLSearchParams(location.search).get('place');

boot({ page: 'map', section: 'map', render });

document.addEventListener('input', (e) => { if (e.target.id === 'place-q') { state.q = e.target.value; update(); } });
document.addEventListener('change', (e) => {
  if (e.target.id === 'place-cat') { state.cat = e.target.value; update(); }
  if (e.target.id === 'place-district') { state.district = e.target.value; update(); }
});
document.addEventListener('submit', (e) => { if (e.target.id === 'map-form') e.preventDefault(); });
document.addEventListener('reset', (e) => {
  if (e.target.id !== 'map-form') return;
  Object.assign(state, { q: '', cat: 'all', district: 'all' });
  setTimeout(update);
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-show],[data-view],.place-card');
  if (!b) return;
  if (b.dataset.show) select(b.dataset.show, { pan: true });
  else if (b.dataset.view) {
    state.view = b.dataset.view;
    document.querySelectorAll('[data-view]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    document.querySelector('.map-layout').classList.toggle('is-list-only', state.view === 'list');
    map?.invalidateSize();
  } else if (!e.target.closest('a,button')) select(b.dataset.place, { pan: true });
});
