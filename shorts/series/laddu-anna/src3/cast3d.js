// VERSION v3 — "chunky 3D toon" cast for ₹500 Mein Bharat (Pavan, 2026-12-15).
// Real 3D models (three.js), soft clay/vinyl-toy shading, big googly eyes, big heads, mitten hands, stubby legs.
// Same characters and Look as v2 (Laddu Anna in white with gold chains, Rani the black bullet bike, Kaalu the black
// pit bull with bat ears), only the rendering style changed. Keep IDENTICAL in every episode; add guests with makeHuman().
//
// Every maker returns { group, pose(st), h } — group: add to the scene and position/rotate it; h: height in metres.
// pose(st) — call once per frame (deterministic, no state kept):
//   humans: { t, talk 0..1, blink 0..1, look:[yaw,pitch] rad, mood:'happy'|'neutral'|'shock'|'worried'|'angry'|'smug',
//             armL:[raise 0..1, bend 0..1, fwd -1..1], armR:[…], walk: phase or undefined, bob, squash, lean, sit 0..1,
//             holdR: 'phone'|'cup'|'selfie'|undefined }
//   Kaalu:  { t, talk, blink, look, mood, tail, ear, sit, walk, squash }
//   Rani:   { t, talk, blink, look, mood, spin (wheel angle), bounce, ribbon, lean }
import * as THREE from '/node_modules/three/build/three.module.js';

export const VERSION = 'v3';
const SEG = 40;
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.62, metalness: 0, ...o });
const gold = () => mat('#F4B935', { roughness: 0.28, metalness: 0.85, emissive: '#5A3A00', emissiveIntensity: 0.25 });
const chrome = () => mat('#D9DEE6', { roughness: 0.18, metalness: 1.0 });
const S = (r, m, sx = 1, sy = 1, sz = 1) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, SEG, SEG / 2 + 4), m); o.scale.set(sx, sy, sz); return o; };
const Cap = (r, l, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 10, SEG), m);
const Cyl = (r1, r2, h, m, s = SEG) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, s), m);
const Tor = (r, tb, m, arc = Math.PI * 2) => new THREE.Mesh(new THREE.TorusGeometry(r, tb, 14, 48, arc), m);
const Box = (w, h, d, m, r = 0.04) => { const g = new THREE.BoxGeometry(w, h, d, 4, 4, 4); const p = g.attributes.position; const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const hx = w / 2 - r, hy = h / 2 - r, hz = d / 2 - r; const c = new THREE.Vector3(Math.max(-hx, Math.min(hx, v.x)), Math.max(-hy, Math.min(hy, v.y)), Math.max(-hz, Math.min(hz, v.z))); const n = v.clone().sub(c); if (n.length() > 1e-6) n.setLength(r); p.setXYZ(i, c.x + n.x, c.y + n.y, c.z + n.z); }
  g.computeVertexNormals(); return new THREE.Mesh(g, m); };
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
const shadowAll = (g) => g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;

// ---------- continuous limbs: a tube swept through joint points (radius and colour vary along it) ----------
// update(points) is called every frame with the joint positions in the parent's space, so a limb bends smoothly at
// the elbow/knee and grows out of the body with no seam (start the first point inside the body).
class Sweep {
  constructor(parent, radiusFn, colorFn, n = 28, m = 18, matOpts = {}) {
    this.n = n; this.m = m; this.rf = radiusFn;
    const g = new THREE.BufferGeometry(); const N = (n + 1) * (m + 1);
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    const col = new Float32Array(N * 3); const c = new THREE.Color();
    for (let i = 0; i <= n; i++) { c.set(colorFn(i / n)); for (let j = 0; j <= m; j++) { const k = (i * (m + 1) + j) * 3; col[k] = c.r; col[k + 1] = c.g; col[k + 2] = c.b; } }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const idx = []; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#FFFFFF', vertexColors: true, roughness: 0.66, side: THREE.DoubleSide, ...matOpts }));
    this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; parent.add(this.mesh);
    this.curve = null;
  }
  update(pts) {
    const { n, m } = this; const cv = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); this.curve = cv;
    const fr = cv.computeFrenetFrames(n, false); const pos = this.mesh.geometry.attributes.position, nor = this.mesh.geometry.attributes.normal; const p = new THREE.Vector3();
    for (let i = 0; i <= n; i++) { const u = i / n; cv.getPointAt(u, p); const N = fr.normals[i], B = fr.binormals[i]; const r = this.rf(u);
      for (let j = 0; j <= m; j++) { const v = j / m * Math.PI * 2; const c0 = Math.cos(v), s0 = Math.sin(v); const nx = N.x * c0 + B.x * s0, ny = N.y * c0 + B.y * s0, nz = N.z * c0 + B.z * s0; const k = i * (m + 1) + j; pos.setXYZ(k, p.x + nx * r, p.y + ny * r, p.z + nz * r); nor.setXYZ(k, nx, ny, nz); } }
    pos.needsUpdate = true; nor.needsUpdate = true; this.mesh.geometry.computeBoundingSphere();
  }
  at(u) { return this.curve.getPointAt(u); }
  tan(u) { return this.curve.getTangentAt(u); }
}
// smooth body of revolution from a (radius, y) profile, coloured by height
function lathe(profile, colorAt, depth = 0.9) {
  const pts = profile.map(([r, y]) => new THREE.Vector2(r, y)); const g = new THREE.LatheGeometry(pts, 56);
  const pos = g.attributes.position; const col = new Float32Array(pos.count * 3); const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) { c.set(colorAt(pos.getY(i))); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  const ms = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#FFFFFF', vertexColors: true, roughness: 0.72 })); ms.scale.z = depth; ms.castShadow = ms.receiveShadow = true; return ms;
}
const smooth = (u, k) => { const a = k.findIndex((x) => x[0] >= u); if (a <= 0) return k[Math.max(0, a)][1]; const [u0, r0] = k[a - 1], [u1, r1] = k[a]; const f = (u - u0) / (u1 - u0); const e = f * f * (3 - 2 * f); return r0 + (r1 - r0) * e; };

