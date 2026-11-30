// V07 "What If Every Time You Avoided Something, It Grew?" Clip 1 (v2).
// User 2026-11-30: no spotlights/vignettes, every picture shows the spoken line, light follows the script (day, evening, morning, night).
import { E, registerShot as reg, ease, prog, clamp, lerp, rr, seg, circle, alpha, text, veil, rng } from '/engine/core.js';
import { drawToon, bigToonFace, HERO } from '/engine/toon2d.js';
import { cam, grad } from '/engine/cine.js';
import { handPhone } from '/engine/storyfx.js';
import { D } from '/engine/props2d.js';
import { POP } from '/engine/popups.js';
import { creature } from '/engine/creature.js';

const INK = '#1d1418', W = () => E.W, H = () => E.H;
const box = (g, x, y, w, h, fill, r = 14, lw = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const poly = (g, pts, fill, lw = 6) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); } };
// soft backgrounds (user 2026-11-30): a gentle two-colour wash from top-left to bottom, never a spotlight
const mix = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('');
const wash = (g, stops, x0, y0, x1, y1) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); return gr; };
const flat = (g, c) => { g.fillStyle = Array.isArray(c) ? wash(g, c, 0, 0, W() * 0.35, H()) : c; g.fillRect(-W(), -H(), W() * 3, H() * 3); };
const floorAt = (g, y, c) => { g.fillStyle = wash(g, [mix(c, '#2a1830', 0.18), c, mix(c, '#ffffff', 0.16)], 0, y, 0, H()); g.fillRect(-W(), y, W() * 3, H() * 2); seg(g, [[-W(), y], [W() * 2, y]], 7, INK); };
// local time of the n-th time a script word is spoken inside this shot
const at = (info, word, dflt, n = 0) => { const w = E.words.filter((w) => w.start >= info.shot.start - 0.15 && w.word.toLowerCase().replace(/[^a-z]/g, '') === word)[n]; return w ? w.start - info.shot.start : dflt; };

