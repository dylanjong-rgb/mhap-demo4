// Living Well prototype: shared chrome, language switching, dialogs and
// reusable content components. No dependencies.
import { LANGS, STRINGS } from './i18n.js?v=20261005-events-select';
import { IMG, ITEMS, RESOURCES, STORIES, WHO } from './data.js';
import { EXTRA, QA } from './tender.js?v=living-well-brief-31';
import { initZhWrap } from './shared/zh-wrap.js?v=shared-16';

/* ---------------------------------------------------------------------------
   Language state
--------------------------------------------------------------------------- */
const STORE_KEY = 'hap-lang';
const isLang = (c) => LANGS.some((l) => l.code === c);

function initialLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (isLang(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(STORE_KEY);
    if (isLang(saved)) return saved;
  } catch { /* storage unavailable: fall back to English */ }
  return 'en';
}

let lang = initialLang();
const langInfo = () => LANGS.find((l) => l.code === lang);

export const t = (key, vars = {}) => {
  const entry = EXTRA[key] || STRINGS[key];
  let s = entry ? (entry[lang] ?? entry.en) : key;
  for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
};
export const tx = (obj) => (obj ? (obj[lang] ?? obj.en) : '');

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const icon = (name, cls = '') => `<svg class="icon ${cls}" aria-hidden="true" focusable="false"><use href="assets/icons.svg#${name}"></use></svg>`;
const i18n = (key) => `<span data-i18n="${key}">${esc(t(key))}</span>`;

