const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const videos = [...document.querySelectorAll('video')];
const manuallyPaused = new Set();
function sync(v) {
  const b = document.querySelector(`[data-video="${v.id}"]`);
  b.textContent = v.paused ? 'Play film' : 'Pause film';
  b.setAttribute(
    'aria-label',
    `${v.paused ? 'Play' : 'Pause'} ${v.id === 'hero-video' ? 'hero' : 'savory'} video`,
  );
}
videos.forEach((v) => {
  v.muted = true;
  v.addEventListener('play', () => sync(v));
  v.addEventListener('pause', () => sync(v));
  if (reduced.matches) {
    v.autoplay = false;
    v.pause();
  }
  sync(v);
});
document.querySelectorAll('[data-video]').forEach(
  (b) =>
    (b.onclick = () => {
      const v = document.getElementById(b.dataset.video);
      if (v.paused) {
        manuallyPaused.delete(v);
        v.play().catch(() => sync(v));
      } else {
        manuallyPaused.add(v);
        v.pause();
      }
    }),
);
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach(({ target: v, isIntersecting }) => {
      if (!isIntersecting) v.pause();
      else if (!reduced.matches && !manuallyPaused.has(v)) v.play().catch(() => sync(v));
    }),
  { threshold: 0.2 },
);
videos.forEach((v) => observer.observe(v));
reduced.addEventListener('change', () => {
  if (reduced.matches) videos.forEach((v) => v.pause());
});
const tabs = [...document.querySelectorAll('[data-filter]')];
function selectTab(b) {
  tabs.forEach((t) => {
    t.setAttribute('aria-selected', String(t === b));
    t.tabIndex = t === b ? 0 : -1;
  });
  document
    .querySelectorAll('[data-category]')
    .forEach(
      (a) => (a.hidden = b.dataset.filter !== 'all' && a.dataset.category !== b.dataset.filter),
    );
  document.getElementById('menu-panel').setAttribute('aria-labelledby', b.id);
}
tabs.forEach((b, i) => {
  b.onclick = () => selectTab(b);
  b.onkeydown = (e) => {
    let n;
    if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
    if (e.key === 'ArrowLeft') n = (i + tabs.length - 1) % tabs.length;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = tabs.length - 1;
    if (n !== undefined) {
      e.preventDefault();
      selectTab(tabs[n]);
      tabs[n].focus();
    }
  };
});
const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.append(progress);
const revealTargets = [
  ...document.querySelectorAll(
    '.intro>.eyebrow,.intro>h2,.intro>p:last-of-type,.seal,.section-copy>* ,.section-title,.tabs,.menu-list article,.visit>.eyebrow,.visit>h2,.visit-details,.visit>.button',
  ),
];
const reveals = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        reveals.unobserve(e.target);
      }
    }),
  { threshold: 0.12, rootMargin: '0px 0px -25px 0px' },
);
if (!reduced.matches)
  revealTargets.forEach((el, i) => {
    el.classList.add('reveal-ready');
    el.style.setProperty(
      '--reveal-delay',
      `${el.matches('.menu-list article') ? (i % 3) * 65 : 0}ms`,
    );
    reveals.observe(el);
  });
const hero = document.querySelector('.hero'),
  dessert = document.querySelector('.dessert-image'),
  film = document.querySelector('.film-frame');
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
let queued = false;
function drawScroll() {
  queued = false;
  if (reduced.matches) return;
  const vh = innerHeight,
    y = scrollY,
    h = hero.offsetHeight;
  const hp = clamp(y / h);
  hero.style.setProperty('--hero-y', `${hp * 95}px`);
  hero.style.setProperty('--hero-scale', String(1.06 - hp * 0.06));
  hero.style.setProperty('--copy-y', `${hp * -65}px`);
  hero.style.setProperty('--copy-opacity', String(1 - clamp(hp / 0.7)));
  document.documentElement.style.setProperty(
    '--page-progress',
    String(clamp(y / Math.max(1, document.documentElement.scrollHeight - vh))),
  );
  const dr = dessert.getBoundingClientRect();
  if (dr.bottom > 0 && dr.top < vh)
    dessert.style.setProperty(
      '--dessert-y',
      `${(clamp((vh - dr.top) / (vh + dr.height)) - 0.5) * 70}px`,
    );
  const fr = film.getBoundingClientRect();
  const fp = clamp((vh - fr.top) / (vh * 0.7));
  film.style.setProperty('--film-inset', `${(1 - fp) * 7}%`);
  film.style.setProperty('--film-radius', `${(1 - fp) * 32}px`);
}
function queueScroll() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(drawScroll);
  }
}
addEventListener('scroll', queueScroll, { passive: true });
addEventListener('resize', queueScroll);
reduced.addEventListener('change', () => {
  if (reduced.matches) {
    reveals.disconnect();
    revealTargets.forEach((el) => el.classList.add('in-view'));
  } else queueScroll();
});
tabs.forEach((t) => t.addEventListener('click', queueScroll));
queueScroll();
