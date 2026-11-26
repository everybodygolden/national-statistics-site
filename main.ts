// Tally UK — hands in the national statistics site for the make.fun bounty (Node 22, standard library only).
//
// The site is app/: static files a browser opens at app/index.html, with no build step and no network requests
// (classic deferred scripts, so it also works straight from disk). This program copies app/ and screenshots/ to
// /output and writes /output/dossier.json with the vendored make.fun library, which must stay byte for byte as
// shipped in the kit.
//
// Locally: `node serve.ts` serves the site on http://localhost:8080, and
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// writes the hand-in to ./out instead of /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's caps: text_max_bytes shapes the dossier text; the others refuse what the scorer would refuse
// (more than 4 screenshots or one over 256 KiB; more than 993 entries or 16 MiB in app/).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
console.log(`Wrote ${join(out, 'dossier.json')}`);
