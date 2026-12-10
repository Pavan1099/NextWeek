// ₹500 MEIN BHARAT, Episode 2: Laad Bazaar chase (old city). Tall Tale 3D engine + series kit.
import * as THREE from 'three';
import { ctx, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import { camera } from './core/engine.js';
import { Toon, PROPS } from './core/toon.js';
import { Critter, drawKaalu, drawRani } from './core/critters.js';
import { laadBazaar } from './core/laad_world.js';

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
  const SQ = laadBazaar(E); SQ.sun.key.target.position.set(4, 0, -2);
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

  const T0 = 19.935, TC = L(6);                 // brake line / crash start
  const cx = (t) => -9 + 0.72 * Math.min(t, 19.9);
  let money = '₹500';
  const BAD = (t) => (t > L(7) + 2.3 ? '₹470' : '₹500');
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

  // rings: rest on the stall until the crash, then fly and settle on the ground
  const rr = (i, s) => { const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
  const ringBase = SQ.rings.map((m) => m.position.clone());
  const ringsAt = (t) => SQ.rings.forEach((m, i) => {
    const b = ringBase[i], dt = Math.max(0, t - TC - 0.15); m.rotation.set(Math.PI / 2, 0, 0);
    if (dt <= 0) { m.position.copy(b); return; }
    const vx = -2.5 + rr(i, 1) * 7, vy = 3 + rr(i, 2) * 4.5, vz = 1 + rr(i, 3) * 4; let y = b.y + vy * dt - 4.9 * dt * dt, d2 = dt;
    if (y < 0.05 - 0.0) { const tl = (vy + Math.sqrt(vy * vy + 19.6 * (b.y - 0.05))) / 9.8; d2 = Math.min(dt, tl); y = Math.max(0.05 - 0.0, b.y + vy * d2 - 4.9 * d2 * d2); m.rotation.set(Math.PI / 2, 0, dt < tl ? dt * 5 : tl * 5); }
    else m.rotation.set(dt * 7, dt * 5, 0);
    m.position.set(b.x + vx * d2 * 0.55, y, b.z + vz * d2 * 0.4);
  });
  const lad = (t, o = {}) => laddu.set({ mood: 'happy', look: [0, 0], blink: blink(t), talk: spk('laddu', t), armL: [10, 8], armR: [10, 8], ...o });
  const rn = (t, o = {}) => rani.set({ roll: 0, mood: 'neutral', talk: spk('rani', t), blink: blink(t, 1), ...o });
  const kl = (t, o = {}) => kaalu.set({ flip: 0, tail: t * 16, tongue: 0, talk: spk('kaalu', t), blink: blink(t, 2), ...o });
  const base = (t) => { show(laddu, rani, kaalu); hide(chintu); kaalu.mat.color.set('#FFFFFF'); ringsAt(t); };
  // chase poses: Laddu rides Rani, Kaalu sprints ahead with the dabba
  const chasing = (t, o = {}) => {
    const x = cx(t); rani.at(x, 0, 0); rn(t, { mood: 'drama', roll: t * 6, talk: spk('rani', t), bob: Math.sin(t * 14) * 2, sweat: 1, ...(o.rani || {}) });
    laddu.at(x - 0.05, 0.26, 0.05); lad(t, { mood: 'worried', legs: 'sit', armL: [70, 40], armR: [70, 40], ...(o.laddu || {}) });
    const kx = x + 2.3 + Math.sin(t * 1.3) * 0.3; kaalu.at(kx, 0, -0.5); kl(t, { run: t * 24, item: true, ...(o.kaalu || {}) }); return x;
  };
  const after = (t, o = {}) => {         // post-crash tableau, all around x = 6
    rani.at(5.2, 0, 0.0); rn(t, { mood: 'drama', talk: spk('rani', t), bob: 0, ...(o.rani || {}) }); rani.group.rotation.z = -0.18;
    laddu.at(6.5, 0, 0.2); lad(t, { mood: 'worried', ...(o.laddu || {}) });
    kaalu.at(7.9, 0, 0.1); kl(t, { sit: 1, item: false, ...(o.kaalu || {}) });
  };
  const upright = () => { rani.group.rotation.z = 0; };

  // 1 · HOOK: low angle, Laddu chasing, "रुक चोर!"
  shot('S01', 0, 'hook chase', (lt, d, t, blit, k, ke) => {
    base(t); upright(); const x = chasing(t, { laddu: { mood: 'angry', armR: [150, 20], talk: spk('laddu', t) } });
    shoot(ALL, V3(x - 0.3, 0.9, 6.8), V3(x + 0.9, 1.0, 6.2), V3(x + 0.8, 0.9, 0), null, ke, 46, { lift: 0 }); blit(); speedLines(t * 0.9);
    ctx.save(); burst(540, 520, 280 + Math.sin(t * 14) * 12, t, '#FF3EA5'); burst(540, 520, 220, -t * 0.8, '#FFD60A'); ctx.restore();
    bigText('रुक चोर!', 540, 520, 170, '#FFFFFF', '#2A1745', eob(seg(t, 0.05, 0.3)), -0.04); finish(t);
  }); cue(0.1, 'pop'); cue(0.45, 'zip', { gain: 0.5 });
  // 2 · Rani close-up
  shot('S02', L(1) - 0.1, 'Rani complains', (lt, d, t, blit, k, ke) => {
    base(t); upright(); const x = chasing(t, { rani: { mood: 'drama', sweat: 1 } });
    shoot(ALL, V3(x - 0.6, 1.0, 3.2), V3(x + 0.1, 1.0, 2.7), V3(x, 0.95, 0.1), null, ke, 38, { lift: 0.02 }); blit(); finish(t);
  }); cue(L(1), 'boing', { gain: 0.5 });
  // 3 · wide side tracking
  shot('S03', L(1) + 1.9, 'wide tracking', (lt, d, t, blit, k, ke) => {
    base(t); upright(); const x = chasing(t);
    shoot(ALL, V3(x + 1, 2.2, 7.5), V3(x + 3, 2.4, 7.5), V3(x + 1.2, 0.9, 0), null, ke, 40); blit(); speedLines(t * 0.7, 'rgba(255,255,255,0.45)'); finish(t);
  });
  // 4 · Kaalu to camera
  shot('S04', L(2) - 0.05, 'Kaalu roasts to camera', (lt, d, t, blit, k, ke) => {
    base(t); upright(); const x = chasing(t);
    shoot(ALL, V3(x + 2.0, 0.7, 3.0), V3(x + 2.4, 0.7, 2.5), V3(x + 2.3, 0.55, 0), null, ke, 34, { lift: 0 }); blit(); finish(t);
  });
  // 5 · Kaalu dashes, Laddu far behind (tracking from front-left)
  shot('S05', L(2) + 2.4, 'Kaalu ahead, Laddu far behind', (lt, d, t, blit, k, ke) => {
    base(t); upright(); const x = chasing(t);
    shoot(ALL, V3(x + 6, 1.3, 6), V3(x + 5, 1.3, 5.5), V3(x + 1.2, 0.9, 0), null, ke, 42); blit(); finish(t);
  }); cue(L(2) + 2.4, 'whoosh', { gain: 0.4 });
  // 6 · reveal of Laad Bazaar arch + Charminar
  shot('S06', L(3) - 0.05, 'wide reveal: Laad Bazaar arch', (lt, d, t, blit, k, ke) => {
    base(t); upright(); const x = chasing(t, { laddu: { mood: 'happy' } });
    shoot(ALL, V3(x - 3, 1.4, 7), V3(x - 1, 3.4, 10), V3(x + 1, 1.8, 0), V3(x + 8, 4, -8), ke, 44, { lift: 0 }); blit();
    pillBox('लाड बाज़ार · चारमीनार के पास', 520, L(3) + 0.7, t); finish(t);
  }); cue(L(3), 'whoosh', { gain: 0.6 });
  // 7 · Laddu close-up pointing at the bangles
  shot('S07', L(3) + 2.9, 'Laddu close-up', (lt, d, t, blit, k, ke) => {
    base(t); upright(); const x = chasing(t, { laddu: { mood: 'laugh', armR: [130, 20], talk: spk('laddu', t) } });
    shoot(ALL, V3(x - 0.5, 1.3, 2.6), V3(x + 0.4, 1.45, 2.1), V3(x, 1.2, 0), null, ke, 34); blit();
    if (t > L(3) + 3.7) pillBox('लाख की चूड़ियाँ', 560, L(3) + 3.7, t, '#FFFFFF'); finish(t);
  });
  // 8 · Rani sees the stall (close-up, stall behind)
  shot('S08', L(4) - 0.05, 'Rani: stall ahead!', (lt, d, t, blit, k, ke) => {
    base(t); upright(); const x = chasing(t, { rani: { mood: 'shock', sweat: 1 } });
    shoot(ALL, V3(x + 0.9, 1.0, 3.2), V3(x + 0.4, 1.0, 2.7), V3(x, 0.95, 0), null, ke, 38, { lift: 0.02 }); blit(); finish(t);
  }); cue(L(4), 'boing', { gain: 0.5 });
  // 9 · front view of the approaching chase, stall in foreground
  shot('S09', L(4) + 1.7, 'approach, stall in view', (lt, d, t, blit, k, ke) => {
    base(t); upright(); const x = chasing(t, { rani: { mood: 'shock' } });
    shoot(ALL, V3(8.4, 1.5, 5.5), V3(8.0, 1.3, 5.0), V3(x + 1.2, 0.9, 0), null, ke, 44); blit(); speedLines(t, 'rgba(255,255,255,0.5)'); finish(t);
  });
  // 10 · "ब्रेक नहीं है मामू!"
  shot('S10', L(5) - 0.02, 'no brakes', (lt, d, t, blit, k, ke) => {
    base(t); upright(); const x = chasing(t, { laddu: { mood: 'shock', sweat: 1, armL: [150, 10], armR: [150, 10] } });
    shoot(ALL, V3(x + 1.8, 1.3, 2.4), V3(x + 1.0, 1.35, 1.9), V3(x, 1.2, 0), null, ke, 34); blit(); finish(t);
  }); cue(L(5) + 0.3, 'zip');
  // 11 · CRASH
  shot('S11', L(6) - 0.05, 'crash into the bangle stall', (lt, d, t, blit, k, ke) => {
    base(t); const dt = Math.max(0, t - TC);
    const x = 5.0; rani.at(x + Math.min(dt, 0.25) * 1.0, 0, 0); rn(t, { mood: 'shock', roll: dt < 0.25 ? t * 6 : 0, sweat: 1, talk: 0 }); rani.group.rotation.z = -0.2 * eo(clamp(dt / 0.3));
    laddu.at(x + 0.3 + dt * 2.0, 0.26 + Math.max(0, 1.6 * dt - 2.5 * dt * dt) * 0.8, 0.15); lad(t, { mood: 'shock', legs: dt > 0.1 ? undefined : 'sit', armL: [150, 10], armR: [150, 10], talk: 0 });
    kaalu.at(x + 3.4, 0, -0.3); kl(t, { run: dt < 0.3 ? t * 24 : 0, item: true, sit: dt > 0.3 ? 1 : 0, flip: 1, mood: 'neutral', talk: 0 });
    shoot(ALL, V3(3.5, 1.8, 9), V3(5.5, 2.0, 8.5), V3(6.0, 1.1, -0.5), null, ke, 44); blit();
    if (dt > 0) { burst(540, 560, 240 * eob(seg(dt, 0, 0.25)), t, '#FFD60A'); bigText('धड़ाम!', 540, 560, 170, '#FF3EA5', '#FFFFFF', eob(seg(dt, 0.02, 0.28)), 0.06); } finish(t);
  }); cue(TC, 'boing', { gain: 1.0 }); cue(TC + 0.1, 'slam'); cue(TC + 0.5, 'plop', { gain: 0.6 });
  // 12 · Rani with bent wheel
  shot('S12', L(6) + 1.65, 'bent wheel', (lt, d, t, blit, k, ke) => {
    base(t); after(t, { rani: { mood: 'drama', sweat: 1, bell: lt < 0.8 ? lt : 0 }, laddu: { mood: 'worried', look: [-1, 0] } });
    shoot(ALL, V3(5.9, 0.7, 3.2), V3(5.5, 0.75, 2.6), V3(5.2, 0.7, 0), null, ke, 36, { lift: 0.04 }); blit(); finish(t);
  }); cue(L(6) + 1.7, 'boing', { gain: 0.5 });
  // 13 · Laddu counts money
  shot('S13', L(7) - 0.05, 'Laddu counts notes', (lt, d, t, blit, k, ke) => {
    base(t); after(t, { laddu: { mood: 'worried', armR: [60, 80], holdR: PROPS.notes, talk: spk('laddu', t) } });
    shoot(ALL, V3(6.0, 1.4, 2.5), V3(6.4, 1.45, 2.1), V3(6.5, 1.3, 0.2), null, ke, 34); blit();
    if (t > L(7) + 0.5) { const s = eob(seg(t, L(7) + 0.5, L(7) + 0.8)); bigText('-₹30', 360, 470, 150, '#FF5A5F', '#FFFFFF', s, -0.06); } finish(t);
  }); cue(L(7) + 0.5, 'plop', { gain: 0.6 });
  // 14 · wallet moment: badge zoom ₹470
  shot('S14', L(7) + 2.3, 'money left 470', (lt, d, t, blit, k, ke) => {
    base(t); after(t, { laddu: { mood: 'sad', armR: [60, 80], holdR: PROPS.notes, talk: spk('laddu', t) } });
    shoot(ALL, V3(7.4, 1.3, 3.2), V3(6.8, 1.35, 2.6), V3(6.5, 1.25, 0.2), null, ke, 36); blit();
    const s = eob(seg(t, L(7) + 2.35, L(7) + 2.65)); bigText('₹470', 540, 520, 220, '#FFD60A', '#2A1745', s, -0.03); finish(t, t > L(7) + 2.3 && t < L(7) + 3.1 ? 1 : 0);
  }); cue(L(7) + 2.35, 'ding', { gain: 0.8 });
  // 15 · two-shot: Laddu offers the biryani
  shot('S15', L(8) - 0.05, 'Laddu offers biryani', (lt, d, t, blit, k, ke) => {
    base(t); after(t, { laddu: { mood: 'happy', armR: [60, 90], holdR: PROPS.dabba, talk: spk('laddu', t) }, kaalu: { sit: 1, item: false, flip: 1, mood: 'neutral' } });
    shoot(ALL, V3(6.5, 1.1, 4.0), V3(7.0, 1.0, 3.2), V3(7.2, 0.95, 0.1), null, ke, 38); blit(); finish(t);
  }); cue(L(8) + 0.6, 'sparkle', { gain: 0.5 });
  // 16 · Laddu smiles close
  shot('S16', L(8) + 1.8, 'Laddu kind', (lt, d, t, blit, k, ke) => {
    base(t); after(t, { laddu: { mood: 'laugh', talk: spk('laddu', t), armR: [60, 90], holdR: PROPS.dabba } }); hide(rani);
    shoot(ALL, V3(6.0, 1.4, 2.3), V3(6.5, 1.5, 1.9), V3(6.5, 1.35, 0.2), null, ke, 32); blit(); finish(t);
  });
  // 17 · Kaalu eats (close, to camera)
  shot('S17', L(9) - 0.05, 'Kaalu eats and agrees', (lt, d, t, blit, k, ke) => {
    base(t); after(t, { kaalu: { sit: 1, item: false, flip: 1, mood: 'happy', talk: spk('kaalu', t), tongue: 1 } }); hide(rani);
    shoot(ALL, V3(8.4, 0.7, 2.7), V3(8.2, 0.75, 2.2), V3(7.9, 0.55, 0.1), null, ke, 34, { lift: 0 }); blit(); finish(t);
  });
  // 18 · all three move on together
  shot('S18', L(9) + 2.4, 'friends walk on', (lt, d, t, blit, k, ke) => {
    base(t); const x = lerp(7.0, 9.4, ke); upright(); rani.at(x - 1.6, 0, 0); rn(t, { mood: 'happy', roll: t * 3, talk: 0 }); laddu.at(x, 0, 0.2); lad(t, { mood: 'happy', legs: 'walk', phase: t * 7, talk: 0, armL: [30, 20], armR: [40, 20] }); kaalu.at(x + 1.5, 0, 0.1); kl(t, { run: t * 10, item: false, talk: 0, mood: 'happy' });
    shoot(ALL, V3(x - 2.5, 1.4, 6.6), V3(x + 1.5, 1.6, 6.4), V3(x, 0.9, 0), null, ke, 42); blit(); finish(t);
  }); cue(L(9) + 2.4, 'sparkle', { gain: 0.4 });
  // 19 · Amma's call
  shot('S19', L(10) - 0.05, 'Amma video call', (lt, d, t, blit, k, ke) => {
    base(t); upright(); const x = 9.4; rani.at(x - 1.6, 0, 0); rn(t, { mood: 'happy', talk: 0 }); laddu.at(x, 0, 0.2); lad(t, { mood: 'happy', talk: 0, armR: [90, 60], holdR: PROPS.phone }); kaalu.at(x + 1.5, 0, 0.1); kl(t, { sit: 1, item: false, talk: 0, mood: 'happy' });
    shoot(ALL, V3(x - 0.5, 1.3, 3.8), V3(x + 0.2, 1.4, 3.2), V3(x, 1.2, 0.2), null, ke, 36); blit();
    ammaCall.set({ mood: 'worried', talk: spk('amma', t), blink: blink(t), armL: [8, 6], armR: [8, 6] }); const s = eob(seg(t, L(10), L(10) + 0.25)); ctx.save(); ctx.translate(300, 480); ctx.scale(s, s);
    ctx.fillStyle = '#17121F'; ctx.beginPath(); ctx.roundRect(-210, -270, 420, 540, 44); ctx.fill(); ctx.fillStyle = '#FFE0F0'; ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(-188, -248, 376, 470, 30); ctx.clip(); ctx.drawImage(ammaCall.canvas, 70, 10, 372, 372, -188, -248, 376, 376); ctx.restore();
    ctx.fillStyle = '#FF3EA5'; ctx.font = "900 44px 'Noto Sans Devanagari'"; ctx.textAlign = 'center'; ctx.fillText('अम्मा 📞', 0, 200); ctx.restore(); finish(t);
  }); cue(L(10), 'ding', { gain: 0.6 });
  // 20 · Laddu laughs (white lie)
  shot('S20', L(11) - 0.05, 'Laddu: dawat hui', (lt, d, t, blit, k, ke) => {
    base(t); upright(); const x = 9.4; laddu.at(x, 0, 0.2); lad(t, { mood: 'laugh', talk: spk('laddu', t), armR: [90, 60], holdR: PROPS.phone }); hide(rani); kaalu.at(x + 1.2, 0, 0.1); kl(t, { sit: 1, item: false, talk: 0, mood: 'happy' });
    shoot(ALL, V3(x - 0.8, 1.45, 2.4), V3(x + 0.2, 1.5, 1.9), V3(x + 0.2, 1.3, 0.2), null, ke, 33); blit(); finish(t);
  });
  // 21 · Chintu arrives with selfie stick (cliffhanger setup)
  shot('S21', L(12) - 0.05, 'Chintu challenges', (lt, d, t, blit, k, ke) => {
    base(t); upright(); show(chintu); const x = 9.4; hide(rani); laddu.at(x, 0, 0.2); lad(t, { mood: 'shock', talk: 0, look: [1, 0] }); kaalu.at(x + 1.0, 0, 0.6); kl(t, { sit: 1, item: false, talk: 0, mood: 'neutral' });
    chintu.at(lerp(x + 5.5, x + 3.3, ke), 0, 0.5); chintu.set({ mood: 'smug', talk: spk('chintu', t), legs: 'walk', phase: t * 7, armR: [95, 80], holdR: PROPS.selfie, armL: [10, 10], blink: blink(t, 0.5) });
    shoot(ALL, V3(x + 5.2, 0.8, 3.6), V3(x + 4.3, 1.1, 2.9), V3(x + 3.2, 1.3, 0.5), null, ke, 36); blit(); finish(t);
  }); cue(L(12), 'whoosh', { gain: 0.5 });
  // 22 · Chintu close-up
  shot('S22', L(12) + 1.9, 'Chintu close-up', (lt, d, t, blit, k, ke) => {
    base(t); upright(); show(chintu); hide(laddu, rani, kaalu); const x = 12.7; chintu.at(x, 0, 0.5); chintu.set({ mood: 'smug', talk: spk('chintu', t), armR: [95, 80], holdR: PROPS.selfie, armL: [100, -30], blink: blink(t) });
    shoot(ALL, V3(x + 1.0, 1.65, 2.4), V3(x + 0.6, 1.6, 1.9), V3(x, 1.4, 0.5), null, ke, 32); blit(); finish(t);
  }); cue(L(12) + 1.9, 'pop');
  // 23 · challenge banner, Laddu accepts
  shot('S23', L(12) + 3.6, 'tank bund challenge', (lt, d, t, blit, k, ke) => {
    base(t); upright(); show(chintu); hide(rani); const x = 9.4; laddu.at(x, 0, 0.2); lad(t, { mood: 'angry', talk: 0, armR: [150, 10], armL: [20, 10] }); kaalu.at(x + 1.0, 0, 0.6); kl(t, { sit: 1, item: false, talk: 0, mood: 'neutral' });
    chintu.at(x + 3.3, 0, 0.5); chintu.set({ mood: 'smug', talk: spk('chintu', t), armR: [95, 80], holdR: PROPS.selfie, armL: [100, -30], blink: blink(t) });
    shoot(ALL, V3(x + 1.6, 1.2, 6.6), V3(x + 1.8, 1.3, 6.0), V3(x + 1.6, 1.1, 0.3), null, ke, 40); blit();
    pillBox('कल टैंक बंड पे चैलेंज!', 520, L(12) + 3.7, t); finish(t);
  }); cue(L(12) + 3.7, 'stamp', { gain: 0.7 });
  // 24 · Kaalu to camera, end card
  shot('S24', L(13) - 0.05, 'Kaalu closing roast + end card', (lt, d, t, blit, k, ke) => {
    base(t); upright(); hide(rani, chintu, laddu); const x = 9.4; kaalu.at(x + 1.0, 0, 0.9); kl(t, { sit: 1, item: false, mood: 'neutral', talk: spk('kaalu', t), flip: 1 });
    shoot(ALL, V3(x + 1.3, 0.75, 3.6), V3(x + 1.1, 0.7, 2.8), V3(x + 1.0, 0.55, 0.9), null, ke, 34, { lift: 0 }); blit();
    if (t > L(13) + 2.35) bigText('अगला एपिसोड कल 7 बजे', 540, 1660, 58, '#FFD60A', '#2A1745', eob(seg(t, L(13) + 2.35, L(13) + 2.65))); finish(t);
  }); cue(L(13), 'boing', { gain: 0.5 });

  S.forEach((s, i) => { if (i && !CUES.some((c) => Math.abs(c.t - s.at) < 0.05)) cue(s.at, 'whoosh', { gain: 0.3 }); });
  return { shots: S, cues: CUES };
}
