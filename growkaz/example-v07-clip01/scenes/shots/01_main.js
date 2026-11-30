// V07 "What If Every Time You Avoided Something, It Grew?" Clip 1: the hook. Cobalt night + tomato-red creature.
import { E, registerShot as reg, ease, prog, clamp, lerp, rr, seg, circle, glow, alpha, text, veil, rng } from '/engine/core.js';
import { drawToon, bigToonFace, HERO } from '/engine/toon2d.js';
import { cam, grad, motes, vig } from '/engine/cine.js';
import { handPhone } from '/engine/storyfx.js';
import { D } from '/engine/props2d.js';
import { POP } from '/engine/popups.js';
import { creature } from '/engine/creature.js';

const INK = '#1d1418', W = () => E.W, H = () => E.H;
const box = (g, x, y, w, h, fill, r = 14, lw = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const poly = (g, pts, fill, lw = 6) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); } };
// local time of the n-th time a script word is spoken inside this shot
const at = (info, word, dflt, n = 0) => { const w = E.words.filter((w) => w.start >= info.shot.start - 0.15 && w.word.toLowerCase().replace(/[^a-z]/g, '') === word)[n]; return w ? w.start - info.shot.start : dflt; };

// ---------- the rusty knife video ----------
// clean 0..1 = how much of the blade has been scrubbed
function knife(g, x, y, s, t, clean) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.08);
  const blade = [[-420, -62], [150, -78], [190, -70], [190, 52], [-170, 60], [-330, 30]];
  poly(g, blade, '#8a5232', 9);
  g.save(); g.beginPath(); blade.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.clip();
  const r = rng(7); for (let i = 0; i < 150; i++) circle(g, -430 + r() * 630, -85 + r() * 150, 3 + r() * 15, ['#6a3418', '#a8602c', '#5a2c1a', '#c07a38'][i % 4]);
  const edge = -430 + 640 * clean;
  g.beginPath(); g.moveTo(-440, -100); g.lineTo(edge + 40, -100); g.lineTo(edge - 40, 90); g.lineTo(-440, 90); g.closePath(); g.fillStyle = '#c8d4de'; g.fill();
  g.save(); g.clip(); g.fillStyle = '#eef6fc'; g.fillRect(-440, -42, 660, 20); g.fillStyle = '#9aaaba'; g.fillRect(-440, 22, 660, 50); g.restore();
  g.restore(); g.beginPath(); blade.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.strokeStyle = INK; g.lineWidth = 9; g.stroke();
  box(g, 180, -86, 40, 152, '#d8b45a', 10, 9); box(g, 215, -66, 270, 112, '#7a4228', 46, 9); for (const d of [290, 400]) circle(g, d, -10, 15, '#e8cc80');
  g.restore();
}
function sponge(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(0.12); box(g, -110, -64, 220, 90, '#ffd04a', 24, 8); box(g, -110, 14, 220, 46, '#3f9a6a', 14, 8);
  box(g, 20, -150, 90, 130, '#f6d0b0', 44, 7); box(g, -46, -128, 76, 100, '#f6d0b0', 36, 7); g.restore(); }
// whole video frame: workbench + knife + scrubbing sponge; w x h area centred at 0,0
function knifeVideo(g, w, h, t, clean) {
  const gr = g.createLinearGradient(0, -h / 2, 0, h / 2); gr.addColorStop(0, '#5a3a2a'); gr.addColorStop(1, '#2e1c16'); g.fillStyle = gr; g.fillRect(-w / 2, -h / 2, w, h);
  for (let i = -3; i <= 3; i++) seg(g, [[-w / 2, i * h / 7], [w / 2, i * h / 7 + 12]], 5, 'rgba(20,8,4,.5)');
  const k = Math.min(w / 1100, h / 600);
  knife(g, 0, 20 * k, k, t, clean);
  const sx = (-420 + 640 * clean + Math.sin(t * 17) * 55) * k;
  for (let i = 0; i < 9; i++) { const p = (t * 1.7 + i * 0.13) % 1; circle(g, sx + Math.cos(i * 2.4) * 150 * p * k, (20 - 120 * p + Math.sin(i) * 40) * k, (16 - 12 * p) * k, alpha('#f4fbff', 0.8 * (1 - p))); }
  sponge(g, sx, (30 + Math.sin(t * 34) * 8) * k, k);
}

