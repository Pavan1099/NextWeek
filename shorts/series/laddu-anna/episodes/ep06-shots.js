// ₹500 MEIN BHARAT, Episode 6: chai rematch with Laxmi (bangles ₹20), petrol for Rani (₹40), Laddu the fake guide at
// Ramappa temple (tips ₹30), the real guide corrects him, Chintu: "Fake Guide Bhai" is trending.
// Tall Tale 3D engine + series kit, cast VERSION v2 (look.js, critters2.js).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
const nrm = (w) => String(w).replace(/[^ऀ-ॿ\w]/g, '');
const Wd = (word, line) => { const n = nrm(word); const h = T.words.find((w) => w.line === line && nrm(w.w).startsWith(n)); if (!h) throw new Error('word ' + word + ' not in line ' + line); return h.s; };
import { camera } from './core/engine.js';
import { Toon, PROPS } from './core/toon.js';
import { Critter, drawKaalu2, drawRani2 } from './core/critters2.js';
import { highway, suv } from './core/highway_world.js';
import { LOOK } from './look.js';
import { fort } from './core/fort_world.js';
import { ramappa } from './core/ramappa_world.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a.clone().lerp(b, k);
const blink = (t, off = 0) => (((t + off) % 3.3) < 0.12 ? 1 : 0);
const spk = (who, t) => { const l = T.lines.find((l) => t >= l.start - 0.02 && t <= l.end); return l && l.who === who ? 0.2 + 0.8 * Math.abs(Math.sin(t * 13)) * (0.55 + 0.45 * Math.sin(t * 5.3)) : 0; };
const LAXMI = { body: '#22A6B3', pattern: 'plain', sleeve: '#22A6B3', head: '#B87A50', eyeWhite: true, hat: 'bun', hatCol: '#1F1A24', neck: 'scarf', neckCol: '#FF3EA5', extra: ['bindi', 'blush'], legCol: '#22A6B3' };
const GUIDE = { body: '#F4EFE4', pattern: 'plain', head: '#9C6440', eyeWhite: true, neck: 'scarf', neckCol: '#FF8A1E', extra: ['mustache', 'sunglasses'], mustacheCol: '#E8E4DA', legCol: '#F4EFE4', hat: 'none' };
const TOUR = [
  { body: '#FFD60A', pattern: 'plain', head: '#D9A07A', eyeWhite: true, hat: 'cap', hatCol: '#22A6B3', neck: 'collar', legCol: '#3B5BDB' },
  { body: '#3DDC84', pattern: 'plain', sleeve: '#3DDC84', head: '#B87A50', eyeWhite: true, hat: 'bun', hatCol: '#2A2236', neck: 'scarf', neckCol: '#FFD60A', extra: ['bindi'], legCol: '#3DDC84' },
  { body: '#FF8A1E', pattern: 'plain', head: '#C98B5E', eyeWhite: true, hat: 'none', neck: 'collar', extra: ['mustache'], mustacheCol: '#2A1E1A', legCol: '#F4EFE4' },
];

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cam = camera(36);
  const LK = { bloom: 0.12, aperture: 0.0011, maxblur: 0.008 };
  const W = highway(E);
  const shoot = (people, from, to, at, at2, k, fov = 36, opt = {}) => {
    if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
    cam.position.copy(mix(from, to, k));
    if (opt.shake) { const tt = opt.shake[1]; cam.position.x += Math.sin(tt * 53) * opt.shake[0]; cam.position.y += Math.cos(tt * 61) * opt.shake[0]; }
    const a = at2 ? mix(at, at2, k) : at; const dist = cam.position.distanceTo(a), vh = 2 * dist * Math.tan(fov * Math.PI / 360); const aim = a.clone(); aim.y -= (opt.lift ?? 0.13) * vh; cam.lookAt(aim);
    people.forEach((p) => p.face(cam)); E.render(W.scene, cam, { ...LK, focus: cam.position.distanceTo(a) });
  };
  const laddu = new Toon(LOOK.laddu, { height: 1.86 }), chintu = new Toon(LOOK.chintu, { height: 1.82 }), guide = new Toon(GUIDE, { height: 1.74 });
  const ammaCall = new Toon(LOOK.amma, { height: 1.52, res: 1 });
  const rani = new Critter(drawRani2, { w: 2.3, aspect: 0.7 }), kaalu = new Critter(drawKaalu2, { w: 1.4, aspect: 0.75 });
  const car = suv(); W.scene.add(car);
  W.scene.children.filter((o) => o.position.x > 46 && o.position.x < 80 && o.position.z < -3.5).forEach((o) => W.scene.remove(o));
  const FT = fort(W.scene); const laxmi = new Toon(LAXMI, { height: 1.62 }); W.scene.add(laxmi.group);
  const RM = ramappa(W.scene);
  const tour = TOUR.map((lk, i) => { const p = new Toon(lk, { height: [1.7, 1.6, 1.78][i] }); W.scene.add(p.group); return p; });
  [laddu, chintu, guide, rani, kaalu].forEach((p) => W.scene.add(p.group));
  const ALL = [laddu, chintu, guide, rani, kaalu, laxmi, ...tour];
  const hide = (...a) => a.forEach((p) => (p.group.visible = false)), show = (...a) => a.forEach((p) => (p.group.visible = true));

  // ---- 3D bits: chai steam, flying coins
  const steam = [0, 1, 2, 3, 4].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.6 })); W.scene.add(m); return m; });
  const steamAt = (t, on, x, y, z) => steam.forEach((m, i) => { m.visible = on; const a = (t * 0.7 + i / 5) % 1; m.position.set(x + Math.sin(t * 3 + i) * 0.04 * (1 + a * 2), y + a * 0.6, z); m.scale.setScalar(0.6 + a * 1.8); m.material.opacity = 0.65 * (1 - a); });
  const coins = Array.from({ length: 9 }, () => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 18), new THREE.MeshStandardMaterial({ color: '#FFC83D', metalness: 0.8, roughness: 0.25, emissive: '#7A5200', emissiveIntensity: 0.3 })); c.castShadow = true; W.scene.add(c); c.visible = false; return c; });

  // ---- timing anchors
  const CHAI = Wd('लड्डू', 0), VAH = Wd('वाह', 2), BEES = Wd('बीस', 2), PET = Wd('पेट्रोल', 4), SHAH = Wd('शाहजहाँ', 5), LIVE = Wd('लाइव', 6), NANDI = Wd('नंदी', 7), RAAT = Wd('रात', 7), SHIL = Wd('शिल्पी', 9), UNE = Wd('यूनेस्को', 9), TREND = Wd('ट्रेंड', 12);
  const PAY = L(4) + 2.2, TIPT = RAAT + 0.6;
  const money = (t) => (t > TIPT + 0.6 ? 400 : t > PAY + 0.5 ? 370 : t > BEES + 0.3 ? 410 : 430);
  const badge = (t, pulse = 0) => {
    const txt = '₹' + money(t), sc = 1 + pulse * 0.14; ctx.save(); ctx.translate(1080 - 40, 190); ctx.scale(sc, sc); ctx.font = '900 40px Inter'; const pre = 'Rajya 1/36 · Jeb '; const w = ctx.measureText(pre + txt).width + 60;
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14; ctx.fillStyle = '#FFD60A'; ctx.strokeStyle = '#2A1745'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w, -42, w, 84, 42); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#2A1745'; ctx.fillText(pre, -30 - ctx.measureText(txt).width, 3); ctx.fillStyle = '#D6142F'; ctx.fillText(txt, -30, 3); ctx.restore();
  };
  const bigText = (txt, x, y, size, fill, stroke, sc = 1, rot = 0) => { if (sc <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `900 ${size}px 'Noto Sans Devanagari', Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = stroke; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); };
  const burst = (x, y, r, t, col = '#FFD60A') => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.6); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, rr = i % 2 ? r * 0.72 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); };
  const pillBox = (txt, y, t0, t, col = '#FFD60A', bg = '#8E3FD6') => { const s = eob(seg(t, t0, t0 + 0.25)); if (s <= 0.01) return; ctx.save(); ctx.translate(540, y); ctx.scale(s, s); ctx.font = "900 58px 'Noto Sans Devanagari', Inter"; const w = ctx.measureText(txt).width + 90; ctx.fillStyle = bg; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -56, w, 112, 56); ctx.fill(); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); };
  const speedLines = (k, col = 'rgba(255,255,255,0.7)') => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 14; i++) { const y = 380 + i * 82, x = ((i * 317 + k * 2600) % 1500) - 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 180, y); ctx.stroke(); } ctx.restore(); };
  const liveTag = (t) => { if (t < LIVE) return; const s = eob(seg(t, LIVE, LIVE + 0.25)); ctx.save(); ctx.translate(150, 330); ctx.scale(s, s); ctx.fillStyle = '#E8202A'; ctx.beginPath(); ctx.roundRect(-90, -38, 180, 76, 18); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(-50, 0, 12 * (0.7 + 0.3 * Math.sin(t * 8)), 0, 7); ctx.fill(); ctx.font = '900 44px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('LIVE', -28, 3); ctx.restore(); };
  const finish = (t, pulse = 0) => { ctx.globalAlpha = 1; badge(t, pulse); };
  const shot = (id, at, note, fn) => add({ id, at, note, draw(lt, d, t, blit) { fn(lt, d, t, blit, clamp(lt / d), eio(clamp(lt / d))); } });

  const lad = (t, o = {}) => { const walk = o.legs === 'walk' || o.legs === 'run'; laddu.set({ mood: 'happy', look: [0, 0], blink: blink(t), talk: spk('laddu', t), armL: [10, 8], armR: [10, 8],
    jig: walk ? Math.sin(t * 14) * 0.9 : Math.sin(t * 2.4) * 0.35, bob: walk ? -Math.abs(Math.sin(t * 7)) * 10 : Math.sin(t * 2.4) * 3, phase: t * 7, ...o }); };
  const rn = (t, o = {}) => rani.set({ roll: 0, bob: 0, mood: 'neutral', talk: spk('rani', t), blink: blink(t, 1), ribbon: t, puff: -1, ...o });
  const kl = (t, o = {}) => { const tk = spk('kaalu', t); kaalu.set({ tail: t * 9, ear: t * 2.2 + (tk ? Math.sin(t * 9) : 0), jowl: tk ? Math.sin(t * 22) : Math.sin(t * 3) * 0.3, talk: tk, blink: blink(t, 2), mood: 'sarcastic', ...o }); };
  const lx = (t, o = {}) => laxmi.set({ mood: 'smug', blink: blink(t, 1.3), talk: spk('laxmi', t), armL: [30, 70], armR: [30, 70], bob: Math.sin(t * 2.0) * 3, look: [-1, 0], ...o });
  const ch = (t, o = {}) => chintu.set({ mood: 'smug', blink: blink(t, 0.4), talk: spk('chintu', t), armR: [100, 40], holdR: PROPS.selfie, v: 's', armL: [10, 8], bob: Math.sin(t * 2.6) * 3, look: [-1, 0], ...o });
  const gd = (t, o = {}) => guide.set({ mood: 'neutral', blink: blink(t, 0.8), talk: spk('guide', t), armL: [10, 8], armR: [10, 8], bob: Math.sin(t * 2.1) * 2, look: [1, 0], ...o });
  const tr = (t, o = {}) => tour.forEach((p, i) => p.set({ mood: 'happy', blink: blink(t, i * 0.9), talk: 0, armL: [10, 8], armR: [10, 8], bob: Math.sin(t * 2.3 + i) * 3, look: [1, 0], ...(typeof o === 'function' ? o(i) : o) }));
  const base = (t) => { show(laddu, rani, kaalu); hide(chintu, guide, laxmi, ...tour); car.visible = false; steamAt(t, false, 0, 0, 0); coins.forEach((c) => (c.visible = false)); laddu.tint('#FFFFFF'); };
  // fort positions (Ep 5 set)
  const FP = { laddu: [63.7, 0, -2.5], kaalu: [62.1, 0, -1.9], rani: [59.6, 0, -2.6], laxmi: [67.3, 0, -3.9] };
  const atF = () => { laddu.at(...FP.laddu); kaalu.at(...FP.kaalu); rani.at(...FP.rani); show(laxmi); laxmi.at(...FP.laxmi); };
  const spinBangles = (t) => FT.bangles.forEach((b, i) => (b.rotation.z = t * (0.6 + (i % 5) * 0.2)));
  // temple positions
  const TP = { laddu: [100.6, 0, -6.2], kaalu: [99.0, 0, -5.0], rani: [106.2, 0, -4.2], chintu: [103.6, 0, -4.6], guide: [102.0, 0, -6.6], t: [[96.4, 0, -4.2], [95.4, 0, -5.0], [97.2, 0, -3.6]] };
  const atT = (withGuide = false) => { laddu.at(...TP.laddu); kaalu.at(...TP.kaalu); rani.at(...TP.rani); show(chintu, ...tour); chintu.at(...TP.chintu); tour.forEach((p, i) => p.at(...TP.t[i])); car.visible = true; car.position.set(110, 0, 0.8); car.rotation.y = 0; if (withGuide) { show(guide); guide.at(...TP.guide); } };
  const TOWER = V3(100, 7.5, -18.2), HALL = V3(100, 3.5, -13.8), NAN = V3(95.4, 1.2, -6.4);
  const flyCoins = (t) => coins.forEach((c, i) => { const s = seg(t, TIPT + i * 0.06, TIPT + 0.6 + i * 0.06); c.visible = s > 0; if (!c.visible) return; const p0 = V3(...TP.t[i % 3]).add(V3(0, 1.3, 0)), p1 = V3(100.4 + (i % 3) * 0.15 - 0.15, 0.03, -5.7 + (i % 2) * 0.2); c.position.lerpVectors(p0, p1, s); c.position.y += Math.sin(s * Math.PI) * 1.0; c.rotation.x = s * 12 + i; });

  // ================= 0 · HOOK: chai rematch
  shot('S01', 0, 'hook: Laddu raises the steel tumbler at Laxmi, push-in + burst', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); const p = eob(seg(t, 0, 0.35));
    lad(t, { mood: 'proud', armR: [165, -10], holdR: PROPS.glass, v: 'g', armL: [40, 30], squash: (1 - p) * 0.1, bob: -Math.sin(Math.min(1, t * 2.2) * Math.PI) * 18, look: [1, 0] }); kl(t, { sit: 1, talk: 0, mood: 'shock' }); lx(t, { armL: [35, 110], armR: [35, 110] });
    steamAt(t, true, 63.95, 2.35, -2.4);
    shoot(ALL, V3(62.4, 1.5, 2.4), V3(63.0, 1.6, 0.6), V3(63.7, 1.6, -2.5), null, eo(k), 36, { lift: 0.02, shake: t < 0.45 ? [0.03, t] : null }); blit();
    burst(540, 400, 260 + Math.sin(t * 14) * 12, t, '#FF3EA5'); burst(540, 400, 200, -t * 0.8, '#FFD60A');
    bigText('चाय रीमैच!', 540, 400, 140, '#FFFFFF', '#2A1745', t < 0.04 ? 1 : eob(seg(t, 0.0, 0.25)), -0.05); finish(t);
  }); cue(0.05, 'pop'); cue(0.3, 'slam', { gain: 0.5 });
  shot('S02', 2.3, 'Laddu pours chai with a flourish, orbit; Laxmi arms folded', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); const pour = Math.sin(t * 6) * 15;
    lad(t, { mood: 'laugh', armR: [120 + pour, 10], holdR: PROPS.glass, v: 'g', armL: [70, 40], look: [1, 0], jig: Math.sin(t * 10) * 0.6 }); kl(t, { sit: 1, talk: 0, tongue: 1 }); lx(t, { armL: [35, 110], armR: [35, 110], mood: 'smug' });
    steamAt(t, true, 64.1, 2.1, -2.4);
    shoot(ALL, V3(66.8, 1.7, 1.6), V3(64.6, 1.7, 2.4), V3(65.2, 1.4, -3.0), null, ke, 40); blit();
    if (t > CHAI) pillBox('लड्डू स्पेशल ☕', 540, CHAI, t); finish(t);
  }); cue(CHAI, 'sparkle', { gain: 0.5 });
  // ================= 1 · Laxmi unimpressed
  shot('S03', L(1) - 0.05, 'Laxmi close, arms folded, smug', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); lad(t, { holdR: PROPS.glass, v: 'g', armR: [80, 30] }); kl(t, { sit: 1, talk: 0 }); lx(t, { armL: [35, 110], armR: [35, 110], look: [-1, 0] });
    shoot(ALL, V3(66.6, 1.6, 0.4), V3(66.9, 1.55, -0.7), V3(67.3, 1.35, -3.9), null, ke, 32); blit(); finish(t);
  }); cue(L(1), 'pop', { gain: 0.3 });
  // ================= 2 · she sips — wah — ₹20
  shot('S04', L(2) - 0.05, 'Laxmi sips: shock to delight, sparkle', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); lad(t, { mood: 'worried', look: [1, 0] }); kl(t, { sit: 1, talk: 0 }); const w = t > VAH - 0.1, pop = seg(t, VAH - 0.1, VAH + 0.3);
    lx(t, { mood: w ? 'happy' : 'neutral', armR: [120, 30], holdR: PROPS.glass, v: 'g2', squash: Math.sin(pop * Math.PI) * 0.08, bob: -Math.sin(pop * Math.PI) * 14 });
    steamAt(t, true, 67.0, 2.0, -3.8);
    shoot(ALL, V3(67.0, 1.6, -0.6), V3(67.2, 1.55, -1.6), V3(67.3, 1.4, -3.9), null, eo(k), 30); blit();
    if (w) { burst(780, 560, 110 * eob(seg(t, VAH, VAH + 0.25)), t, '#FFD60A'); bigText('वाह!', 780, 560, 90, '#FF3EA5', '#FFFFFF', eob(seg(t, VAH, VAH + 0.25)), 0.08); } finish(t);
  }); cue(VAH, 'sparkle', { gain: 0.6 });
  shot('S05', BEES - 0.5, 'two-shot: Laxmi hands bangles, Laddu jumps, coins out', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, { mood: 'happy' }); const j = seg(t, BEES + 0.2, BEES + 0.7);
    lad(t, { mood: 'laugh', armL: [160, -20], armR: [160, -20], bob: -Math.sin(j * Math.PI) * 30, squash: j > 0.9 ? 0.06 : 0, look: [1, 0], jig: Math.sin(t * 20) }); kl(t, { sit: 1, talk: 0, mood: 'shock' }); lx(t, { mood: 'laugh', armR: [100, 0] });
    shoot(ALL, V3(63.2, 1.9, 2.6), V3(64.6, 1.85, 2.2), V3(65.4, 1.3, -3.2), null, ke, 40); blit();
    if (t > BEES) bigText('−₹20 · चूड़ियाँ ✔', 540, 470, 96, '#3DDC84', '#2A1745', eob(seg(t, BEES + 0.05, BEES + 0.3)), -0.04); finish(t, t > BEES + 0.3 ? Math.max(0, 1 - (t - BEES - 0.3) * 3) * Math.sin((t - BEES) * 20) : 0);
  }); cue(BEES + 0.1, 'ding', { gain: 0.6 }); cue(BEES + 0.65, 'boing', { gain: 0.4 });
  // ================= 3 · Kaalu roast
  shot('S06', L(3) - 0.05, 'Kaalu to camera, low push', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); lad(t, { mood: 'happy' }); kl(t, { sit: 1, mood: 'sarcastic' }); lx(t, { mood: 'laugh' });
    shoot(ALL, V3(62.3, 0.75, 1.5), V3(62.2, 0.72, 0.6), V3(62.1, 0.6, -1.9), null, ke, 36, { lift: -0.03 }); blit(); finish(t);
  }); cue(L(3), 'pop', { gain: 0.4 });
  shot('S07', L(3) + 1.8, 'wide fort: Laddu proud with bangles, gateway behind', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, { mood: 'happy' }); lad(t, { mood: 'proud', armR: [140, -10 + Math.sin(t * 6) * 10] }); kl(t, { sit: 1, mood: 'sarcastic' }); lx(t, { mood: 'laugh', armL: [120, 10] });
    shoot(ALL, V3(60.0, 2.2, 5.6), V3(62.4, 2.0, 5.2), V3(63.0, 1.4, -3.0), null, ke, 44); blit(); pillBox('दिन 6 · वारंगल', 560, L(3) + 1.9, t); finish(t);
  });
  // ================= 4 · Rani thirsty → petrol
  shot('S08', L(4) - 0.05, 'Rani drama close: thirsty, sputter, puffs', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, { mood: 'sad', bob: Math.sin(t * 30) * 3, puff: t, lean: Math.sin(t * 3) * 1.5, sweat: 1 }); lad(t, { mood: 'worried', look: [-1, 0] }); kl(t, { sit: 1, talk: 0, mood: 'sarcastic' }); lx(t, {});
    shoot(ALL, V3(59.0, 1.15, 0.9), V3(59.4, 1.1, 0.1), V3(59.6, 0.9, -2.6), null, ke, 38, { lift: 0.02 }); blit();
    if (t > PET) bigText('प्यास! ⛽', 540, 500, 110, '#FF8A1E', '#FFFFFF', eob(seg(t, PET, PET + 0.25)), 0.06); finish(t);
  }); cue(L(4) + 0.3, 'thud', { gain: 0.4 });
  shot('S09', PAY - 0.4, 'petrol pump: Laddu pays, winces', (lt, d, t, blit, k, ke) => {
    base(t); rani.at(82.0, 0, -3.4); laddu.at(83.3, 0, -3.6); kaalu.at(80.6, 0, -2.8);
    rn(t, { mood: 'happy', bob: Math.sin(t * 8) * 2, ribbon: t * 2 }); lad(t, { mood: t > PAY ? 'shock' : 'worried', armR: [90, 50], holdR: PROPS.cash(2), v: 'c', look: [-1, 0], squash: t > PAY && t < PAY + 0.3 ? 0.08 : 0 }); kl(t, { sit: 1, talk: 0, mood: 'smug' });
    shoot(ALL, V3(79.6, 1.6, 2.4), V3(81.2, 1.55, 1.6), V3(82.2, 1.2, -3.6), null, ke, 40); blit();
    if (t > PAY) bigText('−₹40 ⛽', 540, 480, 130, '#FF3EA5', '#FFFFFF', eob(seg(t, PAY, PAY + 0.25)), -0.05); finish(t, t > PAY + 0.5 ? Math.max(0, 1 - (t - PAY - 0.5) * 3) * Math.sin((t - PAY) * 20) : 0);
  }); cue(PAY, 'ding', { gain: 0.5 }); cue(PAY - 0.3, 'zip', { gain: 0.3 });
  // ================= 5 · ride + Ramappa reveal + fake guide
  const R0 = L(5) - 0.6, RXF = (t) => lerp(86, 97, eo(seg(t, R0, L(5) + 0.9)));
  shot('S10', R0, 'ride follow shot, dust, speed lines', (lt, d, t, blit, k, ke) => {
    base(t); const rx = RXF(t); rani.at(rx, 0, -0.6); laddu.at(rx - 0.36, 0.42 + Math.sin(t * 22) * 0.025, -0.4); kaalu.at(rx + 1.9, 0, 0.3);
    rn(t, { mood: 'happy', roll: rx / 0.34, bob: Math.sin(t * 26) * 3, puff: t }); lad(t, { legs: 'sit', mood: 'laugh', armR: [70, 30], armL: [70, 30], jig: Math.sin(t * 24) }); kl(t, { run: t * 12, mood: 'neutral', talk: 0, tongue: 1 });
    shoot(ALL, V3(rx - 3.2, 1.4, 4.2), V3(rx - 1.8, 1.3, 3.6), V3(rx, 1.0, -0.6), null, ke, 40, { lift: 0.0 }); blit(); speedLines(t * 0.8, 'rgba(255,255,255,0.5)'); finish(t);
  }); cue(R0, 'whoosh', { gain: 0.6 });
  shot('S11', L(5) + 0.9, 'crane up: Ramappa temple tower reveal, tourists', (lt, d, t, blit, k, ke) => {
    base(t); atT(); rn(t, {}); lad(t, { mood: 'proud', armR: [150, -20], armL: [60, 30], look: [-1, 0] }); kl(t, { sit: 1, talk: 0 }); ch(t, { holdR: null, armR: [10, 8] }); tr(t, { look: [1, 0] });
    shoot(ALL, V3(100.5, 1.4, 5.5), V3(100.8, 4.0, 8.5), V3(100.2, 1.6, -5.5), TOWER, eio(k), 46, { lift: 0.0 }); blit(); pillBox('रामप्पा मंदिर 🛕', 520, L(5) + 1.0, t); finish(t);
  }); cue(L(5) + 1.0, 'sparkle', { gain: 0.6 });
  shot('S12', SHAH - 0.5, 'Laddu the fake guide, arms wide: Shah Jahan!', (lt, d, t, blit, k, ke) => {
    base(t); atT(); rn(t, {}); const st = seg(t, SHAH, SHAH + 0.35); lad(t, { mood: 'proud', armL: [150, -30], armR: [150, -30], squash: Math.sin(st * Math.PI) * 0.08, bob: -Math.sin(st * Math.PI) * 16, look: [-1, 0] }); kl(t, { sit: 1, talk: 0, mood: 'shock' }); ch(t, { mood: 'shock' }); tr(t, (i) => ({ mood: i === 1 ? 'shock' : 'happy' }));
    shoot(ALL, V3(99.0, 1.5, -1.2), V3(99.6, 1.55, -2.4), V3(100.6, 1.5, -6.2), null, eo(k), 34); blit();
    if (t > SHAH) bigText('शाहजहाँ?! 🤦', 540, 470, 110, '#FFD60A', '#2A1745', eob(seg(t, SHAH, SHAH + 0.25)), 0.05); finish(t);
  }); cue(SHAH, 'boing', { gain: 0.5 });
  // ================= 6 · Chintu goes live
  shot('S13', L(6) - 0.05, 'Chintu with selfie phone, shocked then grinning, LIVE tag', (lt, d, t, blit, k, ke) => {
    base(t); atT(); rn(t, {}); lad(t, { mood: 'proud' }); kl(t, { sit: 1, talk: 0 }); const g = t > LIVE - 0.3; ch(t, { mood: g ? 'laugh' : 'shock', armR: [150, 10], look: [0, 0] }); tr(t, {});
    shoot(ALL, V3(104.2, 1.7, -1.4), V3(103.9, 1.75, -2.2), V3(103.6, 1.6, -4.6), null, ke, 32); blit(); liveTag(t); finish(t);
  }); cue(LIVE, 'zip', { gain: 0.5 });
  shot('S14', L(6) + 2.3, 'orbit: Chintu filming Laddu and the tourists', (lt, d, t, blit, k, ke) => {
    base(t); atT(); rn(t, { mood: 'happy' }); lad(t, { mood: 'happy', armR: [120, -10], look: [-1, 0] }); kl(t, { sit: 1, talk: 0, mood: 'sarcastic' }); ch(t, { mood: 'laugh', armR: [130, 10] }); tr(t, {});
    shoot(ALL, V3(106.5, 2.0, 1.5), V3(103.5, 2.1, 2.8), V3(101.0, 1.3, -5.0), null, ke, 42); blit(); liveTag(t); finish(t);
  });
  // ================= 7 · the Nandi goes for walks
  shot('S15', L(7) - 0.05, 'Nandi close orbit, Laddu points', (lt, d, t, blit, k, ke) => {
    base(t); atT(); hide(...tour); rn(t, {}); lad(t, { mood: 'sly', armR: [100, -20], look: [-1, 0] }); kl(t, { sit: 1, talk: 0 }); ch(t, {}); tr(t, {});
    shoot(ALL, V3(97.6, 1.4, -2.6), V3(96.6, 1.5, -2.2), NAN, null, ke, 38, { lift: 0.0 }); blit();
    if (t > NANDI) pillBox('नंदी 🐂', 520, NANDI, t); finish(t);
  }); cue(NANDI, 'pop', { gain: 0.4 });
  shot('S16', RAAT - 0.2, 'tourists clap and throw coins, Laddu catches', (lt, d, t, blit, k, ke) => {
    base(t); atT(); rn(t, {}); const c = t > TIPT; lad(t, { mood: c ? 'laugh' : 'proud', armL: [150, -10], armR: [150, -10], look: [-1, 0], jig: c ? Math.sin(t * 22) : 0.3 }); kl(t, { sit: 1, talk: 0, mood: 'shock' }); ch(t, {});
    tr(t, (i) => ({ mood: 'laugh', armR: c ? [150 - seg(t, TIPT, TIPT + 0.4) * 60, 0] : [60 + Math.abs(Math.sin(t * 12)) * 40, 80], armL: [60 + Math.abs(Math.sin(t * 12 + 1)) * 40, 80] })); flyCoins(t);
    shoot(ALL, V3(94.5, 2.2, 2.5), V3(96.5, 2.1, 3.2), V3(98.8, 1.2, -5.0), null, ke, 40); blit();
    if (t > TIPT + 0.6) bigText('+₹30 टिप!', 540, 470, 120, '#3DDC84', '#2A1745', eob(seg(t, TIPT + 0.6, TIPT + 0.85)), -0.05); finish(t, t > TIPT + 0.6 ? Math.max(0, 1 - (t - TIPT - 0.6) * 3) * Math.sin((t - TIPT) * 20) : 0);
  }); cue(TIPT, 'whoosh', { gain: 0.3 }); cue(TIPT + 0.5, 'ding', { gain: 0.6 });
  // ================= 8 · Kaalu roast
  shot('S17', L(8) - 0.05, 'Kaalu to camera, low, tourists behind', (lt, d, t, blit, k, ke) => {
    base(t); atT(); rn(t, {}); lad(t, { mood: 'laugh' }); kl(t, { sit: 1, mood: 'sarcastic' }); ch(t, {}); tr(t, { mood: 'laugh' });
    shoot(ALL, V3(99.2, 0.75, -1.4), V3(99.1, 0.72, -2.3), V3(99.0, 0.6, -5.0), null, ke, 36, { lift: -0.03 }); blit(); finish(t);
  }); cue(L(8), 'pop', { gain: 0.4 });
  // ================= 9 · the real guide + place detail
  shot('S18', L(9) - 0.05, 'real guide steps in, wags finger; Laddu freezes', (lt, d, t, blit, k, ke) => {
    base(t); atT(true); rn(t, {}); lad(t, { mood: 'shock', look: [-1, 0], armR: [20, 10] }); kl(t, { sit: 1, talk: 0, mood: 'smug' }); ch(t, { mood: 'laugh' }); tr(t, { look: [-1, 0] });
    gd(t, { mood: 'smug', look: [-1, 0], armL: [140, -10 + Math.sin(t * 10) * 12] });
    shoot(ALL, V3(100.9, 1.7, -1.4), V3(101.1, 1.65, -2.4), V3(101.5, 1.4, -6.4), null, eo(k), 34); blit(); pillBox('असली गाइड', 520, L(9) + 0.1, t, '#FFFFFF', '#FF8A1E'); finish(t);
  }); cue(L(9), 'slam', { gain: 0.4 });
  shot('S19', SHIL - 0.4, 'low orbit around the hall and tower', (lt, d, t, blit, k, ke) => {
    base(t); atT(true); hide(...tour); rn(t, {}); lad(t, { mood: 'sad', look: [0, -1] }); kl(t, { sit: 1, talk: 0 }); ch(t, {}); gd(t, { armR: [150, -20], look: [0, -1] });
    shoot(ALL, V3(94.0, 1.6, -1.5), V3(106.0, 1.6, -1.0), HALL, TOWER, ke, 46, { lift: 0.0 }); blit(); pillBox('शिल्पी रामप्पा के नाम पर', 520, SHIL, t); finish(t);
  }); cue(SHIL, 'sparkle', { gain: 0.5 });
  shot('S20', UNE - 0.3, 'crane down from the tower to the star platform: UNESCO 2021', (lt, d, t, blit, k, ke) => {
    base(t); atT(true); rn(t, {}); lad(t, { mood: 'happy', look: [0, -1] }); kl(t, { sit: 1, talk: 0 }); ch(t, {}); tr(t, {}); gd(t, { mood: 'proud', armR: [150, -20] });
    shoot(ALL, V3(102.0, 10.5, 2.0), V3(100.5, 3.2, 3.6), TOWER, V3(100, 1.4, -6.0), ke, 44, { lift: 0.0 }); blit(); pillBox('यूनेस्को विश्व धरोहर · 2021', 520, UNE, t, '#FFFFFF'); finish(t);
  }); cue(UNE, 'ding', { gain: 0.5 });
  // ================= 10-11 · Amma
  shot('S21', L(10) - 0.05, 'Amma call', (lt, d, t, blit, k, ke) => {
    base(t); atT(); hide(...tour); rn(t, {}); lad(t, { mood: 'happy', talk: 0, armR: [90, 60], holdR: PROPS.phone, v: 'p' }); kl(t, { sit: 1, talk: 0, mood: 'neutral' }); ch(t, {});
    shoot(ALL, V3(101.2, 1.6, -2.6), V3(101.0, 1.65, -3.2), V3(100.6, 1.5, -6.2), null, ke, 34); blit();
    ammaCall.set({ mood: 'worried', talk: spk('amma', t), blink: blink(t), armL: [8, 6], armR: [8, 6] }); const s = eob(seg(t, L(10), L(10) + 0.25)); ctx.save(); ctx.translate(300, 560); ctx.scale(s, s);
    ctx.fillStyle = '#17121F'; ctx.beginPath(); ctx.roundRect(-210, -270, 420, 540, 44); ctx.fill(); ctx.fillStyle = '#FFE0F0'; ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.clip(); ctx.drawImage(ammaCall.canvas, 70, 10, 372, 372, -188, -248, 376, 376); ctx.restore();
    ctx.fillStyle = '#FF3EA5'; ctx.font = "900 44px 'Noto Sans Devanagari'"; ctx.textAlign = 'center'; ctx.fillText('अम्मा 📞', 0, 200); ctx.restore(); finish(t);
  }); cue(L(10) - 0.05, 'ding', { gain: 0.6 });
  shot('S22', L(11) - 0.05, 'Laddu on the phone, waves, Kaalu side-eye', (lt, d, t, blit, k, ke) => {
    base(t); atT(); hide(...tour); rn(t, { mood: 'happy' }); lad(t, { mood: 'laugh', armR: [90, 60], holdR: PROPS.phone, v: 'p', armL: [130, 10 + Math.sin(t * 8) * 15], jig: Math.sin(t * 16) }); kl(t, { sit: 1, mood: 'sarcastic', talk: 0, flip: 1 }); ch(t, { mood: 'sly', holdR: null, armR: [10, 8] });
    shoot(ALL, V3(98.2, 1.4, -1.6), V3(98.8, 1.45, -2.3), V3(100.0, 1.2, -5.8), null, ke, 38); blit(); finish(t);
  });
  // ================= 12-13 · cliffhanger: trending
  shot('S23', L(12) - 0.05, 'Chintu shows his phone: #FakeGuideBhai trending', (lt, d, t, blit, k, ke) => {
    base(t); atT(); hide(...tour); rn(t, {}); lad(t, { mood: 'worried', look: [1, 0] }); kl(t, { sit: 1, talk: 0, mood: 'shock' }); ch(t, { mood: 'laugh', armR: [150, -10], look: [-1, 0] });
    shoot(ALL, V3(103.0, 1.7, -1.4), V3(102.6, 1.7, -2.2), V3(102.2, 1.5, -5.4), null, eo(k), 36); blit();
    if (t > TREND - 0.2) { const s = eob(seg(t, TREND - 0.2, TREND + 0.1)); ctx.save(); ctx.translate(560, 640); ctx.rotate(-0.06); ctx.scale(s, s); ctx.fillStyle = '#17121F'; ctx.beginPath(); ctx.roundRect(-230, -330, 460, 660, 50); ctx.fill(); ctx.fillStyle = '#2A1745'; ctx.beginPath(); ctx.roundRect(-206, -300, 412, 600, 34); ctx.fill();
      ctx.fillStyle = '#FF3EA5'; ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.fillText('TRENDING', 0, -220); ctx.fillStyle = '#FFD60A'; ctx.font = "900 62px 'Noto Sans Devanagari'"; ctx.fillText('#फेकगाइडभाई', 0, -110);
      const v = Math.floor(lerp(1200, 98000, clamp((t - TREND) / 2.5))); ctx.fillStyle = '#FFFFFF'; ctx.font = '900 70px Inter'; ctx.fillText(v.toLocaleString('en-IN'), 0, 10); ctx.font = '900 40px Inter'; ctx.fillStyle = '#B9A7D9'; ctx.fillText('views', 0, 64);
      ctx.fillStyle = '#3DDC84'; for (let i = 0; i < 6; i++) { const h = 30 + ((i * 37 + Math.floor(t * 6)) % 90); ctx.fillRect(-150 + i * 52, 250 - h, 36, h); } ctx.restore(); }
    finish(t);
  }); cue(TREND, 'ding', { gain: 0.6 });
  shot('S24', L(13) - 0.05, 'Laddu shocked: whip zoom, shake', (lt, d, t, blit, k, ke) => {
    base(t); atT(); hide(...tour); rn(t, { mood: 'shock' }); const w = eo(seg(t, L(13), L(13) + 0.25)); lad(t, { mood: 'shock', armL: [150, 20], armR: [150, 20], squash: Math.max(0, 0.12 - (t - L(13)) * 0.3), look: [0, 0] }); kl(t, { sit: 1, talk: 0, mood: 'laugh' }); ch(t, { mood: 'laugh' });
    shoot(ALL, V3(100.4, 1.7, -0.6), V3(100.55, 1.8, -3.4), V3(100.6, 1.6, -6.2), null, w, 36, { shake: t < L(13) + 0.6 ? [0.03, t] : null }); blit();
    burst(540, 470, 240 * eob(seg(t, L(13), L(13) + 0.25)), t, '#FF3EA5'); bigText('फेक गाइड भाई?!', 540, 470, 110, '#FFFFFF', '#2A1745', eob(seg(t, L(13) + 0.05, L(13) + 0.3)), -0.06);
    bigText('अगला एपिसोड आज शाम 7 बजे', 540, 1700, 54, '#FFD60A', '#2A1745', eob(seg(t, L(13) + 1.4, L(13) + 1.7))); finish(t);
  }); cue(L(13), 'slam', { gain: 0.6 });

  S.forEach((s, i) => { if (i && !CUES.some((c) => Math.abs(c.t - s.at) < 0.05)) cue(s.at, 'whoosh', { gain: 0.25 }); });
  return { shots: S, cues: CUES };
}
