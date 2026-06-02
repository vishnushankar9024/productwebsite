import '../css/base.css';
import '../css/components.css';
import '../css/hero.css';
import '../css/cards.css';
import '../css/effects.css';
import { mountLayout } from './layout.js';
import { hubs, engines, clients, hubPageContent } from './data.js';
import { openHexMark, hubHexSvg, icon } from './icons.js';
import { initReveal, initStatCounter } from './animations.js';

const page = document.body.dataset.page || 'home';

mountLayout(page);
initReveal();
initStatCounter();

const header = document.getElementById('site-header');
if (header) {
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

const toggle = document.getElementById('nav-toggle');
const menu = document.getElementById('nav-menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

document.querySelectorAll('[data-dropdown]').forEach((el) => {
  el.addEventListener('click', (e) => {
    if (window.innerWidth <= 1024) {
      e.preventDefault();
      el.parentElement?.classList.toggle('open');
    }
  });
});

// Hero brand lockup
const heroLockup = document.getElementById('hero-lockup');
if (heroLockup) {
  heroLockup.innerHTML = `
    <div class="brand-lockup brand-lockup--hero">
      <div class="brand-lockup__mark">${openHexMark({ size: 88, variant: 'platform', showDot: true })}</div>
      <div class="brand-lockup__text">
        <p class="brand-lockup__name"><span class="brand-lockup__t">t</span>heHub</p>
        <p class="brand-lockup__tagline">Project Management. <em>Intelligently.</em></p>
      </div>
    </div>`;
}

// Hub constellation
const constellation = document.getElementById('hub-constellation');
if (constellation) {
  const base = window.location.pathname.includes('/hubs/') ? '..' : '.';
  const angles = [0, 51.4, 102.8, 154.3, 205.7, 257.1, 308.6];
  const radius = 'min(42vw, 168px)';
  const items = hubs
    .map((hub, i) => {
      const clean = hub.href.replace(/^\//, '');
      const href = `${base}/${clean}`.replace(/\/\.\//g, '/').replace(/^\.\//, '');
      const short = hub.name.replace('Hub', '');
      return `
        <a href="${href}" class="hub-orbit-item" style="--angle: ${angles[i]}deg; --radius: ${radius}; --hub-color: ${hub.color}" title="${hub.name}">
          <div class="hub-orbit-item__hex">${openHexMark({ size: 44, accent: hub.color, variant: 'hub', showDot: true })}</div>
          <span class="hub-orbit-item__label">${short}</span>
        </a>`;
    })
    .join('');

  constellation.innerHTML = `
    <div class="hub-constellation__ring hub-constellation__ring--outer"></div>
    <div class="hub-constellation__ring hub-constellation__ring--inner"></div>
    <div class="hub-constellation__core">
      ${openHexMark({ size: 72, variant: 'platform', showDot: true })}
      <span class="hub-constellation__core-label">theHub</span>
    </div>
    ${items}`;
}

// Hub cards
const hubGrid = document.getElementById('hub-grid');
if (hubGrid) {
  const base = window.location.pathname.includes('/hubs/') ? '..' : '.';
  hubGrid.innerHTML = hubs
    .map((hub, i) => {
      const clean = hub.href.replace(/^\//, '');
      const href = `${base}/${clean}`.replace(/\/\.\//g, '/').replace(/^\.\//, '');
      return `
        <a href="${href}" class="hub-card reveal reveal-delay-${(i % 3) + 1}" style="--hub-accent: ${hub.color}">
          ${hub.future ? '<span class="hub-card__badge">Future</span>' : ''}
          <div class="hub-card__hex-wrap">${openHexMark({ size: 56, accent: hub.color, variant: 'hub', showDot: true })}</div>
          <div class="hub-card__name" style="color: ${hub.color}">${hub.name}</div>
          <div class="hub-card__tagline">${hub.tagline}</div>
          <p class="hub-card__desc">${hub.description.slice(0, 120)}…</p>
          <span class="hub-card__arrow">Explore →</span>
        </a>`;
    })
    .join('');
  initReveal();
}

// Engine grid
const engineGrid = document.getElementById('engine-grid');
if (engineGrid) {
  engineGrid.innerHTML = engines
    .map(
      (e, i) => `
      <article class="engine-card reveal reveal-delay-${(i % 3) + 1}">
        <div class="engine-card__frame">
          ${openHexMark({ size: 52, variant: 'platform', showDot: true })}
          <div class="engine-card__icon">${icon(e.icon)}</div>
        </div>
        <h3>${e.name}</h3>
        <p>${e.description}</p>
      </article>
    `,
    )
    .join('');
  initReveal();
}

// Clients
const clientList = document.getElementById('client-list');
if (clientList) {
  clientList.innerHTML = clients.map((c) => `<span class="client-pill">${c}</span>`).join('');
}

const trustLogos = document.getElementById('trust-logos');
if (trustLogos) {
  trustLogos.innerHTML = clients
    .map((c) => `<span class="trust-bar__logo">${c}</span>`)
    .join('');
}

// Hub detail
const hubId = document.body.dataset.hub;
if (hubId && hubPageContent[hubId]) {
  const content = hubPageContent[hubId];
  const hub = hubs.find((h) => h.id === hubId);
  const heroMark = document.getElementById('hub-hero-mark');
  if (heroMark && hub) {
    heroMark.innerHTML = openHexMark({ size: 100, accent: hub.color, variant: 'hub', showDot: true });
  }
  const featuresEl = document.getElementById('hub-features');
  if (featuresEl) {
    featuresEl.innerHTML = content.features.map((f) => `<li>${f}</li>`).join('');
  }
  const intEl = document.getElementById('hub-integrations');
  if (intEl) {
    intEl.innerHTML = content.integrations.map((i) => `<span class="client-pill">${i}</span>`).join('');
  }
}

const form = document.getElementById('demo-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Thank you — we will be in touch';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
      form.reset();
    }, 4000);
  });
}
