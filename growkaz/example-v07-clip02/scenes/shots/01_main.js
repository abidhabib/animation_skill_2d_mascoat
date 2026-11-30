// V07 Clip 2 "THE RULE". Same look as clip 1: flat colour + soft washes, every shot shows the spoken line.
import { E, registerShot as reg, ease, prog, clamp, lerp, rr, seg, circle, alpha, text, rng } from '/engine/core.js';
import { drawToon, bigToonFace, HERO } from '/engine/toon2d.js';
import { cam } from '/engine/cine.js';
import { D } from '/engine/props2d.js';
import { POP } from '/engine/popups.js';
import { creature } from '/engine/creature.js';
import { INK, W, H, box, poly, flat, floorAt, at, room, bed, hero, heldPhone, chair } from '/engine/v07.js';

const SKIN = '#f6d0b0';
const pillow = (g, x, y, s, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -130, -75, 260, 150, '#ffffff', 70, 8); seg(g, [[-80, -30], [-50, -8]], 6, '#c8c4e0'); seg(g, [[78, 28], [48, 10]], 6, '#c8c4e0'); g.restore(); };
const pencil = (g, a, b, w = 24) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, n = [b[0] - ux * 50, b[1] - uy * 50]; seg(g, [a, n], w + 12, INK); seg(g, [a, n], w, '#ffd04a'); poly(g, [[n[0] - uy * (w / 2 + 3), n[1] + ux * (w / 2 + 3)], b, [n[0] + uy * (w / 2 + 3), n[1] - ux * (w / 2 + 3)]], '#f0c8a0', 5); circle(g, b[0] - ux * 8, b[1] - uy * 8, 6, INK); };
// a hand holding something, coming from a sleeve
const arm = (g, from, to) => { seg(g, [from, to], 66, INK); seg(g, [from, to], 52, '#2f3a5a'); circle(g, to[0], to[1], 40, INK); circle(g, to[0], to[1], 33, SKIN); };
const squash = (t, t0) => Math.exp(-Math.max(0, t - t0) * 6) * Math.sin(Math.max(0, t - t0) * 24) * (t > t0 ? 0.14 : 0);
const sceneZoom = (g, z, fx, fy, fn) => { g.save(); g.translate(960, 540); g.scale(z, z); g.translate(-fx, -fy); fn(); g.restore(); };

// a: you poke it with a pencil
reg('a', { draw(g, t, info) { const tp = 0.62, k = ease.in(prog(t, 0.15, tp));
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.07, 0.55, 0.52], () => { sceneZoom(g, 1.5, 1000, 600, () => room(g, t, { lamp: true, desk: false }));
    box(g, -100, 900, 2120, 300, '#5a70d0', 100, 9); creature(g, 1390, 930, 2.5, t, { glow: false, look: [-1, 0], squash: squash(t, tp) });
    const tip = [lerp(780, 1180, k) - (t > tp ? 40 * prog(t, tp, tp + 0.3) : 0), 700];
    pencil(g, [tip[0] - 420, 740], tip); arm(g, [-60, 900], [tip[0] - 400, 740]);
    if (t > tp && t < tp + 0.45) for (let i = 0; i < 6; i++) { const a = i * 1.05; seg(g, [[1200 + Math.cos(a) * 40, 690 + Math.sin(a) * 40], [1200 + Math.cos(a) * 100, 690 + Math.sin(a) * 100]], 9, '#fff6c8'); } }); } });

// b: it pokes you back
reg('b', { draw(g, t, info) { const tp = 0.38, k = ease.in(prog(t, 0.05, tp));
  cam(g, t, info.dur, [1.04, 0.5, 0.5], [1.1, 0.45, 0.5], () => { sceneZoom(g, 1.6, 900, 480, () => room(g, 0.4, { lamp: true, desk: false }));
    creature(g, 1520, 1010, 2.7, t, { glow: false, look: [-1, -0.1], mood: 'watch' });
    bigToonFace(g, 560 - (t > tp ? 40 * ease.out(prog(t, tp, tp + 0.2)) : 0), 580, 290, { cast: HERO, expr: t < tp ? 'neutral' : 'shocked', t, look: [0.8, 0.2] });
    pencil(g, [1420, 760], [lerp(1100, 790, k), lerp(725, 685, k)], 30); }); } });

