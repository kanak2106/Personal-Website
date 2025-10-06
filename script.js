document.addEventListener('DOMContentLoaded', () => {
  // Set year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

  // Smooth scroll is handled by CSS; ensure internal links close mobile menu (if present)
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      // skip if href is just '#'
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      // allow default; browsers scroll smoothly via CSS
    });
  });

  // Active nav highlighting based on sections coming into view
  const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
  const sectionIds = navLinks.map((a) => a.getAttribute('href')).filter(Boolean).map((h) => h.replace('#', ''));
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter((el) => !!el);

  const setActive = (id) => {
    navLinks.forEach((a) => {
      const href = a.getAttribute('href') || '';
      const matches = href === `#${id}`;
      a.classList.toggle('active', matches);
      if (matches) {
        a.setAttribute('aria-current', 'page');
      } else {
        a.removeAttribute('aria-current');
      }
    });
  };

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    {
      root: null,
      rootMargin: '0px 0px -50% 0px', // trigger when section top crosses middle of viewport
      threshold: 0.1,
    }
  );

  sections.forEach((sec) => navObserver.observe(sec));

  // Reveal animations
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
});