// ---------- bedroom at night (2D, cobalt) ----------
function room(g, t, o = {}) {
  grad(g, [[0, '#141c58'], [0.7, '#26358c'], [1, '#1a2260']]);
  g.fillStyle = '#151a42'; g.fillRect(-W(), 870, W() * 3, H()); seg(g, [[-W(), 870], [W() * 2, 870]], 7, INK); for (let i = 0; i < 6; i++) seg(g, [[-200 + i * 420, 870], [-380 + i * 480, 1100]], 4, 'rgba(0,0,0,.35)');
  // window + moon
  box(g, 760, 130, 400, 330, '#0a1038', 18, 10); circle(g, 1060, 210, 44, '#fff0c0'); glow(g, 1060, 210, 220, '#ffe9b0', 0.3); circle(g, 1082, 196, 38, '#0a1038');
  const r = rng(4); for (let i = 0; i < 18; i++) circle(g, 780 + r() * 360, 150 + r() * 200, 2 + r() * 2, alpha('#ffffff', 0.5 + 0.4 * Math.sin(t * 2 + i)));
  for (let i = 0; i < 6; i++) box(g, 775 + i * 62, 380 - (i % 3) * 30, 52, 80 + (i % 3) * 30, '#18225a', 4, 0);
  seg(g, [[960, 130], [960, 460]], 12, '#6a7ad0'); seg(g, [[760, 295], [1160, 295]], 12, '#6a7ad0');
  // posters + shelf
  box(g, 250, 180, 170, 220, '#e8b04a', 10); circle(g, 335, 265, 45, '#e8432e'); poly(g, [[265, 385], [330, 310], [405, 385]], '#2a6a7a', 4);
  box(g, 460, 230, 140, 170, '#8fd0c4', 10); seg(g, [[485, 365], [530, 290], [575, 340]], 8, INK);
  box(g, 1350, 300, 420, 22, '#8a5a48', 8); D.bookStack(g, 1430, 300, 0.6); D.plant(g, 1690, 300, 0.6, { kind: 'leafy', t });
  // desk with closed sketchbook
  const dx = 1560; box(g, dx - 270, 690, 540, 34, '#a8684a', 10); for (const d of [-240, 215]) box(g, dx + d, 724, 28, 150, '#7a4434', 6);
  D.deskLamp(g, dx + 170, 690, 0.85, { on: o.lamp === false ? 0 : 1 });
  poly(g, [[dx - 150, 658], [dx + 40, 652], [dx + 62, 690], [dx - 132, 690]], '#2f8f7a'); seg(g, [[dx - 120, 660], [dx - 98, 688]], 6, '#f2dfa6'); text(g, 'SKETCH', dx - 28, 672, { size: 26, color: '#fff3d6' });
  seg(g, [[dx - 215, 680], [dx - 160, 668]], 10, '#ffd04a'); D.mug(g, dx - 220, 690, 0.5, { t });
}
// bed in front of the room; who() draws what sits in it (before the duvet covers the legs)
function bed(g, t, who, after) { box(g, 190, 560, 80, 340, '#8a5240', 30); box(g, 250, 720, 960, 90, '#e8e4f4', 30);
  box(g, 285, 650, 230, 110, '#ffffff', 52); if (who) who();
  box(g, 520, 735, 710, 130, '#4a62c8', 54); box(g, 505, 730, 95, 135, '#7a92e8', 40); box(g, 220, 840, 1020, 70, '#5a3430', 18); for (const x of [250, 1150]) box(g, x, 905, 44, 44, '#3a2020', 8); if (after) after(); }
