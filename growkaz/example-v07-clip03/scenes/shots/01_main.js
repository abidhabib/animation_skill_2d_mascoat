// V07 Clip 3 "YOU FIND A LOOPHOLE" (Tuesday, daylight). Same look as clips 1-2. App icons are generic (no brand marks).
import { E, registerShot as reg, ease, prog, clamp, lerp, rr, seg, circle, alpha, text, rng } from '/engine/core.js';
import { drawToon, bigToonFace, HERO } from '/engine/toon2d.js';
import { cam } from '/engine/cine.js';
import { D } from '/engine/props2d.js';
import { POP } from '/engine/popups.js';
import { creature } from '/engine/creature.js';
import { INK, box, poly, flat, floorAt, at, room, bed, chair } from '/engine/v07.js';

const SKIN = '#f6d0b0';
const arm = (g, from, to) => { seg(g, [from, to], 66, INK); seg(g, [from, to], 52, '#2f3a5a'); circle(g, to[0], to[1], 40, INK); circle(g, to[0], to[1], 33, SKIN); };
const popIn = (g, x, y, t, t0, fn, d = 0.3) => { const k = ease.outBack(prog(t, t0, t0 + d)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); };
const tick = (g, x, y, k, c = '#2f9a62') => { if (k <= 0) return; seg(g, k < 0.5 ? [[x - 26, y], [x - 26 + 52 * k, y + 48 * k]] : [[x - 26, y], [x, y + 24], [x + 54 * (k - 0.5) * 2, y + 24 - 68 * (k - 0.5) * 2]], 16, c); };
const sparkle = (g, x, y, s, t, c = '#ffffff') => { const k = 0.6 + 0.4 * Math.sin(t * 8 + x); poly(g, [[x, y - s * k], [x + s * 0.25, y - s * 0.25], [x + s * k, y], [x + s * 0.25, y + s * 0.25], [x, y + s * k], [x - s * 0.25, y + s * 0.25], [x - s * k, y], [x - s * 0.25, y - s * 0.25]], c, 5); };
const sketchbook = (g, x, y, s, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -150, -110, 300, 220, '#2f9a80', 16, 8); for (let i = 0; i < 7; i++) seg(g, [[-120 + i * 40, -128], [-120 + i * 40, -95]], 9, INK); text(g, 'SKETCH', 0, 8, { size: 54, color: '#fff3d6' }); g.restore(); };
const desk = (g, x = 660, w = 1100) => { box(g, x, 780, w, 46, '#c4845a', 14); for (const d of [x + 40, x + w - 70]) box(g, d, 826, 36, 160, '#8a5440', 8); };
const sitter = (g, t, o) => { chair(g, 560, 1000); drawToon(g, { x: 560, y: 1000, s: 2.6, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.6, expr: o.expr, look: o.look || [0.8, 0.3] }); };
const penguin = (g, x, y, s, o = {}) => { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.ellipse(0, -140, 105, 150, 0, 0, 7); g.fillStyle = '#26304a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.ellipse(0, -115, 68, 110, 0, 0, 7); g.fillStyle = '#ffffff'; g.fill();
  for (const d of [-1, 1]) { poly(g, [[d * 95, -190], [d * 150, -70], [d * 92, -100]], '#26304a', 7); circle(g, d * 32, -215, 20, '#ffffff'); circle(g, d * 30, -213, 9, INK); box(g, d * 55 - 38, -6, 76, 30, '#ffa530', 15, 7); } poly(g, [[-30, -185], [30, -185], [0, -145]], '#ffa530', 6);
  if (o.knees > 0) { g.globalAlpha *= o.knees; for (const d of [-1, 1]) { seg(g, [[d * 24, -110], [d * 70, -66], [d * 38, -8]], 18, '#9ab8e8'); circle(g, d * 70, -66, 19, '#e8432e'); } } g.restore(); };
const icon = (g, x, y, s, kind, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -130, -130, 260, 260, ['#d85ab8', '#26304a', '#e8432e'][kind], 62, 10);
  if (kind === 0) { box(g, -76, -50, 152, 112, '#ffffff', 28, 0); circle(g, 0, 8, 38, '#d85ab8'); box(g, -30, -72, 60, 30, '#ffffff', 8, 0); }
  if (kind === 1) { circle(g, -34, 50, 36, '#3ac0ac'); seg(g, [[-6, 48], [-6, -72], [62, -50]], 24, '#3ac0ac'); }
  if (kind === 2) poly(g, [[-38, -64], [72, 0], [-38, 64]], '#ffffff', 0); g.restore(); };

