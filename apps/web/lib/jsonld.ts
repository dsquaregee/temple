import { SITE_URL } from './site';

// Absolute URL for a locale-relative path (trailing-slash form, matching the
// site's canonical URLs). JSON-LD should always use absolute URLs.
export function absUrl(path: string): string {
  return `${SITE_URL}/${path}`;
}

export interface Crumb {
  name: string;
  path: string;
}

// A schema.org BreadcrumbList for a page's ancestry (Home ▸ … ▸ current). Helps
// Google render breadcrumb rich results and understand site structure.
export function breadcrumbList(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absUrl(crumb.path),
    })),
  };
}

// A schema.org VideoObject for a temple's narrated Ken Burns video, so the page
// is a valid "watch page" and the video is eligible for Google Video indexing.
// Google requires name, description, thumbnailUrl and uploadDate; contentUrl and
// duration strengthen it. (Search Console flagged all narrated videos as "Video
// isn't on a watch page" — no VideoObject was emitted.)
export function videoObject(opts: {
  name: string;
  description: string;
  thumbnailUrl: string;
  contentUrl: string;
  uploadDate: string;
  durationSec?: number;
}) {
  const s = opts.durationSec;
  const duration =
    s && s > 0 ? `PT${Math.floor(s / 60)}M${Math.round(s % 60)}S` : undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: opts.name,
    description: opts.description,
    thumbnailUrl: [opts.thumbnailUrl],
    contentUrl: opts.contentUrl,
    uploadDate: opts.uploadDate,
    ...(duration ? { duration } : {}),
  };
}

// A CollectionPage whose mainEntity is an ordered ItemList of the entries on a
// listing page (Discover, Yatra). Gives Google the members of each hub page and
// their canonical URLs.
export function collectionPage(opts: {
  name: string;
  url: string;
  items: Crumb[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: opts.name,
    url: opts.url,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: opts.items.length,
      itemListElement: opts.items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: absUrl(item.path),
      })),
    },
  };
}