// ---------- googly eye: white ball, black iris with a catch-light, skin lids for blinks ----------
function eye(r, lidMat, irisCol = '#16121C') {
  const g = new THREE.Group();
  g.add(S(r, mat('#FFFFFF', { roughness: 0.25 })));
  const iris = new THREE.Group(); const ir = S(r * 0.56, mat(irisCol, { roughness: 0.2 }), 1, 1, 0.45); ir.position.z = r * 0.8; iris.add(ir);
  const hl = S(r * 0.15, new THREE.MeshBasicMaterial({ color: '#FFFFFF' })); hl.position.set(r * 0.2, r * 0.22, r * 1.02); iris.add(hl);
  g.add(iris);
  const lidT = new THREE.Mesh(new THREE.SphereGeometry(r * 1.12, SEG, 16, 0, Math.PI * 2, 0, Math.PI / 2), lidMat);
  const lidB = new THREE.Mesh(new THREE.SphereGeometry(r * 1.11, SEG, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), lidMat);
  g.add(lidT, lidB);
  g.userData = { iris, lidT, lidB, r };
  return g;
}
// open lids: top tilted back, bottom tilted down; blink 1 = both at 0 (closed). lidTop overrides the top lid (0 = closed .. 1 = open)
function setEye(e, blink, lookX, lookY, wide = 0, lidTop) {
  const { iris, lidT, lidB } = e.userData;
  iris.rotation.set(-lookY * 0.6, lookX * 0.6, 0);
  const open = 1 - clamp(blink);
  const top = lidTop === undefined ? open : Math.min(open, lidTop);
  lidT.rotation.x = -top * (0.8 + wide * 0.35);
  lidB.rotation.x = open * (0.95 + wide * 0.2);
}

// ---------- mouth: dark open shape that scales with talk, smile arc when closed ----------
function mouth(w, skinDark) {
  const g = new THREE.Group();
  const open = S(w, mat('#3A1414', { roughness: 0.5 }), 1, 0.55, 0.35); g.add(open);
  const tongue = S(w * 0.6, mat('#E3606E'), 1, 0.4, 0.3); tongue.position.set(0, -w * 0.22, w * 0.08); g.add(tongue);
  const smile = Tor(w * 0.9, w * 0.13, mat(skinDark), Math.PI); smile.rotation.z = Math.PI; g.add(smile);
  g.userData = { open, tongue, smile, w };
  return g;
}
function setMouth(m, talk, mood) {
  const { open, tongue, smile } = m.userData; const o = clamp(talk);
  const shock = mood === 'shock';
  const k = shock ? Math.max(o, 0.9) : o;
  open.visible = tongue.visible = k > 0.04; smile.visible = !open.visible;
  open.scale.set(shock ? 0.7 : 1 - k * 0.15, 0.12 + k * 0.75, 0.35); tongue.scale.set(0.9, 0.2 + k * 0.35, 0.3);
  smile.scale.set(1, mood === 'worried' || mood === 'angry' ? -0.6 : mood === 'neutral' ? 0.25 : 1, 1);
}

