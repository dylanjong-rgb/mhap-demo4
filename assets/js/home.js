import { boot, t, tx, esc, icon, timeRange } from './app.js?v=living-well-brief-31';
import { A, url } from './tpl.js?v=living-well-brief-31';
import { createTemplates } from './shared/templates.js?v=shared-16';

// Standard play / pause icons for the hero video button.
const PLAY_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>';
const PAUSE_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><rect x="6.5" y="5.5" width="3.8" height="13" rx="1" fill="currentColor"/><rect x="13.7" y="5.5" width="3.8" height="13" rx="1" fill="currentColor"/></svg>';
// Hero carousel (Dylan brief A12): self-hosted video and two photos inside the heart.
// Never advances while paused, hovered or focused; starts paused under prefers-reduced-motion.
const heroFilm = document.querySelector('.hero-film');
const heroSlides = [...heroFilm.querySelectorAll('.hero-slide')];
const heroVideo = heroFilm.querySelector('video');
let heroIndex = 0;
let heroPaused = matchMedia('(prefers-reduced-motion: reduce)').matches;
let heroHeld = false;
let heroTimer;
function syncVideoControl() {
  heroSlides.forEach((s, i) => { s.classList.toggle('is-active', i === heroIndex); s.setAttribute('aria-hidden', String(i !== heroIndex)); });
  heroFilm.querySelectorAll('[data-hero-dot]').forEach((d, i) => d.setAttribute('aria-current', String(i === heroIndex)));
  const button = heroFilm.querySelector('.hero-film__toggle');
  button.setAttribute('aria-label', t(heroPaused ? 'hero.playSlides' : 'hero.pauseSlides'));
  button.querySelector('.hero-film__symbol').innerHTML = heroPaused ? PLAY_ICON : PAUSE_ICON;
  heroFilm.classList.toggle('is-playing', !heroPaused);
  if (heroIndex === 0 && !heroPaused && !document.hidden) heroVideo.play().catch(() => {}); else heroVideo.pause();
  clearTimeout(heroTimer);
  if (!heroPaused && !heroHeld) heroTimer = setTimeout(() => showHeroSlide(heroIndex + 1), heroIndex === 0 ? 10000 : 6500);
}
function showHeroSlide(i) { heroIndex = (i + heroSlides.length) % heroSlides.length; syncVideoControl(); }
heroFilm.addEventListener('click', (e) => {
  if (e.target.closest('.hero-film__toggle')) { heroPaused = !heroPaused; syncVideoControl(); return; }
  const step = e.target.closest('[data-hero-step]');
  if (step) showHeroSlide(heroIndex + Number(step.dataset.heroStep));
  const dot = e.target.closest('[data-hero-dot]');
  if (dot) showHeroSlide(Number(dot.dataset.heroDot));
});
const holdHero = (on) => { heroHeld = on; syncVideoControl(); };
heroFilm.addEventListener('pointerenter', () => holdHero(true));
heroFilm.addEventListener('pointerleave', () => holdHero(false));
heroFilm.addEventListener('focusin', () => holdHero(true));
heroFilm.addEventListener('focusout', (e) => { if (!heroFilm.contains(e.relatedTarget)) holdHero(false); });
document.addEventListener('visibilitychange', syncVideoControl);



// Homepage blocks (Dylan brief: nine blocks, about 8 screens at 1280). Bodies come from the shared templates.
const { H } = createTemplates(A);
const more = (href, key) => `<p class="home-more"><a class="btn btn--secondary" href="${href}">${esc(t(key))}${icon('arrow-right', 'icon--end')}</a></p>`;
const monthDay = (iso) => new Intl.DateTimeFormat(A.locale(), { month: 'short' }).format(new Date(`${iso}T00:00:00`));
const dateRow = (e) => `<li class="tp-date-row"><time class="tp-date" datetime="${e.date}"><span>${esc(monthDay(e.date))}</span><strong>${Number(e.date.slice(-2))}</strong></time>
  <div><p class="tp-tag">${esc(t(`topic.${e.topic}`))}</p><h4><a href="${url('event', { id: e.id })}">${esc(tx(e.title))}</a></h4><p class="tp-card__meta">${esc(timeRange(e.time))}</p></div></li>`;
