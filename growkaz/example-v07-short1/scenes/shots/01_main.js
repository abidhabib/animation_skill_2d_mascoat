// V07 Short 1 (9:16): hook -> the creature -> six words (open loop) -> "full video on the channel". No other CTA.
// Punch captions (user reference). Voice = takes from the long video.
import { E, registerShot as reg, ease, prog, clamp, lerp, rr, seg, circle, alpha, text, rng } from '/engine/core.js';
import { drawToon, bigToonFace, HERO } from '/engine/toon2d.js';
import { hook, POP } from '/engine/popups.js';
import { creature } from '/engine/creature.js';
import { INK, box, poly, at, room, bed, hero, heldPhone, chair, knifeVideo, feed, thumbSwipe } from '/engine/v07.js';
import { popIn, card, arm, pencil, phone, drawing } from '/engine/v07b.js';
import { badge, sunburst, YELLOW, YELLOW_HI, YELLOW_LO } from '/engine/thinkle.js';

const crit = (g, x, y, s, t, o = {}) => creature(g, x, y, s, t, { glow: false, ...o });
// ---------- punch captions (user's reference 2026-12-01): uppercase white, thick ink + hard shadow, spoken word on a tilted red-orange block ----------
function punch(g, gt) {
  const ws = E.words; let i = -1; for (let k = ws.length - 1; k >= 0; k--) if (gt >= ws[k].start - 0.04) { if (gt <= ws[k].end + 0.35) i = k; break; } if (i < 0) return;
  const ends = (k) => /[.?!,]$/.test(ws[k].word); let st = 0, grp = [];
  for (let k = 0; k <= i;) { st = k; grp = []; let chars = 0; while (k < ws.length) { const w = ws[k].word; if (grp.length && (grp.length >= 3 || chars + w.length > 15)) break; grp.push(k); chars += w.length + 1; if (ends(k++)) break; if (ws[k] && ws[k].start - ws[k - 1].end > 0.3) break; } }
  const strs = grp.map((k) => ws[k].word.replace(/[.,]$/, '').toUpperCase()); let size = 96, wd, gap, tot; g.save();
  const lay = () => { g.font = `900 ${size}px "Nunito"`; wd = strs.map((v) => g.measureText(v).width); gap = size * 0.5; tot = wd.reduce((a, b) => a + b, 0) + gap * (strs.length - 1); };
  lay(); if (tot > 900) { size *= 900 / tot; lay(); }
  const born = ease.outBack(prog(gt - ws[st].start, -0.04, 0.16)); g.translate(540, 1425); g.scale(0.86 + 0.14 * born, 0.86 + 0.14 * born);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  let x = -tot / 2; strs.forEach((v, j) => { const k = grp[j], cur = k === i, cx = x + wd[j] / 2; g.save(); g.translate(cx, 0); g.font = `900 ${size}px "Nunito"`;
    if (cur) { const p = ease.outBack(prog(gt, ws[k].start - 0.04, ws[k].start + 0.14)); g.rotate(-0.035); g.scale(0.88 + 0.12 * p, 0.88 + 0.12 * p); const hw = wd[j] / 2 + 24, hh = size * 0.66;
      poly(g, [[-hw + 6, -hh + 12], [hw + 10, -hh + 4], [hw + 4, hh + 8], [-hw + 2, hh + 16]], '#1c1020', 0); poly(g, [[-hw, -hh + 4], [hw + 4, -hh - 4], [hw - 2, hh], [-hw - 4, hh + 8]], '#ff4f22', 7);
      g.lineWidth = size * 0.1; g.strokeStyle = '#1c1020'; g.strokeText(v, 0, 5); g.fillStyle = '#ffffff'; g.fillText(v, 0, 5); }
    else { g.lineWidth = size * 0.24; g.strokeStyle = '#1c1020'; g.strokeText(v, 5, 13); g.strokeText(v, 0, 4); g.fillStyle = '#ffffff'; g.fillText(v, 0, 4); }
    g.restore(); x += wd[j] + gap; });
  g.restore();
}
// shot registration: scene + hook on the first seconds + captions
const R = (id, draw, o = {}) => reg(id, { draw(g, t, info) { draw(g, t, info); const gt = info.shot.start + t; if (o.caption !== false) punch(g, gt); if (gt < 3.1) hook(g, gt, ['SOMETHING IS', 'WATCHING YOU'], { keys: ['WATCHING', 'YOU'], colors: ['#ffcf52', '#ff7a52'], out: 2.75, y: 0.15, size: 124 }); } });
// vertical backdrop: soft diagonal wash, slow bands, drifting dots
const PAL = { navy: ['#0b1a44', '#173a74', '#2a76b8'], plum: ['#2a0c4c', '#6a2088', '#c8468c'], teal: ['#05323e', '#0b6c74', '#22b290'], sunset: ['#2a1660', '#a8307c', '#ff7a3c', '#ffd25a'], indigo: ['#12164e', '#2e2c94', '#7442b0'], crimson: ['#340c34', '#97204c', '#f2663c'] };
function back(g, t, name) { const c = PAL[name]; const gr = g.createLinearGradient(0, 0, 300, 1920); c.forEach((v, i) => gr.addColorStop(i / (c.length - 1), v)); g.fillStyle = gr; g.fillRect(-1080, -1920, 3240, 5760);
  for (let i = -1; i < 8; i++) { const y = i * 330 + (t * 30) % 330; g.fillStyle = 'rgba(255,255,255,.045)'; g.beginPath(); g.moveTo(-50, y); g.lineTo(1130, y - 420); g.lineTo(1130, y - 270); g.lineTo(-50, y + 150); g.closePath(); g.fill(); }
  const r = rng(21); for (let i = 0; i < 30; i++) { const x = r() * 1080, s = 4 + r() * 10, y = ((r() * 1920 - t * (24 + r() * 40)) % 1920 + 1920) % 1920; circle(g, x + Math.sin(t + i) * 18, y, s, alpha('#ffffff', 0.1 + r() * 0.16)); } }
