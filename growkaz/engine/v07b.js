// engine/v07b.js: more shared V07 pieces (clips 5+): props, the laundromat, Dad's gray creature.
import { E, ease, prog, clamp, lerp, rr, seg, circle, alpha, text, rng } from '/engine/core.js';
import { drawToon, HERO, DAD } from '/engine/toon2d.js';
import { creature } from '/engine/creature.js';
import { INK, box, poly, wash, floorAt } from '/engine/v07.js';
import { sky } from '/engine/skies.js';

export const SKIN = '#f6d0b0';
export const GRAY = { color: '#8a92a8', dark: '#5a6078', light: '#b8c0d4' };
export const crit = (g, x, y, s, t, o = {}) => creature(g, x, y, s, t, { glow: false, ...o });
export const popIn = (g, x, y, t, t0, fn, d = 0.3) => { const k = ease.outBack(prog(t, t0, t0 + d)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); };
export const card = (g, w, h, fill = '#fffdf8') => box(g, -w / 2, -h / 2, w, h, fill, 40, 10);
export const label = (g, x, y, t, t0, str, o = {}) => popIn(g, x, y, t, t0, () => { const size = o.size || 76, w = o.w || str.length * size * 0.55 + 110; card(g, w, size * 2, o.fill || '#fffdf8'); text(g, str, 0, 5, { size, color: o.color || INK }); });
export const arm = (g, from, to, sleeve = '#2f3a5a') => { seg(g, [from, to], 66, INK); seg(g, [from, to], 52, sleeve); circle(g, to[0], to[1], 40, INK); circle(g, to[0], to[1], 33, SKIN); };
export const sketchbook = (g, x, y, s, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -150, -110, 300, 220, '#2f9a80', 16, 8); for (let i = 0; i < 7; i++) seg(g, [[-120 + i * 40, -128], [-120 + i * 40, -95]], 9, INK); text(g, 'SKETCH', 0, 8, { size: 54, color: '#fff3d6' }); g.restore(); };
export const openBook = (g, x, y, w, h) => { box(g, x - w / 2, y - h / 2, w, h, '#fffefa', 20, 10); seg(g, [[x, y - h / 2 + 8], [x, y + h / 2 - 8]], 6, '#d4ccb8'); for (let i = 0; i < 14; i++) { const px = x - w / 2 + 50 + i * (w - 100) / 13; seg(g, [[px, y - h / 2 - 28], [px, y - h / 2 + 22]], 11, INK); } };
export const pencil = (g, a, b, w = 24) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, n = [b[0] - ux * 50, b[1] - uy * 50]; seg(g, [a, n], w + 12, INK); seg(g, [a, n], w, '#ffd04a'); poly(g, [[n[0] - uy * (w / 2 + 3), n[1] + ux * (w / 2 + 3)], b, [n[0] + uy * (w / 2 + 3), n[1] - ux * (w / 2 + 3)]], '#f0c8a0', 5); circle(g, b[0] - ux * 8, b[1] - uy * 8, 6, INK); };
export const phone = (g, s = 1, on = true) => { box(g, -80 * s, -140 * s, 160 * s, 280 * s, '#1e1c26', 30 * s, 8); box(g, -66 * s, -122 * s, 132 * s, 244 * s, on ? '#bfe6ff' : '#3a4060', 18 * s, 0); };
export const arrowAt = (g, x, y, ang, s = 1, c = '#ffffff') => { g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); poly(g, [[-110, -36], [20, -36], [20, -90], [130, 0], [20, 90], [20, 36], [-110, 36]], c, 9); g.restore(); };
export const envelope = (g, x, y, s, rot = 0, open = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -170, -110, 340, 220, '#c4945c', 14, 9); if (open > 0.5) { box(g, -140, -110 - 150 * open, 280, 190, '#fffdf8', 10, 8); } poly(g, [[-170, -105], [0, open > 0.5 ? -200 : 20], [170, -105]], '#b4844c', 8); g.rotate(-0.12); g.strokeStyle = '#e8302a'; g.lineWidth = 9; rr(g, -20, 20, 160, 66, 10); g.stroke(); text(g, 'URGENT', 60, 55, { size: 34, color: '#e8302a' }); g.restore(); };
export const shirt = (g, x, y, s, fold = 0, col = '#4aa8d8') => { g.save(); g.translate(x, y); g.scale(s, s); const k = 1 - 0.55 * fold; poly(g, [[-60, -110], [-150 * k, -70], [-120 * k, -5], [-72 * k, -28], [-72 * k, 120 - 70 * fold], [72 * k, 120 - 70 * fold], [72 * k, -28], [120 * k, -5], [150 * k, -70], [60, -110], [0, -70]], col, 9); seg(g, [[0, -70], [0, 80 - 60 * fold]], 5, 'rgba(20,10,30,.35)'); g.restore(); };