// ---------- human ----------
// look: { skin, hair, shirt, shirtStyle:'whiteshirt'|'tee'|'kurta'|'saree', pants, shoes, big, chains, glasses:'head'|'eyes'|null,
//         cap, moustache, bun, bindi, pack, diary, bracelet, scarf, height }
export function makeHuman(L) {
  const H = L.height || 1.75; const big = !!L.big; const sc = H / 1.75;
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const skin = mat(L.skin || '#C98552'); const skinDark = (L.skinDark || '#9C5E36');
  const shirtM = mat(L.shirt || '#FFFFFF', { roughness: 0.75 }); const pantsM = mat(L.pants || '#2B3A6B', { roughness: 0.8 });
  // legs (hip pivots)
  const legR = big ? [[0, 0.17], [0.3, 0.16], [0.6, 0.14], [1, 0.12]] : [[0, 0.13], [0.3, 0.12], [0.6, 0.105], [1, 0.09]];
  const legs = []; for (const sx of [-1, 1]) { const hip = new THREE.Group(); hip.position.set(sx * (big ? 0.2 : 0.14), 0.56, 0); body.add(hip);
    const knee = new THREE.Group(); knee.position.y = -0.24; hip.add(knee); const ankle = new THREE.Group(); ankle.position.y = -0.24; knee.add(ankle);
    const foot = Box(0.22, 0.09, 0.32, mat(L.shoes && L.shoes !== 'chappal' ? L.shoes : '#F4EFE6'), 0.04); foot.position.set(0, -0.05, 0.06); ankle.add(foot);
    if (L.shoes === 'chappal') { const ft = S(0.1, skin, 1.0, 0.55, 1.35); ft.position.set(0, 0.0, 0.07); ankle.add(ft); }
    const tube = new Sweep(body, (u) => smooth(u, legR), () => L.pants || '#2B3A6B', 20, 18, { roughness: 0.8 });
    legs.push({ hip, knee, ankle, tube, sx }); }
  // torso: pear belly
  const torso = new THREE.Group(); torso.position.y = 0.55; body.add(torso);
  const prof = big ? [[0.001, -0.2], [0.22, -0.18], [0.36, -0.08], [0.47, 0.1], [0.53, 0.32], [0.52, 0.5], [0.47, 0.7], [0.44, 0.86], [0.36, 1.0], [0.2, 1.1], [0.13, 1.16], [0.001, 1.2]]
                   : [[0.001, -0.14], [0.18, -0.12], [0.27, -0.03], [0.31, 0.15], [0.33, 0.35], [0.32, 0.55], [0.3, 0.72], [0.25, 0.86], [0.14, 0.97], [0.1, 1.02], [0.001, 1.05]];
  const hem = big ? 0.0 : 0.02; const lowCol = L.shirtStyle === 'saree' ? (L.shirt || '#C8365F') : (L.pants || '#2B3A6B');
  const belly = lathe(prof, (y) => (y < hem ? lowCol : y > (big ? 1.08 : 0.95) ? (L.skin || '#C98552') : (L.shirt || '#FFFFFF')), big ? 0.88 : 0.8); torso.add(belly);
  if (L.shirtStyle === 'whiteshirt' || L.shirtStyle === 'tee') { const hm = Tor(big ? 0.4 : 0.27, 0.025, shirtM); hm.rotation.x = Math.PI / 2; hm.scale.y = big ? 0.88 : 0.8; hm.position.y = hem + 0.01; torso.add(hm); }
  if (L.shirtStyle === 'saree') { const pallu = Box(0.16, 0.9, 0.05, mat(L.accent || '#FFD60A'), 0.02); pallu.position.set(0.12, 0.55, 0.29); pallu.rotation.z = 0.5; torso.add(pallu); }
  if (L.shirtStyle === 'whiteshirt') {
    // open collar: skin V + collar flaps + buttons + rolled look
    const v = S(0.12, skin, 0.85, 1.3, 0.3); v.position.set(0, big ? 0.92 : 0.8, big ? 0.36 : 0.22); torso.add(v);
    for (const sx of [-1, 1]) { const c = Box(0.2, 0.06, 0.14, shirtM, 0.025); c.position.set(sx * 0.13, big ? 1.04 : 0.92, big ? 0.3 : 0.18); c.rotation.set(-0.5, 0, sx * -0.55); torso.add(c); }
    for (let i = 0; i < 3; i++) { const b = S(0.022, mat('#D8DCE6')); b.position.set(0, (big ? 0.62 : 0.5) - i * 0.17, (big ? 0.47 : 0.3) - i * 0.0); torso.add(b); }
  }
  if (L.pocket) { const p = Box(0.15, 0.17, 0.04, shirtM, 0.02); p.position.set(-0.2, big ? 0.72 : 0.62, big ? 0.38 : 0.27); p.rotation.y = -0.35; torso.add(p);
    if (L.diary) { const d = Box(0.11, 0.17, 0.035, mat('#7A4A2A'), 0.012); d.position.set(-0.2, big ? 0.8 : 0.7, big ? 0.385 : 0.275); d.rotation.y = -0.35; torso.add(d); } }
  // gold chains: several thick arcs on the chest + pendant
  if (L.chains) { const gm = gold(); for (let i = 0; i < L.chains; i++) { const c = Tor(0.2 + i * 0.05, 0.022 + (i === 0 ? 0.008 : 0), gm, Math.PI); c.rotation.set(-0.35 - i * 0.03, 0, Math.PI); c.position.set(0, (big ? 0.98 : 0.86) - i * 0.015, (big ? 0.22 : 0.14) + i * 0.02); torso.add(c);
      // links texture: little beads
      for (let k = 1; k < 9; k++) { const a = Math.PI + (k / 9) * Math.PI; const bd = S(0.03, gm); bd.position.set(Math.cos(a) * (0.2 + i * 0.05), (big ? 0.98 : 0.86) - i * 0.015 + Math.sin(a) * (0.2 + i * 0.05) * Math.cos(0.35), (big ? 0.22 : 0.14) + i * 0.02 - Math.sin(a) * (0.2 + i * 0.05) * Math.sin(-0.35 - i * 0.03)); torso.add(bd); } }
    const pend = Cyl(0.075, 0.075, 0.025, gm); pend.rotation.x = Math.PI / 2 - 0.3; pend.position.set(0, big ? 0.66 : 0.6, big ? 0.43 : 0.3); torso.add(pend); }
  if (L.scarf) { const sc2 = Tor(0.2, 0.06, mat(L.scarf)); sc2.rotation.x = Math.PI / 2 - 0.15; sc2.position.y = big ? 1.0 : 0.88; torso.add(sc2); }
  if (L.lanyard) { const ly = Tor(0.16, 0.012, mat('#2F57C8'), Math.PI); ly.rotation.set(-0.25, 0, Math.PI); ly.position.set(0, 0.86, 0.18); torso.add(ly); }
  // backpack
  if (L.pack) { const pk = Box(0.5, 0.6, 0.25, mat(L.pack, { roughness: 0.7 }), 0.08); pk.position.set(0, big ? 0.66 : 0.55, big ? -0.5 : -0.34); torso.add(pk);
    const patch = Box(0.14, 0.12, 0.02, mat('#FFB000'), 0.02); patch.position.set(0.1, big ? 0.6 : 0.5, big ? -0.63 : -0.47); torso.add(patch);
    const tum = Cyl(0.065, 0.055, 0.2, chrome()); tum.position.set(0.3, big ? 0.48 : 0.4, big ? -0.52 : -0.36); torso.add(tum);
    const mat2 = Cyl(0.08, 0.08, 0.52, mat('#2FA38A')); mat2.rotation.z = Math.PI / 2; mat2.position.set(0, big ? 1.0 : 0.88, big ? -0.52 : -0.36); torso.add(mat2); }
  // arms (shoulder pivots -> elbow -> hand)
  const arms = []; for (const sx of [-1, 1]) { const sh = new THREE.Group(); sh.position.set(sx * (big ? 0.5 : 0.36), big ? 0.9 : 0.8, 0); torso.add(sh);
    const el = new THREE.Group(); el.position.y = -0.3; sh.add(el);
    const hand = new THREE.Group(); hand.position.y = -0.3; el.add(hand);
    const sleeveU = { whiteshirt: 0.52, tee: 0.42, saree: 0.36, kurta: 0.9 }[L.shirtStyle] ?? 0.45;
    const armR = big ? [[0, 0.15], [0.22, 0.14], [0.5, 0.12], [0.75, 0.1], [1, 0.088]] : [[0, 0.11], [0.22, 0.1], [0.5, 0.085], [0.75, 0.075], [1, 0.066]];
    const tube = new Sweep(torso, (u) => smooth(u, armR) + (u < sleeveU ? 0.012 : 0), (u) => (u < sleeveU ? (L.shirt || '#FFFFFF') : (L.skin || '#C98552')), 26, 18);
    const cuff = Tor((big ? 0.122 : 0.088), 0.018, shirtM); cuff.castShadow = true; torso.add(cuff);
    const palm = S(big ? 0.11 : 0.09, skin, 1, 1.05, 0.7); hand.add(palm);
    for (let f = 0; f < 3; f++) { const fg = Cap(0.03, 0.06, skin); fg.position.set((f - 1) * 0.045, -0.1, 0.01); hand.add(fg); }
    const th = Cap(0.03, 0.05, skin); th.position.set(-sx * 0.085, -0.03, 0.04); th.rotation.z = -sx * 0.9; hand.add(th);
    if (L.bracelet && sx > 0) { const br = Tor(0.1, 0.03, gold()); br.rotation.x = Math.PI / 2; br.position.y = -0.24; el.add(br); const rg = Tor(0.032, 0.012, gold()); rg.position.set(0, -0.1, 0.025); rg.rotation.x = 0.2; hand.add(rg); }
    if (L.bracelet && sx < 0) { const rg = Tor(0.032, 0.012, gold()); rg.position.set(0.045, -0.1, 0.025); hand.add(rg); }
    arms.push({ sh, el, hand, sx, tube, cuff, sleeveU }); }
  // head
  const neck = new THREE.Group(); neck.position.y = big ? 1.08 : 0.96; torso.add(neck);
  const head = new THREE.Group(); head.position.y = big ? 0.5 : 0.44; neck.add(head);
  const HR = big ? 0.52 : 0.46;
  head.add(S(HR, skin, 1, 1.02, 0.95));
  for (const sx of [-1, 1]) { const ear = S(0.1, skin, 0.6, 1, 0.8); ear.position.set(sx * HR * 0.98, -0.02, -0.02); head.add(ear); }
  // hair: glossy cap + tufts / bun / cap
  const hairM = mat(L.hair || '#231C33', { roughness: L.oiled ? 0.32 : 0.75, metalness: L.oiled ? 0.1 : 0 });
  if (!L.capHat) { const hc = new THREE.Mesh(new THREE.SphereGeometry(HR * 1.05, SEG, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), hairM); hc.scale.set(1, 0.95, 1.05); hc.position.y = 0.07; hc.rotation.x = -0.62; head.add(hc);
    const back = S(HR * 0.9, hairM, 1.05, 0.9, 0.8); back.position.set(0, 0.0, -HR * 0.32); head.add(back);
    if (L.oiled) { const quiff = S(0.2, hairM, 1.5, 0.6, 1); quiff.position.set(0, HR * 0.95, HR * 0.1); head.add(quiff); }
    else { for (let i = 0; i < 5; i++) { const tf = S(0.14, hairM, 1.1, 0.7, 1); tf.position.set((i - 2) * 0.15, HR * 0.9 - Math.abs(i - 2) * 0.05, HR * 0.22); head.add(tf); } }
    if (L.bun) { const bn = S(0.16, hairM); bn.position.set(0, HR * 0.55, -HR * 0.8); head.add(bn); }
  } else { const hairS = new THREE.Mesh(new THREE.SphereGeometry(HR * 1.03, SEG, 20, 0, Math.PI * 2, 0, Math.PI * 0.55), hairM); hairS.rotation.x = -0.35; head.add(hairS); const cp = new THREE.Mesh(new THREE.SphereGeometry(HR * 1.08, SEG, 20, 0, Math.PI * 2, 0, Math.PI * 0.33), mat(L.capHat)); cp.position.y = 0.02; cp.rotation.x = -0.12; head.add(cp); const brim = Cyl(0.26, 0.28, 0.035, mat(L.capHat)); brim.scale.set(1, 1, 0.85); brim.position.set(0, HR * 0.78, HR * 0.68); brim.rotation.x = 0.28; head.add(brim); const btn = S(0.04, mat(L.capHat)); btn.position.y = HR * 1.1; head.add(btn); }
  // face
  const face = new THREE.Group(); head.add(face);
  const surf = (x, y, out = 0) => 0.95 * Math.sqrt(Math.max(0, HR * HR - x * x - y * y)) + out;
  const ER = big ? 0.19 : 0.17; const EX = ER * 1.08, EY = 0.06; const eyes = [-1, 1].map((sx) => { const e = eye(ER, skin); e.position.set(sx * EX, EY, surf(EX, EY) - ER * 0.42); face.add(e); return e; });
  const brows = [-1, 1].map((sx) => { const b = Cap(0.045, 0.2, hairM); b.rotation.z = Math.PI / 2; b.position.set(sx * EX, EY + ER * 1.08, surf(EX, EY + ER * 1.08, 0.03)); b.rotation.y = sx * 0.35; face.add(b); return b; });
  const nose = S(0.1, mat(L.nose || '#D9773E'), 1.0, 0.85, 0.9); nose.position.set(0, -0.1, surf(0, -0.1, 0.03)); face.add(nose);
  if (L.moustache) { const mm = mat(L.hair || '#1E1830', { roughness: 0.6 }); for (const sx of [-1, 1]) { const m = S(0.1, mm, 1.6, 0.55, 0.6); m.position.set(sx * 0.11, -0.2, surf(0.11, -0.2, -0.01)); m.rotation.set(0, sx * 0.3, sx * -0.25); face.add(m); const tip = S(0.05, mm, 1.3, 0.8, 0.8); tip.position.set(sx * 0.25, -0.23, surf(0.25, -0.23, -0.02)); face.add(tip); } }
  const mo = mouth(0.12, skinDark); mo.position.set(0, -0.33, surf(0, -0.33, -0.04)); mo.rotation.x = 0.45; face.add(mo);
  if (L.bindi) { const bd = S(0.025, mat('#D7263D')); bd.position.set(0, 0.3, surf(0, 0.3, 0)); face.add(bd); }
  if (L.blush) for (const sx of [-1, 1]) { const bl = S(0.06, mat('#F07A8A', { transparent: true, opacity: 0.55 }), 1.2, 0.7, 0.3); bl.position.set(sx * 0.27, -0.13, surf(0.27, -0.13, -0.02)); bl.rotation.y = sx * 0.5; face.add(bl); }
  let glasses = null;
  if (L.glasses) { glasses = new THREE.Group(); const fm = L.glasses === 'head' ? gold() : mat('#121218', { roughness: 0.3 }); const lm = mat('#141420', { roughness: 0.1, metalness: 0.5 });
    for (const sx of [-1, 1]) { const rim = Tor(0.1, 0.018, fm); rim.position.x = sx * 0.108; glasses.add(rim); const lens = Cyl(0.095, 0.095, 0.01, lm); lens.rotation.x = Math.PI / 2; lens.position.x = sx * 0.108; glasses.add(lens); }
    const br = Cap(0.012, 0.05, fm); br.rotation.z = Math.PI / 2; glasses.add(br);
    if (L.glasses === 'head') { glasses.position.set(0, HR * 0.9, HR * 0.6); glasses.rotation.x = -0.95; glasses.scale.setScalar(1.25); head.add(glasses); } else { glasses.position.set(0, EY, surf(EX, EY) + ER * 0.65); glasses.scale.setScalar(ER / 0.1 * 0.78); head.add(glasses); } }
  let prop = new THREE.Group(); arms[1].hand.add(prop);
  shadowAll(root);
  const h = H;
  root.scale.setScalar(sc * (big ? 0.95 : 1));
  function pose(st = {}) {
    const t = st.t || 0, talk = st.talk || 0, mood = st.mood || 'happy';
    const look = st.look || [0, 0];
    // walk cycle
    const wk = st.walk !== undefined; const ph = wk ? st.walk : 0;
    const sit = st.sit || 0;
    legs.forEach((l, i) => { const s2 = Math.sin(ph + (i ? Math.PI : 0)); l.hip.rotation.x = wk ? s2 * 0.55 : -sit * 1.4; l.knee.rotation.x = wk ? Math.max(0, -Math.cos(ph + (i ? Math.PI : 0))) * 0.7 : sit * 1.4; l.ankle.rotation.x = wk ? -l.knee.rotation.x * 0.4 : 0; });
    const bob = (st.bob || 0) + (wk ? Math.abs(Math.sin(ph)) * 0.05 : 0) + Math.sin(t * 2.1) * 0.008 - sit * 0.3;
    const sq = st.squash || 0;   // + = squash (down), - = stretch
    body.position.y = bob; body.scale.set(1 + sq * 0.12, 1 - sq * 0.15, 1 + sq * 0.12);
    torso.rotation.z = (st.lean || 0) + (wk ? Math.sin(ph) * 0.04 : 0); torso.rotation.x = (st.leanF || 0);
    // breathing + belly/chain jiggle
    const br = Math.sin(t * 2.4) * 0.012 + (wk ? Math.sin(ph * 2) * 0.02 : 0) + talk * Math.sin(t * 17) * 0.01;
    belly.scale.set(1 + br, 1 - br * 0.3, (big ? 0.88 : 0.8) * (1 + br));
    // head
    head.rotation.set(look[1] + (talk > 0.05 ? Math.sin(t * 7.3) * 0.05 : 0), look[0] + Math.sin(t * 0.9) * 0.04, (mood === 'worried' ? 0.1 : 0) + (talk > 0.05 ? Math.sin(t * 3.1) * 0.04 : 0));
    // eyes, brows, mouth
    const wide = mood === 'shock' ? 1 : 0;
    eyes.forEach((e) => { setEye(e, st.blink || 0, look[0] * 0.5 + (st.eyeX || 0), look[1] * 0.5 + (st.eyeY || 0), wide); e.scale.setScalar(1 + wide * 0.12); });
    const bt = { happy: [0.15, 0.02], neutral: [0, 0], shock: [0.05, 0.09], worried: [-0.35, 0.03], angry: [0.45, -0.04], smug: [0.2, -0.02] }[mood] || [0, 0];
    brows.forEach((b, i) => { const sx = i ? 1 : -1; b.rotation.z = Math.PI / 2 + sx * -bt[0] * (mood === 'smug' && i ? -1 : 1); b.position.y = EY + ER * 1.08 + bt[1] + (talk > 0.05 ? Math.sin(t * 9 + i) * 0.006 : 0); });
    setMouth(mo, talk, mood);
    // arms: [raise, bend, fwd]
    arms.forEach((a, i) => { const A = (i ? st.armR : st.armL) || [0.05, 0.1, 0]; const swing = wk ? Math.sin(ph + (i ? 0 : Math.PI)) * 0.45 : 0;
      a.sh.rotation.set(-(A[2] || 0) * 1.2 + swing, 0, a.sx * (0.12 + A[0] * 2.2)); a.el.rotation.set(-A[1] * 1.6, 0, 0); a.hand.rotation.set(0, 0, a.sx * -A[0] * 0.6); });
    // continuous limbs: joint positions -> swept tubes
    root.updateMatrixWorld(true);
    const P = (o, space, off) => { const v = off ? off.clone() : new THREE.Vector3(); o.localToWorld(v); return space.worldToLocal(v); };
    arms.forEach((a) => { const inner = new THREE.Vector3(a.sh.position.x - a.sx * (big ? 0.2 : 0.14), a.sh.position.y - 0.03, 0);
      a.tube.update([inner, P(a.sh, torso), P(a.sh, torso, new THREE.Vector3(0, -0.15, 0)), P(a.el, torso), P(a.el, torso, new THREE.Vector3(0, -0.15, 0)), P(a.hand, torso, new THREE.Vector3(0, 0.05, 0))]);
      const cu = a.tube.at(a.sleeveU), ct = a.tube.tan(a.sleeveU); a.cuff.position.copy(cu); a.cuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), ct); });
    legs.forEach((l) => { const top = new THREE.Vector3(l.hip.position.x * 0.6, l.hip.position.y + (big ? 0.22 : 0.16), 0);
      l.tube.update([top, P(l.hip, body), P(l.hip, body, new THREE.Vector3(0, -0.12, 0)), P(l.knee, body), P(l.knee, body, new THREE.Vector3(0, -0.12, 0)), P(l.ankle, body, new THREE.Vector3(0, 0.02, 0))]); });
    // prop in right hand
    if (prop.userData.k !== st.holdR) { arms[1].hand.remove(prop); prop = new THREE.Group(); prop.userData.k = st.holdR;
      if (st.holdR === 'phone' || st.holdR === 'selfie') { const ph2 = Box(0.11, 0.2, 0.02, mat('#24242E', { roughness: 0.3 }), 0.015); ph2.position.set(0, -0.12, 0.08); prop.add(ph2); const sc3 = Box(0.095, 0.17, 0.005, mat('#7FD3FF', { emissive: '#2A6A90', emissiveIntensity: 0.6 }), 0.01); sc3.position.set(0, -0.12, 0.093); prop.add(sc3); }
      if (st.holdR === 'cup') { const cp = Cyl(0.05, 0.04, 0.1, mat('#FFF6E6')); cp.position.set(0, -0.12, 0.07); prop.add(cp); const tea = Cyl(0.045, 0.045, 0.005, mat('#B8743A')); tea.position.set(0, -0.07, 0.07); prop.add(tea); }
      shadowAll(prop); arms[1].hand.add(prop); }
  }
  pose({});
  return { group: root, pose, h, head, parts: { head, torso, arms, eyes } };
}