// c: you throw a pillow at it ... it catches the pillow
reg('c', { draw(g, t, info) { const tt = at(info, 'throw', 0.25), tc = at(info, 'catches', 1.45) + 0.15, k = prog(t, tt, tc);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.55, 0.52], () => { room(g, t, { lamp: true, desk: false }); bed(g, t, {}, () => drawToon(g, { x: 530, y: 900, s: 2.35, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.55, expr: t < tt ? 'annoyed' : t < tc ? 'determined' : 'shocked', look: [1, 0] }));
    const caught = t >= tc; creature(g, 1420, 900, 1.9, t, { glow: false, look: caught ? [0, 0] : [-1, -0.3], squash: squash(t, tc) });
    if (t >= tt) pillow(g, caught ? 1420 : lerp(640, 1420, k), caught ? 870 : lerp(640, 870, k) - Math.sin(k * Math.PI) * 330, caught ? 1.15 : 1, caught ? -0.08 : k * 6.2); }); } });

// d: apparently, you're not getting rid of this thing tonight
reg('d', { draw(g, t, info) { cam(g, t, info.dur, [1.12, 0.55, 0.55], [1.0, 0.5, 0.5], () => { room(g, t, { lamp: true, desk: false }); D.clock(g, 1500, 190, 0.95, { h: 11, m: 52 });
    bed(g, t, {}, () => drawToon(g, { x: 530, y: 900, s: 2.35, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.55, expr: 'deadpan', look: [0.9, 0.1] }));
    pillow(g, 1400, 850, 1.2, 0.04); creature(g, 1400, 800, 1.7, t, { glow: false, mood: t > 1.2 ? 'sleep' : 'watch', look: [-0.6, 0] });
    if (t > 1.2) for (let i = 0; i < 3; i++) { const p = (t * 0.55 + i / 3) % 1; text(g, 'z', 1520 + p * 130, 480 - p * 220, { size: 60 + p * 60, color: '#fff6e0', stroke: 9, strokeColor: INK }); } }); } });

// e: then a message appears on your phone
reg('e', { draw(g, t, info) { const tm = at(info, 'message', 0.4);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.12, 0.5, 0.52], () => { flat(g, ['#8a9cf0', '#6a78d0', '#4a58a8']); box(g, -100, 760, 2120, 400, '#f4f0ff', 120, 9); for (let i = 0; i < 7; i++) seg(g, [[i * 320, 800], [i * 320 + 120, 1100]], 6, '#d4cce8');
    const bz = t > tm ? Math.sin(t * 70) * 10 * Math.exp(-(t - tm) * 1.6) : 0;
    g.save(); g.translate(960 + bz, 640); g.rotate(-0.06); box(g, -220, -420, 440, 820, '#1e1c26', 64, 10); box(g, -196, -392, 392, 764, t > tm ? '#bfe6ff' : '#3a4060', 44, 0); box(g, -60, -405, 120, 26, '#1e1c26', 13, 0);
      const k = ease.outBack(prog(t, tm, tm + 0.35)); if (k > 0) { g.translate(0, -90); g.scale(k, k); box(g, -240, -105, 480, 210, '#ffffff', 40, 8); circle(g, -160, 0, 54, '#e8643c'); text(g, '!', -160, 2, { size: 74, color: '#ffffff' }); text(g, 'New message', 50, -26, { size: 50, color: INK }); seg(g, [[-70, 40], [180, 40]], 14, '#c8c4d8'); } g.restore();
    if (t > tm) for (const d of [-1, 1]) for (let i = 0; i < 3; i++) seg(g, [[960 + d * (300 + i * 34), 380 + i * 40], [960 + d * (350 + i * 34), 350 + i * 40]], 10, '#fff6c8'); }); } });

