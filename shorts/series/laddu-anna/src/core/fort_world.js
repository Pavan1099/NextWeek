// ₹500 Mein Bharat set (Ep 5): Warangal Fort grounds added to the highway scene at x≈62: a Kakatiya-style carved stone
// gateway (Kala Thoranam), broken stone walls, scattered carved blocks, Laxmi's bangle stall with an umbrella.
import * as THREE from 'three';
import { canvasTex, mat } from './world.js';
const box = (w, h, d, m, x, y, z, p) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; p.add(b); return b; };
const cyl = (r1, r2, h, m, x, y, z, p, seg = 20) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m); c.position.set(x, y, z); c.castShadow = c.receiveShadow = true; p.add(c); return c; };
export function fort(scene) {
  const F = new THREE.Group(); F.position.set(62, 0, -8); scene.add(F);
  const stoneT = canvasTex('stoneK', 256, 256, (g, w, h) => { g.fillStyle = '#C7B59A'; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? 'rgba(120,100,80,0.18)' : 'rgba(255,245,225,0.22)'; g.fillRect((i * 67) % w, (i * 41) % h, 3 + (i % 4), 3); } g.strokeStyle = 'rgba(90,70,55,0.35)'; g.lineWidth = 3; for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }, [1, 2]);
  const S = mat({ map: stoneT, roughness: 0.85 }), S2 = mat({ color: '#A8957C', roughness: 0.9 }), carve = mat({ color: '#B39E82', roughness: 0.8 });
  // grassy courtyard + path
  const lawn = new THREE.Mesh(new THREE.CircleGeometry(16, 48), mat({ color: '#86CC4E' })); lawn.rotation.x = -Math.PI / 2; lawn.position.set(0, 0.01, 4); lawn.receiveShadow = true; F.add(lawn);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 16), mat({ color: '#E2C796' })); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.02, 4); path.receiveShadow = true; F.add(path);
  // the gateway: plinth, 2 pillars with bracket capitals, lintel, crest with two curling "hamsa" scrolls and a finial
  const gate = new THREE.Group(); F.add(gate);
  box(7.4, 0.5, 1.6, S2, 0, 0.25, 0, gate);
  [-2.6, 2.6].forEach((x) => { box(0.9, 5.2, 0.9, S, x, 3.0, 0, gate); for (let y = 1.2; y < 5.4; y += 1.0) box(1.02, 0.14, 1.02, carve, x, y, 0, gate);
    box(1.6, 0.35, 1.1, carve, x, 5.75, 0, gate); box(1.2, 0.3, 1.0, S, x, 5.45, 0, gate); });
  box(7.0, 0.7, 1.0, S, 0, 6.25, 0, gate); box(7.4, 0.22, 1.15, carve, 0, 6.7, 0, gate);
  for (let i = -6; i <= 6; i++) box(0.32, 0.3, 0.2, carve, i * 0.52, 6.25, 0.55, gate);     // carved band
  [-1, 1].forEach((s) => { const sc = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.22, 12, 30, Math.PI * 1.3), S); sc.position.set(s * 1.9, 7.55, 0); sc.rotation.z = s > 0 ? -0.2 : Math.PI + 0.2 - Math.PI * 0.3; sc.castShadow = true; gate.add(sc);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), S); hd.position.set(s * 2.9, 7.5, 0); gate.add(hd); });
  box(1.2, 1.0, 0.8, S, 0, 7.3, 0, gate); const fin = cyl(0.12, 0.42, 1.2, carve, 0, 8.3, 0, gate, 14); fin.castShadow = true;
  // a second gateway behind (there are four) + broken walls
  const g2 = gate.clone(); g2.position.set(-13, 0, -10); g2.scale.setScalar(0.85); F.add(g2);
  const g3 = gate.clone(); g3.position.set(13, 0, -12); g3.scale.setScalar(0.8); F.add(g3);
  [[-9, -3, 6, 2.2], [9.5, -4, 5, 1.6], [-6, -14, 8, 2.8], [6, -16, 9, 2.4]].forEach(([x, z, w, h], i) => { box(w, h, 1.0, S2, x, h / 2, z, F); for (let k = 0; k < 4; k++) box(0.8, 0.6, 0.7, S, x - w / 2 + 0.6 + k * (w / 4), h + 0.3 - (k % 2) * 0.3, z, F); });
  [[-4.5, 1.5], [4.6, 5.8], [-6.2, 7], [6.5, -0.5]].forEach(([x, z], i) => { const b = box(1.1, 0.6, 0.8, carve, x, 0.3, z, F); b.rotation.y = i * 0.7; });
  // Laxmi's bangle stall (right of the path, near the camera)
  const st = new THREE.Group(); st.position.set(3.4, 0, 4.4); F.add(st);
  box(2.4, 0.9, 1.0, mat({ color: '#8E3FD6' }), 0, 0.45, 0, st); box(2.5, 0.06, 1.1, mat({ color: '#FFD60A' }), 0, 0.93, 0, st);
  const cols = ['#3DDC84', '#FF3EA5', '#FF5A5F', '#22D3EE', '#FFD60A', '#B57BFF', '#FF8A1E'], bangles = [];
  for (let r = 0; r < 7; r++) { const x = -1.0 + r * 0.33; cyl(0.025, 0.025, 0.7, mat({ color: '#D9DEE8', metalness: 0.7 }), x, 1.3, 0, st, 8);
    for (let k = 0; k < 9; k++) { const b = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 8, 24), new THREE.MeshStandardMaterial({ color: cols[(r + k) % cols.length], metalness: 0.6, roughness: 0.25, emissive: cols[(r + k) % cols.length], emissiveIntensity: 0.15 })); b.rotation.x = Math.PI / 2; b.position.set(x, 0.98 + k * 0.06, 0); st.add(b); bangles.push(b); } }
  cyl(0.04, 0.04, 2.6, mat({ color: '#5A3A22' }), 1.25, 1.3, -0.4, st, 8);
  const umb = new THREE.Mesh(new THREE.ConeGeometry(1.9, 0.6, 8, 1, true), new THREE.MeshStandardMaterial({ color: '#FF3EA5', side: THREE.DoubleSide, roughness: 0.6 })); umb.position.set(1.25, 2.8, -0.4); umb.castShadow = true; st.add(umb);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.45), new THREE.MeshStandardMaterial({ map: canvasTex('bangSign', 512, 144, (g, w, h) => { g.fillStyle = '#FFD60A'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2A1745'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); g.fillStyle = '#C8102E'; g.font = "900 88px 'Noto Sans Devanagari'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('चूड़ियाँ', w / 2, h / 2 + 6); }) }));
  sign.position.set(0, 0.5, 0.52); st.add(sign);
  return { F, gate, stall: st, bangles, origin: new THREE.Vector3(62, 0, -8) };
}
