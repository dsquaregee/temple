import { discoverPageCount } from '@/components/DiscoverListing';
import type { MetadataRoute } from 'next';
import { getCircuits, getFestivalCalendar, getTemples } from '@temple/content';
import { PARIHARA_KEYS, pariharaSlug, RASI_KEYS, NAKSHATRA_KEYS, type PariharaKey } from '@temple/core';
import { LOCALES } from '@/lib/locales';
import { CONTENT_UPDATED, SITE_URL } from '@/lib/site';

// Static export: the sitemap is generated once at build into out/sitemap.xml.
export const dynamic = 'force-static';

function abs(path: string): string {
  return `${SITE_URL}/${path}`;
}

// hreflang alternates for a page that exists in every locale. `pathFor(locale)`
// returns the locale-relative path (trailing slash, matching trailingSlash:true
// and the per-page canonical URLs). x-default points at English.
function alternatesFor(pathFor: (locale: string) => string): {
  languages: Record<string, string>;
} {
  const languages: Record<string, string> = {};
  for (const locale of LOCALES) languages[locale] = abs(pathFor(locale));
  languages['x-default'] = abs(pathFor('en'));
  return { languages };
}

export default function sitemap(): MetadataRoute.Sitemap {
  // A stable content date (not per-build `new Date()`): see CONTENT_UPDATED.
  const lastModified = new Date(CONTENT_UPDATED);
  const entries: MetadataRoute.Sitemap = [];

  // Root language picker — hreflang maps each language to its localized home.
  entries.push({
    url: abs(''),
    lastModified,
    changeFrequency: 'monthly',
    priority: 1,
    alternates: alternatesFor((l) => `${l}/`),
  });

  // Per-locale tab pages.
  const tabs = [
    { suffix: '', changeFrequency: 'weekly' as const, priority: 0.9 },
    { suffix: 'temples/', changeFrequency: 'weekly' as const, priority: 0.7 },
    { suffix: 'yatra/', changeFrequency: 'monthly' as const, priority: 0.7 },
    { suffix: 'festivals/', changeFrequency: 'monthly' as const, priority: 0.7 },
    { suffix: 'parihara/', changeFrequency: 'monthly' as const, priority: 0.6 },
    { suffix: 'rasi/', changeFrequency: 'monthly' as const, priority: 0.6 },
    { suffix: 'natchathiram/', changeFrequency: 'monthly' as const, priority: 0.6 },
    { suffix: 'listen/', changeFrequency: 'monthly' as const, priority: 0.6 },
    // Discover pages 2…N (same count in every locale).
    ...Array.from({ length: discoverPageCount('en') - 1 }, (_, i) => ({
      suffix: `temples/page/${i + 2}/`,
      changeFrequency: 'weekly' as const,
      priority: 0.4,
    })),
  ];
  for (const tab of tabs) {
    const alternates = alternatesFor((l) => `${l}/${tab.suffix}`);
    for (const locale of LOCALES) {
      entries.push({
        url: abs(`${locale}/${tab.suffix}`),
        lastModified,
        changeFrequency: tab.changeFrequency,
        priority: tab.priority,
        alternates,
      });
    }
  }

  // Temple detail pages — the catalog's core content. Ids are locale-stable
  // (schema parity), so the English catalog drives the id list for every locale.
  for (const { id } of getTemples('en')) {
    const alternates = alternatesFor((l) => `${l}/temples/${id}/`);
    for (const locale of LOCALES) {
      entries.push({
        url: abs(`${locale}/temples/${id}/`),
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.8,
        alternates,
      });
    }
  }

  // Circuit (Yatra) detail pages.
  for (const { id } of getCircuits('en')) {
    const alternates = alternatesFor((l) => `${l}/yatra/${id}/`);
    for (const locale of LOCALES) {
      entries.push({
        url: abs(`${locale}/yatra/${id}/`),
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates,
      });
    }
  }

  // Per-festival pages (festival calendar → one page per festival).
  for (const month of getFestivalCalendar('en')) {
    for (const { festival } of month.festivals) {
      const alternates = alternatesFor((l) => `${l}/festivals/${festival.key}/`);
      for (const locale of LOCALES) {
        entries.push({
          url: abs(`${locale}/festivals/${festival.key}/`),
          lastModified,
          changeFrequency: 'monthly',
          priority: 0.6,
          alternates,
        });
      }
    }
  }

  // Parihara (remedy) category landing pages — one per remedy that has temples.
  // The present set is locale-stable (parihara parity), so English drives it.
  const pariharaTemples = getTemples('en');
  const presentRemedies = PARIHARA_KEYS.filter((key: PariharaKey) =>
    pariharaTemples.some((tp) => tp.parihara?.includes(key)),
  );
  for (const key of presentRemedies) {
    const slug = pariharaSlug(key);
    const alternates = alternatesFor((l) => `${l}/parihara/${slug}/`);
    for (const locale of LOCALES) {
      entries.push({
        url: abs(`${locale}/parihara/${slug}/`),
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates,
      });
    }
  }

  // Rasi (moon-sign) landing pages — all 12 signs in every locale.
  for (const sign of RASI_KEYS) {
    const alternates = alternatesFor((l) => `${l}/rasi/${sign}/`);
    for (const locale of LOCALES) {
      entries.push({
        url: abs(`${locale}/rasi/${sign}/`),
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates,
      });
    }
  }

  // Natchathiram (birth-star) landing pages — all 27 stars in every locale.
  for (const star of NAKSHATRA_KEYS) {
    const alternates = alternatesFor((l) => `${l}/natchathiram/${star}/`);
    for (const locale of LOCALES) {
      entries.push({
        url: abs(`${locale}/natchathiram/${star}/`),
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates,
      });
    }
  }

  // Regional sections of large circuits (e.g. Divya Desams → Chola Nadu).
  for (const { id, groups } of getCircuits('en')) {
    for (const g of groups ?? []) {
      const alternates = alternatesFor((l) => `${l}/yatra/${id}/${g.id}/`);
      for (const locale of LOCALES) {
        entries.push({
          url: abs(`${locale}/yatra/${id}/${g.id}/`),
          lastModified,
          changeFrequency: 'monthly',
          priority: 0.6,
          alternates,
        });
      }
    }
  }

  return entries;
}
