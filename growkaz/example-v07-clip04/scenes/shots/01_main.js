// V07 Clip 4 "EVERYONE HAS SOMETHING": Wednesday, bus stop, daylight. Same look as clips 1-3.
import { E, registerShot as reg, ease, prog, clamp, lerp, rr, seg, circle, alpha, text, rng } from '/engine/core.js';
import { drawToon, bigToonFace, HERO, STRANGER } from '/engine/toon2d.js';
import { cam } from '/engine/cine.js';
import { D } from '/engine/props2d.js';
import { creature } from '/engine/creature.js';
import { INK, box, poly, flat, floorAt, at } from '/engine/v07.js';
import { city, park, deep, sky, weather, grade } from '/engine/skies.js';

const SKIN = '#f6d0b0';
const MAN = { c19: ['niko', 'blazer'] }, ELDER = { c19: ['alma', 'cardigan'] }, GIRL = { c19: ['kid', 'original'] };
const BLUE = { color: '#3a8ae8', dark: '#245aa8', light: '#7ab8ff' }, GREEN = { color: '#4aa878', dark: '#2f7452', light: '#86d4a8' }, YELLOW = { color: '#ffc83a', dark: '#d89518', light: '#ffe88a' }, PURPLE = { color: '#9a6ae0', dark: '#6a42a8', light: '#c8a4fa' };
const crit = (g, x, y, s, t, c, o = {}) => creature(g, x, y, s, t, { glow: false, ...c, ...o });
const popIn = (g, x, y, t, t0, fn, d = 0.3) => { const k = ease.outBack(prog(t, t0, t0 + d)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); };
const arm = (g, from, to) => { seg(g, [from, to], 66, INK); seg(g, [from, to], 52, '#2f3a5a'); circle(g, to[0], to[1], 40, INK); circle(g, to[0], to[1], 33, SKIN); };
const person = (g, t, cast, x, y, s, o = {}) => drawToon(g, { x, y, s, cast, action: o.action || 'idle', t, facing: o.facing ?? 1, yaw: o.yaw ?? 0.4, expr: o.expr || 'neutral', look: o.look || [0.3, 0.2] });
const sparkRing = (g, x, y, r, t) => { for (let i = 0; i < 10; i++) { const a = i * 0.628 + t * 0.8; seg(g, [[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * (r + 45), y + Math.sin(a) * (r + 45)]], 10, '#ffffff'); } };

// light follows the story: sunrise leaving home, bright day at the stop, rain for the unanswered message, night for "only you"
let MD = 'day';
const street = (g, t, o = {}) => city(g, t, MD, o);
const bench = (g, x, y, w = 620) => { box(g, x - w / 2, y - 190, w, 34, '#b4744e', 12, 7); box(g, x - w / 2, y - 135, w, 34, '#b4744e', 12, 7); for (const d of [-w / 2 + 40, w / 2 - 70]) box(g, x + d, y - 105, 30, 105, '#5a6478', 8, 6); box(g, x - w / 2 - 15, y - 120, w + 30, 40, '#c8845a', 14, 7); };
// the woman with the blue creature wrapped around her handbag
function woman(g, t, x, y, s) { person(g, t, STRANGER, x, y, s, { yaw: -0.3, facing: 1, look: [-0.6, 0.1] }); const bx = x + 50 * s, by = y - 66 * s; D.bag(g, bx, by, 0.27 * s); crit(g, bx + 8 * s, by + 8 * s, 0.2 * s, t, BLUE, { look: [-1, -0.2] }); }
function man(g, t, x, y, s, grow = 1) { crit(g, x, y - 182 * s, 0.98 * s * grow, t, GREEN, { look: [0, 1] }); person(g, t, MAN, x, y, s, { action: 'phone', yaw: 0.3, expr: 'tired', look: [0.5, 0.6] });
  for (const d of [-1, 1]) { g.beginPath(); g.ellipse(x + d * 40 * s, y - 192 * s, 22 * s * grow, 13 * s * grow, d * 0.3, 0, 7); g.fillStyle = GREEN.dark; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); } }
function elder(g, t, x, y, s) { person(g, t, ELDER, x, y, s, { action: 'sit', yaw: 0.45, expr: 'worried', look: [0.6, 0.7] }); box(g, x + 28 * s, y - 112 * s, 22 * s, 36 * s, '#1e1c26', 6 * s, 3 * s); box(g, x + 31 * s, y - 108 * s, 16 * s, 28 * s, '#bfe6ff', 3 * s, 0); }

