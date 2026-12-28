export const LOCALES = ['en', 'ta', 'te', 'kn', 'ml', 'hi', 'bn', 'mr', 'or', 'zh'] as const;
export type Locale = (typeof LOCALES)[number];

export interface TempleLocation {
  city: string;
  state: string;
  lat: number;
  lng: number;
}

export interface TempleSections {
  history: string;
  architecture: string;
  legends: string;
  festivals: string;
  experience: string;
}

export interface TempleVisit {
  timings: string;
  dressCode: string;
  photography: string;
  gettingThere: string;
}

// Hero image for a temple. Optional: until licensed exterior/architecture
// photography is available, the apps fall back to a generated placeholder
// keyed on the temple id. `color` is the dominant tone used for the
// zero-layout-shift placeholder and the loading background.
export interface TempleHero {
  src: string;
  color: string;
  alt: string;
  sources?: { avif?: string; webp?: string };
  // Social-share (OpenGraph) card, 1200×630, derived from the hero photo.
  og?: string;
  credit?: string;
}

// Narrated audio story for a temple, per the Listen tab. Optional until audio
// is produced; the app uses the temple's prose as the transcript / accessible
// alternative in the meantime.
export interface TempleAudio {
  storyUrl: string;
  durationSec: number;
}

// Narrated video (Ken Burns over real, CC-licensed exterior photos + the audio
// story). Optional. `credit` carries the required photo attributions.
export interface TempleVideo {
  url: string;
  posterUrl?: string;
  durationSec?: number;
  credit?: string;
}

// An optional, owner-curated place to stay near the temple (e.g. a homestay).
// A practical-info link, kept distinct from the editorial prose; `url` opens an
// external booking page. Several may be listed.
export interface TempleStay {
  name: string;
  url: string;
  note?: string;
  // Paid placement — rendered with a "Sponsored" label for disclosure. The
  // owner's own listings leave this unset (no label).
  sponsored?: boolean;
  // ISO date (YYYY-MM-DD). A sponsored listing is hidden from on/after this day,
  // applied at build time — so a lapsed ad drops off on the next deploy.
  until?: string;
  // Featured (e.g. the owner's own stays) — given a highlighted card + a star,
  // distinct from a paid "sponsored" listing.
  featured?: boolean;
  // Short id (e.g. "hillview_ground") that maps to a click counter in the app's
  // stats Worker: a click beacons `stay_<trackId>`. Only whitelisted ids count.
  trackId?: string;
}

// A parihara (remedy) a temple is traditionally sought for. Locale-independent
// keys; their displayed labels live in `PARIHARA_LABELS` (parihara.ts). See
// docs/research/parihara.md for the mapping, sources, and the reliability note.
export type PariharaKey =
  | 'graha-surya'
  | 'graha-chandra'
  | 'graha-angaraka'
  | 'graha-budha'
  | 'graha-guru'
  | 'graha-shukra'
  | 'graha-shani'
  | 'graha-rahu'
  | 'graha-ketu'
  | 'sarpa-dosha'
  | 'kala-sarpa-dosha'
  | 'pitru-dosha'
  | 'progeny'
  | 'marriage'
  | 'health'
  | 'longevity'
  | 'curse-relief';

// Birth-star astrology keys (optional temple associations). Locale-independent
// keys; displayed labels live in `ASTRO_LABELS` (astro.ts). A temple may be
// directly associated with a moon sign (`rasi`) and/or a birth star
// (`nakshatra`); the planetary (Navagraha) routing is computed, not stored.
export type RasiKey =
  | 'mesha' | 'rishabha' | 'mithuna' | 'kataka' | 'simha' | 'kanya'
  | 'tula' | 'vrischika' | 'dhanus' | 'makara' | 'kumbha' | 'meena';

export type NakshatraKey =
  | 'ashwini' | 'bharani' | 'krittika' | 'rohini' | 'mrigashira' | 'ardra'
  | 'punarvasu' | 'pushya' | 'ashlesha' | 'magha' | 'purva-phalguni' | 'uttara-phalguni'
  | 'hasta' | 'chitra' | 'swati' | 'vishakha' | 'anuradha' | 'jyeshtha'
  | 'mula' | 'purva-ashadha' | 'uttara-ashadha' | 'shravana' | 'dhanishta' | 'shatabhisha'
  | 'purva-bhadrapada' | 'uttara-bhadrapada' | 'revati';

export interface Temple {
  id: string;
  locale: Locale;
  name: string;
  nativeName: string;
  deity: string;
  tradition: string;
  location: TempleLocation;
  period: string;
  century: number;
  dynasty: string;
  style: string;
  unesco: boolean;
  circuits: string[];
  summary: string;
  sections: TempleSections;
  visit: TempleVisit;
  hero?: TempleHero;
  audio?: TempleAudio;
  video?: TempleVideo;
  stay?: TempleStay[];
  // Remedies this temple is traditionally sought for (optional). See PariharaKey.
  parihara?: PariharaKey[];
  // Moon sign(s) this temple is traditionally associated with (optional). See RasiKey.
  rasi?: RasiKey[];
  // Birth star(s) this temple is traditionally associated with (optional). See NakshatraKey.
  nakshatra?: NakshatraKey[];
}

// The subset of a Temple needed to list, DISPLAY, facet, and sort it — but NOT
// the long-form `sections`/`visit` prose, hero, or media. The Discover tab is a
// client component, so anything on the Temple object it receives is serialized
// into the page's HTML for hydration; projecting to this shape keeps the full
// catalog prose (the bulk of each temple) off the listing payload. A full
// Temple structurally satisfies it, so it can be used anywhere a card is shown.
//
// Only fields the card actually renders (name, native name, city/state, dynasty,
// UNESCO) or that drive facets/sort (century, circuits) live here. The
// search-only fields — `deity`, `tradition`, `style`, `period` — are NOT on the
// card: they were never displayed, only fed to the search haystack, and at the
// full catalog they were ~a fifth of the listing payload. They now load lazily
// as a per-locale search index (see `searchIndexText` / `TempleFilter.searchIndex`),
// so the listing HTML stops carrying them for every temple.
export type TempleCardData = Pick<
  Temple,
  | 'id'
  | 'name'
  | 'nativeName'
  | 'dynasty'
  | 'century'
  | 'unesco'
  | 'circuits'
  // Remedy keys this temple is traditionally sought for (optional; present only
  // for the ~20 parihara sthalams). Carried on the card so the Discover
  // "Parihara" facet filters client-side over the catalogue.
  | 'parihara'
  // Moon-sign keys this temple is directly associated with (optional; present
  // only for the ~10 Rasi sthalams). Carried on the card so the Discover
  // "Rasi" facet filters client-side over the catalogue.
  | 'rasi'
  // Birth-star keys this temple is directly associated with (optional; sparse).
  | 'nakshatra'
> & { location: Pick<TempleLocation, 'city' | 'state'> };

export interface Circuit {
  id: string;
  locale: Locale;
  name: string;
  nativeName: string;
  theme: string;
  region: string;
  description: string;
  stops: string[];
  /**
   * Optional regional sections for large circuits (e.g. the Divya Desams'
   * Chola Nadu, Pandya Nadu…). Each group's stops, concatenated in order, must
   * equal `stops` (validate.mjs). Pages render one map + list per group.
   */
  groups?: { id: string; name: string; stops: string[] }[];
}
