// engine/creature.js: the "thing you are running from" (V07). A round tomato-red creature with horns, big eyes, stub feet and a tail.
//   creature(g, x, y(bottom), s, t, { look:[-1..1,-1..1], frozen, mood:'watch'|'hungry'|'sleep', color, squash })
//   s = 1 is about cat size (190 px wide). frozen = no breathing / tail.
import { circle, seg, alpha, glow, rr } from '/engine/core.js';

const INK = '#1d1418';
export function creature(g, x, y, s, t, o = {}) {
  const col = o.color || '#e8432e', dark = o.dark || '#b52a22', light = o.light || '#ff7a58';   // pass color + dark + light together for other people's creatures
  const live = o.frozen ? 0 : 1, br = Math.sin(t * 3.2) * 0.03 * live, sq = o.squash || 0;
  const [lx, ly] = o.look || [0, 0], mood = o.mood || 'watch';
  g.save(); g.translate(x, y);
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(0, 4, 105 * s, 15 * s, 0, 0, 7); g.fill();
  if (o.glow !== false) glow(g, 0, -90 * s, 230 * s, '#ff4a30', 0.16);
  g.scale(s * (1 + sq - br * 0.6), s * (1 - sq + br));
  const stroke = (w = 7) => { g.lineWidth = w / Math.max(1, Math.sqrt(s)); g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); };
  // tail
  const wag = Math.sin(t * 2.4) * 22 * live;
  const tail = () => { g.beginPath(); g.moveTo(66, -34); g.bezierCurveTo(140, -20, 156, -70 + wag * 0.4, 124 + wag * 0.3, -104 + wag); };
  tail(); g.lineCap = 'round'; g.lineWidth = 26; g.strokeStyle = INK; g.stroke(); tail(); g.lineWidth = 15; g.strokeStyle = dark; g.stroke();
  // horns
  for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * 28, -158); g.quadraticCurveTo(d * 52, -214, d * 82, -208); g.quadraticCurveTo(d * 64, -180, d * 68, -142); g.closePath(); g.fillStyle = '#f4d8a8'; g.fill(); stroke(); }
  // body
  const body = () => { g.beginPath(); g.moveTo(-92, -22); g.bezierCurveTo(-112, -118, -66, -176, 0, -174); g.bezierCurveTo(66, -176, 112, -118, 92, -22); g.bezierCurveTo(70, 6, -70, 6, -92, -22); g.closePath(); };
  body(); g.fillStyle = col; g.fill();
  g.save(); body(); g.clip(); g.fillStyle = dark; g.beginPath(); g.ellipse(62, -24, 90, 66, -0.5, 0, 7); g.fill(); g.fillStyle = alpha(light, 0.85); g.beginPath(); g.ellipse(-42, -132, 38, 22, -0.6, 0, 7); g.fill(); g.restore();
  body(); stroke(8);
  // feet
  for (const d of [-1, 1]) { g.beginPath(); g.ellipse(d * 48, -4, 30, 16, 0, 0, 7); g.fillStyle = dark; g.fill(); stroke(); }
  // eyes
  const blink = mood === 'sleep' ? 1 : live && (t % 3.7) > 3.55 ? 1 : 0;
  for (const d of [-1, 1]) {
    const ex = d * 34, ey = -102, r = d < 0 ? 31 : 27;
    if (blink) { seg(g, [[ex - r * 0.8, ey], [ex, ey + 9], [ex + r * 0.8, ey]], 8, INK); continue; }
    g.beginPath(); g.arc(ex, ey, r, 0, 7); g.fillStyle = '#fff6e4'; g.fill(); stroke(6);
    circle(g, ex + lx * r * 0.45, ey + ly * r * 0.45, r * 0.48, INK); circle(g, ex + lx * r * 0.45 - r * 0.16, ey + ly * r * 0.45 - r * 0.18, r * 0.16, '#ffffff');
  }
  if (o.brows) for (const d of [-1, 1]) { const w = d < 0 ? 1.1 : 1; seg(g, [[d * 72, -158 - w * 2], [d * 42, -146], [d * 12, -128]], 13, INK); }   // o.brows: angry, for threats
  // mouth
  if (mood === 'hungry') { g.beginPath(); g.moveTo(-34, -58); g.quadraticCurveTo(0, -10, 34, -58); g.closePath(); g.fillStyle = '#5a1220'; g.fill(); stroke(6); for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * 24, -56); g.lineTo(d * 17, -40); g.lineTo(d * 10, -54); g.closePath(); g.fillStyle = '#fff6e4'; g.fill(); } }
  else seg(g, [[-17, -52], [-6, -46], [6, -46], [17, -52]], 7, INK);
  g.restore();
}