// ---------- the rusty knife video (bright workshop) ----------
function knife(g, x, y, s, t, clean) {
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
function sponge(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(0.12); box(g, -110, -64, 220, 90, '#ffd04a', 24, 8); box(g, -110, 14, 220, 46, '#3f9a6a', 14, 8);
  box(g, 20, -150, 90, 130, '#f6d0b0', 44, 7); box(g, -46, -128, 76, 100, '#f6d0b0', 36, 7); g.restore(); }
function knifeVideo(g, w, h, t, clean) {
  g.fillStyle = '#e4bc84'; g.fillRect(-w / 2, -h / 2, w, h); for (let i = -3; i <= 3; i++) seg(g, [[-w / 2, i * h / 7], [w / 2, i * h / 7 + 12]], 5, 'rgba(130,80,40,.35)');
  const k = Math.min(w / 1100, h / 600); knife(g, 0, 20 * k, k, t, clean); const sx = (-420 + 640 * clean + Math.sin(t * 17) * 55) * k;
  for (let i = 0; i < 9; i++) { const p = (t * 1.7 + i * 0.13) % 1; circle(g, sx + Math.cos(i * 2.4) * 150 * p * k, (20 - 120 * p + Math.sin(i) * 40) * k, (16 - 12 * p) * k, alpha('#ffffff', 0.9 * (1 - p))); }
  sponge(g, sx, (30 + Math.sin(t * 34) * 8) * k, k);
}

// ---------- one bedroom, four times of day ----------
const TIME = {
  day: { wall: ['#fff6df', '#fbe3bc', '#f0c69c'], floor: '#cc9c6c', sky: '#8fd4f8', sun: [1060, 230, '#ffe27a'], rug: '#e8845a', quilt: '#e8704a', quilt2: '#f4a070' },
  evening: { wall: ['#bfaaea', '#e2c6ea', '#f6c4bc'], floor: '#a87a70', sky: '#8a78cc', sun: [830, 390, '#ffb870'], rug: '#7a62b8', quilt: '#6a62c0', quilt2: '#9a92e0' },
  morning: { wall: ['#bfe6f6', '#d4f2e4', '#f4f4cc'], floor: '#d4a674', sky: '#bfeaff', sun: [860, 340, '#fff0a0'], rug: '#f0b84a', quilt: '#3fa6a0', quilt2: '#7ad0c8' },
  night: { wall: ['#34548e', '#4a78a8', '#6ea4b4'], floor: '#80605a', sky: '#14205a', sun: null, rug: '#c0705a', quilt: '#5a70d0', quilt2: '#8a9cf0' },
};
function room(g, t, o = {}) {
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
function bed(g, t, o, who, after) { const P = TIME[o.time || 'night']; box(g, 190, 560, 80, 340, '#a8664c', 30); box(g, 250, 720, 960, 90, '#f4f0ff', 30); box(g, 285, 650, 230, 110, '#ffffff', 52); if (who) who();
  box(g, 520, 735, 710, 130, P.quilt, 54); box(g, 505, 730, 95, 135, P.quilt2, 40); box(g, 220, 840, 1020, 70, '#7a463a', 18); for (const x of [250, 1150]) box(g, x, 905, 44, 44, '#4a2a24', 8); if (after) after(); }
const hero = (g, t, o = {}) => drawToon(g, { x: 530, y: 900, s: 2.35, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.55, expr: o.expr || 'tired', look: o.look || [0.7, 0.2] });
function heldPhone(g, x, y, on = 1, t = null) { box(g, x - 28, y - 50, 56, 100, '#1e1c26', 12, 3); if (on > 0.5) { g.save(); rr(g, x - 23, y - 44, 46, 88, 6); g.clip(); g.translate(x, y); if (t == null) { g.fillStyle = '#bfeaff'; g.fillRect(-30, -50, 60, 100); } else { g.rotate(Math.PI / 2); knifeVideo(g, 88, 46, t, 0.9); } g.restore(); } }
function night(g, t, o = {}) { room(g, t, o); bed(g, t, o, () => hero(g, t, o), () => { heldPhone(g, 670, 690, o.phone ?? 1, o.vt); if (o.cs) creature(g, o.cx ?? 1080, o.cy ?? 748, o.cs, t, { glow: false, ...(o.c || {}) }); }); }

// ---------- short videos on the phone ----------
function video(g, kind, x, y, w, h, t) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x + w / 2, y + h / 2);
  if (kind === 0) { g.rotate(Math.PI / 2); knifeVideo(g, h, w, t, 0.9); }
  if (kind === 1) { g.fillStyle = '#ffb83c'; g.fillRect(-w, -h, w * 2, h * 2); circle(g, 0, 40, 120, '#3a3440'); circle(g, 0, 40, 95, '#5a5462'); box(g, 100, 25, 130, 32, '#3a3440', 14); const fy = 40 - Math.abs(Math.sin(t * 6)) * 120; circle(g, Math.sin(t * 5) * 30, fy, 46, '#fff4c0'); circle(g, Math.sin(t * 5) * 30, fy, 18, '#ff9a2a'); }
  if (kind === 2) { g.fillStyle = '#3ac0ac'; g.fillRect(-w, -h, w * 2, h * 2); for (let i = 0; i < 5; i++) { const p = (t * 0.8 + i * 0.2) % 1; box(g, -120 + i * 12, 200 - p * 300, 240 - i * 24, 42, ['#ff6a8a', '#ffd04a', '#8a7ae8'][i % 3], 20); } circle(g, 0, -150 + Math.sin(t * 7) * 12, 40, '#fff6e4'); }
  if (kind === 3) { g.fillStyle = '#8a7af0'; g.fillRect(-w, -h, w * 2, h * 2); const bx = Math.sin(t * 3) * 70; circle(g, bx, 30, 85, '#f6f0e4'); for (const d of [-1, 1]) { poly(g, [[bx + d * 30, -35], [bx + d * 82, -100], [bx + d * 80, -10]], '#f6f0e4'); circle(g, bx + d * 28, 20, 11, INK); } circle(g, bx, 52, 8, '#ff7a8a'); }
  g.restore(); if (w < 200) return;
  for (let i = 0; i < 3; i++) circle(g, x + w - 34, y + h * 0.55 + i * 62, 20, '#ffffff'); box(g, x + 22, y + h - 46, w - 100, 14, '#ffffff', 7, 0);
}
function feed(g, x, y, w, h, t, first, sw) { let n = first, k = 0; for (const s of sw) if (t >= s) { n++; k = 1 - ease.out(prog(t, s, s + 0.3)); }
  if (k > 0) video(g, (n - 1) % 4, x, y - h * (1 - k), w, h, t); video(g, n % 4, x, y + h * k, w, h, t); }