const hero = (g, t, o = {}) => drawToon(g, { x: 530, y: 900, s: 2.35, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.55, expr: o.expr || 'tired', look: o.look || [0.7, 0.2] });
function heldPhone(g, x, y, on = 1, t = null) { box(g, x - 28, y - 50, 56, 100, '#1e1c26', 12, 3); if (on > 0) { if (t == null) box(g, x - 23, y - 44, 46, 88, '#bfe6ff', 6, 0); else { g.save(); rr(g, x - 23, y - 44, 46, 88, 6); g.clip(); g.translate(x, y); g.rotate(Math.PI / 2); knifeVideo(g, 88, 46, t, 0.9); g.restore(); } glow(g, x, y, 220, '#9fd8ff', (t == null ? 0.3 : 0.12) * on); } }
// the full bedroom picture with creature at the end of the bed
function night(g, t, o = {}) { room(g, t, o); bed(g, t, () => hero(g, t, o), () => { heldPhone(g, 670, 690, o.phone ?? 1, o.vt); if (o.cs) creature(g, o.cx ?? 1080, o.cy ?? 748, o.cs, t, o.c || {}); }); }

// ---------- POV phone with short videos ----------
function video(g, kind, x, y, w, h, t) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x + w / 2, y + h / 2);
  if (kind === 0) { g.rotate(Math.PI / 2); knifeVideo(g, h, w, t, 0.9); }
  if (kind === 1) { g.fillStyle = '#ffb03c'; g.fillRect(-w, -h, w * 2, h * 2); circle(g, 0, 40, 120, '#3a3440'); circle(g, 0, 40, 95, '#5a5462'); box(g, 100, 25, 130, 32, '#3a3440', 14); circle(g, Math.sin(t * 5) * 30, 40 - Math.abs(Math.sin(t * 6)) * 120, 46, '#fff4c0'); circle(g, Math.sin(t * 5) * 30, 40 - Math.abs(Math.sin(t * 6)) * 120, 18, '#ffc83a'); }
  if (kind === 2) { g.fillStyle = '#2aa89a'; g.fillRect(-w, -h, w * 2, h * 2); for (let i = 0; i < 5; i++) { const p = (t * 0.8 + i * 0.2) % 1; box(g, -120 + i * 12, 200 - p * 300, 240 - i * 24, 42, ['#ff6a8a', '#ffd04a', '#8a7ae8'][i % 3], 20); } circle(g, 0, -150 + Math.sin(t * 7) * 12, 40, '#fff6e4'); }
  if (kind === 3) { g.fillStyle = '#6a5ae0'; g.fillRect(-w, -h, w * 2, h * 2); const bx = Math.sin(t * 3) * 70; circle(g, bx, 30, 85, '#f6f0e4'); for (const d of [-1, 1]) { poly(g, [[bx + d * 30, -35], [bx + d * 82, -100], [bx + d * 80, -10]], '#f6f0e4'); circle(g, bx + d * 28, 20, 11, INK); } circle(g, bx, 52, 8, '#ff7a8a'); }
  g.restore();
  for (let i = 0; i < 3; i++) circle(g, x + w - 34, y + h * 0.55 + i * 62, 20, alpha('#ffffff', 0.85));
  box(g, x + 22, y + h - 46, w - 100, 14, 'rgba(255,255,255,.75)', 7, 0);
}
// feed with a swipe at each time in sw[]
function feed(g, x, y, w, h, t, first, sw) {
  let n = first, k = 0; for (const s of sw) if (t >= s) { n++; k = 1 - ease.out(prog(t, s, s + 0.3)); }
  if (k > 0) video(g, (n - 1) % 4, x, y - h * (1 - k), w, h, t);
  video(g, n % 4, x, y + h * k, w, h, t);
}
function thumb(g, x, y, t, s0) { const p = prog(t, s0 - 0.12, s0 + 0.28); if (p <= 0 || p >= 1) return; box(g, x - 34, y - 330 * ease.inOut(p), 68, 190, '#f6d0b0', 34, 6); }

// ---------- shots ----------
// a: object macro, the knife gets cleaned; 11:47 glows
reg('a', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.14, 0.46, 0.52], () => {
    g.save(); g.translate(960, 540); knifeVideo(g, 2200, 1200, t, 0.08 + 0.55 * prog(t, 0, info.dur)); g.restore(); });
  const k = ease.outBack(prog(t, 0.05, 0.4)); g.save(); g.translate(960, 150); g.scale(k, k); text(g, '11:47 PM', 0, 0, { size: 150, color: '#fff6e0', stroke: 18, strokeColor: INK }); g.restore();
  box(g, 140, 975, 1640, 16, 'rgba(255,255,255,.35)', 8, 0); box(g, 140, 975, 1640 * (0.3 + 0.12 * t / info.dur), 16, '#ff4a30', 8, 0);
  vig(g, 0.6); } });

