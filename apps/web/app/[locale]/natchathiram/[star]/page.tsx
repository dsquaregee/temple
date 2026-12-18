import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ASTRO_LABELS,
  GRAHA_PARIHARA,
  NAKSHATRA_GRAHA,
  NAKSHATRA_KEYS,
  NAKSHATRA_RASI,
  NAKSHATRA_TREE,
  isNakshatraKey,
  t,
  toCardData,
  type Graha,
  type Locale,
  type NakshatraKey,
} from '@temple/core';
import { getTemples } from '@temple/content';
import { LOCALES } from '@/lib/locales';
import { pageAlternates, shareMeta } from '@/lib/seo';
import { absUrl, breadcrumbList, collectionPage } from '@/lib/jsonld';
import { PageChrome } from '@/components/PageChrome';
import { JsonLd } from '@/components/JsonLd';
import { SavableTempleCard } from '@/components/SavableTempleCard';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => NAKSHATRA_KEYS.map((star) => ({ locale, star })));
}

function navagrahaTemple(locale: Locale, graha: Graha) {
  const key = GRAHA_PARIHARA[graha];
  return getTemples(locale).find(
    (tp) => tp.circuits.includes('navagraha-temples') && tp.parihara?.includes(key),
  );
}

function directTemples(locale: Locale, star: NakshatraKey) {
  return getTemples(locale).filter((tp) => tp.nakshatra?.includes(star));
}

export function generateMetadata({
  params,
}: {
  params: { locale: Locale; star: string };
}): Metadata {
  if (!isNakshatraKey(params.star)) return {};
  const strings = ASTRO_LABELS[params.locale];
  const label = strings.nakshatra[params.star];
  const title = `${label} — ${strings.nakshatraHeading}`;
  const description = `${strings.nakshatraIntro} · ${label}.`;
  const ogImage =
    directTemples(params.locale, params.star).find((tp) => tp.hero?.og)?.hero?.og ??
    navagrahaTemple(params.locale, NAKSHATRA_GRAHA[params.star])?.hero?.og ??
    null;
  return {
    title,
    description,
    alternates: pageAlternates(params.locale, (l) => `/${l}/natchathiram/${params.star}/`),
    ...shareMeta({ title, description, image: ogImage }),
  };
}

export default function NakshatraStarPage({
  params,
}: {
  params: { locale: Locale; star: string };
}) {
  const { locale } = params;
  if (!isNakshatraKey(params.star)) notFound();
  const star = params.star;
  const ui = t(locale);
  const strings = ASTRO_LABELS[locale];
  const label = strings.nakshatra[star];
  const graha = NAKSHATRA_GRAHA[star];
  const tree = NAKSHATRA_TREE[star];
  const signs = NAKSHATRA_RASI[star];

  const direct = directTemples(locale, star);
  const planetTemple = navagrahaTemple(locale, graha);

  const breadcrumbs = breadcrumbList([
    { name: ui.tabs.home, path: `${locale}/` },
    { name: strings.nakshatraHeading, path: `${locale}/natchathiram/` },
    { name: label, path: `${locale}/natchathiram/${star}/` },
  ]);
  const collectionItems = [
    ...direct.map((tp) => ({ name: tp.name, path: `${locale}/temples/${tp.id}/` })),
    ...(planetTemple && !direct.some((d) => d.id === planetTemple.id)
      ? [{ name: planetTemple.name, path: `${locale}/temples/${planetTemple.id}/` }]
      : []),
  ];
  const collection = collectionPage({
    name: `${label} — ${strings.nakshatraHeading}`,
    url: absUrl(`${locale}/natchathiram/${star}/`),
    items: collectionItems,
  });

  return (
    <PageChrome locale={locale} active="discover" pathSuffix={`natchathiram/${star}/`}>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={collection} />

      <div className="hero">
        <a className="eyebrow" href={`/${locale}/natchathiram/`}>
          ‹ {strings.nakshatraHeading}
        </a>
        <h1>{label}</h1>
        <p className="muted">
          {strings.rulingPlanet}: {strings.graha[graha]}
          {'  ·  '}
          {signs.map((s, i) => (
            <span key={s}>
              {i > 0 ? ' / ' : ''}
              <a href={`/${locale}/rasi/${s}/`}>{strings.rasi[s]}</a>
            </span>
          ))}
        </p>
      </div>

      {direct.length > 0 && (
        <>
          <h2 className="parihara__intro">{strings.associated}</h2>
          <div className="grid">
            {direct.map((tp) => (
              <SavableTempleCard key={tp.id} locale={locale} temple={toCardData(tp)} />
            ))}
          </div>
        </>
      )}

      {planetTemple && !direct.some((d) => d.id === planetTemple.id) && (
        <>
          <h2 className="parihara__intro" style={{ marginTop: '18px' }}>
            {strings.planetTemple} · {strings.graha[graha]}
          </h2>
          <div className="grid">
            <SavableTempleCard
              key={planetTemple.id}
              locale={locale}
              temple={toCardData(planetTemple)}
            />
          </div>
        </>
      )}

      <p className="muted" style={{ marginTop: '14px' }}>
        🌳 {strings.tree}: {tree.name} (<em>{tree.botanical}</em>)
      </p>

      <p className="parihara__note" style={{ marginTop: '10px' }}>
        {strings.note}
      </p>

      <p className="muted" style={{ marginTop: '10px' }}>
        <a href={`/${locale}/rasi/`}>🌙 {strings.byRasi}</a>
      </p>
    </PageChrome>
  );
}
