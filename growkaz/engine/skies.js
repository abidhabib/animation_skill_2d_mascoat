// engine/skies.js: story-driven light (user 2026-11-30: "mix night, day, sunset... engaging visuals, whitish looks weird").
// Rich saturated skies, layered city/park, deep backdrops for idea shots, and one grade so characters share the light.
//   city(g, t, 'sunset', { stop, stopX })   park(g, t, 'golden')   deep(g, t, 'plum')   weather(g, t, mood)   grade(g, mood)
import { E, lerp, rr, seg, circle, alpha, text, rng } from '/engine/core.js';
import { INK, box, poly, mix, wash } from '/engine/v07.js';

export const MOOD = {
  sunrise: { sky: ['#3a3a9a', '#9a58b8', '#ff7e7a', '#ffc45c'], tone: '#ff8a6a', k: 0.26, ground: '#b87468', road: '#40345c', sun: [430, 520, '#ffe680', 86], cloud: '#ff9ea8', lit: '#fff0a0', tint: '#ffe0d0' },
  day: { sky: ['#0f5fd0', '#2390ea', '#66c6f6', '#b8ecff'], tone: '#ffffff', k: 0, ground: '#c9a98a', road: '#3e4a68', sun: [1660, 150, '#ffe25a', 76], cloud: '#ffffff', tint: null },
  golden: { sky: ['#1f5aa8', '#3a9ac4', '#ffc870', '#ffe08a'], tone: '#ffb050', k: 0.18, ground: '#c4885c', road: '#4a3c58', sun: [1600, 360, '#fff0a0', 96], cloud: '#ffd9a0', tint: '#fff0d4' },
  rain: { sky: ['#152844', '#2c4c70', '#547c98', '#86a8b8'], tone: '#2a4a78', k: 0.42, ground: '#5a6880', road: '#1e2a44', cloud: '#3c5878', lit: '#ffd880', rain: true, tint: '#bcd0f0' },
  sunset: { sky: ['#261560', '#7c2884', '#e84c62', '#ff8c34', '#ffd25a'], tone: '#c83c6a', k: 0.4, ground: '#8a4660', road: '#2c1e48', sun: [1500, 590, '#ffe070', 130], cloud: '#ff7070', lit: '#ffe090', tint: '#ffd0b8' },
  dusk: { sky: ['#0c1048', '#2a2480', '#6c3696', '#d8647c'], tone: '#33268a', k: 0.5, ground: '#4c3a70', road: '#181438', sun: [1580, 200, '#ffe8c0', 54], moon: true, cloud: '#6a4aa0', stars: 40, lit: '#ffd46a', tint: '#d4c4ff' },
  night: { sky: ['#030724', '#0b1650', '#173274', '#2a5694'], tone: '#101e5c', k: 0.62, ground: '#2a3666', road: '#0c1030', sun: [1560, 180, '#fff2c8', 70], moon: true, cloud: '#1c2c68', stars: 90, lit: '#ffd25a', tint: '#b4c4ff' },
};
const M = (m) => MOOD[m] || MOOD.day;

export function sky(g, t, m) {
  const L = M(m); g.fillStyle = wash(g, L.sky, 0, 0, 0, 900); g.fillRect(-1920, -1080, 5760, 3240);
  if (L.stars) { const r = rng(8); for (let i = 0; i < L.stars; i++) { const x = r() * 1920, y = r() * 520; circle(g, x, y, 2 + r() * 3.5, alpha('#ffffff', 0.45 + 0.5 * Math.abs(Math.sin(t * 1.7 + i)))); } }
  if (L.sun) { const [x, y, c, s] = L.sun; if (!L.moon) { circle(g, x, y, s * 1.9, alpha(c, 0.14)); circle(g, x, y, s * 1.4, alpha(c, 0.22)); } circle(g, x, y, s, c); if (L.moon) circle(g, x + s * 0.45, y - s * 0.22, s * 0.86, mix(L.sky[0], L.sky[1], 0.5)); }
  for (let i = 0; i < 4; i++) { const x = ((i * 560 + t * (14 + i * 5)) % 2400) - 240, y = 120 + (i % 3) * 90; g.fillStyle = alpha(L.cloud, L.rain ? 0.95 : 0.7); for (const [dx, dy, r] of [[0, 20, 46], [62, 0, 70], [140, 16, 52]]) { g.beginPath(); g.arc(x + dx, y + dy, r * (L.rain ? 1.4 : 1), 0, 7); g.fill(); } rr(g, x - 40, y + 20, 220, 46, 23); g.fill(); }
}
export function weather(g, t, m) { if (!M(m).rain) return; const r = rng(11); for (let i = 0; i < 130; i++) { const x = r() * 2200, y = (r() * 1180 + t * 1500) % 1180; seg(g, [[x, y], [x - 16, y + 56]], 3.5, 'rgba(210,236,255,.55)'); } }
// one shared light on everything already drawn
export function grade(g, m) { const c = M(m).tint; if (!c) return; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = c; g.fillRect(0, 0, E.W, E.H); g.restore(); }