// ---------- the cast ----------
export const LOOK3 = {
  laddu: { big: true, height: 1.95, skin: '#C98552', skinDark: '#8E5230', hair: '#1E1830', oiled: true, shirt: '#FAFAFD', shirtStyle: 'whiteshirt', pants: '#F4F4F8', shoes: 'chappal', chains: 4, glasses: 'head', moustache: true, pack: '#7B3FC4', pocket: true, diary: true, bracelet: true, nose: '#D27A45' },
  chintu: { height: 1.8, skin: '#E2B28C', skinDark: '#B07A55', hair: '#3A2A20', shirt: '#FF3EA5', shirtStyle: 'tee', pants: '#F1E8D6', shoes: '#FFFFFF', glasses: 'eyes', capHat: '#FFFFFF', nose: '#E79A6E' },
  amma: { height: 1.6, skin: '#CF9468', skinDark: '#9A6440', hair: '#2A2236', shirt: '#C8365F', shirtStyle: 'saree', accent: '#FFD60A', pants: '#C8365F', shoes: 'chappal', bun: true, bindi: true, blush: true, nose: '#D98858' },
};
export const makeLaddu = () => makeHuman(LOOK3.laddu);
export const makeChintu = () => makeHuman(LOOK3.chintu);
export const makeAmma = () => makeHuman(LOOK3.amma);

