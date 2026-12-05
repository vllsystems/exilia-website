const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

if (menuButton && navigation) {
  const setOpen = (open) => {
    menuButton.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
    if (open) header.classList.add('is-scrolled');
    else onScroll();
  };
  menuButton.addEventListener('click', () => setOpen(menuButton.getAttribute('aria-expanded') !== 'true'));
  navigation.addEventListener('click', (e) => { if (e.target instanceof HTMLAnchorElement) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
}

// Highlight the nav link of the section in view
const links = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => io.observe(s));
}

// Drifting embers in the hero (single, subtle moving element)
const canvas = document.querySelector('.embers');
if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const ctx = canvas.getContext('2d');
  let w, h, embers = [], running = true;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = canvas.width = r.width; h = canvas.height = r.height;
    embers = Array.from({ length: Math.round(w / 38) }, () => spawn(true));
  };
  const spawn = (anywhere) => ({
    x: Math.random() * w, y: anywhere ? Math.random() * h : h + 10,
    r: Math.random() * 1.6 + .4, vy: Math.random() * .35 + .15,
    vx: (Math.random() - .5) * .25, a: Math.random() * .5 + .25, p: Math.random() * 6.28
  });
  const tick = () => {
    if (running) {
      ctx.clearRect(0, 0, w, h);
      embers.forEach((e, i) => {
        e.y -= e.vy; e.p += .02; e.x += e.vx + Math.sin(e.p) * .2;
        if (e.y < -10) embers[i] = spawn(false);
        ctx.beginPath();
        ctx.fillStyle = `rgba(230, 150, 70, ${e.a * (e.y / h * .6 + .4)})`;
        ctx.shadowColor = 'rgba(230, 120, 40, .9)'; ctx.shadowBlur = 8;
        ctx.arc(e.x, e.y, e.r, 0, 6.28); ctx.fill();
      });
    }
    requestAnimationFrame(tick);
  };
  new IntersectionObserver(([en]) => { running = en.isIntersecting; }).observe(canvas);
  window.addEventListener('resize', resize);
  resize(); tick();
}

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
