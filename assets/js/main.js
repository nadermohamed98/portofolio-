// Small progressive enhancements. Everything works without JavaScript.
window.__ready = true;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.getElementById('year').textContent = new Date().getFullYear();

// Scroll progress rule
const progress = document.querySelector('.progress');
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Gentle reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Count-up numbers (the final values are already in the HTML)
const countIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to;
    countIO.unobserve(el);
    if (reduceMotion) return;
    const start = performance.now(), dur = 1400;
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.6 });
document.querySelectorAll('.count').forEach(c => countIO.observe(c));

// Highlight the current section in the side index
const links = document.querySelectorAll('.index a');
const navIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => {
      const on = a.getAttribute('href') === `#${e.target.id}`;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-35% 0px -60% 0px' });
document.querySelectorAll('main section[id]').forEach(s => navIO.observe(s));

// CV popup. Phones and browsers without <dialog> or an inline PDF viewer
// keep the plain link, which opens the PDF in a new tab.
const cvModal = document.getElementById('cv-modal');
const canInlinePdf = navigator.pdfViewerEnabled !== false && matchMedia('(min-width: 700px)').matches;
if (cvModal && typeof cvModal.showModal === 'function' && canInlinePdf) {
  const frame = cvModal.querySelector('iframe');
  let opener = null;
  document.querySelectorAll('[data-cv-view]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      opener = a;
      if (!frame.src) frame.src = a.getAttribute('href') + '#view=FitH';
      cvModal.showModal();
      document.body.classList.add('cv-lock');
    });
  });
  cvModal.querySelector('.cv-close').addEventListener('click', () => cvModal.close());
  // Click on the backdrop closes it
  cvModal.addEventListener('click', e => { if (e.target === cvModal) cvModal.close(); });
  cvModal.addEventListener('close', () => {
    document.body.classList.remove('cv-lock');
    if (opener) opener.focus();
  });
}
