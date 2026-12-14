// ₹500 MEIN BHARAT, Episode 8: Bogatha Waterfall ("Telangana's Niagara"). Rani refuses to get wet (petrol ₹30, 380 -> 350);
// Chintu goes live on a wet rock, slips; Laddu catches him AND his camera; Chintu leaves without a thank-you; Amma's call;
// cliffhanger: Chintu quietly uploads a new video. Tall Tale 3D engine + series kit, cast VERSION v2.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
const nrm = (w) => String(w).replace(/[^ऀ-ॿ\w]/g, '');
const Wd = (word, line) => { const n = nrm(word); const h = T.words.find((w) => w.line === line && nrm(w.w).startsWith(n)); if (!h) throw new Error('word ' + word + ' not in line ' + line); return h.s; };
import { camera } from './core/engine.js';
import { Toon, PROPS } from './core/toon.js';
import { Critter, drawKaalu2, drawRani2 } from './core/critters2.js';
import { LOOK } from './look.js';
import { bogatha, SLIP } from './core/bogatha_world.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a.clone().lerp(b, k);
const blink = (t, off = 0) => (((t + off) % 3.3) < 0.12 ? 1 : 0);
const spk = (who, t) => { const l = T.lines.find((l) => t >= l.start - 0.02 && t <= l.end); return l && l.who === who ? 0.2 + 0.8 * Math.abs(Math.sin(t * 13)) * (0.55 + 0.45 * Math.sin(t * 5.3)) : 0; };

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cam = camera(36);
  const LK = { bloom: 0.18, aperture: 0.0010, maxblur: 0.007 };
  const W = bogatha(E);
  const shoot = (people, from, to, at, at2, k, fov = 36, opt = {}) => {
    if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
    cam.position.copy(mix(from, to, k));
    if (opt.shake) { const tt = opt.shake[1]; cam.position.x += Math.sin(tt * 53) * opt.shake[0]; cam.position.y += Math.cos(tt * 61) * opt.shake[0]; }
    const a = at2 ? mix(at, at2, k) : at; const dist = cam.position.distanceTo(a), vh = 2 * dist * Math.tan(fov * Math.PI / 360); const aim = a.clone(); aim.y -= (opt.lift ?? 0.13) * vh; cam.lookAt(aim);
    people.forEach((p) => p.face(cam)); E.render(W.scene, cam, { ...LK, focus: cam.position.distanceTo(a) });
  };
  const laddu = new Toon(LOOK.laddu, { height: 1.86 }), chintu = new Toon(LOOK.chintu, { height: 1.82 });
  const ammaCall = new Toon(LOOK.amma, { height: 1.52, res: 1 }), chintuCall = new Toon(LOOK.chintu, { height: 1.82, res: 1 });
  const rani = new Critter(drawRani2, { w: 2.3, aspect: 0.7 }), kaalu = new Critter(drawKaalu2, { w: 1.4, aspect: 0.75 });
  [laddu, chintu, rani, kaalu].forEach((p) => W.scene.add(p.group));
  const ALL = [laddu, chintu, rani, kaalu];

  // ---- timing anchors
  const PET = Wd('पेट्रोल', 0), FEK = Wd('फ़ेक', 2), AAA = Wd('आआआ', 4), DUS = Wd('दूसरा', 7), NAY = Wd('नायग्रा', 7), BYE = Wd('बाय', 8), VID = Wd('वीडियो', 12), GIL = Wd('गीला', 6);
  const money = (t) => (t > PET + 0.3 ? 350 : 380);
  const badge = (t, pulse = 0) => {
    const txt = '₹' + money(t), sc = 1 + pulse * 0.14; ctx.save(); ctx.translate(1080 - 40, 190); ctx.scale(sc, sc); ctx.font = '900 40px Inter'; const pre = 'Rajya 1/36 · Jeb '; const w = ctx.measureText(pre + txt).width + 60;
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14; ctx.fillStyle = '#FFD60A'; ctx.strokeStyle = '#2A1745'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w, -42, w, 84, 42); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#2A1745'; ctx.fillText(pre, -30 - ctx.measureText(txt).width, 3); ctx.fillStyle = '#D6142F'; ctx.fillText(txt, -30, 3); ctx.restore();
  };
  const bigText = (txt, x, y, size, fill, stroke, sc = 1, rot = 0) => { if (sc <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `900 ${size}px 'Noto Sans Devanagari', Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = stroke; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); };
  const burst = (x, y, r, t, col = '#FFD60A') => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.6); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, rr = i % 2 ? r * 0.72 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); };
  const pillBox = (txt, y, t0, t, col = '#FFD60A', bg = '#8E3FD6', size = 58) => { const s = eob(seg(t, t0, t0 + 0.25)); if (s <= 0.01) return; ctx.save(); ctx.translate(540, y); ctx.scale(s, s); ctx.font = `900 ${size}px 'Noto Sans Devanagari', Inter`; const w = ctx.measureText(txt).width + 90; ctx.fillStyle = bg; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -size * 0.97, w, size * 1.93, size * 0.97); ctx.fill(); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); };
  const vignette = (a = 0.3) => { const g = ctx.createRadialGradient(540, 900, 300, 540, 960, 1150); g.addColorStop(0, 'rgba(20,30,60,0)'); g.addColorStop(1, `rgba(20,30,60,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920); };
  const drips = (t, x, y, n = 6) => { ctx.save(); ctx.fillStyle = '#7FD3FF'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; for (let i = 0; i < n; i++) { const ph = (t * 1.4 + i * 0.37) % 1; const dx = x + (i - n / 2) * 46, dy = y + ph * 160; ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.moveTo(dx, dy - 18); ctx.quadraticCurveTo(dx + 11, dy + 4, dx, dy + 10); ctx.quadraticCurveTo(dx - 11, dy + 4, dx, dy - 18); ctx.fill(); ctx.stroke(); } ctx.restore(); };
  const finish = (t, pulse = 0) => { ctx.globalAlpha = 1; badge(t, pulse); };
  const shot = (id, at, note, fn) => add({ id, at, note, draw(lt, d, t, blit) { W.tick(t); fn(lt, d, t, blit, clamp(lt / d), eio(clamp(lt / d))); } });

  const lad = (t, o = {}) => { const walk = o.legs === 'walk' || o.legs === 'run'; laddu.set({ mood: 'happy', look: [0, 0], blink: blink(t), talk: spk('laddu', t), armL: [10, 8], armR: [10, 8],
    jig: walk ? Math.sin(t * 14) * 0.9 : Math.sin(t * 2.4) * 0.35, bob: walk ? -Math.abs(Math.sin(t * 7)) * 10 : Math.sin(t * 2.0) * 3, phase: t * 7, ...o }); };
  const ch = (t, o = {}) => { chintu.mesh.rotation.z = o.rot || 0; const walk = o.legs === 'walk' || o.legs === 'run'; chintu.set({ mood: 'smug', look: [0, 0], blink: blink(t, 0.7), talk: spk('chintu', t), armL: [10, 8], armR: [120, 30 + Math.sin(t * 3) * 8], holdR: PROPS.selfie, v: 's',
    bob: walk ? -Math.abs(Math.sin(t * 7)) * 10 : Math.sin(t * 2.2 + 1) * 3, phase: t * 7, ...o }); };
  const rn = (t, o = {}) => rani.set({ roll: 0, bob: Math.sin(t * 3) * 1.5, mood: 'neutral', talk: spk('rani', t), blink: blink(t, 1), ribbon: t, puff: -1, ...o });
  const kl = (t, o = {}) => { const tk = spk('kaalu', t); kaalu.set({ tail: t * 6, ear: t * 2.2 + (tk ? Math.sin(t * 9) : 0), jowl: tk ? Math.sin(t * 22) : Math.sin(t * 3) * 0.3, talk: tk, blink: blink(t, 2), mood: 'neutral', ...o }); };
  // home positions on the bank
  const RANI = [-1.7, 0, 1.4], KAALU = [-0.5, 0, 1.9], LAD = [0.5, 0, 0.8], CHR = [SLIP[0], SLIP[1], SLIP[2]];
  const home = () => { rani.at(...RANI); kaalu.at(...KAALU); laddu.at(...LAD); chintu.at(...CHR); };

  // phone overlay: who = 'amma' | 'chintu'
  const phone = (t, t0, who, x = 300, y = 560, big = 1, label) => {
    const T0 = who === 'amma' ? ammaCall : chintuCall;
    if (who === 'amma') T0.set({ mood: 'worried', talk: spk('amma', t), blink: blink(t), armL: [8, 6], armR: [8, 6] });
    else T0.set({ mood: 'sly', talk: spk('chintu', t), blink: blink(t, 0.4), armL: [10, 8], armR: [140, 20 + Math.sin(t * 9) * 20] });
    const s = eob(seg(t, t0, t0 + 0.25)) * big; if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.3) * 0.02); ctx.scale(s, s);
    ctx.fillStyle = '#17121F'; ctx.beginPath(); ctx.roundRect(-210, -270, 420, 540, 44); ctx.fill(); ctx.fillStyle = who === 'amma' ? '#FFE0F0' : '#D8F3FF'; ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.clip(); ctx.drawImage(T0.canvas, 70, 10, 372, 372, -188, -248, 376, 376); ctx.restore();
    ctx.fillStyle = who === 'amma' ? '#FF3EA5' : '#E8202A'; ctx.font = "900 44px 'Noto Sans Devanagari', Inter"; ctx.textAlign = 'center'; ctx.fillText(label || (who === 'amma' ? 'अम्मा 📞' : '🔴 चिंटू LIVE'), 0, 200); ctx.restore();
  };
  // upload card (cliffhanger)
  const upload = (t, t0) => { const s = eob(seg(t, t0, t0 + 0.3)); if (s <= 0.01) return; const p = clamp((t - t0) / 3.2) * 0.97; ctx.save(); ctx.translate(540, 760); ctx.scale(s, s); ctx.rotate(-0.03);
    ctx.fillStyle = '#17121F'; ctx.beginPath(); ctx.roundRect(-330, -230, 660, 460, 40); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-305, -205, 610, 410, 26); ctx.fill();
    ctx.fillStyle = '#2A1745'; ctx.font = "900 50px 'Noto Sans Devanagari', Inter"; ctx.textAlign = 'center'; ctx.fillText('नया वीडियो अपलोड...', 0, -120);
    ctx.fillStyle = '#C9C2D8'; ctx.beginPath(); ctx.roundRect(-250, -70, 500, 120, 16); ctx.fill(); ctx.fillStyle = '#2A1745'; ctx.font = '900 84px Inter'; ctx.fillText('? ? ?', 0, 18);
    ctx.fillStyle = '#E6E0F0'; ctx.beginPath(); ctx.roundRect(-250, 100, 500, 38, 19); ctx.fill(); ctx.fillStyle = '#FF3EA5'; ctx.beginPath(); ctx.roundRect(-250, 100, 500 * p, 38, 19); ctx.fill();
    ctx.fillStyle = '#2A1745'; ctx.font = '900 34px Inter'; ctx.fillText(Math.round(p * 100) + '%', 0, 180); ctx.restore(); };

  // ================= 0 · HOOK: Rani "Nakko!"
  shot('S01', 0, 'hook: Rani close in front of the roaring falls, spray, NAKKO burst', (lt, d, t, blit, k, ke) => {
    home(); rn(t, { mood: 'shock', bob: Math.sin(t * 26) * 3, sweat: 1, puff: t }); lad(t, { mood: 'laugh' }); kl(t, { sit: 1 }); ch(t, {});
    shoot(ALL, V3(-0.4, 1.0, 5.0), V3(-0.9, 1.05, 4.0), V3(-1.6, 0.75, 1.4), null, eo(k), 40, { lift: -0.05, shake: t < 0.5 ? [0.02, t] : null }); blit(); vignette(0.2);
    burst(540, 420, 260 + Math.sin(t * 10) * 10, t, '#22A6E0'); burst(540, 420, 195, -t * 0.8, '#FFD60A');
    bigText('नक्को! 💦', 540, 410, 140, '#FFFFFF', '#2A1745', t < 0.04 ? 1 : eob(seg(t, 0, 0.25)), -0.05); finish(t);
  }); cue(0.05, 'pop'); cue(0.2, 'slam', { gain: 0.4 });
  shot('S02', PET - 0.6, 'wide: the falls, Laddu pays petrol, Rani sulks; −₹30', (lt, d, t, blit, k, ke) => {
    home(); rn(t, { mood: 'drama', puff: t, lean: Math.sin(t * 3) * 1.5 }); lad(t, { mood: 'worried', armR: [60, 60], holdR: PROPS.notes, v: 'n', look: [-1, 0] }); kl(t, { sit: 1, mood: 'smug' }); ch(t, {});
    shoot(ALL, V3(1.2, 2.2, 9.5), V3(0.6, 2.6, 8.0), V3(0, 1.2, 0), V3(0, 2.5, -8), ke, 44, { lift: 0.0 }); blit();
    if (t > PET) bigText('−₹30 ⛽', 540, 520, 130, '#FF3EA5', '#FFFFFF', eob(seg(t, PET, PET + 0.25)), -0.05);
    finish(t, t > PET + 0.3 ? Math.max(0, 1 - (t - PET - 0.3) * 3) * Math.sin((t - PET) * 20) : 0);
  }); cue(PET, 'ding', { gain: 0.5 });
  // ================= 1 · Kaalu roast
  shot('S03', L(1) - 0.05, 'Kaalu to camera, low push, smirk', (lt, d, t, blit, k, ke) => {
    home(); rn(t, { mood: 'sulk' }); lad(t, {}); kl(t, { sit: 1, mood: 'smug', flip: 1 }); ch(t, {});
    shoot(ALL, V3(-0.3, 0.75, 6.2), V3(-0.4, 0.7, 5.4), V3(-0.5, 0.5, 1.9), null, ke, 36, { lift: -0.03 }); blit(); finish(t);
  }); cue(L(1), 'pop', { gain: 0.4 });
  shot('S04', L(1) + 1.6, 'reverse: Rani huffs, ribbon flutters, Kaalu grins', (lt, d, t, blit, k, ke) => {
    home(); rn(t, { mood: 'angry', puff: t, ribbon: t * 3, bob: Math.sin(t * 20) * 2 }); lad(t, { mood: 'laugh' }); kl(t, { sit: 1, mood: 'laugh', flip: 1 }); ch(t, {});
    shoot(ALL, V3(-3.6, 1.2, 4.4), V3(-3.0, 1.1, 3.8), V3(-1.2, 0.7, 1.6), null, ke, 38, { lift: 0.0 }); blit(); finish(t);
  }); cue(L(1) + 1.7, 'boing', { gain: 0.3 });
  // ================= 2 · Chintu live on the wet rock
  shot('S05', L(2) - 0.05, 'Chintu on the wet rock, selfie stick, LIVE; falls behind; orbit', (lt, d, t, blit, k, ke) => {
    home(); rn(t, {}); lad(t, {}); kl(t, { sit: 1 }); ch(t, { mood: 'laugh', armL: [120, 40 + Math.sin(t * 8) * 25] });
    const a = lerp(-0.35, 0.05, ke), P = V3(SLIP[0] + Math.sin(a) * 4.2, 1.6, SLIP[2] + Math.cos(a) * 4.2); shoot(ALL, P, P, V3(SLIP[0], SLIP[1] + 1.1, SLIP[2]), null, 0, 38); blit();
    pillBox('🔴 LIVE', 1080, L(2) + 0.2, t, '#FFFFFF', '#E8202A', 50); finish(t);
  }); cue(L(2), 'zip', { gain: 0.5 });
  shot('S06', FEK - 0.25, 'Chintu turns his camera on Laddu: phone overlay, Laddu embarrassed', (lt, d, t, blit, k, ke) => {
    home(); rn(t, {}); lad(t, { mood: 'worried', sweat: 1, look: [1, 0], armL: [40, 80] }); kl(t, { sit: 1, mood: 'smug' }); ch(t, { mood: 'laugh' });
    shoot(ALL, V3(1.5, 1.6, 4.4), V3(1.3, 1.6, 3.8), V3(0.5, 1.3, 0.8), null, ke, 34); blit();
    phone(t, FEK - 0.2, 'chintu', 770, 600, 0.95); bigText('#फ़ेकगाइडभाई', 540, 1130, 72, '#FFD60A', '#2A1745', eob(seg(t, FEK, FEK + 0.3)), -0.04); finish(t);
  }); cue(FEK, 'pop', { gain: 0.4 });
  // ================= 3 · Laddu warns
  shot('S07', L(3) - 0.05, 'Laddu close: alarmed, arm out, push-in', (lt, d, t, blit, k, ke) => {
    home(); rn(t, {}); lad(t, { mood: 'shock', armR: [100, 10], armL: [20, 10], look: [1, -0.5], squash: (1 - eo(seg(t, L(3), L(3) + 0.3))) * 0.06 }); kl(t, { sit: 0, mood: 'shock' }); ch(t, {});
    shoot(ALL, V3(0.0, 1.5, 3.6), V3(0.2, 1.5, 2.9), V3(0.5, 1.45, 0.8), null, ke, 34, { lift: 0.0 }); blit(); finish(t);
  }); cue(L(3), 'whoosh', { gain: 0.3 });
  shot('S08', L(3) + 1.7, 'low on the slippery rock: water drops, shiny stone, Chintu feet', (lt, d, t, blit, k, ke) => {
    home(); rn(t, {}); lad(t, {}); kl(t, { sit: 1 }); ch(t, { mood: 'smug', legs: 'walk', phase: t * 4 });
    shoot(ALL, V3(SLIP[0] - 2.2, 0.6, SLIP[2] + 3.6), V3(SLIP[0] - 1.8, 0.55, SLIP[2] + 3.0), V3(SLIP[0], 1.0, SLIP[2]), null, ke, 46, { lift: -0.05 }); blit();
    pillBox('फिसलन ⚠️', 560, L(3) + 1.8, t, '#2A1745', '#FFD60A', 56); finish(t);
  }); cue(L(3) + 1.8, 'ding', { gain: 0.35 });
  // ================= 4 · "relax bro, I'm a pro... AAA"
  shot('S09', L(4) - 0.05, 'Chintu poses: hand wave, swagger, slow push', (lt, d, t, blit, k, ke) => {
    home(); rn(t, {}); lad(t, { mood: 'worried' }); kl(t, { sit: 1 }); ch(t, { mood: 'smug', armL: [140, 30 + Math.sin(t * 6) * 20], lean: Math.sin(t * 3) * 4 });
    shoot(ALL, V3(SLIP[0] + 0.4, 1.55, SLIP[2] + 3.6), V3(SLIP[0] + 0.3, 1.5, SLIP[2] + 3.0), V3(SLIP[0], SLIP[1] + 1.15, SLIP[2]), null, ke, 34, { lift: 0.0 }); blit(); finish(t);
  });
  shot('S10', L(4) + 2.4, 'two-shot from the side: Laddu creeps closer, Chintu keeps posing', (lt, d, t, blit, k, ke) => {
    const z = lerp(0.8, -2.6, eio(k)), x = lerp(0.5, 1.4, eio(k)); home(); laddu.at(x, 0, z); rn(t, {}); lad(t, { legs: 'walk', mood: 'worried', armR: [60, 20] }); kl(t, { sit: 1 }); ch(t, { mood: 'laugh', lean: -6 + Math.sin(t * 3) * 4 });
    shoot(ALL, V3(x - 0.7, 1.7, z + 3.4), V3(x - 0.7, 1.7, z + 3.4), V3(2.1, 1.0, -4.6), null, 0, 44, { lift: 0.0 }); blit(); finish(t);
  });
  shot('S11', AAA - 0.15, 'the slip: anticipation wobble, feet fly, whip + shake', (lt, d, t, blit, k, ke) => {
    const s = seg(t, AAA, AAA + 0.9); home(); laddu.at(0.9, 0.2, -2.2); rn(t, { mood: 'shock' }); lad(t, { mood: 'shock', legs: 'run', armR: [120, 0], armL: [80, 0] }); kl(t, { sit: 0, mood: 'shock', ear: t * 9 });
    chintu.at(SLIP[0] - s * 0.6, SLIP[1] + Math.sin(s * Math.PI) * 0.5, SLIP[2] + s * 1.0);
    ch(t, { mood: 'shock', legs: 'jump', lean: -8, rot: eo(s) * 0.85 + Math.sin(t * 30) * 0.05 * (1 - s), armL: [160, -10 + Math.sin(t * 20) * 30], armR: [160, -20], squash: (1 - s) * 0.06, sweat: 1 });
    const w = eo(seg(t, AAA - 0.15, AAA + 0.2)); shoot(ALL, mix(V3(2.6, 1.8, 3.6), V3(1.6, 1.6, 2.4), w), V3(1.6, 1.6, 2.4), V3(1.8, 1.0, -4.0), null, 0, 44, { shake: t > AAA && t < AAA + 0.6 ? [0.05, t] : null, lift: 0.0 }); blit();
    burst(320, 1060, 200 * eob(seg(t, AAA, AAA + 0.25)), t, '#FF3EA5'); bigText('आआआ!', 320, 1060, 140, '#FFFFFF', '#2A1745', eob(seg(t, AAA + 0.05, AAA + 0.3)), 0.07); finish(t);
  }); cue(AAA - 0.1, 'whoosh', { gain: 0.5 }); cue(AAA + 0.1, 'boing', { gain: 0.5 });
  // ================= 5 · the catch
  shot('S12', L(5) - 0.05, 'Laddu catches Chintu in one arm, camera in the other; squash, burst', (lt, d, t, blit, k, ke) => {
    const c = eob(seg(t, L(5) - 0.05, L(5) + 0.35)); home(); laddu.at(1.2, 0.42, -3.4); chintu.at(2.2, 0.5, -3.4); rn(t, {}); kl(t, { sit: 0, mood: 'shock' });
    lad(t, { mood: 'proud', armL: [100, 20], armR: [150, -10], holdR: PROPS.selfie, v: 's', squash: (1 - c) * 0.1, bob: -c * 4 });
    ch(t, { mood: 'dizzy', legs: 'jump', lean: 0, rot: 0.45, armL: [150, 10], armR: [60, 20], holdR: null, v: 'x', sweat: 1 });
    shoot(ALL, V3(1.8, 1.45, 1.8), V3(1.8, 1.4, 1.0), V3(1.8, 1.1, -3.4), null, ke, 40, { lift: 0.0 }); blit();
    burst(560, 1080, 200 * c, t, '#FFD60A'); bigText('पकड़ लिया!', 560, 1080, 110, '#FF3EA5', '#FFFFFF', eob(seg(t, L(5), L(5) + 0.3)), -0.04); finish(t);
  }); cue(L(5), 'slam', { gain: 0.5 });
  shot('S13', L(5) + 1.25, 'orbit around the two on the rock, spray everywhere, drips', (lt, d, t, blit, k, ke) => {
    home(); laddu.at(1.2, 0.42, -3.4); chintu.at(2.3, 0.42, -3.4); rn(t, {}); kl(t, { sit: 0, mood: 'happy' });
    lad(t, { mood: 'laugh', armL: [60, 40], armR: [150, -10], holdR: PROPS.selfie, v: 's' }); ch(t, { mood: 'shock', lean: -8, armR: [20, 10], holdR: null, v: 'x', sweat: 1 });
    const a = lerp(0.6, 1.2, ke), P = V3(1.7 + Math.sin(a) * 5.0, 1.7, -3.5 + Math.cos(a) * 5.0); shoot(ALL, P, P, V3(1.7, 1.1, -3.5), null, 0, 38); blit(); drips(t, 540, 760); finish(t);
  });
  // ================= 6 · Kaalu: wet hero
  shot('S14', L(6) - 0.05, 'Kaalu to camera on the bank; dripping heroes behind', (lt, d, t, blit, k, ke) => {
    home(); laddu.at(1.5, 0.42, -3.4); chintu.at(2.0, 0.42, -3.7); rn(t, {}); kl(t, { sit: 1, mood: 'smug', flip: 1 });
    lad(t, { mood: 'proud', armR: [150, -10], holdR: PROPS.selfie, v: 's' }); ch(t, { mood: 'angry', holdR: null, v: 'x', sweat: 1 });
    shoot(ALL, V3(-1.0, 0.85, 6.2), V3(-0.9, 0.8, 5.4), V3(-0.4, 0.55, 1.9), null, ke, 38, { lift: -0.03 }); blit(); bigText('गीला हीरो 💧', 540, 1120, 84, '#7FD3FF', '#2A1745', eob(seg(t, GIL, GIL + 0.3)), 0.04); finish(t);
  }); cue(L(6), 'pop', { gain: 0.4 });
  // ================= 7 · place detail
  shot('S15', L(7) - 0.05, 'Laddu with Abba diary walks to the edge; the falls rise behind', (lt, d, t, blit, k, ke) => {
    home(); laddu.at(0.2, 0, -0.6); chintu.at(2.0, 0.42, -3.7); rn(t, {}); kl(t, { sit: 1 });
    lad(t, { mood: 'proud', armR: [70, 70], holdR: PROPS.book, v: 'b', look: [0, -1] }); ch(t, { mood: 'angry', holdR: PROPS.selfie, v: 's', armR: [30, 40] });
    shoot(ALL, V3(0.8, 1.1, 4.6), V3(0.6, 1.0, 3.6), V3(0.2, 1.3, -0.6), V3(0.4, 3.2, -10), ke, 40, { lift: 0.0 }); blit(); finish(t);
  }); cue(L(7), 'sparkle', { gain: 0.4 });
  shot('S16', L(7) + 2.0, 'big crane up the full waterfall', (lt, d, t, blit, k, ke) => {
    home(); laddu.at(0.2, 0, -0.6); chintu.at(2.0, 0.42, -3.7); rn(t, {}); kl(t, { sit: 1 }); lad(t, { armR: [70, 70], holdR: PROPS.book, v: 'b' }); ch(t, { mood: 'angry' });
    shoot(ALL, V3(0.4, 1.0, 6.0), V3(0.2, 6.5, 8.0), V3(0.5, 2.0, -12), V3(0.5, 5.2, -15), ke, 52, { lift: 0.0 }); blit();
    pillBox('बोगता झरना 🌊', 560, L(7) + 2.1, t, '#FFFFFF', '#22A6E0'); finish(t);
  });
  shot('S17', DUS - 0.25, 'slow orbit at the pool, sun sparkles', (lt, d, t, blit, k, ke) => {
    home(); laddu.at(0.2, 0, -0.6); chintu.at(2.0, 0.42, -3.7); rn(t, {}); kl(t, { sit: 1 }); lad(t, { armR: [70, 70], holdR: PROPS.book, v: 'b' }); ch(t, { mood: 'angry' });
    const a = lerp(-0.5, 0.5, ke), P = V3(Math.sin(a) * 9, 3.0, -6 + Math.cos(a) * 9); shoot(ALL, P, P, V3(0, 3.0, -14), null, 0, 50, { lift: 0.0 }); blit();
    pillBox('तेलंगाना का दूसरा', 520, DUS, t, '#FFD60A', '#8E3FD6'); pillBox('सबसे बड़ा झरना', 680, DUS + 0.35, t, '#FFFFFF', '#FF6B2C'); finish(t);
  }); cue(DUS, 'ding', { gain: 0.4 });
  shot('S18', NAY - 0.3, 'Laddu arms wide in front of the falls, low hero angle', (lt, d, t, blit, k, ke) => {
    home(); laddu.at(0.2, 0, -0.6); chintu.at(2.0, 0.42, -3.7); rn(t, {}); kl(t, { sit: 1 }); ch(t, { mood: 'angry' });
    lad(t, { mood: 'laugh', armL: [150, -10], armR: [150, -10], bob: -Math.sin(seg(t, NAY, NAY + 0.5) * Math.PI) * 20 });
    shoot(ALL, V3(1.4, 0.5, 3.4), V3(1.1, 0.45, 2.6), V3(0.2, 1.3, -0.6), null, ke, 44, { lift: -0.12 }); blit();
    burst(540, 470, 210 * eob(seg(t, NAY, NAY + 0.3)), t, '#22A6E0'); bigText('तेलंगाना का नायग्रा!', 540, 470, 88, '#FFFFFF', '#2A1745', eob(seg(t, NAY + 0.05, NAY + 0.3)), -0.04); finish(t);
  }); cue(NAY, 'sparkle', { gain: 0.6 });
  // ================= 8 · Chintu: "hmm ok bye"
  shot('S19', L(8) - 0.05, 'Chintu snatches camera, nose up, walks off; Laddu frozen mid-smile', (lt, d, t, blit, k, ke) => {
    const x = lerp(1.2, 3.6, eio(seg(t, BYE - 0.2, Le(8) + 0.4))); home(); laddu.at(0.2, 0, -0.6); chintu.at(x, 0, 0.0); rn(t, {}); kl(t, { sit: 1, mood: 'shock' });
    lad(t, { mood: 'happy', armR: [60, 30] }); ch(t, { mood: 'smug', legs: t > BYE - 0.2 ? 'walk' : 'stand', look: [1, -1], armR: [40, 60], lean: 4 });
    shoot(ALL, V3(1.6, 1.5, 5.2), V3(1.9, 1.5, 4.6), V3(1.4, 1.2, -0.2), null, ke, 40); blit(); finish(t);
  }); cue(BYE, 'zip', { gain: 0.4 });
  // ================= 9 · Laddu: no thank-you
  shot('S20', L(9) - 0.05, 'Laddu close: outrage, arms up, quick push + shake', (lt, d, t, blit, k, ke) => {
    home(); laddu.at(0.2, 0, -0.6); chintu.at(6, 0, 1); rn(t, { mood: 'laugh' }); kl(t, { sit: 1, mood: 'laugh' });
    lad(t, { mood: 'angry', armL: [130, 40 + Math.sin(t * 10) * 15], armR: [130, 40 - Math.sin(t * 10) * 15], squash: (1 - eo(seg(t, L(9), L(9) + 0.3))) * 0.08 });
    shoot(ALL, V3(0.2, 1.5, 3.0), V3(0.2, 1.5, 2.2), V3(0.2, 1.4, -0.6), null, eo(k), 34, { lift: 0.0, shake: t < L(9) + 0.4 ? [0.02, t] : null }); blit();
    bigText('थैंक यू?! 😤', 540, 500, 108, '#FFD60A', '#2A1745', eob(seg(t, L(9) + 0.5, L(9) + 0.8)), 0.05); finish(t);
  }); cue(L(9), 'boing', { gain: 0.4 });
  // ================= 10-11 · Amma
  shot('S21', L(10) - 0.05, 'Amma calls; Laddu on the bank, still dripping', (lt, d, t, blit, k, ke) => {
    home(); laddu.at(0.2, 0, -0.6); chintu.at(6, 0, 1); rn(t, {}); kl(t, { sit: 1 });
    lad(t, { mood: 'happy', talk: 0, armR: [90, 60], holdR: PROPS.phone, v: 'p' });
    shoot(ALL, V3(0.6, 1.5, 2.8), V3(0.5, 1.45, 2.3), V3(0.2, 1.2, -0.6), null, ke, 36); blit(); drips(t, 600, 500, 4);
    phone(t, L(10) - 0.05, 'amma', 300, 600); finish(t);
  }); cue(L(10) - 0.05, 'ding', { gain: 0.6 });
  shot('S22', L(11) - 0.05, 'Laddu laughs on the phone, Kaalu rolls eyes, Rani shivers', (lt, d, t, blit, k, ke) => {
    home(); laddu.at(0.2, 0, -0.6); chintu.at(6, 0, 1); rn(t, { mood: 'sulk', bob: Math.sin(t * 30) * 1.5 }); kl(t, { sit: 1, mood: 'smug', flip: 1 });
    lad(t, { mood: 'laugh', armR: [90, 60], holdR: PROPS.phone, v: 'p', armL: [60 + Math.sin(t * 6) * 20, 40] });
    shoot(ALL, V3(-2.2, 1.4, 4.6), V3(-1.6, 1.35, 4.0), V3(-0.6, 1.0, 0.6), null, ke, 40); blit(); finish(t);
  });
  // ================= 12 · cliffhanger: Chintu uploads
  shot('S23', L(12) - 0.05, 'Kaalu to camera, points with his nose to the far rock', (lt, d, t, blit, k, ke) => {
    home(); laddu.at(0.2, 0, -0.6); chintu.at(5.2, 0.2, -2.5); rn(t, {}); kl(t, { sit: 1, mood: 'sly', flip: 1 }); lad(t, { mood: 'happy' });
    ch(t, { mood: 'sly', legs: 'sit', armR: [70, 80], holdR: PROPS.selfie, v: 's', look: [-1, 1] });
    shoot(ALL, V3(-0.2, 0.85, 6.2), V3(-0.35, 0.8, 5.4), V3(-0.5, 0.55, 1.9), null, ke, 38, { lift: -0.03 }); blit(); finish(t);
  }); cue(L(12), 'pop', { gain: 0.4 });
  shot('S24', VID - 0.6, 'push in on Chintu sitting alone, typing; upload card, ? ? ?', (lt, d, t, blit, k, ke) => {
    home(); laddu.at(0.2, 0, -0.6); chintu.at(5.2, 0.2, -2.5); rn(t, {}); kl(t, { sit: 1 }); lad(t, {});
    ch(t, { mood: 'sly', legs: 'sit', armR: [70, 80], holdR: PROPS.selfie, v: 's', look: [-1, 1], talk: 0 });
    shoot(ALL, V3(3.2, 1.3, 1.2), V3(4.0, 1.2, -0.4), V3(5.2, 0.9, -2.5), null, ke, 36, { lift: 0.0 }); blit(); vignette(0.35);
    upload(t, VID - 0.3);
    bigText('अगला एपिसोड आज शाम 7 बजे', 540, 1700, 54, '#FFD60A', '#2A1745', eob(seg(t, Le(12) - 0.2, Le(12) + 0.1))); finish(t);
  }); cue(VID - 0.3, 'whoosh', { gain: 0.3 });

  S.forEach((s, i) => { if (i && !CUES.some((c) => Math.abs(c.t - s.at) < 0.05)) cue(s.at, 'whoosh', { gain: 0.2 }); });
  return { shots: S, cues: CUES };
}
