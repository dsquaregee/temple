// Validates every content JSON file: required fields, locale/id consistency
// with its path, circuit stop references, and cross-locale parity with the
// English source of truth. Zero dependencies so it can run pre-install in CI.
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const dataDir = join(root, '..', 'data');
const LOCALES = ['en', 'ta', 'te', 'kn', 'ml', 'hi', 'bn', 'mr', 'or', 'zh'];

// Canonical parihara keys (keep in sync with packages/core/src/parihara.ts).
const PARIHARA_KEYS = new Set([
  'graha-surya', 'graha-chandra', 'graha-angaraka', 'graha-budha', 'graha-guru',
  'graha-shukra', 'graha-shani', 'graha-rahu', 'graha-ketu',
  'sarpa-dosha', 'kala-sarpa-dosha', 'pitru-dosha', 'progeny', 'marriage',
  'health', 'longevity', 'curse-relief',
]);

// Canonical rasi + nakshatra keys (keep in sync with packages/core/src/astro.ts).
const RASI_KEYS = new Set([
  'mesha', 'rishabha', 'mithuna', 'kataka', 'simha', 'kanya',
  'tula', 'vrischika', 'dhanus', 'makara', 'kumbha', 'meena',
]);
const NAKSHATRA_KEYS = new Set([
  'ashwini', 'bharani', 'krittika', 'rohini', 'mrigashira', 'ardra',
  'punarvasu', 'pushya', 'ashlesha', 'magha', 'purva-phalguni', 'uttara-phalguni',
  'hasta', 'chitra', 'swati', 'vishakha', 'anuradha', 'jyeshtha',
  'mula', 'purva-ashadha', 'uttara-ashadha', 'shravana', 'dhanishta', 'shatabhisha',
  'purva-bhadrapada', 'uttara-bhadrapada', 'revati',
]);

const errors = [];

function req(obj, key, type, ctx) {
  const v = key.split('.').reduce((o, k) => (o ? o[k] : undefined), obj);
  const ok =
    type === 'array'
      ? Array.isArray(v)
      : typeof v === type && (type !== 'string' || v.trim().length > 0);
  if (!ok) errors.push(`${ctx}: missing/invalid "${key}" (want ${type})`);
}

function load(kind) {
  const byLocale = {};
  const kindDir = join(dataDir, kind);
  for (const locale of readdirSync(kindDir).sort()) {
    // Only validate locales that are actually shipped (in LOCALES). Content
    // dirs for not-yet-launched locales (machine-bootstrap stubs awaiting
    // translation) are left dormant on disk and skipped until wired in.
    if (!LOCALES.includes(locale)) continue;
    byLocale[locale] = {};
    for (const file of readdirSync(join(kindDir, locale)).sort()) {
      if (!file.endsWith('.json')) continue;
      const ctx = `${kind}/${locale}/${file}`;
      let doc;
      try {
        doc = JSON.parse(readFileSync(join(kindDir, locale, file), 'utf8'));
      } catch (e) {
        errors.push(`${ctx}: JSON parse error — ${e.message}`);
        continue;
      }
      const id = file.replace(/\.json$/, '');
      if (doc.id !== id) errors.push(`${ctx}: id "${doc.id}" ≠ filename`);
      if (doc.locale !== locale)
        errors.push(`${ctx}: locale "${doc.locale}" ≠ directory`);
      byLocale[locale][id] = doc;

      if (kind === 'temples') {
        for (const k of [
          'name', 'nativeName', 'deity', 'tradition', 'period', 'dynasty',
          'style', 'summary', 'location.city', 'location.state',
          'sections.history', 'sections.architecture', 'sections.legends',
          'sections.festivals', 'sections.experience', 'visit.timings',
          'visit.dressCode', 'visit.photography', 'visit.gettingThere',
        ]) req(doc, k, 'string', ctx);
        req(doc, 'century', 'number', ctx);
        req(doc, 'location.lat', 'number', ctx);
        req(doc, 'location.lng', 'number', ctx);
        req(doc, 'unesco', 'boolean', ctx);
        req(doc, 'circuits', 'array', ctx);
        if (doc.parihara !== undefined) {
          if (!Array.isArray(doc.parihara) || doc.parihara.some((k) => !PARIHARA_KEYS.has(k)))
            errors.push(`${ctx}: "parihara" must be an array of valid parihara keys`);
        }
        if (doc.rasi !== undefined) {
          if (!Array.isArray(doc.rasi) || doc.rasi.some((k) => !RASI_KEYS.has(k)))
            errors.push(`${ctx}: "rasi" must be an array of valid rasi keys`);
        }
        if (doc.nakshatra !== undefined) {
          if (!Array.isArray(doc.nakshatra) || doc.nakshatra.some((k) => !NAKSHATRA_KEYS.has(k)))
            errors.push(`${ctx}: "nakshatra" must be an array of valid nakshatra keys`);
        }
      } else {
        for (const k of ['name', 'nativeName', 'theme', 'region', 'description'])
          req(doc, k, 'string', ctx);
        req(doc, 'stops', 'array', ctx);
      }
    }
  }
  return byLocale;
}

const temples = load('temples');
const circuits = load('circuits');

