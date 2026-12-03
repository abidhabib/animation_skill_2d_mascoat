// V09 Clip 9, mixed style (no still photos: every shot has action from first to last frame)
import { P, C, EL, L, mv, wood, cloud, hills, sky } from '/engine/collage2d.js';
import * as D from '/engine/dress2d.js';
import { clamp, lerp, rng, fit, smooth, outC, wAt, photo, cover, reg, LG, R, line, seen, at, shd, soft, dust, label, sweep, CREAM, GOLD, SANS } from '/engine/doc2d.js';
const MK = await photo('market2.jpg'), PI = Math.PI;
const mood = (g, c, hx, hy, hc = 'rgba(255,196,110,.3)') => { g.save(); g.globalAlpha = 0.3; g.globalCompositeOperation = 'multiply'; R(g, 0, 0, 1920, 1080, c); g.restore(); g.save(); g.globalCompositeOperation = 'screen'; soft(g, hx, hy, 900, hc, 'rgba(255,196,110,0)'); g.restore(); };
const plaque = (g, w, h) => { g.save(); shd(g, 34, 16, 0.5); R(g, -w / 2, -h / 2, w, h, LG(g, -w / 2, -h / 2, w / 2, h / 2, '#f0d58a', '#b08a3c', '#e6c677'), 10); g.restore(); R(g, -w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 'rgba(60,38,8,.12)', 6); for (const a of [-1, 1]) for (const b of [-1, 1]) C(g, a * (w / 2 - 26), b * (h / 2 - 26), 7, '#7a5a20'); };
// share paper, engraved look, drawn so it stays crisp at any size
const SH = (g, x, y, w, r = 0, s = '') => at(g, x, y, r, w / 400, () => { g.save(); shd(g, 22, 10, 0.4); R(g, -200, -120, 400, 240, '#efe6cf', 3); g.restore(); g.strokeStyle = '#4a6a58'; g.lineWidth = 5; g.strokeRect(-184, -104, 368, 208); fit(g, 'SHARE', 0, -56, 260, 46, '#2f4a3c'); g.lineWidth = 1.5; g.globalAlpha *= 0.6; for (let i = 0; i < 12; i++) { g.beginPath(); g.ellipse(0, 30, 74, 34, i * PI / 12, 0, 7); g.stroke(); } g.globalAlpha /= 0.6; if (s) fit(g, s, 0, 32, 200, 54, '#2f4a3c'); });