// a: Tuesday morning
reg('a', { draw(g, t, info) { cam(g, t, info.dur, [1.12, 0.5, 0.45], [1.0, 0.5, 0.5], () => { room(g, t, { time: 'morning', desk: false }); bed(g, t, { time: 'morning' }, () => drawToon(g, { x: 530, y: 900, s: 2.35, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.55, expr: 'happy', look: [0.8, -0.2] }));
    popIn(g, 1560, 560, t, 0.05, () => { box(g, -170, -190, 340, 380, '#fffdf8', 34, 10); box(g, -170, -190, 340, 120, '#e8643c', 34, 10); text(g, 'TUE', 0, -128, { size: 86, color: '#ffffff' }); circle(g, 0, 60, 66, '#ffd04a'); for (let i = 0; i < 8; i++) seg(g, [[Math.cos(i * 0.785) * 84, 60 + Math.sin(i * 0.785) * 84], [Math.cos(i * 0.785) * 110, 60 + Math.sin(i * 0.785) * 110]], 12, '#ffa530'); }); }); } });

// b: you've developed a brilliant solution
reg('b', { draw(g, t, info) { const tb = at(info, 'brilliant', 0.9);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.14, 0.48, 0.45], () => { flat(g, ['#fff4b8', '#ffd878', '#ffa870']); bigToonFace(g, 760, 600, 300, { cast: HERO, expr: t < tb ? 'thinking' : 'excited', t, look: [0.6, -0.4] });
    popIn(g, 1400, 460, t, tb, () => { for (let i = 0; i < 10; i++) { const a = i * 0.628 + t; seg(g, [[Math.cos(a) * 230, Math.sin(a) * 230], [Math.cos(a) * 300, Math.sin(a) * 300]], 16, '#ffffff'); } circle(g, 0, -40, 190, '#fff6b0'); D.bulb(g, 0, 20, 2.6, { on: 0 }); }); }); } });

// c: delete everything
reg('c', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.5, 0.52], () => { flat(g, ['#e4f0ff', '#bcd0fa', '#94a8ec']); box(g, 560, 150, 800, 1100, '#1e1c26', 90, 10); box(g, 592, 184, 736, 1040, '#ffffff', 66, 0);
    for (let i = 0; i < 9; i++) { const x = 740 + (i % 3) * 220, y = 340 + Math.floor(i / 3) * 220, sh = t > 0.3 ? Math.sin(t * 38 + i) * 0.12 : 0; icon(g, x, y, 0.66, i % 3, sh); if (t > 0.45 + i * 0.04) { circle(g, x - 75, y - 75, 30, '#e8302a'); text(g, '×', x - 75, y - 72, { size: 52, color: '#ffffff' }); } } }); } });

// d: three apps, gone, gone, gone
reg('d', { draw(g, t, info) { const gone = [0, 1, 2].map((n) => at(info, 'gone', 0.9 + n * 1.35, n));
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.06, 0.5, 0.52], () => { flat(g, ['#d8fbf2', '#a4e6da', '#64c4c4']);
    // the bin
    box(g, 780, 760, 360, 340, '#8a94b0', 30, 10); box(g, 750, 720, 420, 62, '#a8b4d0', 22, 10); for (let i = 0; i < 4; i++) seg(g, [[850 + i * 75, 820], [850 + i * 75, 1050]], 12, '#5a6484');
    [0, 1, 2].forEach((i) => { const x0 = 430 + i * 530, p = ease.in(prog(t, gone[i] - 0.15, gone[i] + 0.4)); if (p < 1) icon(g, lerp(x0, 960, p), lerp(400, 770, p) - Math.sin(p * Math.PI) * 220, 1.25 * (1 - 0.75 * p), i, p * 5);
      else { g.setLineDash([24, 20]); g.strokeStyle = '#ffffff'; g.lineWidth = 9; rr(g, x0 - 150, 250, 300, 300, 70); g.stroke(); g.setLineDash([]); }
      popIn(g, x0, 400, t, gone[i] + 0.12, () => { g.rotate(-0.14); box(g, -165, -66, 330, 132, '#fffdf8', 24, 0); g.strokeStyle = '#e8302a'; g.lineWidth = 12; rr(g, -150, -54, 300, 108, 16); g.stroke(); text(g, 'GONE', 0, 6, { size: 92, color: '#e8302a' }); }, 0.22); }); }); } });

