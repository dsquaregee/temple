// Remove the per-route React Server Component payloads (`index.txt`) that
// `next build` with `output: 'export'` emits next to every `index.html`.
//
// WHY: Cloudflare Workers Static Assets caps a deployment at 20,000 files. With
// 10 locales × ~950 routes the export emits ~9,500 HTML + ~9,500 `.txt` payloads
// and crosses that cap, so the deploy silently fails. The `.txt` files are only
// used to make client-side <Link> navigation a soft (RSC) transition; without
// them Next falls back to a normal full-document navigation, which is correct
// for this multi-page static site (the service worker already makes repeat
// navigations instant via stale-while-revalidate). Dropping them ~halves the
// file count and leaves room for the catalogue to keep growing.
//
// Only `index.txt` files are removed — real text assets (robots.txt, offline
// JSON manifests, sitemaps) have other names and are left untouched.
import { readdirSync, statSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'out');

let removed = 0;
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (entry === 'index.txt') {
      rmSync(p);
      removed++;
    }
  }
}

try {
  walk(outDir);
  console.log(`trim-rsc: removed ${removed} RSC payload (index.txt) files from out/`);
} catch (e) {
  // Never fail the build over this cleanup — a failed trim just risks the file cap.
  console.error(`trim-rsc: skipped (${e.message})`);
}
