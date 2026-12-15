// Godavari bridge at sunrise (Telangana side): a long road bridge across a wide river, piers, railings, a footpath where
// the cast stands, time-lapse traffic, boats, sandbanks, green banks with a small town, sunrise sky. Everything in code.
import * as THREE from '/node_modules/three/build/three.module.js';

const rnd = (() => { let s = 4417; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, metalness: 0, ...o });
function tex(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const box = (w, h, d, m, x, y, z, sh = true) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = sh; b.receiveShadow = true; return b; };

export function buildWorld() {
  const scene = new THREE.Scene();
  const skyT = tex(8, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4FA8EE'); gr.addColorStop(0.36, '#A9D8F5'); gr.addColorStop(0.46, '#FFD9A6'); gr.addColorStop(0.5, '#FFB27A'); gr.addColorStop(1, '#FFB27A'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(700, 32, 16), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false })); scene.add(sky);
  scene.background = new THREE.Color('#A9D8F5');
  scene.fog = new THREE.Fog('#FFD6B0', 140, 600);
  const hemi = new THREE.HemisphereLight('#D6ECFF', '#E0A070', 1.05); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#FFE2B8', 3.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; scene.add(sun, sun.target);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(24, 32), new THREE.MeshBasicMaterial({ color: '#FFF0B8', fog: false })); disc.position.set(-150, 22, -620); disc.lookAt(0, 22, 0); scene.add(disc);
  const glow = new THREE.Mesh(new THREE.CircleGeometry(70, 32), new THREE.MeshBasicMaterial({ color: '#FFC27A', transparent: true, opacity: 0.35, fog: false, depthWrite: false })); glow.position.set(-150, 22, -618); glow.lookAt(0, 22, 0); scene.add(glow);

  const RY = -9;
  const river = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), M('#2A9BD0', { roughness: 0.12, metalness: 0.15 })); river.rotation.x = -Math.PI / 2; river.position.set(0, RY, 0); river.receiveShadow = true; scene.add(river);
  const ripples = tex(512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 200; i++) { const x = rnd() * w, y = rnd() * h, l = 10 + rnd() * 40; g.strokeStyle = i % 4 ? 'rgba(255,255,255,0.35)' : 'rgba(255,210,150,0.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 4, x + l, y); g.stroke(); } });
  ripples.wrapS = ripples.wrapT = THREE.RepeatWrapping; ripples.repeat.set(50, 50);
  const rip = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), new THREE.MeshBasicMaterial({ map: ripples, transparent: true, depthWrite: false })); rip.rotation.x = -Math.PI / 2; rip.position.set(0, RY + 0.05, 0); scene.add(rip);
  for (let i = 0; i < 7; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 10), M('#F0D7A6')); s.scale.set(18 + rnd() * 30, 0.8, 6 + rnd() * 8); s.position.set(-200 + i * 70 + rnd() * 20, RY, (i % 2 ? -50 : 60) - rnd() * 40); s.receiveShadow = true; scene.add(s); }
  scene.add(box(300, 12, 900, M('#7CC86A'), -320, RY + 5, 0, false));
  scene.add(box(300, 12, 900, M('#3E9E48'), 320, RY + 5, 0, false));
  for (let i = 0; i < 70; i++) { const h = new THREE.Mesh(new THREE.IcosahedronGeometry(3 + rnd() * 3, 1), M(['#2E8B3E', '#3DAA4E', '#257A35'][i % 3])); h.position.set(178 + rnd() * 120, RY + 13 + rnd() * 2, -200 + rnd() * 400); h.castShadow = true; scene.add(h); }
  const tcols = ['#FFB3C7', '#FFE08A', '#9FE3C8', '#B9C9FF', '#FFCC99', '#F4F4F4', '#C7F08A', '#FF9E80'];
  const facade = (base) => tex(128, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { g.fillStyle = '#3B4A63'; g.fillRect(12 + c * 40, 16 + r * 52, 22, 30); } });
  const ftex = tcols.map(facade);
  for (let i = 0; i < 60; i++) { const x = -180 - rnd() * 110, z = -150 + rnd() * 300; if (Math.abs(z - 7) < 10) continue; const h = 3 + Math.floor(rnd() * 3) * 3; scene.add(box(7, h, 7, M('#FFFFFF', { map: ftex[i % 8] }), x, RY + 11 + h / 2, z)); }

  // bridge deck: x -170..170, z 0..15, top y 0. footpath z 0.6..8.4 (cast), road z 8.6..14.4
  const DL = 340;
  scene.add(box(DL, 1.6, 15.6, M('#C9C2B6'), 0, -0.8, 7.5));
  scene.add(box(DL, 0.06, 7.8, M('#C7B192', { roughness: 0.95 }), 0, 0.03, 4.5, false));
  scene.add(box(DL, 0.06, 5.8, M('#3A3A44', { roughness: 0.9 }), 0, 0.03, 11.5, false));
  for (let i = -34; i < 34; i++) scene.add(box(1.6, 0.01, 0.16, M('#F3F3F3'), i * 5, 0.07, 11.5, false));
  const kerb = tex(256, 32, (g, w, h) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#111' : '#FFD23F'; g.fillRect(i * 16, 0, 16, h); } }); kerb.wrapS = THREE.RepeatWrapping; kerb.repeat.set(40, 1);
  scene.add(box(DL, 0.3, 0.3, M('#FFFFFF', { map: kerb }), 0, 0.15, 8.5, false));
  const railM = M('#F4F1EA'), railB = M('#2F6FDE');
  for (const z of [0.45, 15.1]) { scene.add(box(DL, 0.12, 0.12, railB, 0, 1.15, z)); scene.add(box(DL, 0.1, 0.1, railM, 0, 0.6, z)); for (let x = -170; x <= 170; x += 2.5) scene.add(box(0.14, 1.2, 0.14, railM, x, 0.6, z)); }
  for (let x = -150; x <= 150; x += 30) { scene.add(box(3, -RY - 1.6, 10, M('#BDB3A3'), x, (RY - 1.6) / 2, 7.5)); const cw = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 3, 3), M('#A89E8E')); cw.position.set(x, RY + 1.2, 2.2); scene.add(cw); }
  for (let x = -150; x <= 150; x += 15) { scene.add(box(0.15, 5, 0.15, M('#5A5F6B'), x, 2.5, 0.9)); scene.add(box(0.2, 0.12, 1.2, M('#5A5F6B'), x, 5, 1.4)); scene.add(box(0.3, 0.18, 0.5, M('#FFF6C9', { emissive: '#FFE7A0', emissiveIntensity: 0.4 }), x, 4.9, 1.9)); }
  // green road sign gantry beyond the road
  const signT = tex(512, 160, (g, w, h) => { g.fillStyle = '#0A7A3D'; g.fillRect(0, 0, w, h); g.strokeStyle = '#FFF'; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = '#FFF'; g.font = "900 64px 'Noto Sans Devanagari'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('गोदावरी पुल', w / 2, h / 2 + 6); });
  const SX = 14;
  scene.add(box(0.3, 6.5, 0.3, M('#666'), SX - 4, 3.25, 15.6)); scene.add(box(0.3, 6.5, 0.3, M('#666'), SX + 4, 3.25, 15.6));
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.8), new THREE.MeshBasicMaterial({ map: signT })); sign.position.set(SX, 6.2, 15.45); sign.rotation.y = Math.PI; scene.add(sign);
  const signF = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.8), new THREE.MeshBasicMaterial({ map: signT })); signF.position.set(SX, 6.2, 15.75); scene.add(signF);

  const boats = [];
  for (let i = 0; i < 9; i++) { const g = new THREE.Group(); const hull = new THREE.Mesh(new THREE.BoxGeometry(5, 0.8, 1.5), M(['#E2412F', '#2E6FE0', '#F4B400'][i % 3])); hull.castShadow = true; const can = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 2.2, 12, 1, true, 0, Math.PI), M('#F5EBD0', { side: THREE.DoubleSide })); can.rotation.z = Math.PI / 2; can.position.y = 0.45; g.add(hull, can); g.position.set(-120 + i * 30, RY + 0.3, (i % 2 ? 40 : -25) - (i % 3) * 22); scene.add(g); boats.push({ g, x0: g.position.x, v: 1.2 + (i % 3) * 0.6 }); }
  const birds = []; for (let i = 0; i < 10; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.06, 0.2), M('#333')); scene.add(b); birds.push({ b, off: rnd() * 100, y: 7 + rnd() * 6, z: -8 - rnd() * 30 }); }

  const carCols = ['#FF3B30', '#FFCC00', '#34C759', '#007AFF', '#FFFFFF', '#FF9500', '#AF52DE'];
  const cars = []; for (let i = 0; i < 22; i++) { const g = new THREE.Group(); const lane = i % 2; const col = carCols[i % carCols.length]; const kind = i % 6 === 0 ? 'truck' : i % 3 === 0 ? 'auto' : 'car';
    const L = kind === 'truck' ? 6 : kind === 'auto' ? 1.9 : 3.6, Wd = kind === 'truck' ? 2.2 : kind === 'auto' ? 1.2 : 1.7;
    g.add(box(L, kind === 'truck' ? 2.2 : 0.8, Wd, M(kind === 'auto' ? '#FFD000' : kind === 'truck' ? '#F28C28' : col, { roughness: 0.35, metalness: 0.2 }), 0, kind === 'truck' ? 1.3 : 0.55, 0));
    g.add(box(kind === 'truck' ? 1.6 : L * 0.55, 0.6, Wd * 0.92, M(kind === 'auto' ? '#1E7D32' : '#1C2333', { roughness: 0.15, metalness: 0.5 }), kind === 'truck' ? L * 0.35 : -L * 0.05, kind === 'truck' ? 2.0 : 1.2, 0));
    g.position.set(0, 0, lane ? 10.1 : 12.9); g.rotation.y = lane ? 0 : Math.PI; scene.add(g); cars.push({ g, lane, off: rnd() * 340, v: 9 + rnd() * 6 }); }
  const cols = ['#FF5A5F', '#3D7BFF', '#FFC233', '#2FBF71', '#B45CFF', '#FF8A3D', '#F2F2F2', '#E94FA0'];
  const pil = []; const pGeo = new THREE.CapsuleGeometry(0.2, 0.5, 4, 8);
  for (let i = 0; i < 30; i++) { const m = new THREE.Mesh(pGeo, M(cols[i % cols.length])); m.castShadow = true; const hd = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), M('#7A4A2E')); scene.add(m, hd); pil.push({ m, hd, z: 14.6, off: rnd() * 200, v: (rnd() > 0.5 ? 1 : -1) * (0.9 + rnd() * 0.6) }); }

  const suv = new THREE.Group(); suv.add(box(4.4, 1.3, 2.0, M('#FF4FA3', { roughness: 0.3, metalness: 0.3 }), 0, 0.95, 0)); suv.add(box(2.8, 0.8, 1.9, M('#202638', { roughness: 0.1, metalness: 0.6 }), -0.3, 1.95, 0));
  for (const [dx, dz] of [[-1.4, -1], [1.4, -1], [-1.4, 1], [1.4, 1]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 16), M('#111')); w.rotation.x = Math.PI / 2; w.position.set(dx, 0.42, dz); suv.add(w); }
  suv.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(suv); suv.position.set(-200, 0, 10.1);
  const bus = new THREE.Group(); bus.add(box(8, 2.4, 2.4, M('#1FA24A', { roughness: 0.4 }), 0, 1.5, 0)); bus.add(box(8.02, 0.5, 2.42, M('#FFD23F'), 0, 0.6, 0)); bus.add(box(7.4, 0.7, 2.44, M('#1C2333', { roughness: 0.1, metalness: 0.5 }), 0, 2.1, 0));
  for (const dx of [-2.8, 2.8]) for (const dz of [-1.2, 1.2]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 16), M('#111')); w.rotation.x = Math.PI / 2; w.position.set(dx, 0.5, dz); bus.add(w); }
  bus.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(bus); bus.position.set(-200, 0, 10.1);
  const packet = new THREE.Group(); packet.add(box(0.4, 0.26, 0.3, M('#2FBF71'), 0, 0, 0)); packet.add(box(0.42, 0.06, 0.32, M('#FF3EA5'), 0, 0.02, 0)); scene.add(packet); packet.position.y = -50;
  const can = box(0.32, 0.44, 0.22, M('#FFC300', { roughness: 0.4 }), 0, -50, 0); scene.add(can);

  function tick(tw, t) {
    ripples.offset.set(tw * 0.003, tw * 0.0015);
    for (const c of cars) { const span = 340; let x = ((c.off + tw * c.v) % span) - 170; if (c.lane === 0) x = -x; c.g.position.x = x; }
    for (const p of pil) { const span = 300; const x = ((p.off + tw * p.v) % span + span) % span - 150; const b = Math.abs(Math.sin(tw * 4 + p.off)) * 0.06; p.m.position.set(x, 0.45 + b, p.z); p.hd.position.set(x, 1.05 + b, p.z); }
    for (const b of boats) b.g.position.x = b.x0 + ((tw * b.v) % 120);
    for (const b of birds) { const x = ((b.off + t * 4) % 120) - 60; b.b.position.set(x, b.y + Math.sin(t * 2 + b.off) * 0.5, b.z); b.b.rotation.z = Math.sin(t * 12 + b.off) * 0.5; }
  }
  return { scene, sun, hemi, tick, pil, suv, bus, packet, can, RIVER: new THREE.Vector3(-10, RY, -30), BRIDGE: new THREE.Vector3(0, 0, 7.5) };
}
