// Generates a branded 1200x630 OpenGraph share card for every temple that has
// NO real hero photo (and therefore no photo-derived `hero.og`). Without this,
// those ~294 temples share on WhatsApp/social as the generic app icon (a blank
// square). The card mirrors the on-page placeholder hero — the same deterministic
// per-temple gradient + translucent gopuram silhouette (see apps/web/scripts/
// gen-heroes.mjs) — with the temple name, location, and site brand overlaid, so the
// share preview matches what the visitor sees on the page.
//
// Design notes:
//  - English temple name (Latin script) so a single card per temple renders with
//    a guaranteed font; all 9 locale pages reference the same card.
//  - Output is committed under apps/web/public/og-gen/ and served same-origin from
//    the static export (no R2/GCS dependency). Re-run when the photo-less set
//    changes: `node packages/content/scripts/gen-og-cards.mjs` (optionally
//    OG_ONLY=id1,id2). A temple that later gains a real hero.og uses that instead
//    (see apps/web/lib/seo.ts), so a stale card is harmless.
//
// Deps: sharp (already a dependency of @temple/content).
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = dirname(fileURLToPath(import.meta.url));
const templesDir = join(root, '..', 'data', 'temples', 'en');
const outDir = join(root, '..', '..', '..', 'apps', 'web', 'public', 'og-gen');

// Keep in sync with apps/web/scripts/gen-heroes.mjs / packages/core/src/media.ts.
const HERO_PALETTE = [
  '#8A3324', '#7A5230', '#6B4A2B', '#5C3A2E', '#7C5E1E',
  '#4E5A34', '#3F5661', '#5A3D5C', '#8A4B08', '#495B7A',
];
function hash(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return h;
}
const colorFor = (id) => HERO_PALETTE[hash(id) % HERO_PALETTE.length];
const accentFor = (id) => HERO_PALETTE[(hash(id) + 4) % HERO_PALETTE.length];

const W = 1200;
const H = 630;
const CREAM = '#F2EAD9';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Greedy word-wrap using an estimated advance width (Liberation Sans Bold ~0.56em
// average). Returns up to maxLines lines; ellipsizes if words were dropped.
function wrap(text, fontPx, maxWidth, maxLines) {
  const avg = fontPx * 0.56;
  const perLine = Math.max(6, Math.floor(maxWidth / avg));
  const words = text.split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? `${cur} ${w}` : w;
    if (t.length <= perLine) {
      cur = t;
    } else {
      if (cur) lines.push(cur);
      cur = w;
      if (lines.length === maxLines) break;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  if (lines.length > maxLines) lines.length = maxLines;
  const used = lines.join(' ').split(/\s+/).length;
  if (used < words.length && lines.length) {
    let last = lines[lines.length - 1];
    while (last.length > 3 && last.length + 1 > perLine) last = last.slice(0, -1);
    lines[lines.length - 1] = last.replace(/[\s.,]+$/, '') + '…';
  }
  return lines;
}

// Pick the largest font size at which the name fits.
function fitName(name) {
  const maxWidth = 1040;
  for (const px of [92, 80, 70, 60, 52]) {
    const lines = wrap(name, px, maxWidth, 3);
    const fitsAll = lines.join(' ').split(/\s+/).length >= name.split(/\s+/).length;
    if (fitsAll && lines.length <= (px >= 80 ? 2 : 3)) return { px, lines };
  }
  return { px: 52, lines: wrap(name, 52, maxWidth, 3) };
}

// Translucent gopuram silhouette, bottom-right, echoing the placeholder hero.
function gopuram() {
  const tiers = [];
  const gx = 980;
  const baseW = 360;
  const baseH = 30;
  let y = H - 70;
  for (let i = 0; i < 6; i++) {
    const w = baseW - i * 50;
    const x = gx - w / 2;
    tiers.push(`<rect x="${x.toFixed(0)}" y="${(y - baseH).toFixed(0)}" width="${w.toFixed(0)}" height="${baseH}" rx="5"/>`);
    y -= baseH + 5;
  }
  const topW = baseW - 6 * 50;
  tiers.push(`<path d="M ${gx} ${(y - 36).toFixed(0)} L ${(gx + topW / 2).toFixed(0)} ${y.toFixed(0)} L ${(gx - topW / 2).toFixed(0)} ${y.toFixed(0)} Z"/>`);
  return `<g fill="${CREAM}" fill-opacity="0.12">${tiers.join('')}</g>
    <circle cx="${gx}" cy="${(y - 48).toFixed(0)}" r="7" fill="${CREAM}" fill-opacity="0.22"/>`;
}

function cardSvg(t) {
  const base = colorFor(t.id);
  const accent = accentFor(t.id);
  const { px, lines } = fitName(t.name);
  const lineGap = px * 1.12;
  const blockH = (lines.length - 1) * lineGap;
  const ny = H / 2 - blockH / 2 - 18;
  const nameTspans = lines
    .map((ln, i) => `<tspan x="80" y="${(ny + i * lineGap).toFixed(0)}">${esc(ln)}</tspan>`)
    .join('');
  const locY = ny + blockH + 62;
  const loc = [t.location?.city, t.location?.state].filter(Boolean).join(', ');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${base}"/>
      <stop offset="1" stop-color="${accent}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  ${gopuram()}
  <rect x="0" y="0" width="${W}" height="8" fill="${CREAM}" fill-opacity="0.9"/>
  <text font-family="Liberation Sans, Arial, sans-serif" font-weight="700" font-size="${px}" fill="${CREAM}">${nameTspans}</text>
  ${loc ? `<text x="80" y="${locY.toFixed(0)}" font-family="Liberation Sans, Arial, sans-serif" font-size="38" fill="${CREAM}" fill-opacity="0.88">${esc(loc)}</text>` : ''}
  <text x="80" y="${H - 54}" font-family="Liberation Sans, Arial, sans-serif" font-weight="700" font-size="30" fill="${CREAM}" fill-opacity="0.95">Temples of South India</text>
  <text x="80" y="${H - 22}" font-family="Liberation Sans, Arial, sans-serif" font-size="25" fill="${CREAM}" fill-opacity="0.72">temples.dsquaregee.com</text>
</svg>`;
}

const ONLY = process.env.OG_ONLY ? new Set(process.env.OG_ONLY.split(',')) : null;
mkdirSync(outDir, { recursive: true });
const ids = readdirSync(templesDir).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, ''));

let made = 0, skipped = 0;
for (const id of ids) {
  if (ONLY && !ONLY.has(id)) continue;
  const t = JSON.parse(readFileSync(join(templesDir, `${id}.json`), 'utf8'));
  if (t.hero && t.hero.og) { skipped++; continue; }
  const svg = cardSvg({ id, name: t.name, location: t.location });
  const buf = await sharp(Buffer.from(svg)).jpeg({ quality: 82, progressive: true }).toBuffer();
  writeFileSync(join(outDir, `${id}.jpg`), buf);
  made++;
}
console.log(`gen-og-cards: wrote ${made} cards to apps/web/public/og-gen/ (skipped ${skipped} with real hero.og)`);
