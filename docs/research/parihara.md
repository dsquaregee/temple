# Parihara Sthalams — temple ↔ remedy mapping

**What this is.** A *parihara sthalam* is a temple traditionally visited to seek relief
from a specific affliction or *dosha* (a planetary/astrological or ancestral burden). This
file records the mapping added to the catalog as the per-temple `parihara` field, each
association tied to a source.

## Reliability note (read first)

There is **no single authoritative source** for parihara↔temple mappings. It is **devotional
and astrological tradition**, documented mainly on temple, spiritual-tourism and astrology
sites that frequently disagree with one another; the efficacy of a parihara is a matter of
belief, not verifiable fact.

Two tiers exist, and we are explicit about which is which:

1. **Well-documented core** — the **Navagraha Sthalams** (nine temples, each sacred to one
   of the nine *grahas*/planets; HR&CE-administered, consistently documented) and a small
   set of famous, cross-corroborated sthalams (Srikalahasti, Kukke Subramanya,
   Garbarakshambigai, Rameswaram…). High confidence in the *association*.
2. **Broader traditional associations** — the wider parihara lore (Pitru-dosha circuits,
   Sarpa-dosha sthalams, etc.). Documented, but blog-sourced and variable.

Per the owner's decision (2026-12-15), the catalog carries the **broader** set in a
**devotee-direct** voice, **with a visible disclaimer** on every parihara section
(`ui.parihara.note`) making clear these are traditional beliefs. We do **not** import the
large, inconsistent "108 parihara temples" blog lists wholesale; every entry here is tied to
a named source and to a temple already in the catalog.

## Canonical purposes (`PARIHARA_KEYS`, labels in i18n `parihara.purposes`)

Planetary (Navagraha): `graha-surya`, `graha-chandra`, `graha-angaraka`, `graha-budha`,
`graha-guru`, `graha-shukra`, `graha-shani`, `graha-rahu`, `graha-ketu`.
Doshas / purposes: `sarpa-dosha`, `kala-sarpa-dosha`, `pitru-dosha`, `progeny`, `marriage`,
`health`, `longevity`, `curse-relief`.

## Mapping (v1 — 20 temples)

| Temple id | Parihara keys | Basis |
|---|---|---|
| suryanar-koil | graha-surya | Navagraha — Surya Sthalam |
| thingalur-kailasanathar | graha-chandra | Navagraha — Chandra |
| vaitheeswaran-koil | graha-angaraka, health | Navagraha — Angaraka (Mars); "vaidya" = healer, sought for disease |
| thiruvenkadu-swetaranyeswarar | graha-budha, pitru-dosha | Navagraha — Budha; widely named for Pithru Tharpanam |
| alangudi-apatsahayesvarar | graha-guru | Navagraha — Guru (Jupiter) |
| kanjanur-agneeswarar | graha-shukra | Navagraha — Shukra (Venus) |
| thirunallar-dharbaranyeswarar | graha-shani | Navagraha — Shani (Saturn); Sade Sati |
| thirunageswaram-naganathaswamy | graha-rahu, sarpa-dosha | Navagraha — Rahu Sthalam |
| keezhaperumpallam-naganathaswamy | graha-ketu, sarpa-dosha | Navagraha — Ketu Sthalam |
| srikalahasti | graha-rahu, graha-ketu, kala-sarpa-dosha, sarpa-dosha | Rahu-Ketu / Kala Sarpa Dosha Nivarana (temple's own + widely documented) |
| kukke-subramanya | sarpa-dosha, kala-sarpa-dosha | Sarpa Dosha Parihara — Karnataka Tourism lists Ashlesha Bali / Sarpa Samskara |
| mullaivananathar-tirukkarukavur | progeny | Garbarakshambigai — sought for conception & safe pregnancy |
| ramanathaswamy-rameswaram | pitru-dosha | Pithru Tharpanam / ancestral rites (Sethu) |
| vanchinathar-srivanchiyam | pitru-dosha | Srivanchiyam — ancestral-rites sthalam (Yama/Dharma legend) |
| suchindram-thanumalayan | pitru-dosha | Named among Pithru Tharpanam temples (deep south) |
| vijayaraghava-thiruputkuzhi | pitru-dosha | Jatayu's last rites by Rama; listed for Pitru dosham |
| amirthagateswarar-tirukkadaiyur | longevity, marriage | Thirukkadaiyur — Markandeya / Kalasamhara; longevity (Shashtiabdapoorthi) & uniting couples |
| kayarohanaswamy-nagapattinam | sarpa-dosha | Thirunagai — named for sarpa dosham in the 108-Shiva list |
| pampureswarar-tirupampuram | sarpa-dosha | Paampuranathar ("lord of serpents") — sarpa-dosha nivritti sthalam |
| harasaba-vimochana-thirukkandiyur | curse-relief | Hara Saabha Vimochana — the lord who freed Shiva of the Brahmahatya curse; sought for relief from curses/sins |

## Sources

Navagraha planet↔temple: [Wikipedia — Navagraha temples in Tamil Nadu](https://en.wikipedia.org/wiki/Navagraha_temples_in_Tamil_Nadu).
Rahu-Ketu / Kala Sarpa: [Srikalahasti remedies (BoldSky)](https://www.boldsky.com/yoga-spirituality/faith-mysticism/srikalahasti-temple-andhra-pradesh-remedies-to-follow-for-rahu-dosha-removal-142193.html);
[Kukke Subramanya — Karnataka Tourism](https://karnatakatourism.org/tour-item/kukke-subramanya-temple/).
Pitru dosha: [Pithru Tharpanam Temples (TripXL)](https://tripxl.com/blog/pithru-tharpanam-temples-in-tamil-nadu/);
[Thilatharpanapuri / ancestral rites (Hindupad)](https://hindupad.com/thilatharpanapuri-temple/).
Progeny: [Garbharakshambigai Temple (Wikipedia)](https://en.wikipedia.org/wiki/Garbharakshambigai_Temple).
Sarpa / Naga dosha: [tntemplesproject — sarpa dosham nivritti sthalam](https://tntemplesproject.in/tag/sarpa-dosham-nivritti-sthalam/);
[Nagaraja Temple, Nagercoil (Wikipedia)](https://en.wikipedia.org/wiki/Nagaraja_Temple,_Nagercoil).
General dosha lists (traditional, treat as devotional guidance): [108 Shiva parihara temples](https://www.shiridisaibaba.in/2017/01/list-of-108-lord-shiva-temples-to.html);
[hindupanchangam — parigara temples](https://hindupanchangam.in/en/parigara-temples/).

## Known data issue surfaced during this work

`amirthagateswarar-tirukkadaiyur` (in `paadal-petra-sthalams`) and
`amritaghateswarar-thirukkadaiyur` (in `ashta-veerattanam`) are the **same** Thirukkadaiyur
temple (Amritaghateswarar–Abirami) under two ids/transliterations. It legitimately belongs
to both circuits, so it should be **one** entry listing both — not two. Parihara here is
attached to the `paadal-petra-sthalams` id only. **Recommend a follow-up to merge the
duplicate.**
