import type { Metadata } from 'next';
import { t, type Locale } from '@temple/core';
import { getCircuits, getCircuitTemples } from '@temple/content';
import { LOCALES } from '@/lib/locales';
import { pageAlternates, shareMeta } from '@/lib/seo';
import { absUrl, breadcrumbList, collectionPage } from '@/lib/jsonld';
import { PageChrome } from '@/components/PageChrome';
import { JsonLd } from '@/components/JsonLd';
import { CircuitCard } from '@/components/cards';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export function generateMetadata({
  params,
}: {
  params: { locale: Locale };
}): Metadata {
  const ui = t(params.locale);
  const description = `${ui.labels.circuits} — ${ui.tagline}`;
  // SEO title: keep the recognizable "Yatra" term but add the "circuits" keyword
  // (the bare nav-tab label alone was too thin for search).
  const pageTitle = `${ui.tabs.yatra} — ${ui.labels.circuits}`;
  // Flagship card image: the first circuit's first temple with a social image.
  let ogImage: string | null = null;
  for (const c of getCircuits(params.locale)) {
    const hit = getCircuitTemples(params.locale, c).find((x) => x.hero?.og)?.hero?.og;
    if (hit) {
      ogImage = hit;
      break;
    }
  }
  return {
    title: pageTitle,
    description,
    alternates: pageAlternates(params.locale, (l) => `/${l}/yatra/`),
    ...shareMeta({ title: pageTitle, description, image: ogImage }),
  };
}

export default function YatraPage({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const ui = t(locale);
  const circuits = getCircuits(locale);

  const collectionJsonLd = collectionPage({
    name: ui.tabs.yatra,
    url: absUrl(`${locale}/yatra/`),
    items: circuits.map((c) => ({
      name: c.name,
      path: `${locale}/yatra/${c.id}/`,
    })),
  });
  const breadcrumbs = breadcrumbList([
    { name: ui.tabs.home, path: `${locale}/` },
    { name: ui.tabs.yatra, path: `${locale}/yatra/` },
  ]);

  return (
    <PageChrome locale={locale} active="yatra" pathSuffix="yatra/">
      <JsonLd data={collectionJsonLd} />
      <JsonLd data={breadcrumbs} />
      <div className="pagehead">
        <h1>{ui.tabs.yatra}</h1>
        <p className="muted">{ui.labels.circuits}</p>
      </div>
      <div className="grid">
        {circuits.map((c) => (
          <CircuitCard key={c.id} locale={locale} circuit={c} />
        ))}
      </div>
    </PageChrome>
  );
}
