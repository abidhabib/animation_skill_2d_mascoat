// engine/v07.js: shared pieces of V07 "Running From" (bedroom at 4 times of day, soft washes, phone videos). Extracted from clip 1.
import { E, ease, prog, lerp, rr, seg, circle, alpha, text, rng } from '/engine/core.js';
import { drawToon, HERO } from '/engine/toon2d.js';
import { D } from '/engine/props2d.js';
import { creature } from '/engine/creature.js';

export const INK = '#1d1418', W = () => E.W, H = () => E.H;
export const box = (g, x, y, w, h, fill, r = 14, lw = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
export const poly = (g, pts, fill, lw = 6) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); } };
// soft backgrounds (user 2026-11-30): a gentle two-colour wash from top-left to bottom, never a spotlight
export const mix = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('');
export const wash = (g, stops, x0, y0, x1, y1) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); return gr; };
export const flat = (g, c) => { g.fillStyle = Array.isArray(c) ? wash(g, c, 0, 0, W() * 0.35, H()) : c; g.fillRect(-W(), -H(), W() * 3, H() * 3); };
export const floorAt = (g, y, c) => { g.fillStyle = wash(g, [mix(c, '#2a1830', 0.18), c, mix(c, '#ffffff', 0.16)], 0, y, 0, H()); g.fillRect(-W(), y, W() * 3, H() * 2); seg(g, [[-W(), y], [W() * 2, y]], 7, INK); };
// local time of the n-th time a script word is spoken inside this shot
export const at = (info, word, dflt, n = 0) => { const w = E.words.filter((w) => w.start >= info.shot.start - 0.15 && w.word.toLowerCase().replace(/[^a-z]/g, '') === word)[n]; return w ? w.start - info.shot.start : dflt; };

// ---------- the rusty knife video (bright workshop) ----------
export function knife(g, x, y, s, t, clean) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.08);
  const blade = [[-420, -62], [150, -78], [190, -70], [190, 52], [-170, 60], [-330, 30]];
  const path = () => { g.beginPath(); blade.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); };
  poly(g, blade, '#9a5a34', 9);
  g.save(); path(); g.clip(); const r = rng(7); for (let i = 0; i < 150; i++) circle(g, -430 + r() * 630, -85 + r() * 150, 3 + r() * 15, ['#7a3c1a', '#b86a2e', '#6a321c', '#d08a40'][i % 4]);
  const edge = -430 + 640 * clean; g.beginPath(); g.moveTo(-440, -100); g.lineTo(edge + 40, -100); g.lineTo(edge - 40, 90); g.lineTo(-440, 90); g.closePath(); g.fillStyle = '#d2dee8'; g.fill();
  g.save(); g.clip(); g.fillStyle = '#ffffff'; g.fillRect(-440, -42, 660, 20); g.fillStyle = '#a4b4c4'; g.fillRect(-440, 22, 660, 50); g.restore(); g.restore();
  path(); g.strokeStyle = INK; g.lineWidth = 9; g.stroke();
  box(g, 180, -86, 40, 152, '#e8c460', 10, 9); box(g, 215, -66, 270, 112, '#8a4c30', 46, 9); for (const d of [290, 400]) circle(g, d, -10, 15, '#f4da90');
  g.restore();
}
export function sponge(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(0.12); box(g, -110, -64, 220, 90, '#ffd04a', 24, 8); box(g, -110, 14, 220, 46, '#3f9a6a', 14, 8);
  box(g, 20, -150, 90, 130, '#f6d0b0', 44, 7); box(g, -46, -128, 76, 100, '#f6d0b0', 36, 7); g.restore(); }
export function knifeVideo(g, w, h, t, clean) {
  g.fillStyle = '#e4bc84'; g.fillRect(-w / 2, -h / 2, w, h); for (let i = -3; i <= 3; i++) seg(g, [[-w / 2, i * h / 7], [w / 2, i * h / 7 + 12]], 5, 'rgba(130,80,40,.35)');
  const k = Math.min(w / 1100, h / 600); knife(g, 0, 20 * k, k, t, clean); const sx = (-420 + 640 * clean + Math.sin(t * 17) * 55) * k;
  for (let i = 0; i < 9; i++) { const p = (t * 1.7 + i * 0.13) % 1; circle(g, sx + Math.cos(i * 2.4) * 150 * p * k, (20 - 120 * p + Math.sin(i) * 40) * k, (16 - 12 * p) * k, alpha('#ffffff', 0.9 * (1 - p))); }
  sponge(g, sx, (30 + Math.sin(t * 34) * 8) * k, k);
}

