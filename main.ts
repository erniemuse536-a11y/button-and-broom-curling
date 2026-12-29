// Button & Broom — Curling: entrypoint that hands the game in.
// The playable game lives in game/ as one static page a desktop browser
// loads offline (game/index.html, no library, no asset, no network
// request). This program copies game/ and screenshots/ into the output
// directory and writes dossier.json there with the vendored make.fun
// library, after checking the pieces the judge needs are present.
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

for (const piece of ['game/index.html', 'screenshots']) {
  if (!existsSync(join(here, piece))) {
    throw new Error(`Button & Broom entry is incomplete: ${piece} is missing beside main.ts`);
  }
}
const shotCount = readdirSync(join(here, 'screenshots'))
  .filter((name) => /\.(png|jpe?g)$/i.test(name)).length;
if (shotCount < 3 || shotCount > 4) {
  throw new Error(`Button & Broom entry needs 3 or 4 screenshots, found ${shotCount}`);
}
console.log(`Button & Broom: handing in game/ with ${shotCount} screenshots to ${out}`);

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

writeFileSync(join(out, 'dossier.json'), buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
}));
console.log('Button & Broom: dossier.json written');
