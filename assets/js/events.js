import { boot, t, esc, icon, eventCard, newsCard, events, newsAndMedia, ITEMS } from './app.js?v=living-well-brief-31';

const FILTERS = [
  { value: 'all', key: 'list.all' },
  { value: 'event', key: 'list.events' },
  { value: 'news', key: 'list.news' },
  { value: 'media', key: 'list.media' },
];

const params = new URLSearchParams(location.search);
let filter = FILTERS.some((f) => f.value === params.get('type')) ? params.get('type') : 'all';

const countFor = (value) => (value === 'all' ? ITEMS.length : ITEMS.filter((i) => i.type === value).length);

function renderFilters() {
  document.getElementById('filters').innerHTML = FILTERS.map((f) => `
    <button type="button" class="filter-btn" data-filter="${f.value}" aria-pressed="${f.value === filter}">
      ${icon('check-circle')}<span>${esc(t(f.key))}</span><span class="filter-btn__count" aria-hidden="true">${countFor(f.value)}</span>
    </button>`).join('');
}

function renderLists() {
  const showEvents = filter === 'all' || filter === 'event';
  const news = newsAndMedia().filter((n) => filter === 'all' || n.type === filter);
  const eventList = showEvents ? events() : [];

  document.getElementById('events-section').hidden = !eventList.length;
  document.getElementById('news-section').hidden = !news.length || filter === 'event';
  document.getElementById('events-grid').innerHTML = eventList.map((e) => eventCard(e)).join('');
  document.getElementById('news-grid').innerHTML = news.map((n) => newsCard(n)).join('');

  const heading = document.getElementById('latest-title');
  heading.dataset.i18n = { news: 'list.news', media: 'list.media' }[filter] || 'list.latest';
  heading.textContent = t(heading.dataset.i18n);

  const total = eventList.length + (filter === 'event' ? 0 : news.length);
  document.getElementById('empty-state').hidden = total > 0;
  document.getElementById('results-status').textContent = t('list.status', { n: total });
}

function renderFeatured() {
  const item = events().find((e) => e.featured) || events()[0];
  document.getElementById('featured').innerHTML = item ? eventCard(item, { variant: 'wide', sizes: '(min-width: 64em) 55vw, 100vw' }) : '';
}

function setFilter(value) {
  filter = value;
  const url = new URL(location.href);
  if (value === 'all') url.searchParams.delete('type'); else url.searchParams.set('type', value);
  history.replaceState(null, '', url);
  document.querySelectorAll('.filter-btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === value)));
  renderLists();
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('.filter-btn');
  if (b) setFilter(b.dataset.filter);
  if (e.target.closest('#show-all')) {
    setFilter('all');
    document.querySelector('.filter-btn[data-filter="all"]').focus();
  }
});

boot({
  page: 'events',
  section: 'events',
  render() {
    document.title = `${t('list.title')} | ${t('brand.name')}`;
    renderFeatured();
    renderFilters();
    renderLists();
  },
});
