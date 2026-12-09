// ₹500 Mein Bharat sets. charminarSquare(E): sunny old-city square with a stylised Charminar, bunting and Laddu Anna's chai stall.
import * as THREE from 'three';
import * as WD from './world.js';
import { canvasTex, mat, T } from './world.js';

const shade = (hex, k) => { const c = new THREE.Color(hex); c.multiplyScalar(k); return '#' + c.getHexString(); };
const box = (w, h, d, m, x = 0, y = 0, z = 0, parent) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; if (parent) parent.add(b); return b; };
const cyl = (r1, r2, h, m, x, y, z, parent, seg = 20) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m); c.position.set(x, y, z); c.castShadow = c.receiveShadow = true; if (parent) parent.add(c); return c; };
const sph = (r, m, x, y, z, parent, sy = 1) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 14), m); s.scale.y = sy; s.position.set(x, y, z); s.castShadow = true; if (parent) parent.add(s); return s; };

const PLASTER = '#F0DDB8', PLASTER_D = '#D9BE92', PURPLE = '#8E3FD6', TEAL = '#2FB6A8';

/** painted face of the Charminar: a big pointed arch, a row of small arches above, ornate band, parapet niches */
function charFace(w, h) {
  return canvasTex('charface' + w + h, Math.round(w * 120), Math.round(h * 120), (g, cw, ch) => {
    g.fillStyle = PLASTER; g.fillRect(0, 0, cw, ch);
    for (let i = 0; i < 400; i++) { g.fillStyle = 'rgba(160,120,70,0.05)'; g.fillRect(Math.random() * cw, Math.random() * ch, 3 + Math.random() * 20, 2); }
    // base plinth band
    g.fillStyle = PLASTER_D; g.fillRect(0, ch * 0.93, cw, ch * 0.07);
    // big pointed arch
    const ax = cw / 2, aw = cw * 0.5, ab = ch * 0.93, at = ch * 0.38;
    const arch = (x, w2, top, bot, fill) => { g.beginPath(); g.moveTo(x - w2 / 2, bot); g.lineTo(x - w2 / 2, top + w2 * 0.5); g.quadraticCurveTo(x - w2 / 2, top + w2 * 0.12, x, top); g.quadraticCurveTo(x + w2 / 2, top + w2 * 0.12, x + w2 / 2, top + w2 * 0.5); g.lineTo(x + w2 / 2, bot); g.closePath(); g.fillStyle = fill; g.fill(); };
    arch(ax, aw + 44, at - 26, ab, PURPLE); arch(ax, aw + 18, at - 10, ab, '#F6E9C8'); arch(ax, aw, at, ab, '#3A2350');
    const gr = g.createLinearGradient(0, at, 0, ab); gr.addColorStop(0, '#5A3A7A'); gr.addColorStop(1, '#1E1230'); arch(ax, aw - 26, at + 14, ab, gr);
    g.fillStyle = '#FFD60A'; for (let i = 0; i < 9; i++) { const a = Math.PI * (0.12 + i * 0.095); g.beginPath(); g.arc(ax + Math.cos(a) * (aw / 2 + 8), at + aw * 0.5 - Math.sin(a) * (aw * 0.5 + 6) + 20, 7, 0, 7); g.fill(); }
    // upper arcade of small arches
    const n = 5, aw2 = cw / n;
    for (let i = 0; i < n; i++) { const x = aw2 * (i + 0.5); arch(x, aw2 * 0.42, ch * 0.12, ch * 0.3, PURPLE); arch(x, aw2 * 0.32, ch * 0.135, ch * 0.3, '#3A2350'); }
    // cornice + parapet niches
    g.fillStyle = PLASTER_D; g.fillRect(0, ch * 0.31, cw, ch * 0.025); g.fillStyle = '#FFD60A'; g.fillRect(0, ch * 0.335, cw, ch * 0.012);
    g.fillStyle = PLASTER_D; g.fillRect(0, 0, cw, ch * 0.07);
    for (let i = 0; i < 16; i++) { g.fillStyle = '#FFF6DC'; g.fillRect(cw * (i + 0.2) / 16, ch * 0.005, cw / 16 * 0.55, ch * 0.05); g.fillStyle = PURPLE; g.fillRect(cw * (i + 0.34) / 16, ch * 0.012, cw / 16 * 0.26, ch * 0.036); }
  });
}

