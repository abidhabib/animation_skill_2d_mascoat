// V07 thumbnails (3 concepts for Test & Compare): lit hero + the red creature, big 2-word text, bottom-right kept clear.
import { E, registerShot as reg, rr, seg, circle, glow, alpha, text, rng } from '/engine/core.js';
import { bigToonFace, HERO } from '/engine/toon2d.js';
import { creature } from '/engine/creature.js';

const INK = '#12101c';
const poly = (g, p) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
// draw a subject on its own layer so light and shade stay on it, then drop it in with a rim glow and soft shadow
function lit(g, cx, cy, r, draw, o) {
  const c = document.createElement('canvas'); c.width = E.outW; c.height = E.outH; const x = c.getContext('2d'), side = o.side; x.setTransform(E.PX, 0, 0, E.PX, 0, 0); draw(x);
  x.globalCompositeOperation = 'source-atop';
  const sh = x.createLinearGradient(cx + side * r * 1.1, 0, cx - side * r * 1.1, 0); sh.addColorStop(0, alpha(o.shade, 0)); sh.addColorStop(0.5, alpha(o.shade, 0.02)); sh.addColorStop(1, alpha(o.shade, o.deep)); x.fillStyle = sh; x.fillRect(0, 0, 1920, 1080);
  const k = x.createRadialGradient(cx + side * r, cy, 0, cx + side * r, cy, r * 1.5); k.addColorStop(0, alpha(o.key, 0.24)); k.addColorStop(1, alpha(o.key, 0)); x.fillStyle = k; x.fillRect(0, 0, 1920, 1080);
  g.save(); g.shadowColor = alpha(o.rim, 0.95); g.shadowBlur = 46 * E.PX; g.shadowOffsetX = -side * 14 * E.PX; g.drawImage(c, 0, 0, 1920, 1080); g.restore();
  g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 55 * E.PX; g.shadowOffsetY = 24 * E.PX; g.drawImage(c, 0, 0, 1920, 1080); g.restore();
}
const face = (g, cx, cy, r, expr, look, o) => lit(g, cx, cy, r, (x) => bigToonFace(x, cx, cy, r, { cast: HERO, expr, t: 0.5, look }), o);
const beast = (g, x, y, s, o, light) => lit(g, x, y - 100 * s, 130 * s, (c) => creature(c, x, y, s, 0.4, { glow: false, frozen: true, ...o }), light);
const rays = (g, x, y, a, n = 22) => { g.save(); g.translate(x, y); for (let i = 0; i < n; i++) { g.rotate((Math.PI * 2) / n); const l = g.createRadialGradient(0, 0, 60, 0, 0, 1400); l.addColorStop(0, `rgba(255,255,255,${a})`); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1400, -0.055, 0.055); g.closePath(); g.fill(); } g.restore(); };
const bokeh = (g, seed, n, col, x0 = 0, w = 1920) => { const r = rng(seed); for (let i = 0; i < n; i++) glow(g, x0 + r() * w, r() * 1080, 20 + r() * 80, col, 0.12 + r() * 0.18); };
const bg = (g, x, y, stops, rad = 1200) => { const gr = g.createRadialGradient(x, y, 40, x, y, rad); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); g.fillStyle = gr; g.fillRect(0, 0, 1920, 1080); };
const label = (g, s, x, y, top, bottom, size = 200, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 26 * E.PX; g.shadowOffsetY = 12 * E.PX; text(g, s, 0, 0, { size, color: INK, stroke: size * 0.16, strokeColor: INK, family: 'Nunito', weight: 900 }); g.shadowColor = 'transparent'; const f = g.createLinearGradient(0, -size * 0.4, 0, size * 0.4); f.addColorStop(0, top); f.addColorStop(1, bottom); text(g, s, 0, 0, { size, color: f, family: 'Nunito', weight: 900 }); g.restore(); };
const vig = (g, a = 0.35) => { const v = g.createRadialGradient(960, 540, 660, 960, 540, 1300); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = v; g.fillRect(0, 0, 1920, 1080); };
const phone = (g, x, y, s, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); glow(g, 0, 0, 230, '#8ad8ff', 0.32); rr(g, -105, -190, 210, 380, 40); g.fillStyle = '#16131f'; g.fill(); g.lineWidth = 9; g.strokeStyle = '#ffffff'; g.stroke(); rr(g, -86, -165, 172, 330, 24); const f = g.createLinearGradient(0, -165, 0, 165); f.addColorStop(0, '#d8f6ff'); f.addColorStop(1, '#4ab4ff'); g.fillStyle = f; g.fill(); poly(g, [[-34, -52], [58, 0], [-34, 52]]); g.fillStyle = '#ffffff'; g.fill(); for (const d of [-1]) { g.beginPath(); g.ellipse(d * 92, 118, 46, 78, 0.35, 0, 7); g.fillStyle = '#f6cdb0'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); } g.restore(); };

