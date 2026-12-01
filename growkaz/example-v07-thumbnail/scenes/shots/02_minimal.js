// V07 thumbnails, second direction (user 2026-12-01: not the previous pattern; neat, high contrast, stands out):
// flat poster design: one idea, lots of empty space, no rays, no bokeh, no split, no glows. Bottom-right kept free of text.
import { E, registerShot as reg, rr, seg, circle, text } from '/engine/core.js';
import { drawToon, HERO } from '/engine/toon2d.js';
import { creature } from '/engine/creature.js';

const INK = '#0e0b12', RED = '#e8301c';
const poly = (g, p, c) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = c; g.fill(); };
const full = (g, c) => { g.fillStyle = c; g.fillRect(0, 0, 1920, 1080); };
const words = (g, str, x, y, size, color) => text(g, str, x, y, { size, color, family: 'Nunito', weight: 900, align: 'left', spacing: -size * 0.025 });
// the creature as a flat shadow: solid silhouette + two eyes
function shadow(g, x, y, s, col, eye, pupil, look = [-0.9, 0.5]) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col;
  g.beginPath(); g.moveTo(-92, -22); g.bezierCurveTo(-112, -118, -66, -176, 0, -174); g.bezierCurveTo(66, -176, 112, -118, 92, -22); g.bezierCurveTo(70, 6, -70, 6, -92, -22); g.closePath(); g.fill();
  for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * 24, -162); g.quadraticCurveTo(d * 56, -234, d * 98, -226); g.quadraticCurveTo(d * 70, -190, d * 76, -132); g.closePath(); g.fill(); }
  g.lineCap = 'round'; g.lineWidth = 17; g.strokeStyle = col; g.beginPath(); g.moveTo(70, -34); g.bezierCurveTo(144, -18, 160, -80, 128, -112); g.stroke();
  // slanted, angry eyes
  for (const d of [-1, 1]) { g.save(); g.translate(d * 36, -102); g.beginPath(); g.moveTo(-d * -27, -22); g.lineTo(-d * 24, -2); g.quadraticCurveTo(-d * 14, 26, d * 8, 22); g.quadraticCurveTo(d * 30, 12, d * 27, -22); g.closePath(); g.fillStyle = eye; g.fill(); circle(g, look[0] * 9 - d * 3, look[1] * 9 + 2, 7.5, pupil); g.restore(); }
  g.restore();
}
const hero = (g, x, y, s, o = {}) => drawToon(g, { x, y, s, cast: HERO, action: o.action || 'phone', t: 0.6, facing: o.facing ?? 1, yaw: o.yaw ?? 0.35, expr: o.expr || 'bored', look: o.look || [0.4, 0.7] });
const phoneBlock = (g, x, y, s) => { g.save(); g.translate(x, y); g.rotate(-0.16); g.scale(s, s); rr(g, -34, -62, 68, 124, 14); g.fillStyle = INK; g.fill(); rr(g, -26, -52, 52, 104, 8); g.fillStyle = '#7ad8ff'; g.fill(); poly(g, [[-10, -17], [18, 0], [-10, 17]], '#ffffff'); g.restore(); };

// D: YELLOW poster. He scrolls; his shadow on the wall is the creature.
reg('tD', { draw(g) {
  full(g, '#ffcf00'); g.fillStyle = '#f2b200'; g.fillRect(0, 940, 1920, 140);
  shadow(g, 1320, 950, 3.95, INK, '#ffffff', INK, [-0.3, 0.75]);
  poly(g, [[1185, 745], [1235, 805], [1285, 755], [1335, 810], [1385, 755], [1435, 805], [1470, 748], [1430, 860], [1330, 892], [1225, 858]], '#ffffff');
  g.beginPath(); g.moveTo(600, 1000); g.lineTo(820, 925); g.lineTo(1150, 925); g.lineTo(1110, 975); g.closePath(); g.fillStyle = INK; g.fill();   // the shadow joins his feet
  hero(g, 560, 1028, 2.22, { expr: 'bored' }); phoneBlock(g, 676, 718, 1.12);
  words(g, 'BEHIND', 70, 135, 192, INK); words(g, 'YOU.', 70, 312, 192, RED);
} });

// E: WHITE poster. Tiny you, enormous red thing waiting.
reg('tE', { draw(g) {
  full(g, '#f8f4ec'); seg(g, [[-20, 962], [1940, 962]], 10, INK);
  creature(g, 1350, 962, 4.15, 0.4, { glow: false, frozen: true, brows: true, mood: 'hungry', look: [-1, 0.75], color: RED, dark: '#b51c10', light: '#ff6a4a' });
  hero(g, 400, 972, 1.75, { expr: 'bored' }); phoneBlock(g, 488, 730, 0.9);
  words(g, 'NOT', 70, 170, 240, INK); words(g, 'TODAY?', 70, 390, 180, RED);
} });

// F: BLACK poster. Only the eyes and the phone.
reg('tF', { draw(g) {
  full(g, '#07060b');
  shadow(g, 1330, 1135, 4.9, '#c9200f', '#fff4d6', '#07060b', [-0.3, 0.65]);
  hero(g, 430, 1035, 2.25, { expr: 'caughtOut', look: [1, -0.5] }); phoneBlock(g, 548, 712, 1.15);
  words(g, 'DON’T', 70, 150, 190, '#ffffff'); words(g, 'LOOK.', 70, 335, 190, '#ffcf00');
} });