// register a shot with its light: weather and grade are added on top
const R = (id, m, def) => reg(id, { draw(g, t, info) { MD = m; def.draw(g, t, info); weather(g, t, m); grade(g, m); } });

// a: Wednesday morning
R('a', 'sunrise', { draw(g, t, info) { cam(g, t, info.dur, [1.1, 0.5, 0.45], [1.0, 0.5, 0.5], () => { street(g, t);
    popIn(g, 960, 520, t, 0.04, () => { box(g, -190, -210, 380, 420, '#fffdf8', 36, 10); box(g, -190, -210, 380, 130, '#e8643c', 36, 10); text(g, 'WED', 0, -142, { size: 94, color: '#ffffff' }); circle(g, 0, 60, 74, '#ffd04a'); for (let i = 0; i < 8; i++) seg(g, [[Math.cos(i * 0.785) * 94, 60 + Math.sin(i * 0.785) * 94], [Math.cos(i * 0.785) * 124, 60 + Math.sin(i * 0.785) * 124]], 13, '#ffa530'); }); }); } });

// b: you leave the house to buy drawing paper
R('b', 'sunrise', { draw(g, t, info) { const tb = at(info, 'buy', 0.9), x = lerp(520, 1000, ease.inOut(prog(t, 0.1, info.dur)));
  cam(g, t, info.dur, [1.0, 0.45, 0.5], [1.08, 0.55, 0.5], () => { sky(g, t, 'sunrise'); box(g, -40, 180, 640, 660, '#f6d4a8', 16, 9); poly(g, [[-80, 190], [280, -40], [640, 190]], '#c8644a', 9); box(g, 230, 440, 210, 400, '#2f8a80', 20, 9); circle(g, 405, 650, 16, '#ffd04a'); box(g, 60, 360, 130, 150, '#bfeaff', 12, 7);
    box(g, 1330, 250, 640, 590, '#c4b0ee', 16, 9); box(g, 1400, 300, 500, 120, '#3a48a8', 24, 8); text(g, 'ART SUPPLIES', 1650, 362, { size: 58, color: '#ffffff' }); box(g, 1420, 480, 460, 340, '#e8fbff', 14, 7); for (let i = 0; i < 4; i++) box(g, 1460 + i * 100, 640 - i * 24, 80, 150 + i * 24, ['#fffdf8', '#ffe8a8', '#fffdf8', '#ffd0c0'][i], 8, 6);
    floorAt(g, 840, '#b87468'); drawToon(g, { x, y: 980, s: 2.8, cast: HERO, action: 'walk', t, facing: 1, yaw: 0.65, expr: 'neutral', look: [0.8, 0] });
    popIn(g, x, 190, t, tb, () => { box(g, -150, -100, 300, 200, '#fffdf8', 40, 9); box(g, -70, -66, 140, 132, '#fff3d6', 8, 7); for (let i = 0; i < 3; i++) seg(g, [[-46, -30 + i * 34], [44, -30 + i * 34]], 7, '#9aa8c0'); }); }); } });

// c: as you approach the bus stop you notice something strange
R('c', 'day', { draw(g, t, info) { const ts = at(info, 'strange', 2.35), x = lerp(-60, 330, ease.out(prog(t, 0, ts)));
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.12, 0.55, 0.52], () => { street(g, t, { stop: true, stopX: 1270 }); bench(g, 1560, 940, 460); elder(g, t, 1560, 940, 1.75); woman(g, t, 900, 945, 1.9); man(g, t, 1200, 940, 1.9, ease.outBack(prog(t, ts - 0.1, ts + 0.4)) || 0.001);
    drawToon(g, { x, y: 1000, s: 2.45, cast: HERO, action: t < ts - 0.2 ? 'walk' : 'idle', t, facing: 1, yaw: 0.65, expr: t < ts ? 'neutral' : 'shocked', look: [1, -0.1] });
    popIn(g, x + 30, 260, t, ts, () => text(g, '?!', 0, 0, { size: 190, color: '#ffffff', stroke: 20, strokeColor: INK })); }); } });

// d: a woman has a blue creature wrapped around her handbag
R('d', 'day', { draw(g, t, info) { const tb = at(info, 'blue', 0.8), th = at(info, 'handbag', 2.1);
  cam(g, t, info.dur, [1.0, 0.45, 0.45], [1.3, 0.54, 0.6], () => { street(g, t, { stop: true, stopX: 960 }); woman(g, t, 900, 1010, 3.0); if (t > tb && t < tb + 0.9) sparkRing(g, 1075, 790, 125, t); }); } });

