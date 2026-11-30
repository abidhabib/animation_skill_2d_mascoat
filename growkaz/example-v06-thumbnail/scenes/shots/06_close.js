// V06 thumbnails I (the note reflected in huge eyes) and J (face buried in notes, one eye).
import { E, registerShot as reg, rr, seg, circle, glow, alpha, text, rng } from '/engine/core.js';
import { bigToonFace, drawToon, HERO } from '/engine/toon2d.js';

const INK = '#170f1a';
const poly = (g, p) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
const box = (g, x, y, w, h, fill, r = 20, lw = 10) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const drop = (g, x, y, s, a) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.beginPath(); g.moveTo(0, -46); g.quadraticCurveTo(34, 4, 28, 20); g.arc(0, 20, 28, 0, Math.PI); g.quadraticCurveTo(-34, 4, 0, -46); g.closePath(); g.fillStyle = '#bfeaff'; g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); circle(g, -9, 20, 7, '#ffffff'); g.restore(); };
const rays = (g, x, y, a, n = 20) => { g.save(); g.translate(x, y); g.fillStyle = alpha('#ffffff', a); for (let i = 0; i < n; i++) { g.rotate((Math.PI * 2) / n); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2400, -0.07, 0.07); g.closePath(); g.fill(); } g.restore(); };
const ticks = (g, x, y, r, angs, col = '#fff4c0') => angs.forEach((a) => seg(g, [[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * (r + 90), y + Math.sin(a) * (r + 90)]], 22, col));
const words = (g, s, x, y, size, color, rot = -0.05) => { g.save(); g.translate(x, y); g.rotate(rot); text(g, s, 0, 0, { size, color, stroke: size * 0.17, strokeColor: INK }); g.restore(); };
const vignette = (g, a) => { const v = g.createRadialGradient(960, 540, 560, 960, 540, 1300); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = v; g.fillRect(0, 0, E.W, E.H); };
function sheet(g, x, y, W, rot, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); const c = W * 0.26, body = [[-W / 2, -W / 2], [W / 2 - W * 0.012, -W / 2 + W * 0.016], [W / 2, W / 2 - c], [W / 2 - c, W / 2], [-W / 2 + W * 0.015, W / 2 - W * 0.008]], lw = Math.max(6, Math.min(15, W * 0.028));
  g.save(); g.translate(W * 0.035, W * 0.05); poly(g, body); g.fillStyle = 'rgba(0,0,0,.3)'; g.fill(); g.restore(); const n = g.createLinearGradient(0, -W / 2, 0, W / 2); n.addColorStop(0, o.top || '#fff17c'); n.addColorStop(1, o.bot || '#ffc01e'); poly(g, body); g.fillStyle = n; g.fill(); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = lw; g.stroke();
  g.beginPath(); g.moveTo(W / 2, W / 2 - c); g.quadraticCurveTo(W / 2 - c * 0.15, W / 2 - c * 0.9, W / 2 - c * 0.95, W / 2 - c * 0.82); g.quadraticCurveTo(W / 2 - c * 0.7, W / 2 - c * 0.35, W / 2 - c, W / 2); g.quadraticCurveTo(W / 2 - c * 0.25, W / 2 - c * 0.2, W / 2, W / 2 - c); g.closePath(); g.fillStyle = '#c8820e'; g.fill(); g.lineWidth = lw * 0.8; g.stroke();
  if (o.lines) for (let i = 0; i < 3; i++) seg(g, [[-W * 0.3, -W * 0.18 + i * W * 0.17], [W * 0.28 - i * W * 0.1, -W * 0.18 + i * W * 0.17]], W * 0.05, 'rgba(60,35,10,.65)'); g.restore(); }

