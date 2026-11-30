// heroheads.js: the REVAMPED cast heads (user 2026-11-30: "hero revamp", then "make face more rounded and upgrade other characters too").
// One shared, original style: a ROUND face, big glossy eyes, thick brows, button nose, rosy cheeks, bold hair shapes.
// toonHead(o) builds a head for the rig's look.head hook (cast19/rig.js); the rig's faceWidth/faceHeight still shape it.
// Head space: skull x -52..52, top -62, chin 56; hair may rise to -100. All 46 emotions, blinking, talking and phonemes work.
// o: { hair: 'mop'|'curls'|'crop'|'fade'|'wave'|'bob'|'long'|'bun', hairCol, cowlick, moustache: 'curl'|'plain', stubble,
//      lashes, freckles, glasses, aged, iris }
const INK = '#1d1418', TAU = Math.PI * 2;
const P = (g, d, fill, w = 2.5, col = INK) => { const p = new Path2D(d); if (fill) { g.fillStyle = fill; g.fill(p); } if (w) { g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(p); } };
const O = (g, x, y, rx, ry, fill, w = 0, col = INK) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (w) { g.lineWidth = w; g.strokeStyle = col; g.stroke(); } };
const clip = (g, d, fn) => { g.save(); g.clip(new Path2D(d)); fn(); g.restore(); };
const blinkK = (c) => (c.options.blink === true || (c.options.autoBlink !== false && ((c.options.time || 0) % 3.7) > 3.55) ? 0.08 : 1);
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const mix = (a, b, k) => { const p = (c) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };

const CHEEK = '#ef8f7a';
// the round face: nearly a circle with soft, slightly wider cheeks
const SKULL = 'M 0 -62 C 36 -62 53 -34 53 -2 C 53 32 32 56 0 56 C -32 56 -53 32 -53 -2 C -53 -34 -36 -62 0 -62 Z';
const MOP = [[-50, -22, 14], [-48, -44, 16], [-34, -62, 17], [-14, -71, 18], [8, -73, 18], [28, -66, 17], [44, -50, 16], [51, -28, 13], [-30, -44, 13], [-8, -52, 14], [14, -52, 14], [32, -44, 13]];
const CURLS = [[-48, -30, 13], [-40, -52, 15], [-20, -66, 16], [4, -70, 16], [26, -64, 15], [44, -48, 14], [50, -28, 12]];