// a. dusk valley: the train keeps running, the bank keeps its gold, only the owner plate turns
reg('a', (g, t, info) => {
  const c = mv(t, info.dur, [-70, 0, 1], [40, 0, 1.05]), w = wAt(info, 'owner', 5.9), f = smooth((t - w + 0.2) / 0.7), rr = wAt(info, 'railroad', 3.6), bk = wAt(info, 'bank', 4.9);
  L(g, c, 0.2, () => { sky(g, '#26365c', '#8a7288', '#eeb27c'); soft(g, 1350, 480, 640, 'rgba(255,205,130,.7)', 'rgba(255,205,130,0)'); for (let i = 0; i < 5; i++) cloud(g, ((i * 460 + t * 26) % 2500) - 280, 120 + (i * 83) % 220, 1.3 + (i % 2) * 0.5, 0.22); hills(g, 560, 60, 420, 1, '#4c4a66'); D.birds(g, t, 0, 260, 1920, 6, '#1b2340'); });
  L(g, c, 0.5, () => { hills(g, 640, 40, 300, 3, '#3c4658'); for (let i = 0; i < 13; i++) { const x = -60 + i * 170, h = 60 + (i * 47) % 90; R(g, x, 660 - h, 90, h + 20, '#2e3648'); for (let q = 0; q < 6; q++) if ((i + q) % 3) R(g, x + 12 + (q % 3) * 26, 676 - h + Math.floor(q / 3) * 30, 12, 16, `rgba(255,214,140,${0.6 + 0.3 * Math.sin(t * 2 + i + q)})`); } });
  L(g, c, 1, () => {
    R(g, -300, 660, 2520, 700, LG(g, 0, 660, 0, 1080, '#4d5a4a', '#232d2a'));
    // bank on the right, gold seen through the doors
    at(g, 1540, 800, 0, 1, () => { EL(g, 0, 8, 290, 26, 'rgba(0,0,0,.4)'); R(g, -260, -330, 520, 330, LG(g, -260, 0, 260, 0, '#a79a82', '#d9ccb0', '#93866f')); P(g, [[-290, -330], [0, -450], [290, -330]], '#c9bb9c'); P(g, [[-220, -340], [0, -428], [220, -340]], '#a89a7e'); fit(g, 'BANK', 0, -364, 170, 46, '#4a3e2a'); R(g, -110, -240, 220, 240, '#2a2018'); const gl = 0.35 + 0.35 * smooth((t - bk) / 0.5); for (let r = 0; r < 4; r++) for (let q = 0; q < 4 - r; q++) R(g, -92 + q * 47 + r * 23, -42 - r * 34, 42, 30, LG(g, 0, -42 - r * 34, 0, -10 - r * 34, '#ffe9a8', '#c08f2a'), 4); soft(g, 0, -110, 300, `rgba(255,205,110,${gl})`, 'rgba(255,205,110,0)'); for (const x of [-230, -150, 150, 230]) { R(g, x - 20, -300, 40, 300, LG(g, x - 20, 0, x + 20, 0, '#b5a88c', '#f0e6cf', '#a3967a')); R(g, x - 27, -312, 54, 16, '#d9ccb0'); } R(g, -290, -14, 580, 22, '#8a7d66'); });
    // rails, train passing the whole shot
    R(g, -300, 866, 2520, 60, '#3a3430'); for (let i = 0; i < 46; i++) R(g, -280 + i * 54, 860, 26, 70, '#54402c', 3); for (const y of [872, 908]) R(g, -300, y, 2520, 8, '#9aa2aa');
    const tx = lerp(-200, 2900, t / 7.4), hl = smooth((t - rr) / 0.5); for (let i = 0; i < 9; i++) { const x = tx - 340 - i * 300; at(g, x, 866 + Math.sin(t * 16 + i) * 1.5, 0, 1, () => { const col = ['#7a3a2e', '#3d5566', '#6a5a36'][i % 3]; g.save(); shd(g, 18, 8, 0.4); R(g, -136, -126, 272, 110, col, 4); g.restore(); for (let q = 0; q < 8; q++) R(g, -126 + q * 32, -120, 4, 98, 'rgba(0,0,0,.22)'); for (const q of [-90, -50, 50, 90]) { C(g, q, -4, 17, '#15171c'); at(g, q, -4, t * 9, 1, () => R(g, -12, -2, 24, 4, '#767d86')); } R(g, 136, -34, 28, 8, '#15171c'); }); }
    at(g, tx, 866, 0, 1, () => { g.save(); shd(g, 24, 10, 0.5); R(g, -190, -150, 380, 134, LG(g, 0, -150, 0, -16, '#c46a2c', '#7d3c16'), 14); R(g, 70, -196, 130, 60, '#c46a2c', 10); g.restore(); R(g, 100, -184, 84, 36, '#ffe3a8', 5); R(g, -190, -70, 380, 12, '#f0d58a'); for (const q of [-140, -90, -40, 40, 90, 140]) C(g, q, -4, 20, '#15171c'); soft(g, 240, -100, 260 + 120 * hl, 'rgba(255,236,180,.75)', 'rgba(255,236,180,0)'); });
  });
  L(g, c, 1.15, () => { // owner sign on posts, turns like a station board
    R(g, 290, 520, 24, 600, '#3a2a1c', 4); R(g, 946, 520, 24, 600, '#3a2a1c', 4); at(g, 630, 470, 0, 1, () => { g.scale(1, Math.max(0.03, Math.abs(Math.cos(f * PI)))); plaque(g, 740, 220); fit(g, 'OWNER', 0, -56, 400, 44, '#5a3e0e'); fit(g, f < 0.5 ? 'Warren Buffett' : 'A foundation', 0, 30, 640, 92, '#33230a'); }); });
  mood(g, 'rgba(40,34,70,.3)', 1350, 420); dust(g, t, 18);
});

