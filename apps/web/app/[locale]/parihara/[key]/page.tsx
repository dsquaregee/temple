import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  PARIHARA_KEYS,
  PARIHARA_LABELS,
  pariharaKeyForSlug,
  pariharaSlug,
  t,
  toCardData,
  type Locale,
  type PariharaKey,
} from '@temple/core';
import { getTemples } from '@temple/content';
import { LOCALES } from '@/lib/locales';
import { pageAlternates, shareMeta } from '@/lib/seo';
import { absUrl, breadcrumbList, collectionPage } from '@/lib/jsonld';
import { PageChrome } from '@/components/PageChrome';
import { JsonLd } from '@/components/JsonLd';
import { SavableTempleCard } from '@/components/SavableTempleCard';

export const dynamicParams = false;

// Temples traditionally sought for a given remedy, in the catalogue's featured
// order. Locale-independent set (parihara parity), so any locale works.
function templesFor(locale: Locale, key: PariharaKey) {
  return getTemples(locale).filter((tp) => tp.parihara?.includes(key));
}

// Only remedies that actually have temples get a page (dynamicParams=false, so
// every other slug 404s). The set is locale-stable, so English drives it.
const PRESENT_KEYS: PariharaKey[] = PARIHARA_KEYS.filter(
  (k) => templesFor('en', k).length > 0,
);

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PRESENT_KEYS.map((key) => ({ locale, key: pariharaSlug(key) })),
  );
}

function resolve(locale: Locale, slug: string) {
  const key = pariharaKeyForSlug(slug);
  if (!key || !PRESENT_KEYS.includes(key)) return undefined;
  return { key, temples: templesFor(locale, key) };
}

export function generateMetadata({
  params,
}: {
  params: { locale: Locale; key: string };
}): Metadata {
  const r = resolve(params.locale, params.key);
  if (!r) return {};
  const strings = PARIHARA_LABELS[params.locale];
  const label = strings.purposes[r.key];
  const description = `${strings.intro} ${label}.`;
  const ogImage = r.temples.find((tp) => tp.hero?.og)?.hero?.og ?? null;
  return {
    title: `${label} — ${strings.heading}`,
    description,
    alternates: pageAlternates(params.locale, (l) => `/${l}/parihara/${params.key}/`),
    ...shareMeta({ title: `${label} — ${strings.heading}`, description, image: ogImage }),
  };
}

export default function PariharaRemedyPage({
  params,
}: {
  params: { locale: Locale; key: string };
}) {
  const { locale } = params;
  const r = resolve(locale, params.key);
  if (!r) notFound();
  const { key, temples } = r;
  const ui = t(locale);
  const strings = PARIHARA_LABELS[locale];
  const label = strings.purposes[key];
  const slug = pariharaSlug(key);

  const breadcrumbs = breadcrumbList([
    { name: ui.tabs.home, path: `${locale}/` },
    { name: strings.heading, path: `${locale}/parihara/` },
    { name: label, path: `${locale}/parihara/${slug}/` },
  ]);
  const collection = collectionPage({
    name: `${label} — ${strings.heading}`,
    url: absUrl(`${locale}/parihara/${slug}/`),
    items: temples.map((tp) => ({ name: tp.name, path: `${locale}/temples/${tp.id}/` })),
  });

  return (
    <PageChrome locale={locale} active="discover" pathSuffix={`parihara/${slug}/`}>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={collection} />

      <div className="hero">
        <a className="eyebrow" href={`/${locale}/parihara/`}>
          ‹ {strings.heading}
        </a>
        <h1>{label}</h1>
        <p className="muted">
          {strings.intro} {label.toLowerCase()} · {temples.length} {ui.discover.results}
        </p>
      </div>

      <div className="grid">
        {temples.map((tp) => (
          <SavableTempleCard key={tp.id} locale={locale} temple={toCardData(tp)} />
        ))}
      </div>

      <p className="parihara__note" style={{ marginTop: '14px' }}>
        {strings.note}
      </p>

      <p className="muted" style={{ marginTop: '10px' }}>
        <a href={`/${locale}/temples/?parihara=${key}`}>↪ {ui.tabs.discover}</a>
      </p>
    </PageChrome>
  );
}
