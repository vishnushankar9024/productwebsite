let idCounter = 0;
function uid(prefix = 'hub') {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

/**
 * Brand-accurate OPEN hexagon: top two edges = teal→green gradient;
 * remaining edges = subtle outline; gap on lower-right; yellow dot at base-left.
 */
export function openHexMark({
  size = 64,
  accent = null,
  variant = 'platform',
  showDot = true,
  className = '',
}) {
  const gradId = uid('grad');
  const glowId = uid('glow');
  const w = size;
  const h = size * 0.866;
  const cx = w / 2;
  const cy = h / 2;
  const r = w * 0.42;

  const pts = [];
  for (let i = 0; i < 6; i++) {
    const angle = ((60 * i - 90) * Math.PI) / 180;
    pts.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }

  const [p0, p1, p2, p3, p4, p5] = pts;
  const topPath = `M ${p5[0]} ${p5[1]} L ${p0[0]} ${p0[1]} L ${p1[0]} ${p1[1]}`;
  const rightPath = `M ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]}`;
  const leftPath = `M ${p4[0]} ${p4[1]} L ${p5[0]} ${p5[1]}`;
  const bottomLeftPath = `M ${p3[0]} ${p3[1]} L ${p4[0]} ${p4[1]}`;

  const isHub = variant === 'hub' && accent;
  const topStroke = isHub
    ? `stroke="${accent}"`
    : `stroke="url(#${gradId})"`;
  const outlineStroke = isHub
    ? `stroke="${accent}" stroke-opacity="0.35"`
    : `stroke="rgba(255,255,255,0.22)"`;

  const defs = isHub
    ? ''
    : `<defs>
      <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#29AB87"/>
        <stop offset="100%" stop-color="#37BF61"/>
      </linearGradient>
      <filter id="${glowId}" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>`;

  const sw = Math.max(2, size * 0.045);
  const swThin = Math.max(1.2, size * 0.028);
  const dotR = Math.max(3, size * 0.065);
  const dotX = p5[0] + (p4[0] - p5[0]) * 0.15;
  const dotY = p5[1] + (p4[1] - p5[1]) * 0.15 + dotR * 0.3;

  return `<svg class="open-hex ${className}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    ${defs}
    <g filter="${isHub ? '' : `url(#${glowId})`}">
      <path d="${topPath}" fill="none" ${topStroke} stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${rightPath}" fill="none" ${outlineStroke} stroke-width="${swThin}" stroke-linecap="round"/>
      <path d="${bottomLeftPath}" fill="none" ${outlineStroke} stroke-width="${swThin}" stroke-linecap="round"/>
      <path d="${leftPath}" fill="none" ${outlineStroke} stroke-width="${swThin}" stroke-linecap="round"/>
    </g>
    ${showDot ? `<circle cx="${dotX}" cy="${dotY}" r="${dotR}" fill="#F0C030"/>` : ''}
  </svg>`;
}

/** Engine tile: teal hex on navy panel (brand Core Engines treatment) */
export function engineHexTile(size = 72) {
  const inner = openHexMark({ size: size * 0.85, variant: 'platform', showDot: true });
  return `<div class="engine-hex-tile" style="width:${size}px;height:${size}px">${inner}</div>`;
}

export function brandLockup({ size = 88, showTagline = true } = {}) {
  const mark = openHexMark({ size, variant: 'platform', showDot: true });
  const tagline = showTagline
    ? `<p class="brand-lockup__tagline">Project Management. <em>Intelligently.</em></p>`
    : '';
  return `
    <div class="brand-lockup">
      <div class="brand-lockup__mark">${mark}</div>
      <div class="brand-lockup__text">
        <p class="brand-lockup__name"><span class="brand-lockup__t">t</span>heHub</p>
        ${tagline}
      </div>
    </div>`;
}

export function trinergyLockup() {
  return `<div class="trinergy-lockup" aria-label="Powered by trinergy">
    <span class="trinergy-lockup__label">Powered by</span>
    <span class="trinergy-lockup__mark">${openHexMark({ size: 22, variant: 'platform', showDot: true })}</span>
    <span class="trinergy-lockup__name">trinergy</span>
  </div>`;
}

// Legacy exports
export function hexSvg() {
  return openHexMark({ size: 48, variant: 'platform' });
}

export function hubHexSvg(color, size = 48) {
  return openHexMark({ size, accent: color, variant: 'hub', showDot: true });
}

const icons = {
  users: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  sparkles: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3v3m0 12v3M3 12h3m12 0h3"/><circle cx="12" cy="12" r="4"/></svg>`,
  workflow: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="M8.5 8.5 10 12m4-4 1.5 3.5M9 15h6"/></svg>`,
  document: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>`,
  forms: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  chart: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>`,
  shield: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  puzzle: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 7h-3a2 2 0 0 1-2-2V2M9 2v3a2 2 0 0 1-2 2H2m0 8h3a2 2 0 0 1 2 2v3m8-3v3a2 2 0 0 1-2 2h-3"/></svg>`,
  bell: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
};

export function icon(name) {
  return icons[name] || icons.sparkles;
}