// the angry note, as seen mirrored in a pupil or stuck on a face
function angry(g, x, y, W, rot) { sheet(g, x, y, W, rot); g.save(); g.translate(x, y); g.rotate(rot); for (const d of [-1, 1]) { circle(g, d * W * 0.2, -W * 0.04, W * 0.11, '#fffdf2'); circle(g, d * W * 0.17, -W * 0.02, W * 0.055, INK); seg(g, [[d * W * 0.36, -W * 0.28], [d * W * 0.07, -W * 0.15]], W * 0.075, INK); } seg(g, [[-W * 0.18, W * 0.22], [W * 0.12, W * 0.2]], W * 0.065, INK); g.restore(); }
function eye(g, x, y, rx, ry, px, py) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fillStyle = '#fffdf4'; g.fill(); g.strokeStyle = INK; g.lineWidth = 30; g.stroke();
  g.save(); g.beginPath(); g.ellipse(x, y, rx - 15, ry - 15, 0, 0, 7); g.clip(); const sh = g.createLinearGradient(0, y - ry, 0, y); sh.addColorStop(0, 'rgba(60,60,110,.35)'); sh.addColorStop(1, 'rgba(60,60,110,0)'); g.fillStyle = sh; g.fillRect(x - rx, y - ry, rx * 2, ry); g.restore();
  circle(g, x + px, y + py, rx * 0.68, INK); angry(g, x + px + 4, y + py + 10, rx * 0.74, -0.08); circle(g, x + px - rx * 0.36, y + py - rx * 0.4, rx * 0.15, '#ffffff'); circle(g, x + px + rx * 0.42, y + py + rx * 0.36, rx * 0.07, '#ffffff'); }

// I: extreme close-up. the note is the only thing in your eyes
reg('thumbI', { draw(g) { g.fillStyle = '#00c8e8'; g.fillRect(0, 0, E.W, E.H); rays(g, 940, 500, 0.22, 24);
  bigToonFace(g, 880, 580, 990, { cast: HERO, expr: 'worried', t: 0.5, look: [0, 0] });
  eye(g, 570, 435, 245, 275, 14, 18); eye(g, 1305, 434, 328, 345, -6, 14);
  for (const d of [[570, 130, 40, 285, -0.14], [1330, 75, -50, 320, 0.2]]) { const [x, y, dy, w, a] = d; seg(g, [[x - w * 0.8, y + (a < 0 ? 60 : -10)], [x + w * 0.75, y + (a < 0 ? -10 : 60)]], 55, INK); }
  drop(g, 150, 330, 2.5, -0.35); drop(g, 1770, 560, 2.1, 0.35);
  words(g, 'DAY 13', 410, 930, 225, '#ffe21e', -0.06); vignette(g, 0.3); } });

// J: buried face, one eye left
const buried = (label, top = false, col = '#ffffff', halo = null) => ({ draw(g) { const gr = g.createLinearGradient(0, 0, E.W, E.H); gr.addColorStop(0, '#ff2a8a'); gr.addColorStop(1, '#7a12c8'); g.fillStyle = gr; g.fillRect(0, 0, E.W, E.H); rays(g, 1180, 500, 0.14, 24);
  bigToonFace(g, 960, 650, 620, { cast: HERO, expr: 'worried', t: 0.5, look: [0, 0] });
  eye(g, 1230, 560, 215, 235, -12, 14);
  const notes = [[700, 545, 400, -0.2], [900, 190, 320, 0.12], ...(top ? [] : [[520, 260, 250, -0.35]]), [1370, 215, 270, 0.28], [290, 640, 270, 0.35], [1650, 740, 260, -0.3], ...(label && !top ? [] : [[330, 950, 300, -0.12]]), [1620, 250, 190, -0.2]];
  notes.forEach(([x, y, w, a], i) => { if (i === 0) angry(g, x, y, w, a); else sheet(g, x, y, w, a, { lines: true }); });
  drop(g, 1560, 480, 1.7, 0.35); vignette(g, 0.3); if (label) { const tx = top ? 390 : 430, ty = top ? 160 : 925, sz = top ? 200 : 220; if (halo) { g.save(); g.translate(tx, ty); g.rotate(-0.07); text(g, label, 0, 0, { size: sz, color: halo, stroke: sz * 0.34, strokeColor: halo }); g.restore(); } words(g, label, tx, ty, sz, col, -0.07); }; } });
reg('thumbJ', buried(''));
reg('thumbJ2', buried('DAY 13'));
reg('thumbJ3', buried('DAY 13', true));
reg('thumbK1', buried('DAY 13', true, '#ffe500'));
reg('thumbK2', buried('DAY 13', true, '#22eaff'));
reg('thumbK3', buried('DAY 13', true, '#ff1f12', '#ffffff'));
