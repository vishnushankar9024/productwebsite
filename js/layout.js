import { hubs } from './data.js';
import { openHexMark } from './icons.js';

function basePath() {
  const path = window.location.pathname;
  if (path.includes('/hubs/')) return '..';
  return '.';
}

function link(href, base) {
  if (href.startsWith('http') || href.startsWith('#')) return href;
  const clean = href.replace(/^\//, '');
  return `${base}/${clean}`.replace(/\/\.\//g, '/').replace(/([^:]\/)\/+/g, '$1');
}

export function renderHeader(active = '') {
  const base = basePath();
  const hubLinks = hubs
    .map(
      (h) =>
        `<li><a href="${link(h.href.replace(/^\//, ''), base)}">${h.textName}</a></li>`,
    )
    .join('');

  const navItems = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'platform.html', label: 'Platform', key: 'platform' },
    { key: 'hubs', label: 'Hubs', dropdown: hubLinks },
    { href: 'hubibi.html', label: 'Hubibi', key: 'hubibi' },
    { href: 'clients.html', label: 'Clients', key: 'clients' },
    { href: 'about.html', label: 'About', key: 'about' },
  ];

  const linksHtml = navItems
    .map((item) => {
      if (item.dropdown) {
        return `<li class="nav-dropdown">
          <a href="#" class="${active === 'hubs' ? 'active' : ''}" data-dropdown>${item.label} ▾</a>
          <ul class="nav-dropdown-menu">${item.dropdown}</ul>
        </li>`;
      }
      const isActive = active === item.key ? ' active' : '';
      return `<li><a href="${link(item.href, base)}" class="${isActive.trim()}">${item.label}</a></li>`;
    })
    .join('');

  const logoMark = openHexMark({ size: 40, variant: 'platform', showDot: true });

  return `
    <header class="site-header" id="site-header">
      <div class="container nav-inner">
        <a href="${link('index.html', base)}" class="nav-logo" aria-label="theHub home">
          <span class="nav-logo__hex">${logoMark}</span>
          <span><span class="logo-t">t</span>heHub</span>
        </a>
        <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" id="nav-toggle">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
        </button>
        <nav class="nav-links-wrap" id="nav-menu" aria-label="Main">
          <ul class="nav-links">
            ${linksHtml}
            <li class="nav-cta"><a href="${link('contact.html', base)}" class="btn btn-primary btn-glow">Request Demo</a></li>
          </ul>
        </nav>
      </div>
    </header>
  `;
}

export function renderFooter() {
  const base = basePath();
  const hubCols = hubs
    .slice(0, 4)
    .map((h) => `<li><a href="${link(h.href.replace(/^\//, ''), base)}">${h.textName}</a></li>`)
    .join('');
  const hubCols2 = hubs
    .slice(4)
    .map((h) => `<li><a href="${link(h.href.replace(/^\//, ''), base)}">${h.textName}</a></li>`)
    .join('');

  const logoMark = openHexMark({ size: 36, variant: 'platform', showDot: true });

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="${link('index.html', base)}" class="nav-logo">
              <span class="nav-logo__hex">${logoMark}</span>
              <span><span class="logo-t">t</span>heHub</span>
            </a>
            <p>AI-native project management for construction and real estate. <em style="color:var(--teal);font-style:italic">Project Management. Intelligently.</em></p>
          </div>
          <div class="footer-col">
            <h4>Platform</h4>
            <ul>
              <li><a href="${link('platform.html', base)}">Architecture</a></li>
              <li><a href="${link('hubibi.html', base)}">Hubibi AI</a></li>
              <li><a href="${link('clients.html', base)}">Clients</a></li>
              <li><a href="${link('contact.html', base)}">Request Demo</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Business Hubs</h4>
            <ul>${hubCols}</ul>
          </div>
          <div class="footer-col">
            <h4>More Hubs</h4>
            <ul>${hubCols2}</ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} theHub. All rights reserved.</p>
          <p class="trinergy-lockup"><span class="trinergy-lockup__label">Powered by</span> <strong class="trinergy-lockup__name">trinergy</strong></p>
        </div>
      </div>
    </footer>
  `;
}

export function mountLayout(active = '') {
  const headerEl = document.getElementById('site-header-mount');
  const footerEl = document.getElementById('site-footer-mount');
  if (headerEl) headerEl.outerHTML = renderHeader(active);
  if (footerEl) footerEl.outerHTML = renderFooter();
}