// the laundromat at evening: sunset windows, a row of turning washers, checker floor
export function laundromat(g, t, o = {}) {
  g.fillStyle = wash(g, ['#1f8a94', '#2aa6a0', '#7accb4'], 0, 0, 500, 900); g.fillRect(-1920, -1080, 5760, 3240);
  g.save(); rr(g, 120, 70, 1680, 290, 24); g.clip(); sky(g, t, 'sunset'); const r = rng(5); for (let x = 100; x < 1820; x += 130) { const h = 60 + r() * 130; g.fillStyle = '#4a1c5c'; g.fillRect(x, 360 - h, 112, h); } g.restore(); g.lineWidth = 12; g.strokeStyle = INK; rr(g, 120, 70, 1680, 290, 24); g.stroke(); for (const x of [540, 960, 1380]) seg(g, [[x, 70], [x, 360]], 14, '#fff0d8');
  for (let i = 0; i < 6; i++) { const x = 110 + i * 292; box(g, x, 440, 270, 390, '#eef2f8', 26, 9); box(g, x + 22, 456, 226, 56, '#3a4a78', 12, 6); circle(g, x + 60, 484, 12, '#5affb0'); circle(g, x + 135, 660, 106, '#8a94b0'); circle(g, x + 135, 660, 84, '#24406a');
    if (i % 2 === 0) { g.save(); g.translate(x + 135, 660); g.rotate(t * 3 + i); for (let k = 0; k < 4; k++) circle(g, Math.cos(k * 1.57) * 44, Math.sin(k * 1.57) * 44, 25, ['#ff6a8a', '#ffd04a', '#7ae0c0', '#a890f8'][k]); g.restore(); } circle(g, x + 105, 625, 18, 'rgba(255,255,255,.35)'); }
  floorAt(g, 840, '#c4805a'); for (let i = -2; i < 14; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) poly(g, [[i * 170 + j * 30, 842 + j * 80], [i * 170 + 170 + j * 30, 842 + j * 80], [i * 170 + 200 + j * 30, 922 + j * 80], [i * 170 + 30 + j * 30, 922 + j * 80]], 'rgba(60,20,40,.22)', 0);
}
export const bench = (g, x, y, w = 760) => { box(g, x - w / 2, y - 120, w, 40, '#e8645a', 16, 8); for (const d of [-w / 2 + 40, w / 2 - 70]) box(g, x + d, y - 84, 30, 90, '#3a4060', 8, 6); };
// Dad standing at the folding table with a shirt; o.talk moves the mouth, o.env shows the envelope in his jacket
export function dad(g, t, x, y, s, o = {}) { drawToon(g, { x, y, s, cast: DAD, action: o.action || 'idle', t, facing: o.facing ?? -1, yaw: o.yaw ?? 0.4, expr: o.expr || 'tired', look: o.look || [0.3, 0.4], talk: o.talk ? 0.5 + 0.5 * Math.sin(t * 19) : 0 }); if (o.env) envelope(g, x - 12 * s, y - 128 * s, 0.13 * s, 0.2); }
export const table = (g, x, y, w = 520) => { box(g, x - w / 2, y, w, 44, '#d8985c', 14, 9); for (const d of [-w / 2 + 30, w / 2 - 66]) box(g, x + d, y + 44, 36, 180, '#8a5440', 8, 7); };

