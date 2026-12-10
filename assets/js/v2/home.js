// Demo 1 homepage, shortened to the nine blocks in Dylan's brief §4 (2026-12-08).
// Each block is a short preview that links to its full template page.
import {heroScene,heroControls,initHero} from './hero.js?v=healthy-futures-brief-21';
import {boot,t,tx,esc,icon,arrow,detail,date,time,photo,sectionTitle,partnersSection,withLang} from './core.js?v=healthy-futures-brief-21';
import {A,url} from './tpl.js?v=healthy-futures-brief-21';
import {createTemplates} from '../shared/templates.js?v=shared-16';
let stopHero=()=>{}, stopStats=()=>{};
const {H}=createTemplates(A);
const root=document.getElementById('main');
const actions=(...links)=>`<div class="section-actions">${links.join('')}</div>`;
const outline=(href,key)=>`<a class="button button-outline" href="${href}">${esc(t(key))}${arrow()}</a>`;
const eventRow=item=>`<li class="tp-date-row"><time class="tp-date" datetime="${item.date}"><span>${esc(date(item.date,{month:'short'}))}</span><strong>${Number(item.date.slice(-2))}</strong></time><div><p class="tp-tag">${esc(t('topic.'+item.topic))}</p><h4><a href="${detail(item)}">${esc(tx(item.title))}</a></h4><p class="tp-card__meta">${esc(time(item.time))}</p></div></li>`;
function render(){
 stopHero();stopStats();
 document.title=t('site.title');
 root.innerHTML=`
 <section class="hero" aria-labelledby="hero-title">
  ${heroScene()}
  <div class="hero-content"><h1 id="hero-title"><span>${esc(t('future.line1'))}</span><span>${esc(t('future.line2'))}</span></h1><a class="hero-project-link" href="${url('page',{id:'aboutSite'})}"><span>${esc(t('tpl.aboutLink'))}</span>${arrow()}</a></div>
  ${heroControls()}
 </section>
 <div class="content-textured">
 <section class="about-section about-illustrated" id="about" aria-labelledby="about-title">
  <div class="about-copy"><h2 class="sr-only" id="about-title">${esc(t('tpl.aboutLink'))}</h2><div class="tp-home-intro"><p>${esc(t('tpl.homeIntro'))}</p><a class="text-link" href="${url('how')}">${esc(t('future.learn'))}${arrow()}</a></div></div>
  <div class="about-stats"><section class="stats-section wrap" aria-labelledby="stats-title"><h2 class="sr-only" id="stats-title">${esc(t('intro.statsTitle'))}</h2><dl class="stats-grid"><div><dd>16</dd><dt>${esc(t('stat.sessions'))}</dt></div><div><dd>8</dd><dt>${esc(t('stat.topics'))}</dt></div><div><dd>128</dd><dt>${esc(t('stat.centres'))}</dt></div><div><dd class="stats-grid__period">2026–2031</dd><dt>${esc(t('stat.period'))}</dt></div></dl></section></div>
  <div class="about-artwork about-artwork--strip"><svg class="about-wave" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path fill="white" d="M0 0H1440V35C1260 105 1140 0 940 42C790 74 710 95 620 95C545 95 500 100 455 90C330 35 170 5 0 65Z"/></svg><img class="about-illustration" src="assets/img/about-community-park-v2.png" alt="" loading="lazy"></div>
 </section>
 <section class="topics-section section" id="explore"><div class="wrap">${sectionTitle('KNOW','future.explore')}${H.topicTiles()}${actions(outline(url('healthy'),'tpl.allTopicsLink'))}</div></section>
 <section class="experts-section section wrap" id="experts">${sectionTitle('ASK','future.experts')}${H.qaCards(3)}${actions(outline(url('experts'),'tpl.allExperts'))}</section>
 <section class="journey-section section wrap" id="how-it-works">${sectionTitle('TAKE PART · HOW MHAP WORKS','future.journey')}${H.steps()}${actions(outline(url('how'),'tpl.howMore'))}</section>
 <section class="events-section section" id="events"><div class="wrap">${sectionTitle('TAKE PART · ACTIVITIES','tpl.actNews')}<div class="tp-actnews"><div><h3>${esc(t('tpl.upcoming'))}</h3><ol class="tp-dates">${H.upcoming(3).map(eventRow).join('')}</ol></div><div><h3>${esc(t('tpl.latestNews'))}</h3>${H.newsCards(H.latest(2))}</div></div>${actions(outline(url('activities'),'tpl.allActivities'),outline(url('news'),'tpl.allNews'))}</div></section>
 <section class="stories-section section" id="stories"><div class="wrap">${sectionTitle('EXPERIENCE','future.stories')}${H.storyCards(3)}${actions(outline(url('stories'),'tpl.allStories'))}</div></section>
 <section class="resources-section section wrap" id="resources">${sectionTitle('FIND','future.resources')}${H.finder()}</section>
 <section class="professionals-section" id="community-partners"><div class="wrap tp-band"><div><p class="section-word" aria-hidden="true">WORK WITH US</p><h2>${esc(t('tpl.partnersBand'))}</h2><p>${esc(t('tpl.partnersBandText'))}</p></div><a class="button" href="${url('page',{id:'working'})}">${esc(t('sub.working'))}${arrow()}</a></div></section>
 ${partnersSection()}</div>`;
 stopHero=initHero();stopStats=initStats();
}
boot(render);

function initStats(){
 const section=document.querySelector('.stats-section');
 const numbers=[...section.querySelectorAll('dd')].filter(el=>/^\d+$/.test(el.textContent));// XX placeholders stay as text
 const targets=numbers.map(el=>Number(el.textContent));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches)return ()=>{};
 let frame=0;
 numbers.forEach((el,i)=>{el.setAttribute('aria-label',String(targets[i]));el.textContent='0';});
 const observer=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return;
  observer.disconnect();
  const start=performance.now();
  function tick(now){
   const progress=Math.min((now-start)/1600,1);
   const eased=1-Math.pow(1-progress,3);
   numbers.forEach((el,i)=>{el.textContent=String(Math.round(targets[i]*eased));});
   if(progress<1)frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
 },{threshold:.35});
 observer.observe(section);
 return ()=>{observer.disconnect();cancelAnimationFrame(frame);};
}
