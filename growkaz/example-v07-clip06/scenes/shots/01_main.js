// V07 Clip 6 "THE WORST SOLUTION": Thursday. Story light: night 5 AM, bright late morning, deep colours for the shame spiral.
import { E, registerShot as reg, ease, prog, clamp, lerp, rr, seg, circle, alpha, text, rng } from '/engine/core.js';
import { drawToon, bigToonFace, HERO } from '/engine/toon2d.js';
import { cam } from '/engine/cine.js';
import { D } from '/engine/props2d.js';
import { POP } from '/engine/popups.js';
import { creature } from '/engine/creature.js';
import { INK, box, poly, floorAt, at, room, bed } from '/engine/v07.js';
import { sky, deep } from '/engine/skies.js';

const SKIN = '#f6d0b0';
const crit = (g, x, y, s, t, o = {}) => creature(g, x, y, s, t, { glow: false, ...o });
const popIn = (g, x, y, t, t0, fn, d = 0.3) => { const k = ease.outBack(prog(t, t0, t0 + d)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); };
const arm = (g, from, to) => { seg(g, [from, to], 66, INK); seg(g, [from, to], 52, '#2f3a5a'); circle(g, to[0], to[1], 40, INK); circle(g, to[0], to[1], 33, SKIN); };
const slam = (g, x, y, t, t0, str, col, size = 130, rot = 0) => { if (t < t0) return; const k = clamp((t - t0) / 0.13), s = lerp(2.2, 1, ease.in(k)); g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha *= k; text(g, str, 0, 0, { size, color: col, stroke: 22, strokeColor: INK }); g.restore(); };
const card = (g, w, h, fill = '#fffdf8') => box(g, -w / 2, -h / 2, w, h, fill, 40, 10);
const cross = (g, r, lw = 34) => { for (const d of [-1, 1]) seg(g, [[-r * d, -r], [r * d, r]], lw, '#ff3a30'); };
const phoneIcon = (g, s = 1) => { box(g, -80 * s, -140 * s, 160 * s, 280 * s, '#1e1c26', 30 * s, 8); box(g, -66 * s, -122 * s, 132 * s, 244 * s, '#bfe6ff', 18 * s, 0); };
const arrowAt = (g, x, y, ang, s = 1, c = '#ffffff') => { g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); poly(g, [[-110, -36], [20, -36], [20, -90], [130, 0], [20, 90], [20, 36], [-110, 36]], c, 9); g.restore(); };
// hero in bed seen from above, face on the pillow
const lying = (g, x, y, r, t, expr, look) => { box(g, x - r * 1.9, y - r * 1.5, r * 3.8, r * 2.7, '#ffffff', r * 0.9, 10); bigToonFace(g, x, y - r * 0.1, r, { cast: HERO, expr, t, look, clip: true }); box(g, x - r * 2.6, y + r * 0.95, r * 5.2, r * 4, '#4a60d0', r * 0.7, 10); box(g, x - r * 2.6, y + r * 0.95, r * 5.2, r * 0.42, '#7a90f0', r * 0.2, 8); };

// a: Thursday
reg('a', { draw(g, t, info) { cam(g, t, info.dur, [1.12, 0.5, 0.45], [1.0, 0.5, 0.5], () => { sky(g, t, 'sunrise'); floorAt(g, 880, '#8a4a60'); popIn(g, 960, 500, t, 0.02, () => { card(g, 440, 460); box(g, -220, -230, 440, 140, '#e8503c', 40, 10); text(g, 'THU', 0, -156, { size: 104, color: '#ffffff' }); text(g, 'due tomorrow', 0, 70, { size: 54, color: '#c82838' }); }, 0.22); }); } });

// b: you've had enough
reg('b', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.16, 0.5, 0.45], () => { deep(g, t, 'crimson'); bigToonFace(g, 960 + Math.sin(t * 46) * 5, 600, 310, { cast: HERO, expr: 'furious', t, look: [0, 0] }); }); } });

