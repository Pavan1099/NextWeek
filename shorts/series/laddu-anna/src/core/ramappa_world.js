// ₹500 Mein Bharat set (Ep 6): Ramappa (Kakatiya Rudreshwara) temple grounds added to the highway scene at x≈100:
// a high star-shaped (faceted) reddish sandstone platform, a pillared hall with dark stone pillars and bracket figures,
// a stepped tower (vimana) behind it, a Nandi pavilion in front, lawn + path, tourists' spot. Plus a roadside petrol pump (x≈82).
import * as THREE from 'three';
import * as WD from './world.js';
import { canvasTex, mat } from './world.js';
const box = (w, h, d, m, x, y, z, p) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; p.add(b); return b; };
const cyl = (r1, r2, h, m, x, y, z, p, seg = 20) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m); c.position.set(x, y, z); c.castShadow = c.receiveShadow = true; p.add(c); return c; };
const glow = (col, i = 1.4) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: i });
export function ramappa(scene) {
  const R = new THREE.Group(); R.position.set(100, 0, -14); scene.add(R);
  const sandT = canvasTex('sandR', 256, 256, (g, w, h) => { g.fillStyle = '#D0906A'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.fillStyle = i % 2 ? 'rgba(140,80,55,0.2)' : 'rgba(255,225,200,0.22)'; g.fillRect((i * 67) % w, (i * 43) % h, 3 + (i % 4), 3); } g.strokeStyle = 'rgba(110,60,40,0.35)'; g.lineWidth = 3; for (let y = 0; y < h; y += 42) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }, [3, 1]);
  const S = mat({ map: sandT, roughness: 0.85 }), S2 = mat({ color: '#B97656', roughness: 0.9 }), dark = mat({ color: '#3B3440', roughness: 0.45, metalness: 0.15 }), brick = mat({ color: '#C98763', roughness: 0.9 }), band = mat({ color: '#E3B08A', roughness: 0.8 });
  const lawn = new THREE.Mesh(new THREE.CircleGeometry(20, 48), mat({ color: '#7FD04E' })); lawn.rotation.x = -Math.PI / 2; lawn.position.set(0, 0.012, 4); lawn.receiveShadow = true; R.add(lawn);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 14), mat({ color: '#E8CFA0' })); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.022, 6); path.receiveShadow = true; R.add(path);
  // star-shaped (faceted) platform, two tiers with carved bands
  const p1 = cyl(7.2, 7.4, 1.0, S2, 0, 0.5, -2, R, 16); p1.rotation.y = Math.PI / 16;
  cyl(7.25, 7.25, 0.14, band, 0, 0.8, -2, R, 16).rotation.y = Math.PI / 16;
  const p2 = cyl(6.2, 6.4, 0.9, S, 0, 1.45, -2, R, 16);
  cyl(6.25, 6.25, 0.12, band, 0, 1.75, -2, R, 16);
  for (let i = 0; i < 5; i++) box(2.4, 0.2, 0.5, S2, 0, 0.1 + i * 0.38, 5.3 - i * 0.38, R);     // front steps
  // pillared hall (mandapa)
  const H = new THREE.Group(); H.position.set(0, 1.9, 0.2); R.add(H);
  box(7.0, 0.3, 5.6, S, 0, 0.15, 0, H);
  [[-3, 2.4], [-1, 2.4], [1, 2.4], [3, 2.4], [-3, 0.2], [3, 0.2], [-3, -2.2], [3, -2.2]].forEach(([x, z]) => { cyl(0.26, 0.3, 2.8, dark, x, 1.7, z, H, 8); cyl(0.42, 0.42, 0.2, dark, x, 0.4, z, H, 8); cyl(0.36, 0.36, 0.16, dark, x, 1.5, z, H, 8); box(0.7, 0.24, 0.7, dark, x, 3.15, z, H);
    if (z > 2) { const br = box(0.18, 0.9, 0.18, dark, x + (x < 0 ? 0.35 : -0.35), 2.7, z + 0.2, H); br.rotation.z = x < 0 ? -0.5 : 0.5; } });   // bracket figures
  box(7.8, 0.4, 6.2, S, 0, 3.45, 0, H); box(8.2, 0.16, 6.6, band, 0, 3.72, 0, H); box(7.4, 0.5, 5.8, S2, 0, 4.0, 0, H);
  for (let i = -7; i <= 7; i++) box(0.3, 0.24, 0.12, band, i * 0.5, 3.45, 3.12, H);
  // stepped tower (vimana) behind the hall
  const V = new THREE.Group(); V.position.set(0, 1.9, -4.2); R.add(V);
  box(4.6, 3.6, 4.6, S, 0, 1.8, 0, V);
  const tiers = [4.2, 3.6, 3.0, 2.4, 1.8, 1.2]; let y = 3.6;
  tiers.forEach((w, i) => { box(w, 0.62, w, i % 2 ? brick : S2, 0, y + 0.31, 0, V); box(w + 0.18, 0.1, w + 0.18, band, 0, y + 0.62, 0, V); [-1, 1].forEach((s) => box(0.4, 0.4, 0.2, band, s * w * 0.32, y + 0.36, w / 2 + 0.05, V)); y += 0.72; });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.85, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), brick); dome.position.set(0, y, 0); dome.castShadow = true; V.add(dome);
  cyl(0.12, 0.3, 0.7, mat({ color: '#FFC83D', metalness: 0.7, roughness: 0.3 }), 0, y + 1.1, 0, V, 12);
  const kal = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), mat({ color: '#FFC83D', metalness: 0.7, roughness: 0.3 })); kal.position.set(0, y + 1.5, 0); V.add(kal);
  // Nandi pavilion in front (polished black stone bull on a plinth)
  const N = new THREE.Group(); N.position.set(-4.6, 0, 7.6); R.add(N);
  box(2.6, 0.5, 2.0, S2, 0, 0.25, 0, N);
  const nb = new THREE.Mesh(new THREE.SphereGeometry(0.62, 20, 14), dark); nb.scale.set(1.45, 0.75, 0.8); nb.position.set(0, 0.95, 0); nb.castShadow = true; N.add(nb);
  const nh = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), dark); nh.scale.set(1.1, 1, 0.9); nh.position.set(0.85, 1.35, 0); nh.castShadow = true; N.add(nh);
  const hump = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 10), dark); hump.position.set(0.45, 1.35, 0); N.add(hump);
  [-1, 1].forEach((s) => { const h = cyl(0.03, 0.06, 0.26, dark, 0.9, 1.68, s * 0.14, N, 8); h.rotation.x = s * 0.5; const e = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), dark); e.scale.set(0.5, 0.8, 1.3); e.position.set(0.78, 1.5, s * 0.3); N.add(e); });
  const garland = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 8, 20), mat({ color: '#FF8A1E' })); garland.position.set(0.62, 1.15, 0); garland.rotation.y = Math.PI / 2; N.add(garland);
  [[-1.1, -0.85], [1.1, -0.85], [-1.1, 0.85], [1.1, 0.85]].forEach(([x, z]) => cyl(0.1, 0.12, 2.4, dark, x, 1.7, z, N, 8));
  box(2.9, 0.3, 2.3, S, 0, 3.05, 0, N);
  // trees + bushes around
  [[-12, -6], [-14, 4], [12, -7], [14, 3], [-10, 12], [11, 12], [-17, -2], [17, -1]].forEach(([x, z], i) => { const t = WD.tree(1.3 + (i % 3) * 0.2, ['#3E8A47', '#5CAA3C', '#4E9A3C'][i % 3], i % 3 === 1 ? 'cypress' : 'round'); t.position.set(x, 0, z); R.add(t); });
  const signT = canvasTex('ramSign', 640, 180, (g, w, h) => { g.fillStyle = '#FFD60A'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2A1745'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#C8102E'; g.font = "900 92px 'Noto Sans Devanagari'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('रामप्पा मंदिर', w / 2, h / 2 + 8); });
  const sg = new THREE.Group(); sg.position.set(-9.5, 0, 11.5); sg.rotation.y = 0.5; R.add(sg); cyl(0.06, 0.06, 1.6, mat({ color: '#5A3A22' }), -0.9, 0.8, 0, sg, 8); cyl(0.06, 0.06, 1.6, mat({ color: '#5A3A22' }), 0.9, 0.8, 0, sg, 8);
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.62), new THREE.MeshStandardMaterial({ map: signT })); sp.position.set(0, 1.5, 0.08); sg.add(sp);
  // roadside petrol pump at x≈82 (no brands): canopy, two dispensers, hose
  const P = new THREE.Group(); P.position.set(82, 0, -4.6); scene.add(P);
  box(6, 0.1, 4, mat({ color: '#D9D6E2' }), 0, 0.05, 0, P);
  [-2.4, 2.4].forEach((x) => cyl(0.14, 0.14, 4, mat({ color: '#F4F1EA' }), x, 2, 0, P, 10));
  box(6.4, 0.5, 4.2, mat({ color: '#22C3B8' }), 0, 4.2, 0, P); box(6.5, 0.16, 4.3, mat({ color: '#FFD60A' }), 0, 3.9, 0, P);
  const disp = [];
  [-1, 1].forEach((x) => { const d = new THREE.Group(); d.position.set(x, 0, 0.2); P.add(d); box(0.7, 1.6, 0.5, mat({ color: '#FF3EA5' }), 0, 0.9, 0, d); box(0.5, 0.4, 0.04, glow('#9EF5C8', 0.8), 0, 1.35, 0.27, d); box(0.12, 0.3, 0.12, mat({ color: '#1A1622' }), 0.4, 1.0, 0.2, d); disp.push(d); });
  return { R, hall: H, tower: V, nandi: N, pump: P, origin: new THREE.Vector3(100, 0, -14) };
}
