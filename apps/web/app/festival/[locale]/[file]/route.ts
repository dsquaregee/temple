import { getFestivalCalendar, getFestivalTemples } from '@temple/content';
import type { Locale } from '@temple/core';
import { LOCALES } from '@/lib/locales';

// The full participating-temple list for one festival in one locale:
// /festival/<locale>/<festivalKey>.json, as a minimal card projection. The
// festival page server-renders only its first slice of cards (static, crawlable);
// the client fetches this file on mount when a festival has more temples than the
// slice, so the biggest festivals (Maha Shivaratri spans every Shiva temple)
// don't grow the page HTML past the per-page byte budget as the catalogue grows.
// Same source (getFestivalTemples) and order as the page, so they can't drift.
export const dynamic = 'force-static';

const FESTIVAL_KEYS = getFestivalCalendar('en').flatMap((m) =>
  m.festivals.map((f) => f.festival.key),
);

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    FESTIVAL_KEYS.map((key) => ({ locale, file: `${key}.json` })),
  );
}

export function GET(_req: Request, { params }: { params: { locale: string; file: string } }) {
  const locale = params.locale as Locale;
  const key = params.file.replace(/\.json$/, '');
  const temples = getFestivalTemples(locale, key).map((tp) => ({
    id: tp.id,
    name: tp.name,
    nativeName: tp.nativeName,
    city: tp.location.city,
    state: tp.location.state,
  }));
  return Response.json(temples);
}