// c: you need discipline. real discipline.
reg('c', { draw(g, t, info) { const td = at(info, 'discipline', 1.35, 0), tr = at(info, 'real', 2.25), t2 = at(info, 'discipline', 2.6, 1);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.5], () => { deep(g, t, 'amber'); drawToon(g, { x: 400, y: 1030, s: 3.0, cast: HERO, actions: [[0, 'idle'], [td - 0.2, 'handsHips']], t, facing: 1, yaw: 0.45, expr: t < tr ? 'determined' : 'confident', look: [0.6, -0.1] });
    slam(g, 1260, 420, t, td, 'DISCIPLINE', '#ffffff', 170, -0.04); slam(g, 1050, 660, t, tr, 'REAL', '#ffe23c', 190, 0.05); slam(g, 1290, 850, t, t2, 'DISCIPLINE', '#ffffff', 170, -0.03); }); } });

// d: you create a schedule
reg('d', { draw(g, t, info) { cam(g, t, info.dur, [1.08, 0.5, 0.5], [1.0, 0.5, 0.5], () => { deep(g, t, 'navy'); g.save(); g.translate(900, 570); g.rotate(-0.03); card(g, 900, 900); text(g, 'SCHEDULE', 0, -350, { size: 110, color: '#3a48a8' }); let tip = [-330, -190];
    for (let i = 0; i < 5; i++) { const y = -190 + i * 135, k = prog(t, 0.1 + i * 0.22, 0.32 + i * 0.22); box(g, -360, y - 34, 68, 68, '#ffffff', 12); if (k > 0) { const x = -240 + 560 * k; seg(g, [[-240, y], [x, y]], 20, INK); tip = [x, y]; } } seg(g, [tip, [tip[0] + 190, tip[1] + 180]], 36, INK); seg(g, [[tip[0] + 20, tip[1] + 19], [tip[0] + 182, tip[1] + 172]], 22, '#ffd04a'); arm(g, [1500, 900], [tip[0] + 190, tip[1] + 190]); g.restore(); }); } });

// e: wake up at five (planned): still dark
reg('e', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.55, 0.5], () => { sky(g, t, 'night'); floorAt(g, 880, '#2a2058'); popIn(g, 960, 520, t, 0.03, () => { box(g, -520, -260, 1040, 520, '#141026', 80, 12); text(g, '5:00', 0, 14, { size: 330, color: '#5affb0' }); }, 0.2); }); } });

// f: cold shower
reg('f', { draw(g, t, info) { cam(g, t, info.dur, [1.04, 0.5, 0.5], [1.14, 0.5, 0.45], () => { deep(g, t, 'teal'); for (let i = 0; i < 12; i++) for (let j = 0; j < 5; j++) box(g, i * 170 - 40, j * 220 - 60, 160, 210, 'rgba(255,255,255,.07)', 12, 0);
    box(g, 900, -20, 120, 150, '#c4ccd8', 20, 9); box(g, 760, 110, 400, 80, '#c4ccd8', 36, 10); bigToonFace(g, 960 + Math.sin(t * 52) * 12, 640, 280, { cast: HERO, expr: 'shocked', t, look: [0, -0.6] });
    const r = rng(4); for (let i = 0; i < 70; i++) { const x = 760 + r() * 400, y = 190 + ((r() * 900 + t * 1500) % 900); seg(g, [[x + (x - 960) * (y - 190) / 1400, y], [x + (x - 960) * (y - 150) / 1400, y + 40]], 8, 'rgba(210,245,255,.85)'); } }); } });

// g: nine hours of drawing
reg('g', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.5], () => { sky(g, t, 'day'); floorAt(g, 900, '#a8603c'); D.clock(g, 620, 480, 3.0, { h: Math.floor(5 + t * 9), m: (t * 540) % 60 });
    popIn(g, 1370, 500, t, 0.1, () => { card(g, 520, 420); text(g, '9', 0, -45, { size: 240, color: '#e8432e' }); text(g, 'hours', 0, 130, { size: 80, color: INK }); }); }); } });

// h: no distractions. no excuses.
reg('h', { draw(g, t, info) { const a = at(info, 'no', 0.05, 0), b = at(info, 'no', 1.15, 1);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.07, 0.5, 0.5], () => { deep(g, t, 'indigo');
    popIn(g, 520, 540, t, a, () => { card(g, 640, 680); g.save(); g.translate(0, -60); phoneIcon(g, 1.2); cross(g, 180); g.restore(); text(g, 'distractions', 0, 260, { size: 76, color: INK }); });
    popIn(g, 1400, 540, t, b, () => { card(g, 640, 680); box(g, -190, -230, 380, 280, '#d8e4ff', 120, 9); text(g, 'but...', 0, -85, { size: 100, color: INK }); g.save(); g.translate(0, -60); cross(g, 180); g.restore(); text(g, 'excuses', 0, 260, { size: 76, color: INK }); }); }); } });