// c. selling is the part to watch: a sell lever under a moving spotlight of price tape
reg('c', (g, t, info) => {
  const c = mv(t, info.dur, [40, 0, 1], [-40, 0, 1.12]), w = wAt(info, 'watch', 1.1), pr = smooth((t - 0.1) / 0.9);
  R(g, 0, 0, 1920, 1080, LG(g, 0, 0, 0, 1080, '#221a20', '#3a2420'));
  L(g, c, 0.5, () => { for (let i = 0; i < 5; i++) { const x = 90 + i * 380; R(g, x, 90, 320, 250, '#15191f', 8); line(g, Array.from({ length: 24 }, (_, q) => [x + 20 + q * 12.2, 220 + Math.sin(q * 0.6 + i + t * 3) * 34 + Math.sin(q * 1.7 - t * 2) * 18]), 4, i % 2 ? '#7fae8c' : '#d08a6a'); } });
  L(g, c, 1, () => { wood(g, -300, 820, 2520, 400, '#5a3820', '#22120a', 4); at(g, 960, 800, 0, 1, () => { EL(g, 0, 40, 420, 40, 'rgba(0,0,0,.45)'); g.save(); shd(g, 40, 20, 0.5); R(g, -330, -110, 660, 150, LG(g, -330, 0, 330, 0, '#3a3f48', '#5c636e', '#2e333b'), 18); g.restore(); R(g, -120, -84, 240, 100, '#14171c', 10); fit(g, 'SELL', -220, -34, 170, 62, '#e6c677'); fit(g, 'HOLD', 220, -34, 170, 62, '#8f98a5'); at(g, 0, -30, lerp(0.5, -0.5, pr), 1, () => { R(g, -18, -360, 36, 360, LG(g, -18, 0, 18, 0, '#8a929c', '#e3e8ee', '#79818b'), 10); C(g, 0, -370, 62, '#a83a30'); C(g, -18, -390, 20, 'rgba(255,255,255,.35)'); }); soft(g, -220, -34, 220, `rgba(255,200,100,${0.6 * pr})`, 'rgba(255,200,100,0)'); }); });
  mood(g, 'rgba(60,30,20,.2)', 960 + Math.sin(t * 3) * 200, 360); dust(g, t, 20);
});

// d. foundations can sell shares: live trading floor, tape runs, papers fall, heads in front
reg('d', (g, t, info) => {
  const u = t / info.dur, s = wAt(info, 'sell', 1.6);
  g.save(); g.filter = 'saturate(.9) contrast(1.08) brightness(1.05)'; cover(g, MK, -40, -40, 2000, 1160, 1.25 + 0.16 * u, 0.3 + 0.4 * u, 0.55); g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 16; i++) { const p = Math.max(0, Math.sin(t * 5 + i * 2.3)); soft(g, (i * 331) % 1920, 180 + (i * 127) % 520, 70, `rgba(255,230,160,${0.4 * p})`, 'rgba(255,230,160,0)'); } g.restore();
  const tape = (y, dir, col) => { R(g, -100, y, 2120, 92, 'rgba(10,14,20,.88)'); R(g, -100, y, 2120, 4, GOLD); R(g, -100, y + 88, 2120, 4, GOLD); for (let i = 0; i < 9; i++) { const x = (((i * 330 + dir * t * 260) % 2970) + 2970) % 2970 - 420; P(g, i % 3 ? [[x, y + 60], [x + 16, y + 32], [x + 32, y + 60]] : [[x, y + 32], [x + 32, y + 32], [x + 16, y + 60]], i % 3 ? '#7fc08f' : '#d97a66'); for (let q = 0; q < 5; q++) R(g, x + 54 + q * 34, y + 34, 22, 26 - (q * i) % 3 * 5, col, 3); } };
  tape(70, -1, 'rgba(241,232,212,.75)');
  for (let i = 0; i < 18; i++) { const q = (t * 0.34 + (i * 0.618) % 1) % 1; SH(g, ((i * 0.387) % 1) * 1900 + Math.sin(t * 2 + i) * 60, -120 + q * 1150, 110 + (i % 4) * 40, Math.sin(t * 1.6 + i) * 0.9); }
  seen(g, (t - s + 0.15) / 0.3, () => at(g, 960, 520, 0, lerp(0.8, 1, outC((t - s + 0.15) / 0.4)), () => { plaque(g, 900, 200); fit(g, 'Foundations can sell', 0, 2, 800, 92, '#33230a'); }));
  for (let i = 0; i < 9; i++) { const x = -60 + i * 250 + Math.sin(t * 2.2 + i * 1.7) * 26, y = 1010 + Math.sin(t * 3 + i) * 10; C(g, x, y - 40, 66, '#0b0d12'); R(g, x - 120, y, 240, 240, '#0b0d12', 90); if (i % 3 === 1) line(g, [[x + 70, y + 60], [x + 120, y - 110 + Math.sin(t * 7 + i) * 30]], 44, '#0b0d12'); }
});

