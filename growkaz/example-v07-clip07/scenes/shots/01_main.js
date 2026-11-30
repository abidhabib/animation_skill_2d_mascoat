// V07 Clip 7 "TEN SECONDS": Thursday afternoon, golden room, quiet inner colours.
import { E, registerShot as reg, ease, prog, clamp, lerp, rr, seg, circle, alpha, text, rng } from '/engine/core.js';
import { drawToon, bigToonFace, HERO } from '/engine/toon2d.js';
import { cam } from '/engine/cine.js';
import { INK, box, poly, floorAt, at, room, chair } from '/engine/v07.js';
import { sky, park, deep, grade } from '/engine/skies.js';
import { crit, popIn, card, label, arm, sketchbook, openBook, phone, arrowAt } from '/engine/v07b.js';

const desk = (g, x = 1150, w = 640) => { box(g, x, 780, w, 46, '#c4845a', 14); for (const d of [x + 40, x + w - 70]) box(g, d, 826, 36, 160, '#8a5440', 8); };
// hero sitting on the floor, the creature on the chair
function floorScene(g, t, o = {}) { room(g, t, { time: o.time || 'day', desk: false }); chair(g, 1000, 1000, 1.1); crit(g, 960, 790, o.cs ?? 2.3, t, { look: o.clook || [-1, 0.3], frozen: o.frozen }); desk(g); sketchbook(g, 1400, 735, 0.8, -0.05);
  drawToon(g, { x: 420, y: 1060, s: 2.5, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.55, expr: o.expr || 'tired', look: o.look || [0.9, 0] }); }
const countdown = (g, x, y, t, k, n, s = 1) => { g.save(); g.translate(x, y); g.scale(s, s); circle(g, 0, 0, 250, '#fffdf8'); g.strokeStyle = INK; g.lineWidth = 12; g.stroke(); g.strokeStyle = '#2f9a80'; g.lineWidth = 44; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 200, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(k)); g.stroke(); text(g, String(n), 0, 10, { size: 190, color: INK }); g.restore(); };

reg('a', { draw(g, t, info) { cam(g, t, info.dur, [1.12, 0.5, 0.45], [1.0, 0.5, 0.5], () => { sky(g, t, 'golden'); floorAt(g, 880, '#a8603c'); popIn(g, 960, 500, t, 0.03, () => { card(g, 500, 460); box(g, -250, -230, 500, 140, '#ff8a30', 40, 10); text(g, 'THU', 0, -156, { size: 104, color: '#ffffff' }); text(g, 'afternoon', 0, 70, { size: 70, color: INK }); }); }); } });
// b: you're sitting on the floor because the creature has your chair
reg('b', { draw(g, t, info) { cam(g, t, info.dur, [1.18, 0.3, 0.62], [1.0, 0.5, 0.5], () => floorScene(g, t, { expr: 'deadpan' })); } });
// c: your hand reaches for your phone
reg('c', { draw(g, t, info) { const k = ease.inOut(prog(t, 0.1, info.dur));
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.14, 0.55, 0.52], () => { deep(g, t, 'teal'); box(g, -100, 800, 2120, 400, '#c4845a', 20, 9); g.save(); g.translate(1350, 640); g.rotate(0.14); phone(g, 1.7); g.restore(); arm(g, [-100, 1150], [lerp(420, 1080, k), lerp(900, 690, k)]); }); } });
// d: but this time, you remember the girl at the bus stop
reg('d', { draw(g, t, info) { const tg = at(info, 'girl', 1.3), tr = at(info, 'remember', 0.8);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.5], () => { deep(g, t, 'indigo'); bigToonFace(g, 420, 760, 240, { cast: HERO, expr: 'thinking', t, look: [0.8, -0.8] }); circle(g, 640, 560, 30, '#fffdf8'); circle(g, 740, 480, 48, '#fffdf8');
    popIn(g, 1300, 420, t, tr, () => { box(g, -520, -360, 1040, 720, '#fffdf8', 120, 12); g.save(); rr(g, -480, -320, 960, 640, 90); g.clip(); g.translate(-480, -320); g.scale(0.5, 0.5); park(g, t, 'golden');
      box(g, 640, 840, 760, 50, '#c8845a', 14, 8); for (const d of [690, 1320]) box(g, d, 890, 34, 120, '#5a6478', 8, 6); drawToon(g, { x: 880, y: 960, s: 2.7, cast: { c19: ['kid', 'original'] }, action: 'sit', t, facing: 1, yaw: 0.3, expr: 'focused', look: [0.6, 0.7] }); for (const d of [-1, 1]) poly(g, [[885, 485], [885 + d * 70, 450], [885 + d * 70, 515]], '#ff5a8a', 7); box(g, 960, 700, 240, 150, '#fffdf8', 14, 8); text(g, '7 x 8', 1080, 778, { size: 62, color: INK }); crit(g, 1300, 842, 0.7, t, { color: '#9a6ae0', dark: '#6a42a8', light: '#c8a4fa', look: [-1, -0.2] }); g.restore(); }); }); } });
