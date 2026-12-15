import * as THREE from '/node_modules/three/build/three.module.js';
import { makeLaddu, makeKaalu, makeRani, makeChintu, makeAmma } from './cast3d.js';
const W = 1080, H = 1920, cv = document.getElementById('cv'), ctx = cv.getContext('2d'), GL = document.getElementById('gl');
GL.width = W; GL.height = H;
const R = new THREE.WebGLRenderer({ canvas: GL, antialias: true, preserveDrawingBuffer: true }); R.setSize(W, H, false);
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#BFD9EA');
scene.add(new THREE.HemisphereLight('#FFF6EA', '#B89878', 1.6));
const key = new THREE.DirectionalLight('#FFF1DC', 2.4); key.position.set(3, 6, 5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 6; key.shadow.bias = -0.0005;
Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); scene.add(key, key.target);
const fill = new THREE.DirectionalLight('#CFE3FF', 0.8); fill.position.set(-4, 3, 2); scene.add(fill);
const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.MeshStandardMaterial({ color: '#E8D9C2', roughness: 0.9 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
const cast = [makeLaddu(), makeKaalu(), makeRani(), makeChintu(), makeAmma()]; cast.forEach((c) => scene.add(c.group));
const cam = new THREE.PerspectiveCamera(30, W / H, 0.05, 200);
const VIEWS = [0, 0.75, Math.PI / 2];
window.DUR = 15;
window.render = (t) => {
  const ci = Math.min(4, Math.floor(t / 3)), vi = Math.floor(t % 3);
  cast.forEach((c, i) => { c.group.visible = i === ci; c.group.rotation.y = VIEWS[vi]; c.group.position.set(0, 0, 0); });
  const c = cast[ci]; const ph = ci === 2 ? 0 : 0; c.pose({ t: 1.3, talk: 0.0, mood: ci === 1 ? 'smug' : ci === 2 ? 'neutral' : 'happy', armL: [0.15, 0.2, 0], armR: [0.15, 0.2, 0] });
  const box = new THREE.Box3().setFromObject(c.group); const sz = box.getSize(new THREE.Vector3()), ce = box.getCenter(new THREE.Vector3());
  const d = Math.max(sz.y / (2 * Math.tan(15 * Math.PI / 180)) * 1.15, Math.max(sz.x, sz.z) / (2 * Math.tan(15 * Math.PI / 180) * W / H) * 1.1) + sz.z * 0.5;
  cam.position.set(0, ce.y + sz.y * 0.05, d); cam.lookAt(0, ce.y, 0); cam.updateProjectionMatrix();
  R.render(scene, cam); ctx.drawImage(GL, 0, 0);
  ctx.font = '900 64px sans-serif'; ctx.fillStyle = '#222'; ctx.textAlign = 'center'; ctx.fillText(['LADDU', 'KAALU', 'RANI', 'CHINTU', 'AMMA'][ci] + ' · ' + ['front', '3/4', 'side'][vi], 540, 1840);
};
window.render(0); window.READY = true;
// ---------- scene test (t >= 15): chai stall set, eye-level shots, yellow outlined captions ----------
const set = new THREE.Group(); scene.add(set); set.visible = false;
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
const bx = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; set.add(b); return b; };
bx(30, 0.1, 20, M('#D9C3A0'), 0, -0.05, 0);
bx(14, 6, 0.3, M('#F3E3C4'), 0, 3, -3.5);                 // back wall
bx(14, 0.5, 0.32, M('#2E8B6E'), 0, 0.25, -3.45);           // skirting
const signC = document.createElement('canvas'); signC.width = 1024; signC.height = 256; const sg = signC.getContext('2d');
const stex = new THREE.CanvasTexture(signC); stex.colorSpace = THREE.SRGBColorSpace;
const sign = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.25), new THREE.MeshStandardMaterial({ map: stex, roughness: 0.6 })); sign.position.set(0, 4.3, -3.33); set.add(sign);
bx(5.2, 1.4, 0.08, M('#1D5C7A'), 0, 4.3, -3.37);
// counter + stove + kettle + cups
bx(2.4, 1.0, 0.9, M('#B5651D'), -1.6, 0.5, -1.9); bx(2.5, 0.08, 1.0, M('#8A4A15'), -1.6, 1.04, -1.9);
const kettle = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.35, 32), M('#C9CED8', { metalness: 0.85, roughness: 0.25 })); kettle.position.set(-2.2, 1.26, -1.9); kettle.castShadow = true; set.add(kettle);
for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.12, 20), M('#FFF6E6')); c.position.set(-1.6 + (i % 3) * 0.18, 1.14, -2.05 + Math.floor(i / 3) * 0.2); c.castShadow = true; set.add(c); }
// shelves with jars (colourful)
for (let r = 0; r < 2; r++) { bx(3, 0.08, 0.4, M('#8A5A2B'), 3.2, 1.6 + r * 0.9, -3.15); for (let i = 0; i < 6; i++) { const j = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.4, 24), M(['#FF5A5F', '#FFC233', '#2FBF71', '#3D7BFF', '#B45CFF', '#FF8A3D'][(i + r) % 6], { roughness: 0.3 })); j.position.set(2.0 + i * 0.45, 1.85 + r * 0.9, -3.1); j.castShadow = true; set.add(j); } }
const L3 = cast[0], K3 = cast[1], R3 = cast[2];
const DEV = "'Noto Sans Devanagari'";
function cap(text, hl) { ctx.save(); ctx.font = `900 92px ${DEV}`; { const tw = ctx.measureText(text).width; if (tw > 960) ctx.font = `900 ${Math.floor(92 * 960 / tw)}px ${DEV}`; } ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const words = text.split(' '); const w = words.map((x) => ctx.measureText(x + ' ').width); let x = 540 - w.reduce((a, b) => a + b, 0) / 2;
  words.forEach((wd, i) => { ctx.textAlign = 'left'; ctx.lineWidth = 22; ctx.strokeStyle = '#1A1208'; ctx.strokeText(wd, x, 1470); ctx.fillStyle = i === hl ? '#FFFFFF' : '#FFD21F'; ctx.fillText(wd, x, 1470); x += w[i]; }); ctx.restore(); }
