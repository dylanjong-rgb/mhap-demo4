import {
  boot, t, tx, esc, icon, img, tag, fullDate, shortDate, timeRange, eventCard, newsCard, resourceTile,
  findItem, events, newsAndMedia, RESOURCES, WHO, shareBar,
} from './app.js?v=living-well-brief-31';
import { IMG } from './data.js';

const id = new URLSearchParams(location.search).get('id');
const root = document.getElementById('detail');

const fact = (iconName, labelKey, value) => `<div class="fact">
  <dt><span class="fact__icon">${icon(iconName)}</span>${esc(t(labelKey))}</dt><dd>${value}</dd></div>`;

function crumbs(item) {
  return `<nav class="breadcrumb" aria-label="${esc(t('ui.breadcrumb'))}">
    <ol>
      <li><a href="v1.html">${esc(t('nav.home'))}</a></li>
      <li><a href="v1.html#how-it-works">${esc(t('nav.takePart'))}</a></li>
      <li><a href="events.html?type=${item.type === 'event' ? 'event' : 'news'}">${esc(t(item.type === 'event' ? 'sub.activities' : 'sub.updates'))}</a></li>
      <li><span aria-current="page">${esc(tx(item.title))}</span></li>
    </ol>
  </nav>`;
}

function gallery(item) {
  if (!item.gallery?.length) return '';
  return `<section class="detail-section" aria-labelledby="gallery-title">
    <h2 id="gallery-title">${esc(t('detail.gallery'))}</h2>
    <ul class="gallery">${item.gallery.map((slug, i) => `<li>
      <button type="button" data-gallery-index="${i}" aria-label="${esc(t('detail.openImage'))}: ${esc(tx(IMG[slug]))}">
        ${img(slug, { sizes: i === 0 ? '(min-width: 48em) 50vw, 100vw' : '(min-width: 48em) 25vw, 50vw', decorative: true })}
        <span class="gallery__zoom">${icon('arrows-out')}</span>
      </button></li>`).join('')}</ul>
  </section>`;
}

function relatedResources(item) {
  const list = RESOURCES.filter((r) => r.topic === item.topic).concat(RESOURCES.filter((r) => r.topic !== item.topic)).slice(0, 3);
  return `<section class="detail-section" aria-labelledby="related-res-title">
    <h2 id="related-res-title">${esc(t('detail.relatedResources'))}</h2>
    <ul class="resource-grid resource-grid--related">${list.map(resourceTile).join('')}</ul>
  </section>`;
}

function relatedItems(item) {
  if (item.type === 'event') {
    const others = events().filter((e) => e.id !== item.id);
    const list = others.filter((e) => e.topic === item.topic).concat(others.filter((e) => e.topic !== item.topic)).slice(0, 3);
    return `<section class="detail-section" aria-labelledby="related-title">
      <h2 id="related-title">${esc(t('detail.relatedEvents'))}</h2>
      <div class="card-grid">${list.map((e) => eventCard(e)).join('')}</div>
    </section>`;
  }
  const list = newsAndMedia().filter((n) => n.id !== item.id).slice(0, 3);
  return `<section class="detail-section" aria-labelledby="related-title">
    <h2 id="related-title">${esc(t('detail.moreNews'))}</h2>
    <div class="card-grid">${list.map((n) => newsCard(n)).join('')}</div>
  </section>`;
}

function eventBody(item) {
  // 2026-12-09: each heading and its text form one block; blocks sit in two columns on wide screens.
  return `<div class="prose prose--cols">
    <div><h2>${esc(t('detail.about'))}</h2>
    <p>${esc(tx(item.summary))}</p></div>
    ${item.expect?.length ? `<div><h2>${esc(t('detail.expect'))}</h2><ul>${item.expect.map((x) => `<li>${esc(tx(x))}</li>`).join('')}</ul></div>` : ''}
    <div><h2>${esc(t('detail.who'))}</h2>
    <p>${esc(tx(WHO))}</p></div>
    <div><h2>${esc(t('detail.how'))}</h2>
    <p>${esc(t('detail.howText'))}</p></div>
  </div>`;
}