// a window into the 16:9 room: world point (fx, fy) sits at screen (540, cy), scaled by k
const view = (g, k, fx, fy, cy, fn) => { g.save(); g.translate(540, cy); g.scale(k, k); g.translate(-fx, -fy); fn(); g.restore(); };
const push = (t, dur, a, b) => lerp(a, b, ease.inOut(clamp(t / dur)));
function nightRoom(g, t, o = {}) { room(g, t, { time: 'night', lamp: true, desk: false }); bed(g, t, { time: 'night' }, () => hero(g, t, o), () => { heldPhone(g, 670, 690, o.phone ?? 1, o.vt); if (o.cs) crit(g, o.cx ?? 1080, o.cy ?? 748, o.cs, t, o.c || {}); }); }
const shake = (g, t, t0, a = 22) => { const q = t - t0; if (q > 0) g.translate(Math.exp(-q * 8) * Math.sin(q * 68) * a, 0); };

// a: a stranger restores a rusty knife (phone fills the frame)
R('knife', (g, t, info) => { back(g, t, 'navy'); const z = push(t, info.dur, 1.0, 1.07); g.save(); g.translate(540, 900); g.scale(z, z);
  box(g, -440, -780, 880, 1660, '#1e1c26', 100, 10); g.save(); rr(g, -408, -745, 816, 1590, 72); g.clip(); g.translate(0, 40); g.fillStyle = '#e4bc84'; g.fillRect(-600, -1000, 1200, 2000); g.rotate(-0.5); g.scale(1.38, 1.38); knifeVideo(g, 830, 1640, t, 0.08 + 0.62 * prog(t, 0, info.dur)); g.restore();
  popIn(g, 0, -400, t, 0.1, () => { box(g, -200, -70, 400, 140, '#fff6e6', 60, 7); text(g, '11:47 PM', 0, 6, { size: 76, color: INK }); }); g.restore(); });
// b: you don't even own one
R('own', (g, t, info) => { back(g, t, 'teal'); const z = push(t, info.dur, 1.0, 1.1); g.save(); g.translate(540, 1000); g.scale(z, z); g.translate(-540, -1000); bigToonFace(g, 540, 1010, 330, { cast: HERO, expr: t < 0.8 ? 'deadpan' : 'confused', t, look: [0.2, -0.5] }); g.restore();
  popIn(g, 850, 420, t, 0.2, () => { circle(g, 0, 0, 190, '#fff6e6'); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.save(); g.scale(0.32, 0.32); knifeVideo(g, 900, 500, 0, 0.1); g.restore(); const k = prog(t, 0.7, 0.95); if (k > 0) for (const d of [-1, 1]) seg(g, [[-130 * d, -130], [-130 * d + 260 * d * k, -130 + 260 * k]], 30, '#e8302a'); }); });
