// Shared art for V09 "Where Does His $157 Billion Go?" (Ordinary Mind). Warm paper + deep navy + ONE gold, daylight.
// User 2026-12-02: little text, many supporting objects.
import { E, registerShot as reg, ease, prog, clamp, lerp, rr, seg, circle, alpha, text, rng } from '/engine/core.js';
import { drawToon, OM_HERO, SHOPPER, KID, MOM, DAD, STRANGER } from '/engine/toon2d.js';
export { E, reg, ease, prog, clamp, lerp, rr, seg, circle, alpha, text, rng, drawToon, OM_HERO, SHOPPER, KID, MOM, DAD, STRANGER };

export const NAVY = '#14213d', INK = '#101522', GOLD = '#e0a526', GOLD2 = '#f6c75a', GOLD3 = '#b57d12', PAPER = '#f3ead8', PAPER2 = '#e4d6ba', RED = '#a2453a', LEAF = '#6fa05f', CREAM = '#fffaf0', SKY = '#c6e3ef';
export const SERIF = 'Georgia', SANS = 'Segoe UI';
export const out = (k) => 1 - Math.pow(1 - clamp(k), 3);
export const io = (k) => ease.inOut(clamp(k));
export const pop = (t, a, d = 0.35) => { const k = clamp((t - a) / d); return k <= 0 ? 0 : 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2); };
export const at = (info, word, dflt, n = 0) => { const w = E.words.filter((w) => w.start >= info.shot.start - 0.15 && w.word.toLowerCase().replace(/[^a-z]/g, '') === word)[n]; return w ? w.start - info.shot.start : dflt; };
export const box = (g, x, y, w, h, fill, r = 14, lw = 5) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
export const T = (g, s, x, y, size, color = INK, font = SERIF, o = {}) => text(g, s, x, y, { size, color, font, weight: 700, ...o });
export const shadow = (g, x, y, rx, ry = rx * 0.14) => { g.save(); g.fillStyle = 'rgba(16,21,34,.18)'; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill(); g.restore(); };
export const poly = (g, pts, fill, lw = 6) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); } };
export const at2 = (g, x, y, s, fn) => { if (s <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); fn(); g.restore(); };
export function cam(g, t, dur, z0, z1, dx = 0, dy = 0) { const k = io(t / dur); const z = lerp(z0, z1, k); g.translate(960 + dx * (k - 0.5), 540 + dy * (k - 0.5)); g.scale(z, z); g.translate(-960, -540); }
// ---------- places ----------
export function room(g, wall = PAPER, panel = PAPER2, floor = '#b98d62', fy = 860) {
  g.fillStyle = wall; g.fillRect(-960, -540, 3840, 2160);
  for (let x = -900; x < 2900; x += 330) { g.strokeStyle = panel; g.lineWidth = 8; rr(g, x, 90, 250, fy - 210, 10); g.stroke(); }
  g.fillStyle = floor; g.fillRect(-960, fy, 3840, 1200); g.fillStyle = 'rgba(16,21,34,.10)'; g.fillRect(-960, fy, 3840, 18);
  for (let x = -900; x < 2900; x += 210) seg(g, [[x, fy + 20], [x - (960 - x) * 0.45, 1180]], 3, 'rgba(16,21,34,.14)');
}
export const navyRoom = (g, fy = 880) => room(g, '#1d3054', '#29406b', '#8c6a4a', fy);
export const birds = (g, t, y) => { for (let i = 0; i < 3; i++) { const x = ((t * 90 + i * 130) % 2300) - 150, f = Math.sin(t * 8 + i) * 12; seg(g, [[x - 22, y + i * 34 - f], [x, y + i * 34], [x + 22, y + i * 34 - f]], 6, NAVY); } };
export function sky(g, t = 0, ground = 850, gc = '#8fae74', path = true) { g.fillStyle = SKY; g.fillRect(-960, -540, 3840, 2160); for (const [x, y, s] of [[260, 150, 1], [1000, 90, 0.8], [1650, 190, 1.2]]) for (const [a, b, r] of [[0, 0, 55], [65, -22, 70], [140, 6, 50]]) circle(g, x + a * s + t * 9, y + b * s, r * s, '#f7fbfd'); g.fillStyle = gc; g.fillRect(-960, ground, 3840, 1200); if (path) { g.fillStyle = '#cbb694'; g.fillRect(-960, ground + 95, 3840, 90); } birds(g, t, 90); }
export function table(g, g_x = 0) { g.fillStyle = '#7a4f33'; g.fillRect(-960, -540, 3840, 2160); for (let y = -100; y < 1300; y += 120) seg(g, [[-960, y], [2880, y + 30]], 4, 'rgba(40,20,10,.25)'); }
export function skyline(g, base = 850) { for (let i = 0; i < 17; i++) { const h = 110 + (i * 67) % 190; box(g, -60 + i * 125, base - h, 100, h, '#a9c3d3', 4, 0); for (let w = 0; w < Math.floor(h / 55); w++) box(g, -35 + i * 125, base - h + 20 + w * 52, 50, 20, '#d6e8f1', 3, 0); } }
// ---------- objects ----------
export function block(g, x, y, w = 170, h = 56, tint = 0) {
  const c = [GOLD, '#d89a1c', '#e9b33a'][Math.abs(tint) % 3];
  poly(g, [[x, y], [x + 26, y - 18], [x + w + 26, y - 18], [x + w, y]], GOLD2, 3); poly(g, [[x + w, y], [x + w + 26, y - 18], [x + w + 26, y + h - 18], [x + w, y + h]], GOLD3, 3);
  box(g, x, y, w, h, c, 3, 3); g.strokeStyle = 'rgba(16,21,34,.45)'; g.lineWidth = 2; g.strokeRect(x + 12, y + 10, w - 24, h - 20); T(g, 'BRK', x + w / 2, y + h / 2 + 1, Math.min(24, h * 0.45), INK);
}
export const stack = (g, x, base, n, w = 170) => { shadow(g, x, base + 6, w * 0.8); for (let i = 0; i < n; i++) block(g, x - w / 2, base - (i + 1) * 58, w, 56, i); };
export const coin = (g, x, y, r = 44) => { g.fillStyle = GOLD; g.beginPath(); g.ellipse(x, y, r, r * 0.3, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); };
export function chair(g, x, y, s, col = NAVY) { g.save(); g.translate(x, y); g.scale(s, s); shadow(g, 0, 4, 150); for (const [a, b] of [[-95, -92], [95, 92]]) { seg(g, [[a, -150], [b, 0]], 22, INK); seg(g, [[a, -150], [b, 0]], 13, '#7a4a2c'); } box(g, -112, -390, 224, 215, '#8c5632', 30, 6); box(g, -82, -362, 164, 150, col, 20, 4); box(g, -130, -180, 260, 52, '#a2683c', 16, 6); g.restore(); }
export function label(g, x, y, k, str, w = 280, size = 40, bg = NAVY, fg = PAPER) { if (k <= 0) return; at2(g, x, y, k, () => { box(g, -w / 2, -40, w, 80, bg, 10, 0); T(g, str, 0, 3, size, fg, SANS); }); }
export function tag(g, x, y, k, str, w = 440, size = 76) { if (k <= 0) return; at2(g, x, y, k, () => { g.rotate(-0.04); box(g, -w / 2, -65, w, 130, GOLD, 14, 7); circle(g, -w / 2 + 34, 0, 14, PAPER); T(g, str, 20, 4, size, INK); }); }
export const illus = () => {};   // user 2026-12-02: no "illustrative" word on visuals (say it in the description)
export function calendar(g, x, y, s, month, day, year) { at2(g, x, y, s, () => { box(g, -234, -232, 500, 520, 'rgba(16,21,34,.18)', 30, 0); box(g, -250, -250, 500, 520, CREAM, 28, 7); box(g, -250, -250, 500, 130, NAVY, 28, 7); g.fillStyle = NAVY; g.fillRect(-247, -165, 494, 42); for (const px of [-150, 150]) box(g, px - 16, -292, 32, 78, '#c9ced8', 14, 5); T(g, month, 0, -182, 52, PAPER); T(g, String(day), 0, 20, 200); T(g, String(year), 0, 188, 92, NAVY); }); }
export const tree = (g, x, y, s) => at2(g, x, y, s, () => { shadow(g, 0, 4, 80); box(g, -12, -120, 24, 120, '#7a4a2c', 6, 4); for (const [a, b, r] of [[-40, -150, 55], [40, -155, 52], [0, -205, 62]]) { circle(g, a, b, r + 4, INK); circle(g, a, b, r, LEAF); } });
export const fence = (g, x0, x1, y) => { seg(g, [[x0, y - 45], [x1, y - 45]], 10, PAPER2); for (let x = x0; x < x1; x += 56) box(g, x, y - 90, 24, 90, CREAM, 8, 3); };
export const flowers = (g, x0, n, y, t) => { for (let i = 0; i < n; i++) { const x = x0 + i * 46, sw = Math.sin(t * 2 + i) * 4; seg(g, [[x, y], [x + sw, y - 34]], 5, '#4f7d4a'); circle(g, x + sw, y - 40, 13, i % 2 ? GOLD2 : '#e8776a'); circle(g, x + sw, y - 40, 5, CREAM); } };
export const wheat = (g, x0, x1, y, h, t) => { for (let x = x0; x <= x1; x += 34) { const sw = Math.sin(t * 2.5 + x * 0.05) * 6; seg(g, [[x, y], [x + sw, y - h]], 7, '#b98a1e'); for (let i = 0; i < 3; i++) circle(g, x + sw, y - h - i * 17, 13 - i * 2, GOLD2); } };
export const car = (g, x, y, s, col = NAVY) => at2(g, x, y, s, () => { shadow(g, 0, 6, 150); box(g, -135, -85, 270, 62, col, 24, 5); box(g, -75, -140, 150, 66, col, 26, 5); box(g, -60, -128, 55, 42, SKY, 8, 3); box(g, 8, -128, 55, 42, SKY, 8, 3); for (const wx of [-82, 82]) { circle(g, wx, -22, 32, INK); circle(g, wx, -22, 12, '#c9ced8'); } });
export function house(g, x, y, s) { at2(g, x, y, s, () => { shadow(g, 0, 4, 330); box(g, -260, -330, 520, 330, PAPER, 6, 7); poly(g, [[-305, -320], [0, -540], [305, -320]], RED, 7); box(g, -55, -190, 110, 190, NAVY, 8, 6); circle(g, 32, -95, 9, GOLD); for (const wx of [-215, 100]) { box(g, wx, -260, 115, 110, SKY, 8, 6); seg(g, [[wx + 57, -260], [wx + 57, -150]], 6, INK); seg(g, [[wx, -205], [wx + 115, -205]], 6, INK); } }); }
export function school(g, x, y, s) { at2(g, x, y, s, () => { shadow(g, 0, 4, 190); box(g, -150, -190, 300, 190, RED, 8, 6); poly(g, [[-175, -185], [0, -280], [175, -185]], NAVY); box(g, -35, -105, 70, 105, PAPER, 6, 5); for (const a of [-115, 60]) box(g, a, -150, 55, 55, SKY, 6, 4); circle(g, 0, -218, 24, CREAM); seg(g, [[0, -280], [0, -370]], 8, INK); box(g, 4, -370, 75, 45, GOLD, 4, 4); }); }
export function hospital(g, x, y, s) { at2(g, x, y, s, () => { shadow(g, 0, 4, 180); box(g, -145, -240, 290, 240, CREAM, 8, 6); box(g, -55, -305, 110, 90, CREAM, 8, 6); box(g, -14, -294, 28, 68, '#c0392b', 4, 0); box(g, -34, -274, 68, 28, '#c0392b', 4, 0); box(g, -35, -95, 70, 95, NAVY, 6, 0); for (let i = 0; i < 4; i++) box(g, -115 + (i % 2) * 170, -190 + Math.floor(i / 2) * 75, 60, 45, SKY, 6, 4); }); }
export function civic(g, x, y, s, door = NAVY) { at2(g, x, y, s, () => { shadow(g, 0, 4, 200); poly(g, [[-185, -270], [0, -370], [185, -270]], PAPER); box(g, -175, -270, 350, 34, PAPER, 4, 5); for (let i = 0; i < 4; i++) box(g, -150 + i * 84, -236, 46, 200, CREAM, 6, 4); box(g, -190, -36, 380, 36, PAPER, 4, 5); box(g, -35, -140, 70, 104, door, 6, 4); circle(g, 0, -315, 20, GOLD); }); }
export function key(g, x, y, s, col = GOLD, rot = 0) { at2(g, x, y, s, () => { g.rotate(rot); for (const [c, w] of [[INK, 46], [col, 28]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(-90, 0, 52, 0, Math.PI * 2); g.stroke(); seg(g, [[-38, 0], [140, 0]], w, c); seg(g, [[80, 0], [80, 60]], w * 0.85, c); seg(g, [[130, 0], [130, 46]], w * 0.85, c); } }); }
export function check(g, x, y, k, col = LEAF) { at2(g, x, y, k, () => { circle(g, 0, 0, 62, INK); circle(g, 0, 0, 55, col); seg(g, [[-28, 2], [-8, 24], [30, -22]], 16, CREAM); }); }
export function heart(g, x, y, s, col = '#d8574a') { at2(g, x, y, s, () => { g.beginPath(); g.moveTo(0, 60); g.bezierCurveTo(-120, -10, -80, -110, 0, -48); g.bezierCurveTo(80, -110, 120, -10, 0, 60); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); }); }
export function cap(g, x, y, s) { at2(g, x, y, s, () => { box(g, -45, -5, 90, 45, NAVY, 12, 4); poly(g, [[-90, -12], [0, -48], [90, -12], [0, 22]], NAVY, 5); seg(g, [[0, -14], [66, 2], [68, 48]], 5, GOLD); circle(g, 68, 56, 10, GOLD); }); }
export function envelopeDoc(g, x, y, s, lines = 1) { at2(g, x, y, s, () => { box(g, -214, -276, 460, 590, 'rgba(0,0,0,.22)', 10, 0); box(g, -230, -295, 460, 590, CREAM, 10, 6); for (let i = 0; i < Math.round(11 * lines); i++) seg(g, [[-170, -225 + i * 42], [170 - (i % 3) * 70, -225 + i * 42]], 8, 'rgba(16,21,34,.3)'); }); }
export function hourglass(g, x, y, s, k, t) { at2(g, x, y, s, () => { shadow(g, 0, 262, 190); for (const yy of [-270, 230]) box(g, -170, yy, 340, 40, '#8c5632', 12, 6); for (const px of [-145, 145]) box(g, px - 10, -230, 20, 460, '#7a4a2c', 6, 4); poly(g, [[-125, -230], [125, -230], [14, 0], [125, 230], [-125, 230], [-14, 0]], 'rgba(190,225,240,.7)', 7); const a = 1 - k; if (a > 0.02) poly(g, [[-110 * a, -200 * a - 8], [110 * a, -200 * a - 8], [8, -6], [-8, -6]], GOLD2, 0); poly(g, [[-115, 228], [115, 228], [0, 228 - 190 * k]], GOLD2, 0); if (k < 0.99) for (let i = 0; i < 6; i++) circle(g, Math.sin(i * 9 + t * 20) * 3, ((t * 380 + i * 36) % 210), 5, GOLD); }); }
export function scale(g, x, y, s, tilt, left, right) { at2(g, x, y, s, () => { shadow(g, 0, 5, 200); box(g, -150, -45, 300, 45, '#7a4a2c', 10, 6); box(g, -18, -520, 36, 480, '#8c5632', 8, 6); const dx = Math.cos(tilt) * 560, dy = Math.sin(tilt) * 560; seg(g, [[-dx, -520 - dy], [dx, -520 + dy]], 30, INK); seg(g, [[-dx, -520 - dy], [dx, -520 + dy]], 18, GOLD); circle(g, 0, -520, 34, GOLD2); for (const [sx, sy, fn] of [[-dx, -520 - dy, left], [dx, -520 + dy, right]]) { seg(g, [[sx, sy], [sx - 170, sy + 260]], 6, INK); seg(g, [[sx, sy], [sx + 170, sy + 260]], 6, INK); box(g, sx - 210, sy + 255, 420, 34, '#c9ced8', 16, 6); g.save(); g.translate(sx, sy + 255); fn(); g.restore(); } }); }

