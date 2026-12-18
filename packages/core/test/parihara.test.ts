import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  PARIHARA_KEYS,
  PARIHARA_LABELS,
  PARIHARA_SLUGS,
  pariharaSlug,
  pariharaKeyForSlug,
} from '../src/parihara.ts';
import { LOCALES } from '../src/types.ts';

test('every locale labels every parihara key', () => {
  for (const locale of LOCALES) {
    const strings = PARIHARA_LABELS[locale];
    assert.ok(strings, `PARIHARA_LABELS missing locale ${locale}`);
    for (const key of PARIHARA_KEYS) {
      const label = strings.purposes[key];
      assert.ok(label && label.trim(), `PARIHARA_LABELS.${locale}.purposes.${key} is empty`);
    }
    // No stray keys beyond the canonical set.
    assert.deepEqual(
      Object.keys(strings.purposes).sort(),
      [...PARIHARA_KEYS].sort(),
      `PARIHARA_LABELS.${locale}.purposes keys differ from PARIHARA_KEYS`,
    );
  }
});

test('PARIHARA_SLUGS is a bijection over PARIHARA_KEYS and round-trips', () => {
  // Every key has a slug.
  assert.deepEqual(Object.keys(PARIHARA_SLUGS).sort(), [...PARIHARA_KEYS].sort());
  const slugs = PARIHARA_KEYS.map((k) => PARIHARA_SLUGS[k]);
  // Slugs are unique and URL-safe.
  assert.equal(new Set(slugs).size, slugs.length, 'parihara slugs must be unique');
  for (const s of slugs) assert.match(s, /^[a-z0-9-]+$/, `slug "${s}" must be URL-safe`);
  // Round-trip both directions.
  for (const key of PARIHARA_KEYS) {
    assert.equal(pariharaKeyForSlug(pariharaSlug(key)), key);
  }
  assert.equal(pariharaKeyForSlug('not-a-slug'), undefined);
});

test('PARIHARA_SEARCH in gen-search-index.mjs covers exactly PARIHARA_KEYS', async () => {
  // The search-index generator must stay node-20-safe, so it inlines the parihara
  // search synonyms instead of importing this TS module. Guard the copies in sync.
  const { PARIHARA_SEARCH } = await import(
    '../../content/scripts/gen-search-index.mjs'
  );
  assert.deepEqual(
    Object.keys(PARIHARA_SEARCH).sort(),
    [...PARIHARA_KEYS].sort(),
    'PARIHARA_SEARCH keys are out of sync with PARIHARA_KEYS',
  );
  // Each entry must carry real search terms (the generic "parihara" catch-all at least).
  for (const key of PARIHARA_KEYS) {
    assert.ok(
      typeof PARIHARA_SEARCH[key] === 'string' && PARIHARA_SEARCH[key].includes('parihara'),
      `PARIHARA_SEARCH.${key} should include the generic "parihara" term`,
    );
  }
});