// e: you sit down like someone who finally defeated the internet
reg('e', { draw(g, t, info) { const td = at(info, 'defeated', 3.1);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.12, 0.45, 0.5], () => { room(g, t, { time: 'day', desk: false }); sitter(g, t, { expr: t < 0.9 ? 'determined' : 'proud', look: [0.5, -0.1] }); desk(g); sketchbook(g, 900, 742, 0.5); D.trophy(g, 1230, 780, 1.5, { t });
    // the defeated router waves a white flag
    box(g, 1450, 715, 220, 66, '#3a4060', 20, 8); for (const d of [1490, 1630]) seg(g, [[d, 715], [d + (d < 1550 ? -40 : 40) * clamp((t - td) * 3), 620 + 60 * clamp((t - td) * 3)]], 14, INK); for (let i = 0; i < 3; i++) circle(g, 1500 + i * 60, 748, 11, t > td ? '#e8302a' : '#4aea8a');
    if (t > td) { seg(g, [[1560, 715], [1560, 520]], 12, '#8a5440'); poly(g, [[1560, 525], [1690, 545 + Math.sin(t * 7) * 14], [1560, 605]], '#ffffff', 7); const r = rng(5); for (let i = 0; i < 40; i++) { const x = r() * 1920, y = ((r() * 600 + (t - td) * (260 + r() * 260)) % 900) - 40; box(g, x, y, 18, 28, ['#e8432e', '#ffd04a', '#3ac0ac', '#8a7af0'][i % 4], 5, 3); } } }); } });

// f: you're reading about whether penguins have knees
reg('f', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.14, 0.5, 0.5], () => { flat(g, ['#e8dcff', '#c4b4f4', '#9a90dc']); box(g, 560, 60, 800, 1200, '#1e1c26', 90, 10); box(g, 592, 94, 736, 1140, '#ffffff', 66, 0);
    const sc = -90 * ease.inOut(prog(t, 0.5, info.dur)); g.save(); rr(g, 592, 94, 736, 1140, 66); g.clip(); g.translate(0, sc); text(g, 'Do penguins', 960, 230, { size: 86, color: INK }); text(g, 'have knees?', 960, 325, { size: 86, color: INK }); box(g, 640, 400, 640, 430, '#bfeaff', 30, 8); box(g, 660, 750, 600, 70, '#ffffff', 30, 0); penguin(g, 960, 790, 1.2);
    for (let i = 0; i < 6; i++) seg(g, [[660, 900 + i * 70], [i % 3 === 2 ? 1000 : 1260, 900 + i * 70]], 18, '#d4d0e4'); g.restore(); arm(g, [1900, 1160], [1290 , 900 - Math.abs(Math.sin(t * 5)) * 60]); }); } });

// g: they do, by the way
reg('g', { draw(g, t, info) { cam(g, t, info.dur, [1.04, 0.5, 0.52], [1.14, 0.5, 0.55], () => { flat(g, ['#e8fbff', '#bfe8fa', '#8ac8ec']); floorAt(g, 920, '#eef6ff'); penguin(g, 860, 920, 2.7, { knees: ease.out(prog(t, 0.05, 0.4)) });
    popIn(g, 1480, 430, t, 0.15, () => { box(g, -250, -130, 500, 260, '#fffdf8', 50, 10); text(g, 'YES.', 0, -20, { size: 130, color: '#2f9a62' }); text(g, 'two knees', 0, 75, { size: 54, color: INK }); }); }); } });

