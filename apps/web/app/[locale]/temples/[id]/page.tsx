import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ASTRO_LABELS,
  FESTIVAL_BY_KEY,
  MONTH_BY_KEY,
  PARIHARA_LABELS,
  pariharaSlug,
  activeStays,
  nextFestivalDate,
  t,
  type Locale,
} from '@temple/core';
import {
  getCircuit,
  getTemple,
  getTemples,
  festivalKeysForTemple,
} from '@temple/content';
import { LOCALES } from '@/lib/locales';
import { pageAlternates } from '@/lib/seo';
import { absUrl, breadcrumbList, videoObject } from '@/lib/jsonld';
import { PageChrome } from '@/components/PageChrome';
import { JsonLd } from '@/components/JsonLd';
import { SaveButton } from '@/components/SaveButton';
import { OfflineButton } from '@/components/OfflineButton';
import { ShareButton } from '@/components/ShareButton';
import { SavableTempleCard } from '@/components/SavableTempleCard';
import { TempleHero } from '@/components/TempleHero';
import { AudioStory } from '@/components/AudioStory';
import { VideoStory } from '@/components/VideoStory';
import { MusicCta } from '@/components/MusicCta';
import { StayLink } from '@/components/StayLink';
import { CircuitMap } from '@/components/CircuitMap';
import { CONTENT_UPDATED, templeMusicPlaylist } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    getTemples(locale).map((temple) => ({ locale, id: temple.id }))
  );
}

