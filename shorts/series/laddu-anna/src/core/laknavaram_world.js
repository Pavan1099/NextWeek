// ₹500 Mein Bharat set (Ep 7): Laknavaram Lake at dusk. Shore (grass, y 0) for z > -2; lake water (y -0.35) beyond.
// A colourful hanging bridge runs from the shore (z -2) out to a wooded island (z -24) along -z, centred on x 0.
// Deck height: deckY(z). Low sun on the -x side (side shots from +x look into the sunset).
import * as THREE from 'three';
import * as WD from './world.js';
import { canvasTex, mat } from './world.js';
const box = (w, h, d, m, x, y, z, p) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; if (p) p.add(b); return b; };
const cyl = (r1, r2, h, m, x, y, z, p, seg = 16) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m); c.position.set(x, y, z); c.castShadow = c.receiveShadow = true; if (p) p.add(c); return c; };
const glow = (col, i = 1.6) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: i });
export const BR = { z0: -2, z1: -24, y: 1.25, sag: 0.38, hw: 0.85 };
export const deckY = (z) => { const s = Math.min(1, Math.max(0, (BR.z0 - z) / (BR.z0 - BR.z1))); return BR.y - Math.sin(s * Math.PI) * BR.sag; };
const tube = (pts, r, m) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 6), m);

