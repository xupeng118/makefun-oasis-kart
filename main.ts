// Oasis Kart Grand Prix — hand-in program (Node 22.18+, standard library only).
//
// The game itself is game/index.html: one self-contained page a desktop
// browser plays offline, no build step and no network request. This program
// packages it for the make.fun kart racer bounty: it copies game/ and
// screenshots/ into the output directory and writes dossier.json there with
// the vendored make.fun library, so the dossier the judge reads is exactly
// the one the scorer recomputes.
//
// Run it locally (outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY_NAME = 'Oasis Kart Grand Prix';
const ENTRY_VERSION = '1.0.0';
const shotDir = join(here, 'screenshots');
const shots = existsSync(shotDir)
  ? readdirSync(shotDir).filter((name) => /\.(png|jpe?g)$/i.test(name)).sort()
  : [];
console.log(`${ENTRY_NAME} v${ENTRY_VERSION}: packaging game/ with ${shots.length} screenshot(s) into ${out}`);
for (const name of shots) console.log(`  screenshot: ${name}`);
if (shots.length < 3) console.warn('warning: fewer than 3 screenshots, the dossier wants 3 or 4');
if (shots.length > 4) console.warn('warning: more than 4 screenshots, the dossier will refuse');

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(shotDir)) cpSync(shotDir, join(out, 'screenshots'), { recursive: true });

// The scorer's own caps, so a local run fails exactly where the scorer would.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`dossier.json written to ${join(out, 'dossier.json')}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier refused: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
