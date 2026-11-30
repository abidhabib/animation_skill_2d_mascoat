// V07 Clip 5 "YOUR FATHER'S SECRET": the laundromat at sunset.
import { E, registerShot as reg, ease, prog, clamp, lerp, rr, seg, circle, alpha, text, rng } from '/engine/core.js';
import { drawToon, bigToonFace, HERO, DAD } from '/engine/toon2d.js';
import { cam } from '/engine/cine.js';
import { D } from '/engine/props2d.js';
import { INK, box, poly, floorAt, at } from '/engine/v07.js';
import { sky, deep } from '/engine/skies.js';
import { GRAY, crit, popIn, card, label, arm, envelope, shirt, laundromat, bench, dad, table } from '/engine/v07b.js';

const hero = (g, t, x, y, s, expr, o = {}) => drawToon(g, { x, y, s, cast: HERO, action: o.action || 'idle', t, facing: 1, yaw: o.yaw ?? 0.55, expr, look: o.look || [0.9, 0] });
const bubble = (g, x, y, t, t0, str, o = {}) => popIn(g, x, y, t, t0, () => { const w = str.length * 34 + 110; card(g, w, 140); poly(g, [[o.tail || -30, 62], [(o.tail || -30) + 80, 62], [(o.tail || -30) + 10, 130]], '#fffdf8', 8); box(g, (o.tail || -30) - 4, 44, 90, 22, '#fffdf8', 0, 0); text(g, str, 0, 4, { size: 66, color: INK }); });
// the whole scene: hero left, Dad folding at the table, the gray creature filling the bench
function scene(g, t, o = {}) { laundromat(g, t); bench(g, 1480, 1000, 780); crit(g, 1520, 905, (o.cs ?? 2.7), t, { ...GRAY, look: [-1, 0.1] });
  dad(g, t, 940, 1025, 2.5, { expr: o.dexpr, talk: o.dtalk, env: o.env, look: o.dlook }); if (o.table !== false) { table(g, 850, 780, 420); shirt(g, 830, 745, 0.75, o.fold ?? 0.3); }
  if (o.hero !== false) hero(g, t, o.hx ?? 270, 1030, 2.4, o.hexpr || 'neutral', { action: o.haction }); }

// a: that evening, you find your dad at the laundromat
reg('a', { draw(g, t, info) { const x = lerp(-160, 300, ease.out(prog(t, 0.2, info.dur - 0.4)));
  cam(g, t, info.dur, [1.14, 0.55, 0.45], [1.0, 0.5, 0.5], () => { scene(g, t, { hx: x, haction: t < info.dur - 0.45 ? 'walk' : 'idle', hexpr: t < 1.7 ? 'neutral' : 'surprised' }); popIn(g, 960, 215, t, 0.15, () => { box(g, -330, -90, 660, 180, '#ff4a70', 40, 10); text(g, 'LAUNDROMAT', 0, 6, { size: 90, color: '#ffffff' }); }); }); } });
// b: he's folding a shirt
reg('b', { draw(g, t, info) { const f = 0.5 - 0.5 * Math.cos(prog(t, 0.1, info.dur) * Math.PI);
  cam(g, t, info.dur, [1.3, 0.47, 0.65], [1.55, 0.47, 0.68], () => { scene(g, t, { hero: false, fold: f }); }); } });
// c: a huge gray creature occupies the entire bench
reg('c', { draw(g, t, info) { const th = at(info, 'huge', 0.2), k = ease.outBack(prog(t, th, th + 0.6));
  cam(g, t, info.dur, [1.45, 0.68, 0.7], [1.0, 0.5, 0.5], () => scene(g, t, { cs: 1.6 + 2.3 * k, hexpr: 'shocked' })); } });