// h: the creature grows. fine.
reg('h', { draw(g, t, info) { const tg = at(info, 'grows', 0.65), tf = at(info, 'fine', 1.35);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.55, 0.52], () => { room(g, t, { time: 'day', desk: false }); sitter(g, t, { expr: t < tg ? 'neutral' : t < tf ? 'shocked' : 'annoyed', look: [0.9, -0.1] }); desk(g, 660, 380); creature(g, 1450, 980, 1.6 + 0.9 * ease.outBack(prog(t, tg, tg + 0.35)), t, { glow: false, look: [-1, -0.1] }); }); } });

// i: you put your phone away
reg('i', { draw(g, t, info) { const k = ease.inOut(prog(t, 0.05, 0.6)), c = ease.in(prog(t, 0.65, 0.95));
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.5, 0.55], () => { flat(g, ['#fff6df', '#fbe0bc', '#f0be96']); box(g, 460, 480, 1000, 700, '#c4845a', 30, 10); box(g, 540, 560, 840, 330, '#6a4030', 20, 8);
    if (c < 1) { g.save(); g.translate(960, lerp(180, 720, k)); g.rotate(lerp(-0.3, 0.05, k)); box(g, -110, -200, 220, 400, '#1e1c26', 40, 8); box(g, -92, -178, 184, 356, '#bfe6ff', 24, 0); g.restore(); arm(g, [1900, 100], [lerp(1060, 1100, k), lerp(260, 640, k)]); }
    box(g, 520, lerp(900, 545, c), 880, 360, '#d89870', 24, 10); box(g, 860, lerp(990, 690, c), 200, 46, '#e8e4ee', 20, 7); }); } });

// j1: you organize your pencils
reg('j1', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.5, 0.5], () => { flat(g, ['#e4f8e0', '#bcecc8', '#82ccb4']);
    for (let i = 0; i < 9; i++) { const k = ease.outBack(prog(t, i * 0.08, i * 0.08 + 0.3)), x = 440 + i * 130, r = rng(i + 3), rot = (r() - 0.5) * 1.6 * (1 - k); g.save(); g.translate(x, 570 + (1 - k) * (r() - 0.5) * 500); g.rotate(rot); const c = ['#e8432e', '#ff8a30', '#ffd04a', '#8ac848', '#2f9a62', '#3ac0ac', '#4a8af0', '#8a7af0', '#d85ab8'][i];
      box(g, -40, -250, 80, 470, c, 12, 8); poly(g, [[-40, 220], [40, 220], [0, 310]], '#f0c8a0', 8); poly(g, [[-14, 277], [14, 277], [0, 310]], c, 0); box(g, -40, -290, 80, 50, '#ffb0c0', 16, 8); g.restore(); } }); } });
// j2: clean your desk
reg('j2', { draw(g, t, info) { const x = 960 + Math.sin(t * 11) * 520; cam(g, t, info.dur, [1.04, 0.5, 0.5], [1.1, 0.5, 0.5], () => { flat(g, ['#eec490', '#d8a470', '#b87c52']); for (let i = 0; i < 7; i++) seg(g, [[-100, 80 + i * 165], [2020, 130 + i * 165]], 5, 'rgba(90,48,20,.3)');
    g.fillStyle = 'rgba(255,255,255,.38)'; g.beginPath(); g.ellipse(960, 600, 660, 130, 0, 0, 7); g.fill(); box(g, x - 160, 520, 320, 170, '#ffd04a', 50, 10); box(g, x - 160, 640, 320, 70, '#3f9a6a', 30, 10); arm(g, [x + 700, 1200], [x + 60, 540]); for (const [a, b] of [[420, 330], [1450, 380], [1250, 870], [600, 820]]) sparkle(g, a, b, 62, t); }); } });
// j3: wash your cups
reg('j3', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.52], () => { flat(g, ['#e4f6ff', '#bfe0fa', '#8abcec']); box(g, 300, 720, 1320, 420, '#c4ccd8', 50, 10); box(g, 380, 770, 1160, 330, '#8ac8ec', 40, 8);
    seg(g, [[1330, 720], [1330, 330], [1120, 330], [1120, 400]], 54, INK); seg(g, [[1330, 720], [1330, 330], [1120, 330], [1120, 400]], 36, '#c4ccd8'); for (let i = 0; i < 5; i++) { const p = (t * 2.4 + i * 0.2) % 1; circle(g, 1120 + Math.sin(i * 3) * 8, 420 + p * 360, 16, '#9ad8ff'); }
    D.mug(g, 720, 800, 2.0, { t }); D.mug(g, 1020, 830 + Math.sin(t * 14) * 14, 2.0, { t }); D.mug(g, 1420, 790, 1.7, { t });
    for (let i = 0; i < 26; i++) { const r = rng(i + 20), p = (t * (0.6 + r()) + r()) % 1; circle(g, 420 + r() * 1080, 850 - p * 320, 14 + r() * 34, alpha('#ffffff', 0.85 * (1 - p))); } }); } });