// c: three hours ago you sat down to draw
R('draw', (g, t, info) => { back(g, t, 'sunset'); const z = push(t, info.dur, 1.06, 1.0); g.save(); g.translate(540, 920); g.scale(z, z);
  box(g, -440, -470, 880, 940, '#fffdf6', 30, 10); for (let i = 0; i < 10; i++) seg(g, [[-370 + i * 82, -505], [-370 + i * 82, -440]], 14, INK);
  const tip = drawing(g, 'hand', 0, 40, 2.15, prog(t, 0.05, info.dur - 0.1)); pencil(g, [tip[0] + 240, tip[1] + 260], tip, 34); arm(g, [760, 900], [tip[0] + 232, tip[1] + 250]); g.restore();
  POP.tape(g, 540, 300, t - 0.1, { text: '3 hours ago', s: 1.0 }); });
// d: two hours ago: "one more video"
R('more', (g, t, info) => { back(g, t, 'plum'); const s1 = at(info, 'promised', 1.0), s2 = at(info, 'one', 2.45), s3 = at(info, 'video', 2.85), sw = [s1, s2, s3 + 0.25];
  const z = push(t, info.dur, 1.0, 1.06); g.save(); g.translate(540, 900); g.scale(z, z); box(g, -300, -520, 600, 1060, '#1e1c26', 84, 10); g.save(); rr(g, -274, -492, 548, 1004, 62); g.clip(); feed(g, -274, -492, 548, 1004, t, 0, sw); g.restore(); box(g, -90, -505, 180, 36, '#1e1c26', 18, 0);
  for (const s0 of sw) thumbSwipe(g, 170, 330, t, s0); const n = sw.filter((s) => t >= s).length; if (n) popIn(g, 300, -430, t, sw[n - 1], () => { circle(g, 0, 0, 105, '#ff5a3a'); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); text(g, '+' + n, 0, 6, { size: 110, color: '#ffffff' }); }); g.restore();
  POP.tape(g, 540, 270, t - 0.1, { text: '2 hours ago', s: 1.0 }); });
// e: but tonight, something is different (pull back from the phone)
R('tonight', (g, t, info) => { const p = ease.inOut(prog(t, 0, info.dur)), k = Math.exp(lerp(Math.log(7), Math.log(1.28), p)), u = clamp((1 / k - 1 / 7) / (1 / 1.28 - 1 / 7)); view(g, k, lerp(670, 805, u), lerp(690, 620, u), 960, () => nightRoom(g, t, { vt: t, expr: 'tired' })); });
// f: a small red creature at the end of your bed
R('creature', (g, t, info) => { const ts = at(info, 'small', 0.4), tb = at(info, 'creature', 0.95);
  view(g, push(t, info.dur, 1.25, 1.31), push(t, info.dur, 790, 805), push(t, info.dur, 620, 645), 960, () => { const k = ease.outBack(prog(t, ts, ts + 0.45)); nightRoom(g, t, { expr: t < tb ? 'tired' : 'shocked', look: [1, 0], cs: k > 0 ? 1.1 * k : 0, cx: 1070, c: { look: [t < 2.4 ? 0 : -1, 0], squash: Math.exp(-Math.max(0, t - tb) * 6) * Math.sin(Math.max(0, t - tb) * 24) * 0.1 } }); }); });
// g: it's looking at you
R('looking', (g, t, info) => { back(g, t, 'indigo'); const z = push(t, info.dur, 1.0, 1.18); g.save(); g.translate(540, 940); g.scale(z, z); crit(g, 0, 430, 4.4, t, { look: [0, 0] }); g.restore(); });
// h: swipe: it gets bigger. again: bigger
R('swipe', (g, t, info) => { const s1 = at(info, 'swipe', 0.1), g1 = at(info, 'gets', 1.6), s2 = info.dur - 0.35; back(g, t, 'indigo');
  let s = 1.7; if (t > g1) s = lerp(1.7, 3.4, ease.outBack(prog(t, g1, g1 + 0.4))); g.save(); shake(g, t, g1); crit(g, 690, 1130, s, t, { look: [-0.8, 0.4], mood: s > 2.5 ? 'hungry' : 'watch' });
  g.save(); g.translate(330, 1010); g.rotate(-0.1); box(g, -230, -390, 460, 790, '#1e1c26', 66, 10); g.save(); rr(g, -208, -368, 416, 746, 48); g.clip(); feed(g, -208, -368, 416, 746, t, 0, [s1, g1 - 0.25]); g.restore(); g.restore(); thumbSwipe(g, 430, 1250, t, s1); thumbSwipe(g, 430, 1250, t, g1 - 0.25); g.restore(); });
