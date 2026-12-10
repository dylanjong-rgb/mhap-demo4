import {boot,t,esc,home,news,eventCard,contactSection} from './core.js?v=healthy-futures-brief-21';
// Project updates listing: same compact banner as the other sub-pages, then picture cards like "More news" on a news page.
boot(()=>{
 document.title=`${t('news.title')} | MHAP`;
 document.getElementById('main').innerHTML=`<div class="detail-banner"><div class="wrap"><nav class="breadcrumb" aria-label="${esc(t('ui.breadcrumb'))}"><a href="${home()}">${esc(t('nav.home'))}</a><span aria-hidden="true">/</span><a href="${home('how-it-works')}">${esc(t('nav.takePart'))}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(t('news.title'))}</span></nav><div class="detail-title"><h1>${esc(t('news.title'))}</h1></div></div></div>
 <section class="news-index wrap" aria-label="${esc(t('news.title'))}"><div class="related-grid">${news().map(eventCard).join('')}</div><p class="sample-note">${esc(t('ui.demoNote'))}</p></section>${contactSection()}`;
});