export function laknavaram(E) {
  const scene = new THREE.Scene();
  WD.sky(scene, { top: '#5B3FC4', horizon: '#FF9A5C', ground: '#FF9A5C' });
  const sun = WD.sunlight(scene, E, { col: '#FFC48A', i: 2.6, pos: [-16, 8, -4], target: [0, 0, -10], box: 20, sky: '#FFB8C8', ground: '#7A4A8A', hemi: 1.4, env: 0.3 });
  sun.key.shadow.camera.far = 90; sun.key.shadow.camera.updateProjectionMatrix();
  scene.fog = new THREE.Fog('#FFA27A', 70, 220);
  // low sun disc + halo + pink clouds, on the -x side
  const sd = new THREE.Mesh(new THREE.CircleGeometry(8, 40), new THREE.MeshBasicMaterial({ color: '#FFE48A', toneMapped: false, fog: false })); sd.position.set(-150, 9, -40); sd.lookAt(0, 9, -40); scene.add(sd);
  const sd2 = new THREE.Mesh(new THREE.CircleGeometry(15, 40), new THREE.MeshBasicMaterial({ color: '#FF8A4C', transparent: true, opacity: 0.4, toneMapped: false, fog: false })); sd2.position.set(-151, 9, -40); sd2.lookAt(0, 9, -40); scene.add(sd2);
  WD.clouds(scene, [[-140, 26, -90, 18], [-150, 34, 10, 22], [-120, 20, -10, 14], [-100, 40, -140, 20], [20, 46, -170, 22], [-160, 16, 40, 16], [40, 30, -150, 14]], '#FFB3D1');
  // water: sunset gradient with sparkle strokes
  const wtex = canvasTex('watL', 512, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#FF9E6B'); gr.addColorStop(0.5, '#C86AC8'); gr.addColorStop(1, '#4F57C8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,236,180,0.55)'; g.lineWidth = 4; for (let i = 0; i < 80; i++) { const x = (i * 137) % w, y = (i * 211) % h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 18, y - 5, x + 40, y); g.stroke(); } }, [10, 10]);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(400, 300), mat({ map: wtex, roughness: 0.2, metalness: 0.15 })); water.rotation.x = -Math.PI / 2; water.position.set(0, -0.35, -120); water.receiveShadow = true; scene.add(water);
  // shore: grass bank with a dirt path to the bridge
  const grass = WD.mat({ color: '#5DBB4A' });
  const shore = new THREE.Mesh(new THREE.BoxGeometry(200, 0.6, 40), grass); shore.position.set(0, -0.3, 18); shore.receiveShadow = true; scene.add(shore);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 22), mat({ color: '#D9A066' })); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.01, 9); path.receiveShadow = true; scene.add(path);
  for (let x = -40; x < 40; x += 5) { if (Math.abs(x) < 4) continue; const t = WD.tree(1.2 + (Math.abs(x) % 3) * 0.2, ['#3E9A47', '#4EAA3C', '#2F8A4F'][Math.abs(x) % 3]); t.position.set(x, 0, 4 + (Math.abs(x) % 4)); scene.add(t); }
  // islands: the bridge's island + others scattered on the lake
  const island = (x, z, r, h, n = 6) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14), grass); m.scale.set(r, h, r * 0.8); m.position.set(x, -0.4, z); m.receiveShadow = true; scene.add(m); for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; const t = WD.tree(1.1 + (k % 3) * 0.25, ['#2F8A4F', '#3E9A47', '#4EAA3C'][k % 3]); t.position.set(x + Math.cos(a) * r * 0.5, h * 0.55, z + Math.sin(a) * r * 0.4); t.scale.multiplyScalar(1.6); scene.add(t); } };
  island(0, -30, 9, 2.2, 8); island(-26, -46, 7, 1.6); island(22, -52, 10, 2.4, 7); island(-48, -20, 6, 1.4, 5); island(40, -26, 5, 1.2, 4); island(-12, -80, 14, 3, 8); island(30, -95, 12, 2.6, 6);
  // distant hills (purple)
  WD.hills(scene, { col: '#7A5FB8', z: -150 });
  // ---- the hanging bridge
  const B = new THREE.Group(); scene.add(B);
  const plank = [mat({ color: '#A8693E' }), mat({ color: '#B97A48' })];
  for (let z = BR.z0 - 0.15, i = 0; z > BR.z1; z -= 0.32, i++) { const y = deckY(z); const p = box(BR.hw * 2, 0.07, 0.28, plank[i % 2], 0, y, z, B); p.rotation.x = (deckY(z - 0.1) - deckY(z + 0.1)) / 0.2 * -1; }
  const tower = (z) => { const tm = mat({ color: '#FF6B2C' }), tp = mat({ color: '#8E3FD6' });
    [-1, 1].forEach((s) => { box(0.32, 4.6, 0.32, tm, s * (BR.hw + 0.2), 2.3 - 0.35, z, B); box(0.42, 0.3, 0.42, tp, s * (BR.hw + 0.2), 4.25, z, B); const l = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), glow('#FFE7A0', 2.2)); l.position.set(s * (BR.hw + 0.2), 4.55, z); B.add(l); });
    box(BR.hw * 2 + 0.7, 0.3, 0.3, tp, 0, 3.9, z, B); box(BR.hw * 2 + 0.3, 0.18, 0.2, mat({ color: '#FFD60A' }), 0, 3.55, z, B); };
  tower(BR.z0); tower(BR.z1);
  const cableM = mat({ color: '#FFD60A', metalness: 0.3, roughness: 0.4 }), railM = mat({ color: '#FF3EA5' }), hangM = mat({ color: '#22C3B8' });
  [-1, 1].forEach((s) => {
    const x = s * (BR.hw + 0.2), main = [], rail = [];
    for (let i = 0; i <= 30; i++) { const z = BR.z0 + (BR.z1 - BR.z0) * i / 30; const k = Math.sin(i / 30 * Math.PI); main.push(new THREE.Vector3(x, 4.0 - k * 2.6, z)); rail.push(new THREE.Vector3(s * BR.hw, deckY(z) + 1.0, z)); }
    const c = tube(main, 0.05, cableM); c.castShadow = true; B.add(c); const r = tube(rail, 0.035, railM); B.add(r);
    const r2 = tube(rail.map((p) => p.clone().setY(p.y - 0.5)), 0.025, railM); B.add(r2);
    for (let i = 1; i < 30; i++) { const a = main[i], b = rail[i]; const h = a.y - deckY(a.z); const m = cyl(0.018, 0.018, h, hangM, (a.x + b.x) / 2, deckY(a.z) + h / 2, a.z, B, 5); m.castShadow = false; }
  });
  // anchors + a little signboard on the shore
  const sign = canvasTex('lakSign', 512, 192, (g, w, h) => { g.fillStyle = '#2E4E3F'; g.fillRect(0, 0, w, h); g.strokeStyle = '#FFD60A'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#FFD60A'; g.font = "900 92px 'Noto Sans Devanagari'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('लक्नावरम झील', w / 2, h / 2 + 6); });
  const sb = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.9), new THREE.MeshStandardMaterial({ map: sign })); sb.position.set(3.2, 1.7, 0.6); sb.rotation.y = -0.35; scene.add(sb);
  [2.2, 4.2].forEach((x) => cyl(0.06, 0.06, 1.7, mat({ color: '#5A3A2A' }), x + 0.1 - (x - 3.2) * 0.06, 0.85, 0.6 + (x - 3.2) * 0.35, scene, 8));
  // fireflies / lantern glows along the shore
  const lights = [];
  for (let i = 0; i < 14; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshBasicMaterial({ color: '#FFF3A0', toneMapped: false })); scene.add(l); lights.push(l); }
  const tick = (t) => lights.forEach((l, i) => { l.position.set(-3 + (i * 1.37) % 7 + Math.sin(t * 0.7 + i) * 0.4, 0.8 + (i % 4) * 0.35 + Math.sin(t * 1.3 + i * 2) * 0.2, -1 - (i * 0.9) % 6); l.scale.setScalar(0.6 + 0.5 * Math.abs(Math.sin(t * 2 + i))); });
  return { scene, sun, water, bridge: B, tick };
}