// e: she didn't need to solve everything, she just stayed with the problem
reg('e', { draw(g, t, info) { const ts = at(info, 'stayed', 1.9);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.07, 0.5, 0.5], () => { deep(g, t, 'navy'); popIn(g, 540, 560, t, 0.15, () => { card(g, 720, 600); text(g, 'solve it all', 0, -150, { size: 88, color: INK }); circle(g, 0, 80, 150, '#e8302a'); for (const d of [-1, 1]) seg(g, [[-60 * d, 20], [60 * d, 140]], 36, '#ffffff'); }); popIn(g, 1390, 560, t, ts - 0.2, () => { card(g, 720, 600); text(g, 'stay with it', 0, -150, { size: 88, color: INK }); circle(g, 0, 80, 150, '#2f9a62'); seg(g, [[-70, 80], [-18, 132], [80, 24]], 36, '#ffffff'); }); }); } });
// f: so you try something different. you wait.
reg('f', { draw(g, t, info) { const tw = at(info, 'wait', 1.5);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.4, 0.58], () => { floorScene(g, t, { expr: t < tw ? 'determined' : 'neutral', look: [0.5, 0.1] }); label(g, 500, 300, t, tw, 'wait.', { size: 120 }); }); } });
// g: ten seconds
reg('g', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.5], () => { deep(g, t, 'plum'); popIn(g, 960, 540, t, 0.02, () => countdown(g, 0, 0, t, prog(t, 0.1, info.dur) * 0.2 + 0.02, 10, 1.4), 0.22); }); } });
// h: and you ask yourself a question: what am I feeling right now?
reg('h', { draw(g, t, info) { const tq = at(info, 'what', 1.75);
  cam(g, t, info.dur, [1.0, 0.5, 0.45], [1.22, 0.5, 0.45], () => { deep(g, t, 'indigo'); bigToonFace(g, 960, 640, 300, { cast: HERO, expr: t < tq ? 'curious' : 'thinking', t, look: [0, -0.2] }); popIn(g, 960, 150, t, tq, () => { card(g, 1180, 180); text(g, 'what am I feeling?', 0, 6, { size: 104, color: '#3a48a8' }); }); }); } });
// i: not what should I be doing. not why am I such a failure.
reg('i', { draw(g, t, info) { const a = 0.15, b = at(info, 'not', 1.6, 1), c1 = at(info, 'doing', 1.1), c2 = at(info, 'failure', 2.55);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.06, 0.5, 0.5], () => { deep(g, t, 'navy'); const strike = (y, t0, w) => { const k = prog(t, t0, t0 + 0.3); if (k > 0) seg(g, [[960 - w, y + 8], [960 - w + 2 * w * k, y - 8]], 24, '#ff3a30'); };
    label(g, 960, 360, t, a, 'what should I be doing?', { size: 80, w: 1220 }); strike(360, c1, 560); label(g, 960, 700, t, b - 0.1, 'why am I such a failure?', { size: 80, w: 1220 }); strike(700, c2, 560); }); } });
// j: what am I feeling? bored? a little. tired? definitely.
reg('j', { draw(g, t, info) { const tb = at(info, 'bored', 1.0), tl = at(info, 'little', 1.8), tt = at(info, 'tired', 2.2), td = at(info, 'definitely', 3.0);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.07, 0.5, 0.5], () => { deep(g, t, 'teal'); bigToonFace(g, 430, 700, 260, { cast: HERO, expr: t < tt ? 'bored' : 'tired', t, look: [0.7, -0.1] });
    const meter = (y, name, t0, t1, k) => popIn(g, 1330, y, t, t0, () => { card(g, 860, 260); text(g, name, -370, -45, { size: 80, color: INK, align: 'left' }); box(g, -370, 30, 740, 60, '#dce4f4', 30, 8); const f = k * ease.out(prog(t, t1, t1 + 0.45)); if (f > 0.03) box(g, -370, 30, 740 * f, 60, '#3a8ae8', 30, 8); });
    meter(330, 'bored', tb, tl, 0.28); meter(700, 'tired', tt, td, 0.92); }); } });
// k: but underneath that... scared.
reg('k', { draw(g, t, info) { const ts = at(info, 'scared', 1.2);
  cam(g, t, info.dur, [1.0, 0.5, 0.45], [1.45, 0.5, 0.4], () => { deep(g, t, t < ts ? 'navy' : 'plum'); bigToonFace(g, 960, 500, 280, { cast: HERO, expr: t < ts ? 'worried' : 'afraid', t, look: [0, t < ts ? 0.6 : 0] }); });
  if (t >= ts) { const k = ease.outBack(prog(t, ts, ts + 0.35)); g.save(); g.translate(960, 975); g.scale(k, k); text(g, 'scared', 0, 0, { size: 180, color: '#ffffff', stroke: 24, strokeColor: INK }); g.restore(); } } });