// Circuit stops must reference temples that exist in the same locale.
for (const [locale, byId] of Object.entries(circuits)) {
  for (const c of Object.values(byId)) {
    for (const stop of c.stops ?? []) {
      if (!temples[locale]?.[stop])
        errors.push(`circuits/${locale}/${c.id}: stop "${stop}" has no temple file`);
    }
  }
}

// Optional regional groups must partition the stops exactly, in order.
for (const [locale, byId] of Object.entries(circuits)) {
  for (const c of Object.values(byId)) {
    if (!c.groups) continue;
    const flat = c.groups.flatMap((g) => g.stops ?? []);
    if (c.groups.some((g) => !/^[a-z0-9-]+$/.test(g.id ?? '') || typeof g.name !== 'string' || !g.name.trim() || !Array.isArray(g.stops)))
      errors.push(`circuits/${locale}/${c.id}: every group needs a slug id, a name and a stops array`);
    const enIds = (circuits.en?.[c.id]?.groups ?? []).map((g) => g.id).join();
    if (c.groups.map((g) => g.id).join() !== enIds)
      errors.push(`circuits/${locale}/${c.id}: group ids must match the English circuit (they are URLs)`);
    if (flat.join() !== (c.stops ?? []).join())
      errors.push(`circuits/${locale}/${c.id}: groups' stops, in order, must equal stops`);
  }
}

// Circuit membership is recorded on both sides (circuit.stops and
// temple.circuits); they must agree so a newly added temple can't be listed on
// a circuit yet missing from its route map, or vice versa. Every stop also
// needs real coordinates — the route map is drawn from them.
for (const [locale, byId] of Object.entries(circuits)) {
  for (const c of Object.values(byId)) {
    const stops = new Set(c.stops ?? []);
    for (const t of Object.values(temples[locale] ?? {})) {
      const listed = (t.circuits ?? []).includes(c.id);
      if (listed && !stops.has(t.id))
        errors.push(`circuits/${locale}/${c.id}: temple "${t.id}" lists this circuit but is not in its stops`);
      if (!listed && stops.has(t.id))
        errors.push(`temples/${locale}/${t.id}: is a stop of circuit "${c.id}" but its "circuits" field omits it`);
      if (stops.has(t.id)) {
        const { lat, lng } = t.location ?? {};
        // Bounds of the route-map land outline (packages/core/geo/south-asia-land.json).
        if (!(Number.isFinite(lat) && lat >= 4 && lat <= 37 && Number.isFinite(lng) && lng >= 66 && lng <= 98))
          errors.push(`temples/${locale}/${t.id}: location lat/lng missing or outside the route-map area (South Asia)`);
      }
    }
  }
}

// Every non-English locale must mirror the English catalog exactly.
const enTemples = Object.keys(temples.en ?? {}).sort();
const enCircuits = Object.keys(circuits.en ?? {}).sort();
for (const locale of LOCALES) {
  const t = Object.keys(temples[locale] ?? {}).sort();
  const c = Object.keys(circuits[locale] ?? {}).sort();
  if (t.join() !== enTemples.join())
    errors.push(`locale ${locale}: temple set differs from en (${t.length} vs ${enTemples.length})`);
  if (c.join() !== enCircuits.join())
    errors.push(`locale ${locale}: circuit set differs from en`);
  // Parihara / rasi / nakshatra keys are locale-independent, so every locale
  // must mirror en's.
  for (const id of enTemples) {
    const enP = (temples.en?.[id]?.parihara ?? []).join();
    const locP = (temples[locale]?.[id]?.parihara ?? []).join();
    if (enP !== locP)
      errors.push(`temples/${locale}/${id}: "parihara" differs from en (${locP || '∅'} vs ${enP || '∅'})`);
    const enR = (temples.en?.[id]?.rasi ?? []).join();
    const locR = (temples[locale]?.[id]?.rasi ?? []).join();
    if (enR !== locR)
      errors.push(`temples/${locale}/${id}: "rasi" differs from en (${locR || '∅'} vs ${enR || '∅'})`);
    const enN = (temples.en?.[id]?.nakshatra ?? []).join();
    const locN = (temples[locale]?.[id]?.nakshatra ?? []).join();
    if (enN !== locN)
      errors.push(`temples/${locale}/${id}: "nakshatra" differs from en (${locN || '∅'} vs ${enN || '∅'})`);
  }
}

// The English pronunciation lexicon: keys become word-boundary regexes in
// gen-audio.mjs, so they must be plain letters (no regex metacharacters).
{
  const ctx = 'pronunciation/en.json';
  try {
    const { words } = JSON.parse(readFileSync(join(dataDir, 'pronunciation', 'en.json'), 'utf8'));
    for (const [word, say] of Object.entries(words ?? {})) {
      if (!/^[A-Za-z]+$/.test(word)) errors.push(`${ctx}: key "${word}" must be letters only`);
      if (typeof say !== 'string' || !say.trim()) errors.push(`${ctx}: "${word}" has no respelling`);
    }
  } catch (e) {
    errors.push(`${ctx}: ${e.message}`);
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} content error(s):`);
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}
console.log(
  `✓ content valid: ${enTemples.length} temples × ${LOCALES.length} locales, ${enCircuits.length} circuits`
);
