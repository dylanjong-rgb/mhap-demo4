// Original liquid mask and image/video sequence, inspired by the reference's motion.
import {photo,tx,esc,icon} from './core.js?v=healthy-futures-brief-21';
// Self-hosted media only (Dylan brief 2026-12-08: no YouTube or third-party video).
export const heroMedia = [
 {image:'hero-walk',video:'assets/video/hero-community-walk.mp4'},
 {image:'intro-field'},
 {image:'topic-active'},
];
// A media record is {image:'slug'} or {video:'assets/video/…mp4', image:'poster-slug'}.
const label = (en,hant,hans=hant)=>esc(tx({en,hant,hans}));
export function heroScene(){
 return `<picture><source media="(max-width:600px)" srcset="assets/img/hero-ginkgo-mobile.webp"><img class="hero-watercolor" src="assets/img/hero-ginkgo.webp" alt="" aria-hidden="true" width="3200" height="1800"></picture><picture><source media="(max-width:600px)" srcset="assets/img/hero-ginkgo-front-mobile.webp"><img class="hero-watercolor hero-watercolor-front" src="assets/img/hero-ginkgo-front.webp" alt="" aria-hidden="true" width="3200" height="1800"></picture><svg class="hero-defs" aria-hidden="true" width="0" height="0"><defs><clipPath id="hero-liquid-clip" clipPathUnits="objectBoundingBox"><path id="hero-liquid-path" d="M .14 .035 C .29 .055 .35 .005 .50 .018 C .66 .035 .72 .012 .86 .045 C .96 .065 .985 .18 .975 .34 C .96 .51 .995 .66 .965 .81 C .945 .96 .86 .975 .72 .96 C .56 .94 .45 .995 .29 .965 C .12 .95 .045 .975 .025 .80 C .005 .63 .035 .48 .022 .32 C .01 .13 .035 .035 .14 .035 Z"/></clipPath></defs></svg><div class="hero-stage"><div class="hero-media">${heroMedia.map((m,i)=>`<div class="hero-slide${i===0?' is-active':''}" aria-hidden="${i!==0}" ${m.video?`role="img" aria-label="${label("An older couple walking together on a neighbourhood street","一對長者在社區街道上同行","一对长者在社区街道上同行")}"`:`role="group" aria-roledescription="${label('slide','圖片','图片')}" aria-label="${i+1} / ${heroMedia.length}"`}>${photo(m.image,'',i===0,'100vw')}${m.video?`<video muted loop playsinline preload="metadata" poster="assets/img/${m.image}-1600.webp" aria-hidden="true"><source src="${esc(m.video)}" type="video/mp4"></video>`:''}</div>`).join('')}</div></div>`;
}
export function heroControls(){
 const n=heroMedia.length;
 return `<div class="hero-controls" role="group" aria-label="${label('Hero slideshow','首頁輪播','首页轮播')}"><button type="button" data-hero-step="-1" aria-label="${label('Previous slide','上一張','上一张')}">${icon('caret-left')}</button><button type="button" data-hero-pause aria-label="${label('Pause slideshow','暫停輪播','暂停轮播')}" aria-pressed="false"><span class="hero-playback-icon" aria-hidden="true"></span></button><span class="hero-dots">${heroMedia.map((_,i)=>`<button type="button" data-hero-slide="${i}" aria-label="${label('Slide','第','第')} ${i+1} / ${n}" aria-current="${i===0}"><span></span></button>`).join('')}</span><button type="button" data-hero-step="1" aria-label="${label('Next slide','下一張','下一张')}">${icon('caret-right')}</button></div>`;
}
export function initHero(){
 const hero=document.querySelector('.hero');
 const path=hero.querySelector('#hero-liquid-path');
 const slides=[...hero.querySelectorAll('.hero-slide')];
 const pause=hero.querySelector('[data-hero-pause]');
 const dots=[...hero.querySelectorAll('[data-hero-slide]')];
 const steps=[...hero.querySelectorAll('[data-hero-step]')];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=reduced.matches, held=false, visible=true, index=0, elapsed=0, phase=0, previous=0, frame;
 const controller=new AbortController();
 const on={signal:controller.signal};
 function syncVideo(){slides.forEach((s,i)=>{const playing=i===index&&!paused&&visible&&!document.hidden;const v=s.querySelector('video');if(v){v.muted=true;if(playing)v.play().catch(()=>{});else v.pause();}});}

 function show(next){index=next;elapsed=0;slides.forEach((s,i)=>{s.classList.toggle('is-active',i===index);s.setAttribute('aria-hidden',String(i!==index));});dots.forEach((d,i)=>d.setAttribute('aria-current',String(i===index)));syncVideo();}
 function state(){hero.classList.toggle('is-paused',paused);pause.setAttribute('aria-pressed',String(paused));pause.setAttribute('aria-label',tx(paused?{en:'Play slideshow',hant:'播放輪播',hans:'播放轮播'}:{en:'Pause slideshow',hant:'暫停輪播',hans:'暂停轮播'}));syncVideo();}
 pause.addEventListener('click',()=>{paused=!paused;state();},on);
 dots.forEach((d,i)=>d.addEventListener('click',()=>show(i),on));
 steps.forEach(b=>b.addEventListener('click',()=>show((index+Number(b.dataset.heroStep)+slides.length)%slides.length),on));
 // Never advance while the pointer or keyboard focus is on the hero (WCAG 2.2.2).
 hero.addEventListener('pointerenter',()=>{held=true;},on);hero.addEventListener('pointerleave',()=>{held=false;},on);
 hero.addEventListener('focusin',()=>{held=true;},on);hero.addEventListener('focusout',e=>{if(!hero.contains(e.relatedTarget))held=false;},on);
 reduced.addEventListener('change',()=>{paused=reduced.matches;state();},on);
 document.addEventListener('visibilitychange',syncVideo,on);
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;syncVideo();},{threshold:.05});observer.observe(hero);
 // Slowly changing control points bend the complete perimeter, not the photograph.
 const n=(v)=>v.toFixed(5);
 function tick(now){
  const dt=previous?Math.min(now-previous,80):0;previous=now;
  if(!paused&&visible&&!document.hidden){
   phase+=dt/1000;elapsed=held?0:elapsed+dt;
   const a=Math.sin(phase*.52),b=Math.sin(phase*.37+1.4),c=Math.cos(phase*.43);
   path.setAttribute('d',`M .14 ${n(.035+.012*a)} C .29 ${n(.055+.025*b)} .35 ${n(.025+.018*c)} .50 ${n(.026+.02*a)} C .66 ${n(.03+.023*c)} .72 ${n(.035+.02*a)} .86 .045 C .96 .065 ${n(.979+.011*b)} .18 ${n(.971+.013*a)} .34 C ${n(.975+.013*c)} .51 ${n(.978+.012*b)} .66 .965 .81 C .945 .96 .86 ${n(.97+.015*c)} .72 ${n(.96+.02*a)} C .56 ${n(.958+.025*b)} .45 ${n(.975+.015*c)} .29 .965 C .12 .95 .045 .975 .025 .80 C ${n(.022+.013*a)} .63 ${n(.03+.016*c)} .48 ${n(.025+.012*b)} .32 C .01 .13 .035 .035 .14 ${n(.035+.012*a)} Z`);
   const video=slides[index].querySelector('video');
   if(!held&&elapsed>(video?10000:6500))show((index+1)%slides.length);
  }
  frame=requestAnimationFrame(tick);
 }
 state();frame=requestAnimationFrame(tick);
 return ()=>{cancelAnimationFrame(frame);observer.disconnect();controller.abort();slides.forEach(s=>s.querySelector('video')?.pause());};
}
