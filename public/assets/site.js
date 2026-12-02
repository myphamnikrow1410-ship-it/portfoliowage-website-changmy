'use strict';
const html = document.documentElement;
html.classList.add('js');
const themeButton = document.querySelector('.theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
function updateTheme(theme) {
  html.dataset.theme = theme;
  const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`;
  themeButton?.setAttribute('aria-label', label);
  themeButton?.setAttribute('title', label);
  themeMeta?.setAttribute('content', theme === 'dark' ? '#201C23' : '#F5F4F8');
}
if (themeButton) {
  themeButton.hidden = false;
  updateTheme(html.dataset.theme || 'light');
  themeButton.addEventListener('click', () => {
    const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    updateTheme(next);
    try { localStorage.setItem('my-portfolio-theme', next); } catch (_) {}
  });
}
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
const mobile = matchMedia('(max-width: 767px)');
function setMenu(open) {
  menu?.setAttribute('aria-expanded', String(open));
  nav?.classList.toggle('is-open', open);
}
if (menu && nav) {
  menu.hidden = false;
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
  });
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) setMenu(false); });
  mobile.addEventListener('change', () => setMenu(false));
}
// Native anchors remain usable without JavaScript. Track the visible section in the nav.
const sectionLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
const sectionById = new Map(sectionLinks.map(link => [link.hash.slice(1), link]));
if ('IntersectionObserver' in window && sectionLinks.length) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      sectionLinks.forEach(link => link.removeAttribute('aria-current'));
      sectionById.get(entry.target.id)?.setAttribute('aria-current', 'location');
    }
  }, { rootMargin: '-15% 0px -70% 0px' });
  sectionById.forEach((link, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}
window.addEventListener('pageshow', () => {
  try {
    const saved = localStorage.getItem('my-portfolio-theme');
    if (saved === 'dark' || saved === 'light') updateTheme(saved);
  } catch (_) {}
});
const copy = document.querySelector('.copy-button');
const status = document.querySelector('.copy-status');
if (copy && status) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard not available');
      await navigator.clipboard.writeText(copy.dataset.copy);
      status.textContent = 'Email address copied.';
    } catch (_) {
      const input = document.createElement('textarea'); input.value = copy.dataset.copy;
      input.style.cssText = 'position:fixed;left:-9999px;top:0;'; document.body.append(input); input.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
      input.remove(); copy.focus();
      status.textContent = ok ? 'Email address copied.' : 'Please select and copy the email address above.';
    }
  });
}
// Static local preview: a file:// browser cannot resolve directory routes to index.html.
if (location.protocol === 'file:') {
  document.querySelectorAll('a[href="projects/hitalent/"]').forEach(a => a.setAttribute('href', 'projects/hitalent/index.html'));
  document.querySelectorAll('a[href="../../"], a[href="../../#projects"]').forEach(a => a.setAttribute('href', '../../index.html' + a.hash));
}
