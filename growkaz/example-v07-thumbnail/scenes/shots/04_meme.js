// V07 thumbnail from the user's brief (2026-12-01): meme-style 2D, off-white, thick ink, ONE accent (red), one metaphor:
// the thing you avoid hugs you from behind and holds the phone up for you. Custom drawn (not the rig) for exaggeration.
import { E, registerShot as reg, rr, seg, circle, text, rng } from '/engine/core.js';

const INK = '#16101a', RED = '#f0321e', DRED = '#b5160f', PAPER = '#f7f2e8', SKIN = '#ffd9bd', SKIN2 = '#f2b79a', HAIR = '#2b1d1c', TEE = '#2c3552', WHITE = '#fffdf8';
const path = (g, f) => { g.beginPath(); f(g); };
const paint = (g, f, fill, lw = 14, stroke = INK) => { path(g, f); if (lw) { g.lineWidth = lw; g.strokeStyle = stroke; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); } if (fill) { g.fillStyle = fill; g.fill(); } };
const shape = (g, f, fill, lw = 14) => { path(g, f); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); } };
const ell = (x, y, rx, ry, rot = 0) => (g) => g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
// a thick limb with an ink edge
const limb = (g, f, w, col) => { path(g, f); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = w + 28; g.strokeStyle = INK; g.stroke(); path(g, f); g.lineWidth = w; g.strokeStyle = col; g.stroke(); };
// a clawed paw: one ink outline around palm + fingers (union), white claws on the tips
function paw(g, px, py, prx, pry, tips, w) {
  const shapes = (extra, col) => { path(g, ell(px, py, prx + extra / 2, pry + extra / 2)); g.fillStyle = col; g.fill(); for (const [x, y, cx, cy] of tips) { g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(cx, cy, x, y); g.lineCap = 'round'; g.lineWidth = w + extra; g.strokeStyle = col; g.stroke(); } };
  shapes(28, INK); shapes(0, RED);
  for (const [x, y, cx, cy] of tips) { const a = Math.atan2(y - cy, x - cx), ux = Math.cos(a), uy = Math.sin(a), bx = x + ux * w * 0.34, by = y + uy * w * 0.34;
    shape(g, (q) => { q.moveTo(bx - uy * w * 0.27, by + ux * w * 0.27); q.quadraticCurveTo(bx + ux * w * 0.55 - uy * w * 0.16, by + uy * w * 0.55 + ux * w * 0.16, bx + ux * w * 0.82 + uy * w * 0.16, by + uy * w * 0.82 - ux * w * 0.16); q.quadraticCurveTo(bx + ux * w * 0.34 + uy * w * 0.28, by + uy * w * 0.34 - ux * w * 0.28, bx + uy * w * 0.27, by - ux * w * 0.27); q.closePath(); }, WHITE, 8); }
}

function monster(g) {
  const cx = 1330, cy = 650, rx = 520, ry = 520, r = rng(12);
  const fur = (q) => { const n = 46; for (let i = 0; i <= n; i++) { const a = Math.PI * 0.78 + (i / n) * Math.PI * 1.44, k = i % 2 ? 1.0 : 1.085 + r() * 0.03; const x = cx + Math.cos(a) * rx * k, y = cy + Math.sin(a) * ry * k; i ? q.lineTo(x, y) : q.moveTo(x, y); } q.lineTo(1720, 1140); q.lineTo(900, 1140); q.closePath(); };
  // horns
  for (const [d, bx] of [[-1, 1080], [1, 1600]]) shape(g, (q) => { q.moveTo(bx - 80, 270); q.quadraticCurveTo(bx + d * 40, 60, bx + d * 175, 28); q.quadraticCurveTo(bx + d * 95, 150, bx + 90, 245); q.closePath(); }, INK, 16);
  const body = []; path(g, (q) => { const n = 46, rr2 = rng(12); for (let i = 0; i <= n; i++) { const a = Math.PI * 0.78 + (i / n) * Math.PI * 1.44, k = i % 2 ? 1.0 : 1.085 + rr2() * 0.03; body.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); } });
  const draw = (q) => { body.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.lineTo(1650, 1140); q.lineTo(900, 1140); q.closePath(); };
  shape(g, draw, RED, 18);
  g.save(); path(g, draw); g.clip(); shape(g, ell(1890, 760, 330, 620), DRED, 0); g.restore();
  // eyes: huge, tiny pupils fixed on you
  for (const [x, y, rr1, px, py] of [[1265, 345, 112, -34, 30], [1560, 325, 134, -46, 38]]) { shape(g, ell(x, y, rr1, rr1 * 0.96), WHITE, 16); shape(g, ell(x + px, y + py, 27, 31), INK, 0); circle(g, x + px - 9, y + py - 11, 8, WHITE); }
  // heavy brows
  limb(g, (q) => { q.moveTo(1130, 190); q.quadraticCurveTo(1270, 195, 1385, 262); }, 34, INK); limb(g, (q) => { q.moveTo(1420, 250); q.quadraticCurveTo(1550, 140, 1710, 165); }, 40, INK);
  // wide hungry grin
  const grin = (q) => { q.moveTo(1190, 535); q.quadraticCurveTo(1470, 640, 1765, 480); q.quadraticCurveTo(1700, 780, 1450, 780); q.quadraticCurveTo(1255, 770, 1190, 535); q.closePath(); };
  shape(g, grin, '#4a0a12', 0); g.save(); path(g, grin); g.clip();
  for (let i = 0; i < 9; i++) { const x = 1180 + i * 70, top = 545 + Math.sin((i / 8) * Math.PI) * 52 - (i > 5 ? (i - 5) * 24 : 0); shape(g, (q) => { q.moveTo(x - 6, top - 60); q.lineTo(x + 70, top - 66); q.lineTo(x + 34, top + 72 + (i % 2) * 14); q.closePath(); }, WHITE, 9); }
  for (let i = 0; i < 7; i++) { const x = 1250 + i * 76, b = 775 - Math.abs(i - 2.6) * 14; shape(g, (q) => { q.moveTo(x - 4, b + 60); q.lineTo(x + 36, b - 62 - (i % 2) * 12); q.lineTo(x + 76, b + 60); q.closePath(); }, WHITE, 9); }
  g.restore(); path(g, grin); g.lineWidth = 18; g.strokeStyle = INK; g.stroke();
}