// i: basically, become a completely different human being before breakfast
reg('i', { draw(g, t, info) { const tb = at(info, 'become', 0.6), td = at(info, 'different', 1.5), tk = at(info, 'breakfast', 2.75);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.5], () => { sky(g, t, 'sunrise'); floorAt(g, 920, '#8a4a60');
    drawToon(g, { x: 420, y: 1010, s: 2.8, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.5, expr: 'tired', look: [0.8, 0] }); popIn(g, 880, 620, t, tb, () => arrowAt(g, 0, 0, 0, 1.2));
    popIn(g, 1400, 1010, t, td - 0.3, () => { for (let i = 0; i < 14; i++) { const a = i * 0.449 + t; seg(g, [[Math.cos(a) * 270, -360 + Math.sin(a) * 330], [Math.cos(a) * 350, -360 + Math.sin(a) * 420]], 16, '#fff0a0'); } drawToon(g, { x: 0, y: 0, s: 3.0, cast: HERO, action: 'handsHips', t, facing: -1, yaw: 0.35, expr: 'proud' }); text(g, 'NEW YOU', 0, -880, { size: 76, color: '#ffffff', stroke: 14, strokeColor: INK }); });
    popIn(g, 900, 240, t, tk, () => { card(g, 620, 170); text(g, 'before breakfast', 0, 5, { size: 66, color: INK }); }); }); } });

// j: alarm, darkness, then 9:17
reg('j', { draw(g, t, info) { const tw = at(info, 'wake', 0.55), t9 = at(info, 'nine', 1.2);
  if (t < tw) { g.fillStyle = '#05040c'; g.fillRect(0, 0, E.W, E.H); for (let i = 0; i < 3; i++) { const p = (t * 2.4 + i / 3) % 1; g.strokeStyle = alpha('#ff5a4a', 1 - p); g.lineWidth = 14; g.beginPath(); g.arc(960, 540, 90 + p * 420, 0, 7); g.stroke(); } text(g, 'BRRRING', 960 + Math.sin(t * 90) * 12, 540, { size: 150, color: '#ffffff' }); return; }
  cam(g, t, info.dur, [1.2, 0.55, 0.55], [1.0, 0.5, 0.5], () => { room(g, t, { time: 'day', desk: false }); bed(g, t, { time: 'day' }, () => drawToon(g, { x: 530, y: 900, s: 2.35, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.55, expr: t < t9 ? 'sleepy' : 'shocked', look: [1, 0] }));
    popIn(g, 1480, 560, t, t9 - 0.25, () => { box(g, -330, -180, 660, 360, '#141026', 60, 12); text(g, '9:17', 0, 12, { size: 220, color: '#ff5a4a' }); }); }); } });

// k: you stare at the ceiling
reg('k', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.45], [1.22, 0.5, 0.45], () => { deep(g, t, 'navy'); lying(g, 960, 480, 250, t, 'bored', [0, -0.7]); }); } });

// l: then you start telling yourself all the usual things
reg('l', { draw(g, t, info) { cam(g, t, info.dur, [1.1, 0.5, 0.45], [1.0, 0.5, 0.5], () => { deep(g, t, 'plum'); lying(g, 960, 520, 220, t, 'worried', [Math.sin(t * 3), -0.5]);
    [[330, 250], [1600, 220], [270, 640], [1650, 600], [960, 130]].forEach(([x, y], i) => popIn(g, x, y, t, 0.35 + i * 0.36, () => { box(g, -190, -95, 380, 190, '#e8dcff', 90, 9); for (let k = 0; k < 3; k++) circle(g, -80 + k * 80, 4, 22, '#6a42a8'); })); }); } });

