// Single source of truth for the production origin. Kept in sync with
// `metadataBase` in app/layout.tsx and the per-page canonical / hreflang URLs;
// the sitemap and robots routes build their absolute URLs from here.
export const SITE_URL = 'https://temples.dsquaregee.com';

// A stable "content last updated" date (YYYY-MM-DD) for sitemap `lastModified`
// and VideoObject `uploadDate`. Deliberately NOT `new Date()` per build: a date
// that changes every deploy tells Google all ~5,300 pages changed each time,
// wasting crawl budget re-crawling unchanged pages (and crawl budget is exactly
// what's starving indexing). Bump this only when catalog content materially
// changes.
export const CONTENT_UPDATED = '2026-12-15';

// Cloudflare Web Analytics beacon token (cookieless, privacy-friendly, no PII).
// Loaded in app/layout.tsx; its hosts are allowlisted in the CSP (header + the
// per-page <meta> via EXTRA_SCRIPT_SRC in scripts/csp-hashes.mjs). Empty string
// disables the beacon.
export const CF_ANALYTICS_TOKEN = 'c05cb7ddd8d0414da246f586c2583596';

// Owner's YouTube channel (devotional music, handle: DeeSqrGee).
export const YOUTUBE_CHANNEL = 'https://www.youtube.com/@DeeSqrGee';

// Owner's YouTube playlists (channel-growth target — a playlist auto-advances,
// so it earns more watch-time than a channel landing). Titles/blurbs are the
// playlist names, kept in English like the DeeSqrGee handle. Ordered devotional
// first to match the reverent tone. The Listen tab lists all of these; temple
// pages link only the deity-music one (TEMPLE_MUSIC_PLAYLIST).
// The high-energy electronic playlist sits last, after the devotional ones.
export const PLAYLISTS = [
  {
    id: 'devotional-fusion',
    title: 'Devotional Fusion',
    blurb: 'Sacred chants & deity music',
    url: 'https://www.youtube.com/playlist?list=PLWAPRXFPrd6I1iVA9UnDlfpwWXxhaEKWR',
  },
  {
    id: 'carnatic-fusion',
    title: 'Carnatic Fusion',
    blurb: 'Veena, saxophone & sitar instrumentals',
    url: 'https://www.youtube.com/playlist?list=PLWAPRXFPrd6KEJIfZEu0qZd2PZpkXDCRA',
  },
  {
    id: 'carnatic-lofi-rap',
    title: 'Carnatic Lofi Rap',
    blurb: 'Myths, saints & filter coffee',
    url: 'https://www.youtube.com/playlist?list=PLO6GUlUmLDeM',
  },
  {
    id: 'originals',
    title: 'DeeSqrGee Originals',
    blurb: 'Vocal tracks & story songs',
    url: 'https://www.youtube.com/playlist?list=PLefZMVNBCzME',
  },
  {
    id: 'midnight-fusion',
    title: 'Midnight Fusion',
    blurb: 'Chill Indian instrumentals for sleep & study',
    url: 'https://www.youtube.com/playlist?list=PLWAPRXFPrd6Lj494xzj7UCBgodcKXOVPl',
  },
  {
    id: 'psytrance',
    title: 'Dark Psytrance & Indian Electronic',
    blurb: 'High-energy Indian electronic',
    url: 'https://www.youtube.com/playlist?list=PLWAPRXFPrd6I0AXNq3NbFn06IvRIskRCJ',
  },
] as const;

// Temple pages link the deity-music playlist — most on-theme for a kshetra page.
export const TEMPLE_MUSIC_PLAYLIST =
  PLAYLISTS.find((p) => p.id === 'devotional-fusion')?.url ?? YOUTUBE_CHANNEL;

// A few temples carry a dedicated playlist instead of the default devotional one.
// The Ayyappa Sastha shrines (the Pancha Sastha + Erumely) share one playlist;
// Arunachaleswarar at Thiruvannamalai has its own. Everything else falls back to
// TEMPLE_MUSIC_PLAYLIST via templeMusicPlaylist() below.
const AYYAPPA_PLAYLIST =
  'https://youtube.com/playlist?list=PLXIPTXgNuGyo&si=AqGm46pcIXpPhO4B';
const THIRUVANNAMALAI_PLAYLIST =
  'https://youtube.com/playlist?list=PLY7Kam51rLU8&si=NOY0UZDsfVA1b_KG';

export const TEMPLE_PLAYLIST_OVERRIDES: Record<string, string> = {
  'kulathupuzha-sastha': AYYAPPA_PLAYLIST,
  'aryankavu-sastha': AYYAPPA_PLAYLIST,
  'achankovil-sastha': AYYAPPA_PLAYLIST,
  'erumely-sastha': AYYAPPA_PLAYLIST,
  'sabarimala-ayyappa': AYYAPPA_PLAYLIST,
  'arunachaleswarar': THIRUVANNAMALAI_PLAYLIST,
};

// Resolve the YouTube playlist a temple page should link, with a sensible default.
export function templeMusicPlaylist(id: string): string {
  return TEMPLE_PLAYLIST_OVERRIDES[id] ?? TEMPLE_MUSIC_PLAYLIST;
}

// Owner's social presence (handle: DeeSqrGee). Single source of truth for the
// site footer links and the Organization `sameAs` in the home-page JSON-LD, so
// the two never drift. Plain outbound links — no embeds, no third-party scripts,
// so no CSP/perf impact. YouTube leads (the Carnatic music channel).
export const SOCIAL = [
  { name: 'YouTube', url: YOUTUBE_CHANNEL },
  { name: 'Instagram', url: 'https://www.instagram.com/deesqrgee/' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@deesqrgee' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61575479384930' },
] as const;