// e. every sale needs a buyer: the scale tips level when coins arrive
reg('e', (g, t, info) => {
  const c = mv(t, info.dur, [-30, 0, 1], [40, 0, 1.12]), b = wAt(info, 'buyer', 1.2), k = outC((t - b + 0.45) / 0.6), tilt = -0.16 * (1 - smooth((t - b + 0.15) / 0.45)) + Math.sin(t * 5) * 0.012;
  R(g, 0, 0, 1920, 1080, LG(g, 0, 0, 0, 1080, '#24414a', '#3a5a5c')); L(g, c, 0.5, () => { D.cityWindow(g, t, 200, 80, 420, 400, '#34507a', '#e0a878'); D.curtains(g, 200, 80, 420, 400, '#4a2c34', '#74444e'); D.shelf(g, t, 1330, 70, 460, 3, 7, 170, '#4a3424'); D.clock(g, t, 960, 160, 84); });
  L(g, c, 1, () => { wood(g, -300, 900, 2520, 400, '#5f3d24', '#22120a', 4); EL(g, 960, 912, 300, 30, 'rgba(0,0,0,.45)'); R(g, 780, 876, 360, 40, '#b08a3c', 12); R(g, 944, 330, 32, 560, LG(g, 944, 0, 976, 0, '#8d6a24', '#f0d58a', '#8d6a24')); C(g, 960, 330, 34, '#e0b860'); at(g, 960, 330, tilt, 1, () => R(g, -520, -13, 1040, 26, LG(g, 0, -13, 0, 13, '#f0d58a', '#8d6a24'), 13)); for (const s of [-1, 1]) { const x = 960 + s * 500 * Math.cos(tilt), y = 330 + s * 500 * Math.sin(tilt); line(g, [[x, y], [x - 150, y + 260]], 4, '#e0b860'); line(g, [[x, y], [x + 150, y + 260]], 4, '#e0b860'); if (s < 0) SH(g, x, y + 170, 270, Math.sin(t * 3) * 0.03); else for (let i = 0; i < 10; i++) { const d = clamp((t - b + 0.5 - i * 0.035) / 0.3); if (d > 0) { const cx = x - 90 + (i % 5) * 45, cy = y + 236 - Math.floor(i / 5) * 26; EL(g, cx, lerp(cy - 700, cy, d * d), 30, 14, '#8d6a24'); EL(g, cx, lerp(cy - 700, cy, d * d) - 8, 30, 14, '#ffdf8a'); } } g.fillStyle = LG(g, x - 170, 0, x + 170, 0, '#8d6a24', '#f0d58a', '#8d6a24'); g.beginPath(); g.ellipse(x, y + 262, 170, 44, 0, 0, PI); g.fill(); } seen(g, (t - b + 0.1) / 0.25, () => fit(g, 'buyer', 1460, 820, 300, 80, '#ffe9b8')); seen(g, (t - 0.1) / 0.25, () => fit(g, 'seller', 460, 820, 300, 80, '#ffe9b8')); });
  mood(g, 'rgba(34,40,60,.25)', 960, 300); dust(g, t, 20);
});