// m: you're lazy. you're pathetic. everyone else is moving forward.
reg('m', { draw(g, t, info) { const tl = at(info, 'lazy', 0.25), tp = at(info, 'pathetic', 1.05), te = at(info, 'everyone', 1.75);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.07, 0.5, 0.5], () => { if (t < te) { deep(g, t, 'crimson'); lying(g, 960, 560, 220, t, 'sad', [0, -0.2]); slam(g, 450, 260, t, tl, 'LAZY', '#ffffff', 200, -0.12); slam(g, 1440, 330, t, tp, 'PATHETIC', '#ffe23c', 160, 0.1); return; }
    sky(g, t, 'day'); floorAt(g, 880, '#8a8094'); const u = t - te; ['lead', 'a', 'b', 'c'].forEach((_, i) => { if (!i) return; drawToon(g, { x: 560 + i * 330 + u * 150, y: 985, s: 2.1, cast: { c19: [['mara', 'blazer'], ['omar', 'workwear'], ['niko', 'blazer']][i - 1] }, action: 'walk', t: t + i * 0.3, facing: 1, yaw: 0.8, expr: 'happy' }); });
    drawToon(g, { x: 300, y: 1020, s: 2.5, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.7, expr: 'sad', look: [1, 0] }); popIn(g, 960, 200, t, te + 0.3, () => { card(g, 940, 190); text(g, 'everyone else is ahead', 0, 6, { size: 78, color: '#c82838' }); }); }); } });

// n: why can't you just do something?
reg('n', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.45], [1.14, 0.5, 0.45], () => { deep(g, t, 'crimson'); bigToonFace(g, 960, 640, 340, { cast: HERO, expr: 'crying', t, look: [0, 0] }); popIn(g, 960, 150, t, at(info, 'just', 0.8), () => text(g, 'why can’t you?', 0, 0, { size: 120, color: '#ffffff', stroke: 20, strokeColor: INK })); }); } });

// o: you haven't touched your phone. you haven't even left your bed.
reg('o', { draw(g, t, info) { const tb = at(info, 'even', 1.45);
  cam(g, t, info.dur, [1.18, 0.3, 0.6], [1.0, 0.5, 0.5], () => { room(g, t, { time: 'day', desk: false }); bed(g, t, { time: 'day' }, () => drawToon(g, { x: 530, y: 900, s: 2.35, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.55, expr: 'sad', look: [0.8, 0.3] }));
    box(g, 1330, 720, 260, 180, '#8a5440', 18); g.save(); g.translate(1460, 700); g.rotate(1.35); phoneIcon(g, 0.55); g.restore();
    popIn(g, 1460, 480, t, 0.5, () => { card(g, 430, 150, '#e0fbe8'); text(g, 'untouched', 0, 5, { size: 66, color: '#1f7a4a' }); });
    popIn(g, 620, 300, t, tb, () => { card(g, 400, 150); text(g, 'still in bed', 0, 5, { size: 60, color: INK }); }); crit(g, 1760, 940, 1.3, t, { look: [-1, -0.2] }); }); } });

// p: yet it's growing faster than ever
reg('p', { draw(g, t, info) { const k = ease.in(prog(t, 0.15, info.dur - 0.15)), sh = Math.sin(t * 60) * 10 * k;
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.5], () => { g.save(); g.translate(sh, 0); room(g, t, { time: 'day', desk: false }); bed(g, t, { time: 'day' }, () => drawToon(g, { x: 530, y: 900, s: 2.35, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.55, expr: 'afraid', look: [1, -0.4] }));
    crit(g, 1420, 960, lerp(1.6, 4.3, k), t, { look: [-1, -0.1], mood: 'hungry' }); for (const d of [-1, 1]) if (k > 0.2) arrowAt(g, 1420 + d * (200 + 330 * k), 330, d < 0 ? Math.PI : 0, 0.7, '#ffe23c'); g.restore(); }); } });

// q: because shame is uncomfortable too
reg('q', { draw(g, t, info) { const ts = at(info, 'shame', 0.3);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.05, 0.5, 0.5], () => { deep(g, t, 'plum'); floorAt(g, 940, '#3a1458'); drawToon(g, { x: 960, y: 1050, s: 2.6, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.25, expr: 'embarrassed', look: [0, 0.7] });
    popIn(g, 960, 165 + 15 * prog(t, ts, ts + 1.2), t, ts, () => { g.fillStyle = '#181030'; for (const [x, y, r] of [[-260, 20, 120], [-90, -40, 170], [130, -20, 160], [290, 30, 110]]) { circle(g, x, y, r + 10, INK); circle(g, x, y, r, '#2c1c4c'); } box(g, -320, 30, 660, 120, '#2c1c4c', 60, 0); text(g, 'SHAME', 0, 20, { size: 150, color: '#ff8a9a' }); }); }); } });