// ---------- the five drawings (pencil-sketch style); k = how much is drawn (0..1) ----------
const PEN = '#34406a';
const stroke = (g, pts, k, w = 9, col = PEN) => { if (k <= 0 || pts.length < 2) return null; const n = (pts.length - 1) * clamp(k), i = Math.min(pts.length - 2, Math.floor(n)), f = n - i, tip = [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; seg(g, [...pts.slice(0, i + 1), tip], w, col); return tip; };
const ring = (cx, cy, rx, ry = rx, a0 = 0, a1 = Math.PI * 2, n = 22) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
const DRAWINGS = {
  hand: [[[-80, 150], [-95, 40], [-150, -40], [-115, -60], [-70, 0], [-75, -150], [-35, -155], [-25, -20], [-10, -185], [30, -185], [30, -20], [55, -160], [92, -150], [75, -5], [115, -95], [145, -75], [95, 60], [70, 150]]],
  girl: [ring(-10, -90, 52), [[-62, -100], [-95, -60]], [[42, -100], [75, -60]], [[-10, -38], [-10, 60]], [[-10, -10], [60, 25]], [[-10, 60], [55, 70], [55, 150]], [[-10, 60], [30, 90], [20, 150]], [[-130, 75], [140, 75]], [[105, -150], [105, 150]], [[70, -160], [140, -160], [140, -120], [70, -120], [70, -160]]],
  mug: [[[-80, -60], [-70, 110], [60, 110], [70, -60]], ring(-5, -60, 75, 20), ring(78, 20, 38, 45, -1.4, 1.4), [[-30, -110], [-10, -140], [-35, -170]], [[25, -100], [45, -130], [20, -160]]],
  cat: [ring(0, 40, 90, 80), ring(0, -75, 55), [[-48, -102], [-55, -165], [-15, -125]], [[48, -102], [55, -165], [15, -125]], [[-20, -80], [-18, -74]], [[20, -80], [18, -74]], ring(95, 70, 55, 45, -0.4, 2.4)],
  dad: [ring(0, -10, 105, 135), ring(-48, -45, 33), ring(48, -45, 33), [[-15, -45], [15, -45]], [[-50, -46], [-45, -42]], [[46, -46], [51, -42]], [[-45, 62], [0, 70], [45, 62]], [[-100, -75], [-70, -140], [0, -160], [70, -140], [100, -75]], [[-80, 150], [-40, 118], [40, 118], [80, 150]], [[-5, -28], [-22, 18], [-38, 34], [6, 46], [34, 22], [10, 18], [14, -12]]],
};
// drawing(g, kind, x, y, s, k, o): o.erase = 0..1 rubs the nose of 'dad' out
export function drawing(g, kind, x, y, s, k = 1, o = {}) { const L = DRAWINGS[kind]; g.save(); g.translate(x, y); g.scale(s, s); const n = L.length * clamp(k); let tip = null; L.forEach((p, i) => { const f = clamp(n - i); const nose = kind === 'dad' && i === L.length - 1; if (nose && o.erase) g.globalAlpha = 1 - o.erase; const t = stroke(g, p, f, 9, nose ? '#8a2c50' : PEN); if (t) tip = t; g.globalAlpha = 1; }); g.restore(); return tip ? [x + tip[0] * s, y + tip[1] * s] : [x, y]; }
export const sheet = (g, x, y, s, kind, o = {}) => { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); box(g, -190, -230, 380, 460, '#fffdf6', 14, 9); if (kind) drawing(g, kind, 0, 0, 1, o.k ?? 1, o); circle(g, 0, -228, 15, '#e8503c'); g.restore(); };
