// V06 thumbnail D redesigned (Day 12 vs Day 13): cinematic light on both faces, clean divider, three colourways.
import { E, registerShot as reg, rr, seg, circle, glow, alpha, text, rng } from '/engine/core.js';
import { bigToonFace, HERO } from '/engine/toon2d.js';
import { jar } from '/engine/v06.js';

const INK = '#12101c';
const poly = (g, p) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
// the hero on his own layer so light and shade stay on him, then dropped in with a rim glow and soft shadow
function litFace(g, cx, cy, r, o) {
  const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const x = c.getContext('2d'), side = o.side;
  bigToonFace(x, cx, cy, r, { cast: HERO, expr: o.expr, t: 0.5, look: o.look });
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
const label = (g, s, x, y, top, bottom) => { g.save(); g.translate(x, y); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 26; g.shadowOffsetY = 12; text(g, s, 0, 0, { size: 200, color: INK, stroke: 26, strokeColor: INK, family: 'Nunito', weight: 900 }); g.shadowColor = 'transparent'; const f = g.createLinearGradient(0, -80, 0, 80); f.addColorStop(0, top); f.addColorStop(1, bottom); text(g, s, 0, 0, { size: 200, color: f, family: 'Nunito', weight: 900 }); g.restore(); };

function design(o) { return { draw(g) {
  // left: the good day
  bg(g, 470, 620, o.left); rays(g, 470, 640, o.rays); bokeh(g, 3, 16, '#ffffff', 0, 950);
  g.save(); g.filter = 'blur(3px)'; jar(g, 850, 1040, 0.78, 12); g.restore();
  litFace(g, 450, 715, 322, { expr: 'excited', look: [0.15, 0], side: -1, shade: o.leftShade, deep: 0.2, key: '#fff0b0', rim: o.leftRim });
  // right: the day it goes wrong
  const cut = [[1065, -20], [1960, -20], [1960, 1100], [855, 1100]];
  g.save(); poly(g, cut); g.clip(); bg(g, 1480, 620, o.right); bokeh(g, 9, 18, o.rightRim, 940, 980); glow(g, 1480, 640, 620, o.rightRim, 0.28);
  paper(g, 1815, 450, 220, 0.3, 4); paper(g, 1085, 400, 140, -0.35, 6);
  litFace(g, 1465, 715, 322, { expr: 'worried', look: [-0.85, 0.05], side: -1, shade: o.rightShade, deep: 0.52, key: o.rightKey, rim: o.rightRim });
  paper(g, 1850, 960, 200, -0.4, 13); g.restore();
  // divider with a soft glow and an arrow badge
  g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 40; seg(g, [[1065, -20], [855, 1100]], 26, '#ffffff'); g.restore();
  g.save(); g.translate(960, 540); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 30; g.shadowOffsetY = 10; circle(g, 0, 0, 84, '#ffffff'); g.shadowColor = 'transparent'; circle(g, 0, 0, 66, o.badge); poly(g, [[-36, -13], [4, -13], [4, -36], [40, 0], [4, 36], [4, 13], [-36, 13]]); g.fillStyle = '#ffffff'; g.fill(); g.restore();
  label(g, 'DAY 12', 460, 160, '#ffffff', o.leftText); label(g, 'DAY 13', 1470, 160, o.rightTop, o.rightText);
  const v = g.createRadialGradient(960, 540, 640, 960, 540, 1300); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = v; g.fillRect(0, 0, E.W, E.H); } }; }

// 1: golden morning vs midnight blue (yellow text on the bad day)
reg('thumbD1', design({ left: ['#fff3b8', '#ffbe2e', '#e06a08'], rays: 0.4, leftShade: '#7a2a00', leftRim: '#fff6c8', leftText: '#fff1c0', right: ['#2a4a9a', '#101c50', '#05081c'], rightShade: '#060a38', rightKey: '#ffb82a', rightRim: '#35c8ff', rightTop: '#fff27a', rightText: '#ffb800', badge: '#e8541e' }));
// 2: fresh teal vs deep crimson
reg('thumbD2', design({ left: ['#d8fff4', '#25d3bc', '#056a78'], rays: 0.35, leftShade: '#003a44', leftRim: '#e8fff8', leftText: '#d8fff2', right: ['#c41c34', '#5c0620', '#16020c'], rightShade: '#2a0220', rightKey: '#ff9a30', rightRim: '#ff4a3a', rightTop: '#ff8a6a', rightText: '#ff2416', badge: '#c41c34' }));
// 3: sunny sky vs electric purple
reg('thumbD3', design({ left: ['#ffffff', '#5cc8ff', '#0a62cc'], rays: 0.4, leftShade: '#062a6a', leftRim: '#ffffff', leftText: '#cdeeff', right: ['#8a2ad0', '#350a6a', '#0c021e'], rightShade: '#14043a', rightKey: '#ff4ab0', rightRim: '#e04aff', rightTop: '#fff27a', rightText: '#ffc400', badge: '#8a2ad0' }));
// 4 (user pick): D1's golden day + D3's purple night
reg('thumbD4', design({ left: ['#fff3b8', '#ffbe2e', '#e06a08'], rays: 0.4, leftShade: '#7a2a00', leftRim: '#fff6c8', leftText: '#fff1c0', right: ['#8a2ad0', '#350a6a', '#0c021e'], rightShade: '#14043a', rightKey: '#ff4ab0', rightRim: '#e04aff', rightTop: '#fff27a', rightText: '#ffc400', badge: '#8a2ad0' }));
