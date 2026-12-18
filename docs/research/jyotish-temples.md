# Jyotish (birth-star) temples — research & build notes

> Source of truth for the Rasi / Natchathiram / Navagraha astro track
> (packages/core/src/astro.ts). Compiled 2026-12-18 from a four-thread deep
> research pass + a catalog cross-reference. These are TRADITIONAL,
> devotional associations that vary by source; the app frames them for
> reflection and pilgrimage, not prediction, with a persistent disclaimer.

---

# Build the birth-star track from the planet up

**Yes — build it, but build it in the reverse of the obvious order.** A birth-star feature is a strong, demand-backed, on-brand extension of the existing Pariharam track, and the catalog cross-reference settles the sequencing question decisively: the *planetary* layer — routing a user's **rasi (moon sign)** or **lagnam (ascendant)** through its ruling planet to one of the nine Navagraha temples — needs **near-zero new content**, because all nine Navagraha Sthalams are already in the 524-temple catalog and **eight of nine already carry the exact matching `graha-*` Pariharam tag** (the ninth, Ketu, is tagged too). By contrast the headline-grabbing **27-nakshatra → temple** layer is the expensive, lowest-canonicity tail: ~20+ of its 27 primary temples are absent from the catalog, and they are tiny, data-thin Kaveri-delta village shrines that will fall below the media pipeline's photo ceiling and need per-temple name/deity/coordinate verification. The three traditions also diverge on the one input that governs the whole UX: **nakshatra and rasi need only a birth date** (or a self-selected star), while **lagnam needs the exact birth minute and place** — a split that argues for self-selection and date-only computation, never a demand for birth time. Finally, the competitive landscape makes honesty the product: incumbents assert astrology as fact and fear-sell poojas, so a **reflection-not-prediction, store-nothing, no-upsell** track — consistent with the app's content-only D2 decision and the existing "associations vary by source" Pariharam disclaimer — is both the safe choice and the differentiator. The recommendation is a staged build: ship the planetary layer first on data you already own, then the medium-cost 12-rasi set, and stage the nakshatra-27 content last.

## Planetary routing needs zero new temples; nakshatras need twenty