// i: you turn off your phone. it stops.
R('stops', (g, t, info) => { const toff = at(info, 'off', 0.4), tst = at(info, 'stops', 1.35), dark = ease.out(prog(t, toff, toff + 0.25));
  view(g, push(t, info.dur, 1.2, 1.26), 790, 640, 960, () => nightRoom(g, Math.min(t, tst), { expr: t < tst ? 'worried' : 'surprised', look: [1, -0.1], phone: 1 - dark, cs: 1.9, cx: 985, cy: 850, c: { frozen: t >= tst, look: [-0.9, -0.1] } }));
  if (dark > 0) { g.fillStyle = alpha('#0c1446', 0.28 * dark); g.fillRect(0, 0, 1080, 1920); } });
// j: art school applications close Friday, 11:59 PM
R('art', (g, t, info) => { back(g, t, 'crimson'); const tf = at(info, 'friday', 1.55), te = at(info, 'eleven', 2.05);
  popIn(g, 540, 850, t, 0.05, () => { g.rotate(-0.015); box(g, -440, -520, 880, 1040, '#fffdf8', 56, 10); box(g, -440, -520, 880, 300, '#3a48a8', 56, 10); text(g, 'ART SCHOOL', 0, -420, { size: 112, color: '#ffffff' }); text(g, 'applications close', 0, -300, { size: 62, color: '#cfd8ff' });
    popIn(g, 0, 30, t, tf, () => text(g, 'FRIDAY', 0, 0, { size: 215, color: '#e8432e' })); popIn(g, 0, 300, t, te, () => { box(g, -330, -100, 660, 200, '#1e1c26', 50, 0); text(g, '11:59 PM', 0, 6, { size: 136, color: '#ffffff' }); }); }); });
// k: it's Monday, you have exactly zero
R('zero', (g, t, info) => { back(g, t, 'navy'); const tz = at(info, 'zero', 1.75);
  popIn(g, 540, 330, t, 0.1, () => { box(g, -230, -120, 460, 240, '#fffdf8', 40, 10); box(g, -230, -120, 460, 90, '#e8643c', 40, 10); text(g, 'TODAY', 0, -72, { size: 54, color: '#ffffff' }); text(g, 'MONDAY', 0, 48, { size: 92, color: INK }); });
  [[250, 640], [540, 640], [830, 640], [395, 920], [685, 920]].forEach(([x, y], i) => popIn(g, x, y, t, 0.2 + i * 0.1, () => { box(g, -120, -120, 240, 240, '#fffdf8', 24, 9); g.setLineDash([20, 16]); g.strokeStyle = '#9aa8c0'; g.lineWidth = 7; rr(g, -88, -88, 176, 176, 14); g.stroke(); g.setLineDash([]); }));
  popIn(g, 540, 1180, t, tz, () => { box(g, -300, -105, 600, 210, '#fffdf8', 60, 10); text(g, '0 / 5', 0, 8, { size: 160, color: '#e8302a' }); }); });
// l: every time you avoid something uncomfortable, you feed it
R('feed', (g, t, info) => { back(g, t, 'sunset'); const ta = at(info, 'avoid', 0.55), tf = at(info, 'feed', 2.3), s = 2.2 + 0.5 * ease.outBack(prog(t, ta + 0.5, ta + 0.8)) + 0.9 * ease.outBack(prog(t, tf, tf + 0.35)); g.save(); shake(g, t, tf);
  crit(g, 700, 1250, s, t, { look: [-1, -0.5], mood: 'hungry' }); drawToon(g, { x: 220, y: 1320, s: 2.5, cast: HERO, action: 'idle', t, facing: 1, yaw: 0.6, expr: t < tf ? 'nervous' : 'shocked', look: [0.9, -0.2] });
  const my = 1250 - 52 * s; for (let i = 0; i < 6; i++) { const s0 = ta - 0.15 + i * 0.36, p = prog(t, s0, s0 + 0.75); if (p <= 0 || p >= 1) continue; g.save(); g.translate(lerp(200, 700, ease.in(p)), lerp(600, my, p) - Math.sin(p * Math.PI) * 360); g.rotate(p * 5); g.scale(1 - 0.62 * p, 1 - 0.62 * p);
    if (i % 3 === 0) phone(g, 0.8); else if (i % 3 === 1) { box(g, -125, -80, 250, 160, '#4a8af0', 70, 8); text(g, 'LOL', 0, 4, { size: 76, color: '#ffffff' }); } else { box(g, -120, -85, 240, 170, '#e8432e', 34, 8); poly(g, [[-34, -45], [54, 0], [-34, 45]], '#ffffff', 0); } g.restore(); } g.restore(); });