// b: you don't even own one
reg('b', { draw(g, t, info) { grad(g, [[0, '#17206a'], [1, '#080c2c']]); glow(g, 960, 1000, 800, '#9fd8ff', 0.3);
  const tk = at(info, 'rusty', 1.0);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.14, 0.46, 0.47], () => { bigToonFace(g, 760, 560, 290, { cast: HERO, expr: t < tk ? 'deadpan' : 'confused', t, look: [0.1, 0.65] });
    const k = ease.outBack(prog(t, tk - 0.2, tk + 0.2)); if (k > 0) { g.save(); g.translate(1490, 400); g.scale(k, k); circle(g, -270, 190, 24, '#f4f0ff'); circle(g, -200, 140, 40, '#f4f0ff'); box(g, -210, -170, 440, 330, '#f4f0ff', 120, 8);
      knife(g, 0, -10, 0.38, t, 0); const x = ease.out(prog(t, tk + 0.35, tk + 0.6)); if (x > 0) for (const d of [-1, 1]) seg(g, [[-130 * d, -110], [-130 * d + 260 * d * x, -110 + 210 * x]], 26, '#e8432e'); g.restore(); } });
  motes(g, t, '#9fd8ff', 14); vig(g, 0.55); } });

// a wooden chair behind a seated hero (feet at x, y)
function chair(g, x, y, k = 1) { box(g, x - 150 * k, y - 400 * k, 42 * k, 400 * k, '#8a5240', 16); box(g, x - 165 * k, y - 400 * k, 72 * k, 150 * k, '#a8684a', 24); box(g, x - 150 * k, y - 200 * k, 215 * k, 36 * k, '#a8684a', 12); box(g, x + 25 * k, y - 168 * k, 30 * k, 168 * k, '#7a4434', 8); }

// c + d: three hours ago at the desk; two hours ago, one more video
function deskScene(g, t, o) {
  grad(g, [[0, '#f0a45a'], [0.75, '#f8d09a'], [1, '#c8805a']]); g.fillStyle = '#8a5240'; g.fillRect(-W(), 900, W() * 3, H()); seg(g, [[-W(), 900], [W() * 2, 900]], 7, INK);
  box(g, 150, 150, 380, 340, '#7a5ab0', 18, 10); circle(g, 340, 400, 80, '#ffd98a'); seg(g, [[340, 150], [340, 490]], 12, '#fff3d6');
  D.clock(g, 960, 250, 1.25, { h: o.h, m: o.m });
  chair(g, 760, 960);
  drawToon(g, { x: 760, y: 960, s: 2.5, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.6, expr: o.expr, look: o.look || [0.7, 0.4] });
  box(g, 850, 745, 780, 40, '#a8684a', 12); for (const d of [885, 1575]) box(g, d, 785, 30, 130, '#7a4434', 6);
  D.deskLamp(g, 1500, 745, 1.0, { on: 1 }); D.mug(g, 1360, 745, 0.65, { t });
}
reg('c', { draw(g, t, info) { const td = at(info, 'draw', 1.9);
  cam(g, t, info.dur, [1.12, 0.52, 0.5], [1.0, 0.5, 0.5], () => { deskScene(g, t, { h: 8, m: 47, expr: t < td ? 'determined' : 'confident' });
    poly(g, [[930, 705], [1090, 700], [1125, 745], [955, 745]], '#fffaf0'); poly(g, [[1090, 700], [1250, 705], [1285, 745], [1125, 745]], '#fffaf0'); seg(g, [[1090, 702], [1125, 744]], 5, INK);
    const q = Math.sin(t * 9) * 16; seg(g, [[1010 + q, 722], [1070 + q, 640]], 14, '#ffd04a'); circle(g, 1008 + q, 724, 7, INK); });
  POP.tape(g, 1480, 200, t - 0.25, { text: '3 hours ago', s: 0.85 }); motes(g, t, '#fff4d0', 14); vig(g, 0.35); } });

