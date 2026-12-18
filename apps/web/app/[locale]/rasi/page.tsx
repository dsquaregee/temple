import type { Metadata } from 'next';
import {
  ASTRO_LABELS,
  RASI_KEYS,
  RASI_GRAHA,
  t,
  type Locale,
} from '@temple/core';
import { getTemples } from '@temple/content';
import { LOCALES } from '@/lib/locales';
import { pageAlternates, shareMeta } from '@/lib/seo';
import { absUrl, breadcrumbList, collectionPage } from '@/lib/jsonld';
import { PageChrome } from '@/components/PageChrome';
import { JsonLd } from '@/components/JsonLd';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export function generateMetadata({
  params,
}: {
  params: { locale: Locale };
}): Metadata {
  const strings = ASTRO_LABELS[params.locale];
  const description = strings.rasiIntro;
  // Flagship image: the first social card available among the tagged temples.
  const ogImage =
    getTemples(params.locale).find((tp) => tp.rasi?.length && tp.hero?.og)?.hero?.og ?? null;
  return {
    title: strings.rasiHeading,
    description,
    alternates: pageAlternates(params.locale, (l) => `/${l}/rasi/`),
    ...shareMeta({ title: strings.rasiHeading, description, image: ogImage }),
  };
}

export default function RasiIndexPage({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const ui = t(locale);
  const strings = ASTRO_LABELS[locale];

  const breadcrumbs = breadcrumbList([
    { name: ui.tabs.home, path: `${locale}/` },
    { name: strings.rasiHeading, path: `${locale}/rasi/` },
  ]);
  const collection = collectionPage({
    name: strings.rasiHeading,
    url: absUrl(`${locale}/rasi/`),
    items: RASI_KEYS.map((key) => ({
      name: strings.rasi[key],
      path: `${locale}/rasi/${key}/`,
    })),
  });

  return (
    <PageChrome locale={locale} active="discover" pathSuffix="rasi/">
      <JsonLd data={breadcrumbs} />
      <JsonLd data={collection} />

      <div className="pagehead">
        <h1>{strings.rasiHeading}</h1>
        <p className="muted">{strings.rasiIntro}.</p>
      </div>

      <div className="pcat-grid">
        {RASI_KEYS.map((key) => (
          <a key={key} className="pcat-card" href={`/${locale}/rasi/${key}/`}>
            <span className="pcat-card__label">{strings.rasi[key]}</span>
            <span className="pcat-card__count">{strings.graha[RASI_GRAHA[key]]}</span>
          </a>
        ))}
      </div>

      <p className="muted" style={{ marginTop: '14px' }}>
        <a href={`/${locale}/natchathiram/`}>✨ {strings.byNakshatra} →</a>
      </p>

      <p className="parihara__note" style={{ marginTop: '10px' }}>
        {strings.note}
      </p>
    </PageChrome>
  );
}
