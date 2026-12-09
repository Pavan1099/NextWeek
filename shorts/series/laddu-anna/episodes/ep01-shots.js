// ₹500 MEIN BHARAT, Episode 1 "Pehla Kadam": Lal Darwaza, Hyderabad. Shot list (Tall Tale 3D engine + series kit).
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import { camera } from './core/engine.js';
import { Toon, PROPS } from './core/toon.js';
import { Critter, drawKaalu, drawRani } from './core/critters.js';
import { lalDarwazaSquare } from './core/laddu_world.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a.clone().lerp(b, k);
const blink = (t, off = 0) => (((t + off) % 3.1) < 0.12 ? 1 : 0);
const spk = (who, t) => { const l = T.lines.find((l) => t >= l.start - 0.02 && t <= l.end); return l && l.who === who ? 0.25 + 0.75 * Math.abs(Math.sin(t * 13)) * (0.6 + 0.4 * Math.sin(t * 5.3)) : 0; };

// ── the cast: identical in every episode (see shorts/series/laddu-anna/CAST.md) ──
export const LOOK = {
  laddu: { body: '#F2C84B', pattern: 'kurta', sleeve: '#F2C84B', head: '#D49A6A', eyeWhite: true, hat: 'turban', hatCol: '#8E3FD6', extra: ['thinstache', 'blush'], legCol: '#2F6FD0', pack: '#7B3FC4', diary: true, pin: true },
  chintu: { body: '#FF3EA5', pattern: 'plain', sleeve: '#FF3EA5', head: '#E2B28C', eyeWhite: true, hat: 'cap', hatCol: '#FFFFFF', neck: 'collar', extra: ['sunglasses'], legCol: '#F4EFE4' },
  amma: { body: '#C8365F', pattern: 'plain', head: '#CF9468', eyeWhite: true, hat: 'bun', hatCol: '#2A2236', neck: 'scarf', neckCol: '#FFD60A', extra: ['bindi', 'blush'], legCol: '#C8365F' },
};

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cam = camera(36);
  const LK = { bloom: 0.2, aperture: 0.0012, maxblur: 0.008 };
  const shoot = (people, from, to, at, at2, k, fov = 36, opt = {}, look = LK) => {
    if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
    cam.position.copy(mix(from, to, k)); const a = at2 ? mix(at, at2, k) : at; const dist = cam.position.distanceTo(a), vh = 2 * dist * Math.tan(fov * Math.PI / 360); const aim = a.clone(); aim.y -= (opt.lift ?? 0.13) * vh; cam.lookAt(aim);
    people.forEach((p) => p.face(cam)); E.render(SQ.scene, cam, { ...look, focus: cam.position.distanceTo(a) });
  };
  const SQ = lalDarwazaSquare(E); SQ.sun.key.target.position.set(-1, 0, -1);
  const laddu = new Toon(LOOK.laddu, { height: 1.78 }), chintu = new Toon(LOOK.chintu, { height: 1.82 }), amma = new Toon(LOOK.amma, { height: 1.52 });
  const rani = new Critter(drawRani, { w: 1.9, aspect: 700 / 1024 }), kaalu = new Critter(drawKaalu, { w: 1.1, aspect: 0.75 });
  const ammaCall = new Toon(LOOK.amma, { height: 1.52, res: 1 });
  [laddu, chintu, amma, rani, kaalu].forEach((p) => SQ.scene.add(p.group));
  const ALL = [laddu, chintu, amma, rani, kaalu];
  amma.at(-1.6, 0.28, -3.1); kaalu.group.visible = false; kaalu.mat.color.set('#6b5a8c');
  const hide = (...a) => a.forEach((p) => (p.group.visible = false)), show = (...a) => a.forEach((p) => (p.group.visible = true));

  // ── 2D overlays ──
  const BADGE = 'Rajya 1/36 · Jeb ₹500';
  const badge = (t, pulse = 0) => {
    const sc = 1 + pulse * 0.12; ctx.save(); ctx.translate(1080 - 40, 190); ctx.scale(sc, sc); ctx.font = '900 38px Inter'; const w = ctx.measureText(BADGE).width + 56;
    ctx.fillStyle = '#8E3FD6'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w, -40, w, 80, 40); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText('Rajya 1/36 · Jeb ', -28 - ctx.measureText('₹500').width, 3); ctx.fillStyle = '#FFD60A'; ctx.fillText('₹500', -28, 3); ctx.restore();
  };
  const bigText = (txt, x, y, size, fill, stroke, sc = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `900 ${size}px 'Noto Sans Devanagari', Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = stroke; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); };
  const burst = (x, y, r, t, col = '#FFD60A') => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.6); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, rr = i % 2 ? r * 0.72 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); };
  const finish = (t, pulse = 0) => { ctx.globalAlpha = 1; if (t > 0.35) badge(t, pulse); };
  const speedLines = (k, col = 'rgba(255,255,255,0.8)') => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 14; i++) { const y = 380 + i * 82, x = ((i * 317 + k * 2600) % 1500) - 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 180, y); ctx.stroke(); } ctx.restore(); };

  const BASE = V3(0.4, 1.62, 4.6), TGT = V3(0, 1.3, -1);
  const shot = (id, at, note, fn) => add({ id, at, note, draw(lt, d, t, blit) { fn(lt, d, t, blit, clamp(lt / d), eio(clamp(lt / d))); } });
  const idle = (p, t, a = 0.02) => { p.group.position.y = Math.abs(Math.sin(t * 6)) * a * 0; };
  const lad = (t, o = {}) => laddu.set({ mood: 'happy', look: [0, 0], blink: blink(t), talk: spk('laddu', t), armL: [10, 8], armR: [10, 8], ...o });
  const rn = (t, o = {}) => rani.set({ roll: 0, mood: 'neutral', talk: spk('rani', t), blink: blink(t, 1), ...o });
  const defaults = () => { show(laddu, rani); hide(chintu, kaalu); show(amma); laddu.at(0.7, 0, -0.6); rani.at(-0.8, 0, -0.3); chintu.at(3.0, 0, 0.4); amma.at(-1.6, 0.28, -3.1); kaalu.mat.color.set('#6b5a8c'); };

  // 1 · HOOK: low-angle close-up, arms up, "₹500 में भारत?!"
  shot('S01', 0, 'hook close-up', (lt, d, t, blit, k, ke) => {
    defaults(); hide(rani); lad(t, { mood: 'laugh', armL: [150, 20], armR: [150, 20], bob: Math.sin(t * 9) * 6 });
    shoot(ALL, V3(0.9, 1.0, 2.5), V3(0.8, 1.2, 2.05), V3(0.7, 1.32, -0.6), null, ke, 34, { lift: -0.1 }); blit();
    ctx.save(); burst(540, 400, 300 + Math.sin(t * 14) * 12, t, '#FF3EA5'); burst(540, 400, 240, -t * 0.8, '#FFD60A'); ctx.restore();
    bigText('₹500 में', 540, 330, 130, '#FFFFFF', '#2A1745', eob(seg(t, 0.05, 0.3))); bigText('भारत?!', 540, 480, 160, '#2A1745', '#FFFFFF', eob(seg(t, 0.2, 0.5)), -0.04); finish(t);
  }); cue(0.1, 'pop'); cue(0.3, 'sparkle', { gain: 0.6 });
  // 2 · reveal: pull back and up to the red gate + temple + stall
  shot('S02', 2.4, 'wide reveal of Lal Darwaza and the stall', (lt, d, t, blit, k, ke) => {
    defaults(); hide(rani); lad(t, { armL: [30, 10], armR: [130, 20] });
    shoot(ALL, V3(0.7, 1.2, 1.2), V3(3.2, 4.2, 9.0), V3(0.7, 1.3, -0.6), V3(0, 4.4, -13), ke, 40); blit(); finish(t, t > 3.0 && t < 3.8 ? 1 : 0);
  }); cue(2.4, 'whoosh', { gain: 0.6 });
  // 3 · Rani complains
  shot('S03', 5.5, 'Rani close-up', (lt, d, t, blit, k, ke) => {
    defaults(); lad(t, { mood: 'worried', armL: [10, 8], armR: [40, -30] }); rn(t, { mood: 'drama', sweat: 1, bell: lt < 0.7 ? lt : 0, bob: Math.sin(t * 20) * 2 }); rani.at(-0.3, 0, 0.6);
    shoot(ALL, V3(0.4, 0.95, 3.4), V3(0.3, 0.9, 2.8), V3(0.1, 0.65, 0.6), null, ke, 36, { lift: 0.05 }); blit(); finish(t);
  }); cue(5.6, 'boing', { gain: 0.6 });
  // 4 · Laddu pats Rani
  shot('S04', 7.8, 'Laddu pats Rani', (lt, d, t, blit, k, ke) => {
    defaults(); lad(t, { mood: 'smug', armR: [40, 60], blink: blink(t) }); rn(t, { mood: 'sulk', talk: 0 }); rani.at(-0.6, 0, 0.1); laddu.at(0.45, 0, 0.1);
    shoot(ALL, V3(1.6, 1.4, 3.6), V3(0.4, 1.3, 3.0), V3(-0.1, 0.95, 0), null, ke, 36); blit(); finish(t);
  });
  // 5 · Chintu strolls in, selfie phone, low angle
  shot('S05', 10.1, 'Chintu arrives', (lt, d, t, blit, k, ke) => {
    defaults(); show(chintu); chintu.at(lerp(3.4, 1.9, ke), 0, 0.4); chintu.set({ mood: 'smug', talk: spk('chintu', t), legs: 'walk', phase: t * 7, armR: [95, 80], holdR: PROPS.selfie, armL: [10, 10], blink: blink(t, 0.5) });
    lad(t, { mood: 'worried', look: [1, 0] }); rn(t, { mood: 'sulk', talk: 0 });
    shoot(ALL, V3(3.2, 0.7, 3.4), V3(2.4, 1.0, 2.6), V3(1.9, 1.35, 0.4), null, ke, 36); blit(); finish(t);
  }); cue(10.1, 'whoosh', { gain: 0.5 });
  // 6 · Chintu close-up ("इंडिया घूमेगा?")
  shot('S06', 12.6, 'Chintu close-up', (lt, d, t, blit, k, ke) => {
    defaults(); show(chintu); chintu.at(1.9, 0, 0.4); chintu.set({ mood: 'smug', talk: spk('chintu', t), armR: [95, 80], holdR: PROPS.selfie, armL: [20, 10], blink: blink(t, 0.5) }); hide(laddu, rani);
    shoot(ALL, V3(2.4, 1.55, 2.5), V3(2.1, 1.6, 1.95), V3(1.9, 1.35, 0.4), null, ke, 34); blit(); finish(t);
  });
  // 7 · Laddu worried
  shot('S07', 15.0, 'Laddu worried', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu, rani); lad(t, { mood: 'shock', talk: 0, sweat: 1, look: [1, 0] });
    shoot(ALL, V3(-0.2, 1.4, 2.6), V3(0.3, 1.5, 2.0), V3(0.7, 1.3, -0.6), null, ke, 34); blit(); finish(t);
  }); cue(15.0, 'boing', { gain: 0.4 });
  // 8 · Laddu hero: catchphrase
  shot('S08', 17.4, 'Laddu hero shot', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu); lad(t, { mood: 'happy', armR: [150, 10], armL: [10, 8], bob: Math.sin(t * 10) * 4 }); rn(t, { mood: 'drama', talk: 0 }); rani.at(-0.9, 0, -0.2);
    shoot(ALL, V3(-0.6, 0.6, 3.0), V3(-0.2, 1.2, 2.4), V3(0.7, 1.25, -0.6), null, ke, 36); blit();
    if (t > 18.6) bigText('हौसला फुल टैंक!', 540, 420, 100, '#FFD60A', '#2A1745', eob(seg(t, 18.6, 18.9)), -0.03); finish(t);
  }); cue(18.8, 'sparkle', { gain: 0.6 });
  // 9 · laugh two-shot
  shot('S09', 19.5, 'Laddu laughs with Rani', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu); lad(t, { mood: 'laugh', talk: 0, armL: [60, 40], armR: [60, 40] }); rn(t, { mood: 'neutral', talk: 0, bob: Math.sin(t * 16) * 3 });
    shoot(ALL, V3(0.3, 1.0, 4.0), V3(-0.4, 1.1, 3.4), V3(0.0, 1.0, -0.3), null, ke, 36); blit(); finish(t);
  });
  // 10 · Chintu smug "बेट? डन!"
  shot('S10', 21.2, 'Chintu smug', (lt, d, t, blit, k, ke) => {
    defaults(); show(chintu); hide(laddu, rani); chintu.at(1.9, 0, 0.4); chintu.set({ mood: 'smug', talk: spk('chintu', t), armR: [95, 80], holdR: PROPS.selfie, armL: [100, -30], blink: blink(t) });
    shoot(ALL, V3(2.9, 1.7, 2.3), V3(2.5, 1.55, 2.0), V3(1.9, 1.4, 0.4), null, ke, 32); blit(); finish(t);
  }); cue(21.3, 'pop');
  // 11 · Amma gives ₹500
  shot('S11', 23.0, 'Amma gives five hundred', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu, rani, laddu); amma.at(-1.6, 0.28, -3.1); amma.set({ mood: 'happy', talk: spk('amma', t), armR: [70, 40], holdR: PROPS.notes, armL: [20, 10], blink: blink(t) });
    shoot(ALL, V3(-0.9, 1.5, 0.4), V3(-1.2, 1.5, -0.2), V3(-1.6, 1.3, -3.1), null, ke, 34); blit();
    const s = eob(seg(t, 23.5, 23.8)); burst(800, 330, 200 * s, t, '#8E3FD6'); bigText('₹500', 800, 330, 120, '#FFD60A', '#2A1745', s, 0.05); finish(t, t > 23.5 && t < 24.4 ? 1 : 0);
  }); cue(23.5, 'ding', { gain: 0.8 });
  // 12 · dabba handover two-shot
  shot('S12', 24.8, 'Amma hands over the dabba', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu, rani); amma.at(-1.3, 0, -2.2); laddu.at(0.1, 0, -1.0); amma.set({ mood: 'happy', talk: spk('amma', t), armR: [50, 70], holdR: PROPS.dabba, blink: blink(t) }); lad(t, { mood: 'happy', talk: 0, armL: [60, 70] });
    shoot(ALL, V3(-0.6, 1.4, 1.9), V3(-0.5, 1.4, 1.5), V3(-0.6, 1.3, -1.6), null, ke, 38); blit(); finish(t);
  }); cue(25.5, 'plop', { gain: 0.6 });
  // 13 · Rani oil complaint
  shot('S13', 26.6, 'Rani close-up 2', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu); rn(t, { mood: 'sulk', sweat: 1, bell: lt < 0.6 ? lt : 0 }); rani.at(-0.5, 0, 0.7); lad(t, { mood: 'worried', talk: 0, look: [-1, 0] }); laddu.at(0.8, 0, 0.2);
    shoot(ALL, V3(1.0, 0.95, 3.4), V3(0.6, 0.9, 2.8), V3(0.15, 0.65, 0.7), null, ke, 36, { lift: 0.05 }); blit(); finish(t);
  }); cue(26.65, 'boing', { gain: 0.5 });
  // 14 · Laddu rolls eyes at Rani; a black tail pokes out of the bench (hint)
  shot('S14', 28.2, 'foreshadow: black tail behind the bench', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu); show(kaalu); kaalu.set({ flip: 1, tail: t * 14, tongue: 0, sit: 1 }); kaalu.at(2.75, 0, -1.6); kaalu.mat.color.set('#6b5a8c');
    lad(t, { mood: 'smug', talk: 0, armL: [30, 80], armR: [60, 40] }); rn(t, { mood: 'sulk', talk: 0 });
    shoot(ALL, V3(0.4, 1.1, 4.4), V3(1.1, 1.2, 3.8), V3(0.9, 0.9, -0.7), null, ke, 38); blit(); finish(t);
  }); 
  // 15 · diary
  shot('S15', 29.96, 'Abba diary close-up', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu, rani, kaalu); lad(t, { mood: 'happy', armR: [60, 110], holdR: PROPS.book('', 1) });
    shoot(ALL, V3(0.2, 1.3, 2.2), V3(0.5, 1.35, 1.8), V3(0.7, 1.25, -0.6), null, ke, 34); blit();
    if (t > 31.0) { const s = eob(seg(t, 31.0, 31.25)); ctx.save(); ctx.translate(540, 470); ctx.scale(s, s); ctx.rotate(-0.08); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#8E3FD6'; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-300, -70, 600, 140, 28); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8E3FD6'; ctx.font = "900 78px 'Noto Sans Devanagari'"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('✔ तेलंगाना', 0, 6); ctx.restore(); } finish(t);
  }); cue(31.0, 'stamp', { gain: 0.7 });
  // 16 · emotional: Amma and Laddu
  shot('S16', 31.7, 'Amma smiles, Laddu looks up', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu, rani); amma.at(-1.0, 0, -1.2); laddu.at(0.1, 0, -0.8); amma.set({ mood: 'proud', talk: 0, armL: [30, 30], blink: blink(t) }); lad(t, { mood: 'happy', talk: spk('laddu', t), look: [-0.5, -0.3] });
    shoot(ALL, V3(-0.4, 1.3, 2.4), V3(-0.4, 1.3, 2.0), V3(-0.45, 1.25, -1.0), null, ke, 36); blit(); finish(t);
  });
  // 17 · crane up the red gate
  shot('S17', 33.5, 'crane up the red gate', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu, rani); lad(t, { mood: 'happy', armR: [120, 20] });
    shoot(ALL, V3(0.6, 0.8, 3.0), V3(1.8, 6.0, 4.0), V3(0.5, 1.0, -0.6), V3(0, 7.0, -13), ke, 42); blit(); finish(t);
  }); cue(33.5, 'whoosh', { gain: 0.6 });
  // 18 · temple wide with garlands (Bonalu)
  shot('S18', 36.4, 'gate and temple wide', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu, rani); laddu.at(1.0, 0, -0.5); lad(t, { mood: 'laugh', talk: spk('laddu', t), armR: [140, 20], armL: [140, 20] });
    shoot(ALL, V3(-5.5, 4.6, 9.5), V3(3.0, 4.6, 9.5), V3(0, 8.0, -14), null, ke, 44, { lift: 0 }); blit();
    const s = eob(seg(t, 36.7, 37.0)); ctx.save(); ctx.translate(540, 470); ctx.scale(s, s); ctx.fillStyle = '#8E3FD6'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-380, -56, 760, 112, 56); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFD60A'; ctx.font = "900 62px 'Noto Sans Devanagari'"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('लाल दरवाज़ा, हैदराबाद', 0, 4); ctx.restore(); finish(t);
  });
  // 19 · Laddu mounts Rani, orbit, "सफ़र शुरू"
  shot('S19', 39.2, 'Laddu on Rani, journey begins', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu); const x = lerp(-0.4, 0.6, ke); rani.at(x, 0, 0); rn(t, { mood: 'happy', roll: t * 5, talk: 0, bob: Math.sin(t * 14) * 2 }); laddu.at(x - 0.05, 0.26, 0.05);
    lad(t, { mood: 'happy', legs: 'sit', armL: [70, 40], armR: [70, 40], talk: spk('laddu', t) });
    shoot(ALL, V3(-2.0, 0.7, 3.0), V3(1.6, 1.2, 3.6), V3(x, 0.9, 0), null, ke, 38); blit(); finish(t, t > 39.2 && t < 40.0 ? 1 : 0);
  }); cue(39.2, 'whoosh', { gain: 0.5 });
  // 20 · Amma calls (video-call window + Laddu riding)
  shot('S20', 42.1, 'Amma video call', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu); const x = lerp(0.2, 1.0, ke); rani.at(x, 0, 0); rn(t, { mood: 'happy', roll: t * 5, talk: 0, bob: Math.sin(t * 14) * 2 }); laddu.at(x - 0.05, 0.26, 0.05); lad(t, { mood: 'happy', legs: 'sit', armL: [70, 40], armR: [70, 40], talk: 0 });
    shoot(ALL, V3(-0.8, 1.0, 3.6), V3(0.2, 1.2, 3.2), V3(x, 1.0, 0), null, ke, 38); blit();
    // phone-call window top-left: Amma's face
    ammaCall.set({ mood: 'worried', talk: spk('amma', t), blink: blink(t), armL: [8, 6], armR: [8, 6] }); const s = eob(seg(t, 42.1, 42.35)); ctx.save(); ctx.translate(300, 420); ctx.scale(s, s);
    ctx.fillStyle = '#17121F'; ctx.beginPath(); ctx.roundRect(-210, -270, 420, 540, 44); ctx.fill(); ctx.fillStyle = '#FFE0F0'; ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.clip(); ctx.drawImage(ammaCall.canvas, 70, 10, 372, 372, -188, -248, 376, 376); ctx.restore();
    ctx.fillStyle = '#FF3EA5'; ctx.font = "900 44px 'Noto Sans Devanagari'"; ctx.textAlign = 'center'; ctx.fillText('अम्मा 📞', 0, 200); ctx.restore(); finish(t);
  }); cue(42.1, 'ding', { gain: 0.6 });
  // 21 · Laddu opens the dabba while riding
  shot('S21', 43.8, 'Laddu opens the dabba', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu); const x = lerp(0.6, 0.0, ke); rani.at(x, 0, 0); rn(t, { mood: 'happy', roll: t * 5, talk: 0, bob: Math.sin(t * 14) * 2 }); laddu.at(x - 0.05, 0.26, 0.05);
    lad(t, { mood: 'happy', legs: 'sit', armL: [60, 50], armR: [120, 30], holdR: PROPS.dabba, talk: spk('laddu', t) });
    shoot(ALL, V3(1.5, 1.0, 3.0), V3(0.6, 1.2, 2.4), V3(x, 1.1, 0), null, ke, 36); blit(); finish(t);
  });
  // 22 · the black blur snatches it
  shot('S22', 46.2, 'black blur steals the dabba', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu); rani.at(0.0, 0, 0); rn(t, { mood: 'happy', roll: 0, talk: 0 }); laddu.at(-0.05, 0.26, 0.05); const gone = lt > 0.5;
    lad(t, { mood: gone ? 'shock' : 'happy', legs: 'sit', armL: [60, 50], armR: [120, 30], holdR: gone ? null : PROPS.dabba, talk: 0 });
    show(kaalu); const kx = lerp(2.6, -2.6, eio(clamp((lt - 0.2) / 0.75))); kaalu.at(kx, 0, 0.5); kaalu.set({ flip: 1, run: t * 26, tail: t * 20, item: gone, tongue: 0 }); kaalu.mat.color.set('#4a3c66');
    shoot(ALL, V3(0.4, 0.8, 4.2), V3(0.0, 0.9, 3.8), V3(0, 0.8, 0.2), null, ke, 44); blit(); if (lt > 0.2 && lt < 1.0) speedLines(lt); finish(t);
  }); cue(46.3, 'whoosh', { gain: 0.9 }); cue(46.8, 'zip');
  // 23 · dust + frozen Laddu + end card
  shot('S23', 48.0, 'Laddu shocked, empty hands, end card', (lt, d, t, blit, k, ke) => {
    defaults(); hide(chintu, rani, kaalu); lad(t, { mood: 'shock', talk: spk('laddu', t), armL: [100, 30], armR: [100, 30], sweat: 1 }); laddu.at(0.7, 0, -0.6);
    shoot(ALL, V3(0.9, 1.1, 2.2), V3(0.8, 1.35, 1.75), V3(0.7, 1.35, -0.6), null, ke, 34); blit();
    const s = eob(seg(t, 48.4, 48.7)); bigText('कौन ले गया डब्बा?!', 540, 480, 110, '#FFFFFF', '#2A1745', s, -0.03); if (t > 49.6) bigText('अगला एपिसोड कल 7 बजे', 540, 1660, 60, '#FFD60A', '#2A1745', eob(seg(t, 49.6, 49.9))); finish(t);
  }); cue(48.0, 'boing', { gain: 0.7 });

  // sound on every cut (soft) + cues for sparkle etc.
  S.forEach((s, i) => { if (i && !CUES.some((c) => Math.abs(c.t - s.at) < 0.05)) cue(s.at, 'whoosh', { gain: 0.3 }); });
  return { shots: S, cues: CUES };
}
