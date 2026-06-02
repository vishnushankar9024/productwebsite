import '../css/base.css';
import '../css/components.css';
import { mountLayout } from './layout.js';
import { hubs, engines, clients, hubPageContent } from './data.js';
import { hexSvg, hubHexSvg, icon } from './icons.js';

const page = document.body.dataset.page || 'home';

mountLayout(page);

// Sticky header
const header = document.getElementById('site-header');
if (header) {
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Mobile nav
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

// Hub cards on homepage / platform
const hubGrid = document.getElementById('hub-grid');
if (hubGrid) {
  const base = window.location.pathname.includes('/hubs/') ? '..' : '.';
  hubGrid.innerHTML = hubs
    .map((hub) => {
      const clean = hub.href.replace(/^\//, '');
      const href = `${base}/${clean}`.replace(/\/\.\//g, '/').replace(/^\.\//, '');
      return `
        <a href="${href}" class="hub-card" style="--hub-accent: ${hub.color}">
          <div class="hex-mark hex-mark--md">${hubHexSvg(hub.color, 48)}<span class="hex-dot"></span></div>
          <div class="hub-card__name" style="color: ${hub.color}">${hub.name}</div>
          <div class="hub-card__tagline">${hub.tagline}</div>
          ${hub.future ? '<span class="hub-card__badge">Coming soon</span>' : ''}
        </a>
      `;
    })
    .join('');
}

// Engine grid
const engineGrid = document.getElementById('engine-grid');
if (engineGrid) {
  engineGrid.innerHTML = engines
    .map(
      (e) => `
      <article class="engine-card">
        <div class="engine-card__icon">${icon(e.icon)}</div>
        <h3>${e.name}</h3>
        <p>${e.description}</p>
      </article>
    `,
    )
    .join('');
}

// Hub wheel on homepage
const hubWheel = document.getElementById('hub-wheel');
if (hubWheel) {
  const angles = [0, 51, 103, 154, 206, 257, 309];
  const segments = hubs
    .map(
      (hub, i) => `
      <div class="hub-wheel__segment" style="--angle: ${angles[i]}deg; --hub-color: ${hub.color}">
        ${hub.name.replace('Hub', '')}
      </div>
    `,
    )
    .join('');
  hubWheel.innerHTML = `
    <div class="hub-wheel__center hex-mark hex-mark--lg">
      ${hexSvg('#29AB87', 100)}
      <span class="hex-dot" style="width:12px;height:12px;left:8px;bottom:4px"></span>
    </div>
    ${segments}
  `;
}

// Client pills
const clientList = document.getElementById('client-list');
if (clientList) {
  clientList.innerHTML = clients.map((c) => `<span class="client-pill">${c}</span>`).join('');
}

// Hub detail page features
const hubId = document.body.dataset.hub;
if (hubId && hubPageContent[hubId]) {
  const content = hubPageContent[hubId];
  const featuresEl = document.getElementById('hub-features');
  if (featuresEl) {
    featuresEl.innerHTML = content.features.map((f) => `<li>${f}</li>`).join('');
  }
  const intEl = document.getElementById('hub-integrations');
  if (intEl) {
    intEl.innerHTML = content.integrations.map((i) => `<span class="client-pill">${i}</span>`).join('');
  }
}

// Contact form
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