// e: a man in a suit has something enormous on his shoulders while he checks email
R('e', 'golden', { draw(g, t, info) { const te = at(info, 'enormous', 1.2), tm = at(info, 'checks', 2.9);
  cam(g, t, info.dur, [1.18, 0.45, 0.65], [1.0, 0.5, 0.5], () => { street(g, t, { stop: true, stopX: 700 }); const grow = 0.7 + 0.55 * ease.outBack(prog(t, te - 0.1, te + 0.45)); man(g, t, 740, 1040 + (t > te ? Math.exp(-(t - te) * 4) * Math.sin((t - te) * 20) * 22 : 0), 2.35, grow);
    popIn(g, 1480, 520, t, tm, () => { box(g, -340, -270, 680, 540, '#fffdf8', 34, 10); box(g, -340, -270, 680, 120, '#3a48a8', 34, 10); text(g, 'Inbox', -280, -206, { size: 62, color: '#ffffff', align: 'left' }); circle(g, 250, -210, 52, '#e8302a'); text(g, '99+', 250, -206, { size: 46, color: '#ffffff' });
      for (let i = 0; i < 4; i++) { const y = -90 + i * 100; circle(g, -270, y, 28, ['#e8645a', '#3ac0ac', '#ffc83a', '#8a7af0'][i]); seg(g, [[-210, y - 14], [200 - i * 40, y - 14]], 18, INK); seg(g, [[-210, y + 22], [250, y + 22]], 12, '#c8c4d8'); } }); }); } });

// f: an elderly woman stares at an unanswered message
R('f', 'rain', { draw(g, t, info) { const tm = at(info, 'unanswered', 1.6);
  cam(g, t, info.dur, [1.0, 0.45, 0.5], [1.14, 0.5, 0.52], () => { street(g, t, { stop: true, stopX: 640 }); bench(g, 620, 1000, 700); elder(g, t, 560, 1000, 2.6);
    popIn(g, 1450, 520, t, 0.5, () => { box(g, -300, -380, 600, 760, '#1e1c26', 70, 10); box(g, -272, -350, 544, 700, '#ffffff', 48, 0); text(g, 'Anna', 0, -285, { size: 60, color: INK }); box(g, -90, -190, 330, 110, '#4a8af0', 48, 6); text(g, 'Are you free?', 75, -133, { size: 42, color: '#ffffff' }); box(g, -40, -40, 280, 110, '#4a8af0', 48, 6); text(g, 'Call me?', 100, 17, { size: 44, color: '#ffffff' });
      if (t > tm) { text(g, 'no reply', 110, 135, { size: 50, color: '#e8302a' }); text(g, '12 days', 110, 195, { size: 38, color: '#8a8aa0' }); } for (let i = 0; i < 3; i++) circle(g, -200 + i * 46, 260, 15, alpha('#8a8aa0', 0.35 + 0.65 * Math.max(0, Math.sin(t * 5 - i)))); }); }); } });

// g: something small and yellow sits beside her
R('g', 'rain', { draw(g, t, info) { const ty = at(info, 'yellow', 0.9);
  cam(g, t, info.dur, [1.0, 0.45, 0.55], [1.35, 0.56, 0.66], () => { street(g, t, { stop: true, stopX: 900 }); bench(g, 900, 1000, 900); elder(g, t, 640, 1000, 2.6); crit(g, 1160, 882, 1.15 * ease.outBack(prog(t, 0.15, ty)), t, YELLOW, { look: [-1, -0.4] }); if (t > ty && t < ty + 0.9) sparkRing(g, 1160, 790, 140, t); }); } });

// h: you can see all of them  (one long pan)
const everyone = (g, t, o = {}) => { street(g, t, { stop: true, stopX: 1360 }); bench(g, 1640, 945, 460); elder(g, t, 1590, 945, 1.75); crit(g, 1800, 825, 0.55, t, YELLOW, { look: [-1, 0] }); woman(g, t, 760, 950, 1.9); man(g, t, 1160, 945, 1.9, 1.15); };
R('h', 'golden', { draw(g, t, info) { cam(g, t, info.dur, [1.18, 0.4, 0.45], [1.18, 0.62, 0.45], () => everyone(g, t)); } });