// f. over years or all at once: two stone basins under the same dam
reg('f', (g, t, info) => {
  const c = mv(t, info.dur, [-25, 0, 1], [25, 0, 1.0]), al = wAt(info, 'once', 3.2) - 0.55, fl = smooth((t - al) / 0.35), l1 = clamp(t / info.dur) * 0.5, l2 = clamp((t - al) / 0.6);
  L(g, c, 0.2, () => { sky(g, '#3c5678', '#a89aa0', '#f0c490'); for (let i = 0; i < 4; i++) cloud(g, ((i * 560 + t * 24) % 2500) - 280, 110 + (i * 61) % 130, 1.4, 0.3); hills(g, 340, 70, 380, 2, '#4f5a6c'); D.birds(g, t, 0, 180, 1920, 5, '#22304a'); });
  L(g, c, 0.8, () => { R(g, -300, 250, 2520, 60, '#3f7288'); for (let i = 0; i < 14; i++) R(g, ((i * 190 + t * 30) % 2500) - 280, 262 + (i % 3) * 14, 90, 3, 'rgba(255,255,255,.35)'); R(g, -300, 300, 2520, 420, LG(g, 0, 300, 0, 720, '#b5aa98', '#7f766a')); for (let y = 0; y < 6; y++) for (let x = 0; x < 16; x++) R(g, -260 + x * 160 + (y % 2) * 80, 310 + y * 68, 154, 3, 'rgba(0,0,0,.14)'); for (let i = 0; i < 9; i++) R(g, -120 + i * 260, 270, 40, 44, '#8f8576'); });
  L(g, c, 1, () => {
    const basin = (x, lv, over) => { R(g, x - 370, 700, 740, 330, '#4a443e', 10); g.save(); g.beginPath(); g.rect(x - 340, 720, 680, 290); g.clip(); const y = 1010 - 280 * lv; g.fillStyle = LG(g, 0, y, 0, 1010, '#7db4c9', '#2f6079'); g.beginPath(); g.moveTo(x - 340, 1020); for (let q = -340; q <= 340; q += 20) g.lineTo(x + q, y + Math.sin(q / 50 + t * 4) * (4 + over * 18)); g.lineTo(x + 340, 1020); g.fill(); g.restore(); for (let q = 0; q < 8; q++) { R(g, x - 370 + q * 93, 690, 88, 34, q % 2 ? '#a59a88' : '#b5aa98', 4); } };
    basin(500, l1, 0.15); basin(1420, l2, fl);
    const gate = (x, w, on) => { R(g, x - 110, 440, 220, 190, '#2c2a2c', 10); R(g, x - 90, 450 - on * 150, 180, 170, LG(g, x - 90, 0, x + 90, 0, '#59616b', '#8a939e', '#4c545e'), 6); if (w > 2) { g.fillStyle = LG(g, 0, 500, 0, 900, 'rgba(160,215,232,.95)', 'rgba(90,160,190,.8)'); g.beginPath(); g.moveTo(x - w, 600); g.quadraticCurveTo(x - w * 1.2, 800, x - w * 1.5, 1000); g.lineTo(x + w * 1.5, 1000); g.quadraticCurveTo(x + w * 1.2, 800, x + w, 600); g.fill(); for (let i = 0; i < 12; i++) { const q = (t * 1.8 + i / 12) % 1; R(g, x + Math.sin(i * 5) * w, 610 + q * 340, 4, 60, 'rgba(255,255,255,.5)', 2); } } };
    g.save(); g.beginPath(); g.rect(-400, 0, 2800, 1012); g.clip(); gate(500, 12, 0.16); gate(1420, 92 * fl, fl); g.restore();
    if (l2 > 0.9) for (const s of [-1, 1]) for (let i = 0; i < 16; i++) { const q = (t * 1.6 + i / 16) % 1; C(g, 1420 + s * (350 + q * 110), 700 - Math.sin(q * PI) * 110 + q * 340, 10 + (i % 4) * 5, `rgba(170,220,235,${0.8 * (1 - q)})`); }
    seen(g, (t - 0.3) / 0.3, () => { at(g, 500, 385, 0, 1, () => { plaque(g, 420, 100); fit(g, 'over years', 0, 2, 360, 60, '#33230a'); }); }); seen(g, (t - al + 0.2) / 0.3, () => { at(g, 1420, 385, 0, 1, () => { plaque(g, 420, 100); fit(g, 'all at once', 0, 2, 360, 60, '#33230a'); }); });
  });
  mood(g, 'rgba(40,44,70,.2)', 1300, 200); dust(g, t, 14);
});

// g. control is the quieter story: pieces part, the gold king slides forward
reg('g', (g, t, info) => {
  const c = mv(t, info.dur, [-40, 0, 1], [40, 0, 1.12]), k = smooth(t / 1.6);
  R(g, 0, 0, 1920, 1080, LG(g, 0, 0, 0, 620, '#1c2436', '#35304a')); L(g, c, 0.5, () => { D.shelf(g, t, 30, 60, 420, 3, 3, 170, '#3a2a1e'); D.shelf(g, t, 1470, 60, 420, 3, 8, 170, '#3a2a1e'); D.fireplace(g, t, 960, 620, 1); });
  const pc = (x, y, s, col, king) => at(g, x, y, 0, s, () => { EL(g, 0, 4, 90, 18, 'rgba(0,0,0,.45)'); const f = LG(g, -80, 0, 80, 0, ...col); R(g, -80, -30, 160, 34, f, 12); P(g, [[-62, -30], [62, -30], [26, -190], [-26, -190]], f); if (king) { R(g, -46, -216, 92, 30, f, 10); P(g, [[-30, -210], [30, -210], [52, -320], [-52, -320]], f); R(g, -9, -400, 18, 84, f, 4); R(g, -30, -378, 60, 18, f, 4); } else { R(g, -40, -206, 80, 22, f, 8); C(g, 0, -244, 48, f); } });
  L(g, c, 1, () => { for (let r = 0; r < 5; r++) { const y0 = 620 + r * r * 24 + r * 24, y1 = 620 + (r + 1) * (r + 1) * 24 + (r + 1) * 24, w0 = 760 + r * 150, w1 = 760 + (r + 1) * 150; for (let q = 0; q < 10; q++) { const a = (q - 5) / 5, b = (q - 4) / 5; P(g, [[960 + a * w0, y0], [960 + b * w0, y0], [960 + b * w1, y1], [960 + a * w1, y1]], (q + r) % 2 ? '#5a3c26' : '#d9c49a'); } } const dk = ['#15171d', '#4a4f5c', '#15171d']; for (const s of [-1, 1]) { pc(960 + s * (250 + k * 120), 740, 0.6, dk); pc(960 + s * (500 + k * 90), 730, 0.6, dk); } soft(g, 960, lerp(620, 780, k), 560, 'rgba(255,205,110,.5)', 'rgba(255,205,110,0)'); pc(960, lerp(730, 960, k), lerp(0.85, 1.45, k), ['#8d6a24', '#ffe9a8', '#b58a30'], 1); for (const s of [-1, 1]) pc(960 + s * (470 + k * 160), 950, 1.0, dk); });
  mood(g, 'rgba(30,24,50,.3)', 960, 420); dust(g, t, 26);
});

