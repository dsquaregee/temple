'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@temple/core';

// The minimal card shape the festival grid renders (mirrors the JSON endpoint).
export type FestivalTempleItem = {
  id: string;
  name: string;
  nativeName: string;
  city: string;
  state: string;
};

// The participating-temple grid for a festival page. The page server-renders only
// the first slice (`initial`) so its HTML stays flat as the catalogue grows; when
// a festival has more temples than the slice, the rest are fetched once on mount
// from /festival/<locale>/<key>.json and appended client-side. `initial` is the
// prefix of the full list in the same order, so nothing reorders when it expands.
// Every card is a real <a> link, so the server-rendered slice works without JS and
// is crawlable; the remainder (large festivals only) loads progressively.
export function FestivalTemples({
  locale,
  festivalKey,
  initial,
  total,
}: {
  locale: Locale;
  festivalKey: string;
  initial: FestivalTempleItem[];
  total: number;
}) {
  const [full, setFull] = useState<FestivalTempleItem[] | null>(null);
  useEffect(() => {
    if (total <= initial.length) return; // the page already has them all
    let cancelled = false;
    fetch(`/festival/${locale}/${festivalKey}.json`)
      .then((r) => (r.ok ? (r.json() as Promise<FestivalTempleItem[]>) : null))
      .then((data) => {
        if (data && !cancelled) setFull(data);
      })
      .catch(() => {
        /* transient — the visible slice still links through */
      });
    return () => {
      cancelled = true;
    };
  }, [locale, festivalKey, total, initial.length]);

  const items = full ?? initial;
  return (
    <div className="stops stops--explicit">
      {items.map((tp) => (
        <a key={tp.id} className="card" href={`/${locale}/temples/${tp.id}/`}>
          <h3>{tp.name}</h3>
          <div className="native">{tp.nativeName}</div>
          <div className="meta">
            {tp.city}, {tp.state}
          </div>
        </a>
      ))}
    </div>
  );
}