// r: attacking yourself makes you feel worse, escaping becomes more tempting
reg('r', { draw(g, t, info) { const ta = at(info, 'attacking', 0.4), tw = at(info, 'worse', 1.7), te = at(info, 'escaping', 2.3), tt = at(info, 'tempting', 3.7);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.07, 0.5, 0.5], () => { deep(g, t, 'indigo');
    const node = (x, y, t0, label, col) => popIn(g, x, y, t, t0, () => { card(g, 500, 250); text(g, label, 0, 5, { size: 58, color: col }); });
    node(960, 220, ta, 'attack yourself', '#c82838'); node(1500, 720, tw, 'feel worse', '#6a42a8'); node(420, 720, te, 'escape', '#1f6ab0');
    popIn(g, 1430, 450, t, tw - 0.2, () => arrowAt(g, 0, 0, 0.95)); popIn(g, 960, 740, t, te - 0.2, () => arrowAt(g, 0, 0, Math.PI)); popIn(g, 490, 450, t, tt, () => arrowAt(g, 0, 0, -0.95, 1, '#ffe23c'));
    crit(g, 960, 690, 0.8 + 0.55 * prog(t, tw, info.dur), t, { look: [Math.sin(t * 2), 0] }); }); } });

// s: you grab your phone. the creature grows again.
function phoneHand(g, x, y, t) { g.save(); g.translate(x, y); g.rotate(-0.08); phoneIcon(g, 2.0); for (let i = 0; i < 4; i++) box(g, -100, ((i * 130 - t * 300) % 460 + 460) % 460 - 220, 200, 70, ['#ff6a8a', '#ffd04a', '#8a7af0', '#3ac0ac'][i], 24, 0); g.restore(); arm(g, [x - 460, 1260], [x - 150, y + 190]); }
reg('s', { draw(g, t, info) { const tg = at(info, 'grows', 1.65), q = Math.max(0, t - tg);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.52, 0.5], () => { g.save(); g.translate(t > tg ? Math.exp(-q * 8) * Math.sin(q * 70) * 18 : 0, 0); room(g, t, { time: 'day', desk: false }); crit(g, 1400, 970, 2.2 + 1.5 * ease.outBack(prog(t, tg, tg + 0.35)), t, { look: [-1, 0], mood: 'hungry' }); phoneHand(g, 540, lerp(1300, 600, ease.outBack(prog(t, 0.05, 0.45))), t); g.restore(); }); } });

// t: now the thing barely fits inside your bedroom
reg('t', { draw(g, t, info) { cam(g, t, info.dur, [1.25, 0.5, 0.62], [1.0, 0.5, 0.5], () => { room(g, t, { time: 'day', desk: false }); crit(g, 1100, 1060, 5.6 + 0.35 * prog(t, 0.2, info.dur), t, { look: [-0.9, 0.5] }); drawToon(g, { x: 230, y: 1050, s: 2.0, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.6, expr: 'afraid', look: [0.8, -0.8] }); }); } });

// u: three days fighting your distractions
reg('u', { draw(g, t, info) { const tf = at(info, 'fighting', 0.75);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.5], () => { deep(g, t, 'amber'); ['TUE', 'WED', 'THU'].forEach((d, i) => popIn(g, 450 + i * 510, 520, t, 0.1 + i * 0.28, () => { card(g, 430, 520); box(g, -215, -260, 430, 130, '#3a48a8', 40, 10); text(g, d, 0, -192, { size: 90, color: '#ffffff' }); g.save(); g.translate(0, 60); phoneIcon(g, 0.9); if (t > tf + i * 0.2) cross(g, 120, 28); g.restore(); })); }); } });

// v: somehow, you've created another reason to distract yourself
reg('v', { draw(g, t, info) { const ta = at(info, 'another', 1.55), ty = at(info, 'yourself', 2.85);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.16, 0.45, 0.52], () => { sky(g, t, 'dusk'); floorAt(g, 920, '#3a2a68'); crit(g, 1360, 960, 3.4, t, { look: [-1, 0.2] }); drawToon(g, { x: 500, y: 1010, s: 2.7, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.55, expr: t < ta ? 'confused' : 'disappointed', look: t < ty ? [1, -0.2] : [0.2, 0.8] });
    popIn(g, 700, 230, t, ta, () => { card(g, 760, 200); text(g, 'a new reason to escape', 0, 6, { size: 62, color: '#c82838' }); }); }); } });
