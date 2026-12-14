// Bhadrachalam miniature: Godavari ghat, a generic South-Indian style temple (no real landmark detail), a striped meal
// pandal with seated diners, a riverside road with time-lapse traffic, pilgrims, a small town. Everything in code.
import * as THREE from '/node_modules/three/build/three.module.js';

const rnd = (() => { let s = 90210; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, metalness: 0, ...o });
function tex(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const box = (w, h, d, m, x, y, z, sh = true) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = sh; b.receiveShadow = true; return b; };

export function buildWorld() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#9FD4F5');
  scene.fog = new THREE.Fog('#BFE3F7', 90, 420);
  const hemi = new THREE.HemisphereLight('#CFE9FF', '#C9905A', 1.05); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#FFF1D6', 3.1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; scene.add(sun, sun.target);

  // ground: warm sandy town ground, dark road, ghat, river
  const gtex = tex(512, 512, (g, w, h) => { g.fillStyle = '#E3C99A'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${120 + rnd() * 80},${90 + rnd() * 60},50,${0.08 + rnd() * 0.1})`; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 6, 2 + rnd() * 6); } });
  gtex.wrapS = gtex.wrapT = THREE.RepeatWrapping; gtex.repeat.set(40, 40);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), M('#FFFFFF', { map: gtex })); ground.rotation.x = -Math.PI / 2; ground.position.z = 290; ground.position.y = 0; ground.receiveShadow = true;
  ground.geometry.translate(0, 0, 0); ground.position.set(0, 0, 290 - 300 + 0); scene.add(ground);
  // the ground plane spans z -10..590 (river below z<-10)
  ground.position.z = 290;
  const river = new THREE.Mesh(new THREE.PlaneGeometry(900, 400), M('#1E8FC4', { roughness: 0.15, metalness: 0.1 })); river.rotation.x = -Math.PI / 2; river.position.set(0, -1.6, -210); river.receiveShadow = true; scene.add(river);
  const ripples = tex(512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3; for (let i = 0; i < 160; i++) { const x = rnd() * w, y = rnd() * h, l = 10 + rnd() * 40; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 4, x + l, y); g.stroke(); } });
  ripples.wrapS = ripples.wrapT = THREE.RepeatWrapping; ripples.repeat.set(30, 14);
  const rip = new THREE.Mesh(new THREE.PlaneGeometry(900, 400), new THREE.MeshBasicMaterial({ map: ripples, transparent: true, depthWrite: false })); rip.rotation.x = -Math.PI / 2; rip.position.set(0, -1.55, -210); scene.add(rip);
  // far bank: green hills
  for (let i = 0; i < 14; i++) { const h = new THREE.Mesh(new THREE.SphereGeometry(30 + rnd() * 25, 20, 12), M('#3FA34D')); h.scale.y = 0.35; h.position.set(-300 + i * 45, -4, -330 - rnd() * 40); scene.add(h); }
  // ghat steps down to the river (z -10 .. -22), stone
  const stone = M('#D9C7A6'), stone2 = M('#C8B08A');
  for (let s = 0; s < 8; s++) scene.add(box(90, 0.2, 1.6, s % 2 ? stone : stone2, 0, -0.1 - s * 0.2, -10.8 - s * 1.6, false));
  // little ghat mandaps (pavilions) along the steps
  for (let i = -3; i <= 3; i++) { if (i === 0) continue; const x = i * 12; const m = M(['#F6E7C8', '#FFD7A8', '#F9C9C9'][Math.abs(i) % 3]); scene.add(box(2.4, 0.25, 2.4, stone, x, 0.12, -9.6)); for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) scene.add(box(0.22, 2.2, 0.22, m, x + dx, 1.35, -9.6 + dz)); scene.add(box(2.7, 0.35, 2.7, m, x, 2.6, -9.6)); const dome = new THREE.Mesh(new THREE.ConeGeometry(1.2, 1.4, 8), M('#E8A33D')); dome.position.set(x, 3.45, -9.6); dome.castShadow = true; scene.add(dome); }
  // boats on the river
  const boats = [];
  for (let i = 0; i < 6; i++) { const g = new THREE.Group(); const hull = new THREE.Mesh(new THREE.BoxGeometry(5, 0.7, 1.4), M(['#E2412F', '#2E6FE0', '#F4B400'][i % 3])); hull.castShadow = true; const can = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 2.2, 12, 1, true, 0, Math.PI), M('#F5EBD0', { side: THREE.DoubleSide })); can.rotation.z = Math.PI / 2; can.position.y = 0.4; g.add(hull, can); g.position.set(-60 + i * 25, -1.3, -30 - (i % 3) * 14); scene.add(g); boats.push({ g, x0: g.position.x, v: 1.5 + (i % 3) * 0.7 }); }

  // temple (generic): walled court at x -22..-2, tower at (-12, ?, -3)
  const TX = -13, TZ = -1;
  scene.add(box(20, 0.6, 14, M('#EFE3CF'), TX, 0.3, TZ));
  const wallM = M('#F4ECDC'); scene.add(box(20, 2.2, 0.5, wallM, TX, 1.4, TZ + 7)); scene.add(box(0.5, 2.2, 14, wallM, TX - 10, 1.4, TZ)); scene.add(box(0.5, 2.2, 14, wallM, TX + 10, 1.4, TZ));
  // red-white wall stripes
  const stripe = tex(256, 64, (g, w, h) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#C8342B' : '#F8F1E4'; g.fillRect(i * 16, 0, 16, h); } });
  stripe.wrapS = THREE.RepeatWrapping; stripe.repeat.set(4, 1);
  scene.add(box(20.05, 1.0, 0.55, M('#FFFFFF', { map: stripe }), TX, 1.6, TZ + 7));
  // hall with pillars
  const hall = M('#FFF4E0'); scene.add(box(10, 0.3, 7, hall, TX, 0.75, TZ - 1)); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) scene.add(box(0.35, 2.6, 0.35, hall, TX - 4.5 + i * 1.8, 2.1, TZ - 4 + j * 3)); scene.add(box(10.6, 0.5, 7.4, M('#F0D7A8'), TX, 3.6, TZ - 1));
  // stepped tower (vimana-like), cream with ochre bands
  for (let k = 0; k < 7; k++) { const s = 5.2 - k * 0.65; scene.add(box(s, 1.1, s, k % 2 ? M('#F7E6C4') : M('#E9B65C'), TX, 4.4 + k * 1.1, TZ - 1)); }
  const fin = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 10), M('#FFC83A', { metalness: 0.6, roughness: 0.3 })); fin.position.set(TX, 12.4, TZ - 1); scene.add(fin);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.9), M('#FF7A00', { side: THREE.DoubleSide })); flag.position.set(TX + 0.8, 13.6, TZ - 1); scene.add(flag);
  const pole = box(0.08, 2.6, 0.08, M('#555'), TX, 13.2, TZ - 1); scene.add(pole);
  // gateway on the road side
  for (let k = 0; k < 4; k++) { const s = 4.2 - k * 0.7; scene.add(box(s, 1.0, 1.4, k % 2 ? M('#F7E6C4') : M('#E9B65C'), TX, 2.5 + k * 1.0, TZ + 7)); }

  // meal pandal at x 4..12, z -4..4: striped canopy, mats, diners
  const PX = 8, PZ = 0;
  const can = tex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = ['#FF3B6B', '#FFD23F', '#21B6A8', '#FFFFFF'][i % 4]; g.fillRect(i * 32, 0, 32, h); } });
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(12, 0.12, 7), M('#FFFFFF', { map: can })); canopy.position.set(PX + 1, 3.3, PZ - 2.5); canopy.castShadow = true; canopy.receiveShadow = true; scene.add(canopy);
  for (const [dx, dz] of [[-5, -3.4], [5, -3.4], [-5, 3.4], [5, 3.4]]) scene.add(box(0.15, 3.3, 0.15, M('#8A5A2B'), PX + 1 + dx, 1.65, PZ - 2.5 + dz));
  const diners = []; const dinerGeo = new THREE.CapsuleGeometry(0.22, 0.35, 4, 8);
  const cols = ['#FF5A5F', '#3D7BFF', '#FFC233', '#2FBF71', '#B45CFF', '#FF8A3D', '#F2F2F2', '#E94FA0'];
  for (let r = 0; r < 3; r++) { scene.add(box(9, 0.03, 0.9, M('#2E7D32'), PX + 1, 0.02, PZ - 4 + r * 2.4, false)); for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(dinerGeo, M(cols[(i * 3 + r) % cols.length])); m.position.set(PX - 3.2 + i * 0.75, 0.42, PZ - 4.55 + r * 2.4); m.castShadow = true; scene.add(m); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), M('#8D5A3B')); hd.position.set(m.position.x, 0.92, m.position.z); scene.add(hd); const leaf = new THREE.Mesh(new THREE.CircleGeometry(0.18, 12), M('#3FBF3F')); leaf.rotation.x = -Math.PI / 2; leaf.position.set(m.position.x, 0.05, m.position.z + 0.45); scene.add(leaf); diners.push({ m, hd, ph: rnd() * 6 }); } }
  // chai counter (Laddu's stove) at (5.2, 0, 2.3)
  const CH = new THREE.Vector3(5.0, 0, 2.6);
  scene.add(box(1.6, 0.9, 0.7, M('#B5651D'), CH.x, 0.45, CH.z));
  const stove = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.18, 16), M('#333')); stove.position.set(CH.x - 0.35, 0.99, CH.z); scene.add(stove);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.26, 16), M('#C9CED8', { metalness: 0.8, roughness: 0.25 })); pot.position.set(CH.x - 0.35, 1.21, CH.z); scene.add(pot);
  const cups = []; for (let i = 0; i < 12; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.1, 10), M('#FFF7E8')); c.position.set(CH.x + 0.05 + (i % 6) * 0.11, 0.95, CH.z - 0.15 + Math.floor(i / 6) * 0.2); c.castShadow = true; scene.add(c); cups.push(c); }
  const steam = []; for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.6, depthWrite: false })); scene.add(s); steam.push(s); }

  // road along x at z 9..14, with dashes
  scene.add(box(600, 0.04, 5, M('#3A3A44', { roughness: 0.9 }), 0, 0.02, 11.5, false));
  for (let i = -60; i < 60; i++) scene.add(box(1.6, 0.01, 0.16, M('#F3F3F3'), i * 5, 0.05, 11.5, false));
  // cars (time-lapse traffic) instanced
  const carCols = ['#FF3B30', '#FFCC00', '#34C759', '#007AFF', '#FFFFFF', '#FF9500', '#AF52DE'];
  const cars = []; for (let i = 0; i < 26; i++) { const g = new THREE.Group(); const lane = i % 2; const col = carCols[i % carCols.length]; const kind = i % 5 === 0 ? 'bus' : i % 3 === 0 ? 'auto' : 'car';
    const L = kind === 'bus' ? 6 : kind === 'auto' ? 1.9 : 3.6, Wd = kind === 'bus' ? 2.2 : kind === 'auto' ? 1.2 : 1.7;
    const body = box(L, kind === 'bus' ? 2.2 : 0.8, Wd, M(kind === 'auto' ? '#FFD000' : col, { roughness: 0.35, metalness: 0.2 }), 0, kind === 'bus' ? 1.3 : 0.55, 0); g.add(body);
    if (kind !== 'bus') g.add(box(L * 0.55, 0.55, Wd * 0.9, M(kind === 'auto' ? '#1E7D32' : '#1C2333', { roughness: 0.15, metalness: 0.5 }), -L * 0.05, 1.2, 0));
    else g.add(box(L * 0.95, 0.6, Wd + 0.02, M('#1C2333', { roughness: 0.15, metalness: 0.5 }), 0, 1.75, 0));
    g.position.set(0, 0, lane ? 10.3 : 12.7); g.rotation.y = lane ? 0 : Math.PI; scene.add(g); cars.push({ g, lane, off: rnd() * 300, v: 9 + rnd() * 6 }); }
  // pilgrims walking along the road side and on the ghat
  const pil = []; const pGeo = new THREE.CapsuleGeometry(0.2, 0.5, 4, 8);
  for (let i = 0; i < 90; i++) { const m = new THREE.Mesh(pGeo, M(cols[i % cols.length])); m.castShadow = true; const hd = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), M('#7A4A2E')); scene.add(m, hd); const onGhat = i % 3 === 0; pil.push({ m, hd, onGhat, z: onGhat ? -10.5 - rnd() * 6 : 7.6 + rnd() * 1.4, off: rnd() * 200, v: (rnd() > 0.5 ? 1 : -1) * (0.9 + rnd() * 0.6), y: 0 }); }
  // town blocks beyond the road (z 16..60)
  const facade = (base) => tex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { g.fillStyle = '#3B4A63'; g.fillRect(18 + c * 60, 24 + r * 78, 34, 44); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(18 + c * 60, 24 + r * 78, 34, 8); } g.fillStyle = 'rgba(0,0,0,0.15)'; g.fillRect(0, h - 24, w, 24); });
  const tcols = ['#FFB3C7', '#FFE08A', '#9FE3C8', '#B9C9FF', '#FFCC99', '#F4F4F4', '#C7F08A', '#FF9E80'];
  const ftex = tcols.map(facade);
  for (let i = 0; i < 110; i++) { const x = -110 + (i % 22) * 10 + rnd() * 2, z = 18 + Math.floor(i / 22) * 11 + rnd() * 2; if (Math.abs(x - TX) < 3 && z < 20) continue; const h = 3 + Math.floor(rnd() * 3) * 3; const k = i % tcols.length; const b = box(7 + rnd() * 2, h, 7, M('#FFFFFF', { map: ftex[k] }), x, h / 2, z); scene.add(b); scene.add(box(7.4, 0.3, 7.4, M('#E8DCC8'), x, h + 0.15, z)); if (i % 4 === 0) scene.add(box(1.4, 1.0, 1.4, M('#2F6FDE'), x + 2, h + 0.8, z + 1.5)); }
  // trees
  const trunk = M('#7A4E2D'), leafs = [M('#2FAE4A'), M('#3CC45A'), M('#249A3E')];
  const tree = (x, z, s = 1) => { scene.add(box(0.35 * s, 2.2 * s, 0.35 * s, trunk, x, 1.1 * s, z)); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6 * s, 1), leafs[Math.floor(rnd() * 3)]); c.position.set(x, 3.2 * s, z); c.castShadow = true; scene.add(c); };
  for (let i = 0; i < 40; i++) { const x = -120 + i * 6 + rnd() * 3; if (Math.abs(x - TX) < 12 || (x > 1 && x < 15)) continue; tree(x, 6.2 + rnd() * 1.5, 0.8 + rnd() * 0.5); }
  for (let i = 0; i < 12; i++) tree(-60 + i * 11 + rnd() * 3, -6 - rnd() * 2, 0.9 + rnd() * 0.4);

  // Chintu's pink SUV (no logos)
  const suv = new THREE.Group(); suv.add(box(4.4, 1.3, 2.0, M('#FF4FA3', { roughness: 0.3, metalness: 0.3 }), 0, 0.95, 0)); suv.add(box(2.8, 0.8, 1.9, M('#202638', { roughness: 0.1, metalness: 0.6 }), -0.3, 1.95, 0));
  for (const [dx, dz] of [[-1.4, -1], [1.4, -1], [-1.4, 1], [1.4, 1]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 16), M('#111')); w.rotation.x = Math.PI / 2; w.position.set(dx, 0.42, dz); suv.add(w); }
  suv.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(suv); suv.position.set(-200, 0, 10.3);

  function tick(tw, t) {   // tw = world time (time-lapse), t = film time (smooth)
    ripples.offset.set(tw * 0.004, tw * 0.002);
    for (const c of cars) { const span = 320; let x = ((c.off + tw * c.v) % span) - 160; if (c.lane === 0) x = -x; c.g.position.x = x; }
    for (const p of pil) { const span = 140; const x = ((p.off + tw * p.v) % span + span) % span - 70; const b = Math.abs(Math.sin(tw * 4 + p.off)) * 0.06; p.m.position.set(x, (p.onGhat ? -0.2 : 0) + 0.45 + b, p.z); p.hd.position.set(x, (p.onGhat ? -0.2 : 0) + 1.05 + b, p.z); }
    for (const d of diners) { const b = Math.max(0, Math.sin(tw * 3 + d.ph)) * 0.05; d.hd.position.y = 0.92 - b; }
    for (const b of boats) b.g.position.x = b.x0 + ((tw * b.v) % 120);
    flag.rotation.y = Math.sin(t * 4) * 0.25;
    steam.forEach((s, i) => { const a = (t * 0.6 + i / 5) % 1; s.position.set(CH.x - 0.35 + Math.sin(i * 2 + t) * 0.05, 1.4 + a * 0.8, CH.z); s.scale.setScalar(0.6 + a * 1.4); s.material.opacity = 0.55 * (1 - a); });
  }
  return { scene, sun, hemi, tick, pil, cups, CH, suv, TEMPLE: new THREE.Vector3(TX, 6, TZ - 1), PANDAL: new THREE.Vector3(PX, 1, PZ - 1) };
}
