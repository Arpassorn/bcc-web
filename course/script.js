'use strict';

// ===== Accordion: Curriculum Modules =====
function toggleModule(headerEl) {
  const card = headerEl.closest('.module-card');
  const isOpen = card.classList.contains('open');

  // Close all
  document.querySelectorAll('.module-card.open').forEach(c => c.classList.remove('open'));

  // Toggle clicked
  if (!isOpen) card.classList.add('open');
}

// ===== Accordion: FAQ =====
function toggleFaq(questionEl) {
  const item = questionEl.closest('.faq-item');
  const isOpen = item.classList.contains('open');

  document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));

  if (!isOpen) item.classList.add('open');
}

// ===== Navbar: highlight active section =====
(function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(a => a.classList.remove('active'));
          const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach(s => observer.observe(s));
})();

// ===== Navbar: add scrolled shadow =====
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  nav.style.boxShadow = window.scrollY > 20
    ? '0 2px 24px rgba(0,0,0,0.5)'
    : 'none';
});

// ===== Fade-in on scroll =====
(function initFadeIn() {
  const style = document.createElement('style');
  style.textContent = `
    .fade-in { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
    .fade-in.visible { opacity: 1; transform: translateY(0); }
    .nav-links a.active { color: #fff !important; }
  `;
  document.head.appendChild(style);

  const targets = document.querySelectorAll(
    '.feature-card, .module-card, .instructor-card, .price-card, .faq-item'
  );
  targets.forEach(el => el.classList.add('fade-in'));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  targets.forEach(el => io.observe(el));
})();

// ===== Open first module by default =====
document.addEventListener('DOMContentLoaded', () => {
  const first = document.querySelector('.module-card');
  if (first) first.classList.add('open');
});
