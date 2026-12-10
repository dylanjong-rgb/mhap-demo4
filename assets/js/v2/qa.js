// Experts Answer detail: Question → Expert answer → Practical tips → When to seek further help,
// then cross-links to activities (ACT), resources (FIND) and other answers (ASK).
import {boot,t,tx,esc,arrow,home,qaPage,events,eventCard,QA,LIBRARY,libraryItem,shareBar,contactSection} from './core.js?v=healthy-futures-brief-21';
const id=new URLSearchParams(location.search).get('id')||QA[0].id;
const item=QA.find(q=>q.id===id);
boot(()=>{
 const root=document.getElementById('main');
 if(!item){document.title=`${t('qa.notFound')} | MHAP`;root.innerHTML=`<section class="wrap empty-page"><h1>${esc(t('qa.notFound'))}</h1><a class="button" href="${home('experts')}">${esc(t('qa.back'))}${arrow()}</a></section>`;return;}
 document.title=`${tx(item.q)} | MHAP`;
 const activities=events().filter(e=>e.topic===item.topic).slice(0,3);
 const resources=LIBRARY.filter(r=>r.topic===item.topic&&r.id!==item.id).slice(0,4);
 const more=[...QA.filter(q=>q.id!==item.id&&q.topic===item.topic),...QA.filter(q=>q.id!==item.id&&q.topic!==item.topic)].slice(0,3);
 root.innerHTML=`<div class="detail-banner"><div class="wrap"><nav class="breadcrumb" aria-label="${esc(t('ui.breadcrumb'))}"><a href="${home()}">${esc(t('nav.home'))}</a><span aria-hidden="true">/</span><a href="${home('experts')}">${esc(t('nav.experts'))}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(t('qa.questionLabel'))}</span></nav><div class="detail-title"><p class="category-label">${esc(t('expert.'+item.expert))} <span>${esc(t('topic.'+item.topic))}</span></p><h1>${esc(tx(item.q))}</h1></div></div></div>
 <article class="wrap qa-article">
  <section aria-labelledby="qa-answer"><p class="qa-step" aria-hidden="true">02</p><h2 id="qa-answer">${esc(t('future.qa2'))}</h2><p class="qa-lead">${esc(tx(item.answer))}</p><p class="qa-by">${esc(t('qa.answeredBy'))}: <strong>${esc(t('expert.'+item.expert+'.one'))}</strong></p></section>
  <section aria-labelledby="qa-tips"><p class="qa-step" aria-hidden="true">03</p><h2 id="qa-tips">${esc(t('future.qa3'))}</h2><ul class="qa-tips">${item.tips.map(tip=>`<li>${esc(tx(tip))}</li>`).join('')}</ul></section>
  <section class="qa-help" aria-labelledby="qa-help"><p class="qa-step" aria-hidden="true">04</p><h2 id="qa-help">${esc(t('future.qa4'))}</h2><p>${esc(tx(item.help))}</p></section>
  <p class="sample-note">${esc(t('ui.demoNote'))}. ${esc(t('footer.disclaimer'))}</p>
  ${shareBar()}
 </article>
 <section class="related-section section"><div class="wrap"><div class="section-title"><p class="section-word" aria-hidden="true">Keep exploring</p><h2>${esc(t('qa.relatedTitle'))}</h2></div>
  <div class="qa-related">
   <div><h3>${esc(t('qa.more'))}</h3><ul class="link-list qa-more">${more.map(q=>`<li><a href="${qaPage(q)}">${esc(tx(q.q))}</a></li>`).join('')}</ul></div>
   ${resources.length?`<div class="resource-library"><h3>${esc(t('qa.relatedResources'))}</h3><ul>${resources.map(libraryItem).join('')}</ul></div>`:''}
  </div>
  ${activities.length?`<h3 class="qa-related-heading">${esc(t('qa.relatedActivities'))}</h3><div class="related-grid">${activities.map(eventCard).join('')}</div>`:''}
  <div class="section-actions"><a class="button button-outline" href="${home('experts')}">${esc(t('qa.back'))}${arrow()}</a></div></div></section>${contactSection()}`;
});
