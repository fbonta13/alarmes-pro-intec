// Renders a 1200x630 Open Graph image per page and language, from each built page's H1.
// Phase 1: plex line drawing + logo. Phase 2 replaces the drawing with a render of the 3D scene.
import { Resvg } from '@resvg/resvg-js';
import { parse } from 'node-html-parser';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const OUT = existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist';
const fonts = ['300', '400', '500'].map((w) => `scripts/assets/HostGrotesk-${w}.ttf`);
const logoWhite = readFileSync('public/brand/prointec-logo.svg', 'utf8'); // colour logo on the light background
// Which scene render illustrates each page (see scripts/render-scene.mjs).
const RENDER = { home: 1, services: 1, upgrade: 4, alarm: 2, monitoring: 3, cameras: 5, smarthome: 6, fire: 7, access: 7, residential: 2, commercial: 7, design: 6, company: 1, faq: 1, quote: 1, contact: 1, privacy: 1, terms: 1 };
const renderData = (n) => `data:image/jpeg;base64,${readFileSync(`scripts/assets/renders/ch${n}.jpg`).toString('base64')}`;
const logoInner = logoWhite.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/<title>.*?<\/title>/, '');

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
  });
}

function wrap(text, max) {
  const words = text.split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > max) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w;
  }
  if (cur.trim()) lines.push(cur.trim());
  return lines.slice(0, 4);
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Same geometry as src/components/PlexDrawing.astro, simplified.
function plex() {
  const balusters = (y1, y2) => Array.from({ length: 33 }, (_, i) => `M${97 + i * 7} ${y1}V${y2}`).join('');
  let treads = '', rail = '';
  for (let i = 0; i <= 22; i++) {
    const t = (i / 22) * 1.25 * Math.PI * 2, x = 52 + 24 * Math.sin(t), y = 320 - (83 * i) / 22;
    if (i) treads += `M52 ${y.toFixed(1)}H${x.toFixed(1)}`;
    rail += `${i ? 'L' : 'M'}${x.toFixed(1)} ${(y - 16).toFixed(1)}`;
  }
  const win = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
  return `<g fill="none" stroke="#B9CCEB" stroke-width="1.6" stroke-linejoin="round">
    <path d="M8 320H412V348H8Z"/><path d="M90 320V70H330V320"/><path d="M84 70H336V58H84Z"/><path d="M88 58V50H332V58"/>
    <path d="${win(104, 258, 40, 44)}M164 250h26v70h-26Z${win(214, 258, 44, 44)}M282 250h26v70h-26Z"/>
    <path d="${win(104, 176, 30, 44)}M150 168h26v69h-26Z${win(196, 176, 54, 44)}M270 168h26v69h-26Z M90 212H330"/>
    <path d="${win(104, 93, 30, 44)}M150 85h26v69h-26Z${win(196, 93, 54, 44)}M270 85h26v69h-26Z M90 129H330"/>
    <path d="${balusters(212, 237)}${balusters(129, 154)}" stroke-opacity="0.7"/>
    <path d="M52 320V221${treads}" stroke-opacity="0.85"/><path d="${rail}"/><path d="M90 237H76"/>
  </g>`;
}

let n = 0;
for (const file of walk(OUT)) {
  const html = parse(readFileSync(file, 'utf8'));
  const og = html.querySelector('meta[property="og:image"]')?.getAttribute('content');
  const h1 = html.querySelector('h1')?.text.trim();
  if (!og || !h1 || !og.includes('/og/')) continue;
  if (!html.querySelector('link[rel="canonical"]')) continue; // 404 and other non-canonical pages reuse home.png
  const rel = new URL(og).pathname;
  const target = join(OUT, rel);
  const id = rel.split('/').pop().replace('.png', '');
  const lines = wrap(h1.replace(/\u202F/g, '\u00A0'), 17);
  const size = lines.length > 3 ? 44 : 52;
  const text = lines.map((l, i) => `<text x="72" y="${250 + i * size * 1.08}" font-family="Host Grotesk" font-weight="300" font-size="${size}" fill="#1E2630" letter-spacing="-1">${esc(l)}</text>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#EEF3F7"/>
    <svg x="72" y="64" width="260" height="68" viewBox="-6 -1 202 53">${logoInner}</svg>
    ${text}
    <text x="72" y="566" font-family="Host Grotesk" font-weight="400" font-size="26" fill="#055BB0">alarmesprointec.ca</text>
    <image href="${renderData(RENDER[id] ?? 1)}" x="600" y="0" width="600" height="630" preserveAspectRatio="xMidYMid slice"/>
  </svg>`;
  const png = new Resvg(svg, { font: { fontFiles: fonts, loadSystemFonts: false, defaultFontFamily: 'Host Grotesk' } }).render().asPng();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, png);
  n++;
}
console.log(`[og] ${n} images written to ${OUT}/og`);
