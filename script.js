/* ─────────────────────────────────────────────
   HELENE LANDING PAGE — SCRIPTS
───────────────────────────────────────────── */

/* ── Nav: add .scrolled class on scroll ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });


/* ── Intersection Observer: fade-up reveal ── */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(
  '.feature-card, .how__step, .stat, blockquote, .download__inner, .hero__content'
).forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});


/* ── Counter animation ── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // ease out expo
    const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const value = Math.floor(eased * target);
    el.textContent = value.toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        counterObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.stat__num').forEach(el => {
  counterObserver.observe(el);
});


/* ── How-it-works: highlight step on scroll ── */
const steps = document.querySelectorAll('.how__step');

const stepObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      e.target.classList.toggle('active', e.isIntersecting);
    });
  },
  { threshold: 0.6 }
);

steps.forEach(step => stepObserver.observe(step));


/* ── Smooth hero entrance ── */
document.addEventListener('DOMContentLoaded', () => {
  const heroContent = document.querySelector('.hero__content');
  if (heroContent) {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(24px)';
    setTimeout(() => {
      heroContent.style.transition = 'opacity 1s ease 0.2s, transform 1s ease 0.2s';
      heroContent.style.opacity = '1';
      heroContent.style.transform = 'none';
    }, 100);
  }
});