// i: but nobody else reacts when you point
R('i', 'day', { draw(g, t, info) { const tp = at(info, 'point', 1.4);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.52], () => { everyone(g, t); drawToon(g, { x: 270, y: 1000, s: 2.45, cast: HERO, actions: [[0, 'idle'], [Math.max(0.1, tp - 0.5), 'point']], t, facing: 1, yaw: 0.65, expr: 'shocked', look: [1, -0.1] });
    for (const [x, y, d] of [[760, 300, 0], [1620, 520, 0.25], [1010, 190, 0.5]]) popIn(g, x, y, t, tp - 0.6 + d, () => { box(g, -90, -55, 180, 110, '#fffdf8', 50, 8); for (let i = 0; i < 3; i++) circle(g, -44 + i * 44, 4, 13, '#8a8aa0'); }); }); } });

// j: you're the only person who can see these things
R('j', 'none', { draw(g, t, info) { const to = at(info, 'only', 1.0);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.12, 0.5, 0.45], () => { deep(g, t, 'indigo'); bigToonFace(g, 960, 640, 300, { cast: HERO, expr: t < to ? 'thinking' : 'shocked', t, look: [Math.sin(t * 2.2), -0.1] });
    [[300, 330, BLUE, 1.1], [1620, 300, GREEN, 1.5], [330, 860, YELLOW, 0.9], [1610, 850, { color: '#e8432e' }, 1.0]].forEach(([x, y, c, s], i) => popIn(g, x, y, t, 0.2 + i * 0.22, () => crit(g, 0, 90, s, t, c, { look: [x < 960 ? 1 : -1, y < 540 ? 0.5 : -0.5] })));
    popIn(g, 960, 150, t, to, () => { box(g, -260, -80, 520, 160, '#3a48a8', 50, 9); text(g, 'only you', 0, 4, { size: 90, color: '#ffffff' }); }); }); } });

function girl(g, t, x, y, s, expr) { const hx = x + 3 * s, hy = y - 152 * s; 
  person(g, t, GIRL, x, y, s, { action: 'sit', yaw: 0.2, expr, look: [0.6, 0.8] }); for (const d of [-1, 1]) poly(g, [[hx + d * 4 * s, hy - 34 * s], [hx + d * 24 * s, hy - 46 * s], [hx + d * 24 * s, hy - 24 * s]], '#ff5a8a', 5); circle(g, hx, hy - 34 * s, 6 * s, '#ff5a8a'); }

// k: then you notice a little girl, struggling with a math problem
const girlScene = (g, t, o = {}) => { park(g, t, 'golden'); bench(g, 960, 960, 820);
  girl(g, t, 900, 960, 1.95, o.expr || 'confused'); box(g, 960, 745, 170, 110, '#fffdf8', 12, 7); text(g, '7 x 8', 1045, 802, { size: 44, color: INK }); if (o.creature !== 0) crit(g, 1230, 842, 0.62 * (o.creature ?? 1), t, PURPLE, { look: [-1, -0.2] }); };
R('k', 'golden', { draw(g, t, info) { const tm = at(info, 'math', 2.4);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.16, 0.5, 0.58], () => { girlScene(g, t, { creature: 0 }); popIn(g, 1420, 380, t, tm - 0.5, () => { box(g, -270, -150, 540, 300, '#fffdf8', 80, 9); text(g, '7 x 8 = ?', 0, 6, { size: 112, color: '#3a48a8' }); }); }); } });

// l: a tiny purple creature sits on her knee
R('l', 'golden', { draw(g, t, info) { const tk = at(info, 'sits', 1.2);
  cam(g, t, info.dur, [1.15, 0.52, 0.6], [1.7, 0.6, 0.7], () => { girlScene(g, t, { creature: ease.outBack(prog(t, 0.15, 0.6)) }); if (t > tk && t < tk + 1) sparkRing(g, 1230, 790, 95, t); }); } });

