// Demo 1 landing page (2026-12-10, round 2): layout after the user's second reference (corp.aniera.jp).
// Hero (round 4, user: after mcares.co.jp): the video fills a rounded frame inset from the screen edge, the
// headline sits white in the middle, a news pill sits bottom right. The hero stays put while the page slides
// up over it; as it is covered it eases back a little. No loader (user, 2026-12-10).
// Round 3 (user, after recruit.haruokakai.or.jp): same hero and effects; sections take that site's
// structure and shapes — big English section words, cloud edges, a photo banner, rounded rows with arrow blocks.
// Kept from round 1 (user): the scroll effects — text and cards rise in, photos drift inside their frames,
// big outlined words slide sideways, colour panels widen to full width as they arrive, figures count up.
// All content comes from Demo 1 (core.js / shared templates). Reduced motion: no scroll motion, video paused
// until the visitor presses play; the video always has its own pause button (WCAG 2.2.2).
import {boot,t,tx,esc,arrow,date,time,photo,detail,partnersSection} from './core.js?v=healthy-futures-brief-21';
import {A,url} from './tpl.js?v=healthy-futures-brief-21';
import {createTemplates} from '../shared/templates.js?v=shared-16';

const {H}=createTemplates(A);
const root=document.getElementById('main');
const L=(en,hant,hans=hant)=>tx({en,hant,hans});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let stop=()=>{};

const leaf=(n,cls)=>`<img class="lp-leaf ${cls}" src="assets/img/leaves/leaf-${String(n).padStart(2,'0')}.webp" alt="" width="200" height="200" decoding="async">`;
// Leaves that float past while scrolling (different speeds give depth). Decorative.
const drift=(n,x,y,w,r,speed)=>`<img class="lp-drift" data-speed="${speed}" style="--x:${x}%;--y:${y}%;--w:${w}px;--r:${r}deg" src="assets/img/leaves/leaf-${String(n).padStart(2,'0')}.webp" alt="" width="200" height="200" loading="lazy" decoding="async">`;
// Full-section background photo, toned to the section colour (decorative).
const duo=(slug,cls='')=>`<div class="lp-duo ${cls}" aria-hidden="true">${photo(slug,'',false,'100vw').replace(/alt="[^"]*"/,'alt=""')}</div>`;
const head=(id,word,title,cls='')=>`<header class="lp-head ${cls}"><p class="lp-word lp-up" aria-hidden="true">${esc(word)}</p><h2 id="${id}" class="lp-up"><span class="lp-mark" aria-hidden="true"></span>${esc(title)}</h2></header>`;
// Tilted photos with a white border that float at their own speed (decorative), after the reference's interview banner.
const polaroid=(slug,x,y,w,r,speed)=>`<img class="lp-drift lp-polaroid" data-speed="${speed}" style="--x:${x}%;--y:${y}%;--w:${w}px;--r:${r}deg" src="assets/img/${slug}-800.webp" alt="" width="800" height="600" loading="lazy" decoding="async">`;
const more=(href,label,cls='')=>`<a class="lp-pill ${cls}" href="${href}">${esc(label)}${arrow()}</a>`;
const fmt=d=>date(d,{day:'numeric',month:'short',year:'numeric'});
// Rows after the reference's TOPICS list: date + label, title, and an arrow block on the right.
const trow=(href,d,tag,title,meta='')=>`<li class="lp-up"><a class="lp-trow" href="${href}"><span class="lp-trow__body"><span class="lp-trow__top"><time datetime="${d}">${esc(fmt(d))}</time><span class="lp-tag">${esc(tag)}</span></span><span class="lp-trow__title">${esc(title)}</span>${meta?`<span class="lp-trow__meta">${esc(meta)}</span>`:''}</span><span class="lp-trow__go" aria-hidden="true">${arrow()}</span></a></li>`;
const eventRow=item=>trow(detail(item),item.date,t('topic.'+item.topic),tx(item.title),time(item.time));
const newsRow=item=>trow(detail(item),item.date,L('Project update','計劃消息','计划消息'),tx(item.title));

