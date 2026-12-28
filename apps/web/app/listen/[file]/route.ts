import { buildPlaylist, toListenItem, type Locale } from '@temple/core';
import { getTemples } from '@temple/content';
import { LOCALES } from '@/lib/locales';

// The full Listen playlist for one locale: /listen/<locale>.json — the narrated
// temples ("ready", in featured order) as the minimal ListenItem projection
// (id/name/audio). The Listen page server-renders only its first slice of rows
// (static, crawlable, immediately playable); the player fetches this file once on
// mount to expand to the whole playlist, so prev/next spans every narrated temple
// while the page HTML stays flat as the catalogue grows. Same projection
// (toListenItem) and order (getTemples) as the page, so the two can never drift.
export const dynamic = 'force-static';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ file: `${locale}.json` }));
}

export function GET(_req: Request, { params }: { params: { file: string } }) {
  const locale = params.file.replace(/\.json$/, '') as Locale;
  const { ready, upcoming } = buildPlaylist(getTemples(locale).map(toListenItem));
  return Response.json({ ready, upcoming });
}