reg('d', { draw(g, t, info) { const to = at(info, 'one', 2.9), spin = ease.inOut(prog(t, 0, 0.7));
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.16, 0.52, 0.55], () => { deskScene(g, t, { h: spin < 0.5 ? 8 : 9, m: (47 + spin * 60) % 60, expr: t < to ? 'friendly' : 'smirk', look: [0.5, 0.5] });
    poly(g, [[1010, 712], [1170, 706], [1200, 745], [1030, 745]], '#2f8f7a'); heldPhone(g, 910, 700, 1); });
  POP.tape(g, 1480, 200, t - 0.15, { text: '2 hours ago', s: 0.85 }); if (t > to) { POP.note(g, 1450, 480, t - to, { from: 'You', text: 'ok, one more video', s: 0.85 }); }
  motes(g, t, '#9fd8ff', 12); vig(g, 0.45); } });

// e: negotiating with tomorrow (a calendar page across the table)
function tomorrow(g, x, y, s, t, o = {}) { g.save(); g.translate(x, y + Math.sin(t * 2.5) * 6); g.scale(s, s); g.rotate(o.rot || 0);
  box(g, -190, -250, 380, 440, '#fffaf0', 30, 9); box(g, -190, -250, 380, 110, '#e8643c', 30, 9); for (const d of [-100, 100]) box(g, d - 14, -285, 28, 75, '#c8d4de', 14, 6);
  text(g, o.title || 'TOMORROW', 0, -192, { size: 56, color: '#fffaf0' });
  if (o.face !== false) { for (const d of [-1, 1]) { circle(g, d * 70, -40, 36, '#ffffff'); circle(g, d * 70 - 12, -38, 17, INK); seg(g, [[d * 105, -105], [d * 40, -90 - d * 10]], 11, INK); } seg(g, [[-60, 70], [-20, 55], [30, 62], [62, 45]], 11, INK); }
  g.restore(); }
reg('e', { draw(g, t, info) { const tw = at(info, 'tomorrow', 1.6);
  grad(g, [[0, '#2a1c68'], [1, '#10103a']]); glow(g, 960, 150, 700, '#ffd98a', 0.35);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.5, 0.52], () => { seg(g, [[960, -50], [960, 130]], 8, INK); poly(g, [[880, 200], [915, 125], [1005, 125], [1040, 200]], '#ffd04a');
    chair(g, 470, 990, 1.1);
    drawToon(g, { x: 470, y: 990, s: 2.8, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.65, expr: t < tw ? 'skeptical' : 'hopeful', look: [0.8, -0.1] });
    const k = ease.outBack(prog(t, tw - 0.35, tw + 0.05)); tomorrow(g, lerp(2200, 1420, k), 600, 1.05, t);
    box(g, 560, 780, 800, 44, '#a8684a', 14); box(g, 930, 824, 60, 200, '#7a4434', 8);
    poly(g, [[790, 700], [1030, 690], [1065, 780], [815, 780]], '#fffaf0'); text(g, 'DEAL?', 925, 738, { size: 62, color: INK }); });
  motes(g, t, '#ffd98a', 14); vig(g, 0.55); } });

// f: wake up early
reg('f', { draw(g, t, info) { const te = at(info, 'wake', 1.1);
  grad(g, [[0, '#ff9a6a'], [0.6, '#ffd48a'], [1, '#fff0c0']]); const sy = lerp(900, 430, ease.out(prog(t, 0, info.dur))); circle(g, 960, sy, 230, '#fff4c0'); glow(g, 960, sy, 800, '#fff0b0', 0.5);
  for (let i = 0; i < 12; i++) box(g, i * 170 - 30, 760 - (i * 53) % 170, 150, 500, '#7a4a78', 8, 5);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.5, 0.48], () => { const sh = t > te ? Math.sin(t * 60) * 8 : 0; D.alarmClock(g, 480 + sh, 880, 2.1, { h: 6, m: 0, ring: t > te });
    drawToon(g, { x: 1420, y: 1010, s: 3.0, cast: HERO, action: 'idle', t, facing: -1, yaw: 0.45, expr: t < te ? 'friendly' : 'excited' }); });
  vig(g, 0.25); } });

