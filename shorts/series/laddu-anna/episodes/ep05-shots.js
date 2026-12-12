// ₹500 MEIN BHARAT, Episode 5: dhaba morning (Rani fixed, ₹30), ride to Warangal Fort, Laxmi wins the bangle bargain.
// Tall Tale 3D engine + series kit, cast VERSION v2 (look.js, critters2.js).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
// Devanagari-safe word lookup (timing.js Wd strips non-Latin letters, so it would match the first word of the line)
const nrm = (w) => String(w).replace(/[^\u0900-\u097F\w]/g, '');
const Wd = (word, line) => { const n = nrm(word); const h = T.words.find((w) => w.line === line && nrm(w.w).startsWith(n)); if (!h) throw new Error('word ' + word + ' not in line ' + line); return h.s; };
import { camera } from './core/engine.js';
import { Toon, PROPS } from './core/toon.js';
import { Critter, drawKaalu2, drawRani2 } from './core/critters2.js';
import { highway, suv } from './core/highway_world.js';
import { LOOK } from './look.js';
import { fort } from './core/fort_world.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a.clone().lerp(b, k);
const blink = (t, off = 0) => (((t + off) % 3.3) < 0.12 ? 1 : 0);
const spk = (who, t) => { const l = T.lines.find((l) => t >= l.start - 0.02 && t <= l.end); return l && l.who === who ? 0.2 + 0.8 * Math.abs(Math.sin(t * 13)) * (0.55 + 0.45 * Math.sin(t * 5.3)) : 0; };
const LAXMI = { body: '#22A6B3', pattern: 'plain', sleeve: '#22A6B3', head: '#B87A50', eyeWhite: true, hat: 'bun', hatCol: '#1F1A24', neck: 'scarf', neckCol: '#FF3EA5', extra: ['bindi', 'blush'], legCol: '#22A6B3' };
const GUEST = { body: '#F4EFE4', pattern: 'plain', head: '#A86E4A', eyeWhite: true, neck: 'scarf', neckCol: '#FF3EA5', extra: ['mustache'], mustacheCol: '#2A1E1A', legCol: '#22A6B3', hat: 'none' };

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
  const laddu = new Toon(LOOK.laddu, { height: 1.86 }), chintu = new Toon(LOOK.chintu, { height: 1.82 }), guest = new Toon(GUEST, { height: 1.76 });
  const ammaCall = new Toon(LOOK.amma, { height: 1.52, res: 1 });
  const rani = new Critter(drawRani2, { w: 2.3, aspect: 0.7 }), kaalu = new Critter(drawKaalu2, { w: 1.4, aspect: 0.75 });
  const car = suv(); W.scene.add(car);
  W.scene.children.filter((o) => o.position.x > 46 && o.position.x < 80 && o.position.z < -3.5).forEach((o) => W.scene.remove(o));
  const FT = fort(W.scene); const laxmi = new Toon(LAXMI, { height: 1.62 }); W.scene.add(laxmi.group);
  [laddu, chintu, guest, rani, kaalu].forEach((p) => W.scene.add(p.group));
  const ALL = [laddu, chintu, guest, rani, kaalu, laxmi];
  const hide = (...a) => a.forEach((p) => (p.group.visible = false)), show = (...a) => a.forEach((p) => (p.group.visible = true));

  // ---- 3D bits: chai steam, food plate, mud splash
  const steam = [0, 1, 2, 3, 4].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.6 })); W.scene.add(m); return m; });
  const steamAt = (t, on, x, y, z) => steam.forEach((m, i) => { m.visible = on; const a = (t * 0.7 + i / 5) % 1; m.position.set(x + Math.sin(t * 3 + i) * 0.05 * (1 + a * 2), y + a * 0.7, z); m.scale.setScalar(0.6 + a * 1.8); m.material.opacity = 0.65 * (1 - a); });
  const plate = new THREE.Group(); { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.04, 24), new THREE.MeshStandardMaterial({ color: '#D9DEE8', metalness: 0.7, roughness: 0.25 })); plate.add(p); [['#FFF4D6', 0, 0.06, 0.1], ['#FF8A1E', -0.12, 0.05, -0.06], ['#3DDC84', 0.12, 0.05, -0.05], ['#E0A23A', 0.05, 0.06, 0.12]].forEach(([c, x, y, z]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), new THREE.MeshStandardMaterial({ color: c })); s.scale.y = 0.5; s.position.set(x, y, z); plate.add(s); }); W.scene.add(plate); plate.visible = false; }
  const mud = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.09 + (i % 4) * 0.03, 10, 8), new THREE.MeshStandardMaterial({ color: i % 3 ? '#7A5530' : '#5E3F22', roughness: 0.4 })); m.castShadow = true; W.scene.add(m); m.visible = false; return m; });

  // ---- timing anchors
  const TIS = Wd('तीस', 0), TIGHT = Wd('टाइट', 1), KILA = Wd('किला', 4), CHU = Wd('चूड़ियाँ', 4), SAATH = Wd('साठ', 9), DONE = Wd('डन', 10), RUKO = Wd('रुको', 10), TOR = Wd('तोरण', 12), AATH = Wd('आठ', 12);
  const BAD = (t) => (t > TIS + 0.3 ? '₹430' : '₹460');
  const badge = (t, pulse = 0) => {
    const txt = BAD(t), sc = 1 + pulse * 0.14; ctx.save(); ctx.translate(1080 - 40, 190); ctx.scale(sc, sc); ctx.font = '900 40px Inter'; const pre = 'Rajya 1/36 · Jeb '; const w = ctx.measureText(pre + txt).width + 60;
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14; ctx.fillStyle = '#FFD60A'; ctx.strokeStyle = '#2A1745'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w, -42, w, 84, 42); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#2A1745'; ctx.fillText(pre, -30 - ctx.measureText(txt).width, 3); ctx.fillStyle = '#D6142F'; ctx.fillText(txt, -30, 3); ctx.restore();
  };
  const bigText = (txt, x, y, size, fill, stroke, sc = 1, rot = 0) => { if (sc <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `900 ${size}px 'Noto Sans Devanagari', Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = stroke; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); };
  const burst = (x, y, r, t, col = '#FFD60A') => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.6); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, rr = i % 2 ? r * 0.72 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); };
  const pillBox = (txt, y, t0, t, col = '#FFD60A') => { const s = eob(seg(t, t0, t0 + 0.25)); if (s <= 0.01) return; ctx.save(); ctx.translate(540, y); ctx.scale(s, s); ctx.font = "900 58px 'Noto Sans Devanagari', Inter"; const w = ctx.measureText(txt).width + 90; ctx.fillStyle = '#8E3FD6'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -56, w, 112, 56); ctx.fill(); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); };
  const speedLines = (k, col = 'rgba(255,255,255,0.7)') => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 14; i++) { const y = 380 + i * 82, x = ((i * 317 + k * 2600) % 1500) - 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 180, y); ctx.stroke(); } ctx.restore(); };
  const finish = (t, pulse = 0) => { ctx.globalAlpha = 1; badge(t, pulse); };
  const shot = (id, at, note, fn) => add({ id, at, note, draw(lt, d, t, blit) { fn(lt, d, t, blit, clamp(lt / d), eio(clamp(lt / d))); } });

  const lad = (t, o = {}) => { const walk = o.legs === 'walk' || o.legs === 'run'; laddu.set({ mood: 'happy', look: [0, 0], blink: blink(t), talk: spk('laddu', t), armL: [10, 8], armR: [10, 8],
    jig: walk ? Math.sin(t * 14) * 0.9 : Math.sin(t * 2.4) * 0.35, bob: walk ? -Math.abs(Math.sin(t * 7)) * 10 : Math.sin(t * 2.4) * 3, phase: t * 7, ...o }); };
  const rn = (t, o = {}) => rani.set({ roll: 0, bob: 0, mood: 'neutral', talk: spk('rani', t), blink: blink(t, 1), ribbon: t, puff: -1, ...o });
  const kl = (t, o = {}) => { const tk = spk('kaalu', t); kaalu.set({ tail: t * 9, ear: t * 2.2 + (tk ? Math.sin(t * 9) : 0), jowl: tk ? Math.sin(t * 22) : Math.sin(t * 3) * 0.3, talk: tk, blink: blink(t, 2), mood: 'sarcastic', ...o }); };
  const gst = (t, o = {}) => guest.set({ mood: 'happy', blink: blink(t, 0.7), talk: spk('dhaba', t), armL: [30, 60], armR: [30, 60], bob: Math.sin(t * 2.2) * 3, ...o });
  const lx = (t, o = {}) => laxmi.set({ mood: 'smug', blink: blink(t, 1.3), talk: spk('laxmi', t), armL: [30, 70], armR: [30, 70], bob: Math.sin(t * 2.0) * 3, look: [-1, 0], ...o });
  const base = (t) => { show(laddu, rani, kaalu); hide(chintu, guest, laxmi); car.visible = false; plate.visible = false; steamAt(t, false, 0, 0, 0); mud.forEach((m) => (m.visible = false)); laddu.tint('#FFFFFF'); };
  // dhaba front (morning) positions
  const MF = { laddu: [21.6, 0, -4.4], kaalu: [19.9, 0, -4.0], rani: [23.6, 0, -4.6], guest: [25.4, 0, -4.3] };
  const atM = () => { laddu.at(...MF.laddu); kaalu.at(...MF.kaalu); rani.at(...MF.rani); show(guest); guest.at(...MF.guest); };
  // fort positions
  const FP = { laddu: [63.7, 0, -2.5], kaalu: [62.1, 0, -1.9], rani: [59.6, 0, -2.6], laxmi: [67.3, 0, -3.9] };
  const atF = () => { laddu.at(...FP.laddu); kaalu.at(...FP.kaalu); rani.at(...FP.rani); show(laxmi); laxmi.at(...FP.laxmi); };
  const ST = V3(65.4, 1.2, -3.6), GATE = V3(62, 4.2, -8);
  const spinBangles = (t) => FT.bangles.forEach((b, i) => (b.rotation.z = t * (0.6 + (i % 5) * 0.2)));

  // ================= 0 · HOOK: ₹30?!
  shot('S01', 0, 'hook: Laddu shocked at the bill, push-in', (lt, d, t, blit, k, ke) => {
    base(t); atM(); const p = eob(seg(t, 0, 0.35)); rn(t, { mood: 'happy', bob: Math.sin(t * 6) * 2 }); gst(t, { mood: 'smug', armR: [110, 20], holdR: PROPS.cash(1), v: 'c', look: [-1, 0] });
    lad(t, { mood: 'shock', armL: [150, 20], armR: [150, 20], squash: (1 - p) * 0.12, bob: -Math.sin(Math.min(1, t * 2.5) * Math.PI) * 22, jig: Math.sin(t * 25) }); kl(t, { sit: 1, talk: 0, mood: 'shock' });
    shoot(ALL, V3(21.0, 1.7, 0.2), V3(21.4, 1.75, -1.3), V3(21.7, 1.5, -4.4), null, eo(k), 36, { lift: 0.04, shake: t < 0.5 ? [0.03, t] : null }); blit();
    burst(540, 380, 250 + Math.sin(t * 14) * 12, t, '#FF3EA5'); burst(540, 380, 195, -t * 0.8, '#FFD60A');
    bigText('₹30?!', 540, 380, 170, '#FFFFFF', '#2A1745', t < 0.04 ? 1 : eob(seg(t, 0.0, 0.25)), -0.05); finish(t, t > TIS + 0.3 ? Math.sin((t - TIS) * 9) * 0.5 : 0);
  }); cue(0.05, 'pop'); cue(TIS + 0.3, 'ding', { gain: 0.6 });
  shot('S02', 1.9, 'guest grin + Laddu pays, orbit', (lt, d, t, blit, k, ke) => {
    base(t); atM(); rn(t, { mood: 'happy' }); gst(t, { mood: 'laugh', armR: [120, 30], holdR: PROPS.cash(2), v: 'c2', look: [-1, 0] }); lad(t, { mood: 'sad', armR: [60, 50], look: [1, 0] }); kl(t, { sit: 1, talk: 0 });
    shoot(ALL, V3(26.6, 1.6, -0.6), V3(24.4, 1.6, 0.0), V3(23.6, 1.2, -4.4), null, ke, 38); blit(); bigText('−₹30 🔧', 540, 440, 120, '#FF3EA5', '#FFFFFF', eob(seg(t, 1.95, 2.25)), 0.05); finish(t);
  }); cue(1.95, 'whoosh', { gain: 0.4 });
  // ================= 1 · wheel tight
  shot('S03', L(1) - 0.05, 'mechanic thumbs up, wheel spins', (lt, d, t, blit, k, ke) => {
    base(t); atM(); const on = t > TIGHT; rn(t, { mood: on ? 'happy' : 'neutral', roll: on ? (t - TIGHT) * 18 : 0, bob: on ? Math.sin(t * 30) * 3 : 0 }); gst(t, { armR: on ? [160, -10] : [60, 60], look: [-1, 0] }); lad(t, { mood: 'worried', look: [1, 0] }); kl(t, { sit: 1, talk: 0 });
    shoot(ALL, V3(25.6, 1.0, -1.4), V3(25.0, 1.1, -2.0), V3(24.4, 0.9, -4.5), null, ke, 36, { lift: 0.0 }); blit();
    if (on) bigText('टाइट! 👍', 540, 460, 120, '#FFD60A', '#2A1745', eob(seg(t, TIGHT, TIGHT + 0.25)), -0.04); finish(t);
  }); cue(L(1), 'pop', { gain: 0.4 }); cue(TIGHT, 'boing', { gain: 0.5 });
  shot('S04', L(1) + 2.3, 'wide dhaba morning, crane', (lt, d, t, blit, k, ke) => {
    base(t); atM(); rn(t, { mood: 'happy' }); gst(t, { look: [-1, 0] }); lad(t, { mood: 'happy', look: [1, 0] }); kl(t, { sit: 1, talk: 0, tongue: 1 });
    shoot(ALL, V3(17, 3.6, 6), V3(19.5, 2.6, 4.8), V3(23, 1.4, -5.5), null, ke, 44); blit(); pillBox('दिन 5 · ढाबे की सुबह', 560, L(1) + 2.4, t); finish(t);
  });
  // ================= 2 · Rani young again
  shot('S05', L(2) - 0.05, 'Rani drama close, bounce + puffs', (lt, d, t, blit, k, ke) => {
    base(t); atM(); const b = seg(t, L(2), L(2) + 0.5); rn(t, { mood: 'happy', bob: -Math.sin(b * Math.PI) * 14 + Math.sin(t * 4) * 2, puff: t, sweat: 0 }); lad(t, { mood: 'laugh', look: [1, 0] }); kl(t, { sit: 1, talk: 0 }); gst(t, {});
    shoot(ALL, V3(25.0, 1.2, -0.6), V3(24.4, 1.15, -1.3), V3(23.6, 0.95, -4.6), null, ke, 40, { lift: 0.02 }); blit(); finish(t);
  }); cue(L(2), 'sparkle', { gain: 0.5 });
  shot('S06', L(2) + 1.9, 'Rani preens: orbit, ribbon flutter', (lt, d, t, blit, k, ke) => {
    base(t); atM(); rn(t, { mood: 'proud', bob: Math.sin(t * 5) * 3, ribbon: t * 3 }); lad(t, { mood: 'happy', look: [1, 0] }); kl(t, { sit: 1, talk: 0, mood: 'sarcastic' }); gst(t, {});
    shoot(ALL, V3(21.8, 1.3, -1.5), V3(23.0, 1.4, -1.0), V3(23.4, 0.9, -4.6), null, ke, 38); blit(); finish(t);
  });
  // ================= 3 · Kaalu roast
  shot('S07', L(3) - 0.05, 'Kaalu to camera, low', (lt, d, t, blit, k, ke) => {
    base(t); atM(); rn(t, { mood: 'proud' }); lad(t, { mood: 'neutral' }); kl(t, { sit: 1, mood: 'sarcastic' }); gst(t, {});
    shoot(ALL, V3(20.1, 0.7, -1.1), V3(20.0, 0.72, -1.8), V3(19.9, 0.6, -4.0), null, ke, 36, { lift: -0.03 }); blit(); finish(t);
  }); cue(L(3), 'pop', { gain: 0.4 });
  shot('S08', L(3) + 1.9, 'Rani gasps, engine coughs', (lt, d, t, blit, k, ke) => {
    base(t); atM(); rn(t, { mood: 'angry', bob: Math.sin(t * 40) * 6, puff: t, lean: Math.sin(t * 20) * 1.2 }); lad(t, { mood: 'laugh', jig: Math.sin(t * 18), look: [1, 0] }); kl(t, { sit: 1, mood: 'sarcastic' }); gst(t, { mood: 'laugh' });
    shoot(ALL, V3(22.2, 1.3, -0.8), V3(22.4, 1.25, -1.6), V3(22.4, 0.9, -4.4), null, ke, 42, { lift: 0.0, shake: [0.02, t] }); blit();
    bigText('फट! फट!', 600, 470, 110, '#FF8A1E', '#FFFFFF', eob(seg(t, L(3) + 2.0, L(3) + 2.25)) * (1 + 0.05 * Math.sin(t * 24)), 0.08); finish(t);
  }); cue(L(3) + 2.0, 'thud', { gain: 0.6 }); cue(L(3) + 2.4, 'thud', { gain: 0.5 });
  // ================= 4 · ride to the fort, reveal
  const RIDE0 = L(4) - 0.05, RIDE1 = L(4) + 1.7, RXF = (t) => lerp(30, 56, eo(seg(t, RIDE0 - 0.3, RIDE1)));
  shot('S09', RIDE0, 'ride: tracking follow shot, dust, speed lines', (lt, d, t, blit, k, ke) => {
    base(t); const rx = RXF(t); rani.at(rx, 0, -0.6); laddu.at(rx - 0.36, 0.42 + Math.sin(t * 22) * 0.025, -0.4); kaalu.at(rx + 1.9, 0, 0.3);
    rn(t, { mood: 'happy', roll: rx / 0.34, bob: Math.sin(t * 26) * 3, puff: t }); lad(t, { legs: 'sit', mood: 'laugh', armR: [70, 30], armL: [70, 30], jig: Math.sin(t * 24) }); kl(t, { run: t * 12, mood: 'neutral', talk: 0, tongue: 1 });
    shoot(ALL, V3(rx - 3.2, 1.4, 4.2), V3(rx - 1.8, 1.3, 3.6), V3(rx, 1.0, -0.6), null, ke, 40, { lift: 0.0 }); blit(); speedLines(t * 0.8, 'rgba(255,255,255,0.5)'); finish(t);
  }); cue(RIDE0, 'whoosh', { gain: 0.6 });
  shot('S10', RIDE1, 'crane up: Warangal Fort gateway', (lt, d, t, blit, k, ke) => {
    base(t); rani.at(58.0, 0, 0.4); laddu.at(59.4, 0, 0.6); kaalu.at(60.4, 0, 0.9); rn(t, { mood: 'happy' }); lad(t, { mood: 'shock', look: [0, -1], armR: [130, -10] }); kl(t, { sit: 1, talk: 0, mood: 'shock' });
    shoot(ALL, V3(57.5, 1.2, 7.0), V3(58.5, 3.4, 9.5), V3(59.5, 1.6, 0.5), GATE, eio(k), 44, { lift: 0.0 }); blit(); pillBox('वारंगल किला 🏰', 520, KILA, t); finish(t);
  }); cue(KILA, 'sparkle', { gain: 0.6 });
  shot('S11', CHU - 0.6, 'Laddu with diary, sees the bangle stall', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); lad(t, { mood: 'happy', armR: [120, -10], look: [1, 0] }); kl(t, { sit: 1, talk: 0 }); lx(t, { mood: 'smug' });
    shoot(ALL, V3(61.2, 1.7, 3.6), V3(62.0, 1.6, 2.6), V3(63.8, 1.4, -2.6), V3(66.2, 1.3, -3.6), ke, 40); blit(); finish(t);
  });
  // ================= 5-10 · the bargain
  shot('S12', L(5) - 0.05, 'Laxmi close, bangles glitter', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); lad(t, {}); kl(t, { sit: 1, talk: 0 }); lx(t, { armR: [90, 40], look: [-1, 0] });
    shoot(ALL, V3(66.6, 1.6, 0.4), V3(66.9, 1.55, -0.6), V3(67.3, 1.35, -3.9), null, ke, 32); blit(); pillBox('₹50', 520, L(5) + 1.3, t, '#FFFFFF'); finish(t);
  }); cue(L(5) + 0.2, 'sparkle', { gain: 0.4 });
  shot('S13', L(6) - 0.05, 'Laddu: nakko! arms wide', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); const st = seg(t, L(6), L(6) + 0.35); lad(t, { mood: 'proud', armL: [150, -30], armR: [150, -30], squash: Math.sin(st * Math.PI) * 0.08, bob: -Math.sin(st * Math.PI) * 16, look: [1, 0] }); kl(t, { sit: 1, talk: 0 }); lx(t, {});
    shoot(ALL, V3(62.6, 1.3, 1.2), V3(62.9, 1.4, 0.4), V3(63.7, 1.5, -2.5), null, eo(k), 34); blit(); finish(t);
  }); cue(L(6) + 0.1, 'boing', { gain: 0.5 });
  shot('S14', L(7) - 0.05, 'over-shoulder two-shot, Laxmi bargains', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); lad(t, { mood: 'smug', look: [1, 0] }); kl(t, { sit: 1, talk: 0 }); lx(t, { armL: [100, 20] });
    shoot(ALL, V3(62.6, 1.9, 1.4), V3(63.0, 1.85, 0.8), V3(66.4, 1.3, -3.6), null, ke, 36); blit(); pillBox('₹45', 520, L(7) + 0.4, t, '#FFFFFF'); finish(t);
  });
  shot('S15', L(8) - 0.05, 'Laddu jabs finger: last!', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); lad(t, { mood: 'angry', armR: [100, -20 + Math.sin(t * 14) * 10], look: [1, 0], lean: 6 }); kl(t, { sit: 1, talk: 0, mood: 'shock' }); lx(t, {});
    shoot(ALL, V3(65.2, 1.7, 0.2), V3(64.7, 1.75, -0.4), V3(63.8, 1.6, -2.5), null, ke, 32, { shake: [0.012, t] }); blit(); pillBox('₹25 !', 520, L(8) + 0.3, t, '#FFFFFF'); finish(t);
  }); cue(L(8), 'zip', { gain: 0.5 });
  shot('S16', L(9) - 0.05, 'Laxmi sly push-in: saath', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); lad(t, {}); kl(t, { sit: 1, talk: 0 }); lx(t, { mood: 'laugh', armR: [130, 10] });
    shoot(ALL, V3(67.2, 1.55, -0.2), V3(67.25, 1.5, -1.4), V3(67.3, 1.4, -3.9), null, eo(k), 30); blit(); if (t > SAATH) bigText('₹60', 540, 480, 160, '#3DDC84', '#2A1745', eob(seg(t, SAATH, SAATH + 0.25)), 0.04); finish(t);
  }); cue(SAATH, 'ding', { gain: 0.6 });
  shot('S17', L(10) - 0.05, 'Laddu: done! ...wait, whip zoom', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); const w = t > RUKO - 0.1; lad(t, { mood: w ? 'shock' : 'laugh', armR: w ? [150, 20] : [70, -30], armL: w ? [150, 20] : [10, 8], squash: w ? Math.max(0, 0.12 - (t - RUKO) * 0.3) : 0, look: [1, 0] }); kl(t, { sit: 1, talk: 0, mood: w ? 'shock' : 'neutral' }); lx(t, { mood: 'laugh' });
    const z = eo(seg(t, RUKO - 0.1, RUKO + 0.2)); shoot(ALL, V3(62.8, 1.6, 2.6), V3(63.5, 1.75, -0.6), V3(63.7, 1.6, -2.5), null, z, 36, { shake: w && t < RUKO + 0.5 ? [0.03, t] : null }); blit();
    if (w) { burst(540, 470, 230 * eob(seg(t, RUKO, RUKO + 0.25)), t, '#FF3EA5'); bigText('साठ?!', 540, 470, 150, '#FFFFFF', '#2A1745', eob(seg(t, RUKO, RUKO + 0.25)), -0.06); } finish(t);
  }); cue(DONE, 'pop', { gain: 0.4 }); cue(RUKO, 'slam', { gain: 0.6 });
  // ================= 11 · Kaalu roast
  shot('S18', L(11) - 0.05, 'Kaalu to camera, low', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); lad(t, { mood: 'sad' }); kl(t, { sit: 1, mood: 'sarcastic' }); lx(t, { mood: 'laugh' });
    shoot(ALL, V3(62.3, 0.7, 1.4), V3(62.2, 0.72, 0.7), V3(62.1, 0.6, -1.9), null, ke, 36, { lift: -0.03 }); blit(); finish(t);
  }); cue(L(11), 'pop', { gain: 0.4 });
  shot('S19', L(11) + 1.8, 'wide: Laddu sulks, Laxmi laughs', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, { mood: 'happy' }); lad(t, { mood: 'sad', bob: Math.sin(t * 2) * 2 }); kl(t, { sit: 1, mood: 'sarcastic' }); lx(t, { mood: 'laugh', armL: [120, 10] });
    shoot(ALL, V3(60.6, 2.0, 5.4), V3(62.4, 1.9, 5.0), V3(63.2, 1.2, -2.8), null, ke, 42); blit(); finish(t);
  });
  // ================= 12 · place detail: the stone gateways
  shot('S20', L(12) - 0.05, 'gateway low orbit', (lt, d, t, blit, k, ke) => {
    base(t); atF(); hide(laxmi); spinBangles(t); rn(t, {}); lad(t, { mood: 'happy', armR: [140, -10], look: [0, -1] }); kl(t, { sit: 1, talk: 0 });
    shoot(ALL, V3(57.5, 0.9, 1.5), V3(65.5, 1.0, 1.8), V3(62, 3.6, -8), null, ke, 46, { lift: 0.0 }); blit(); pillBox('काकतीय कला तोरण', 520, TOR, t); finish(t);
  }); cue(TOR, 'sparkle', { gain: 0.5 });
  shot('S21', L(12) + 2.6, 'crane down the carved lintel to Laddu', (lt, d, t, blit, k, ke) => {
    base(t); atF(); hide(laxmi); rn(t, {}); lad(t, { mood: 'proud', armR: [150, -10], look: [0, -1] }); kl(t, { sit: 1, talk: 0 });
    shoot(ALL, V3(61.0, 7.0, -2.0), V3(62.5, 2.6, 2.0), GATE.clone().add(V3(0, 2.4, 0)), V3(63.6, 1.4, -2.5), ke, 40, { lift: 0.0 }); blit();
    if (t > AATH) pillBox('~800 साल पुराने', 520, AATH, t, '#FFFFFF'); finish(t);
  });
  // ================= 13 · Amma
  shot('S22', L(13) - 0.05, 'Amma call', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); lad(t, { mood: 'happy', talk: 0, armR: [90, 60], holdR: PROPS.phone, v: 'p' }); kl(t, { sit: 1, talk: 0, mood: 'neutral' }); lx(t, {});
    shoot(ALL, V3(64.4, 1.6, 0.8), V3(64.1, 1.65, 0.2), V3(63.7, 1.5, -2.5), null, ke, 34); blit();
    ammaCall.set({ mood: 'worried', talk: spk('amma', t), blink: blink(t), armL: [8, 6], armR: [8, 6] }); const s = eob(seg(t, L(13), L(13) + 0.25)); ctx.save(); ctx.translate(300, 560); ctx.scale(s, s);
    ctx.fillStyle = '#17121F'; ctx.beginPath(); ctx.roundRect(-210, -270, 420, 540, 44); ctx.fill(); ctx.fillStyle = '#FFE0F0'; ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.clip(); ctx.drawImage(ammaCall.canvas, 70, 10, 372, 372, -188, -248, 376, 376); ctx.restore();
    ctx.fillStyle = '#FF3EA5'; ctx.font = "900 44px 'Noto Sans Devanagari'"; ctx.textAlign = 'center'; ctx.fillText('अम्मा 📞', 0, 200); ctx.restore(); finish(t);
  }); cue(L(13) - 0.05, 'ding', { gain: 0.6 });
  shot('S23', L(14) - 0.05, 'Laddu on the phone, waves at bangles', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); lad(t, { mood: 'laugh', armR: [90, 60], holdR: PROPS.phone, v: 'p', armL: [120, 10 + Math.sin(t * 8) * 15], jig: Math.sin(t * 16) }); kl(t, { sit: 1, mood: 'sarcastic', talk: 0 }); lx(t, { mood: 'smug' });
    shoot(ALL, V3(62.6, 1.5, 0.6), V3(63.0, 1.55, 0.0), V3(63.7, 1.4, -2.5), null, ke, 32); blit(); finish(t);
  });
  shot('S24', L(14) + 2.2, 'Kaalu side-eye, Laxmi folds arms', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); lad(t, { mood: 'laugh', armR: [90, 60], holdR: PROPS.phone, v: 'p' }); kl(t, { sit: 1, mood: 'sarcastic', talk: 0, flip: 1 }); lx(t, { armL: [35, 110], armR: [35, 110] });
    shoot(ALL, V3(60.8, 1.3, 3.6), V3(61.4, 1.35, 3.0), V3(63.2, 1.0, -2.6), null, ke, 40); blit(); finish(t);
  });
  // ================= 15 · cliffhanger
  shot('S25', L(15) - 0.05, 'Laxmi close: kal aana', (lt, d, t, blit, k, ke) => {
    base(t); atF(); spinBangles(t); rn(t, {}); lad(t, { mood: 'worried' }); kl(t, { sit: 1, talk: 0, mood: 'shock' }); lx(t, { mood: 'smug', armR: [120, -10], look: [0, 0] });
    shoot(ALL, V3(67.1, 1.6, -0.4), V3(67.2, 1.55, -1.5), V3(67.3, 1.4, -3.9), null, eo(k), 30); blit();
    bigText('अगला एपिसोड कल सुबह 7 बजे', 540, 1700, 54, '#FFD60A', '#2A1745', eob(seg(t, L(15) + 2.0, L(15) + 2.3))); finish(t);
  }); cue(L(15), 'pop', { gain: 0.4 });

  S.forEach((s, i) => { if (i && !CUES.some((c) => Math.abs(c.t - s.at) < 0.05)) cue(s.at, 'whoosh', { gain: 0.25 }); });
  return { shots: S, cues: CUES };
}
