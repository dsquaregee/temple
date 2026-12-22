# 27 Natchathara (nakshatra / birth-star) temples — list, catalog cross-reference, plan

> Companion to `jyotish-temples.md` (which recommended staging this layer last).
> Source of the per-star list: Wikipedia **List of Natchathara temples** (oldid
> 1292604108), which itself carries a *"relies largely or entirely on a single
> source"* banner and has internal inconsistencies (displayed name ≠ linked article
> on several rows). **Every temple must be verified against an independent source
> before authoring** — the compiled web lists contain errors.

## Canonical per-star primary temple (Wikipedia spelling) + catalog status

Status key: ✅ in catalog & tagged (pre-existing) · 🆕 new entry added this program · ⬚ absent (needs full new entry).

| # | Nakshatra | Primary temple (Wikipedia) | Town | Catalog status |
|---|---|---|---|---|
| 1 | Ashwini | Piravi Marundeeswarar | Thiruthuraipoondi | 🆕 `piravi-marundeeswarar-thiruthuraipoondi` (wave 1) |
| 2 | Bharani | Agneeswarar | Nalladai | ⬚ |
| 3 | Krittika | Kathra Sundareswarar | Kanjanagaram | ⬚ |
| 4 | Rohini | Pandava Dhootha Perumal (Vishnu) | Kancheepuram | ✅ `pandavadoothar-thiruppadagam` (Divya Desam; tagged) |
| 5 | Mrigashira | Adhinarayana Perumal (Vishnu) | Enkan | ⬚ |
| 6 | Ardra (Thiruvathirai) | Abhaya Varadeeswarar | Athirampattinam | ⬚ |
| 7 | Punarvasu | Athitheeswarar | Vaniyambadi | ⬚ |
| 8 | Pushya | Akshayapureeswarar | Vilankulam | ⬚ |
| 9 | Ashlesha (Ayilyam) | Karkadeswarar | Tirunthudevankudi | ✅ `karkadeswarar-tirunthudevankudi` |
| 10 | Magha | Mahalingeswarar | Viralipatti (Medai) | 🆕 `mahalingeswarar-thavasimedai` (wave 1) |
| 11 | Purva Phalguni (Pooram) | Arangulanathar | Thiruvarangulam | 🆕 `arangulanathar-thiruvarangulam` (wave 1) |
| 12 | Uttara Phalguni (Uthiram) | Mangalyeswarar | Edayathumangalam | ⬚ |
| 13 | Hasta (Astham) | Krupakupareswarar | Komal | 🆕 `krupakupareswarar-komal` (wave 1) |
| 14 | Chitra | Chitra Ratha Vallabha Perumal (Vishnu) | Kuruvithurai | ⬚ |
| 15 | Swati | Thathreeswarar | Siddharkadu (Chithukadu) | ⬚ |
| 16 | Vishakha | Muthukumaraswami (Murugan) | Panpozhi | ⬚ |
| 17 | Anuradha (Anusam) | Mahalakshmiswarar | Tirunindraiyur | ✅ `mahalakshminathar-tirunindriyur` |
| 18 | Jyeshtha (Kettai) | Varadharaja Perumal (Vishnu) | Pasupathikoil | 🆕 `varadaraja-perumal-pasupathikoil` (wave 1) |
| 19 | Mula (Moolam) | Singeeswarar | Mappedu | ⬚ |
| 20 | Purva Ashadha (Pooradam) | Akashapureeswarar | Kaduveli | ⬚ |
| 21 | Uttara Ashadha (Uthiradam) | Brahma Pureeswarar | Keezhapungudi | ⬚ |
| 22 | Shravana (Thiruvonam) | Prasanna Venkateswara Perumal (Vishnu) | Tiruparkadal | ⬚ |
| 23 | Dhanishta (Avittam) | Brahmagnaana Pureeswarar | Keezha Korukkai | ⬚ |
| 24 | Shatabhisha (Sadhayam) | Agnipureeswarar | Tiruppugalur | ✅ `agneeswarar-tiruppugalur` |
| 25 | Purva Bhadrapada (Poorattathi) | Tiruvaneshwar | Ranganathapuram | ⬚ |
| 26 | Uttara Bhadrapada (Uthirattathi) | Sahasralakshmeeswarar | Theeyathur | ⬚ |
| 27 | Revati | Kailasanathar | Kargudi | ⬚ |

**Progress: 9 of 27 stars now have a direct temple.** Pre-existing in catalog:
ashlesha, anuradha, shatabhisha, and rohini (the Kanchi Divya Desam
`pandavadoothar-thiruppadagam`, which the first town+deity scan missed because the
catalog names it by place). Wave 1 (2026-12-22) added 5 new full 9-locale entries
with narration audio in all 8 narrated locales: ashwini, magha, purva-phalguni,
hasta, jyeshtha — deployed and verified live at SW v72.

**Remaining 18 absent stars** (for waves 2–4, ~6 per wave, verify-first): bharani,
krittika, mrigashira, ardra, punarvasu, pushya, uttara-phalguni, chitra, swati,
vishakha, mula, purva-ashadha, uttara-ashadha, shravana, dhanishta,
purva-bhadrapada, uttara-bhadrapada, revati. Mostly tiny Kaveri-delta village
shrines with thin single-source documentation; 3 are Vishnu (Perumal) temples
(mrigashira, chitra, shravana) and 1 Murugan (vishakha). Each must be verified
against an independent source before authoring, and any that cannot be confirmed
should be left to the planetary bridge rather than invented.

## Plan — verify-first batches of ~6 (owner-approved)

For each absent star: (1) verify name / deity / consort / town / district /
coordinates against a second independent source before authoring; skip any that
cannot be verified. (2) Author full English entry. (3) Translate the batch via
`translate.yml` (TRANSLATE_IDS). (4) Narrate via `audio.yml` + R2 sync. (5) Tag the
nakshatra, integrate, bump SW, deploy.

Wave 1 (most documentable): ashwini (Thiruthuraipoondi Piravi Marundeeswarar),
rohini (Kanchipuram Pandava Dhootha Perumal), purva-phalguni (Thiruvarangulam
Arangulanathar), jyeshtha (Pasupathikoil Varadharaja Perumal), hasta (Komal
Krupakupareshwarar), magha (Viralipatti/Dindigul Mahalingeswarar).