// j4: rearrange your entire bookshelf
reg('j4', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.12, 0.5, 0.5], () => { flat(g, ['#ffe9e0', '#ffc8bc', '#ec9aa4']); box(g, 360, 60, 1200, 1000, '#a8664c', 30, 10);
    const C = ['#e8432e', '#ff8a30', '#ffd04a', '#8ac848', '#3ac0ac', '#4a8af0', '#8a7af0', '#d85ab8'];
    for (let row = 0; row < 3; row++) { const y = 380 + row * 300; box(g, 410, y, 1100, 34, '#7a4434', 10, 7); for (let i = 0; i < 12; i++) { const from = (i * 5 + row * 3) % 12, k = ease.inOut(prog(t, 0.1 + row * 0.12, 0.75 + row * 0.12)), x = 460 + lerp(from, i, k) * 85, h = 190 + ((i * 37 + row * 11) % 60); box(g, x, y - h - Math.sin(k * Math.PI) * (i % 2 ? 60 : 20), 68, h, C[(i + row) % 8], 10, 7); } }
    arm(g, [1960, 900], [1520, 520 + Math.sin(t * 8) * 90]); }); } });

// k: you even reply to an email you've been ignoring since April
reg('k', { draw(g, t, info) { const ts = at(info, 'since', 2.1);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.52, 0.48], () => { flat(g, ['#fff6df', '#fbe0bc', '#f2c0a0']); box(g, -100, 930, 2120, 300, '#c4845a', 20, 9);
    box(g, 380, 150, 980, 700, '#3a4060', 40, 10); box(g, 420, 190, 900, 620, '#ffffff', 16, 0); box(g, 300, 850, 1140, 80, '#a8b4d0', 30, 10); box(g, 420, 190, 900, 110, '#4a8af0', 16, 0); text(g, 'Re: quick question', 870, 247, { size: 54, color: '#ffffff' });
    const typed = 'Sorry for the late reply!'; text(g, typed.slice(0, Math.floor(clamp((t - 0.35) / 1.3) * typed.length)), 480, 400, { size: 58, color: INK, align: 'left' }); for (let i = 0; i < 3; i++) if (t > 0.8 + i * 0.25) seg(g, [[480, 500 + i * 60], [1150 - i * 130, 500 + i * 60]], 16, '#d4d0e4');
    popIn(g, 1130, 720, t, 1.75, () => { box(g, -130, -54, 260, 108, '#2f9a62', 46, 8); text(g, 'SENT', 0, 5, { size: 62, color: '#ffffff' }); });
    popIn(g, 1640, 470, t, ts, () => { g.rotate(0.07); box(g, -190, -200, 380, 400, '#fffdf8', 30, 10); box(g, -190, -200, 380, 120, '#e8643c', 30, 10); text(g, 'APRIL', 0, -138, { size: 80, color: '#ffffff' }); text(g, 'unread', 0, 20, { size: 66, color: '#e8432e' }); text(g, '7 months', 0, 110, { size: 54, color: INK }); }); }); } });

// l: look at you. productive. except...
reg('l', { draw(g, t, info) { const tp = at(info, 'productive', 0.8), te = at(info, 'except', 1.6);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.46, 0.48], () => { flat(g, ['#d8fbf2', '#fff0b8', '#ffc884']); floorAt(g, 940, '#d4a674'); drawToon(g, { x: 620, y: 1010, s: 3.0, cast: HERO, actions: [[0, 'idle'], [tp - 0.2, 'handsHips']], t, facing: 1, yaw: 0.45, expr: t < te ? 'proud' : 'caughtOut', look: t < te ? [0, 0] : [1, 0.3] });
    popIn(g, 1330, 440, t, tp, () => { g.rotate(Math.sin(t * 3) * 0.05); const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 150 : 330; pts.push([Math.cos(a) * r, Math.sin(a) * r]); } poly(g, pts, '#ffd04a', 12); text(g, 'productive', 0, 15, { size: 64, color: INK }); });
    for (const [a, b] of [[1000, 200], [1720, 300], [1650, 760]]) sparkle(g, a, b, 44, t); }); } });

