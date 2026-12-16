import type { Metadata } from 'next';
import { LOCALES } from './locales';

// Build a page's Next.js `alternates` (canonical + hreflang) with an `x-default`
// pointing at English — mirrors `alternatesFor` in sitemap.ts so the in-<head>
// hreflang set and the sitemap stay consistent. `pathFor(locale)` returns the
// locale-relative path (trailing slash, matching `trailingSlash: true`).
export function pageAlternates(
  locale: string,
  pathFor: (locale: string) => string,
): { canonical: string; languages: Record<string, string> } {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[l] = pathFor(l);
  languages['x-default'] = pathFor('en');
  return { canonical: pathFor(locale), languages };
}

// Build the `openGraph` + `twitter` share-card metadata for a page. Setting
// `openGraph` on a page replaces the root default wholesale, so any page that
// wants a page-specific title/description in its social preview must also set
// the image here — otherwise the card falls back to the generic site preview.
// Circuit/listing pages have no hero of their own, so they pass a member
// temple's 1200×630 OG image; with none, we fall back to the app icon and a
// small (`summary`) card rather than stretch a 512px square into a large one.
export function shareMeta(opts: {
  title: string;
  description?: string;
  image?: string | null;
  type?: 'website' | 'article';
}): Pick<Metadata, 'openGraph' | 'twitter'> {
  const { title, description, image, type = 'website' } = opts;
  const hasImage = Boolean(image);
  const url = image || '/icon-512.png';
  return {
    openGraph: {
      title,
      description,
      type,
      images: hasImage
        ? [{ url, width: 1200, height: 630, alt: title }]
        : [{ url, width: 512, height: 512, alt: title }],
    },
    twitter: {
      card: hasImage ? 'summary_large_image' : 'summary',
      title,
      description,
      images: [url],
    },
  };
}
