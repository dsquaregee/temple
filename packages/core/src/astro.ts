import type { Locale, NakshatraKey, PariharaKey, RasiKey } from './types';

// ─────────────────────────────────────────────────────────────────────────────
// Jyotish (birth-star) temple track — rasi (moon sign), nakshatra (birth star)
// and lagnam (ascendant) → temple. A sibling of the Parihara track.
//
// The spine of the feature is the PLANETARY BRIDGE: every rasi, every nakshatra
// and every lagnam resolves to a ruling planet (graha), and that planet's
// Navagraha temple is the practical destination. Those nine Navagraha temples
// are already in the catalogue and already carry the matching `graha-*`
// Parihara tag, so the planetary routing reuses existing data — no new content.
// On top of that, a few temples are DIRECTLY associated with a sign or star
// (the traditional "Rasi temples" / "Natchathara temples"); those carry the
// optional `rasi` / `nakshatra` fields on the Temple object.
//
// These are TRADITIONAL, devotional associations that vary by source — the
// `note` disclaimer below is shown on every astro surface, exactly as the
// Parihara track does. Research + sources: docs/research/jyotish-temples.md.
//
// Labels are AI-drafted; standard pan-Indic / Sanskrit-Tamil terms transliterated
// per script (en is the source of truth). A native-speaker pass can refine them
// post-launch, consistent with the catalogue's translation policy.
// ─────────────────────────────────────────────────────────────────────────────

// The nine grahas (planets) of the Navagraha. Rahu/Ketu are the shadow nodes.
export type Graha =
  | 'surya'
  | 'chandra'
  | 'angaraka'
  | 'budha'
  | 'guru'
  | 'shukra'
  | 'shani'
  | 'rahu'
  | 'ketu';

// RasiKey (12 moon signs; also the 12 lagnas/ascendants) and NakshatraKey (27
// birth stars) are declared in ./types alongside PariharaKey and imported above.

// Display / URL order (also the slug — every key is already URL-safe).
export const RASI_KEYS: readonly RasiKey[] = [
  'mesha', 'rishabha', 'mithuna', 'kataka', 'simha', 'kanya',
  'tula', 'vrischika', 'dhanus', 'makara', 'kumbha', 'meena',
];

export const NAKSHATRA_KEYS: readonly NakshatraKey[] = [
  'ashwini', 'bharani', 'krittika', 'rohini', 'mrigashira', 'ardra',
  'punarvasu', 'pushya', 'ashlesha', 'magha', 'purva-phalguni', 'uttara-phalguni',
  'hasta', 'chitra', 'swati', 'vishakha', 'anuradha', 'jyeshtha',
  'mula', 'purva-ashadha', 'uttara-ashadha', 'shravana', 'dhanishta', 'shatabhisha',
  'purva-bhadrapada', 'uttara-bhadrapada', 'revati',
];

export const GRAHA_KEYS: readonly Graha[] = [
  'surya', 'chandra', 'angaraka', 'budha', 'guru', 'shukra', 'shani', 'rahu', 'ketu',
];

// ── Mappings (classical jyotisha; source-consistent) ────────────────────────

// Each graha maps to the Parihara key its Navagraha temple already carries, so
// the planetary routing resolves against existing `temple.parihara` tags.
export const GRAHA_PARIHARA: Record<Graha, PariharaKey> = {
  surya: 'graha-surya',
  chandra: 'graha-chandra',
  angaraka: 'graha-angaraka',
  budha: 'graha-budha',
  guru: 'graha-guru',
  shukra: 'graha-shukra',
  shani: 'graha-shani',
  rahu: 'graha-rahu',
  ketu: 'graha-ketu',
};

// Rasi → ruling planet (rasi adhipathi). Also the lagna lord for that ascendant.
// Rahu/Ketu rule no sign, so a rasi/lagnam route never lands on their temples.
export const RASI_GRAHA: Record<RasiKey, Graha> = {
  mesha: 'angaraka',
  rishabha: 'shukra',
  mithuna: 'budha',
  kataka: 'chandra',
  simha: 'surya',
  kanya: 'budha',
  tula: 'shukra',
  vrischika: 'angaraka',
  dhanus: 'guru',
  makara: 'shani',
  kumbha: 'shani',
  meena: 'guru',
};

// Nakshatra → ruling planet (Vimshottari dasha lord) — the planet whose
// Navagraha temple a star-born devotee is routed to.
export const NAKSHATRA_GRAHA: Record<NakshatraKey, Graha> = {
  ashwini: 'ketu',
  bharani: 'shukra',
  krittika: 'surya',
  rohini: 'chandra',
  mrigashira: 'angaraka',
  ardra: 'rahu',
  punarvasu: 'guru',
  pushya: 'shani',
  ashlesha: 'budha',
  magha: 'ketu',
  'purva-phalguni': 'shukra',
  'uttara-phalguni': 'surya',
  hasta: 'chandra',
  chitra: 'angaraka',
  swati: 'rahu',
  vishakha: 'guru',
  anuradha: 'shani',
  jyeshtha: 'budha',
  mula: 'ketu',
  'purva-ashadha': 'shukra',
  'uttara-ashadha': 'surya',
  shravana: 'chandra',
  dhanishta: 'angaraka',
  shatabhisha: 'rahu',
  'purva-bhadrapada': 'guru',
  'uttara-bhadrapada': 'shani',
  revati: 'budha',
};

// Nakshatra → the rasi(s) it spans (each nakshatra = 2.25 nakshatras per sign,
// so some straddle a sign boundary; the exact sign for a boundary star needs
// birth time). Used to bridge the birth-star track to the rasi track.
export const NAKSHATRA_RASI: Record<NakshatraKey, RasiKey[]> = {
  ashwini: ['mesha'],
  bharani: ['mesha'],
  krittika: ['mesha', 'rishabha'],
  rohini: ['rishabha'],
  mrigashira: ['rishabha', 'mithuna'],
  ardra: ['mithuna'],
  punarvasu: ['mithuna', 'kataka'],
  pushya: ['kataka'],
  ashlesha: ['kataka'],
  magha: ['simha'],
  'purva-phalguni': ['simha'],
  'uttara-phalguni': ['simha', 'kanya'],
  hasta: ['kanya'],
  chitra: ['kanya', 'tula'],
  swati: ['tula'],
  vishakha: ['tula', 'vrischika'],
  anuradha: ['vrischika'],
  jyeshtha: ['vrischika'],
  mula: ['dhanus'],
  'purva-ashadha': ['dhanus'],
  'uttara-ashadha': ['dhanus', 'makara'],
  shravana: ['makara'],
  dhanishta: ['makara', 'kumbha'],
  shatabhisha: ['kumbha'],
  'purva-bhadrapada': ['kumbha', 'meena'],
  'uttara-bhadrapada': ['meena'],
  revati: ['meena'],
};

