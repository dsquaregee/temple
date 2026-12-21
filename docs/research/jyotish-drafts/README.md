# Jyotish rasi temples — staging area for new catalog entries

This directory stages **English-only drafts** of new temple entries before they are
machine-translated into the other eight locales and promoted into the live catalog
under `packages/content/data/temples/`. Staging here (not directly in the catalog)
keeps the deploy branch valid at all times: `validate.mjs` enforces 9-locale parity,
so a temple must land in all nine locales at once.

## Status

The two Rasi (birth-sign) temples first staged here are now **live in the catalog**:

| Temple | District | Rasi | id |
|---|---|---|---|
| Ekambareswarar, Chettikulam (**not** Kanchipuram) | Perambalur | `vrischika` (Scorpio) | `ekambareswarar-chettikulam` |
| Thilakeswarar, Devipattinam | Ramanathapuram | `kumbha` (Aquarius) | `thilakeswarar-devipattinam` |

The third missing Rasi temple — **Rishabha (Taurus)** — was already in the catalog
as `sivayoganathar-tiruviyalur` and was simply tagged. All twelve rasis now have a
direct catalog temple, so `RASI_OFFCATALOG` in `packages/core/src/astro.ts` is empty.

Research notes: `../paadal-petra/`, `../jyotish-temples.md`, and the per-temple notes
under `research_notes/Birth star rasi lagnam temple track/`.

## How to add more temples (e.g. future Natchathiram shrines)

1. Write each temple's complete **English** JSON into `en/<id>.json` here (same schema
   as a catalog temple: all required fields + `rasi`/`nakshatra` tags; omit `audio`
   until a media run narrates it).
2. Dispatch the **Translate temple content** workflow (`.github/workflows/translate.yml`)
   with `ids=<comma-separated>` (defaults point at this dir). It authenticates with the
   `FIREBASE_SERVICE_ACCOUNT` service account, translates only those ids into the 8
   non-English locales, and pushes the complete 9-locale set to the `claude/jyotish-xlate`
   scratch branch (never the deploy branch).
3. Pull those files into the catalog, run `generate` → `validate` → core tests →
   `gen-search-index` → `build:web` → budget → `qa-translations`, bump the service worker,
   and push. Then narrate (`audio.yml`) and render media (`media.yml`) when CC photos allow.

The translations are machine translations (the accepted bootstrap, as for bn/mr/or);
a native-fluent review pass is the post-launch quality enhancement.
