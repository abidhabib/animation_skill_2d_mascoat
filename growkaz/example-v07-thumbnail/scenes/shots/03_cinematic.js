// V07 thumbnails, third direction (user 2026-12-01: 18+ audience, one flat colour is boring, push CTR):
// cinematic poster: depth, two-colour light (cool vs hot), a big readable face, a menacing creature, short adult text.
import { E, registerShot as reg, rr, seg, circle, glow, alpha, text, rng } from '/engine/core.js';
import { bigToonFace, drawToon, HERO } from '/engine/toon2d.js';

const INK = '#0a0710';
const poly = (g, p, c) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = c; g.fill(); };
const lin = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); return gr; };
const full = (g, f) => { g.fillStyle = f; g.fillRect(0, 0, 1920, 1080); };
const layer = (draw) => { const c = document.createElement('canvas'); c.width = E.outW; c.height = E.outH; const x = c.getContext('2d'); x.setTransform(E.PX, 0, 0, E.PX, 0, 0); draw(x); return c; };
const put = (g, c, shadow, blur, dx = 0, dy = 0) => { g.save(); g.shadowColor = shadow; g.shadowBlur = blur * E.PX; g.shadowOffsetX = dx * E.PX; g.shadowOffsetY = dy * E.PX; g.drawImage(c, 0, 0, 1920, 1080); g.restore(); };

const body = (g) => { g.beginPath(); g.moveTo(-96, 10); g.bezierCurveTo(-118, -118, -66, -176, 0, -174); g.bezierCurveTo(66, -176, 118, -118, 96, 10); g.closePath(); };
const horn = (g, d) => { g.beginPath(); g.moveTo(d * 22, -164); g.quadraticCurveTo(d * 58, -238, d * 104, -230); g.quadraticCurveTo(d * 70, -192, d * 80, -130); g.closePath(); };
// the creature as a monster in the dark: shaded body, hot rim light, burning eyes, teeth
function beast(g, x, y, s, o = {}) {
  const c = layer((q) => { q.translate(x, y); q.scale(s, s);
    for (const d of [-1, 1]) { horn(q, d); q.fillStyle = lin(q, 0, -236, 0, -130, [o.hornTip || '#ffd9a0', o.horn || '#6a1c14']); q.fill(); }
    body(q); q.fillStyle = lin(q, -110, -180, 90, 0, o.skin || ['#ff4a24', '#a80e14', '#2a0410']); q.fill();
    q.save(); body(q); q.clip(); glow(q, -50, -150, 90, '#ffb060', 0.35); q.fillStyle = lin(q, 0, -60, 0, 10, ['rgba(10,0,12,0)', 'rgba(10,0,12,.85)']); q.fillRect(-130, -60, 260, 80); q.restore(); });
  put(g, c, o.rim || '#ff5a2a', 70); put(g, c, o.rim || '#ff5a2a', 24);
  g.save(); g.translate(x, y); g.scale(s, s);
  for (const d of [-1, 1]) { g.save(); g.translate(d * 36, -104); g.shadowColor = o.eyeGlow || '#ffb000'; g.shadowBlur = 40 * E.PX; g.beginPath(); g.moveTo(d * 28, -22); g.lineTo(-d * 24, -1); g.quadraticCurveTo(-d * 10, 25, d * 10, 21); g.quadraticCurveTo(d * 31, 11, d * 28, -22); g.closePath(); g.fillStyle = lin(g, 0, -22, 0, 22, ['#fff7c0', '#ffc21a']); g.fill(); g.shadowBlur = 0;
    g.beginPath(); g.ellipse((o.look?.[0] ?? -0.4) * 9, (o.look?.[1] ?? 0.5) * 8 + 2, 3.6, 10, 0, 0, 7); g.fillStyle = INK; g.fill(); g.restore(); }
  if (o.mouth !== false) { const m = [[-52, -58], [-34, -44], [-22, -55], [-8, -39], [6, -54], [20, -41], [34, -55], [52, -60]]; g.shadowColor = '#ff7a20'; g.shadowBlur = 26 * E.PX; poly(g, [...m, [34, -22], [0, -12], [-34, -22]], '#fff1d6'); g.shadowBlur = 0; poly(g, [[-40, -36], [-14, -28], [14, -30], [40, -38], [30, -24], [0, -16], [-30, -24]], '#3a0612'); }
  g.restore();
}
// hero face with two lights: a cool one from the phone side and a hot one from the monster side
function face(g, cx, cy, r, o) {
  const c = layer((q) => { bigToonFace(q, cx, cy, r, { cast: HERO, expr: o.expr, t: 0.5, look: o.look }); q.globalCompositeOperation = 'source-atop';
    q.fillStyle = lin(q, cx - r * 1.2, cy, cx + r * 1.2, cy, [alpha(o.cool, 0.34), alpha(o.cool, 0), 'rgba(20,4,30,.1)', alpha(o.hot, 0.45)]); q.fillRect(0, 0, 1920, 1080);
    q.fillStyle = lin(q, 0, cy - r * 1.4, 0, cy + r * 0.2, ['rgba(8,4,24,.18)', 'rgba(8,4,24,0)']); q.fillRect(0, 0, 1920, cy + r * 0.2); });
  put(g, c, o.hot, 40, 18); put(g, c, o.cool, 30, -14); put(g, c, 'rgba(0,0,0,.6)', 60, 0, 22);
}
const words = (g, str, x, y, size, color, o = {}) => { g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot);
  g.font = `900 ${size}px "Nunito"`; if ('letterSpacing' in g) g.letterSpacing = `${-size * 0.025}px`; const w = g.measureText(str).width;
  if (o.block) { g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 30 * E.PX; g.shadowOffsetY = 14 * E.PX; poly(g, [[-26, -size * 0.56], [w + 40, -size * 0.6], [w + 24, size * 0.52], [-36, size * 0.56]], o.block); g.shadowColor = 'transparent'; }
  else { g.shadowColor = 'rgba(0,0,0,.65)'; g.shadowBlur = 34 * E.PX; g.shadowOffsetY = 12 * E.PX; }
  text(g, str, 0, 4, { size, color, family: 'Nunito', weight: 900, align: 'left', spacing: -size * 0.025 }); g.restore(); };
