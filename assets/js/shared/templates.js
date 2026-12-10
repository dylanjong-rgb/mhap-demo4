// Page templates from Dylan's brief (2026-12-08), shared by both demos.
// Each demo passes an adapter (A) with its own strings, links, buttons, cards and page header,
// so one template keeps each demo's own look. All content is sample content.
import { ITEMS, RESOURCES, STORIES as BASE_STORIES } from '../data.js?v=shared-16';
import { QA, EXPERTS, LIBRARY_EXTRA, RESOURCE_TOPIC, STORY_CAT, STORIES_EXTRA, PLACES, CATEGORIES, DISTRICTS } from '../v2/content.js?v=shared-16';
import { ARTICLES, ARTICLE_BODY as B, FAQ, PEOPLE, CENTRES, CENTRE_ZH, PARTNER_GROUPS, EVENT_DISTRICT, STORY_BODY, STORY_PHOTOS, DOWNLOADS, VIDEO } from './samples.js?v=shared-16';
import { pageBody } from './page-bodies.js?v=shared-16';

export const TOPIC_KEYS = ['brain', 'active', 'eat', 'senses', 'mood', 'social', 'medication', 'continence'];
export const TOPIC_ICON = { brain: 'brain', active: 'person-simple-tai-chi', eat: 'cooking-pot', senses: 'headphones', mood: 'flower-lotus', social: 'users-three', medication: 'pill', continence: 'drop' };
export const TOPIC_IMG = { brain: 'topic-mind', active: 'topic-active', eat: 'topic-eat', senses: 'portrait-smile', mood: 'res-garden', social: 'topic-community', medication: 'news-friends', continence: 'intro-field' };
export const FORMATS = ['article', 'video', 'qa', 'infographic', 'download', 'tool', 'community'];
const FORMAT_ICON = { article: 'article', video: 'play-circle', qa: 'chat-circle-dots', infographic: 'image-square', download: 'download-simple', tool: 'clipboard-text', community: 'map-pin', activity: 'calendar-check', story: 'quotes' };
export const STORIES = [...BASE_STORIES.map((s) => ({ ...s, cat: STORY_CAT[s.id] })), ...STORIES_EXTRA];
const STORY_CATS = ['haStories', 'voices', 'centreStories', 'partnerStories', 'research'];
const EXPERT_ICON = { nurse: 'stethoscope', physio: 'person-simple-tai-chi', dietitian: 'cooking-pot', speech: 'headphones', psych: 'brain', research: 'book-open-text' };

// Every template lists its id, brief code and file name (used by the templates index, B8).
export const TEMPLATES = [
  ['healthy', 'A1'], ['topic', 'A2', { key: 'active' }], ['article', 'A3', { id: 'a-active' }], ['experts', 'A4'], ['how', 'A5'],
  ['library', 'A6'], ['resource', 'A7', { id: 'r-sleep' }], ['place', 'A8', { id: 'place-1' }], ['stories', 'A9'], ['story', 'A9', { id: 's-wong' }],
  ['faq', 'A10'], ['search', 'A11', { q: 'walk' }], ['home', 'A12'], ['people', 'B1'], ['centres', 'B2'], ['activities', 'B3'], ['partners', 'B4'],
  ['contact', 'B5'], ['page', 'B6', { id: 'approach' }], ['accessibility', 'B7'], ['privacy', 'B7'], ['templates', 'B8'], ['ds', '§3'],
];