// m: the creature hasn't gotten smaller. it's bigger.
reg('m', { draw(g, t, info) { const tb = at(info, 'bigger', 2.2), k = ease.inOut(prog(t, 0.1, 1.4));
  cam(g, t, info.dur, [1.18, 0.2, 0.7], [1.0, 0.5, 0.5], () => { room(g, t, { time: 'day', desk: false }); creature(g, 1330, 960, 2.7 + 1.0 * ease.outBack(prog(t, tb, tb + 0.35)), t, { glow: false, look: [-1, 0.2] }); desk(g, 80, 760); g.save(); g.translate(460, 735); box(g, -210, -110, 420, 150, '#fffefa', 14, 8); seg(g, [[0, -105], [0, 35]], 5, '#d4ccb8'); for (let i = 0; i < 9; i++) seg(g, [[-180 + i * 45, -126], [-180 + i * 45, -94]], 9, INK); g.restore(); }); } });

// n: you spent the morning doing things. just not the thing.
reg('n', { draw(g, t, info) { const tn = at(info, 'just', 2.35);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.04, 0.5, 0.52], () => { flat(g, ['#eef6ff', '#d0e0fa', '#a8b8ec']); box(g, 560, 50, 800, 980, '#fffdf8', 34, 10); text(g, 'TUESDAY', 960, 140, { size: 86, color: '#3a48a8' });
    ['pencils', 'desk', 'cups', 'bookshelf', 'old email'].forEach((s, i) => { const y = 280 + i * 112; box(g, 660, y - 42, 84, 84, '#ffffff', 14); text(g, s, 790, y, { size: 66, color: INK, align: 'left' }); tick(g, 702, y, prog(t, 0.15 + i * 0.28, 0.35 + i * 0.28)); });
    const hot = t > tn; box(g, 625, 855, 670, 130, hot ? '#ffe0d8' : '#fffdf8', 28, hot ? 9 : 0); box(g, 660, 878, 84, 84, '#ffffff', 14); text(g, 'DRAW', 790, 922, { size: 84, color: hot ? '#e8302a' : INK, align: 'left' });
    popIn(g, 1560, 920, t, tn + 0.35, () => creature(g, 0, 80, 1.3, t, { glow: false, look: [-1, -0.2] })); }); } });

// o: the research
reg('o', { draw(g, t, info) { cam(g, t, info.dur, [1.08, 0.5, 0.5], [1.0, 0.5, 0.5], () => { flat(g, ['#f4ecff', '#d8ccf6', '#aea0e0']);
    popIn(g, 960, 560, t, 0.05, () => { g.rotate(-0.025); box(g, -620, -420, 1240, 840, '#fffdf8', 26, 10); box(g, -620, -420, 1240, 130, '#3a48a8', 26, 10); text(g, 'PROCRASTINATION RESEARCH', 0, -352, { size: 58, color: '#ffffff' });
      const n1 = at(info, 'fuschia', 0.75), n2 = at(info, 'timothy', 2.1); if (t > n1) text(g, 'Fuschia Sirois', 0, -175, { size: 96, color: INK }); if (t > n2) text(g, '& Timothy Pychyl', 0, -60, { size: 96, color: INK });
      for (let i = 0; i < 5; i++) seg(g, [[-500, 70 + i * 62], [i === 4 ? 100 : 500, 70 + i * 62]], 16, '#d8d4e8'); const tm = at(info, 'describe', 3.0); const k = prog(t, tm, tm + 0.6); if (k > 0) seg(g, [[-500, 194], [-500 + 1000 * k, 194]], 40, 'rgba(255,208,74,.6)'); }); }); } });