// g: finally get serious
reg('g', { draw(g, t, info) { const ts = at(info, 'serious', 1.6);
  grad(g, [[0, '#1c3a9a'], [1, '#0c1648']]);
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 + t * 0.15; poly(g, [[960, 560], [960 + Math.cos(a) * 1500, 560 + Math.sin(a) * 1500], [960 + Math.cos(a + 0.16) * 1500, 560 + Math.sin(a + 0.16) * 1500]], alpha('#4a72e0', 0.35), 0); }
  cam(g, t, info.dur, [1.0, 0.5, 0.45], [1.25, 0.5, 0.42], () => bigToonFace(g, 960, 580, 300, { cast: HERO, expr: t < ts ? 'skeptical' : 'focused', t, look: [0, 0] }));
  POP.stamp(g, 1630, 860, t - ts, { text: 'SERIOUS', s: 0.75 }); vig(g, 0.5); } });

// h: the person you've been promising to become (6 months tear away)
reg('h', { draw(g, t, info) { const tp = at(info, 'person', 1.4), t6 = at(info, 'six', 3.9);
  grad(g, [[0, '#101850'], [1, '#262a78']]);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.12, 0.5, 0.48], () => { g.fillStyle = '#12163c'; g.fillRect(-W(), 900, W() * 3, H()); seg(g, [[-W(), 900], [W() * 2, 900]], 7, INK);
    // the ideal you, on a poster
    const k = ease.outBack(prog(t, tp - 0.2, tp + 0.35)); if (k > 0) { g.save(); g.translate(1340, 480); g.scale(k, k); box(g, -330, -380, 660, 760, '#ffd04a', 24, 10); box(g, -295, -345, 590, 690, '#8fe0f0', 14, 6);
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * 0.3; poly(g, [[0, -60], [Math.cos(a) * 290, -60 + Math.sin(a) * 290], [Math.cos(a + 0.22) * 290, -60 + Math.sin(a + 0.22) * 290]], alpha('#ffffff', 0.45), 0); }
      drawToon(g, { x: -40, y: 320, s: 2.2, cast: HERO, action: 'handsHips', t, facing: 1, yaw: 0.3, expr: 'proud' }); D.trophy(g, 190, 220, 1.2, { t }); text(g, 'FUTURE YOU', 0, -290, { size: 66, color: INK }); g.restore(); }
    drawToon(g, { x: 430, y: 975, s: 2.65, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.65, expr: t < t6 ? 'hopeful' : 'disappointed', look: [0.8, -0.3] });
    // calendar pages peeling off for six months
    D.bookStack(g, 1840, 905, 0.9); D.plant(g, 830, 905, 1.0, { kind: 'tall', t }); D.mug(g, 700, 905, 0.6, { t });
    const months = ['JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV'], t0 = t6 - 1.4;
    for (let i = 5; i >= 0; i--) { const s0 = t0 + i * 0.36, p = i === 5 ? 0 : ease.in(prog(t, s0, s0 + 0.55)); if (p >= 1) continue;
      tomorrow(g, 800 + p * (i % 2 ? 340 : -340), 330 + p * 900, 0.55, 0, { title: months[i], face: false, rot: p * (i % 2 ? 1.2 : -1.2) });
      if (p === 0) { text(g, 'start', 800, 335, { size: 60, color: INK }); text(g, 'later', 800, 395, { size: 60, color: INK }); } } });
  motes(g, t, '#ffd98a', 14); vig(g, 0.5); } });

// i: but tonight: pull away from the phone to the whole room
reg('i', { draw(g, t, info) { const p = ease.inOut(prog(t, 0.05, info.dur - 0.15)), z = Math.exp(lerp(Math.log(9), 0, p)), u = clamp((1 / z - 1 / 9) / (1 - 1 / 9)), fx = lerp(670, 960, u), fy = lerp(690, 540, u);
  g.save(); g.translate(960, 540); g.scale(z, z); g.translate(-fx, -fy); night(g, t, { expr: 'tired', vt: t }); g.restore();
  veil(g, '#050824', 0.18); motes(g, t, '#9fd8ff', 12); vig(g, 0.55); } });

