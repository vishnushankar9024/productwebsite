export function hexSvg(color = '#29AB87', size = 48, strokeOnly = false) {
  const gradId = `grad-${Math.random().toString(36).slice(2, 9)}`;
  const topStroke = strokeOnly
    ? `stroke="${color}" stroke-width="2" fill="none"`
    : `stroke="url(#${gradId})" stroke-width="2.5" fill="none"`;
  const bottomStroke = strokeOnly
    ? `stroke="rgba(255,255,255,0.2)" stroke-width="1.5" fill="none"`
    : `stroke="rgba(255,255,255,0.25)" stroke-width="1.5" fill="none"`;

  const gradient = strokeOnly
    ? ''
    : `<defs><linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#29AB87"/>
        <stop offset="100%" stop-color="#37BF61"/>
      </linearGradient></defs>`;

  return `<svg width="${size}" height="${size * 0.92}" viewBox="0 0 48 44" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    ${gradient}
    <path d="M24 3 L44 14 L44 30 L24 41 L4 30 L4 14 Z" ${topStroke} stroke-linejoin="round"/>
    <path d="M24 41 L44 30" ${bottomStroke}/>
    <path d="M4 30 L24 41" ${bottomStroke}/>
    <path d="M4 14 L4 30" ${bottomStroke}/>
  </svg>`;
}

export function hubHexSvg(color, size = 48) {
  return `<svg width="${size}" height="${size * 0.92}" viewBox="0 0 48 44" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M24 3 L44 14 L44 30 L24 41 L4 30 L4 14 Z" stroke="${color}" stroke-width="2.5" fill="none" stroke-linejoin="round"/>
    <path d="M24 41 L44 30 M4 30 L24 41 M4 14 L4 30" stroke="${color}" stroke-width="1" fill="none" opacity="0.4"/>
  </svg>`;
}

const icons = {
  users: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  sparkles: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3v3m0 12v3M3 12h3m12 0h3"/><circle cx="12" cy="12" r="4"/><path d="m8 8 1.5 1.5M14.5 14.5 16 16M16 8l-1.5 1.5M8 16l1.5-1.5"/></svg>`,
  workflow: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="M8.5 8.5 10 12m4-4 1.5 3.5M9 15h6"/></svg>`,
  document: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>`,
  forms: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  chart: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>`,
  shield: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  puzzle: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 7h-3a2 2 0 0 1-2-2V2M9 2v3a2 2 0 0 1-2 2H2m0 8h3a2 2 0 0 1 2 2v3m8-3v3a2 2 0 0 1-2 2h-3"/></svg>`,
  bell: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  mail: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="m22 6-10 7L2 6"/></svg>`,
  grid: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  layers: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>`,
};

export function icon(name) {
  return icons[name] || icons.grid;
}