// The traditional primary temple for a sign/star that is NOT (yet) in the
// catalogue — surfaced on the landing page as an honest "traditionally linked
// to …, not yet in our catalogue" note so the page is complete without
// fabricating a temple entry. Deity + town from docs/research/jyotish-temples.md.
// All twelve signs now have at least one direct catalogue temple, so this map is
// empty. It is kept as the honest fallback for any future sign/star whose
// traditional primary temple is not yet in the catalogue. Formerly off-catalogue:
// rishabha → sivayoganathar-tiruviyalur, vrischika → ekambareswarar-chettikulam,
// kumbha → thilakeswarar-devipattinam (all now tagged catalogue entries).
export const RASI_OFFCATALOG: Partial<Record<RasiKey, string>> = {};

// The sacred birth-star tree (Nakshatra Vriksha) for each nakshatra — common
// name + botanical. English-only factual labels (rendered with a localized
// prefix). Source: docs/research/jyotish-temples.md (Nakshatravana table).
export const NAKSHATRA_TREE: Record<NakshatraKey, { name: string; botanical: string }> = {
  ashwini: { name: 'Kanjiram (strychnine / poison-nut)', botanical: 'Strychnos nux-vomica' },
  bharani: { name: 'Nelli (Indian gooseberry / amla)', botanical: 'Phyllanthus emblica' },
  krittika: { name: 'Athi (cluster fig)', botanical: 'Ficus racemosa' },
  rohini: { name: 'Naval (jamun / black plum)', botanical: 'Syzygium cumini' },
  mrigashira: { name: 'Karungali (ebony / catechu)', botanical: 'Diospyros ebenum' },
  ardra: { name: 'Akil (agarwood)', botanical: 'Aquilaria agallocha' },
  punarvasu: { name: 'Moongil (bamboo)', botanical: 'Bambusa arundinacea' },
  pushya: { name: 'Arasu (sacred fig / peepal)', botanical: 'Ficus religiosa' },
  ashlesha: { name: 'Punnai (Alexandrian laurel)', botanical: 'Calophyllum inophyllum' },
  magha: { name: 'Aalamaram (banyan)', botanical: 'Ficus benghalensis' },
  'purva-phalguni': { name: 'Murikku / Palas (flame of the forest)', botanical: 'Butea monosperma' },
  'uttara-phalguni': { name: 'Ithi (Indian laurel fig)', botanical: 'Ficus tinctoria' },
  hasta: { name: 'Vel (jasmine)', botanical: 'Jasminum grandiflorum' },
  chitra: { name: 'Vilvam / Koovalam (bael)', botanical: 'Aegle marmelos' },
  swati: { name: 'Marutham (arjuna)', botanical: 'Terminalia arjuna' },
  vishakha: { name: 'Vilamaram (wood apple)', botanical: 'Limonia acidissima' },
  anuradha: { name: 'Magizham (bullet wood)', botanical: 'Mimusops elengi' },
  jyeshtha: { name: 'Pachotti (stunted jack)', botanical: 'Aporosa lindleyana' },
  mula: { name: 'Mamaram (mango)', botanical: 'Mangifera indica' },
  'purva-ashadha': { name: 'Aatrupalai (water willow)', botanical: 'Salix tetrasperma' },
  'uttara-ashadha': { name: 'Pala / Plavu (jackfruit)', botanical: 'Artocarpus heterophyllus' },
  shravana: { name: 'Erukku (swallow-wort / calotropis)', botanical: 'Calotropis gigantea' },
  dhanishta: { name: 'Vanni (khejri)', botanical: 'Prosopis cineraria' },
  shatabhisha: { name: 'Kadambam (kadamba)', botanical: 'Neolamarckia cadamba' },
  'purva-bhadrapada': { name: 'Thembavu', botanical: 'Gluta travancorica' },
  'uttara-bhadrapada': { name: 'Kudaipanai (talipot palm)', botanical: 'Corypha umbraculifera' },
  revati: { name: 'Iluppai (mahua)', botanical: 'Madhuca longifolia' },
};

// ── Helpers ─────────────────────────────────────────────────────────────────

export function isRasiKey(s: string): s is RasiKey {
  return (RASI_KEYS as readonly string[]).includes(s);
}
export function isNakshatraKey(s: string): s is NakshatraKey {
  return (NAKSHATRA_KEYS as readonly string[]).includes(s);
}

/** The Parihara/graha key a rasi routes to (its ruling planet's Navagraha temple). */
export function rasiPariharaKey(key: RasiKey): PariharaKey {
  return GRAHA_PARIHARA[RASI_GRAHA[key]];
}
/** The Parihara/graha key a nakshatra routes to (its Vimshottari lord's temple). */
export function nakshatraPariharaKey(key: NakshatraKey): PariharaKey {
  return GRAHA_PARIHARA[NAKSHATRA_GRAHA[key]];
}

// ── Localized labels ────────────────────────────────────────────────────────

export interface AstroStrings {
  /** Heading for the rasi (moon-sign) hub + pages. */
  rasiHeading: string;
  /** Heading for the nakshatra (birth-star) hub + pages. */
  nakshatraHeading: string;
  /** One-line intro under the rasi heading. */
  rasiIntro: string;
  /** One-line intro under the nakshatra heading. */
  nakshatraIntro: string;
  /** Disclaimer shown on every astro surface (traditional beliefs, vary by source). */
  note: string;
  /** Label: "Ruling planet". */
  rulingPlanet: string;
  /** Label: the Navagraha (planet) temple for this sign/star. */
  planetTemple: string;
  /** Label: temple(s) directly associated by tradition with this sign/star. */
  associated: string;
  /** Note that the sign doubles as the ascendant (lagnam). */
  lagnam: string;
  /** Label: the sacred birth-star tree. */
  tree: string;
  /** Prefix for the "traditionally linked to … (not yet in our catalogue)" note. */
  offCatalog: string;
  /** Cross-link label: browse birth stars. */
  byNakshatra: string;
  /** Cross-link label: browse moon signs. */
  byRasi: string;
  /** The 12 moon-sign names (native script, English gloss where helpful). */
  rasi: Record<RasiKey, string>;
  /** The 27 birth-star names. */
  nakshatra: Record<NakshatraKey, string>;
  /** The nine planet names. */
  graha: Record<Graha, string>;
}

