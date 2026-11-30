// Bundles growkaz/engine/char19.js (+ cast19 rig, meme/cool faces, new heads, POSES) into one plain <script> for the SVG kit.
// Files are looked up in our patches (_Studio Kit/growkaz/engine) first, then the studio engine (growkaz-stickman-studio/engine).
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
const [ENG, STUDIO, OUT] = process.argv.slice(2);
const find = (rel) => [ENG, STUDIO].map(d => path.join(d, rel)).find(fs.existsSync);
await build({ stdin: { contents: "import * as C from '/engine/char19.js'; window.C19 = C;", resolveDir: ENG, loader: 'js' },
  bundle: true, format: 'iife', outfile: OUT, legalComments: 'none',
  banner: { js: '// char19.bundle.js: GrowKaz Character 19 cast (window.C19), bundled for the SVG kit (_kit/char19). Rebuild: bash _kit/char19/build.sh' },
  plugins: [{ name: 'engine', setup(b) {
    b.onResolve({ filter: /^\/engine\// }, a => ({ path: find(a.path.slice(8)) }));
    b.onResolve({ filter: /^\.\// }, a => { const rel = path.relative(ENG, path.join(a.resolveDir, a.path)); const p = rel.startsWith('..') ? path.join(a.resolveDir, a.path) : find(rel); return { path: p }; });
  } }] });
console.log('built', OUT);