function thumbSwipe(g, x, y, t, s0) { const p = prog(t, s0 - 0.12, s0 + 0.28); if (p <= 0 || p >= 1) return; box(g, x - 34, y - 330 * ease.inOut(p), 68, 190, '#f6d0b0', 34, 6); }

// ---------- shots ----------
// a: the phone screen macro: a stranger cleans a rusty knife, 11:47
reg('a', { draw(g, t, info) { flat(g, ['#4c6ea8', '#35507a', '#22345a']);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.09, 0.48, 0.5], () => { box(g, 120, 50, 1680, 980, '#1e1c26', 90, 10); g.save(); rr(g, 150, 80, 1620, 920, 66); g.clip(); g.translate(960, 560); knifeVideo(g, 1720, 1000, t, 0.06 + 0.6 * prog(t, 0, info.dur)); g.restore();
    const k = ease.outBack(prog(t, 0.05, 0.4)); box(g, 760, 105, 400 * k, 130, '#ffffff', 40, 7); if (k > 0.8) text(g, '11:47 PM', 960, 173, { size: 78, color: INK });
    box(g, 240, 935, 1440, 18, '#ffffff', 9, 4); box(g, 240, 935, 1440 * (0.3 + 0.15 * t / info.dur), 18, '#ff4a30', 9, 0);
    circle(g, 330, 160, 44, '#ff8a5a'); text(g, '@knife.rescue', 400, 160, { size: 48, color: '#ffffff', align: 'left', stroke: 10, strokeColor: INK }); }); } });

// b: you don't even own one: your own kitchen drawer, no knife
reg('b', { draw(g, t, info) { flat(g, ['#c6f2e8', '#9fded0', '#74c2c4']);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.55, 0.52], () => { for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) box(g, i * 180 - 100, j * 150 - 20, 172, 142, 'rgba(255,255,255,.2)', 10, 0);
    floorAt(g, 940, '#cc9c6c'); box(g, 760, 380, 1050, 580, '#c4845a', 26, 9); box(g, 820, 450, 930, 420, '#f6dcb4', 18, 8); box(g, 790, 880, 990, 70, '#a86c48', 20, 8); box(g, 1190, 898, 190, 30, '#e8e4ee', 14, 5);
    for (const x of [1040, 1270, 1510]) seg(g, [[x, 460], [x, 860]], 10, '#a86c48');
    // spoon, fork, rubber duck, empty knife slot
    g.fillStyle = '#c8d4e0'; g.beginPath(); g.ellipse(930, 540, 45, 70, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); box(g, 912, 600, 36, 220, '#c8d4e0', 18, 7);
    box(g, 1137, 600, 36, 220, '#c8d4e0', 18, 7); box(g, 1100, 480, 110, 140, '#c8d4e0', 34, 7); for (const d of [1128, 1155, 1182]) seg(g, [[d, 482], [d, 560]], 9, INK);
    circle(g, 1390, 690, 62, '#ffd04a'); circle(g, 1425, 610, 40, '#ffd04a'); circle(g, 1437, 600, 7, INK); poly(g, [[1458, 608], [1505, 622], [1458, 635]], '#ff8a2a', 5);
    const k = ease.outBack(prog(t, 0.35, 0.7)); if (k > 0) { g.save(); g.translate(1630, 650); g.scale(k, k); g.setLineDash([22, 16]); g.strokeStyle = '#e8432e'; g.lineWidth = 9; rr(g, -75, -180, 150, 360, 40); g.stroke(); g.setLineDash([]); text(g, '?', 0, 0, { size: 170, color: '#e8432e' }); g.restore(); }
    drawToon(g, { x: 400, y: 1010, s: 3.1, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.55, expr: t < 0.8 ? 'confused' : 'deadpan', look: [0.8, 0.2] }); }); } });

