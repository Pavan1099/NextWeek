// ₹500 Mein Bharat set (Ep 8): Bogatha Waterfall, sunny forest gorge. Bank (grass, y 0) for z > -3, pool water (y -0.3)
// beyond. A wide two-tier waterfall pours off a red-brown rock cliff at z ≈ -16 (x -9..9). Wet dark rocks step out into the
// pool on the +x side (slip rock top at SLIP = [2.4, 0.42, -5.2]). Spray + mist particles animate via tick(t).
import * as THREE from 'three';
import * as WD from './world.js';
import { canvasTex, mat } from './world.js';
const box = (w, h, d, m, x, y, z, p) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; if (p) p.add(b); return b; };
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const SLIP = [2.4, 0.42, -5.2];

export function bogatha(E) {
  const scene = new THREE.Scene();
  WD.sky(scene, { top: '#2F86E8', horizon: '#BFEAFF', ground: '#BFEAFF' });
  const sun = WD.sunlight(scene, E, { col: '#FFF1CC', i: 2.8, pos: [10, 14, 8], target: [0, 0, -6], box: 18, sky: '#CFEFFF', ground: '#6FAF5A', hemi: 1.45, env: 0.32 });
  sun.key.shadow.camera.far = 90; sun.key.shadow.camera.updateProjectionMatrix();
  scene.fog = new THREE.Fog('#CDEFFF', 60, 200);
  WD.clouds(scene, [[-60, 40, -120, 20], [30, 48, -150, 24], [90, 36, -110, 16], [-120, 30, -60, 18]]);
  // rock texture for the cliff
  const rockT = canvasTex('bogRock', 512, 512, (g, w, h) => { g.fillStyle = '#9A5A3C'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { g.fillStyle = ['#8A4E34', '#B06A44', '#7A4430', '#A86240'][i % 4]; const x = rnd(i) * w, y = rnd(i + 50) * h; g.beginPath(); g.ellipse(x, y, 30 + rnd(i + 9) * 60, 14 + rnd(i + 3) * 26, 0, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(50,25,15,0.45)'; g.lineWidth = 4; for (let i = 0; i < 18; i++) { g.beginPath(); const y = rnd(i + 99) * h; g.moveTo(0, y); g.lineTo(w, y + (rnd(i) - 0.5) * 40); g.stroke(); } }, [4, 2]);
  const rockM = mat({ map: rockT, color: '#FFFFFF' });
  // cliff: two tiers
  box(40, 9, 6, rockM, 0, 4.2, -19, scene); box(40, 4.2, 4, rockM, 0, 1.6, -15, scene);
  box(14, 6, 10, rockM, -20, 3, -12, scene); box(14, 6, 10, rockM, 20, 3, -12, scene);
  // jungle on top and on the sides
  const greens = ['#2F9A47', '#3FB04C', '#27864A', '#4CBF3C'];
  for (let i = 0; i < 26; i++) { const x = -19 + i * 1.5 + (rnd(i) - 0.5), t = WD.tree(1.1 + rnd(i + 4) * 0.5, greens[i % 4]); t.position.set(x, 8.7, -19 - rnd(i + 7) * 2); t.scale.multiplyScalar(1.5); scene.add(t); }
  for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1, t = WD.tree(1.2 + rnd(i) * 0.6, greens[i % 4]); t.position.set(s * (10 + rnd(i + 2) * 9), 0, -1 - rnd(i + 5) * 10); t.scale.multiplyScalar(1.4); scene.add(t); }
  WD.hills(scene, { col: '#3E9A47', z: -110 });
  // water texture (scrolling) for the falls
  const fallT = canvasTex('bogFall', 256, 512, (g, w, h) => { g.fillStyle = '#BFE6FA'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = ['rgba(70,160,225,0.85)', 'rgba(255,255,255,1)', 'rgba(40,130,210,0.7)'][i % 3]; const x = rnd(i) * w; g.fillRect(x, rnd(i + 3) * h, 3 + rnd(i + 8) * 9, 60 + rnd(i + 1) * 200); } }, [3, 1]);
  const falls = [];
  const fall = (x, w, y0, y1, z) => { const t = fallT.clone(); t.repeat.set(Math.max(1, w / 3), 1); t.needsUpdate = true;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, y0 - y1, 1, 1), new THREE.MeshStandardMaterial({ map: t, transparent: true, opacity: 0.95, roughness: 0.15, emissive: '#6FC0EE', emissiveIntensity: 0.18 }));
    m.position.set(x, (y0 + y1) / 2, z); scene.add(m); falls.push(t); return m; };
  // upper tier streams + lower wide curtain
  [[-6, 3.2], [-1.2, 4.5], [4.2, 3.6], [8.2, 2]].forEach(([x, w]) => fall(x, w, 8.7, 3.7, -15.9));
  fall(-3.2, 5.5, 3.75, -0.3, -12.9); fall(4.0, 5.0, 3.75, -0.3, -12.9);
  // pool
  const wT = canvasTex('bogPool', 512, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#46C4D8'); gr.addColorStop(1, '#2A8FC4'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 4; for (let i = 0; i < 70; i++) { const x = (i * 137) % w, y = (i * 211) % h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 18, y - 5, x + 40, y); g.stroke(); } }, [8, 8]);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), mat({ map: wT, roughness: 0.12, metalness: 0.1 })); pool.rotation.x = -Math.PI / 2; pool.position.set(0, -0.3, -12); pool.receiveShadow = true; scene.add(pool);
  // foam at the base
  const foamM = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.6 });
  for (let i = 0; i < 26; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.6 + rnd(i) * 0.7, 12, 8), foamM); f.scale.y = 0.35; f.position.set(-8 + i * 0.66, -0.25, -12.4 + rnd(i + 3) * 0.8); scene.add(f); }
  // bank
  const grassM = mat({ color: '#5DBB4A' });
  const bank = new THREE.Mesh(new THREE.BoxGeometry(80, 0.6, 30), grassM); bank.position.set(0, -0.3, 12); bank.receiveShadow = true; scene.add(bank);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 14), mat({ color: '#D9A066' })); path.rotation.x = -Math.PI / 2; path.position.set(-0.5, 0.01, 4); path.receiveShadow = true; scene.add(path);
  // wet dark rocks: stepping out on +x, plus scattered boulders
  const wetM = mat({ color: '#3D3A48', roughness: 0.18, metalness: 0.15 }), dryM = mat({ color: '#8A6A5A', roughness: 0.9 });
  const rock = (x, y, z, s, m = wetM, sy = 0.55) => { const r = new THREE.Mesh(new THREE.IcosahedronGeometry(s, 1), m); r.scale.y = sy; r.position.set(x, y, z); r.rotation.y = x * 3.1; r.castShadow = r.receiveShadow = true; scene.add(r); return r; };
  rock(1.6, -0.05, -3.4, 0.9); rock(2.4, 0.0, -5.2, 0.85, wetM, 0.5); rock(3.6, -0.1, -6.4, 0.9); rock(1.2, -0.15, -6.8, 0.7);
  rock(-3.5, 0, -3.2, 1.1, dryM); rock(-5.5, 0, -6, 1.6, dryM); rock(6.5, 0, -4, 1.4, dryM); rock(-8, 0, -2.5, 1.0, dryM); rock(8.5, 0, -7.5, 1.8, dryM);
  // little "बोगता जलपात" sign on the bank
  const sign = canvasTex('bogSign', 512, 192, (g, w, h) => { g.fillStyle = '#2E4E3F'; g.fillRect(0, 0, w, h); g.strokeStyle = '#FFD60A'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#FFD60A'; g.font = "900 92px 'Noto Sans Devanagari'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('बोगता झरना', w / 2, h / 2 + 6); });
  const sb = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.82), new THREE.MeshStandardMaterial({ map: sign })); sb.position.set(-4.0, 1.6, 0.4); sb.rotation.y = 0.35; scene.add(sb);
  [-4.9, -3.1].forEach((x) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.6, 8), mat({ color: '#5A3A2A' })); p.position.set(x, 0.8, 0.4 + (x + 4) * -0.36); scene.add(p); });
  // spray + mist particles
  const pc = document.createElement('canvas'); pc.width = pc.height = 64; const pg = pc.getContext('2d'); const rg = pg.createRadialGradient(32, 32, 0, 32, 32, 32); rg.addColorStop(0, 'rgba(255,255,255,0.9)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); pg.fillStyle = rg; pg.fillRect(0, 0, 64, 64);
  const sprayM = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(pc), color: '#FFFFFF', transparent: true, opacity: 0.55, depthWrite: false });
  const spray = []; for (let i = 0; i < 60; i++) { const s = new THREE.Sprite(sprayM); scene.add(s); spray.push(s); }
  const drops = []; const dM = new THREE.MeshBasicMaterial({ color: '#DFF6FF' }); for (let i = 0; i < 40; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), dM); scene.add(d); drops.push(d); }
  const tick = (t) => {
    falls.forEach((tx, i) => { tx.offset.y = (t * (1.3 + i * 0.07)) % 1; });
    spray.forEach((s, i) => { const ph = (t * 0.35 + rnd(i)) % 1; s.position.set(-8 + rnd(i + 1) * 17, -0.1 + ph * 3.2, -12.2 + rnd(i + 2) * 2.4 + ph * 1.2); const sc = 0.8 + ph * 2.2; s.scale.set(sc, sc, 1); s.material.opacity = 0.5; });
    drops.forEach((d, i) => { const ph = (t * 0.9 + rnd(i + 30)) % 1; d.position.set(SLIP[0] - 0.8 + rnd(i) * 1.6, 0.05 + Math.sin(ph * Math.PI) * 0.7, SLIP[2] - 0.7 + rnd(i + 7) * 1.4); });
  };
  return { scene, sun, tick };
}
