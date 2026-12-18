// Emits the per-locale Discover search index: `{ <temple-id>: "<search text>" }`,
// where the text is the lowercased deity/tradition/style/period for that temple.
// These four fields are searchable but never displayed on the Discover card, so
// they are kept OFF the listing HTML payload (see TempleCardData) and loaded
// lazily by the Discover tab instead. One JSON per locale is written to
// apps/web/public/search/<locale>.json, so Next copies it into the static export
// and Firebase serves it at /search/<locale>.json (CSP connect-src 'self').
//
// Zero dependencies — reads the same content JSON as validate.mjs, so it runs in
// CI and deploy before `next build` without an install step.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const templesDir = join(root, '..', 'data', 'temples');
const outDir = join(root, '..', '..', '..', 'apps', 'web', 'public', 'search');

// Keep this list in sync with `searchIndexText` in packages/core/src/discover.ts.
const SEARCH_FIELDS = ['deity', 'tradition', 'style', 'period'];

// Festival names each temple celebrates, so a devotee can search "Navaratri" and
// find every temple that keeps it. Detection mirrors packages/core/src/festivals.ts
// (patterns scanned in the English prose); this inline copy keeps the script
// node-20-safe (no TS import at build time) and is kept in sync by a test
// (packages/core/test/festivals.test.ts → "search-index festival list matches").
export const FESTIVAL_SEARCH = [
  { name: 'Thai Poosam', patterns: ['thai poosam', 'thaipusam', 'thaipoosam'] },
  { name: 'Maha Shivaratri', patterns: ['shivaratri'] },
  { name: 'Masi Magam', patterns: ['masi magam', 'masimagam'] },
  { name: 'Panguni Uthiram', patterns: ['panguni uthiram'] },
  { name: 'Aadi Pooram', patterns: ['aadi pooram', 'adi pooram'] },
  { name: 'Vinayaka Chaturthi', patterns: ['vinayaka chaturthi', 'vinayaka chathurthi', 'ganesh chaturthi'] },
  { name: 'Navaratri', patterns: ['navaratri', 'navratri'] },
  { name: 'Skanda Shashti', patterns: ['skanda shashti', 'skanda sashti', 'kandha sashti', 'kanda sashti'] },
  { name: 'Karthigai Deepam', patterns: ['karthigai deepam'] },
  { name: 'Arudra Darshan', patterns: ['arudra', 'thiruvathirai', 'arudhra'] },
  { name: 'Vaikunta Ekadashi', patterns: ['vaikunta ekadashi', 'vaikuntha ekadashi', 'vaikunta ekadasi'] },
];

function festivalText(enFestivalProse) {
  const hay = (enFestivalProse || '').toLowerCase();
  return FESTIVAL_SEARCH.filter((f) => f.patterns.some((p) => hay.includes(p)))
    .map((f) => f.name)
    .join(' ')
    .toLowerCase();
}

