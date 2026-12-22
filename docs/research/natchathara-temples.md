# 27 Natchathara (nakshatra / birth-star) temples — list, catalog cross-reference, plan

> Companion to `jyotish-temples.md` (which recommended staging this layer last).
> Source of the per-star list: Wikipedia **List of Natchathara temples** (oldid
> 1292604108), which itself carries a *"relies largely or entirely on a single
> source"* banner and has internal inconsistencies (displayed name ≠ linked article
> on several rows). **Every temple must be verified against an independent source
> before authoring** — the compiled web lists contain errors.

## Canonical per-star primary temple (Wikipedia spelling) + catalog status

Status key: ✅ in catalog & tagged · ⬚ absent (needs full new entry).

| # | Nakshatra | Primary temple (Wikipedia) | Town | Catalog status |
|---|---|---|---|---|
| 1 | Ashwini | Piravi Marundeeswarar | Thiruthuraipoondi | ⬚ |
| 2 | Bharani | Agneeswarar | Nalladai | ⬚ |
| 3 | Krittika | Kathra Sundareswarar | Kanjanagaram | ⬚ |
| 4 | Rohini | Pandava Dhootha Perumal (Vishnu) | Kancheepuram | ⬚ |
| 5 | Mrigashira | Adhinarayana Perumal (Vishnu) | Enkan | ⬚ |
| 6 | Ardra (Thiruvathirai) | Abhaya Varadeeswarar | Athirampattinam | ⬚ |
| 7 | Punarvasu | Athitheeswarar | Vaniyambadi | ⬚ |
| 8 | Pushya | Akshayapureeswarar | Vilankulam | ⬚ |
| 9 | Ashlesha (Ayilyam) | Karkadeswarar | Tirunthudevankudi | ✅ `karkadeswarar-tirunthudevankudi` |
| 10 | Magha | Mahalingeswarar | Viralipatti (Medai) | ⬚ |
| 11 | Purva Phalguni (Pooram) | Arangulanathar | Thiruvarangulam | ⬚ |
| 12 | Uttara Phalguni (Uthiram) | Mangalyeswarar | Edayathumangalam | ⬚ |
| 13 | Hasta (Astham) | Krupakupareshwarar | Komal | ⬚ |
| 14 | Chitra | Chitra Ratha Vallabha Perumal (Vishnu) | Kuruvithurai | ⬚ |
| 15 | Swati | Thathreeswarar | Siddharkadu (Chithukadu) | ⬚ |
| 16 | Vishakha | Muthukumaraswami (Murugan) | Panpozhi | ⬚ |
| 17 | Anuradha (Anusam) | Mahalakshmiswarar | Tirunindraiyur | ✅ `mahalakshminathar-tirunindriyur` |
| 18 | Jyeshtha (Kettai) | Varadharaja Perumal (Vishnu) | Pasupathikoil | ⬚ |
| 19 | Mula (Moolam) | Singeeswarar | Mappedu | ⬚ |
| 20 | Purva Ashadha (Pooradam) | Akashapureeswarar | Kaduveli | ⬚ |
| 21 | Uttara Ashadha (Uthiradam) | Brahma Pureeswarar | Keezhapungudi | ⬚ |
| 22 | Shravana (Thiruvonam) | Prasanna Venkateswara Perumal (Vishnu) | Tiruparkadal | ⬚ |
| 23 | Dhanishta (Avittam) | Brahmagnaana Pureeswarar | Keezha Korukkai | ⬚ |
| 24 | Shatabhisha (Sadhayam) | Agnipureeswarar | Tiruppugalur | ✅ `agneeswarar-tiruppugalur` |
| 25 | Purva Bhadrapada (Poorattathi) | Tiruvaneshwar | Ranganathapuram | ⬚ |
| 26 | Uttara Bhadrapada (Uthirattathi) | Sahasralakshmeeswarar | Theeyathur | ⬚ |
| 27 | Revati | Kailasanathar | Kargudi | ⬚ |

**Catalog cross-reference (scripted match on town + deity across all 526 temples):**
only 3 of 27 are present — ashlesha, anuradha, shatabhisha (all now tagged). The
apparent matches for the others are false positives from generic deity tokens
(many Agneeswarar / Brahmapureeswarar / Kailasanathar / Sundareswarar temples exist
in *different* towns); none is the specific star temple. So **24 are genuinely
absent** and need full new entries (English + 8-locale machine translation + audio),
mostly tiny Kaveri-delta village shrines with thin documentation. 5 are Vishnu
(Perumal) temples, 1 Murugan.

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