/* ---------------------------------------------------------------------------
   Formatting
--------------------------------------------------------------------------- */
const toDate = (iso) => new Date(`${iso}T00:00:00`);
const fmt = (iso, opts) => new Intl.DateTimeFormat(langInfo().locale, opts).format(toDate(iso));
export const fullDate = (iso) => fmt(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export const shortDate = (iso) => fmt(iso, { day: 'numeric', month: 'long', year: 'numeric' });

export function timeRange(range) {
  if (!range) return '';
  const locale = lang === 'en' ? 'en-HK' : langInfo().locale;
  const f = new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', hour12: true });
  const [a, b] = range.split('-').map((hm) => {
    const [h, m] = hm.split(':').map(Number);
    return f.format(new Date(2026, 0, 1, h, m));
  });
  const to = { en: ' to ', hant: ' 至 ', hans: ' 至 ' }[lang];
  return b ? `${a}${to}${b}` : a;
}

/* ---------------------------------------------------------------------------
   Small building blocks
--------------------------------------------------------------------------- */
export function img(slug, { sizes = '(min-width: 64em) 50vw, 100vw', eager = false, cls = '', decorative = false } = {}) {
  const alt = decorative ? '' : esc(tx(IMG[slug]));
  return `<img class="${cls}" src="assets/img/${slug}-800.webp"
    srcset="assets/img/${slug}-800.webp 800w, assets/img/${slug}-1600.webp 1600w"
    sizes="${sizes}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

const TYPE_TAG = { event: 'type.event', news: 'type.news', media: 'type.media' };
export const tag = (type) => `<span class="tag tag--${type}">${esc(t(TYPE_TAG[type]))}</span>`;

function dateBadge(iso) {
  return `<time class="date-badge" datetime="${iso}">
    <span class="date-badge__dow">${esc(fmt(iso, { weekday: 'short' }))}</span>
    <span class="date-badge__day">${toDate(iso).getDate()}</span>
    <span class="date-badge__month">${esc(fmt(iso, { month: 'short' }))}</span>
  </time>`;
}

function metaList(item) {
  const rows = [];
  if (item.time) rows.push(`<li>${icon('clock')}<span><span class="sr-only">${esc(t('label.time'))}: </span>${esc(timeRange(item.time))}</span></li>`);
  if (item.location) rows.push(`<li>${icon('map-pin')}<span><span class="sr-only">${esc(t('label.location'))}: </span>${esc(tx(item.location))}</span></li>`);
  return rows.length ? `<ul class="meta">${rows.join('')}</ul>` : '';
}

const detailHref = (item) => `detail.html?id=${encodeURIComponent(item.id)}`;
const cta = (key) => `<span class="card__cta" aria-hidden="true">${esc(t(key))}${icon('arrow-right')}</span>`;

/* ---------------------------------------------------------------------------
   Content components (EventCard, EventRow, NewsCard, ResourceTile, StoryCard)
--------------------------------------------------------------------------- */
export function eventCard(item, { variant = '', level = 3, sizes } = {}) {
  return `<article class="card event-card ${variant ? `event-card--${variant}` : ''}">
    <div class="card__media">${img(item.img, { sizes: sizes || '(min-width: 64em) 33vw, 100vw' })}${dateBadge(item.date)}</div>
    <div class="card__body">
      <p class="card__kicker">${tag(item.type)}</p>
      <h${level} class="card__title"><a class="card__link" href="${detailHref(item)}">${esc(tx(item.title))}</a></h${level}>
      <p class="card__desc">${esc(tx(item.summary))}</p>
      ${metaList(item)}
      ${cta('card.viewDetails')}
    </div>
  </article>`;
}

export function eventRow(item, level = 3) {
  return `<li class="event-row">
    ${dateBadge(item.date)}
    <div class="event-row__body">
      <p class="card__kicker">${tag(item.type)}</p>
      <h${level} class="card__title"><a class="card__link" href="${detailHref(item)}">${esc(tx(item.title))}</a></h${level}>
      ${metaList(item)}
    </div>
  </li>`;
}

export function newsCard(item, { variant = '', level = 3, sizes } = {}) {
  const source = item.source ? `<span>${esc(tx(item.source))}</span>` : '';
  return `<article class="card news-card ${variant ? `news-card--${variant}` : ''}">
    <div class="card__media">${img(item.img, { sizes: sizes || '(min-width: 64em) 33vw, 100vw' })}</div>
    <div class="card__body">
      <p class="card__kicker">${tag(item.type)}<time datetime="${item.date}">${esc(shortDate(item.date))}</time>${source}</p>
      <h${level} class="card__title"><a class="card__link" href="${detailHref(item)}">${esc(tx(item.title))}</a></h${level}>
      ${variant === 'row' ? '' : `<p class="card__desc">${esc(tx(item.summary))}</p>`}
      ${cta('card.readMore')}
    </div>
  </article>`;
}

const RES_ICON = { article: 'article', guide: 'book-open-text', video: 'play-circle', download: 'download-simple' };
export function resourceTile(r) {
  return `<li><a class="resource-tile" href="resource.html?id=${r.id}">
    <span class="resource-tile__icon">${icon(RES_ICON[r.type])}</span>
    <span class="resource-tile__type">${esc(t(`res.${r.type}`))}</span>
    <span class="resource-tile__title">${esc(tx(r.title))}</span>
    <span class="resource-tile__meta">${esc(tx(r.meta))}</span>
  </a></li>`;
}

export function storyMini(s, level = 3) {
  return `<li><article class="card story-mini">
    <img class="story-mini__img" src="assets/img/${s.img}-800.webp" alt="" loading="lazy" decoding="async">
    <div class="card__body">
      <p class="card__kicker"><span class="tag tag--sample">${esc(t('stories.sample'))}</span></p>
      <h${level} class="story-mini__title"><a class="card__link" href="story.html?id=${s.id}">${esc(tx(s.title))}</a></h${level}>
      <p class="story-mini__quote">${lang === 'hant' ? `「${esc(tx(s.quote))}」` : `“${esc(tx(s.quote))}”`}</p>
      <p class="quote__role"><strong>${esc(tx(s.name))}</strong>, ${esc(tx(s.role))}</p>
    </div>
  </article></li>`;
}

/* ---------------------------------------------------------------------------
   Queries over the mock CMS
--------------------------------------------------------------------------- */
export const byDateAsc = (a, b) => a.date.localeCompare(b.date);
export const byDateDesc = (a, b) => b.date.localeCompare(a.date);
export const events = () => ITEMS.filter((i) => i.type === 'event').sort(byDateAsc);
export const newsAndMedia = () => ITEMS.filter((i) => i.type !== 'event').sort(byDateDesc);
export const findItem = (id) => ITEMS.find((i) => i.id === id);
export { ITEMS, RESOURCES, STORIES, WHO };

/* ---------------------------------------------------------------------------
   Chrome: utility bar, header, footer, dialogs
--------------------------------------------------------------------------- */
// The public website has no login of its own (tender section 30). PLATFORM_URL only feeds any
// .js-platform-link a page may still carry; the header shows no staff login (T-20260481).
export const PLATFORM_URL = 'http://localhost:5173/login';

// Seven primary sections from tender T-20260481 §3.2. Sub-items that are not a homepage section are
// built as its own page; those sub-pages share one template, page.html?id=<item>.
const SCHOOL_URL = 'https://www.sph.cuhk.edu.hk/';
export const NAV = [
  { key: 'nav.healthy', word: 'KNOW', img: 'topic-mind', subs: [['sub.understand1', 'article.html?id=ha-what'], ['sub.understand2', 'article.html?id=ha-capacity'], ['sub.understand3', 'article.html?id=ha-beyond'], ['sub.topics', 'healthy-ageing.html#topics']] },
  { key: 'nav.experts', word: 'ASK', img: 'portrait-smile', section: 'qa', subs: [['sub.byExpert', 'experts.html#by-expert'], ['sub.byTopic', 'experts.html']] },
  { key: 'nav.takePart', word: 'TAKE PART', img: 'topic-active', section: 'events', subs: [['sub.how', 'how-it-works.html'], ['sub.assess', 'page.html?id=assess'], ['sub.activities', 'events.html?type=event'], ['sub.ahs', 'page.html?id=ahs'], ['sub.families', 'page.html?id=families'], ['sub.centres', 'centres.html'], ['sub.updates', 'events.html?type=news'], ['sub.faq', 'faq.html']] },
  { key: 'nav.stories', word: 'EXPERIENCE', img: 'portrait-smile', subs: [['sub.haStories', 'stories.html?cat=haStories'], ['sub.voices', 'stories.html?cat=voices'], ['sub.centreStories', 'stories.html?cat=centreStories'], ['sub.partnerStories', 'stories.html?cat=partnerStories'], ['sub.team', 'people.html'], ['sub.research', 'stories.html?cat=research']] },
  { key: 'nav.resources', word: 'FIND', img: 'res-garden', section: 'map', subs: [['sub.library', 'library.html'], ['sub.map', 'map.html']] },
  { key: 'nav.partners', word: 'WORK WITH US', img: 'topic-community', subs: [['sub.working', 'page.html?id=working'], ['sub.forCentres', 'page.html?id=forCentres'], ['sub.haActivities', 'events.html?type=event&in=partners'], ['sub.training', 'page.html?id=training'], ['sub.ngo', 'page.html?id=ngo'], ['sub.professional', 'page.html?id=professional'], ['sub.partnerFaq', 'faq.html?set=partner'], ['sub.contactTeam', 'contact.html?in=partners']] },
  { key: 'nav.about', word: 'TRUST', img: 'intro-field', subs: [['sub.aboutSite', 'page.html?id=aboutSite'], ['sub.approach', 'page.html?id=approach'], ['sub.ourExperts', 'people.html?set=experts'], ['sub.aboutUs', 'page.html?id=aboutUs'], ['sub.collab', 'partners.html'], ['sub.contactUs', 'contact.html'], ['sub.school', 'EXT']] },
];

function subLink([key, href]) {
  if (href === 'EXT') return `<a href="${SCHOOL_URL}" target="_blank" rel="noopener">${i18n(key)}<span class="sr-only"> (${i18n('sub.external')})</span>${icon('arrow-square-out')}</a>`;
  return href ? `<a href="${href}">${i18n(key)}</a>` : `<a href="#" data-demo-link>${i18n(key)}</a>`;
}
export const navSubLinks = (key) => NAV.find((n) => n.key === key).subs.map((s) => `<li>${subLink(s)}</li>`).join('');
// The menu section this address belongs to: the first menu link whose file + query match exactly.
// Links listed under two sections carry ?in=… so each keeps its own section (2026-12-09, user).
export const navFor = () => { const here = location.pathname.split('/').pop() + location.search; return NAV.find((n) => n.subs.some(([, h]) => h.split('#')[0] === here)); };
// Point the breadcrumb's section step at that same section (a template may default to another one).
function fixCrumb(n) {
  const a = document.querySelector('#main .breadcrumb li:nth-child(2) a');
  if (!n || !a || a.textContent.trim() === t(n.key)) return;
  a.textContent = t(n.key); a.href = n.subs[0][1]; if (a.dataset.i18n) a.dataset.i18n = n.key;
}
// Mark the menu item for this page (user, 2026-12-09): an open menu shows where you are.
// Same file + query; when two items differ only by #anchor, the one matching the address's anchor wins.
function markCurrentSub() {
  const here = location.pathname.split('/').pop() + location.search;
  for (const menu of document.querySelectorAll('.nav-sub, .menu-group ul')) {
    const hits = [...menu.querySelectorAll('a[href]')].filter((a) => a.getAttribute('href').split('#')[0] === here);
    const pick = hits.find((a) => (a.hash || '') === location.hash) || (hits.length === 1 ? hits[0] : null);
    pick?.setAttribute('aria-current', 'page');
  }
}
const isCurrent = (n, current) => (n.section && n.section === current.section) || n.key === current.section;

function desktopNav(current) {
  return `<ul class="nav-list">${NAV.map((n, i) => `<li class="nav-item">
    <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav-sub-${i}"${isCurrent(n, current) ? ' data-current' : ''}>${i18n(n.key)}${icon('caret-right')}</button>
    <ul class="nav-sub" id="nav-sub-${i}" hidden>${navSubLinks(n.key)}</ul></li>`).join('')}</ul>`;
}
function mobileNav(current) {
  return NAV.map((n) => `<li><details class="menu-group"${isCurrent(n, current) ? ' open' : ''}>
    <summary>${i18n(n.key)}${icon('caret-right')}</summary><ul>${navSubLinks(n.key)}</ul></details></li>`).join('');
}

export function shareBar() {
  const url = encodeURIComponent(location.href);
  const title = encodeURIComponent(document.title);
  const ext = `<span class="sr-only"> (${esc(t('sub.external'))})</span>`;
  return `<div class="share-bar"><h2>${esc(t('share.title'))}</h2><ul>
    <li><a class="btn btn--secondary" href="https://www.facebook.com/sharer/sharer.php?u=${url}" target="_blank" rel="noopener">${icon('facebook-logo')}Facebook${ext}</a></li>
    <li><a class="btn btn--secondary" href="https://wa.me/?text=${title}%20${url}" target="_blank" rel="noopener">${icon('chat-circle-dots')}WhatsApp${ext}</a></li>
    <li><button type="button" class="btn btn--secondary" data-copy-link>${icon('arrow-square-out')}${esc(t('share.copy'))}</button></li>
  </ul></div>`;
}

function langSwitch(variant, region) {
  return `<div class="lang-switch lang-switch--${variant}" role="group" aria-label="${esc(t('ui.language'))}" data-i18n-aria="ui.language" data-region="${region}">
    ${LANGS.map((l) => `<button type="button" class="lang-switch__btn" data-lang="${l.code}" lang="${l.html}" aria-pressed="${l.code === lang}">
      ${l.short}<span class="sr-only"> ${l.name}</span></button>`).join('')}
  </div>`;
}

const brand = (header = false) => `<a class="brand" href="v1.html">
    <span class="brand__logo"><img src="assets/img/hkjc-logo.png" width="132" height="48" alt="The Hong Kong Jockey Club"></span>
    <span class="brand__text"><span class="brand__name">${i18n('brand.name')}</span><span class="brand__org">${header ? i18n('brand.full') : 'CUHK JCSPHPC'}</span></span>
  </a>`;

function renderChrome(current) {
  const top = document.getElementById('site-top');
  top.innerHTML = `
    <a class="skip-link" href="#main">${i18n('ui.skip')}</a>
    <header class="site-header site-header--two-row">
      <div class="header-top">
        ${brand(true)}
        <button type="button" class="btn menu-open" aria-haspopup="dialog">${icon('list')}${i18n('ui.menu')}</button>
        <div class="header-tools">
          ${langSwitch('light', 'header')}
          <a class="header-contact" href="contact.html">${icon('envelope-simple')}${i18n('nav.contact')}</a>
          <button type="button" class="header-search search-open" aria-haspopup="dialog" aria-label="${esc(t('ui.search'))}" data-i18n-aria="ui.search">${icon('magnifying-glass')}</button>
        </div>
      </div>
      <div class="header-bottom">
        <nav class="main-nav" aria-label="${esc(t('ui.mainNav'))}" data-i18n-aria="ui.mainNav">${desktopNav(current)}</nav>
      </div>
    </header>

    <dialog class="menu-dialog" aria-labelledby="menu-title">
      <div class="menu-dialog__inner">
        <div class="dialog-head">
          <h2 id="menu-title" class="sr-only">${i18n('ui.menu')}</h2>
          ${brand()}
          <button type="button" class="btn btn--quiet" data-close>${icon('x')}${i18n('ui.close')}</button>
        </div>
        <button type="button" class="btn btn--secondary btn--block search-open" aria-haspopup="dialog">${icon('magnifying-glass')}${i18n('ui.search')}</button>
        <nav class="menu-nav" aria-label="${esc(t('ui.mainNav'))}" data-i18n-aria="ui.mainNav"><ul>
          <li><a href="v1.html"${current.page === 'home' ? ' aria-current="page"' : ''}>${i18n('nav.home')}${icon('caret-right')}</a></li>
          ${mobileNav(current)}
          <li><a href="contact.html">${i18n('nav.contact')}${icon('caret-right')}</a></li>
        </ul></nav>
        <div class="menu-block">
          <p class="menu-block__label">${i18n('ui.language')}</p>
          ${langSwitch('light', 'menu')}
        </div>
      </div>
    </dialog>

    <dialog class="search-dialog" aria-labelledby="search-title">
      <div class="search-dialog__inner">
        <div class="dialog-head">
          <h2 id="search-title">${i18n('search.title')}</h2>
          <button type="button" class="btn btn--quiet" data-close>${icon('x')}${i18n('ui.close')}</button>
        </div>
        <form class="search-form field" role="search" novalidate>
          <label class="field__label" for="search-q">${i18n('search.label')}</label>
          <p class="field__hint" id="search-hint">${i18n('search.hint')}</p>
          <div class="search-form__row">
            <input class="input" id="search-q" name="q" type="search" autocomplete="off" aria-describedby="search-hint search-error">
            <button class="btn btn--primary" type="submit">${icon('magnifying-glass')}${i18n('search.submit')}</button>
          </div>
          <p class="field__error" id="search-error" hidden>${icon('warning-circle')}${i18n('search.empty')}</p>
        </form>
        <div class="search-popular">
          <h3>${i18n('search.popular')}</h3>
          <ul class="chip-list">
            ${['walk', 'taichi', 'cook', 'stretch'].map((k) => `<li><button type="button" class="chip" data-query-key="search.q.${k}">${i18n(`search.q.${k}`)}</button></li>`).join('')}
          </ul>
        </div>
        <div class="search-results" aria-live="polite"></div>
      </div>
    </dialog>

    <div class="toast" role="status" aria-live="polite"></div>
    <a class="back-to-top" href="#main" hidden>${icon('caret-right')}<span>${i18n('ui.backTop')}</span></a>`;

  const foot = document.getElementById('site-footer');
  foot.innerHTML = `<footer class="site-footer on-dark" id="contact"><div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        ${brand()}
        <p>${i18n('footer.about')}</p>
        <p class="demo-note">${icon('info')}${i18n('ui.demoNote')}</p>
      </div>
      <div class="footer-col">
        <h2>${i18n('footer.explore')}</h2>
        <ul class="footer-links">${NAV.map((n) => `<li><a href="${n.subs[0][1]}">${i18n(n.key)}</a></li>`).join('')}</ul>
      </div>
      <div class="footer-col">
        <h2>${i18n('footer.contactTitle')}</h2>
        <p>${i18n('brand.org')}</p>
        <p>${i18n('footer.contactTbc')}</p>
      </div>
      <div class="footer-col">
        <h2>${i18n('footer.follow')}</h2>
        <ul class="footer-links">
          <li><a href="#" data-demo-link>${icon('facebook-logo')}<span translate="no">Facebook</span></a></li>
          <li><a href="#" data-demo-link>${icon('youtube-logo')}<span translate="no">YouTube</span></a></li>
          <li><a href="#" data-demo-link>${icon('instagram-logo')}<span translate="no">Instagram</span></a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <ul class="legal-links">
        <li><a href="accessibility.html">${i18n('footer.a11y')}</a></li>
        <li><a href="privacy.html">${i18n('footer.privacyCookies')}</a></li>
        <li><a href="templates.html">${i18n('footer.templates')}</a></li>
        <li><a href="design-system.html">${i18n('footer.ds')}</a></li>
      </ul>
      ${langSwitch('dark', 'footer')}
    </div>
    <div class="footer-meta">
      <p>${i18n('footer.disclaimer')}</p>
      <p>${i18n('footer.copyright')}</p>
    </div>
  </div></footer>`;
}

/* ---------------------------------------------------------------------------
   Behaviour
--------------------------------------------------------------------------- */
let toastTimer;
export function toast(message) {
  const el = document.querySelector('.toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 4000);
}

function openDialog(dialog) {
  document.querySelectorAll('dialog[open]').forEach((d) => d !== dialog && d.close());
  dialog.showModal();
}

function wireDialogs() {
  document.addEventListener('click', (e) => {
    const openSearch = e.target.closest('.search-open');
    if (openSearch) {
      const d = document.querySelector('.search-dialog');
      openDialog(d);
      d.querySelector('#search-q').focus();
      return;
    }
    if (e.target.closest('.menu-open')) { openDialog(document.querySelector('.menu-dialog')); return; }
    const close = e.target.closest('[data-close]');
    if (close) { close.closest('dialog').close(); return; }
    // click on backdrop closes
    if (e.target.tagName === 'DIALOG') e.target.close();
  });
  // Close the mobile menu when an in-page link is followed
  document.querySelector('.menu-dialog').addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (a && !a.hasAttribute('data-demo-link')) e.currentTarget.close();
  });
}

function closeNav(except) {
  document.querySelectorAll('.nav-toggle[aria-expanded="true"]').forEach((b) => {
    if (b === except) return;
    b.setAttribute('aria-expanded', 'false');
    document.getElementById(b.getAttribute('aria-controls')).hidden = true;
  });
}
// Each menu opens under its own button; it moves left only as far as needed to stay on screen.
function placeSub(sub) {
  sub.style.left = '';
  const over = sub.getBoundingClientRect().right - (document.documentElement.clientWidth - 16);
  if (over > 0) sub.style.left = `${-over}px`;
}
function wireNav() {
  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('.nav-toggle');
    if (toggle) {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      closeNav(toggle);
      toggle.setAttribute('aria-expanded', String(open));
      const sub = document.getElementById(toggle.getAttribute('aria-controls'));
      sub.hidden = !open;
      if (open) placeSub(sub);
      return;
    }
    if (!e.target.closest('.nav-sub')) closeNav();
    const copy = e.target.closest('[data-copy-link]');
    if (copy) {
      const done = () => toast(t('share.copied'));
      const fail = () => toast(t('share.failed'));
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, fail); else fail();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = document.querySelector('.nav-toggle[aria-expanded="true"]');
    if (open) { closeNav(); open.focus(); }
  });
  document.addEventListener('focusin', (e) => { if (!e.target.closest('.nav-item')) closeNav(); });
}

function runSearch(query) {
  const box = document.querySelector('.search-results');
  const q = query.trim().toLowerCase();
  if (!q) { box.innerHTML = ''; return; }
  const hay = (o) => (o ? Object.values(o).join(' ').toLowerCase() : '');
  const hits = [
    ...ITEMS.filter((i) => hay(i.title).includes(q) || hay(i.summary).includes(q))
      .map((i) => ({ href: detailHref(i), type: t(TYPE_TAG[i.type]), title: tx(i.title) })),
    ...QA.filter((x) => hay(x.q).includes(q) || hay(x.answer).includes(q))
      .map((x) => ({ href: `qa.html?id=${x.id}`, type: t('res.qa'), title: tx(x.q) })),
    ...RESOURCES.filter((r) => hay(r.title).includes(q))
      .map((r) => ({ href: '#', demo: true, type: t(`res.${r.type}`), title: tx(r.title) })),
  ];
  if (!hits.length) {
    box.innerHTML = `<p class="search-results__status">${esc(t('search.none', { q: query.trim() }))}</p>
      <a class="link-arrow" href="events.html">${esc(t('nav.events'))}${icon('arrow-right')}</a>`;
    return;
  }
  box.innerHTML = `<p class="search-results__status">${esc(t('search.results', { n: hits.length, q: query.trim() }))}</p>
    <ul>${hits.map((h) => `<li><a class="search-result" href="${h.href}"${h.demo ? ' data-demo-link' : ''}>
      <span class="tag">${esc(h.type)}</span><span class="search-result__title">${esc(h.title)}</span></a></li>`).join('')}</ul>`;
}

function wireSearch() {
  const form = document.querySelector('.search-form');
  const input = form.querySelector('#search-q');
  const error = form.querySelector('#search-error');
  const setError = (on) => { error.hidden = !on; input.setAttribute('aria-invalid', on ? 'true' : 'false'); };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!input.value.trim()) { setError(true); input.focus(); runSearch(''); return; }
    setError(false);
    location.href = `search.html?q=${encodeURIComponent(input.value.trim())}`;
  });
  input.addEventListener('input', () => { if (input.value.trim()) setError(false); });
  document.querySelector('.search-popular').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-query-key]');
    if (!chip) return;
    location.href = `search.html?q=${encodeURIComponent(t(chip.dataset.queryKey))}`;
  });
}

function applyStaticI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  root.querySelectorAll('[data-i18n-alt]').forEach((el) => el.setAttribute('alt', tx(IMG[el.dataset.i18nAlt])));
  document.querySelectorAll('.lang-switch__btn[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
}

let pageRender = () => {};

function setLang(code) {
  if (!isLang(code) || code === lang) return;
  lang = code;
  try { localStorage.setItem(STORE_KEY, code); } catch { /* ignore */ }
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) { url.searchParams.set('lang', code); history.replaceState(null, '', url); }
  document.documentElement.lang = langInfo().html;
  applyStaticI18n();
  const q = document.querySelector('#search-q');
  if (q && document.querySelector('.search-results').innerHTML) runSearch(q.value);
  pageRender();
}

function wireLangSwitch() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.lang-switch__btn[data-lang]');
    if (b) setLang(b.dataset.lang);
  });
}

// Back to top on every page (Dylan brief): shown once the reader has scrolled one screen.
function wireBackToTop() {
  const link = document.querySelector('.back-to-top');
  const sync = () => { link.hidden = scrollY < innerHeight; };
  addEventListener('scroll', sync, { passive: true });
  sync();
  link.addEventListener('click', (e) => {
    e.preventDefault();
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    document.getElementById('main').focus({ preventScroll: true });
  });
}

function wireDemoLinks() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-demo-link]');
    if (!a) return;
    e.preventDefault();
    toast(t('ui.outOfScope'));
  });
}

/** Boot a page. `render` (re)draws the page's dynamic content in the current language. */
export function boot({ page, section, render = () => {} }) {
  document.documentElement.lang = langInfo().html;
  const nav = navFor();
  if (nav) section = nav.section || nav.key;
  renderChrome({ page, section });
  markCurrentSub();
  document.querySelectorAll('.js-platform-link').forEach((a) => { a.href = PLATFORM_URL; });
  applyStaticI18n();
  wireDialogs();
  wireSearch();
  wireLangSwitch();
  wireDemoLinks();
  wireNav();
  wireBackToTop();
  pageRender = () => { render(); fixCrumb(nav); applyStaticI18n(document.getElementById('main')); };
  pageRender();
  initZhWrap();
}

export const currentLang = () => lang;
