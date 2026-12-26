import { readFileSync, writeFileSync } from 'node:fs';

const docs = new URL('../docs/', import.meta.url);
const data = (file, mime) =>
  `data:image/${mime};base64,${readFileSync(new URL(file, docs)).toString('base64')}`;

function device(name, label, cx) {
  const image = data(`galeria/${name}-device.png`, 'png');
  return `
    <image xlink:href="${image}" x="${cx - 184}" y="50" width="368" height="760" preserveAspectRatio="xMidYMid meet"/>
    <text x="${cx}" y="852" fill="#dfd8ee" font-size="24" font-weight="600">${label}</text>`;
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1600" height="900" viewBox="0 0 1600 900" role="img" aria-labelledby="title desc">
  <title id="title">SugoiYomi Mobile</title>
  <desc id="desc">Vista previa de la biblioteca en Android e iOS. Ambas aplicaciones están en desarrollo.</desc>
  <defs>
    <radialGradient id="night" cx="50%" cy="42%" r="65%">
      <stop stop-color="#2a1246"/>
      <stop offset="1" stop-color="#07070d"/>
    </radialGradient>
  </defs>
  <rect width="1600" height="900" rx="36" fill="url(#night)"/>
  <g fill="none" stroke="#c084fc" stroke-opacity=".12">
    <circle cx="800" cy="432" r="342"/>
    <circle cx="800" cy="432" r="400"/>
  </g>
  <g font-family="Inter, Segoe UI, Arial, sans-serif" text-anchor="middle">
${device('android', 'Android', 296)}
${device('ios', 'iOS', 1304)}
    <image xlink:href="${data('screenshots/icon.png', 'png')}" x="702" y="182" width="196" height="196"/>
    <text x="800" y="469" fill="#fbf7ff" font-size="81" font-weight="750" letter-spacing="-2">SugoiYomi</text>
    <text x="800" y="523" fill="#cfafff" font-size="26" font-weight="600" letter-spacing="6">MOBILE</text>
    <path d="M714 575h172" stroke="#b484f4" stroke-opacity=".55" stroke-width="2"/>
    <text x="800" y="653" fill="#e9ddf9" font-size="32">En desarrollo</text>
  </g>
</svg>`;

writeFileSync(new URL('screenshots/mobile-showcase.svg', docs), svg);