// f: art school applications close Friday, 11:59 PM
reg('f', { draw(g, t, info) { const ta = at(info, 'art', 0.1), tf = at(info, 'friday', 1.65), te = at(info, 'eleven', 2.15);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.5], () => { flat(g, ['#fff0dc', '#ffcfae', '#f49c90']);
    const k = ease.outBack(prog(t, ta, ta + 0.35)); g.save(); g.translate(960, 560); g.scale(k, k); box(g, -640, -420, 1280, 840, '#fffdf8', 40, 10); box(g, -640, -420, 1280, 210, '#3a48a8', 40, 10);
      text(g, 'ART SCHOOL', 0, -345, { size: 104, color: '#ffffff' }); text(g, 'applications close', 0, -255, { size: 56, color: '#cfd8ff' });
      const kf = ease.outBack(prog(t, tf, tf + 0.3)); if (kf > 0) { g.save(); g.translate(0, -40); g.scale(kf, kf); text(g, 'FRIDAY', 0, 0, { size: 230, color: '#e8432e' }); g.restore(); }
      const ke = ease.outBack(prog(t, te, te + 0.3)); if (ke > 0) { g.save(); g.translate(0, 230); g.scale(ke, ke); box(g, -330, -90, 660, 180, '#1e1c26', 40, 0); text(g, '11:59 PM', 0, 4, { size: 130, color: '#ffffff' }); g.restore(); }
    g.restore(); circle(g, 190, 210, 80, '#ffd04a'); circle(g, 1730, 880, 110, '#3ac0ac'); pencil(g, [130, 960], [380, 760], 40); }); } });

// g: five drawings. you need five drawings.
const art = (g, i) => { if (i === 0) { circle(g, 20, -30, 40, '#ffd04a'); poly(g, [[-90, 90], [-20, -10], [40, 90]], '#2f9a80', 5); } if (i === 1) { circle(g, 0, 0, 70, SKIN); for (const d of [-1, 1]) circle(g, d * 25, -10, 8, INK); seg(g, [[-30, 30], [0, 42], [30, 30]], 7, INK); }
  if (i === 2) { box(g, -60, -10, 120, 100, '#e8643c', 6); poly(g, [[-75, -10], [0, -85], [75, -10]], '#8a5440'); } if (i === 3) { circle(g, 0, -40, 45, '#ff6a8a'); seg(g, [[0, 0], [0, 95]], 12, '#2f9a62'); } if (i === 4) creature(g, 0, 80, 0.62, 0.4, { glow: false, frozen: true }); };
const slots = (g, t, t0s, filled) => { for (let i = 0; i < 5; i++) { const k = ease.outBack(prog(t, t0s[i], t0s[i] + 0.3)); if (k <= 0) continue; g.save(); g.translate(260 + i * 350, 560 + (i % 2) * 40); g.scale(k, k); g.rotate((i % 2 ? 1 : -1) * 0.04); box(g, -150, -200, 300, 400, '#fffdf8', 18, 9);
    if (filled) art(g, i); else { g.setLineDash([20, 16]); g.strokeStyle = '#9aa8c0'; g.lineWidth = 7; rr(g, -115, -165, 230, 330, 14); g.stroke(); g.setLineDash([]); text(g, '?', 0, 0, { size: 150, color: '#9aa8c0' }); }
    circle(g, 0, -200, 38, '#3a48a8'); text(g, String(i + 1), 0, -198, { size: 46, color: '#ffffff' }); g.restore(); } };
reg('g', { draw(g, t, info) { const tf = at(info, 'five', 0.1), tn = at(info, 'need', 1.25);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.5, 0.48], () => { flat(g, ['#d8fbf2', '#9fe4d8', '#5cc0c4']); slots(g, t, [0, 1, 2, 3, 4].map((i) => tf + i * 0.14), false);
    const k = ease.outBack(prog(t, tn, tn + 0.3)); if (k > 0) { g.save(); g.translate(960, 200); g.scale(k, k); box(g, -430, -80, 860, 160, '#3a48a8', 40, 9); text(g, 'YOU NEED 5', 0, 4, { size: 100, color: '#ffffff' }); g.restore(); } }); } });

