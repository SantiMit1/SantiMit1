declare global {
  interface Window {
    __portfolioReady?: boolean;
  }
}

const revealItems = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
  );

  revealItems.forEach((item) => observer.observe(item));
}

document.querySelectorAll<HTMLElement>('.project-row').forEach((row) => {
  const toggle = row.querySelector<HTMLButtonElement>('[data-project-toggle]');
  const panel = row.querySelector<HTMLElement>('[data-project-panel]');
  if (!toggle || !panel) return;

  toggle.setAttribute('aria-expanded', 'false');
  row.dataset.open = 'false';
  panel.inert = true;

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    const nextOpen = !isOpen;

    toggle.setAttribute('aria-expanded', String(nextOpen));
    row.dataset.open = String(nextOpen);
    panel.inert = !nextOpen;
  });
});

document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((link) => {
  link.addEventListener('click', () => {
    if (!location.hash) return;
    const url = new URL(link.href);
    url.hash = location.hash;
    link.href = url.href;
  });
});

window.__portfolioReady = true;

export {};
