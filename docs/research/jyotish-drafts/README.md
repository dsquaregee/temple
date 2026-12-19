# Jyotish rasi temples — staged English drafts (awaiting translation)

These are **finished English temple entries** for two Rasi (birth-sign) temples that
are not yet in the live catalog. They are staged here — *not* under
`packages/content/data/temples/en/` — because `validate.mjs` enforces 9-locale
parity: a temple must exist in all nine locales (en, ta, te, kn, ml, hi, bn, mr, or)
or the build fails. The eight non-English locales are produced by machine
translation (`packages/content/scripts/translate-locale.mjs`, Google Cloud
Translation API), and **that API was not reachable in the session that wrote these
drafts** (the egress proxy does not inject Google credentials for
`translation.googleapis.com`), so the locale files could not be generated.

Each draft is complete, structurally valid, and already tagged with its `rasi`:

| Draft file | Temple | District | Rasi |
|---|---|---|---|
| `en/ekambareswarar-chettikulam.json` | Ekambareswarar, Chettikulam (**not** Kanchipuram) | Perambalur | `vrischika` (Scorpio) |
| `en/thilakeswarar-devipattinam.json` | Thilakeswarar, Devipattinam | Ramanathapuram | `kumbha` (Aquarius) |

Facts verified in the subagent research notes under
`research_notes/Birth star rasi lagnam temple track/`
(`temple_ekambareswarar_chettikulam.md`, `temple_thilakeswarar_devipattinam.md`).
Uncertainties (undated foundation, disputed dynasty, village-level coordinates,
aggregator-level zodiac associations) are flagged honestly in the prose.

The third missing Rasi temple — **Rishabha (Taurus)** — was *already* in the
catalog as `sivayoganathar-tiruviyalur` (Tiruvisanallur, a Paadal Petra Sthalam);
it has been tagged `rasi: ["rishabha"]` directly, no draft needed.

## How to finish (when the Translation API is reachable)

From the repo root, in an environment where `gcloud` yields a real Google access
token (or with a `GTRANSLATE_KEY`) and `translation.googleapis.com` is reachable:

```bash
# 1. Move the two English drafts into the live catalog.
mv docs/research/jyotish-drafts/en/ekambareswarar-chettikulam.json \
   docs/research/jyotish-drafts/en/thilakeswarar-devipattinam.json \
   packages/content/data/temples/en/

# 2. Bootstrap the eight non-English locales for ONLY these two temples.
#    translate-locale.mjs rewrites EVERY temple, which would clobber the
#    native-reviewed catalog, so DO NOT run it across all files. Either:
#    (a) run it in a scratch copy of data/ holding only these two en files and
#        copy the two generated files per locale back, or
#    (b) use a scoped wrapper that calls translateTemple() for just these two ids.
#    nativeName stays verbatim (Tamil) across all locales; audio/video are omitted
#    until a media run narrates them.

# 3. Remove vrischika + kumbha from RASI_OFFCATALOG in packages/core/src/astro.ts
#    (they are now real catalog temples, like rishabha already is).

# 4. Regenerate + verify, then deploy:
node packages/content/scripts/generate.mjs
node packages/content/scripts/validate.mjs
pnpm --filter @temple/core test
node packages/content/scripts/gen-search-index.mjs
pnpm --filter web build
node apps/web/scripts/check-budget.mjs   # per-page byte budget
node packages/content/scripts/qa-translations.mjs
# bump VERSION in apps/web/public/sw.js, commit, push.

# 5. Later: narrate the two new temples (audio.yml) and render hero/video
#    (media.yml) if qualifying CC photos exist, then bump the SW again.
```

Until then, both temples remain surfaced honestly on their rasi landing pages via
`RASI_OFFCATALOG` ("traditionally linked to …") and route pilgrims to the ruling
planet's Navagraha temple, so the Kumbha and Vrischika pages are complete without a
fabricated or half-translated entry.