// m: for the first time you ask the question you've been avoiding all week
R('ask', (g, t, info) => { back(g, t, 'plum'); const z = push(t, info.dur, 1.0, 1.08); g.save(); g.translate(540, 900); g.scale(z, z); g.translate(-540, -900); crit(g, 600, 990, 3.7, t, { look: [-0.7, 0.9] }); drawToon(g, { x: 240, y: 1340, s: 2.6, cast: HERO, action: 'sit', t, facing: 1, yaw: 0.6, expr: 'determined', look: [0.9, -0.9] }); g.restore(); });
R('what', (g, t, info) => { back(g, t, 'navy'); const z = push(t, info.dur, 1.05, 1.3); g.save(); g.translate(540, 920); g.scale(z, z); crit(g, 0, 440, 4.6, Math.min(t, 0.5), { look: [0, 0], frozen: t > 0.5 }); g.restore(); });
// n: written across the paper are six words (they stay hidden)
R('six', (g, t, info) => { back(g, t, 'indigo'); const k = ease.inOut(prog(t, 0.1, 1.0)); g.save(); g.translate(540, 1220); g.scale(Math.max(0.05, Math.abs(Math.cos(k * Math.PI))), 1); if (k < 0.5) crit(g, 0, 0, 4.4, t, { look: [0, 0] }); else { crit(g, 0, 0, 4.4, t, { frozen: true }); circle(g, -44, -450, 150, '#e8432e'); circle(g, 140, -450, 130, '#e8432e'); circle(g, 0, -230, 140, '#e8432e'); } g.restore();
  popIn(g, 540, 870, t, 0.85, () => { g.rotate(-0.05); const z = 1 + 0.12 * prog(t, 0.9, info.dur); g.scale(z, z); poly(g, [[-350, -210], [-130, -242], [60, -208], [260, -236], [362, -170], [336, -20], [366, 150], [300, 226], [90, 202], [-110, 236], [-340, 204], [-315, 40], [-368, -70]], '#fff4d4', 11);
    for (let i = 0; i < 6; i++) { const x = -180 + (i % 2) * 360, y = -110 + Math.floor(i / 2) * 110, a = prog(t, 1.05 + i * 0.13, 1.2 + i * 0.13); if (a <= 0) continue; const w = [190, 130, 220, 160, 200, 250][i]; rr(g, x - w / 2, y - 34, w * a + 4, 68, 22); g.fillStyle = '#8a1c30'; g.fill(); if (a >= 1) text(g, '?', x, y + 3, { size: 52, color: '#fff4d4' }); } }); });
// o: end card: only "full video on the channel"
R('end', (g, t) => { const gr = g.createRadialGradient(540, 700, 80, 540, 900, 1300); gr.addColorStop(0, YELLOW_HI); gr.addColorStop(1, YELLOW_LO); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920); sunburst(g, 540, 640, 1600, t * 0.12, 0.2);
  popIn(g, 540, 560, t, 0.02, () => badge(g, 0, 0, 235, t, { expr: 'curious' }));
  popIn(g, 540, 950, t, 0.2, () => { text(g, 'FULL VIDEO', 0, 0, { size: 148, color: INK, family: 'Nunito', weight: 900 }); });
  popIn(g, 540, 1105, t, 0.4, () => { box(g, -390, -80, 780, 160, INK, 80, 0); text(g, 'on the channel', 0, 6, { size: 86, color: '#fff6e6', family: 'Nunito', weight: 900 }); });
  popIn(g, 540, 1290, t, 0.65, () => { text(g, 'What If Your Procrastination', 0, -34, { size: 54, color: '#3a2030', family: 'Nunito', weight: 900 }); text(g, 'Became a Monster?', 0, 38, { size: 54, color: '#3a2030', family: 'Nunito', weight: 900 }); });
  crit(g, 540, 1660, 1.05, t, { mood: 'sleep' }); }, { caption: false });