// h. thirty of one hundred votes light up, one after another
reg('h', (g, t, info) => {
  const c = mv(t, info.dur, [-30, 0, 1], [30, 0, 1.04]), th = wAt(info, 'thirty', 2.6), n = clamp((t - 0.3) / (th + 0.2)) * 30;
  R(g, 0, 0, 1920, 1080, LG(g, 0, 0, 0, 1080, '#1a2233', '#2b2230')); L(g, c, 0.4, () => { for (let i = 0; i < 9; i++) { const x = -40 + i * 250; R(g, x, 40, 120, 420, 'rgba(255,220,170,.05)', 60); D.sconce(g, t, x + 60, 260); } R(g, 420, 30, 1080, 250, '#10151f', 12); R(g, 436, 46, 1048, 218, LG(g, 0, 46, 0, 264, '#24324a', '#182236'), 8); line(g, Array.from({ length: 60 }, (_, i) => [460 + i * 17, 150 + Math.sin(i * 0.4 + t * 2) * 12]), 2, 'rgba(255,255,255,.12)'); });
  seen(g, 1, () => { const v = Math.floor(n + 0.001); L(g, c, 0.4, () => { if (v > 0) fit(g, v >= 30 ? 'about 30% of the votes' : v + ' of 100', 960, 152, 900, 110, '#ffe1a0'); }); });
  L(g, c, 1, () => { for (let r = 0; r < 5; r++) for (let q = 0; q < 20; q++) { const y = 420 + r * 124, sp = 74 + r * 4, x = 960 + (q - 9.5) * sp, s = 0.62 + r * 0.1, id = (q % 20) * 5 + r, k = clamp(n - (q * 5 + r)), bob = Math.sin(t * 3 + id) * 1.5; at(g, x, y + bob, 0, s * (1 + 0.12 * Math.sin(k * PI)), () => { g.save(); if (k > 0) { g.shadowColor = 'rgba(255,200,100,.8)'; g.shadowBlur = 24 * k; } R(g, -38, -64, 76, 92, k > 0 ? LG(g, 0, -64, 0, 28, '#ffe9a8', '#b5842a') : LG(g, 0, -64, 0, 28, '#5c4550', '#392a34'), 16); R(g, -46, 14, 92, 34, k > 0 ? '#d9a84a' : '#45323c', 10); g.restore(); if (k > 0.3) { at(g, 0, -60 - 40 * k, 0, 0.9, () => { R(g, -22, -30, 44, 34, '#fff6df', 3); line(g, [[-10, -14], [-3, -6], [12, -22]], 5, '#4a7a58'); }); } }); } });
  mood(g, 'rgba(30,24,40,.2)', 560, 560); dust(g, t, 24);
});

