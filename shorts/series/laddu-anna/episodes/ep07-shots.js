// ₹500 MEIN BHARAT, Episode 7 (emotional): Laknavaram Lake at dusk. #FakeGuideBhai comments hurt; Laddu wants to go home,
// sits on the hanging bridge with Abba's diary; Kaalu does not roast him, just sits beside him; Amma: "Ziddi"; he gets up;
// next line in the diary: Bogatha waterfall. Petrol ₹20 (400 -> 380). Tall Tale 3D engine + series kit, cast VERSION v2.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
const nrm = (w) => String(w).replace(/[^ऀ-ॿ\w]/g, '');
const Wd = (word, line) => { const n = nrm(word); const h = T.words.find((w) => w.line === line && nrm(w.w).startsWith(n)); if (!h) throw new Error('word ' + word + ' not in line ' + line); return h.s; };
import { camera } from './core/engine.js';
import { Toon, PROPS } from './core/toon.js';
import { Critter, drawKaalu2, drawRani2 } from './core/critters2.js';
import { LOOK } from './look.js';
import { laknavaram, deckY } from './core/laknavaram_world.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a.clone().lerp(b, k);
const blink = (t, off = 0) => (((t + off) % 3.3) < 0.12 ? 1 : 0);
const spk = (who, t) => { const l = T.lines.find((l) => t >= l.start - 0.02 && t <= l.end); return l && l.who === who ? 0.2 + 0.8 * Math.abs(Math.sin(t * 13)) * (0.55 + 0.45 * Math.sin(t * 5.3)) : 0; };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cam = camera(36);
  const LK = { bloom: 0.16, aperture: 0.0011, maxblur: 0.008 };
  const W = laknavaram(E);
  const shoot = (people, from, to, at, at2, k, fov = 36, opt = {}) => {
    if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
    cam.position.copy(mix(from, to, k));
    if (opt.shake) { const tt = opt.shake[1]; cam.position.x += Math.sin(tt * 53) * opt.shake[0]; cam.position.y += Math.cos(tt * 61) * opt.shake[0]; }
    const a = at2 ? mix(at, at2, k) : at; const dist = cam.position.distanceTo(a), vh = 2 * dist * Math.tan(fov * Math.PI / 360); const aim = a.clone(); aim.y -= (opt.lift ?? 0.13) * vh; cam.lookAt(aim);
    people.forEach((p) => p.face(cam)); E.render(W.scene, cam, { ...LK, focus: cam.position.distanceTo(a) });
  };
  const laddu = new Toon(LOOK.laddu, { height: 1.86 });
  const ammaCall = new Toon(LOOK.amma, { height: 1.52, res: 1 }), chintuCall = new Toon(LOOK.chintu, { height: 1.82, res: 1 });
  const rani = new Critter(drawRani2, { w: 2.3, aspect: 0.7 }), kaalu = new Critter(drawKaalu2, { w: 1.4, aspect: 0.75 });
  [laddu, rani, kaalu].forEach((p) => W.scene.add(p.group));
  const ALL = [laddu, rani, kaalu];

  // ---- timing anchors
  const JOK = Wd('जोकर', 1), PET = Wd('पेट्रोल', 2), ATH = Wd('आठ', 4), AUR = Wd('और', 4), LOG = Wd('लोग', 8), HAU = Wd('हौसला', 9), BOG = Wd('बोगता', 11), NAK = Wd('नक्को', 12);
  const money = (t) => (t > PET + 0.3 ? 380 : 400);
  const badge = (t, pulse = 0) => {
    const txt = '₹' + money(t), sc = 1 + pulse * 0.14; ctx.save(); ctx.translate(1080 - 40, 190); ctx.scale(sc, sc); ctx.font = '900 40px Inter'; const pre = 'Rajya 1/36 · Jeb '; const w = ctx.measureText(pre + txt).width + 60;
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14; ctx.fillStyle = '#FFD60A'; ctx.strokeStyle = '#2A1745'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w, -42, w, 84, 42); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#2A1745'; ctx.fillText(pre, -30 - ctx.measureText(txt).width, 3); ctx.fillStyle = '#D6142F'; ctx.fillText(txt, -30, 3); ctx.restore();
  };
  const bigText = (txt, x, y, size, fill, stroke, sc = 1, rot = 0) => { if (sc <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `900 ${size}px 'Noto Sans Devanagari', Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = stroke; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); };
  const burst = (x, y, r, t, col = '#FFD60A') => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.6); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, rr = i % 2 ? r * 0.72 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); };
  const pillBox = (txt, y, t0, t, col = '#FFD60A', bg = '#8E3FD6') => { const s = eob(seg(t, t0, t0 + 0.25)); if (s <= 0.01) return; ctx.save(); ctx.translate(540, y); ctx.scale(s, s); ctx.font = "900 58px 'Noto Sans Devanagari', Inter"; const w = ctx.measureText(txt).width + 90; ctx.fillStyle = bg; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -56, w, 112, 56); ctx.fill(); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); };
  const vignette = (a = 0.35) => { const g = ctx.createRadialGradient(540, 900, 300, 540, 960, 1150); g.addColorStop(0, 'rgba(40,10,60,0)'); g.addColorStop(1, `rgba(40,10,60,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920); };
  const finish = (t, pulse = 0) => { ctx.globalAlpha = 1; badge(t, pulse); };
  const shot = (id, at, note, fn) => add({ id, at, note, draw(lt, d, t, blit) { W.tick(t); fn(lt, d, t, blit, clamp(lt / d), eio(clamp(lt / d))); } });

  const lad = (t, o = {}) => { const walk = o.legs === 'walk' || o.legs === 'run'; laddu.set({ mood: 'sad', look: [0, 0], blink: blink(t), talk: spk('laddu', t), armL: [10, 8], armR: [10, 8],
    jig: walk ? Math.sin(t * 14) * 0.9 : Math.sin(t * 2.4) * 0.35, bob: walk ? -Math.abs(Math.sin(t * 7)) * 10 : Math.sin(t * 2.0) * 3, phase: t * 7, ...o }); };
  const rn = (t, o = {}) => rani.set({ roll: 0, bob: Math.sin(t * 3) * 1.5, mood: 'neutral', talk: spk('rani', t), blink: blink(t, 1), ribbon: t, puff: -1, ...o });
  const kl = (t, o = {}) => { const tk = spk('kaalu', t); kaalu.set({ tail: t * 6, ear: t * 2.2 + (tk ? Math.sin(t * 9) : 0), jowl: tk ? Math.sin(t * 22) : Math.sin(t * 3) * 0.3, talk: tk, blink: blink(t, 2), mood: 'neutral', ...o }); };
  // positions: Laddu on the bridge middle, Kaalu beside him (z), Rani on the shore path
  const MZ = -12, DY = deckY(MZ);
  const SIT = { laddu: [-0.3, DY - 0.42, MZ], kaalu: [0.45, DY, MZ - 0.1] };
  const atShore = () => { rani.at(1.3, 0, 2.2); };
  const ladSit = () => laddu.at(...SIT.laddu), klSit = () => kaalu.at(...SIT.kaalu);
  const ladStand = (z = MZ) => laddu.at(0, deckY(z), z);
  const sideCam = V3(4.2, 1.5, MZ - 0.6), MID = V3(0, DY + 0.7, MZ - 0.5);

  // phone overlay: who = 'amma' | 'chintu'
  const phone = (t, t0, who, x = 300, y = 560, big = 1) => {
    const T0 = who === 'amma' ? ammaCall : chintuCall;
    if (who === 'amma') T0.set({ mood: 'worried', talk: spk('amma', t), blink: blink(t), armL: [8, 6], armR: [8, 6] });
    else T0.set({ mood: 'laugh', talk: spk('chintu', t), blink: blink(t, 0.4), armL: [10, 8], armR: [140, 20 + Math.sin(t * 9) * 20] });
    const s = eob(seg(t, t0, t0 + 0.25)) * big; if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.3) * 0.02); ctx.scale(s, s);
    ctx.fillStyle = '#17121F'; ctx.beginPath(); ctx.roundRect(-210, -270, 420, 540, 44); ctx.fill(); ctx.fillStyle = who === 'amma' ? '#FFE0F0' : '#D8F3FF'; ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.clip(); ctx.drawImage(T0.canvas, 70, 10, 372, 372, -188, -248, 376, 376); ctx.restore();
    ctx.fillStyle = who === 'amma' ? '#FF3EA5' : '#E8202A'; ctx.font = "900 44px 'Noto Sans Devanagari', Inter"; ctx.textAlign = 'center'; ctx.fillText(who === 'amma' ? 'अम्मा 📞' : '🔴 चिंटू LIVE', 0, 200); ctx.restore();
  };
  // floating mean comments
  const COMS = ['🤡 जोकर', 'नौटंकी 😂', '#फेकगाइडभाई', 'घर जा भाई', 'लोल 🤣', 'फ़्लॉप शो'];
  const comments = (t, t0) => COMS.forEach((c, i) => { const s = t0 + i * 0.35; if (t < s) return; const a = eob(seg(t, s, s + 0.3)); const y = 1180 - ((t - s) * 70) - (i % 2) * 40, x = i % 2 ? 760 : 330;
    ctx.save(); ctx.globalAlpha = clamp(1.4 - (t - s) * 0.3); ctx.translate(x + Math.sin(t * 2 + i) * 14, y - i * 105); ctx.scale(a, a); ctx.font = "900 50px 'Noto Sans Devanagari', Inter"; const w = ctx.measureText(c).width + 60;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#E8202A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -42, w, 84, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2A1745'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(c, 0, 4); ctx.restore(); });
  // Abba's diary page overlay
  const diary = (t, t0, hi) => { const s = eob(seg(t, t0, t0 + 0.3)); if (s <= 0.01) return; ctx.save(); ctx.translate(540, 700); ctx.rotate(-0.04 + Math.sin(t * 1.1) * 0.01); ctx.scale(s, s);
    ctx.fillStyle = '#7A4A2A'; ctx.beginPath(); ctx.roundRect(-400, -330, 800, 660, 30); ctx.fill(); ctx.fillStyle = '#F6E7C6'; ctx.beginPath(); ctx.roundRect(-370, -300, 740, 600, 18); ctx.fill();
    ctx.strokeStyle = 'rgba(120,90,60,0.25)'; ctx.lineWidth = 3; for (let y = -200; y < 290; y += 80) { ctx.beginPath(); ctx.moveTo(-330, y + 30); ctx.lineTo(330, y + 30); ctx.stroke(); }
    ctx.fillStyle = '#5A3A2A'; ctx.font = "900 50px 'Noto Sans Devanagari'"; ctx.textAlign = 'center'; ctx.fillText('अब्बा की लिस्ट', 0, -230);
    const rows = [['✔ लाल दरवाज़ा', 1], ['✔ वारंगल किला', 1], ['✔ रामप्पा मंदिर', 1], ['लक्नावरम, शाम को', hi === 0 ? 2 : 0], ['बोगता झरना', hi === 1 ? 2 : 0]];
    ctx.textAlign = 'left'; ctx.font = "700 50px 'Noto Sans Devanagari'"; rows.forEach(([r, k], i) => { const y = -150 + i * 80; if (k === 2) { const p = 0.5 + 0.5 * Math.sin(t * 6); ctx.fillStyle = `rgba(255,214,10,${0.55 + p * 0.3})`; ctx.fillRect(-340, y - 44, 680, 70); }
      ctx.fillStyle = k === 1 ? '#3D8A4A' : k === 2 ? '#C2185B' : '#5A3A2A'; ctx.fillText(r, -310, y + 4); }); ctx.restore(); };

  // ================= 0 · HOOK: "Bas... main ghar wapas"
  shot('S01', 0, 'hook: Laddu on the hanging bridge at sunset turns away, crane push-in, burst text', (lt, d, t, blit, k, ke) => {
    ladStand(); atShore(); kaalu.at(0.4, 0, 0.6); rn(t, { mood: 'sulk' }); const p = eob(seg(t, 0, 0.35));
    lad(t, { mood: 'sad', armL: [30, 60], armR: [20, 20], squash: (1 - p) * 0.08, look: [0, 1] }); kl(t, { sit: 1, mood: 'shock', talk: 0 });
    shoot(ALL, V3(0.4, DY + 2.0, -6.6), V3(0.2, DY + 1.7, -8.0), V3(0, DY + 1.0, MZ), null, eo(k), 40, { lift: -0.1 }); blit(); vignette(0.3);
    burst(540, 420, 250 + Math.sin(t * 10) * 10, t, '#FF3EA5'); burst(540, 420, 190, -t * 0.8, '#FFD60A');
    bigText('बस, घर वापस!', 540, 400, 124, '#FFFFFF', '#2A1745', t < 0.04 ? 1 : eob(seg(t, 0, 0.25)), -0.05); finish(t);
  }); cue(0.05, 'pop'); cue(0.25, 'slam', { gain: 0.4 });
  shot('S02', 1.25, 'reverse: Rani and Kaalu on the shore, shocked, sign behind', (lt, d, t, blit, k, ke) => {
    ladStand(-10); atShore(); kaalu.at(0.4, 0, 0.6); rn(t, { mood: 'shock', bob: Math.sin(t * 20) * 2 }); lad(t, { legs: 'walk', mood: 'sad' }); kl(t, { sit: 0, mood: 'shock', talk: 0, ear: t * 6 });
    shoot(ALL, V3(0.3, 1.9, -3.6), V3(0.3, 1.7, -2.8), V3(0.9, 0.7, 1.5), null, ke, 40); blit(); finish(t);
  }); cue(1.3, 'boing', { gain: 0.3 });
  // ================= 1 · Chintu reads the comments (phone)
  shot('S03', L(1) - 0.05, 'Laddu holds his phone: Chintu live, laughing', (lt, d, t, blit, k, ke) => {
    ladStand(-9); atShore(); kaalu.at(0.4, 0, 0.6); rn(t, {}); lad(t, { mood: 'sad', armR: [90, 60], holdR: PROPS.phone, v: 'p', look: [1, 1] }); kl(t, { sit: 1, talk: 0 });
    shoot(ALL, V3(0.45, DY + 1.6, -5.4), V3(0.35, DY + 1.6, -6.0), V3(0, DY + 1.25, -9), null, ke, 34); blit(); vignette(0.25);
    phone(t, L(1), 'chintu', 770, 600); finish(t);
  }); cue(L(1), 'zip', { gain: 0.5 });
  shot('S04', JOK - 0.3, 'mean comments float up over a sad close-up, slow push', (lt, d, t, blit, k, ke) => {
    ladStand(-9); atShore(); rn(t, {}); lad(t, { mood: 'sad', armR: [90, 60], holdR: PROPS.phone, v: 'p', look: [1, 1], bob: Math.sin(t * 1.6) * 2 }); kl(t, { sit: 1, talk: 0 });
    shoot(ALL, V3(-0.4, DY + 1.55, -6.6), V3(-0.3, DY + 1.55, -7.0), V3(0, DY + 1.4, -9), null, ke, 30); blit(); vignette(0.4);
    comments(t, JOK - 0.1); phone(t, L(1), 'chintu', 830, 1640, 0.45); finish(t);
  }); cue(JOK, 'pop', { gain: 0.4 }); cue(JOK + 0.7, 'pop', { gain: 0.3 }); cue(JOK + 1.4, 'pop', { gain: 0.3 });
  // ================= 2 · Rani: ₹20 petrol, and you're crying?
  shot('S05', L(2) - 0.05, 'Rani drama close on the shore, exhaust puffs; −₹20 petrol', (lt, d, t, blit, k, ke) => {
    ladStand(-9); atShore(); kaalu.at(0.4, 0, 0.6); rn(t, { mood: 'drama', puff: t, lean: Math.sin(t * 3) * 1.5, bob: Math.sin(t * 24) * 2 }); lad(t, {}); kl(t, { sit: 1, talk: 0 });
    shoot(ALL, V3(3.0, 1.3, 7.6), V3(2.6, 1.2, 6.8), V3(1.9, 0.75, 2.2), null, ke, 38, { lift: 0.02 }); blit();
    if (t > PET) bigText('−₹20 ⛽', 540, 480, 130, '#FF3EA5', '#FFFFFF', eob(seg(t, PET, PET + 0.25)), -0.05);
    finish(t, t > PET + 0.3 ? Math.max(0, 1 - (t - PET - 0.3) * 3) * Math.sin((t - PET) * 20) : 0);
  }); cue(PET, 'ding', { gain: 0.5 }); cue(L(2) + 0.2, 'thud', { gain: 0.3 });
  shot('S06', L(2) + 2.5, 'from behind Kaalu: Laddu walks out along the bridge, follow', (lt, d, t, blit, k, ke) => {
    const z = lerp(-9, MZ, eio(k)); ladStand(z); atShore(); kaalu.at(0.2, 0, -0.6); rn(t, { mood: 'sulk' }); lad(t, { legs: 'walk', mood: 'sad', look: [0, 1] }); kl(t, { sit: 1, talk: 0, mood: 'neutral', ear: t * 1.5, tail: 0 });
    shoot(ALL, V3(0.6, 1.3, 2.6), V3(0.5, 1.3, 1.2), V3(0, 1.4, z), null, ke, 34, { lift: 0.0 }); blit(); vignette(0.3); finish(t);
  }); cue(L(2) + 2.5, 'whoosh', { gain: 0.25 });
  // ================= 3 · sits with Abba's diary
  shot('S07', L(3) - 0.05, 'side shot into the sunset: Laddu sits on the bridge, opens the diary', (lt, d, t, blit, k, ke) => {
    ladSit(); atShore(); kaalu.at(0.2, 0, -0.6); rn(t, {}); lad(t, { legs: 'sit', mood: 'sad', armR: [70, 70], holdR: PROPS.book, v: 'b', armL: [60, 70], look: [0, 1] }); kl(t, { sit: 1, talk: 0 });
    shoot(ALL, V3(3.6, DY + 3.4, MZ + 0.8), V3(3.0, DY + 3.0, MZ - 0.4), V3(-0.2, DY + 0.7, MZ), null, ke, 40, { lift: 0.05 }); blit(); finish(t);
  });
  shot('S08', L(3) + 2.0, 'Abba diary page: Laknavaram, shaam ko', (lt, d, t, blit, k, ke) => {
    ladSit(); atShore(); rn(t, {}); lad(t, { legs: 'sit', mood: 'sad', armR: [70, 70], holdR: PROPS.book, v: 'b', armL: [60, 70], look: [0, 1] }); kl(t, { sit: 1, talk: 0 });
    shoot(ALL, V3(0.3, DY + 1.8, MZ + 2.8), V3(0.2, DY + 1.7, MZ + 2.3), V3(0, DY + 0.6, MZ), null, ke, 36); blit(); vignette(0.45);
    diary(t, L(3) + 2.0, 0); finish(t);
  }); cue(L(3) + 2.0, 'zip', { gain: 0.3 });
  // ================= 4 · place detail: Kakatiya kings, ~800 years
  shot('S09', L(4) - 0.05, 'wide crane: lake, islands, bridge, low sun', (lt, d, t, blit, k, ke) => {
    ladSit(); kaalu.at(0.2, 0, -0.6); atShore(); rn(t, {}); lad(t, { legs: 'sit', mood: 'sad', armR: [70, 70], holdR: PROPS.book, v: 'b' }); kl(t, { sit: 1, talk: 0 });
    shoot(ALL, V3(14, 3.0, 4), V3(16, 7.5, -2), V3(0, 1.5, -14), V3(-4, 2.0, -20), ke, 46, { lift: 0.0 }); blit();
    pillBox('लक्नावरम झील', 540, L(4) + 0.1, t); pillBox('काकतीय राजा 👑', 690, L(4) + 0.9, t, '#FFFFFF', '#FF6B2C'); finish(t);
  }); cue(L(4) + 0.1, 'sparkle', { gain: 0.6 });
  shot('S10', ATH - 0.3, 'orbit around the bridge towers', (lt, d, t, blit, k, ke) => {
    ladSit(); kaalu.at(0.2, 0, -0.6); atShore(); rn(t, {}); lad(t, { legs: 'sit', mood: 'sad', armR: [70, 70], holdR: PROPS.book, v: 'b' }); kl(t, { sit: 1, talk: 0 });
    const a = lerp(0.3, 1.5, ke), P = V3(Math.cos(a) * 9, 3.6, MZ + Math.sin(a) * 9); shoot(ALL, P, P, V3(0, 2.0, MZ), null, 0, 42, { lift: 0.0 }); blit();
    pillBox('~800 साल पुरानी · 13वीं सदी', 560, ATH, t); finish(t);
  }); cue(ATH, 'ding', { gain: 0.4 });
  shot('S11', AUR - 0.2, 'close: Laddu tears, very slow push', (lt, d, t, blit, k, ke) => {
    ladSit(); kaalu.at(0.2, 0, -0.6); atShore(); rn(t, {}); lad(t, { legs: 'sit', mood: 'sad', tears: 1, armR: [70, 70], holdR: PROPS.book, v: 'b', look: [-1, 1] });
    shoot(ALL, V3(-0.1, DY + 0.88, MZ + 2.2), V3(-0.2, DY + 0.85, MZ + 1.8), V3(-0.3, DY + 0.75, MZ), null, ke, 32, { lift: 0.0 }); blit(); vignette(0.5); finish(t);
  });
  // ================= 5 · Kaalu: "not today"
  shot('S12', L(5) - 0.05, 'Kaalu trots up the bridge and sits beside Laddu; to camera, low', (lt, d, t, blit, k, ke) => {
    const kz = lerp(MZ + 1.6, MZ - 0.1, eo(seg(t, L(5) - 0.05, L(5) + 0.9))); ladSit(); kaalu.at(0.45, deckY(kz), kz); atShore(); rn(t, {});
    const arrived = t > L(5) + 0.9; lad(t, { legs: 'sit', mood: 'sad', armR: [70, 70], holdR: PROPS.book, v: 'b', talk: 0 }); kl(t, arrived ? { sit: 1, mood: 'neutral', flip: 1 } : { run: t * 10, mood: 'neutral', flip: 1, talk: 0 });
    shoot(ALL, V3(0.5, DY + 0.8, MZ + 3.6), V3(0.4, DY + 0.75, MZ + 3.1), V3(0.1, DY + 0.5, MZ), null, ke, 36, { lift: -0.02 }); blit(); vignette(0.35); finish(t);
  }); cue(L(5), 'thud', { gain: 0.25 });
  shot('S13', L(5) + 1.7, 'from behind: the two of them sit, sunset over the islands', (lt, d, t, blit, k, ke) => {
    ladSit(); klSit(); atShore(); rn(t, {}); lad(t, { legs: 'sit', mood: 'sad', armR: [70, 70], holdR: PROPS.book, v: 'b' }); kl(t, { sit: 1, mood: 'neutral', flip: 1, tail: t * 2 });
    shoot(ALL, V3(3.2, DY + 3.8, MZ + 4.0), V3(2.6, DY + 3.2, MZ + 2.6), V3(0.6, DY + 0.5, MZ - 0.6), null, ke, 44, { lift: 0.0 }); blit(); finish(t);
  });
  // ================= 6-8 · Amma
  shot('S14', L(6) - 0.05, 'Amma calls', (lt, d, t, blit, k, ke) => {
    ladSit(); klSit(); atShore(); rn(t, {}); lad(t, { legs: 'sit', mood: 'sad', talk: 0, armR: [90, 60], holdR: PROPS.phone, v: 'p' }); kl(t, { sit: 1, mood: 'neutral', flip: 1 });
    shoot(ALL, V3(0.4, DY + 1.5, MZ + 2.5), V3(0.3, DY + 1.45, MZ + 2.1), V3(0, DY + 0.7, MZ), null, ke, 36); blit();
    phone(t, L(6), 'amma'); finish(t);
  }); cue(L(6) - 0.05, 'ding', { gain: 0.6 });
  shot('S15', L(7) - 0.05, 'Laddu on the phone, close: main wapas aa jaun?', (lt, d, t, blit, k, ke) => {
    ladSit(); klSit(); atShore(); rn(t, {}); lad(t, { legs: 'sit', mood: 'sad', tears: 1, armR: [90, 60], holdR: PROPS.phone, v: 'p', look: [1, 0] }); kl(t, { sit: 1, mood: 'neutral', flip: 1 });
    shoot(ALL, V3(-0.3, DY + 0.95, MZ + 2.4), V3(-0.3, DY + 0.92, MZ + 2.05), V3(-0.3, DY + 0.75, MZ), null, ke, 32, { lift: 0.0 }); blit(); vignette(0.45); finish(t);
  });
  shot('S16', L(8) - 0.05, 'Amma big on the phone: tere Abba bhi aise hi the', (lt, d, t, blit, k, ke) => {
    ladSit(); klSit(); atShore(); rn(t, {}); lad(t, { legs: 'sit', mood: 'sad', talk: 0, armR: [90, 60], holdR: PROPS.phone, v: 'p' }); kl(t, { sit: 1, mood: 'neutral', flip: 1 });
    shoot(ALL, V3(3.4, DY + 3.6, MZ + 3.5), V3(3.0, DY + 3.2, MZ + 2.6), V3(0, DY + 0.7, MZ), null, ke, 40); blit(); vignette(0.4);
    phone(t, L(8) - 0.05, 'amma', 540, 640, 1.25); finish(t);
  });
  shot('S17', LOG - 0.4, 'Laddu looks up: sad to determined; slow push, sun glints', (lt, d, t, blit, k, ke) => {
    ladSit(); klSit(); atShore(); rn(t, {}); const up = t > LOG + 0.6; lad(t, { legs: 'sit', mood: up ? 'proud' : 'tired', talk: 0, armR: [90, 60], holdR: PROPS.phone, v: 'p', look: [-1, -0.5] }); kl(t, { sit: 1, mood: up ? 'smug' : 'neutral', flip: 1 });
    shoot(ALL, V3(0.4, DY + 0.9, MZ + 2.2), V3(0.1, DY + 0.88, MZ + 1.55), V3(-0.3, DY + 0.78, MZ), null, ke, 34, { lift: 0.0 }); blit();
    if (up) { ctx.save(); ctx.globalAlpha = 0.5 * Math.sin(seg(t, LOG + 0.6, LOG + 1.6) * Math.PI); burst(300, 520, 90, t, '#FFF3B0'); ctx.restore(); } finish(t);
  }); cue(LOG + 0.6, 'sparkle', { gain: 0.5 });
  // ================= 9 · gets up: catchphrase
  shot('S18', L(9) - 0.05, 'anticipation squash then jump up, arms high, low orbit', (lt, d, t, blit, k, ke) => {
    const t0 = L(9), crouch = seg(t, t0, t0 + 0.3), jump = seg(t, t0 + 0.3, t0 + 0.8); const up = t > t0 + 0.3;
    if (up) ladStand(MZ); else ladSit(); klSit(); atShore(); rn(t, { mood: 'happy' });
    lad(t, up ? { mood: 'laugh', legs: jump < 1 ? 'jump' : 'stand', armL: [160, -20], armR: [160, -20], bob: -Math.sin(jump * Math.PI) * 40, squash: jump >= 1 && t < t0 + 1.0 ? 0.07 : 0, jig: Math.sin(t * 18) } : { legs: 'sit', mood: 'proud', squash: crouch * 0.1 });
    kl(t, { sit: 1, mood: 'shock', flip: 1, ear: t * 8 });
    const a = lerp(-0.22, 0.22, ke), P = V3(Math.sin(a) * 3.2, DY + 1.0, MZ + Math.cos(a) * 3.2); shoot(ALL, P, P, V3(0, DY + 1.1, MZ), null, 0, 40, { lift: -0.05 }); blit();
    if (t > HAU) { burst(540, 450, 230 * eob(seg(t, HAU, HAU + 0.25)), t, '#FFD60A'); bigText('हौसला फ़ुल टैंक!', 540, 450, 104, '#FF3EA5', '#FFFFFF', eob(seg(t, HAU + 0.05, HAU + 0.3)), -0.05); } finish(t);
  }); cue(L(9) + 0.3, 'boing', { gain: 0.5 }); cue(HAU, 'slam', { gain: 0.4 });
  shot('S19', HAU + 1.5, 'Rani on the shore, happy, headlamp eyes, puffs; ribbon flutter', (lt, d, t, blit, k, ke) => {
    ladStand(MZ); klSit(); atShore(); rn(t, { mood: 'happy', puff: t, ribbon: t * 2.5, bob: Math.sin(t * 14) * 3 }); lad(t, { mood: 'laugh', armR: [150, -10 + Math.sin(t * 8) * 15] }); kl(t, { sit: 1, flip: 1 });
    shoot(ALL, V3(-0.6, 1.2, 6.6), V3(0.2, 1.1, 5.8), V3(1.7, 0.7, 2.2), null, ke, 38, { lift: 0.02 }); blit(); finish(t);
  }); cue(HAU + 1.6, 'pop', { gain: 0.4 });
  // ================= 10 · Kaalu: roast back on tomorrow
  shot('S20', L(10) - 0.05, 'Kaalu to camera, smirk, low push', (lt, d, t, blit, k, ke) => {
    laddu.at(-0.4, DY, MZ); klSit(); atShore(); rn(t, {}); lad(t, { mood: 'happy', look: [0, 0] }); kl(t, { sit: 1, mood: 'smug', flip: 1 });
    shoot(ALL, V3(1.0, DY + 1.0, MZ + 3.8), V3(0.85, DY + 0.9, MZ + 3.2), V3(0.1, DY + 0.6, MZ - 0.1), null, ke, 36, { lift: -0.03 }); blit(); finish(t);
  }); cue(L(10), 'pop', { gain: 0.4 });
  // ================= 11 · next line: Bogatha
  shot('S21', L(11) - 0.05, 'Laddu walks back along the bridge reading the diary, follow shot', (lt, d, t, blit, k, ke) => {
    const z = lerp(MZ, -5.5, eio(k)); ladStand(z); kaalu.at(0.45, deckY(z - 1), z - 1); atShore(); rn(t, { mood: 'happy' });
    lad(t, { legs: 'walk', mood: 'happy', armR: [80, 70], holdR: PROPS.book, v: 'b', armL: [20 + Math.sin(t * 7) * 15, 10] }); kl(t, { run: t * 9, mood: 'neutral', talk: 0 });
    const P = V3(0.3, deckY(z + 3.4) + 1.6, z + 3.4); shoot(ALL, P, P, V3(0, DY + 1.0, z), null, 0, 40); blit(); finish(t);
  }); cue(L(11), 'whoosh', { gain: 0.3 });
  shot('S22', BOG - 0.35, 'diary page: Bogatha jharna highlighted', (lt, d, t, blit, k, ke) => {
    ladStand(-5.5); kaalu.at(0.35, deckY(-6.5), -6.5); atShore(); rn(t, {}); lad(t, { mood: 'laugh', armR: [80, 70], holdR: PROPS.book, v: 'b' }); kl(t, { sit: 1 });
    shoot(ALL, V3(0.3, 1.9, -1.8), V3(0.2, 1.8, -2.4), V3(0, deckY(-5.5) + 1.2, -5.5), null, ke, 36); blit(); vignette(0.35);
    diary(t, BOG - 0.35, 1); if (t > BOG) pillBox('बोगता झरना 💦', 1120, BOG, t, '#FFFFFF', '#22A6E0'); finish(t);
  }); cue(BOG, 'sparkle', { gain: 0.6 });
  // ================= 12 · Rani: nakko!
  shot('S23', L(12) - 0.05, 'Rani shock close, whip + shake: nakko!', (lt, d, t, blit, k, ke) => {
    ladStand(-4); kaalu.at(0.6, 0, -1.2); atShore(); const w = eo(seg(t, L(12), L(12) + 0.25)); rn(t, { mood: 'shock', bob: Math.sin(t * 30) * 3, sweat: 1, puff: t }); lad(t, { mood: 'laugh' }); kl(t, { sit: 1, mood: 'laugh' });
    shoot(ALL, V3(4.0, 1.6, 7.6), V3(3.0, 1.2, 5.8), V3(1.9, 0.75, 2.2), null, w, 38, { shake: t > NAK && t < NAK + 0.5 ? [0.03, t] : null, lift: 0.02 }); blit();
    if (t > NAK) { burst(540, 480, 220 * eob(seg(t, NAK, NAK + 0.25)), t, '#22A6E0'); bigText('नक्को! 💦', 540, 480, 120, '#FFFFFF', '#2A1745', eob(seg(t, NAK + 0.05, NAK + 0.3)), 0.06); }
    bigText('अगला एपिसोड कल सुबह 7 बजे', 540, 1700, 54, '#FFD60A', '#2A1745', eob(seg(t, L(12) + 1.6, L(12) + 1.9))); finish(t);
  }); cue(NAK, 'slam', { gain: 0.5 });

  S.forEach((s, i) => { if (i && !CUES.some((c) => Math.abs(c.t - s.at) < 0.05)) cue(s.at, 'whoosh', { gain: 0.2 }); });
  return { shots: S, cues: CUES };
}
