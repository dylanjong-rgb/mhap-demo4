// Shared design-system page body for both demos (Dylan brief §3, 2026-12-08).
// Each demo passes an adapter: its colour pairs, type rows, extra spacing tokens and
// component samples. Samples other than "Default" are fixed pictures of a state
// (inert, styled by assets/css/ds.css); the Default sample is live.
import { dsT } from './ds-strings.js?v=shared-16';

export const STATES = ['default', 'hover', 'focus', 'active', 'disabled', 'error'];
const COMPONENTS = ['button', 'button2', 'link', 'input', 'select', 'filter', 'card', 'accordion', 'carousel', 'pagination'];
const ICONS = ['magnifying-glass', 'list', 'x', 'arrow-right', 'arrow-left', 'caret-right', 'calendar-blank', 'clock', 'map-pin', 'globe-simple',
  'person-simple-tai-chi', 'cooking-pot', 'brain', 'flower-lotus', 'users-three', 'article', 'book-open-text', 'play-circle', 'download-simple',
  'info', 'check-circle', 'warning-circle', 'quotes', 'handshake'];
const RULES = ['text', 'target', 'hover', 'focus', 'colour', 'motion', 'lang'];
const RULE_ICON = { text: 'article', target: 'check-circle', hover: 'info', focus: 'magnifying-glass', colour: 'warning-circle', motion: 'play-circle', lang: 'globe-simple' };

// A = { lang, esc, icon, pairs:[[fgVar,bgVar,fgKey,bgKey]], type:[[key, style, zhStyle]], space:[[key,var]], comp:{name:(state,d,id)=>html|null} }
export function dsBody(A) {
  const d = dsT(A.lang());
  const e = A.esc;
  const zhLang = A.lang() === 'hans' ? 'zh-Hans' : 'zh-Hant';
  const sections = [['ds-rules', 'ds.rules'], ['ds-colour', 'ds.colour'], ['ds-type', 'ds.type'], ['ds-space', 'ds.space'], ['ds-states', 'ds.states'], ['ds-icons', 'ds.icons']];
  const head = (id, key, lead) => `<h2 id="${id}">${e(d(key))}</h2>${lead ? `<p class="ds-lead">${e(d(lead))}</p>` : ''}`;

  const toc = `<nav class="ds-toc" aria-labelledby="ds-toc-title"><h2 id="ds-toc-title" class="ds-toc__title">${e(d('ds.toc'))}</h2>
    <ul>${sections.map(([id, key]) => `<li><a href="#${id}">${e(d(key))}</a></li>`).join('')}</ul></nav>`;

  const rules = `<section class="ds-block" aria-labelledby="ds-rules">${head('ds-rules', 'ds.rules', 'ds.rulesLead')}
    <ul class="ds-rules">${RULES.map((r) => `<li>${A.icon(RULE_ICON[r])}<div><h3>${e(d(`ds.rule.${r}`))}</h3><p>${e(d(`ds.rule.${r}Body`))}</p></div></li>`).join('')}</ul></section>`;

  const colour = `<section class="ds-block" aria-labelledby="ds-colour">${head('ds-colour', 'ds.colour', 'ds.colourLead')}
    <div class="ds-scroll" tabindex="0" role="region" aria-labelledby="ds-colour"><table class="ds-table"><thead><tr><th scope="col">${e(d('ds.pair'))}</th><th scope="col">${e(d('ds.ratio'))}</th><th scope="col">${e(d('ds.use'))}</th></tr></thead><tbody>
    ${A.pairs.map(([fg, bg, fk, bk]) => `<tr data-fg="${fg}" data-bg="${bg}"><th scope="row"><span class="ds-chip" style="background:var(${bg})" aria-hidden="true"><span style="background:var(${fg})"></span></span>
      <span class="ds-pairname">${e(d('ds.on', { a: d(fk), b: d(bk) }))}<code>${fg} / ${bg}</code></span></th><td class="ds-ratio" data-ds-ratio>…</td><td data-ds-pass>…</td></tr>`).join('')}
    </tbody></table></div></section>`;

  const type = `<section class="ds-block" aria-labelledby="ds-type">${head('ds-type', 'ds.type', 'ds.typeLead')}
    <div class="ds-typelist">${A.type.map(([key, style, zh]) => `<div class="ds-typerow"><p class="ds-typemeta"><strong>${e(d(key))}</strong><span data-ds-px></span></p>
      <p class="ds-typesample" style="${style}" lang="en"><span class="sr-only">${e(d('ds.english'))}: </span>${e(d('ds.sampleEn'))}</p>
      <p class="ds-typesample" style="${zh || style}" lang="${zhLang}"><span class="sr-only">${e(d('ds.chinese'))}: </span>${e(d('ds.sampleZh'))}</p></div>`).join('')}</div></section>`;

  const spaceRows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => [`--space-${n}`, `--space-${n}`]).concat(A.space.map(([k, v]) => [k, v, true]));
  const space = `<section class="ds-block" aria-labelledby="ds-space">${head('ds-space', 'ds.space', 'ds.spaceLead')}
    <ul class="ds-spaces">${spaceRows.map(([k, v, named]) => `<li><span class="ds-bar" style="width:var(${v})" aria-hidden="true"></span><span>${named ? `${e(d(k))} <code>${v}</code>` : `<code>${v}</code>`} <span data-ds-w></span></span></li>`).join('')}</ul></section>`;

  const cell = (name, state) => {
    const html = A.comp[name](state, d, `ds-${name}-${state}`);
    const label = state === 'default' ? `${d('ds.st.default')} · ${d('ds.st.live')}` : d(`ds.st.${state}`);
    if (!html) return `<div class="ds-cell ds-cell--na"><p class="ds-cell__label">${e(label)}</p><p class="ds-na">${e(d('ds.na'))}</p></div>`;
    return `<div class="ds-cell"><p class="ds-cell__label">${e(label)}</p><div class="ds-sim ds-sim--${state}"${state === 'default' ? '' : ' inert'}>${html}</div></div>`;
  };
  const states = `<section class="ds-block" aria-labelledby="ds-states">${head('ds-states', 'ds.states', 'ds.statesLead')}
    ${COMPONENTS.map((c) => `<div class="ds-comp ds-comp--${c}"><h3>${e(d(`ds.c.${c}`))}</h3>${c === 'pagination' ? `<p class="ds-note">${e(d('ds.c.paginationNote'))}</p>` : ''}
      <div class="ds-cells">${STATES.map((s) => cell(c, s)).join('')}</div></div>`).join('')}</section>`;

  const icons = `<section class="ds-block" aria-labelledby="ds-icons">${head('ds-icons', 'ds.icons', 'ds.iconsLead')}
    <ul class="ds-iconlist">${ICONS.map((i) => `<li>${A.icon(i)}<code>${i}</code></li>`).join('')}</ul></section>`;

  return `${toc}${rules}${colour}${type}${space}${states}${A.extra ? A.extra(d) : ''}${icons}`;
}