// ---------- one bedroom, four times of day ----------
export const TIME = {
  day: { wall: ['#fff6df', '#fbe3bc', '#f0c69c'], floor: '#cc9c6c', sky: '#8fd4f8', sun: [1060, 230, '#ffe27a'], rug: '#e8845a', quilt: '#e8704a', quilt2: '#f4a070' },
  evening: { wall: ['#bfaaea', '#e2c6ea', '#f6c4bc'], floor: '#a87a70', sky: '#8a78cc', sun: [830, 390, '#ffb870'], rug: '#7a62b8', quilt: '#6a62c0', quilt2: '#9a92e0' },
  morning: { wall: ['#bfe6f6', '#d4f2e4', '#f4f4cc'], floor: '#d4a674', sky: '#bfeaff', sun: [860, 340, '#fff0a0'], rug: '#f0b84a', quilt: '#3fa6a0', quilt2: '#7ad0c8' },
  night: { wall: ['#34548e', '#4a78a8', '#6ea4b4'], floor: '#80605a', sky: '#14205a', sun: null, rug: '#c0705a', quilt: '#5a70d0', quilt2: '#8a9cf0' },
};
export function room(g, t, o = {}) {
  const P = TIME[o.time || 'night']; flat(g, P.wall); floorAt(g, 870, P.floor); for (let i = 0; i < 6; i++) seg(g, [[-200 + i * 420, 870], [-380 + i * 480, 1100]], 4, 'rgba(60,30,20,.3)');
  g.fillStyle = alpha('#ffffff', 0.18); g.fillRect(-W(), 835, W() * 3, 30);
  box(g, 760, 130, 400, 330, P.sky, 18, 10);
  if (P.sun) circle(g, P.sun[0], P.sun[1], 50, P.sun[2]); else { circle(g, 1060, 210, 44, '#fff0c0'); circle(g, 1082, 196, 38, P.sky); const r = rng(4); for (let i = 0; i < 18; i++) circle(g, 780 + r() * 360, 150 + r() * 200, 2 + r() * 2, alpha('#ffffff', 0.55 + 0.4 * Math.sin(t * 2 + i))); }
  for (let i = 0; i < 6; i++) box(g, 775 + i * 62, 380 - (i % 3) * 30, 52, 80 + (i % 3) * 30, o.time && o.time !== 'night' ? '#6a9ab8' : '#28387a', 4, 0);
  seg(g, [[960, 130], [960, 460]], 12, '#fff3e0'); seg(g, [[760, 295], [1160, 295]], 12, '#fff3e0');
  for (const x of [720, 1160]) box(g, x, 105, 55, 400, P.rug, 24, 6); seg(g, [[700, 110], [1240, 110]], 14, '#7a4a38');
  box(g, 250, 180, 170, 220, '#ffd86a', 10); circle(g, 335, 265, 45, '#e8602e'); poly(g, [[265, 385], [330, 310], [405, 385]], '#2a8a8a', 4);
  box(g, 460, 230, 140, 170, '#9ae0d0', 10); seg(g, [[485, 365], [530, 290], [575, 340]], 8, INK);
  box(g, 1350, 300, 420, 22, '#a86c50', 8); D.bookStack(g, 1430, 300, 0.6); D.plant(g, 1690, 300, 0.6, { kind: 'leafy', t });
  g.fillStyle = P.rug; g.beginPath(); g.ellipse(960, 985, 620, 62, 0, 0, 7); g.fill();
  if (o.desk !== false) { const dx = 1560; box(g, dx - 270, 690, 540, 34, '#c4845a', 10); for (const d of [-240, 215]) box(g, dx + d, 724, 28, 150, '#8a5440', 6);
    D.deskLamp(g, dx + 170, 690, 0.85, { on: 0 }); if (o.lamp) circle(g, dx + 128, 600, 26, '#fff0b0');
    poly(g, [[dx - 150, 658], [dx + 40, 652], [dx + 62, 690], [dx - 132, 690]], '#2f9a80'); text(g, 'SKETCH', dx - 40, 672, { size: 26, color: '#fff3d6' }); seg(g, [[dx - 215, 680], [dx - 160, 668]], 10, '#ffd04a'); D.mug(g, dx - 220, 690, 0.5, { t }); }
}
export function bed(g, t, o, who, after) { const P = TIME[o.time || 'night']; box(g, 190, 560, 80, 340, '#a8664c', 30); box(g, 250, 720, 960, 90, '#f4f0ff', 30); box(g, 285, 650, 230, 110, '#ffffff', 52); if (who) who();
  box(g, 520, 735, 710, 130, P.quilt, 54); box(g, 505, 730, 95, 135, P.quilt2, 40); box(g, 220, 840, 1020, 70, '#7a463a', 18); for (const x of [250, 1150]) box(g, x, 905, 44, 44, '#4a2a24', 8); if (after) after(); }