// ---------- director: smooth cinematic camera + depth (user 2026-12-02: "not presentation type") ----------
// moves: [z0, fx0, fy0, z1, fx1, fy1, roll0, roll1] = zoom + focal point at start and end of the shot
const MOVES = {
  push: [1.01, 960, 540, 1.13, 960, 575, 0, 0], pull: [1.17, 960, 590, 1.02, 960, 540, 0, 0],
  panR: [1.11, 862, 560, 1.11, 1058, 535, -0.004, 0.004], panL: [1.11, 1058, 560, 1.11, 862, 535, 0.004, -0.004],
  rise: [1.13, 960, 605, 1.05, 960, 505, 0, 0], settle: [1.13, 930, 475, 1.03, 960, 548, -0.006, 0],
  arcR: [1.06, 905, 555, 1.13, 1040, 560, -0.009, 0.006], arcL: [1.06, 1015, 555, 1.13, 880, 560, 0.009, -0.006],
};
const soft = (k) => k * k * k * (k * (k * 6 - 15) + 10);
function blurred(g, px, fn) { g.save(); g.filter = `blur(${px}px)`; fn(); g.restore(); }
// foreground layers in screen space: they travel faster than the scene, which gives depth
const FG = {
  none: () => {},
  motes: (g, t) => { const r = rng(31); for (let i = 0; i < 34; i++) { const x = (r() * 2100 + t * (10 + r() * 28)) % 2100 - 90, y = (r() * 1200 - t * (6 + r() * 20) + 2400) % 1200 - 60; circle(g, x, y, 2 + r() * 5, alpha('#fff6d8', 0.25 + 0.3 * r())); } },
  leaves: (g, t, ox) => blurred(g, 7, () => { for (const [bx, by, d] of [[10, 1070, 1], [1915, 20, -1]]) for (let i = 0; i < 9; i++) { g.save(); g.translate(bx + ox * 1.4 + d * (i * 24 - 40), by - d * ((i % 4) * 34) ); g.rotate(i * 0.7 + Math.sin(t * 1.4 + i) * 0.08); g.fillStyle = i % 2 ? '#3f6b40' : '#527f4c'; g.beginPath(); g.ellipse(0, 0, 96, 34, 0, 0, Math.PI * 2); g.fill(); g.restore(); } }),
  desk: (g, t, ox) => blurred(g, 8, () => { circle(g, 1860 + ox * 1.6, 1075, 130, '#e4d6ba'); circle(g, 1860 + ox * 1.6, 1075, 88, '#4a2c1c'); seg(g, [[-60 + ox * 1.6, 1010], [250 + ox * 1.6, 1090]], 46, '#14213d'); }),
  wheat: (g, t, ox) => blurred(g, 6, () => { for (const x0 of [-40, 1690]) for (let i = 0; i < 9; i++) { const x = x0 + i * 36 + ox * 1.7, sw = Math.sin(t * 2 + i) * 14; seg(g, [[x, 1140], [x + sw, 930 + (i % 3) * 36]], 12, '#8f6a18'); for (let j = 0; j < 3; j++) circle(g, x + sw, 930 + (i % 3) * 36 - j * 28, 22 - j * 3, '#d9a83a'); } }),
  heads: (g, t, ox) => blurred(g, 9, () => { for (const [x, s] of [[90, 1], [1830, 1.1]]) { const bx = x + ox * 1.5 + Math.sin(t * 1.1 + x) * 6; circle(g, bx, 1010, 78 * s, '#1b2236'); g.fillStyle = '#1b2236'; g.beginPath(); g.ellipse(bx, 1180, 170 * s, 130 * s, 0, 0, Math.PI * 2); g.fill(); } }),
  pillar: (g, t, ox) => blurred(g, 9, () => { g.fillStyle = '#cdbf9f'; g.fillRect(-120 + ox * 2.1, -40, 190, 1180); g.fillStyle = '#b4a583'; g.fillRect(-120 + ox * 2.1, -40, 50, 1180); }),
};
export function director(plan) {
  return (id, def) => {
    const [mv = 'push', fg = 'motes'] = plan[id] || [];
    if (mv === 'still') { reg(id, def); return; }
    reg(id, { ...def, draw(g, t, info) {
      const m = MOVES[mv] || MOVES.push, k = soft(clamp(t / info.dur)), land = 1 + 0.045 * (1 - out(t / 0.6));
      const z = 1 + (lerp(m[0], m[3], k) - 1) * 0.5 + (land - 1) * 0.4, mx = 960 * (1 - 1 / z), my = 540 * (1 - 1 / z);
      let fx = clamp(lerp(m[1], m[4], k) + Math.sin(t * 0.9) * 6, 960 - mx, 960 + mx), fy = clamp(lerp(m[2], m[5], k) + Math.cos(t * 0.7) * 4, 540 - my, 540 + my);
      for (const s of info.shot.sfx || []) if (s.name === 'impact' || s.name === 'hit') { const d = t - s.at; if (d > 0 && d < 0.4) { fx += Math.sin(d * 75) * 11 * (1 - d / 0.4); fy += Math.cos(d * 63) * 7 * (1 - d / 0.4); } }
      g.save(); g.translate(960, 540); g.rotate(lerp(m[6], m[7], k)); g.scale(z, z); g.translate(-fx, -fy);
      def.draw(g, t, info);
      g.restore();
      FG[fg]?.(g, t, (960 - fx) * z + (1 - k) * 22);
    } });
  };
}

