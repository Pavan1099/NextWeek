// ₹500 MEIN BHARAT, Episode 4: Hyderabad–Warangal highway. Rani breaks down, Rani vs Kaalu, Laddu pushes, dhaba chai, Chintu's mud splash.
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

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a.clone().lerp(b, k);
const blink = (t, off = 0) => (((t + off) % 3.3) < 0.12 ? 1 : 0);
const spk = (who, t) => { const l = T.lines.find((l) => t >= l.start - 0.02 && t <= l.end); return l && l.who === who ? 0.2 + 0.8 * Math.abs(Math.sin(t * 13)) * (0.55 + 0.45 * Math.sin(t * 5.3)) : 0; };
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
  [laddu, chintu, guest, rani, kaalu].forEach((p) => W.scene.add(p.group));
  const ALL = [laddu, chintu, guest, rani, kaalu];
  const hide = (...a) => a.forEach((p) => (p.group.visible = false)), show = (...a) => a.forEach((p) => (p.group.visible = true));

  // ---- 3D bits: chai steam, food plate, mud splash
  const steam = [0, 1, 2, 3, 4].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.6 })); W.scene.add(m); return m; });
  const steamAt = (t, on, x, y, z) => steam.forEach((m, i) => { m.visible = on; const a = (t * 0.7 + i / 5) % 1; m.position.set(x + Math.sin(t * 3 + i) * 0.05 * (1 + a * 2), y + a * 0.7, z); m.scale.setScalar(0.6 + a * 1.8); m.material.opacity = 0.65 * (1 - a); });
  const plate = new THREE.Group(); { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.04, 24), new THREE.MeshStandardMaterial({ color: '#D9DEE8', metalness: 0.7, roughness: 0.25 })); plate.add(p); [['#FFF4D6', 0, 0.06, 0.1], ['#FF8A1E', -0.12, 0.05, -0.06], ['#3DDC84', 0.12, 0.05, -0.05], ['#E0A23A', 0.05, 0.06, 0.12]].forEach(([c, x, y, z]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), new THREE.MeshStandardMaterial({ color: c })); s.scale.y = 0.5; s.position.set(x, y, z); plate.add(s); }); W.scene.add(plate); plate.visible = false; }
  const mud = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.09 + (i % 4) * 0.03, 10, 8), new THREE.MeshStandardMaterial({ color: i % 3 ? '#7A5530' : '#5E3F22', roughness: 0.4 })); m.castShadow = true; W.scene.add(m); m.visible = false; return m; });

  // ---- timing anchors
  const PET = Wd('पेट्रोल', 1), FAT = Wd('फट', 4), DHABA = Wd('ढाबा', 7), WAH = Wd('वाह', 9), NH = Wd('एन', 10), BYE = Wd('बाय', 13);
  const PUSH0 = L(5) + 1.7, PUSH1 = L(7) + 0.4;
  const RX = (t) => lerp(4, 14, eio(seg(t, PUSH0, PUSH1)));
  const SPL = BYE - 0.1, CARX = (t) => lerp(-14, 46, seg(t, SPL - 2.0, SPL + 1.43));

  // ---- 2D overlays
  const BAD = (t) => (t > PET + 0.15 ? '₹460' : '₹510');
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

  // ---- character state helpers (smooth idle motion everywhere)
  const lad = (t, o = {}) => { const walk = o.legs === 'walk' || o.legs === 'run'; laddu.set({ mood: 'happy', look: [0, 0], blink: blink(t), talk: spk('laddu', t), armL: [10, 8], armR: [10, 8],
    jig: walk ? Math.sin(t * 14) * 0.9 : Math.sin(t * 2.4) * 0.35, bob: walk ? -Math.abs(Math.sin(t * 7)) * 10 : Math.sin(t * 2.4) * 3, phase: t * 7, ...o }); };
  const rn = (t, o = {}) => rani.set({ roll: 0, bob: 0, mood: 'neutral', talk: spk('rani', t), blink: blink(t, 1), ribbon: t, puff: -1, ...o });
  const kl = (t, o = {}) => { const tk = spk('kaalu', t); kaalu.set({ tail: t * 9, ear: t * 2.2 + (tk ? Math.sin(t * 9) : 0), jowl: tk ? Math.sin(t * 22) : Math.sin(t * 3) * 0.3, talk: tk, blink: blink(t, 2), mood: 'sarcastic', ...o }); };
  const gst = (t, o = {}) => guest.set({ mood: 'smug', blink: blink(t, 0.7), talk: spk('dhaba', t), armL: [30, 60], armR: [30, 60], bob: Math.sin(t * 2.2) * 3, ...o });
  const base = (t) => { show(laddu, rani, kaalu); hide(chintu, guest); car.visible = false; plate.visible = false; steamAt(t, false, 0, 0, 0); mud.forEach((m) => (m.visible = false)); laddu.tint('#FFFFFF'); };
  const P1 = { rani: [4, 0, 3.0], laddu: [5.7, 0, 3.6], kaalu: [2.1, 0, 3.7] };
  const atP = (P) => { rani.at(...P.rani); laddu.at(...P.laddu); kaalu.at(...P.kaalu); };
  const DH = { laddu: [24.4, 0.12, -7.6], guest: [26.2, 0.12, -7.9], kaalu: [22.6, 0.12, -6.2], rani: [20.0, 0, -4.4] };
  const atDhaba = () => { laddu.at(...DH.laddu); guest.at(...DH.guest); kaalu.at(...DH.kaalu); rani.at(...DH.rani); show(guest); };
  const FRONT = { laddu: [21.8, 0, -4.4], kaalu: [20.4, 0, -4.1], rani: [23.6, 0, -4.6] };
  const muddy = (t) => t > SPL + 0.25;
  const sitAll = () => { laddu.at(22.4, 0.26, -6.0); kaalu.at(21.1, 0.12, -5.7); rani.at(19.6, 0, -4.4); plate.visible = true; plate.position.set(23.1, 0.74, -6.5); plate.rotation.y = 0; };

  // ================= 0 · HOOK (Rani dies mid-ride)
  shot('S01', 0, 'hook: riding, Rani coughs and stalls', (lt, d, t, blit, k, ke) => {
    base(t); const rx = lerp(1.6, 4, eo(seg(t, 0, 1.2))); rani.at(rx, 0, 3.0); laddu.at(rx - 0.36, 0.42 + Math.sin(t * 30) * 0.02, 3.2); kaalu.at(rx + 1.9, 0, 3.9);
    rn(t, { mood: 'shock', roll: rx / 0.34, bob: Math.sin(t * 34) * 6, puff: t, talk: 0, sweat: 1 }); lad(t, { legs: 'sit', mood: 'shock', armR: [70, 30], armL: [70, 30], jig: Math.sin(t * 25), squash: t < 1.2 ? Math.sin(t * 20) * 0.04 : 0 });
    kl(t, { run: t * 12, mood: 'shock', talk: 0 });
    shoot(ALL, V3(rx + 2.2, 1.0, 7.4), V3(rx + 0.8, 1.15, 6.2), V3(rx, 1.0, 3.0), null, ke, 38, { lift: 0.0, shake: [0.03, t] }); blit(); speedLines(t * 0.6, `rgba(255,255,255,${0.6 * (1 - seg(t, 0.6, 1.3))})`);
    burst(540, 360, 260 + Math.sin(t * 14) * 12, t, '#FF3EA5'); burst(540, 360, 205, -t * 0.8, '#FFD60A');
    bigText('रानी बंद!', 540, 360, 150, '#FFFFFF', '#2A1745', t < 0.04 ? 1 : eob(seg(t, 0.0, 0.25)), -0.05); finish(t);
  }); cue(0.05, 'pop'); cue(0.5, 'thud', { gain: 0.5 }); cue(0.9, 'thud', { gain: 0.4 });
  shot('S02', 1.75, 'Laddu angry, orbit, puffs', (lt, d, t, blit, k, ke) => {
    base(t); atP(P1); laddu.at(3.64, 0.42, 3.2); kaalu.at(6.0, 0, 3.8); rn(t, { mood: 'drama', puff: t, bob: Math.sin(t * 8) * 2, talk: 0 }); lad(t, { legs: 'sit', mood: 'angry', armR: [150, 20], look: [1, 0] }); kl(t, { sit: 1, mood: 'sarcastic', talk: 0 });
    shoot(ALL, V3(1.4, 1.6, 6.8), V3(3.2, 1.5, 7.6), V3(3.9, 1.1, 3.0), null, ke, 34, { lift: 0.0 }); blit(); finish(t);
  }); cue(1.75, 'whoosh', { gain: 0.5 }); cue(2.2, 'boing', { gain: 0.4 });
  // ================= 1 · petrol money (setup + counter)
  shot('S03', L(1) - 0.05, 'wide highway at sunset, counter', (lt, d, t, blit, k, ke) => {
    base(t); atP(P1); rn(t, { mood: 'sulk' }); lad(t, { mood: 'worried', armR: [40, 60], holdR: t > PET ? PROPS.cash(1) : null, v: t > PET ? 'c' : 'n' }); kl(t, { sit: 1, talk: 0 });
    shoot(ALL, V3(-4, 3.6, 13), V3(0.5, 2.6, 11.5), V3(6, 1.2, 1), V3(5, 1.3, 2.5), ke, 44, { lift: 0.0 }); blit(); pillBox('हैदराबाद → वारंगल हाईवे', 560, L(1) + 0.15, t);
    if (t > PET) { const s = eob(seg(t, PET, PET + 0.3)); bigText('−₹50 ⛽', 760, 380, 120, '#FF3EA5', '#FFFFFF', s, 0.05); } finish(t, t > PET && t < PET + 0.7 ? Math.sin((t - PET) * 9) : 0);
  }); cue(L(1), 'whoosh', { gain: 0.4 }); cue(PET + 0.05, 'ding', { gain: 0.7 });
  shot('S04', L(1) + 2.3, 'Laddu counts what is left', (lt, d, t, blit, k, ke) => {
    base(t); atP(P1); rn(t, { mood: 'sulk' }); lad(t, { mood: t > Le(1) - 0.9 ? 'shock' : 'worried', armR: [50, 70], holdR: PROPS.cash(4), v: 'c4', look: [0, 1] }); kl(t, { sit: 1, talk: 0 });
    shoot(ALL, V3(6.9, 1.5, 8.0), V3(6.3, 1.55, 7.2), V3(5.7, 1.2, 3.6), null, ke, 34); blit();
    bigText('₹460', 540, 400, 190, '#FFD60A', '#2A1745', eob(seg(t, L(1) + 2.5, L(1) + 2.8)), -0.04); finish(t);
  });
  // ================= 2 · Rani blames Kaalu
  shot('S05', L(2) - 0.05, 'Rani drama close', (lt, d, t, blit, k, ke) => {
    base(t); atP(P1); rn(t, { mood: 'drama', sweat: 1, bob: Math.sin(t * 3) * 3 }); lad(t, { mood: 'worried', look: [-1, 0] }); kl(t, { sit: 1, talk: 0 });
    shoot(ALL, V3(5.6, 1.15, 6.6), V3(5.0, 1.2, 5.9), V3(4.5, 1.0, 3.0), null, ke, 34, { lift: 0.02 }); blit(); finish(t);
  }); cue(L(2), 'boing', { gain: 0.45 });
  shot('S06', L(2) + 2.2, 'Rani glares at Kaalu (two-shot)', (lt, d, t, blit, k, ke) => {
    base(t); atP(P1); rn(t, { mood: 'angry' }); lad(t, { mood: 'worried', look: [-1, 0] }); kl(t, { sit: 1, mood: 'shock', talk: 0, flip: 1 });
    shoot(ALL, V3(2.4, 1.3, 9.6), V3(3.2, 1.35, 9.0), V3(3.1, 0.8, 3.3), null, ke, 44, { lift: 0.02 }); blit(); finish(t);
  });
  // ================= 3 · Kaalu roasts Rani (to camera)
  shot('S07', L(3) - 0.05, 'Kaalu to camera, low', (lt, d, t, blit, k, ke) => {
    base(t); atP(P1); rn(t, { mood: 'drama' }); lad(t, { mood: 'neutral' }); kl(t, { sit: 1, mood: 'sarcastic' });
    shoot(ALL, V3(2.3, 0.7, 7.2), V3(2.2, 0.72, 6.4), V3(2.1, 0.6, 3.7), null, ke, 36, { lift: -0.03 }); blit(); finish(t);
  }); cue(L(3), 'pop', { gain: 0.4 });
  shot('S08', L(3) + 2.0, 'Rani gasps, push-in', (lt, d, t, blit, k, ke) => {
    base(t); atP(P1); rn(t, { mood: 'shock', talk: 0, bob: -eob(seg(t, L(3) + 2.0, L(3) + 2.3)) * 8 }); lad(t, { mood: 'shock', look: [-1, 0] }); kl(t, { sit: 1, mood: 'sarcastic' });
    shoot(ALL, V3(5.0, 1.1, 7.6), V3(4.6, 1.05, 5.6), V3(4.3, 0.95, 3.0), null, eo(k), 36, { lift: 0.02 }); blit(); finish(t);
  }); cue(L(3) + 2.05, 'zip', { gain: 0.5 });
  // ================= 4 · Rani: "phat phat phat"
  shot('S09', L(4) - 0.05, 'Rani furious, engine coughs', (lt, d, t, blit, k, ke) => {
    base(t); atP(P1); const on = t > FAT - 0.05; rn(t, { mood: 'angry', bob: on ? Math.sin(t * 40) * 9 : 0, puff: on ? t : -1, lean: on ? Math.sin(t * 20) * 1.5 : 0 }); lad(t, { mood: 'worried', sweat: 1, look: [-1, 0] }); kl(t, { sit: 1, mood: 'angry', talk: 0 });
    shoot(ALL, V3(4.0, 1.4, 7.2), V3(4.2, 1.2, 6.4), V3(4.1, 0.9, 3.0), null, ke, 38, { lift: 0.0, shake: on ? [0.025, t] : null }); blit();
    if (on) [0, 1, 2].forEach((i) => { const t0 = FAT + i * 0.42; if (t > t0) bigText('फट!', 300 + i * 240, 520 - i * 40, 120, ['#FF5A5F', '#FF8A1E', '#FFD60A'][i], '#FFFFFF', eob(seg(t, t0, t0 + 0.2)) * (1 + 0.06 * Math.sin(t * 24)), -0.1 + i * 0.1); }); finish(t);
  }); [0, 1, 2].forEach((i) => cue(FAT + i * 0.42, 'thud', { gain: 0.6 }));
  shot('S10', FAT + 1.35, 'face-off: Rani vs Kaalu, Laddu in the middle', (lt, d, t, blit, k, ke) => {
    base(t); atP(P1); kaalu.at(5.9, 0, 3.4); laddu.at(4.9, 0, 3.9); rn(t, { mood: 'angry' }); kl(t, { mood: 'angry', talk: 0, flip: 1 }); lad(t, { mood: 'shock', armL: [100, 10], armR: [100, 10] });
    shoot(ALL, V3(4.8, 1.3, 9.2), V3(4.9, 1.35, 8.2), V3(4.8, 1.0, 3.5), null, ke, 40); blit(); finish(t);
  });
  // ================= 5 · Laddu: "nakko jhagda", starts pushing
  shot('S11', L(5) - 0.05, 'Laddu steps in, chest out', (lt, d, t, blit, k, ke) => {
    base(t); atP(P1); kaalu.at(5.9, 0, 3.4); laddu.at(4.9, 0, 3.9); rn(t, { mood: 'sulk' }); kl(t, { sit: 1, mood: 'neutral', talk: 0, flip: 1 });
    const st = seg(t, L(5), L(5) + 0.35); lad(t, { mood: 'proud', armL: [150, -30], armR: [150, -30], squash: Math.sin(st * Math.PI) * 0.08, bob: -Math.sin(st * Math.PI) * 18 });
    shoot(ALL, V3(5.6, 0.9, 7.0), V3(5.2, 1.0, 6.2), V3(4.9, 1.5, 3.9), null, eo(k), 34, { lift: 0.0 }); blit(); finish(t);
  }); cue(L(5) + 0.1, 'boing', { gain: 0.5 });
  shot('S12', PUSH0, 'Laddu pushes Rani: tracking', (lt, d, t, blit, k, ke) => {
    base(t); const rx = RX(t); rani.at(rx, 0, 3.0); laddu.at(rx - 0.25, 0, 3.55); kaalu.at(rx + 1.8, 0, 3.9);
    rn(t, { mood: 'sulk', roll: rx / 0.34, bob: Math.sin(t * 7) * 2 }); lad(t, { legs: 'walk', mood: 'worried', sweat: 1, lean: 9, armR: [80, 10], armL: [60, 30] }); kl(t, { run: t * 7, mood: 'neutral', talk: 0 });
    shoot(ALL, V3(rx - 1.5, 1.1, 7.4), V3(rx - 0.5, 1.2, 7.0), V3(rx, 1.0, 3.2), null, k, 38, { lift: 0.0 }); blit(); finish(t);
  }); cue(PUSH0, 'whoosh', { gain: 0.4 });
  // ================= 6 · Kaalu roast while walking
  shot('S13', L(6) - 0.05, 'Kaalu walks along, to camera', (lt, d, t, blit, k, ke) => {
    base(t); const rx = RX(t); rani.at(rx, 0, 3.0); laddu.at(rx - 0.25, 0, 3.55); kaalu.at(rx + 1.8, 0, 3.9);
    rn(t, { mood: 'sulk', roll: rx / 0.34 }); lad(t, { legs: 'walk', mood: 'tired', sweat: 1, lean: 9, armR: [80, 10], armL: [60, 30] }); kl(t, { run: t * 7, mood: 'sarcastic' });
    shoot(ALL, V3(rx + 2.6, 0.8, 6.2), V3(rx + 2.4, 0.8, 5.8), V3(rx + 1.8, 0.7, 3.9), null, k, 36, { lift: 0.0 }); blit(); finish(t);
  });
  shot('S14', L(6) + 2.2, 'wide side tracking, sun low, chains jiggle', (lt, d, t, blit, k, ke) => {
    base(t); const rx = RX(t); rani.at(rx, 0, 3.0); laddu.at(rx - 0.25, 0, 3.55); kaalu.at(rx + 1.8, 0, 3.9);
    rn(t, { mood: 'sulk', roll: rx / 0.34 }); lad(t, { legs: 'walk', mood: 'tired', sweat: 1, lean: 10, armR: [80, 10], armL: [60, 30] }); kl(t, { run: t * 7, mood: 'sarcastic' });
    shoot(ALL, V3(rx - 3, 2.4, 11), V3(rx + 1.0, 2.0, 10.0), V3(rx + 0.4, 1.0, 2.6), null, k, 42); blit(); finish(t);
  });
  // ================= 7 · dhaba spotted
  shot('S15', L(7) - 0.05, 'Laddu points: crane to the dhaba', (lt, d, t, blit, k, ke) => {
    base(t); rani.at(14, 0, 3.0); laddu.at(13.75, 0, 3.55); kaalu.at(15.8, 0, 3.9); rn(t, { mood: 'neutral' }); kl(t, { sit: 1, mood: 'neutral', talk: 0 });
    lad(t, { mood: t > DHABA ? 'laugh' : 'worried', armR: t > DHABA - 0.1 ? [120, -10] : [80, 10], look: [1, -1] });
    const kk = eio(seg(t, DHABA - 0.2, DHABA + 1.3));
    shoot(ALL, V3(11.6, 1.5, 7.6), V3(15, 3.2, 8.6), V3(13.8, 1.3, 3.5), V3(24, 2.4, -7.0), kk, 40, { lift: 0.02 }); blit();
    if (t > DHABA + 0.6) pillBox('ढाबा मिल गया! 🎉', 520, DHABA + 0.6, t); finish(t);
  }); cue(DHABA, 'whoosh', { gain: 0.6 }); cue(DHABA + 0.6, 'sparkle', { gain: 0.5 });
  shot('S16', L(7) + 2.05, 'Laddu runs, Kaalu runs, Rani rolls', (lt, d, t, blit, k, ke) => {
    base(t); const x = lerp(14, 18, k); rani.at(x - 0.6, 0, lerp(3.0, 0.5, k)); laddu.at(x - 0.4, 0, lerp(3.55, 1.0, k)); kaalu.at(x + 1.4, 0, lerp(3.9, 1.5, k));
    rn(t, { mood: 'happy', roll: x / 0.34 * 1.2 }); lad(t, { legs: 'run', mood: 'laugh', lean: 12, armR: [80, 10], armL: [60, 30], phase: t * 11, jig: Math.sin(t * 22) }); kl(t, { run: t * 12, mood: 'neutral', talk: 0, tongue: 1 });
    shoot(ALL, V3(17, 1.0, 7.0), V3(19, 1.2, 5.6), V3(x, 1.0, 2.0), null, ke, 40); blit(); speedLines(t * 0.7, 'rgba(255,255,255,0.45)'); finish(t);
  }); cue(L(7) + 2.1, 'zip', { gain: 0.5 });
  // ================= 8 · dhaba owner
  shot('S17', L(8) - 0.05, 'Dhaba owner, arms crossed', (lt, d, t, blit, k, ke) => {
    base(t); atDhaba(); rn(t, {}); lad(t, { mood: 'happy', look: [1, 0] }); kl(t, { sit: 1, talk: 0, mood: 'neutral' }); gst(t, { armL: [35, 110], armR: [35, 110], look: [-1, 0] });
    shoot(ALL, V3(27.2, 1.6, -3.6), V3(26.7, 1.65, -4.4), V3(26.2, 1.4, -7.9), null, ke, 34); blit(); finish(t);
  }); cue(L(8), 'pop', { gain: 0.4 });
  shot('S18', L(8) + 2.0, 'Laddu sets the tumbler, chai steam', (lt, d, t, blit, k, ke) => {
    base(t); atDhaba(); rn(t, {}); lad(t, { mood: 'smug', armR: [70, 60], holdR: PROPS.glass, v: 'g', look: [1, 0] }); kl(t, { sit: 1, talk: 0, mood: 'neutral' }); gst(t, { look: [-1, 0] });
    steamAt(t, true, 25.2, 1.75, -9.0);
    shoot(ALL, V3(23.6, 1.8, -3.0), V3(24.6, 1.75, -3.5), V3(25.2, 1.3, -7.8), null, ke, 40); blit(); pillBox('लड्डू स्पेशल चाय ☕', 520, L(8) + 2.2, t); finish(t);
  }); cue(L(8) + 2.2, 'sizzle', { gain: 0.35, dur: 1.5 });
  // ================= 9 · guest won over
  shot('S19', L(9) - 0.05, 'Guest sips: WAH!', (lt, d, t, blit, k, ke) => {
    base(t); atDhaba(); rn(t, {}); lad(t, { mood: 'smug', look: [1, 0] }); kl(t, { sit: 1, talk: 0, mood: 'neutral' });
    const w = seg(t, WAH - 0.1, WAH + 0.25); gst(t, { mood: t > WAH - 0.1 ? 'laugh' : 'neutral', armR: [80, 70], holdR: PROPS.glass, v: 'g', armL: t > WAH ? [150, 10] : [30, 60], squash: Math.sin(w * Math.PI) * 0.1, bob: -Math.sin(w * Math.PI) * 20 });
    shoot(ALL, V3(26.8, 1.7, -5.0), V3(26.5, 1.75, -5.5), V3(26.2, 1.55, -7.9), null, ke, 32); blit();
    if (t > WAH) { burst(540, 500, 200 * eob(seg(t, WAH, WAH + 0.25)), t, '#FFD60A'); bigText('वाह!', 540, 500, 150, '#FF3EA5', '#FFFFFF', eob(seg(t, WAH, WAH + 0.25)), 0.05); } finish(t);
  }); cue(WAH, 'sparkle', { gain: 0.6 });
  shot('S20', L(9) + 2.6, 'free food: plate lands', (lt, d, t, blit, k, ke) => {
    base(t); atDhaba(); rn(t, { mood: 'happy' }); lad(t, { mood: 'laugh', armL: [140, 10], armR: [140, 10], jig: Math.sin(t * 16) }); kl(t, { sit: 1, talk: 0, mood: 'neutral', tongue: 1 }); gst(t, { mood: 'laugh', armR: [100, 20] });
    plate.visible = true; const pk = eo(seg(t, L(9) + 2.7, L(9) + 3.2)); plate.position.set(24.0, lerp(2.4, 0.74, pk), -6.4); plate.rotation.y = t;
    shoot(ALL, V3(22.0, 2.4, -2.6), V3(23.0, 2.2, -3.4), V3(24.2, 1.1, -6.8), null, ke, 40); blit(); pillBox('खाना फ़्री! 🍛', 520, L(9) + 2.9, t, '#FFFFFF'); finish(t);
  }); cue(L(9) + 3.2, 'plop', { gain: 0.6 });
  // ================= 10 · place detail: NH 163
  shot('S21', L(10) - 0.05, 'NH 163 milestone push-in', (lt, d, t, blit, k, ke) => {
    base(t); hide(laddu, kaalu, rani);
    shoot(ALL, V3(14.0, 1.3, 3.6), V3(12.9, 0.95, 0.9), V3(12.5, 0.6, -2.9), null, ke, 36, { lift: 0.0 }); blit();
    pillBox('NH 163 · हैदराबाद → वारंगल', 480, NH + 0.1, t); finish(t);
  }); cue(L(10), 'whoosh', { gain: 0.5 }); cue(NH + 0.1, 'ding', { gain: 0.5 });
  shot('S22', L(10) + 2.2, 'Laddu on the charpai with food, lights', (lt, d, t, blit, k, ke) => {
    base(t); sitAll(); rn(t, { mood: 'happy' }); lad(t, { legs: 'sit', mood: 'happy', armR: [60, 80] }); kl(t, { sit: 1, mood: 'neutral', talk: 0, tongue: 1, flip: 1 });
    shoot(ALL, V3(20.0, 1.6, -1.4), V3(21.6, 1.5, -2.4), V3(22.4, 1.0, -6.4), null, ke, 38); blit(); finish(t);
  });
  // ================= 11 · Amma
  shot('S23', L(11) - 0.05, 'Amma call', (lt, d, t, blit, k, ke) => {
    base(t); sitAll(); rn(t, {}); lad(t, { legs: 'sit', mood: 'happy', talk: 0, armR: [90, 60], holdR: PROPS.phone, v: 'p' }); kl(t, { sit: 1, talk: 0, mood: 'neutral', flip: 1 });
    shoot(ALL, V3(22.9, 1.4, -3.2), V3(22.7, 1.45, -3.8), V3(22.4, 1.2, -6.4), null, ke, 34); blit();
    ammaCall.set({ mood: 'worried', talk: spk('amma', t), blink: blink(t), armL: [8, 6], armR: [8, 6] }); const s = eob(seg(t, L(11), L(11) + 0.25)); ctx.save(); ctx.translate(300, 520); ctx.scale(s, s);
    ctx.fillStyle = '#17121F'; ctx.beginPath(); ctx.roundRect(-210, -270, 420, 540, 44); ctx.fill(); ctx.fillStyle = '#FFE0F0'; ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.clip(); ctx.drawImage(ammaCall.canvas, 70, 10, 372, 372, -188, -248, 376, 376); ctx.restore();
    ctx.fillStyle = '#FF3EA5'; ctx.font = "900 44px 'Noto Sans Devanagari'"; ctx.textAlign = 'center'; ctx.fillText('अम्मा 📞', 0, 200); ctx.restore(); finish(t);
  }); cue(L(11) - 0.05, 'ding', { gain: 0.6 });
  // ================= 12 · Laddu answers
  shot('S24', L(12) - 0.05, 'Laddu laughs on the phone', (lt, d, t, blit, k, ke) => {
    base(t); sitAll(); rn(t, {}); lad(t, { legs: 'sit', mood: 'laugh', armR: [90, 60], holdR: PROPS.phone, v: 'p', jig: Math.sin(t * 18) }); kl(t, { sit: 1, mood: 'sarcastic', talk: 0, flip: 1 });
    shoot(ALL, V3(21.4, 1.45, -3.6), V3(22.0, 1.5, -4.2), V3(22.4, 1.3, -6.4), null, ke, 32); blit(); finish(t);
  });
  shot('S25', L(12) + 2.0, 'wide dhaba at dusk, lights twinkle', (lt, d, t, blit, k, ke) => {
    base(t); sitAll(); show(guest); guest.at(26.2, 0.12, -7.9); gst(t, { mood: 'happy' }); rn(t, { mood: 'happy' }); lad(t, { legs: 'sit', mood: 'laugh', armR: [90, 60], holdR: PROPS.phone, v: 'p' }); kl(t, { sit: 1, mood: 'neutral', talk: 0, flip: 1 });
    W.bulbs.forEach((b, i) => (b.material.emissiveIntensity = 1.6 + Math.sin(t * 6 + i) * 0.9));
    shoot(ALL, V3(18, 2.6, 4.0), V3(21, 2.4, 3.0), V3(23.5, 1.6, -6.5), null, ke, 44); blit(); finish(t);
  });
  // ================= 13 · Chintu's SUV + mud splash
  const chintuCar = (t) => { car.visible = true; const x = CARX(t); car.position.set(x, 0, -1.1); show(chintu); chintu.at(x + 0.2, 1.45, -1.1); chintu.set({ mood: t > BYE - 0.3 ? 'laugh' : 'smug', talk: spk('chintu', t), armR: [95, 80], holdR: PROPS.selfie, armL: t > BYE - 0.2 ? [160, 10 + Math.sin(t * 16) * 20] : [100, -30], blink: blink(t, 0.5), v: 's' }); };
  const front = () => { laddu.at(...FRONT.laddu); kaalu.at(...FRONT.kaalu); rani.at(...FRONT.rani); };
  const mudAt = (t) => mud.forEach((m, i) => { const d = t - SPL - (i % 5) * 0.02; if (d < 0) { m.visible = false; return; } m.visible = true;
    const vx = Math.sin(i * 7.3) * 1.2, vz = -(3.2 + (i % 4) * 0.7), vy = 3.0 + (i % 3) * 1.1, tt = Math.min(d, 0.9);
    m.position.set(21 + vx * tt, Math.max(0.06, 0.2 + vy * tt - 4.9 * tt * tt), -2.4 + vz * tt); });
  shot('S26', L(13) - 0.05, 'SUV arrives, Chintu in the sunroof', (lt, d, t, blit, k, ke) => {
    base(t); front(); chintuCar(t); rn(t, { mood: 'shock', talk: 0 }); lad(t, { mood: 'shock', look: [-1, 0], armL: [20, 10], armR: [20, 10] }); kl(t, { mood: 'angry', talk: 0, flip: 1 });
    const x = CARX(t); shoot(ALL, V3(x + 7, 2.0, 4.2), V3(x + 5.5, 2.3, 4.0), V3(x + 0.5, 2.2, -1.1), null, ke, 40); blit(); finish(t);
  }); cue(L(13) - 0.05, 'zip', { gain: 0.5 }); cue(L(13) + 0.5, 'whoosh', { gain: 0.5 });
  shot('S27', BYE - 0.55, 'SPLASH: mud on all three', (lt, d, t, blit, k, ke) => {
    base(t); front(); chintuCar(t); mudAt(t); const m = muddy(t) ? 1 : 0;
    rn(t, { mood: m ? 'shock' : 'neutral', mud: m, talk: 0 }); lad(t, { mood: 'shock', armL: m ? [150, 20] : [20, 10], armR: m ? [150, 20] : [20, 10], squash: m ? Math.max(0, 0.1 - (t - SPL) * 0.2) : 0 }); kl(t, { mood: 'shock', talk: 0, mud: m });
    if (m) laddu.tint('#C9A27A');
    shoot(ALL, V3(22.4, 1.5, -9.3), V3(22.4, 1.4, -8.8), V3(22.2, 0.9, -3.6), null, ke, 56, { lift: 0.0, shake: t > SPL && t < SPL + 0.5 ? [0.06, t] : null }); blit();
    if (t > SPL + 0.1) { burst(540, 560, 240 * eob(seg(t, SPL + 0.1, SPL + 0.35)), t, '#8A5A2B'); bigText('छपाक!', 540, 560, 170, '#FFD60A', '#4A2A10', eob(seg(t, SPL + 0.1, SPL + 0.35)), -0.06); }
    finish(t);
  }); cue(SPL, 'slam', { gain: 0.8 }); cue(SPL + 0.05, 'bubbles', { gain: 0.5, dur: 0.6 });
  // ================= 14 · Kaalu, muddy, to camera
  shot('S28', L(14) - 0.05, 'Kaalu muddy deadpan + end card', (lt, d, t, blit, k, ke) => {
    base(t); front(); hide(laddu); rn(t, { mood: 'sulk', mud: 1, talk: 0 }); kl(t, { mood: 'sarcastic', mud: 1 });
    shoot(ALL, V3(20.9, 0.7, -1.0), V3(20.7, 0.72, -1.7), V3(20.4, 0.62, -4.1), null, ke, 34, { lift: 0.0 }); blit();
    bigText('अगला एपिसोड कल सुबह 7 बजे', 540, 1660, 56, '#FFD60A', '#2A1745', eob(seg(t, L(14) + 1.6, L(14) + 1.9))); finish(t);
  }); cue(L(14), 'pop', { gain: 0.4 });

  S.forEach((s, i) => { if (i && !CUES.some((c) => Math.abs(c.t - s.at) < 0.05)) cue(s.at, 'whoosh', { gain: 0.25 }); });
  return { shots: S, cues: CUES };
}