// Design system (basic). Shown on its own page (design-system page, opened from the footer), not on the homepage.
const dsSection=()=>`
   <section class="lp-ds" id="design-system" aria-labelledby="lp-ds-title">
    <div class="lp-wrap">
     ${head('lp-ds-title',L('DESIGN SYSTEM','設計系統','设计系统'),L('The basics behind this page','本頁的基礎設計規範','本页的基础设计规范'))}
     <div class="lp-ds__grid">
      <div class="lp-ds__block lp-ds__block--wide"><h3>${esc(L('Colour','顏色','颜色'))}</h3><ul class="lp-ds__swatches">${[
        ['--future-blue',L('Navy · primary','深藍 · 主色','深蓝 · 主色')],['--future-yellow',L('Yellow · accent','黃色 · 強調','黄色 · 强调')],['--lp-gold',L('Ginkgo gold','銀杏金','银杏金')],
        ['--future-green-text',L('Green · labels','綠色 · 標籤','绿色 · 标签')],['--future-ink',L('Ink · body text','墨色 · 內文','墨色 · 正文')],['--future-cream',L('Cream · surface','米色 · 底色','米色 · 底色')],
        ['--future-blue-soft',L('Soft blue · hover','淺藍 · 懸停','浅蓝 · 悬停')],['--lp-warm',L('Warm grey · panel','暖灰 · 面板','暖灰 · 面板')]
       ].map(([v,n])=>`<li><span class="lp-ds__chip" style="background:var(${v})"></span><strong>${esc(n)}</strong><code data-token="${v}">${v}</code></li>`).join('')}</ul></div>
      <div class="lp-ds__block lp-ds__block--wide"><h3>${esc(L('Type','字體','字体'))}</h3><div class="lp-ds__type">
        <div><p class="lp-word" aria-hidden="true">${esc(L('ABOUT','關於我們','关于我们'))}</p><code>${esc(L('Section word · 44–92px','段落大字 · 44–92px','段落大字 · 44–92px'))}</code></div>
        <div><p class="lp-ds__h1">${esc(t('future.line1'))}</p><code>H1 · 40–132px</code></div>
        <div><p class="lp-ds__h2"><span class="lp-mark" aria-hidden="true"></span>${esc(t('future.experts'))}</p><code>H2 · 22–30px</code></div>
        <div><p class="lp-lead">${esc(L('Body text stays large and calm for older readers.','內文保持大字、舒適，方便長者閱讀。','正文保持大字、舒适，方便长者阅读。'))}</p><code>${esc(L('Body · 19–24px, line height 1.8','內文 · 19–24px，行高 1.8','正文 · 19–24px，行高 1.8'))}</code></div>
      </div></div>
      <div class="lp-ds__block"><h3>${esc(L('Buttons','按鈕','按钮'))}</h3><div class="lp-ds__row"><button type="button" class="lp-pill">${esc(L('Outline','描邊','描边'))}${arrow()}</button><button type="button" class="lp-pill lp-pill--solid">${esc(L('Solid','實色','实色'))}${arrow()}</button></div><div class="lp-ds__row lp-ds__row--navy"><button type="button" class="lp-pill lp-pill--light">${esc(L('On navy','深藍底','深蓝底'))}${arrow()}</button><button type="button" class="lp-pill lp-pill--hero">${esc(L('Hero','首屏','首屏'))}${arrow()}</button></div><p class="lp-ds__note">${esc(L('56px tall, pill shape; on hover the fill changes and the arrow moves.','高 56px、膠囊形；懸停時換底色，箭頭移動。','高 56px、胶囊形；悬停时换底色，箭头移动。'))}</p></div>
      <div class="lp-ds__block"><h3>${esc(L('Labels and marks','標籤與標記','标签与标记'))}</h3><div class="lp-ds__row"><span class="lp-badge">${esc(L('Latest','最新','最新'))}</span><span class="lp-tag">${esc(L('Project update','計劃消息','计划消息'))}</span><span class="lp-mark" aria-hidden="true"></span>${leaf(2,'lp-ds__leaf')}</div><p class="lp-ds__note">${esc(L('Two-leaf mark before every heading; ginkgo leaves as the only decoration.','每個標題前有雙葉標記；裝飾只用銀杏葉。','每个标题前有双叶标记；装饰只用银杏叶。'))}</p></div>
      <div class="lp-ds__block"><h3>${esc(L('Shapes','形狀','形状'))}</h3><div class="lp-ds__row lp-ds__shapes"><span class="lp-ds__shape lp-ds__shape--card"></span><span class="lp-ds__shape lp-ds__shape--frame"></span><span class="lp-ds__shape lp-ds__shape--arc"></span><span class="lp-ds__shape lp-ds__shape--pill"></span></div><p class="lp-ds__note">${esc(L('Cards 18–28px corners, photo frames with one large corner, arc bands, pill buttons.','卡片圓角 18–28px，相框有一個大圓角，弧形色帶，膠囊按鈕。','卡片圆角 18–28px，相框有一个大圆角，弧形色带，胶囊按钮。'))}</p></div>
      <div class="lp-ds__block"><h3>${esc(L('Motion','動態','动态'))}</h3><ul class="lp-ds__list">${[
        L('Text and cards rise in once (1s).','文字與卡片升起一次（1 秒）。','文字与卡片升起一次（1 秒）。'),
        L('Photos drift slightly inside their frames.','照片在框內輕微移動。','照片在框内轻微移动。'),
        L('Colour bands widen to full width.','色帶展開至全寬。','色带展开至全宽。'),
        L('All motion stops with “reduce motion”.','開啟「減少動態」時全部停止。','开启“减少动态”时全部停止。')
       ].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
     </div>
    </div>
   </section>`.replace('<h2 id="lp-ds-title"','<h1 id="lp-ds-title"').replace(/(<h1 id="lp-ds-title"[\s\S]*?)<\/h2>/,'$1</h1>');

