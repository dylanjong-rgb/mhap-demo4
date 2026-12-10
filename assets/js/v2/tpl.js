// Demo 1 (Healthy Futures) adapter for the shared page templates (Dylan brief, 2026-12-08).
// Each page shell sets <body data-tpl="…">; the template comes from shared/templates.js,
// the header, buttons, cards and share bar come from this demo.
import { boot, t, tx, esc, icon, arrow, photo, home, lang, eventCard, shareBar, time, contactSection, navSections, subHref } from './core.js?v=healthy-futures-brief-21';
import { createTemplates } from '../shared/templates.js?v=shared-16';

const FILES = { home: 'v2.html', healthy: 'v2-healthy-ageing.html', topic: 'v2-topic.html', article: 'v2-article.html', experts: 'v2-experts.html', how: 'v2-how-it-works.html',
  library: 'v2-library.html', resource: 'v2-resource.html', place: 'v2-place.html', map: 'v2-map.html', stories: 'v2-stories.html', story: 'v2-story.html', faq: 'v2-faq.html',
  search: 'v2-search.html', people: 'v2-people.html', centres: 'v2-centres.html', activities: 'v2-activities.html', news: 'v2-news.html', event: 'v2-detail.html', qa: 'v2-qa.html',
  partners: 'v2-partners.html', contact: 'v2-contact.html', accessibility: 'v2-accessibility.html', privacy: 'v2-privacy.html', templates: 'v2-templates.html', page: 'v2-page.html', ds: 'v2-design-system.html' };
export const url = (name, params = {}) => `${FILES[name]}?${new URLSearchParams({ ...params, lang })}`;
const HTML_LANG = { en: 'en', hant: 'zh-Hant', hans: 'zh-Hans' };
const LOCALE = { en: 'en-GB', hant: 'zh-HK', hans: 'zh-CN' };

export const A = {
  t, tx, esc, icon, arrow, shareBar, time, url,
  lang: () => lang, htmlLang: () => HTML_LANG[lang], locale: () => LOCALE[lang],
  photo: (slug, sizes) => photo(slug, '', false, sizes),
  btn: 'button', btn2: 'button button-outline',
  eventCard,
  section: (id) => {
    const found = navSections().find(([, , subs]) => subs.some(([key]) => key === `sub.${id}`));
    if (!found) return null;
    const [sid, key, subs] = found;
    return { name: t(key), href: subHref(subs[0]), word: WORD[sid], img: IMAGE[sid],
      siblings: subs.filter(([k, target]) => k !== `sub.${id}` && target !== 'EXT').map((sub) => [t(sub[0]), subHref(sub)]) };
  },
};
const WORD = { explore: 'KNOW', experts: 'ASK', 'how-it-works': 'TAKE PART', stories: 'EXPERIENCE', resources: 'FIND', 'community-partners': 'WORK WITH US', about: 'TRUST' };
const IMAGE = { 'how-it-works': 'topic-active', stories: 'portrait-smile', 'community-partners': 'topic-community', about: 'intro-field' };

// Demo 1 page header: compact mint banner with breadcrumb, title and lead (no pathway word, 2026-12-09).
// A page photo sits beside the title instead of as a full-width band under it (round 2), so the body starts higher.
export function head({ crumbs = [], title, lead = '', media = '' }) {
  const trail = [[t('nav.home'), home()], ...crumbs].map(([l, h]) => `<a href="${h}">${esc(l)}</a><span aria-hidden="true">/</span>`).join('');
  return `<div class="detail-banner${media ? ' has-media' : ''}"><div class="wrap">
    <nav class="breadcrumb" aria-label="${esc(t('ui.breadcrumb'))}">${trail}<span aria-current="page">${esc(title)}</span></nav>
    <div class="detail-head"><div class="detail-title"><h1>${esc(title)}</h1>${lead ? `<p>${esc(lead)}</p>` : ''}</div>
    ${media ? `<figure class="detail-head__media">${photo(media, '', true, '(min-width: 900px) 560px, 100vw')}</figure>` : ''}</div></div></div>`;
}

// Centres directory: a small sample photo in place of the building icon (decorative, so alt="").
const CENTRE_PHOTOS = ['topic-community', 'news-friends', 'event-taichi', 'res-garden', 'intro-field', 'portrait-smile', 'event-walk', 'story-grandpa', 'topic-active', 'event-dance', 'event-photo', 'topic-mind'];
function centrePhotos() {
  document.querySelectorAll('.tp-centres > li > .icon').forEach((svg, i) => {
    svg.outerHTML = `<span class="tp-centre__photo">${photo(CENTRE_PHOTOS[i % CENTRE_PHOTOS.length], '', false, '120px').replace(/alt="[^"]*"/, 'alt=""')}</span>`;
  });
}

const name = document.body.dataset.tpl;
if (name) {
  const tpl = createTemplates(A);
  const draw = (focusSel, after) => {
    const r = tpl.T[name]();
    document.title = `${r.title} | MHAP`;
    document.getElementById('main').innerHTML = `${head(r)}<div class="wrap tp-body">${r.body}</div>${contactSection()}`;
    if (name === 'centres') centrePhotos();
    if (focusSel) document.querySelector(focusSel)?.focus();
    after?.();
  };
  boot(() => draw());
  document.addEventListener('click', (e) => tpl.handle(e, draw));
  document.addEventListener('change', (e) => tpl.change(e, draw));
  document.addEventListener('submit', (e) => tpl.submit(e, draw));
}