// ---------- Kaalu: big black pit bull with bat ears, purple rope collar ----------
export function makeKaalu() {
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const fur = mat('#2A2733', { roughness: 0.45 }), furHi = mat('#3B3746', { roughness: 0.45 }), pink = mat('#F08CA8');
  // one continuous body: a tube swept along the spine from rump to neck (broad chest, tucked waist), legs and tail grow out of it
  const FUR = '#2A2733', fm = { roughness: 0.45 };
  const spine = new Sweep(body, (u) => smooth(u, [[0, 0.17], [0.1, 0.27], [0.32, 0.26], [0.48, 0.245], [0.68, 0.37], [0.86, 0.27], [1, 0.2]]), () => FUR, 40, 24, fm);
  const rump = S(0.175, fur); body.add(rump);
  const bib = S(0.2, furHi, 1.15, 1.3, 0.35); bib.position.set(0, 0.58, 0.62); body.add(bib);
  const legs = [[-0.19, 0.3, 1], [0.19, 0.3, 1], [-0.17, -0.32, 0], [0.17, -0.32, 0]].map(([x, z, front]) => ({ x, z, front, tube: new Sweep(body, (u) => smooth(u, [[0, 0.13], [0.45, 0.105], [1, 0.088]]), () => FUR, 18, 16, fm), paw: (() => { const pw = S(0.11, fur, 1.1, 0.62, 1.35); body.add(pw); return pw; })() }));
  const tailT = new Sweep(body, (u) => smooth(u, [[0, 0.075], [1, 0.035]]), () => FUR, 14, 12, fm); const tailTip = S(0.036, fur); body.add(tailTip);
  // neck + head
  const neck = new THREE.Group(); neck.position.set(0, 0.85, 0.42); body.add(neck);
  const collar = Tor(0.24, 0.05, mat('#8A3FD1', { roughness: 0.8 })); collar.rotation.x = Math.PI / 2 - 0.4; neck.add(collar);
  const tag = Cyl(0.05, 0.05, 0.015, gold()); tag.rotation.x = Math.PI / 2; tag.position.set(0, -0.13, 0.22); neck.add(tag);
  const head = new THREE.Group(); head.position.set(0, 0.2, 0.12); neck.add(head);
  head.add(S(0.36, fur, 1.15, 0.95, 0.95));
  const cheeks = [-1, 1].map((sx) => { const c = S(0.17, fur, 1, 0.9, 1); c.position.set(sx * 0.2, -0.13, 0.22); head.add(c); return c; });
  const muzzle = S(0.2, furHi, 1.35, 0.75, 0.9); muzzle.position.set(0, -0.12, 0.3); head.add(muzzle);
  const nose = S(0.075, mat('#0E0C12', { roughness: 0.25 }), 1.3, 0.8, 0.8); nose.position.set(0, -0.04, 0.47); head.add(nose);
  const jaw = new THREE.Group(); jaw.position.set(0, -0.2, 0.2); head.add(jaw);
  const lowJ = S(0.2, furHi, 1.4, 0.5, 0.95); lowJ.position.set(0, -0.06, 0.08); jaw.add(lowJ);
  const mouthIn = S(0.15, mat('#3A1414'), 1.4, 0.4, 0.8); mouthIn.position.set(0, -0.02, 0.1); jaw.add(mouthIn);
  const tongue = S(0.09, pink, 1.2, 0.4, 1); tongue.position.set(0, -0.02, 0.17); jaw.add(tongue);
  const eyes = [-1, 1].map((sx) => { const e = eye(0.13, mat('#2A2733'), '#1A1420'); e.position.set(sx * 0.16, 0.1, 0.25); head.add(e); return e; });
  const brows = [-1, 1].map((sx) => { const b = Cap(0.03, 0.12, mat('#4A4558')); b.rotation.z = Math.PI / 2; b.position.set(sx * 0.15, 0.25, 0.3); head.add(b); return b; });
  const ears = [-1, 1].map((sx) => { const p = new THREE.Group(); p.position.set(sx * 0.22, 0.26, -0.02); head.add(p); const e = S(0.13, fur, 1.0, 1.4, 0.28); e.position.y = 0.17; p.add(e); const inn = S(0.09, pink, 0.95, 1.3, 0.2); inn.position.set(0, 0.16, 0.03); p.add(inn); p.rotation.z = sx * -0.3; return p; });
  shadowAll(root);
  function pose(st = {}) {
    const t = st.t || 0, talk = st.talk || 0, mood = st.mood || 'smug', look = st.look || [0, 0];
    const wk = st.walk !== undefined, ph = st.walk || 0, sit = st.sit || 0;
    neck.position.y = 0.85 + sit * 0.05;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const ry = 0.6 - sit * 0.25;
    spine.update([V(0, ry + 0.02, -0.55), V(0, ry, -0.3), V(0, 0.6 - sit * 0.1, 0.0), V(0, 0.66, 0.28), V(0, 0.86 + sit * 0.05, 0.45), V(0, 1.02 + sit * 0.05, 0.52)]);
    rump.position.copy(spine.at(0));
    legs.forEach((l, i) => { const sw = wk ? Math.sin(ph + (i % 2 ? Math.PI : 0) + (l.front ? 0 : Math.PI / 2)) * 0.16 : 0; const lift = wk ? Math.max(0, Math.cos(ph + (i % 2 ? Math.PI : 0) + (l.front ? 0 : Math.PI / 2))) * 0.06 : 0;
      let pts;
      if (l.front) pts = [V(l.x * 0.85, 0.64, l.z), V(l.x, 0.45, l.z + 0.03), V(l.x * 1.05, 0.3, l.z + 0.05 + sw * 0.5), V(l.x * 1.05, 0.09 + lift, l.z + 0.06 + sw)];
      else if (sit > 0.5) pts = [V(l.x * 0.85, ry, l.z), V(l.x * 1.2, ry - 0.12, l.z + 0.08), V(l.x * 1.25, 0.2, l.z + 0.22), V(l.x * 1.15, 0.09, l.z + 0.42)];
      else pts = [V(l.x * 0.85, ry, l.z), V(l.x, 0.42, l.z + 0.06), V(l.x * 1.05, 0.28, l.z + 0.1 + sw * 0.5), V(l.x * 1.05, 0.09 + lift, l.z + 0.02 + sw)];
      l.tube.update(pts); l.paw.position.copy(pts[3]).add(V(0, -0.02, 0.05)); });
    const wag = Math.sin(st.tail !== undefined ? st.tail : t * 6) * 0.18; const tb = spine.at(0.03);
    const tp = [tb.clone().add(V(0, 0.02, 0.05)), tb.clone().add(V(wag * 0.3, 0.12, -0.12)), tb.clone().add(V(wag, 0.26, -0.2))]; tailT.update(tp); tailTip.position.copy(tp[2]);
    const sq = st.squash || 0; body.scale.set(1 + sq * 0.12, 1 - sq * 0.15, 1 + sq * 0.1); body.position.y = (wk ? Math.abs(Math.sin(ph * 2)) * 0.03 : 0) + Math.sin(t * 2.6) * 0.006 + (st.jump || 0);
    head.rotation.set(look[1] + (talk > 0.05 ? Math.sin(t * 6) * 0.05 : 0), look[0] + Math.sin(t * 0.7) * 0.05, talk > 0.05 ? Math.sin(t * 2.7) * 0.06 : 0);
    jaw.rotation.x = clamp(talk) * 0.45; cheeks.forEach((c, i) => { c.position.y = -0.13 + (talk > 0.05 ? Math.sin(t * 22 + i) * 0.012 : Math.sin(t * 3 + i) * 0.004); });
    tongue.visible = talk > 0.1 || mood === 'happy';
    const e1 = st.ear !== undefined ? st.ear : t * 2.2; ears.forEach((e, i) => { const sx = i ? 1 : -1; e.rotation.z = sx * (-0.3 + Math.sin(e1 + i) * 0.08); e.rotation.x = Math.sin(e1 * 1.3 + i) * 0.06; });
    eyes.forEach((e) => setEye(e, st.blink || 0, look[0] * 0.4, look[1] * 0.4, mood === 'shock' ? 1 : 0));
    // smug: half-lidded; angry: brows down in
    if (mood === 'smug') eyes.forEach((e) => setEye(e, st.blink || 0, look[0] * 0.4, look[1] * 0.4, 0, 0.35));
    const bt = { smug: [0.25, -0.02], angry: [0.5, -0.04], shock: [0.05, 0.06], happy: [0.1, 0.02], worried: [-0.35, 0.02], neutral: [0, 0] }[mood] || [0, 0];
    brows.forEach((b, i) => { const sx = i ? 1 : -1; b.rotation.z = Math.PI / 2 + sx * -bt[0] * (mood === 'smug' && i ? -0.5 : 1); b.position.y = 0.25 + bt[1]; });
  }
  pose({});
  root.scale.setScalar(1.25);
  return { group: root, pose, h: 1.4, head };
}

