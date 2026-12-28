import type { Metadata } from 'next';
import { buildPlaylist, t, toListenItem, type Locale } from '@temple/core';
import { getTemples } from '@temple/content';
import { LOCALES } from '@/lib/locales';
import { pageAlternates } from '@/lib/seo';
import { PageChrome } from '@/components/PageChrome';
import { ListenPlayer } from '@/components/ListenPlayer';
import { MusicCta } from '@/components/MusicCta';
import { PLAYLISTS } from '@/lib/site';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export function generateMetadata({
  params,
}: {
  params: { locale: Locale };
}): Metadata {
  const ui = t(params.locale);
  return {
    title: ui.tabs.listen,
    description: `${ui.tabs.listen} · ${ui.appName} — ${ui.tagline}`,
    alternates: pageAlternates(params.locale, (l) => `/${l}/listen/`),
  };
}

export default function ListenPage({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const ui = t(locale);
  // Project to the Listen payload (id/name/audio only) so the client player
  // doesn't serialize the full catalog prose into the page.
  const { ready, upcoming } = buildPlaylist(getTemples(locale).map(toListenItem));
  // Server-render (and serialize for hydration) only the first slice of narrated
  // rows; the player fetches the rest from /listen/<locale>.json on mount and
  // expands client-side. This keeps the page HTML flat as the catalogue grows —
  // the same lazy-catalogue pattern Discover uses (see /catalog/[file]/route.ts).
  const INITIAL_READY = 60;
  const INITIAL_UPCOMING = 60;
  const initialReady = ready.slice(0, INITIAL_READY);
  // Cap the "coming soon" slice too: for text-only locales (or, zh) every temple
  // is upcoming, so serializing the full list inline would blow the per-page byte
  // budget. The player fetches the rest from /listen/<locale>.json on mount.
  const initialUpcoming = upcoming.slice(0, INITIAL_UPCOMING);

  return (
    <PageChrome locale={locale} active="listen" pathSuffix="listen/">
      <div className="pagehead">
        <h1>{ui.tabs.listen}</h1>
      </div>

      <section className="section" aria-labelledby="music-h">
        <h2 id="music-h">{ui.music.heading}</h2>
        {PLAYLISTS.map((p) => (
          <MusicCta
            key={p.id}
            locale={locale}
            href={p.url}
            title={p.title}
            sub={p.blurb}
          />
        ))}
      </section>

      {ready.length === 0 && (
        <div className="callout">
          <div className="k">♪ {ui.tabs.listen}</div>
          <div className="n">{ui.labels.listenComingSoon}</div>
        </div>
      )}

      <ListenPlayer
        locale={locale}
        ui={ui}
        initialReady={initialReady}
        initialUpcoming={initialUpcoming}
        upcomingTotal={upcoming.length}
        total={ready.length}
      />
    </PageChrome>
  );
}