// p: managing emotions in the short term
reg('p', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.07, 0.5, 0.5], () => { flat(g, ['#fff6df', '#ffe0c0', '#fbb8a0']); box(g, 180, 150, 1560, 780, '#fffdf8', 40, 10); text(g, 'how you feel', 960, 245, { size: 74, color: INK });
    seg(g, [[330, 330], [330, 800], [1620, 800]], 12, INK); const k = prog(t, 0.2, 2.2), pts = [[330, 640], [520, 420], [720, 380], [940, 520], [1200, 660], [1580, 760]], n = k * (pts.length - 1), shown = pts.slice(0, Math.floor(n) + 1); const i = Math.floor(n); if (i < pts.length - 1) shown.push([lerp(pts[i][0], pts[i + 1][0], n - i), lerp(pts[i][1], pts[i + 1][1], n - i)]); if (shown.length > 1) seg(g, shown, 22, '#e8602e'); const tip = shown[shown.length - 1]; circle(g, tip[0], tip[1], 26, INK); circle(g, tip[0], tip[1], 17, '#ffd04a');
    popIn(g, 650, 865, t, 0.6, () => text(g, 'better now', 0, 0, { size: 60, color: '#2f9a62' })); popIn(g, 1390, 865, t, 1.8, () => text(g, 'worse later', 0, 0, { size: 60, color: '#e8302a' })); }); } });

// q: not because we're unwilling to work ... something else feels better right now
reg('q', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.52], () => { flat(g, ['#dfeaff', '#c4d4f6', '#a4b4e4']); floorAt(g, 940, '#c4946c'); drawToon(g, { x: 960, y: 1010, s: 2.9, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.2, expr: 'determined', look: [-0.9, 0.1] });
    box(g, 150, 330, 480, 480, '#fffdf8', 40, 10); sketchbook(g, 390, 570, 1.1, -0.05); text(g, 'the work', 390, 745, { size: 60, color: INK }); popIn(g, 960, 150, t, 0.8, () => { box(g, -330, -72, 660, 144, '#2f9a62', 40, 9); text(g, 'I want to...', 0, 4, { size: 76, color: '#ffffff' }); }); }); } });
reg('r', { draw(g, t, info) { const tf = at(info, 'feels', 1.9);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.12, 0.58, 0.52], () => { flat(g, ['#fff0c8', '#ffd0b0', '#f4a8c0']); floorAt(g, 940, '#c4946c'); drawToon(g, { x: 960, y: 1010, s: 2.9, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.2, expr: t < tf ? 'curious' : 'happy', look: [0.95, 0.1] });
    g.save(); g.globalAlpha = 0.45; box(g, 150, 330, 480, 480, '#fffdf8', 40, 10); sketchbook(g, 390, 570, 1.1, -0.05); g.restore();
    popIn(g, 1530, 570, t, 0.35, () => { const b = 1 + 0.04 * Math.sin(t * 7); g.scale(b, b); box(g, -250, -250, 500, 500, '#fffdf8', 46, 10); penguin(g, -90, 120, 0.7); icon(g, 120, -80, 0.62, 2, 0.12); creature(g, 100, 180, 0.6, t, { glow: false }); });
    popIn(g, 1530, 180, t, tf, () => { box(g, -300, -72, 600, 144, '#e8602e', 40, 9); text(g, 'feels better', 0, 4, { size: 76, color: '#ffffff' }); }); }); } });

// s: the creature doesn't care: scrolling or cleaning. it cares about what you're escaping
reg('s', { draw(g, t, info) { const ts = at(info, 'scrolling', 1.8), tc = at(info, 'cleaning', 2.35), tw = at(info, 'cares', 3.05, 0);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.06, 0.5, 0.52], () => { flat(g, ['#e8fbff', '#c8ecf0', '#9cd0d8']);
    const card = (x, y, t0, label, art) => popIn(g, x, y, t, t0, () => { box(g, -250, -210, 500, 420, '#fffdf8', 40, 10); art(); text(g, label, 0, 150, { size: 64, color: INK }); if (t > tw) { g.setLineDash([]); seg(g, [[-150, -130], [150, 80]], 22, 'rgba(232,48,42,.75)'); seg(g, [[150, -130], [-150, 80]], 22, 'rgba(232,48,42,.75)'); } });
    card(340, 340, ts - 0.2, 'scrolling', () => { box(g, -70, -150, 140, 240, '#1e1c26', 30, 8); box(g, -54, -132, 108, 204, '#bfe6ff', 18, 0); for (let i = 0; i < 3; i++) seg(g, [[-30, -100 + ((i * 60 + t * 120) % 150)], [30, -100 + ((i * 60 + t * 120) % 150)]], 16, '#4a8af0'); });
    card(1580, 340, tc - 0.2, 'cleaning', () => { box(g, -110, -50, 220, 110, '#ffd04a', 36, 8); box(g, -110, 30, 220, 46, '#3f9a6a', 20, 8); sparkle(g, -100, -110, 34, t, '#bfe6ff'); sparkle(g, 110, -90, 26, t, '#bfe6ff'); });
    creature(g, 960, 700, 1.9, t, { glow: false, look: t < ts ? [0, 0] : t < tc ? [-1, -0.5] : t < tw ? [1, -0.5] : [0, 1] });
    popIn(g, 960, 880, t, tw + 0.25, () => { sketchbook(g, 0, 0, 1.15); circle(g, 0, 0, 0, INK); }); }); } });