// c: three hours ago, daylight: you sit down and start drawing
function chair(g, x, y, k = 1) { box(g, x - 150 * k, y - 400 * k, 42 * k, 400 * k, '#b4744e', 16); box(g, x - 165 * k, y - 400 * k, 72 * k, 150 * k, '#e8845a', 24); box(g, x - 150 * k, y - 200 * k, 215 * k, 36 * k, '#c4845a', 12); box(g, x + 25 * k, y - 168 * k, 30 * k, 168 * k, '#8a5440', 8); }
function studyScene(g, t, time, h, m, o) { room(g, t, { time, desk: false, lamp: false }); D.clock(g, 1480, 190, 0.95, { h, m }); chair(g, 560, 1000);
  drawToon(g, { x: 560, y: 1000, s: 2.6, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.6, expr: o.expr, look: o.look || [0.8, 0.4] });
  box(g, 660, 780, 1100, 46, '#c4845a', 14); for (const d of [700, 1690]) box(g, d, 826, 36, 160, '#8a5440', 8); }
reg('c', { draw(g, t, info) { const td = at(info, 'draw', 1.4);
  cam(g, t, info.dur, [1.08, 0.5, 0.52], [1.0, 0.5, 0.5], () => { studyScene(g, t, 'day', 8, 47, { expr: t < td ? 'determined' : 'happy' });
    // big sketchbook: a drawing appears line by line
    box(g, 920, 430, 640, 360, '#fffdf6', 18, 8); seg(g, [[1240, 440], [1240, 780]], 6, '#c8bca8'); for (let i = 0; i < 9; i++) seg(g, [[945 + i * 36, 418], [945 + i * 36, 448]], 9, INK);
    const lines = [[[1000, 690], [1060, 560], [1130, 690]], [[1015, 690], [1015, 730], [1115, 730], [1115, 690]], [[1340, 650], [1370, 580], [1440, 565], [1480, 640], [1420, 700], [1350, 670]]];
    const k = prog(t, 0.2, info.dur - 0.1) * 11; let n = 0, tip = [1000, 690]; for (const L of lines) for (let i = 1; i < L.length; i++, n++) { const p = clamp(k - n); if (p <= 0) continue; tip = [lerp(L[i - 1][0], L[i][0], p), lerp(L[i - 1][1], L[i][1], p)]; seg(g, [L[i - 1], tip], 9, '#3a4a8a'); }
    seg(g, [tip, [tip[0] + 90, tip[1] - 130]], 22, INK); seg(g, [[tip[0] + 8, tip[1] - 11], [tip[0] + 84, tip[1] - 121]], 12, '#ffd04a'); D.mug(g, 1670, 780, 0.8, { t }); });
  POP.tape(g, 400, 150, t - 0.1, { text: '3 hours ago', s: 0.85 }); } });