export function charminar() {
  const g = new THREE.Group();
  const face = charFace(8, 8.2), plain = mat({ color: PLASTER }), top = mat({ color: PLASTER_D });
  const bm = [mat({ map: face }), mat({ map: face }), top, top, mat({ map: face }), mat({ map: face })];
  const base = new THREE.Mesh(new THREE.BoxGeometry(8, 8.2, 8), bm); base.position.y = 4.1; base.castShadow = base.receiveShadow = true; g.add(base);
  // roof terrace and central dome chamber
  box(8.6, 0.3, 8.6, mat({ color: PLASTER_D }), 0, 8.35, 0, g);
  box(5, 1.8, 5, mat({ map: charFace(5, 1.8) }), 0, 9.4, 0, g);
  const dm = mat({ color: '#F7EBD0', roughness: 0.5 });
  sph(1.5, dm, 0, 10.3, 0, g, 0.8); cyl(0.07, 0.07, 1, mat({ color: '#FFD60A' }), 0, 11.9, 0, g, 8); sph(0.14, mat({ color: '#FFD60A' }), 0, 12.5, 0, g);
  // four minarets
  const gold = mat({ color: '#FFD60A', roughness: 0.4, metalness: 0.2 });
  [[-4, -4], [4, -4], [-4, 4], [4, 4]].forEach(([x, z]) => {
    const m = new THREE.Group(); m.position.set(x, 0, z); g.add(m);
    cyl(0.62, 0.52, 9.2, plain, 0, 4.6, 0, m, 24);
    for (let k = 0; k < 4; k++) { cyl(0.78, 0.78, 0.16, mat({ color: PLASTER_D }), 0, 3 + k * 2.2, 0, m, 24); cyl(0.7, 0.7, 0.06, mat({ color: PURPLE }), 0, 3.14 + k * 2.2, 0, m, 24); }
    cyl(0.5, 0.46, 3.4, plain, 0, 10.9, 0, m, 24);
    cyl(0.95, 0.95, 0.2, mat({ color: PLASTER_D }), 0, 9.3, 0, m, 24);                                       // balcony
    for (let a = 0; a < 8; a++) { const t = a / 8 * Math.PI * 2; cyl(0.04, 0.04, 0.4, gold, Math.cos(t) * 0.88, 9.6, Math.sin(t) * 0.88, m, 6); }
    sph(0.62, dm, 0, 12.6, 0, m, 0.9); cyl(0.04, 0.04, 0.8, gold, 0, 13.5, 0, m, 6); sph(0.1, gold, 0, 13.95, 0, m);
    sph(0.34, mat({ color: PURPLE }), 0, 12.1, 0, m, 0.7);
  });
  return g;
}


