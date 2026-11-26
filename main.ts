// China in Numbers — the entry program (Node 22, standard library only).
//
// The site lives in app/ beside this file: plain static files a browser opens
// at app/index.html (ES modules, CSS, no build step), every figure held in its
// own data.js, nothing it runs, styles or shows loaded over the network.
// This program hands the site in: it copies app/ and screenshots/ from beside
// this file into the output directory and writes /output/dossier.json, the
// summary the judge reads (the screenshots, the first load's files and bytes,
// and the source), using the vendored make.fun library. Leave
// vendor/makefun-frontend.ts exactly as the kit shipped it: the scorer rebuilds
// dossier.json with its own copy and compares the two byte for byte.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// then serve the result, or serve app/ directly with `node serve.ts` and open
// http://localhost:8080. Inside the grader, MAKEFUN_OUTPUT_DIR is unset and
// /output is used instead.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps, from the kit's reference/gate.json. Only
// text_max_bytes changes the dossier's bytes; the other caps refuse an entry
// the scorer would refuse anyway: more than 4 screenshots, or one over
// 256 KiB; more than 993 files and directories in app/, or 16 MiB of app
// files in all. app/ shares /output's own 1,000-entry, 64 MiB cap with
// screenshots/ and dossier.json, so there is room to spare here.
const DOSSIER_OPTIONS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function copyDir(name) {
  const from = join(here, name);
  if (!existsSync(from)) return 0;
  cpSync(from, join(out, name), { recursive: true });
  return readdirSync(from).length;
}

mkdirSync(out, { recursive: true });
if (!existsSync(join(here, 'app', 'index.html'))) {
  throw new Error('app/index.html is missing: the site cannot be handed in without it.');
}
const appEntries = copyDir('app');
const shotEntries = copyDir('screenshots');

writeFileSync(join(out, 'dossier.json'), buildDossier(out, DOSSIER_OPTIONS));

console.log(
  `China in Numbers: copied ${appEntries} app entries and ${shotEntries} screenshots to ${out}, dossier.json written.`,
);