// d: two hours ago, evening: the sketchbook is shut, "one more video"
reg('d', { draw(g, t, info) { const to = at(info, 'one', 2.5), tv = at(info, 'video', 2.9);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.56, 0.5], () => { studyScene(g, t, 'evening', 9, 47, { expr: t < to ? 'friendly' : 'smirk', look: [0.9, 0.1] });
    poly(g, [[760, 748], [940, 740], [975, 780], [785, 780]], '#2f9a80'); seg(g, [[720, 770], [770, 755]], 10, '#ffd04a');
    box(g, 1150, 220, 360, 640, '#1e1c26', 54, 9); feed(g, 1170, 245, 320, 590, t, 0, [at(info, 'promised', 1.0) + 0.1, to, tv + 0.25]); box(g, 1275, 232, 110, 24, '#1e1c26', 12, 0);
    for (const s0 of [at(info, 'promised', 1.0) + 0.1, to, tv + 0.25]) thumbSwipe(g, 1420, 700, t, s0);
    if (t > to) { const k = ease.outBack(prog(t, to, to + 0.3)); g.save(); g.translate(1700, 420); g.scale(k, k); g.rotate(0.08); circle(g, 0, 0, 125, '#ff4a30'); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); text(g, '+1', 0, -22, { size: 105, color: '#ffffff' }); text(g, 'more', 0, 62, { size: 48, color: '#ffffff' }); g.restore(); } });
  POP.tape(g, 400, 150, t - 0.1, { text: '2 hours ago', s: 0.85 }); } });

// e: negotiating with tomorrow: a bright office, a contract on the table
function tomorrow(g, x, y, s, t, o = {}) { g.save(); g.translate(x, y + Math.sin(t * 2.5) * 6); g.scale(s, s); g.rotate(o.rot || 0);
  box(g, -190, -250, 380, 440, '#fffdf6', 30, 9); box(g, -190, -250, 380, 110, '#e8643c', 30, 9); for (const d of [-100, 100]) box(g, d - 14, -285, 28, 75, '#c8d4de', 14, 6);
  text(g, o.title || 'TOMORROW', 0, -192, { size: 56, color: '#fffdf6' });
  if (o.face !== false) { for (const d of [-1, 1]) { circle(g, d * 70, -45, 36, '#eef4ff'); circle(g, d * 70 - 12, -43, 17, INK); seg(g, [[d * 105, -108], [d * 40, -94 - d * 10]], 11, INK); } seg(g, [[-60, 40], [-20, 25], [30, 32], [62, 15]], 11, INK); poly(g, [[-18, 80], [18, 80], [34, 160], [0, 188], [-34, 160]], '#2f5aa8', 6); }
  g.restore(); }
reg('e', { draw(g, t, info) { const tw = at(info, 'tomorrow', 1.25);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.52], () => { flat(g, ['#fbfdff', '#e4eefa', '#c4d6f0']); floorAt(g, 920, '#8aa0b8');
    box(g, 120, 100, 620, 460, '#9fd8fa', 16, 10); for (let i = 0; i < 7; i++) box(g, 140 + i * 84, 520 - 90 - (i * 67) % 180, 74, 130 + (i * 67) % 180, '#6a9ac8', 6, 4); seg(g, [[430, 100], [430, 560]], 12, '#ffffff');
    box(g, 900, 130, 460, 270, '#ffffff', 14, 9); text(g, 'START DATE', 1130, 200, { size: 58, color: '#2f5aa8' }); text(g, 'today', 1130, 285, { size: 62, color: INK }); const x = prog(t, 0.25, 0.55); if (x > 0) seg(g, [[1050, 288], [1050 + 160 * x, 282]], 12, '#e8432e'); if (t > tw) text(g, 'tomorrow', 1130, 350, { size: 62, color: '#e8432e' });
    D.plant(g, 1780, 920, 1.5, { kind: 'tall', t }); chair(g, 470, 1000, 1.1);
    drawToon(g, { x: 470, y: 1000, s: 2.75, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.65, expr: t < tw ? 'skeptical' : 'hopeful', look: [0.8, -0.1] });
    const k = ease.outBack(prog(t, 0.05, 0.5)); tomorrow(g, lerp(2200, 1480, k), 620, 1.0, t);
    box(g, 600, 780, 760, 44, '#c4845a', 14); box(g, 950, 824, 60, 170, '#8a5440', 8);
    poly(g, [[800, 705], [1060, 695], [1095, 780], [825, 780]], '#fffdf6'); for (let i = 0; i < 3; i++) seg(g, [[850 + i * 6, 725 + i * 16], [1030 + i * 6, 718 + i * 16]], 5, '#9aa8c0'); text(g, 'DEAL?', 940, 680, { size: 66, color: INK, stroke: 14, strokeColor: '#ffffff' }); }); } });