// i. that block breaks apart
reg('i', (g, t, info) => {
  const c = mv(t, info.dur, [30, 0, 1.02], [-30, 0, 1.06]), b = wAt(info, 'breaks', 1.5), k = outC((t - b) / 1.1), sh = t > b - 0.5 && t < b ? Math.sin(t * 70) * 5 : 0, r = rng(9);
  L(g, c, 0.9, () => D.deskTop(g, t, { wood: ['#33261f', '#120b06'], mug: [180, 220], calc: 0, glasses: [1740, 900, -0.3], papers: [110, 880], pen: [1760, 200, 1.1], coins: 0 }));
  L(g, c, 1, () => { soft(g, 960, 520, 760, `rgba(255,205,110,${0.28 + 0.2 * k})`, 'rgba(255,205,110,0)'); for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) { const a = (x - 2.5), d = (y - 2), m = 0.4 + r() * 0.8, rot = (r() - 0.5) * 0.9 * k, px = 960 + a * 150 * (1 + k * 0.62 * m) + sh + a * t * 4 * k, py = 540 + d * 112 * (1 + k * 0.4 * m) + sh * 0.5 + Math.sin(t * 2 + x + y) * 6 * k; at(g, px, py, rot, 1 - 0.2 * k, () => { g.save(); shd(g, 22, 14, 0.5); R(g, -75, -56, 150, 112, LG(g, -75, -56, 75, 56, '#ffe9a8', '#c9932a', '#8d6a24'), 5); g.restore(); R(g, -62, -44, 124, 88, 'rgba(255,255,255,.1)', 4); seen(g, (k - 0.3) / 0.4, () => fit(g, '1%', 0, 2, 100, 50, '#5a3e0e')); }); } seen(g, 1 - smooth((t - b + 0.35) / 0.3), () => fit(g, '30%', 960, 545, 600, 250, '#5a3e0e')); for (let i = 0; i < 40; i++) { const q = clamp((t - b) / 1.2) * (0.5 + r() * 0.5), a = r() * 6.28; if (q > 0 && q < 1) R(g, 960 + Math.cos(a) * q * 900, 540 + Math.sin(a) * q * 520, 9, 6, `rgba(255,220,130,${1 - q})`, 2); } });
  mood(g, 'rgba(44,32,44,.2)', 960, 300); dust(g, t, 18);
});

// j. the boardroom: Abel's chair at the desk, Howard's at the head
reg('j', (g, t, info) => {
  const c = mv(t, info.dur, [-40, 0, 1], [40, 0, 1.05]), ab = wAt(info, 'abel', 0.3), hw = wAt(info, 'howard', 2.3), A = outC((t - ab + 0.1) / 0.5), H = outC((t - hw + 0.1) / 0.5);
  L(g, c, 0.25, () => { sky(g, '#1f3358', '#7d7290', '#f0b07c'); soft(g, 1200, 560, 600, 'rgba(255,205,130,.6)', 'rgba(255,205,130,0)'); for (let i = 0; i < 4; i++) cloud(g, ((i * 520 + t * 44) % 2500) - 280, 130 + (i * 71) % 160, 1.3, 0.28); const r = rng(6); for (let i = 0; i < 26; i++) { const h = 120 + r() * 320, x = -60 + i * 80; R(g, x, 760 - h, 68, h + 200, i % 2 ? '#2c3a56' : '#37456a'); for (let q = 0; q < h / 34; q++) for (let z = 0; z < 3; z++) if (r() < 0.45) R(g, x + 9 + z * 19, 776 - h + q * 34, 9, 13, `rgba(255,214,140,${0.55 + 0.35 * Math.sin(t * 1.4 + i + q)})`); } D.birds(g, t, 0, 260, 1920, 5, '#1a2338'); });
  L(g, c, 0.6, () => { R(g, -300, -300, 2520, 340, '#2a1d16'); R(g, -300, 720, 2520, 600, '#2a1d16'); for (let i = 0; i < 6; i++) R(g, -140 + i * 430, 0, 46, 760, '#3a281c'); });
  L(g, c, 1, () => { const chair = (x, y, s, k, sw) => at(g, x, y, 0, s, () => { g.save(); g.scale(1 - 0.5 * Math.abs(sw), 1); shd(g, 34, 16, 0.5); R(g, -110, -320, 220, 330, LG(g, -110, 0, 110, 0, '#3a1f18', k > 0 ? '#a0603a' : '#5f3626', '#2c1610'), 44); g.restore(); if (k > 0) soft(g, 0, -190, 320, `rgba(255,205,110,${0.55 * k})`, 'rgba(255,205,110,0)'); });
    for (let i = 0; i < 6; i++) chair(160 + i * 320, 770, 0.62, 0, 0); chair(540, 840, 1.15, A, (1 - A) * Math.sin(t * 3 + 1)); chair(1380, 840, 1.15, H, (1 - H) * Math.sin(t * 2 + 2));
    P(g, [[120, 800], [1800, 800], [2150, 1120], [-230, 1120]], LG(g, 0, 800, 0, 1100, '#7d4a2a', '#3c2010')); P(g, [[120, 800], [1800, 800], [1830, 826], [90, 826]], 'rgba(255,220,160,.35)'); { const sx = 300 + t * 320; g.save(); g.globalAlpha = 0.18; P(g, [[sx, 826], [sx + 180, 826], [sx + 60, 1090], [sx - 180, 1090]], '#ffe9b8'); g.restore(); }
    for (let i = 0; i < 4; i++) { const x = 700 + i * 180; at(g, x, 900, 0, 1, () => { P(g, [[-60, -20], [50, -20], [70, 40], [-80, 40]], '#efe6cf'); for (let q = 0; q < 3; q++) R(g, -50, -8 + q * 14, 86, 3, 'rgba(60,70,90,.4)'); }); }
    for (const [x, k, a, b] of [[540, A, 'Greg Abel', 'runs the company'], [1380, H, 'Howard Buffett', 'chairs the board']]) if (k > 0) at(g, x, lerp(400, 905, k), 0, 1, () => { plaque(g, 600, 170); fit(g, a, 0, -26, 520, 72, '#33230a'); fit(g, b, 0, 42, 480, 42, '#5a3e0e', { font: SANS, weight: 400 }); });
  });
  mood(g, 'rgba(40,34,60,.25)', 1200, 400); dust(g, t, 20);
});

