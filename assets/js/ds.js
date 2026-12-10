// Demo 2 (Living Well) design-system page (Dylan brief §3, 2026-12-08).
// Shared layout and strings: shared/ds.js, shared/ds-strings.js. State styles: assets/css/ds.css.
import { boot, esc, icon, eventCard, eventRow, newsCard, resourceTile, storyMini, events, newsAndMedia, RESOURCES, STORIES, currentLang } from './app.js?v=living-well-brief-31';
import { head } from './tpl.js?v=living-well-brief-31';
import { dsBody, dsMeasure } from './shared/ds.js?v=shared-16';
import { dsT } from './shared/ds-strings.js?v=shared-16';

const dis = (s) => (s === 'disabled' ? ' disabled' : '');
const end = () => icon('arrow-right', 'icon--end');
const errAttrs = (s, id) => (s === 'error' ? ` aria-invalid="true" aria-describedby="${id}-e"` : '');
const errMsg = (s, id, text) => (s === 'error' ? `<p class="field__error" id="${id}-e">${icon('warning-circle')}${esc(text)}</p>` : '');

const COMP = {
  button: (s, d) => (s === 'error' ? null : `<button type="button" class="btn btn--primary ds-t"${dis(s)}>${esc(d('ds.lbl.view'))}${end()}</button>`),
  button2: (s, d) => (s === 'error' ? null : `<button type="button" class="btn btn--secondary ds-t"${dis(s)}>${esc(d('ds.lbl.all'))}</button>`),
  link: (s, d) => (['disabled', 'error'].includes(s) ? null : `<a class="link-arrow ds-t" href="#ds-states">${esc(d('ds.lbl.link'))}${icon('arrow-right')}</a>`),
  input: (s, d, id) => (s === 'active' ? null : `<div class="field"><label class="field__label" for="${id}">${esc(d('ds.lbl.search'))}</label>
    <input class="input ds-t" id="${id}" type="search" value="${s === 'error' ? '' : esc(d('ds.lbl.searchValue'))}"${dis(s)}${errAttrs(s, id)}>${errMsg(s, id, d('ds.lbl.errorText'))}</div>`),
  select: (s, d, id) => (s === 'active' ? null : `<div class="tp-field"><label for="${id}">${esc(d('ds.lbl.topic'))}</label><div class="tp-select"><select class="ds-t" id="${id}"${dis(s)}${errAttrs(s, id)}>
    ${s === 'error' ? `<option value="">${esc(d('ds.lbl.chooseTopic'))}</option>` : ''}<option>${esc(d('ds.lbl.topicValue'))}</option></select>${icon('caret-right')}</div>${errMsg(s, id, d('ds.lbl.errorSelect'))}</div>`),
  filter: (s, d) => (s === 'error' ? null : `<button type="button" class="filter-btn ds-t" aria-pressed="${s === 'active'}"${dis(s)}>${icon('check-circle')}<span>${esc(d('ds.lbl.filter'))}</span><span class="filter-btn__count">6</span></button>`),
  card: (s, d) => (['active', 'disabled', 'error'].includes(s) ? null : `<article class="tp-card tp-card--text ds-t"><div class="tp-card__body"><h4 class="tp-card__title"><a class="tp-card__link" href="#ds-states">${esc(d('ds.lbl.cardTitle'))}</a></h4><p class="tp-card__text">${esc(d('ds.lbl.cardText'))}</p></div></article>`),
  accordion: (s, d) => (['disabled', 'error'].includes(s) ? null : `<details class="tp-accordion"${s === 'active' ? ' open' : ''}><summary class="ds-t"><span>${esc(d('ds.lbl.question'))}</span>${icon('caret-right')}</summary><div class="tp-accordion__body"><p>${esc(d('ds.lbl.answer'))}</p></div></details>`),
  carousel: (s, d) => (['disabled', 'error'].includes(s) ? null : `<div class="hero-carousel${s === 'active' ? ' is-paused' : ''}" role="group" aria-label="${esc(d('ds.lbl.carousel'))}">
    <button type="button" class="hero-carousel__btn" aria-label="${esc(d('ds.lbl.prev'))}">${icon('caret-left')}</button>
    <button type="button" class="hero-carousel__btn hero-film__toggle ds-t" aria-label="${esc(d('ds.lbl.pause'))}" aria-pressed="${s === 'active'}"><span class="hero-film__symbol ds-pause" aria-hidden="true"></span></button>
    <span class="hero-carousel__dots">${[1, 2, 3].map((n) => `<button type="button" aria-current="${n === 1}"><span class="sr-only">${esc(d('ds.lbl.slide', { n }))}</span></button>`).join('')}</span>
    <button type="button" class="hero-carousel__btn" aria-label="${esc(d('ds.lbl.next'))}">${icon('caret-right')}</button></div>`),
  pagination: (s, d) => {
    if (s === 'error') return null;
    const first = s === 'disabled';
    const cur = first || s === 'active' ? 1 : 2;
    const prev = first ? `<span aria-disabled="true" class="ds-off">${icon('arrow-left')}<span class="sr-only">${esc(d('ds.lbl.prevPage'))}</span></span>`
      : `<a href="#ds-states">${icon('arrow-left')}<span class="sr-only">${esc(d('ds.lbl.prevPage'))}</span></a>`;
    return `<nav class="pagination" aria-label="${esc(d('ds.lbl.pages'))}"><ul><li>${prev}</li>
      ${[1, 2, 3].map((n) => `<li><a href="#ds-states"${n === cur ? ' aria-current="page"' : ''}${n === 3 ? ' class="ds-t"' : ''}><span class="sr-only">${esc(d('ds.lbl.page', { n }))}</span><span aria-hidden="true">${n}</span></a></li>`).join('')}
      <li><a href="#ds-states">${icon('arrow-right')}<span class="sr-only">${esc(d('ds.lbl.nextPage'))}</span></a></li></ul></nav>`;
  },
};

