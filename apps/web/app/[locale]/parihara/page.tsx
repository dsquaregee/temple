import type { Metadata } from 'next';
import {
  PARIHARA_KEYS,
  PARIHARA_LABELS,
  pariharaSlug,
  t,
  type Locale,
  type PariharaKey,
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

// Count of temples per remedy (locale-stable set), canonical order, present only.
function remedyCounts(locale: Locale): { key: PariharaKey; count: number }[] {
  const temples = getTemples(locale);
  return PARIHARA_KEYS.map((key) => ({
    key,
    count: temples.filter((tp) => tp.parihara?.includes(key)).length,
  })).filter((r) => r.count > 0);
}

export function generateMetadata({
  params,
}: {
  params: { locale: Locale };
}): Metadata {
  const strings = PARIHARA_LABELS[params.locale];
  const description = strings.note;
  // Flagship image: the first temple of the first remedy that has a social image.
  let ogImage: string | null = null;
  for (const { key } of remedyCounts(params.locale)) {
    const hit = getTemples(params.locale).find(
      (tp) => tp.parihara?.includes(key) && tp.hero?.og,
    )?.hero?.og;
    if (hit) {
      ogImage = hit;
      break;
    }
  }
  return {
    title: strings.heading,
    description,
    alternates: pageAlternates(params.locale, (l) => `/${l}/parihara/`),
    ...shareMeta({ title: strings.heading, description, image: ogImage }),
  };
}

export default function PariharaIndexPage({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const ui = t(locale);
  const strings = PARIHARA_LABELS[locale];
  const remedies = remedyCounts(locale);

  const breadcrumbs = breadcrumbList([
    { name: ui.tabs.home, path: `${locale}/` },
    { name: strings.heading, path: `${locale}/parihara/` },
  ]);
  const collection = collectionPage({
    name: strings.heading,
    url: absUrl(`${locale}/parihara/`),
    items: remedies.map(({ key }) => ({
      name: strings.purposes[key],
      path: `${locale}/parihara/${pariharaSlug(key)}/`,
    })),
  });

  return (
    <PageChrome locale={locale} active="discover" pathSuffix="parihara/">
      <JsonLd data={breadcrumbs} />
      <JsonLd data={collection} />

      <div className="pagehead">
        <h1>{strings.heading}</h1>
        <p className="muted">{strings.intro}…</p>
      </div>

      <div className="pcat-grid">
        {remedies.map(({ key, count }) => (
          <a key={key} className="pcat-card" href={`/${locale}/parihara/${pariharaSlug(key)}/`}>
            <span className="pcat-card__label">{strings.purposes[key]}</span>
            <span className="pcat-card__count">
              {count} {ui.discover.results}
            </span>
          </a>
        ))}
      </div>

      <p className="parihara__note" style={{ marginTop: '14px' }}>
        {strings.note}
      </p>
    </PageChrome>
  );
}