// f: tomorrow you'll wake up early: sunny morning, 6:00
reg('f', { draw(g, t, info) { const te = at(info, 'wake', 0.95);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.48, 0.5], () => { room(g, t, { time: 'morning', desk: false }); bed(g, t, { time: 'morning' });
    for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(255,240,170,.28)'; g.beginPath(); g.moveTo(790 + i * 70, 450); g.lineTo(830 + i * 70, 450); g.lineTo(560 + i * 170, 870); g.lineTo(470 + i * 170, 870); g.fill(); }
    box(g, 1560, 740, 260, 220, '#c4845a', 18); const sh = t > te ? Math.sin(t * 60) * 7 : 0; D.alarmClock(g, 1690 + sh, 740, 1.35, { h: 6, m: 0, ring: t > te });
    drawToon(g, { x: 1330, y: 1010, s: 2.9, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.35, expr: t < te ? 'friendly' : 'excited' }); }); } });

// g: tomorrow you'll finally get serious: clean desk, checklist ticking
reg('g', { draw(g, t, info) { const ts = at(info, 'serious', 1.6);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.55, 0.5], () => { flat(g, ['#ffe88e', '#ffd46a', '#ffb45e']); for (let i = 0; i < 14; i++) box(g, i * 160 - 80, -60, 70, 1000, 'rgba(255,255,255,.16)', 0, 0); floorAt(g, 930, '#c4845a');
    box(g, 960, 120, 720, 740, '#fffdf6', 24, 9); box(g, 1170, 80, 300, 80, '#8aa0b8', 18); text(g, 'THE NEW ME', 1320, 240, { size: 78, color: INK });
    ['wake at 5', 'no phone', 'draw all day', 'no excuses'].forEach((s, i) => { const y = 380 + i * 125; box(g, 1040, y - 40, 80, 80, '#ffffff', 14); text(g, s, 1160, y, { size: 66, color: '#2f3a6a', align: 'left' }); const k = prog(t, 0.35 + i * 0.3, 0.55 + i * 0.3); if (k > 0) seg(g, k < 0.5 ? [[1056, y], [1056 + 26 * k * 2, y + 24 * k * 2]] : [[1056, y], [1082, y + 24], [1082 + 54 * (k - 0.5) * 2, y + 24 - 68 * (k - 0.5) * 2]], 15, '#2f9a62'); });
    drawToon(g, { x: 480, y: 1010, s: 3.1, cast: HERO, actions: [[0, 'idle'], [ts, 'handsHips']], t, facing: 1, yaw: 0.45, expr: t < ts ? 'focused' : 'determined', look: [0.3, 0] }); });
  POP.stamp(g, 1590, 880, t - ts, { text: 'SERIOUS', s: 0.8 }); } });