// ---------- Rani: heavy black classic bullet-style bike with a face in her headlamp, purple ribbon ----------
export function makeRani() {
  const root = new THREE.Group(); const frame = new THREE.Group(); root.add(frame);
  const black = mat('#15141B', { roughness: 0.22, metalness: 0.35 }), cr = chrome(), tyre = mat('#1B1B1F', { roughness: 0.9 });
  const wheels = []; for (const z of [0.72, -0.72]) { const w = new THREE.Group(); w.position.set(0, 0.36, z); frame.add(w); const tr = Tor(0.3, 0.075, tyre); tr.rotation.y = Math.PI / 2; w.add(tr); const rim = Tor(0.24, 0.015, cr); rim.rotation.y = Math.PI / 2; w.add(rim); const hub = Cyl(0.06, 0.06, 0.12, cr); hub.rotation.z = Math.PI / 2; w.add(hub);
    for (let k = 0; k < 12; k++) { const sp = Cyl(0.005, 0.005, 0.46, cr, 6); sp.rotation.x = k * Math.PI / 12; w.add(sp); } wheels.push(w);
    const fender = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.06, 10, 30, Math.PI * 0.7), black); fender.rotation.y = Math.PI / 2; fender.rotation.x = z > 0 ? -0.2 : 0.4; fender.scale.set(1, 1, 1.4); fender.position.set(0, 0.36, z); frame.add(fender); }
  const body = new THREE.Group(); frame.add(body);
  const tank = S(0.3, black, 0.75, 0.55, 1.2); tank.position.set(0, 0.92, 0.12); body.add(tank);
  for (const sx of [-1, 1]) { const st = Tor(0.24, 0.012, cr, Math.PI * 0.9); st.rotation.set(0, sx * Math.PI / 2, 0.2); st.position.set(sx * 0.2, 0.93, 0.12); st.scale.set(1.3, 0.55, 1); body.add(st); const bad = S(0.06, cr, 1, 1, 0.3); bad.rotation.y = sx * Math.PI / 2; bad.position.set(sx * 0.225, 0.92, 0.16); body.add(bad); }
  const seat = Box(0.32, 0.12, 0.6, mat('#6B3B22', { roughness: 0.7 }), 0.05); seat.position.set(0, 0.96, -0.36); body.add(seat);
  const eng = Box(0.32, 0.3, 0.36, mat('#B9C0CA', { roughness: 0.3, metalness: 0.8 }), 0.04); eng.position.set(0, 0.52, 0.05); body.add(eng);
  for (let i = 0; i < 5; i++) { const fin = Box(0.36, 0.015, 0.3, cr, 0.006); fin.position.set(0, 0.6 + i * 0.045, 0.08); body.add(fin); }
  const exh = Cyl(0.05, 0.06, 1.0, cr); exh.rotation.x = Math.PI / 2 - 0.05; exh.position.set(0.22, 0.38, -0.35); body.add(exh);
  const exEnd = Cyl(0.07, 0.07, 0.25, cr); exEnd.rotation.x = Math.PI / 2; exEnd.position.set(0.22, 0.36, -0.88); body.add(exEnd);
  const fork = []; for (const sx of [-1, 1]) { const f = Cyl(0.025, 0.025, 0.7, cr); f.position.set(sx * 0.12, 0.68, 0.62); f.rotation.x = -0.35; body.add(f); fork.push(f); }
  const bar = Cyl(0.02, 0.02, 0.9, cr); bar.rotation.z = Math.PI / 2; bar.position.set(0, 1.18, 0.48); body.add(bar);
  for (const sx of [-1, 1]) { const gr = Cap(0.035, 0.1, mat('#1A1A1A')); gr.rotation.z = Math.PI / 2; gr.position.set(sx * 0.48, 1.18, 0.48); body.add(gr); const mir = Cyl(0.06, 0.06, 0.02, cr); mir.rotation.x = Math.PI / 2; mir.position.set(sx * 0.32, 1.42, 0.46); body.add(mir); const ms = Cyl(0.008, 0.008, 0.24, cr, 6); ms.position.set(sx * 0.3, 1.3, 0.47); body.add(ms); }
  // ribbon on the left grip: two fluttering tails
  const ribbon = new THREE.Group(); ribbon.position.set(-0.4, 1.18, 0.48); body.add(ribbon);
  const knot = S(0.04, mat('#9B4BE0')); ribbon.add(knot);
  const tails = [0, 1].map((i) => { const tl = Box(0.04, 0.24, 0.008, mat('#9B4BE0'), 0.004); tl.geometry.translate(0, -0.12, 0); tl.position.set(i ? 0.02 : -0.02, 0, 0); ribbon.add(tl); return tl; });
  // headlamp face
  const lamp = new THREE.Group(); lamp.position.set(0, 1.02, 0.78); body.add(lamp);
  const shell = S(0.22, black, 1, 1, 0.8); lamp.add(shell);
  const ring = Tor(0.21, 0.03, cr); ring.position.z = 0.13; lamp.add(ring);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.2, 40), mat('#FFF3C4', { emissive: '#FFE08A', emissiveIntensity: 0.35, roughness: 0.2 })); glass.position.z = 0.14; lamp.add(glass);
  const eyes = [-1, 1].map((sx) => { const e = eye(0.065, mat('#FFF3C4'), '#1A1420'); e.position.set(sx * 0.075, 0.04, 0.15); lamp.add(e); return e; });
  const lashes = [-1, 1].map((sx) => { const l = Cap(0.012, 0.07, mat('#121218')); l.rotation.z = Math.PI / 2 + sx * 0.2; l.position.set(sx * 0.075, 0.12, 0.17); lamp.add(l); return l; });
  const mo = mouth(0.045, '#8E5A2A'); mo.position.set(0, -0.09, 0.16); lamp.add(mo);
  for (const sx of [-1, 1]) { const pl = S(0.05, cr); pl.position.set(sx * 0.27, 0.98, 0.74); body.add(pl); const pg = S(0.035, mat('#FFE9A0', { emissive: '#FFB000', emissiveIntensity: 0.4 })); pg.position.set(sx * 0.27, 0.98, 0.785); body.add(pg); }
  const tl2 = S(0.05, mat('#FF2A2A', { emissive: '#A00000', emissiveIntensity: 0.4 })); tl2.position.set(0, 0.85, -0.96); body.add(tl2);
  const tube = (a, b, r = 0.035, m = black) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const c = Cyl(r, r, A.distanceTo(B), m, 16); c.position.copy(A).add(B).multiplyScalar(0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); body.add(c); };
  tube([0, 1.08, 0.5], [0, 0.42, 0.22]); tube([0, 1.02, 0.5], [0, 0.95, -0.2]); tube([0, 0.95, -0.2], [0, 0.42, -0.1]); tube([0, 0.42, 0.22], [0, 0.42, -0.1]);
  for (const sx of [-1, 1]) { tube([sx * 0.12, 0.95, -0.2], [sx * 0.12, 0.92, -0.85], 0.025); tube([sx * 0.12, 0.42, -0.1], [sx * 0.1, 0.36, -0.72], 0.03); tube([sx * 0.12, 0.92, -0.75], [sx * 0.1, 0.4, -0.72], 0.03, cr); }
  const sideBox = Box(0.08, 0.26, 0.3, black, 0.05); sideBox.position.set(-0.16, 0.74, -0.25); body.add(sideBox); const tool = Box(0.08, 0.26, 0.3, black, 0.05); tool.position.set(0.16, 0.74, -0.25); body.add(tool);
  const plate = Box(0.22, 0.12, 0.02, mat('#F5F1E6'), 0.01); plate.position.set(0, 0.72, -1.02); plate.rotation.x = 0.3; body.add(plate);
  shadowAll(root);
  function pose(st = {}) {
    const t = st.t || 0, talk = st.talk || 0, mood = st.mood || 'neutral', look = st.look || [0, 0];
    wheels.forEach((w) => { w.rotation.x = st.spin || 0; });
    const bn = (st.bounce || 0) + Math.sin(t * 9) * 0.004 * (st.idle === false ? 0 : 1) + talk * Math.sin(t * 14) * 0.008;
    body.position.y = bn; body.rotation.x = (st.pitch || 0); frame.rotation.z = st.lean || 0;
    lamp.rotation.set(look[1] * 0.3, look[0] * 0.3, talk > 0.05 ? Math.sin(t * 3) * 0.05 : 0);
    eyes.forEach((e) => setEye(e, st.blink || 0, look[0] * 0.5, look[1] * 0.5, mood === 'shock' ? 1 : 0));
    if (mood === 'drama') eyes.forEach((e) => setEye(e, st.blink || 0, look[0] * 0.5, look[1] * 0.5, 0, 0.4));
    lashes.forEach((l, i) => { const sx = i ? 1 : -1; l.rotation.z = Math.PI / 2 + sx * ({ drama: -0.35, shock: -0.15, angry: 0.45, worried: -0.4 }[mood] ?? -0.12); });
    setMouth(mo, talk, mood === 'drama' ? 'worried' : mood);
    const rb = st.ribbon !== undefined ? st.ribbon : t; tails.forEach((tl, i) => { tl.rotation.x = 0.9 + Math.sin(rb * 7 + i * 1.3) * 0.35; tl.rotation.z = (i ? 0.25 : -0.25) + Math.sin(rb * 5 + i) * 0.15; });
  }
  pose({});
  return { group: root, pose, h: 1.4, lamp };
}
