// Demo 2 (Living Well) adapter for the shared page templates (Dylan brief, 2026-12-08).
// Each page shell sets <body data-tpl="…">; the template comes from shared/templates.js,
// the header, buttons, cards and share bar come from this demo.
import { boot, t, tx, esc, icon, img, eventCard, shareBar, timeRange, currentLang, NAV } from './app.js?v=living-well-brief-31';
import { createTemplates } from './shared/templates.js?v=shared-16';

const FILES = { home: 'v1.html', healthy: 'healthy-ageing.html', topic: 'topic.html', article: 'article.html', experts: 'experts.html', how: 'how-it-works.html',
  library: 'library.html', resource: 'resource.html', place: 'place.html', map: 'map.html', stories: 'stories.html', story: 'story.html', faq: 'faq.html',
  search: 'search.html', people: 'people.html', centres: 'centres.html', activities: 'events.html?type=event', news: 'events.html?type=news', event: 'detail.html', qa: 'qa.html',
  partners: 'partners.html', contact: 'contact.html', accessibility: 'accessibility.html', privacy: 'privacy.html', templates: 'templates.html', page: 'page.html', ds: 'design-system.html' };
export const url = (name, params = {}) => {
  const [file, query] = FILES[name].split('?');
  const qs = new URLSearchParams({ ...Object.fromEntries(new URLSearchParams(query || '')), ...params }).toString();
  return qs ? `${file}?${qs}` : file;
};
const HTML_LANG = { en: 'en', hant: 'zh-Hant', hans: 'zh-Hans' };
const LOCALE = { en: 'en-GB', hant: 'zh-HK', hans: 'zh-CN' };

export const A = {
  t, tx, esc, icon, shareBar, url, time: timeRange,
  arrow: () => icon('arrow-right', 'icon--end'),
  lang: currentLang, htmlLang: () => HTML_LANG[currentLang()], locale: () => LOCALE[currentLang()],
  photo: (slug, sizes) => img(slug, { sizes }),
  btn: 'btn btn--primary', btn2: 'btn btn--secondary',
  eventCard: (e) => eventCard(e, { level: 3 }),
  section: (id) => {
    const n = NAV.find((x) => x.subs.some(([key]) => key === `sub.${id}`));
    if (!n) return null;
    return { name: t(n.key), href: n.subs[0][1], word: n.word, img: n.img,
      siblings: n.subs.filter(([k, href]) => k !== `sub.${id}` && href !== 'EXT').map(([k, href]) => [t(k), href]) };
  },
};

// Demo 2 page header: breadcrumb, title, lead; photo beside it when given.
// No pathway word since 2026-12-09 (user: the eyebrow is not needed); `eyebrow` is accepted and ignored.
export function head({ crumbs = [], title, lead = '', media = '' }) {
  const trail = [[t('nav.home'), 'v1.html'], ...crumbs].map(([l, h]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('');
  const intro = `<h1>${esc(title)}</h1>${lead ? `<p class="sub-page__lead">${esc(lead)}</p>` : ''}`;
  return `<nav class="breadcrumb" aria-label="${esc(t('ui.breadcrumb'))}"><ol>${trail}<li><span aria-current="page">${esc(title)}</span></li></ol></nav>
    ${media ? `<header class="sub-page__head"><div class="sub-page__intro">${intro}</div><div class="sub-page__media">${img(media, { sizes: '(min-width: 64em) 30vw, 100vw', eager: true })}</div></header>`
      : `<header class="tp-intro">${intro}</header>`}`;
}

// Topic page (2026-12-09): neighbouring sections that hold one card or none are paired two to a row (.tp-half).
function pairSmallSections() {
  const secs = [...document.querySelectorAll('.tp-body > .tp-section')];
  let run = [];
  const flush = () => { for (let i = 0; i + 1 < run.length; i += 2) run[i].classList.add('tp-half'), run[i + 1].classList.add('tp-half'); run = []; };
  for (const s of secs) { if (s.querySelectorAll('.tp-grid > li').length <= 1) run.push(s); else flush(); }
  flush();
}

// Centres list (user, 2026-12-09): a small sample photo instead of the building icon, so each card reads as a place.
// Decorative (alt=""): the card text names the centre. Photos repeat in a fixed order.
const CENTRE_PHOTOS = ['topic-community', 'event-taichi', 'news-market', 'event-dance', 'topic-active', 'news-friends', 'event-walk', 'intro-field', 'news-skyline', 'res-garden', 'story-grandpa', 'event-photo'];
function centrePhotos() {
  document.querySelectorAll('.tp-centres > li').forEach((li, i) => {
    const ic = li.querySelector(':scope > svg.icon');
    if (ic) ic.outerHTML = img(CENTRE_PHOTOS[i % CENTRE_PHOTOS.length], { sizes: '8rem', decorative: true, cls: 'tp-centre__photo' });
  });
}

const SECTION = { healthy: 'nav.healthy', topic: 'nav.healthy', article: 'nav.healthy', experts: 'qa', how: 'events', centres: 'events', faq: 'events', library: 'map', resource: 'map', place: 'map', stories: 'nav.stories', story: 'nav.stories', people: 'nav.about', partners: 'nav.about', contact: 'nav.about', page: 'nav.about' };
const name = document.body.dataset.tpl;
if (name) {
  const tpl = createTemplates(A);
  const draw = (focusSel, after) => {
    const r = tpl.T[name]();
    document.title = `${r.title} | MHAP`;
    document.getElementById('page').innerHTML = `${head(r)}<div class="tp-body">${r.body}</div>`;
    if (name === 'topic') pairSmallSections();
    if (name === 'centres') centrePhotos();
    if (focusSel) document.querySelector(focusSel)?.focus();
    after?.();
  };
  boot({ page: name, section: SECTION[name], render: () => draw() });
  document.addEventListener('click', (e) => tpl.handle(e, draw));
  document.addEventListener('change', (e) => tpl.change(e, draw));
  document.addEventListener('submit', (e) => tpl.submit(e, draw));
}