// h: the person you've been promising to become: an art show of future you; six months fly off
reg('h', { draw(g, t, info) { const tp = at(info, 'person', 1.35), t6 = at(info, 'six', 3.6);
  cam(g, t, info.dur, [1.0, 0.45, 0.5], [1.06, 0.5, 0.48], () => { flat(g, ['#fffdf8', '#f6efe8', '#e2d8e8']); floorAt(g, 920, '#d4a674'); for (let i = 0; i < 14; i++) seg(g, [[i * 190 - 200, 920], [i * 220 - 400, 1100]], 4, 'rgba(120,70,30,.35)');
    box(g, 700, 70, 1180, 70, '#e8643c', 16); text(g, 'FUTURE YOU: SOLO SHOW', 1290, 107, { size: 52, color: '#ffffff' });
    const frame = (x, y, w, h, bg, k, art) => { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); box(g, -w / 2 - 22, -h / 2 - 22, w + 44, h + 44, '#e8b83c', 12, 8); box(g, -w / 2, -h / 2, w, h, bg, 6, 6); art(); g.restore(); };
    frame(850, 330, 210, 250, '#8fd4f8', ease.outBack(prog(t, 0.1, 0.4)), () => { circle(g, 35, -55, 30, '#ffe27a'); poly(g, [[-95, 110], [-20, -10], [50, 110]], '#2f9a80', 5); });
    frame(850, 660, 210, 220, '#ffc0b0', ease.outBack(prog(t, 0.3, 0.6)), () => { creature(g, 0, 80, 0.7, t, { glow: false, color: '#8a7af0' }); });
    frame(1780, 480, 150, 430, '#c8b8f8', ease.outBack(prog(t, 0.5, 0.8)), () => { for (let i = 0; i < 5; i++) circle(g, Math.sin(i * 2) * 35, -160 + i * 80, 34, ['#ff6a8a', '#ffd04a', '#3ac0ac'][i % 3]); });
    frame(1350, 520, 540, 600, '#aee8f0', ease.outBack(prog(t, tp - 0.15, tp + 0.3)), () => { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * 0.2; poly(g, [[0, -60], [Math.cos(a) * 270, -60 + Math.sin(a) * 270], [Math.cos(a + 0.22) * 270, -60 + Math.sin(a + 0.22) * 270]], '#d4f6fa', 0); }
      drawToon(g, { x: -40, y: 285, s: 2.0, cast: HERO, action: 'handsHips', t, facing: 1, yaw: 0.3, expr: 'proud' }); D.trophy(g, 160, 270, 1.15, { t }); });
    drawToon(g, { x: 340, y: 1010, s: 2.8, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.65, expr: t < t6 ? 'hopeful' : 'disappointed', look: [0.8, -0.3] });
    const months = ['JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV'], t0 = t6 - 1.1;
    for (let i = 5; i >= 0; i--) { const s0 = t0 + i * 0.33, p = i === 5 ? 0 : ease.in(prog(t, s0, s0 + 0.5)); if (p >= 1) continue;
      tomorrow(g, 560 + p * (i % 2 ? 260 : -260), 290 + p * 950, 0.5, 0, { title: months[i], face: false, rot: p * (i % 2 ? 1.2 : -1.2) });
      if (p === 0) { text(g, 'start', 560, 295, { size: 55, color: INK }); text(g, 'later', 560, 350, { size: 55, color: INK }); } } }); } });

// i: but tonight: pull away from the phone to the whole room
reg('i', { draw(g, t, info) { const p = ease.inOut(prog(t, 0.05, info.dur - 0.15)), z = Math.exp(lerp(Math.log(9), 0, p)), u = clamp((1 / z - 1 / 9) / (1 - 1 / 9)), fx = lerp(670, 960, u), fy = lerp(690, 540, u);
  g.save(); g.translate(960, 540); g.scale(z, z); g.translate(-fx, -fy); night(g, t, { expr: 'tired', vt: t, lamp: true }); g.restore(); } });

// j: a small red creature at the end of your bed
reg('j', { draw(g, t, info) { const ts = at(info, 'small', 0.45), tb = at(info, 'creature', 1.0);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.28, 0.5, 0.6], () => { room(g, t, { lamp: true }); bed(g, t, {}, () => hero(g, t, { expr: t < tb ? 'tired' : 'surprised', look: [1, 0] }), () => { heldPhone(g, 670, 690);
      const k = ease.outBack(prog(t, ts, ts + 0.45)); if (k > 0) creature(g, 1080, 748, 0.95 * k, t, { glow: false, look: [0, 0], squash: Math.exp(-Math.max(0, t - tb) * 6) * Math.sin(Math.max(0, t - tb) * 24) * 0.1 }); }); }); } });