// The homepage and the design system page link to each other; both keep the chosen language.
const DS=document.body.classList.contains('lp-dspage');
const page=f=>{const l=new URL(location.href).searchParams.get('lang');return l?`${f}?lang=${l}`:f;};
const pageLinks=()=>{const {home,ds}=document.body.dataset;
 const d=document.querySelector('#site-footer a[href*="v2-design-system"]');if(d){d.href=page(ds);d.dataset.go='';}
 document.querySelectorAll('#site-top .head-brand, #site-footer .brand').forEach(a=>{a.href=page(home);a.dataset.go='';});};

function render(){
 if(DS){stop();
  document.title=L('Design system | MHAP','設計系統 | MHAP','设计系统 | MHAP');
  root.innerHTML=`<div class="lp lp-dsp" id="lp"><div class="lp-wrap lp-dsp__back"><a class="lp-pill lp-pill--back" data-go href="${page(document.body.dataset.home)}">${arrow()}${esc(L('Back to homepage','返回主頁','返回主页'))}</a></div>${dsSection()}</div>
 <button type="button" class="lp-top" data-top><svg class="icon" aria-hidden="true" focusable="false"><use href="assets/icons.svg#arrow-right"></use></svg><span>${esc(t('future.backTop'))}</span></button>`;
  pageLinks();stop=start();return;}
 stop();
 document.title=L('MHAP | Healthy Ageing in Action','MHAP | 健康樂齡 · 實踐行動','MHAP | 健康乐龄 · 实践行动');
 const news=H.latest(4), top=news[0];
 root.innerHTML=`
 <div class="lp" id="lp">
  <section class="lp-hero" aria-labelledby="lp-title">
   <div class="lp-hero__frame">
    <video muted loop playsinline preload="metadata" poster="assets/img/hero-walk-1600.webp" aria-hidden="true"><source src="assets/video/hero-community-walk.mp4" type="video/mp4"></video>
    <div class="lp-hero__copy">
     <h1 id="lp-title"><span>${esc(t('future.line1'))}</span> <span>${esc(t('future.line2'))}</span></h1>
     <p class="lp-hero__by">${esc(L('Multicomponent Healthy Ageing Package','多元健康樂齡計劃','多元健康乐龄计划'))}<span>${esc(L('CUHK Jockey Club School of Public Health and Primary Care','香港中文大學賽馬會公共衞生及基層醫療學院','香港中文大学赛马会公共卫生及基层医疗学院'))}</span></p>
     <p>${more(url('page',{id:'aboutSite'}),t('tpl.aboutLink'),'lp-pill--hero')}</p>
    </div>
    <button type="button" class="lp-video-btn" aria-pressed="false"><span aria-hidden="true"></span></button>
    <a class="lp-news-pill" href="${detail(top)}"><time datetime="${top.date}">${esc(fmt(top.date))}</time><span class="lp-news-pill__title">${esc(tx(top.title))}</span>${arrow()}</a>
   </div>
  </section>

  <div class="lp-content">
   <section class="lp-about" id="lp-message" aria-labelledby="lp-about-title">
    ${drift(17,46,8,54,30,.9)}${drift(21,4,86,40,60,1.3)}
    <div class="lp-wrap lp-about__grid">
     <div class="lp-about__text">
      <p class="lp-word lp-up" aria-hidden="true">${esc(L('ABOUT','關於我們','关于我们'))}</p>
      <h2 id="lp-about-title" class="lp-up"><span class="lp-mark" aria-hidden="true"></span>${esc(t('tpl.aboutLink'))}</h2>
      <p class="lp-lead lp-up">${esc(t('tpl.homeIntro'))}</p>
      <dl class="lp-stats" aria-label="${esc(t('intro.statsTitle'))}"><div class="lp-up"><dd data-count="16">16</dd><dt>${esc(t('stat.sessions'))}</dt></div><div class="lp-up"><dd data-count="8">8</dd><dt>${esc(t('stat.topics'))}</dt></div><div class="lp-up"><dd data-count="128">128</dd><dt>${esc(t('stat.centres'))}</dt></div><div class="lp-up"><dd>2026–2031</dd><dt>${esc(t('stat.period'))}</dt></div></dl>
      <p class="lp-up">${more(url('how'),t('future.learn'))}</p>
     </div>
     <div class="lp-about__photos" aria-hidden="true"><div class="lp-frame lp-up">${photo('res-stretch','',false,'(min-width: 1024px) 34vw, 70vw')}</div><div class="lp-frame lp-up" style="--d:.2s">${photo('portrait-smile','',false,'(min-width: 1024px) 20vw, 45vw')}</div></div>
    </div>
   </section>
   <section class="lp-panel lp-panel--navy lp-widen lp-round" id="explore" aria-labelledby="lp-topics-title">
    <div class="lp-wrap">${head('lp-topics-title',L('TOPICS','健康樂齡','健康乐龄'),t('future.explore'),'lp-head--center')}<div class="lp-cards">${H.topicTiles()}</div><p class="lp-center lp-up">${more(url('healthy'),t('tpl.allTopicsLink'),'lp-pill--light')}</p></div>
   </section>

   <section class="lp-plain" id="resources" aria-labelledby="lp-res-title">
    ${drift(2,92,10,80,-30,.6)}
    <div class="lp-wrap lp-split lp-split--res"><div>${head('lp-res-title',L('RESOURCES','資源','资源'),t('future.resources'),'lp-head--cloud')}<div class="lp-up lp-dotted">${H.finder()}</div></div><figure class="lp-frame lp-frame--portrait lp-up">${photo('res-garden','',false,'(min-width: 1024px) 40vw, 100vw')}</figure></div>
   </section>

   <section class="lp-plain lp-plain--grey lp-widen lp-round lp-photobg" id="experts" aria-labelledby="lp-qa-title">
    <div class="lp-photobg__img lp-frame" aria-hidden="true">${photo('topic-mind','',false,'100vw')}</div>
    <div class="lp-wrap">${head('lp-qa-title',L('EXPERTS','專家解答','专家解答'),t('future.experts'),'lp-head--center')}<div class="lp-cards">${H.qaCards(3)}</div><p class="lp-center lp-up">${more(url('experts'),t('tpl.allExperts'),'lp-pill--light')}</p></div>
   </section>

   <section class="lp-plain" id="stories" aria-labelledby="lp-stories-title">
    <div class="lp-wrap">
     <div class="lp-banner lp-widen">
      ${polaroid('story-wong',4,14,190,-8,.5)}${polaroid('story-lee',14,58,170,6,1)}${polaroid('story-grandpa',80,10,200,7,.7)}${polaroid('portrait-smile',72,56,170,-6,1.2)}
      <div class="lp-banner__text"><p class="lp-word lp-word--light lp-up" aria-hidden="true">${esc(L('STORIES','故事分享','故事分享'))}</p><h2 id="lp-stories-title" class="lp-up"><span class="lp-mark" aria-hidden="true"></span>${esc(t('future.stories'))}</h2><p class="lp-up">${more(url('stories'),t('tpl.allStories'),'lp-pill--light')}</p></div>
     </div>
     <div class="lp-cards lp-cards--num">${H.storyCards(3)}</div>
    </div>
   </section>

   <section class="lp-panel lp-panel--yellow lp-cloud lp-widen" id="how-it-works" aria-labelledby="lp-steps-title">
    ${duo('event-walk','lp-duo--yellow')}
    <div class="lp-wrap">${head('lp-steps-title',L('HOW IT WORKS','參與流程','参与流程'),t('future.journey'),'lp-head--center')}<div class="lp-cards">${H.steps()}</div><p class="lp-center lp-up">${more(url('how'),t('tpl.howMore'))}</p></div>
   </section>

   <section class="lp-plain lp-arc-next" id="events" aria-labelledby="lp-news-title">
    ${duo('news-market','lp-duo--soft')}
    <div class="lp-wrap lp-topics">
     <div class="lp-topics__side">${head('lp-news-title',L('NEWS','活動消息','活动消息'),t('tpl.actNews'),'lp-head--cloud')}<p class="lp-actions lp-up">${more(url('activities'),t('tpl.allActivities'))}${more(url('news'),t('tpl.allNews'))}</p><figure class="lp-frame lp-side-photo lp-up" aria-hidden="true">${photo('event-taichi','',false,'(min-width: 1024px) 30vw, 100vw')}</figure></div>
     <div>
      <h3 class="lp-up">${esc(t('tpl.latestNews'))}</h3><ul class="lp-trows">${news.slice(0,3).map(newsRow).join('')}</ul>
      <h3 class="lp-up">${esc(t('tpl.upcoming'))}</h3><ul class="lp-trows">${H.upcoming(3).map(eventRow).join('')}</ul>
     </div>
    </div>
   </section>

   <section class="lp-cta lp-cloud lp-widen" id="contact" aria-labelledby="lp-talk-title">
    ${duo('news-friends','lp-duo--navy')}
    <div class="lp-wrap lp-cta__cards">
     <div class="lp-cta__card lp-up"><p class="lp-cta__word" aria-hidden="true">${esc(L('CONTACT','聯絡我們','联络我们'))}</p><h2 id="lp-talk-title">${esc(t('future.contact'))}</h2><p>${esc(t('future.contactText'))}</p><button type="button" class="lp-pill lp-pill--solid" data-contact>${esc(t('pro.contact'))}${arrow()}</button></div>
     <div class="lp-cta__card lp-up" id="community-partners" style="--d:.15s"><p class="lp-cta__word" aria-hidden="true">${esc(L('WORK WITH US','與我們合作','与我们合作'))}</p><h2>${esc(t('tpl.partnersBand'))}</h2><p>${esc(t('tpl.partnersBandText'))}</p>${more(url('page',{id:'working'}),t('sub.working'),'lp-pill--solid')}</div>
    </div>
   </section>

   <div class="lp-partners lp-arc-next">${partnersSection().replace('<p class="section-word" aria-hidden="true">TRUST · PARTNERS</p>',`<p class="lp-word" aria-hidden="true">${esc(L('PARTNERS','合作夥伴','合作伙伴'))}</p>`)}</div>
  </div>
 </div>
 <button type="button" class="lp-top" data-top><svg class="icon" aria-hidden="true" focusable="false"><use href="assets/icons.svg#arrow-right"></use></svg><span>${esc(t('future.backTop'))}</span></button>`;
 pageLinks();
 stop=start();
}

