import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  ASTRO_LABELS,
  GRAHA_KEYS,
  GRAHA_PARIHARA,
  NAKSHATRA_GRAHA,
  NAKSHATRA_KEYS,
  NAKSHATRA_RASI,
  NAKSHATRA_TREE,
  RASI_GRAHA,
  RASI_KEYS,
  isNakshatraKey,
  isRasiKey,
} from '../src/astro.ts';
import { PARIHARA_KEYS } from '../src/parihara.ts';
import { LOCALES } from '../src/types.ts';

test('every locale labels every rasi, nakshatra and graha', () => {
  for (const locale of LOCALES) {
    const s = ASTRO_LABELS[locale];
    assert.ok(s, `ASTRO_LABELS missing locale ${locale}`);
    for (const k of RASI_KEYS) assert.ok(s.rasi[k]?.trim(), `${locale}.rasi.${k} empty`);
    for (const k of NAKSHATRA_KEYS) assert.ok(s.nakshatra[k]?.trim(), `${locale}.nakshatra.${k} empty`);
    for (const k of GRAHA_KEYS) assert.ok(s.graha[k]?.trim(), `${locale}.graha.${k} empty`);
    for (const field of [
      'rasiHeading', 'nakshatraHeading', 'rasiIntro', 'nakshatraIntro', 'note',
      'rulingPlanet', 'planetTemple', 'associated', 'lagnam', 'tree', 'offCatalog',
      'byNakshatra', 'byRasi',
    ] as const) {
      assert.ok(s[field]?.trim(), `${locale}.${field} empty`);
    }
    // No stray name keys beyond the canonical sets.
    assert.deepEqual(Object.keys(s.rasi).sort(), [...RASI_KEYS].sort(), `${locale}.rasi keys`);
    assert.deepEqual(Object.keys(s.nakshatra).sort(), [...NAKSHATRA_KEYS].sort(), `${locale}.nakshatra keys`);
    assert.deepEqual(Object.keys(s.graha).sort(), [...GRAHA_KEYS].sort(), `${locale}.graha keys`);
  }
});

test('rasi/nakshatra keys are unique, URL-safe, and round-trip through guards', () => {
  assert.equal(new Set(RASI_KEYS).size, RASI_KEYS.length);
  assert.equal(new Set(NAKSHATRA_KEYS).size, NAKSHATRA_KEYS.length);
  assert.equal(RASI_KEYS.length, 12);
  assert.equal(NAKSHATRA_KEYS.length, 27);
  for (const k of [...RASI_KEYS, ...NAKSHATRA_KEYS]) assert.match(k, /^[a-z0-9-]+$/, `"${k}" URL-safe`);
  for (const k of RASI_KEYS) assert.ok(isRasiKey(k));
  for (const k of NAKSHATRA_KEYS) assert.ok(isNakshatraKey(k));
  assert.equal(isRasiKey('not-a-sign'), false);
  assert.equal(isNakshatraKey('not-a-star'), false);
});

test('every rasi and nakshatra maps to a graha that routes to a parihara key', () => {
  const pariharaSet = new Set(PARIHARA_KEYS);
  for (const k of RASI_KEYS) {
    const g = RASI_GRAHA[k];
    assert.ok((GRAHA_KEYS as readonly string[]).includes(g), `rasi ${k} → unknown graha ${g}`);
    assert.ok(pariharaSet.has(GRAHA_PARIHARA[g]), `graha ${g} → unknown parihara key`);
    // Rasis never route to the shadow nodes (Rahu/Ketu rule no sign).
    assert.ok(g !== 'rahu' && g !== 'ketu', `rasi ${k} must not route to a node (${g})`);
  }
  for (const k of NAKSHATRA_KEYS) {
    const g = NAKSHATRA_GRAHA[k];
    assert.ok((GRAHA_KEYS as readonly string[]).includes(g), `nakshatra ${k} → unknown graha ${g}`);
    assert.ok(pariharaSet.has(GRAHA_PARIHARA[g]), `graha ${g} → unknown parihara key`);
  }
  // Every graha has a parihara key, and the 9 graha keys are distinct.
  assert.equal(new Set(Object.values(GRAHA_PARIHARA)).size, GRAHA_KEYS.length);
});

test('every nakshatra spans 1–2 valid rasis and has a tree', () => {
  for (const k of NAKSHATRA_KEYS) {
    const signs = NAKSHATRA_RASI[k];
    assert.ok(Array.isArray(signs) && signs.length >= 1 && signs.length <= 2, `${k} rasi span`);
    for (const s of signs) assert.ok(isRasiKey(s), `${k} → unknown rasi ${s}`);
    assert.ok(NAKSHATRA_TREE[k]?.name && NAKSHATRA_TREE[k]?.botanical, `${k} tree`);
  }
});

test('RASI_SEARCH / NAKSHATRA_SEARCH in gen-search-index.mjs cover the keys', async () => {
  const { RASI_SEARCH, NAKSHATRA_SEARCH } = await import(
    '../../content/scripts/gen-search-index.mjs'
  );
  assert.deepEqual(Object.keys(RASI_SEARCH).sort(), [...RASI_KEYS].sort());
  assert.deepEqual(Object.keys(NAKSHATRA_SEARCH).sort(), [...NAKSHATRA_KEYS].sort());
  for (const k of RASI_KEYS) assert.ok(RASI_SEARCH[k].includes('rasi'), `RASI_SEARCH.${k}`);
  for (const k of NAKSHATRA_KEYS) assert.ok(NAKSHATRA_SEARCH[k].includes('nakshatra'), `NAKSHATRA_SEARCH.${k}`);
});