function guy(g) {
  // shoulders + neck
  shape(g, (q) => { q.moveTo(640, 1120); q.quadraticCurveTo(665, 905, 850, 870); q.lineTo(1080, 870); q.quadraticCurveTo(1260, 905, 1290, 1120); q.closePath(); }, TEE, 16);
  shape(g, (q) => { q.moveTo(905, 820); q.lineTo(900, 892); q.quadraticCurveTo(965, 940, 1035, 892); q.lineTo(1028, 820); q.closePath(); }, SKIN2, 14);
  // back hair: ink edge first, then fill = one curly outline
  const curls = [[760, 560, 82], [790, 470, 92], [865, 410, 98], [965, 388, 104], [1065, 412, 96], [1138, 475, 86], [1160, 560, 70], [748, 645, 56], [1165, 635, 50], [915, 450, 110], [1030, 465, 105]];
  for (const [x, y, r] of curls) shape(g, ell(x, y, r + 9, r + 9), INK, 0);
  for (const [x, y, r] of curls) shape(g, ell(x, y, r, r), HAIR, 0);
  // ears + face
  for (const x of [740, 1180]) shape(g, ell(x, 665, 38, 52), SKIN, 14);
  shape(g, (q) => { q.moveTo(750, 590); q.quadraticCurveTo(750, 500, 860, 488); q.quadraticCurveTo(965, 505, 1070, 482); q.quadraticCurveTo(1170, 505, 1172, 600); q.quadraticCurveTo(1180, 850, 960, 868); q.quadraticCurveTo(742, 850, 750, 590); q.closePath(); }, SKIN, 14);
  // fringe curls over the forehead
  const front = [[790, 505, 52], [865, 478, 56], [945, 470, 50], [1105, 485, 52], [1035, 462, 48]];
  for (const [x, y, r] of front) shape(g, ell(x, y, r + 7, r + 7), INK, 0);
  for (const [x, y, r] of front) shape(g, ell(x, y, r, r), HAIR, 0);
  for (const [x, y, r] of [[830, 420, 46], [1000, 405, 52], [1100, 455, 36]]) { g.beginPath(); g.arc(x, y, r, 3.5, 5.2); g.lineWidth = 15; g.strokeStyle = '#a8603c'; g.lineCap = 'round'; g.stroke(); }
  // eyes: wide, bloodshot, glued to the screen (down-right)
  for (const [x, y, rx, ry] of [[862, 635, 76, 82], [1056, 630, 88, 96]]) { shape(g, ell(x, y + ry * 0.66, rx * 0.96, ry * 0.58), SKIN2, 0); shape(g, ell(x, y, rx, ry), WHITE, 13);
    g.save(); path(g, ell(x, y, rx - 6, ry - 6)); g.clip(); for (const [a, l] of [[3.3, 0.6], [2.7, 0.5], [3.9, 0.45], [5.9, 0.35]]) { const sx = x + Math.cos(a) * rx, sy = y + Math.sin(a) * ry; seg(g, [[sx, sy], [sx + (x - sx) * l * 0.5 + 8, sy + (y - sy) * l * 0.5 - 7], [sx + (x - sx) * l, sy + (y - sy) * l]], 5, '#e8584a'); } g.restore();
    shape(g, ell(x + 24, y + 30, 21, 24), INK, 0); circle(g, x + 17, y + 20, 8, WHITE); }
  // anxious brows: inner ends up
  limb(g, (q) => { q.moveTo(782, 548); q.quadraticCurveTo(850, 540, 912, 506); }, 20, INK); limb(g, (q) => { q.moveTo(1000, 500); q.quadraticCurveTo(1070, 535, 1150, 540); }, 20, INK);
  // nose
  paint(g, (q) => { q.moveTo(958, 665); q.quadraticCurveTo(925, 735, 975, 738); }, null, 11);
  // forced grin
  const m = (q) => { q.moveTo(872, 790); q.quadraticCurveTo(960, 772, 1060, 786); q.quadraticCurveTo(1030, 852, 955, 846); q.quadraticCurveTo(895, 838, 872, 790); q.closePath(); };
  shape(g, m, WHITE, 0); g.save(); path(g, m); g.clip(); seg(g, [[870, 812], [915, 818], [960, 808], [1010, 818], [1065, 806]], 7, INK); for (const x of [915, 960, 1008]) seg(g, [[x, 775], [x, 850]], 5, INK); g.restore(); path(g, m); g.lineWidth = 13; g.strokeStyle = INK; g.stroke();
  // curled moustache
  shape(g, (q) => { q.moveTo(962, 742); q.bezierCurveTo(925, 722, 878, 748, 850, 772); q.bezierCurveTo(822, 792, 794, 776, 800, 746); q.bezierCurveTo(808, 764, 830, 766, 840, 748); q.bezierCurveTo(870, 706, 928, 700, 964, 718); q.bezierCurveTo(1000, 700, 1062, 706, 1094, 746); q.bezierCurveTo(1104, 764, 1128, 762, 1134, 742); q.bezierCurveTo(1142, 774, 1112, 792, 1082, 772); q.bezierCurveTo(1052, 748, 1002, 722, 962, 742); q.closePath(); }, HAIR, 10);
  // sweat
  for (const [x, y, s] of [[722, 500, 1.15], [690, 625, 0.75]]) shape(g, (q) => { q.moveTo(x, y - 44 * s); q.quadraticCurveTo(x + 34 * s, y + 8 * s, x, y + 22 * s); q.quadraticCurveTo(x - 34 * s, y + 8 * s, x, y - 44 * s); q.closePath(); }, '#dff4ff', 9);
}

