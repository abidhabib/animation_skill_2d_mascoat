// heroheads.js: the REVAMPED Thinkle Show hero (user 2026-11-30: "you are allowed to make hero revamp").
// "MOOCH 2.0": keeps the brand (the curled moustache that acts) but a new, bolder head: bean skull, big curly mop with one
// signature cowlick spiral, big glossy eyes, thick brows, button nose, freckles, rosy cheeks. Original design.
// Hooked in through look.head (cast19/rig.js). Head space: chin about y 50, ears x +-46, hair up to y -85.
// Driven by the rig emotion values, so all 46 emotions, blinking, talking and phonemes work.
const INK = '#1d1418', TAU = Math.PI * 2;
const P = (g, d, fill, w = 2.5, col = INK) => { const p = new Path2D(d); if (fill) { g.fillStyle = fill; g.fill(p); } if (w) { g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(p); } };
const O = (g, x, y, rx, ry, fill, w = 0, col = INK) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (w) { g.lineWidth = w; g.strokeStyle = col; g.stroke(); } };
const clip = (g, d, fn) => { g.save(); g.clip(new Path2D(d)); fn(); g.restore(); };
const blinkK = (c) => (c.options.blink === true || (c.options.autoBlink !== false && ((c.options.time || 0) % 3.7) > 3.55) ? 0.08 : 1);
const cl = (v, a, b) => Math.max(a, Math.min(b, v));

const HAIR = '#2b1b1c', HAIR_L = '#6a4430', SHADE = '#e2a888', CHEEK = '#ef8f7a', NOSE = '#efb08e';
const SKULL = 'M -45 -26 C -49 -68 49 -68 46 -26 C 50 8 45 40 24 51 Q 0 60 -24 51 C -45 40 -50 8 -45 -26 Z';
// curl puffs of the mop: [x, y, r]
const PUFFS = [[-46, -24, 13], [-44, -44, 15], [-32, -60, 16], [-14, -68, 17], [6, -70, 17], [25, -64, 16], [40, -50, 15], [47, -30, 12], [-30, -42, 12], [-10, -50, 13], [12, -50, 13], [30, -42, 12]];