const disp = 'font-family:var(--font-display);font-weight:var(--weight-display);line-height:var(--leading-tight);letter-spacing:var(--tracking-display);color:var(--color-primary)';
const dispZh = 'font-family:var(--font-display);font-weight:700;line-height:1.5;letter-spacing:.1em;color:var(--color-primary)';
const A = {
  lang: currentLang, esc, icon,
  pairs: [
    ['--color-primary', '--color-bg', 'ds.tok.blue', 'ds.tok.white'],
    ['--color-text', '--color-bg', 'ds.tok.ink', 'ds.tok.white'],
    ['--color-text-muted', '--color-bg', 'ds.tok.muted', 'ds.tok.white'],
    ['--color-on-primary', '--color-primary', 'ds.tok.white', 'ds.tok.blue'],
    ['--color-on-primary', '--color-primary-hover', 'ds.tok.white', 'ds.tok.blueHover'],
    ['--color-primary', '--color-accent', 'ds.tok.blue', 'ds.tok.yellow'],
    ['--color-primary', '--color-surface-tint', 'ds.tok.blue', 'ds.tok.tint'],
    ['--color-text', '--color-surface-tint', 'ds.tok.ink', 'ds.tok.tint'],
    ['--color-error', '--color-bg', 'ds.tok.error', 'ds.tok.white'],
    ['--color-success', '--color-bg', 'ds.tok.success', 'ds.tok.white'],
    ['--jc-bright-blue', '--color-bg', 'ds.tok.bright', 'ds.tok.white'],
    ['--color-border-strong', '--color-bg', 'ds.tok.lineStrong', 'ds.tok.white'],
    ['--color-border', '--color-bg', 'ds.tok.line', 'ds.tok.white'],
  ],
  type: [
    ['ds.type.display', `font-size:var(--text-display);${disp}`, `font-size:var(--text-display);${dispZh}`],
    ['ds.type.h1', `font-size:var(--text-h1);${disp}`, `font-size:var(--text-h1);${dispZh}`],
    ['ds.type.h2', `font-size:var(--text-h2);${disp}`, `font-size:var(--text-h2);${dispZh}`],
    ['ds.type.h3', `font-size:var(--text-h3);${disp}`, `font-size:var(--text-h3);${dispZh}`],
    ['ds.type.body', 'font-size:var(--text-body);line-height:1.65', 'font-size:var(--text-body);line-height:2'],
    ['ds.type.small', 'font-size:var(--text-small);line-height:1.6', 'font-size:var(--text-small);line-height:1.8'],
    ['ds.type.caption', 'font-size:var(--text-caption);font-weight:700;color:var(--color-text-muted)', 'font-size:var(--text-caption);font-weight:700;line-height:1.7;color:var(--color-text-muted)'],
  ],
  space: [],
  comp: COMP,
  extra: (d) => {
    const [e1, e2] = events();
    const media = newsAndMedia().find((n) => n.type === 'media');
    return `<section class="ds-block" aria-labelledby="ds-cards"><h2 id="ds-cards">${esc(d('ds.cards'))}</h2><p class="ds-lead">${esc(d('ds.cardsLead'))}</p>
      <div class="ds-cardgrid">${eventCard(e1, { level: 3 })}${newsCard(media, { level: 3 })}
        <ul class="event-rows">${eventRow(e2)}</ul>
        <ul class="resource-grid" style="grid-template-columns:1fr">${resourceTile(RESOURCES[2])}</ul>
        <ul class="story-minis" style="grid-template-columns:1fr;margin:0">${storyMini(STORIES[1])}</ul></div></section>`;
  },
};

boot({
  page: 'design-system',
  render() {
    const d = dsT(currentLang());
    const title = d('ds.title2');
    document.title = `${title} | MHAP`;
    const page = document.getElementById('page');
    page.innerHTML = `${head({ eyebrow: d('ds.eyebrow'), title, lead: d('ds.lead') })}<div class="tp-body ds-page">${dsBody(A)}</div>`;
    dsMeasure(page, currentLang());
  },
});
