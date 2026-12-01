// thumbtext2.mjs: poster lettering for a generated thumbnail (top-left), 1920x1080.
//   node "_Studio Kit/thumbtext2.mjs" <picture> <out.png> "ONE" "MORE?" <block|comic|brush>
// block: condensed ink word + white word on a torn red slab; comic: chunky outlined letters with hard shadow; brush: heavy italic with red swipe.
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'growkaz-stickman-studio');
const { chromium } = createRequire(root + '/package.json')('playwright');
const [pic, out, l1, l2, style = 'block'] = process.argv.slice(2);
const src = `data:image/${path.extname(pic).slice(1)};base64,${fs.readFileSync(pic).toString('base64')}`;
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); await p.setContent('<style>body{margin:0}</style><canvas width=1920 height=1080></canvas>');
await p.evaluate(async ({ src, l1, l2, style }) => {
  const im = new Image(); im.src = src; await im.decode(); const g = document.querySelector('canvas').getContext('2d'); g.imageSmoothingQuality = 'high';
  const k = Math.max(1920 / im.width, 1080 / im.height); g.drawImage(im, (1920 - im.width * k) / 2, (1080 - im.height * k) / 2, im.width * k, im.height * k);
  g.lineJoin = 'round'; g.textBaseline = 'alphabetic'; const INK = '#16101a', RED = '#e8261a';
  // text sized to an exact width so it never reaches the characters
  const wt = (fam) => (fam.startsWith('Impact') ? 400 : 900);   // Impact has one weight: faux bold fills the holes in ?
  const fit = (s, fam, w, ital) => { g.font = `${ital ? 'italic ' : ''}${wt(fam)} 200px ${fam}`; return Math.floor(200 * w / g.measureText(s).width); };
  const set = (fam, size, ital) => { g.font = `${ital ? 'italic ' : ''}${wt(fam)} ${size}px ${fam}`; };
  if (style === 'block') { const F = 'Impact, "Arial Narrow"';
    const a = Math.min(330, fit(l1, F, 540)), c = Math.min(250, fit(l2, F, 530));
    set(F, a); g.fillStyle = INK; g.save(); g.translate(76, 62 + a * 0.8); g.rotate(-0.035); g.fillText(l1, 0, 0); g.restore();
    const y = 62 + a * 0.8 + c * 1.06; g.save(); g.translate(76, y); g.rotate(-0.035); const w = g.measureText ? (set(F, c), g.letterSpacing = '4px', g.measureText(l2).width) : 0;
    g.fillStyle = RED; g.beginPath(); const top = -c * 0.93, bot = c * 0.14; g.moveTo(-30, top + 8); g.lineTo(w * 0.4, top - 6); g.lineTo(w + 34, top + 4); g.lineTo(w + 20, top + (bot - top) * 0.5); g.lineTo(w + 38, bot - 6); g.lineTo(w * 0.55, bot + 8); g.lineTo(-24, bot - 2); g.lineTo(-38, top + (bot - top) * 0.55); g.closePath(); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
    g.letterSpacing = '4px'; g.fillStyle = '#fffaf0'; g.fillText(l2, 0, -2); g.restore(); }
  if (style === 'comic') { const F = '"Arial Black", Impact';
    [[l1, '#fffaf0', 590, 0], [l2, '#ffd21a', 560, 1]].reduce((y, [s, col, w]) => { const size = Math.min(250, fit(s, F, w)); const ny = y + size * 0.92; set(F, size); g.save(); g.translate(88, ny); g.rotate(-0.05);
      g.lineWidth = size * 0.22; g.strokeStyle = INK; g.strokeText(s, 12, 16); g.fillStyle = INK; g.fillText(s, 12, 16); g.strokeText(s, 0, 0); g.fillStyle = col === '#ffd21a' ? RED : col; g.fillText(s, 0, 0); g.restore(); return ny + 8; }, 50); }
  if (style === 'brush') { const F = '"Segoe UI Black", "Arial Black"';
    const a = Math.min(260, fit(l1, F, 520, true)), c = Math.min(220, fit(l2, F, 590, true)); const y1 = 70 + a * 0.76, y2 = y1 + c * 1.04;
    g.fillStyle = RED; g.beginPath(); g.moveTo(52, y2 + c * 0.1); g.quadraticCurveTo(360, y2 + c * 0.04, 690, y2 - c * 0.02); g.lineTo(672, y2 + c * 0.14); g.quadraticCurveTo(360, y2 + c * 0.2, 66, y2 + c * 0.22); g.closePath(); g.fill();
    set(F, a, true); g.fillStyle = INK; g.fillText(l1, 70, y1); set(F, c, true); g.lineWidth = c * 0.08; g.strokeStyle = '#fffaf0'; g.strokeText(l2, 70, y2); g.fillStyle = RED; g.fillText(l2, 70, y2); }
}, { src, l1, l2, style });
await p.screenshot({ path: out }); await b.close(); console.log('wrote', style);