// h: it's Monday. you have exactly zero.
reg('h', { draw(g, t, info) { const tm = at(info, 'monday', 0.2), th = at(info, 'you', 0.85), tz = at(info, 'zero', 1.75);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.07, 0.5, 0.5], () => { flat(g, ['#eef6ff', '#cfe0fa', '#a8bcec']);
    ['MON', 'TUE', 'WED', 'THU', 'FRI'].forEach((d, i) => { const x = 330 + i * 315, on = (i === 0 && t > tm) || i === 4, lift = i === 0 && t > tm ? -30 * ease.outBack(prog(t, tm, tm + 0.3)) : 0; box(g, x - 135, 150 + lift, 270, 300, '#fffdf8', 26, 9); box(g, x - 135, 150 + lift, 270, 90, i === 4 ? '#e8432e' : on ? '#3a48a8' : '#9aa8c0', 26, 9); text(g, d, x, 197 + lift, { size: 54, color: '#ffffff' });
      if (i === 0 && t > tm) text(g, 'today', x, 345 + lift, { size: 66, color: '#3a48a8' }); if (i === 4) text(g, 'due', x, 345, { size: 74, color: '#e8432e' }); });
    if (t > th - 0.1) { const k = ease.outBack(prog(t, th - 0.1, th + 0.25)); g.save(); g.translate(960, 740); g.scale(k, k); box(g, -520, -170, 1040, 340, '#fffdf8', 40, 10); text(g, 'drawings done', 0, -90, { size: 66, color: INK });
      const kz = ease.outBack(prog(t, tz, tz + 0.3)); text(g, kz > 0 ? '0 / 5' : '_ / 5', 0, 55 , { size: 170 + 20 * Math.max(0, 1 - (t - tz) * 3) * (t > tz ? 1 : 0), color: kz > 0 ? '#e8432e' : '#9aa8c0' }); g.restore(); } }); } });

// i: this application has been sitting on your desk for three months
const woodDesk = (g) => { flat(g, ['#e8b078', '#cf9058', '#a86a40']); for (let i = 0; i < 7; i++) seg(g, [[-100, 80 + i * 165], [2020, 130 + i * 165]], 5, 'rgba(90,48,20,.35)'); };
reg('i', { draw(g, t, info) { const tt = at(info, 'three', 2.15);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.14, 0.45, 0.52], () => { woodDesk(g); g.save(); g.translate(740, 560); g.rotate(-0.07); box(g, -330, -440, 660, 880, '#f4ead2', 14, 9); text(g, 'APPLICATION', 0, -350, { size: 78, color: '#3a48a8' }); text(g, 'Art School', 0, -275, { size: 48, color: '#8a7a6a' });
      for (let i = 0; i < 6; i++) seg(g, [[-250, -180 + i * 80], [i % 3 === 2 ? 60 : 250, -180 + i * 80]], 8, '#c8b898'); text(g, 'name:', -250, 320, { size: 46, color: '#8a7a6a', align: 'left' }); seg(g, [[-110, 340], [250, 340]], 6, INK);
      g.strokeStyle = 'rgba(120,60,20,.5)'; g.lineWidth = 16; for (const [cx, cy, r] of [[200, -60, 90], [150, 40, 90]]) { g.beginPath(); g.arc(cx, cy, r, 0.4, 5.8); g.stroke(); }
      const rd = rng(12); for (let i = 0; i < 90; i++) circle(g, -320 + rd() * 640, -430 + rd() * 860, 2 + rd() * 4, 'rgba(120,100,80,.35)'); g.restore();
    ['SEP', 'OCT', 'NOV'].forEach((m, i) => { const s0 = tt - 0.55 + i * 0.28, k = ease.outBack(prog(t, s0, s0 + 0.3)); if (k <= 0) return; g.save(); g.translate(1420 + i * 90, 300 + i * 200); g.scale(k, k); g.rotate(0.1 - i * 0.07); box(g, -140, -120, 280, 240, '#fffdf8', 22, 9); box(g, -140, -120, 280, 80, '#e8643c', 22, 9); text(g, m, 0, -78, { size: 54, color: '#ffffff' }); text(g, String(i + 1), 0, 40, { size: 100, color: INK }); g.restore(); });
    D.mug(g, 190, 900, 1.5, { t }); }); } });