// k: it's looking at you
reg('k', { draw(g, t, info) { const ty = at(info, 'you', 0.8);
  cam(g, t, info.dur, [1.0, 0.5, 0.52], [1.2, 0.5, 0.46], () => { g.save(); g.translate(960, 540); g.scale(1.9, 1.9); g.translate(-1050, -470); room(g, t, { lamp: true, desk: false }); g.restore();
    box(g, -100, 880, 2120, 360, '#5a70d0', 120, 9); box(g, -100, 880, 2120, 60, '#8a9cf0', 30, 6);
    creature(g, 960, 930, 3.5, t, { glow: false, look: t < ty ? [-0.8, 0.1] : [0, 0] }); }); } });

// l, m: you swipe: it doubles, then bigger
function povShot(g, t, sw, grow) {
  room(g, t, { lamp: true });
  let s = grow[0][1]; for (const [at0, v] of grow) if (t >= at0) s = lerp(s, v, clamp(ease.outBack(prog(t, at0, at0 + 0.38)), 0, 1.2));
  const last = grow.filter(([a]) => t >= a).pop(), q = t - (last ? last[0] : 0), sh = last && last[0] > 0 ? Math.exp(-q * 8) * Math.sin(q * 70) * 16 : 0;
  g.save(); g.translate(sh, 0); creature(g, 1380, 960, s, t, { glow: false, look: [-0.7, -0.1], mood: s > 3 ? 'hungry' : 'watch' });
  handPhone(g, 560, 560, 1.3, (g2, x, y, w, h) => feed(g2, x, y, w, h, t, 0, sw), { sleeve: '#2f4a7a' });
  for (const s0 of sw) thumbSwipe(g, 660, 880, t, s0); g.restore();
}
reg('l', { draw(g, t, info) { const ts = at(info, 'swipe', 0.2); cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.07, 0.52, 0.5], () => povShot(g, t, [ts], [[0, 1.15]])); } });
reg('m', { draw(g, t, info) { const g1 = at(info, 'bigger', 0.4), s2 = at(info, 'swipe', 1.2), g2 = at(info, 'bigger', 2.1, 1); cam(g, t, info.dur, [1.04, 0.5, 0.5], [1.0, 0.5, 0.5], () => povShot(g, t, [s2], [[0, 1.15], [g1, 2.3], [g2, 3.9]])); } });

// n: you turn off your phone: it stops
reg('n', { draw(g, t, info) { const toff = at(info, 'off', 0.45), tst = at(info, 'stops', 1.5), dark = ease.out(prog(t, toff, toff + 0.25));
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.06, 0.54, 0.5], () => night(g, Math.min(t, tst), { lamp: true, expr: t < toff ? 'tired' : t < tst ? 'worried' : 'surprised', phone: 1 - dark, cs: 2.55, cx: 1290, cy: 880, c: { frozen: t >= tst, look: [-0.9, -0.15] } }));
  veil(g, '#101c48', 0.22 * dark); } });

// o: that's interesting: you and it, eye to eye
reg('o', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.48, 0.5], [1.12, 0.46, 0.47], () => { g.save(); g.translate(960, 540); g.scale(1.6, 1.6); g.translate(-960, -500); room(g, 0.4, { lamp: true, desk: false }); g.restore();
    creature(g, 1480, 1040, 3.4, 0.4, { glow: false, frozen: true, look: [-1, -0.1] }); bigToonFace(g, 600, 590, 300, { cast: HERO, expr: 'curious', t, look: [0.85, 0] }); }); } });