function start(){
 const lp=document.getElementById('lp'), hero=lp.querySelector('.lp-hero');
 const video=lp.querySelector('video'), btn=lp.querySelector('.lp-video-btn');
 const ac=new AbortController(), on={signal:ac.signal};
 const header=document.getElementById('site-top');
 const setHdr=()=>document.documentElement.style.setProperty('--lp-hdr',`${header.offsetHeight}px`);
 setHdr();addEventListener('resize',setHdr,on);

 // Muted background video: plays at once, never by itself with reduced motion; pausable at any time.
 let paused=reduced.matches;
 const sync=()=>{if(!video)return;btn.setAttribute('aria-pressed',String(paused));btn.setAttribute('aria-label',paused?L('Play background video','播放背景影片','播放背景影片'):L('Pause background video','暫停背景影片','暂停背景影片'));if(paused||document.hidden)video.pause();else video.play().catch(()=>{});};
 btn?.addEventListener('click',()=>{paused=!paused;sync();},on);
 document.addEventListener('visibilitychange',sync,on);
 sync();
 // Gentle opening: the frame widens from a smaller rounded card to its place, the headline rises.
 requestAnimationFrame(()=>requestAnimationFrame(()=>lp.classList.add('is-ready')));

 // Homepage-only demo (user, 2026-12-10): links and forms keep their hover states but do not leave the page;
 // only links to a place on this page (#…) still work. Buttons (language, video, contact) work as usual.
 document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(a&&!a.getAttribute('href').startsWith('#')&&!a.hasAttribute('data-go'))e.preventDefault();},{capture:true,...on});
 document.addEventListener('submit',e=>e.preventDefault(),{capture:true,...on});
 // Desktop menu: each sub-menu drops down on mouse hover (click and keyboard still work as before).
 let navTimer=0;
 const openNav=btn=>{document.querySelectorAll('.nav-toggle[aria-expanded="true"]').forEach(b=>{if(b!==btn){b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).hidden=true;}});
  if(!btn)return;const sub=document.getElementById(btn.getAttribute('aria-controls'));btn.setAttribute('aria-expanded','true');sub.hidden=false;
  sub.style.left='';const over=sub.getBoundingClientRect().right-(document.documentElement.clientWidth-16);if(over>0)sub.style.left=`${-over}px`;};
 document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const item=e.target.closest('.nav-item');if(!item)return;clearTimeout(navTimer);const btn=item.querySelector('.nav-toggle');if(btn.getAttribute('aria-expanded')!=='true')openNav(btn);},on);
 document.addEventListener('pointerout',e=>{if(e.pointerType!=='mouse'||!e.target.closest('.nav-item')||e.relatedTarget?.closest?.('.nav-item')===e.target.closest('.nav-item'))return;clearTimeout(navTimer);navTimer=setTimeout(()=>openNav(null),220);},on);

 // Design system: show each colour token's real value.
 lp.querySelectorAll('[data-token]').forEach(c=>{c.textContent=getComputedStyle(lp).getPropertyValue(c.dataset.token).trim().toUpperCase()||c.dataset.token;});
 // Back to top: a labelled button that stays at the bottom right once the hero is passed.
 const top=document.querySelector('.lp-top');
 const showTop=()=>top.classList.toggle('is-on',scrollY>innerHeight*.8);
 addEventListener('scroll',showTop,{passive:true,...on});showTop();
 top.addEventListener('click',()=>{scrollTo({top:0,behavior:reduced.matches?'auto':'smooth'});const h=document.getElementById('lp-title')||document.getElementById('lp-ds-title');h.setAttribute('tabindex','-1');h.focus({preventScroll:true});},on);
 // Header hides while scrolling down (page goes full screen) and comes back after a small scroll up.
 // It stays while the keyboard focus is inside it, and is always shown near the top.
 const siteTop=document.getElementById('site-top');let lastY=scrollY,upBy=0;
 const hdr=()=>{const y=scrollY,d=y-lastY;lastY=y;const root=document.documentElement;
  if(y<siteTop.offsetHeight||siteTop.contains(document.activeElement)){root.classList.remove('lp-hdr-off');upBy=0;return;}
  if(d>0){upBy=0;if(d>2)root.classList.add('lp-hdr-off');}else if(d<0){upBy-=d;if(upBy>24)root.classList.remove('lp-hdr-off');}};
 addEventListener('scroll',hdr,{passive:true,...on});
 siteTop.addEventListener('focusin',()=>document.documentElement.classList.remove('lp-hdr-off'),on);

 // Hover menus close when the page scrolls.
 addEventListener('scroll',()=>{if(document.querySelector('.nav-toggle[aria-expanded="true"]'))openNav(null);},{passive:true,...on});

 // Text and cards rise in as they reach the screen; card lists step in one by one.
 lp.querySelectorAll('.lp-cards li').forEach((li,i)=>{li.classList.add('lp-up');li.style.setProperty('--d',`${(i%4)*.12}s`);});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-shown');io.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'});
 lp.querySelectorAll('.lp-up').forEach(el=>io.observe(el));

 // Count-up figures.
 const nums=[...lp.querySelectorAll('[data-count]')];
 const so=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;so.disconnect();if(reduced.matches)return;const t0=performance.now();const step=now=>{const p=Math.min((now-t0)/1500,1),e=1-Math.pow(1-p,3);nums.forEach(n=>{n.textContent=String(Math.round(n.dataset.count*e));});if(p<1)requestAnimationFrame(step);};requestAnimationFrame(step);},{threshold:.4});
 const stats=lp.querySelector('.lp-stats');if(stats)so.observe(stats);

 // Scroll-linked motion from one rAF: outlined words slide, photos drift inside their frames,
 // colour panels widen to full width, floating leaves rise at their own speed.
 const frames=[...lp.querySelectorAll('.lp-frame')];
 const widen=[...lp.querySelectorAll('.lp-widen')], drifts=[...lp.querySelectorAll('.lp-drift')];
 const prog=el=>{const r=el.getBoundingClientRect(),vh=innerHeight;return Math.max(-.2,Math.min(1.2,(vh-r.top)/(vh+r.height)));};
 let raf=0;
 const onScroll=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;
  if(reduced.matches)return;
  const vh=innerHeight;
  hero?.style.setProperty('--cover',Math.min(Math.max(scrollY/vh,0),1).toFixed(3));
  frames.forEach(f=>f.style.setProperty('--py',`${((prog(f)-.5)*-14).toFixed(2)}%`));
  widen.forEach(w=>{const r=w.getBoundingClientRect();w.style.setProperty('--wide',Math.max(0,Math.min(1,(vh-r.top)/(vh*.6))).toFixed(3));});
  drifts.forEach(d=>d.style.setProperty('--dy',`${((prog(d.parentElement)-.5)*-260*d.dataset.speed).toFixed(1)}px`));
 });};
 addEventListener('scroll',onScroll,{passive:true,...on});addEventListener('resize',onScroll,on);onScroll();
 reduced.addEventListener('change',()=>{paused=reduced.matches;sync();onScroll();},on);
 return ()=>{document.documentElement.classList.remove('lp-hdr-off');ac.abort();io.disconnect();so.disconnect();video?.pause();};
}

boot(render);