export function city(g, t, m = 'day', o = {}) {
  const L = M(m), tone = (c) => mix(c, L.tone, L.k); sky(g, t, m);
  // far skyline (moves slower: depth)
  const r = rng(5); for (let i = 0, x = -200; x < 2200; i++) { const w = 120 + r() * 120, h = 330 + r() * 330; g.fillStyle = mix(L.sky[1], L.tone, 0.45); g.fillRect(x - (t * 6) % 40, 820 - h, w, h); if (L.lit) { g.fillStyle = alpha(L.lit, 0.7); for (let k = 0; k < 6; k++) g.fillRect(x + 20 + (k % 3) * 34, 820 - h + 30 + Math.floor(k / 3) * 56, 14, 22); } x += w + 14; }
  const C = ['#e8604c', '#ffb83c', '#2fb098', '#8a68d8', '#e8689c', '#3c7ce0'];
  for (let i = 0; i < 7; i++) { const x = -120 + i * 320, h = 300 + ((i * 97) % 170), top = 820 - h; box(g, x, top, 300, h, wash(g, [tone(mix(C[i % 6], '#ffffff', 0.14)), tone(mix(C[i % 6], '#200a40', 0.18))], x, top, x + 300, 820), 14, 7); box(g, x - 10, top - 16, 320, 34, tone(mix(C[i % 6], '#200a40', 0.35)), 12, 6);
    for (let wy = top + 52; wy < 600; wy += 108) for (let wx = x + 40; wx < x + 250; wx += 100) { const on = L.lit && (i + Math.round(wy / 108) + Math.round(wx / 100)) % 3 !== 0; box(g, wx, wy, 62, 70, on ? L.lit : tone('#aee4fa'), 10, 5); }
    box(g, x + 40, 690, 220, 130, L.lit ? L.lit : tone('#4aa0d0'), 10, 6); seg(g, [[x + 150, 690], [x + 150, 820]], 6, INK); for (let k = 0; k < 5; k++) poly(g, [[x + 25 + k * 50, 646], [x + 75 + k * 50, 646], [x + 75 + k * 50, 690], [x + 50 + k * 50, 712], [x + 25 + k * 50, 690]], tone(k % 2 ? '#fff0d8' : '#d83c50'), 4); }
  for (const x of [250, 1690]) { box(g, x - 9, 500, 18, 330, tone('#26304a'), 6, 5); box(g, x - 36, 470, 72, 46, L.lit ? L.lit : '#f4ecd8', 16, 6); if (L.lit) circle(g, x, 493, 78, alpha(L.lit, 0.18)); }
  g.fillStyle = wash(g, [mix(L.ground, '#200a30', 0.18), L.ground, mix(L.ground, '#ffffff', 0.14)], 0, 820, 0, 996); g.fillRect(-1920, 820, 5760, 180); seg(g, [[-1920, 820], [3840, 820]], 7, INK); for (let i = 0; i < 14; i++) seg(g, [[i * 170 - 100, 826], [i * 190 - 260, 992]], 3, 'rgba(30,10,30,.22)');
  g.fillStyle = L.road; g.fillRect(-1920, 996, 5760, 900); seg(g, [[-1920, 996], [3840, 996]], 12, tone('#e8d4b4')); for (let i = 0; i < 8; i++) box(g, i * 300 - 40, 1046, 150, 16, tone('#ffd860'), 8, 0);
  if (o.stop) { const x = o.stopX ?? 1180; g.fillStyle = L.lit ? alpha(L.lit, 0.22) : 'rgba(150,225,255,.35)'; g.fillRect(x - 408, 400, 816, 330); for (const d of [-420, 420]) box(g, x + d - 12, 380, 24, 500, tone('#1f4a6a'), 8, 6); box(g, x - 470, 330, 940, 66, tone('#ff5a30'), 22, 9); text(g, 'BUS STOP', x, 365, { size: 46, color: '#ffffff' }); seg(g, [[x, 400], [x, 730]], 6, 'rgba(255,255,255,.6)'); }
}
export function park(g, t, m = 'golden') {
  const L = M(m), tone = (c) => mix(c, L.tone, L.k * 0.7); sky(g, t, m);
  for (const [y, c, a, f] of [[640, '#3f8a8a', 90, 0], [730, '#2f8a5a', 60, 2]]) { g.beginPath(); g.moveTo(-200, 900); for (let x = -200; x <= 2120; x += 80) g.lineTo(x, y + Math.sin(x / 260 + f) * a); g.lineTo(2120, 900); g.closePath(); g.fillStyle = tone(c); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
  for (let i = 0; i < 6; i++) { const x = 90 + i * 370, y = 520 + (i % 2) * 70, c = ['#4ab05a', '#ffa83c', '#2f9a62', '#e8704c', '#5cc04a', '#ffc23c'][i]; box(g, x - 18, y + 60, 36, 300, tone('#7a4a34'), 10, 6); for (const [dx, dy, r] of [[-80, 40, 90], [80, 46, 86], [0, -30, 122]]) circle(g, x + dx, y + dy + Math.sin(t * 1.4 + i) * 4, r + 6, INK); for (const [dx, dy, r] of [[-80, 40, 90], [80, 46, 86], [0, -30, 122]]) circle(g, x + dx, y + dy + Math.sin(t * 1.4 + i) * 4, r, tone(c)); circle(g, x - 40, y - 66 + Math.sin(t * 1.4 + i) * 4, 44, alpha('#fff4c0', 0.22)); }
  g.fillStyle = wash(g, [tone('#5aa84a'), tone('#8ac84a')], 0, 860, 0, 1080); g.fillRect(-1920, 860, 5760, 900); seg(g, [[-1920, 860], [3840, 860]], 7, INK); poly(g, [[560, 862], [1360, 862], [1700, 1200], [220, 1200]], tone('#e8c088'), 6);
  const r = rng(3); for (let i = 0; i < 26; i++) { const x = r() * 1920, y = (r() * 900 + t * (40 + r() * 60)) % 900; g.save(); g.translate(x + Math.sin(t * 2 + i) * 30, y); g.rotate(t * 2 + i); g.beginPath(); g.ellipse(0, 0, 13, 7, 0, 0, 7); g.fillStyle = ['#ffb03c', '#ff6a4a', '#ffd84a'][i % 3]; g.fill(); g.restore(); }
}
const DEEP = { indigo: ['#12164e', '#2c2a90', '#6a3cac'], plum: ['#2a0c4c', '#641e84', '#b83c8c'], teal: ['#04303c', '#0a6470', '#1aa88c'], navy: ['#08183c', '#12366e', '#1f6ab0'], crimson: ['#340c34', '#8c1c4c', '#ee5a3c'], amber: ['#7a2c28', '#d85a24', '#ffab2c'] };
// backdrop for idea shots: strong colour, slow slanted bands and drifting dots for texture and movement
export function deep(g, t, name = 'indigo') {
  g.fillStyle = wash(g, DEEP[name], 0, 0, 700, 1080); g.fillRect(-1920, -1080, 5760, 3240);
  for (let i = -2; i < 8; i++) { const x = i * 420 + (t * 34) % 420; g.fillStyle = 'rgba(255,255,255,.045)'; g.beginPath(); g.moveTo(x, -100); g.lineTo(x + 190, -100); g.lineTo(x - 330, 1200); g.lineTo(x - 520, 1200); g.closePath(); g.fill(); }
  const r = rng(21); for (let i = 0; i < 34; i++) { const x = r() * 1920, s = 4 + r() * 12, y = ((r() * 1080 - t * (24 + r() * 40)) % 1080 + 1080) % 1080; circle(g, x + Math.sin(t + i) * 20, y, s, alpha('#ffffff', 0.1 + r() * 0.16)); }
}
