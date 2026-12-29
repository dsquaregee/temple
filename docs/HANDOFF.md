# HANDOFF — continuing this work in a new session

**Read this first if you're picking up a shared conversation or a fresh cloud session.**
A cloud container is ephemeral: it starts with a clean checkout and no prior chat context,
so everything needed to continue lives here and in the two Paadal Petra docs, not in the
conversation. Last updated: 2026-12-29 (v165, catalog at **828 temples × 10 locales, 77 circuits**).

## Latest circuits — 74th–77th (2026-12-29, all text-only per the audio pause)

Shipped end-to-end (research → author → 9-locale translate → validate → deploy → verify live),
each with the clean-gate build, QA 0 errors, zh zero-CJK clean, and an SW bump. **No audio/video**
(audio paused — see §2 below); each new temple renders the placeholder hero + "coming soon" Listen
fallback. Candidate-theme gaps were coverage-checked first to avoid duplicating existing circuits.

- **74th · Hemadpanti Temples** (SW v162) — Deccan black-basalt Yadava-era temples. 3 new
  (gondeshwar-sinnar, daitya-sudan-lonar, markanda-chamorshi) + gathered aundha-nagnath,
  kopeshwar-khidrapur, ekaveera-mahur.
- **75th · Maru-Gurjara Temples** (SW v163) — ornate Solanki/Western-Indian style. 3 new
  (rudra-mahalaya-siddhpur, kiradu-temples-barmer, sachiya-mata-osian) + gathered
  modhera-sun-temple, somnath-prabhas-patan.
- **76th · Dashavatara Temples** (SW v164) — one temple per avatar of Vishnu. 4 new for the rare
  avatars (vedanarayana-nagalapuram/Matsya, srikurmam-kurmanatha/Kurma, parashurama-chiplun,
  kalki-mandir-jaipur) + gathered Varaha/Narasimha/Vamana/Rama/Krishna/Buddha. Balarama-vs-Buddha
  tradition noted in the circuit text.
- **77th · Dasha Mahavidya Temples** (SW v165) — the ten Wisdom Goddesses. 2 new
  (pitambara-peeth-datia/Bagalamukhi+Dhumavati, bagalamukhi-nalkheda) + gathered Kali-Dakshineswar,
  Tara-Tarapith, Tripura-Sundari-Udaipur, Chhinnamasta-Rajrappa, and Kamakhya (seat of all ten).
  Only forms with genuinely documented temples got one; Bhuvaneshwari/Bhairavi/Matangi/Kamala are
  framed as enshrined within the Goddess-seats, not invented. Datia 1962-war story omitted.

**Next:** 78th circuit per /goal, text-only, after coverage-checking a candidate theme. Many
dynastic/deity/thematic sets are now covered — check `ls packages/content/data/circuits/en/` first.

## ⚠️ READ FIRST — deploy fix + cost constraint (2026-12-29)

**1. Cloudflare build was OOM-ing — FIXED.** For ~2h, every Cloudflare Workers Build failed
(production frozen at `2303aacf`; en pages live, all non-en + new circuits 404). Root cause,
read from the Cloudflare build log via the account's API: **`next build` hit Node's default
~2 GB heap** and died — `FATAL ERROR: Ineffective mark-compacts near heap limit ... JavaScript
heap out of memory` — once the catalog grew past that ceiling. GitHub CI passed throughout
because its runners give Node a bigger default heap. **Fix (commit `c7cedd8e`):**
`apps/web/package.json` build script is now `NODE_OPTIONS=--max-old-space-size=4096 next build`.
First build after the fix went green; circuits 72+73 (all 10 locales, audio, media) deployed.
**If builds OOM again as the catalog grows, bump 4096 → 6144 (then 8192; the build container is
~8 GB).** A **Cloudflare API read token** is saved on this environment for `api.cloudflare.com`
— pull any build log with `curl -s "https://api.cloudflare.com/client/v4/accounts/39bb77fc2b641956240e900667916cfa/builds/builds/<build_uuid>/logs"`
(the `<build_uuid>` comes from the "Workers Builds: temple" check-run's `details_url`, or the
build-by-id endpoint). The proxy injects the token — don't add an Authorization header.

**2. 🔇 AUDIO GENERATION IS PAUSED (owner cost directive, 2026-12-29).** The December Google
Cloud bill hit **$200**, driven by the premium **Chirp 3 HD English TTS** re-narrating across
many circuits × 8 locales. **Do NOT dispatch `audio.yml` for new circuits.** New temples ship
**text-only** — omit the `audio`/`video` fields and the Listen player shows its "coming soon"
fallback (same as Odia/Chinese). The existing 816 temples stay fully narrated on R2 (already
paid for). Everything else — authoring, translation, hero photos, deploy — continues. (Media
video needs audio, so new temples get at most a static hero, no narrated video, until audio
resumes.) Resume audio only on explicit owner say-so.

**3. `/sw.js` edge-cache** previously stuck at v150 is now serving v161 (cleared with this
deploy). Latent risk remains: root files carry `s-maxage=86400`, so a future SW bump can take
up to 24h to reach returning visitors — a bypass Cache Rule for `/sw.js` + `/manifest.webmanifest`
would remove that lag but isn't blocking.

## Latest: 73rd circuit — Chausath Yogini Temples (2026-12-29, SW v160→v161)

A **thematic/architectural** circuit for the rare **Yogini shrines** — the circular (and one
rectangular) hypaethral temples **open to the sky**, ringed with the sixty-four Yogini goddesses of
the tantric Shakta tradition. Only a handful survive (9th–12th c.). **4 new entries** in all 10
locales (incl. zh): **chausath-yogini-khajuraho** (the oldest Khajuraho temple, granite, rectangular,
late-9th-c. early Chandela), **chausath-yogini-ranipur-jharial** (Odisha, Balangir; the first Yogini
temple recorded, by J. Campbell 1853), **chausath-yogini-bhedaghat** (Golaki Math near Jabalpur; the
exceptional **81**-yogini enclosure above the Narmada, central Gauri-Shankar shrine), **chausath-
yogini-mitaoli** (Ekattarso Mahadeva, Morena; the dramatic hilltop circle of 64 cells). Circuit
`chausath-yogini-temples` = **5 stops**, Devanagari nativeName, **gathering the existing
`chausath-yogini-hirapur`** (cross-linked across 10 locales; it stays in `sacred-temples-of-odisha`
too). Catalog now **816 temples × 10 locales, 73 circuits**. zh pre-checked clean; one bn field
(Mitaoli `location.city`) hand-fixed after translate. QA 0 errors; 856 tests pass; budget OK.
**Research guardrails:** the popular "Mitaoli inspired India's Parliament House" claim stated as
**unverified** (architects' records don't mention it); debated datings hedged; the Yogini cult
presented reverently/historically (no sensationalizing the tantric/esoteric aspect); town/village
coords. **Media:** narration audio in all 8 narrated locales (all 200 on R2). Real hero+Ken-Burns
video for **1 of 4** — **chausath-yogini-bhedaghat** (credit Archies2804 / Wikimedia CC BY-SA 4.0,
verified 200 on R2 after the post-media R2 sync); the other 3 hit the external photo ceiling →
placeholder gopuram SVG + audio-only player. SW → **v161**. Commits: en d6445673, translations+SW
d31f31cf, audio e9d1935d, media 0176fa51.

### ⚠️ Cloudflare build-cancellation pattern (IMPORTANT, observed this session)
Across circuits 72–73, **non-en pages took 40+ min and sometimes still showed 404** while en was
live. Root cause is almost certainly that **each push during a circuit's pipeline (en commit →
translation merge → audio merge → media merge, 4+ pushes) cancels Cloudflare's in-flight build and
requeues it.** If the pipeline's pushes land faster (~10–15 min apart) than a build completes
(~20–30 min), the build may **never finish** until there is a quiet window with no pushes. The en
pages that *are* live come from an earlier, smaller already-completed build. **Mitigation for the
next session: after the final content push of a circuit (media merge + R2 sync done), STOP pushing
and let Cloudflare settle ~30 min before verifying non-en.** The serving deployment stays healthy
throughout (older circuits' non-en keep serving 200), so this is a propagation-latency issue, not
data loss. This compounds the standing `/sw.js` edge-cache issue below.

## Earlier: 72nd circuit — Western Chalukya Temples (2026-12-29, SW v159→v160)

A **dynastic/architectural** circuit for the **Kalyani (Western) Chalukyas** — the jewel-carved
soapstone temples (10th–12th c.) that bridge Badami and the Hoysalas — **distinct from the existing
Early/Badami Chalukya circuit** (`badami-chalukya-monuments`, which is Aihole/Badami/Pattadakal). **8 new
entries** in all 10 locales (incl. zh), all authored fresh (none existed): **itagi-mahadeva** (the
"Emperor among Temples"/Devalaya Chakravarti, 1112 CE), **lakkundi-kasivisvesvara** (double shrine),
**gadag-trikuteshwara** (three lingas + famed Saraswati shrine), **dambal-doddabasappa** (unique
24-point stellate plan), **hangal-tarakeshwara** ("lotus of Hangal" octagonal ceiling),
**haveri-siddhesvara**, **balligavi-kedareshwara** (old Malnad seat of learning), **kuruvatti-
mallikarjuna** (madanika bracket-figures). Circuit `western-chalukya-temples` = **8 stops**, Kannada
nativeName. Catalog now **812 temples × 10 locales, 72 circuits**. zh pre-checked clean. Research
guardrails: debated datings hedged (Lakkundi c.1020–30 over the 1087 AI-encyclopedia outlier;
Tarakeshwara 11th–12th c.); under-sourced Kuruvatti details kept to the safely-known; town/village
coords. **Narration audio** done for the 8 new × 8 voiced locales; **media** per the external CC-photo
ceiling (these famous ASI monuments may yield real hero/video — check the media-run result).
**Build note:** always `rm -rf apps/web/.next apps/web/out` before the gate build — an OOM can otherwise
leave Next serving a stale `out/` (symptom: `trim-rsc removed 0 files`). Healthy run trims ~9900.
**⚠️ STANDING DEPLOYMENT ISSUE (unresolved, needs owner's Cloudflare access):** `/sw.js` and
`/manifest.webmanifest` are served from Cloudflare's edge cache (`cf-cache-status: HIT` despite their
`no-store` header), pinned at **v150** — so SW `VERSION` bumps (v151→v160) are NOT reaching returning
visitors, defeating the cache-purge mechanism. Page *content* deploys & propagates fine (new visitors
unaffected). **Fix:** add a Cloudflare Cache Rule to *bypass cache* for `/sw.js` + `/manifest.webmanifest`,
or purge those paths once. Also note: production serves locale-prefixed (`/en/…`, `/ta/…`); the bare
`/yatra/…` and `/temples/…` paths 404 by design — verify at `/<loc>/…`.
**Other dedupe candidates spotted (not yet done):** `mahadeva-tambdi-surla` vs `tambdi-surla-mahadeva`
(both Tambdi Surla Kadamba, Goa) look like a duplicate pair — check circuits/media before merging.

## 71st circuit — Sacred Temples of Karnataka (2026-12-29, SW v158→v159)

A **living-pilgrimage state sampler** (deliberately distinct from the existing Hampi/Badami/
Hoysala dynastic circuits), spanning Karnataka's coast, Malnad, Mysore country and north. **3 new
entries** in all 10 locales (incl. zh): **saundatti-yellamma** (the great Renuka/Yellamma hill
pilgrimage near Belagavi — the historical devadasi custom noted neutrally as a since-reformed social
practice), **banavasi-madhukeshwara** (the Kadamba-age honey-linga Shiva temple at Karnataka's first
capital), **idagunji-mahaganapati** (the ancient standing two-armed coastal Ganesha). Circuit
`sacred-temples-of-karnataka` = **14 stops** gathering Gokarna, Idagunji, Murudeshwara, Kollur, Udupi,
Kukke, Dharmasthala, Sringeri, Horanadu, Banavasi, Saundatti, Chamundeshwari, plus the adopted orphans
**Nanjangud Srikanteshwara** and **Melukote Cheluvanarayana**. Kannada nativeName.
**Data hygiene (same deploy):** deduped **3 duplicate temple pairs** — `gokarna-mahabaleshwar`→
`gokarna-mahabaleshwara`, `murudeshwar`→`murudeshwar-shiva`, `pandharpur-vitthal`→`pandharpur-vithoba`
— migrating each removed entry's circuit membership (celebrated-shiva-temples ×2, celebrated-krishna-
temples) to the kept canonical id and removing the orphan hero SVGs, across all 10 locales. Catalog
went 804→801 (dedupe) → **804 temples × 10 locales, 71 circuits** (+3 new). zh pre-checked clean.
Research guardrails: debated Kadamba/Idagunji datings hedged; Saundatti devadasi history handled with
one neutral reformed-practice sentence; town/hill-level coords. **Narration audio** done for the 3 new
× 8 voiced locales; **media** reached the external CC-photo ceiling (placeholder + audio player).
**NOTE on build gate:** an OOM mid-build can leave Next serving a stale `out/` (symptom: `trim-rsc
removed 0 files`, new pages missing) — if so, `rm -rf apps/web/.next apps/web/out` and rebuild clean
(healthy run trims ~9800 and emits locale-prefixed `out/<loc>/yatra/...` + `out/<loc>/temples/...`).

