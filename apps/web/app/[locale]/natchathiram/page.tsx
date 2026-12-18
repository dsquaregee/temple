import type { Metadata } from 'next';
import {
  ASTRO_LABELS,
  NAKSHATRA_KEYS,
  NAKSHATRA_GRAHA,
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
  const description = strings.nakshatraIntro;
  const ogImage =
    getTemples(params.locale).find((tp) => tp.nakshatra?.length && tp.hero?.og)?.hero?.og ?? null;
  return {
    title: strings.nakshatraHeading,
    description,
    alternates: pageAlternates(params.locale, (l) => `/${l}/natchathiram/`),
    ...shareMeta({ title: strings.nakshatraHeading, description, image: ogImage }),
  };
}

export default function NakshatraIndexPage({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const ui = t(locale);
  const strings = ASTRO_LABELS[locale];

  const breadcrumbs = breadcrumbList([
    { name: ui.tabs.home, path: `${locale}/` },
    { name: strings.nakshatraHeading, path: `${locale}/natchathiram/` },
  ]);
  const collection = collectionPage({
    name: strings.nakshatraHeading,
    url: absUrl(`${locale}/natchathiram/`),
    items: NAKSHATRA_KEYS.map((key) => ({
      name: strings.nakshatra[key],
      path: `${locale}/natchathiram/${key}/`,
    })),
  });

  return (
    <PageChrome locale={locale} active="discover" pathSuffix="natchathiram/">
      <JsonLd data={breadcrumbs} />
      <JsonLd data={collection} />

      <div className="pagehead">
        <h1>{strings.nakshatraHeading}</h1>
        <p className="muted">{strings.nakshatraIntro}.</p>
      </div>

      <div className="pcat-grid">
        {NAKSHATRA_KEYS.map((key) => (
          <a key={key} className="pcat-card" href={`/${locale}/natchathiram/${key}/`}>
            <span className="pcat-card__label">{strings.nakshatra[key]}</span>
            <span className="pcat-card__count">{strings.graha[NAKSHATRA_GRAHA[key]]}</span>
          </a>
        ))}
      </div>

      <p className="muted" style={{ marginTop: '14px' }}>
        <a href={`/${locale}/rasi/`}>🌙 {strings.byRasi} →</a>
      </p>

      <p className="parihara__note" style={{ marginTop: '10px' }}>
        {strings.note}
      </p>
    </PageChrome>
  );
}