export function createTemplates(A) {
  const { t, tx, esc, icon } = A;
  const state = { expert: 'all', topic: 'all', format: 'all', q: '', cat: 'all', district: 'all', shown: 8 };
  const params = new URLSearchParams(location.search);
  if (params.get('q')) state.q = params.get('q');
  for (const k of ['expert', 'topic', 'format', 'cat', 'district']) if (params.get(k)) state[k] = params.get(k);
  const zh = () => A.lang() !== 'en';

  // ---------- Records ----------
  const libHref = (r) => r.qa ? A.url('qa', { id: r.id }) : r.article ? A.url('article', { id: r.id }) : r.href === 'map' ? A.url('map') : A.url('resource', { id: r.id });
  const LIB = [
    ...ARTICLES.filter((a) => a.topic !== 'understanding').map((a) => ({ id: a.id, type: 'article', topic: a.topic, title: a.title, summary: a.summary, meta: { en: `${a.minutes} min read`, hant: `閱讀約 ${a.minutes} 分鐘`, hans: `阅读约 ${a.minutes} 分钟` }, article: true })),
    ...RESOURCES.map((r) => ({ ...r, topic: RESOURCE_TOPIC[r.id] || r.topic, type: r.type === 'guide' ? 'download' : r.type })),
    ...LIBRARY_EXTRA,
    ...QA.map((q) => ({ id: q.id, type: 'qa', topic: q.topic, title: q.q, summary: q.answer, qa: true, expert: q.expert })),
  ];
  const libMeta = (r) => r.qa ? t(`expert.${r.expert}.one`) : tx(r.meta);
  const events = () => ITEMS.filter((x) => x.type === 'event').sort((a, b) => a.date.localeCompare(b.date));
  const news = () => ITEMS.filter((x) => x.type !== 'event').sort((a, b) => b.date.localeCompare(a.date));
  const centreName = (en) => { if (!zh()) return en; const base = Object.keys(CENTRE_ZH).find((k) => en.startsWith(k)); return `${CENTRE_ZH[base][A.lang() === 'hant' ? 0 : 1]} ${en.slice(base.length + 1)}`; };

  // ---------- Building blocks ----------
  const sample = (key = 'tpl.sample') => `<p class="tp-sample">${icon('info')}<span>${esc(t(key))}</span></p>`;
  const section = (id, title, inner, { lead = '', more = '', tint = false } = {}) => `<section class="tp-section${tint ? ' tp-section--tint' : ''}" aria-labelledby="${id}">
    <div class="tp-section__head"><h2 id="${id}">${esc(title)}</h2>${more}</div>${lead ? `<p class="tp-section__lead">${esc(lead)}</p>` : ''}${inner}</section>`;
  const moreLink = (href, label) => `<a class="tp-more" href="${href}">${esc(label)}${icon('arrow-right')}</a>`;
  const card = ({ href, title, summary = '', meta = '', img = '', tag = '', level = 3, external = false }) => `<li><article class="tp-card${img ? '' : ' tp-card--text'}">
    ${img ? `<div class="tp-card__media">${A.photo(img, '(min-width: 64em) 30vw, (min-width: 40em) 45vw, 100vw')}</div>` : ''}
    <div class="tp-card__body">${tag ? `<p class="tp-tag">${tag}</p>` : ''}
      <h${level} class="tp-card__title"><a class="tp-card__link" href="${href}"${external ? ' target="_blank" rel="noopener"' : ''}>${esc(title)}</a></h${level}>
      ${summary ? `<p class="tp-card__text">${esc(summary)}</p>` : ''}${meta ? `<p class="tp-card__meta">${meta}</p>` : ''}
    </div></article></li>`;
  const grid = (items, cls = '') => `<ul class="tp-grid ${cls}">${items.join('')}</ul>`;
  const libCard = (r) => card({ href: libHref(r), title: tx(r.title), summary: tx(r.summary || ''), tag: `${icon(FORMAT_ICON[r.type])}${esc(t(`res.${r.type}`))}`, meta: esc(libMeta(r)) });
  const qaCard = (q) => card({ href: A.url('qa', { id: q.id }), title: tx(q.q), summary: tx(q.answer), tag: `${icon(EXPERT_ICON[q.expert])}${esc(t(`expert.${q.expert}.one`))}`, meta: esc(t(`topic.${q.topic}`)) });
  const articleCard = (a, withImg = true) => card({ href: A.url('article', { id: a.id }), title: tx(a.title), summary: tx(a.summary), img: withImg ? a.img : '', tag: `${icon('article')}${esc(a.topic === 'understanding' ? t('tpl.understanding') : t(`topic.${a.topic}`))}`, meta: esc(t('tpl.minutes', { n: a.minutes })) });
  // Names that already end in (sample) / （示例） are not labelled twice.
  const withSample = (name) => (/[（(](sample|示例)[）)]\s*$/i.test(name) ? name : `${name}${zh() ? '' : ' '}${t('tpl.sampleShort')}`);
  const storyCard = (s) => card({ href: A.url('story', { id: s.id }), title: tx(s.title), summary: A.lang() === 'hant' ? `「${tx(s.quote)}」` : `“${tx(s.quote)}”`, img: s.img, tag: esc(t(`story.${s.cat}`)), meta: esc(withSample(tx(s.name))) });
  const eventGrid = (list) => `<ul class="tp-grid tp-grid--events">${list.map((e) => `<li>${A.eventCard(e)}</li>`).join('')}</ul>`;
  const chips = (key, label, options) => `<div class="tp-chips" role="group" aria-label="${esc(label)}"><span class="tp-chips__label" aria-hidden="true">${esc(label)}</span>
    ${options.map(([v, l]) => `<button type="button" class="tp-chip" data-tp-filter="${key}" data-value="${v}" aria-pressed="${state[key] === v}">${esc(l)}</button>`).join('')}</div>`;
  const select = (key, label, options) => `<div class="tp-field"><label for="tp-${key}">${esc(label)}</label><div class="tp-select"><select id="tp-${key}" data-tp-select="${key}">
    ${options.map(([v, l]) => `<option value="${v}"${state[key] === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>${icon('caret-right')}</div></div>`;
  const count = (key, n) => `<p class="tp-count" role="status">${esc(t(key, { n }))}</p>`;
  const empty = (text, extra = '') => `<div class="tp-empty">${icon('info')}<div><p>${esc(text)}</p>${extra}</div></div>`;
  const topicOptions = (all = 'library.allTopics') => [['all', t(all)], ...TOPIC_KEYS.map((k) => [k, t(`topic.${k}`)])];
  const prose = (html) => `<div class="tp-prose">${html}</div>`;
  const dl = (rows) => `<dl class="tp-facts">${rows.filter(Boolean).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

  const video = (id, transcript = B.transcript, note = B.videoNote) => {
    const def = A.htmlLang();
    return `<figure class="tp-video"><video controls preload="none" playsinline poster="${VIDEO.poster}" aria-describedby="${id}-note">
      <source src="${VIDEO.src}" type="video/mp4">
      ${VIDEO.tracks.map(([code, label, file]) => `<track kind="captions" srclang="${code}" label="${label}" src="assets/video/${file}"${code === def ? ' default' : ''}>`).join('')}
    </video><figcaption id="${id}-note">${esc(tx(note))}</figcaption>
    <button type="button" class="${A.btn2} tp-transcript-toggle" aria-expanded="false" aria-controls="${id}-tr" data-tp-transcript>${icon('article')}<span>${esc(t('tpl.showTranscript'))}</span></button>
    <div class="tp-transcript" id="${id}-tr" hidden><h3>${esc(t('tpl.transcript'))}</h3><p>${esc(tx(transcript))}</p></div></figure>`;
  };
  const infographic = (id) => {
    const steps = B.steps.map(tx);
    return `<figure class="tp-infographic" aria-labelledby="${id}-cap">
      <div class="tp-infographic__art" role="img" aria-label="${esc(`${tx(B.glanceTitle)}: ${steps.map((s, i) => `${i + 1}. ${s}`).join(' ')}`)}">
        <ol aria-hidden="true">${steps.map((s, i) => `<li><span class="tp-infographic__num">${i + 1}</span><span>${esc(s)}</span></li>`).join('')}</ol></div>
      <figcaption id="${id}-cap">${esc(tx(B.glanceTitle))} ${esc(t('tpl.sampleShort'))}</figcaption>
      <details class="tp-textalt"><summary>${esc(t('tpl.textVersion'))}</summary><ol>${steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></details></figure>`;
  };
  const downloads = () => `<ul class="tp-downloads">${DOWNLOADS.map((d) => `<li><a class="tp-download" href="${d.href}" download hreflang="${d.code === 'en' ? 'en' : d.code === 'tc' ? 'zh-Hant' : 'zh-Hans'}">
    ${icon('download-simple')}<span><strong>${esc(t('tpl.download'))}: ${esc(tx(d.lang))}</strong><span class="tp-download__meta">PDF, ${d.size}</span></span></a></li>`).join('')}</ul>`;

  // ---------- Templates ----------
  const T = {};

  T.healthy = () => ({
    eyebrow: 'KNOW', title: t('nav.healthy'), lead: t('tpl.healthyLead'), crumbs: [],
    body: section('ha-understand', t('tpl.understanding'), grid(ARTICLES.filter((a) => a.topic === 'understanding').map((a) => articleCard(a))))
      + section('topics', t('sub.topics'), `<ul class="tp-topics">${TOPIC_KEYS.map((k) => `<li><a class="tp-topic" href="${A.url('topic', { key: k })}">
          <span class="tp-topic__icon">${icon(TOPIC_ICON[k])}</span><span class="tp-topic__name">${esc(t(`topic.${k}`))}</span><span class="tp-topic__desc">${esc(t(`topic.${k}.desc`))}</span>${icon('arrow-right')}</a></li>`).join('')}</ul>`, { lead: t('explore.text'), tint: true }),
  });

  T.topic = () => {
    const key = TOPIC_KEYS.includes(params.get('key')) ? params.get('key') : 'active';
    const arts = ARTICLES.filter((a) => a.topic === key);
    const qas = QA.filter((q) => q.topic === key);
    const evs = events().filter((e) => e.topic === key);
    const res = LIB.filter((r) => r.topic === key && !r.article && !r.qa);
    return {
      eyebrow: 'KNOW', title: t(`topic.${key}`), lead: t(`topic.${key}.desc`), media: TOPIC_IMG[key],
      crumbs: [[t('nav.healthy'), A.url('healthy')]],
      body: section('tp-articles', t('tpl.articles'), grid(arts.map((a) => articleCard(a))))
        + section('tp-qa', t('qa.onTopic'), qas.length ? grid(qas.map(qaCard)) : empty(t('qa.none')), { more: moreLink(A.url('experts', { topic: key }), t('tpl.allAnswers')), tint: true })
        + section('tp-events', t('qa.relatedActivities'), evs.length ? eventGrid(evs.slice(0, 3)) : empty(t('tpl.noTopicEvents'), `<a href="${A.url('activities')}">${esc(t('tpl.allActivities'))}</a>`), { more: moreLink(A.url('activities'), t('tpl.allActivities')) })
        + section('tp-res', t('qa.relatedResources'), res.length ? grid(res.map(libCard)) : empty(t('library.none')), { more: moreLink(A.url('library', { topic: key }), t('sub.library')), tint: true }),
    };
  };

  T.article = () => {
    const a = ARTICLES.find((x) => x.id === params.get('id')) || ARTICLES[4];
    const topicName = a.topic === 'understanding' ? t('tpl.understanding') : t(`topic.${a.topic}`);
    const related = ARTICLES.filter((x) => x.id !== a.id && (x.topic === a.topic || a.topic === 'understanding')).slice(0, 3);
    const relatedAll = related.length ? related : ARTICLES.filter((x) => x.id !== a.id).slice(0, 3);
    const qas = QA.filter((q) => q.topic === a.topic).slice(0, 2);
    return {
      eyebrow: 'KNOW', title: tx(a.title), lead: tx(a.summary), media: a.img,
      crumbs: [[t('nav.healthy'), A.url('healthy')], ...(a.topic === 'understanding' ? [] : [[topicName, A.url('topic', { key: a.topic })]])],
      body: `<div class="tp-article">
        <div class="tp-article__main">${prose(`
          <p class="tp-meta">${icon('clock')}${esc(t('tpl.minutes', { n: a.minutes }))} · ${esc(topicName)} · ${esc(t('tpl.sampleShort'))}</p>
          <p class="tp-lead">${esc(tx(B.intro))}</p>
          <h2>${esc(tx(B.whyTitle))}</h2><p>${esc(tx(B.why))}</p>
          <h2>${esc(tx(B.tryTitle))}</h2><ul>${B.tries.map((x) => `<li>${esc(tx(x))}</li>`).join('')}</ul>
          <h3>${esc(tx(B.hardTitle))}</h3><p>${esc(tx(B.hard))}</p>`)}
        </div>
        <aside class="tp-article__aside"><div class="tp-keypoints"><h2>${esc(t('tpl.keyPoints'))}</h2><ul>${B.points.map((x) => `<li>${icon('check-circle')}<span>${esc(tx(x))}</span></li>`).join('')}</ul></div>
          ${qas.length ? `<div class="tp-card-box"><h2>${esc(t('qa.onTopic'))}</h2><ul class="tp-toc">${qas.map((q) => `<li><a href="${A.url('qa', { id: q.id })}">${esc(tx(q.q))}</a></li>`).join('')}</ul>
            <div class="tp-actions"><a class="${A.btn2}" href="${A.url('experts', { topic: a.topic })}">${esc(t('tpl.allAnswers'))}</a></div></div>` : ''}</aside>
      </div>
      <div class="tp-media-row"><figure class="tp-figure">${A.photo(a.topic === 'understanding' ? 'topic-community' : 'event-walk', '(min-width: 64em) 560px, 100vw')}<figcaption>${esc(tx(B.caption))}</figcaption></figure>
        <div><h2>${esc(tx(B.glanceTitle))}</h2>${infographic('ig')}</div></div>
      <div class="tp-watch"><h2>${esc(tx(B.watchTitle))}</h2>${video('art-video')}</div>
      <div class="tp-media-row"><section class="tp-sources" aria-labelledby="src-title"><h2 id="src-title">${esc(t('tpl.sources'))}</h2><ol>${B.sources.map((x) => `<li>${esc(tx(x))}</li>`).join('')}</ol></section><div>${A.shareBar()}</div></div>`
        + section('art-related', t('tpl.related'), grid(relatedAll.map((x) => articleCard(x))), { tint: true }),
    };
  };

  T.experts = () => {
    const list = QA.filter((q) => (state.expert === 'all' || q.expert === state.expert) && (state.topic === 'all' || q.topic === state.topic));
    return {
      eyebrow: 'ASK', title: t('nav.experts'), lead: t('tpl.expertsLead'), crumbs: [],
      body: `<div class="tp-filters" id="by-expert">${chips('expert', t('tpl.expertType'), [['all', t('qa.all')], ...EXPERTS.map((e) => [e, t(`expert.${e}`)])])}
          ${chips('topic', t('tpl.topic'), topicOptions('qa.allTopics'))}</div>
        ${count('qa.count', list.length)}
        ${list.length ? grid(list.map(qaCard)) : empty(t('qa.none'), `<button type="button" class="${A.btn2}" data-tp-reset>${esc(t('map.clear'))}</button>`)}
        <p class="tp-note">${icon('info')}<span>${esc(t('qa.noteNoForm'))}</span></p>
        ${section('ex-people', t('sub.ourExperts'), grid(PEOPLE.experts.map((p) => person(p))), { more: moreLink(A.url('people', { set: 'experts' }), t('tpl.meetExperts')), tint: true })}`,
    };
  };

  const person = (p) => `<li><article class="tp-person"><span class="tp-person__avatar" aria-hidden="true">${esc(p.initials)}</span>
    <div><h3>${esc(tx(p.name))}</h3><p>${esc(tx(p.role))}</p>${p.expert ? `<a href="${A.url('experts', { expert: p.expert })}">${esc(t('tpl.answersBy', { who: t(`expert.${p.expert}`) }))}${icon('arrow-right')}</a>` : ''}</div></article></li>`;

  T.how = () => ({
    eyebrow: 'TAKE PART', title: t('sub.how'), lead: t('tpl.howLead'), crumbs: [[t('nav.takePart'), A.url('how')]],
    body: `<ol class="tp-steps">${[1, 2, 3, 4].map((n) => `<li class="tp-step"><span class="tp-step__num" aria-hidden="true">0${n}</span>
        <span class="tp-step__icon">${icon(['clipboard-text', 'stethoscope', 'users-three', 'hand-heart'][n - 1])}</span>
        <h2 class="tp-step__title">${esc(t(`journey.${n}.title`))}</h2><p>${esc(t(`tpl.step${n}`))}</p></li>`).join('')}</ol>
      <div class="tp-two">${prose(`<h2>${esc(t('tpl.howTitle'))}</h2><p>${esc(t('tpl.howText1'))}</p><p>${esc(t('tpl.howText2'))}</p><p>${esc(t('tpl.howText3'))}</p>
        <p class="tp-callout">${icon('info')}<span>${esc(t('tpl.noOnline'))}</span></p>`)}
        <div>${video('how-video', B.transcript, B.videoNote)}</div></div>
      ${section('how-next', t('tpl.findCentre'), `<div class="tp-actions"><a class="${A.btn}" href="${A.url('centres')}">${esc(t('sub.centres'))}${A.arrow()}</a><a class="${A.btn2}" href="${A.url('map', { cat: 'centre' })}">${esc(t('res.mapCta'))}</a><a class="${A.btn2}" href="${A.url('faq')}">${esc(t('sub.faq'))}</a></div>`, { tint: true })}`,
  });

  T.library = () => {
    const q = state.q.trim().toLocaleLowerCase();
    const list = LIB.filter((r) => (state.format === 'all' || r.type === state.format) && (state.topic === 'all' || r.topic === state.topic)
      && (!q || ['en', 'hant', 'hans'].some((l) => `${r.title[l]} ${r.summary?.[l] || ''}`.toLocaleLowerCase().includes(q))));
    const shown = list.slice(0, state.shown);
    return {
      eyebrow: 'FIND', title: t('sub.library'), lead: t('resources.text'), crumbs: [[t('nav.resources'), A.url('library')]],
      body: `<form class="tp-searchbar" role="search" data-tp-search><label for="tp-q">${esc(t('tpl.searchLibrary'))}</label><div class="tp-searchbar__row">
          <input id="tp-q" name="q" type="search" value="${esc(state.q)}" autocomplete="off"><button class="${A.btn}" type="submit">${icon('magnifying-glass')}${esc(t('search.submit'))}</button></div></form>
        <div class="tp-filters">${select('topic', t('library.topic'), topicOptions())}
          ${chips('format', t('res.format'), [['all', t('res.allFormats')], ...FORMATS.map((f) => [f, t(`res.${f}`)])])}</div>
        ${count('res.count', list.length)}
        ${list.length ? grid(shown.map(libCard)) : empty(t('library.none'), `<button type="button" class="${A.btn2}" data-tp-reset>${esc(t('map.clear'))}</button>`)}
        ${list.length > shown.length ? `<p class="tp-loadmore"><button type="button" class="${A.btn2}" data-tp-more>${esc(t('tpl.loadMore', { n: list.length - shown.length }))}</button></p>` : ''}
        ${section('lib-map', t('res.mapTitle'), `<p>${esc(t('res.mapText'))}</p><a class="${A.btn}" href="${A.url('map')}">${esc(t('res.mapCta'))}${A.arrow()}</a>`, { tint: true })}`,
    };
  };

  T.resource = () => {
    const r = LIB.find((x) => x.id === params.get('id') && !x.qa && !x.article) || LIB.find((x) => x.id === 'r-sleep');
    let main = '';
    if (r.type === 'video') main = video('res-video');
    else if (r.type === 'infographic') main = `${infographic('res-ig')}<h2>${esc(t('tpl.versions'))}</h2>${downloads()}`;
    else if (r.type === 'article') main = prose(`<p class="tp-lead">${esc(tx(B.intro))}</p><h2>${esc(tx(B.tryTitle))}</h2><ul>${B.tries.map((x) => `<li>${esc(tx(x))}</li>`).join('')}</ul>`);
    else main = `<h2>${esc(t('tpl.versions'))}</h2>${downloads()}`;
    const related = LIB.filter((x) => x.id !== r.id && (x.topic === r.topic || x.type === r.type)).slice(0, 3);
    return {
      eyebrow: 'FIND', title: tx(r.title), lead: t('library.demo'), crumbs: [[t('nav.resources'), A.url('library')], [t('sub.library'), A.url('library')]],
      body: `<div class="tp-resource"><div class="tp-resource__main">${main}${A.shareBar()}</div>
        <aside class="tp-resource__aside"><h2 class="tp-aside-title">${esc(t('tpl.details'))}</h2>${dl([
          [t('res.format'), `${icon(FORMAT_ICON[r.type])} ${esc(t(`res.${r.type}`))}`],
          [t('tpl.topic'), `<a href="${A.url('topic', { key: r.topic })}">${esc(t(`topic.${r.topic}`))}</a>`],
          [t('tpl.length'), esc(tx(r.meta))],
          (r.type === 'download' || r.type === 'tool' || r.type === 'infographic') && [t('tpl.fileType'), 'PDF, 1 KB'],
          [t('tpl.languages'), esc(t('tpl.threeLangs'))],
          r.type === 'video' && [t('tpl.captions'), esc(t('tpl.threeLangs'))],
        ])}</aside></div>
        ${section('res-related', t('qa.relatedResources'), grid(related.map(libCard)), { tint: true, more: moreLink(A.url('library'), t('sub.library')) })}`,
    };
  };

  T.place = () => {
    const p = PLACES.find((x) => x.id === params.get('id')) || PLACES[0];
    const osm = `https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lng}#map=17/${p.lat}/${p.lng}`;
    const near = PLACES.filter((x) => x.id !== p.id && (x.district === p.district || x.cat === p.cat)).slice(0, 3);
    return {
      eyebrow: 'FIND', title: tx(p.name), lead: tx(p.desc), crumbs: [[t('nav.resources'), A.url('library')], [t('map.title'), A.url('map')]],
      body: `<div class="tp-resource"><div class="tp-resource__main">
          <p class="tp-tag">${icon('map-pin')}${esc(t(`cat.${p.cat}`))} · ${esc(tx(DISTRICTS[p.district]))}</p>
          ${dl([[t('map.address'), esc(tx(p.address))], [t('map.phone'), esc(p.phone)], [t('map.hours'), esc(tx(p.hours))], [t('map.services'), esc(tx(p.services))], [t('tpl.website'), esc(t('tpl.toBeSupplied'))]])}
          ${A.shareBar()}</div>
        <aside class="tp-resource__aside"><div class="tp-card-box"><h2>${esc(t('tpl.visit'))}</h2>
          <div class="tp-actions"><a class="${A.btn}" href="${A.url('map', { place: p.id })}">${icon('map-pin')}${esc(t('tpl.viewOnMap'))}</a>
            <a class="${A.btn2}" href="${osm}" target="_blank" rel="noopener">${esc(t('tpl.osm'))}<span class="sr-only"> (${esc(t('sub.external'))})</span>${icon('arrow-square-out')}</a>
            <a class="${A.btn2}" href="${A.url('map')}">${icon('arrow-left')}${esc(t('tpl.backResults'))}</a></div></div>
          ${sample('map.sample')}</aside></div>
        ${section('place-near', t('tpl.nearby'), grid(near.map((x) => card({ href: A.url('place', { id: x.id }), title: tx(x.name), summary: tx(x.address), tag: esc(t(`cat.${x.cat}`)) }))), { tint: true })}`,
    };
  };

  T.stories = () => {
    const list = STORIES.filter((s) => state.cat === 'all' || s.cat === state.cat);
    return {
      eyebrow: 'EXPERIENCE', title: t('nav.stories'), lead: t('stories.text'), crumbs: [],
      body: `<div class="tp-filters">${chips('cat', t('story.filter'), [['all', t('story.all')], ...STORY_CATS.map((c) => [c, t(`story.${c}`)])])}</div>
        ${count('tpl.storyCount', list.length)}
        ${list.length ? grid(list.map(storyCard)) : empty(t('stories.none'), `<button type="button" class="${A.btn2}" data-tp-reset>${esc(t('story.all'))}</button>`)}`,
    };
  };

  T.story = () => {
    const s = STORIES.find((x) => x.id === params.get('id')) || STORIES[0];
    const photos = STORY_PHOTOS[s.id] || [s.img];
    const related = STORIES.filter((x) => x.id !== s.id).sort((a, b) => (b.cat === s.cat) - (a.cat === s.cat)).slice(0, 3);
    return {
      eyebrow: 'EXPERIENCE', title: tx(s.title), lead: t(`story.${s.cat}`), media: s.img,
      crumbs: [[t('nav.stories'), A.url('stories')], [t(`story.${s.cat}`), A.url('stories', { cat: s.cat })]],
      body: `<div class="tp-split"><div class="tp-story">
        <figure class="tp-quote"><blockquote><p>${esc(tx(s.quote))}</p></blockquote><figcaption><strong>${esc(tx(s.name))}</strong>, ${esc(tx(s.role))}</figcaption></figure>
        ${prose(STORY_BODY.map((x) => `<p>${esc(tx(x))}</p>`).join(''))}
        ${s.id === 's-wong' ? `<h2>${esc(t('tpl.video'))}</h2>${video('story-video')}` : ''}
        ${sample()}</div>
        <aside class="tp-aside"><div class="tp-card-box"><h2>${esc(t('tpl.photos'))}</h2>
          <ul class="tp-gallery">${photos.map((slug, i) => `<li><button type="button" class="tp-gallery__btn" data-tp-photo="${i}" data-slug="${slug}" aria-haspopup="dialog">
          ${A.photo(slug, '(min-width: 64em) 8rem, 30vw')}<span class="sr-only">${esc(t('tpl.openPhoto', { n: i + 1, total: photos.length }))}</span>${icon('arrows-out')}</button></li>`).join('')}</ul></div>
          <div class="tp-card-box"><p class="tp-tag">${esc(t(`story.${s.cat}`))}</p><p><strong>${esc(tx(s.name))}</strong><br>${esc(tx(s.role))}</p>
            <div class="tp-actions"><a class="${A.btn2}" href="${A.url('stories', { cat: s.cat })}">${esc(t('story.all'))}</a></div></div>
          ${A.shareBar()}</aside></div>
        <dialog class="tp-lightbox" aria-label="${esc(t('tpl.photoViewer'))}"><div class="tp-lightbox__inner">
          <figure><img alt=""><figcaption></figcaption></figure>
          <div class="tp-lightbox__bar"><button type="button" class="${A.btn2}" data-tp-step="-1">${icon('arrow-left')}${esc(t('tpl.prevPhoto'))}</button>
          <button type="button" class="${A.btn2}" data-tp-step="1">${esc(t('tpl.nextPhoto'))}${icon('arrow-right')}</button>
          <button type="button" class="${A.btn}" data-tp-close>${icon('x')}${esc(t('ui.close'))}</button></div></div></dialog>
        ${section('story-related', t('tpl.moreStories'), grid(related.map(storyCard)), { tint: true, more: moreLink(A.url('stories'), t('story.all')) })}`,
    };
  };

  T.faq = () => {
    const set = params.get('set') === 'partner' ? 'partner' : 'faq';
    const groups = FAQ[set];
    return {
      eyebrow: set === 'partner' ? 'WORK WITH US' : 'TAKE PART', title: t(set === 'partner' ? 'sub.partnerFaq' : 'sub.faq'), lead: t(`page.lead.${set === 'partner' ? 'partnerFaq' : 'faq'}`),
      crumbs: [[t(set === 'partner' ? 'nav.partners' : 'nav.takePart'), set === 'partner' ? A.url('page', { id: 'working' }) : A.url('how')]],
      body: `<nav class="tp-tabs" aria-label="${esc(t('tpl.faqSets'))}"><a href="${A.url('faq')}"${set === 'faq' ? ' aria-current="page"' : ''}>${esc(t('sub.faq'))}</a><a href="${A.url('faq', { set: 'partner' })}"${set === 'partner' ? ' aria-current="page"' : ''}>${esc(t('sub.partnerFaq'))}</a></nav>
        <div class="tp-split"><div class="tp-faq">${groups.map((g, gi) => `<section class="tp-faq__group" aria-labelledby="faq-${gi}"><h2 id="faq-${gi}">${esc(tx(g.cat))}</h2>
          ${g.items.map(([q, a]) => `<details class="tp-accordion"><summary><span>${esc(tx(q))}</span>${icon('caret-right')}</summary><div class="tp-accordion__body"><p>${esc(tx(a).replace(/\s*[（(](Sample answer|示例答案)[）)]\s*/, ' ').trim())}${zh() ? '' : ' '}${esc(t('tpl.sampleShort'))}</p></div></details>`).join('')}</section>`).join('')}</div>
        <aside class="tp-aside"><div class="tp-card-box"><h2>${esc(t('tpl.faqMore'))}</h2><p>${esc(t('tpl.faqAsk'))}</p>
          <div class="tp-actions"><a class="${A.btn}" href="${A.url('contact')}">${esc(t('sub.contactUs'))}${A.arrow()}</a><a class="${A.btn2}" href="${A.url('experts')}">${esc(t('nav.experts'))}</a></div></div></aside></div>`,
    };
  };

  // A11 · Search results across every content type.
  const INDEX = () => [
    ...LIB.map((r) => ({ type: r.type, topic: r.topic, title: r.title, summary: r.summary || r.meta, href: libHref(r) })),
    ...ARTICLES.filter((a) => a.topic === 'understanding').map((a) => ({ type: 'article', topic: 'understanding', title: a.title, summary: a.summary, href: A.url('article', { id: a.id }) })),
    ...ITEMS.map((i) => ({ type: 'activity', topic: i.topic, title: i.title, summary: i.summary, href: A.url('event', { id: i.id }), sub: i.type })),
    ...STORIES.map((s) => ({ type: 'story', topic: 'social', title: s.title, summary: s.quote, href: A.url('story', { id: s.id }) })),
    ...PLACES.map((p) => ({ type: 'community', topic: 'social', title: p.name, summary: p.desc, href: A.url('place', { id: p.id }) })),
  ];
  T.search = () => {
    const q = state.q.trim().toLocaleLowerCase();
    const all = q ? INDEX().filter((x) => ['en', 'hant', 'hans'].some((l) => `${x.title[l]} ${x.summary?.[l] || ''}`.toLocaleLowerCase().includes(q))) : [];
    const list = all.filter((x) => (state.format === 'all' || x.type === state.format) && (state.topic === 'all' || x.topic === state.topic));
    const help = `<ul class="tp-help"><li>${esc(t('tpl.help1'))}</li><li>${esc(t('tpl.help2'))}</li><li>${esc(t('tpl.help3'))}</li></ul>
      <p class="tp-actions"><a class="${A.btn2}" href="${A.url('healthy')}">${esc(t('nav.healthy'))}</a><a class="${A.btn2}" href="${A.url('library')}">${esc(t('sub.library'))}</a><a class="${A.btn2}" href="${A.url('activities')}">${esc(t('sub.activities'))}</a></p>`;
    return {
      eyebrow: 'FIND', title: t('tpl.searchTitle'), lead: q ? t('tpl.searchFor', { q: state.q.trim() }) : t('search.hint'), crumbs: [],
      body: `<form class="tp-searchbar" role="search" data-tp-search><label for="tp-q">${esc(t('search.label'))}</label><div class="tp-searchbar__row">
          <input id="tp-q" name="q" type="search" value="${esc(state.q)}" autocomplete="off"><button class="${A.btn}" type="submit">${icon('magnifying-glass')}${esc(t('search.submit'))}</button></div></form>
        ${q ? `<div class="tp-filters">${chips('format', t('res.format'), [['all', t('res.allFormats')], ...[...FORMATS, 'activity', 'story'].map((f) => [f, t(`res.${f}`)])])}${select('topic', t('library.topic'), [...topicOptions(), ['understanding', t('tpl.understanding')]])}</div>
        ${count('tpl.resultCount', list.length)}
        ${list.length ? `<ol class="tp-results">${list.map((x) => `<li><a class="tp-result" href="${x.href}"><span class="tp-tag">${icon(FORMAT_ICON[x.type])}${esc(t(`res.${x.type}`))}</span>
          <span class="tp-result__title">${esc(tx(x.title))}</span><span class="tp-result__text">${esc(tx(x.summary))}</span></a></li>`).join('')}</ol>`
          : empty(all.length ? t('tpl.noFiltered') : t('search.none', { q: state.q.trim() }), all.length ? `<button type="button" class="${A.btn2}" data-tp-reset>${esc(t('map.clear'))}</button>` : help)}` : help}`,
    };
  };

  T.people = () => {
    const set = params.get('set') === 'experts' ? 'experts' : 'team';
    return {
      eyebrow: 'TRUST', title: t(set === 'experts' ? 'sub.ourExperts' : 'sub.team'), lead: t(`page.lead.${set === 'experts' ? 'ourExperts' : 'team'}`), crumbs: [[t('nav.about'), A.url('page', { id: 'aboutUs' })]],
      body: `<nav class="tp-tabs" aria-label="${esc(t('tpl.peopleSets'))}"><a href="${A.url('people')}"${set === 'team' ? ' aria-current="page"' : ''}>${esc(t('sub.team'))}</a><a href="${A.url('people', { set: 'experts' })}"${set === 'experts' ? ' aria-current="page"' : ''}>${esc(t('sub.ourExperts'))}</a></nav>
        ${grid(PEOPLE[set].map(person), 'tp-grid--people')}${sample('tpl.peopleSample')}`,
    };
  };

  T.centres = () => {
    const shown = CENTRES.filter(([d]) => state.district === 'all' || d === state.district);
    return {
      eyebrow: 'TAKE PART', title: t('sub.centres'), lead: t('tpl.centresLead'), crumbs: [[t('nav.takePart'), A.url('how')]],
      body: `<div class="tp-filters tp-filters--row">${select('district', t('map.district'), [['all', t('map.allDistricts')], ...CENTRES.map(([d]) => [d, tx(DISTRICTS[d])])])}
          <a class="${A.btn}" href="${A.url('map', { cat: 'centre' })}">${icon('map-pin')}${esc(t('tpl.centresMap'))}</a></div>
        ${shown.map(([d, names]) => `<section class="tp-district" aria-labelledby="d-${d}"><h2 id="d-${d}">${esc(tx(DISTRICTS[d]))} <span class="tp-district__n">${esc(t('tpl.centreCount', { n: names.length }))}</span></h2>
          <ul class="tp-centres">${names.map((n) => `<li>${icon('buildings')}<span><strong>${esc(centreName(n))} ${esc(t('tpl.sampleShort'))}</strong><span>${esc(tx(DISTRICTS[d]))} · XXXX XXXX</span></span></li>`).join('')}</ul></section>`).join('')}
        ${sample('tpl.centresSample')}`,
    };
  };

  T.activities = () => {
    const list = events().filter((e) => (state.topic === 'all' || e.topic === state.topic) && (state.district === 'all' || EVENT_DISTRICT[e.id] === state.district));
    const months = [...new Set(list.map((e) => e.date.slice(0, 7)))];
    const fmt = (iso, o) => new Intl.DateTimeFormat(A.locale(), o).format(new Date(`${iso}T00:00:00`));
    return {
      eyebrow: 'TAKE PART', title: t('sub.activities'), lead: t('tpl.activitiesLead'), crumbs: [[t('nav.takePart'), A.url('how')]],
      body: `<div class="tp-filters tp-filters--row">${select('topic', t('library.topic'), topicOptions())}${select('district', t('map.district'), [['all', t('map.allDistricts')], ...[...new Set(Object.values(EVENT_DISTRICT))].map((d) => [d, tx(DISTRICTS[d])])])}</div>
        ${count('future.showResults', list.length)}
        ${list.length ? months.map((m) => `<section class="tp-month" aria-labelledby="m-${m}"><h2 id="m-${m}">${esc(fmt(`${m}-01`, { month: 'long', year: 'numeric' }))}</h2>
          <ol class="tp-dates">${list.filter((e) => e.date.startsWith(m)).map((e) => `<li class="tp-date-row"><time class="tp-date" datetime="${e.date}"><span>${esc(fmt(e.date, { weekday: 'short' }))}</span><strong>${new Date(`${e.date}T00:00:00`).getDate()}</strong></time>
            <div><p class="tp-tag">${esc(t(`topic.${e.topic}`))} · ${esc(tx(DISTRICTS[EVENT_DISTRICT[e.id]]))}</p><h3><a href="${A.url('event', { id: e.id })}">${esc(tx(e.title))}</a></h3>
            <p class="tp-card__meta tp-date-row__meta"><span>${icon('clock')}${esc(A.time(e.time))}</span>${e.location ? `<span>${icon('map-pin')}${esc(tx(e.location))}</span>` : ''}</p></div></li>`).join('')}</ol></section>`).join('')
          : empty(t('future.noEvents'), `<button type="button" class="${A.btn2}" data-tp-reset>${esc(t('map.clear'))}</button>`)}
        ${section('act-news', t('sub.updates'), grid(news().slice(0, 3).map((n) => card({ href: A.url('event', { id: n.id }), title: tx(n.title), summary: tx(n.summary), img: n.img, tag: `<time datetime="${n.date}">${esc(fmt(n.date, { day: 'numeric', month: 'long', year: 'numeric' }))}</time>` }))), { tint: true, more: moreLink(A.url('news'), t('sub.updates')) })}`,
    };
  };

  T.partners = () => ({
    eyebrow: 'TRUST', title: t('sub.collab'), lead: t('tpl.partnersLead'), crumbs: [[t('nav.about'), A.url('page', { id: 'aboutUs' })]],
    body: `<div class="tp-official"><div><h2>${esc(t('partners.funder'))}</h2><img src="assets/img/hkjc-logo-hd.svg" width="220" height="80" alt="${esc(t('future.logo'))}"></div>
        <div><h2>${esc(t('partners.organiser'))}</h2><img src="assets/img/jcsphpc-logo.png" width="300" height="74" alt="${esc(t('brand.org'))}"></div></div>
      ${PARTNER_GROUPS.map((g) => section(`pg-${g.key}`, tx(g.title), `<ul class="tp-logos">${g.logos.map((_, i) => `<li><span class="tp-logo-slot">${esc(t(g.key === 'service' ? 'tpl.logoService' : 'tpl.logoCentre', { n: 'ABCD'[i] }))}</span></li>`).join('')}</ul>`, { lead: tx(g.text) })).join('')}
      ${section('pg-collab', t('tpl.collabTitle'), prose(`<p>${esc(t('tpl.collabText'))}</p>`) + `<a class="${A.btn}" href="${A.url('page', { id: 'working' })}">${esc(t('sub.working'))}${A.arrow()}</a>`, { tint: true })}
      ${sample('tpl.logosSample')}`,
  });

  T.contact = () => ({
    eyebrow: 'TRUST', title: t('sub.contactUs'), lead: t('tpl.contactLead'), crumbs: [[t('nav.about'), A.url('page', { id: 'aboutUs' })]],
    body: `<div class="tp-split"><div class="tp-contact">${dl([
        [t('map.address'), esc(t('tpl.address'))],
        [t('map.phone'), 'XXXX XXXX'],
        [t('tpl.email'), 'xxxx@xxxx.edu.hk'],
        [t('tpl.officeHours'), esc(t('tpl.hours'))],
      ])}<p class="tp-note">${icon('info')}<span>${esc(t('tpl.contactNote'))}</span></p>${sample('tpl.contactSample')}</div>
      <aside class="tp-aside"><div class="tp-card-box"><h2>${esc(t('tpl.findCentre'))}</h2>
        <div class="tp-actions"><a class="${A.btn}" href="${A.url('map', { cat: 'centre' })}">${icon('map-pin')}${esc(t('tpl.centresMap'))}</a><a class="${A.btn2}" href="${A.url('centres')}">${esc(t('sub.centres'))}</a><a class="${A.btn2}" href="${A.url('faq')}">${esc(t('sub.faq'))}</a></div></div></aside></div>`,
  });

  const legal = (key, blocks) => ({
    eyebrow: 'TRUST', title: t(`tpl.${key}`), lead: t(`tpl.${key}Lead`), crumbs: [],
    body: `<div class="tp-split"><div>${prose(blocks.map(([h, p], i) => `<h2 id="${key}-${i}">${esc(t(h))}</h2>${p.map((x) => x.startsWith('ul:') ? `<ul>${t(x.slice(3)).split('|').map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : `<p>${esc(t(x))}</p>`).join('')}`).join(''))}${sample('tpl.legalSample')}</div>
      <aside class="tp-aside"><nav class="tp-card-box" aria-labelledby="${key}-toc"><h2 id="${key}-toc">${esc(t('tpl.onThisPage'))}</h2><ul class="tp-toc">${blocks.map(([h], i) => `<li><a href="#${key}-${i}">${esc(t(h))}</a></li>`).join('')}</ul></nav>
        <div class="tp-card-box"><h2>${esc(t('page.contactTitle'))}</h2><p>${esc(t('page.contactText'))}</p><div class="tp-actions"><a class="${A.btn2}" href="${A.url('contact')}">${esc(t('sub.contactUs'))}</a></div></div></aside></div>`,
  });
  T.accessibility = () => legal('a11y', [['tpl.a11yH1', ['tpl.a11yP1']], ['tpl.a11yH2', ['ul:tpl.a11yList']], ['tpl.a11yH3', ['tpl.a11yP3']], ['tpl.a11yH4', ['tpl.a11yP4']]]);
  T.privacy = () => legal('privacy', [['tpl.privH1', ['tpl.privP1']], ['tpl.privH2', ['ul:tpl.privList']], ['tpl.privH3', ['tpl.privP3']], ['tpl.privH4', ['tpl.privP4']]]);

  T.templates = () => ({
    eyebrow: 'FOR REVIEWERS', title: t('tpl.index'), lead: t('tpl.indexLead'), crumbs: [],
    body: `<div class="tp-table-wrap"><table class="tp-table"><caption class="sr-only">${esc(t('tpl.index'))}</caption><thead><tr><th scope="col">${esc(t('tpl.code'))}</th><th scope="col">${esc(t('tpl.template'))}</th><th scope="col">${esc(t('tpl.shows'))}</th></tr></thead>
      <tbody>${TEMPLATES.map(([name, code, p]) => `<tr><td>${code}</td><td><a href="${A.url(name, p)}">${esc(t(`tplname.${name}`))}</a></td><td>${esc(t(`tpldesc.${name}`))}</td></tr>`).join('')}</tbody></table></div>`,
  });

  // B6 · Standard content page: every block a CMS editor can use. Section info comes from the demo's menu.
  T.page = () => {
    const id = params.get('id') || 'approach';
    const sec = A.section(id);
    if (!sec) return { eyebrow: '', title: t('page.notFound'), crumbs: [], body: `<a class="${A.btn}" href="${A.url('home')}">${esc(t('nav.home'))}${A.arrow()}</a>` };
    const story = STORIES[1];
    const own = pageBody(id, { lang: A.lang(), esc, t, url: A.url, btn: A.btn2 });
    const figure = `<figure class="tp-figure">${A.photo(sec.img || 'topic-community', '(min-width: 64em) 560px, 100vw')}<figcaption>${esc(tx(B.caption))}</figcaption></figure>`;
    return {
      eyebrow: sec.word, title: t(`sub.${id}`), lead: t(`page.lead.${id}`), crumbs: [[sec.name, sec.href]],
      body: `<div class="tp-article"><div class="tp-article__main">${prose(own || `
          <h2>${esc(t('page.overview'))}</h2><p>${esc(t('page.sample1'))}</p>
          <h3>${esc(t('page.highlights'))}</h3><ul>${['page.h1', 'page.h2', 'page.h3'].map((k) => `<li>${esc(t(k))}</li>`).join('')}</ul>
          <h2>${esc(tx(B.tryTitle))}</h2><ol>${B.tries.map((x) => `<li>${esc(tx(x))}</li>`).join('')}</ol>`)}
        </div>
        <aside class="tp-article__aside"><div class="tp-keypoints"><h2>${esc(t('page.inSection', { section: sec.name }))}</h2>
          <ul class="tp-sibs">${sec.siblings.map(([l, h]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ul></div>
          <div class="tp-keypoints"><h2>${esc(t('page.contactTitle'))}</h2><p>${esc(t('page.contactText'))}</p><a class="${A.btn2}" href="${A.url('contact')}">${esc(t('sub.contactUs'))}</a></div></aside></div>
        <div class="tp-media-row">${figure}<figure class="tp-quote"><blockquote><p>${esc(tx(story.quote))}</p></blockquote><figcaption><strong>${esc(tx(story.name))}</strong>, ${esc(tx(story.role))}</figcaption></figure></div>
        <div class="tp-watch"><h2>${esc(t('tpl.video'))}</h2>${video('page-video')}<h2>${esc(t('tpl.downloads'))}</h2>${downloads()}</div>
        ${sample()}`,
    };
  };

  // ---------- Interaction ----------
  let photoIndex = 0;
  function showPhoto(i) {
    const btns = [...document.querySelectorAll('[data-tp-photo]')];
    photoIndex = (i + btns.length) % btns.length;
    const img = btns[photoIndex].querySelector('img');
    const box = document.querySelector('.tp-lightbox');
    box.querySelector('img').src = img.currentSrc || img.src;
    box.querySelector('img').alt = img.alt;
    box.querySelector('figcaption').textContent = `${img.alt} (${photoIndex + 1} / ${btns.length})`;
    // Arrow keys step through photos, as in the event-detail galleries.
    box.onkeydown = (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); showPhoto(photoIndex + (e.key === 'ArrowRight' ? 1 : -1)); } };
    if (!box.open) box.showModal();
  }
  function handle(e, redraw) {
    const el = e.target.closest('[data-tp-filter],[data-tp-reset],[data-tp-more],[data-tp-transcript],[data-tp-photo],[data-tp-step],[data-tp-close]');
    if (!el) return;
    if (el.dataset.tpFilter) { state[el.dataset.tpFilter] = el.dataset.value; state.shown = 8; redraw(`[data-tp-filter="${el.dataset.tpFilter}"][data-value="${el.dataset.value}"]`); }
    else if (el.hasAttribute('data-tp-reset')) { Object.assign(state, { expert: 'all', topic: 'all', format: 'all', cat: 'all', district: 'all', shown: 8 }); redraw('.tp-chip'); }
    else if (el.hasAttribute('data-tp-more')) { const n = state.shown; state.shown += 8; redraw(null, () => document.querySelectorAll('.tp-grid > li')[n]?.querySelector('a')?.focus()); }
    else if (el.hasAttribute('data-tp-transcript')) {
      const box = document.getElementById(el.getAttribute('aria-controls'));
      box.hidden = !box.hidden; el.setAttribute('aria-expanded', String(!box.hidden));
      el.querySelector('span').textContent = t(box.hidden ? 'tpl.showTranscript' : 'tpl.hideTranscript');
    } else if (el.dataset.tpPhoto) showPhoto(Number(el.dataset.tpPhoto));
    else if (el.dataset.tpStep) showPhoto(photoIndex + Number(el.dataset.tpStep));
    else if (el.hasAttribute('data-tp-close')) { el.closest('dialog').close(); document.querySelector(`[data-tp-photo="${photoIndex}"]`)?.focus(); }
  }
  function change(e, redraw) {
    const s = e.target.closest('[data-tp-select]');
    if (s) { state[s.dataset.tpSelect] = s.value; state.shown = 8; redraw(`#${s.id}`); }
  }
  function submit(e, redraw) {
    if (!e.target.matches('[data-tp-search]')) return;
    e.preventDefault();
    state.q = new FormData(e.target).get('q') || '';
    state.shown = 8;
    const url = new URL(location.href); if (state.q) url.searchParams.set('q', state.q); else url.searchParams.delete('q'); history.replaceState(null, '', url);
    redraw(null, () => { const c = document.querySelector('.tp-count, .tp-empty'); if (c) { c.tabIndex = -1; c.focus(); } });
  }
  // ---------- Homepage blocks (brief §4): short previews that link to the full templates ----------
  const hidden = (href) => [...new URL(href, location.href).searchParams].map(([k, v]) => `<input type="hidden" name="${esc(k)}" value="${esc(v)}">`).join('');
  const H = {
    topicTiles: () => `<ul class="tp-topics tp-topics--home">${TOPIC_KEYS.map((k) => `<li><a class="tp-topic" href="${A.url('topic', { key: k })}">
      <span class="tp-topic__icon">${icon(TOPIC_ICON[k])}</span><span class="tp-topic__name">${esc(t(`topic.${k}`))}</span>${icon('arrow-right')}</a></li>`).join('')}</ul>`,
    qaCards: (n = 3) => grid(QA.slice(0, n).map(qaCard)),
    storyCards: (n = 3) => grid(STORIES.slice(0, n).map(storyCard)),
    steps: () => `<ol class="tp-steps tp-steps--home">${[1, 2, 3, 4].map((n) => `<li class="tp-step"><span class="tp-step__num" aria-hidden="true">0${n}</span>
      <span class="tp-step__icon">${icon(['clipboard-text', 'stethoscope', 'users-three', 'hand-heart'][n - 1])}</span><h3 class="tp-step__title">${esc(t(`journey.${n}.title`))}</h3><p>${esc(t(`tpl.step${n}`))}</p></li>`).join('')}</ol>`,
    upcoming: (n = 3) => events().slice(0, n),
    latest: (n = 2) => news().slice(0, n),
    newsCards: (list) => grid(list.map((x) => card({ href: A.url('event', { id: x.id }), title: tx(x.title), img: x.img, tag: `<time datetime="${x.date}">${esc(new Intl.DateTimeFormat(A.locale(), { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${x.date}T00:00:00`)))}</time>` })), 'tp-grid--news'),
    finder: () => `<div class="tp-finder">
      <form class="tp-searchbar" role="search" action="${A.url('library').split('?')[0]}" method="get">${hidden(A.url('library'))}<label for="home-lib-q">${esc(t('tpl.searchLibrary'))}</label>
        <div class="tp-searchbar__row"><input id="home-lib-q" name="q" type="search" autocomplete="off"><button class="${A.btn}" type="submit">${icon('magnifying-glass')}${esc(t('search.submit'))}</button></div></form>
      <div><h3 class="tp-finder__title">${esc(t('tpl.browseFormat'))}</h3><ul class="tp-shortcuts">${FORMATS.filter((f) => f !== 'community').map((f) => `<li><a class="tp-chip" href="${A.url('library', { format: f })}">${icon(FORMAT_ICON[f])}${esc(t(`res.${f}`))}</a></li>`).join('')}</ul></div>
      <a class="${A.btn2} tp-finder__map" href="${A.url('map')}">${icon('map-pin')}${esc(t('res.mapCta'))}</a></div>`,
    more: moreLink,
  };
  return { T, H, handle, change, submit, state, LIB };
}