function newsBody(item) {
  return `<div class="prose">
    <p>${esc(tx(item.summary))}</p>
    <p>${esc(t('detail.sampleNoteNews'))}</p>
  </div>`;
}

function render() {
  const item = findItem(id);
  if (!item) {
    document.title = `${t('detail.notFound')} | ${t('brand.name')}`;
    root.innerHTML = `<div class="detail-head">
      <a class="back-link" href="events.html">${icon('arrow-left')}${esc(t('detail.back'))}</a>
      <h1>${esc(t('detail.notFound'))}</h1>
    </div>`;
    return;
  }
  const isEvent = item.type === 'event';
  document.title = `${tx(item.title)} | ${t('brand.name')}`;
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);

  const facts = isEvent
    ? [
      fact('calendar-blank', 'label.date', `<time datetime="${item.date}">${esc(fullDate(item.date))}</time>`),
      item.time && fact('clock', 'label.time', esc(timeRange(item.time))),
      item.location && fact('map-pin', 'label.location', esc(tx(item.location))),
      item.lang && fact('globe-simple', 'label.language', esc(tx(item.lang))),
    ]
    : [
      fact('calendar-blank', 'label.date', `<time datetime="${item.date}">${esc(shortDate(item.date))}</time>`),
      item.source && fact('article', 'label.source', esc(tx(item.source))),
    ];

  root.innerHTML = `
    <div class="page-head page-head--tight">
      ${crumbs(item)}
      <a class="back-link" href="events.html">${icon('arrow-left')}${esc(t('detail.back'))}</a>
    </div>
    <article>
      <header class="detail-head">
        ${tag(item.type)}
        <h1>${esc(tx(item.title))}</h1>
        <p class="detail-head__lead">${esc(tx(item.summary))}</p>
      </header>
      <div class="detail-top">
        <div class="detail-hero">${img(item.img, { eager: true, sizes: '(min-width: 64em) 66vw, 100vw' })}</div>
        <aside class="facts" aria-labelledby="facts-title">
          <h2 id="facts-title">${esc(t(isEvent ? 'detail.facts' : 'detail.info'))}</h2>
          <dl>${facts.filter(Boolean).join('')}</dl>
          <p class="notice">${icon('info')}<span>${esc(t(isEvent ? 'detail.sampleNote' : 'detail.sampleNoteNews'))}</span></p>
        </aside>
      </div>
      <div class="detail-body">${isEvent ? eventBody(item) : newsBody(item)}</div>
      ${gallery(item)}
      ${shareBar()}
    </article>
    ${relatedResources(item)}
    ${relatedItems(item)}`;

  galleryItem = item;
}

/* Lightbox ------------------------------------------------------------- */
let galleryItem = null;
let index = 0;
const lightbox = document.querySelector('.lightbox');

function showImage(i) {
  const list = galleryItem.gallery;
  index = (i + list.length) % list.length;
  const slug = list[index];
  const el = document.getElementById('lightbox-img');
  el.src = `assets/img/${slug}-1600.webp`;
  el.alt = tx(IMG[slug]);
  document.getElementById('lightbox-caption').textContent = tx(IMG[slug]);
  document.getElementById('lightbox-count').textContent = t('detail.imageOf', { i: index + 1, n: list.length });
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-gallery-index]');
  if (b) { showImage(Number(b.dataset.galleryIndex)); lightbox.showModal(); return; }
  if (e.target.closest('#lightbox-prev')) showImage(index - 1);
  if (e.target.closest('#lightbox-next')) showImage(index + 1);
});
lightbox.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') showImage(index - 1);
  if (e.key === 'ArrowRight') showImage(index + 1);
});

boot({
  page: 'detail',
  section: 'events',
  render() {
    render();
    if (lightbox.open) showImage(index);
  },
});
