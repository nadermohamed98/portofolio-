// Small progressive enhancements — the site works fully without JS.


const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Nav: scrolled state + progress bar
const nav = document.getElementById('nav');
const progress = document.querySelector('.progress');
const onScroll = () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const burger = document.getElementById('burger');
const links = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

// Reveal on scroll (with sibling stagger)
const reveals = document.querySelectorAll('.reveal');
reveals.forEach(el => {
  const siblings = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
  el.style.setProperty('--d', `${Math.min(siblings.indexOf(el), 6) * 0.08}s`);
});
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
reveals.forEach(el => io.observe(el));

// Count-up stats
const counters = document.querySelectorAll('.count');
const countIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to, suffix = el.dataset.suffix || '';
    countIO.unobserve(el);
    if (reduceMotion) { el.textContent = to.toLocaleString() + suffix; return; }
    const start = performance.now(), dur = 1600;
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * eased).toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.5 });
counters.forEach(c => countIO.observe(c));

// Typed roles
const typed = document.getElementById('typed');
const roles = ['Senior Software Engineer', 'Backend Team Lead', 'Laravel & API Architect', 'Payments & ERP Integrator', 'AI-Powered Developer'];
if (!reduceMotion) {
  let r = 0, i = roles[0].length, deleting = true;
  const loop = () => {
    const word = roles[r];
    typed.textContent = word.slice(0, i);
    let delay = deleting ? 35 : 70;
    if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
    else if (!deleting && i === roles[r].length) { deleting = true; delay = 2000; }
    i += deleting ? -1 : 1;
    setTimeout(loop, delay);
  };
  setTimeout(loop, 2200);
}

// Cursor spotlight on cards
document.querySelectorAll('.spot').forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - r.left}px`);
    card.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
});

// Active nav link
const sections = document.querySelectorAll('main section[id]');
const navIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => navIO.observe(s));