// j: you pick up your sketchbook
const sketchbook = (g, x, y, s, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -150, -110, 300, 220, '#2f9a80', 16, 8); for (let i = 0; i < 7; i++) seg(g, [[-120 + i * 40, -128], [-120 + i * 40, -95]], 9, INK); text(g, 'SKETCH', 0, 8, { size: 54, color: '#fff3d6' }); g.restore(); };
reg('j', { draw(g, t, info) { const k = ease.inOut(prog(t, 0.15, 0.85));
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.12, 0.45, 0.52], () => { room(g, t, { lamp: true, desk: false }); chair(g, 640, 1000);
    drawToon(g, { x: 640, y: 1000, s: 2.6, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.6, expr: 'determined', look: [0.8, lerp(0.7, 0.1, k)] });
    box(g, 740, 780, 760, 46, '#c4845a', 14); for (const d of [780, 1430]) box(g, d, 826, 36, 160, '#8a5440', 8);
    sketchbook(g, lerp(1100, 920, k), lerp(735, 580, k), 0.85, lerp(0, -0.18, k)); creature(g, 1610, 960, 1.35, t, { glow: false, look: [-1, -0.2] }); }); } });

// k: the creature moves closer
reg('k', { draw(g, t, info) { const k = ease.inOut(prog(t, 0.15, info.dur - 0.2)), x = lerp(1740, 1220, k);
  cam(g, t, info.dur, [1.04, 0.52, 0.52], [1.12, 0.5, 0.54], () => { room(g, t, { lamp: true, desk: false }); chair(g, 640, 1000);
    drawToon(g, { x: 640, y: 1000, s: 2.6, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.6, expr: 'worried', look: [1, 0] });
    sketchbook(g, 860, 700, 0.8, -0.12); for (let i = 0; i < 3; i++) if (k > 0.1 && k < 0.95) seg(g, [[x + 260 + i * 10, 760 + i * 60], [x + 370 + i * 20, 760 + i * 60]], 10, '#fff6e0');
    creature(g, x, 990 - Math.abs(Math.sin(k * Math.PI * 3)) * 60, 1.8, t, { glow: false, look: [-1, -0.2] }); }); } });

// l: you look at the blank page
reg('l', { draw(g, t, info) { cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.18, 0.55, 0.48], () => { woodDesk(g); g.save(); g.translate(960, 560); g.rotate(-0.02); box(g, -720, -430, 1440, 860, '#fffefa', 20, 10); seg(g, [[0, -420], [0, 420]], 7, '#d4ccb8'); for (let i = 0; i < 16; i++) seg(g, [[-660 + i * 88, -455], [-660 + i * 88, -400]], 12, INK); g.restore();
    for (const d of [-1, 1]) { arm(g, [960 + d * 1010, 1180], [960 + d * 700, 800 + Math.sin(t * 2 + d) * 6]); } pencil(g, [1560, 940], [1420, 700], 30); }); } });