// m, n: she writes, it's wrong, she erases, tries again
function page(g, t, fn) { flat(g, ['#eec490', '#d8a470', '#b87c52']); for (let i = 0; i < 7; i++) seg(g, [[-100, 80 + i * 165], [2020, 130 + i * 165]], 5, 'rgba(90,48,20,.3)'); box(g, 330, 90, 1100, 920, '#fffdf8', 20, 10); for (let i = 0; i < 9; i++) seg(g, [[380, 220 + i * 95], [1380, 220 + i * 95]], 4, '#bcd4f0'); seg(g, [[470, 100], [470, 1000]], 5, '#f0a0a0'); text(g, '7 x 8 =', 760, 400, { size: 190, color: '#26304a' }); fn(); }
const writer = (g, tip) => { seg(g, [tip, [tip[0] + 260, tip[1] + 250]], 40, INK); seg(g, [[tip[0] + 22, tip[1] + 21], [tip[0] + 252, tip[1] + 242]], 26, '#ffd04a'); circle(g, tip[0], tip[1], 11, INK); arm(g, [2000, 1250], [tip[0] + 260, tip[1] + 260]); };
R('m', 'none', { draw(g, t, info) { const tw = at(info, 'writes', 0.3), tx = at(info, 'wrong', 1.75), k = prog(t, tw, tw + 0.8);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.52, 0.45], () => page(g, t, () => { const s = '54'.slice(0, Math.ceil(k * 2)); text(g, s, 1110, 400, { size: 190, color: '#3a48a8', align: 'left' });
    popIn(g, 1210, 400, t, tx, () => { for (const d of [-1, 1]) seg(g, [[-140 * d, -110], [140 * d, 110]], 34, '#e8302a'); }, 0.22); if (t < tx) writer(g, [1130 + k * 160 + Math.sin(t * 30) * 14, 470]); crit(g, 1640, 960, 1.4, t, PURPLE, { look: [-1, -0.3], squash: t > tx ? Math.exp(-(t - tx) * 5) * 0.1 : 0 }); })); } });
R('n', 'none', { draw(g, t, info) { const te = at(info, 'erases', 0.25), ta = at(info, 'again', 1.65), er = prog(t, te, te + 0.75);
  cam(g, t, info.dur, [1.1, 0.52, 0.45], [1.04, 0.5, 0.5], () => page(g, t, () => { if (er < 1) { g.save(); g.globalAlpha = 1 - er; text(g, '54', 1110, 400, { size: 190, color: '#3a48a8', align: 'left' }); g.restore(); const x = 1210 + Math.sin(t * 24) * 120; box(g, x - 80, 360, 160, 100, '#ff9ab4', 24, 8); arm(g, [2000, 1200], [x + 70, 470]); for (let i = 0; i < 7; i++) circle(g, 1100 + i * 40, 520 + ((i * 31 + t * 200) % 90), 7, '#ff9ab4'); }
    else { const k = prog(t, te + 0.9, ta + 0.3); text(g, '5', 1110, 400, { size: 190, color: '#3a48a8', align: 'left' }); if (k > 0.5) seg(g, [[1250, 470], [1250 + 120 * clamp((k - 0.5) * 2), 470]], 14, '#3a48a8'); writer(g, [1280 + Math.sin(t * 26) * 30, 480]); } crit(g, 1640, 960, 1.4, t, PURPLE, { look: [-1, -0.3] }); })); } });

// o: and the creature gets smaller
R('o', 'none', { draw(g, t, info) { const ts = at(info, 'gets', 0.75), k = ease.inOut(prog(t, ts - 0.1, ts + 0.7));
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.12, 0.5, 0.6], () => { deep(g, t, 'plum'); floorAt(g, 920, '#5a2a78'); g.setLineDash([26, 22]); g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.beginPath(); g.ellipse(960, 660, 300, 270, 0, 0, 7); g.stroke(); g.setLineDash([]);
    crit(g, 960, 920, lerp(2.9, 1.4, k), t, PURPLE, { look: [0, k > 0.5 ? 0.6 : -0.2] }); for (const d of [-1, 1]) popIn(g, 960 + d * 560, 650, t, ts, () => poly(g, [[-d * 110, 0], [d * 20, -100], [d * 20, -40], [d * 130, -40], [d * 130, 40], [d * 20, 40], [d * 20, 100]], '#ffffff', 9)); }); } });

// p: you lean forward. wait.
R('p', 'none', { draw(g, t, info) { const tw = at(info, 'wait', 1.4);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.06, 0.5, 0.48], () => { deep(g, t, 'teal'); const k = ease.inOut(prog(t, 0.1, 1.1)); bigToonFace(g, 960, lerp(660, 590, k), lerp(220, 360, k), { cast: HERO, expr: t < tw ? 'focused' : 'surprised', t, look: [0.4, 0.3] });
    popIn(g, 1620, 330, t, tw, () => text(g, 'wait.', 0, 0, { size: 150, color: '#ffffff', stroke: 20, strokeColor: INK })); }); } });

