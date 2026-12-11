// ₹500 Mein Bharat set: Tank Bund promenade on Hussain Sagar. Promenade runs along +x; lake behind (z<-3.6); Buddha statue on its rock in the lake.
import * as THREE from 'three';
import * as WD from './world.js';
import { canvasTex, mat } from './world.js';
const box = (w, h, d, m, x, y, z, p) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; if (p) p.add(b); return b; };
const cyl = (r1, r2, h, m, x, y, z, p, seg = 24) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m); c.position.set(x, y, z); c.castShadow = c.receiveShadow = true; if (p) p.add(c); return c; };
const sph = (r, m, x, y, z, p, sy = 1) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), m); s.scale.y = sy; s.position.set(x, y, z); s.castShadow = true; if (p) p.add(s); return s; };
export function buddha() {
  const g = new THREE.Group(), gr = mat({ color: '#E4E1EA', roughness: 0.75 }), gr2 = mat({ color: '#CFCAD8', roughness: 0.8 });
  cyl(5.2, 6.2, 1.6, mat({ color: '#9A8F86', roughness: 0.95 }), 0, 0.8, 0, g, 12);          // rock island
  cyl(3.6, 4.0, 1.2, mat({ color: '#B9B0A6' }), 0, 2.2, 0, g, 16);
  cyl(2.0, 2.4, 1.6, gr2, 0, 3.6, 0, g, 6);                                                      // pedestal
  const body = cyl(0.9, 1.65, 6.4, gr, 0, 7.6, 0, g, 28);
  sph(1.05, gr, 0, 10.7, 0, g, 0.8);                                                             // shoulders
  sph(0.95, gr, 0, 11.9, 0, g, 1.05); sph(0.38, gr2, 0, 12.9, 0, g, 0.9);                         // head + ushnisha
  const arm = cyl(0.26, 0.3, 2.4, gr, 1.3, 9.9, 0.4, g, 14); arm.rotation.z = -0.35; arm.rotation.x = 0.4;   // raised blessing arm
  sph(0.34, gr, 1.7, 8.75, 0.75, g, 1);
  return g;
}
export function tankBund(E) {
  const scene = new THREE.Scene();
  WD.sky(scene, { top: '#2F7FE6', horizon: '#CDEBFF', ground: '#CDEBFF' });
  const sun = WD.sunlight(scene, E, { pos: [10, 14, 10], target: [6, 0, -2], box: 16, hemi: 1.3, i: 2.8 });
  sun.key.shadow.camera.far = 70; sun.key.shadow.camera.updateProjectionMatrix();
  WD.clouds(scene, [[-30, 30, -110, 18], [25, 36, -110, 22], [60, 24, -95, 13], [-62, 30, -85, 15], [4, 42, -120, 12]]);
  const pav = canvasTex('pavT', 512, 512, (g, w, h) => { g.fillStyle = '#E3B9C8'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { g.fillStyle = (x / 64 + y / 64) % 2 ? '#EDC6D3' : '#D9A9BC'; g.fillRect(x + 2, y + 2, 60, 60); } }, [30, 8]);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 22), mat({ map: pav })); ground.rotation.x = -Math.PI / 2; ground.position.set(22, 0, 7.4); ground.receiveShadow = true; scene.add(ground);
  const wtex = canvasTex('wat', 512, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1FA3D6'); gr.addColorStop(1, '#39C6E8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 4; for (let i = 0; i < 70; i++) { const x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 20, y - 6, x + 44, y); g.stroke(); } }, [24, 14]);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(260, 140), mat({ map: wtex, roughness: 0.25, metalness: 0.1 })); water.rotation.x = -Math.PI / 2; water.position.set(22, -0.5, -73); water.receiveShadow = true; scene.add(water);
  // low promenade wall (pink) + purple cap
  box(220, 0.9, 0.5, mat({ color: '#FF7DB8' }), 22, 0.45, -3.6, scene); box(220, 0.14, 0.7, mat({ color: '#8E3FD6' }), 22, 0.96, -3.6, scene);
  for (let x = -40; x < 80; x += 4) box(0.4, 1.05, 0.62, mat({ color: '#FFD60A' }), x, 0.52, -3.6, scene);
  // grass strip + trees behind the walkway (street side)
  const gs = new THREE.Mesh(new THREE.PlaneGeometry(220, 4), mat({ color: '#63C24E' })); gs.rotation.x = -Math.PI / 2; gs.position.set(22, 0.02, 12.6); scene.add(gs);
  for (let x = -12; x < 70; x += 7) { const t = WD.tree(1.3 + (x % 3) * 0.15, ['#4E9A3C', '#3E8A47', '#5CAA3C'][Math.abs(x) % 3]); t.position.set(x, 0, 14 + (x % 2)); scene.add(t); }
  for (let x = -10; x < 70; x += 12) { const l = WD.lamp(); l.position.set(x, 0, -2.8); scene.add(l); }
  // bunting + city skyline far across the lake
  const cols = ['#FF8A1E', '#FF3EA5', '#FFD60A', '#8E3FD6'];
  for (let x = -10; x < 70; x += 9) scene.add(WD.bunting(new THREE.Vector3(x, 5.6, -2.8), new THREE.Vector3(x + 9, 5.6, -2.8), cols));
  const SC = ['#F0A6C8', '#B9A4F0', '#8FD3F0', '#F6D58A', '#C9B8E8'];
  for (let k = 0; k < 24; k++) { const h = 12 + (k * 37 % 22), w = 6 + (k % 4) * 2; box(w, h, 6, mat({ color: SC[k % 5], roughness: 0.9 }), -30 + k * 8.2, h / 2 - 0.5, -118 - (k % 3) * 4, scene); }
  // Buddha on the rock island in the lake
  const b = buddha(); b.position.set(14, -0.4, -30); b.scale.setScalar(1.15); scene.add(b);
  // coin plate for the street show (steel plate on the ground), and a mat
  const mat2 = box(3.4, 0.04, 2.2, mat({ color: '#8E3FD6' }), 8, 0.03, 4.2, scene);
  const plate = cyl(0.42, 0.36, 0.08, mat({ color: '#CFD6DD', metalness: 0.6, roughness: 0.3 }), 10.6, 0.04, 4.2, scene, 20);
  return { scene, sun, water, plate };
}
