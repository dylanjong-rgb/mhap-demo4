// Demo 1 (Healthy Futures) design-system page (Dylan brief §3, 2026-12-08).
// Shared layout and strings: ../shared/ds.js, ../shared/ds-strings.js. State styles: assets/css/ds.css.
import { boot, esc, icon, arrow, lang, eventCard, events, contactSection } from './core.js?v=healthy-futures-brief-21';
import { head } from './tpl.js?v=healthy-futures-brief-21';
import { dsBody, dsMeasure } from '../shared/ds.js?v=shared-16';
import { dsT } from '../shared/ds-strings.js?v=shared-16';

const dis = (s) => (s === 'disabled' ? ' disabled' : '');
const field = (s, d, id, kind) => {
  const err = s === 'error';
  const attrs = `id="${id}" class="ds-t"${dis(s)}${err ? ` aria-invalid="true" aria-describedby="${id}-e"` : ''}`;
  const msg = err ? `<p class="ds-error" id="${id}-e">${icon('warning-circle')}${esc(d(kind === 'input' ? 'ds.lbl.errorText' : 'ds.lbl.errorSelect'))}</p>` : '';
  if (kind === 'input') return `<div class="tp-searchbar"><label for="${id}">${esc(d('ds.lbl.search'))}</label><div class="tp-searchbar__row"><input type="search" ${attrs} value="${err ? '' : esc(d('ds.lbl.searchValue'))}"></div>${msg}</div>`;
  return `<div class="tp-field"><label for="${id}">${esc(d('ds.lbl.topic'))}</label><div class="tp-select"><select ${attrs}>${err ? `<option value="">${esc(d('ds.lbl.chooseTopic'))}</option>` : ''}<option>${esc(d('ds.lbl.topicValue'))}</option></select>${icon('caret-right')}</div>${msg}</div>`;
};

const COMP = {
  button: (s, d) => (s === 'error' ? null : `<button type="button" class="button ds-t"${dis(s)}>${esc(d('ds.lbl.view'))}${arrow()}</button>`),
  button2: (s, d) => (s === 'error' ? null : `<button type="button" class="button button-outline ds-t"${dis(s)}>${esc(d('ds.lbl.all'))}${arrow()}</button>`),
  link: (s, d) => (['disabled', 'error'].includes(s) ? null : `<a class="text-link ds-t" href="#ds-states">${esc(d('ds.lbl.link'))}${arrow()}</a>`),
  input: (s, d, id) => (s === 'active' ? null : field(s, d, id, 'input')),
  select: (s, d, id) => (s === 'active' ? null : field(s, d, id, 'select')),
  filter: (s, d) => (s === 'error' ? null : `<button type="button" class="tp-chip ds-t" aria-pressed="${s === 'active'}"${dis(s)}>${esc(d('ds.lbl.filter'))}</button>`),
  card: (s, d) => (['active', 'disabled', 'error'].includes(s) ? null : `<article class="tp-card tp-card--text ds-t"><div class="tp-card__body"><h4 class="tp-card__title"><a class="tp-card__link" href="#ds-states">${esc(d('ds.lbl.cardTitle'))}</a></h4><p class="tp-card__text">${esc(d('ds.lbl.cardText'))}</p></div></article>`),
  accordion: (s, d) => (['disabled', 'error'].includes(s) ? null : `<details class="tp-accordion"${s === 'active' ? ' open' : ''}><summary class="ds-t"><span>${esc(d('ds.lbl.question'))}</span>${icon('caret-right')}</summary><div class="tp-accordion__body"><p>${esc(d('ds.lbl.answer'))}</p></div></details>`),
  carousel: (s, d) => (['disabled', 'error'].includes(s) ? null : `<div class="hero-controls${s === 'active' ? ' is-paused' : ''}" role="group" aria-label="${esc(d('ds.lbl.carousel'))}">
    <button type="button" aria-label="${esc(d('ds.lbl.prev'))}">${icon('caret-left')}</button>
    <button type="button" class="ds-t" aria-label="${esc(d('ds.lbl.pause'))}" aria-pressed="${s === 'active'}"><span class="hero-playback-icon" aria-hidden="true"></span></button>
    <span class="hero-dots">${[1, 2, 3].map((n) => `<button type="button" aria-label="${esc(d('ds.lbl.slide', { n }))}" aria-current="${n === 1}"><span></span></button>`).join('')}</span>
    <button type="button" aria-label="${esc(d('ds.lbl.next'))}">${icon('caret-right')}</button></div>`),
  pagination: (s, d) => {
    if (s === 'error') return null;
    const first = s === 'disabled';
    const cur = first || s === 'active' ? 1 : 2;
    const prev = first ? `<span class="ds-pager__arrow" aria-disabled="true">${icon('caret-left')}<span class="sr-only">${esc(d('ds.lbl.prevPage'))}</span></span>`
      : `<a class="ds-pager__arrow" href="#ds-states">${icon('caret-left')}<span class="sr-only">${esc(d('ds.lbl.prevPage'))}</span></a>`;
    return `<nav class="ds-pager" aria-label="${esc(d('ds.lbl.pages'))}"><ul><li>${prev}</li>
      ${[1, 2, 3].map((n) => `<li><a href="#ds-states"${n === cur ? ' aria-current="page"' : ''}${n === 3 ? ' class="ds-t"' : ''}><span class="sr-only">${esc(d('ds.lbl.page', { n }))}</span><span aria-hidden="true">${n}</span></a></li>`).join('')}
      <li><a class="ds-pager__arrow" href="#ds-states">${icon('caret-right')}<span class="sr-only">${esc(d('ds.lbl.nextPage'))}</span></a></li></ul></nav>`;
  },
};