/** Lal Darwaza gate + a small colourful temple (respectful, no deity shown): red pointed gateway, tiered vimana tower, kalash, flags, marigold garlands */
function gateFace(w, h) {
  return canvasTex('gate' + w + h, Math.round(w * 120), Math.round(h * 120), (g, cw, ch) => {
    g.fillStyle = '#E8353F'; g.fillRect(0, 0, cw, ch);
    for (let i = 0; i < 300; i++) { g.fillStyle = 'rgba(120,20,30,0.06)'; g.fillRect(Math.random() * cw, Math.random() * ch, 4 + Math.random() * 24, 2); }
    const ax = cw / 2, aw = cw * 0.56, ab = ch, at = ch * 0.2;
    const arch = (x, w2, top, bot, fill) => { g.beginPath(); g.moveTo(x - w2 / 2, bot); g.lineTo(x - w2 / 2, top + w2 * 0.5); g.quadraticCurveTo(x - w2 / 2, top + w2 * 0.1, x, top); g.quadraticCurveTo(x + w2 / 2, top + w2 * 0.1, x + w2 / 2, top + w2 * 0.5); g.lineTo(x + w2 / 2, bot); g.closePath(); g.fillStyle = fill; g.fill(); };
    arch(ax, aw + 50, at - 28, ab, '#FFD60A'); arch(ax, aw + 22, at - 12, ab, '#8E3FD6');
    const gr = g.createLinearGradient(0, at, 0, ab); gr.addColorStop(0, '#FFE9A8'); gr.addColorStop(1, '#FFB84A'); arch(ax, aw, at, ab, gr);
    g.fillStyle = '#FF3EA5'; for (let i = 0; i < 11; i++) { const a = Math.PI * (0.08 + i * 0.084); g.beginPath(); g.arc(ax + Math.cos(a) * (aw / 2 + 36), at + aw * 0.5 - Math.sin(a) * (aw * 0.5 + 30) + 30, 9, 0, 7); g.fill(); }
    g.fillStyle = '#FFD60A'; g.fillRect(0, ch * 0.07, cw, 12); g.fillStyle = '#8E3FD6'; for (let i = 0; i < 14; i++) g.fillRect(cw * i / 14 + 6, 0, cw / 14 - 12, ch * 0.05);
    g.fillStyle = '#FFD60A'; g.font = "900 64px 'Noto Sans Devanagari', Inter, sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeStyle = '#7A1020'; g.lineWidth = 10; g.strokeText('लाल दरवाज़ा', cw / 2, ch * 0.085 + 40); g.fillText('लाल दरवाज़ा', cw / 2, ch * 0.085 + 40);
  });
}
function templeFace(w, h, tiers) {
  return canvasTex('tmp' + w + h + tiers, Math.round(w * 120), Math.round(h * 120), (g, cw, ch) => {
    g.fillStyle = '#FFE9C8'; g.fillRect(0, 0, cw, ch);
    const rows = tiers; for (let r = 0; r < rows; r++) { const y0 = r * ch / rows; g.fillStyle = r % 2 ? '#FF8A5B' : '#FF3EA5'; g.fillRect(0, y0, cw, ch / rows * 0.18); g.fillStyle = '#FFD60A'; g.fillRect(0, y0 + ch / rows * 0.18, cw, 6);
      const n = 4 + r; for (let i = 0; i < n; i++) { const x = cw * (i + 0.5) / n; g.fillStyle = ['#8E3FD6', '#22D3EE', '#FFD60A', '#FF5A5F'][(i + r) % 4]; g.beginPath(); g.roundRect(x - cw / n * 0.22, y0 + ch / rows * 0.35, cw / n * 0.44, ch / rows * 0.5, 12); g.fill(); g.fillStyle = '#FFF6DC'; g.beginPath(); g.arc(x, y0 + ch / rows * 0.6, cw / n * 0.1, 0, 7); g.fill(); } }
  });
}
export function lalDarwazaSquare(E) {
  const scene = new THREE.Scene();
  WD.sky(scene, { top: '#2F7FE6', horizon: '#CDEBFF', ground: '#CDEBFF' });
  const sun = WD.sunlight(scene, E, { pos: [7, 14, 10], target: [0, 0, 0], box: 12, hemi: 1.3, i: 2.8 });
  sun.key.shadow.camera.far = 70; sun.key.shadow.camera.updateProjectionMatrix();
  WD.clouds(scene, [[-30, 30, -110, 18], [25, 36, -110, 22], [60, 24, -95, 13], [-62, 30, -85, 15], [4, 42, -120, 12]]);
  const pav = canvasTex('pav2', 512, 512, (g, w, h) => {
    g.fillStyle = '#D9A777'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { g.fillStyle = `hsl(${24 + Math.random() * 14},${42 + Math.random() * 12}%,${60 + Math.random() * 10}%)`; g.fillRect(x + 3, y + 3, 58, 58); }
  }, [14, 14]);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), mat({ map: pav })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  // the red gate: two thick pillars, a lintel, painted pointed arch on the front face
  const gate = new THREE.Group(); gate.position.set(0, 0, -13); scene.add(gate);
  const gm = [mat({ color: '#C92A36' }), mat({ color: '#C92A36' }), mat({ color: '#B7222E' }), mat({ color: '#B7222E' }), mat({ map: gateFace(9, 9.5) }), mat({ map: gateFace(9, 9.5) })];
  const gb = new THREE.Mesh(new THREE.BoxGeometry(9, 9.5, 2.2), gm); gb.position.y = 4.75; gb.castShadow = gb.receiveShadow = true; gate.add(gb);
  [-4.6, 4.6].forEach((x) => { cyl(0.7, 0.8, 11, mat({ color: '#E8353F' }), x, 5.5, 0, gate, 16); sph(0.8, mat({ color: '#FFD60A', metalness: 0.2 }), x, 11.4, 0, gate, 0.8); });
  // temple behind the gate: stacked tiers, gold kalash, saffron flags
  const T1 = new THREE.Group(); T1.position.set(0, 0, -20); scene.add(T1);
  box(9, 3.4, 7, mat({ map: templeFace(9, 3.4, 1) }), 0, 1.7, 0, T1);
  [[6.4, 3.0, 4.8, 4.9], [4.8, 2.7, 3.6, 7.6], [3.2, 2.4, 2.4, 10.0]].forEach(([w, h, d, y], i) => { const b = box(w, h, d, [0, 1, 2, 3, 4, 5].map((k) => (k === 4 || k === 5 ? mat({ map: templeFace(w, h, 2) }) : mat({ color: '#FF8A5B' }))), 0, y, 0, T1); });
  sph(1.0, mat({ color: '#FFB84A', roughness: 0.4 }), 0, 12.0, 0, T1, 1.1); cyl(0.06, 0.06, 1.2, mat({ color: '#FFD60A', metalness: 0.3 }), 0, 13.3, 0, T1, 8); sph(0.18, mat({ color: '#FFD60A' }), 0, 14.0, 0, T1);
  const flag = (x, y, z, col) => { cyl(0.04, 0.04, 2.4, mat({ color: '#6E4228' }), x, y, z, scene, 6); const f = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.6), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide })); f.position.set(x + 0.5, y + 0.8, z); scene.add(f); };
  [-4.6, 4.6].forEach((x) => { flag(x, 12.6, -13, '#FF8A1E'); }); flag(-3.2, 5.2, -20, '#FF8A1E'); flag(3.2, 5.2, -20, '#FF3EA5');
  // marigold garland swags on the gate
  const garland = (a, b, sag, col) => { const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24, p = new THREE.Vector3().lerpVectors(a, b, t); p.y -= Math.sin(t * Math.PI) * sag; pts.push(p); } const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.11, 6), mat({ color: col, roughness: 0.9 })); scene.add(m); };
  garland(new THREE.Vector3(-4.6, 7.4, -11.7), new THREE.Vector3(4.6, 7.4, -11.7), 1.6, '#FF9F1C'); garland(new THREE.Vector3(-4.6, 6.2, -11.6), new THREE.Vector3(4.6, 6.2, -11.6), 1.2, '#FFD60A');
  // old-city shop rows
  const SH = [['PEARLS', '#E85D8A', 'brick', '#8E3FD6'], ['IRANI CAFE', '#2FB6A8', 'wood', '#FFD60A'], ['ATTAR', '#F2A93B', 'brick', '#8E3FD6'], ['KEBAB', '#7B5BD6', 'wood', '#FF3EA5'], ['SWEETS', '#F26B5B', 'brick', '#FFD60A']];
  [-1, 1].forEach((s, si) => { let z = 1.5; for (let k = 0; k < 5; k++) {
    const [name, wall, kind, aw] = SH[(k + si * 2) % SH.length], w = 5.2 + (k % 3) * 0.6, h = 6.2 + (k % 2) * 1.6;
    const front = mat({ map: WD.facade(name, { wall, kind, awning: aw, w, h, seed: k + si * 7 + 3 }) }), side = mat({ color: shade(wall, 0.85) });
    const b = new THREE.Mesh(new THREE.BoxGeometry(6, h, w), s < 0 ? [front, side, side, side, side, side] : [side, front, side, side, side, side]);
    b.position.set(s * 10.6, h / 2, z - w / 2); b.castShadow = b.receiveShadow = true; scene.add(b); z -= w + 0.1; } });
  const cols = ['#FF8A1E', '#FF3EA5', '#FFD60A', '#8E3FD6'];
  for (let z = 1; z > -9; z -= 3.6) scene.add(WD.bunting(new THREE.Vector3(-7.6, 6.2, z), new THREE.Vector3(7.6, 6.2, z - 0.8), cols));
  [[-6, -4], [6, -4], [-5.4, 4], [5.4, 4]].forEach(([x, z]) => { const l = WD.lamp(); l.position.set(x, 0, z); scene.add(l); });
  // the chai stall (same as before)
  const stall = new THREE.Group(); stall.position.set(-1.6, 0, -2.6); scene.add(stall);
  box(3.0, 1.0, 1.0, mat({ map: T.planks('#9A5B34', [1.5, 0.5]) }), 0, 0.5, 0, stall);
  box(3.2, 0.1, 1.2, mat({ color: '#B97A45' }), 0, 1.05, 0, stall);
  [-1.45, 1.45].forEach((x) => { box(0.1, 2.9, 0.1, mat({ color: '#6E4228' }), x, 1.45, -0.5, stall); box(0.1, 2.9, 0.1, mat({ color: '#6E4228' }), x, 1.45, 0.55, stall); });
  const awn = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.08, 1.7), mat({ map: canvasTex('awn', 256, 64, (g, w, h) => { for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#FFD60A' : '#8E3FD6'; g.fillRect(i * w / 10, 0, w / 10, h); } }) }));
  awn.position.set(0, 2.95, 0.1); awn.rotation.x = 0.16; awn.castShadow = true; stall.add(awn);
  const board = WD.signBoard('लड्डू स्पेशल चाय', { w: 2.7, h: 0.62, bg: '#2A1745', fg: '#FFD60A', font: "'Noto Sans Devanagari'" }); board.position.set(0, 2.38, 0.6); stall.add(board);
  const kettle = new THREE.Group(); kettle.position.set(-0.9, 1.1, 0); stall.add(kettle);
  cyl(0.26, 0.3, 0.42, mat({ color: '#CFD6DD', metalness: 0.6, roughness: 0.3 }), 0, 0.22, 0, kettle, 20); sph(0.26, mat({ color: '#CFD6DD', metalness: 0.6, roughness: 0.3 }), 0, 0.43, 0, kettle, 0.5);
  cyl(0.05, 0.08, 0.3, mat({ color: '#CFD6DD', metalness: 0.6 }), 0.3, 0.36, 0, kettle, 10).rotation.z = -0.9;
  box(0.62, 0.08, 0.62, mat({ color: '#2A2438' }), -0.9, 1.12, 0, stall);
  for (let i = 0; i < 6; i++) cyl(0.07, 0.055, 0.14, mat({ color: '#F4D9A8', roughness: 0.2 }), 0.45 + (i % 3) * 0.22, 1.17, -0.25 + Math.floor(i / 3) * 0.3, stall, 12);
  for (let i = 0; i < 3; i++) cyl(0.2, 0.2, 0.16, mat({ color: ['#FF3EA5', '#22D3EE', '#FFD60A'][i] }), 1.28, 1.18 + i * 0.16, 0.1, stall, 16);
  box(1.4, 0.4, 0.5, mat({ color: '#8E5A34' }), 2.4, 0.2, -1.2, scene);
  return { scene, sun, stall, gate };
}