function renderBlocks() {
  const set = (id, html) => { document.getElementById(id).innerHTML = html; };
  set('home-topics', H.topicTiles() + more(url('healthy'), 'tpl.allTopicsLink'));
  set('home-experts', H.qaCards(3) + more(url('experts'), 'tpl.allExperts'));
  set('home-steps', H.steps() + more(url('how'), 'tpl.howMore'));
  set('home-actnews', `<div class="tp-actnews"><div><h3>${esc(t('tpl.upcoming'))}</h3><ol class="tp-dates">${H.upcoming(3).map(dateRow).join('')}</ol></div>
    <div><h3>${esc(t('tpl.latestNews'))}</h3>${H.newsCards(H.latest(2))}</div></div>
    <p class="home-more"><a class="btn btn--secondary" href="${url('activities')}">${esc(t('tpl.allActivities'))}${icon('arrow-right', 'icon--end')}</a> <a class="btn btn--secondary" href="${url('news')}">${esc(t('tpl.allNews'))}${icon('arrow-right', 'icon--end')}</a></p>`);
  // Some sample names already end in (sample); the card adds it again, so keep one.
  set('home-stories', H.storyCards(4).replace(/([（(](?:sample|示例)[）)])\s*[（(](?:sample|示例)[）)]/g, '$1') + more(url('stories'), 'tpl.allStories'));
  set('home-finder', H.finder());
  // Partner logos stay labelled placeholders until official logos are supplied (guidelines §23).
  const slots = (key) => ['A', 'B', 'C', 'D'].map((n) => `<li class="logo-slot">${esc(t(key, { n }))}</li>`).join('');
  set('logos-centres', slots('tpl.logoCentre'));
  set('logos-services', slots('tpl.logoService'));
}

boot({
  page: 'home',
  render() {
    document.title = t('site.title');
    renderHeroHeadline();
    syncVideoControl();
    renderBlocks();
  },
});


function renderHeroHeadline() {
  const lines = t('hero.title').split('\n');
  // English joins the first two short lines; Chinese keeps three lines so the headline does not run into the video.
  const en = document.documentElement.lang.startsWith('en');
  document.getElementById('hero-title').textContent = en ? `${lines.slice(0, 2).join(' ')}\n${lines.slice(2).join(' ')}` : lines.join('\n');
  requestAnimationFrame(alignHeroHeadline);
}
// The heart's left edge falls in the space before the last word of the first line ("Live | Well.").
// The CSS sizes the headline for that; when a short window caps the headline size, the space sits
// left of the heart, so the heart moves left by the difference. Chinese (no space) and narrow screens: no shift.
function placeHeart(title) {
  const hero = title.closest('.hero--heart');
  if (!hero) return;
  hero.style.setProperty('--hf-shift', '0px');
  const node = title.firstChild;
  if (!node || node.nodeType !== Node.TEXT_NODE || !matchMedia('(min-width: 64em)').matches) return;
  const first = node.textContent.split('\n')[0];
  const gap = first.lastIndexOf(' ');
  if (gap < 1) return;
  const box = (from) => { const r = document.createRange(); r.setStart(node, from); r.setEnd(node, from + 1); return r.getClientRects()[0]; };
  const before = box(gap - 1), after = box(gap + 1);
  if (!before || !after || Math.abs(before.top - after.top) > 2) return;
  const film = document.querySelector('.hero-film').getBoundingClientRect();
  const edge = film.left + film.width * .005; // the heart clip path at the first line is ~0.5% inside its box
  const shift = Math.round(edge - (before.right + after.left) / 2);
  if (Math.abs(shift) > 2) hero.style.setProperty('--hf-shift', `${shift}px`);
}
function alignHeroHeadline() {
  const title = document.getElementById('hero-title');
  placeHeart(title);
  const heart = document.querySelector('.hero-film__heart');
  const copy = document.querySelector('.hero-film__headline');
  const titleBox = title.getBoundingClientRect();
  const heartBox = heart.getBoundingClientRect();
  const style = getComputedStyle(title);
  copy.textContent = title.textContent;
  copy.style.left = `${titleBox.left - heartBox.left}px`;
  copy.style.top = `${titleBox.top - heartBox.top}px`;
  copy.style.width = `${titleBox.width}px`;
  for (const key of ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'whiteSpace']) copy.style[key] = style[key];
}
new ResizeObserver(alignHeroHeadline).observe(document.querySelector('.hero__inner'));
document.fonts.ready.then(alignHeroHeadline);


const countItems = [...document.querySelectorAll('[data-count]')];
const countObserver = new IntersectionObserver(entries => {
  if (!entries.some(entry => entry.isIntersecting)) return;
  countObserver.disconnect();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const started = performance.now();
  const tick = now => {
    const progress = Math.min((now - started) / 1100, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    countItems.forEach(item => { item.textContent = String(Math.round(Number(item.dataset.count) * eased)); });
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}, { threshold: .4 });
countObserver.observe(document.querySelector('.stats__list'));