// d: you've never seen one that big
reg('d', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.12, 0.45, 0.5], () => { deep(g, t, 'indigo'); crit(g, 1420, 1100, 6.2, t, { ...GRAY, look: [-1, 0] }); bigToonFace(g, 450, 700, 260, { cast: HERO, expr: 'awe', t, look: [0.8, -0.7] }); }); } });
// e: DAD: hey, what are you doing here?
reg('e', { draw(g, t, info) { cam(g, t, info.dur, [1.38, 0.48, 0.46], [1.46, 0.48, 0.46], () => { scene(g, t, { hero: false, dexpr: 'surprised', dtalk: t > 0.1 && t < info.dur - 0.25, dlook: [-0.8, 0] }); bubble(g, 760, 232, t, 0.1, 'What are you doing here?', { tail: 100 }); }); } });
// f: you ask him the same question
reg('f', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.4, 0.52], () => { scene(g, t, { hexpr: 'curious' }); bubble(g, 450, 360, t, 0.2, 'And you?', { tail: -150 }); }); } });
// g: DAD: laundry.
reg('g', { draw(g, t, info) { cam(g, t, info.dur, [1.5, 0.49, 0.47], [1.56, 0.49, 0.47], () => { scene(g, t, { hero: false, dexpr: 'deadpan', dtalk: t < 0.55 }); bubble(g, 760, 232, t, 0.02, 'Laundry.', { tail: 60 }); }); } });
// h: he folds the shirt, unfolds it, folds it again
reg('h', { draw(g, t, info) { const u = at(info, 'unfolds', 1.6), a = at(info, 'folds', 2.8, 1), f = t < u ? ease.inOut(prog(t, 0.1, 0.65)) : t < a - 0.2 ? 1 - ease.inOut(prog(t, u, u + 0.5)) : ease.inOut(prog(t, a - 0.2, a + 0.35));
  const n = t < u ? 1 : t < a - 0.2 ? 2 : 3;
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.12, 0.5, 0.52], () => { deep(g, t, 'teal'); table(g, 960, 760, 1300); shirt(g, 960, 560, 2.3, f); for (const d of [-1, 1]) arm(g, [960 + d * 900, 1100], [960 + d * (330 - 190 * f), 620], '#6b7f5a');
    popIn(g, 1620, 250, t, 0.2, () => { circle(g, 0, 0, 120, '#ffd04a'); g.strokeStyle = INK; g.lineWidth = 10; g.stroke(); text(g, '×' + n, 0, 8, { size: 120, color: INK }); }); }); } });
// i: a brown envelope sticking out of his jacket, red stamp, you point at it
reg('i', { draw(g, t, info) { const tr = at(info, 'red', 2.9), tp = at(info, 'point', 4.65);
  if (t < tr - 0.1) { cam(g, t, tr, [1.4, 0.49, 0.52], [1.9, 0.49, 0.58], () => scene(g, t, { hero: false, env: true, table: false })); return; }
  if (t < tp - 0.15) { cam(g, t - tr, tp - tr, [1.0, 0.5, 0.5], [1.14, 0.5, 0.5], () => { deep(g, t, 'crimson'); box(g, 150, 640, 1620, 700, '#6b7f5a', 120, 10); envelope(g, 960, 540, 3.2, -0.06); }); return; }
  cam(g, t - tp, info.dur - tp + 0.15, [1.0, 0.5, 0.5], [1.1, 0.45, 0.55], () => { scene(g, t, { env: true, hexpr: 'curious', haction: 'point' }); }); } });
// j: DAD: it's nothing.
reg('j', { draw(g, t, info) { cam(g, t, info.dur, [1.46, 0.49, 0.47], [1.55, 0.49, 0.48], () => { scene(g, t, { hero: false, env: true, dexpr: 'fake', dtalk: t < 0.75, dlook: [0.6, 0.2] }); bubble(g, 760, 232, t, 0.05, 'It’s nothing.', { tail: 80 }); }); } });
// k: his creature grows, you ask why he hasn't opened it
reg('k', { draw(g, t, info) { const tg = at(info, 'grows', 0.65), q = Math.max(0, t - tg);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.07, 0.55, 0.52], () => { g.save(); g.translate(t > tg ? Math.exp(-q * 7) * Math.sin(q * 60) * 16 : 0, 0); scene(g, t, { env: true, cs: 2.7 + 1.2 * ease.outBack(prog(t, tg, tg + 0.4)), hexpr: t < tg ? 'neutral' : 'worried' }); g.restore(); bubble(g, 470, 350, t, at(info, 'why', 1.5), 'Why not open it?', { tail: -190 }); }); } });
// l: DAD: I'll deal with it Monday.
reg('l', { draw(g, t, info) { cam(g, t, info.dur, [1.4, 0.49, 0.46], [1.48, 0.49, 0.46], () => { scene(g, t, { hero: false, env: true, dexpr: 'sad', dtalk: t < 1.15, cs: 3.9, dlook: [0.1, 0.8] }); bubble(g, 760, 232, t, 0.05, 'I’ll deal with it Monday.', { tail: 100 }); }); } });
// m: today is Wednesday
reg('m', { draw(g, t, info) { cam(g, t, info.dur, [1.12, 0.5, 0.5], [1.0, 0.5, 0.5], () => { deep(g, t, 'navy'); ['MON', 'TUE', 'WED', 'THU', 'FRI'].forEach((d, i) => popIn(g, 320 + i * 320, 560, t, i * 0.05, () => { const on = i === 2; card(g, 270, on ? 400 : 320); box(g, -135, on ? -200 : -160, 270, 100, on ? '#e8503c' : i === 0 ? '#ffb03c' : '#8a94b0', 40, 10); text(g, d, 0, on ? -148 : -108, { size: 62, color: '#ffffff' }); if (on) text(g, 'today', 0, 50, { size: 72, color: '#c82838' }); if (i === 0) text(g, 'later', 0, 40, { size: 60, color: '#a86a10' }); })); }); } });
// n: you want to tell him: waiting won't change it, he's making it worse, just open it
reg('n', { draw(g, t, info) { const t1 = at(info, 'waiting', 1.1), t2 = at(info, 'making', 3.0), t3 = at(info, 'open', 4.75);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.5], () => { deep(g, t, 'amber'); bigToonFace(g, 430, 720, 270, { cast: HERO, expr: t < t3 - 0.4 ? 'determined' : 'annoyed', t, look: [0.8, -0.3] });
    label(g, 1250, 260, t, t1, 'waiting changes nothing', { size: 66 }); label(g, 1360, 520, t, t2, 'you’re making it worse', { size: 66 }); label(g, 1240, 790, t, t3 - 0.15, 'just OPEN it!', { size: 90, color: '#c82838' }); }); } });