function hair(g, c, front) {
  const s = c.inProfile ? 6 : c.shift * 0.35;
  g.save(); g.translate(s, 0);
  if (!front) { for (const [x, y, r] of PUFFS) O(g, x, y, r + 1.6, r + 1.6, INK); for (const [x, y, r] of PUFFS) O(g, x, y, r, r, HAIR); return g.restore(); }
  // fringe: a row of curls over the forehead, then highlights and the signature cowlick spiral on top
  const fr = [[-34, -36, 11], [-17, -42, 12], [1, -44, 12], [19, -41, 11.5], [35, -34, 10.5]];
  for (const [x, y, r] of fr) O(g, x, y, r + 1.4, r + 1.4, INK); for (const [x, y, r] of fr) O(g, x, y, r, r, HAIR);
  for (const [x, y, r] of [...PUFFS.slice(1, 8), ...fr]) P(g, `M ${x - r * 0.45} ${y - r * 0.15} a ${r * 0.5} ${r * 0.5} 0 0 1 ${r * 0.75} -${r * 0.35}`, null, 2.2, HAIR_L);
  P(g, 'M 2 -84 C -8 -98 14 -108 20 -96 C 25 -86 12 -82 10 -90 C 9 -94 14 -95 15 -92', null, 5.5, INK);
  P(g, 'M 2 -84 C -8 -98 14 -108 20 -96 C 25 -86 12 -82 10 -90 C 9 -94 14 -95 15 -92', null, 3, HAIR);
  g.restore();
}
function eye(g, c, x, open, side) {
  if (x === null) return; const e = c.e, k = blinkK(c), r = 12.5, op = cl(open, 0, 1.5) * k, h = r * 1.08 * Math.min(1.3, op), y = -5;
  if (h < 2.6) { P(g, `M ${x - r} ${y + 1} Q ${x} ${e.curve > 0.15 ? y - 9 : y + 6} ${x + r} ${y + 1}`, null, 3.4); return; }
  const d = `M ${x - r} ${y} a ${r} ${h} 0 1 0 ${2 * r} 0 a ${r} ${h} 0 1 0 ${-2 * r} 0 Z`;
  P(g, d, '#fffdf7', 0);
  clip(g, d, () => {
    const px = x + e.lookX * r * 0.42, py = y + e.lookY * h * 0.35 + 1, pr = op > 1.25 ? 4.4 : 6.6;
    O(g, px, py, pr, pr * 1.06, '#6a3a1c'); O(g, px, py, pr * 0.58, pr * 0.62, '#110a08');
    O(g, px + 2.4, py - 2.8, 2.1, 2.1, '#fff'); O(g, px - 2.2, py + 2.6, 1, 1, '#fff');
    const lid = Math.max(0, 1 - open) * h * 1.25;                       // heavy lids for teasing / deadpan / tired
    if (lid > 0.5) { g.fillStyle = c.skin; g.fillRect(x - r - 2, y - h - 2, 2 * r + 4, lid + 2); P(g, `M ${x - r - 1} ${y - h + lid} L ${x + r + 1} ${y - h + lid}`, null, 3.2); }
    if (e.lowerLid) { const yl = y + h - e.lowerLid * h * 0.8; g.fillStyle = c.skin; g.fillRect(x - r - 2, yl, 2 * r + 4, h + 4); P(g, `M ${x - r} ${yl} Q ${x} ${yl - 3} ${x + r} ${yl}`, null, 2); }
  });
  P(g, d, null, 2.2);
  P(g, `M ${x - r - 1.5} ${y - 1} Q ${x - r} ${y - h - 3} ${x + 2 * side} ${y - h - 1.2}`, null, 3.4);   // thick upper lash line on the outer side
}
function brows(g, c, eyes) {
  const e = c.e;
  eyes.forEach((x, i) => {
    if (x === null) return; const side = i ? 1 : -1, ang = i ? e.browR : e.browL, up = i ? e.browYR : e.browYL, y = -27 + up * 52, s = ang * 26;
    P(g, `M ${x - 13 * side} ${y + s * 0.5 * side + 2} Q ${x} ${y - 6} ${x + 13 * side} ${y - s * 0.5 * side - 1} L ${x + 12 * side} ${y - s * 0.5 * side + 4} Q ${x} ${y} ${x - 13 * side} ${y + s * 0.5 * side + 6} Z`, HAIR, 1.6, HAIR);
  });
}
function mouth(g, c, mx, y) {
  const e = c.e, w = c.inProfile ? 8 : 6 + e.width * 22, open = c.open;
  if (open > 0.06) {
    const hh = Math.min(15, 3 + open * 24), l = y - e.curve * 5, r = l - e.asym * 8;
    const d = `M ${mx - w} ${l} Q ${mx} ${y - 2 + e.curve * 6} ${mx + w} ${r} C ${mx + w * 0.95} ${y + hh * 0.75} ${mx + w * 0.5} ${y + hh} ${mx} ${y + hh} C ${mx - w * 0.5} ${y + hh} ${mx - w * 0.95} ${y + hh * 0.75} ${mx - w} ${l} Z`;
    P(g, d, '#4a1c24', 0); clip(g, d, () => { g.fillStyle = '#fffdf6'; g.fillRect(mx - 26, y - 10, 52, 9.5); if (hh > 7) O(g, mx, y + hh + 1, w * 0.5, Math.min(6, hh * 0.42), '#e0747a'); }); P(g, d, null, 2.4);
  } else { P(g, `M ${mx - w} ${y + e.asym * 4} Q ${mx} ${y + e.curve * 40} ${mx + w} ${y - e.asym * 18}`, null, 3.1); if (e.curve > 0.12) for (const sd of [-1, 1]) P(g, `M ${mx + sd * (w + 1)} ${y - 3 - (sd > 0 ? e.asym * 18 : 0)} q ${sd * 3} 3 ${sd * 1} 7`, null, 2, INK); }
}
function moustache(g, c, mx) {
  const e = c.e, angry = e.browL - e.browR > 0.3 || e.browR - e.browL > 0.3 && e.curve < 0, tip = cl(e.curve * 3.4, -1, 1) * 11, y = 20;
  g.save(); g.translate(mx, y); g.scale(0.86, 0.86); g.translate(-mx, -y);
  for (const d of c.inProfile ? [1] : [-1, 1]) {
    const t = tip + (d > 0 ? e.asym * 14 : 0);
    const shape = angry
      ? `M ${mx} ${y} L ${mx + d * 8} ${y - 5} L ${mx + d * 14} ${y + 2} L ${mx + d * 21} ${y - 4} L ${mx + d * 27} ${y + 4} L ${mx + d * 35} ${y} L ${mx + d * 23} ${y + 11} L ${mx + d * 12} ${y + 7} L ${mx} ${y + 7} Z`
      : `M ${mx} ${y} C ${mx + d * 9} ${y - 8} ${mx + d * 20} ${y + 3} ${mx + d * 27} ${y + 4 - t * 0.4} Q ${mx + d * 36} ${y + 5 - t} ${mx + d * 35} ${y - 6 - t} Q ${mx + d * 46} ${y + 4 - t} ${mx + d * 32} ${y + 12 - t * 0.5} C ${mx + d * 20} ${y + 15} ${mx + d * 8} ${y + 9} ${mx} ${y + 7} Z`;
    P(g, shape, HAIR, 1.8); P(g, `M ${mx + d * 6} ${y + 2} q ${d * 8} -3 ${d * 16} 2`, null, 1.6, HAIR_L);
  }
  g.restore();
}
function extras(g, c, eyes) {
  const e = c.e;
  for (const x of eyes) if (x !== null) { g.save(); g.globalAlpha *= 0.3 + (e.blush || 0) * 0.45; O(g, x + (x < 0 ? -5 : 5), 15, 9, 5.5, CHEEK); g.restore(); for (const [dx, dy] of [[-4, 12], [1, 15], [5, 11]]) O(g, x + dx + (x < 0 ? -4 : 4), dy, 1.15, 1.15, '#b0663f'); }
  if (e.tears) for (const x of eyes) if (x !== null) P(g, `M ${x - 7} 6 q -6 12 -3 25 q 5 3 7 -1 q -2 -12 1 -23 Z`, '#9fdcf0', 1.4);
  if (e.sweat) P(g, 'M -40 -24 q -9 13 0 17 q 9 -4 0 -17 Z', '#9fdcf0', 1.5);
}
function ears(g, c) { for (const sd of c.inProfile ? [-1] : [-1, 1]) { const ex = c.inProfile ? -12 : sd * 46; O(g, ex, 2, 9, 12, c.skin, 2.4); P(g, `M ${ex - 2 * sd} -3 q ${5 * sd} 4 ${1 * sd} 10`, null, 1.7, '#c98a6a'); } }

