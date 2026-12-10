// Direction 02: shares v1's content records and translations, never its layout.
import { LANGS, STRINGS } from '../i18n.js?v=healthy-futures-brief-21';
import { IMG, ITEMS, RESOURCES, STORIES as BASE_STORIES, WHO } from '../data.js?v=healthy-futures-brief-21';
import { B_STRINGS, PAGE_STRINGS, QA, EXPERTS, LIBRARY_EXTRA, RESOURCE_TOPIC, STORY_CAT, STORIES_EXTRA, PLACES, CATEGORIES, DISTRICTS } from './content.js?v=healthy-futures-brief-21';
import { T_STRINGS } from '../shared/strings.js?v=healthy-futures-brief-21';
import { initZhWrap } from '../shared/zh-wrap.js?v=shared-16';
export { ITEMS, RESOURCES, WHO, QA, EXPERTS, PLACES, CATEGORIES, DISTRICTS };
const additions = {
  'future.backTop': ['Back to top', '返回頁首', '返回页首'],
  'future.topicFilter': ['Health topic', '健康主題', '健康主题'],
  'future.allTopics': ['All health topics', '所有健康主題', '所有健康主题'],
  'future.newsAbout': ['About this update', '消息內容', '消息内容'],
  'future.line1': ['Healthier lives.', '健康生活，', '健康生活，'],
  'future.line2': ['Brighter futures.', '由今天開始。', '由今天开始。'],
  'future.message': ['Knowledge today. Healthier lives tomorrow.', '今天的知識，成就明天的健康。', '今天的知识，成就明天的健康。'],
  'future.about': ['Research, knowledge and a community beside you.', '知識連繫社區，\n一起健康樂齡。', '知识联系社区，\n一起健康乐龄。'],
  'future.explore': ['Everyday steps. Lifelong possibilities.', '從日常出發，探索健康生活。', '从日常出发，探索健康生活。'],
  'future.journey': ['A little support. At every step.', '每一步，都有團隊同行。', '每一步，都有团队同行。'],
  'future.events': ['Good things happen together.', '相聚，讓生活更精彩。', '相聚，让生活更精彩。'],
  'future.resources': ['Knowledge for everyday life.', '把健康知識，帶進日常。', '把健康知识，带进日常。'],
  'future.stories': ['Small changes. Meaningful moments.', '小小改變，生活更精彩。', '小小改变，生活更精彩。'],
  'future.sampleData': ['Centre numbers are awaiting official confirmation.', '中心數目待正式確認。', '中心数目待正式确认。'],
  'future.learn': ['Explore the programme', '了解計劃流程', '了解计划流程'],
  'future.all': ['All activities', '所有活動', '所有活动'],
  'future.noEvents': ['No activities in this category yet.', '此類別暫時沒有活動。', '此类别暂时没有活动。'],
  'future.resourceDemo': ['This is a sample resource. The full article, video or download will be available when official content is supplied.', '此為示例資源。正式內容提供後，將加入完整文章、影片或下載檔案。', '此为示例资源。正式内容提供后，将加入完整文章、视频或下载文件。'],
  'future.contact': ['Let’s take the next step, together.', '下一步，一起同行。', '下一步，一起同行。'],
  'future.contactText': ['To learn more about joining MHAP, speak to the project team or a participating community centre.', '想了解如何參加 MHAP，可向計劃團隊或參與計劃的社區中心查詢。', '想了解如何参加 MHAP，可向计划团队或参与计划的社区中心查询。'],
  'future.nextStory': ['Next story', '下一個故事', '下一个故事'],
  'future.prevStory': ['Previous story', '上一個故事', '上一个故事'],
  'future.contactDetails': ['Contact details', '聯絡資料', '联络资料'],
  'future.gallery': ['A closer look', '活動剪影', '活动剪影'],
  'future.related': ['More ways to get involved.', '更多參與社區的方式。', '更多参与社区的方式。'],
  'future.back': ['Back to activities', '返回活動', '返回活动'],
  'future.filter': ['Filter activities', '篩選活動', '筛选活动'],
  'future.showResults': ['{n} activities', '{n} 項活動', '{n} 项活动'],
  'home.allResources': ['See all {n} resources', '查看全部 {n} 項資源', '查看全部 {n} 项资源'],
  'future.logo': ['The Hong Kong Jockey Club', '香港賽馬會', '香港赛马会'],
  // T-20260481 (2026-12-07): identity, seven-section IA, health topics and MHAP steps.
  // These override the shared v1 strings for Demo 1 only.
  'brand.full': ['Multicomponent Healthy Ageing Package', '多元健康樂齡計劃', '多元健康乐龄计划'],
  'footer.about': ['MHAP | Healthy Ageing in Action. The Multicomponent Healthy Ageing Package is a community programme initiated by the CUHK Jockey Club School of Public Health and Primary Care.', 'MHAP 多元健康樂齡計劃：由香港中文大學賽馬會公共衞生及基層醫療學院發起的社區計劃。', 'MHAP 多元健康乐龄计划：由香港中文大学赛马会公共卫生及基层医疗学院发起的社区计划。'],
  'nav.healthy': ['Healthy Ageing', '健康樂齡', '健康乐龄'],
  'nav.experts': ['Experts Answer', '專家解答', '专家解答'],
  'nav.takePart': ['Take Part', '參與計劃', '参与计划'],
  'nav.stories': ['Stories', '故事分享', '故事分享'],
  'nav.resources': ['Resources', '資源', '资源'],
  'nav.partners': ['Community Partners', '社區夥伴', '社区伙伴'],
  'nav.about': ['About', '關於我們', '关于我们'],
  'sub.understand1': ['What is healthy ageing?', '甚麼是健康樂齡？', '什么是健康乐龄？'],
  'sub.understand2': ['Intrinsic capacity and functional ability', '內在能力與功能能力', '内在能力与功能能力'],
  'sub.understand3': ['More than disease prevention', '不只是預防疾病', '不只是预防疾病'],
  'sub.topics': ['Health topics', '健康主題', '健康主题'],
  'sub.byExpert': ['Browse by expert', '按專家瀏覽', '按专家浏览'],
  'sub.byTopic': ['Browse by topic', '按主題瀏覽', '按主题浏览'],
  'sub.how': ['How MHAP works', '計劃如何運作', '计划如何运作'],
  'sub.assess': ['Healthy ageing assessments', '健康樂齡評估', '健康乐龄评估'],
  'sub.activities': ['Activities', '活動', '活动'],
  'sub.ahs': ['Allied health support', '專職醫療支援', '专职医疗支援'],
  'sub.families': ['For older people and families', '給長者及家人', '给长者及家人'],
  'sub.centres': ['Participating community centres', '參與計劃的社區中心', '参与计划的社区中心'],
  'sub.updates': ['Project updates', '計劃最新消息', '计划最新消息'],
  'sub.faq': ['FAQs', '常見問題', '常见问题'],
  'sub.haStories': ['Healthy ageing stories', '健康樂齡故事', '健康乐龄故事'],
  'sub.voices': ['Older people’s voices', '長者心聲', '长者心声'],
  'sub.centreStories': ['Community centre stories', '社區中心故事', '社区中心故事'],
  'sub.partnerStories': ['Partner stories', '夥伴故事', '伙伴故事'],
  'sub.team': ['Meet our team', '認識我們的團隊', '认识我们的团队'],
  'sub.research': ['Research making a difference', '研究帶來改變', '研究带来改变'],
  'sub.library': ['Resource library', '資源庫', '资源库'],
  'sub.map': ['Community resource map', '社區資源地圖', '社区资源地图'],
  'sub.working': ['Working with us', '與我們合作', '与我们合作'],
  'sub.forCentres': ['MHAP for community centres', '社區中心參與 MHAP', '社区中心参与 MHAP'],
  'sub.haActivities': ['Healthy ageing activities', '健康樂齡活動', '健康乐龄活动'],
  'sub.training': ['Training and capacity building', '培訓及能力建設', '培训及能力建设'],
  'sub.ngo': ['NGO resources', '非政府機構資源', '非政府机构资源'],
  'sub.professional': ['Professional resources', '專業人員資源', '专业人员资源'],
  'sub.partnerFaq': ['Partner FAQs', '夥伴常見問題', '伙伴常见问题'],
  'sub.contactTeam': ['Contact the team', '聯絡計劃團隊', '联络计划团队'],
  'sub.aboutSite': ['About the MHAP website', '關於本網站', '关于本网站'],
  'sub.approach': ['Our approach', '我們的方針', '我们的方针'],
  'sub.ourExperts': ['Our experts', '我們的專家', '我们的专家'],
  'sub.aboutUs': ['About us', '團隊簡介', '团队简介'],
  'sub.collab': ['Partners and collaborations', '合作夥伴', '合作伙伴'],
  'sub.contactUs': ['Contact us', '聯絡我們', '联络我们'],
  'sub.school': ['CUHK JCSPHPC website', '中大賽馬會公共衞生及基層醫療學院網站', '中大赛马会公共卫生及基层医疗学院网站'],
  'sub.external': ['opens an external website', '開啟外部網站', '打开外部网站'],
  'topic.brain': ['Cognitive Health', '認知健康', '认知健康'],
  'topic.active': ['Mobility & Physical Activity', '活動能力與運動', '活动能力与运动'],
  'topic.eat': ['Nutrition & Vitality', '營養與活力', '营养与活力'],
  'topic.senses': ['Vision, Hearing & Communication', '視力、聽力與溝通', '视力、听力与沟通'],
  'topic.senses.desc': ['Looking after your eyes and ears, and staying confident in conversation.', '護理眼睛和耳朵，與人溝通更有信心。', '护理眼睛和耳朵，与人沟通更有信心。'],
  'topic.mood': ['Psychological Well-being', '心理健康', '心理健康'],
  'topic.mood.desc': ['Ideas for feeling calm, sleeping well and coping with change.', '放鬆心情、好好睡覺，從容面對生活轉變。', '放松心情、好好睡觉，从容面对生活转变。'],
  'topic.social': ['Social Participation', '社交參與', '社交参与'],
  'topic.social.desc': ['Staying connected with family, friends, neighbours and your community.', '與家人、朋友、鄰里和社區保持聯繫。', '与家人、朋友、邻里和社区保持联系。'],
  'topic.medication': ['Medication & Health Management', '藥物及健康管理', '药物及健康管理'],
  'topic.medication.desc': ['Taking medicines safely and keeping track of your health.', '安全用藥，留意自己的健康狀況。', '安全用药，留意自己的健康状况。'],
  'topic.continence': ['Continence', '膀胱及腸道健康', '膀胱及肠道健康'],
  'topic.continence.desc': ['Practical tips for bladder and bowel health, and where to find support.', '保持膀胱及腸道健康的實用貼士，以及求助途徑。', '保持膀胱及肠道健康的实用贴士，以及求助途径。'],
  'explore.text': ['Practical, evidence-based knowledge on the areas that matter as we age.', '以實證為本，涵蓋晚年生活各個重要範疇的實用知識。', '以实证为本，涵盖晚年生活各个重要范畴的实用知识。'],
  'future.understand': ['Understanding healthy ageing', '認識健康樂齡', '认识健康乐龄'],
  'future.understand1': ['Healthy ageing means keeping the abilities that let you do the things that matter to you.', '健康樂齡是指保持能力，繼續做自己重視的事。', '健康乐龄是指保持能力，继续做自己重视的事。'],
  'future.understand2': ['How your physical and mental capacity, and your surroundings, shape daily life.', '身體與心智能力，加上身邊環境，如何影響日常生活。', '身体与心智能力，加上身边环境，如何影响日常生活。'],
  'future.understand3': ['Healthy ageing is about living well, not only about avoiding illness.', '健康樂齡著重活得好，而不只是避免生病。', '健康乐龄着重活得好，而不只是避免生病。'],
  'future.readMore': ['Read more', '了解更多', '了解更多'],
  'future.noResources': ['No resources on this topic yet.', '此主題暫時未有資源。', '此主题暂时未有资源。'],
  'future.experts': ['Questions answered by experts.', '專家為你解答。', '专家为你解答。'],
  'future.expertsText': ['Common questions about healthy ageing, answered by nurses, therapists, dietitians and researchers.', '健康樂齡的常見問題，由護士、治療師、營養師及研究人員解答。', '健康乐龄的常见问题，由护士、治疗师、营养师及研究人员解答。'],
  'future.qaFormat': ['Every answer follows the same four parts', '每個解答都包括四部分', '每个解答都包括四部分'],
  'future.qa1': ['Question', '問題', '问题'],
  'future.qa2': ['Expert answer', '專家解答', '专家解答'],
  'future.qa3': ['Practical tips', '實用貼士', '实用贴士'],
  'future.qa4': ['When to seek further help', '何時需要進一步求助', '何时需要进一步求助'],
  'future.expertsNote': ['Answers are planned and written by the project team. There is no public question form.', '解答由計劃團隊預先策劃及撰寫，網站不設公開提問。', '解答由计划团队预先策划及撰写，网站不设公开提问。'],
  'expert.nurse': ['Nurses', '護士', '护士'],
  'expert.physio': ['Physiotherapists', '物理治療師', '物理治疗师'],
  'expert.dietitian': ['Dietitians', '營養師', '营养师'],
  'expert.speech': ['Speech therapists', '言語治療師', '言语治疗师'],
  'expert.psych': ['Psychologists', '心理學家', '心理学家'],
  'expert.research': ['Researchers and professors', '研究人員及教授', '研究人员及教授'],
  'journey.1.title': ['Screen', '篩查', '筛查'],
  'journey.2.title': ['Assess', '評估', '评估'],
  'journey.3.title': ['Act', '行動', '行动'],
  'journey.4.title': ['Connect', '連繫', '联系'],
};
Object.assign(additions, B_STRINGS, PAGE_STRINGS, T_STRINGS);
const valid = c => LANGS.some(l => l.code === c);
let saved;
try { saved = localStorage.getItem('hap-lang'); } catch {}
const requested = new URLSearchParams(location.search).get('lang');
export let lang = valid(requested) ? requested : valid(saved) ? saved : 'en';
export const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const tx = obj => obj?.[lang] ?? obj?.en ?? '';
export const t = (key, vars = {}) => {
  let value = additions[key]?.[LANGS.findIndex(l => l.code === lang)] ?? tx(STRINGS[key]) ?? key;
  if (!value) value = key;
  for (const [k,v] of Object.entries(vars)) value = value.replaceAll(`{${k}}`,v);
  return value;
};
export const icon = name => `<svg class="icon" aria-hidden="true" focusable="false"><use href="assets/icons.svg#${name}"></use></svg>`;
export const arrow = () => `<span class="arrow" aria-hidden="true">${icon('arrow-right')}</span>`;
export const home = (hash='') => `v2.html?lang=${lang}${hash ? `#${hash}` : ''}`;
export const detail = item => `v2-detail.html?id=${encodeURIComponent(item.id)}&lang=${lang}`;
export const qaPage = item => `v2-qa.html?id=${encodeURIComponent(item.id)}&lang=${lang}`;
export const mapPage = () => `v2-map.html?lang=${lang}`;
export const date = (iso, opts={day:'numeric',month:'long',year:'numeric'}) => new Intl.DateTimeFormat(LANGS.find(l=>l.code===lang).locale,opts).format(new Date(`${iso}T00:00:00`));
export const time = range => {
  if(!range) return '';
  return range.split('-').map(hm=>{
    const [h,m]=hm.split(':');
    return new Intl.DateTimeFormat(lang==='en'?'en-HK':LANGS.find(l=>l.code===lang).locale,{hour:'numeric',minute:'2-digit',hour12:true}).format(new Date(2026,0,1,+h,+m));
  }).join(lang==='en'?' to ':' 至 ');
};
export const photo = (slug, cls='', eager=false, sizes='(min-width: 900px) 50vw, 100vw') => `<img class="${cls}" src="assets/img/${slug}-800.webp" srcset="assets/img/${slug}-800.webp 800w, assets/img/${slug}-1600.webp 1600w" sizes="${sizes}" alt="${esc(tx(IMG[slug]))}" width="1600" height="1200" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
// Content records keep their original topic keys (brain, active, eat, mood); the labels above map them to the tender's topic names.
export const topics = [{key:'brain',img:'topic-mind'},{key:'active',img:'topic-active'},{key:'eat',img:'topic-eat'},{key:'senses',img:'portrait-smile'},{key:'mood',img:'res-garden'},{key:'social',img:'topic-community'},{key:'medication',img:'news-friends'},{key:'continence',img:'intro-field'}];
export const events = () => ITEMS.filter(x=>x.type==='event').sort((a,b)=>a.date.localeCompare(b.date));
export const news = () => ITEMS.filter(x=>x.type!=='event').sort((a,b)=>b.date.localeCompare(a.date));
export const sectionTitle = (word,key,text='') => `<div class="section-title"><p class="section-word" aria-hidden="true">${word}</p><h2>${esc(t(key))}</h2>${text?`<p class="section-intro">${esc(t(text))}</p>`:''}</div>`;
export function eventCard(item) {
  return `<article class="event-card"><a class="event-image" href="${detail(item)}" tabindex="-1" aria-hidden="true">${photo(item.img)}</a><div class="event-card-body"><p class="item-meta"><time datetime="${item.date}">${esc(date(item.date))}</time><span>${esc(t('topic.'+item.topic))}</span></p><h3><a href="${detail(item)}">${esc(tx(item.title))}${arrow()}</a></h3><p>${esc(tx(item.summary))}</p>${item.location?`<p class="location">${icon('map-pin')}${esc(tx(item.location))}</p>`:''}</div></article>`;
}
// Seven primary sections from tender T-20260481 §3.2. A sub-item target is a homepage anchor,
// 'NEWS' (the updates page), 'EXT' (the Employer's website) or null (not built in the demo).
const SCHOOL_URL = 'https://www.sph.cuhk.edu.hk/';
// Targets: a homepage anchor, 'F:<file>' (a template page; lang is added), 'NEWS', 'MAP', 'EXT', or null (v2-page.html?id=…).
const nav = [
 ['explore','nav.healthy',[['sub.understand1','F:v2-article.html?id=ha-what'],['sub.understand2','F:v2-article.html?id=ha-capacity'],['sub.understand3','F:v2-article.html?id=ha-beyond'],['sub.topics','F:v2-healthy-ageing.html#topics']]],
 ['experts','nav.experts',[['sub.byExpert','F:v2-experts.html#by-expert'],['sub.byTopic','F:v2-experts.html']]],
 ['how-it-works','nav.takePart',[['sub.how','F:v2-how-it-works.html'],['sub.assess',null],['sub.activities','F:v2-activities.html'],['sub.ahs',null],['sub.families',null],['sub.centres','F:v2-centres.html'],['sub.updates','NEWS'],['sub.faq','F:v2-faq.html']]],
 ['stories','nav.stories',[['sub.haStories','F:v2-stories.html?cat=haStories'],['sub.voices','F:v2-stories.html?cat=voices'],['sub.centreStories','F:v2-stories.html?cat=centreStories'],['sub.partnerStories','F:v2-stories.html?cat=partnerStories'],['sub.team','F:v2-people.html'],['sub.research','F:v2-stories.html?cat=research']]],
 ['resources','nav.resources',[['sub.library','F:v2-library.html'],['sub.map','MAP']]],
 ['community-partners','nav.partners',[['sub.working',null],['sub.forCentres',null],['sub.haActivities','F:v2-activities.html'],['sub.training',null],['sub.ngo',null],['sub.professional',null],['sub.partnerFaq','F:v2-faq.html?set=partner'],['sub.contactTeam','F:v2-contact.html']]],
 ['about','nav.about',[['sub.aboutSite',null],['sub.approach',null],['sub.ourExperts','F:v2-people.html?set=experts'],['sub.aboutUs',null],['sub.collab','F:v2-partners.html'],['sub.contactUs','F:v2-contact.html'],['sub.school','EXT']]],
];
export const withLang = u => { const [p,h]=u.split('#'); return `${p}${p.includes('?')?'&':'?'}lang=${lang}${h?'#'+h:''}`; };
const navLinks = () => nav.map(([id,key,subs])=>`<a href="${subHref(subs[0])}">${esc(t(key))}</a>`).join('');
// Sub-items with no homepage section open one shared template page (v2-page.html?id=…).
export const subPage = key => `v2-page.html?id=${encodeURIComponent(key.replace('sub.',''))}&lang=${lang}`;
export const navSections = () => nav;
export const subHref = ([key,target]) => target==='EXT' ? null : target?.startsWith('F:') ? withLang(target.slice(2)) : target==='MAP' ? mapPage() : target==='NEWS' ? `v2-news.html?lang=${lang}` : target ? home(target) : subPage(key);
const subLink = ([key,target]) => {
 if(target==='EXT') return `<a href="${SCHOOL_URL}" target="_blank" rel="noopener">${esc(t(key))}<span class="sr-only"> (${esc(t('sub.external'))})</span>${icon('arrow-square-out')}</a>`;
 if(target?.startsWith('F:')) return `<a href="${withLang(target.slice(2))}">${esc(t(key))}</a>`;
 if(target==='MAP') return `<a href="${mapPage()}">${esc(t(key))}</a>`;
 if(target==='NEWS') return `<a href="v2-news.html?lang=${lang}">${esc(t(key))}</a>`;
 return target ? `<a href="${home(target)}">${esc(t(key))}</a>` : `<a href="${subPage(key)}">${esc(t(key))}</a>`;
};
export const navSubLinks = id => nav.find(n=>n[0]===id)[2].map(sub=>`<li>${subLink(sub)}</li>`).join('');
const desktopNav = () => `<ul class="nav-list">${nav.map(([id,key,subs],i)=>`<li class="nav-item"><button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav-sub-${i}">${esc(t(key))}${icon('caret-right')}</button><ul class="nav-sub" id="nav-sub-${i}" hidden>${subs.map(s=>`<li>${subLink(s)}</li>`).join('')}</ul></li>`).join('')}</ul>`;
const mobileNav = () => nav.map(([id,key,subs])=>`<details><summary>${esc(t(key))}${icon('caret-right')}</summary><ul>${subs.map(s=>`<li>${subLink(s)}</li>`).join('')}</ul></details>`).join('');
// Each menu opens under its own button; it moves left only as far as needed to stay on screen.
function placeSub(sub){sub.style.left='';const over=sub.getBoundingClientRect().right-(document.documentElement.clientWidth-16);if(over>0)sub.style.left=`${-over}px`;}
function closeNav(except) {
 document.querySelectorAll('.nav-toggle[aria-expanded="true"]').forEach(b=>{if(b===except)return;b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).hidden=true;});
}
const languageSwitch = (cls='languages') => `<div class="${cls}" role="group" aria-label="${esc(t('ui.language'))}">${LANGS.map(l=>`<button type="button" data-lang="${l.code}" lang="${l.html}" aria-pressed="${l.code===lang}">${l.short}<span class="sr-only"> ${l.name}</span></button>`).join('')}</div>`;
const headBrand = () => `<a class="head-brand" href="${home()}"><img src="assets/img/hkjc-logo-hd.svg" alt="${esc(t('future.logo'))}" width="132" height="48"><span><strong>MHAP</strong><small>${esc(t('brand.full'))}</small></span></a>`;
const brand = () => `<a class="brand" href="${home()}"><img src="assets/img/hkjc-logo-hd.svg" alt="${esc(t('future.logo'))}" width="132" height="48"><span><strong>MHAP</strong><small>${esc(t('brand.full'))}</small></span></a>`;
function chrome() {
 document.getElementById('site-top').innerHTML=`<a class="skip-link" href="#main">${esc(t('ui.skip'))}</a><header class="head"><div class="head-main wrap">${headBrand()}<div class="head-tools">${languageSwitch('head-lang')}<button type="button" class="head-icon" data-search aria-label="${esc(t('ui.search'))}">${icon('magnifying-glass')}</button><a class="head-cta" href="${withLang('v2-contact.html')}">${esc(t('nav.contact'))}${icon('arrow-right')}</a><button type="button" class="head-menu" data-menu aria-haspopup="dialog" aria-label="${esc(t('ui.menu'))}">${icon('list')}</button></div></div><nav class="head-nav" aria-label="${esc(t('ui.mainNav'))}"><div class="wrap">${desktopNav()}</div></nav></header>`;
 document.getElementById('site-footer').innerHTML=`<footer class="site-footer"><div class="wrap"><div class="footer-top">${brand()}<p>${esc(t('footer.about'))}</p><a class="back-top" href="#main" aria-label="${esc(t('future.backTop'))}">${icon('arrow-square-out')}</a></div><div class="footer-nav"><nav aria-label="${esc(t('footer.explore'))}">${navLinks()}</nav><div class="social-links">${['facebook-logo','youtube-logo','instagram-logo'].map((n,i)=>`<button class="icon-button" type="button" data-demo aria-label="${['Facebook','YouTube','Instagram'][i]}">${icon(n)}</button>`).join('')}</div></div><div class="footer-bottom"><p>${esc(t('footer.copyright'))}</p><div>${[['footer.a11y','v2-accessibility.html'],['footer.privacyCookies','v2-privacy.html'],['footer.templates','v2-templates.html'],['footer.ds','v2-design-system.html']].map(([k,f])=>`<a href="${withLang(f)}">${esc(t(k))}</a>`).join('')}</div></div><p class="footer-note">${esc(t('ui.demoNote'))}${lang==='en'?'. ':'。'}${esc(t('footer.disclaimer'))}</p></div></footer>`;
 document.getElementById('dialogs').innerHTML=`<dialog id="menu-dialog" aria-labelledby="menu-title"><div class="dialog-head"><h2 id="menu-title">${esc(t('ui.menu'))}</h2>${closeButton()}</div><nav class="mobile-nav" aria-label="${esc(t('ui.mainNav'))}"><a href="${home()}">${esc(t('nav.home'))}</a>${mobileNav()}<a href="${withLang('v2-contact.html')}">${esc(t('nav.contact'))}</a></nav><div class="drawer-tools">${languageSwitch()}<button type="button" class="drawer-search" data-search>${icon('magnifying-glass')}${esc(t('ui.search'))}</button></div></dialog><dialog id="search-dialog" aria-labelledby="search-title"><div class="dialog-head"><h2 id="search-title">${esc(t('search.title'))}</h2>${closeButton()}</div><form id="search-form" role="search"><label for="search-q">${esc(t('search.label'))}</label><div class="search-row"><input type="search" id="search-q" name="q" autocomplete="off" placeholder="${esc(t('search.q.walk'))}"><button class="button" type="submit">${esc(t('ui.search'))}${icon('magnifying-glass')}</button></div></form><div id="search-results" aria-live="polite"></div></dialog><dialog id="content-dialog" aria-labelledby="content-title"><div class="dialog-head"><h2 id="content-title"></h2>${closeButton()}</div><div id="content-body"></div></dialog><dialog id="gallery-dialog" class="gallery-dialog" aria-label="${esc(t('detail.gallery'))}"><div class="dialog-head"><p id="gallery-count" aria-live="polite"></p>${closeButton()}</div><img id="gallery-image" alt=""><p id="gallery-caption"></p><div class="gallery-controls"><button type="button" class="button button-outline" data-gallery-prev>${icon('arrow-left')}${esc(t('detail.prev'))}</button><button type="button" class="button button-outline" data-gallery-next>${esc(t('detail.next'))}${icon('arrow-right')}</button></div></dialog>`;
}
const closeButton = () => `<button type="button" class="close-button" data-close>${esc(t('ui.close'))}${icon('x')}</button>`;
export function showDialog(id) {
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 document.getElementById(id).showModal();
}
export function showContent(title,body) {
 document.getElementById('content-title').textContent=title;
 document.getElementById('content-body').innerHTML=body;
 showDialog('content-dialog');
}
// One resource library across formats (§3.2 Resources): v1 records, v2 additions and expert Q&As.
export const LIBRARY = [
 ...RESOURCES.map(r=>({...r, topic:RESOURCE_TOPIC[r.id]||r.topic, type:r.type==='guide'?'download':r.type})),
 ...LIBRARY_EXTRA,
 ...QA.map(q=>({id:q.id, type:'qa', topic:q.topic, title:q.q, meta:{en:t('expert.'+q.expert+'.one')}, qa:true})),
];
export const FORMATS = ['article','video','qa','infographic','download','tool','community'];
export const STORIES = [...BASE_STORIES.map(s=>({...s,cat:STORY_CAT[s.id]})), ...STORIES_EXTRA];
const resourceIcon = {article:'article',video:'play-circle',download:'download-simple',infographic:'image-square',tool:'clipboard-text',qa:'chat-circle-dots',community:'map-pin'};
const resourceMeta = r => r.qa ? t('expert.'+QA.find(q=>q.id===r.id).expert+'.one') : tx(r.meta);
export function libraryItem(r) {
 const inner = `<span class="resource-type">${icon(resourceIcon[r.type])}${esc(t('res.'+r.type))}</span><span class="resource-name">${esc(tx(r.title))}</span><span class="resource-meta">${esc(resourceMeta(r))}</span>${arrow()}`;
 if(r.qa) return `<li><a class="resource-link" href="${qaPage(r)}">${inner}</a></li>`;
 if(r.href==='map') return `<li><a class="resource-link" href="${mapPage()}">${inner}</a></li>`;
 return `<li><button type="button" class="resource-link" data-resource="${r.id}">${inner}</button></li>`;
}
export function shareBar() {
 const url = encodeURIComponent(location.href), title = encodeURIComponent(document.title);
 return `<div class="share-bar"><h2>${esc(t('share.title'))}</h2><ul><li><a href="https://www.facebook.com/sharer/sharer.php?u=${url}" target="_blank" rel="noopener">${icon('facebook-logo')}Facebook<span class="sr-only"> (${esc(t('sub.external'))})</span></a></li><li><a href="https://wa.me/?text=${title}%20${url}" target="_blank" rel="noopener">${icon('chat-circle-dots')}WhatsApp<span class="sr-only"> (${esc(t('sub.external'))})</span></a></li><li><button type="button" data-copy-link>${icon('arrow-square-out')}${esc(t('share.copy'))}</button></li></ul><p class="share-status" aria-live="polite"></p></div>`;
}
function renderResource(id) {
 const r=LIBRARY.find(x=>x.id===id);
 if(r) showContent(tx(r.title),`<p class="item-meta">${esc(t('res.'+r.type))} · ${esc(tx(r.meta))}</p><p>${esc(t('future.resourceDemo'))}</p><p class="sample-note">${esc(t('ui.demoNote'))}</p>`);
}
// Header search opens the search results page (A11).
function search(query) {
 const q=query.trim();
 if(!q){document.getElementById('search-results').innerHTML=`<p>${esc(t('search.empty'))}</p>`;return;}
 location.href=withLang(`v2-search.html?q=${encodeURIComponent(q)}`);
}
let draw;
// Show where the reader is (2026-12-09, user): the section of the current page gets the yellow bar in the
// top menu, and its page is marked in the sub-menu and the mobile menu. The section comes from the
// breadcrumb (Home / Section / Page); pages without one fall back to the first menu link that matches.
function markCurrent() {
 const clean=h=>{const u=new URL(h,location.href);u.searchParams.delete('lang');u.hash='';return u.pathname.split('/').pop()+u.search;};
 const here=clean(location.href);
 const crumbs=[...document.querySelectorAll('#main .breadcrumb a')].map(a=>a.textContent.trim());
 let i=nav.findIndex(([,key])=>crumbs.includes(t(key)));
 if(i<0)i=nav.findIndex(([,,subs])=>subs.some(s=>{const h=subHref(s);return h&&clean(h)===here;}));
 if(i<0){const file=here.split('?')[0];i=nav.findIndex(([,,subs])=>subs.some(s=>{const h=subHref(s);return h&&clean(h).split('?')[0]===file;}));}
 if(i<0)return;
 const toggle=document.querySelectorAll('.head-nav .nav-toggle')[i];
 if(toggle){toggle.setAttribute('aria-current','true');toggle.dataset.current='';}
 const group=document.querySelectorAll('.mobile-nav details')[i];
 if(group)group.open=true;
 for(const list of [document.getElementById(`nav-sub-${i}`),group])list?.querySelectorAll('a[href]').forEach(a=>{if(clean(a.href)===here)a.setAttribute('aria-current','page');});
}
export function boot(render) {
 draw=render;
 const update=()=>{document.documentElement.lang=LANGS.find(l=>l.code===lang).html;chrome();draw();markCurrent();};
 update();
 initZhWrap();
 document.addEventListener('click',e=>{
  if(!e.target.closest('.nav-item'))closeNav();
  const target=e.target.closest('button,a');if(!target)return;
  if(target.matches('.nav-toggle')){const open=target.getAttribute('aria-expanded')!=='true';closeNav(target);target.setAttribute('aria-expanded',String(open));const sub=document.getElementById(target.getAttribute('aria-controls'));sub.hidden=!open;if(open)placeSub(sub);}
  if(target.closest('.nav-sub'))closeNav();
  if(target.matches('[data-lang]')){
   const source=target.closest('#menu-dialog')?'menu':'header';lang=target.dataset.lang;
   try{localStorage.setItem('hap-lang',lang);}catch{}
   const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
   update();
   if(source==='menu')showDialog('menu-dialog');
   (document.querySelector(`#${source==='menu'?'menu-dialog':'site-top'} [data-lang="${lang}"]`))?.focus();
  }
  if(target.matches('[data-menu]'))showDialog('menu-dialog');
  if(target.matches('[data-search]')){showDialog('search-dialog');document.getElementById('search-q').focus();}
  if(target.matches('[data-close]'))target.closest('dialog').close();
  if(target.matches('[data-demo]'))showContent(t('ui.demoNote'),`<p>${esc(t('ui.outOfScope'))}</p>`);
  if(target.matches('[data-resource]'))renderResource(target.dataset.resource);
  if(target.matches('[data-copy-link]')){const status=target.closest('.share-bar').querySelector('.share-status');navigator.clipboard?.writeText(location.href).then(()=>{status.textContent=t('share.copied');},()=>{status.textContent=t('share.failed');})??(status.textContent=t('share.failed'));}
  if(target.closest('#menu-dialog')&&target.matches('a'))target.closest('dialog').close();
  if(target.matches('[data-contact]'))showContent(t('future.contactDetails'),`<p>${esc(t('brand.org'))}</p><p>${esc(t('footer.contactTbc'))}</p>`);
 });
 document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const open=document.querySelector('.nav-toggle[aria-expanded="true"]');if(open){closeNav();open.focus();}});
 document.addEventListener('focusin',e=>{if(!e.target.closest('.nav-item'))closeNav();});
 document.addEventListener('submit',e=>{if(e.target.id==='search-form'){e.preventDefault();search(new FormData(e.target).get('q'));}});
 document.addEventListener('click',e=>{if(e.target instanceof HTMLDialogElement){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}});
}
export function contactSection() {
 return `<section class="contact-section" id="contact"><div class="wrap contact-inner"><div><h2>${esc(t('future.contact'))}</h2><p>${esc(t('future.contactText'))}</p></div><button type="button" class="button" data-contact>${esc(t('pro.contact'))}${arrow()}</button></div></section>`;
}
export function partnersSection(){
 return `<section class="partners-section wrap" id="partners"><p class="section-word" aria-hidden="true">TRUST · PARTNERS</p><h2>${esc(t('partners.title'))}</h2><div class="official-partners"><div><h3>${esc(t('partners.funder'))}</h3><img src="assets/img/hkjc-logo-hd.svg" width="220" height="80" alt="${esc(t('future.logo'))}" loading="lazy"></div><div><h3>${esc(t('partners.organiser'))}</h3><img src="assets/img/jcsphpc-logo.png" width="486" height="120" alt="${esc(t('brand.org'))}" loading="lazy"></div></div><div class="partner-placeholders"><div><h3>${esc(t('partners.centres'))}</h3><span>${esc(t('tpl.logoCentre',{n:'A'}))}</span></div><div><h3>${esc(t('partners.services'))}</h3><span>${esc(t('tpl.logoService',{n:'A'}))}</span></div></div></section>`;
}