// Latin/transliterated search synonyms for each parihara (remedy) key, so a
// devotee can search "Rahu", "Navagraha", "Shani sade sati", "childless",
// "sarpa dosham", "pithru"… and reach the temple in EVERY locale (astrology
// terms are overwhelmingly typed in Latin transliteration). Keys MUST match
// PARIHARA_KEYS in packages/core/src/parihara.ts — guarded by a sync test
// (packages/core/test/parihara.test.ts). The localized chips on the Discover
// facet come from PARIHARA_LABELS; this is only the extra search surface.
export const PARIHARA_SEARCH = {
  'graha-surya': 'parihara pariharam remedy navagraha graha dosha dosham surya sun aditya',
  'graha-chandra': 'parihara pariharam remedy navagraha graha dosha dosham chandra moon soma',
  'graha-angaraka': 'parihara pariharam remedy navagraha graha dosha dosham angaraka mangal mangala chevvai sevvai mars kuja',
  'graha-budha': 'parihara pariharam remedy navagraha graha dosha dosham budha mercury',
  'graha-guru': 'parihara pariharam remedy navagraha graha dosha dosham guru brihaspati jupiter',
  'graha-shukra': 'parihara pariharam remedy navagraha graha dosha dosham shukra sukra venus',
  'graha-shani': 'parihara pariharam remedy navagraha graha dosha dosham shani sani saturn sade sati sadesati ezharai elinati',
  'graha-rahu': 'parihara pariharam remedy navagraha graha dosha dosham rahu',
  'graha-ketu': 'parihara pariharam remedy navagraha graha dosha dosham ketu kethu',
  'sarpa-dosha': 'parihara pariharam remedy sarpa naga nagar snake serpent sarpa dosha sarpa dosham naga dosham',
  'kala-sarpa-dosha': 'parihara pariharam remedy kala sarpa kalasarpa kala sarpa dosha dosham',
  'pitru-dosha': 'parihara pariharam remedy pitru pithru pitra ancestral ancestor forefather dosha dosham',
  progeny: 'parihara pariharam remedy progeny childless childlessness santana santhana putra putrada children child fertility conceive',
  marriage: 'parihara pariharam remedy marriage wedding kalyana kalyanam vivaha matrimony delay',
  health: 'parihara pariharam remedy health illness disease healing sickness cure ailment',
  longevity: 'parihara pariharam remedy longevity ayush ayur lifespan untimely death mrityunjaya apamrityu',
  'curse-relief': 'parihara pariharam remedy curse sabam saba sapa sraapa curse relief vimochana mukti',
};

// Latin/transliterated search synonyms for each rasi (moon sign) and nakshatra
// (birth star) key, so a devotee can search "mesha rasi", "ashlesha", "ayilyam",
// "simha", "natchathiram"… and reach the tagged temple in EVERY locale. Keys
// MUST match RASI_KEYS / NAKSHATRA_KEYS in packages/core/src/astro.ts — guarded
// by a sync test (packages/core/test/astro.test.ts). The localized chips come
// from ASTRO_LABELS; this is only the extra search surface.
export const RASI_SEARCH = {
  mesha: 'rasi rashi moon sign mesha mesham aries',
  rishabha: 'rasi rashi moon sign rishabha vrishabha rishabam taurus',
  mithuna: 'rasi rashi moon sign mithuna gemini',
  kataka: 'rasi rashi moon sign kataka karka karkataka cancer',
  simha: 'rasi rashi moon sign simha simham leo',
  kanya: 'rasi rashi moon sign kanya virgo',
  tula: 'rasi rashi moon sign tula tulam libra',
  vrischika: 'rasi rashi moon sign vrischika vrichigam scorpio',
  dhanus: 'rasi rashi moon sign dhanus dhanusu sagittarius',
  makara: 'rasi rashi moon sign makara makaram capricorn',
  kumbha: 'rasi rashi moon sign kumbha kumbham aquarius',
  meena: 'rasi rashi moon sign meena meenam pisces',
};