function hairBack(g, o, H) {
  const k = o.hair;
  if (k === 'mop' || k === 'curls') { const set = k === 'mop' ? MOP : CURLS; for (const [x, y, r] of set) O(g, x, y, r + 1.6, r + 1.6, INK); for (const [x, y, r] of set) O(g, x, y, r, r, H); }
  if (k === 'bob') P(g, 'M -60 34 C -70 -44 -40 -80 0 -80 C 40 -80 70 -44 60 34 Q 52 44 40 36 L 40 0 L -40 0 L -40 36 Q -52 44 -60 34 Z', H);
  if (k === 'long') P(g, 'M -62 96 C -74 -44 -42 -82 0 -82 C 42 -82 74 -44 62 96 Q 40 106 30 90 L 30 0 L -30 0 L -30 90 Q -40 106 -62 96 Z', H);
  if (k === 'swoop') P(g, 'M -60 2 C -70 -66 -24 -96 8 -94 C 52 -92 72 -60 60 2 Q 56 14 50 6 L -52 6 Q -56 14 -60 2 Z', H);
  if (k === 'bun') { O(g, 0, -80, 23, 21, H, 2.5); P(g, 'M -12 -86 q 12 -8 24 0', null, 2, mix(H, '#ffffff', 0.3)); }
}
function hairFront(g, o, H, HL) {
  const k = o.hair;
  if (k === 'mop' || k === 'curls') {
    const fr = k === 'mop' ? [[-38, -36, 12], [-19, -43, 13], [1, -46, 13], [21, -43, 12.5], [38, -35, 11.5]] : [[-34, -40, 11], [-12, -46, 12], [10, -46, 12], [32, -40, 11]];
    for (const [x, y, r] of fr) O(g, x, y, r + 1.4, r + 1.4, INK); for (const [x, y, r] of fr) O(g, x, y, r, r, H);
    for (const [x, y, r] of [...(k === 'mop' ? MOP : CURLS).slice(1, 7), ...fr]) P(g, `M ${x - r * 0.45} ${y - r * 0.15} a ${r * 0.5} ${r * 0.5} 0 0 1 ${r * 0.75} -${r * 0.35}`, null, 2.2, HL);
    if (o.cowlick) { const d = 'M 4 -88 C -6 -102 16 -112 22 -100 C 27 -90 14 -86 12 -94 C 11 -98 16 -99 17 -96'; P(g, d, null, 5.5); P(g, d, null, 3, H); }
  }
  if (k === 'crop' || k === 'bun') { const d = 'M -53 -14 C -57 -58 -32 -76 0 -76 C 32 -76 57 -58 53 -14 C 44 -36 24 -46 0 -46 C -24 -46 -44 -36 -53 -14 Z'; P(g, d, H); P(g, 'M -28 -62 q 10 -6 20 -4 M 8 -66 q 12 -2 20 4', null, 2.2, HL); }
  if (k === 'fade') { const d = 'M -52 -22 C -54 -62 -28 -72 0 -72 C 28 -72 54 -62 52 -22 C 38 -44 -38 -44 -52 -22 Z'; P(g, d, H); P(g, 'M -46 -30 l 4 6 M 46 -30 l -4 6 M -20 -60 q 20 -6 40 0', null, 2, HL); }
  if (k === 'wave') { const d = 'M -54 -12 C -60 -64 -10 -84 30 -72 C 56 -64 60 -36 54 -14 C 48 -36 32 -42 14 -38 C 0 -52 -30 -48 -54 -12 Z'; P(g, d, H); P(g, 'M -30 -56 C -12 -72 20 -74 38 -60', null, 2.4, HL); }
  if (k === 'swoop') {
    P(g, 'M -14 -88 L -10 -108 L 2 -90 Z M 6 -92 L 22 -110 L 22 -88 Z M 26 -86 L 44 -98 L 38 -80 Z', H);              // spiky crown tufts
    const d = 'M -56 -6 C -62 -54 -40 -88 -2 -92 C 36 -96 64 -70 58 -16 L 50 -40 L 46 -24 L 36 -44 L 26 -32 L 16 -50 L 4 -38 L -8 -52 L -20 -40 L -30 -50 L -40 -34 L -48 -42 Z';
    P(g, d, H); P(g, 'M -40 -66 C -20 -82 10 -84 34 -72 M -30 -52 C -14 -64 8 -66 26 -58 M 12 -88 q 8 -6 12 -14', null, 2.4, HL);
  }
  if (k === 'bob' || k === 'long') { const d = 'M -54 -8 C -58 -62 -22 -80 0 -80 C 32 -80 58 -60 54 -8 C 46 -30 32 -42 14 -40 Q 4 -30 -6 -42 C -24 -42 -44 -30 -54 -8 Z'; P(g, d, H); P(g, 'M -30 -62 C -14 -74 16 -74 34 -60', null, 2.4, HL); }
}
function eye(g, c, o, x, open, side) {
  if (x === null) return; const e = c.e, k = blinkK(c), r = o.eyeR || 12.5, op = cl(open, 0, 1.5) * k, h = r * 1.08 * Math.min(1.3, op), y = -6;
  if (h < 2.6) { P(g, `M ${x - r} ${y + 1} Q ${x} ${e.curve > 0.15 ? y - 9 : y + 6} ${x + r} ${y + 1}`, null, 3.4); return; }
  const d = `M ${x - r} ${y} a ${r} ${h} 0 1 0 ${2 * r} 0 a ${r} ${h} 0 1 0 ${-2 * r} 0 Z`;
  P(g, d, '#fffdf7', 0);
  clip(g, d, () => {
    const px = x + e.lookX * r * 0.42, py = y + e.lookY * h * 0.35 + 1, pr = (op > 1.25 ? 4.4 : 6.6) * (o.iris2 || 1);
    O(g, px, py, pr, pr * 1.06, o.iris || '#6a3a1c'); O(g, px, py, pr * 0.58, pr * 0.62, '#110a08');
    O(g, px + 2.4 * (o.iris2 || 1), py - 2.8 * (o.iris2 || 1), 2.1 * (o.iris2 || 1), 2.1 * (o.iris2 || 1), '#fff'); O(g, px - 2.2, py + 2.6, 1, 1, '#fff');
    const lid = Math.max(0, 1 - open) * h * 1.25;
    if (lid > 0.5) { g.fillStyle = c.skin; g.fillRect(x - r - 2, y - h - 2, 2 * r + 4, lid + 2); P(g, `M ${x - r - 1} ${y - h + lid} L ${x + r + 1} ${y - h + lid}`, null, 3.2); }
    if (e.lowerLid) { const yl = y + h - e.lowerLid * h * 0.8; g.fillStyle = c.skin; g.fillRect(x - r - 2, yl, 2 * r + 4, h + 4); P(g, `M ${x - r} ${yl} Q ${x} ${yl - 3} ${x + r} ${yl}`, null, 2); }
  });
  P(g, d, null, 2.2);
  P(g, `M ${x - r * side - 1.5 * side} ${y - 1} Q ${x - r * side} ${y - h - 3} ${x + 2 * side} ${y - h - 1.2}`, null, 3.4);
  if (o.lashes) for (const i of [0, 1]) P(g, `M ${x + side * (r - 2 + i * 1)} ${y - h * (0.55 - i * 0.35)} l ${side * 6} ${-4 + i * 2}`, null, 2.4);
  if (o.aged) P(g, `M ${x - r * 0.7} ${y + h + 4} Q ${x} ${y + h + 7} ${x + r * 0.7} ${y + h + 4}`, null, 1.4, '#b07a5e');
}
function brows(g, c, eyes, H, th = 1) {
  const e = c.e;
  eyes.forEach((x, i) => {
    if (x === null) return; const side = i ? 1 : -1, ang = i ? e.browR : e.browL, up = i ? e.browYR : e.browYL, y = -28 + up * 52, s = ang * 26;
    P(g, `M ${x - 13 * side} ${y + s * 0.5 * side + 2} Q ${x} ${y - 6} ${x + 13 * side} ${y - s * 0.5 * side - 1} L ${x + 12 * side} ${y - s * 0.5 * side + 4 * th} Q ${x} ${y - 6 + 6 * th} ${x - 13 * side} ${y + s * 0.5 * side + 2 + 4 * th} Z`, H, 1.6, H);
  });
}
function mouth(g, c, mx, y) {
  const e = c.e, w = c.inProfile ? 8 : 6 + e.width * 22, open = c.open;
  if (open > 0.06) {
    const hh = Math.min(15, 3 + open * 24), l = y - e.curve * 5, r = l - e.asym * 8;
    const d = `M ${mx - w} ${l} Q ${mx} ${y - 2 + e.curve * 6} ${mx + w} ${r} C ${mx + w * 0.95} ${y + hh * 0.75} ${mx + w * 0.5} ${y + hh} ${mx} ${y + hh} C ${mx - w * 0.5} ${y + hh} ${mx - w * 0.95} ${y + hh * 0.75} ${mx - w} ${l} Z`;
    P(g, d, '#4a1c24', 0); clip(g, d, () => { g.fillStyle = '#fffdf6'; g.fillRect(mx - 26, y - 10, 52, 9.5); if (hh > 7) O(g, mx, y + hh + 1, w * 0.5, Math.min(6, hh * 0.42), '#e0747a'); }); P(g, d, null, 2.4);
  } else { P(g, `M ${mx - w} ${y + e.asym * 4} Q ${mx} ${y + e.curve * 40} ${mx + w} ${y - e.asym * 18}`, null, 3.1); if (e.curve > 0.12) for (const sd of [-1, 1]) P(g, `M ${mx + sd * (w + 1)} ${y - 3 - (sd > 0 ? e.asym * 18 : 0)} q ${sd * 3} 3 ${sd * 1} 7`, null, 2); }
}
function moustache(g, c, mx, H, HL, kind) {
  const e = c.e, angry = Math.abs(e.browL - e.browR) > 0.3 && e.curve < 0.05, tip = cl(e.curve * 3.4, -1, 1) * 11, y = 21;
  g.save(); g.translate(mx, y); g.scale(0.86, 0.86); g.translate(-mx, -y);
  for (const d of c.inProfile ? [1] : [-1, 1]) {
    const t = tip + (d > 0 ? e.asym * 14 : 0);
    const shape = kind === 'plain' ? `M ${mx} ${y} C ${mx + d * 12} ${y - 6} ${mx + d * 26} ${y + 1} ${mx + d * 28} ${y + 11 - t * 0.3} C ${mx + d * 18} ${y + 12} ${mx + d * 8} ${y + 9} ${mx} ${y + 8} Z`
      : angry ? `M ${mx} ${y} L ${mx + d * 8} ${y - 5} L ${mx + d * 14} ${y + 2} L ${mx + d * 21} ${y - 4} L ${mx + d * 27} ${y + 4} L ${mx + d * 35} ${y} L ${mx + d * 23} ${y + 11} L ${mx + d * 12} ${y + 7} L ${mx} ${y + 7} Z`
      : `M ${mx} ${y} C ${mx + d * 9} ${y - 8} ${mx + d * 20} ${y + 3} ${mx + d * 27} ${y + 4 - t * 0.4} Q ${mx + d * 36} ${y + 5 - t} ${mx + d * 35} ${y - 6 - t} Q ${mx + d * 46} ${y + 4 - t} ${mx + d * 32} ${y + 12 - t * 0.5} C ${mx + d * 20} ${y + 15} ${mx + d * 8} ${y + 9} ${mx} ${y + 7} Z`;
    P(g, shape, H, 1.8); P(g, `M ${mx + d * 6} ${y + 2} q ${d * 8} -3 ${d * 16} 2`, null, 1.6, HL);
  }
  g.restore();
}
function glasses(g, c, eyes) {
  const y = -6 + (c.e.eyeL > 1.25 ? 3 : 0), col = '#1d1418';
  for (const x of eyes) if (x !== null) { g.save(); g.globalAlpha *= 0.12; O(g, x, y, 16.5, 15.5, '#bfe6ff'); g.restore(); O(g, x, y, 16.5, 15.5, null, 3, col); P(g, `M ${x - 9} ${y - 10} q 4 -3 8 -2`, null, 2, 'rgba(255,255,255,.7)'); }
  if (eyes[0] !== null) { P(g, `M ${eyes[0] + 16} ${y - 3} Q ${(eyes[0] + eyes[1]) / 2} ${y - 8} ${eyes[1] - 16} ${y - 3}`, null, 2.6, col); P(g, `M ${eyes[0] - 16} ${y - 3} L -52 ${y - 6}`, null, 2.6, col); }
  P(g, `M ${eyes[1] + 16} ${y - 3} L ${c.inProfile ? -14 : 52} ${y - 6}`, null, 2.6, col);
}
function cheeks(g, c, o, eyes) {
  const e = c.e;
  for (const x of eyes) if (x !== null) {
    g.save(); g.globalAlpha *= 0.28 + (e.blush || 0) * 0.45; O(g, x + (x < 0 ? -6 : 6), 14, 10, 6, CHEEK); g.restore();
    if (o.freckles) for (const [dx, dy] of [[-4, 11], [1, 14], [5, 10]]) O(g, x + dx + (x < 0 ? -5 : 5), dy, 1.15, 1.15, '#b0663f');
  }
  if (e.tears) for (const x of eyes) if (x !== null) P(g, `M ${x - 7} 5 q -6 12 -3 25 q 5 3 7 -1 q -2 -12 1 -23 Z`, '#9fdcf0', 1.4);
  if (e.sweat) P(g, 'M -44 -26 q -9 13 0 17 q 9 -4 0 -17 Z', '#9fdcf0', 1.5);
}
function ears(g, c) { for (const sd of c.inProfile ? [-1] : [-1, 1]) { const ex = c.inProfile ? -14 : sd * 52; O(g, ex, 4, 9, 12, c.skin, 2.4); P(g, `M ${ex - 2 * sd} -1 q ${5 * sd} 4 ${1 * sd} 10`, null, 1.7, '#c98a6a'); } }

