import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ASTRO_LABELS,
  GRAHA_PARIHARA,
  RASI_GRAHA,
  RASI_KEYS,
  RASI_OFFCATALOG,
  isRasiKey,
  t,
  toCardData,
  type Graha,
  type Locale,
  type RasiKey,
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
  return LOCALES.flatMap((locale) => RASI_KEYS.map((sign) => ({ locale, sign })));
}

// The single Navagraha temple for a planet: the one that is both in the
// navagraha-temples circuit and carries the matching graha Parihara tag (so a
// pan-India Rahu/Ketu temple like Srikalahasti is not mistaken for it).
function navagrahaTemple(locale: Locale, graha: Graha) {
  const key = GRAHA_PARIHARA[graha];
  return getTemples(locale).find(
    (tp) => tp.circuits.includes('navagraha-temples') && tp.parihara?.includes(key),
  );
}

function directTemples(locale: Locale, sign: RasiKey) {
  return getTemples(locale).filter((tp) => tp.rasi?.includes(sign));
}

export function generateMetadata({
  params,
}: {
  params: { locale: Locale; sign: string };
}): Metadata {
  if (!isRasiKey(params.sign)) return {};
  const strings = ASTRO_LABELS[params.locale];
  const label = strings.rasi[params.sign];
  const title = `${label} — ${strings.rasiHeading}`;
  const description = `${strings.rasiIntro} · ${label}.`;
  const ogImage =
    directTemples(params.locale, params.sign).find((tp) => tp.hero?.og)?.hero?.og ??
    navagrahaTemple(params.locale, RASI_GRAHA[params.sign])?.hero?.og ??
    null;
  return {
    title,
    description,
    alternates: pageAlternates(params.locale, (l) => `/${l}/rasi/${params.sign}/`),
    ...shareMeta({ title, description, image: ogImage }),
  };
}

export default function RasiSignPage({
  params,
}: {
  params: { locale: Locale; sign: string };
}) {
  const { locale } = params;
  if (!isRasiKey(params.sign)) notFound();
  const sign = params.sign;
  const ui = t(locale);
  const strings = ASTRO_LABELS[locale];
  const label = strings.rasi[sign];
  const graha = RASI_GRAHA[sign];

  const direct = directTemples(locale, sign);
  const planetTemple = navagrahaTemple(locale, graha);
  const offCatalog = RASI_OFFCATALOG[sign];

  const breadcrumbs = breadcrumbList([
    { name: ui.tabs.home, path: `${locale}/` },
    { name: strings.rasiHeading, path: `${locale}/rasi/` },
    { name: label, path: `${locale}/rasi/${sign}/` },
  ]);
  const collectionItems = [
    ...direct.map((tp) => ({ name: tp.name, path: `${locale}/temples/${tp.id}/` })),
    ...(planetTemple && !direct.some((d) => d.id === planetTemple.id)
      ? [{ name: planetTemple.name, path: `${locale}/temples/${planetTemple.id}/` }]
      : []),
  ];
  const collection = collectionPage({
    name: `${label} — ${strings.rasiHeading}`,
    url: absUrl(`${locale}/rasi/${sign}/`),
    items: collectionItems,
  });

  return (
    <PageChrome locale={locale} active="discover" pathSuffix={`rasi/${sign}/`}>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={collection} />

      <div className="hero">
        <a className="eyebrow" href={`/${locale}/rasi/`}>
          ‹ {strings.rasiHeading}
        </a>
        <h1>{label}</h1>
        <p className="muted">
          {strings.rulingPlanet}: {strings.graha[graha]} · {strings.lagnam}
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

      {offCatalog && direct.length === 0 && (
        <p className="muted" style={{ marginTop: '10px' }}>
          {strings.offCatalog}: {offCatalog}.
        </p>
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

      <p className="parihara__note" style={{ marginTop: '14px' }}>
        {strings.note}
      </p>

      <p className="muted" style={{ marginTop: '10px' }}>
        <a href={`/${locale}/temples/?rasi=${sign}`}>↪ {ui.tabs.discover}</a>
        {'  ·  '}
        <a href={`/${locale}/natchathiram/`}>✨ {strings.byNakshatra}</a>
      </p>
    </PageChrome>
  );
}