function hands(g) {
  // left paw resting on the shoulder, reaching in from behind
  limb(g, (q) => { q.moveTo(600, 1180); q.quadraticCurveTo(600, 1040, 672, 975); }, 96, RED);
  paw(g, 690, 960, 74, 66, [[800, 892, 725, 872], [850, 962, 785, 918], [838, 1038, 805, 985]], 50);
  // right arm holds the phone up to the face
  limb(g, (q) => { q.moveTo(1790, 720); q.bezierCurveTo(1840, 940, 1660, 985, 1480, 930); }, 104, RED);
  g.save(); g.translate(1315, 885); g.rotate(-0.26);
  shape(g, (q) => q.roundRect(-98, -172, 196, 344, 36), INK, 12); shape(g, (q) => q.roundRect(-77, -147, 154, 294, 22), WHITE, 0);
  shape(g, (q) => { q.moveTo(-34, -58); q.lineTo(50, -8); q.lineTo(-34, 42); q.closePath(); }, RED, 8);
  for (let i = 0; i < 3; i++) seg(g, [[-52, 78 + i * 22], [34 - i * 20, 78 + i * 22]], 9, '#c9c2b8'); g.restore();
  paw(g, 1478, 915, 66, 82, [[1372, 836, 1440, 818], [1362, 912, 1420, 898], [1385, 992, 1440, 990]], 48);
}

function art(g) { g.fillStyle = PAPER; g.fillRect(0, 0, 1920, 1080); monster(g); guy(g); hands(g); }
const word = (g, s, x, y, size, color) => text(g, s, x, y, { size, color, family: 'Nunito', weight: 900, align: 'left', spacing: -size * 0.03 });

reg('tJ', { draw(g) { art(g); word(g, 'ONE', 80, 215, 275, INK); word(g, 'MORE?', 80, 445, 200, RED); } });
// no text: the picture alone, centred
reg('tK', { draw(g) { g.fillStyle = PAPER; g.fillRect(0, 0, 1920, 1080); g.save(); g.translate(-250, 0); monster(g); guy(g); hands(g); g.restore(); } });
