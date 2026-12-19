'use strict';

const button = document.querySelector('.menu');
const nav = document.querySelector('#primary-nav');
const narrow = window.matchMedia('(max-width: 760px)');

function showMenu(open) {
  button.setAttribute('aria-expanded', String(open));
  button.textContent = open ? 'Close' : 'Menu';
  nav.hidden = narrow.matches && !open;
}

function fitMenu() {
  button.hidden = !narrow.matches;
  showMenu(false);
}

fitMenu();
narrow.addEventListener('change', fitMenu);
button.addEventListener('click', () => showMenu(nav.hidden));
document.addEventListener('click', event => {
  if (!button.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && narrow.matches && !nav.hidden) {
    showMenu(false);
    button.focus();
  }
});
document.addEventListener('focusin', event => {
  if (event.target !== button && !nav.contains(event.target)) showMenu(false);
});
document.querySelector('#year').textContent = new Date().getFullYear();

// Keep the page readable without JavaScript or when motion is reduced.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const progress = document.querySelector('.progress');
  const update = () => {
    const distance = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = 'scaleX(' + Math.max(0, Math.min(1, scrollY / Math.max(1, distance))) + ')';
  };
  window.addEventListener('scroll', update, {passive: true});
  window.addEventListener('resize', update);
  update();
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll('article,.notes,.contact').forEach(section => observer.observe(section));
  }
}