// m: your chest feels a little uncomfortable
reg('m', { draw(g, t, info) { const tc = at(info, 'chest', 0.15);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.1, 0.5, 0.56], () => { flat(g, ['#ffe4d8', '#ffbcae', '#e88a9a']);
    bigToonFace(g, 960, 440, 270, { cast: HERO, expr: t < tc + 0.5 ? 'neutral' : 'worried', t, look: [0, 0.5] });
    if (t > tc) { const beat = Math.pow(Math.abs(Math.sin((t - tc) * 4.5)), 6); for (let i = 0; i < 3; i++) { const p = ((t - tc) * 0.9 + i / 3) % 1; g.strokeStyle = alpha('#e8302a', 0.85 * (1 - p)); g.lineWidth = 12; g.beginPath(); g.arc(960, 930, 60 + p * 230, 0, 7); g.stroke(); }
      g.save(); g.translate(960, 930); g.scale(1 + 0.2 * beat, 1 + 0.2 * beat); g.beginPath(); g.moveTo(0, 55); g.bezierCurveTo(-110, -15, -70, -100, 0, -45); g.bezierCurveTo(70, -100, 110, -15, 0, 55); g.fillStyle = '#e8302a'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.restore(); } }); } });

// n: you put the sketchbook down and check your messages
reg('n', { draw(g, t, info) { const td = at(info, 'down', 1.05), tc = at(info, 'check', 1.35), k = ease.inOut(prog(t, 0.2, td + 0.25));
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.08, 0.55, 0.5], () => { flat(g, ['#e4f8e0', '#b4e8cc', '#78c8bc']); box(g, -100, 880, 1100, 260, '#c4845a', 30, 9); D.mug(g, 215, 880, 1.1, { t }); pencil(g, [660, 930], [900, 900], 30);
    sketchbook(g, 460, lerp(480, 830, k), lerp(1.7, 1.2, k), lerp(-0.2, 0.05, k));
    const kp = ease.outBack(prog(t, tc - 0.2, tc + 0.25)); if (kp > 0) { g.save(); g.translate(1360, lerp(1500, 560, kp)); box(g, -300, -460, 600, 940, '#1e1c26', 70, 10); box(g, -272, -430, 544, 880, '#ffffff', 48, 0); text(g, 'Messages', 0, -360, { size: 62, color: INK });
      ['haha', 'did you see this??', 'one sec', 'LOL', 'you up?'].forEach((m, i) => { const s0 = tc + i * 0.2; if (t < s0) return; const left = i % 2 === 0, w = 130 + m.length * 18, y = -250 + i * 130, q = ease.outBack(prog(t, s0, s0 + 0.2)); g.save(); g.translate(left ? -240 + w / 2 : 240 - w / 2, y); g.scale(q, q); box(g, -w / 2, -45, w, 90, left ? '#e8e8f4' : '#4a8af0', 42, 5); text(g, m, 0, 2, { size: 40, color: left ? INK : '#ffffff' }); g.restore(); }); g.restore(); } }); } });

// o: and suddenly, you understand one part of the rule
reg('o', { draw(g, t, info) { const ts = at(info, 'suddenly', 0.2), tr = at(info, 'rule', 2.0), grow = 1.5 + 1.3 * ease.outBack(prog(t, ts + 0.15, ts + 0.75));
  cam(g, t, info.dur, [1.1, 0.55, 0.55], [1.0, 0.5, 0.5], () => { room(g, t, { lamp: true }); bed(g, t, {}, () => hero(g, t, { expr: t < ts ? 'neutral' : t < tr ? 'shocked' : 'thinking', look: [1, -0.2] }), () => heldPhone(g, 670, 690));
    creature(g, 1380, 920, grow, t, { glow: false, look: [-0.9, -0.1], squash: squash(t, ts + 0.15) }); });
  POP.tape(g, 960, 130, t - (tr - 0.75), { text: 'the rule', s: 1 }); } });