export function toonHead(o = {}) {
  const H = o.hairCol || '#2b1b1c', HL = mix(H, '#ffffff', o.aged ? 0.45 : 0.28);
  return (g, c) => {
    const shade = mix(c.skin, '#7a3a2a', 0.18);
    g.save();
    if (c.back) { hairBack(g, o, H); O(g, 0, -4, 52, 58, c.skin, 2.5); P(g, 'M -54 -6 C -58 -76 58 -76 54 -6 C 50 20 -50 20 -54 -6 Z', H, 2.4); return g.restore(); }
    const pr = c.inProfile, s = pr ? 18 : c.shift * 0.8, eyes = pr ? [null, 24] : [-19 + s, 20 + s], mx = pr ? 30 : s * 0.75;
    g.save(); g.translate(pr ? 6 : c.shift * 0.35, 0); hairBack(g, o, H); g.restore();
    ears(g, c);
    P(g, SKULL, c.skin, 0);
    clip(g, SKULL, () => { g.globalAlpha *= 0.45; P(g, 'M -80 -80 L -36 -80 Q -60 0 -26 50 L -14 80 L -80 80 Z', shade, 0); });
    P(g, SKULL, null, 2.7);
    if (o.stubble) { g.save(); g.globalAlpha *= 0.22; P(g, `M -34 30 Q 0 66 34 30 Q 30 52 0 56 Q -30 52 -34 30 Z`, mix(H, c.skin, 0.2), 0); g.restore(); }
    cheeks(g, c, o, eyes);
    eye(g, c, o, eyes[0], c.e.eyeL, -1); eye(g, c, o, eyes[1], c.e.eyeR, 1);
    const nose = mix(c.skin, '#c86a4a', 0.22);
    const ns = o.nose || 1; O(g, mx + (pr ? 12 : 0), 12, 7.5 * ns, 6 * ns, nose, 2.2 * Math.sqrt(ns)); O(g, mx + (pr ? 10 : -2), 10, 2.2 * ns, 1.6 * ns, 'rgba(255,255,255,.55)');
    if (o.aged) for (const sd of [-1, 1]) P(g, `M ${mx + sd * 22} 22 q ${sd * 4} 8 ${sd * 1} 16`, null, 1.5, '#b07a5e');
    mouth(g, c, mx, o.moustache ? 40 : o.mouthY || 34);
    if (o.moustache) moustache(g, c, mx, H, HL, o.moustache);
    if (o.glasses) glasses(g, c, eyes);
    g.save(); g.translate(pr ? 6 : c.shift * 0.35, 0); hairFront(g, o, H, HL); g.restore();
    brows(g, c, eyes, H, o.browTh || 1);   // brows sit ON the hair so fringes never hide the acting
    g.restore();
  };
}

// the hero (2026-11-30, user: "hero should be young face, completely revamp"): THE KID-NEXT-DOOR, early 20s, no facial hair,
// big eyes, tiny nose, spiky swept fringe with crown tufts. mooch2 stays available as lead_mooch2.
export const young = toonHead({ hair: 'swoop', hairCol: '#2a1d22', eyeR: 14.5, iris2: 1.25, browTh: 0.7, nose: 0.7, mouthY: 31, iris: '#4a2a14' });
// MOOCH 2.0 (previous revamp)
export const mooch2 = toonHead({ hair: 'mop', hairCol: '#2b1b1c', cowlick: true, moustache: 'curl', freckles: true });
export const HERO_HEADS = { mooch2, young };
