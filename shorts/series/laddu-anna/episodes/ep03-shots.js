// ₹500 MEIN BHARAT, Episode 2: Laad Bazaar chase (old city). Tall Tale 3D engine + series kit.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Le, T, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Toon, PROPS } from './core/toon.js';
import { Critter, drawKaalu, drawRani } from './core/critters.js';
import { tankBund } from './core/tank_world.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a.clone().lerp(b, k);
const blink = (t, off = 0) => (((t + off) % 3.1) < 0.12 ? 1 : 0);
const spk = (who, t) => { const l = T.lines.find((l) => t >= l.start - 0.02 && t <= l.end); return l && l.who === who ? 0.25 + 0.75 * Math.abs(Math.sin(t * 13)) * (0.6 + 0.4 * Math.sin(t * 5.3)) : 0; };
export const LOOK = {
  laddu: { body: '#F2C84B', pattern: 'kurta', sleeve: '#F2C84B', head: '#D49A6A', eyeWhite: true, hat: 'turban', hatCol: '#8E3FD6', extra: ['thinstache', 'blush'], legCol: '#2F6FD0', pack: '#7B3FC4', diary: true, pin: true },
  chintu: { body: '#FF3EA5', pattern: 'plain', sleeve: '#FF3EA5', head: '#E2B28C', eyeWhite: true, hat: 'cap', hatCol: '#FFFFFF', neck: 'collar', extra: ['sunglasses'], legCol: '#F4EFE4' },
  amma: { body: '#C8365F', pattern: 'plain', head: '#CF9468', eyeWhite: true, hat: 'bun', hatCol: '#2A2236', neck: 'scarf', neckCol: '#FFD60A', extra: ['bindi', 'blush'], legCol: '#C8365F' },
};

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cam = camera(36);
  const LK = { bloom: 0.2, aperture: 0.0012, maxblur: 0.008 };
  const SQ = tankBund(E); SQ.sun.key.target.position.set(7, 0, 2);
  const shoot = (people, from, to, at, at2, k, fov = 36, opt = {}, look = LK) => {
    if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
    cam.position.copy(mix(from, to, k)); const a = at2 ? mix(at, at2, k) : at; const dist = cam.position.distanceTo(a), vh = 2 * dist * Math.tan(fov * Math.PI / 360); const aim = a.clone(); aim.y -= (opt.lift ?? 0.13) * vh; cam.lookAt(aim);
    people.forEach((p) => p.face(cam)); E.render(SQ.scene, cam, { ...look, focus: cam.position.distanceTo(a) });
  };
  const laddu = new Toon(LOOK.laddu, { height: 1.78 }), chintu = new Toon(LOOK.chintu, { height: 1.82 });
  const ammaCall = new Toon(LOOK.amma, { height: 1.52, res: 1 });
  const rani = new Critter(drawRani, { w: 1.9, aspect: 700 / 1024 }), kaalu = new Critter(drawKaalu, { w: 1.1, aspect: 0.75 });
  [laddu, chintu, rani, kaalu].forEach((p) => SQ.scene.add(p.group));
  const ALL = [laddu, chintu, rani, kaalu];
  const hide = (...a) => a.forEach((p) => (p.group.visible = false)), show = (...a) => a.forEach((p) => (p.group.visible = true));

  const badge = (t, pulse = 0) => {
    const txt = BAD(t), sc = 1 + pulse * 0.12; ctx.save(); ctx.translate(1080 - 40, 190); ctx.scale(sc, sc); ctx.font = '900 38px Inter'; const w = ctx.measureText('Rajya 1/36 · Jeb ' + txt).width + 56;
    ctx.fillStyle = '#8E3FD6'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w, -40, w, 80, 40); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText('Rajya 1/36 · Jeb ', -28 - ctx.measureText(txt).width, 3); ctx.fillStyle = '#FFD60A'; ctx.fillText(txt, -28, 3); ctx.restore();
  };
  const bigText = (txt, x, y, size, fill, stroke, sc = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `900 ${size}px 'Noto Sans Devanagari', Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = stroke; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); };
  const burst = (x, y, r, t, col = '#FFD60A') => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.6); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, rr = i % 2 ? r * 0.72 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); };
  const pillBox = (txt, y, t0, t, col = '#FFD60A') => { const s = eob(seg(t, t0, t0 + 0.25)); ctx.save(); ctx.translate(540, y); ctx.scale(s, s); ctx.font = "900 60px 'Noto Sans Devanagari'"; const w = ctx.measureText(txt).width + 90; ctx.fillStyle = '#8E3FD6'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -56, w, 112, 56); ctx.fill(); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); };
  const speedLines = (k, col = 'rgba(255,255,255,0.8)') => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 14; i++) { const y = 380 + i * 82, x = ((i * 317 + k * 2600) % 1500) - 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 180, y); ctx.stroke(); } ctx.restore(); };
  const finish = (t, pulse = 0) => { ctx.globalAlpha = 1; if (t > 0.35) badge(t, pulse); };
  const shot = (id, at, note, fn) => add({ id, at, note, draw(lt, d, t, blit) { fn(lt, d, t, blit, clamp(lt / d), eio(clamp(lt / d))); } });

  const BAD = (t) => (t > L(9) + 1.1 ? '₹510' : '₹470');
  const COINT = L(8) + 2.25, FLIP = L(8) + 1.7;
  // crowd extras
  const XL = [
    { body: '#3DDC84', pattern: 'plain', head: '#C98A5E', eyeWhite: true, hat: 'cap', hatCol: '#22D3EE', legCol: '#3A3A55', extra: ['blush'] },
    { body: '#22D3EE', pattern: 'plain', head: '#E2B28C', eyeWhite: true, hat: 'bun', hatCol: '#2A2236', neck: 'scarf', neckCol: '#FF3EA5', extra: ['bindi'], legCol: '#8E3FD6' },
    { body: '#FF8A1E', pattern: 'plain', head: '#B97B52', eyeWhite: true, legCol: '#2F6FD0', extra: ['thinstache'] },
  ];
  const crowd = XL.map((l, i) => new Toon(l, { height: [1.7, 1.55, 1.75][i], res: 1 })); crowd.forEach((c) => SQ.scene.add(c.group));
  const CPOS = [[4.7, 0, 6.2], [8.6, 0, 6.8], [11.4, 0, 6.0]];
  const crowdAt = (t, o = {}) => crowd.forEach((c, i) => { c.at(...CPOS[i]); c.set({ mood: o.mood || 'happy', talk: 0, blink: blink(t, i), armL: o.arms ? [140, 10] : [10, 8], armR: o.arms ? [150, 10] : [10, 8], look: [0, 0], ...(o.s || {}) }); c.group.visible = true; });
  const noCrowd = () => crowd.forEach((c) => (c.group.visible = false));
  // cups (3D tumblers) and coins
  const cups = [0, 1, 2].map((i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.12, 0.3, 16), new THREE.MeshStandardMaterial({ color: ['#FF3EA5', '#22D3EE', '#FFD60A'][i], roughness: 0.35, metalness: 0.2 })); m.castShadow = true; SQ.scene.add(m); return m; });
  const coins = [0, 1, 2, 3, 4, 5].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.03, 18), new THREE.MeshStandardMaterial({ color: '#FFD60A', emissive: '#FFB400', emissiveIntensity: 0.35, metalness: 0.5, roughness: 0.3 })); m.castShadow = true; SQ.scene.add(m); return m; });
  const DROP = Wd('अरे', 4);
  const cupsAt = (t) => {
    if (t > L(10) - 0.3) { cups.forEach((m) => (m.visible = false)); return; }
    const lx = 7.0, ly = 1.9, lz = 4.2;
    cups.forEach((m, i) => {
      if (t < L(3) + 0.9) { m.visible = t > L(3) - 0.2; m.position.set(lx - 0.6 + i * 0.6, 0.18, lz + 0.9); m.rotation.set(0, 0, 0); return; }
      m.visible = true;
      if (t < DROP) { const a = (t - L(3)) * 4.2 + i * 2.094, k = Math.min(1, (DROP - t) < 0.5 ? 0.7 + 0.3 * ((DROP - t) / 0.5) : 1); m.position.set(lx + Math.cos(a) * 0.75 * k, ly + 0.5 + Math.sin(a) * 0.55 + (i === 1 ? 0.2 : 0), lz); m.rotation.z = a; }
      else { const dt = t - DROP, px = lx + (i - 1) * 0.9 + (i === 2 ? 0.4 : 0), py0 = ly + 0.5, vx = (i - 1) * 1.4 + 0.5; let y = py0 - 4.9 * dt * dt; const fall = Math.sqrt(py0 / 4.9) * 0.97; if (dt > fall) { const b = dt - fall; y = 0.15 + Math.max(0, 1.1 * b * 1.5 * (1 - b * 1.3)) * (b < 0.75 ? 1 : 0); } m.position.set(px + vx * Math.min(dt, fall + 0.4) * 0.35, Math.max(0.15, y), lz + (i - 1) * 0.15); m.rotation.set(dt * 3 * (i + 1), 0, dt > fall ? 1.57 : dt * 5); }
    });
  };
  const coinsAt = (t) => coins.forEach((m, i) => {
    const t0 = COINT + i * 0.11, d = t - t0; if (d < 0) { m.visible = false; return; } m.visible = true;
    const sx = CPOS[i % 3][0], sz = CPOS[i % 3][2] - 0.4, ex = 10.6 + (i % 3 - 1) * 0.12, ez = 4.2 + (i % 2) * 0.1, ey = 0.12 + Math.floor(i / 2) * 0.035, k = clamp(d / 0.65);
    m.position.set(lerp(sx, ex, k), k < 1 ? lerp(1.3, ey, k) + Math.sin(k * Math.PI) * 1.4 : ey, lerp(sz, ez, k)); m.rotation.set(k < 1 ? d * 14 : 0, 0, 0);
  });
  const tn = (t) => { cupsAt(t); coinsAt(t); };
  const lad = (t, o = {}) => laddu.set({ mood: 'happy', look: [0, 0], blink: blink(t), talk: spk('laddu', t), armL: [10, 8], armR: [10, 8], ...o });
  const rn = (t, o = {}) => rani.set({ roll: 0, mood: 'neutral', talk: spk('rani', t), blink: blink(t, 1), ...o });
  const kl = (t, o = {}) => kaalu.set({ flip: 0, tail: t * 16, tongue: 0, talk: spk('kaalu', t), blink: blink(t, 2), ...o });
  const base = (t, o = {}) => { show(laddu, rani, kaalu); hide(chintu); kaalu.mat.color.set('#FFFFFF'); tn(t); noCrowd(); laddu.group.rotation.set(0, 0, 0); rani.group.rotation.z = 0; kaalu.pivot.rotation.z = 0; const p = o.pos || {}; laddu.at(...(p.laddu || [7.0, 0.05, 4.2])); rani.at(...(p.rani || [4.0, 0, 3.4])); kaalu.at(...(p.kaalu || [8.9, 0.05, 4.5])); };
  const chintuAt = (t, x, o = {}) => { show(chintu); chintu.at(x, 0, 3.8); chintu.set({ mood: 'smug', talk: spk('chintu', t), armR: [95, 80], holdR: PROPS.selfie, armL: [100, -30], blink: blink(t, 0.5), ...o }); };
  const R = (t) => (t > L(5) ? { sweat: 1, mood: 'drama' } : {});
  const drop = (t) => (t > DROP);

  // ---- 0 · HOOK
  shot('S01', 0, 'hook: Laddu close', (lt, d, t, blit, k, ke) => {
    base(t); lad(t, { mood: 'angry', armR: [150, 20] }); kl(t, { sit: 1, item: false, mood: 'neutral' }); rn(t);
    shoot(ALL, V3(6.0, 1.5, 9.6), V3(6.6, 1.6, 8.8), V3(7.0, 1.2, 4.2), null, ke, 36, { lift: -0.02 }); blit(); speedLines(t * 0.5, 'rgba(255,255,255,0.5)');
    ctx.save(); burst(540, 400, 250 + Math.sin(t * 14) * 10, t, '#FF3EA5'); burst(540, 400, 195, -t * 0.8, '#FFD60A'); ctx.restore();
    bigText('व्यूज़ की जंग!', 540, 400, 140, '#FFFFFF', '#2A1745', eob(seg(t, 0.05, 0.3)), -0.04); finish(t);
  }); cue(0.1, 'pop'); cue(0.45, 'zip', { gain: 0.5 });
  shot('S02', 2.3, 'wide reveal Tank Bund + Buddha', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t); lad(t, { mood: 'worried' }); kl(t, { sit: 1, item: false });
    shoot(ALL, V3(0, 3.2, 10), V3(5, 3.6, 10.5), V3(8, 3.4, 0), V3(12, 4.2, -20), ke, 46, { lift: 0 }); blit(); pillBox('टैंक बंड · हुसैन सागर', 520, 2.5, t); finish(t);
  }); cue(2.3, 'whoosh', { gain: 0.6 });
  // ---- 1 · Rani
  shot('S03', L(1) - 0.05, 'Rani complains', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t); rn(t, { mood: 'drama', sweat: 1 }); lad(t, { mood: 'worried', look: [-1, 0] });
    shoot(ALL, V3(5.2, 1.1, 8.0), V3(4.8, 1.1, 7.4), V3(4.0, 0.95, 3.4), null, ke, 38, { lift: 0.04 }); blit(); finish(t);
  }); cue(L(1), 'boing', { gain: 0.5 });
  shot('S04', L(1) + 2.4, 'wide side tracking', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t, { mood: 'happy' }); rn(t, { mood: 'drama' }); lad(t, { mood: 'worried', look: [-1, 0] }); kl(t, { sit: 1, item: false });
    shoot(ALL, V3(1, 2.2, 10), V3(5, 2.4, 10.5), V3(5, 0.9, 3), null, ke, 42); blit(); finish(t);
  });
  // ---- 2 · Chintu
  shot('S05', L(2) - 0.05, 'Chintu arrives', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t); chintuAt(t, lerp(13.8, 12.2, ke)); chintu.set({ legs: 'walk', phase: t * 7, mood: 'smug', talk: spk('chintu', t), armR: [95, 80], holdR: PROPS.selfie, armL: [100, -30], blink: blink(t, 0.5) }); lad(t, { mood: 'worried', look: [1, 0] });
    shoot(ALL, V3(14.6, 1.2, 7.6), V3(13.6, 1.35, 6.8), V3(13.0, 1.4, 3.8), null, ke, 34); blit(); finish(t);
  }); cue(L(2), 'whoosh', { gain: 0.5 });
  shot('S06', L(2) + 1.9, 'Laddu reacts', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t); chintuAt(t, 12.2); lad(t, { mood: 'angry', look: [1, 0], armR: [150, 10] });
    shoot(ALL, V3(5.4, 1.4, 6.0), V3(6.4, 1.5, 5.4), V3(7.0, 1.4, 4.2), null, ke, 34); blit(); finish(t);
  });
  // ---- 3 · show
  shot('S07', L(3) - 0.05, 'Laddu starts the show', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t); chintuAt(t, 12.2); lad(t, { mood: 'happy', armL: [150, 10], armR: [150, 10] }); kl(t, { sit: 1, item: false });
    shoot(ALL, V3(5.0, 1.0, 9.5), V3(6.4, 1.3, 8.6), V3(7.2, 1.3, 4.2), null, ke, 38); blit(); finish(t);
  }); cue(L(3), 'pop', { gain: 0.6 });
  shot('S08', L(3) + 1.8, 'cups in the air', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t, { mood: 'laugh', arms: false }); lad(t, { mood: 'laugh', armL: [150, 10], armR: [150, 10] });
    shoot(ALL, V3(6.8, 0.6, 7.0), V3(7.0, 0.9, 6.3), V3(7.0, 2.2, 4.2), null, ke, 40, { lift: 0 }); blit(); finish(t);
  }); cue(L(3) + 1.8, 'sparkle', { gain: 0.4 });
  // ---- 4 · oops
  shot('S09', L(4) - 0.05, 'cups drop', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t, { mood: 'shock' }); lad(t, { mood: 'shock', sweat: 1, armL: [150, 10], armR: [150, 10] });
    shoot(ALL, V3(6.4, 1.8, 6.6), V3(6.9, 1.5, 5.8), V3(7.0, 1.4, 4.2), null, ke, 36); blit();
    if (t > DROP) { burst(540, 560, 230 * eob(seg(t, DROP, DROP + 0.25)), t, '#FFD60A'); bigText('धड़ाम!', 540, 560, 160, '#FF3EA5', '#FFFFFF', eob(seg(t, DROP + 0.02, DROP + 0.28)), 0.06); } finish(t);
  }); cue(DROP + 0.45, 'slam', { gain: 0.8 }); cue(DROP + 0.6, 'plop', { gain: 0.5 });
  // ---- 5 · Rani splashed
  shot('S10', L(5) - 0.05, 'tea on Rani', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t, { mood: 'laugh' }); rn(t, { mood: 'drama', sweat: 1, bell: lt < 0.8 ? lt : 0 }); lad(t, { mood: 'worried' });
    shoot(ALL, V3(5.0, 1.2, 8.2), V3(4.6, 1.2, 7.6), V3(4.0, 0.95, 3.4), null, ke, 40, { lift: 0.04 }); blit(); bigText('छपाक!', 360, 520, 150, '#22D3EE', '#FFFFFF', eob(seg(t, L(5), L(5) + 0.3)), -0.08); finish(t);
  }); cue(L(5), 'boing', { gain: 0.6 });
  // ---- 6 · Chintu laughs
  shot('S11', L(6) - 0.05, 'Chintu: zero views', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t); hide(rani); chintuAt(t, 12.2, { mood: 'laugh' });
    shoot(ALL, V3(13.2, 1.55, 6.4), V3(12.8, 1.6, 5.6), V3(12.2, 1.4, 3.8), null, ke, 32); blit(); if (t > L(6) + 1.2) pillBox('0 व्यूज़ 😬', 560, L(6) + 1.2, t, '#FFFFFF'); finish(t);
  }); cue(L(6) + 1.2, 'stamp', { gain: 0.6 });
  // ---- 7 · Laddu sad
  shot('S12', L(7) - 0.05, 'Laddu sad', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t, { mood: 'neutral' }); lad(t, { mood: 'sad', armL: [4, 4], armR: [4, 4] }); kl(t, { sit: 1, item: false, mood: 'neutral' }); hide(rani);
    shoot(ALL, V3(6.0, 1.4, 7.6), V3(6.6, 1.45, 6.8), V3(7.0, 1.3, 4.2), null, ke, 32); blit(); finish(t);
  });
  // ---- 8 · Kaalu: "let me show you"
  shot('S13', L(8) - 0.05, 'Kaalu roasts', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t); hide(rani); lad(t, { mood: 'sad' }); kl(t, { sit: 1, item: false, mood: 'neutral', flip: 1, talk: spk('kaalu', t) });
    shoot(ALL, V3(9.6, 0.7, 7.4), V3(9.2, 0.75, 6.4), V3(8.9, 0.6, 4.5), null, ke, 34, { lift: 0 }); blit(); finish(t);
  }); cue(L(8), 'boing', { gain: 0.5 });
  shot('S14', FLIP - 0.25, 'Kaalu flips, crowd cheers', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t, { mood: 'laugh', arms: t > FLIP + 0.6 }); hide(rani); lad(t, { mood: 'shock', look: [1, 0] });
    const s = clamp((t - FLIP) / 0.9), up = 4 * s * (1 - s) * 1.7; kaalu.at(8.9 + s * 0.4, 0.05 + up, 4.5); kl(t, { run: 0, sit: 0, item: false, flip: 1, mood: 'happy', tongue: 1, talk: 0 }); kaalu.pivot.rotation.z = -2 * Math.PI * s;
    shoot(ALL, V3(6.2, 1.2, 9.2), V3(9.0, 1.6, 8.6), V3(8.6, 1.0, 4.5), null, ke, 40); blit(); finish(t);
  }); cue(FLIP, 'zip', { gain: 0.6 }); cue(FLIP + 0.9, 'slam', { gain: 0.4 });
  shot('S15', L(9) - 0.1, 'coins fly into the plate', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t, { mood: 'laugh', arms: true }); hide(rani); lad(t, { mood: 'laugh', talk: spk('laddu', t), armL: [140, 10], armR: [140, 10] }); kl(t, { sit: 1, item: false, mood: 'happy', flip: 1, tongue: 1, talk: 0 }); kaalu.at(10.0, 0.05, 4.4);
    shoot(ALL, V3(11.2, 1.4, 7.4), V3(10.8, 1.1, 6.6), V3(10.3, 0.5, 4.3), null, ke, 36, { lift: 0.02 }); blit(); finish(t);
  }); for (let i = 0; i < 6; i++) cue(COINT + i * 0.11 + 0.65, 'ding', { gain: 0.25 });
  shot('S16', L(9) + 1.1, '+40 and 510', (lt, d, t, blit, k, ke) => {
    base(t); crowdAt(t, { mood: 'laugh' }); hide(rani); lad(t, { mood: 'laugh', talk: spk('laddu', t), armR: [60, 80], holdR: PROPS.notes }); kl(t, { sit: 1, item: false, mood: 'happy', flip: 1, tongue: 1, talk: 0 });
    shoot(ALL, V3(5.8, 1.45, 7.6), V3(6.4, 1.5, 6.8), V3(7.0, 1.3, 4.2), null, ke, 33); blit();
    const s = eob(seg(t, L(9) + 1.15, L(9) + 1.45)); bigText('+₹40', 760, 470, 150, '#3DDC84', '#FFFFFF', s, 0.05); if (t > L(9) + 2.6) bigText('₹510', 540, 640, 200, '#FFD60A', '#2A1745', eob(seg(t, L(9) + 2.6, L(9) + 2.9)), -0.03); finish(t, t > L(9) + 1.1 && t < L(9) + 1.9 ? 1 : 0);
  }); cue(L(9) + 1.15, 'ding', { gain: 0.8 }); cue(L(9) + 2.6, 'ding', { gain: 0.6 });
  // ---- 10 · Buddha
  shot('S17', L(10) - 0.05, 'push toward Buddha statue', (lt, d, t, blit, k, ke) => {
    base(t, { pos: { laddu: [4.6, 0.0, 5.6], kaalu: [6.0, 0, 5.9] } }); hide(rani); lad(t, { mood: 'happy', look: [0, 1], talk: spk('laddu', t), legs: 'stand' }); kl(t, { sit: 1, item: false, mood: 'happy', flip: 1 });
    shoot(ALL, V3(3.0, 1.7, 9.5), V3(8.0, 2.8, 2.0), V3(8, 4.0, -10), V3(14, 6.2, -28), ke, 40, { lift: 0 }); blit(); pillBox('एक ही पत्थर की मूर्ति', 520, L(10) + 0.9, t); finish(t);
  }); cue(L(10), 'whoosh', { gain: 0.5 });
  shot('S18', L(10) + 3.4, 'Laddu wise', (lt, d, t, blit, k, ke) => {
    base(t, { pos: { laddu: [4.6, 0.0, 5.6], kaalu: [6.0, 0, 5.9] } }); hide(rani); lad(t, { mood: 'happy', look: [0, 1], talk: spk('laddu', t) }); kl(t, { sit: 1, item: false, mood: 'happy', flip: 1 });
    shoot(ALL, V3(3.6, 1.5, 8.4), V3(4.4, 1.55, 7.6), V3(4.6, 1.4, 5.6), null, ke, 32); blit(); finish(t);
  });
  shot('S19', L(10) + 5.3, 'Laddu and Kaalu watch the lake', (lt, d, t, blit, k, ke) => {
    base(t, { pos: { laddu: [4.6, 0.0, 5.6], kaalu: [6.0, 0, 5.9] } }); hide(rani); lad(t, { mood: 'proud', look: [0, 1], talk: spk('laddu', t) }); kl(t, { sit: 1, item: false, mood: 'happy', flip: 0 });
    shoot(ALL, V3(5.3, 1.2, 10.5), V3(5.6, 1.4, 11.5), V3(5.3, 1.3, 5.7), V3(10, 5, -20), ke, 44, { lift: 0 }); blit(); finish(t);
  });
  // ---- 11 · Amma
  shot('S20', L(11) - 0.05, 'Amma call', (lt, d, t, blit, k, ke) => {
    base(t, { pos: { laddu: [4.6, 0.0, 5.6], kaalu: [6.0, 0, 5.9] } }); hide(rani); lad(t, { mood: 'happy', talk: 0, armR: [90, 60], holdR: PROPS.phone }); kl(t, { sit: 1, item: false, mood: 'happy', flip: 1 });
    shoot(ALL, V3(4.4, 1.3, 9.2), V3(5.0, 1.4, 8.6), V3(4.6, 1.2, 5.6), null, ke, 36); blit();
    ammaCall.set({ mood: 'worried', talk: spk('amma', t), blink: blink(t), armL: [8, 6], armR: [8, 6] }); const s = eob(seg(t, L(11), L(11) + 0.25)); ctx.save(); ctx.translate(300, 480); ctx.scale(s, s);
    ctx.fillStyle = '#17121F'; ctx.beginPath(); ctx.roundRect(-210, -270, 420, 540, 44); ctx.fill(); ctx.fillStyle = '#FFE0F0'; ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.clip(); ctx.drawImage(ammaCall.canvas, 70, 10, 372, 372, -188, -248, 376, 376); ctx.restore();
    ctx.fillStyle = '#FF3EA5'; ctx.font = "900 44px 'Noto Sans Devanagari'"; ctx.textAlign = 'center'; ctx.fillText('अम्मा 📞', 0, 200); ctx.restore(); finish(t);
  }); cue(L(11), 'ding', { gain: 0.6 });
  shot('S21', L(12) - 0.05, 'Laddu answers', (lt, d, t, blit, k, ke) => {
    base(t, { pos: { laddu: [4.6, 0.0, 5.6], kaalu: [6.0, 0, 5.9] } }); hide(rani); lad(t, { mood: 'laugh', talk: spk('laddu', t), armR: [90, 60], holdR: PROPS.phone }); kl(t, { sit: 1, item: false, mood: 'happy', flip: 1, tongue: 1 });
    shoot(ALL, V3(3.8, 1.45, 8.0), V3(4.6, 1.5, 7.3), V3(4.7, 1.3, 5.6), null, ke, 33); blit(); finish(t);
  });
  // ---- 13 · cliffhanger: Rani's wheel
  shot('S22', L(13) - 0.05, 'Rani: loose wheel', (lt, d, t, blit, k, ke) => {
    base(t, { pos: { laddu: [4.6, 0.0, 5.6], kaalu: [6.0, 0, 5.9], rani: [2.6, 0, 5.4] } }); rn(t, { mood: 'shock', sweat: 1, talk: spk('rani', t), bob: Math.sin(t * 22) * 3 }); lad(t, { mood: 'worried', look: [-1, 0] }); kl(t, { sit: 1, item: false, flip: 1, mood: 'neutral' });
    shoot(ALL, V3(3.6, 0.9, 9.4), V3(3.0, 0.95, 8.6), V3(2.6, 0.7, 5.4), null, ke, 38, { lift: 0.04 }); blit();
    if (t > L(13) + 3.0) bigText('ठक ठक ठक', 540, 560, 130, '#FF5A5F', '#FFFFFF', 1 + 0.08 * Math.sin(t * 24), -0.04); finish(t);
  }); cue(L(13) + 3.1, 'boing', { gain: 0.5 }); cue(L(13) + 3.5, 'boing', { gain: 0.5 }); cue(L(13) + 3.9, 'boing', { gain: 0.5 });
  shot('S23', L(13) + 3.4, 'Kaalu end card', (lt, d, t, blit, k, ke) => {
    base(t, { pos: { kaalu: [6.0, 0, 6.4] } }); hide(rani, laddu); kl(t, { sit: 1, item: false, mood: 'neutral', flip: 1, talk: spk('kaalu', t) });
    shoot(ALL, V3(6.4, 0.75, 9.4), V3(6.2, 0.7, 8.6), V3(6.0, 0.55, 6.4), null, ke, 34, { lift: 0 }); blit();
    bigText('अगला एपिसोड कल 7 बजे', 540, 1660, 58, '#FFD60A', '#2A1745', eob(seg(t, L(13) + 3.7, L(13) + 4.0))); finish(t);
  });

  S.forEach((s, i) => { if (i && !CUES.some((c) => Math.abs(c.t - s.at) < 0.05)) cue(s.at, 'whoosh', { gain: 0.3 }); });
  return { shots: S, cues: CUES };
}