const A = {
  lang: () => lang, esc, icon,
  pairs: [
    ['--future-blue', '--future-paper', 'ds.tok.blue', 'ds.tok.white'],
    ['--future-ink', '--future-paper', 'ds.tok.ink', 'ds.tok.white'],
    ['--future-muted', '--future-paper', 'ds.tok.muted', 'ds.tok.white'],
    ['--future-green-text', '--future-paper', 'ds.tok.greenText', 'ds.tok.white'],
    ['--future-green-text', '--future-mint', 'ds.tok.greenText', 'ds.tok.mint'],
    ['--future-blue', '--future-cream', 'ds.tok.blue', 'ds.tok.cream'],
    ['--future-blue', '--future-yellow', 'ds.tok.blue', 'ds.tok.yellow'],
    ['--future-paper', '--future-blue', 'ds.tok.white', 'ds.tok.blue'],
    ['--future-paper', '--jc-blue-hover', 'ds.tok.white', 'ds.tok.blueHover'],
    ['--color-error', '--future-paper', 'ds.tok.error', 'ds.tok.white'],
    ['--future-green', '--future-paper', 'ds.tok.green', 'ds.tok.white'],
    ['--color-border-strong', '--future-paper', 'ds.tok.lineStrong', 'ds.tok.white'],
    ['--future-line', '--future-paper', 'ds.tok.line', 'ds.tok.white'],
  ],
  type: [
    ['ds.type.display', 'font-family:var(--font-display);font-weight:var(--weight-display);font-size:clamp(38px,4vw,68px);line-height:1.1;letter-spacing:-.035em;color:var(--future-blue)',
      'font-family:var(--font-display);font-weight:700;font-size:clamp(38px,4vw,68px);line-height:1.35;color:var(--future-blue)'],
    ['ds.type.h1', 'font-family:var(--font-display);font-weight:var(--weight-display);font-size:clamp(30px,calc(1.6rem + 1.6vw),50px);line-height:1.12;color:var(--future-blue)',
      'font-family:var(--font-display);font-weight:700;font-size:clamp(30px,calc(1.6rem + 1.6vw),50px);line-height:1.4;color:var(--future-blue)'],
    ['ds.type.h2', 'font-family:var(--font-display);font-weight:var(--weight-display);font-size:clamp(29px,3.25vw,46px);line-height:1.2;color:var(--future-blue)',
      'font-family:var(--font-display);font-weight:700;font-size:clamp(29px,3.25vw,46px);line-height:1.45;color:var(--future-blue)'],
    ['ds.type.h3', 'font-family:var(--font-display);font-weight:var(--weight-display);font-size:24px;line-height:1.35;color:var(--future-blue)',
      'font-family:var(--font-display);font-weight:700;font-size:24px;line-height:1.5;color:var(--future-blue)'],
    ['ds.type.body', 'font-size:var(--ds-body);line-height:1.75', 'font-size:var(--ds-body);line-height:2'],
    ['ds.type.small', 'font-size:16px;line-height:1.6', 'font-size:16px;line-height:1.8'],
    ['ds.type.caption', 'font-size:15px;line-height:1.5;font-weight:600;color:var(--future-muted)', 'font-size:15px;line-height:1.7;font-weight:600;color:var(--future-muted)'],
  ],
  space: [['ds.space.gutter', '--future-gutter'], ['ds.space.section', '--future-gap']],
  comp: COMP,
  extra: (d) => {
    const [e1, e2] = events();
    return `<section class="ds-block" aria-labelledby="ds-cards"><h2 id="ds-cards">${esc(d('ds.cards'))}</h2><p class="ds-lead">${esc(d('ds.cardsLead'))}</p>
      <div class="ds-cardgrid">${eventCard(e1)}${eventCard(e2)}</div></section>`;
  },
};

boot(() => {
  const d = dsT(lang);
  const title = d('ds.title1');
  document.title = `${title} | MHAP`;
  const main = document.getElementById('main');
  main.innerHTML = `${head({ title, lead: d('ds.lead') })}<div class="wrap tp-body ds-page">${dsBody(A)}</div>${contactSection()}`;
  dsMeasure(main, lang);
});
