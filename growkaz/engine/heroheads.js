// heroheads.js: the REVAMPED cast heads (user 2026-11-30). Style target = the user's cast reference sheet
// (docs/CAST_REFERENCE.png): round faces, BIG dark glossy eyes, warm smiles, hair that fits each person, earrings,
// glasses, beards, beanie, scarf, hood. Original procedural drawing, hooked in via look.head (cast19/rig.js).
// Head space: skull x -53..53, top -62, chin 56; hair may rise to -110. Front, 3/4 (c.shift) and a real PROFILE view.
// o: { hair, hairCol, cowlick, moustache:'curl'|'plain', beard:'goatee'|'full', stubble, lashes, freckles, glasses,
//      aged, iris, earrings, beanie, scarf, hood, eyeR, iris2, browTh, nose, mouthY }
const INK = '#1d1418', TAU = Math.PI * 2, GOLD = '#e8a92a';
const P = (g, d, fill, w = 2.5, col = INK) => { const p = new Path2D(d); if (fill) { g.fillStyle = fill; g.fill(p); } if (w) { g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(p); } };
const O = (g, x, y, rx, ry, fill, w = 0, col = INK) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (w) { g.lineWidth = w; g.strokeStyle = col; g.stroke(); } };
const clip = (g, d, fn) => { g.save(); g.clip(new Path2D(d)); fn(); g.restore(); };
const blinkK = (c) => (c.options.blink === true || (c.options.autoBlink !== false && ((c.options.time || 0) % 3.7) > 3.55) ? 0.08 : 1);
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const mix = (a, b, k) => { const p = (c) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const CHEEK = '#ef8f7a';

const SKULL = 'M 0 -62 C 36 -62 53 -34 53 -2 C 53 32 32 56 0 56 C -32 56 -53 32 -53 -2 C -53 -34 -36 -62 0 -62 Z';
// profile skull (facing +x): round cranium, soft jaw, chin forward; the nose is drawn separately
const SKULL_P = 'M 4 -62 C 38 -62 54 -38 54 -6 C 54 22 46 44 26 54 Q 8 60 -10 54 C -40 44 -54 22 -54 -6 C -54 -38 -30 -62 4 -62 Z';
const MOP = [[-50, -22, 14], [-48, -44, 16], [-34, -62, 17], [-14, -71, 18], [8, -73, 18], [28, -66, 17], [44, -50, 16], [51, -28, 13], [-30, -44, 13], [-8, -52, 14], [14, -52, 14], [32, -44, 13]];
const CURLS = [[-48, -30, 13], [-40, -52, 15], [-20, -66, 16], [4, -70, 16], [26, -64, 15], [44, -48, 14], [50, -28, 12]];
const puffs = (g, set, H) => { for (const [x, y, r] of set) O(g, x, y, r + 1.6, r + 1.6, INK); for (const [x, y, r] of set) O(g, x, y, r, r, H); };

// ---------- hair: drawn behind the skull (back) and over it (front) ----------
function hairBack(g, o, H, pr) {
  const k = o.hair;
  if (o.hood) P(g, pr ? 'M -72 66 C -80 30 -70 6 -50 -4 C -30 -10 -10 10 0 40 L 0 66 Z' : 'M -66 66 C -76 36 -66 14 -44 6 Q 0 20 44 6 C 66 14 76 36 66 66 Z', o.hood, 2.6);   // hood lies behind the neck
  if (k === 'mop' || k === 'curls') puffs(g, k === 'mop' ? MOP : CURLS, H);
  if (k === 'bob') P(g, pr ? 'M -64 30 C -72 -44 -30 -80 8 -80 C 40 -80 58 -56 52 -30 L 20 -30 L -30 0 L -30 34 Q -46 44 -64 30 Z' : 'M -62 34 C -72 -44 -40 -80 0 -80 C 40 -80 72 -44 62 34 Q 52 44 40 36 L 40 0 L -40 0 L -40 36 Q -52 44 -62 34 Z', H);
  if (k === 'long') P(g, pr ? 'M -66 100 C -80 -44 -30 -84 8 -84 C 40 -84 60 -56 54 -30 L 20 -30 L -26 20 L -20 96 Q -44 112 -66 100 Z' : 'M -66 100 C -80 -44 -42 -84 0 -84 C 42 -84 80 -44 66 100 Q 44 112 34 94 L 34 0 L -34 0 L -34 94 Q -44 112 -66 100 Z', H);
  if (k === 'bun' || k === 'messybun') { const bx = pr ? -24 : 0, by = k === 'messybun' ? -88 : -82; O(g, bx, by, 24, 21, H, 2.5); P(g, `M ${bx - 13} ${by - 6} q 13 -9 26 0 M ${bx - 10} ${by + 4} q 10 -6 20 0`, null, 2, mix(H, '#ffffff', 0.3));
    if (k === 'messybun') P(g, `M ${bx + 14} ${by - 14} q 14 -10 20 4 M ${bx - 16} ${by - 12} q -12 -10 -18 4`, null, 3, H); }
  if (k === 'braidbun') { const bx = pr ? -24 : 0; for (const [x, y, r] of [[-20, -86, 13], [0, -96, 14], [20, -86, 13], [-10, -76, 11], [10, -76, 11]]) O(g, bx + x, y, r, r, H, 2.4); for (const [x, y] of [[-20, -86], [0, -96], [20, -86]]) P(g, `M ${bx + x - 7} ${y - 3} q 7 -6 14 0 M ${bx + x - 7} ${y + 4} q 7 -6 14 0`, null, 1.6, mix(H, '#ffffff', 0.25));
    for (const sd of pr ? [-1] : [-1, 1]) { const x0 = pr ? -40 : sd * 50; for (let i = 0; i < 5; i++) O(g, x0, 0 + i * 15, 8, 8.5, H, 2.2); } }
  if (k === 'bald') for (const sd of pr ? [-1] : [-1, 1]) puffs(g, [[pr ? -46 : sd * 48, -6, 11], [pr ? -50 : sd * 50, 8, 9], [pr ? -40 : sd * 44, -20, 9]], H);
}
function hairFront(g, o, H, HL, pr) {
  const k = o.hair;
  if (o.beanie) { const d = pr ? 'M 50 -26 C 56 -74 -16 -96 -50 -60 C -60 -46 -60 -32 -58 -20 Z' : 'M -58 -22 C -62 -84 62 -84 58 -22 Z'; P(g, d, o.beanie);
    P(g, pr ? 'M -60 -30 L 54 -36 L 54 -20 L -60 -14 Z' : 'M -60 -34 Q 0 -44 60 -34 L 60 -18 Q 0 -28 -60 -18 Z', mix(o.beanie, '#000000', 0.18)); for (let i = -4; i <= 4; i++) P(g, `M ${i * 12} ${-38 + Math.abs(i)} l 0 14`, null, 1.4, mix(o.beanie, '#ffffff', 0.15)); return; }
  if (k === 'mop' || k === 'curls') {
    const fr = pr ? [[-30, -44, 13], [-8, -50, 13], [14, -48, 12], [30, -40, 10]] : k === 'mop' ? [[-38, -36, 12], [-19, -43, 13], [1, -46, 13], [21, -43, 12.5], [38, -35, 11.5]] : [[-34, -40, 11], [-12, -46, 12], [10, -46, 12], [32, -40, 11]];
    puffs(g, fr, H);
    for (const [x, y, r] of [...(k === 'mop' ? MOP : CURLS).slice(1, 7), ...fr]) P(g, `M ${x - r * 0.45} ${y - r * 0.15} a ${r * 0.5} ${r * 0.5} 0 0 1 ${r * 0.75} -${r * 0.35}`, null, 2.2, HL);
    if (o.cowlick) { const d = 'M 4 -88 C -6 -102 16 -112 22 -100 C 27 -90 14 -86 12 -94 C 11 -98 16 -99 17 -96'; P(g, d, null, 5.5); P(g, d, null, 3, H); }
  }
  if (k === 'tousled') {    // the young hero: natural, soft tousled hair, side-swept fringe with a few loose locks
    P(g, pr ? 'M 56 -22 C 60 -30 60 -40 54 -48 C 52 -74 30 -94 0 -98 C -30 -100 -56 -80 -60 -46 C -62 -24 -58 -8 -52 4 C -48 -24 -22 -44 14 -44 C 32 -44 46 -34 56 -22 Z'
      : 'M -57 -4 C -63 -40 -56 -68 -36 -82 C -24 -98 0 -102 14 -96 C 32 -100 54 -88 57 -70 C 66 -56 64 -32 56 -12 C 53 -28 46 -38 36 -43 C 38 -35 36 -28 31 -24 C 25 -37 14 -44 1 -46 C 3 -38 -1 -31 -7 -27 C -11 -37 -19 -43 -29 -44 C -38 -40 -50 -26 -57 -4 Z', H);
    P(g, pr ? 'M -30 -80 C -10 -90 20 -86 38 -70 M -40 -58 C -24 -68 0 -70 20 -64' : 'M -36 -70 C -20 -84 4 -88 24 -82 M 10 -64 C 24 -68 38 -62 46 -52 M -42 -50 C -32 -60 -18 -64 -6 -62', null, 2.6, HL);
    P(g, pr ? 'M -8 -98 C -4 -108 8 -112 16 -106' : 'M -4 -100 C 0 -110 12 -113 20 -106 M 22 -98 C 28 -104 36 -104 40 -98', null, 4, H);
  }
  if (k === 'crop' || k === 'bun' || k === 'messybun' || k === 'braidbun') { const d = pr ? 'M 50 -26 C 50 -64 10 -80 -24 -74 C -48 -68 -58 -40 -56 -8 C -46 -32 -20 -44 10 -44 C 28 -44 42 -36 50 -26 Z' : 'M -53 -14 C -57 -58 -32 -76 0 -76 C 32 -76 57 -58 53 -14 C 44 -36 24 -46 0 -46 C -24 -46 -44 -36 -53 -14 Z'; P(g, d, H); P(g, 'M -28 -62 q 10 -6 20 -4 M 8 -66 q 12 -2 20 4', null, 2.2, HL);
    if (k === 'messybun' && !pr) P(g, 'M -46 -20 q -6 20 2 34 M 46 -20 q 6 20 -2 34', null, 3, H); }
  if (k === 'sidepart') { const d = pr ? 'M 52 -28 C 54 -70 0 -86 -30 -74 C -52 -64 -60 -36 -56 -10 C -44 -36 -16 -50 20 -48 C 36 -46 46 -38 52 -28 Z' : 'M -55 -10 C -60 -66 -14 -84 26 -76 C 52 -70 60 -44 55 -16 C 50 -34 40 -44 22 -46 C 10 -42 -6 -58 -20 -54 C -38 -48 -50 -34 -55 -10 Z'; P(g, d, H); P(g, pr ? 'M -30 -64 C -10 -74 20 -72 40 -58' : 'M -22 -60 C -12 -70 10 -74 30 -66 M -34 -50 C -26 -56 -18 -58 -12 -56', null, 2.4, HL); }
  if (k === 'fade') { const d = pr ? 'M 48 -30 C 46 -64 0 -78 -30 -70 C -48 -62 -56 -44 -54 -20 C -40 -44 10 -50 48 -30 Z' : 'M -52 -22 C -54 -62 -28 -74 0 -74 C 28 -74 54 -62 52 -22 C 38 -46 -38 -46 -52 -22 Z'; P(g, d, H); for (let i = 0; i < 7; i++) P(g, `M ${-24 + i * 8} ${-64 + Math.abs(i - 3) * 1.5} q 2 -4 4 0`, null, 1.8, HL); }
  if (k === 'pixie') { const d = pr ? 'M 56 -20 L 48 -36 C 40 -70 -10 -86 -40 -68 C -56 -56 -58 -34 -52 -4 L -40 -24 L -30 -12 L -20 -40 C 0 -48 30 -40 56 -20 Z' : 'M -56 -6 C -62 -60 -20 -84 16 -80 C 50 -76 62 -50 56 -16 L 44 -30 L 30 -18 L 26 -40 C 10 -30 -14 -24 -30 -28 L -38 -14 L -44 -30 Z'; P(g, d, H); P(g, 'M -30 -60 C -10 -72 20 -72 40 -58', null, 2.4, HL); }
  if (k === 'bob' || k === 'long') { const d = pr ? 'M 50 -24 C 50 -66 0 -84 -28 -74 C -50 -64 -56 -40 -52 -10 C -40 -38 -10 -50 18 -46 C 34 -44 44 -36 50 -24 Z' : 'M -54 -8 C -58 -62 -22 -80 0 -80 C 32 -80 58 -60 54 -8 C 48 -34 36 -46 16 -48 C 8 -36 -4 -40 -10 -48 C -28 -44 -46 -30 -54 -8 Z'; P(g, d, H); P(g, 'M -30 -62 C -14 -74 16 -74 34 -60', null, 2.4, HL); }
  if (k === 'bald') { P(g, 'M -20 -50 q 12 -6 24 -2', null, 2.6, 'rgba(255,255,255,.55)'); }
}

// ---------- face parts ----------
function eye(g, c, o, x, open, side, pr) {
  if (x === null) return; const e = c.e, k = blinkK(c), r = o.eyeR || 14, rx = pr ? r * 0.72 : r, op = cl(open, 0, 1.5) * k, h = r * 1.1 * Math.min(1.3, op), y = -6;
  if (h < 2.6) { P(g, `M ${x - rx} ${y + 1} Q ${x} ${e.curve > 0.15 ? y - 9 : y + 6} ${x + rx} ${y + 1}`, null, 3.6); return; }
  const d = `M ${x - rx} ${y} a ${rx} ${h} 0 1 0 ${2 * rx} 0 a ${rx} ${h} 0 1 0 ${-2 * rx} 0 Z`;
  P(g, d, '#fffdf7', 0);
  clip(g, d, () => {
    const i2 = o.iris2 || 1.42, px = x + (pr ? 2.5 : e.lookX * rx * 0.36), py = y + e.lookY * h * 0.3 + 1.5, pr2 = (op > 1.25 ? 4.6 : 6.4) * i2;
    O(g, px, py, pr2 * (pr ? 0.8 : 1), pr2 * 1.05, o.iris || '#3a2316'); O(g, px, py + 0.5, pr2 * 0.55 * (pr ? 0.8 : 1), pr2 * 0.6, '#0d0806');
    O(g, px + pr2 * 0.32, py - pr2 * 0.42, pr2 * 0.3, pr2 * 0.3, '#fff'); O(g, px - pr2 * 0.34, py + pr2 * 0.4, pr2 * 0.13, pr2 * 0.13, '#fff');
    const lid = Math.max(0, 1 - open) * h * 1.25;
    if (lid > 0.5) { g.fillStyle = c.skin; g.fillRect(x - rx - 2, y - h - 2, 2 * rx + 4, lid + 2); P(g, `M ${x - rx - 1} ${y - h + lid} L ${x + rx + 1} ${y - h + lid}`, null, 3.4); }
    if (e.lowerLid) { const yl = y + h - e.lowerLid * h * 0.8; g.fillStyle = c.skin; g.fillRect(x - rx - 2, yl, 2 * rx + 4, h + 4); P(g, `M ${x - rx} ${yl} Q ${x} ${yl - 3} ${x + rx} ${yl}`, null, 2); }
  });
  P(g, d, null, 2);
  P(g, `M ${x - rx - 1} ${y - 1} Q ${x - rx + 1} ${y - h - 2.5} ${x} ${y - h - 1.5} Q ${x + rx - 1} ${y - h - 2.5} ${x + rx + 1} ${y - 1}`, null, 3.6);   // bold upper lid line
  if (o.lashes) for (const i of [0, 1]) P(g, `M ${x + side * (rx - 1 - i * 3)} ${y - h * (0.75 + i * 0.2)} l ${side * 6} ${-5 + i}`, null, 2.6);
  if (o.aged) P(g, `M ${x - rx * 0.7} ${y + h + 4} Q ${x} ${y + h + 7} ${x + rx * 0.7} ${y + h + 4}`, null, 1.4, '#b07a5e');
}
function brows(g, c, eyes, H, th = 1) {
  const e = c.e;
  eyes.forEach((x, i) => {
    if (x === null) return; const side = i ? 1 : -1, ang = i ? e.browR : e.browL, up = i ? e.browYR : e.browYL, y = -30 + up * 52, s = ang * 26, w = c.inProfile ? 10 : 13;
    P(g, `M ${x - w * side} ${y + s * 0.5 * side + 2} Q ${x} ${y - 6} ${x + w * side} ${y - s * 0.5 * side - 1} L ${x + (w - 1) * side} ${y - s * 0.5 * side + 4 * th} Q ${x} ${y - 6 + 6 * th} ${x - w * side} ${y + s * 0.5 * side + 2 + 4 * th} Z`, H, 1.6, H);
  });
}
function mouth(g, c, mx, y, pr) {
  const e = c.e, w = pr ? 9 : 7 + e.width * 22, open = c.open, smile = e.curve > 0.12;
  if (open > 0.06 || e.curve > 0.27) {       // big happy faces open into a toothy grin, like the reference sheet
    const op = Math.max(open, e.curve > 0.27 ? 0.32 : 0), hh = Math.min(16, 3 + op * 24), l = y - e.curve * 6, r = l - e.asym * 8, x0 = pr ? mx - 4 : mx - w;
    const d = `M ${x0} ${l} Q ${mx} ${y - 1 + e.curve * 4} ${mx + w} ${r} C ${mx + w * 0.95} ${y + hh * 0.75} ${mx + w * 0.5} ${y + hh} ${mx} ${y + hh} C ${mx - w * 0.5} ${y + hh} ${x0} ${y + hh * 0.75} ${x0} ${l} Z`;
    P(g, d, '#5a1f28', 0); clip(g, d, () => { g.fillStyle = '#fffdf6'; g.fillRect(mx - 28, y - 12, 56, 11 + (smile ? 1 : 0)); if (hh > 7) O(g, mx, y + hh + 1, w * 0.55, Math.min(6.5, hh * 0.42), '#e86f78'); }); P(g, d, null, 2.4);
    if (smile && !pr) for (const sd of [-1, 1]) P(g, `M ${mx + sd * (w + 2)} ${y - 6 - (sd > 0 ? e.asym * 8 : 0)} q ${sd * 3} 3 ${sd * 1} 7`, null, 1.8);
  } else { P(g, pr ? `M ${mx - 2} ${y + 1} Q ${mx + 4} ${y + e.curve * 30} ${mx + w} ${y - e.asym * 10 - e.curve * 6}` : `M ${mx - w} ${y + e.asym * 4} Q ${mx} ${y + e.curve * 40} ${mx + w} ${y - e.asym * 18}`, null, 3.1);
    if (smile && !pr) for (const sd of [-1, 1]) P(g, `M ${mx + sd * (w + 1)} ${y - 3 - (sd > 0 ? e.asym * 18 : 0)} q ${sd * 3} 3 ${sd * 1} 7`, null, 2); }
}
function moustache(g, c, mx, H, HL, kind) {
  const e = c.e, angry = Math.abs(e.browL - e.browR) > 0.3 && e.curve < 0.05, tip = cl(e.curve * 3.4, -1, 1) * 11, y = 21;
  const k = c.inProfile ? 0.5 : 0.86; g.save(); g.translate(mx, y); g.scale(k, 0.86); g.translate(-mx, -y);   // profile: shorter, stays under the nose
  for (const d of c.inProfile ? [1] : [-1, 1]) {
    const t = tip + (d > 0 ? e.asym * 14 : 0);
    const shape = kind === 'plain' ? `M ${mx} ${y} C ${mx + d * 12} ${y - 6} ${mx + d * 26} ${y + 1} ${mx + d * 28} ${y + 11 - t * 0.3} C ${mx + d * 18} ${y + 12} ${mx + d * 8} ${y + 9} ${mx} ${y + 8} Z`
      : angry ? `M ${mx} ${y} L ${mx + d * 8} ${y - 5} L ${mx + d * 14} ${y + 2} L ${mx + d * 21} ${y - 4} L ${mx + d * 27} ${y + 4} L ${mx + d * 35} ${y} L ${mx + d * 23} ${y + 11} L ${mx + d * 12} ${y + 7} L ${mx} ${y + 7} Z`
      : `M ${mx} ${y} C ${mx + d * 9} ${y - 8} ${mx + d * 20} ${y + 3} ${mx + d * 27} ${y + 4 - t * 0.4} Q ${mx + d * 36} ${y + 5 - t} ${mx + d * 35} ${y - 6 - t} Q ${mx + d * 46} ${y + 4 - t} ${mx + d * 32} ${y + 12 - t * 0.5} C ${mx + d * 20} ${y + 15} ${mx + d * 8} ${y + 9} ${mx} ${y + 7} Z`;
    P(g, shape, H, 1.8); P(g, `M ${mx + d * 6} ${y + 2} q ${d * 8} -3 ${d * 16} 2`, null, 1.6, HL);
  }
  g.restore();
}
function beard(g, c, o, mx, H) {
  if (o.beard === 'goatee') P(g, c.inProfile ? `M ${mx - 4} 50 Q ${mx + 6} 68 ${mx + 14} 48 Q ${mx + 4} 54 ${mx - 4} 50 Z` : `M ${mx - 11} 50 Q ${mx} 70 ${mx + 11} 50 Q ${mx} 56 ${mx - 11} 50 Z`, H, 1.8);
  if (o.beard === 'full') P(g, c.inProfile ? 'M -26 30 Q -20 62 14 62 Q 40 60 46 40 Q 30 50 10 48 Q -10 44 -26 30 Z' : 'M -44 20 Q -40 64 0 66 Q 40 64 44 20 Q 34 46 16 48 Q 0 56 -16 48 Q -34 46 -44 20 Z', H, 2);
}
function glasses(g, c, eyes, pr) {
  const y = -6 + (c.e.eyeL > 1.25 ? 3 : 0), col = '#1d1418';
  for (const x of eyes) if (x !== null) { const rx = pr ? 12 : 18, ry = 16.5; g.save(); g.globalAlpha *= 0.12; O(g, x, y, rx, ry, '#bfe6ff'); g.restore(); O(g, x, y, rx, ry, null, 3.4, col); P(g, `M ${x - rx * 0.5} ${y - 10} q 4 -3 8 -2`, null, 2, 'rgba(255,255,255,.7)'); }
  if (!pr) { P(g, `M ${eyes[0] + 18} ${y - 3} Q ${(eyes[0] + eyes[1]) / 2} ${y - 8} ${eyes[1] - 18} ${y - 3}`, null, 2.8, col); P(g, `M ${eyes[0] - 18} ${y - 3} L -53 ${y - 6}`, null, 2.8, col); P(g, `M ${eyes[1] + 18} ${y - 3} L 53 ${y - 6}`, null, 2.8, col); }
  else P(g, `M ${eyes[1] - 12} ${y - 3} L -10 ${y - 2}`, null, 2.8, col);
}
function cheeks(g, c, o, eyes, pr) {
  const e = c.e;
  for (const x of eyes) if (x !== null) {
    const cx = pr ? x - 4 : x + (x < 0 ? -6 : 6); g.save(); g.globalAlpha *= 0.3 + (e.blush || 0) * 0.45; O(g, cx, 14, pr ? 8 : 10, 6, CHEEK); g.restore();
    if (o.freckles) for (const [dx, dy] of [[-4, 11], [1, 14], [5, 10]]) O(g, cx + dx, dy, 1.15, 1.15, '#b0663f');
  }
  if (e.tears) for (const x of eyes) if (x !== null) P(g, `M ${x - 7} 5 q -6 12 -3 25 q 5 3 7 -1 q -2 -12 1 -23 Z`, '#9fdcf0', 1.4);
  if (e.sweat) P(g, pr ? 'M -20 -30 q -9 13 0 17 q 9 -4 0 -17 Z' : 'M -44 -26 q -9 13 0 17 q 9 -4 0 -17 Z', '#9fdcf0', 1.5);
}
function ears(g, c, o) {
  for (const sd of c.inProfile ? [0] : [-1, 1]) { const ex = c.inProfile ? -10 : sd * 52, s2 = sd || -1;
    O(g, ex, 4, 9, 12, c.skin, 2.4); P(g, `M ${ex - 2 * s2} -1 q ${5 * s2} 4 ${1 * s2} 10`, null, 1.7, '#c98a6a');
    if (o.earrings) O(g, ex, 22, 5.5, 6.5, null, 2.6, GOLD); }
}
function scarf(g, c, col, pr) {
  P(g, pr ? 'M -40 44 Q 0 66 40 46 L 42 62 Q 0 84 -42 60 Z' : 'M -48 44 Q 0 70 48 44 L 50 62 Q 0 88 -50 62 Z', col, 2.4);
  if (!pr) P(g, 'M 18 66 L 30 66 L 34 98 L 20 100 Z', col, 2.2);
  P(g, pr ? 'M -30 52 q 30 14 60 0' : 'M -36 54 q 36 16 72 0', null, 1.6, mix(col, '#000000', 0.25));
}

export function toonHead(o = {}) {
  const H = o.hairCol || '#2b1b1c', HL = mix(H, '#ffffff', o.aged ? 0.45 : 0.28);
  return (g, c) => {
    const shade = mix(c.skin, '#7a3a2a', 0.18), pr = c.inProfile;
    g.save();
    if (c.back) { hairBack(g, o, H, false); O(g, 0, -4, 52, 58, c.skin, 2.5);
      if (o.beanie) P(g, 'M -58 -16 C -62 -84 62 -84 58 -16 Z', o.beanie, 2.5); else if (o.hair !== 'bald') P(g, 'M -55 -2 C -60 -80 60 -80 55 -2 C 50 24 -50 24 -55 -2 Z', H, 2.4);
      if (o.scarf) scarf(g, c, o.scarf, false); if (o.hood) P(g, 'M -46 30 C -50 60 50 60 46 30 C 40 70 -40 70 -46 30 Z', o.hood, 2.4); return g.restore(); }
    const s = pr ? 0 : c.shift * 0.8, eyes = pr ? [null, 28] : [-20 + s, 21 + s], mx = pr ? 38 : s * 0.75;
    g.save(); if (!pr) g.translate(c.shift * 0.35, 0); hairBack(g, o, H, pr); g.restore();
    const SK = pr ? SKULL_P : SKULL;
    if (!pr) ears(g, c, o);
    P(g, SK, c.skin, 0);
    clip(g, SK, () => { g.globalAlpha *= 0.45; P(g, pr ? 'M -80 -80 L -30 -80 Q -54 0 -40 50 L -30 80 L -80 80 Z' : 'M -80 -80 L -36 -80 Q -60 0 -26 50 L -14 80 L -80 80 Z', shade, 0); });
    P(g, SK, null, 2.7);
    if (pr) { ears(g, c, o); P(g, 'M 50 -2 Q 66 8 52 18', c.skin, 2.5); P(g, 'M 53 0 L 53 16', null, 3, c.skin); }   // profile nose bump
    if (o.stubble) { g.save(); g.globalAlpha *= 0.22; P(g, pr ? 'M -20 34 Q 10 66 46 34 Q 40 56 10 58 Q -10 54 -20 34 Z' : 'M -34 30 Q 0 66 34 30 Q 30 52 0 56 Q -30 52 -34 30 Z', mix(H, c.skin, 0.2), 0); g.restore(); }
    cheeks(g, c, o, eyes, pr);
    eye(g, c, o, eyes[0], c.e.eyeL, -1, pr); eye(g, c, o, eyes[1], c.e.eyeR, 1, pr);
    const nose = mix(c.skin, '#c86a4a', 0.22), ns = o.nose || 0.8;
    if (!pr) { O(g, mx, 12, 7.5 * ns, 6 * ns, nose, 2.2 * Math.sqrt(ns)); O(g, mx - 2, 10, 2.2 * ns, 1.6 * ns, 'rgba(255,255,255,.55)'); }
    if (o.aged && !pr) for (const sd of [-1, 1]) P(g, `M ${mx + sd * 24} 22 q ${sd * 4} 8 ${sd * 1} 16`, null, 1.5, '#b07a5e');
    beard(g, c, o, mx, H);
    mouth(g, c, mx, o.moustache ? 40 : o.mouthY || 33, pr);
    if (o.moustache) moustache(g, c, pr ? mx + 2 : mx, H, HL, o.moustache);
    if (o.glasses) glasses(g, c, eyes, pr);
    g.save(); if (!pr) g.translate(c.shift * 0.35, 0); hairFront(g, o, H, HL, pr); g.restore();
    brows(g, c, eyes, H, o.browTh || 1);     // brows sit ON the hair so fringes never hide the acting
    if (o.scarf) scarf(g, c, o.scarf, pr);
    g.restore();
  };
}

// the hero (user 2026-11-30: young face, complete revamp, style of docs/CAST_REFERENCE.png): natural tousled dark hair, big eyes,
// coral jacket over a white tee. mooch2 stays available as lead_mooch2.
export const young = toonHead({ hair: 'tousled', hairCol: '#2a1d1c', browTh: 0.8, nose: 0.7, mouthY: 31 });   // natural hair, no hood (user 2026-11-30)
export const mooch2 = toonHead({ hair: 'mop', hairCol: '#2b1b1c', cowlick: true, moustache: 'curl', freckles: true });
export const HERO_HEADS = { mooch2, young };