// p: every time you avoid something uncomfortable, you feed it
reg('p', { draw(g, t, info) { const te = at(info, 'avoid', 0.55), tf = at(info, 'feed', 2.25), grow = 2.0 + 0.5 * ease.outBack(prog(t, te + 0.5, te + 0.8)) + 0.8 * ease.outBack(prog(t, tf, tf + 0.35));
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.06, 0.55, 0.52], () => { flat(g, ['#fff6cc', '#ffd890', '#ffa878']); floorAt(g, 950, '#d4956a');
    creature(g, 1330, 970, grow, t, { glow: false, mood: 'hungry', look: [-1, -0.3], squash: squash(t, tf) });
    drawToon(g, { x: 320, y: 1000, s: 2.7, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.6, expr: t < tf ? 'nervous' : 'shocked', look: [0.9, 0] });
    // the things you escape into, flying into its mouth
    const mx = 1330, my = 970 - 52 * grow; for (let i = 0; i < 6; i++) { const s0 = te - 0.1 + i * 0.34, p = prog(t, s0, s0 + 0.75); if (p <= 0 || p >= 1) continue; const x = lerp(480, mx, ease.in(p)), y = lerp(520, my, p) - Math.sin(p * Math.PI) * 330, s = 1 - 0.65 * p;
      g.save(); g.translate(x, y); g.rotate(p * 5); g.scale(s, s); if (i % 3 === 0) { box(g, -55, -95, 110, 190, '#1e1c26', 22, 7); box(g, -42, -80, 84, 160, '#bfe6ff', 12, 0); } else if (i % 3 === 1) { box(g, -110, -70, 220, 140, '#4a8af0', 60, 8); text(g, 'LOL', 0, 4, { size: 66, color: '#ffffff' }); } else { box(g, -105, -75, 210, 150, '#e8432e', 28, 8); poly(g, [[-30, -40], [48, 0], [-30, 40]], '#ffffff', 0); } g.restore(); } }); } });

// q: but there's something you still don't understand
reg('q', { draw(g, t, info) { const tu = at(info, 'understand', 1.35);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.12, 0.46, 0.48], () => { flat(g, ['#e8dcff', '#c0b0f4', '#8a80d8']); bigToonFace(g, 720, 590, 300, { cast: HERO, expr: t < tu ? 'thinking' : 'confused', t, look: [0.6, -0.5] });
    for (const [i, x, y, s] of [[0, 1330, 330, 330], [1, 1620, 590, 190], [2, 1220, 700, 140]]) { const k = ease.outBack(prog(t, 0.35 + i * 0.4, 0.65 + i * 0.4)); if (k > 0) text(g, '?', x, y + Math.sin(t * 3 + i) * 14, { size: s * k, color: '#ffffff', stroke: 18, strokeColor: INK }); } }); } });

// r: what exactly are you feeding?
reg('r', { draw(g, t, info) { const tf = at(info, 'feeding', 1.1);
  cam(g, t, info.dur, [1.0, 0.5, 0.5], [1.2, 0.5, 0.46], () => { flat(g, ['#3c3480', '#5a4a9c', '#9a6aa8']); floorAt(g, 960, '#4a3a68');
    // its shadow on the wall is far bigger than it is
    const k = ease.inOut(prog(t, 0.2, info.dur)); g.save(); g.translate(960, 990); g.scale(3.2 + 1.8 * k, 3.2 + 1.8 * k); g.globalAlpha = 0.32; g.fillStyle = '#140c30'; g.beginPath(); g.moveTo(-92, -22); g.bezierCurveTo(-112, -118, -66, -176, 0, -174); g.bezierCurveTo(66, -176, 112, -118, 92, -22); g.fill(); for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * 28, -158); g.quadraticCurveTo(d * 60, -232, d * 96, -224); g.quadraticCurveTo(d * 70, -190, d * 74, -135); g.fill(); } g.restore();
    creature(g, 960, 990, 2.2, t, { glow: false, look: [0, t > tf ? 0 : -0.5] }); });
  const kq = ease.outBack(prog(t, tf, tf + 0.3)); if (kq > 0) { g.save(); g.translate(960, 130); g.scale(kq, kq); text(g, 'feeding what?', 0, 0, { size: 112, color: '#fff6e0', stroke: 16, strokeColor: INK }); g.restore(); } } });
