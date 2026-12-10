import {newsPage} from './news-list.js?v=healthy-futures-brief-21';
import {boot,t,tx,esc,icon,arrow,photo,home,detail,date,time,events,news,ITEMS,RESOURCES,WHO,QA,qaPage,shareBar,eventCard,sectionTitle,contactSection,showDialog} from './core.js?v=healthy-futures-brief-21';
import {IMG} from '../data.js?v=healthy-futures-brief-21';
const id=new URLSearchParams(location.search).get('id')||'community-walk';
const item=ITEMS.find(x=>x.id===id);
let galleryIndex=0;
const fact=(key,value,name)=>value?`<div>${icon(name)}<dt>${esc(t(key))}</dt><dd>${value}</dd></div>`:'';
function render(){
 const root=document.getElementById('main');
 if(!item){document.title=`${t('detail.notFound')} | MHAP`;root.innerHTML=`<section class="wrap empty-page"><h1>${esc(t('detail.notFound'))}</h1><a class="button" href="${home('events')}">${esc(t('future.back'))}${arrow()}</a></section>`;return;}
 document.title=`${tx(item.title)} | MHAP`;
 const event=item.type==='event';
 const related=(event?events():news()).filter(x=>x.id!==item.id).slice(0,3);
 root.innerHTML=`<div class="detail-banner"><div class="wrap"><nav class="breadcrumb" aria-label="${esc(t('ui.breadcrumb'))}"><a href="${home()}">${esc(t('nav.home'))}</a><span aria-hidden="true">/</span><a href="${home('how-it-works')}">${esc(t('nav.takePart'))}</a><span aria-hidden="true">/</span><a href="${(event?home('events'):newsPage())}">${esc(t(event?'sub.activities':'sub.updates'))}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(t('type.'+item.type))}</span></nav><div class="detail-title"><p class="category-label">${esc(t('type.'+item.type))} <span>${esc(t('topic.'+item.topic))}</span></p><h1>${esc(tx(item.title))}</h1><p>${esc(tx(item.summary))}</p></div><span class="detail-ring" aria-hidden="true"></span></div></div>
 <article class="wrap detail-article"><div class="detail-media">${photo(item.img,'',true,'(min-width: 1100px) 70vw, 100vw')}<span class="detail-yellow" aria-hidden="true"></span></div><div class="detail-layout"><aside class="event-facts" aria-labelledby="facts-title"><h2 id="facts-title">${esc(t(event?'detail.facts':'detail.info'))}</h2><dl>${fact('label.date',`<time datetime="${item.date}">${esc(date(item.date,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</time>`,'calendar-blank')}${fact('label.time',esc(time(item.time)),'clock')}${fact('label.location',esc(tx(item.location)),'map-pin')}${fact('label.language',esc(tx(item.lang)),'globe-simple')}${fact('label.source',esc(tx(item.source)),'article')}</dl>${event?`<a class="button" href="#joining">${esc(t('journey.cta'))}${arrow()}</a>`:''}<p class="sample-note">${esc(t(event?'detail.sampleNote':'detail.sampleNoteNews'))}</p></aside><div class="detail-prose"><section><p class="section-word" aria-hidden="true">${event?'The activity':'Latest update'}</p><h2>${esc(t(event?'detail.about':'future.newsAbout'))}</h2><p>${esc(tx(item.summary))}</p></section>${item.expect?.length?`<section><h2>${esc(t('detail.expect'))}</h2><ol class="expect-list">${item.expect.map((x,i)=>`<li><span aria-hidden="true">0${i+1}</span><p>${esc(tx(x))}</p></li>`).join('')}</ol></section>`:''}${event?`<section><h2>${esc(t('detail.who'))}</h2><p>${esc(tx(WHO))}</p></section><section class="joining-block" id="joining"><h2>${esc(t('detail.how'))}</h2><p>${esc(t('detail.howText'))}</p><button type="button" class="text-link" data-contact>${esc(t('pro.contact'))}${arrow()}</button></section>`:`<p class="sample-note">${esc(t('detail.sampleNoteNews'))}</p>`}</div></div>
 ${item.gallery?.length?`<section class="detail-gallery"><div class="section-title"><p class="section-word" aria-hidden="true">Gallery</p><h2>${esc(t('future.gallery'))}</h2></div><ul class="gallery-grid">${item.gallery.map((slug,i)=>`<li><button type="button" data-gallery="${i}" aria-label="${esc(t('detail.openImage'))}: ${esc(tx(IMG[slug]))}">${photo(slug)}<span>${icon('arrows-out')}</span></button></li>`).join('')}</ul></section>`:''}
 <section class="detail-resources"><h2>${esc(t('detail.relatedResources'))}</h2><ul>${RESOURCES.filter(r=>r.topic===item.topic).slice(0,2).map(r=>`<li><button type="button" data-resource="${r.id}"><span>${esc(t('res.'+r.type))}</span><strong>${esc(tx(r.title))}</strong>${arrow()}</button></li>`).join('')}</ul></section>${(qs=>qs.length?`<section class="detail-qa"><h2>${esc(t('qa.onTopic'))}</h2><ul class="link-list">${qs.map(q=>`<li><a href="${qaPage(q)}">${esc(tx(q.q))}</a></li>`).join('')}</ul></section>`:'')(QA.filter(q=>q.topic===item.topic))}${shareBar()}</article>
 <section class="related-section section"><div class="wrap">${sectionTitle('Keep exploring',event?'future.related':'detail.moreNews')}<div class="related-grid">${related.map(eventCard).join('')}</div><div class="section-actions"><a class="button button-outline" href="${(event?home('events'):newsPage())}">${icon('arrow-left')}${esc(t(event?'future.back':'detail.back'))}</a></div></div></section>${contactSection()}`;
}
function showImage(){
 const slug=item.gallery[galleryIndex];
 const img=document.getElementById('gallery-image');img.src=`assets/img/${slug}-1600.webp`;img.alt=tx(IMG[slug]);
 document.getElementById('gallery-caption').textContent=tx(IMG[slug]);
 document.getElementById('gallery-count').textContent=t('detail.imageOf',{i:galleryIndex+1,n:item.gallery.length});
}
boot(render);
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-gallery],[data-gallery-prev],[data-gallery-next]');if(!b||!item?.gallery)return;
 if(b.hasAttribute('data-gallery')){galleryIndex=Number(b.dataset.gallery);showImage();showDialog('gallery-dialog');}
 else {galleryIndex=(galleryIndex+(b.hasAttribute('data-gallery-next')?1:-1)+item.gallery.length)%item.gallery.length;showImage();}
});
document.addEventListener('keydown',e=>{if(document.getElementById('gallery-dialog').open&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();galleryIndex=(galleryIndex+(e.key==='ArrowRight'?1:-1)+item.gallery.length)%item.gallery.length;showImage();}});