export const hero = (g, t, o = {}) => drawToon(g, { x: 530, y: 900, s: 2.35, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.55, expr: o.expr || 'tired', look: o.look || [0.7, 0.2] });
export function heldPhone(g, x, y, on = 1, t = null) { box(g, x - 28, y - 50, 56, 100, '#1e1c26', 12, 3); if (on > 0.5) { g.save(); rr(g, x - 23, y - 44, 46, 88, 6); g.clip(); g.translate(x, y); if (t == null) { g.fillStyle = '#bfeaff'; g.fillRect(-30, -50, 60, 100); } else { g.rotate(Math.PI / 2); knifeVideo(g, 88, 46, t, 0.9); } g.restore(); } }
export function night(g, t, o = {}) { room(g, t, o); bed(g, t, o, () => hero(g, t, o), () => { heldPhone(g, 670, 690, o.phone ?? 1, o.vt); if (o.cs) creature(g, o.cx ?? 1080, o.cy ?? 748, o.cs, t, { glow: false, ...(o.c || {}) }); }); }

// ---------- short videos on the phone ----------
export function video(g, kind, x, y, w, h, t) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x + w / 2, y + h / 2);
  if (kind === 0) { g.rotate(Math.PI / 2); knifeVideo(g, h, w, t, 0.9); }
  if (kind === 1) { g.fillStyle = '#ffb83c'; g.fillRect(-w, -h, w * 2, h * 2); circle(g, 0, 40, 120, '#3a3440'); circle(g, 0, 40, 95, '#5a5462'); box(g, 100, 25, 130, 32, '#3a3440', 14); const fy = 40 - Math.abs(Math.sin(t * 6)) * 120; circle(g, Math.sin(t * 5) * 30, fy, 46, '#fff4c0'); circle(g, Math.sin(t * 5) * 30, fy, 18, '#ff9a2a'); }
  if (kind === 2) { g.fillStyle = '#3ac0ac'; g.fillRect(-w, -h, w * 2, h * 2); for (let i = 0; i < 5; i++) { const p = (t * 0.8 + i * 0.2) % 1; box(g, -120 + i * 12, 200 - p * 300, 240 - i * 24, 42, ['#ff6a8a', '#ffd04a', '#8a7ae8'][i % 3], 20); } circle(g, 0, -150 + Math.sin(t * 7) * 12, 40, '#fff6e4'); }
  if (kind === 3) { g.fillStyle = '#8a7af0'; g.fillRect(-w, -h, w * 2, h * 2); const bx = Math.sin(t * 3) * 70; circle(g, bx, 30, 85, '#f6f0e4'); for (const d of [-1, 1]) { poly(g, [[bx + d * 30, -35], [bx + d * 82, -100], [bx + d * 80, -10]], '#f6f0e4'); circle(g, bx + d * 28, 20, 11, INK); } circle(g, bx, 52, 8, '#ff7a8a'); }
  g.restore(); if (w < 200) return;
  for (let i = 0; i < 3; i++) circle(g, x + w - 34, y + h * 0.55 + i * 62, 20, '#ffffff'); box(g, x + 22, y + h - 46, w - 100, 14, '#ffffff', 7, 0);
}
export function feed(g, x, y, w, h, t, first, sw) { let n = first, k = 0; for (const s of sw) if (t >= s) { n++; k = 1 - ease.out(prog(t, s, s + 0.3)); }
  if (k > 0) video(g, (n - 1) % 4, x, y - h * (1 - k), w, h, t); video(g, n % 4, x, y + h * k, w, h, t); }
export function thumbSwipe(g, x, y, t, s0) { const p = prog(t, s0 - 0.12, s0 + 0.28); if (p <= 0 || p >= 1) return; box(g, x - 34, y - 330 * ease.inOut(p), 68, 190, '#f6d0b0', 34, 6); }

export function chair(g, x, y, k = 1) { box(g, x - 150 * k, y - 400 * k, 42 * k, 400 * k, '#b4744e', 16); box(g, x - 165 * k, y - 400 * k, 72 * k, 150 * k, '#e8845a', 24); box(g, x - 150 * k, y - 200 * k, 215 * k, 36 * k, '#c4845a', 12); box(g, x + 25 * k, y - 168 * k, 30 * k, 168 * k, '#8a5440', 8); }
