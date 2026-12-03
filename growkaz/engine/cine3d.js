// cine3d.js: REALISTIC 3D look (Ordinary Mind, user 2026-12-03: no flat cartoon rooms, no text outside its box, no repeated scenes).
// PBR materials + studio reflections + soft shadows. Text goes through fit() so it can never leave its paper/plate.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { E, registerShot, ease, clamp, lerp, rng, noise, text } from '/engine/core.js';
export { THREE, E, registerShot, ease, clamp, lerp, rng, text };
export const smooth = (k) => { k = clamp(k); return k * k * k * (k * (k * 6 - 15) + 10); };
export const outC = (k) => 1 - Math.pow(1 - clamp(k), 3);
export const wAt = (info, w, dflt, n = 0) => { const h = E.words.filter((x) => x.start >= info.shot.start - 0.15 && x.word.toLowerCase().replace(/[^a-z]/g, '') === w)[n]; return h ? h.start - info.shot.start : dflt; };
// ---------- text that always fits (returns the size used) ----------
export function fit(g, s, x, y, maxW, size, color = '#1a1a1a', o = {}) {
  const font = o.font || 'Cambria', weight = o.weight || 700; g.save(); g.font = `${weight} ${size}px "${font}"`; const w = g.measureText(s).width; const k = w > maxW ? maxW / w : 1;
  g.font = `${weight} ${size * k}px "${font}"`; g.fillStyle = color; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; if (o.shadow) { g.shadowColor = o.shadow; g.shadowBlur = o.blur || 24; } g.fillText(s, x, y); g.restore(); return size * k;
}
// ---------- textures ----------
export function ctex(w, h, draw, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t; }
export const wood = (base = '#5a3320', dark = '#2c170c', rep = [1, 1], seed = 5) => ctex(1024, 1024, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(seed); for (let i = 0; i < 420; i++) { const y = r() * h, a = 0.04 + r() * 0.12; g.strokeStyle = r() < 0.6 ? dark : '#a8734a'; g.globalAlpha = a; g.lineWidth = 0.6 + r() * 3; g.beginPath(); const ph = r() * 6, am = 3 + r() * 10; for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x / w * 5 + ph) * am); g.stroke(); } g.globalAlpha = 1; }, rep);
export const speck = (base, amt = 0.08, rep = [1, 1], seed = 3) => ctex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const r = rng(seed); for (let i = 0; i < 9000; i++) { g.fillStyle = r() < 0.5 ? `rgba(0,0,0,${r() * amt})` : `rgba(255,255,255,${r() * amt})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); } }, rep);
export const skyTex = (stops, clouds = 0, seed = 11) => ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); stops.forEach(([p, c]) => gr.addColorStop(p, c)); g.fillStyle = gr; g.fillRect(0, 0, w, h); const r = rng(seed); for (let i = 0; i < clouds; i++) { const x = (i + r()) / clouds * w, y = h * (0.1 + r() * 0.5), s = 60 + r() * 90; for (let k = 0; k < 34; k++) { const u = (r() - 0.5) * 2, px = x + u * s * 1.9, py = y - (1 - Math.abs(u)) * r() * s * 0.35, rr = s * (0.16 + (1 - Math.abs(u)) * 0.26); const c = g.createRadialGradient(px, py, 0, px, py, rr); c.addColorStop(0, 'rgba(255,255,255,.085)'); c.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = c; g.fillRect(px - rr, py - rr, rr * 2, rr * 2); } } });
// share certificate paper
export const certTex = (title = 'SHARE CERTIFICATE', sub = 'Certificate of ownership') => ctex(1200, 800, (g, w, h) => {
  g.fillStyle = '#f5eeda'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2f5d4a'; g.lineWidth = 16; g.strokeRect(44, 44, w - 88, h - 88); g.lineWidth = 3; g.strokeRect(70, 70, w - 140, h - 140);
  g.globalAlpha = 0.35; g.lineWidth = 1.2; for (let i = 0; i < 46; i++) { g.beginPath(); for (let a = 0; a <= 6.3; a += 0.05) { const r = 150 + 46 * Math.sin(a * 9 + i * 0.14); g.lineTo(w / 2 + Math.cos(a + i * 0.137) * r * 1.5, h * 0.56 + Math.sin(a + i * 0.137) * r * 0.8); } g.stroke(); } g.globalAlpha = 1;
  fit(g, title, w / 2, 190, w - 300, 88, '#1d3b30'); fit(g, sub, w / 2, 300, w - 400, 50, '#4a4434', { weight: 400 }); for (let i = 0; i < 3; i++) { g.fillStyle = 'rgba(60,50,36,.45)'; g.fillRect(230, 420 + i * 62, w - 460 - i * 90, 5); }
  g.fillStyle = '#b5362c'; g.beginPath(); for (let i = 0; i < 48; i++) { const a = i / 48 * 6.283, r = i % 2 ? 78 : 68; g.lineTo(w - 260 + Math.cos(a) * r, h - 210 + Math.sin(a) * r); } g.fill(); g.strokeStyle = 'rgba(255,220,200,.6)'; g.lineWidth = 3; g.beginPath(); g.arc(w - 260, h - 210, 50, 0, 7); g.stroke();
});
// ---------- materials ----------
export const M = (color, roughness = 0.7, metalness = 0, o = {}) => new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness, metalness, ...o });
export const brass = () => M('#c9a04e', 0.28, 1), steel = (c = '#aab2bd', r = 0.34) => M(c, r, 1);
export const lit = (c, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) });
const sh = (m, c = true, r = true) => { m.castShadow = c; m.receiveShadow = r; return m; };
const mm = (m) => (typeof m === 'string' ? M(m) : m);
export const rb = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.03) => { const o = sh(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), mm(m))); o.position.set(x, y, z); return o; };
export const bx = (w, h, d, m, x = 0, y = 0, z = 0) => { const o = sh(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm(m))); o.position.set(x, y, z); return o; };
export const cy = (a, b, h, m, x = 0, y = 0, z = 0, n = 40) => { const o = sh(new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, n), mm(m))); o.position.set(x, y, z); return o; };
export const sp = (r, m, x = 0, y = 0, z = 0) => { const o = sh(new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), mm(m))); o.position.set(x, y, z); return o; };
export const pl = (w, h, m, x = 0, y = 0, z = 0) => { const o = sh(new THREE.Mesh(new THREE.PlaneGeometry(w, h), mm(m)), false, true); o.position.set(x, y, z); return o; };
export const la = (pts, m, x = 0, y = 0, z = 0) => { const o = sh(new THREE.Mesh(new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), 64), mm(m))); o.position.set(x, y, z); return o; };
export const floor = (size, m, y = 0) => { const o = pl(size, size, m, 0, y, 0); o.rotation.x = -Math.PI / 2; return o; };
export const grp = (x, y, z, ...k) => { const g = new THREE.Group(); g.position.set(x, y, z); if (k.length) g.add(...k); return g; };
// ---------- stage ----------
let envT = null;
export function set(T, o = {}) {
  const R = T.getRenderer(); if (!envT) { const p = new THREE.PMREMGenerator(R); envT = p.fromScene(new RoomEnvironment(), 0.04).texture; }
  const st = T.stage({ mood: 'dusk', sky: '#888888', fog: o.fog || false, fogColor: o.fogColor || '#fff', fov: o.fov || 32, keyPos: o.keyPos || [-4, 7, 5], keyColor: o.keyColor || '#fff1dc', keyIntensity: o.key ?? 2.2, ambientSky: o.amb || '#dfe8ff', ambient: o.ambient ?? 0.35, bloom: o.bloom ?? 0.12, bloomThreshold: 0.95, shadowSize: o.shadow || 8 });
  st.scene.environment = envT; st.scene.environmentIntensity = o.env ?? 0.45; if (o.bg) st.scene.background = o.bg.isTexture ? o.bg : new THREE.Color(o.bg);
  st.A = (...x) => { st.scene.add(...x); return x[0]; };
  st.point = (c, i, d, x, y, z) => { const l = new THREE.PointLight(c, i, d, 1.8); l.position.set(x, y, z); st.scene.add(l); return l; };
  // camera between two poses on one smooth curve (no jumps) + a breath of handheld
  st.move = (t, dur, a, b, e = smooth) => { const k = e(t / dur), p = [0, 1, 2].map((i) => lerp(a.p[i], b.p[i], k)), l = [0, 1, 2].map((i) => lerp(a.l[i], b.l[i], k)); st.camera.position.set(p[0] + noise(t * 0.5, 3) * 0.012, p[1] + noise(t * 0.5, 8) * 0.01, p[2]); st.camera.lookAt(...l); st.camera.fov = lerp(a.f || o.fov || 32, b.f || o.fov || 32, k); st.camera.updateProjectionMatrix(); };
  return st;
}
// ---------- real footage (image sequences preloaded from project/media) ----------
const load = (u) => new Promise((r) => { const i = new Image(); i.onload = async () => { try { await i.decode(); } catch {} r(i); }; i.onerror = () => r(null); i.src = u; });
export const photo = (n) => load(`/project/media/${n}`);
export const clip = async (dir, n) => (await Promise.all(Array.from({ length: n }, (_, i) => load(`/project/media/${dir}/${String(i + 1).padStart(3, '0')}.jpg`)))).filter(Boolean);
// draw an image so it covers a box (never stretched), focus fx,fy 0..1, zoom z
export function cover(g, img, x, y, w, h, z = 1, fx = 0.5, fy = 0.5) { const s = Math.max(w / img.width, h / img.height) * z, sw = w / s, shh = h / s; const sx = clamp((img.width - sw) * fx, 0, img.width - sw), sy = clamp((img.height - shh) * fy, 0, img.height - shh); g.drawImage(img, sx, sy, sw, shh, x, y, w, h); }
