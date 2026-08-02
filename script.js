/* ══════════════════════════════════════════════════════
   SCRIPT.JS — Hassen M'hammedi Bouzina Portfolio
   Dark Dashboard Edition
   ══════════════════════════════════════════════════════ */

'use strict';

// ─── Year ───
document.getElementById('year').textContent = new Date().getFullYear();

// ─── Navbar scroll state ───
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

// ─── Mobile menu ───
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});

// ─── Active nav on scroll ───
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.3 });

sections.forEach(s => sectionObserver.observe(s));

// ─── Scroll Reveal ───
const revealTargets = document.querySelectorAll(
  '.service-card, .stat-card, .timeline-item, .lang-card, .contact-item, .social-btn, .skill-chip, .scard'
);
revealTargets.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 5) * 75}ms`;
});

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealTargets.forEach(el => revealObs.observe(el));

// ─── Language bar animation (uses CSS --tw variable) ───
const langFills = document.querySelectorAll('.lang-fill');

const langObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      langObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

langFills.forEach(fill => langObs.observe(fill));

// ─── Stat counter animation ───
const statNums = document.querySelectorAll('.stat-number, .h-stat-num');

function animateCounter(el) {
  const raw    = el.textContent.trim();
  const target = parseInt(raw.replace(/\D/g, ''), 10);
  const suffix = raw.replace(/[0-9]/g, '');
  if (isNaN(target)) return;

  const duration = 1300;
  const step     = 16;
  const inc      = target / (duration / step);
  let current    = 0;

  const timer = setInterval(() => {
    current += inc;
    if (current >= target) {
      el.textContent = `${target}${suffix}`;
      clearInterval(timer);
    } else {
      el.textContent = `${Math.floor(current)}${suffix}`;
    }
  }, step);
}

const counterObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.7 });

statNums.forEach(el => counterObs.observe(el));

// ─── Smooth scroll (Safari fallback) ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const id  = this.getAttribute('href').slice(1);
    const el  = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const top = el.getBoundingClientRect().top + window.scrollY - parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '66', 10);
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ─── Keyboard: service cards ───
document.querySelectorAll('.service-card[tabindex]').forEach(card => {
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
  });
});