export const ASTRO_LABELS: Record<Locale, AstroStrings> = {
  en: {
    rasiHeading: 'Temples for your Rasi',
    nakshatraHeading: 'Temples for your Birth Star',
    rasiIntro: 'Find temples traditionally linked to your moon sign (rasi) and its ruling planet',
    nakshatraIntro: 'Find temples traditionally linked to your birth star (natchathiram) and its ruling planet',
    note: 'These are traditional, devotional associations, and they vary by source and tradition. They are offered for reflection and pilgrimage, not as prediction. An astrologer or temple priest can guide you further.',
    rulingPlanet: 'Ruling planet',
    planetTemple: 'Navagraha (planet) temple',
    associated: 'Temple traditionally associated',
    lagnam: 'This sign also serves those for whom it is the ascendant (lagnam).',
    tree: 'Birth-star tree',
    offCatalog: 'Also traditionally linked to',
    byNakshatra: 'Browse by birth star',
    byRasi: 'Browse by moon sign',
    rasi: {
      mesha: 'Mesha (Aries)', rishabha: 'Rishabha (Taurus)', mithuna: 'Mithuna (Gemini)',
      kataka: 'Kataka (Cancer)', simha: 'Simha (Leo)', kanya: 'Kanya (Virgo)',
      tula: 'Tula (Libra)', vrischika: 'Vrischika (Scorpio)', dhanus: 'Dhanus (Sagittarius)',
      makara: 'Makara (Capricorn)', kumbha: 'Kumbha (Aquarius)', meena: 'Meena (Pisces)',
    },
    nakshatra: {
      ashwini: 'Ashwini', bharani: 'Bharani', krittika: 'Krittika', rohini: 'Rohini',
      mrigashira: 'Mrigashira', ardra: 'Ardra', punarvasu: 'Punarvasu', pushya: 'Pushya',
      ashlesha: 'Ashlesha', magha: 'Magha', 'purva-phalguni': 'Purva Phalguni',
      'uttara-phalguni': 'Uttara Phalguni', hasta: 'Hasta', chitra: 'Chitra', swati: 'Swati',
      vishakha: 'Vishakha', anuradha: 'Anuradha', jyeshtha: 'Jyeshtha', mula: 'Mula',
      'purva-ashadha': 'Purva Ashadha', 'uttara-ashadha': 'Uttara Ashadha', shravana: 'Shravana',
      dhanishta: 'Dhanishta', shatabhisha: 'Shatabhisha', 'purva-bhadrapada': 'Purva Bhadrapada',
      'uttara-bhadrapada': 'Uttara Bhadrapada', revati: 'Revati',
    },
    graha: {
      surya: 'Sun (Surya)', chandra: 'Moon (Chandra)', angaraka: 'Mars (Angaraka)',
      budha: 'Mercury (Budha)', guru: 'Jupiter (Guru)', shukra: 'Venus (Shukra)',
      shani: 'Saturn (Shani)', rahu: 'Rahu', ketu: 'Ketu',
    },
  },
  ta: {
    rasiHeading: 'உங்கள் ராசிக்கான கோயில்கள்',
    nakshatraHeading: 'உங்கள் பிறந்த நட்சத்திரக் கோயில்கள்',
    rasiIntro: 'உங்கள் ராசிக்கும் அதன் அதிபதிக் கிரகத்துக்கும் மரபுப்படி தொடர்புடைய கோயில்களைக் காணுங்கள்',
    nakshatraIntro: 'உங்கள் பிறந்த நட்சத்திரத்துக்கும் அதன் அதிபதிக் கிரகத்துக்கும் மரபுப்படி தொடர்புடைய கோயில்களைக் காணுங்கள்',
    note: 'இவை மரபு வழிபாட்டு நம்பிக்கைகள்; ஆதாரத்துக்கும் மரபுக்கும் ஏற்ப மாறுபடும். இவை பலனுரைப்பு அல்ல; சிந்தனைக்கும் யாத்திரைக்கும் வழங்கப்படுகின்றன. மேலும் வழிகாட்ட ஜோதிடரையோ கோயில் அர்ச்சகரையோ அணுகவும்.',
    rulingPlanet: 'அதிபதிக் கிரகம்',
    planetTemple: 'நவகிரக (கிரக) கோயில்',
    associated: 'மரபுப்படி தொடர்புடைய கோயில்',
    lagnam: 'இந்த ராசி லக்கினமாக உள்ளவர்களுக்கும் பொருந்தும்.',
    tree: 'நட்சத்திர மரம்',
    offCatalog: 'மரபுப்படி தொடர்புடையது',
    byNakshatra: 'நட்சத்திரம் வாரியாகப் பார்க்க',
    byRasi: 'ராசி வாரியாகப் பார்க்க',
    rasi: {
      mesha: 'மேஷம்', rishabha: 'ரிஷபம்', mithuna: 'மிதுனம்', kataka: 'கடகம்',
      simha: 'சிம்மம்', kanya: 'கன்னி', tula: 'துலாம்', vrischika: 'விருச்சிகம்',
      dhanus: 'தனுசு', makara: 'மகரம்', kumbha: 'கும்பம்', meena: 'மீனம்',
    },
    nakshatra: {
      ashwini: 'அசுவினி', bharani: 'பரணி', krittika: 'கார்த்திகை', rohini: 'ரோகிணி',
      mrigashira: 'மிருகசீரிடம்', ardra: 'திருவாதிரை', punarvasu: 'புனர்பூசம்', pushya: 'பூசம்',
      ashlesha: 'ஆயில்யம்', magha: 'மகம்', 'purva-phalguni': 'பூரம்', 'uttara-phalguni': 'உத்திரம்',
      hasta: 'அஸ்தம்', chitra: 'சித்திரை', swati: 'சுவாதி', vishakha: 'விசாகம்',
      anuradha: 'அனுஷம்', jyeshtha: 'கேட்டை', mula: 'மூலம்', 'purva-ashadha': 'பூராடம்',
      'uttara-ashadha': 'உத்திராடம்', shravana: 'திருவோணம்', dhanishta: 'அவிட்டம்', shatabhisha: 'சதயம்',
      'purva-bhadrapada': 'பூரட்டாதி', 'uttara-bhadrapada': 'உத்திரட்டாதி', revati: 'ரேவதி',
    },
    graha: {
      surya: 'சூரியன்', chandra: 'சந்திரன்', angaraka: 'செவ்வாய் (அங்காரகன்)', budha: 'புதன்',
      guru: 'குரு', shukra: 'சுக்கிரன்', shani: 'சனி', rahu: 'ராகு', ketu: 'கேது',
    },
  },
  te: {
    rasiHeading: 'మీ రాశికి ఆలయాలు',
    nakshatraHeading: 'మీ జన్మ నక్షత్ర ఆలయాలు',
    rasiIntro: 'మీ రాశికి, దాని అధిపతి గ్రహానికి సంప్రదాయంగా అనుబంధమైన ఆలయాలను కనుగొనండి',
    nakshatraIntro: 'మీ జన్మ నక్షత్రానికి, దాని అధిపతి గ్రహానికి సంప్రదాయంగా అనుబంధమైన ఆలయాలను కనుగొనండి',
    note: 'ఇవి సంప్రదాయ భక్తి నమ్మకాలు; ఆధారాన్ని, సంప్రదాయాన్ని బట్టి మారతాయి. ఇవి జోస్యం కాదు — ఆలోచనకు, యాత్రకు మాత్రమే. మరింత మార్గదర్శనానికి జ్యోతిష్కుడిని లేదా అర్చకుడిని సంప్రదించండి.',
    rulingPlanet: 'అధిపతి గ్రహం',
    planetTemple: 'నవగ్రహ (గ్రహ) ఆలయం',
    associated: 'సంప్రదాయంగా అనుబంధమైన ఆలయం',
    lagnam: 'ఈ రాశి లగ్నంగా ఉన్నవారికీ వర్తిస్తుంది.',
    tree: 'నక్షత్ర వృక్షం',
    offCatalog: 'సంప్రదాయంగా అనుబంధమైనది',
    byNakshatra: 'నక్షత్రం వారీగా చూడండి',
    byRasi: 'రాశి వారీగా చూడండి',
    rasi: {
      mesha: 'మేషం', rishabha: 'వృషభం', mithuna: 'మిథునం', kataka: 'కర్కాటకం',
      simha: 'సింహం', kanya: 'కన్య', tula: 'తుల', vrischika: 'వృశ్చికం',
      dhanus: 'ధనుస్సు', makara: 'మకరం', kumbha: 'కుంభం', meena: 'మీనం',
    },
    nakshatra: {
      ashwini: 'అశ్విని', bharani: 'భరణి', krittika: 'కృత్తిక', rohini: 'రోహిణి',
      mrigashira: 'మృగశిర', ardra: 'ఆరుద్ర', punarvasu: 'పునర్వసు', pushya: 'పుష్యమి',
      ashlesha: 'ఆశ్లేష', magha: 'మఖ', 'purva-phalguni': 'పుబ్బ', 'uttara-phalguni': 'ఉత్తర',
      hasta: 'హస్త', chitra: 'చిత్త', swati: 'స్వాతి', vishakha: 'విశాఖ',
      anuradha: 'అనూరాధ', jyeshtha: 'జ్యేష్ఠ', mula: 'మూల', 'purva-ashadha': 'పూర్వాషాఢ',
      'uttara-ashadha': 'ఉత్తరాషాఢ', shravana: 'శ్రవణం', dhanishta: 'ధనిష్ఠ', shatabhisha: 'శతభిష',
      'purva-bhadrapada': 'పూర్వాభాద్ర', 'uttara-bhadrapada': 'ఉత్తరాభాద్ర', revati: 'రేవతి',
    },
    graha: {
      surya: 'సూర్యుడు', chandra: 'చంద్రుడు', angaraka: 'కుజుడు (అంగారకుడు)', budha: 'బుధుడు',
      guru: 'గురువు', shukra: 'శుక్రుడు', shani: 'శని', rahu: 'రాహువు', ketu: 'కేతువు',
    },
  },
  kn: {
    rasiHeading: 'ನಿಮ್ಮ ರಾಶಿಗೆ ದೇವಾಲಯಗಳು',
    nakshatraHeading: 'ನಿಮ್ಮ ಜನ್ಮ ನಕ್ಷತ್ರ ದೇವಾಲಯಗಳು',
    rasiIntro: 'ನಿಮ್ಮ ರಾಶಿಗೆ ಮತ್ತು ಅದರ ಅಧಿಪತಿ ಗ್ರಹಕ್ಕೆ ಸಂಪ್ರದಾಯದಂತೆ ಸಂಬಂಧಿಸಿದ ದೇವಾಲಯಗಳನ್ನು ಕಂಡುಕೊಳ್ಳಿ',
    nakshatraIntro: 'ನಿಮ್ಮ ಜನ್ಮ ನಕ್ಷತ್ರಕ್ಕೆ ಮತ್ತು ಅದರ ಅಧಿಪತಿ ಗ್ರಹಕ್ಕೆ ಸಂಪ್ರದಾಯದಂತೆ ಸಂಬಂಧಿಸಿದ ದೇವಾಲಯಗಳನ್ನು ಕಂಡುಕೊಳ್ಳಿ',
    note: 'ಇವು ಸಾಂಪ್ರದಾಯಿಕ ಭಕ್ತಿ ನಂಬಿಕೆಗಳು; ಆಕರ ಮತ್ತು ಸಂಪ್ರದಾಯವನ್ನು ಅವಲಂಬಿಸಿ ಬದಲಾಗುತ್ತವೆ. ಇವು ಭವಿಷ್ಯ ನುಡಿಯಲ್ಲ — ಚಿಂತನೆ ಮತ್ತು ಯಾತ್ರೆಗಾಗಿ ಮಾತ್ರ. ಹೆಚ್ಚಿನ ಮಾರ್ಗದರ್ಶನಕ್ಕೆ ಜ್ಯೋತಿಷಿ ಅಥವಾ ಅರ್ಚಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    rulingPlanet: 'ಅಧಿಪತಿ ಗ್ರಹ',
    planetTemple: 'ನವಗ್ರಹ (ಗ್ರಹ) ದೇವಾಲಯ',
    associated: 'ಸಂಪ್ರದಾಯದಂತೆ ಸಂಬಂಧಿಸಿದ ದೇವಾಲಯ',
    lagnam: 'ಈ ರಾಶಿ ಲಗ್ನವಾಗಿರುವವರಿಗೂ ಅನ್ವಯಿಸುತ್ತದೆ.',
    tree: 'ನಕ್ಷತ್ರ ವೃಕ್ಷ',
    offCatalog: 'ಸಂಪ್ರದಾಯದಂತೆ ಸಂಬಂಧಿಸಿದೆ',
    byNakshatra: 'ನಕ್ಷತ್ರದ ಪ್ರಕಾರ ನೋಡಿ',
    byRasi: 'ರಾಶಿಯ ಪ್ರಕಾರ ನೋಡಿ',
    rasi: {
      mesha: 'ಮೇಷ', rishabha: 'ವೃಷಭ', mithuna: 'ಮಿಥುನ', kataka: 'ಕರ್ಕಾಟಕ',
      simha: 'ಸಿಂಹ', kanya: 'ಕನ್ಯಾ', tula: 'ತುಲಾ', vrischika: 'ವೃಶ್ಚಿಕ',
      dhanus: 'ಧನು', makara: 'ಮಕರ', kumbha: 'ಕುಂಭ', meena: 'ಮೀನ',
    },
    nakshatra: {
      ashwini: 'ಅಶ್ವಿನಿ', bharani: 'ಭರಣಿ', krittika: 'ಕೃತ್ತಿಕಾ', rohini: 'ರೋಹಿಣಿ',
      mrigashira: 'ಮೃಗಶಿರ', ardra: 'ಆರ್ದ್ರಾ', punarvasu: 'ಪುನರ್ವಸು', pushya: 'ಪುಷ್ಯ',
      ashlesha: 'ಆಶ್ಲೇಷ', magha: 'ಮಘಾ', 'purva-phalguni': 'ಪೂರ್ವ ಫಲ್ಗುಣಿ', 'uttara-phalguni': 'ಉತ್ತರ ಫಲ್ಗುಣಿ',
      hasta: 'ಹಸ್ತ', chitra: 'ಚಿತ್ರಾ', swati: 'ಸ್ವಾತಿ', vishakha: 'ವಿಶಾಖಾ',
      anuradha: 'ಅನುರಾಧಾ', jyeshtha: 'ಜ್ಯೇಷ್ಠಾ', mula: 'ಮೂಲಾ', 'purva-ashadha': 'ಪೂರ್ವಾಷಾಢ',
      'uttara-ashadha': 'ಉತ್ತರಾಷಾಢ', shravana: 'ಶ್ರವಣ', dhanishta: 'ಧನಿಷ್ಠಾ', shatabhisha: 'ಶತಭಿಷ',
      'purva-bhadrapada': 'ಪೂರ್ವಾಭಾದ್ರ', 'uttara-bhadrapada': 'ಉತ್ತರಾಭಾದ್ರ', revati: 'ರೇವತಿ',
    },
    graha: {
      surya: 'ಸೂರ್ಯ', chandra: 'ಚಂದ್ರ', angaraka: 'ಕುಜ (ಅಂಗಾರಕ)', budha: 'ಬುಧ',
      guru: 'ಗುರು', shukra: 'ಶುಕ್ರ', shani: 'ಶನಿ', rahu: 'ರಾಹು', ketu: 'ಕೇತು',
    },
  },
  ml: {
    rasiHeading: 'നിങ്ങളുടെ രാശിക്കുള്ള ക്ഷേത്രങ്ങൾ',
    nakshatraHeading: 'നിങ്ങളുടെ ജന്മനക്ഷത്ര ക്ഷേത്രങ്ങൾ',
    rasiIntro: 'നിങ്ങളുടെ രാശിയോടും അതിന്റെ അധിപതി ഗ്രഹത്തോടും പാരമ്പര്യമായി ബന്ധപ്പെട്ട ക്ഷേത്രങ്ങൾ കണ്ടെത്തുക',
    nakshatraIntro: 'നിങ്ങളുടെ ജന്മനക്ഷത്രത്തോടും അതിന്റെ അധിപതി ഗ്രഹത്തോടും പാരമ്പര്യമായി ബന്ധപ്പെട്ട ക്ഷേത്രങ്ങൾ കണ്ടെത്തുക',
    note: 'ഇവ പാരമ്പര്യ ഭക്തി വിശ്വാസങ്ങളാണ്; ഉറവിടവും പാരമ്പര്യവും അനുസരിച്ച് വ്യത്യാസപ്പെടും. ഇവ പ്രവചനമല്ല — ചിന്തയ്ക്കും തീർത്ഥാടനത്തിനും മാത്രം. കൂടുതൽ മാർഗനിർദേശത്തിന് ജ്യോത്സ്യനെയോ അർച്ചകനെയോ സമീപിക്കുക.',
    rulingPlanet: 'അധിപതി ഗ്രഹം',
    planetTemple: 'നവഗ്രഹ (ഗ്രഹ) ക്ഷേത്രം',
    associated: 'പാരമ്പര്യമായി ബന്ധപ്പെട്ട ക്ഷേത്രം',
    lagnam: 'ഈ രാശി ലഗ്നമായുള്ളവർക്കും ഇത് ബാധകമാണ്.',
    tree: 'നക്ഷത്ര വൃക്ഷം',
    offCatalog: 'പാരമ്പര്യമായി ബന്ധപ്പെട്ടത്',
    byNakshatra: 'നക്ഷത്രം അനുസരിച്ച് കാണുക',
    byRasi: 'രാശി അനുസരിച്ച് കാണുക',
    rasi: {
      mesha: 'മേടം', rishabha: 'ഇടവം', mithuna: 'മിഥുനം', kataka: 'കർക്കടകം',
      simha: 'ചിങ്ങം', kanya: 'കന്നി', tula: 'തുലാം', vrischika: 'വൃശ്ചികം',
      dhanus: 'ധനു', makara: 'മകരം', kumbha: 'കുംഭം', meena: 'മീനം',
    },
    nakshatra: {
      ashwini: 'അശ്വതി', bharani: 'ഭരണി', krittika: 'കാർത്തിക', rohini: 'രോഹിണി',
      mrigashira: 'മകയിരം', ardra: 'തിരുവാതിര', punarvasu: 'പുണർതം', pushya: 'പൂയം',
      ashlesha: 'ആയില്യം', magha: 'മകം', 'purva-phalguni': 'പൂരം', 'uttara-phalguni': 'ഉത്രം',
      hasta: 'അത്തം', chitra: 'ചിത്തിര', swati: 'ചോതി', vishakha: 'വിശാഖം',
      anuradha: 'അനിഴം', jyeshtha: 'തൃക്കേട്ട', mula: 'മൂലം', 'purva-ashadha': 'പൂരാടം',
      'uttara-ashadha': 'ഉത്രാടം', shravana: 'തിരുവോണം', dhanishta: 'അവിട്ടം', shatabhisha: 'ചതയം',
      'purva-bhadrapada': 'പൂരുരുട്ടാതി', 'uttara-bhadrapada': 'ഉത്രട്ടാതി', revati: 'രേവതി',
    },
    graha: {
      surya: 'സൂര്യൻ', chandra: 'ചന്ദ്രൻ', angaraka: 'ചൊവ്വ (അംഗാരകൻ)', budha: 'ബുധൻ',
      guru: 'ഗുരു', shukra: 'ശുക്രൻ', shani: 'ശനി', rahu: 'രാഹു', ketu: 'കേതു',
    },
  },
  hi: {
    rasiHeading: 'आपकी राशि के मंदिर',
    nakshatraHeading: 'आपके जन्म नक्षत्र के मंदिर',
    rasiIntro: 'अपनी राशि और उसके स्वामी ग्रह से परंपरागत रूप से जुड़े मंदिर खोजें',
    nakshatraIntro: 'अपने जन्म नक्षत्र और उसके स्वामी ग्रह से परंपरागत रूप से जुड़े मंदिर खोजें',
    note: 'ये पारंपरिक भक्ति मान्यताएँ हैं और स्रोत व परंपरा के अनुसार भिन्न होती हैं। ये भविष्यवाणी नहीं, केवल चिंतन और यात्रा के लिए हैं। आगे मार्गदर्शन हेतु किसी ज्योतिषी या पुजारी से संपर्क करें।',
    rulingPlanet: 'स्वामी ग्रह',
    planetTemple: 'नवग्रह (ग्रह) मंदिर',
    associated: 'परंपरागत रूप से संबंधित मंदिर',
    lagnam: 'यह राशि उनके लिए भी है जिनका यह लग्न है।',
    tree: 'नक्षत्र वृक्ष',
    offCatalog: 'परंपरागत रूप से संबंधित',
    byNakshatra: 'नक्षत्र अनुसार देखें',
    byRasi: 'राशि अनुसार देखें',
    rasi: {
      mesha: 'मेष', rishabha: 'वृषभ', mithuna: 'मिथुन', kataka: 'कर्क',
      simha: 'सिंह', kanya: 'कन्या', tula: 'तुला', vrischika: 'वृश्चिक',
      dhanus: 'धनु', makara: 'मकर', kumbha: 'कुंभ', meena: 'मीन',
    },
    nakshatra: {
      ashwini: 'अश्विनी', bharani: 'भरणी', krittika: 'कृत्तिका', rohini: 'रोहिणी',
      mrigashira: 'मृगशिरा', ardra: 'आर्द्रा', punarvasu: 'पुनर्वसु', pushya: 'पुष्य',
      ashlesha: 'आश्लेषा', magha: 'मघा', 'purva-phalguni': 'पूर्वा फाल्गुनी', 'uttara-phalguni': 'उत्तरा फाल्गुनी',
      hasta: 'हस्त', chitra: 'चित्रा', swati: 'स्वाति', vishakha: 'विशाखा',
      anuradha: 'अनुराधा', jyeshtha: 'ज्येष्ठा', mula: 'मूल', 'purva-ashadha': 'पूर्वाषाढ़ा',
      'uttara-ashadha': 'उत्तराषाढ़ा', shravana: 'श्रवण', dhanishta: 'धनिष्ठा', shatabhisha: 'शतभिषा',
      'purva-bhadrapada': 'पूर्वा भाद्रपद', 'uttara-bhadrapada': 'उत्तरा भाद्रपद', revati: 'रेवती',
    },
    graha: {
      surya: 'सूर्य', chandra: 'चंद्र', angaraka: 'मंगल (अंगारक)', budha: 'बुध',
      guru: 'गुरु (बृहस्पति)', shukra: 'शुक्र', shani: 'शनि', rahu: 'राहु', ketu: 'केतु',
    },
  },
  bn: {
    rasiHeading: 'আপনার রাশির মন্দির',
    nakshatraHeading: 'আপনার জন্মনক্ষত্রের মন্দির',
    rasiIntro: 'আপনার রাশি এবং তার অধিপতি গ্রহের সঙ্গে ঐতিহ্যগতভাবে যুক্ত মন্দিরগুলি খুঁজুন',
    nakshatraIntro: 'আপনার জন্মনক্ষত্র এবং তার অধিপতি গ্রহের সঙ্গে ঐতিহ্যগতভাবে যুক্ত মন্দিরগুলি খুঁজুন',
    note: 'এগুলি ঐতিহ্যগত ভক্তিবিশ্বাস এবং সূত্র ও ঐতিহ্য অনুযায়ী ভিন্ন হয়। এগুলি ভবিষ্যদ্বাণী নয় — কেবল মনন ও তীর্থযাত্রার জন্য। আরও নির্দেশনার জন্য জ্যোতিষী বা পুরোহিতের সঙ্গে পরামর্শ করুন।',
    rulingPlanet: 'অধিপতি গ্রহ',
    planetTemple: 'নবগ্রহ (গ্রহ) মন্দির',
    associated: 'ঐতিহ্যগতভাবে যুক্ত মন্দির',
    lagnam: 'যাদের এটি লগ্ন, এই রাশি তাদের জন্যও প্রযোজ্য।',
    tree: 'নক্ষত্র বৃক্ষ',
    offCatalog: 'ঐতিহ্যগতভাবে যুক্ত',
    byNakshatra: 'নক্ষত্র অনুসারে দেখুন',
    byRasi: 'রাশি অনুসারে দেখুন',
    rasi: {
      mesha: 'মেষ', rishabha: 'বৃষ', mithuna: 'মিথুন', kataka: 'কর্কট',
      simha: 'সিংহ', kanya: 'কন্যা', tula: 'তুলা', vrischika: 'বৃশ্চিক',
      dhanus: 'ধনু', makara: 'মকর', kumbha: 'কুম্ভ', meena: 'মীন',
    },
    nakshatra: {
      ashwini: 'অশ্বিনী', bharani: 'ভরণী', krittika: 'কৃত্তিকা', rohini: 'রোহিণী',
      mrigashira: 'মৃগশিরা', ardra: 'আর্দ্রা', punarvasu: 'পুনর্বসু', pushya: 'পুষ্যা',
      ashlesha: 'অশ্লেষা', magha: 'মঘা', 'purva-phalguni': 'পূর্ব ফাল্গুনী', 'uttara-phalguni': 'উত্তর ফাল্গুনী',
      hasta: 'হস্তা', chitra: 'চিত্রা', swati: 'স্বাতী', vishakha: 'বিশাখা',
      anuradha: 'অনুরাধা', jyeshtha: 'জ্যেষ্ঠা', mula: 'মূলা', 'purva-ashadha': 'পূর্বাষাঢ়া',
      'uttara-ashadha': 'উত্তরাষাঢ়া', shravana: 'শ্রবণা', dhanishta: 'ধনিষ্ঠা', shatabhisha: 'শতভিষা',
      'purva-bhadrapada': 'পূর্ব ভাদ্রপদ', 'uttara-bhadrapada': 'উত্তর ভাদ্রপদ', revati: 'রেবতী',
    },
    graha: {
      surya: 'সূর্য', chandra: 'চন্দ্র', angaraka: 'মঙ্গল (অঙ্গারক)', budha: 'বুধ',
      guru: 'বৃহস্পতি (গুরু)', shukra: 'শুক্র', shani: 'শনি', rahu: 'রাহু', ketu: 'কেতু',
    },
  },
  mr: {
    rasiHeading: 'तुमच्या राशीची मंदिरे',
    nakshatraHeading: 'तुमच्या जन्मनक्षत्राची मंदिरे',
    rasiIntro: 'तुमच्या राशीशी आणि तिच्या अधिपती ग्रहाशी परंपरेने जोडलेली मंदिरे शोधा',
    nakshatraIntro: 'तुमच्या जन्मनक्षत्राशी आणि त्याच्या अधिपती ग्रहाशी परंपरेने जोडलेली मंदिरे शोधा',
    note: 'या पारंपरिक भक्तिश्रद्धा आहेत आणि स्रोत व परंपरेनुसार भिन्न असतात. या भविष्यवाणी नाहीत — केवळ चिंतन आणि यात्रेसाठी. अधिक मार्गदर्शनासाठी ज्योतिषी किंवा पुजाऱ्याचा सल्ला घ्या.',
    rulingPlanet: 'अधिपती ग्रह',
    planetTemple: 'नवग्रह (ग्रह) मंदिर',
    associated: 'परंपरेने संबंधित मंदिर',
    lagnam: 'ज्यांचे हे लग्न आहे त्यांनाही ही रास लागू होते.',
    tree: 'नक्षत्र वृक्ष',
    offCatalog: 'परंपरेने संबंधित',
    byNakshatra: 'नक्षत्रानुसार पहा',
    byRasi: 'राशीनुसार पहा',
    rasi: {
      mesha: 'मेष', rishabha: 'वृषभ', mithuna: 'मिथुन', kataka: 'कर्क',
      simha: 'सिंह', kanya: 'कन्या', tula: 'तूळ', vrischika: 'वृश्चिक',
      dhanus: 'धनु', makara: 'मकर', kumbha: 'कुंभ', meena: 'मीन',
    },
    nakshatra: {
      ashwini: 'अश्विनी', bharani: 'भरणी', krittika: 'कृत्तिका', rohini: 'रोहिणी',
      mrigashira: 'मृग', ardra: 'आर्द्रा', punarvasu: 'पुनर्वसु', pushya: 'पुष्य',
      ashlesha: 'आश्लेषा', magha: 'मघा', 'purva-phalguni': 'पूर्वा', 'uttara-phalguni': 'उत्तरा',
      hasta: 'हस्त', chitra: 'चित्रा', swati: 'स्वाती', vishakha: 'विशाखा',
      anuradha: 'अनुराधा', jyeshtha: 'ज्येष्ठा', mula: 'मूळ', 'purva-ashadha': 'पूर्वाषाढा',
      'uttara-ashadha': 'उत्तराषाढा', shravana: 'श्रवण', dhanishta: 'धनिष्ठा', shatabhisha: 'शततारका',
      'purva-bhadrapada': 'पूर्वा भाद्रपदा', 'uttara-bhadrapada': 'उत्तरा भाद्रपदा', revati: 'रेवती',
    },
    graha: {
      surya: 'सूर्य', chandra: 'चंद्र', angaraka: 'मंगळ (अंगारक)', budha: 'बुध',
      guru: 'गुरु (बृहस्पती)', shukra: 'शुक्र', shani: 'शनि', rahu: 'राहू', ketu: 'केतू',
    },
  },
  or: {
    rasiHeading: 'ଆପଣଙ୍କ ରାଶିର ମନ୍ଦିର',
    nakshatraHeading: 'ଆପଣଙ୍କ ଜନ୍ମ ନକ୍ଷତ୍ରର ମନ୍ଦିର',
    rasiIntro: 'ଆପଣଙ୍କ ରାଶି ଓ ତାହାର ଅଧିପତି ଗ୍ରହ ସହ ପରମ୍ପରାଗତ ଭାବେ ଜଡ଼ିତ ମନ୍ଦିରଗୁଡ଼ିକ ଖୋଜନ୍ତୁ',
    nakshatraIntro: 'ଆପଣଙ୍କ ଜନ୍ମ ନକ୍ଷତ୍ର ଓ ତାହାର ଅଧିପତି ଗ୍ରହ ସହ ପରମ୍ପରାଗତ ଭାବେ ଜଡ଼ିତ ମନ୍ଦିରଗୁଡ଼ିକ ଖୋଜନ୍ତୁ',
    note: 'ଏଗୁଡ଼ିକ ପାରମ୍ପରିକ ଭକ୍ତି ବିଶ୍ୱାସ ଏବଂ ଉତ୍ସ ଓ ପରମ୍ପରା ଅନୁସାରେ ଭିନ୍ନ ହୁଏ। ଏଗୁଡ଼ିକ ଭବିଷ୍ୟବାଣୀ ନୁହେଁ — କେବଳ ଚିନ୍ତନ ଓ ତୀର୍ଥଯାତ୍ରା ପାଇଁ। ଅଧିକ ମାର୍ଗଦର୍ଶନ ପାଇଁ ଜ୍ୟୋତିଷୀ କିମ୍ବା ପୂଜକଙ୍କ ସହ ପରାମର୍ଶ କରନ୍ତୁ।',
    rulingPlanet: 'ଅଧିପତି ଗ୍ରହ',
    planetTemple: 'ନବଗ୍ରହ (ଗ୍ରହ) ମନ୍ଦିର',
    associated: 'ପରମ୍ପରାଗତ ଭାବେ ଜଡ଼ିତ ମନ୍ଦିର',
    lagnam: 'ଯେଉଁମାନଙ୍କ ଏହା ଲଗ୍ନ, ଏହି ରାଶି ସେମାନଙ୍କ ପାଇଁ ମଧ୍ୟ ପ୍ରଯୁଜ୍ୟ।',
    tree: 'ନକ୍ଷତ୍ର ବୃକ୍ଷ',
    offCatalog: 'ପରମ୍ପରାଗତ ଭାବେ ଜଡ଼ିତ',
    byNakshatra: 'ନକ୍ଷତ୍ର ଅନୁସାରେ ଦେଖନ୍ତୁ',
    byRasi: 'ରାଶି ଅନୁସାରେ ଦେଖନ୍ତୁ',
    rasi: {
      mesha: 'ମେଷ', rishabha: 'ବୃଷ', mithuna: 'ମିଥୁନ', kataka: 'କର୍କଟ',
      simha: 'ସିଂହ', kanya: 'କନ୍ୟା', tula: 'ତୁଳା', vrischika: 'ବୃଶ୍ଚିକ',
      dhanus: 'ଧନୁ', makara: 'ମକର', kumbha: 'କୁମ୍ଭ', meena: 'ମୀନ',
    },
    nakshatra: {
      ashwini: 'ଅଶ୍ୱିନୀ', bharani: 'ଭରଣୀ', krittika: 'କୃତ୍ତିକା', rohini: 'ରୋହିଣୀ',
      mrigashira: 'ମୃଗଶିରା', ardra: 'ଆର୍ଦ୍ରା', punarvasu: 'ପୁନର୍ବସୁ', pushya: 'ପୁଷ୍ୟା',
      ashlesha: 'ଅଶ୍ଳେଷା', magha: 'ମଘା', 'purva-phalguni': 'ପୂର୍ବ ଫାଲ୍ଗୁନୀ', 'uttara-phalguni': 'ଉତ୍ତର ଫାଲ୍ଗୁନୀ',
      hasta: 'ହସ୍ତା', chitra: 'ଚିତ୍ରା', swati: 'ସ୍ୱାତୀ', vishakha: 'ବିଶାଖା',
      anuradha: 'ଅନୁରାଧା', jyeshtha: 'ଜ୍ୟେଷ୍ଠା', mula: 'ମୂଳା', 'purva-ashadha': 'ପୂର୍ବାଷାଢ଼ା',
      'uttara-ashadha': 'ଉତ୍ତରାଷାଢ଼ା', shravana: 'ଶ୍ରବଣା', dhanishta: 'ଧନିଷ୍ଠା', shatabhisha: 'ଶତଭିଷା',
      'purva-bhadrapada': 'ପୂର୍ବ ଭାଦ୍ରପଦ', 'uttara-bhadrapada': 'ଉତ୍ତର ଭାଦ୍ରପଦ', revati: 'ରେବତୀ',
    },
    graha: {
      surya: 'ସୂର୍ଯ୍ୟ', chandra: 'ଚନ୍ଦ୍ର', angaraka: 'ମଙ୍ଗଳ (ଅଙ୍ଗାରକ)', budha: 'ବୁଧ',
      guru: 'ଗୁରୁ (ବୃହସ୍ପତି)', shukra: 'ଶୁକ୍ର', shani: 'ଶନି', rahu: 'ରାହୁ', ketu: 'କେତୁ',
    },
  },
  zh: {
    rasiHeading: '您星座的神庙',
    nakshatraHeading: '您出生星宿的神庙',
    rasiIntro: '探索传统上与您的星座及其主宰行星相关联的神庙',
    nakshatraIntro: '探索传统上与您出生星宿及其主宰行星相关联的神庙',
    note: '这些内容源自传统的虔敬信仰，并因传承与流派而有所不同。它们并非预言——仅供省思与朝圣参考。如需进一步指引，请咨询占星师或祭司。',
    rulingPlanet: '主宰行星',
    planetTemple: '九曜（行星）神庙',
    associated: '传统上相关联的神庙',
    lagnam: '对于以此为上升星座（命宫）的人，此星座同样适用。',
    tree: '星宿圣树',
    offCatalog: '传统相关联',
    byNakshatra: '按星宿查看',
    byRasi: '按星座查看',
    rasi: {
      mesha: '白羊座', rishabha: '金牛座', mithuna: '双子座', kataka: '巨蟹座',
      simha: '狮子座', kanya: '处女座', tula: '天秤座', vrischika: '天蝎座',
      dhanus: '射手座', makara: '摩羯座', kumbha: '水瓶座', meena: '双鱼座',
    },
    nakshatra: {
      ashwini: '阿湿毗尼', bharani: '婆罗尼', krittika: '克栗底迦', rohini: '罗希尼',
      mrigashira: '弥伽尸罗', ardra: '阿尔德拉', punarvasu: '布那伐苏', pushya: '布沙',
      ashlesha: '阿沙离沙', magha: '摩伽', 'purva-phalguni': '前法尔古尼', 'uttara-phalguni': '后法尔古尼',
      hasta: '哈斯塔', chitra: '奇特拉', swati: '斯伐底', vishakha: '毗舍佉',
      anuradha: '阿努罗陀', jyeshtha: '杰什塔', mula: '穆拉', 'purva-ashadha': '前阿沙陀',
      'uttara-ashadha': '后阿沙陀', shravana: '室罗伐拏', dhanishta: '陀你瑟陀', shatabhisha: '沙陀毗沙',
      'purva-bhadrapada': '前跋陀罗钵陀', 'uttara-bhadrapada': '后跋陀罗钵陀', revati: '勒婆底',
    },
    graha: {
      surya: '太阳', chandra: '月亮', angaraka: '火星', budha: '水星',
      guru: '木星', shukra: '金星', shani: '土星', rahu: '罗睺', ketu: '计都',
    },
  },
};