// ---------- set dressing: fills a background with things that gently move ----------
export function decor(g, kind, t) {
  if (kind === 'study') {
    box(g, 1480, 130, 340, 270, '#8c5632', 12, 7); box(g, 1500, 150, 300, 230, SKY, 6, 4); for (let i = 0; i < 2; i++) { const x = 1540 + ((t * 22 + i * 150) % 220); circle(g, x, 215 + i * 70, 26, '#f7fbfd'); circle(g, x + 28, 208 + i * 70, 32, '#f7fbfd'); } seg(g, [[1650, 150], [1650, 380]], 7, INK);
    for (const y of [250, 440]) { box(g, 110, y, 400, 20, '#8c5632', 6, 4); for (let i = 0; i < 7; i++) { const h = 70 + ((i * 41 + y) % 55); box(g, 135 + i * 52, y - h, 38, h, [NAVY, GOLD, RED, LEAF][(i + y) % 4], 5, 4); } }
    box(g, 1700, 760, 110, 140, '#c8794a', 18, 5); for (let i = 0; i < 5; i++) { const a = -1.6 + (i - 2) * 0.45 + Math.sin(t * 1.5 + i) * 0.05; seg(g, [[1755, 765], [1755 + Math.cos(a) * 130, 765 + Math.sin(a) * 130]], 9, '#4f7d4a'); circle(g, 1755 + Math.cos(a) * 140, 765 + Math.sin(a) * 140, 34, LEAF); }
  } else if (kind === 'town') {
    skyline(g, 880); for (const [x, s] of [[780, 0.62], [1080, 0.5], [1400, 0.7], [1760, 0.55]]) { house(g, x, 885, s * 0.75); tree(g, x + 150, 888, s); } fence(g, -60, 640, 890);
  } else if (kind === 'vault') {
    for (const y of [360, 620]) { box(g, 90, y, 380, 22, '#8b93a5', 6, 4); box(g, 1450, y, 380, 22, '#8b93a5', 6, 4); for (let i = 0; i < 3; i++) { block(g, 120 + i * 118, y - 58, 96, 52, i); block(g, 1480 + i * 118, y - 58, 96, 52, i + 1); } }
    for (let i = 0; i < 4; i++) { const x = 560 + i * 260, y = 130 + Math.sin(t * 1.6 + i * 2) * 16; box(g, x, y, 90, 66, CREAM, 8, 4); seg(g, [[x + 16, y + 22], [x + 72, y + 22]], 6, GOLD3); seg(g, [[x + 16, y + 42], [x + 54, y + 42]], 6, GOLD3); }
  }
}
