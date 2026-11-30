// V06 "pro" thumbnails: cinematic lighting, one subject, one note, clean type, soft depth.
//   P1: face on the right lit by the note, big glowing note on the left. P2: eyes over a note held in both hands.
import { E, registerShot as reg, rr, seg, circle, glow, alpha, text, rng } from '/engine/core.js';
import { bigToonFace, HERO } from '/engine/toon2d.js';

const INK = '#12101c';
const poly = (g, p) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };

// the hero on his own layer so light and shade stay on him, then dropped in with a soft shadow
function litFace(g, cx, cy, r, look, key, rim, side = -1) {
  const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const x = c.getContext('2d');
  bigToonFace(x, cx, cy, r, { cast: HERO, expr: 'worried', t: 0.5, look });
  x.globalCompositeOperation = 'source-atop';
  const sh = x.createLinearGradient(cx + side * r * 1.1, 0, cx - side * r * 1.1, 0); sh.addColorStop(0, 'rgba(10,8,50,0)'); sh.addColorStop(0.45, 'rgba(10,8,50,.04)'); sh.addColorStop(1, 'rgba(10,8,50,.46)'); x.fillStyle = sh; x.fillRect(0, 0, 1920, 1080);
  const k = x.createRadialGradient(cx + side * r * 0.95, cy + r * 0.15, 0, cx + side * r * 0.95, cy + r * 0.15, r * 1.5); k.addColorStop(0, alpha(key, 0.24)); k.addColorStop(1, alpha(key, 0)); x.fillStyle = k; x.fillRect(0, 0, 1920, 1080);
  const b = x.createRadialGradient(cx - side * r * 1.15, cy - r * 0.5, 0, cx - side * r * 1.15, cy - r * 0.5, r * 1.1); b.addColorStop(0, alpha(rim, 0.36)); b.addColorStop(1, alpha(rim, 0)); x.fillStyle = b; x.fillRect(0, 0, 1920, 1080);
  g.save(); g.shadowColor = alpha(rim, 0.85); g.shadowBlur = 38; g.shadowOffsetX = -side * 14; g.drawImage(c, 0, 0, 1920, 1080); g.restore();
  g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 60; g.shadowOffsetY = 26; g.drawImage(c, 0, 0, 1920, 1080); g.restore();
}
// a clean paper note with a soft glow, subtle fold and curl
function paper(g, x, y, w, h, rot, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); const c = Math.min(w, h) * 0.2, body = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2 - c], [w / 2 - c, h / 2], [-w / 2, h / 2]];
  g.save(); g.shadowColor = o.glow || 'rgba(255,196,40,.75)'; g.shadowBlur = o.blur ?? 110; poly(g, body); g.fillStyle = '#ffd033'; g.fill(); g.restore();
  g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 40; g.shadowOffsetY = 30; poly(g, body); const n = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); n.addColorStop(0, '#fff08a'); n.addColorStop(0.55, '#ffd43a'); n.addColorStop(1, '#f5a800'); g.fillStyle = n; g.fill(); g.restore();
  g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(-w / 2, -h / 2, w, h * 0.14);
  g.beginPath(); g.moveTo(w / 2, h / 2 - c); g.quadraticCurveTo(w / 2 - c * 0.2, h / 2 - c * 0.85, w / 2 - c * 0.95, h / 2 - c * 0.85); g.quadraticCurveTo(w / 2 - c * 0.75, h / 2 - c * 0.3, w / 2 - c, h / 2); g.quadraticCurveTo(w / 2 - c * 0.3, h / 2 - c * 0.25, w / 2, h / 2 - c); const cg = g.createLinearGradient(w / 2 - c, h / 2 - c, w / 2, h / 2); cg.addColorStop(0, '#ffe780'); cg.addColorStop(1, '#c47c00'); g.fillStyle = cg; g.fill();
  if (o.fn) o.fn(); g.restore(); }
const bokeh = (g, seed, n, col) => { const r = rng(seed); for (let i = 0; i < n; i++) { const x = r() * E.W, y = r() * E.H, s = 8 + r() * 46; glow(g, x, y, s * 2.2, col, 0.1 + r() * 0.16); } };
const blurred = (g, list) => list.forEach(([x, y, s, a, blur]) => { g.save(); g.filter = `blur(${blur}px)`; paper(g, x, y, s, s, a, { blur: 30 }); g.restore(); });
const vignette = (g, a) => { const v = g.createRadialGradient(960, 540, 480, 960, 540, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = v; g.fillRect(0, 0, E.W, E.H); };
const type = (g, s, x, y, size, color) => { g.save(); g.shadowColor = 'rgba(0,0,0,.28)'; g.shadowBlur = 0; g.shadowOffsetY = size * 0.035; text(g, s, x, y, { size, color, family: 'Nunito', weight: 900 }); g.restore(); };

reg('thumbP1', { draw(g) { const gr = g.createLinearGradient(0, 0, E.W, E.H); gr.addColorStop(0, '#1b2a55'); gr.addColorStop(0.5, '#0d1530'); gr.addColorStop(1, '#052430'); g.fillStyle = gr; g.fillRect(0, 0, E.W, E.H);
  glow(g, 560, 520, 950, '#ffb21e', 0.42); glow(g, 1820, 220, 700, '#1ed8ff', 0.4); bokeh(g, 5, 26, '#ffd36a');
  blurred(g, [[1010, 130, 120, 0.4, 9], [190, 960, 150, -0.5, 8]]);
  litFace(g, 1375, 640, 480, [-0.95, 0.1], '#ffb82a', '#27d6ff', -1);
  paper(g, 540, 535, 740, 740, -0.075, { fn: () => { type(g, 'DAY', 0, -150, 230, '#171020'); type(g, '13', 0, 128, 400, '#d8160c'); } });
  blurred(g, [[985, 975, 190, 0.35, 14], [1850, 930, 230, -0.3, 20], [60, 90, 170, 0.6, 16]]); vignette(g, 0.5); } });

reg('thumbP2', { draw(g) { const gr = g.createRadialGradient(960, 420, 60, 960, 480, 1200); gr.addColorStop(0, '#d8202e'); gr.addColorStop(0.45, '#7a0c2c'); gr.addColorStop(1, '#12061c'); g.fillStyle = gr; g.fillRect(0, 0, E.W, E.H);
  bokeh(g, 11, 22, '#ffb060');
  blurred(g, [[250, 230, 150, -0.4, 10], [1690, 300, 175, 0.35, 12], [190, 800, 110, 0.5, 6], [1760, 760, 120, -0.25, 7]]);
  litFace(g, 960, 465, 530, [0, 0.05], '#ffc24a', '#ff8a5a', -1);
  paper(g, 960, 905, 1060, 440, -0.025, { blur: 80, fn: () => { type(g, 'DAY', -150, -10, 250, '#171020'); type(g, '13', 290, -10, 270, '#d8160c'); } });
  // fingers over the top edge of the note
  for (const [hx, hy, a] of [[505, 705, -0.12], [1405, 685, 0.08]]) { g.save(); g.translate(hx, hy); g.rotate(a); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 24; g.shadowOffsetY = 14; for (let i = 0; i < 4; i++) { rr(g, -112 + i * 56, -48 + Math.abs(i - 1.5) * 10, 58, 142, 29); const f = g.createLinearGradient(0, -48, 0, 94); f.addColorStop(0, '#ffe0bc'); f.addColorStop(1, '#eeb084'); g.fillStyle = f; g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); } g.restore(); }
  vignette(g, 0.45); } });