// j: a small red creature at the end of the bed
reg('j', { draw(g, t, info) { const ts = at(info, 'small', 0.4), tb = at(info, 'creature', 0.95);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.55, 0.56, 0.62], () => { room(g, t); bed(g, t, () => hero(g, t, { expr: 'tired' }), () => { heldPhone(g, 670, 690);
      const k = ease.outBack(prog(t, ts, ts + 0.45)); if (k > 0) creature(g, 1080, 748, 0.95 * k, t, { look: [0, 0], squash: Math.exp(-Math.max(0, t - tb) * 6) * Math.sin(Math.max(0, t - tb) * 24) * 0.1 }); }); });
  veil(g, '#050824', 0.12); vig(g, 0.6); } });

// k: it's looking at you
reg('k', { draw(g, t, info) { const ty = at(info, 'you', 1.0);
  grad(g, [[0, '#17206a'], [1, '#080c2c']]); glow(g, 960, 560, 700, '#ff5a3a', 0.18);
  cam(g, t, info.dur, [1.0, 0.5, 0.52], [1.3, 0.5, 0.45], () => { g.fillStyle = '#4a62c8'; g.beginPath(); g.ellipse(960, 1130, 1300, 260, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 9; g.stroke();
    creature(g, 960, 910, 3.5, t, { look: t < ty ? [-0.8, 0.1] : [0, 0] }); });
  vig(g, 0.65); } });

// l: you swipe -> creature doubles; keeps growing
function povShot(g, t, info, sw, grow) {
  room(g, t, { lamp: false }); veil(g, '#050824', 0.4);
  let s = grow[0][1]; for (const [at0, v] of grow) if (t >= at0) { const q = t - at0; s = lerp(s, v, clamp(ease.outBack(prog(t, at0, at0 + 0.38)), 0, 1.2)); }
  const last = grow.filter(([a]) => t >= a).pop(), q = t - (last ? last[0] : 0), sh = grow.length > 1 && last && last[0] > 0 ? Math.exp(-q * 8) * Math.sin(q * 70) * 16 : 0;
  g.save(); g.translate(sh, 0); creature(g, 1380, 960, s, t, { look: [-0.7, -0.1] });
  handPhone(g, 560, 560, 1.3, (g2, x, y, w, h) => feed(g2, x, y, w, h, t, 0, sw), { sleeve: '#2a3a6a', glowColor: '#9fd8ff' });
  for (const s0 of sw) thumb(g, 660, 880, t, s0); g.restore();
}
reg('l', { draw(g, t, info) { const ts = at(info, 'swipe', 0.25);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.52, 0.5], () => povShot(g, t, info, [ts], [[0, 1.15]])); vig(g, 0.55); } });
reg('m', { draw(g, t, info) { const g1 = at(info, 'bigger', 0.55), s2 = at(info, 'swipe', 1.3), g2 = at(info, 'bigger', 2.75, 1);
  cam(g, t, info.dur, [1.04, 0.5, 0.5], [1.0, 0.5, 0.5], () => povShot(g, t, info, [s2], [[0, 1.15], [g1, 2.3], [g2, 3.9]])); vig(g, 0.55); } });

// n: phone off ... it stops
reg('n', { draw(g, t, info) { const toff = at(info, 'off', 0.55), tst = at(info, 'stops', 1.8), dark = ease.out(prog(t, toff, toff + 0.25));
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.06, 0.54, 0.5], () => { night(g, Math.min(t, tst), { expr: t < toff ? 'tired' : t < tst ? 'worried' : 'surprised', phone: 1 - dark, cs: 2.55, cx: 1290, cy: 880, c: { frozen: t >= tst, look: [-0.9, -0.15] } }); });
  veil(g, '#02041a', 0.38 * dark); glow(g, 1290, 650, 420, '#ff4a30', 0.14); vig(g, 0.65); } });

// o: that's interesting
reg('o', { draw(g, t, info) { grad(g, [[0, '#101648'], [1, '#05071e']]);
  cam(g, t, info.dur, [1.0, 0.45, 0.5], [1.14, 0.44, 0.47], () => { creature(g, 1480, 1040, 3.4, 0.4, { frozen: true, look: [-1, -0.1] }); veil(g, '#04061c', 0.25);
    bigToonFace(g, 640, 590, 300, { cast: HERO, expr: 'curious', t, look: [0.85, 0] }); });
  motes(g, t, '#9fd8ff', 10); vig(g, 0.65); } });
