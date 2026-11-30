// V02 thumbnail redesign in the D4 style: gold "12 YEARS" (you) vs purple "41%" (your best friend).
import { E, registerShot as reg, rr, seg, circle, glow, alpha, text, rng } from '/engine/core.js';
import { bigToonFace, HERO, SAM } from '/engine/toon2d.js';

const INK = '#12101c';
const poly = (g, p) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
// the hero on his own layer so light and shade stay on him, then dropped in with a rim glow and soft shadow
function litFace(g, cx, cy, r, o) {
  const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const x = c.getContext('2d'), side = o.side;
  bigToonFace(x, cx, cy, r, { cast: o.cast || HERO, expr: o.expr, t: 0.5, look: o.look });
  x.globalCompositeOperation = 'source-atop';
  const sh = x.createLinearGradient(cx + side * r * 1.1, 0, cx - side * r * 1.1, 0); sh.addColorStop(0, alpha(o.shade, 0)); sh.addColorStop(0.5, alpha(o.shade, 0.02)); sh.addColorStop(1, alpha(o.shade, o.deep)); x.fillStyle = sh; x.fillRect(0, 0, 1920, 1080);
  const k = x.createRadialGradient(cx + side * r, cy, 0, cx + side * r, cy, r * 1.5); k.addColorStop(0, alpha(o.key, 0.22)); k.addColorStop(1, alpha(o.key, 0)); x.fillStyle = k; x.fillRect(0, 0, 1920, 1080);
  g.save(); g.shadowColor = alpha(o.rim, 0.95); g.shadowBlur = 44; g.shadowOffsetX = -side * 14; g.drawImage(c, 0, 0, 1920, 1080); g.restore();
  g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 55; g.shadowOffsetY = 24; g.drawImage(c, 0, 0, 1920, 1080); g.restore();
}
function paper(g, x, y, s, rot, blur) { g.save(); g.filter = `blur(${blur}px)`; g.translate(x, y); g.rotate(rot); const c = s * 0.22; poly(g, [[-s / 2, -s / 2], [s / 2, -s / 2], [s / 2, s / 2 - c], [s / 2 - c, s / 2], [-s / 2, s / 2]]); const n = g.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2); n.addColorStop(0, '#fff08a'); n.addColorStop(1, '#f5a800'); g.shadowColor = 'rgba(255,196,40,.7)'; g.shadowBlur = 50; g.fillStyle = n; g.fill(); g.restore(); }
const rays = (g, x, y, a, n = 22) => { g.save(); g.translate(x, y); for (let i = 0; i < n; i++) { g.rotate((Math.PI * 2) / n); const l = g.createRadialGradient(0, 0, 60, 0, 0, 1300); l.addColorStop(0, `rgba(255,255,255,${a})`); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1300, -0.055, 0.055); g.closePath(); g.fill(); } g.restore(); };
const bokeh = (g, seed, n, col, x0, w) => { const r = rng(seed); for (let i = 0; i < n; i++) glow(g, x0 + r() * w, r() * E.H, 20 + r() * 80, col, 0.14 + r() * 0.2); };
const bg = (g, x, y, stops) => { const gr = g.createRadialGradient(x, y, 40, x, y, 1150); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); g.fillStyle = gr; g.fillRect(0, 0, E.W, E.H); };
const label = (g, s, x, y, top, bottom, size = 200) => { g.save(); g.translate(x, y); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 26; g.shadowOffsetY = 12; text(g, s, 0, 0, { size, color: INK, stroke: size * 0.13, strokeColor: INK, family: 'Nunito', weight: 900 }); g.shadowColor = 'transparent'; const f = g.createLinearGradient(0, -size * 0.4, 0, size * 0.4); f.addColorStop(0, top); f.addColorStop(1, bottom); text(g, s, 0, 0, { size, color: f, family: 'Nunito', weight: 900 }); g.restore(); };

function design(heroExpr) { return { draw(g) {
  // left, gold: you
  bg(g, 470, 620, ['#fff3b8', '#ffbe2e', '#e06a08']); rays(g, 470, 640, 0.4); bokeh(g, 3, 16, '#ffffff', 0, 950);
  litFace(g, 450, 720, 320, { cast: HERO, expr: heroExpr, look: [0.75, 0], side: -1, shade: '#7a2a00', deep: 0.2, key: '#fff0b0', rim: '#fff6c8' });
  // right, purple: your best friend, smiling, with the number over his head
  const cut = [[1065, -20], [1960, -20], [1960, 1100], [855, 1100]];
  g.save(); poly(g, cut); g.clip(); bg(g, 1470, 560, ['#8a2ad0', '#350a6a', '#0c021e']); bokeh(g, 9, 18, '#e04aff', 940, 980); glow(g, 1470, 240, 520, '#ff3a5a', 0.42); glow(g, 1470, 760, 620, '#e04aff', 0.25);
  litFace(g, 1450, 770, 300, { cast: SAM, expr: 'friendly', look: [-0.35, 0], side: -1, shade: '#14043a', deep: 0.4, key: '#ff4ab0', rim: '#e04aff' });
  g.restore();
  g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 40; seg(g, [[1065, -20], [855, 1100]], 26, '#ffffff'); g.restore();
  g.save(); g.translate(960, 540); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 30; g.shadowOffsetY = 10; circle(g, 0, 0, 84, '#ffffff'); g.shadowColor = 'transparent'; circle(g, 0, 0, 66, '#8a2ad0'); text(g, '?', 0, 6, { size: 104, color: '#ffffff', family: 'Nunito', weight: 900 }); g.restore();
  label(g, '12 YEARS', 470, 160, '#ffffff', '#fff1c0', 178);
  label(g, '41%', 1465, 205, '#fff27a', '#ffb800', 290);
  const v = g.createRadialGradient(960, 540, 640, 960, 540, 1300); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = v; g.fillRect(0, 0, E.W, E.H); } }; }

reg('thumbT1', design('worried'));
reg('thumbT2', design('excited'));