// Contrast ratio, type sizes and spacing widths, measured from the live tokens.
export function dsMeasure(root, lang) {
  const d = dsT(lang);
  const rgb = (v) => {
    const p = document.createElement('span');
    p.style.color = `var(${v})`; root.appendChild(p);
    const m = getComputedStyle(p).color.match(/[\d.]+/g).map(Number); p.remove();
    return m.slice(0, 3);
  };
  const lum = ([r, g, b]) => [r, g, b].map((c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; })
    .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
  root.querySelectorAll('tr[data-fg]').forEach((tr) => {
    const [a, b] = [lum(rgb(tr.dataset.fg)), lum(rgb(tr.dataset.bg))];
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    tr.querySelector('[data-ds-ratio]').textContent = `${ratio.toFixed(1)}:1`;
    tr.querySelector('[data-ds-pass]').textContent = d(ratio >= 4.5 ? 'ds.pass.text' : ratio >= 3 ? 'ds.pass.large' : 'ds.pass.deco');
  });
  root.querySelectorAll('.ds-typerow').forEach((row) => {
    const s = getComputedStyle(row.querySelector('.ds-typesample'));
    const lh = parseFloat(s.lineHeight) / parseFloat(s.fontSize);
    row.querySelector('[data-ds-px]').textContent = `${Math.round(parseFloat(s.fontSize))}px${lh ? ` / ${lh.toFixed(2)}` : ''}`;
  });
  root.querySelectorAll('.ds-spaces li').forEach((li) => {
    li.querySelector('[data-ds-w]').textContent = `${Math.round(li.querySelector('.ds-bar').getBoundingClientRect().width)}px`;
  });
}
