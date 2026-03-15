// Smooth scroll only for in-page anchor links (if any)
document.querySelectorAll('.nav-links a[href^="#"]').forEach((el) => {
  el.addEventListener('click', (e) => {
    const targetId = el.getAttribute('href');
    if (!targetId || !targetId.startsWith('#')) return;
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const navLinksEl = document.querySelector('.nav-links');
    navLinksEl?.classList.remove('open');
  });
});

// Highlight active nav link based on current page
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
const navLinksAll = document.querySelectorAll('.nav-links a[href]');

navLinksAll.forEach((link) => {
  const href = link.getAttribute('href');
  if (!href) return;
  const hrefFile = href.split('#')[0];
  if (hrefFile === currentPath) {
    link.classList.add('active');
  }
});

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Timeline animation + skill bars with IntersectionObserver
const observerOptions = {
  threshold: 0.25,
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.timeline-item').forEach((item) => {
  revealObserver.observe(item);
});

document.querySelectorAll('.skill-bar').forEach((bar) => {
  revealObserver.observe(bar);
});

// Apply scroll reveal animation to common elements
const scrollAnimatedSelectors = [
  '.section',
  '.card',
  '.gallery-item',
  '.contact-form',
  '.about-card',
];

scrollAnimatedSelectors.forEach((selector) => {
  document.querySelectorAll(selector).forEach((el) => {
    el.classList.add('animate-on-scroll');
    revealObserver.observe(el);
  });
});

// Scroll-to-top button visibility
const scrollTopBtn = document.querySelector('.scroll-top');

window.addEventListener('scroll', () => {
  if (!scrollTopBtn) return;
  const shouldShow = window.scrollY > 400;
  scrollTopBtn.classList.toggle('visible', shouldShow);
});

scrollTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Contact form (front-end only simulation)
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = (formData.get('name') || '').toString().trim();
    const email = (formData.get('email') || '').toString().trim();
    const message = (formData.get('message') || '').toString().trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in all fields.';
      formStatus.classList.remove('success');
      formStatus.classList.add('error');
      return;
    }

    formStatus.textContent = 'Thank you! Your message has been recorded locally.';
    formStatus.classList.remove('error');
    formStatus.classList.add('success');
    contactForm.reset();
  });
}

// Dynamic year in footer
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