const dust = (g, seed, n, col) => { const r = rng(seed); for (let i = 0; i < n; i++) circle(g, r() * 1920, r() * 1080, 2 + r() * 5, alpha(col, 0.2 + r() * 0.5)); };
const phone = (g, x, y, s, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.shadowColor = '#4ae0ff'; g.shadowBlur = 70 * E.PX; rr(g, -100, -185, 200, 370, 40); g.fillStyle = '#100c18'; g.fill(); g.shadowBlur = 0; rr(g, -82, -162, 164, 324, 24); g.fillStyle = lin(g, 0, -162, 0, 162, ['#eaffff', '#37c6ff']); g.fill(); poly(g, [[-30, -48], [54, 0], [-30, 48]], '#ffffff'); g.beginPath(); g.ellipse(-80, 120, 46, 76, 0.4, 0, 7); g.fillStyle = '#e8b49a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.restore(); };

// G: night bedroom film frame: teal room, phone light on the face, the red thing rising behind
reg('tG', { draw(g) {
  full(g, lin(g, 0, 0, 1920, 1080, ['#0b5a72', '#10254e', '#1c0826']));
  // window with city lights, soft
  g.save(); g.filter = `blur(${5 * E.PX}px)`; rr(g, 90, 420, 520, 520, 20); g.fillStyle = '#0a1636'; g.fill(); const r = rng(4); for (let i = 0; i < 70; i++) { g.fillStyle = ['#ffd27a', '#7ae6ff', '#ff8ac0'][i % 3]; g.fillRect(110 + r() * 480, 640 + r() * 280, 12, 16); } seg(g, [[350, 420], [350, 940]], 16, '#3a6a8a'); g.restore();
  for (let i = 0; i < 6; i++) poly(g, [[-60, 120 + i * 190], [1500, -300 + i * 190], [1500, -250 + i * 190], [-60, 170 + i * 190]], 'rgba(120,220,255,.05)');
  glow(g, 1380, 520, 800, '#ff2a18', 0.55);
  beast(g, 1420, 1160, 5.1, { look: [-0.7, 0.4] });
  face(g, 640, 800, 300, { expr: 'caughtOut', look: [0.85, -0.15], cool: '#35d8ff', hot: '#ff4a20' });
  phone(g, 1000, 960, 0.82, 0.2); dust(g, 7, 70, '#ffd0a0');
  words(g, 'BEHIND', 84, 150, 190, '#ffffff'); words(g, 'YOU.', 104, 345, 190, '#ffffff', { block: '#ff2d1a', rot: -0.025 });
} });

// H: tight close-up, eye contact with the viewer, burning eyes over the shoulder: "11:47 PM"
reg('tH', { draw(g) {
  full(g, lin(g, 0, 0, 1920, 0, ['#06304a', '#090a1e', '#2a0612']));
  glow(g, 1500, 420, 900, '#ff3410', 0.5); glow(g, 260, 900, 700, '#17c8ff', 0.4);
  beast(g, 1545, 1300, 5.9, { look: [-0.9, 0.25], mouth: false, skin: ['#e0281a', '#6a0a14', '#12030a'], rim: '#ff4216' });
  face(g, 540, 780, 390, { expr: 'worried', look: [0.15, 0], cool: '#3ae0ff', hot: '#ff3a14' });
  dust(g, 11, 90, '#ffb080');
  words(g, '11:47', 84, 160, 235, '#ffffff'); words(g, 'PM', 640, 172, 150, '#10060a', { block: '#ffd21a', rot: -0.03 });
} });

// I: huge scale: sunset city, you small on a rooftop, the creature taller than the towers
reg('tI', { draw(g) {
  full(g, lin(g, 0, 0, 0, 1080, ['#1a0a4a', '#7a1668', '#f0383c', '#ff9a24', '#ffd45a']));
  circle(g, 1180, 760, 330, 'rgba(255,226,140,.75)'); glow(g, 1180, 760, 760, '#ffd45a', 0.5);
  beast(g, 1320, 925, 3.95, { look: [-0.9, 0.7], skin: ['#6a1038', '#2a0626', '#0e0214'], rim: '#ffb02a', hornTip: '#ffe0a0', horn: '#3a0a20' });
  const r = rng(9); for (const [base, col, hmax, lit] of [[1000, '#2a0a34', 330, '#ff9a4a'], [1120, '#0e0418', 300, '#ffd45a']]) for (let x = -60; x < 1980; x += 118) { const mid = x > 740 && x < 1900, h = (mid ? 40 : 90) + r() * hmax * (mid ? 0.22 : 1); g.fillStyle = col; g.fillRect(x, base - h, 104, h + 200); for (let k = 0; k < 7; k++) if (r() < 0.4) { g.fillStyle = lit; g.fillRect(x + 18 + (k % 3) * 28, base - h + 22 + Math.floor(k / 3) * 40, 12, 18); } }
  poly(g, [[-20, 860], [640, 860], [690, 1100], [-20, 1100]], '#08020e'); seg(g, [[-20, 860], [640, 860]], 10, '#ffb04a');
  const c = layer((q) => drawToon(q, { x: 340, y: 870, s: 2.15, cast: HERO, action: 'idle', t: 0.6, facing: 1, yaw: 0.65, expr: 'caughtOut', look: [1, -0.7] })); put(g, c, '#ffb04a', 26, 10); put(g, c, 'rgba(0,0,0,.5)', 30, 0, 12);
  dust(g, 3, 60, '#fff0c0');
  words(g, 'IT GREW.', 80, 165, 215, '#ffffff', { block: '#14061e', rot: -0.02 });
} });