// A: the user's split layout. Gold = Monday (tiny creature), purple = Thursday (huge creature)
reg('tA', { draw(g) {
  bg(g, 470, 620, ['#fff3b8', '#ffbe2e', '#e06a08']); rays(g, 470, 660, 0.4); bokeh(g, 3, 16, '#ffffff', 0, 950);
  face(g, 360, 740, 290, 'smirk', [0.8, 0.35], { side: -1, shade: '#7a2a00', deep: 0.2, key: '#fff0b0', rim: '#fff6c8' });
  beast(g, 790, 1050, 1.25, { look: [-1, -0.2] }, { side: -1, shade: '#5a1000', deep: 0.25, key: '#fff0b0', rim: '#ffffff' });
  g.save(); poly(g, [[1065, -20], [1960, -20], [1960, 1100], [855, 1100]]); g.clip(); bg(g, 1500, 600, ['#8a2ad0', '#350a6a', '#0c021e']); bokeh(g, 9, 18, '#e04aff', 940, 980); glow(g, 1500, 620, 700, '#ff3a5a', 0.4);
  beast(g, 1590, 1110, 4.6, { look: [-0.9, 0.45], mood: 'hungry', brows: true }, { side: -1, shade: '#2a0220', deep: 0.4, key: '#ff9ac0', rim: '#e04aff' });
  face(g, 1095, 885, 185, 'caughtOut', [0.9, -0.5], { side: 1, shade: '#14043a', deep: 0.4, key: '#ff7ab8', rim: '#35c8ff' }); g.restore();
  g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 40 * E.PX; seg(g, [[1065, -20], [855, 1100]], 26, '#ffffff'); g.restore();
  g.save(); g.translate(962, 520); circle(g, 0, 0, 84, '#ffffff'); circle(g, 0, 0, 66, '#e8431e'); poly(g, [[-36, -13], [4, -13], [4, -36], [40, 0], [4, 36], [4, 13], [-36, 13]]); g.fillStyle = '#ffffff'; g.fill(); g.restore();
  label(g, 'MONDAY', 480, 165, '#ffffff', '#fff1c0', 185); label(g, 'THURSDAY', 1470, 165, '#fff27a', '#ffb800', 168);
  vig(g); } });

// B: one scene. Lit hero with phone bottom-left, the creature looming behind. "ONE MORE?"
reg('tB', { draw(g) {
  bg(g, 1300, 520, ['#3a6ae0', '#1a247c', '#05061e']); rays(g, 1300, 520, 0.1); bokeh(g, 5, 26, '#6ad0ff'); glow(g, 1350, 640, 780, '#ff3a2a', 0.5);
  beast(g, 1360, 1135, 5.0, { look: [-0.95, 0.25], mood: 'hungry', brows: true }, { side: -1, shade: '#2a0214', deep: 0.42, key: '#ffd0a0', rim: '#ff5a3a' });
  face(g, 480, 725, 330, 'caughtOut', [0.9, 0], { side: 1, shade: '#061448', deep: 0.34, key: '#8ae0ff', rim: '#6ad8ff' });
  phone(g, 850, 905, 0.95, 0.22);
  label(g, 'ONE MORE?', 590, 175, '#fff27a', '#ffb800', 215, -0.035);
  vig(g, 0.4); } });

// C: it fills the room and talks. Huge open mouth, tiny hero, "FEED ME."
reg('tC', { draw(g) {
  bg(g, 960, 620, ['#ffd45a', '#ff7a1e', '#a81e14'], 1300); rays(g, 1180, 640, 0.26); bokeh(g, 11, 14, '#fff0b0');
  beast(g, 1230, 1190, 6.0, { look: [-1, 0.75], mood: 'hungry', brows: true }, { side: -1, shade: '#3a0414', deep: 0.35, key: '#fff0b0', rim: '#fff2d0' });
  face(g, 350, 825, 250, 'worried', [0.95, -0.5], { side: 1, shade: '#3a0a30', deep: 0.3, key: '#fff0b0', rim: '#ffffff' });
  label(g, 'FEED', 340, 190, '#ffffff', '#fff1c0', 250, -0.05); label(g, 'ME.', 340, 440, '#fff27a', '#ffb800', 250, -0.05);
  vig(g); } });