// o: but before you say anything, he looks at you
reg('o', { draw(g, t, info) { cam(g, t, info.dur, [1.25, 0.47, 0.55], [1.75, 0.49, 0.55], () => scene(g, t, { env: true, cs: 3.9, dexpr: 'neutral', dlook: [-1, 0], hexpr: 'caughtOut' })); } });
// p: DAD: how's the art school application?
reg('p', { draw(g, t, info) { cam(g, t, info.dur, [1.3, 0.49, 0.46], [1.4, 0.49, 0.46], () => { scene(g, t, { hero: false, cs: 3.9, dexpr: 'friendly', dtalk: t > 0.08 && t < info.dur - 0.5, dlook: [-1, 0] }); bubble(g, 770, 232, t, 0.08, 'How’s the art school application?', { tail: 120 }); }); } });
// q: you tell him it's going well (both creatures grow)
reg('q', { draw(g, t, info) { const tg = at(info, 'well', 0.8) + 0.2, k = ease.outBack(prog(t, tg, tg + 0.45)), q = Math.max(0, t - tg);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.04, 0.5, 0.5], () => { g.save(); g.translate(t > tg ? Math.exp(-q * 7) * Math.sin(q * 60) * 18 : 0, 0); scene(g, t, { env: true, cs: 3.1 + 1.1 * k, hexpr: 'fake' }); crit(g, 560, 1030, 0.9 + 1.5 * k, t, { look: [1, -0.3] }); g.restore(); bubble(g, 480, 330, t, 0.15, 'Going well!', { tail: -160 }); }); } });
// r: neither of you says anything
reg('r', { draw(g, t, info) { cam(g, t, info.dur, [1.04, 0.5, 0.5], [1.0, 0.5, 0.5], () => { sky(g, t, 'sunset'); floorAt(g, 900, '#6a2c50'); bench(g, 960, 1010, 1100); drawToon(g, { x: 700, y: 1010, s: 2.3, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.35, expr: 'sad', look: [0, 0.5] }); drawToon(g, { x: 1220, y: 1010, s: 2.4, cast: DAD, action: 'sit', t, facing: -1, yaw: 0.35, expr: 'sad', look: [0, 0.5] }); crit(g, 300, 1020, 2.0, t, { look: [1, -0.1] }); crit(g, 1660, 1020, 2.8, t, { ...GRAY, look: [-1, -0.1] }); }); } });
// s: you see your father differently; he's not irresponsible
reg('s', { draw(g, t, info) { const ti = at(info, 'irresponsible', 2.6), tn = at(info, 'not', 2.35);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.2, 0.5, 0.42], () => { deep(g, t, 'plum'); bigToonFace(g, 960, 640, 320, { cast: DAD, expr: 'sad', t, look: [0, 0.6] }); popIn(g, 960, 150, t, tn, () => { card(g, 760, 170); text(g, 'irresponsible', 0, 5, { size: 88, color: INK }); const k = prog(t, ti, ti + 0.35); if (k > 0) seg(g, [[-300, 8], [-300 + 600 * k, -6]], 22, '#e8302a'); }); }); } });
// t: he's scared
reg('t', { draw(g, t, info) { cam(g, t, info.dur, [1.15, 0.5, 0.42], [1.35, 0.5, 0.4], () => { deep(g, t, 'navy'); bigToonFace(g, 960, 640, 330, { cast: DAD, expr: 'afraid', t, look: [0, 0.2] }); popIn(g, 960, 170, t, 0.25, () => text(g, 'scared', 0, 0, { size: 130, color: '#ffffff', stroke: 20, strokeColor: INK })); }); } });
// u: and suddenly, you wonder whether you might be scared too
reg('u', { draw(g, t, info) { const ts = at(info, 'scared', 2.1);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.14, 0.5, 0.45], () => { deep(g, t, 'indigo'); bigToonFace(g, 600, 640, 270, { cast: HERO, expr: t < ts ? 'thinking' : 'afraid', t, look: [0.7, -0.1] }); popIn(g, 1450, 520, t, 0.5, () => { card(g, 560, 560); bigToonFace(g, 0, 40, 130, { cast: DAD, expr: 'afraid', t, clip: true }); }); popIn(g, 960, 140, t, ts, () => text(g, 'me too?', 0, 0, { size: 140, color: '#ffffff', stroke: 20, strokeColor: INK })); }); } });