export function mooch2(g, c) {
  g.save();
  if (c.back) { O(g, 0, -4, 47, 54, c.skin, 2.5); hair(g, c, false); P(g, 'M -48 -20 C -52 30 52 30 48 -20 Z', HAIR, 2.4); return g.restore(); }
  const pr = c.inProfile, s = pr ? 18 : c.shift * 0.8, eyes = pr ? [null, 22] : [-17 + s, 19 + s], mx = pr ? 28 : s * 0.75;
  hair(g, c, false); ears(g, c);
  P(g, SKULL, c.skin, 0);
  clip(g, SKULL, () => { g.globalAlpha *= 0.5; P(g, 'M -70 -80 L -32 -80 Q -54 0 -24 46 L -12 70 L -70 70 Z', SHADE, 0); });
  P(g, SKULL, null, 2.7);
  extras(g, c, eyes);
  eye(g, c, eyes[0], c.e.eyeL, -1); eye(g, c, eyes[1], c.e.eyeR, 1);
  brows(g, c, eyes);
  O(g, mx + (pr ? 12 : 0), 10, 7.5, 6, NOSE, 2.2); O(g, mx + (pr ? 10 : -2), 8, 2.2, 1.6, '#fff4ea');   // button nose
  mouth(g, c, mx, 40);
  moustache(g, c, mx);
  hair(g, c, true);
  g.restore();
}
export const HERO_HEADS = { mooch2 };
