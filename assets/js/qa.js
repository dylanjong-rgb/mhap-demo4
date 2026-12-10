// Experts Answer detail (tender T-20260481 §3.2): Question → Expert answer → Practical tips →
// When to seek further help, then more answers and related activities. Sample content.
import { boot, t, tx, esc, icon, eventCard, events, shareBar } from './app.js?v=living-well-brief-31';
import { QA } from './tender.js?v=living-well-brief-31';

const id = new URLSearchParams(location.search).get('id') || QA[0].id;
const item = QA.find((q) => q.id === id);

const crumbs = (last) => `<nav class="breadcrumb" aria-label="${esc(t('ui.breadcrumb'))}"><ol>
  <li><a href="v1.html">${esc(t('nav.home'))}</a></li>
  <li><a href="v1.html#experts">${esc(t('nav.experts'))}</a></li>
  <li><span aria-current="page">${esc(last)}</span></li></ol></nav>`;

const step = (n, key, body, cls = '') => `<section class="qa-step ${cls}" aria-labelledby="qa-step-${n}">
  <span class="qa-step__num" aria-hidden="true">${n}</span>
  <div class="qa-step__body"><h2 id="qa-step-${n}">${esc(t(key))}</h2>${body}</div></section>`;

function render() {
  const root = document.getElementById('page');
  if (!item) {
    document.title = `${t('qa.notFound')} | MHAP`;
    root.innerHTML = `${crumbs(t('qa.questionLabel'))}<div class="empty-state"><h1>${esc(t('qa.notFound'))}</h1>
      <a class="btn btn--primary" href="v1.html#experts">${esc(t('qa.back'))}${icon('arrow-right', 'icon--end')}</a></div>`;
    return;
  }
  document.title = `${tx(item.q)} | MHAP`;
  const more = [...QA.filter((q) => q.id !== item.id && q.topic === item.topic), ...QA.filter((q) => q.id !== item.id && q.topic !== item.topic)].slice(0, 4);
  const sameTopic = events().filter((e) => e.topic === item.topic);
  const activities = [...sameTopic, ...events().filter((e) => e.topic !== item.topic)].slice(0, 3);

  root.innerHTML = `${crumbs(t('qa.questionLabel'))}
    <header class="qa-head">
      <p class="card__kicker"><span class="tag">${esc(t(`expert.${item.expert}`))}</span><span class="tag">${esc(t(`topic.${item.topic}`))}</span><span class="tag tag--sample">${esc(t('ui.demoNote'))}</span></p>
      <h1>${esc(tx(item.q))}</h1>
      <p class="qa-head__by">${icon('chat-circle-dots')}${esc(t('qa.answeredBy'))}: <strong>${esc(t(`expert.${item.expert}.one`))}</strong></p>
    </header>
    <div class="qa-layout">
      <article class="qa-steps">
        ${step(1, 'qa.part1', `<p class="qa-step__q">${esc(tx(item.q))}</p>`)}
        ${step(2, 'qa.part2', `<p class="qa-step__lead">${esc(tx(item.answer))}</p>`)}
        ${step(3, 'qa.part3', `<ul class="qa-tips">${item.tips.map((tip) => `<li>${icon('check-circle')}<span>${esc(tx(tip))}</span></li>`).join('')}</ul>`)}
        ${step(4, 'qa.part4', `<p>${esc(tx(item.help))}</p>`, 'qa-step--help')}
        <p class="qa-disclaimer">${icon('info')}<span>${esc(t('resources.disclaimer'))}</span></p>
        ${shareBar()}
      </article>
      <aside class="qa-aside" aria-labelledby="qa-more-title">
        <h2 id="qa-more-title">${esc(t('qa.more'))}</h2>
        <ul>${more.map((q) => `<li><a href="qa.html?id=${q.id}"><span class="qa-aside__meta">${esc(t(`expert.${q.expert}`))}</span><span class="qa-aside__q">${esc(tx(q.q))}</span>${icon('arrow-right')}</a></li>`).join('')}</ul>
        <a class="btn btn--secondary" href="v1.html#experts">${icon('arrow-left')}${esc(t('qa.back'))}</a>
      </aside>
    </div>
    <section class="detail-section" aria-labelledby="qa-activities-title">
      <h2 id="qa-activities-title">${esc(t('qa.relatedActivities'))}</h2>
      <div class="card-grid">${activities.map((e) => eventCard(e)).join('')}</div>
    </section>`;
}

boot({ page: 'qa', section: 'qa', render });