export const NAKSHATRA_SEARCH = {
  ashwini: 'nakshatra natchathiram birth star ashwini aswini ashwathi',
  bharani: 'nakshatra natchathiram birth star bharani barani',
  krittika: 'nakshatra natchathiram birth star krittika karthigai kritika',
  rohini: 'nakshatra natchathiram birth star rohini',
  mrigashira: 'nakshatra natchathiram birth star mrigashira mrigasira makayiram',
  ardra: 'nakshatra natchathiram birth star ardra thiruvathirai arudra',
  punarvasu: 'nakshatra natchathiram birth star punarvasu punarpusam punartham',
  pushya: 'nakshatra natchathiram birth star pushya poosam pushyami pooyam',
  ashlesha: 'nakshatra natchathiram birth star ashlesha ayilyam',
  magha: 'nakshatra natchathiram birth star magha magam makam',
  'purva-phalguni': 'nakshatra natchathiram birth star purva phalguni pooram pubba',
  'uttara-phalguni': 'nakshatra natchathiram birth star uttara phalguni uthiram',
  hasta: 'nakshatra natchathiram birth star hasta hastam atham astham',
  chitra: 'nakshatra natchathiram birth star chitra chithirai chittirai',
  swati: 'nakshatra natchathiram birth star swati swathi chothi',
  vishakha: 'nakshatra natchathiram birth star vishakha visakam',
  anuradha: 'nakshatra natchathiram birth star anuradha anusham anizham',
  jyeshtha: 'nakshatra natchathiram birth star jyeshtha kettai thrikketta',
  mula: 'nakshatra natchathiram birth star mula moolam moola',
  'purva-ashadha': 'nakshatra natchathiram birth star purva ashadha pooradam',
  'uttara-ashadha': 'nakshatra natchathiram birth star uttara ashadha uthradam',
  shravana: 'nakshatra natchathiram birth star shravana thiruvonam sravanam',
  dhanishta: 'nakshatra natchathiram birth star dhanishta avittam',
  shatabhisha: 'nakshatra natchathiram birth star shatabhisha sadayam sathayam',
  'purva-bhadrapada': 'nakshatra natchathiram birth star purva bhadrapada poorattathi',
  'uttara-bhadrapada': 'nakshatra natchathiram birth star uttara bhadrapada uthirattathi',
  revati: 'nakshatra natchathiram birth star revati revathi',
};

function astroText(rasiKeys, nakshatraKeys) {
  return [
    ...(Array.isArray(rasiKeys) ? rasiKeys : []).map((k) => RASI_SEARCH[k] || ''),
    ...(Array.isArray(nakshatraKeys) ? nakshatraKeys : []).map((k) => NAKSHATRA_SEARCH[k] || ''),
  ]
    .join(' ')
    .toLowerCase();
}

function pariharaText(pariharaKeys) {
  return (Array.isArray(pariharaKeys) ? pariharaKeys : [])
    .map((k) => PARIHARA_SEARCH[k] || '')
    .join(' ')
    .toLowerCase();
}

function searchText(doc, extra) {
  return [...SEARCH_FIELDS.map((k) => doc[k]), extra]
    .filter((v) => typeof v === 'string' && v.trim())
    .join(' ')
    .toLowerCase();
}

function main() {
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });

  const locales = readdirSync(templesDir).filter((d) => !d.startsWith('.')).sort();

  // Festival names and parihara synonyms are locale-independent (the parihara
  // keys are the same in every locale file; validate.mjs enforces parity), so
  // both are derived once from the English docs and appended to every locale's
  // entry — festival/remedy search then works in all languages.
  const extraById = {};
  for (const file of readdirSync(join(templesDir, 'en')).sort()) {
    if (!file.endsWith('.json')) continue;
    const doc = JSON.parse(readFileSync(join(templesDir, 'en', file), 'utf8'));
    extraById[doc.id] = [
      festivalText(doc.sections?.festivals),
      pariharaText(doc.parihara),
      astroText(doc.rasi, doc.nakshatra),
    ]
      .filter(Boolean)
      .join(' ');
  }

  let total = 0;
  for (const locale of locales) {
    const index = {};
    for (const file of readdirSync(join(templesDir, locale)).sort()) {
      if (!file.endsWith('.json')) continue;
      const doc = JSON.parse(readFileSync(join(templesDir, locale, file), 'utf8'));
      index[doc.id] = searchText(doc, extraById[doc.id]);
      total++;
    }
    // Compact JSON (no whitespace) — this file is fetched by clients.
    writeFileSync(join(outDir, `${locale}.json`), JSON.stringify(index));
  }

  console.log(
    `✓ search index written: ${locales.length} locales × ${total / locales.length} temples → ${outDir}`,
  );
}

// Only run when invoked directly (not when imported by the sync test).
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
