/* Minimal hand-rolled service worker (no libraries — performance budget).
   - Precache the app shell + manifest/icon.
   - Navigations: stale-while-revalidate (instant load, refresh in background).
   - Same-origin static assets: cache-first.
   Content pages are static HTML served from the CDN; the SW just makes repeat
   visits and flaky-network reads resilient. */
// Bump this on any change that must invalidate every client's cache — the
// `activate` handler below deletes caches whose names don't match the current
// VERSION, so a bump purges all prior precached/runtime pages on next visit.
// v3: force returning visitors off the pre-migration (temple-502523) caches so
// same-origin pages aren't served stale after the temples2 cutover.
// v4: purge pages cached before the Listen-tab playlist hub shipped, so
// returning visitors don't keep seeing the old single-channel music card.
// v5: purge pages cached before the English narration pronunciation fixes
// (authentic Tamil zh + REV v4 audio/video), so returning visitors' cached
// pages stop pointing at the old audio/video URLs.
// v6: v4 video URLs landed after the v5 bump (the earlier media commit was
// rejected mid-run), so bump again to push the new video narration to users.
// v7: Cloudflare Web Analytics beacon added (+ CSP allowance), so purge pages
// cached before it so returning visitors load the beacon too.
// v8: 90 new Divya Desams (audio, photos, videos, regional circuit pages) —
// purge cached pages so returning visitors see the new media and maps.
// v18: 12 Maha Shakti Peethas added (audio ×6 locales for all, real hero/video
// for the 5/4 with qualifying CC photos) — purge so returning visitors load the
// new temples' media and the Shakti Peethas circuit pages.
// v19: Festival calendar shipped (new Festivals tab + /festivals/ pages) and the
// Discover search index now includes festival names — purge so returning
// visitors get the new tab/pages and the updated /search/<locale>.json instead
// of the stale-while-revalidate cached copies.
// v20: "Festivals this month" strip added to Home and the Festivals tab —
// purge so returning visitors get the new home/festivals pages rather than the
// stale-while-revalidate cached copies.
// v21: festival observance dates (Drik Panchang) added — upcoming dates now show
// on Home/Festivals and temple pages carry festival Event structured data. Purge
// so returning visitors get the dated pages.
// v22: festival date table extended through 2029 (Drik Panchang) — purge so
// returning visitors get the refreshed upcoming dates and Event data.
// v23: scoped offline download (per-temple / per-circuit) — a persistent
// `temple-offline` cache the user fills on demand; it survives version bumps and
// is served first, including the cross-origin narration audio / hero media.
// v24: Discover "Near me" — ranks temples by distance from the device using a
// new locale-independent /geo/coords.json. Purge so returning visitors get the
// new Discover control and the coords file instead of the stale-cached pages.
// v25: festival reminders — "Add to calendar" (.ics) on festival pages, and Web
// Push handlers (push / notificationclick) so festival alerts open the Festivals
// page. Purge so returning visitors get the new pages and SW handlers.
// v26: festival push reminders enabled (push Worker live) — the Festivals tab now
// renders the "Remind me" opt-in. Purge so returning visitors get the toggle.
// v27: Discover "Near me" now shows a permission explainer + unblock help and
// remembers the last location — purge so returning visitors get the new flow.
// v28: "Near me" adds a choose-a-city fallback (rank by distance from a city when
// GPS is unavailable) — purge so returning visitors get it.
// v29: "Near me" promoted to a prominent CTA on Home + top of Discover, and the
// blocked-location help adapts to installed-app vs browser — purge for the new UI.
// v30: Discover filters redesigned as a collapsible accordion with removable
// active-filter chips; blocked-location panel leads with the city picker — purge.
// v31: corrected the blocked-location browser help (Android/desktop accurate,
// no more "address-bar lock icon") — purge so visitors get the right steps.
// v32: blocked-location help no longer claims one exact device path (varies by
// phone/version); it points to the no-permission city picker — purge.
// v33: Nearby is now city-first (GPS/location-permission flow removed) — a single
// "Temples near <city>" picker, no prompts. Purge for the new control.
// v34: lock-screen / background audio controls on the Listen player (Media
// Session API) — purge so returning visitors get the updated player.
// v35: Share buttons added to temple / circuit / festival pages — purge so
// returning visitors get them.
// v36: Near-me adds more origin cities + remembers the last-picked city; related
// temples are now ranked by deity/circuit/locality — purge for the new pages.
// v37: lightweight feature-usage beacons (nearby/listen/share/offline/remind/
// calendar) to the app's own Worker — purge so returning visitors send them.
// v38: SEO pass — x-default hreflang on every page, localized <html lang>,
// Listen meta description, site-wide + fallback Open Graph, festival Event data.
// v41: Odia (or) — the 9th language — launched: full catalog (520 temples, 32
// circuits) translated to Odia and the locale wired across web + native. Purge so
// returning visitors get the new /or/ pages and the updated language picker.
// v42: illustrated circuit route maps (gopuram tower markers, title ribbon,
// compass, parchment terrain) with animated bus/car travellers on every Yatra
// page — purge so returning visitors get the restyled map markup instead of the
// stale-while-revalidate cached pages.
// v43: circuit-map polish — iOS Safari vehicle animation fix (xlinkHref on
// mpath) and the flowing route dash limited to small maps to spare repaints on
// the large compact circuits. Purge so returning visitors get the fix.
// v44: circuit pages now show per-leg distance + drive-time estimates and a
// circuit total under each route map. Purge so returning visitors get them.
// v54: Listen player hardening — playback time no longer re-renders the whole
// 500+ row playlist (memoized rows), and the first ▶ tap now starts audio
// synchronously within the gesture so it no longer silently fails on iOS; plus
// Discover "Clear" / removing the 📍 chip now forgets the saved city. Purge so
// returning visitors get the fixed Listen/Discover pages and scripts.
// v55: the "Discover" tab/section is renamed "Search" (all 9 locales), and the
// Search page now leads with a prominent, highlighted search box. The rename
// touches the tab bar, page titles, breadcrumbs and back-links site-wide. Purge
// so returning visitors get the renamed nav and the restyled Search page.
// v56: pages now crossfade on navigation (cross-document View Transitions, a
// CSS-only progressive enhancement) so opening a temple flows in instead of a
// hard white reload; reduced-motion disables it. Purge so returning visitors
// get the new stylesheet.
// v57: the page transition is more pronounced — the incoming page now slides up
// and fades in (instead of a plain crossfade), so the "flowed in" motion is
// clearly visible. Purge so returning visitors get the new stylesheet.
// v58: parihara (remedy) data — 20 temples now show a "traditionally sought for"
// section (doshas/concerns, with a disclaimer), all 9 locales. Purge so returning
// visitors get the new temple pages and stylesheet.
// v59: Ayyappa Sastha Temples circuit added (the Pancha Sastha — 4 new temples:
// Kulathupuzha, Aryankavu, Achankovil, Erumely, joining Sabarimala) and the
// music card renamed "Carnatic music" → "Devotional music" (all 9 locales).
// Purge so returning visitors get the new Yatra/Discover pages and labels.
// v60: narration audio generated for the 4 new Pancha Sastha temples (8 locales)
// — their pages now carry the Listen player. Purge so returning visitors who
// cached the v59 (audio-less) pages get the audio players. (No qualifying CC
// hero/video photos exist for these remote forest shrines — the honest
// placeholder + audio-only player is the designed fallback.)
// v61: Parihara (remedy) is now a searchable Discover category — a new facet, a
// ?parihara= deep link, parihara terms in the search index, and the remedy keys
// added to /catalog/<locale>.json. Purge so returning visitors get the new
// Discover/temple markup and the parihara-aware catalog + search JSON (same URLs,
// new content) the facet filters against.
// v62: per-temple YouTube playlist links — the 5 Ayyappa Sastha shrines and
// Arunachaleswarar (Thiruvannamalai) now link their own playlists instead of the
// default devotional one. Purge so returning visitors who cached the old temple
// pages get the new MusicCta hrefs.
// v63: SEO — descriptive hub <title>s (Discover, Yatra) and a homepage entry
// link to the Parihara hub. Purge so returning visitors get the new home markup.
// v64: share cards — the ~294 temples without a licensed hero photo now have a
// generated 1200×630 branded OG card (public/og-gen/) instead of previewing as the
// bare app icon. Purge so returning visitors get the new <head> og:image.
// v65: Jyotish (birth-star) track — new /rasi/ and /natchathiram/ landing pages
// (12 moon signs + 27 birth stars × 9 locales), a Rasi facet on Discover, a
// birth-star section + chips on temple pages, home/Discover entry links, and
// rasi/nakshatra search synonyms. Purge so returning visitors get the new markup.
// v66: Rasi catalog completeness — the Taurus (Rishabha) temple is now a direct
// catalog entry (sivayoganathar-tiruviyalur tagged rasi: rishabha), so its rasi
// page shows the temple instead of an off-catalog note, the temple page gains a
// Rishabha chip, and the Scorpio/Aquarius off-catalog notes are enriched. Purge.
// v67: Scorpio + Aquarius temples added as full catalog entries
// (ekambareswarar-chettikulam, thilakeswarar-devipattinam, 9 locales each) — all
// twelve rasis now have a direct catalog temple, RASI_OFFCATALOG is empty, and the
// two new temple pages + 30 new routes are live. Purge so visitors get them.
// v68: narration audio generated for the two new temples in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their pages now reference the
// new audio, so purge so returning visitors get the playable Listen player.
// v69: Natchathiram (birth-star) coverage — the Shatabhisha star temple
// (agneeswarar-tiruppugalur) is now tagged nakshatra, so its star page shows the
// direct temple. (First of the 27-star cross-reference; more temples to follow.)
// v70: Rohini star temple — the Divya Desam pandavadoothar-thiruppadagam (Pandava
// Thoothar, Kanchipuram) tagged nakshatra, so the Rohini star page shows it.
// v71: Natchathiram wave 1 — 5 new birth-star temples added as full 9-locale
// entries (Ashwini/Piravi Marundeeswarar, Purva Phalguni/Arangulanathar,
// Jyeshtha/Varadaraja Perumal Pasupathikoil, Hasta/Krupakupareswarar Komal,
// Magha/Mahalingeswarar Thavasi Medai); their star pages now list a direct temple.
// v72: narration audio generated for those 5 temples in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play.
// v73: Natchathiram wave 2 — 6 more birth-star temples as full 9-locale entries
// (Bharani/Agneeswarar Nalladai, Krittika/Kathra Sundareswarar, Ardra/Abhaya
// Varadeeswarar, Uttara Phalguni/Mangalyeswarar, Mula/Singeeswarar Mappedu,
// Revati/Kailasanathar Kargudi); their star pages now list a direct temple.
// v74: narration audio generated for the 6 wave-2 temples in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play.
// v75: 6 new wave-3 Natchathara temples integrated in all 9 locales — Punarvasu
// (Athitheeswarar/Vaniyambadi), Pushya (Akshayapureeswarar/Vilankulam), Swati
// (Dhaathreeswarar/Siddharkadu), Dhanishta (Brahma Gnana Pureeswarar/Keezha Korukkai),
// Purva Bhadrapada (Tiruvaneshwar/Ranganathapuram), Uttara Bhadrapada (Sahasra
// Lakshmeeswarar/Theeyathur); their star pages now list a direct temple.
// v76: narration audio generated for the 6 wave-3 temples in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play.
// v77: 6 new wave-4 Natchathara temples integrated in all 9 locales — Mrigashira
// (Adhinarayana Perumal/Enkan), Chitra (Chitra Ratha Vallabha Perumal/Kuruvithurai),
// Shravana (Prasanna Venkatesa Perumal/Tiruparkadal), Vishakha (Thirumalai
// Kumaraswamy/Panpozhi), Purva Ashadha (Akashapureeswarar/Kaduveli), Uttara Ashadha
// (Brahma Pureeswarar/Keezhapungudi). This COMPLETES all 27 birth-star temples;
// every natchathiram star page now lists a direct temple.
// v78: narration audio generated for the 6 wave-4 temples in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play.
// The 27-temple birth-star program is complete: every star has a direct, narrated temple.
// v79: native-fluent translation review of the 23 new nakshatra temples × 5 locales
// (ta/te/kn/ml/hi) — 218 verified targeted edits (garbled "Natchathara temple" terms,
// nakshatra-as-month confusions, garbled deity/goddess/star names, homonym and
// meaning-flipping mistranslations, script leaks, one BCE→CE date fix). Purge caches so
// returning visitors get the corrected prose.
// v80: Ashtavinayaka circuit added (34th circuit) — the eight sacred Ganesha temples of
// Maharashtra (Morgaon, Siddhatek, Pali, Mahad, Theur, Lenyadri, Ozar, Ranjangaon) as full
// entries in all 9 locales, plus the circuit overview + route-map page. Serves the new
// Marathi audience; catalog now 557 temples × 9 locales, 34 circuits. Purge caches so the
// new circuit page, route map and temple pages appear for returning visitors. (Narration
// audio follows in the next bump once audio.yml has run.)
// v81: narration audio generated for the 8 Ashtavinayaka temples in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play. Purge
// caches so returning visitors get the audio-enabled temple pages.
// v82: Sacred Temples of Bengal circuit added (35th circuit) — 8 new West Bengal temples
// (Dakshineswar, Kalighat, Tarakeswar, Tarapith, Bakreshwar, Kankalitala, Madan Mohan/
// Bishnupur, Jalpesh) in all 9 locales, + the circuit overview + route-map page, with the
// existing Shrinkhala Devi Shakti Peetha cross-linked. Serves the Bengali audience (West
// Bengal had 0 temples). Catalog now 565 temples × 9 locales, 35 circuits. Purge caches so
// the new circuit page, route map and temple pages appear. (Narration audio follows next.)
// v83: narration audio generated for the 8 Sacred Temples of Bengal in all 8 narrated
// locales (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play.
// Purge caches so returning visitors get the audio-enabled temple pages.
// v84: performance — the two O(n) index pages no longer inline the whole catalogue.
// The Listen tab now ships only the first ~60 narrated rows and fetches the rest from
// /listen/<locale>.json on mount (ml/listen 594 KB → 107 KB); festival pages ship the
// first 120 cards and fetch the remainder from /festival/<locale>/<key>.json (Maha
// Shivaratri 585 KB → 333 KB). Page HTML now stays flat as the catalogue grows, so the
// per-page byte budget is no longer a cap on expansion. Purge caches so returning
// visitors get the lighter, JSON-backed pages.
// v85: Sacred Temples of Odisha circuit added (36th circuit) — 7 new temples in all 9
// locales (Konark Sun Temple [UNESCO], Lingaraja, Ananta Vasudeva, Mukteshwar, Rajarani
// in Bhubaneswar, Chausath Yogini at Hirapur, Sakshigopal near Puri) + the circuit
// overview + route-map page, with Jagannath Puri and Biraja/Jajpur cross-linked. Fills a
// real gap (Odisha had 0 temples + no circuit) and gives the Odia audience its home
// temples. Catalog now 572 temples × 9 locales, 36 circuits. Purge caches so the new
// circuit page, route map and temple pages appear. (Narration audio follows next.)
// v86: narration audio generated for the 7 Sacred Temples of Odisha in all 8 narrated
// locales (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play.
// (Odia stays text-only — no stable TTS voice.) Purge caches so returning visitors get the
// audio-enabled temple pages.
// v87: media + a placeholder-SVG repair. Rajarani (Bhubaneswar) gained a real Creative-Commons
// hero photo (media run). Separately, 48 temples added across recent circuits (nakshatra,
// Ashtavinayaka, Bengal, Odisha) were shipped without committing their generated placeholder
// hero SVGs — so /heroes/<id>.svg was 404ing and those heroes rendered as a flat colour block
// instead of the gopuram silhouette. gen:heroes regenerated and all 572 are now committed.
// Purge caches so returning visitors get the restored placeholders and the new hero.
// v88: new content — the 37th circuit, Sacred Temples of Rajasthan. 8 new temples in all 9
// locales (Brahma Pushkar, Dilwara, Ranakpur, Shrinathji Nathdwara, Eklingji, Karni Mata
// Deshnoke, Osian Sachiya Mata, Govind Dev Ji Jaipur) + the sacred-temples-of-rajasthan
// circuit page and route map. Catalog now 580 temples × 9 locales, 37 circuits. Purge caches
// so returning visitors get the new pages. (Narration audio follows next.)
// v89: narration audio generated for the 8 Sacred Temples of Rajasthan in all 8 narrated
// locales (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play.
// (Odia stays text-only.) Purge caches so returning visitors get the audio-enabled pages.
// v90: new content — the 38th circuit, Sacred Temples of Gujarat. 8 new temples in all 9
// locales (Modhera Sun Temple, Taranga, Shatrunjaya/Palitana, Shamlaji, Ambaji, Mahakali
// Pavagadh [UNESCO], Dakor Ranchhodrai, Bahucharaji) + the sacred-temples-of-gujarat circuit
// and route map; the existing Somnath and Dwarkadhish are cross-linked in (10 stops). Catalog
// now 588 temples × 9 locales, 38 circuits. Purge caches so returning visitors get the new
// pages and the updated Somnath/Dwarka circuit lists. (Narration audio follows next.)
// v91: narration audio generated for the 8 Sacred Temples of Gujarat in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play. (Odia stays
// text-only.) Purge caches so returning visitors get the audio-enabled pages.
// v92: new content — the 39th circuit, Temples of Madhya Pradesh. 8 new temples in all 9 locales
// (Kandariya Mahadeva, Lakshmana, Vishvanatha, Chaturbhuj [Khajuraho, UNESCO Western Group];
// Kal Bhairav [Ujjain]; Bhojeshwar [Bhojpur]; Sharda Devi [Maihar]; Teli ka Mandir [Gwalior]) +
// the temples-of-madhya-pradesh circuit and route map; the existing Mahakaleshwar, Omkareshwar
// and Harsiddhi are cross-linked in (11 stops). Catalog now 596 temples × 9 locales, 39 circuits.
// Purge caches so returning visitors get the new pages and the updated jyotirlinga/shakti circuit
// lists. (Narration audio follows next.)
// v93: narration audio generated for the 8 Temples of Madhya Pradesh in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play. (Odia stays
// text-only.) Purge caches so returning visitors get the audio-enabled pages.
// v94: the Vishvanatha Khajuraho temple gained a real Creative-Commons hero photo (Wikimedia,
// CC BY-SA) from the scoped MP media run and it is synced to R2; the other 7 MP temples had no
// qualifying CC photo and keep the placeholder + audio-only player. Purge caches so returning
// visitors see the new hero.
// v95: new content — the 40th circuit, Temples of Uttar Pradesh. 8 new temples in all 9 locales
// (Krishna Janmabhoomi [Mathura], Ram Mandir [Ayodhya], Banke Bihari + Govind Dev [Vrindavan],
// Sankat Mochan + Annapurna [Varanasi], Gorakhnath [Gorakhpur], Vindhyavasini [Vindhyachal]) +
// the temples-of-uttar-pradesh circuit and route map; the existing Kashi Vishwanath, Vishalakshi
// and Madhaveswari (Prayag) are cross-linked in (11 stops). Catalog now 604 temples × 9 locales,
// 40 circuits. Purge caches so returning visitors get the new pages and the updated Kashi/Prayag
// circuit lists. (Narration audio follows next.)
// v96: narration audio generated for the 8 Temples of Uttar Pradesh in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play. (Odia stays
// text-only.) Purge caches so returning visitors get the audio-enabled pages.
// v97: new content — the 41st circuit, Temples of Uttarakhand (Dev Bhoomi). 8 new temples in all
// 9 locales (Yamunotri + Gangotri Char Dham river-sources, Tungnath [Pancha Kedar], Neelkanth
// Mahadev, Mansa Devi + Chandi Devi [Haridwar], Daksheshwar Mahadev [Kankhal], Jageshwar Dham) +
// the temples-of-uttarakhand circuit and route map; the existing Kedarnath and Badrinath are
// cross-linked in (10 stops). Catalog now 612 temples × 9 locales, 41 circuits. Purge caches so
// returning visitors get the new pages and the updated Kedarnath/Badrinath circuit lists.
// (Narration audio follows next.)
// v98: narration audio generated for the 8 Temples of Uttarakhand in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play. (Odia stays
// text-only.) Purge caches so returning visitors get the audio-enabled pages.
// v99: the Mansa Devi (Haridwar) temple gained a real Creative-Commons hero photo + Ken Burns
// video (Wikimedia, CC BY-SA) from the scoped Uttarakhand media run, synced to R2; the other 7
// Uttarakhand temples had no qualifying CC photo and keep the placeholder + audio-only player.
// Purge caches so returning visitors see the new hero/video.
// v100: new content — the 42nd circuit, Temples of Himachal Pradesh. 8 new temples in all 9 locales
// (Naina Devi, Chintpurni, Chamunda Devi, Brijeshwari [Kangra], Baijnath [1204 CE Nagara], Bijli
// Mahadev [Kullu], Bhimakali [Sarahan kath-kuni tower], Hidimba Devi [1553 Manali pagoda]) + the
// temples-of-himachal-pradesh circuit and route map; the existing Jwalamukhi is cross-linked in
// (9 stops). Catalog now 620 temples × 9 locales, 42 circuits. Purge caches so returning visitors
// get the new pages and the updated Jwalamukhi circuit list. (Narration audio follows next.)
// v101: narration audio generated for the 8 Temples of Himachal Pradesh in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play. (Odia stays
// text-only.) Purge caches so returning visitors get the audio-enabled pages.
// v102: new content — the 43rd circuit, Temples of Jammu & Kashmir. 8 new temples in all 9 locales
// (Vaishno Devi, Amarnath, Shankaracharya [Srinagar], Kheer Bhawani, Raghunath [Jammu], Martand
// Sun Temple [8th-c ASI ruin], Shiv Khori, Bahu Mata) + the temples-of-jammu-kashmir circuit and
// route map; the existing Sharada Peeth is cross-linked in (9 stops). Catalog now 628 temples × 9
// locales, 43 circuits. Purge caches so returning visitors get the new pages and the updated
// Sharada Peeth circuit list. (Narration audio follows next.)
// v103: narration audio generated for the 8 Temples of Jammu & Kashmir in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play. (Odia stays
// text-only.) Purge caches so returning visitors get the audio-enabled pages.
// v104: real Creative-Commons hero photo rendered for raghunath-jammu (the Dogra temple complex;
// Wikimedia CC BY-SA) and synced to R2 — its page now shows a photo instead of the placeholder
// gopuram. The other 7 J&K temples keep the honest placeholder (no qualifying CC photo — the
// external media ceiling). Purge caches so returning visitors get the new hero.
// v105: new content — the 44th circuit, Temples of Goa. 8 new temples in all 9 locales (Mangueshi,
// Mahalasa, Nagesh, Ramnath, Shantadurga — the Ponda Saraswat shrines; Saptakoteshwar [Kadamba
// deity rebuilt by Shivaji 1668]; Mahadeva at Tambdi Surla [12th-c Kadamba basalt, the oldest
// surviving temple in Goa]; riverside Damodar) + the temples-of-goa circuit and route map. Catalog
// now 636 temples × 9 locales, 44 circuits. Purge caches so returning visitors get the new pages.
// (Narration audio follows next.)
// v106: narration audio generated for the 8 Temples of Goa in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play. (Odia stays
// text-only.) Purge caches so returning visitors get the audio-enabled pages.
// v107: new content — the 45th circuit, Temples of Northeast India. 8 new temples in all 9 locales
// (Umananda, Navagraha, Hayagriva Madhava, Mahabhairav in Assam; Tripura Sundari + Unakoti in
// Tripura; Govindajee in Manipur; Malinithan in Arunachal) + the temples-of-northeast-india circuit
// and route map; the existing Kamakhya is cross-linked in (9 stops). Catalog now 644 temples × 9
// locales, 45 circuits. Purge caches so returning visitors get the new pages and the updated
// Kamakhya circuit list. (Narration audio follows next.)
// v108: narration audio generated for the 8 Temples of Northeast India in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play. (Odia stays
// text-only.) Purge caches so returning visitors get the audio-enabled pages.
// v109: real Creative-Commons hero photo rendered for hayagriva-madhava-hajo (the stone temple at
// Hajo; Wikimedia CC BY-SA) and synced to R2 — its page now shows a photo. The other 7 Northeast
// temples keep the honest placeholder (no qualifying CC photo — the external media ceiling). Purge
// caches so returning visitors get the new hero.
// v110: Temples of Bihar & Jharkhand added (46th circuit) — 8 new temples in all 9 locales
// (Mundeshwari, Vishnupad/Gaya, Patan Devi/Patna, Mahabodhi/Bodh Gaya, Rajrappa Chhinnamasta,
// Basukinath, Jagannath/Ranchi, Deori) + the temples-of-bihar-jharkhand circuit (overview + route
// map), with Mangala Gauri (Gaya) and Baidyanath (Deoghar) cross-linked (10 stops). Catalog now
// 652 temples × 9 locales, 46 circuits. Purge caches so returning visitors get the new pages.
// v111: narration audio generated for the 8 Temples of Bihar & Jharkhand in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play. (Odia stays
// text-only.) Purge caches so returning visitors get the audio-enabled pages.
// v112: real Creative-Commons hero photo + Ken Burns video rendered for mahabodhi-bodhgaya (the
// UNESCO World Heritage temple at Bodh Gaya; Wikimedia CC BY-SA / CC BY) and synced to R2 — its
// page now shows a photo and video. The other 7 Bihar & Jharkhand temples keep the honest
// placeholder (no qualifying CC photo — the external media ceiling). Purge caches for the new media.
// v113: Temples of Chhattisgarh added (47th circuit) — 8 new temples in all 9 locales (Sirpur Laxman,
// Rajivlochan/Rajim, Bhoramdeo, Mahamaya/Ratanpur, Shivrinarayan, Bamleshwari, Danteshwari, Bhuteshwarnath)
// + the temples-of-chhattisgarh circuit (overview + route map). Catalog now 660 temples × 9 locales,
// 47 circuits. Purge caches so returning visitors get the new pages.
// v114: narration audio generated for the 8 Temples of Chhattisgarh in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play. (Odia stays
// text-only.) Purge caches so returning visitors get the audio-enabled pages.
// v115: real Creative-Commons hero photos + Ken Burns videos rendered for bhoramdeo-kawardha and
// mahamaya-ratanpur (Wikimedia CC) and synced to R2 — their pages now show a photo and video. The
// other 6 Chhattisgarh temples keep the honest placeholder (no qualifying CC photo — the external
// media ceiling). Purge caches for the new media.
// v116: Temples of Haryana & Punjab added (48th circuit) — 8 new temples in all 9 locales
// (Sthaneshwar & Bhadrakali/Kurukshetra, Mansa Devi/Panchkula, Sheetla Mata/Gurugram, Durgiana/Amritsar,
// Devi Talab/Jalandhar, Ram Tirath, Achaleshwar/Batala) + the temples-of-haryana-punjab circuit
// (overview + route map). Catalog now 668 temples × 9 locales, 48 circuits. Purge caches for the new pages.
// v117: narration audio generated for the 8 Temples of Haryana & Punjab in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play. (Odia stays
// text-only.) Purge caches so returning visitors get the audio-enabled pages.
// v118: real Creative-Commons hero photos landed for 2 of the 8 Haryana & Punjab temples
// (mansa-devi-panchkula, ram-tirath-amritsar) and synced to R2 — their pages now show a photo.
// The other 6 keep the honest placeholder gopuram SVG (no qualifying CC photo — the external media
// ceiling); no videos (none reached the ≥3-photo bar). Purge caches for the new media.
// v119: Sacred Temples of Maharashtra added (49th circuit) — 8 new temples in all 9 locales
// (Pandharpur Vithoba, Tuljapur Bhavani, Saptashrungi/Vani, Khandoba/Jejuri, Shani Shingnapur,
// Shirdi Sai, Siddhivinayak/Mumbai, Aundha Nagnath) + the sacred-temples-of-maharashtra circuit
// (overview + route map). Catalog now 676 temples × 9 locales, 49 circuits. Purge caches for new pages.
// v120: narration audio generated for the 8 Sacred Temples of Maharashtra in all 8 narrated locales
// (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play. (Odia text-only.)
// Purge caches so returning visitors get the audio-enabled pages.
// v121: real Creative-Commons hero photos + Ken Burns videos landed for 2 of the 8 Maharashtra temples
// (pandharpur-vithoba, aundha-nagnath) and synced to R2 — their pages now show a photo and video. The
// other 6 keep the honest placeholder gopuram SVG (no qualifying CC photo — the external media ceiling).
// Purge caches for the new media.
// v122: temple detail page reordered — "Why this temple matters" + "Planning your darshan"
// now lead the page directly under the title (first substantive info a visitor sees, owner
// request). Maps improved: clearer state boundary lines + state names, and a new major-cities
// layer (dots + labels) on every circuit route map and per-temple locator for orientation.
// Cached HTML + CSS changed, so purge so returning visitors get the new layout and maps.
// v123: Panch Kedar & Panch Badri circuit added (50th circuit) — 7 new Garhwal Himalayan
// shrines in all 9 locales (Rudranath, Madhyamaheshwar, Kalpeshwar; Adi Badri, Yogdhyan Badri,
// Bhavishya Badri, Vriddha Badri) + the panch-kedar-panch-badri circuit (overview + route map),
// cross-linking the existing Kedarnath, Tungnath and Badrinath. Catalog now 683 temples × 9
// locales, 50 circuits. Purge caches for the new pages.
// v124: narration audio generated for the 7 Panch Kedar & Panch Badri temples in all 8 narrated
// locales (en, ta, te, kn, ml, hi, bn, mr) and synced to R2 — their Listen players now play.
// (Odia text-only.) No qualifying Creative-Commons photo exists for these remote Himalayan trek
// shrines, so all 7 keep the placeholder gopuram SVG + audio-only player (the external media
// ceiling). Purge caches so returning visitors get the audio-enabled pages.
// v125: two canonical pilgrimage circuits added (51st, 52nd) from existing temples — Chota Char
// Dham (Yamunotri, Gangotri, Kedarnath, Badrinath — the Himalayan four abodes) and Sapta Puri
// (the seven moksha-giving cities: Ayodhya, Mathura, Haridwar, Kashi, Kanchi, Ujjain, Dwarka).
// Curation circuits (no new temples); 11 stops cross-linked. Catalog now 683 temples × 9 locales,
// 52 circuits. Purge caches for the new circuit pages + the stops' updated circuit chips.
// v126: Celebrated Hanuman Temples of India circuit (53rd) — 8 new temples (Hanuman Garhi,
// Salasar Balaji, Jakhu, Sarangpur Kashtabhanjan, Namakkal Anjaneyar, Yantrodharaka Hampi,
// Kondagattu, Panchamukhi Mantralayam) across 7 states + the existing Sankat Mochan, all 9
// locales. Catalog now 691 temples × 9 locales, 53 circuits. Purge for the new pages.
// v127: narration audio for the 8 new Hanuman temples (8 narrated locales; Odia text-only) +
// a real hero photo and Ken Burns video for Jakhu (Shimla) where qualifying CC photos exist;
// the other 7 keep the placeholder gopuram SVG + audio-only player (external media ceiling).
// v128: Celebrated Ganesha Temples of India circuit (54th) — 8 new temples beyond the
// Ashtavinayaka (Dagdusheth Pune, Moti Dungri Jaipur, Trinetra Ranthambore, Khajrana Indore,
// Kanipakam, Ucchi Pillayar Trichy, Manakula Vinayagar Puducherry, Pillayarpatti) across 6
// states + the existing Siddhivinayak, all 9 locales. Catalog now 699 temples × 9 locales, 54
// circuits. Purge for the new pages.
// v129: Celebrated Devi Temples of India circuit (55th) — 8 new Goddess shrines beyond the
// Shakti Peethas (Attukal Thiruvananthapuram, Mookambika Kollur, Mangaladevi Mangaluru, Gnana
// Saraswati Basar, Vindhyavasini Vindhyachal, Annapurna Varanasi, Kaila Devi Karauli, Mumba Devi
// Mumbai) across 6 states + the existing Chamundeshwari, all 9 locales. Catalog now 707 temples
// × 9 locales, 55 circuits. Purge for the new pages.
// v130: Devi circuit narration audio (8 narrated locales; Odia text-only) synced to R2, plus a
// real hero photo + Ken Burns video for Mookambika (Kollur) where qualifying CC photos exist;
// the other 7 Devi temples keep the placeholder gopuram SVG + audio-only player (external ceiling).
// v131: Celebrated Sun Temples of India circuit (56th) — 8 new Surya temples (Katarmal Almora,
// Unao Datia, Jhalrapatan, Surya Pahar Goalpara, Deo Aurangabad, Dakshinark Gaya, Arasavalli,
// Gollala Mamidada) across 8 states + the existing Konark, Modhera, Martand and Suryanar Koil,
// all 9 locales. Catalog now 715 temples × 9 locales, 56 circuits. Purge for the new pages.
// v132: Sun circuit narration audio (8 narrated locales; Odia text-only) synced to R2, plus a real
// hero photo + Ken Burns video for Jhalrapatan where qualifying CC photos exist; the other 7 Sun
// temples keep the placeholder gopuram SVG + audio-only player (external media ceiling).
// v133: Celebrated Narasimha Temples of India circuit (57th) — 8 new standalone man-lion kshetras
// (Mangalagiri Panakala, Antarvedi, Kadiri, Vedadri, Dharmapuri, Mattapalli, Namakkal rock-cut cave,
// Nrusinghanath Odisha) across AP/TG/TN/Odisha + the existing Simhachalam, Yadadri and Sholingur
// cross-linked, all 9 locales. Distinct from the nine Ahobilam shrines. Catalog now 723 temples ×
// 9 locales, 57 circuits. Purge for the new pages.
// v134: Narasimha circuit narration audio (8 narrated locales; Odia text-only) synced to R2. No
// qualifying CC photos for any of the 8 new temples → all keep the placeholder gopuram SVG +
// audio-only player (external media ceiling); no new hero/video. Restores the photo-audit index.
// v135: Celebrated Rama Temples of India circuit (58th) — 8 new Rama/Sita temples (Kalaram Nashik,
// Ramtek, Orchha Ram Raja, Chitrakoot Kamadgiri, Vontimitta Kodandarama, Ramaswamy Kumbakonam,
// Kothandaramar Dhanushkodi, Sitamarhi Janaki) + the existing Ayodhya Ram Mandir, Bhadrachalam,
// Triprayar, Jammu Raghunath and Hampi Kodandarama cross-linked, all 9 locales. Strictly devotional.
// Catalog now 731 temples × 9 locales, 58 circuits. Purge for the new pages.
// v136: Rama circuit narration audio (8 narrated locales; Odia text-only) synced to R2. No
// qualifying CC photos for any of the 8 new temples → all keep the placeholder gopuram SVG +
// audio-only player (external media ceiling); no new hero/video. Restores the photo-audit index.
// v137: Celebrated Dattatreya Temples of India circuit (59th) — 8 new Datta kshetras (Ganagapur,
// Narsobawadi, Audumbar, Akkalkot Swami Samarth, Girnar paduka shrine, Pithapuram Sripada
// Srivallabha, Kuravpur, Mahur Datta Shikhar), all 9 locales. The great seats of Dattatreya and
// his avatars. Strictly devotional. Catalog now 739 temples × 9 locales, 59 circuits. Purge for
// the new pages.
// v138: Dattatreya circuit narration audio (8 narrated locales; Odia text-only) synced to R2. No
// qualifying CC photos for any of the 8 new temples → all keep the placeholder gopuram SVG +
// audio-only player (external media ceiling); no new hero/video. Restores the photo-audit index.
// v139: Celebrated Krishna Temples of India circuit (60th) — 8 new Krishna/Radha kshetras (Pandharpur
// Vitthal, Bet Dwarka, Dwarkadhish Kankroli, Rajagopalaswamy Mannargudi, Venugopalaswamy Gopalaswamy
// Betta, Jaganmohini Kesava Ryali, Radha Raman Vrindavan, Barsana Radha Rani) + the existing Dwarka,
// Nathdwara Srinathji, Udupi, Guruvayur, Mathura Janmabhoomi and Banke Bihari cross-linked, all 9
// locales. Strictly devotional. Catalog now 747 temples × 9 locales, 60 circuits. Purge for the new
// pages + the 6 cross-linked temple pages (new circuit chip).
// v140: Krishna circuit narration audio (8 narrated locales; Odia text-only) synced to R2, plus a
// real Ken Burns video for rajagopalaswamy-mannargudi (qualifying CC photos). The other 7 new temples
// keep the placeholder gopuram SVG + audio-only player (external media ceiling). Restores photo-audit.
// v141: Sacred Naga Temples of India (61st circuit) — 8 new serpent temples (Mannarasala, Nagaraja
// Nagercoil, Ananthapura Lake, Kudupu Ananthapadmanabha, Nagoba Keslapur, Nagchandreshwar Ujjain,
// Gogaji Gogamedi, Nagavasuki Prayagraj) + Kukke Subramanya cross-linked, all 9 locales. Strictly
// devotional; Gond/Adivasi (Nagoba) and folk (Gogaji) traditions handled respectfully. Purge for the
// new circuit + temple pages + the Kukke page (new circuit chip).
// v142: Naga circuit narration audio (8 narrated locales; Odia text-only) synced to R2, plus a real
// Ken Burns video for nagaraja-nagercoil (qualifying CC photos). The other 7 new temples keep the
// placeholder gopuram SVG + audio-only player (external media ceiling). Restores photo-audit.
// v143: Celebrated Lakshmi Temples of India (62nd circuit) — 8 new Lakshmi/Mahalakshmi temples
// (Ashtalakshmi Chennai, Padmavathi Tiruchanur, Sripuram Vellore, Kanaka Mahalakshmi Visakhapatnam,
// Mahalakshmi Mumbai, Ashtalakshmi Hyderabad, Lakshmi Devi Doddagaddavalli, Lakshmi-Narayan Birla
// Delhi) + Kolhapur Mahalakshmi cross-linked, all 9 locales. Strictly devotional; modern foundations
// honestly dated. Purge for the new circuit + temple pages + the Kolhapur page (new circuit chip).
// v144: Lakshmi circuit narration audio (8 narrated locales; Odia text-only) synced to R2, plus a real
// Ken Burns video for lakshminarayan-birla-delhi (qualifying CC photos). The other 7 new temples keep
// the placeholder gopuram SVG + audio-only player (external media ceiling). Restores photo-audit.
// v145: Celebrated Venkateswara (Balaji) Temples of India (63rd circuit) — 7 new Venkateswara/Balaji
// temples (Dwaraka Tirumala, Srinivasa Mangapuram, Appalayagunta, Narayanavanam, Chilkur Balaji,
// Ketkawale Balaji near Pune, Karkala Venkataramana) + Tirumala cross-linked, all 9 locales. Strictly
// devotional; modern foundations honestly dated. Purge for the new circuit + temple pages + Tirumala.
// v146: Venkateswara circuit narration audio (8 narrated locales; Odia text-only) synced to R2, plus a
// real Ken Burns video for srinivasa-mangapuram (qualifying CC photos). The other 6 new temples keep the
// placeholder gopuram SVG + audio-only player (external media ceiling). Restores photo-audit.
// v147: Celebrated Durga Temples of India (64th circuit) — 8 new Durga/Shakti temples (Ambaji, Chintpurni,
// Naina Devi, Brajeshwari Kangra, Chamunda Devi Kangra, Mansa Devi Chandigarh, Tarapith, Ekvira Karla) +
// 5 iconic cross-links (Vaishno Devi, Chamundeshwari, Kanaka Durga, Tuljapur Bhavani, Mahakali Pavagadh),
// all 9 locales. Strictly devotional; Shakti-Peetha traditions told reverently, non-peethas not mislabelled.
// Purge for the new circuit + temple pages + the 5 cross-linked anchor pages (new circuit chip).
// v148: Durga circuit narration audio (8 narrated locales; Odia text-only) synced to R2. No new temple
// cleared the CC-photo hero/video gate this round, so all 8 keep the placeholder gopuram SVG + audio-only
// player (external media ceiling). Restores photo-audit.
// v149: Chinese (Mandarin, Simplified; locale `zh`) added as a 10th locale on owner request (significant
// China traffic). All 778 temples + 64 circuits machine-translated (Google Cloud Translation) and
// integrated; UI strings, astrology/parihara labels and the onboarding language picker localized to zh.
// zh ships text-only for now (no narration audio/video yet — the Listen player shows the "coming soon"
// fallback, same pattern as Odia). Purge so every client picks up the new zh pages + picker entry.
// v150: 65th circuit — Celebrated Shiva Temples of India (great Shiva temples beyond the twelve
// Jyotirlingas). 8 new temples (lingaraj-bhubaneswar, gokarna-mahabaleshwar, murudeshwar,
// kotilingeshwara-kolar, kopeshwar-khidrapur, ambarnath-shiva, tambdi-surla-mahadeva,
// koteshwar-mahadev-kutch) in all 10 locales + 5 cross-linked anchors; 13-stop circuit. Modern layers
// kept distinct from ancient shrines; honest coordinates. Purge for the new circuit + temple pages.
// v151: narration audio for the 8 Shiva temples × 8 voiced locales (en,ta,te,kn,ml,hi,bn,mr) — the
// Listen player now plays them instead of the "coming soon" fallback. New mp3 asset URLs → purge.
// v152: 66th circuit — Celebrated Murugan Temples (great Murugan shrines beyond the six abodes).
// 8 new temples (vadapalani, marudamalai, kundrakudi, vayalur, thiruporur, sikkal-singaravelar,
// kataragama, ratnagiri) in all 10 locales + the kukke-subramanya anchor; 9-stop circuit spanning
// Tamil Nadu, Karnataka and Sri Lanka. Modern/medieval layers kept honest; Kataragama coord
// town-level and kept strictly devotional. Purge for the new circuit + temple pages.
// v153: narration audio for the 8 Murugan temples × 8 voiced locales — the Listen player now plays
// them instead of the "coming soon" fallback. New mp3 asset URLs → purge.
// v154: Listen-page byte-budget fix. The "coming soon" (upcoming) list is now lazy-loaded through
// /listen/<locale>.json (shape changed from a bare array to {ready, upcoming}) instead of serialized
// in full — the text-only locales (or, zh) had been inlining all ~794 temples, pushing or/listen to
// ~573 KB (96% of budget); it is now ~90 KB. MUST purge so returning clients drop the old array-shaped
// cached JSON that the new player cannot read.
// v155: 67th circuit — Celebrated Saraswati Temples (the goddess of learning; completes the Tridevi
// with the Lakshmi + Durga circuits). 3 new temples (koothanur, panachikkad, wargal) + 5 cross-linked
// Sharada/Saraswati anchors; 8-stop circuit. Also removed two duplicate temples (mookambika-kollur,
// basara-saraswati) and their stale pages. Purge for the new/removed pages.
// v156: 68th circuit — Sacred Temples of Telangana (state sampler, filling the Telangana gap in the
// "Sacred Temples of <state>" series). 3 new temples (vemulawada-rajarajeswara, komuravelli-mallanna,
// keesaragutta-ramalingeswara) + 9 cross-linked iconic anchors; 12-stop circuit. Purge for new pages.
// v157: 69th circuit — Sacred Temples of Andhra Pradesh (completes the two Telugu states' samplers).
// 3 new temples (mantralayam-raghavendra, yaganti-uma-maheswara, mahanandi-mahanandiswara) + 9
// cross-linked iconic anchors (Tirumala, Srisailam, Simhachalam, ...); 12-stop circuit. Purge for new pages.
// v158: 70th circuit — Pallava Temples and Monuments (dynastic/architectural; the cradle of Dravidian
// architecture). 3 new entries (mandagapattu-trimurti, pancha-rathas-mahabalipuram, panamalai-
// talagirisvara) + adopted the orphan UNESCO shore-temple-mahabalipuram; 8-stop circuit. Purge for new pages.
// v159: 71st circuit — Sacred Temples of Karnataka (living-pilgrimage sampler: coast, Malnad, Mysore,
// north). 3 new entries (saundatti-yellamma, banavasi-madhukeshwara, idagunji-mahaganapati) + 14-stop
// circuit; also deduped 3 duplicate temple pairs (gokarna/murudeshwar/pandharpur). Purge for new pages.
// v160: 72nd circuit — Western Chalukya Temples (Kalyani Chalukya soapstone masterpieces, the bridge
// Badami→Hoysala). 8 new entries (itagi-mahadeva, lakkundi-kasivisvesvara, gadag-trikuteshwara,
// dambal-doddabasappa, hangal-tarakeshwara, haveri-siddhesvara, balligavi-kedareshwara,
// kuruvatti-mallikarjuna) + 8-stop circuit. Purge for new pages.
// v161: Chausath Yogini Temples circuit (73rd) — the rare circular hypaethral
// Yogini shrines. 4 new entries (chausath-yogini-khajuraho, -ranipur-jharial,
// -bhedaghat, -mitaoli) + 5-stop circuit (gathering the existing Hirapur).
// Purge for new pages.
// v162: Hemadpanti Temples circuit (74th) — the Deccan black-basalt, star-plan
// Yadava-era temples. 3 new entries (gondeshwar-sinnar, daitya-sudan-lonar,
// markanda-chamorshi) + 6-stop circuit (gathering aundha-nagnath, kopeshwar-
// khidrapur, ekaveera-mahur). Text-only (audio generation paused). Purge for new pages.
// v163: Maru-Gurjara Temples circuit (75th) — the ornate Western Indian style of
// Gujarat & Rajasthan. 3 new entries (rudra-mahalaya-siddhpur, kiradu-temples-barmer,
// sachiya-mata-osian) + 5-stop circuit (gathering modhera-sun-temple, somnath-
// prabhas-patan). Text-only. Purge for new pages.
// v164: Dashavatara Temples circuit (76th) — one temple per avatar of Vishnu. 4 new
// entries (vedanarayana-nagalapuram/Matsya, srikurmam-kurmanatha/Kurma,
// parashurama-chiplun/Parashurama, kalki-mandir-jaipur/Kalki) + 10-stop circuit
// (gathering thiruvidanthai, ahobilam, thrikkakara, ayodhya, mathura, bodhgaya).
// Text-only. Purge for new pages.
// v165: Dasha Mahavidya Temples circuit (77th) — the ten Wisdom Goddesses. 2 new
// entries (pitambara-peeth-datia/Bagalamukhi+Dhumavati, bagalamukhi-nalkheda) +
// 7-stop circuit (gathering dakshineswar-kali, ma-tara-tarapith, tripura-sundari-
// udaipur, rajrappa-chhinnamasta, kamakhya-guwahati). Text-only. Purge for new pages.
// v166: Rock-Cut Temples circuit (78th) — temples carved from living rock. 2 new UNESCO
// entries (ellora-kailasa, elephanta-trimurti) + 7-stop circuit (gathering
// mandagapattu-trimurti, pancha-rathas-mahabalipuram, namakkal-narasimha,
// badami-cave-temples, girijatmaj-lenyadri). Text-only. Purge for new pages.
const VERSION = 'v166';
const SHELL = `temple-shell-${VERSION}`;
const RUNTIME = `temple-runtime-${VERSION}`;
// Version-INDEPENDENT: holds content the user explicitly downloaded for offline
// use. Never purged on activate, so a bumped service worker can't wipe a
// pilgrim's saved circuit. Managed from the page via the Cache API.
const OFFLINE = 'temple-offline';
// Cross-origin hosts that serve downloadable media (narration audio, hero
// photos). Requests to these are served from the OFFLINE cache when present.
const MEDIA_HOSTS = ['audio.dsquaregee.com', 'media.dsquaregee.com'];
const PRECACHE = ['/', '/offline/', '/manifest.webmanifest', '/icon.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== SHELL && k !== RUNTIME && k !== OFFLINE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

// --- Festival push reminders -------------------------------------------------
// Payload-free Web Push: the push Worker sends a tickle near each festival; we
// show a localized notification that opens the Festivals page. The locale is
// remembered in a cache entry the opt-in writes (the push event carries no
// data), defaulting to English.
const PUSH_LOCALE_KEY = '/__push-locale';
const PUSH_TEXT = {
  en: { title: 'Temple festivals', body: 'An upcoming festival — tap for the dates.' },
  ta: { title: 'கோயில் விழாக்கள்', body: 'வரவிருக்கும் விழா — தேதிகளைக் காண தட்டவும்.' },
  te: { title: 'ఆలయ పండుగలు', body: 'రాబోయే పండుగ — తేదీల కోసం నొక్కండి.' },
  kn: { title: 'ದೇವಾಲಯ ಹಬ್ಬಗಳು', body: 'ಮುಂಬರುವ ಹಬ್ಬ — ದಿನಾಂಕಗಳಿಗೆ ಟ್ಯಾಪ್ ಮಾಡಿ.' },
  ml: { title: 'ക്ഷേത്ര ഉത്സവങ്ങൾ', body: 'വരാനിരിക്കുന്ന ഉത്സവം — തീയതികൾക്കായി ടാപ്പ് ചെയ്യുക.' },
  hi: { title: 'मंदिर उत्सव', body: 'आगामी उत्सव — तिथियों के लिए टैप करें।' },
};

self.addEventListener('message', (event) => {
  const data = event.data;
  if (data && data.type === 'push-locale' && typeof data.locale === 'string') {
    event.waitUntil(
      caches
        .open(OFFLINE)
        .then((cache) => cache.put(PUSH_LOCALE_KEY, new Response(data.locale)))
        .catch(() => {})
    );
  }
});

async function pushLocale() {
  try {
    const cache = await caches.open(OFFLINE);
    const hit = await cache.match(PUSH_LOCALE_KEY);
    if (hit) {
      const loc = (await hit.text()).trim();
      if (PUSH_TEXT[loc]) return loc;
    }
  } catch (_) {
    /* fall through to default */
  }
  return 'en';
}

self.addEventListener('push', (event) => {
  event.waitUntil(
    (async () => {
      const loc = await pushLocale();
      const text = PUSH_TEXT[loc] || PUSH_TEXT.en;
      await self.registration.showNotification(text.title, {
        body: text.body,
        icon: '/icon.svg',
        badge: '/icon.svg',
        tag: 'temple-festival',
        data: { url: `/${loc}/festivals/` },
      });
    })()
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          client.navigate(target).catch(() => {});
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    })
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  const isMedia = MEDIA_HOSTS.includes(url.hostname);
  if (!sameOrigin && !isMedia) return;

  // Downloaded cross-origin media (narration audio, hero photos): serve from the
  // offline cache when it was explicitly downloaded, else go to the network.
  if (isMedia) {
    event.respondWith(
      caches.open(OFFLINE).then(async (cache) => {
        const hit = await cache.match(request, { ignoreVary: true });
        return hit || fetch(request);
      })
    );
    return;
  }

  // Navigations → offline download first, then stale-while-revalidate.
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const offline = await caches.open(OFFLINE);
        const downloaded = await offline.match(request, { ignoreVary: true });
        if (downloaded) return downloaded;
        const cache = await caches.open(RUNTIME);
        const cached = await cache.match(request);
        const network = fetch(request)
          .then((res) => {
            if (res && res.ok) cache.put(request, res.clone());
            return res;
          })
          // Offline and never-visited: show the branded offline page rather
          // than a browser error. Precached in SHELL, so it's always available.
          .catch(() => cached || caches.match('/offline/'));
        return cached || network;
      })()
    );
    return;
  }

  // Same-origin static assets → offline download first, then cache-first.
  if (/\.(?:js|css|svg|png|jpg|jpeg|avif|webp|woff2?|json)$/.test(url.pathname)) {
    event.respondWith(
      (async () => {
        const offline = await caches.open(OFFLINE);
        const downloaded = await offline.match(request, { ignoreVary: true });
        if (downloaded) return downloaded;
        const cache = await caches.open(RUNTIME);
        const cached = await cache.match(request);
        if (cached) return cached;
        const res = await fetch(request);
        if (res && res.ok) cache.put(request, res.clone());
        return res;
      })()
    );
  }
});
