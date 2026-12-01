// thumbtext.mjs: put the title words on a generated (text-free) thumbnail picture, top-left, 1920x1080.
//   node "_Studio Kit/thumbtext.mjs" <picture> <out.png> "ONE" "MORE?" [size1] [size2]
// Line 1 is dark ink, line 2 the red accent. Uses the studio's Nunito 900 and the user's Chrome.
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'growkaz-stickman-studio');
const { chromium } = createRequire(root + '/package.json')('playwright');
const [pic, out, l1, l2, s1 = '280', s2 = '200'] = process.argv.slice(2);
const b64 = (f) => fs.readFileSync(f).toString('base64');
const font = b64(root + '/node_modules/@fontsource/nunito/files/nunito-latin-900-normal.woff2');
const html = `<style>@font-face{font-family:N;font-weight:900;src:url(data:font/woff2;base64,${font})}body{margin:0}</style><canvas width=1920 height=1080></canvas>`;
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); await p.setContent(html);
await p.evaluate(async ({ src, l1, l2, s1, s2 }) => {
  await document.fonts.load('900 100px N'); const im = new Image(); im.src = src; await im.decode();
  const g = document.querySelector('canvas').getContext('2d'); g.imageSmoothingQuality = 'high';
  const k = Math.max(1920 / im.width, 1080 / im.height); g.drawImage(im, (1920 - im.width * k) / 2, (1080 - im.height * k) / 2, im.width * k, im.height * k);
  g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
  const line = (s, y, size, col) => { g.font = `900 ${size}px N`; g.letterSpacing = `${-size * 0.025}px`; g.lineWidth = size * 0.1; g.strokeStyle = '#fffaf0'; g.strokeText(s, 78, y); g.fillStyle = col; g.fillText(s, 78, y); };
  line(l1, 60 + s1 * 0.74, s1, '#16101a'); line(l2, 60 + s1 * 0.74 + s2 * 0.98, s2, '#e8261a');
}, { src: `data:image/${path.extname(pic).slice(1)};base64,${b64(pic)}`, l1, l2, s1: +s1, s2: +s2 });
await p.screenshot({ path: out }); await b.close(); console.log('wrote', out);