// k. who will vote those shares: the ballot box waits, the name card keeps changing and stays blank
reg('k', (g, t, info) => {
  const c = mv(t, info.dur, [-60, 0, 1], [50, 0, 1.14]), who = wAt(info, 'who', 0.3), q0 = wAt(info, 'question', 4.0);
  R(g, 0, 0, 1920, 1080, LG(g, 0, 0, 0, 1080, '#2b2a44', '#463a50')); L(g, c, 0.4, () => { for (let i = 0; i < 5; i++) { const x = 80 + i * 400; D.column(g, x, -60, 800, 100); if (i < 4) { R(g, x + 110, 90, 180, 480, LG(g, 0, 90, 0, 570, '#3c5078', '#d9a07a'), 90); const cx = ((t * 40 + i * 90) % 320) - 80; g.save(); g.beginPath(); g.roundRect(x + 110, 90, 180, 480, 90); g.clip(); cloud(g, x + 110 + cx, 260, 0.6, 0.35); g.restore(); R(g, x + 196, 90, 8, 480, '#2b2a44'); } } });
  L(g, c, 1, () => { wood(g, -300, 830, 2520, 500, '#54351f', '#1e1008', 4); EL(g, 960, 852, 380, 34, 'rgba(0,0,0,.45)'); g.save(); shd(g, 50, 24, 0.5); wood(g, 660, 460, 600, 390, '#8a5a34', '#3a2010', 5); g.restore(); R(g, 640, 430, 640, 50, '#6b4226', 8); R(g, 860, 446, 200, 16, '#150c06', 8); for (const x of [672, 1226]) R(g, x, 480, 22, 370, '#b08a3c'); C(g, 960, 800, 24, '#b08a3c');
    for (let i = 0; i < 9; i++) { const u = clamp((t + 0.2 - i * 0.48) / 0.95); if (u > 0 && u < 1) { g.save(); g.beginPath(); g.rect(-400, -400, 2800, 856); g.clip(); SH(g, lerp(i % 2 ? 2000 : -80, 960, outC(u)), lerp(120 + (i * 70) % 160, 520, u * u * u), lerp(330, 180, u), (1 - u) * (i % 2 ? -0.6 : 0.6)); g.restore(); } }
    seen(g, (t - who + 0.1) / 0.3, () => at(g, 960, 630, 0, 1, () => { g.save(); shd(g, 16, 6, 0.4); R(g, -240, -110, 480, 210, '#f1e8d4', 6); g.restore(); fit(g, 'VOTED BY', 0, -62, 360, 44, '#6b5a3a'); const s = Math.min(1, (t - who) * 1.4), cur = Math.sin(t * 7) > 0; R(g, -190, 58, 380 * s, 5, '#2c2010'); if (t < q0 - 0.1) { if (cur) R(g, -186, -16, 6, 62, '#2c2010'); } else at(g, 0, 16, 0, outC((t - q0 + 0.1) / 0.3), () => fit(g, '?', 0, 4, 120, 120, '#8f2f2a')); }));
  });
  mood(g, 'rgba(40,30,60,.25)', 960, 380); dust(g, t, 24);
});