The decisive finding comes from joining the researchers' three temple lists against the actual content catalog. All nine canonical Navagraha Sthalams exist in the catalog today, and eight already carry the precise matching remedy tag — `suryanar-koil`→`graha-surya`, `thingalur-kailasanathar`→`graha-chandra`, `vaitheeswaran-koil`→`graha-angaraka`, `thiruvenkadu-swetaranyeswarar`→`graha-budha`, `alangudi-apatsahayesvarar`→`graha-guru`, `kanjanur-agneeswarar`→`graha-shukra`, `thirunallar-dharbaranyeswarar`→`graha-shani`, `thirunageswaram-naganathaswamy`→`graha-rahu`, and the Ketu temple `keezhaperumpallam-naganathaswamy`→`graha-ketu` (verified against the repo: `suryanar-koil.json` carries `"circuits": ["navagraha-temples"]` and `"parihara": ["graha-surya"]`). This matters because both the rasi route and the lagnam route reduce to the *same* lookup — **sign → ruling planet → that planet's Navagraha temple** — which the classical Vedic assignment makes stable and uncontested: Mars rules Aries/Scorpio, Venus Taurus/Libra, Mercury Gemini/Virgo, Moon Cancer, Sun Leo, Jupiter Sagittarius/Pisces, Saturn Capricorn/Aquarius ([CafeAstrology sign rulerships](https://cafeastrology.com/articles/sign-rulerships/); [FindYourFate Rasis](https://www.findyourfate.com/indianastro/rasis.htm); [Kanchi Kamakoti Peetham](https://kamakoti.org/kamakoti/details/our%20heritage%206.html)). Because five planets each rule two signs, the twelve signs collapse to just **seven unique Navagraha destinations**, and because Rahu and Ketu own no sign in the classical scheme, a lagnam or rasi route never lands on the two serpent-lord node temples — those are reached only through explicit Rahu/Ketu *dosha*, exactly as the live tradition handles them ([Wikipedia: Navagraha temples in Tamil Nadu](https://en.wikipedia.org/wiki/Navagraha_temples_in_Tamil_Nadu); [Outlook India: Lagna and Lagna Lord](https://www.outlookindia.com/astrology/astro-picks/lagna-and-lagna-lord-in-birth-chart-understanding-their-significance-and-impact)). The entire planetary layer is therefore **pure code over data the app already has** — the same realization the research confirms independently: lagnam "can reuse the same rasi→planet→Navagraha-temple pipeline," and there is honestly *no* distinct codified "lagnam temple" dataset to build, since the ascendant is always remediated through its ruling planet ([AstrologerTripathi: religious remedies for every ascendant](https://astrologertripathi.com/religious-remedies-for-every-ascendant/)).

The nakshatra layer is the opposite story. A single recognizable Tamil "Natchathara temples" list does recur with the **same primary temple for each of the 27 stars** across Wikipedia, kumbabishekam.com and findyourfate.com — but all three descend from one devotional lineage (the "Temples of TamilNadu" site), the Wikipedia article is flagged as single-sourced, and the *secondary* temple per star varies by source, so the agreement is "partly a single-source echo" rather than canonical attestation ([Wikipedia: List of Natchathara temples](https://en.wikipedia.org/wiki/List_of_Natchathara_temples); [kumbabishekam.com](https://kumbabishekam.com/?p=34112); [findyourfate.com](https://www.findyourfate.com/indianastro/nakshatra-temple/nakshatra-temple.htm)). Against the catalog, only one of the 27 primary temples is a confirmed match (Ashlesha/Ayilyam → `karkadeswarar-tirunthudevankudi`, which is also the Karka rasi temple); a handful are uncertain town-matches with mismatched deities that are probably *different* temples in the same town; and the large majority — Ashwini's Piravi Marundeeswarar at Thiruthuraipoondi, Bharani, Krittika, Rohini, Mrigashira and so on — have no confident catalog match. Shipping the full 27-star track would mean **ingesting ~20+ new temples**, most of them small village shrines with little independent documentation, each needing name/deity/coordinate verification against an independent source because the compiled web lists contain internal errors (findyourfate's own page mismatches its headings against its descriptions for several stars). This is the highest-effort, thinnest-media, lowest-canonicity of the three layers, and the honest conclusion is to stage it last — or scope it initially to "**your star's ruling planet → its Navagraha temple**," which needs no new temples at all, since every nakshatra already carries a planetary lord that bridges straight into the layer you built first ([Wikipedia: List of Nakshatras](https://en.wikipedia.org/wiki/List_of_Nakshatras)).

| Layer | New temples needed | Canonicity | Build cost |
|---|---|---|---|
| Navagraha 9 (planet) | 0 (all tagged) | Highest | ~none — data exists |
| Rasi Track A (sign → planet → Navagraha) | 0 | High (classical jyotisha) | Code only |
| Lagnam route (ascendant → lord → Navagraha) | 0 | High (via ruling planet; Rahu/Ketu unreachable) | Code only |
| Rasi Track B (12 per-sign "Rasi Parihara" temples) | 3 of 12 | Medium (devotional convention) | Small content add |
| Nakshatra 27 (per-star) | ~20+ of 27 | Lowest (single devotional lineage) | Large content add, thin media |

## Nakshatra and rasi need only a date; lagnam needs the minute

Keeping the three traditions distinct is both an authenticity requirement and the hinge of the UX, because they draw on different inputs. **Nakshatra (birth star / Tamil *natchathiram*)** and **rasi (moon sign)** are both derived from the Moon's position, so they need **only a birth date** — time matters only to resolve the rare boundary case where a nakshatra straddles a sign edge (each rasi spans exactly 2.25 nakshatras, so 12 signs × 9 padas = 27 × 4 = 108, and a user who knows only their star can still be routed to a unique rasi) ([Wikipedia: Nakshatra](https://en.wikipedia.org/wiki/Nakshatra)). **Lagnam (ascendant / rising sign)** changes roughly every two hours, so it needs the **exact birth time and place**; the Jaimini Atmakaraka/Karakamsa method behind "ishta devata" finders is even more time-sensitive, keying off exact planetary degrees. This date-only-versus-exact-time split is, as the precedent research puts it, "the single biggest UX decision for a birth-star track."

The responsible design that follows is **self-selection first, computation as fallback, exact time only when truly required**. Most Tamil and South Indian users already know their natchathiram from family and birth records, and the nakshatra→temple relationship is a lookup table, not a computation — Wikipedia and the devotional sites already let a user who knows their star jump straight to "their" temple with no chart at all ([Wikipedia: List of Natchathara temples](https://en.wikipedia.org/wiki/List_of_Natchathara_temples)). The app already has the perfect UI precedent: the 9-language onboarding **language picker** (native scripts leading, English gloss below, tap-and-hold audio preview) maps directly onto a **27-star / 12-sign picker**. So the flow is: let the user *pick* their nakshatra or rasi from a native-script picker, offer date-only entry as a computed fallback, and ask for exact birth time and place **only** inside an explicitly-labeled lagnam feature, with a one-line explanation of why. Critically, nakshatra and rasi **degrade gracefully** to date-only, whereas lagnam and ishta-devata cannot — which is the structural reason to make nakshatra/rasi the primary track and treat ishta-devata, if offered at all, as a clearly-hedged advanced add-on rather than a headline answer. The ishta-devata pattern is the one genuinely to avoid replicating as a single verdict: practitioners themselves acknowledge "astrologers differ significantly on the astrological combinations… that point toward one's Isht Devata," and tools legitimately disagree because they use different vargas, ayanamsas and tie-breaks — two users with identical birth data can get a deity your app names and a competitor contradicts ([AstroSage Ishta Devata Calculator](https://www.astrosage.com/ishta-devata-calculator.asp); [Jagannath Hora: Ishta Devata](https://jagannathhora.com/ishta-devata/)).

## Reflection, not prediction: the guardrails that become the product

The competitive landscape is unusually favorable because the incumbents behave badly, and doing the opposite is a differentiator rather than merely a safeguard. Astrology-commerce platforms treat the star→temple link as an upsell funnel: AstroVed's free Janma Nakshatra Finder sits directly above "**Bless My Birth Star through a dedicated Pooja**," "View Rituals," a "3 Months Bronze Membership — FREE" banner and a cart, and frames astrology as settled fact with no on-page disclaimer ([AstroVed Nakshatra Finder](https://www.astroved.com/astropedia/en/freetools/nakshatra-finder)). India-specific investigative coverage documents the predictable failure mode — apps warning of "impending misfortune" to push expensive poojas and gemstones, young "science-minded" users spending lakhs "out of fear, not faith," and one reader account of an astrologer charging ₹8,000 for a "special pooja" promising long life to a relative who died within six months ([Tribune: Finding fault with the stars](https://www.tribuneindia.com/news/musings/finding-fault-with-the-stars); [Moneylife](https://www.moneylife.in/article/in-tamil-media-astrology-spirituality-and-religion-are-hotselling-items/26334.html)). And the privacy exposure is concrete: a Surfshark analysis found half of astrology apps track user data and that **Moonly leaked DOB, exact GPS and emails for ~6 million users**, while the Internet Freedom Foundation found AstroTalk's Android app scanning the phone for **787 named installed apps** (period trackers, therapy, loan, dating, matrimony apps) and uploading matches with the account ID every seven days ([Surfshark: astrology apps privacy](https://surfshark.com/research/chart/astrology-apps-privacy); [Internet Freedom Foundation: AstroTalk](https://internetfreedom.in/astrotalk-checks-your-phone-for-787-other-apps-we-read-the-code-to-find-out-how/)).

The guardrail kit the research converges on inverts all of this, and every element is consistent with decisions the app has already made. First, frame the feature as **reflection and pilgrimage, not prediction** — positioning beside journaling rather than forecasting, as the better-behaved tools do ("a starting point for reflection rather than a verdict") ([Ishvaram disclaimer](https://ishvaram.com/disclaimer/); [Skeptic: Algorithmic Astrology](https://www.skeptic.org.uk/?p=50748)). Second, **label every association as traditional belief**, never "your temple is X" as fact — the exact honest framing the devotional sources themselves volunteer ("performing pariharas is *believed* to cleanse sins"; "associations vary by source and tradition; consult a temple priest or qualified astrologer"), and the very disclaimer the app's existing Pariharam module already renders (`parihara.ts`: "These are TRADITIONAL beliefs — the `note` disclaimer below is shown with every parihara section"). Third, **make no promises and use no fear triggers** — do not tell a user they "have a dosha" that needs fixing; this is structurally easy for a catalog that, per decision D2, sells nothing and only links donations out to each temple's official page, so it never has a monetization incentive to frighten. Fourth, **self-select over extracting birth data**, and compute nakshatra/rasi **on-device, statelessly, storing nothing**, never requesting contacts or location — because competitors mishandle exactly this combination, privacy-by-architecture becomes a marketing point, and birth *date* alone is far less sensitive than the toxic birth-data-plus-GPS-plus-contacts bundle the incumbents assemble. Fifth, **present a ranked/associative set** ("temples traditionally associated with your star / your rasi's lord / the nine planets") rather than a single "your temple" verdict, which is both more honest and a natural fit for the app's circuits-as-first-class-entities model. The one authenticity trap to police is **conflating the systems**: nakshatra-temple (Tamil parihara tradition), rasi/lagnam-lord temples (planetary), ishta-devata (Jaimini) and kuladevata (family lineage) are different traditions with different inputs and different authority — keep each separate and labeled, and never present a kuladevata as if computed from a star.

## A birth-star field that reuses the Pariharam machinery

The build sketch should deliberately parallel the Pariharam implementation, because that infrastructure already exists and the task history confirms its pieces shipped (core facet + card data, search index terms, Discover facet UI + deep link, SEO landing routes index + per-remedy, sitemap wiring). Concretely, the planetary layer reuses almost all of it. **Data model:** add an optional per-temple array field mirroring the existing `parihara: ["graha-surya", …]` shape — e.g. `rasi: ["simha", …]` and `nakshatra: ["uttara-phalguni", …]` keys on the relevant temples — governed by a canonical key list and a slug bijection exactly like `PARIHARA_KEYS` / `PARIHARA_SLUGS` in `packages/core/src/parihara.ts`, kept in sync by `validate.mjs` and guarded by a bijection test. But the heavier insight is that the planetary routing needs **no new temple field at all**: the sign→planet→Navagraha mapping is a pure code table (twelve signs → seven `graha-*` tags) that resolves against the tags already on the nine temples, so Rasi Track A and the lagnam route are a lookup function plus a UI, nothing more. **Labels in 9 locales:** the app already ships text in `bn, en, hi, kn, ml, mr, or, ta, te`, so star/sign/planet display labels (native script leading, as the design system demands for Indic scripts) slot into the same i18n structure the Pariharam labels use. **Discover facet:** add rasi and (later) nakshatra selectors alongside the existing `parihara` facet in `DiscoverFilter` (`discover.ts` already carries `parihara?: PariharaKey | 'all'` and filters on it), reusing the deep-linkable `/temples/?…` query pattern the home search box already GETs to. **Deep links + landing pages:** build SSG landing routes paralleling `/parihara/<slug>/` — a `/rasi/<sign>/` page per moon sign and, when the content lands, `/natchathiram/<star>/` per star — each linking to its associated temple(s) with the persistent "associations vary by tradition" disclaimer, which captures the same long-tail the thin, ad-heavy devotional blogs rank for today but with faster SSG, structured data, and multilingual South-Indian coverage the English-first incumbents lack ([Hindu-blog star temples](https://www.hindu-blog.com/2015/10/avittam-star-temple-in-tamil-nadu.html); [Wikipedia: List of Natchathara temples](https://en.wikipedia.org/wiki/List_of_Natchathara_temples)). Every page inherits the app's existing design rules — audio alternative for long-form text, 48dp targets, no deity imagery in chrome — which the research notes are already aligned with the responsible pattern.

The staged roadmap, ordered by the content-cost table, is therefore: **Stage 1 (code only, ship first)** — the rasi/lagnam → ruling planet → Navagraha temple track on the existing `graha-*` tags, plus "your star's ruling planet" as the no-new-content nakshatra entry point; this is the strong, honest, near-zero-cost core and should surface as a facet, a self-selection picker, and seven-destination route pages. **Stage 2 (small content add)** — the 12 "Rasi (Parihara) Temples" set, where two independent sources agree temple-for-temple (Rameswaram for Aries, Palani for Gemini, Chidambaram for Capricorn, etc.), of which nine of twelve are already in the catalog; adding the three missing shrines (Sivayoginathar/Tiruvisanallur, the *Perambalur* Ekambareswarar — not the famous Kanchipuram one — and Thilakeswarar/Devipattinam) GPS-verified against HR&CE identity completes it, presented as "traditional associations," not doctrine ([FindYourFate Rasi temples](https://www.findyourfate.com/indianastro/rasi-temple/rasi-templehome.html); [ArkayTraveller series](https://arkaytraveller.blogspot.com/2023/02)). **Stage 3 (large content add, stage last or defer)** — the full 27-nakshatra per-star temples, ingested only with per-temple verification and the honest expectation that most will render the placeholder gopuram + audio-only fallback, plus the photogenic **Nakshatra Vriksha** (birth-star tree) angle anchored on the Meenakshi temple's 164-acre rasi–nakshatra–navagraha vanam, a temple already in the catalog ([ecoheritage.cpreec.org: Madurai Rasi Nakshatra Vanam](https://ecoheritage.cpreec.org/?p=4564); [Wikipedia: Nakshatravana](https://en.wikipedia.org/wiki/Nakshatravana)).

## Conclusion

The research reframes what looks like a single "birth-star temples" feature into three layers of sharply different cost and confidence, and the catalog join is what makes the sequencing non-obvious: the astrologically *strongest* and most canonical layer (the planetary Navagraha routing) is also the *cheapest* to build, because the app already tagged those nine temples for the Pariharam track, while the most eye-catching layer (one temple per birth star) is the weakest-sourced and most expensive. The right move is to treat the birth-star track as a thin, honest extension of Pariharam rather than a new content program — ship the planetary routing on existing tags, let users self-select their star or sign without surrendering birth time, and let the data-heavy nakshatra tail follow only as verified content allows.

The deeper strategic point is that the app's prior constraints have quietly pre-positioned it to win this category. The content-only D2 decision removes the monetization incentive that drives every documented abuse; the store-nothing architecture turns the incumbents' privacy failures into a differentiator; the existing Pariharam disclaimer and the multilingual SSG catalog are exactly the honest, fast, South-Indian-language pages the thin astrology blogs cannot match. A respectful, non-transactional nakshatra/rasi→temple catalog sits in a genuine market gap between astrology-commerce funnels and location-only temple finders — and the honesty guardrails are not a tax on that opportunity but the substance of it.

---

## Appendix A — catalog cross-reference (what is / isn't in the 524-catalog)

# Catalog cross-reference — which named temples already exist in the Temple app's 524-temple catalog

This file was produced by the coordinator (not a web researcher): it joins the three
temple lists the researchers compiled against the project's actual content catalog
(`packages/content/data/temples/en/*.json`, 524 temples). This is the decisive input for
the "is a separate track worth building, and how much new content does it need" question.
Method: grep of temple id/name/city tokens; matches below are hand-verified from the grep
output (broad town tokens produced noise that has been filtered out here).

## 1. Navagraha (9 planet temples) — FULLY PRESENT and already planet-tagged ✅
All nine canonical Navagraha Sthalams are in the catalog, and **eight already carry the
exact matching `graha-*` Pariharam tag** (the ninth, Ketu, is also tagged). This is the
single most important finding: the planetary layer needs **zero new content**.

| Planet | Catalog id | Existing `parihara` graha tag |
|---|---|---|
| Sun / Surya | `suryanar-koil` | `graha-surya` ✅ |
| Moon / Chandra | `thingalur-kailasanathar` | `graha-chandra` ✅ |
| Mars / Angaraka | `vaitheeswaran-koil` | `graha-angaraka` ✅ |
| Mercury / Budha | `thiruvenkadu-swetaranyeswarar` | `graha-budha` ✅ |
| Jupiter / Guru | `alangudi-apatsahayesvarar` | `graha-guru` ✅ |
| Venus / Shukra | `kanjanur-agneeswarar` | `graha-shukra` ✅ |
| Saturn / Shani | `thirunallar-dharbaranyeswarar` | `graha-shani` ✅ |
| Rahu | `thirunageswaram-naganathaswamy` | `graha-rahu` ✅ |
| Ketu | `keezhaperumpallam-naganathaswamy` | `graha-ketu` ✅ |

**Implication:** Rasi Track A and the Lagnam route (both = sign → ruling planet → Navagraha
temple) can be built ENTIRELY on top of the existing `graha-*` tags. No new temples, no new
content tagging for the planetary routing. This is a pure-code feature on data we already have.

## 2. Rasi Track B — the "12 Rasi (Parihara) Temples" set — ~9 of 12 present
Confident catalog matches (9):
- Mesha/Aries → **Rameswaram** = `ramanathaswamy-rameswaram` ✅
- Mithuna/Gemini → **Palani** = `palani-murugan` ✅
- Karka/Cancer → **Tirunthudevankudi** = `karkadeswarar-tirunthudevankudi` ✅
- Simha/Leo → **Srivanchiyam** = `vanchinathar-srivanchiyam` ✅
- Kanya/Virgo → **Thirukazhukundram** = `vedagiriswarar-thirukazhukundram` ✅
- Tula/Libra → **Tiruttani** = `thiruttani-murugan` ✅
- Makara/Capricorn → **Chidambaram** = `nataraja-chidambaram` ✅
- Dhanus/Sagittarius → **Mayiladuthurai (Mayuranathar)** = `mayuranathar-mayiladuthurai` ✅
- Meena/Pisces → **Vaitheeswaran Koil (Vaidyanathar)** = `vaitheeswaran-koil` ✅
  (NB: this is the SAME temple as the Mars Navagraha temple — a real overlap, not an error.)

Absent from the catalog (3) — would need new temple content if Track B is shipped in full:
- Vrishabha/Taurus → **Sivayoginathar, Tiruvisanallur** — NOT present. (Catalog's
  `sivayoganathar-tiruviyalur` is a *different* town, Tiruviyalur ≠ Tiruvisanallur.)
- Vrischika/Scorpio → **Ekambareswarar, Chettikulam (Perambalur)** — NOT present. (Do NOT
  substitute the famous Kanchipuram Ekambareswarar; the rasi one is the small Perambalur shrine.)
- Kumbha/Aquarius → **Thilakeswarar, Devipattinam** — NOT present.

## 3. Nakshatra 27 "Natchathara temples" (primary temple per star) — MOSTLY ABSENT ⚠️
This is the genuinely new, data-heavy, lower-canonicity layer. The 27 primary temples are
largely tiny Kaveri-delta *village* temples with little independent documentation. Against
the catalog:
- **Confirmed present:** Ashlesha/Ayilyam → Karkadeswarar, Tirunthudevankudi =
  `karkadeswarar-tirunthudevankudi` ✅ (same temple as the Karka rasi temple).
- **Likely present (name/town match, deity spelling differs — verify):** Anuradha/Anusam →
  Thiruninriyur = `mahalakshminathar-tirunindriyur` (research names it Mahalakshmiswarar/
  Lakshmipureeswarar; catalog deity Mahalakshminathar — plausibly the same shrine).
- **Possible/uncertain (town matches but deity differs — likely a DIFFERENT temple in the
  same town, treat as NOT a usable match without verification):** Revati → Karukudi
  (`sargunalingeswarar-karukudi` vs research's Kailasanathar); Shatabhisha → Tiruppugalur
  (`agneeswarar-tiruppugalur` vs research's Agnipureeswarar); Dhanishta → Korukkai
  (`veerateeswarar-korukkai` vs research's Brahmagnaana Pureeswarar).
- **Absent:** the large majority — e.g. Ashwini's Piravi Marundeeswarar at Thiruthuraipoondi
  is NOT in the catalog (the catalog's `marundeeswarar-thiruvanmiyur` is the unrelated
  Chennai/Thiruvanmiyur temple). Bharani, Krittika, Rohini, Mrigashira, Ardra, Punarvasu,
  Pushya, Magha, both Phalgunis, Hasta, Chitra, Swati, Vishakha, Jyeshtha (Pasupathikoil —
  catalog's `alanthurainathar-tiruppullamangai` is a mismatch), Mula, both Ashadhas, Shravana,
  Purva/Uttara Bhadrapada — none have a confident catalog match.

**Implication:** shipping the full 27-nakshatra→temple track would require **ingesting ~20+
new temples**, most of them small, poorly-documented village shrines that will almost
certainly fall below the media pipeline's CC-photo ceiling (placeholder hero + audio-only),
and whose name/deity/coordinate data needs per-temple verification (the compiled web lists
contain internal errors). High effort, thin media, lowest canonicity of the three layers.

## 4. Net engineering reality (feeds the recommendation)
| Layer | New temples needed | Canonicity | Build cost |
|---|---|---|---|
| Navagraha 9 (planet) | 0 (all tagged) | Highest | ~none (data exists) |
| Rasi Track A (sign→planet→Navagraha) | 0 | High (classical) | Code only |
| Lagnam route (asc→lord→Navagraha) | 0 | High (but "via ruling planet" only; Rahu/Ketu unreachable) | Code only |
| Rasi Track B (12 per-sign) | 3 of 12 | Medium (devotional convention) | Small content add |
| Nakshatra 27 (per-star) | ~20+ of 27 | Lowest (single devotional lineage) | Large content add, thin media |

The strong, honest, near-zero-content-cost core of this feature is the **rasi/lagnam →
ruling planet → Navagraha temple** track built on the existing `graha-*` tags. The
nakshatra-27 track is the expensive, lowest-confidence tail and should be staged later (or
scoped to "your star's ruling planet → its Navagraha temple," which needs no new temples),
not built first.