function badge() { ctx.save(); ctx.font = `900 46px ${DEV}`; const s = 'राज्य 1/36 · जेब ₹330'; const w = ctx.measureText(s).width + 60; ctx.fillStyle = '#FFD60A'; ctx.strokeStyle = '#111'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(1044 - w, 104, w, 92, 16); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#111'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(s, 1014, 154); ctx.restore(); }
const prev = window.render;
window.DUR = 19;
window.render = (t) => {
  if (t < 15) { set.visible = false; floor.visible = true; scene.background.set('#BFD9EA'); return prev(t); }
  set.visible = true; floor.visible = false; scene.background.set('#F3E3C4');
  sg.fillStyle = '#1D5C7A'; sg.fillRect(0, 0, 1024, 256); sg.fillStyle = '#FFF4D6'; sg.font = `900 120px ${DEV}`; sg.textAlign = 'center'; sg.textBaseline = 'middle'; sg.fillText('लड्डू स्पेशल चाय', 512, 140); stex.needsUpdate = true;
  cast.forEach((c, i) => { c.group.visible = i < 3; c.group.rotation.y = 0; });
  L3.group.position.set(0, 0, -0.6); L3.group.rotation.y = 0.15; K3.group.position.set(1.4, 0, 0.3); K3.group.rotation.y = -0.5; R3.group.position.set(-2.9, 0, 0.2); R3.group.rotation.y = 1.0;
  const k = Math.floor(t - 15);
  L3.pose({ t, talk: k === 1 ? 0.7 : 0, mood: k === 1 ? 'happy' : 'happy', armR: k === 1 ? [0.75, 0.5, 0.2] : [0.1, 0.2, 0], armL: k === 1 ? [0.25, 0.6, 0.4] : [0.1, 0.2, 0], look: k === 2 ? [0.5, 0] : [0, 0] });
  K3.pose({ t, talk: k === 2 ? 0.6 : 0, mood: 'smug', sit: 1, look: k === 2 ? [0.45, 0.05] : [-0.4, 0.1] });
  R3.pose({ t, talk: k === 3 ? 0.6 : 0, mood: k === 3 ? 'drama' : 'neutral', look: k === 3 ? [-0.6, 0] : [0.3, 0] });
  scene.updateMatrixWorld(true);
  const fc = (obj, yaw, d, dy = 0, side = 0) => { const p = new THREE.Vector3(); obj.getWorldPosition(p); cam.position.set(p.x + Math.sin(yaw + side) * d, p.y + dy, p.z + Math.cos(yaw + side) * d); cam.lookAt(p.x, p.y - dy * 0.3 - (k === 1 ? 0.25 : 0), p.z); };
  if (k === 0) { cam.position.set(-0.6, 1.5, 7.8); cam.lookAt(-0.6, 1.1, -0.6); }
  else if (k === 1) fc(L3.head, 0.15, 4.2, 0.1, 0.2);
  else if (k === 2) fc(K3.head, -0.5, 3.6, 0.25, 0.15);
  else fc(R3.lamp, 1.0, 3.0, 0.2, -0.35); cam.fov = 32; cam.updateProjectionMatrix();
  key.position.set(4, 7, 6); key.target.position.set(0, 0, 0);
  R.render(scene, cam); ctx.drawImage(GL, 0, 0);
  badge(); cap(['क्या रे मामू! आज चाय फ़्री!', 'लड्डू स्पेशल चाय, अभी के अभी!', 'ये फिर से उधार माँगेगा।', 'हाय... मेरा पेट्रोल ख़त्म!'][k], 1);
};
const prev2 = window.render; window.DUR = 21;
window.render = (t) => {
  if (t < 19) return prev2(t);
  set.visible = false; floor.visible = true; scene.background.set('#BFD9EA');
  cast.forEach((c, i) => { c.group.visible = i < 2; c.group.rotation.y = 0; });
  const L = cast[0], K = cast[1];
  L.group.position.set(-0.55, 0, 0); L.group.rotation.y = 0.25; K.group.position.set(0.9, 0, 0.4); K.group.rotation.y = -0.9;
  L.pose({ t, talk: 0.5, mood: 'worried', armR: [0.85, 0.75, 0.25], armL: [0.3, 0.8, 0.6], walk: t < 20 ? undefined : 1.2 });
  K.pose({ t, mood: 'smug', walk: 0.9 + (t - 19) * 2 });
  cam.position.set(0.1, 1.6, 10.5); cam.lookAt(0.1, 1.15, 0); cam.fov = 30; cam.updateProjectionMatrix();
  R.render(scene, cam); ctx.drawImage(GL, 0, 0);
};