## 70th circuit — Pallava Temples and Monuments (2026-12-28, SW v157→v158)

A **dynastic/architectural** circuit (alongside the existing Chalukya/Hoysala/Kakatiya/Vijayanagara
ones) tracing the **birth of Dravidian architecture** under the Pallavas, 7th–8th c. **3 new entries**
in all 10 locales (incl. zh): **mandagapattu-trimurti** (Mahendravarman I's first rock-cut cave — the
famed "no brick/timber/metal/mortar" Grantha inscription, the Lakshitayatana Trimurti shrine),
**pancha-rathas-mahabalipuram** (UNESCO monolithic rathas), **panamalai-talagirisvara** (Rajasimha's
structural Shiva temple with rare early Pallava murals). Circuit `pallava-temples-and-monuments` =
**8 stops** in a chronological arc (cave → monolith → structural stone → Kanchi → Panamalai), **adopting
the orphan UNESCO `shore-temple-mahabalipuram`** (it had empty circuits + already real hero/video media)
and cross-linking Kanchi Kailasanathar, Vaikunta Perumal, Thirukkadalmallai, Thirukazhukundram across all
10 locales. Catalog now **804 temples × 10 locales, 70 circuits**. Tamil nativeName. Research guardrails:
debated Pallava datings/attributions hedged (Narasimhavarman I vs II; Mandagapattu's "first cave" claim);
**Mamallapuram framed as ASI heritage monuments** (visiting hours, "no ritual dress code") per the Shore
Temple precedent, not active-worship temples; town-level coords. zh romanization pre-checked clean.
**Narration audio** done for the 3 new × 8 voiced locales; **media**: the famous UNESCO monuments may
yield real hero/video (unlike recent circuits — check the media-run result).

## 69th circuit — Sacred Temples of Andhra Pradesh (2026-12-28, SW v156→v157)

Completes the "Sacred Temples of <state>" series for the two Telugu states (Telangana was v156).
**3 new temples** in all 10 locales (incl. zh): **mantralayam-raghavendra** (the Madhva saint
Raghavendra Swamy's Brindavana on the Tungabhadra), **yaganti-uma-maheswara** (a rare single-stone
Uma Maheswara, Vijayanagara, Agastya/growing-Nandi legends), **mahanandi-mahanandiswara** (chief of
the Nava Nandis, famed perennial springs). Circuit `sacred-temples-of-andhra-pradesh` = **12 stops**
(coastal N → Rayalaseema), cross-linking **9 iconic existing** temples across all 10 locales
(venkateswara-tirumala, srisailam-mallikarjuna, simhachalam-narasimha, kanaka-durga-vijayawada,
srikalahasti, annavaram-satyanarayana [adopted from orphan — it had empty circuits], lepakshi-veerabhadra,
arasavalli-suryanarayana, draksharama-bhimeswara). Catalog now **801 temples × 10 locales, 69 circuits**.
Telugu nativeName (state-circuit convention). Research guardrails: Vijayanagara/Chalukya datings and
saint-shrine miracle lore hedged as tradition; town-level coords; Mantralayam framed respectfully as a
living guru's Brindavana. zh romanization pre-checked clean this time (lesson applied from v156).
**Narration audio** done for the 3 new × 8 voiced locales; **media** at the honest placeholder ceiling.
**State-series status: the main "Sacred Temples of <state>" gaps are now filled.** Candidate next picks:
a deity circuit not yet done (e.g. Bhairava is too sparse — only ~2 primary temples; consider Vitthal/
Panduranga–Varkari, or a thematic one like the Jyotirlinga-adjacent or Char Dham-adjacent sets), or
architectural/dynastic circuits (e.g. Western Chalukya, Pallava, Vijayanagara-beyond-Hampi).

## 68th circuit — Sacred Temples of Telangana (2026-12-28, SW v155→v156)

A **state sampler** filling the Telangana gap in the established "Sacred Temples of <state>"
series. **3 new temples** in all 10 locales (incl. zh): **vemulawada-rajarajeswara** (the
Dakshina Kashi; Vemulawada Chalukya tradition), **komuravelli-mallanna** (folk Mallanna of the
hill, Oggu Katha ballad tradition), **keesaragutta-ramalingeswara** (Swayambhu lingam near
Hyderabad). Circuit `sacred-temples-of-telangana` = **12 stops** (N→S), cross-linking **9 iconic
existing** temples across all 10 locales (gnana-saraswati-basar, kondagattu-anjaneya,
kaleshwara-mukteswara-kaleshwaram, ramappa-palampet [UNESCO], thousand-pillar-warangal,
chilkur-balaji, yadadri-lakshmi-narasimha, bhadrachalam-rama, jogulamba-alampur). Catalog now
**798 temples × 10 locales, 68 circuits**. nativeName uses Telugu script (state-circuit convention:
state's own language). Research guardrails: oral/folk and dynastic datings hedged as tradition
(Vemulawada Chalukya, Komuravelli ~500 yr, Keesaragutta Vishnukundin); town-level coords; Komuravelli
folk worship kept respectful/editorial. **QA note:** the 3 zh temples needed a manual pass — the
machine zh left `name`/`deity` heavily romanized and one `location.city` fully untranslated (the
qa-translations ERROR trips on any checked field ≥15 chars with zero target-script chars, and the
zh aggregate ratio was borderline at ~80%); fixed by setting clean Chinese name/deity/city and
stripping redundant `（Latin）` glosses → QA 0 errors. **Narration audio** done for the 3 new × 8
voiced locales; **media** at the honest placeholder ceiling (no qualifying CC photo for the 3).
Remaining clean "Sacred Temples of <state>" gap: **Andhra Pradesh** (38 temples already in catalog,
no state circuit yet) — a natural next pick.

## 67th circuit — Celebrated Saraswati Temples + dedupe (2026-12-28, SW v154→v155)

Great shrines of **Saraswati, the goddess of learning** — completing the **Tridevi** alongside the
existing Lakshmi and Durga circuits. **3 new temples** in all 10 locales (incl. zh):
**koothanur-saraswati** (Tiruvarur, TN — the rare standalone Saraswati temple of the Tamil land,
Chola-era tradition), **panachikkad-saraswati** (Kottayam, Kerala — the Dakshina Mookambika),
**wargal-saraswati** (Siddipet, Telangana — a modern 1992 hill shrine, Vidya Saraswati + Shani).
Circuit `celebrated-saraswati-temples` = **8 stops** (N→S), cross-linking **5 existing** Sharada/
Saraswati anchors (sharada-peeth-kashmir, maihar-sharda, gnana-saraswati-basar, sringeri-sharada,
kollur-mookambika). **Also deduped two temples** surfaced during research: removed `mookambika-kollur`
(dup of `kollur-mookambika` — migrated the celebrated-devi-temples stop) and `basara-saraswati`
(orphan dup of `gnana-saraswati-basar`), across all 10 locales + their stale hero SVGs. Net catalog
**795 temples × 10 locales, 67 circuits** (794 −2 dedupe +3 new). Research guardrails: Koothanur/
Panachikkad antiquity hedged as tradition; Wargal kept honest as a modern foundation; town-level coords.
Circuit translated via the `circuit_ids` path. **Narration audio** done for the 3 new × 8 voiced
locales; **media** at the honest placeholder ceiling (no qualifying CC photo for the 3). The earlier
`or/listen` budget risk is **resolved** (v154 lazy-loaded the Listen `upcoming` list; largest HTML page
now ~537 KB / 600 KB).

## 66th circuit — Celebrated Murugan Temples (2026-12-28, SW v151→v153)

Great Murugan/Subramanya shrines **beyond the six abodes (Arupadai Veedu, already a circuit)**.
**8 new temples** in all 10 locales (incl. zh): **vadapalani-murugan** (Chennai — modern, late-19th/
early-20th c.), **marudamalai-murugan** (Coimbatore hill), **kundrakudi-murugan** (Sivaganga, 8th-c.
Pandya rock-cut caves), **vayalur-murugan** (Trichy, Chola, Arunagirinathar/Tiruppugazh), **thiruporur-murugan**
(Chengalpattu, the "aerial victory"), **sikkal-singaravelar** (Nagapattinam, the Vel-receiving),
**kataragama-murugan** (Sri Lanka — coord town-level, kept strictly devotional), **ratnagiri-murugan**
(near Vellore, ~14th c.). Circuit `celebrated-murugan-temples` = **9 stops** (Karnataka → TN → Sri Lanka),
cross-linking the existing **kukke-subramanya** anchor. Catalog now **794 temples × 10 locales, 66
circuits**. Research guardrails: modern/medieval layers kept honest (Vadapalani, Ratnagiri); contested
dates hedged (Marudamalai origin, Thiruporur rebuild, Kataragama founding); Kataragama coord town-level.
Circuit translated via the **`circuit_ids`** path (first real use of the Shiva-session tooling).
**Narration audio** done for all 8 × 8 voiced locales; **media** all at the honest placeholder ceiling
(no qualifying CC/PD ≥2MP landscape photo for any of the 8 — self-heals as CC images appear).

> ⚠️ **Budget watch:** the largest HTML page (`or/listen`) is at **573.6 KB / 600 KB (96%)** and climbs
> with every circuit. A few more circuits will cross the 600 KB budget and fail the gate. Fix before
> then — e.g. paginate/trim the Listen per-locale payload further, or raise the budget deliberately.

## 65th circuit — Celebrated Shiva Temples of India (2026-12-28, SW v149→v151)

Great Shiva temples **beyond the twelve Jyotirlingas**. **8 new temples** authored and translated
into all 10 locales (incl. zh): **lingaraj-bhubaneswar** (Odisha, Kalinga), **gokarna-mahabaleshwar**
(Karnataka, Atmalinga), **murudeshwar** (Karnataka), **kotilingeshwara-kolar** (Karnataka, modern 1980),
**kopeshwar-khidrapur** (Maharashtra, Shilahara), **ambarnath-shiva** (Maharashtra, 1060 CE Bhumija),
**tambdi-surla-mahadeva** (Goa's oldest), **koteshwar-mahadev-kutch** (Gujarat). Circuit
`celebrated-shiva-temples` = **13 stops** (N→S), cross-linking 5 existing anchors (amarnath-cave,
baijnath-himachal, eklingji-udaipur, lepakshi-veerabhadra, brihadeeswarar). Catalog now **786 temples ×
10 locales, 65 circuits**. Research guardrails: modern layers kept distinct from ancient shrines
(Murudeshwar statue/gopura, Kotilingeshwara 1980, Koteshwar 1820), contested dates hedged (Lingaraja
founder, Gokarna 4th-c.), honest town-level coord for Koteshwar. **Narration audio** done for all 8 ×
8 voiced locales (en,ta,te,kn,ml,hi,bn,mr); zh/or stay text-only. **Media**: all 8 render the honest
placeholder — the photo audit found **no qualifying CC/PD ≥2MP landscape photo** for any of them (the
external ceiling, not a miss); they gain hero/video automatically as CC images appear.

**New reusable tooling**: `translate.yml` gained a **`circuit_ids` input** (→ `TRANSLATE_CIRCUIT_IDS`
in `translate-locale.mjs`) so a single circuit bootstraps into all non-English locales without
retranslating the catalogue. Backward compatible: temple-only runs still skip circuits; empty-both
still does the full catalogue. Use it for every future circuit (dispatch with `ids=""` +
`circuit_ids=<id>`).

## Chinese (Mandarin, Simplified) added as a 10th locale (2026-12-28, SW v148→v149)

Owner request — significant traffic from China — so **`zh` (Mandarin, Simplified) is now a 10th
locale**. **LOCALES is now `['en','ta','te','kn','ml','hi','bn','mr','or','zh']`** (`packages/core/src/types.ts`).
All **778 temples + 64 circuits** machine-translated to zh via **`translate.yml` run with empty `ids`
(new full-catalogue bootstrap mode)** — Google Cloud Translation, with a `zh→zh-CN` code map in
`translate-locale.mjs`. 18 proper-noun-only fields Google left romanized (temple names, traditions,
cities, dynasties, 3 circuit names) were given proper Chinese renderings so QA is 0 errors. **zh ships
text-only** (no narration audio/video yet — Listen shows the "coming soon" fallback, same as Odia); a
Mandarin TTS voice (e.g. `cmn-CN-Wavenet-A`) can be added to `gen-audio.mjs` VOICES to narrate later.
Infra wired: `zh` in validate.mjs; CJK range in qa-translations SCRIPTS; full zh UiStrings (i18n.ts);
zh astro.ts + parihara.ts label blocks; zh in the picker (web+mobile `LOCALE_LABELS`, native "中文"),
ORDER lists, not-found/offline, fix-lang. Gate: validate **778×10/64**, QA 0 errors, build **9629 pages**,
766 tests, budget OK. **Every `Record<Locale, …>` literal must gain a `zh` key or the TS build fails** —
the ones that exist are i18n.ts, astro.ts, parihara.ts, web+mobile locale label maps.

### ⚠️ Cloudflare 20,000-file deploy cap — IMPORTANT for future locales/circuits
Adding the 10th locale pushed the static export to **20,546 files, over Cloudflare Workers Static
Assets' 20,000-file-per-deployment cap**, so the first zh push built but **silently did not deploy**
(site stayed on the prior SW version; `/zh/` 404'd). Fix: **`apps/web/scripts/trim-rsc.mjs`** (wired into
the web package's `postbuild`) deletes the per-route `index.txt` RSC payloads that `output:'export'`
emits next to every `index.html` (~9,500 of them, used only for soft `<Link>` nav — Next falls back to
full-document nav without them, correct for this MPA; the SW already makes repeat nav instant). This
**halved the deploy to 11,052 files**, all 9,496 HTML pages intact. **Symptom to watch:** a push builds
green locally but the live SW version never advances and new pages 404 → you're over the file cap; the
trim keeps ~9k headroom, but a future 11th locale would add ~950 more files (watch the margin).

## Previous: Celebrated Durga Temples of India (64th circuit, 2026-12-28, SW v147→v148)

Durga/Shakti — the Mother as warrior and protector — had no dedicated circuit, though many of her
shrines were scattered across regional and Shakti-Peetha circuits. This adds **8 new Durga/Shakti
temples** + **5 iconic existing shrines cross-linked**, all 9 locales, in the `celebrated-durga-temples`
circuit (**13 stops, north to south**): new — **ambaji-gujarat** (GJ — Shakti Peetha of the heart,
aniconic Shree Visa Yantra worship, no murti), **chintpurni-una** (HP — Chhinnamastika, Shakti Peetha),
**naina-devi-bilaspur** (HP — Shakti Peetha of the eyes, above Gobind Sagar), **brajeshwari-kangra** (HP —
ancient wealthy Shakti Peetha, rebuilt c1920 after the 1905 Kangra earthquake), **chamunda-devi-kangra**
(HP — fierce Chamunda by the Baner; **NOT a canonical Shakti Peetha**, labelled accordingly),
**mansa-devi-chandigarh** (HR — wish-granting Mother, built 1811–1815 by Maharaja Gopal Das Singh; not a
peetha), **ma-tara-tarapith** (WB — Tara of the maha-smashan, saint Bamakhepa; eye tradition phrased as
devotional belief), **ekvira-karla** (MH — Koli/Agri kuladevi beside the ancient Karla Buddhist caves;
not a peetha, and the caves' 2nd-c-BCE date kept strictly distinct from the undated shrine). Cross-linked
anchors: **vaishno-devi-katra, chamundeshwari-mysuru, kanaka-durga-vijayawada, tuljapur-bhavani,
mahakali-pavagadh** (each patched across 9 locales). Pipeline mirrored Venkateswara/Lakshmi: 2 research
subagents → authored 8 en + circuit en (anchors' `circuits` patched 9 locales) → translate.yml
(`src=docs/research/durga-drafts/en`) → circuit to 8 locales **inline** → full gate → audio.yml →
media.yml. **Research caveats applied (sensitive content):** Shakti-Peetha body-part traditions told
reverently without asserting a single version; **non-peethas (Chamunda Kangra, Mansa Devi, Ekvira) not
mislabelled**; Naina Devi's 2008 stampede and Brajeshwari's disputed medieval-raid story **omitted**; the
Karla caves kept distinct from the Ekvira shrine; precise coords for Brajeshwari/Chamunda/Mansa/Ekvira,
town-level flagged for Ambaji/Chintpurni/Naina Devi/Tarapith. Validate **778×9/64**, QA 0 errors
(3 pre-existing warnings), 702 tests, build 8667 pages within budget (563.6/600 KB largest HTML, 268.2/320
KB total JS). **Media:** narration audio complete all 8 narrated locales (Odia text-only); **no new temple
cleared the CC-photo hero/video gate this round** — all 8 use the placeholder gopuram SVG + audio-only
player (external photo ceiling). Strictly devotional throughout.

## Latest: Celebrated Venkateswara (Balaji) Temples of India (63rd circuit, 2026-12-27, SW v145→v146)

Venkateswara of Tirumala — Balaji, Srinivasa, the Lord of the Seven Hills — is the most-visited
deity in India, yet had no dedicated circuit (nava-tirupati is a separate Divya Desam set). This adds
**7 new Venkateswara/Balaji temples** + the existing **venkateswara-tirumala** cross-linked as the first
stop, all 9 locales, in the `celebrated-venkateswara-temples` circuit (**8 stops**): the Tirupati-tradition
kshetras — **srinivasa-mangapuram** (AP — Kalyana Venkateswara, where the newly wed Lord stayed; got a real
Ken Burns video), **appalayagunta-prasanna-venkateswara** (AP — abhaya-hastam darshan, firmly dated 1232),
**narayanavanam-kalyana-venkateswara** (AP — site of the celestial Kalyanam, est. 1541), **dwaraka-tirumala**
(AP — Chinna Tirupati, twin half-body + full idol sanctum, c18 fabric; NOT TTD-managed, flagged) — and the
great Balaji temples beyond: **chilkur-balaji** (TG — the no-hundi Visa Balaji, 11/108 pradakshina vow),
**ketkawale-balaji-pune** (MH — Tirumala-replica by the Venkateshwara Hatcheries trust, 1996–2003),
**venkataramana-karkala** (KA — GSB Padutirupati, idol traditionally installed 1537). Pipeline mirrored
Lakshmi/Naga: 2 research subagents → authored 7 en + circuit en (Tirumala `circuits` patched across 9
locales) → translate.yml (`src=docs/research/venkateswara-drafts/en`) → circuit to 8 locales **inline** →
full gate → audio.yml → media.yml. **Research caveats applied:** the 8th candidate **nanganallur-balaji
was dropped** — no verifiable standalone Balaji temple there (only a subsidiary shrine; locality-level
coords), so 7 new + Tirumala rather than ship an unverified entry. Dwaraka Tirumala flagged as not
TTD-managed and geographically distant from Tirupati despite the "Chinna Tirupati" nickname; Narayanavanam's
"older inscriptional history" could not be verified (kept est. 1541); Srinivasa Mangapuram's 13th-c. date
is tradition not firm record; Chilkur's founding date/patron genuinely conflict (kept "traditionally
ancient"); precise coords for 5 of 7, town-level flagged for Dwaraka Tirumala and Narayanavanam. Validate
**770×9/63**, QA 0 errors (3 pre-existing warnings), 693 tests, build 8586 pages within budget
(558.5/600 KB largest HTML, 268.2/320 KB total JS). **Media:** narration audio complete all 8 narrated
locales (Odia text-only); **srinivasa-mangapuram got a real Ken Burns video** from qualifying CC photos,
the other 6 use the placeholder gopuram SVG + audio-only player (external photo ceiling). Strictly
devotional throughout.

## Latest: Celebrated Lakshmi Temples of India (62nd circuit, 2026-12-27, SW v143→v144)

Lakshmi — goddess of fortune and prosperity, hugely popular — had no dedicated circuit. This adds
**8 new Lakshmi/Mahalakshmi temples across Tamil Nadu, Andhra Pradesh, Karnataka, Telangana,
Maharashtra and Delhi** + the existing **mahalakshmi-kolhapur** cross-linked, all 9 locales, in the
`celebrated-lakshmi-temples` circuit (**9 stops**): **ashtalakshmi-chennai** (TN — tiered seaside
Ashtalakshmi, 1976, built at the Kanchi Sage's wish), **padmavathi-tiruchanur** (AP — Padmavathi/Alamelu
Manga, consort of Venkateswara; a Tirumala journey is incomplete without her; c13 on a dated Krishna
sub-shrine), **sripuram-vellore** (TN — gold-clad Sri Lakshmi Narayani on a 1.8 km Sri Chakra path,
2007; **no gold tonnage asserted**, per research caveat), **kanaka-mahalakshmi-visakhapatnam** (AP —
open-air roofless sanctum, Margasira Thursdays; family-deity tradition kept as *local tradition* only),
**mahalakshmi-mumbai** (MH — Tridevi by the sea, images recovered during the Hornby Vellard; **dual
dating c19 structure / late-c18 image tradition**), **ashtalakshmi-hyderabad** (TG — modern Ashtalakshmi,
1996), **mahalakshmi-doddagaddavalli** (KA — early **Hoysala** Lakshmi Devi temple, c1114, chatushkuta
plan), **lakshminarayan-birla-delhi** (Delhi — Birla Mandir Lakshmi-Narayan, 1939, Nagara style). Pipeline
mirrored Naga/Krishna: 2 research subagents → authored 8 en + circuit en (kukke-style kolhapur `circuits`
patched across 9 locales) → translate.yml (`src=docs/research/lakshmi-drafts/en`) → circuit to 8 locales
**inline** → full gate → audio.yml (8 narrated; Odia text-only) → media.yml. **Research caveats applied:**
Chennai is a 1970s temple not "500 years" (Dinamalar error rejected); Sripuram gold weight left unstated
(Wikipedia gives none); Mumbai's two dating layers kept distinct; Vizag's royal-family-deity claim framed
as local tradition, strictly devotional; Birla temple's open-to-all founding kept devotional, no political
framing; all 8 coordinates precise/sourced. Validate **763×9/62**, QA 0 errors (3 pre-existing warnings),
684 tests, build 8385 pages within budget. **Media:** narration audio complete all 8 locales;
**lakshminarayan-birla-delhi got a real Ken Burns video** from qualifying CC photos, the other 7 use the
placeholder gopuram SVG + audio-only player (external photo ceiling). Strictly devotional throughout.

## Latest: Sacred Naga Temples of India (61st circuit, 2026-12-27, SW v141→v142)

Serpent (Naga) worship is one of India's most distinctive living traditions and had no circuit. This
adds **8 new serpent temples across Kerala, Tamil Nadu, Karnataka, Telangana, Madhya Pradesh,
Rajasthan and Uttar Pradesh** + the existing **kukke-subramanya** cross-linked, all 9 locales, in the
`sacred-naga-temples` circuit (**9 stops**): **mannarasala-nagaraja** (KL — the great forest grove of
100,000 serpent images, tended by its women priests; legendary antiquity, nominal c5), **nagaraja-nagercoil**
(TN — sand-floored sanctum on a former Jain site, the temple that names the town; c11 epigraphic),
**ananthapura-lake-kasaragod** (KL — the only lake temple of Kerala, believed moolasthanam of
Thiruvananthapuram's Padmanabhaswamy; nominal c9), **kudupu-ananthapadmanabha** (KA — Tulu Nadu Naga
Bana grove + tank; traditional c13, **coords area-level only, flagged**), **nagoba-keslapur** (TG —
the Mesram Raj Gond clan's Nagoba and the Nagoba Jatara; **living Gond/Adivasi tradition, handled
respectfully, no political framing; built shrine c20, worship ancient; coords village-level**),
**nagchandreshwar-ujjain** (MP — the shrine atop Mahakaleshwar that opens only on Nag Panchami; idol
traditionally c11/King Bhoj, single-sourced, flagged), **gogaji-gogamedi** (RJ — the folk serpent-saint
Gogaji / Jahar Veer Goga, protector against snakebite; **cross-community folk tradition, no communal
framing**; medieval c12, uncertain), **naga-vasuki-prayagraj** (UP — Vasuki the naga-king on the Ganga
at the Sangam, Samudra Manthan legend; present fabric c18). Pipeline mirrored Krishna/Dattatreya:
2 research subagents → authored 8 en + circuit en (kukke `circuits` patched across all 9 locales for
bidirectional consistency) → translate.yml (8 ids → 9 locales, `src=docs/research/naga-drafts/en`) →
circuit translated to 8 locales **inline** (controlled generator, zero-Latin-leak verified) → full gate
→ audio.yml (8 narrated locales; Odia text-only) → media.yml. **Research caveats applied:** centuries
honestly mark legendary vs datable (Mannarasala c5 and Ananthapura c9 nominal/legendary; Nagoba c20 =
built shrine, worship undated; Nagchandreshwar c11 flagged single-source); coordinates honest — Kudupu
and Keslapur village/area-level, flagged, the rest precise. Validate **755×9/61**, QA 0 errors (3
pre-existing warnings on unrelated temples), 675 tests, build 8424 pages within budget. **Media:**
narration audio complete all 8 locales; **nagaraja-nagercoil got a real Ken Burns video** from
qualifying CC photos, the other 7 use the placeholder gopuram SVG + audio-only player (external photo
ceiling). Strictly devotional throughout; tribal and folk serpent traditions presented with respect.

## Latest: Celebrated Krishna Temples of India (60th circuit, 2026-12-27, SW v139)

Krishna is a flagship deity but, unlike Rama, had no dedicated circuit, though ~24 Krishna temples
were already scattered through the catalog. This adds **8 new Krishna/Radha kshetras across Gujarat,
Rajasthan, Maharashtra, Karnataka, Tamil Nadu, Andhra Pradesh and the Braj region** + the existing
**dwarakadhish-dwarka**, **srinathji-nathdwara**, **udupi-krishna**, **guruvayur-krishna**,
**krishna-janmabhoomi-mathura** and **banke-bihari-vrindavan** cross-linked, all 9 locales, in the
`celebrated-krishna-temples` circuit (**14 stops**): **pandharpur-vitthal** (MH — Vitthal/Vithoba,
the Varkari supreme shrine, a form of Vishnu identified with Krishna), **bet-dwarka-krishna** (GJ —
Krishna's island residence; Sudama legend; now the Sudarshan Setu bridge + traditional boat),
**dwarkadhish-kankroli** (RJ — Pushtimarg Dwarkesh seat on Rajsamand Lake), **rajagopalaswamy-mannargudi**
(TN — the vast "Dakshina Dwaraka"), **venugopalaswamy-gopalaswamy-betta** (KA — misty Hoysala hilltop
Venugopala inside Bandipur), **jaganmohini-kesava-ryali** (AP — the unique two-faced Kesava/Mohini
idol), **radha-raman-vrindavan** (UP — swayambhu saligram Lord of Gopala Bhatta Goswami, 1542),
**barsana-radha-rani** (UP — Radha's hilltop Shriji temple, home of Lathmar Holi). Pipeline mirrored
Dattatreya: 2 research subagents → authored 8 en + circuit en (`src=docs/research/krishna-drafts/en`;
**the 6 existing temples' `circuits` arrays patched across all 9 locales**, 54 files, for bidirectional
consistency) → translate.yml (8 ids → 9 locales) → circuit translated to 8 locales **inline** (the
proven controlled-generator path, avoiding subagent stalls; integrity + zero-Latin-leak verified) →
full gate → audio.yml (8 narrated locales; Odia text-only). **Research caveats applied:** centuries
honestly reflect what's datable (Pandharpur c12 inscriptional horizon / Mannargudi c12 Chola + Nayak
expansion / Kankroli c17 image installation / Bet Dwarka c18 fabric / Gopalaswamy Betta c14 Hoysala
tradition / Ryali c11 traditional Chola, inscription-poor / Radha Raman 1542 / Barsana c17 structure
over ancient tradition); coordinates town/island/hill-level except Mannargudi and Radha Raman (precise);
**Ryali corrected to the Gautami + Vashista branches** (not Vruddha Gautami); Pushtimarg peeth number
left unfixed; Barsana birthplace framed as tradition; Vitthal framed as a form of Vishnu identified
with Krishna. **Mathura referenced only as Krishna's birthplace — no dispute/communal framing.**
Validate **747×9/60**, QA 0 errors (3 pre-existing warnings on unrelated temples), 666 tests, build
8223 pages within budget. Strictly devotional throughout.


## Latest: Celebrated Dattatreya Temples of India (59th circuit, 2026-12-27, SW v137)

The Datta peethas — the great seats of Dattatreya and his avatars — are a canonical, much-walked
pilgrimage tradition that had no circuit. This adds **8 new Datta kshetras across Gujarat,
Maharashtra, Karnataka and Andhra Pradesh**, all 9 locales, and the `celebrated-dattatreya-temples`
circuit (8 stops): **girnar-dattatreya** (Gujarat — the Dattatreya paduka/footprint shrine atop
Mount Girnar's summit stairway), **mahur-dattatreya** (MH, Nanded — Datta Shikhar and the nidra-sthan
"sleeping place"; kept distinct from Mahur's separate Renuka Devi Shakti Peetha), **akkalkot-swami-samarth**
(MH, Solapur — the samadhi + sacred banyan of Swami Samarth, revered as a Datta avatar),
**audumbar-dattatreya** (MH, Sangli — Narasimha Saraswati's chaturmas under the sacred audumbar tree),
**narasobawadi-dattatreya** (MH, Kolhapur — the Manohar Padukas at the Krishna–Panchaganga sangam),
**ganagapur-dattatreya** (KA, Kalaburagi — the foremost Datta seat; Nirguna Padukas, madhukari, Guru
Charitra), **kuravpur-dattatreya** (KA, Raichur — Sripada Srivallabha's Krishna river island),
**pithapuram-dattatreya** (AP, Kakinada — Sripada Srivallabha's birthplace, the Maha Samsthanam within
the Kukkuteswara temple). Pipeline mirrored Sun/Narasimha/Rama: 2 research subagents (4 temples each)
→ authored 8 en + circuit en (`src=docs/research/dattatreya-drafts/en`) → translate.yml (8 ids → 9
locales; **first dispatch failed because the drafts weren't yet pushed — content committed, then
re-dispatched**) → circuit translated to 8 locales (the circuit subagent stalled before writing any
files, so the 8 locale files were authored inline with a controlled generator; integrity + zero-Latin-leak
verified) → full gate → audio.yml (8 narrated locales; Odia text-only). **Research caveats applied:**
all saint-association centuries flagged as traditional (Narasimha Saraswati c15, Sripada Srivallabha
c14 from the Guru Charitra, not documented record; Girnar c12 and Mahur c13 nominal markers for
legendary/Puranic traditions; Swami Samarth's avatar status framed as devotional belief; Akkalkot c19);
coordinates honest town/village/hill-level except Pithapuram (precise); Girnar noted only neutrally as
sacred to more than one tradition (**the summit dispute deliberately excluded** per the
no-communal/territorial rule); Narsobawadi placed in Kolhapur with the Sangli-infobox variant noted.
Validate **739×9/59**, QA 0 errors (3 pre-existing warnings on unrelated temples), 657 tests, build
8142 pages within budget. Strictly devotional throughout.


## Latest: Celebrated Rama Temples of India (58th circuit, 2026-12-27, SW v136)

Rama was under-represented despite being a flagship deity; the famous Rama temples and the places
his story hallowed were scattered. This adds **8 new Rama/Sita temples across UP, MP, Maharashtra,
AP, TN and Bihar** + the existing **ram-mandir-ayodhya**, **bhadrachalam-rama**, **triprayar-rama**,
**raghunath-jammu** and **kodandarama-hampi** cross-linked, in all 9 locales, and the
`celebrated-rama-temples` circuit (13 stops): **kalaram-nashik** (MH, Panchavati — black-stone Rama),
**ramtek-rama** (MH, Nagpur — hilltop Gad Mandir, Kalidasa's Ramagiri), **orchha-ram-raja** (MP —
Rama worshipped as a reigning KING with a daily guard of honour), **chitrakoot-kamadgiri** (MP —
the sacred exile hill + 5 km parikrama), **vontimitta-kodandarama** (AP — grand Vijayanagara temple,
Pothana's Bhagavatham), **ramaswamy-kumbakonam** (TN — Nayaka coronation shrine, Ramayana murals),
**kothandaramar-rameswaram** (TN, Dhanushkodi — Vibhishana sharanagati, survived the 1964 cyclone),
**sitamarhi-janaki** (Bihar — Sita's birthplace, Punaura Dham). Pipeline mirrored Sun/Narasimha: 2
research subagents → authored 8 en + circuit en (`src=docs/research/rama-drafts/en`) → translate.yml
(8 ids → 9 locales) → circuit translated to 8 locales by subagent (the circuit subagent stalled at
its self-verify step after writing all 8 files correctly; files were validated + script-purity
scanned manually → clean, zero leakage) → the 5 existing cross-linked (9 locales each) → full gate →
audio.yml (8 narrated locales; Odia text-only) → R2 backup → media.yml (only= the 8) → **no
qualifying CC photos for any of the 8 → all placeholder (external media ceiling); no new hero/video**
→ photo-audit restored → SW v136. **Strictly devotional framing throughout — no Ayodhya-dispute or
communal content** (both research subagents were given an explicit guardrail; the Ayodhya reference
is purely to the birthplace temple). Research caveats applied: Kalaram date-range hedged (late 18th
c., 1780s–90s); Ramtek dating layered (Vakataka→Yadava→Bhonsle, century 18 for the standing
fort-temple); Chitrakoot/Vontimitta/Kothandaramar coordinates town-level; Kothandaramar (undated,
c16 marker) and Sitamarhi (c19 standing structure, birthplace itself Treta-Yuga tradition) dates as
flagged markers; dual Sita-birthplace tradition (Punaura Dham vs Janaki Sthan) noted without
asserting sole site. Validate **731×9/58**, QA 0/0, 648 tests, build 8061 pages within budget.
Verified live: circuit 200 (13 stops+map), new temple pages 200, audio 200.


## Latest: Celebrated Narasimha Temples of India (57th circuit, 2026-12-27, SW v134)

The famous standalone Narasimha (man-lion) kshetras had no unifying circuit — Ahobilam's nine were
already a circuit, but the great individual shrines were scattered. This adds **8 new temples across
Andhra Pradesh, Telangana, Tamil Nadu and Odisha** + the existing **simhachalam-narasimha**,
**yadadri-lakshmi-narasimha** and **yoga-narasimha-sholinghur** cross-linked, in all 9 locales, and
the `celebrated-narasimha-temples` circuit (11 stops): **mangalagiri-narasimha** (Panakala, AP —
swayambhu mouth that drinks panakam), **antarvedi-narasimha** (AP, river-sea confluence),
**kadiri-narasimha** (AP — eight-armed swayambhu, sweating idol), **vedadri-narasimha** (AP, Yoga
Narasimha on the Krishna), **dharmapuri-narasimha** (Telangana, Godavari "Dakshina Kashi"),
**mattapalli-narasimha** (Telangana, Yogananda on the Krishna), **namakkal-narasimha** (TN — rock-cut
cave with the facing Anjaneyar), **nrusinghanath** (Odisha, Gandhamardan — rare Marjara-Kesari
lion-cat form). Pipeline mirrored Sun/Devi: 2 research subagents → authored 8 en + circuit en
(`src=docs/research/narasimha-drafts/en`) → translate.yml (8 ids → 9 locales) → circuit translated to
8 locales by subagent → the 3 existing cross-linked (9 locales each) → full gate → audio.yml (8
narrated locales; Odia text-only) → R2 backup → media.yml (only= the 8) → **no qualifying CC photos
for any of the 8 → all placeholder (external media ceiling); no new hero/video** → photo-audit
restored → SW v134. Research caveats applied: **Kadiri = eight-armed (Ashtabahu) swayambhu, NOT
nine-faced** (the nine forms are Ahobilam's, a separate circuit); **Namakkal cave = Adiyaman milieu,
NOT Pallava royal patronage** (~8th c., range 6th–8th); Dharmapuri/Mattapalli/Vedadri/Nrusinghanath
dates contested → hedged; Antarvedi/Kadiri/Vedadri/Mattapalli coordinates kept town/village-level.
Validate **723×9/57**, QA 0/0, 639 tests, build 7980 pages within budget. Verified live: circuit 200
(11 stops+map), new temple pages 200, audio 200.


## Latest: Celebrated Sun Temples of India (56th circuit, 2026-12-27, SW v132)

Surya temples were scattered in the catalog (Konark, Modhera, Martand, Suryanar Koil) with no
unifying circuit. This adds **8 new temples across 8 states** + those 4 existing shrines
cross-linked, in all 9 locales, and the `celebrated-sun-temples` circuit (12 stops):
**katarmal-sun-temple** (Uttarakhand, c9 — Burhadita/Katyuri), **unao-surya-brahmanya-dev** (MP,
Datia — riverside Balaji, healing kept as devotional belief, origin undated), **jhalrapatan-sun-temple**
(Rajasthan, c10 — **Gurjara-Pratihara, NOT Paramara**; Padmanabha), **surya-pahar-goalpara** (Assam,
c9 — ancient multi-faith rock-cut hill, Dvadasaditya), **deo-sun-temple** (Bihar, c8 — **west-facing**,
foremost Chhath destination), **dakshinaarka-gaya** (Bihar, c13 — Pitru-Paksha/pind-daan, no precise
coords), **arasavalli-suryanarayana** (AP, c7 — living south Sun temple, dawn sun-ray alignment, 1778
reconstruction), **gollala-mamidada-surya** (AP, **explicitly modern ~1920, c20**). Pipeline mirrored
Devi/Ganesha: 2 research subagents → authored 8 en + circuit en (`src=docs/research/sun-drafts/en`) →
translate.yml (8 ids → 9 locales) → circuit translated to 8 locales by subagent → the 4 existing Sun
temples cross-linked (9 locales each) → full gate → audio.yml (8 narrated locales; Odia text-only) →
R2 backup → media.yml (only= the 8) → **Jhalrapatan had qualifying CC photos → real hero+video; the
other 7 = placeholder (external media ceiling)** → 2nd R2 backup → SW v132. Validate **715×9/56**,
QA 0/0, 630 tests, build 7890 pages within budget. Verified live: circuit 200 (12 stops+map), new
temple pages 200, audio 200, Jhalrapatan hero+video 200.


## Latest: Celebrated Devi Temples of India (55th circuit, 2026-12-27, SW v130)

The great Goddess shrines beyond the Shakti Peethas were a real gap. This adds **8 new temples
across 6 states** + the existing **chamundeshwari-mysuru**, in all 9 locales, and the
`celebrated-devi-temples` circuit (9 stops): **attukal-bhagavathy-thiruvananthapuram** (Kerala),
**mookambika-kollur** (Karnataka), **mangaladevi-mangalore** (Karnataka),
**gnana-saraswati-basar** (Telangana), **vindhyavasini-mirzapur** (UP), **annapurna-devi-varanasi**
(UP), **kaila-devi-karauli** (Rajasthan), **mumba-devi-mumbai** (Maharashtra). Pipeline mirrored
Ganesha/Hanuman: 2 research subagents → authored 8 en + circuit en
(`src=docs/research/devi-drafts/en`) → translate.yml (8 ids → 9 locales) → circuit translated to 8
locales by subagent → chamundeshwari-mysuru cross-linked (9 locales) → full gate → audio.yml (8
narrated locales; Odia text-only) → R2 backup → media.yml (only= the 8) → **Mookambika (Kollur)
had qualifying CC photos → real hero+video; the other 7 = placeholder (external media ceiling)** →
2nd R2 backup → SW v130. Research caveats applied: **Mangaladevi = a Malabar princess, NOT a
reigning queen** (built by Alupa king Kundavarman); **no silver idol** for Annapurna (gold+brass);
Mumba Devi / Kaila Devi / Vindhyavasini present structures undated or date-conflicted → hedged;
Attukal founding undated (Pongala "1000+ years" tradition). **NOTE: chamundeshwari-mysuru already
existed (in the Shakti Peethas circuits) — cross-linked, not duplicated; the `navagraha-temples`
circuit also already exists (checked before choosing).** Validate **707×9/55**, QA 0/0, 621 tests,
build 7809 pages within budget.


## Latest: Celebrated Ganesha Temples of India (54th circuit, 2026-12-27, SW v128)

Ganesha was present only via the Ashtavinayaka circuit; the great famous shrines beyond it were
missing. This adds **8 new temples across 6 states** + the existing **siddhivinayak-mumbai**, in
all 9 locales, and the `celebrated-ganesha-temples` circuit (9 stops): **dagdusheth-ganpati-pune**
(Maharashtra), **moti-dungri-ganesh-jaipur** (Rajasthan), **trinetra-ganesh-ranthambore**
(Rajasthan), **khajrana-ganesh-indore** (MP), **kanipakam-vinayaka** (AP),
**ucchi-pillayar-rockfort-trichy** (TN), **pillayarpatti-karpaga-vinayagar** (TN),
**manakula-vinayagar-puducherry** (Puducherry). Pipeline mirrored Hanuman: 2 research subagents →
authored 8 en + circuit en (`src=docs/research/ganesha-drafts/en`, the separate drafts dir) →
translate.yml (8 ids → 9 locales) → circuit translated to 8 locales by subagent →
siddhivinayak-mumbai cross-linked (9 locales) → full gate → audio.yml (8 narrated locales; Odia
text-only) → R2 backup → media.yml (only= the 8). **No Ganesha temple had qualifying CC photos**
(active-temple photography restrictions limit freely-licensed images) → all 8 use the placeholder
gopuram SVG + audio-only player (the external media ceiling) → photo-audit restored → SW v128.
Research caveats corrected/hedged: **Khajrana = idol recovered from a well, NOT swayambhu**;
Khajrana "1735" and Ahilyabai reign hedged to "18th c."; Moti Dungri icon age, Trinetra/Hammir
~1300, Ucchi Pillayar/Manakula/Pillayarpatti centuries, and Kanipakam/Khajrana/Manakula
town-level coordinates all hedged. Validate **699×9/54**, QA 0/0, 594 tests, build 7728 pages
within budget.


## Latest: Celebrated Hanuman Temples of India (53rd circuit, 2026-12-27, SW v127)

Hanuman was almost entirely absent from the catalog (only Sankat Mochan). This adds **8 new
temples across 7 states** + the existing Sankat Mochan, in all 9 locales, and the
`celebrated-hanuman-temples` circuit (9 stops): **hanuman-garhi-ayodhya** (UP),
**salasar-balaji** (Rajasthan), **jakhu-hanuman-shimla** (HP), **sarangpur-kashtabhanjan**
(Gujarat), **namakkal-anjaneyar** (TN), **yantrodharaka-anjaneya-hampi** (Karnataka),
**kondagattu-anjaneya** (Telangana), **panchamukhi-anjaneya-mantralayam** (Karnataka, near
Mantralayam). Pipeline: 2 research subagents → authored 8 en + circuit en → translate.yml (8 ids →
9 locales; **note: `src` must be a separate drafts dir, not the catalogue en tree, or cp fails
"same file"**) → circuit translated to 8 locales by subagent → sankat-mochan cross-linked (9
locales) → full gate → audio.yml (8 narrated locales; Odia text-only) → R2 backup → media.yml
(only **jakhu** had qualifying CC photos → real hero+video; other 7 = placeholder, the external
media ceiling) → R2 backup → SW v127. Dates hedged where sources disagree (Hanuman Garhi,
Salasar, Namakkal founding dates). Validate **691×9/53**, QA 0/0, 594 tests, build 7647 pages.


## Latest: Chota Char Dham + Sapta Puri circuits (51st & 52nd, 2026-12-27, SW v125)

Two canonical pan-India pilgrimage groupings, added as **curation circuits** (no new temples —
every stop already existed, like the grand `char-dham`): **`chota-char-dham`** (the Himalayan
four abodes — Yamunotri, Gangotri, Kedarnath, Badrinath, in the west-to-east yatra order) and
**`sapta-puri`** (the seven moksha-giving cities — Ayodhya/Ram Mandir, Mathura/Krishna
Janmabhoomi, Haridwar/Chandi Devi, Kashi Vishwanath, Kanchi Kamakshi, Ujjain/Mahakaleshwar,
Dwarka/Dwarakadhish). Circuit JSON in all 9 locales (en authored, 8 translated by subagent);
11 stops cross-linked (circuits[] in all 9 locales, 99 edits). No audio/media pipeline needed
(stops already have it). Validate 683×9/**52**, QA 0/0, 594 tests green, build 7566 pages.
Note: the `chota-char-dham` is the Himalayan one; the pre-existing `char-dham` is the grand
four-corners-of-India one — kept distinct.


## Latest: detail-page reorder + map improvements (2026-12-27, owner request, SW v122)

Two UI changes to the temple detail page (`apps/web/app/[locale]/temples/[id]/page.tsx`),
no content/catalog change:

1. **Lead sections moved under the title.** "Why this temple matters" (the summary) and
   "Planning your darshan" (the visit tiles) now render immediately below the title band —
   the first substantive information a visitor sees — instead of mid-page after the media.
   New order: title → actions → **Why** → **Darshan** → orient → circuits → parihara/jyotish
   → map → audio → video → music → stays → history/architecture/legends/festivals/experience
   → related.
2. **Maps show state lines, state names, and major cities.** The shared map engine
   (`packages/core/src/circuit-map.ts`) now projects a curated, importance-ordered national
   reference set `MAP_CITIES` (~60 cities), de-overlapped against stops / each other / state
   names and capped at 12 per map, returned as `layout.cityMarks`; `CircuitMap.tsx` renders
   each as a quiet dot + label (`.cmap-town-*` in `globals.css`), and the state boundary
   lines/names were made slightly clearer. Applies to every circuit route map AND the
   per-temple locator. Regional maps + locators show all three (lines + names + cities);
   pan-national maps (grand Char Dham, Jyotirlingas) show lines + ~11 cities (state names are
   squeezed out by the wide label margins, but the cities carry orientation). Guarded by two
   new `circuit-map.test.ts` cases. **Native app (`apps/mobile/components/CircuitMap.tsx`)
   not yet updated** — the shared layout already returns `cityMarks`, so native parity is just
   a render addition (follow-up).

## TL;DR — where things stand

- The app is **live on Cloudflare** (`temples.dsquaregee.com`, served by Workers Static
  Assets; media/audio on R2). See `CLAUDE.md` for the full project memory — it is the
  source of truth.
- **Catalog: 691 temples × 9 locales, 53 circuits** (`node packages/content/scripts/validate.mjs`).
  The 9 locales are **ta, te, kn, ml, hi, bn, mr, or, en**. Narration audio covers **8** of
  them (all but Odia, which is text-only); Ken Burns video where ≥3 CC photos qualify
  (~212/locale — the external photo ceiling). Service worker is at **v127** (→ bump on audio/media).

## Latest: Panch Kedar & Panch Badri circuit (50th, 2026-12-27, SW v123)

The flagship Garhwal Himalayan twin-pentad — **five Shiva shrines (Panch Kedar) + five Vishnu
shrines (Panch Badri)** — now a single 10-stop circuit `panch-kedar-panch-badri`
(overview + route map at `/yatra/panch-kedar-panch-badri/`). Added **7 new temples in all 9
locales**: the remaining three Panch Kedar — **Rudranath** (face of Shiva; hardest trek, winter
seat Gopeshwar), **Madhyamaheshwar** (navel; winter seat Ukhimath), **Kalpeshwar** (matted hair;
the only Panch Kedar open year-round) — and four Panch Badri — **Adi Badri** (ASI-protected
Katyuri/late-Gupta group near Karnaprayag), **Yogdhyan Badri** (Pandukeshwar, the winter seat of
Badrinath's Uddhav/Kubera festival images), **Bhavishya Badri** (the "future Badri", framed purely
as devotional tradition), **Vriddha Badri** (the "old Badri" at Animath). The three anchors
(**kedarnath, tungnath, badrinarayan-badrinath**) were cross-linked (circuits[] in all 9 locales).
Coordinates: ASI-precise for Adi Badri and Pandukeshwar; Bhavishya/Vriddha Badri use honest
town/trail-level coords (no precise published value — adequate at circuit scale). Validate
683×9/50, QA 0/0 (100% script ratio), 576 tests green, build 7548 pages. **Narration audio done**
for all 7 in the 8 narrated locales (audio.yml → R2; Odia text-only), **SW v124**. Media: **no
qualifying Creative-Commons photo exists** for these remote Himalayan trek shrines, so all 7 keep
the placeholder gopuram SVG + audio-only player (the external media ceiling) — they gain a
photo/video automatically if a qualifying CC image appears.
- **Sacred Temples of Maharashtra circuit added & live (49th circuit, 2026-12-24).** Maharashtra was
  heavily under-represented (its 13 temples were almost all the Ashtavinayaka Ganesha set + 3 Jyotirlingas).
  This adds 8 new temples in all 9 locales + the `sacred-temples-of-maharashtra` circuit (overview + route
  map at `/yatra/sacred-temples-of-maharashtra/`), no cross-links: **Pandharpur Vithoba** (Varkari heart,
  firm 1273-77 build, not the dubious Vishnuvardhana claim); **Tulja Bhavani** (Tuljapur — Shivaji-kuldevi
  & Bhavani-sword as tradition, "3.5 peethas" as tradition); **Saptashrungi** (Vani — 18-armed swayambhu
  rock murti, NOT 8); **Khandoba** (Jejuri — folk Shaiva, bhandara/golden-hill); **Shani Shingnapur**
  (open-air swayambhu, doorless-village tradition, strictly devotional — no entry-dispute framing);
  **Shirdi Sai** (firm 1918/1954 dates, teachings as tradition, revered across faiths); **Siddhivinayak
  Mumbai** (Prabhadevi, 1801/1990s, right-trunk murti); **Aundha Nagnath** (13th-c Yadava Hemadpanti,
  Nageshwar-Jyotirlinga identity hedged as ONE contested tradition — Dwarka the common default). Validate
  676×9/49, QA 0/0, tests pass. All 8 narrated in all 8 locales (SW **v121**). Real CC hero photos +
  Ken Burns videos landed for 2 (pandharpur-vithoba, aundha-nagnath); the other 6 keep the honest
  placeholder — the external media ceiling.
- **Temples of Haryana & Punjab circuit added & live (48th circuit, 2026-12-24).** Both states were
  zero-coverage; this completes the north-Indian mainland gap. 8 new temples in all 9 locales + the
  `temples-of-haryana-punjab` circuit (overview + route map at `/yatra/temples-of-haryana-punjab/`),
  no cross-links: **Sthaneshwar Mahadev** (ancient Shiva, gives Thanesar its name) & **Devikoop Bhadrakali**
  (Shakti Peetha, terracotta-horse votive custom) at Kurukshetra; **Mansa Devi** (Panchkula, c.1811–15);
  **Sheetla Mata** (Gurugram's kuldevi — NOT a canonical Shakti Peeth, qualified); **Durgiana** (Amritsar,
  Durga/Lakshmi-Narayan "Silver Temple", rebuilt 1921, Golden-Temple idiom noted neutrally); **Devi Talab**
  (Jalandhar, Tripurmalini Shakti Peetha); **Ram Tirath** (Valmiki's ashram by tradition, present complex
  2016); **Achaleshwar Dham** (rare northern Kartikeya shrine, Batala). Written strictly devotionally, NO
  political/communal framing (esp. Punjab). Validate 668×9/48, QA 0/0, tests pass. All 8 narrated in all 8
  locales (SW **v118**). Real CC hero photos landed for 2 (mansa-devi-panchkula, ram-tirath-amritsar); the
  other 6 keep the honest placeholder, no videos (none reached the ≥3-photo bar) — the external media ceiling.
- **Temples of Chhattisgarh circuit added & live (47th circuit, 2026-12-24).** Chhattisgarh was a
  zero-coverage state. This adds 8 new temples in all 9 locales + the `temples-of-chhattisgarh`
  circuit (overview + route map at `/yatra/temples-of-chhattisgarh/`), no cross-links: **Sirpur Laxman**
  (7th-c carved-brick Vishnu temple, Queen Vasata — confidently attested), **Rajivlochan** (Rajim,
  the "Prayag of Chhattisgarh", 7th–8th c, Nala attribution hedged), **Bhoramdeo** (11th-c Nagvanshi
  Shiva, "Khajuraho of Chhattisgarh", sculpture framed as medieval temple art), **Mahamaya** (Ratanpur,
  Adi Shakti/Kosaleswari, a Shakti Peetha), **Shivrinarayan** (Nar-Narayan tirtha at the triveni, Shabari
  tradition noted as tradition), **Bamleshwari** (Dongargarh hilltop Devi), **Danteshwari** (Bastar's
  guardian goddess — written strictly devotionally, NO political/security framing), **Bhuteshwarnath**
  (giant natural rock lingam, "growing lingam" as belief, "among the largest" not "largest in world").
  Validate 660×9/47, QA 0/0, tests pass. All 8 narrated in all 8 locales.
- **Temples of Bihar & Jharkhand circuit added & live (46th circuit, 2026-12-24).** Bihar and
  Jharkhand had only 1 temple each. This adds 8 new temples in all 9 locales + the
  `temples-of-bihar-jharkhand` circuit (overview + route map at `/yatra/temples-of-bihar-jharkhand/`),
  with **Mangala Gauri** (Gaya) and **Baidyanath** (Deoghar) cross-linked → 10 stops: **Mundeshwari**
  (Kaimur, among the oldest, dating hedged), **Vishnupad** (Gaya, Vishnu's footprint, Pitripaksha
  pind-daan), **Patan Devi** (Patna's guardian goddess, a Shakti Peetha), **Mahabodhi** (Bodh Gaya —
  the Buddhist UNESCO site, `unesco:true`, written respectfully with Hindu shared reverence noted
  neutrally), **Rajrappa Chhinnamasta** (Dasha Mahavidya at the Damodar–Bhairavi confluence, fierce
  iconography handled with dignity), **Basukinath** (Shiva, paired with Baidyanath), **Jagannath**
  (Ranchi, Kalinga-style, 1691), **Deori** (Tamar, sixteen-armed goddess, tribal-Hindu worship
  neutral). Validate 652×9/46, QA 0/0, 524 unit tests pass. All 8 narrated in all 8 locales.
- **Temples of Northeast India circuit added & live (45th circuit, 2026-12-24).** The Northeast had
  only 1 temple (Kamakhya). This adds 8 new temples in all 9 locales + the `temples-of-northeast-india`
  circuit (overview + route map at `/yatra/temples-of-northeast-india/`), with the existing **Kamakhya**
  cross-linked in → 9 stops, across 4 states: **Umananda** (Peacock Island, Brahmaputra), **Navagraha**
  (the nine-planet temple), **Hayagriva Madhava** (Hajo) and **Mahabhairav** (Tezpur) in **Assam**;
  **Tripura Sundari / Matabari** (a Shakti Peetha) and **Unakoti** (the colossal rock-cut reliefs) in
  **Tripura**; **Govindajee** (Imphal, home of the Ras Lila) in **Manipur**; and **Malinithan** (carved
  granite temple-ruins) in **Arunachal Pradesh**. **Written strictly devotionally/historically with NO
  political framing.** Sensitive items: **Hajo's shared Hindu-Buddhist veneration** written as respectful
  shared reverence (Buddha tradition as belief); **Unakoti** as heritage rock-art (on UNESCO's *Tentative*
  List only — `unesco:false`, not overstated), dating given as a 7th–9th-c. range; **Malinithan's deity
  contested** (popular Durga/Malini vs scholarly tribal-goddess view) — presented both ways, treated as a
  heritage ruin, ASI attribution not asserted, Inner Line Permit noted; **Mahabhairav** dating left
  unasserted (ancient lingam, modern structure); promotional "largest lingam"/"smallest island" claims
  avoided. Machine-translated (8 locales) + native-translated circuit; QA 0/0. Drafts: `docs/research/ne-drafts/en/`.
- **Temples of Goa circuit added & live (44th circuit, 2026-12-24).** Goa had 0 temples. This adds 8
  new temples in all 9 locales + the `temples-of-goa` circuit (overview + route map at
  `/yatra/temples-of-goa/`): **Mangueshi**, **Mahalasa Narayani** (Mardol), **Nagesh** (Bandora, the
  1413 Vijayanagara inscription), **Ramnath** (the carved silver screen) and **Shantadurga** (Kavlem)
  — the Saraswat family deities of the **Ponda temple belt**, in the Goan temple style (deepstambha
  lamp-towers); **Saptakoteshwar** (Narve, the Kadamba state deity rebuilt by Chhatrapati Shivaji in
  1668); **Mahadeva at Tambdi Surla** (12th-c. Kadamba basalt, the **oldest surviving temple in Goa**,
  ASI); and riverside **Damodar** (Zambaulim, the Shigmo Gulal festival). **Written strictly
  devotionally/historically with NO polemical or anti-colonial framing** (a standing constraint on
  every research agent and in authoring): the 16th-c. relocation of the Ponda deities is stated as
  neutral historical fact. Hedges applied: relocation years as "16th c."; Tambdi Surla "~12th–13th c."
  + Mollem/Bhagwan Mahaveer Sanctuary framing; Damodar kept as **Shiva, not Vishnu** (naming overlap);
  curative-water and deity-identity traditions as belief; unverified "destroyed" claims omitted.
  Machine-translated (8 locales, one bn city field hand-fixed) + native-translated circuit; QA 0/0.
  Drafts: `docs/research/goa-drafts/en/`.
- **Temples of Jammu & Kashmir circuit added & live (43rd circuit, 2026-12-24).** J&K had only 1
  temple (Sharada Peeth). This adds 8 new temples in all 9 locales + the `temples-of-jammu-kashmir`
  circuit (overview + route map at `/yatra/temples-of-jammu-kashmir/`), with the existing **Sharada
  Peeth** cross-linked in → 9 stops: **Mata Vaishno Devi** (Katra, among the most-visited shrines in
  India), **Amarnath** (the natural ice lingam, a seasonal yatra), **Shankaracharya** (the ancient
  hilltop Shiva temple above Srinagar), **Kheer Bhawani** (the sacred-spring goddess at Tulmul),
  **Raghunath** (the Dogra-built Jammu complex), **Martand Sun Temple** (8th-c. Karkota, now an ASI
  heritage ruin), **Shiv Khori** (the Reasi cave shrine) and **Bahu Mata** (Jammu's guardian goddess).
  **Written strictly devotionally/historically with NO political or territorial framing** (a standing
  constraint given to every research agent and applied in authoring). Contested/undated material
  handled: Vaishno Devi / Amarnath / Shiv Khori founding dates not asserted, Shankaracharya's dating
  left explicitly unsettled (old plinth, much-later superstructure), Martand's ruin treated factually
  with the cause omitted, and corrected coordinates used for Shiv Khori (33.17/74.60) and Kheer
  Bhawani (74.73). Machine-translated (8 locales) + native-translated circuit; QA 0/0. Drafts:
  `docs/research/jk-drafts/en/`.
- **Temples of Himachal Pradesh circuit added & live (42nd circuit, 2026-12-24).** Himachal had
  only 1 temple (Jwalamukhi). This adds 8 new temples in all 9 locales + the
  `temples-of-himachal-pradesh` circuit (overview + route map at `/yatra/temples-of-himachal-pradesh/`),
  with the existing **Jwalamukhi** cross-linked in → 9 stops: the hill **Shakti Peethas** — **Naina
  Devi** (Bilaspur), **Chintpurni** (Una), **Brijeshwari** (Kangra/Nagarkot) and **Chamunda Devi**
  (Kangra) — plus **Baijnath** (the inscription-dated **1204 CE** Nagara Shiva temple, ASI), **Bijli
  Mahadev** (the lightning shrine above Kullu), and the two great timber temples **Bhimakali** (Sarahan,
  kath-kuni towers) and **Hidimba Devi** (Manali, the 1553 cedar-wood pagoda). Contested/undated
  material handled per the research flags: Baijnath's **Jyotirlinga** identity framed as contested
  (Deoghar, Jharkhand named as the principal Vaidyanath), Sati body-part traditions left as tradition,
  Brijeshwari's medieval raids (Ghazni etc.) + 1905 earthquake stated factually and briefly, and the
  Naina Devi / Chintpurni / Bijli Mahadev / Bhimakali founding dates not asserted. One real CC hero/
  video landed (**Mansa Devi**, from the prior Uttarakhand run); Himachal media covered by the next
  scoped run. Machine-translated (8 locales) + native-translated circuit; QA 0/0. Drafts:
  `docs/research/himachal-drafts/en/`.
- **Temples of Uttarakhand circuit added & live (41st circuit, 2026-12-24).** Uttarakhand — Dev
  Bhoomi, the Himalayan land of the gods — had only 6 temples (mostly as divya-desam/jyotirlinga
  entries) and no circuit. This adds 8 new temples in all 9 locales + the `temples-of-uttarakhand`
  circuit (overview + route map at `/yatra/temples-of-uttarakhand/`), with the existing **Kedarnath**
  and **Badrinath** cross-linked in → 10 stops: **Yamunotri** + **Gangotri** (the Char Dham river-
  sources of the Yamuna and Ganga), **Tungnath** (the highest Shiva temple, a Pancha Kedar),
  **Neelkanth Mahadev** (Rishikesh), **Mansa Devi** + **Chandi Devi** (the Haridwar Siddha Peethas),
  **Daksheshwar Mahadev** (Kankhal, the Daksha-yagna site), **Jageshwar Dham** (the ancient Kumaon
  stone-temple cluster). Contested/undated material handled per the research flags: Yamunotri's patron
  left open (Tehri Garhwal vs Jaipur), Jageshwar's Nagesh-Jyotirlinga claim framed as a **contested
  local tradition** naming the Gujarat (Daresar) and Maharashtra (Aundha Nagnath) rivals, Daksha
  marked as the yagna site and **not** the Shakti Peetha (that is Haridwar's Maya Devi), and the
  Tungnath/Neelkanth/Mansa founding dates not asserted (traditions flagged as such). The Chota Char
  Dham shrines (Yamunotri, Gangotri) were deliberately kept OUT of the `char-dham` circuit, which is
  the *great* Char Dham (Badrinath/Puri/Rameswaram/Dwarka) — a different set. Machine-translated
  (8 locales) + native-translated circuit; QA 0/0. Drafts: `docs/research/uttarakhand-drafts/en/`.
- **Temples of Uttar Pradesh circuit added & live (40th circuit, 2026-12-24).** UP — the Braj–
  Ayodhya–Kashi heartland — had only 7 scattered temples and no circuit. This adds 8 new temples
  in all 9 locales + the `temples-of-uttar-pradesh` circuit (overview + route map at
  `/yatra/temples-of-uttar-pradesh/`), with the existing **Kashi Vishwanath**, **Vishalakshi** and
  **Madhaveswari** (Prayag) cross-linked in → 11 stops: **Krishna Janmabhoomi** (Mathura), **Banke
  Bihari** + **Govind Dev** (Vrindavan — the 1590 Man Singh red-sandstone temple), **Ram Mandir**
  (Ayodhya, consecrated Jan 2024), **Gorakhnath** (Gorakhpur, seat of the Nath yogis), **Annapurna**
  + **Sankat Mochan** (Varanasi), **Vindhyavasini** (Vindhyachal). The two sensitive janmabhoomi
  sites (Mathura, Ayodhya) were written factually and NEUTRALLY per the research briefs — deity/
  worship/festivals led, disputed history brief + attributed + no communal framing, the Ayodhya
  Supreme Court verdict stated only as neutral legal fact. Other flags honored (Tulsidas founding
  as tradition; Malaviya-builder not asserted; Annapurna "vessel of food" not kheer; Govind Dev
  Vrindavan-vs-Jaipur image distinction; Vindhyavasini/Gorakhnath undocumented founding). Machine-
  translated (8 locales) + native-translated circuit; QA 0/0. Drafts: `docs/research/up-drafts/en/`.
- **Temples of Madhya Pradesh circuit added & live (39th circuit, 2026-12-24).** MP had only 3
  temples (Ujjain's Mahakaleshwar + Harsiddhi, and Omkareshwar — all in the jyotirlinga/shakti
  circuits). This adds the state's wider temple heritage. 8 new temples in all 9 locales + the
  `temples-of-madhya-pradesh` circuit (overview + route map at `/yatra/temples-of-madhya-pradesh/`),
  with the existing **Mahakaleshwar**, **Omkareshwar** and **Harsiddhi** cross-linked in → 11 stops
  spanning the state: **Kandariya Mahadeva**, **Lakshmana**, **Vishvanatha** and **Chaturbhuj**
  (Khajuraho — the UNESCO Western/Southern Group Chandela temples), **Kal Bhairav** (Ujjain, the
  liquor-offering guardian shrine), **Bhojeshwar** (Bhojpur — the unfinished colossus with the great
  lingam and surviving construction ramp/drawings), **Sharda Devi** (Maihar hill, over 1,000 steps),
  **Teli ka Mandir** (Gwalior Fort, the barrel-vaulted hybrid). Authored from 4-agent verified
  research with uncertainty flags honored (no marble asserted for Kandariya's lingam; Chaturbhuj
  patron left unnamed + sunset tradition hedged; Vishvanatha inscription "associated with"; Bhojeshwar
  lingam composition + unfinished cause hedged; Kal Bhairav liquor rite as practice/belief; Maihar
  founding undocumented; Teli ka Mandir dedication + Dravidian-hybrid debate flagged). Machine-
  translated (8 locales) + native-translated circuit; QA 0/0. Drafts: `docs/research/mp-drafts/en/`.
- **Sacred Temples of Gujarat circuit added & live (38th circuit, 2026-12-24).** Gujarat had only
  3 temples, all on the Saurashtra coast (Dwarka ×2, Somnath); this adds the mainland. 8 new
  temples in all 9 locales + the `sacred-temples-of-gujarat` circuit (overview + route map at
  `/yatra/sacred-temples-of-gujarat/`), with the existing **Somnath** and **Dwarkadhish**
  cross-linked in → 10 stops spanning the whole state: **Modhera Sun Temple** (the Solanki solar
  masterpiece, an ASI monument), **Taranga** (the Solanki Jain temple of Ajitanatha), **Shatrunjaya/
  Palitana** (one of Jainism's holiest hills, hundreds of marble temples, the no-overnight rule),
  **Shamlaji** (Vishnu, beloved of the Bhil people), **Ambaji** (the great goddess worshipped as a
  veiled yantra, no idol), **Mahakali/Pavagadh** (UNESCO Champaner-Pavagadh), **Dakor Ranchhodrai**
  (the 1772 Krishna shrine of the full-moon pilgrimages), **Bahucharaji** (the goddess whose emblem
  is the rooster, patron of the Hijra community). Authored from 4-agent verified research with
  uncertainty flags preserved (Modhera's inverted-inscription dating; Ambaji's no-photography
  yantra; Pavagadh's dargah relocated 2022; Bahuchara Mata's breast-cutting legend and Hijra-patron
  material written as respectful tradition; corrected coords for Shamlaji/Taranga/Bahucharaji).
  Machine-translated (8 locales) + native-translated circuit; QA 0/0. Drafts:
  `docs/research/gujarat-drafts/en/`.
- **Sacred Temples of Rajasthan circuit added & live (37th circuit, 2026-12-24).** Rajasthan had
  been entirely absent from the catalog (0 temples) despite a world-class temple heritage; this
  fills it on the Bengal/Odisha regional model. 8 new temples in all 9 locales + the
  `sacred-temples-of-rajasthan` circuit (overview + route map at `/yatra/sacred-temples-of-rajasthan/`):
  **Brahma Pushkar** (one of the only Brahma temples anywhere), **Dilwara** (the white-marble Jain
  temples of Mount Abu), **Ranakpur** (the 1,444-pillar Adinatha temple), **Shrinathji/Nathdwara**
  (the Pushtimarg Krishna haveli), **Eklingji** (four-faced Shiva, tutelary deity of Mewar),
  **Karni Mata/Deshnoke** (the sacred-rats temple), **Osian/Sachiya Mata** (Gurjara-Pratihara temple
  town), **Govind Dev Ji/Jaipur** (the Gaudiya Krishna of the royal house). Authored from 4-agent
  verified research with uncertainty flags preserved (Brahma's disputed ~14th-c. dating vs. older
  tradition; Ranakpur's "no two pillars alike" as tradition; Dilwara patrons kept distinct —
  Chaulukya vs. Vaghela; Govind Dev Ji's "no shikhara so the king could see the deity" as local
  tradition; Karni Mata's "Laxman" kinship as varying; Sachiya Mata's mixed Hindu/Jain veneration).
  Machine-translated (8 locales) + native-translated circuit; QA 0/0. Drafts:
  `docs/research/rajasthan-drafts/en/`.
- **Sacred Temples of Odisha circuit added & live (36th circuit, 2026-12-23).** The temples of
  Kalinga — **Konark Sun Temple** (UNESCO, the Sun's stone chariot), the Bhubaneswar temple-city
  (**Lingaraja**, **Ananta Vasudeva**, **Mukteshwar**, **Rajarani**), **Chausath Yogini** at
  Hirapur (the 64-yogini hypaethral shrine), and **Sakshigopal** near Puri — as 7 new full
  entries in all 9 locales + the `sacred-temples-of-odisha` circuit (overview + route-map at
  `/yatra/sacred-temples-of-odisha/`, routed Puri→Konark→Bhubaneswar→Jajpur). **Jagannath Puri**
  (from char-dham) and **Biraja/Jajpur** (from ashtadasha-shakti-peethas) are cross-linked in, 9
  stops total. Fills a real gap — Odisha, a great temple state, had 0 temples and no circuit —
  and gives the Odia locale its home temples. Authored from 4-agent verified research; honest
  flags preserved (Konark's disputed collapse + 1903 sand-filling; Rajarani's empty sanctum,
  stone-derived name and Somavamshi attribution; Lingaraja khondalite + Harihara identity;
  Chausath Yogini sandstone not laterite). Machine-translated (8 locales) + natively-translated
  circuit; QA 0/0. Drafts: `docs/research/odisha-drafts/en/`.
- **GOTCHA when adding temples — commit the placeholder hero SVGs.** The hero placeholder is
  served from the committed `apps/web/public/heroes/<id>.svg` (the web build does NOT regenerate
  them). After integrating new temples you must run `pnpm --filter @temple/web gen:heroes` and
  commit the new SVGs, or `/heroes/<id>.svg` 404s in production and the hero renders as a flat
  colour block (and `apps/web/test/heroes.test.ts` goes red). This was missed for the nakshatra,
  Ashtavinayaka and Bengal additions — all 48 were backfilled and committed on 2026-12-23. Run
  `node --test apps/web/test/*.test.ts` as part of the pre-deploy gate, not just the core/content
  suites, to catch it.
- **Per-page budget is no longer a cap on catalogue growth (perf, 2026-12-23, SW v84).** The
  two pages that inlined the whole catalogue — the Listen tab and the festival pages — now
  ship only a first slice and fetch the rest on mount, the same lazy-catalogue pattern Discover
  uses (`/catalog/<locale>.json`). Listen renders the first 60 narrated rows and fetches the
  full playlist from **`/listen/<locale>.json`** (`ListenPlayer` expands client-side; prev/next
  still span every narrated temple) — `ml/listen` **594 KB → 107 KB**. Festival pages render
  the first 120 cards and fetch the remainder from **`/festival/<locale>/<key>.json`**
  (`components/FestivalTemples.tsx`) — `maha-shivaratri` **585 KB → 333 KB**. Both slices are
  real `<a>` links (crawlable, no-JS safe). The largest page is now the fixed-size Paadal Petra
  circuit overview at **464 KB (77%)**, so adding temples no longer risks tripping the budget.
  Verified with Playwright (playback + next/prev + both lazy expansions) and the core/content
  suites.
- **Sacred Temples of Bengal circuit added & live (35th circuit, 2026-12-23).** The signature
  temples of West Bengal — Dakshineswar Kali & Kalighat (Kolkata), Taraknath/Tarakeswar
  (Hooghly), Tarapith, Bakreshwar & Kankalitala (Birbhum), Madan Mohan/Bishnupur (Bankura
  terracotta), Jalpesh (Jalpaiguri, North Bengal) — as 8 new full entries in all 9 locales +
  the `sacred-temples-of-bengal` circuit (overview + route-map page at
  `/yatra/sacred-temples-of-bengal/`). The existing **Shrinkhala Devi Shakti Peetha (Pandua)**
  is cross-linked into the circuit (9 stops total). Fills a real gap (West Bengal had 0 temples)
  and serves the Bengali audience. Authored from verified research (4 agents; Tarapith's tantric
  practice stated factually, Madan Mohan an ASI monument without active worship, undated shrines
  marked honestly), machine-translated (8 locales) + natively-translated circuit, narrated in 8
  locales. Media audit: **0/8 qualify** for a CC hero photo, so all use the placeholder +
  audio-only player (external photo ceiling). Drafts: `docs/research/bengal-drafts/en/`.
  (The `ml/listen` budget pressure this flagged was fixed the same day — see the per-page-budget
  bullet above; Listen now lazy-loads its playlist.)
- **Ashtavinayaka circuit added & live (34th circuit, 2026-12-23).** The eight sacred swayambhu
  Ganesha temples of Maharashtra — Mayureshwar/Morgaon, Siddhivinayak/Siddhatek,
  Ballaleshwar/Pali, Varadvinayak/Mahad, Chintamani/Theur, Girijatmaj/Lenyadri,
  Vighneshwar/Ozar, Mahaganapati/Ranjangaon — as full entries in all 9 locales + the
  `ashtavinayaka` circuit (overview + auto route-map page at `/yatra/ashtavinayaka/`, stops in
  canonical pilgrimage order). Fills a real gap (Maharashtra had only 5 temples, none of these)
  and serves the new Marathi audience. Authored from verified research (4 agents; legends flagged
  as sthala purana), machine-translated (8 locales) + natively-translated circuit, narrated in 8
  locales. Media audit: **0/8 qualify** for a CC hero photo (strict gate), so all 8 use the honest
  placeholder gopuram + audio-only player — the external photo ceiling, folds in automatically on a
  future full media run. Drafts: `docs/research/ashtavinayak-drafts/en/`.
- **Jyotish / astrology layer is complete & live** (built across several sessions; finished
  2026-12-22). Three facets, each a first-class browse dimension in Discover + its own landing
  pages: **parihara** (planetary remedies), **rasi** (12 zodiac / moon signs — 12/12 have a
  direct temple), and **nakshatra / natchathiram** (27 birth stars — **27/27** now have a
  direct temple). The 27-star program added **23 new temples** in four verify-first waves,
  each independently source-verified, authored, translated into all 9 locales, narrated in 8,
  and given a native-fluent translation review (218 targeted fixes). Core module:
  `packages/core/src/astro.ts`. Tracking doc: `docs/research/natchathara-temples.md`.
- **All five phase gates are passed** (Research → UX → Build → Test/Harden → Deploy).
  Wave C (the 275 Paadal Petra Sthalams) is content-complete and live; the translation gate
  was owner-signed 2026-10-26 (comprehensive AI review accepted for release; an optional
  native-speaker pass is a post-launch enhancement, not a gate). Content/media provenance for
  Wave C is in the historical sections lower down and in the two Paadal Petra docs.
- **🚀 Store launch is the active workstream.** The app ships as three targets from one
  monorepo: the **PWA** (live), and **Android + iOS from the single Expo app** (`apps/mobile`,
  bundle id `com.dsquaregee.temple`). The build+submit pipeline is built and verified — see
  the "Store launch" section next and the runbook **`docs/store-release.md`**.

## Store launch — status & what's left (2026-11-22)

**Ready / verified this session:**
- Expo app with bundle id, icons, splash, adaptive icon; EAS **build and submit** profiles
  (`eas.json`); one-click `.github/workflows/eas-build.yml`; Apple listing metadata
  (`apps/mobile/store.config.json`) + live `/privacy/` page; runbook `docs/store-release.md`.
- **Clean review footprint:** the native app uses no permission-gated APIs → `permissions: []`,
  no iOS usage-description strings. `expo export` (Metro bundle) resolves cleanly.
- **Native parity brought up to the web** (PR #140): circuit maps now draw state boundaries +
  names, temple pages show a locator map, and the onboarding picker offers all 9 locales (it
  had been stuck at 6). **Native perf** (PR #141): the 500+ temple lists on Home/Discover/Listen
  are virtualized (`FlatList`) for low-end Android, and Listen's playback clock no longer
  re-renders the list. **Web fixes** (PR #142, deployed as SW v54): Listen player no longer
  re-renders the whole playlist during playback, the first ▶ tap starts audio synchronously so
  it no longer silently fails on iOS, and Discover "Clear" forgets the saved city.

**Owner-only, before the stores accept anything (`docs/store-release.md` §2):**
1. **Smoke-test a `preview` APK** (Actions → "Build mobile app (EAS)" → profile `preview`)
   before any production submit — `FlatList` scroll/keyboard can't be exercised in CI.
2. `EXPO_TOKEN` repo secret → the first EAS run prints the `projectId` to commit into
   `apps/mobile/app.json` → Apple Developer + Play Console accounts and their API keys.
3. Then: EAS production build → `eas submit` → Play internal track / TestFlight.

**Web-ahead gaps (optional post-launch parity, NOT blockers):** the web has a Festivals tab +
near-me / share / offline / push that the native 4-tab app (the locked D4 design:
Home/Discover/Yatra/Listen) doesn't have. The 4-tab app is a complete, review-ready v1.

## Wave C (Paadal Petra Sthalams) — ✅ complete, kept for provenance

Wave C is done and deployed (all 275 Tevaram Shiva temples; the `paadal-petra-sthalams`
circuit is live with 10 regional groups). The detailed in-progress log and the per-remaining
notes that used to live here are preserved in the historical sections further down and in:
  - **`docs/research/paadal-petra-sthalams.md`** — plan/manifest, decisions, corrections,
    the Translation QA / coordinate-verification passes.
  - **`docs/research/paadal-petra-sthalams-list.md`** — the full verified 276 list by region.
Hero/video coverage is at its external CC-photo ceiling (235 heroes / 207 videos of the
audited set); not an effort gap (`docs/media/photo-audit-auto.md`).

## Jyotish / astrology layer — ✅ complete, kept for provenance

A three-facet astrology browse layer, built across several sessions and finished 2026-12-22.
Each facet is a Discover filter + its own landing pages (core logic in `packages/core/src/astro.ts`,
validated by `validate.mjs`):
  - **Parihara** (planetary-remedy sthalams) — facet + per-remedy landing routes.
  - **Rasi** (12 zodiac / moon signs) — slugs are the Sanskrit forms used in `astro.ts`
    (`rishabha`, `kataka`, `dhanus`, … — NOT `vrishabha`/`karka`/`dhanu`), one landing page
    per sign; **12/12 signs have ≥1 direct temple**.
  - **Nakshatra / natchathiram** (27 birth stars) — one landing page per star; **27/27 now
    have a direct temple** (`node -e` count of temples with a `nakshatra` tag = 27).
The 27-star program added **23 new temples** (4 of the 27 were already in the catalog and were
just tagged). They were built in four verify-first waves: each temple independently confirmed
against ≥2 sources before authoring (none fabricated; undocumented dynasty/date fields marked
"Not recorded in available sources"), authored in English, machine-translated into all 9 locales,
narrated in 8 (Odia text-only), then given a **native-fluent translation review** (5 locales ×
23 temples = 218 verified targeted edits; SW v79). Full star→temple table, per-wave list, and the
list-error corrections (e.g. Swati = Dhaathreeswarar not the "Chithukadu" Wikipedia corruption;
Shravana/Tiruparkadal is an Abhimana Sthalam not a Divya Desam; Uttara-Ashadha/Keezhapungudi is
distinct from the delta Brahmapureeswarar temples): **`docs/research/natchathara-temples.md`**.
The 3 Vishnu + 1 Murugan stars among the new 23 are noted in that doc. Media (hero/video) for the
23 is at the external CC-photo ceiling like Wave C — most are small village shrines with no
qualifying CC photo, so they render the placeholder gopuram + audio-only player (the designed D4
fallback).

## How to resume in a fresh container

1. The repo is `dsquaregee/temple`. If it's not already checked out, attach it (the
   `add_repo` tool) and clone — one shallow clone, generous timeout (see the clone
   guidance the tool prints).
2. Work on branch **`claude/temple-app-phase-1-jfbtxy`** (the default/deploy branch).
   **Commit and push after every slice** — the remote is the only durable store.
3. Sanity-check the catalog: `node packages/content/scripts/validate.mjs`
   (expect `✓ content valid: 520 temples × 9 locales, 32 circuits`). Also
   `node packages/content/scripts/qa-translations.mjs`. Run `pnpm test`, `pnpm build:web`
   and `pnpm budget` before any deploy; `pnpm --filter mobile typecheck` for native changes.
4. Pushing to the branch auto-deploys via Cloudflare Workers Builds (Git-connected, no
   secrets). After any change that **moves a media URL**, bump the service-worker
   `VERSION` in `apps/web/public/sw.js` (owner rule — see CLAUDE.md "Working rules").

## Environment gotchas discovered this session (important)

- **Direct web fetch is BLOCKED** in this environment's network policy: `WebFetch`, curl
  and raw HTTP to `wikipedia.org`, `shivatemples.com`, `tntemplesproject.in`, etc. all
  fail (403 / DNS). **`WebSearch` WORKS, however** — its summaries return those sites'
  content, and that is how the 276 list was compiled. For research subagents, instruct
  them to use **WebSearch only** (not WebFetch/curl) or they will fall back to unreliable
  memory. (To get true direct fetch for future runs, change the environment's network
  policy — `read_documentation` → environment.network.)
- **Weekly Opus usage limit:** the prior session's background content run died on the
  account's weekly Opus limit. If you launch a large content-generation run on Opus and
  hit it, the reset is weekly — check current status before a big fan-out, and prefer
  **Sonnet** for research subagents (WebSearch compilation doesn't need Opus).

## Wave C — status & exactly what to do next

> **✅ SUPERSEDED — Wave C is complete and deployed (see the TL;DR at the top).** All 275
> Paadal Petra Sthalams are in the catalog, the circuit is live, and audio narration is
> done for all 508 temples. The section below is the historical in-progress log from the
> content run and is kept only for provenance; its counts and "to-do" lists are stale.

**The content run is IN PROGRESS.** Reference implementation every temple mirrors:
**`avinashiappar-avinashi`** (all 6 locales + `docs/research/paadal-petra/avinashiappar-avinashi.md`).
Temples ship text-first (`circuits: []`, no audio/hero/video — the media run adds those).

**Progress (as of 2026-10-16, catalog 285×6, all validating):**
- ✅ **Kongu Nadu** — complete (7/7), live.
- ✅ **Pandya Nadu** — complete (14/14: 5 pre-existing + 9 new), live.
- 🔨 **Nadu Nadu** — 8 of 19 new pushed; **11 still to write** (sivakozhundeesar-tirthanagiri,
  neelakandeswarar-erukkattampuliyur, vennaiyappar-tirunelvennai, atulyanatheswarar-arakandanallur,
  idaiyattrunathar-tiruvidaiyaru, kripapureeswarar-tiruvennainallur, sishtagurunathar-tiruthuraiyur,
  vadukeeswarar-tiruvandarkoil, vamanapureeswarar-tirumanikuzhi, panankatteeswarar-panankattur,
  azhagiyanathar-tiruvamathur). **Research NOTES still owed** for 8 pushed temples:
  theerthapureeswarar-tiruvathurai, sudarkozhundeesar-pennadam, narthanavallabeswarar-koodalaiyathur,
  mangalapureeswarar-tiruchopuram, bhaktajaneswarar-tirunavalur, vriddhagireeswarar-vriddhachalam,
  padaleeswarar-tiruppathiripuliyur, mundeeswarar-tirumundeeswaram.
- ⏳ **Thondai (27), outlying (7), Chola north (54), Chola south (110)** — not started.

**Paadal Petra in catalog: 66 / 276.**

**⏸ Paused on a rate limit:** the Sonnet subagent model hit a **session limit (resets
~23:50 UTC 2026-10-16)**. A one-shot resume trigger (`trig_01LTgffEVYeGBQVLWdizL2Un`)
fires into this session at **2026-10-16T23:55 UTC** to continue the waves automatically.
If you're a human picking this up sooner and the limit has cleared, just resume per below.

**How to run a wave:** spawn ~4 Sonnet subagents × ~4-5 temples each, lean prompt (WebSearch
only; all 6 locales; nativeName Tamil-script identical across locales; circuits:[]; no media;
research note with Sources + "Not verified"). **Check existing files first and skip temples
already written.** After each wave: `content:validate` + `qa-translations`, commit + push the
slice. Names/towns/deities are in `paadal-petra-sthalams-list.md`.

**At the end:** create the `paadal-petra-sthalams` circuit (×6 locales, 10 regional groups,
divya-desams model) seeded with ALL members, add the circuit to each member's `circuits`
field (×6 locales); validate (groups partition stops in order; both sides agree). Sub-split
Chola Nadu south if one regional page would exceed the 600 KB budget. Then refresh CLAUDE.md
/ this file's counts, and flag: (a) narration/media regen for all new temples + the 2 Vaippu
fixes; (b) a native-speaker editorial pass — all translations are AI-drafted.


Per `03-catalog-expansion.md` and the manifest, ship **region by region** (each region =
one circuit `groups` entry + one Yatra page/map, exactly like the Divya Desams). Suggested
order (small/high-value first): **Kongu (7) → Pandya (~10) → Nadu Nadu (~19) → Thondai
(~26) → outlying (Malai/Thulu/Eezha/Vada, ~9) → Chola north (~54) → Chola south (~110)**.

Per temple, the proven pipeline (CLAUDE.md "Narration audio" + `03-catalog-expansion.md`):
1. Research notes (`docs/research/...`) → `en` content JSON → the 5 translations.
2. Pronunciation lexicon entries → `audio.yml` → R2 sync → `media.yml` → hero variants →
   R2 sync → **SW `VERSION` bump** → push.
3. Add each new temple to the `paadal-petra-sthalams` circuit `stops` **and** its own
   `circuits` field (validate.mjs enforces both sides), grouped by region.

### The circuit is intentionally NOT created yet
Owner decision: **hold the `paadal-petra-sthalams` circuit until it is substantially
complete** (a visibly-partial "41 of 276" Yatra page would break the "circuits ship
complete" pattern the Divya Desams set). A circuit `stop` must reference an existing
temple, so instantiate the circuit during the content run — seed its regional `groups`
with the in-catalog members (listed per region in the list file) and grow it as content
lands. Design (10 regional groups) is in the manifest. **Sub-split Chola Nadu south**
(~128) into sub-belts so no single regional page exceeds the 600 KB budget
(`apps/web/scripts/check-budget.mjs`).

### Scope decisions — RESOLVED (owner, 2026-10-15)
- **Thiruparankundram** (`thiruparankundram-murugan`): **include** on the circuit (it is
  canonically a Pandya Nadu member via its Shiva shrine Parangirinathar); page stays
  Murugan-primary, carries `paadal-petra-sthalams` alongside its Arupadai-Veedu membership.
- **Far-north Vada Nadu** (Kedarnath, Mount Kailash, Anekatangavadam, Indra Neela
  Parvatham): **include**, mirroring how the Divya Desams circuit handles its northern
  abodes. Present Mount Kailash reverently as the pilgrimage peak; Indra Neela Parvatham
  is the one edge case (disputed location) — research carefully. Sequence Vada Nadu last.
  Details in `paadal-petra-sthalams.md` → "Owner decisions".

## Follow-up: narration for the corrected Vaippu temples — ✅ RESOLVED (verified 2026-10-26)

`keezhaperumpallam-naganathaswamy`, `thingalur-kailasanathar` and `kachabeswarar-kanchipuram`
were mislabeled as Paadal Petra Sthalams; the **text was fixed** (→ "Vaippu Sthalam", all 6
locales, deployed) and their `audio`/`video` fields removed so the next media run would
re-render them. **Confirmed done:** all three now carry `audio` (v4 path) across all 6
locales (Kachabeswarar also `video`), re-rendered from the corrected text — verified: none
of the three contains any "Paadal Petra" string and all contain "Vaippu". No residual
action. See `paadal-petra-sthalams.md` → "Content corrections".

## Update 2026-10-19 — Jyotirlingas + reconciliation (branch `claude/intelligent-cori-2uwdlj`)

- **The Twelve Jyotirlingas circuit** (`jyotirlingas`, stotram order) is added: 10 new temples
  (`somnath-prabhas-patan`, `nageshwar-dwarka`, `mahakaleshwar-ujjain`, `omkareshwar-mandhata`,
  `kedarnath`, `bhimashankar-pune`, `trimbakeshwar-nashik`, `grishneshwar-ellora`,
  `kashi-vishwanath-varanasi`, `vaidyanath-deoghar`) × 6 locales, plus the existing Srisailam and
  Rameswaram. Research notes in `docs/research/circuits/`. Their audio was rendered on 2026-10-15.
- **`kedarnath` already exists** — use it as the Vada Nadu Paadal Petra member (add
  `paadal-petra-sthalams` to its `circuits` when the circuit is created); do not write a second
  Kedarnath entry.
- **Third Vaippu correction:** `kachabeswarar-kanchipuram` (Karchapeswarar) was also mislabelled
  as a Paadal Petra Sthalam sung by Sundarar; Sundarar's hymn is for the Kachabeswarar temple at
  **Thirukachur** (a separate Thondai Nadu member). Text fixed in all 6 locales.
- **Narration for all three Vaippu fixes** (Thingalur, Keezhaperumpallam, Kachabeswarar) is queued:
  their `audio`/`video` fields were removed so the next `audio.yml`/`media.yml` run re-renders them.
- A parallel branch had also written ~98 Paadal Petra temples under different ids; those were
  **discarded** as duplicates of this main-line run (kept only at git tag `old-cori-pps` locally).

## Pointers

| What | Where |
|---|---|
| Project memory (read first) | `CLAUDE.md` |
| **Store release runbook (PWA / Play / App Store)** | **`docs/store-release.md`** |
| EAS build + submit workflow | `.github/workflows/eas-build.yml`, `apps/mobile/eas.json` |
| Apple listing metadata | `apps/mobile/store.config.json` |
| Wave C plan / decisions / corrections | `docs/research/paadal-petra-sthalams.md` |
| Full verified 276 list (content target) | `docs/research/paadal-petra-sthalams-list.md` |
| Catalog expansion strategy | `docs/research/03-catalog-expansion.md` |
| Deploy / media runbooks | `docs/deploy-cloudflare-pages.md`, CLAUDE.md "Narration audio" |
| Page-size budget | `apps/web/scripts/check-budget.mjs` |
