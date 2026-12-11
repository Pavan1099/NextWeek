// ₹500 Mein Bharat set (Ep 4): Hyderabad–Warangal highway at golden hour, a lone roadside dhaba with string lights,
// a puddle at the road edge, an NH 163 milestone. Road runs along +x (z -2.2..2.2), shoulder z 2.2..4, dhaba at x 24, z 7.
import * as THREE from 'three';
import * as WD from './world.js';
import { canvasTex, mat } from './world.js';
const box = (w, h, d, m, x, y, z, p) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; if (p) p.add(b); return b; };
const cyl = (r1, r2, h, m, x, y, z, p, seg = 20) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m); c.position.set(x, y, z); c.castShadow = c.receiveShadow = true; if (p) p.add(c); return c; };
const glow = (col, i = 1.4) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: i });

function textTex(key, txt, { w = 512, h = 192, bg = '#FFD60A', fg = '#2A1745', font = "900 120px 'Noto Sans Devanagari', Inter", border = '#2A1745' } = {}) {
  return canvasTex(key, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 8); });
}
export function suv() {      // Chintu's shiny pink SUV (no logos); faces +x. Sunroof open (Chintu stands in it).
  const g = new THREE.Group(), m = mat({ color: '#FF3EA5', roughness: 0.3, metalness: 0.35 }), dark = mat({ color: '#1A1622', roughness: 0.5 }), glass = mat({ color: '#2B3550', roughness: 0.1, metalness: 0.4 });
  box(4.6, 1.0, 2.0, m, 0, 0.95, 0, g); box(3.0, 0.85, 1.86, m, -0.3, 1.85, 0, g);
  box(3.04, 0.55, 1.9, glass, -0.3, 1.9, 0, g); box(0.06, 0.6, 1.6, glass, 1.21, 1.88, 0, g);
  box(4.7, 0.18, 2.06, mat({ color: '#2A2236' }), 0, 0.5, 0, g);
  [[1.5, 1], [1.5, -1], [-1.5, 1], [-1.5, -1]].forEach(([x, s]) => { const w = cyl(0.5, 0.5, 0.36, dark, x, 0.5, s * 0.92, g, 24); w.rotation.x = Math.PI / 2; const h = cyl(0.24, 0.24, 0.38, mat({ color: '#D9DEE8', metalness: 0.7, roughness: 0.25 }), x, 0.5, s * 0.92, g, 12); h.rotation.x = Math.PI / 2; });
  [0.6, -0.6].forEach((z) => { const l = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), glow('#FFF6C8', 2.2)); l.position.set(2.3, 1.05, z); g.add(l); });
  [0.7, -0.7].forEach((z) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.34), glow('#FF2D2D', 1.6)); l.position.set(-2.32, 1.1, z); g.add(l); });
  box(0.9, 0.08, 1.1, dark, 0.2, 2.29, 0, g);     // sunroof frame
  return g;
}
export function highway(E) {
  const scene = new THREE.Scene();
  WD.sky(scene, { top: '#4A57D6', horizon: '#FFB070', ground: '#FFB070' });
  const sun = WD.sunlight(scene, E, { col: '#FFD3A0', i: 2.7, pos: [-14, 9, 12], target: [14, 0, 0], box: 20, sky: '#FFD8B8', ground: '#B9733E', hemi: 1.35, env: 0.3 });
  sun.key.shadow.camera.far = 90; sun.key.shadow.camera.updateProjectionMatrix();
  // big low sun disc + warm clouds
  const sd = new THREE.Mesh(new THREE.CircleGeometry(9, 40), new THREE.MeshBasicMaterial({ color: '#FFE08A', toneMapped: false, fog: false })); sd.position.set(-40, 14, -160); scene.add(sd);
  const sd2 = new THREE.Mesh(new THREE.CircleGeometry(14, 40), new THREE.MeshBasicMaterial({ color: '#FFB35C', transparent: true, opacity: 0.45, toneMapped: false, fog: false })); sd2.position.set(-40, 14, -161); scene.add(sd2);
  WD.clouds(scene, [[-60, 30, -140, 20], [10, 40, -150, 26], [60, 26, -120, 16], [-100, 22, -120, 18], [30, 52, -170, 14]], '#FFC9D8');
  // fields: crop rows, warm green/gold
  const field = canvasTex('fieldH', 512, 512, (g, w, h) => { g.fillStyle = '#7CC24A'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) { g.fillStyle = y % 64 ? '#8FD155' : '#6AB33E'; g.fillRect(0, y, w, 16); } g.fillStyle = 'rgba(255,214,10,0.25)'; for (let i = 0; i < 80; i++) g.fillRect((i * 97) % w, (i * 61) % h, 10, 6); }, [30, 20]);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(300, 200), mat({ map: field })); ground.rotation.x = -Math.PI / 2; ground.position.set(20, -0.01, -20); ground.receiveShadow = true; scene.add(ground);
  // dirt shoulder (both sides) + road
  const dirt = canvasTex('dirtH', 512, 512, (g, w, h) => { g.fillStyle = '#D9A066'; g.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { g.fillStyle = i % 2 ? 'rgba(150,95,50,0.35)' : 'rgba(255,230,190,0.35)'; g.beginPath(); g.arc((i * 131) % w, (i * 71) % h, 2 + (i % 5), 0, 7); g.fill(); } }, [40, 3]);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(300, 16), mat({ map: dirt })); sh.rotation.x = -Math.PI / 2; sh.position.set(20, 0.005, 2); sh.receiveShadow = true; scene.add(sh);
  const road = canvasTex('roadH', 1024, 256, (g, w, h) => { g.fillStyle = '#3B3F55'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.12)'; g.fillRect((i * 173) % w, (i * 89) % h, 4, 4); } g.fillStyle = '#F4F1EA'; g.fillRect(0, 10, w, 10); g.fillRect(0, h - 20, w, 10); g.fillStyle = '#FFD60A'; for (let x = 0; x < w; x += 256) g.fillRect(x + 20, h / 2 - 8, 150, 16); }, [30, 1]);
  const rd = new THREE.Mesh(new THREE.PlaneGeometry(300, 4.4), mat({ map: road, roughness: 0.7 })); rd.rotation.x = -Math.PI / 2; rd.position.set(20, 0.02, 0); rd.receiveShadow = true; scene.add(rd);
  // trees, poles + wires, far hills, distant trucks' lights
  WD.hills(scene, { col: '#8CC152', z: -95 });
  for (let x = -30; x < 80; x += 6.5) { if (x > 16 && x < 31) continue; const k = Math.abs(Math.round(x)) % 3; const t = WD.tree(1.2 + k * 0.2, ['#3E8A47', '#5CAA3C', '#4E9A3C'][k], k === 1 ? 'cypress' : 'round'); t.position.set(x + (k - 1), 0, -9 - k * 2.5); scene.add(t); }
  for (let x = -26; x < 76; x += 9) { const t = WD.tree(1.1 + (Math.abs(x) % 3) * 0.12, '#4E9A3C'); t.position.set(x + 2, 0, 15 + (Math.abs(x) % 2) * 2); scene.add(t); }
  const poles = []; for (let x = -24; x < 80; x += 14) { const p = WD.pole(7); p.position.set(x, 0, -5); scene.add(p); poles.push(p); }
  for (let i = 0; i < poles.length - 1; i++) scene.add(WD.wire(new THREE.Vector3(poles[i].position.x, 6.6, -5), new THREE.Vector3(poles[i + 1].position.x, 6.6, -5), 0.6));
  // NH 163 milestone (white stone with a yellow cap)
  const ms = new THREE.Group(); box(0.62, 0.62, 0.26, mat({ color: '#FFFFFF' }), 0, 0.31, 0, ms);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.26, 24, 1, false, 0, Math.PI), mat({ color: '#FFD60A' })); cap.rotation.z = Math.PI / 2; cap.rotation.y = Math.PI / 2; cap.position.y = 0.62; cap.castShadow = true; ms.add(cap);
  const msF = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.5), new THREE.MeshStandardMaterial({ map: canvasTex('msT', 256, 220, (g, w, h) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.fillStyle = '#2A1745'; g.textAlign = 'center'; g.font = "900 64px Inter"; g.fillText('NH 163', w / 2, 70); g.font = "900 60px 'Noto Sans Devanagari'"; g.fillText('वारंगल', w / 2, 160); }) })); msF.position.set(0, 0.36, 0.135); ms.add(msF);
  ms.position.set(12.5, 0, -2.9); ms.scale.setScalar(1.5); scene.add(ms);
  // ---- the dhaba ----
  const D = new THREE.Group(); D.position.set(24, 0, -7.6); scene.add(D);
  box(7.5, 0.12, 4.6, mat({ color: '#C98A5A' }), 0, 0.06, 0, D);                                        // platform
  box(7.5, 2.6, 0.25, mat({ color: '#22C3B8' }), 0, 1.3, -2.2, D);                                      // back wall turquoise
  box(0.25, 2.6, 4.4, mat({ color: '#FF7DB8' }), -3.7, 1.3, 0, D); box(0.25, 2.6, 4.4, mat({ color: '#FF7DB8' }), 3.7, 1.3, 0, D);
  [-3.5, 3.5].forEach((x) => [-1.9, 2.1].forEach((z) => cyl(0.09, 0.09, 3.0, mat({ color: '#7A4A2A' }), x, 1.5, z, D, 10)));
  const roof = box(8.4, 0.12, 5.6, mat({ color: '#FF8A1E', roughness: 0.5, metalness: 0.3 }), 0, 3.15, 0.1, D); roof.rotation.x = -0.12;
  for (let x = -4; x <= 4; x += 0.5) box(0.06, 0.05, 5.6, mat({ color: '#D96A10' }), x, 3.23, 0.1, D).rotation.x = -0.12;
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.0), new THREE.MeshStandardMaterial({ map: textTex('dhabaSign', 'ढाबा', { w: 720, h: 200, bg: '#FFD60A', fg: '#C8102E' }), emissive: '#FFB400', emissiveIntensity: 0.25 }));
  sign.position.set(0, 3.75, 2.75); D.add(sign); box(3.8, 1.15, 0.08, mat({ color: '#8E3FD6' }), 0, 3.75, 2.7, D);
  // charpais (woven cots), counter with stove, steel pot, lanterns
  const charpai = (x, z, r = 0) => { const c = new THREE.Group(); c.position.set(x, 0.12, z); c.rotation.y = r; D.add(c);
    const weave = canvasTex('weave', 256, 256, (g, w, h) => { g.fillStyle = '#E7C36A'; g.fillRect(0, 0, w, h); g.strokeStyle = '#B98A2E'; g.lineWidth = 6; for (let i = -w; i < w * 2; i += 22) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); g.beginPath(); g.moveTo(i + h, 0); g.lineTo(i, h); g.stroke(); } }, [2, 1]);
    box(2.0, 0.08, 0.95, mat({ map: weave }), 0, 0.48, 0, c); [[-0.95, -0.42], [0.95, -0.42], [-0.95, 0.42], [0.95, 0.42]].forEach(([a, b]) => cyl(0.05, 0.05, 0.5, mat({ color: '#8A4F24' }), a, 0.25, b, c, 8)); return c; };
  charpai(-1.6, 1.0); charpai(1.6, 1.2, 0.15);
  box(2.2, 1.0, 0.8, mat({ color: '#8E3FD6' }), 1.6, 0.6, -1.4, D); box(2.3, 0.08, 0.9, mat({ color: '#FFD60A' }), 1.6, 1.12, -1.4, D);
  const stove = cyl(0.22, 0.26, 0.2, mat({ color: '#3A3A44', metalness: 0.5 }), 1.2, 1.26, -1.4, D, 16);
  const pot = cyl(0.24, 0.2, 0.34, mat({ color: '#D9DEE8', metalness: 0.8, roughness: 0.2 }), 1.2, 1.53, -1.4, D, 20);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.2, 10), glow('#FF8A1E', 2.0)); flame.position.set(1.2, 1.34, -1.4); D.add(flame);
  [-2.6, 2.6].forEach((x) => { const lt = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), glow('#FFD27A', 2.4)); lt.position.set(x, 2.5, 2.0); D.add(lt); });
  const pl = new THREE.PointLight('#FFB36B', 30, 14, 1.6); pl.position.set(0, 2.6, 1.0); D.add(pl);
  // string lights across the front
  const cols = ['#FF3EA5', '#FFD60A', '#22D3EE', '#3DDC84', '#FF8A1E', '#B57BFF'], bulbs = [];
  const A = new THREE.Vector3(-3.6, 2.9, 2.3), B = new THREE.Vector3(3.6, 2.9, 2.3); D.add(WD.wire(A, B, 0.45, '#2A2236'));
  for (let i = 1; i < 24; i++) { const t = i / 24, p = new THREE.Vector3().lerpVectors(A, B, t); p.y -= Math.sin(t * Math.PI) * 0.45; const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), glow(cols[i % cols.length], 2.2)); b.position.copy(p); D.add(b); bulbs.push(b); }
  // trucks parked far down the road + puddle at the road edge
  const truck = (x, z, col) => { const t = new THREE.Group(); t.position.set(x, 0, z); scene.add(t); box(2.4, 2.3, 2.3, mat({ color: col }), 2.0, 1.45, 0, t); box(4.6, 2.6, 2.4, mat({ color: '#FFD60A' }), -1.6, 1.6, 0, t); [[2.2, 1.1], [2.2, -1.1], [-2.4, 1.1], [-2.4, -1.1]].forEach(([a, b]) => { const w = cyl(0.5, 0.5, 0.3, mat({ color: '#1A1622' }), a, 0.5, b, t, 16); w.rotation.x = Math.PI / 2; }); return t; };
  truck(40, 6.5, '#FF5A5F'); truck(-18, 6.8, '#22A6B3');
  const pud = new THREE.Mesh(new THREE.CircleGeometry(1, 32), mat({ color: '#6E4A2A', roughness: 0.15, metalness: 0.3 })); pud.rotation.x = -Math.PI / 2; pud.scale.set(1.6, 0.9, 1); pud.position.set(21, 0.03, -2.6); scene.add(pud);
  return { scene, sun, dhaba: D, bulbs, flame, pot, puddle: pud, milestone: ms };
}