export function generateMetadata({
  params,
}: {
  params: { locale: Locale; id: string };
}): Metadata {
  const temple = getTemple(params.locale, params.id);
  if (!temple) return {};
  const og = temple.hero?.og;
  // A page that sets `openGraph` replaces the root default wholesale, so set the
  // image explicitly. Every temple gets a real 1200×630 social card: its own hero
  // OG when a licensed photo exists, else a generated branded card (served from
  // public/og-gen/, see packages/content/scripts/gen-og-cards.mjs) — never the bare
  // app icon, which previewed as a blank square on WhatsApp/social.
  const card = og ?? `/og-gen/${temple.id}.jpg`;
  return {
    title: temple.name,
    description: temple.summary,
    alternates: pageAlternates(params.locale, (l) => `/${l}/temples/${temple.id}/`),
    openGraph: {
      title: temple.name,
      description: temple.summary,
      type: 'article',
      images: [{ url: card, width: 1200, height: 630, alt: temple.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: temple.name,
      description: temple.summary,
      images: [card],
    },
  };
}

export default function TempleDetail({
  params,
}: {
  params: { locale: Locale; id: string };
}) {
  const { locale, id } = params;
  const temple = getTemple(locale, id);
  if (!temple) notFound();
  const ui = t(locale);

  // Related temples, ranked by how much they share with this one: the same deity
  // (a devotee of Shiva/Murugan/Vishnu wants the next shrine to the same god),
  // then shared pilgrimage circuits, then being in the same town/region, then the
  // same dynasty. Scoring beats catalog order so the picks are genuinely relevant.
  const related = getTemples(locale)
    .filter((other) => other.id !== temple.id)
    .map((other) => {
      let score = 0;
      if (other.deity === temple.deity) score += 5;
      score += other.circuits.filter((c) => temple.circuits.includes(c)).length * 3;
      if (other.location.city === temple.location.city) score += 3;
      else if (other.location.state === temple.location.state) score += 1;
      if (other.dynasty === temple.dynasty) score += 1;
      return { other, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.other.name.localeCompare(b.other.name, locale))
    .slice(0, 6)
    .map((x) => x.other);

  const memberCircuits = temple.circuits
    .map((c) => getCircuit(locale, c))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HinduTemple',
    name: temple.name,
    alternateName: temple.nativeName,
    description: temple.summary,
    url: absUrl(`${locale}/temples/${temple.id}/`),
    ...(temple.hero?.src ? { image: temple.hero.src } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: temple.location.city,
      addressRegion: temple.location.state,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: temple.location.lat,
      longitude: temple.location.lng,
    },
  };

  const breadcrumbs = breadcrumbList([
    { name: ui.tabs.home, path: `${locale}/` },
    { name: ui.tabs.discover, path: `${locale}/temples/` },
    { name: temple.name, path: `${locale}/temples/${temple.id}/` },
  ]);

  // FAQPage from existing per-temple data — eligible for Google FAQ rich results
  // and answers the questions people actually search for a temple.
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { q: ui.faq.deityQ, a: temple.deity },
      { q: ui.faq.festivalsQ, a: temple.sections.festivals },
      { q: ui.faq.reachQ, a: temple.visit.gettingThere },
    ].map(({ q, a }) => ({
      '@type': 'Question',
      name: q.replace('{name}', temple.name),
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  // Event rich-result data: festivals this temple celebrates that have a known
  // upcoming date (India observance, Drik Panchang). Each becomes a dated Event
  // at the temple — "Maha Shivaratri at <Temple>, 6 Mar 2027". Festivals with no
  // upcoming date are omitted (never faked).
  const eventNodes = festivalKeysForTemple(temple.id)
    .map((key) => {
      const festival = FESTIVAL_BY_KEY[key];
      const date = festival ? nextFestivalDate(key) : undefined;
      if (!festival || !date) return null;
      const month = MONTH_BY_KEY[festival.month];
      return {
        '@type': 'Event',
        name: `${festival.name} at ${temple.name}`,
        startDate: date,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        location: {
          '@type': 'Place',
          name: temple.name,
          address: {
            '@type': 'PostalAddress',
            addressLocality: temple.location.city,
            addressRegion: temple.location.state,
            addressCountry: 'IN',
          },
        },
        ...(temple.hero?.src ? { image: temple.hero.src } : {}),
        url: absUrl(`${locale}/festivals/${festival.key}/`),
        description: `${festival.name}${month ? ` (${month.name})` : ''} at ${temple.name}, ${temple.location.city}.`,
        isAccessibleForFree: true,
      };
    })
    .filter((e): e is NonNullable<typeof e> => Boolean(e));
  const eventsJsonLd =
    eventNodes.length > 0
      ? { '@context': 'https://schema.org', '@graph': eventNodes }
      : null;

  // VideoObject for the narrated Ken Burns video, so this page counts as the
  // video's "watch page" (Search Console flagged all narrated videos otherwise).
  const videoJsonLd = temple.video
    ? videoObject({
        name: `${temple.name} — ${ui.labels.videoStory}`,
        description: temple.summary,
        thumbnailUrl:
          temple.video.posterUrl || temple.hero?.src || absUrl('icon-512.png'),
        contentUrl: temple.video.url,
        uploadDate: CONTENT_UPDATED,
        durationSec: temple.video.durationSec || temple.audio?.durationSec,
      })
    : null;

  const sections: { key: keyof typeof ui.sections; body: string }[] = [
    { key: 'history', body: temple.sections.history },
    { key: 'architecture', body: temple.sections.architecture },
    { key: 'legends', body: temple.sections.legends },
    { key: 'festivals', body: temple.sections.festivals },
    { key: 'experience', body: temple.sections.experience },
  ];

  const stays = activeStays(temple.stay);
  const visitTiles: { k: string; v: string }[] = [
    { k: ui.visit.timings, v: temple.visit.timings },
    { k: ui.visit.dressCode, v: temple.visit.dressCode },
    { k: ui.visit.photography, v: temple.visit.photography },
    { k: ui.visit.gettingThere, v: temple.visit.gettingThere },
  ];

  return (
    <PageChrome
      locale={locale}
      active="discover"
      pathSuffix={`temples/${temple.id}/`}
    >
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbs} />
      <JsonLd data={faqJsonLd} />
      {eventsJsonLd && <JsonLd data={eventsJsonLd} />}
      {videoJsonLd && <JsonLd data={videoJsonLd} />}

      <TempleHero
        temple={temple}
        eyebrow={temple.unesco ? ui.labels.unesco : undefined}
      >
        <h1>{temple.name}</h1>
        <p className="native">{temple.nativeName}</p>
      </TempleHero>

      <div className="actions">
        <SaveButton locale={locale} id={temple.id} />
        <ShareButton locale={locale} title={temple.name} url={absUrl(`${locale}/temples/${temple.id}/`)} />
        <OfflineButton
          locale={locale}
          downloadKey={`temple:${temple.id}`}
          resources={[
            `/${locale}/temples/${temple.id}/`,
            ...(temple.audio?.storyUrl ? [temple.audio.storyUrl] : []),
            ...(temple.hero?.src ? [temple.hero.src] : []),
          ]}
        />
      </div>

      {/* Why it matters + Planning your darshan lead the page: the first substantive
          information a visitor sees, right under the title (owner request 2026-12). */}
      <section className="section" aria-labelledby="why-h">
        <h2 id="why-h">{ui.labels.whyItMatters}</h2>
        <p className="lead">{temple.summary}</p>
      </section>

      <section className="section" aria-labelledby="visit-h">
        <h2 id="visit-h">{ui.visit.heading}</h2>
        <div className="tiles">
          {visitTiles.map((tile) => (
            <div className="tile" key={tile.k}>
              <div className="k">{tile.k}</div>
              <div className="v">{tile.v}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="orient">
        <div>
          <div className="k">{ui.labels.deity}</div>
          <div className="v">{temple.deity}</div>
        </div>
        <div>
          <div className="k">{ui.labels.dynasty}</div>
          <div className="v">{temple.dynasty}</div>
        </div>
        <div>
          <div className="k">{ui.labels.period}</div>
          <div className="v">{temple.period}</div>
        </div>
        <div>
          <div className="k">{ui.labels.style}</div>
          <div className="v">{temple.style}</div>
        </div>
      </div>

      {memberCircuits.length > 0 && (
        <div className="chips">
          {memberCircuits.map((c) => (
            <a key={c.id} className="chip accent" href={`/${locale}/yatra/${c.id}/`}>
              {c.name}
            </a>
          ))}
        </div>
      )}

      {/* Parihara (remedy) — temples traditionally sought for a specific dosha or
          concern. Devotee-direct, but carries a disclaimer (these are traditional
          beliefs). See docs/research/parihara.md. */}
      {temple.parihara && temple.parihara.length > 0 && (
        <section className="parihara" aria-labelledby="parihara-h">
          <h2 id="parihara-h" className="parihara__head">
            <span aria-hidden="true">🪔</span> {PARIHARA_LABELS[locale].heading}
          </h2>
          <p className="parihara__intro">{PARIHARA_LABELS[locale].intro}:</p>
          {/* Each remedy links to its Parihara category landing page (crawlable;
              lists every temple sought for the same dosha). */}
          <div className="chips">
            {temple.parihara.map((k) => (
              <a
                key={k}
                className="chip parihara__chip"
                href={`/${locale}/parihara/${pariharaSlug(k)}/`}
              >
                {PARIHARA_LABELS[locale].purposes[k]}
              </a>
            ))}
          </div>
          <p className="parihara__note">{PARIHARA_LABELS[locale].note}</p>
        </section>
      )}

      {/* Jyotish (birth-star) — the moon sign(s) / birth star(s) this temple is
          traditionally associated with. Chips link to the rasi / natchathiram
          landing pages. Same disclaimer discipline as Parihara (astro.ts). */}
      {((temple.rasi && temple.rasi.length > 0) ||
        (temple.nakshatra && temple.nakshatra.length > 0)) && (
        <section className="parihara" aria-labelledby="jyotish-h">
          <h2 id="jyotish-h" className="parihara__head">
            <span aria-hidden="true">🌙</span>{' '}
            {temple.rasi?.length
              ? ASTRO_LABELS[locale].rasiHeading
              : ASTRO_LABELS[locale].nakshatraHeading}
          </h2>
          <p className="parihara__intro">{ASTRO_LABELS[locale].associated}:</p>
          <div className="chips">
            {(temple.rasi ?? []).map((k) => (
              <a key={`r-${k}`} className="chip parihara__chip" href={`/${locale}/rasi/${k}/`}>
                {ASTRO_LABELS[locale].rasi[k]}
              </a>
            ))}
            {(temple.nakshatra ?? []).map((k) => (
              <a
                key={`n-${k}`}
                className="chip parihara__chip"
                href={`/${locale}/natchathiram/${k}/`}
              >
                {ASTRO_LABELS[locale].nakshatra[k]}
              </a>
            ))}
          </div>
          <p className="parihara__note">{ASTRO_LABELS[locale].note}</p>
        </section>
      )}

      {/* Locator map — where this temple sits, with state boundaries + names so
          the visitor can place it. Zoomed out from the single pin via minSpan. */}
      <CircuitMap
        circuitName={`${temple.location.city}, ${temple.location.state}`}
        temples={[temple]}
        locale={locale}
        title={ui.labels.routeMap}
        note=""
        orderLabel={ui.labels.drivingOrder}
        routeTotalLabel={ui.labels.routeTotal}
        routeEstimateLabel={ui.labels.routeEstimate}
        units={{ km: ui.labels.unitKm, hr: ui.labels.unitHr, min: ui.labels.unitMin }}
        minSpan={2.5}
      />

      <AudioStory temple={temple} ui={ui} />

      <VideoStory temple={temple} ui={ui} />

      <MusicCta locale={locale} href={templeMusicPlaylist(temple.id)} />

      {stays.length > 0 && (
        <section className="section" aria-labelledby="stay-h">
          <h2 id="stay-h">{ui.labels.stayNearby}</h2>
          <ul className="stay-list">
            {stays.map((s) => (
              <li key={s.url}>
                <StayLink stay={s} sponsoredLabel={ui.labels.sponsored} />
              </li>
            ))}
          </ul>
          <p className="stay-note">{ui.labels.stayNote}</p>
          <a className="stay-cta" href="/advertise/">
            {ui.labels.listYourStay} →
          </a>
        </section>
      )}

      {sections.map((s) => (
        <section className="section" key={s.key} aria-label={ui.sections[s.key]}>
          <h2>{ui.sections[s.key]}</h2>
          <p>{s.body}</p>
        </section>
      ))}

      {related.length > 0 && (
        <section className="section" aria-labelledby="related-h">
          <h2 id="related-h">{ui.labels.relatedTemples}</h2>
          <div className="grid">
            {related.map((other) => (
              <SavableTempleCard key={other.id} locale={locale} temple={other} />
            ))}
          </div>
        </section>
      )}
    </PageChrome>
  );
}