reg('s2', { draw(g, t, info) { const te = at(info, 'escaping', 0.85);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.07, 0.48, 0.53], () => { woodBg(g); sketchbook(g, 700, 600, 2.7, -0.08); creature(g, 1500, 980, 2.3, t, { glow: false, look: [-1, 0] });
    const k = prog(t, te, te + 0.5); if (k > 0) { g.strokeStyle = '#e8302a'; g.lineWidth = 20; g.lineCap = 'round'; g.beginPath(); g.ellipse(700, 590, 520, 380, -0.08, -1.8, -1.8 + 6.6 * k); g.stroke(); } }); } });
function woodBg(g) { flat(g, ['#eec490', '#d8a470', '#b87c52']); for (let i = 0; i < 7; i++) seg(g, [[-100, 80 + i * 165], [2020, 130 + i * 165]], 5, 'rgba(90,48,20,.3)'); }

// t: by lunchtime it's the size of a sofa
reg('t', { draw(g, t, info) { const ts = at(info, 'sofa', 1.7), k = ease.outBack(prog(t, ts - 0.9, ts));
  cam(g, t, info.dur, [1.1, 0.4, 0.55], [1.0, 0.5, 0.5], () => { flat(g, ['#fff8d8', '#ffe8b0', '#ffc88c']); floorAt(g, 880, '#c4946c'); D.clock(g, 960, 190, 1.2, { h: 12, m: 0 });
    box(g, 150, 560, 660, 250, '#4a9ac8', 70, 10); box(g, 110, 660, 130, 220, '#3a80ac', 50, 10); box(g, 720, 660, 130, 220, '#3a80ac', 50, 10); box(g, 210, 700, 540, 130, '#62b4e0', 40, 8); for (const d of [190, 730]) box(g, d, 870, 40, 50, '#7a4434', 10, 7);
    creature(g, 1380, 920, 2.0 + 1.7 * k, t, { glow: false, look: [-0.9, -0.1] });
    if (t > ts) { seg(g, [[160, 990], [850, 990]], 12, INK); seg(g, [[1050, 990], [1710, 990]], 12, INK); for (const x of [160, 850, 1050, 1710]) seg(g, [[x, 955], [x, 1025]], 12, INK); popIn(g, 960, 990, t, ts, () => text(g, '=', 0, 0, { size: 130, color: INK })); } }); } });

// u: still zero drawings
reg('u', { draw(g, t, info) { const tz = at(info, 'zero', 0.4);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.03, 0.5, 0.5], () => { flat(g, ['#eef6ff', '#cfe0fa', '#a8bcec']); for (let i = 0; i < 5; i++) popIn(g, 260 + i * 350, 400, t, i * 0.06, () => { box(g, -150, -200, 300, 400, '#fffdf8', 18, 9); g.setLineDash([20, 16]); g.strokeStyle = '#9aa8c0'; g.lineWidth = 7; rr(g, -115, -165, 230, 330, 14); g.stroke(); g.setLineDash([]); });
    popIn(g, 960, 830, t, tz, () => { box(g, -380, -130, 760, 260, '#fffdf8', 50, 10); text(g, '0 / 5', 0, 8, { size: 180, color: '#e8302a' }); }); }); } });
