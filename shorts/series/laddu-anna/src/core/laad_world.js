// ₹500 Mein Bharat set: Laad Bazaar lane (old city). Street runs along +x; shop row at the back (z=-7), a bangle stall at x=6.
import * as THREE from 'three';
import * as WD from './world.js';
import { canvasTex, mat } from './world.js';
import { charminar } from './laddu_world.js';
const box = (w, h, d, m, x, y, z, p) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; if (p) p.add(b); return b; };
const COLS = ['#FF3EA5', '#8E3FD6', '#FFD60A', '#22D3EE', '#FF8A1E', '#3DDC84', '#E8353F'];
export function ringMesh(i, s = 1) { const m = new THREE.Mesh(new THREE.TorusGeometry(0.2 * s, 0.035 * s, 8, 24), new THREE.MeshStandardMaterial({ color: COLS[i % COLS.length], roughness: 0.35, metalness: 0.25, emissive: COLS[i % COLS.length], emissiveIntensity: 0.18 })); m.castShadow = true; return m; }
export function laadBazaar(E) {
  const scene = new THREE.Scene();
  WD.sky(scene, { top: '#2F7FE6', horizon: '#CDEBFF', ground: '#CDEBFF' });
  const sun = WD.sunlight(scene, E, { pos: [10, 14, 10], target: [4, 0, -2], box: 16, hemi: 1.3, i: 2.8 });
  sun.key.shadow.camera.far = 70; sun.key.shadow.camera.updateProjectionMatrix();
  WD.clouds(scene, [[-30, 30, -110, 18], [25, 36, -110, 22], [60, 24, -95, 13], [-62, 30, -85, 15], [4, 42, -120, 12]]);
  const pav = canvasTex('pavL', 512, 512, (g, w, h) => { g.fillStyle = '#C99868'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { g.fillStyle = `hsl(${24 + Math.random() * 14},${40 + Math.random() * 12}%,${56 + Math.random() * 10}%)`; g.fillRect(x + 3, y + 3, 58, 58); } }, [26, 10]);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 60), mat({ map: pav })); ground.rotation.x = -Math.PI / 2; ground.position.set(20, 0, 0); ground.receiveShadow = true; scene.add(ground);
  // long row of colourful shopfronts
  const SH = [['चूड़ी', '#E85D8A', '#8E3FD6'], ['MOTI', '#2FB6A8', '#FFD60A'], ['CHOORI', '#F2A93B', '#8E3FD6'], ['ATTAR', '#7B5BD6', '#FF3EA5'], ['लाख', '#F26B5B', '#FFD60A'], ['BANGLES', '#3FA9D8', '#FF3EA5']];
  for (let k = 0; k < 14; k++) {
    const [name, wall, aw] = SH[k % SH.length], w = 6.2, h = 7.2 + (k % 3) * 1.2;
    const front = mat({ map: WD.facade(name, { wall, kind: k % 2 ? 'wood' : 'brick', awning: aw, w, h, seed: k + 3, sign: '#2A1745', signText: '#FFD60A' }) }), side = mat({ color: wall });
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 5), [side, side, side, side, front, side]); b.position.set(-12 + k * 6.3, h / 2, -8); b.castShadow = b.receiveShadow = true; scene.add(b);
  }
  const cols = ['#FF8A1E', '#FF3EA5', '#FFD60A', '#8E3FD6'];
  for (let x = -10; x < 70; x += 9) scene.add(WD.bunting(new THREE.Vector3(x, 5.6, -5.2), new THREE.Vector3(x + 9, 5.6, -5.2), cols));
  // the big arch sign: LAAD BAZAAR
  const arch = new THREE.Group(); arch.position.set(0, 0, -3.2); scene.add(arch);
  [-4.2, 4.2].forEach((x) => box(0.5, 6.4, 0.5, mat({ color: '#8E3FD6' }), x, 3.2, 0, arch));
  const sb = WD.signBoard('लाड बाज़ार', { w: 8.8, h: 1.5, bg: '#8E3FD6', fg: '#FFD60A', font: "'Noto Sans Devanagari'" }); sb.position.set(0, 6.5, 0.3); arch.add(sb);
  // bangle stall (x = 6): table, dowel stacks of coloured rings, striped awning
  const stall = new THREE.Group(); stall.position.set(6, 0, -3.4); scene.add(stall);
  box(3.4, 0.9, 1.1, mat({ map: WD.T.planks('#9A5B34', [1.6, 0.5]) }), 0, 0.45, 0, stall); box(3.6, 0.08, 1.3, mat({ color: '#C98A52' }), 0, 0.94, 0, stall);
  [-1.65, 1.65].forEach((x) => { box(0.1, 3.1, 0.1, mat({ color: '#6E4228' }), x, 1.55, -0.5, stall); box(0.1, 3.1, 0.1, mat({ color: '#6E4228' }), x, 1.55, 0.55, stall); });
  const awn = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.08, 1.9), mat({ map: canvasTex('awnL', 256, 64, (g, w, h) => { for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#FFD60A' : '#FF3EA5'; g.fillRect(i * w / 10, 0, w / 10, h); } }) })); awn.position.set(0, 3.15, 0.1); awn.rotation.x = 0.16; awn.castShadow = true; stall.add(awn);
  const rings = []; let n = 0;
  for (let c = 0; c < 6; c++) for (let r = 0; r < 7; r++) { const m = ringMesh(c + r); m.rotation.x = Math.PI / 2; m.position.set(-1.3 + c * 0.52, 1.03 + r * 0.075, 0.05 + (r % 2) * 0.02); stall.add(m); rings.push(m); n++; }
  for (let i = 0; i < 12; i++) { const m = ringMesh(i, 1.6); m.position.set(-1.5 + i * 0.27, 2.55 - (i % 2) * 0.12, 0.7); stall.add(m); }
  scene.userData.rings = rings;
  [[-6, 2], [22, 2], [30, 2]].forEach(([x, z]) => { const l = WD.lamp(); l.position.set(x, 0, -4.4); scene.add(l); });
  // Charminar far down the lane
  const ch = charminar(); ch.position.set(46, 0, -26); ch.scale.setScalar(1.15); scene.add(ch);
  return { scene, sun, stall, rings };
}