// l: the creature stops moving
reg('l', { draw(g, t, info) { const ts = at(info, 'stops', 0.5);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.18, 0.5, 0.48], () => { deep(g, t, 'indigo'); crit(g, 960, 960, 3.9, Math.min(t, ts), { frozen: t >= ts, look: [0, 0] }); }); } });
// m: you look at your sketchbook, then at the creature
reg('m', { draw(g, t, info) { const tc = at(info, 'then', 1.6);
  cam(g, t, info.dur, [1.1, t < tc ? 0.6 : 0.4, 0.55], [1.1, t < tc ? 0.65 : 0.45, 0.55], () => floorScene(g, t, { expr: 'focused', look: t < tc ? [1, -0.1] : [0.6, -0.4], frozen: true, clook: [-1, 0.2] })); } });
// n: every uncomfortable feeling was a signal to leave
reg('n', { draw(g, t, info) { const tf = at(info, 'feeling', 2.1), ts = at(info, 'signal', 2.8), tl = at(info, 'leave', 3.35);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.5], () => { deep(g, t, 'crimson'); label(g, 420, 540, t, 0.1, 'bad feeling', { size: 84 }); popIn(g, 960, 540, t, 0.7, () => arrowAt(g, 0, 0, 0, 1.4));
    popIn(g, 1500, 540, t, 1.3, () => { box(g, -230, -330, 460, 660, '#c4844c', 30, 12); box(g, -180, -280, 360, 560, '#ffd87a', 16, 8); circle(g, 120, 20, 24, '#8a5440'); box(g, -150, -410, 300, 100, '#2f9a62', 24, 9); text(g, 'EXIT', 0, -358, { size: 70, color: '#ffffff' }); }); }); } });
// o: what happens if you don't leave?
reg('o', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.45], [1.2, 0.5, 0.45], () => { deep(g, t, 'plum'); bigToonFace(g, 960, 650, 300, { cast: HERO, expr: 'hopeful', t, look: [0, -0.3] }); popIn(g, 960, 150, t, 0.15, () => { card(g, 1180, 180); text(g, 'what if I stay?', 0, 6, { size: 104, color: '#6a42a8' }); }); }); } });
// p: for ten seconds, you stay there
reg('p', { draw(g, t, info) { const k = prog(t, 0.1, info.dur), n = Math.max(0, 10 - Math.floor(k * 10.5));
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.06, 0.45, 0.55], () => { floorScene(g, t, { expr: 'focused', look: [0.7, -0.2], frozen: true }); countdown(g, 340, 300, t, k, n, 0.75); }); } });
// q: nothing dramatic happens. you still feel uncomfortable.
reg('q', { draw(g, t, info) { const tu = at(info, 'still', 1.4);
  cam(g, t, info.dur, [1.08, 0.5, 0.52], [1.0, 0.5, 0.5], () => { floorScene(g, t, { time: 'evening', expr: t < tu ? 'neutral' : 'nervous', frozen: false }); label(g, 600, 280, t, 0.25, 'nothing explodes', { size: 70 }); label(g, 1400, 280, t, tu + 0.2, 'still uneasy', { size: 70, color: '#6a42a8' }); }); } });
// r: but the feeling hasn't destroyed you
reg('r', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.5, 0.48], () => { sky(g, t, 'sunset'); floorAt(g, 940, '#6a2c50'); drawToon(g, { x: 700, y: 1010, s: 2.9, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.4, expr: 'relieved', look: [0.6, 0] }); crit(g, 1360, 980, 2.3, t, { look: [-1, -0.1] }); label(g, 960, 170, t, 0.3, 'still here', { size: 100 }); }); } });
// s: first time all week you haven't immediately obeyed it
reg('s', { draw(g, t, info) { const to = at(info, 'obeyed', 2.5);
  cam(g, t, info.dur, [1.15, 0.45, 0.45], [1.0, 0.5, 0.5], () => { sky(g, t, 'golden'); floorAt(g, 940, '#8a5440'); drawToon(g, { x: 640, y: 1010, s: 2.9, cast: HERO, actions: [[0, 'idle'], [to, 'handsHips']], t, facing: 1, yaw: 0.4, expr: t < to ? 'hopeful' : 'proud', look: [0.3, 0] }); crit(g, 1450, 970, 2.1, t, { look: [-1, 0] });
    popIn(g, 1250, 300, t, 0.5, () => { card(g, 760, 300); ['M', 'T', 'W', 'T'].forEach((d, i) => { circle(g, -270 + i * 180, -20, 66, i < 3 ? '#ffb0a8' : t > to ? '#2f9a62' : '#dce4f4'); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); text(g, d, -270 + i * 180, -14, { size: 64, color: i === 3 && t > to ? '#ffffff' : INK }); }); text(g, 'first time this week', 0, 100, { size: 56, color: INK }); }); }); } });