// q: she didn't solve the problem. she just tried.
R('q', 'none', { draw(g, t, info) { const ts = at(info, 'solve', 0.6), tt = at(info, 'tried', 2.15);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.06, 0.5, 0.5], () => { deep(g, t, 'navy');
    const card = (x, t0, label, ok) => popIn(g, x, 560, t, t0, () => { box(g, -370, -330, 740, 660, '#fffdf8', 50, 10); text(g, label, 0, -200, { size: 130, color: INK }); circle(g, 0, 80, 170, ok ? '#2f9a62' : '#e8302a'); if (ok) seg(g, [[-80, 80], [-20, 140], [90, 20]], 40, '#ffffff'); else for (const d of [-1, 1]) seg(g, [[-70 * d, 10], [70 * d, 150]], 40, '#ffffff'); });
    card(530, ts - 0.1, 'solved?', false); card(1390, tt - 0.15, 'tried?', true); }); } });

// r: these things can shrink without the problem being solved
R('r', 'none', { draw(g, t, info) { const tf = at(info, 'important', 1.7), ts = at(info, 'shrink', 3.1), tw = at(info, 'without', 3.6);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.52], () => { if (t < ts - 0.4) { sky(g, t, 'sunrise'); floorAt(g, 920, '#8a4a68'); } else { deep(g, t, 'teal'); floorAt(g, 920, '#0a4a50'); }
    if (t < ts - 0.4) { bigToonFace(g, 960, 620, 300, { cast: HERO, expr: t < tf ? 'curious' : 'awe', t, look: [0, -0.5] }); popIn(g, 1500, 360, t, tf, () => { circle(g, 0, 0, 150, '#ffd04a'); text(g, '!', 0, 8, { size: 200, color: INK }); }); return; }
    const u = t - (ts - 0.4); popIn(g, 400, 920, u, 0, () => crit(g, 0, 0, 2.5, t, { color: '#e8432e' }, { look: [1, 0] })); popIn(g, 1000, 600, u, 0.35, () => poly(g, [[-120, -45], [20, -45], [20, -110], [160, 0], [20, 110], [20, 45], [-120, 45]], '#ffffff', 10)); popIn(g, 1420, 920, u, 0.65, () => crit(g, 0, 0, 1.15, t, { color: '#e8432e' }, { look: [-1, 0] }));
    popIn(g, 960, 200, t, tw, () => { box(g, -470, -100, 940, 200, '#fffdf8', 50, 10); text(g, 'problem: still unsolved', 0, 5, { size: 74, color: '#3a48a8' }); }); }); } });

// s: maybe you've been fighting the wrong battle
R('s', 'none', { draw(g, t, info) { const tf = at(info, 'fighting', 0.7), tw = at(info, 'wrong', 1.2), sw = Math.max(0, Math.sin((t - tf) * 11)) * (t > tf && t < tw + 0.4 ? 1 : 0);
  cam(g, t, info.dur, [1.0, 0.45, 0.5], [1.08, 0.55, 0.52], () => { sky(g, t, 'sunset'); floorAt(g, 940, '#8a4660'); drawToon(g, { x: 760, y: 1010, s: 2.9, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.6, expr: t < tw ? 'determined' : 'surprised', look: t < tw ? [1, 0] : [-1, -0.1] });
    g.save(); g.translate(930, 700); g.rotate(lerp(-0.5, 0.5, sw)); box(g, -14, -300, 28, 300, '#c8d4de', 10, 7); box(g, -60, -20, 120, 30, '#8a5440', 12, 7); box(g, -16, 0, 32, 80, '#8a5440', 12, 7); g.restore();
    g.save(); g.translate(1290, 650); g.rotate(0.12 + sw * 0.12); box(g, -110, -200, 220, 400, '#1e1c26', 40, 9); box(g, -92, -178, 184, 356, '#bfe6ff', 24, 0); for (const d of [-1, 1]) circle(g, d * 40, -30, 12, INK); seg(g, [[-40, 60], [0, 40], [40, 60]], 9, INK); g.restore();
    crit(g, 280, 1010, 2.1, t, { color: '#e8432e' }, { look: [1, -0.2] }); popIn(g, 1620, 300, t, tw, () => { box(g, -230, -90, 460, 180, '#fffdf8', 40, 10); text(g, 'wrong one', 0, 4, { size: 72, color: '#e8302a' }); }); }); } });
