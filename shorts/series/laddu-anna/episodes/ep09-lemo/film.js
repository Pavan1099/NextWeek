// ₹500 Mein Bharat, Ep 9: Bhadrachalam. Lemo-Opuscar Tilt-Shift Miniature, 9:16. Cast = series v2 cut-outs.
import * as THREE from '/node_modules/three/build/three.module.js';
import { Toon, PROPS, drawToon } from './toon.js';
import { Critter, drawKaalu2, drawRani2 } from './critters2.js';
import { LOOK } from './look.js';
import { buildWorld } from './world.js';

const W = 1080, H = 1920;
const q = new URLSearchParams(location.search); const RES = +(q.get('res') || 1);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a)), eio = (k) => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, eo = (k) => 1 - Math.pow(1 - k, 3);
const eob = (k) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
const GL = document.getElementById('gl'); GL.width = Math.round(W * RES); GL.height = Math.round(H * RES);
const renderer = new THREE.WebGLRenderer({ canvas: GL, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(GL.width, GL.height, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.05; renderer.outputColorSpace = THREE.SRGBColorSpace;
const cam = new THREE.PerspectiveCamera(28, W / H, 0.1, 900);
const Wd = buildWorld(); const scene = Wd.scene;

// ---------- data ----------
const LN = (await (await fetch('data/lines.json')).json()); const WORDS = await (await fetch('data/words.json')).json();
const LINES = LN.lines; const DUR = LN.duration;
const nrm = (w) => String(w).replace(/[^ऀ-ॿ\w]/g, '');
const Wt = (word, line) => { const h = WORDS.find((w) => w.line === line && nrm(w.w).startsWith(nrm(word))); if (!h) throw new Error('word ' + word); return h.s; };
const Ls = (i) => LINES[i].start, Le = (i) => LINES[i].end;
const spk = (who, t) => { const l = LINES.find((l) => t >= l.start - 0.02 && t <= l.end); return l && l.who === who ? 0.2 + 0.8 * Math.abs(Math.sin(t * 13)) * (0.55 + 0.45 * Math.sin(t * 5.3)) : 0; };
const talking = (who, t) => !!LINES.find((l) => l.who === who && t >= l.start && t <= l.end);
const blink = (t, off = 0) => (((t + off) % 3.3) < 0.12 ? 1 : 0);

// ---------- cast (v2, actors 25% larger than real so they read) ----------
const COOK = { body: '#1BA37A', pattern: 'apron', patCol: '#FFB000', sleeve: '#1BA37A', head: '#B7774E', eyeWhite: true, hat: 'bun', hatCol: '#1E1626', neck: 'scarf', neckCol: '#FF3E7F', extra: ['bindi'], legCol: '#1BA37A' };
const laddu = new Toon(LOOK.laddu, { height: 1.86 * 1.25 }), chintu = new Toon(LOOK.chintu, { height: 1.82 * 1.25 }), cook = new Toon(COOK, { height: 1.6 * 1.25 });
const rani = new Critter(drawRani2, { w: 2.3 * 1.25, aspect: 0.7 }), kaalu = new Critter(drawKaalu2, { w: 1.4 * 1.25, aspect: 0.75 });
[laddu, chintu, cook, rani, kaalu].forEach((p) => scene.add(p.group));
const POS = { laddu: V3(4.0, 0, 3.6), rani: V3(1.4, 0, 3.9), kaalu: V3(2.7, 0, 4.4), cook: V3(6.6, 0, 3.3), chintu: V3(1.2, 0, 8.1) };

// ---------- timeline anchors ----------
const PET = Wt('पेट्रोल', 0), TIS = Wt('तीस', 6), GIR = Wt('गिराएगा', 5);
const money = (t) => (t >= TIS ? 340 : t >= PET ? 310 : 350);
// world clock: time-lapse x24 stepped at 8 Hz, except real-time windows (Kaalu's cup gag, Rani's fear, Amma's call)
const RT = [[Ls(5) - 0.15, Le(5) + 0.4], [Ls(9), Le(10)], [Ls(11), Le(12)]];
function worldTime(t) { let tw = 0, last = 0; for (const [a, b] of RT) { if (t <= a) break; tw += (Math.min(t, a) - last) * 24; last = a; if (t <= b) return { tw: tw + (t - a), real: true }; tw += (b - a); last = b; } const fast = tw + (t - last) * 24; const qd = Math.floor(t * 8) / 8; return { tw: tw + (Math.max(qd, last) - last) * 24, real: false }; }

// ---------- shots: [t0, kind, subject, params]. Change every 1.5-2.5 s ----------
const SH = [];
function addLineShots(i, kinds) { const a = i === 0 ? 0 : Ls(i), b = i < LINES.length - 1 ? Ls(i + 1) : DUR; const n = kinds.length; for (let k = 0; k < n; k++) SH.push({ t0: a + (b - a) * k / n, ...kinds[k] }); }
addLineShots(0, [{ kind: 'mid', who: 'laddu', az: -0.35, el: 0.55, d: 13, dolly: -3 }, { kind: 'close', who: 'laddu', az: 0.25, d: 4.6 }]);
addLineShots(1, [{ kind: 'high', who: 'rani', az: 0.6, el: 0.85, d: 70, dolly: -10 }, { kind: 'close', who: 'rani', az: -0.2, d: 5.6 }]);
addLineShots(2, [{ kind: 'close', who: 'kaalu', az: 0.05, d: 4.4, low: true }, { kind: 'mid', who: 'kaalu', az: -0.5, el: 0.45, d: 10, dolly: -2 }]);
addLineShots(3, [{ kind: 'high', who: 'cook', az: 0.9, el: 0.9, d: 55, dolly: -12, at: 'pandal' }, { kind: 'close', who: 'cook', az: -0.3, d: 4.6 }]);
addLineShots(4, [{ kind: 'close', who: 'laddu', az: 0.35, d: 4.4 }, { kind: 'mid', who: 'laddu', az: -0.2, el: 0.6, d: 11, dolly: -3, orbit: 0.4 }]);
addLineShots(5, [{ kind: 'close', who: 'kaalu', az: -0.15, d: 4.3, low: true }, { kind: 'close', who: 'cups', az: 0.3, d: 3.2, shake: true }]);
addLineShots(6, [{ kind: 'close', who: 'cook', az: 0.25, d: 4.8 }, { kind: 'mid', who: 'laddu', az: 0.5, el: 0.5, d: 11, dolly: -2 }, { kind: 'close', who: 'laddu', az: -0.25, d: 4.6 }]);
addLineShots(7, [{ kind: 'high', who: 'temple', az: 0.3, el: 0.75, d: 75, dolly: -14, at: 'temple' }, { kind: 'top', who: 'temple', d: 95, at: 'temple' }, { kind: 'mid', who: 'laddu', az: -0.6, el: 0.4, d: 12, dolly: -2 }]);
addLineShots(8, [{ kind: 'high', who: 'chintu', az: 0.2, el: 0.7, d: 45, dolly: -10 }, { kind: 'close', who: 'chintu', az: 0.1, d: 4.8 }]);
addLineShots(9, [{ kind: 'close', who: 'rani', az: 0.15, d: 4.6, whip: true }]);
addLineShots(10, [{ kind: 'close', who: 'laddu', az: -0.2, d: 4.2 }, { kind: 'mid', who: 'laddu', az: 0.3, el: 0.35, d: 9, dolly: -2.5 }]);
addLineShots(11, [{ kind: 'phone', who: 'amma' }]);
addLineShots(12, [{ kind: 'close', who: 'laddu', az: 0.2, d: 4.4, phone: true }, { kind: 'high', who: 'laddu', az: -0.4, el: 0.8, d: 50, dolly: 15 }]);
addLineShots(13, [{ kind: 'close', who: 'kaalu', az: 0.0, d: 4.4, low: true, vid: true }, { kind: 'vid', who: 'kaalu' }]);
const SCENE_OF = (i) => (i <= 2 ? 0 : i <= 7 ? 1 : i <= 10 ? 2 : 3);

// ---------- character staging ----------
function stage(t) {
  const chArrive = seg(t, Ls(8) - 0.2, Ls(8) + 2.0);
  // SUV drives in along the near lane and stops at x 0
  Wd.suv.position.set(lerp(-80, -7, eo(chArrive)), 0, 10.3);
  const pour = t > Ls(4) + 0.6 && t < Le(6);
  laddu.at(POS.laddu.x, 0, POS.laddu.z);
  const lt = talking('laddu', t), g = Math.sin(t * 3.1);
  laddu.set({ mood: t > Ls(9) && t < Ls(10) ? 'worried' : t >= Ls(3) && t < Ls(4) ? 'shock' : 'happy', look: [0, 0], blink: blink(t), talk: spk('laddu', t),
    armL: lt ? [40 + g * 25, 40 + g * 20] : [12, 8], armR: pour ? [70 + Math.sin(t * 6) * 15, 60] : lt ? [25 + Math.sin(t * 2.3) * 30, 70] : [10, 8],
    holdR: t > Ls(11) - 0.2 && t < Le(12) + 0.2 ? PROPS.phone : pour ? PROPS.selfie && undefined : undefined,
    jig: Math.sin(t * 2.4) * 0.5 + (lt ? Math.sin(t * 9) * 0.4 : 0), bob: Math.sin(t * 2.0) * 3 + (lt ? Math.sin(t * 6.5) * 4 : 0), lean: lt ? Math.sin(t * 1.7) * 3 : 0, phase: 0, legs: 'stand' });
  const rt = talking('rani', t);
  rani.at(POS.rani.x, 0, POS.rani.z);
  rani.set({ roll: 0, bob: Math.sin(t * 3) * 1.5 + (rt ? Math.sin(t * 10) * 3 : 0), mood: t >= Ls(9) && t < Le(9) + 0.5 ? 'shock' : rt ? 'drama' : 'neutral', talk: spk('rani', t), blink: blink(t, 1), ribbon: t, puff: t < 2.5 ? t : -1, lean: rt ? Math.sin(t * 2) * 2 : 0 });
  const kt = talking('kaalu', t);
  kaalu.at(POS.kaalu.x, 0, POS.kaalu.z);
  kaalu.set({ tail: t * 6, ear: t * 2.2 + (kt ? Math.sin(t * 9) : 0), jowl: kt ? Math.sin(t * 22) : Math.sin(t * 3) * 0.3, talk: spk('kaalu', t), blink: blink(t, 2), mood: kt ? 'smug' : 'neutral', sit: t > Ls(10) ? 1 : 0, bob: Math.sin(t * 2.6) * 2 });
  const ct = talking('cook', t);
  cook.at(POS.cook.x, 0, POS.cook.z);
  cook.set({ mood: t < Ls(4) ? 'worried' : 'happy', blink: blink(t, 0.4), talk: spk('cook', t), armL: ct ? [50 + Math.sin(t * 4) * 30, 60] : [10, 8], armR: ct ? [30 + Math.sin(t * 3.3) * 25, 50] : [10, 8], bob: Math.sin(t * 2.2) * 3, legs: 'stand' });
  const chv = t > Ls(8) - 0.2 && t < Ls(11);
  chintu.group.visible = chv; chintu.at(POS.chintu.x, 0, POS.chintu.z);
  chintu.set({ mood: 'smug', blink: blink(t, 0.7), talk: spk('chintu', t), armL: talking('chintu', t) ? [60 + Math.sin(t * 5) * 25, 40] : [10, 8], armR: [120, 30 + Math.sin(t * 3) * 8], holdR: PROPS.selfie, v: 's', bob: Math.sin(t * 2.2 + 1) * 3 });
  cook.group.visible = t > Ls(2) - 0.1;
  // cups fill up during the chai rush; one falls on Kaalu's line (real time)
  Wd.cups.forEach((c, i) => { const on = t > Ls(4) + 0.4 + i * 0.25; c.visible = on || t > Ls(6); c.position.y = 0.95; c.rotation.z = 0; });
  const fall = seg(t, GIR - 0.1, GIR + 0.5); const fc = Wd.cups[11]; if (fall > 0) { fc.position.y = 0.95 - eio(fall) * 0.9 + Math.sin(fall * Math.PI) * 0.2; fc.rotation.z = fall * 2.5; fc.position.x = Wd.CH.x + 0.6 + fall * 0.4; }
}

// ---------- camera ----------
const subj = (s, t) => { if (s.at === 'temple') return Wd.TEMPLE.clone(); if (s.at === 'pandal') return Wd.PANDAL.clone(); if (s.who === 'cups') return V3(Wd.CH.x + 0.3, 1.0, Wd.CH.z); if (s.who === 'temple') return Wd.TEMPLE.clone();
  const p = POS[s.who] || POS.laddu; const h = { laddu: 1.6, rani: 0.9, kaalu: 0.7, cook: 1.4, chintu: 1.6 }[s.who] || 1.2; const dx = s.kind === 'close' ? ({ rani: 0.75, kaalu: 0.45 }[s.who] || 0) : 0; return V3(p.x + dx, h * 1.0, p.z); };
function setCam(s, lt, d, t) {
  const k = eio(clamp(lt / d)); const tgt = subj(s, t);
  if (s.kind === 'top') { const r = lerp(0, 0.5, k); cam.fov = 30; cam.position.set(tgt.x + Math.sin(r) * 2, s.d - k * 15, tgt.z + 6 + Math.cos(r) * 2); cam.up.set(Math.sin(r), 0, -Math.cos(r)); cam.lookAt(tgt.x, 0, tgt.z); cam.up.set(0, 1, 0); }
  else {
    const az = s.az + (s.orbit || 0) * (k - 0.5); const el = s.kind === 'close' ? (s.low ? 0.12 : 0.2) : s.el; const dist = (s.d || 10) + (s.dolly || 0) * k;
    cam.fov = s.kind === 'close' ? 32 : 28;
    cam.position.set(tgt.x + Math.sin(az) * Math.cos(el) * dist, tgt.y + Math.sin(el) * dist, tgt.z + Math.cos(az) * Math.cos(el) * dist);
    const aim = tgt.clone(); if (s.kind === 'close') aim.y -= 0.15;
    if (s.shake) { const a = Math.max(0, 1 - Math.abs(t - GIR) * 3) * 0.08; cam.position.x += Math.sin(t * 61) * a; cam.position.y += Math.cos(t * 53) * a; }
    if (s.whip) { const w = 1 - eo(clamp(lt / 0.3)); cam.position.x += w * 3; }
    cam.lookAt(aim);
  }
  cam.updateProjectionMatrix();
  // sun cheated per shot: front-light what we see
  const fwd = new THREE.Vector3(); cam.getWorldDirection(fwd); const sa = Math.atan2(-fwd.x, -fwd.z) + 0.7;
  const span = s.kind === 'close' ? 12 : s.kind === 'mid' ? 25 : 70;
  Wd.sun.position.set(tgt.x + Math.sin(sa) * 60, 80, tgt.z + Math.cos(sa) * 60); Wd.sun.target.position.copy(tgt); Wd.sun.target.updateMatrixWorld();
  const sc = Wd.sun.shadow.camera; sc.left = -span; sc.right = span; sc.top = span; sc.bottom = -span; sc.near = 1; sc.far = 250; sc.updateProjectionMatrix();
  [laddu, chintu, cook, rani, kaalu].forEach((p) => p.face(cam));
  for (const p of Wd.pil) { const v = p.m.position.distanceTo(cam.position) > 4.5; p.m.visible = v; p.hd.visible = v; }
  return tgt;
}

// ---------- tilt-shift post: sharp band on the subject, blur above/below, grade ----------
const B1 = document.createElement('canvas'); B1.width = 540; B1.height = 960; const b1 = B1.getContext('2d');
const B2 = document.createElement('canvas'); B2.width = 270; B2.height = 480; const b2 = B2.getContext('2d');
const SHP = document.createElement('canvas'); SHP.width = W; SHP.height = H; const sp = SHP.getContext('2d');
const MID = document.createElement('canvas'); MID.width = W; MID.height = H; const md = MID.getContext('2d');
function tilt(bandY, half) {
  const GRADE = 'saturate(1.38) contrast(1.07) brightness(1.03)';
  b1.filter = 'blur(3px)'; b1.drawImage(GL, 0, 0, 540, 960); b2.filter = 'blur(5px)'; b2.drawImage(GL, 0, 0, 270, 480);
  ctx.filter = GRADE; ctx.drawImage(B2, 0, 0, W, H);
  const mask = (c, h0, soft) => { c.globalCompositeOperation = 'destination-in'; const g = c.createLinearGradient(0, 0, 0, H); const a = clamp((bandY - h0 - soft) / H), b = clamp((bandY - h0) / H), cc = clamp((bandY + h0) / H), dd = clamp((bandY + h0 + soft) / H);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(a, 'rgba(0,0,0,0)'); g.addColorStop(b, 'rgba(0,0,0,1)'); g.addColorStop(cc, 'rgba(0,0,0,1)'); g.addColorStop(dd, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; };
  md.clearRect(0, 0, W, H); md.drawImage(B1, 0, 0, W, H); mask(md, half * 1.9, half * 1.2); ctx.drawImage(MID, 0, 0);
  sp.clearRect(0, 0, W, H); sp.drawImage(GL, 0, 0, W, H); mask(sp, half, half * 0.7); ctx.drawImage(SHP, 0, 0);
  ctx.filter = 'none';
  const v = ctx.createRadialGradient(540, 900, 420, 540, 960, 1250); v.addColorStop(0, 'rgba(10,20,50,0)'); v.addColorStop(1, 'rgba(10,20,50,0.32)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}

// ---------- 2D overlays ----------
const DEV = "'Noto Sans Devanagari'";
function badge(t) {
  const m = money(t), changed = [PET, TIS].map((x) => t - x).filter((x) => x >= 0 && x < 0.6)[0]; const pulse = changed !== undefined ? Math.sin(changed / 0.6 * Math.PI) : 0;
  ctx.save(); ctx.translate(W - 36, 150); ctx.scale(1 + pulse * 0.15, 1 + pulse * 0.15); ctx.font = `900 46px ${DEV}`; const s1 = 'राज्य 1/36 · जेब ', s2 = '₹' + m; const w = ctx.measureText(s1 + s2).width + 64;
  ctx.fillStyle = '#FFD60A'; ctx.strokeStyle = '#111'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w, -46, w, 92, 14); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-w + 9, -37, w - 18, 74, 9); ctx.stroke();
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#C8102E'; ctx.fillText(s2, -32, 4); ctx.fillStyle = '#111'; ctx.fillText(s1, -32 - ctx.measureText(s2).width, 4); ctx.restore();
}
function clock(real) { ctx.save(); ctx.font = '700 30px monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const s = real ? '×1  REAL TIME' : '×24 TIME-LAPSE'; const w = ctx.measureText(s).width + 36; ctx.fillStyle = 'rgba(15,15,25,0.72)'; ctx.beginPath(); ctx.roundRect(36, 128, w, 48, 10); ctx.fill(); ctx.fillStyle = real ? '#FF5A5F' : '#7CFFB2'; ctx.fillText(s, 54, 153); ctx.restore(); }
function bigText(txt, x, y, size, fill, stroke, sc = 1, rot = 0) { if (sc <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `900 ${size}px ${DEV}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.22; ctx.strokeStyle = stroke; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
const NAMES = { laddu: ['लड्डू अन्ना', '#FFD60A'], rani: ['रानी', '#FF7AC6'], chintu: ['चिंटू', '#5EE7FF'], amma: ['अम्मा', '#FFB0B0'], kaalu: ['कालू', '#D3B3FF'], cook: ['सुब्बम्मा (रसोइया)', '#8CF2B5'] };
const firstInScene = new Set(); { const seen = new Set(); LINES.forEach((l, i) => { const k = SCENE_OF(i) + l.who; if (!seen.has(k)) { seen.add(k); firstInScene.add(i); } }); }
// captions: green road-sign panel, white Devanagari words, current word in yellow; max ~4 words per chunk
const CHUNKS = []; LINES.forEach((l, i) => { const ws = WORDS.filter((w) => w.line === i); for (let k = 0; k < ws.length;) { let n = Math.min(4, ws.length - k); if (ws.length - k - n === 1) n = Math.min(ws.length - k, n + 1) > 4 ? 3 : n + 1; const part = ws.slice(k, k + n); CHUNKS.push({ line: i, words: part, s: part[0].s - 0.05, e: k + n < ws.length ? ws[k + n].s - 0.05 : l.end + 0.12 }); k += n; } });
function caption(t) {
  const c = CHUNKS.find((c) => t >= c.s && t < c.e); if (!c) return; const y = 1500;
  ctx.save(); ctx.font = `900 76px ${DEV}`; ctx.textBaseline = 'middle';
  const sp = 22; const widths = c.words.map((w) => ctx.measureText(w.w).width); let tw = widths.reduce((a, b) => a + b, 0) + sp * (c.words.length - 1);
  let sc = Math.min(1, 940 / tw); const pw = tw * sc + 80, ph = 130; const pop = eob(clamp((t - c.s) / 0.15)) * 0.1 + 0.9;
  ctx.translate(540, y); ctx.scale(pop, pop);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.roundRect(-pw / 2 + 8, -ph / 2 + 10, pw, ph, 18); ctx.fill();
  ctx.fillStyle = '#0A7A3D'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, 18); ctx.fill(); ctx.stroke();
  ctx.scale(sc, sc); let x = -tw / 2;
  c.words.forEach((w, i) => { const on = t >= w.s - 0.03; ctx.fillStyle = on && t < (c.words[i + 1]?.s ?? c.e) ? '#FFE14D' : '#FFFFFF'; ctx.textAlign = 'left'; ctx.fillText(w.w, x, 6); x += widths[i] + sp; });
  ctx.restore();
  if (firstInScene.has(c.line) && c === CHUNKS.find((k) => k.line === c.line)) { const [nm, col] = NAMES[LINES[c.line].who]; ctx.save(); ctx.font = `900 50px ${DEV}`; const w = ctx.measureText(nm).width + 50; const s = eob(clamp((t - c.s) / 0.2)); ctx.translate(540 - pw * pop / 2 + w / 2, y - ph / 2 - 40); ctx.scale(s, s); ctx.fillStyle = '#1B1B24'; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -36, w, 72, 36); ctx.fill(); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(nm, 0, 4); ctx.restore(); }
}
// phone overlays
const AMMA = document.createElement('canvas'); AMMA.width = 512; AMMA.height = 1024; const am = AMMA.getContext('2d');
function phone(x, y, w, h, fn) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#16161E'; ctx.beginPath(); ctx.roundRect(-w / 2 - 22, -h / 2 - 60, w + 44, h + 150, 40); ctx.fill(); ctx.strokeStyle = '#555'; ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.clip(); fn(w, h); ctx.restore(); }
function ammaCall(t, lt) {
  const s = eob(clamp(lt / 0.35));
  ctx.save(); ctx.translate(540, 820); ctx.scale(s, s); ctx.rotate(-0.03);
  phone(0, 0, 520, 620, (w, h) => { const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#FFE3A3'); g.addColorStop(1, '#FF9DB5'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
    am.setTransform(1, 0, 0, 1, 0, 0); am.clearRect(0, 0, 512, 1024); drawToon(am, LOOK.amma, { mood: 'worried', blink: blink(t, 0.3), talk: spk('amma', t), armL: [10, 8], armR: [130, 120], holdR: PROPS.phone, bob: Math.sin(t * 2) * 3 });
    ctx.drawImage(AMMA, -300, -h / 2 - 20, 600, 1200);
    for (let i = 0; i < 4; i++) { ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-w / 2 + 60 + i * 30, -h / 2); ctx.lineTo(-w / 2 + 120 + i * 18, -h / 2 + 140 + i * 20); ctx.stroke(); }   // cracked screen
  });
  ctx.font = `900 46px ${DEV}`; ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.fillText('📞 अम्मा', 0, 390); ctx.restore();
}
function videoCard(t, lt) {
  const s = eob(clamp(lt / 0.35)); const views = Math.floor(1200 + Math.pow(clamp(lt / 2.2), 2) * 98000);
  ctx.save(); ctx.translate(540, 760); ctx.scale(s, s);
  phone(0, 0, 560, 760, (w, h) => { ctx.fillStyle = '#0E0E14'; ctx.fillRect(-w / 2, -h / 2, w, h); const g = ctx.createLinearGradient(0, -h / 2, 0, 80); g.addColorStop(0, '#5BC8FF'); g.addColorStop(1, '#2F8F5B'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, 420);
    // thumbnail: a white-shirt hero catching a pink-shirt guy (silhouettes)
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(-60, -60, 70, 110, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#C98B5E'; ctx.beginPath(); ctx.arc(-60, -190, 46, 0, 7); ctx.fill(); ctx.fillStyle = '#FFC83A'; ctx.fillRect(-100, -120, 80, 10);
    ctx.fillStyle = '#FF3EA5'; ctx.save(); ctx.translate(70, -40); ctx.rotate(-0.9); ctx.beginPath(); ctx.ellipse(0, 0, 50, 90, 0, 0, 7); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#FF2D2D'; ctx.beginPath(); ctx.moveTo(-40, -330); ctx.lineTo(40, -290); ctx.lineTo(-40, -250); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.font = '900 44px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('THE BOY WHO', -w / 2 + 30, 110); ctx.fillText('SAVED ME 🥹', -w / 2 + 30, 165);
    ctx.font = `700 38px ${DEV}`; ctx.fillStyle = '#B9B9C8'; ctx.fillText('चिंटू ट्रैवल्स ✔', -w / 2 + 30, 225);
    ctx.font = '900 54px sans-serif'; ctx.fillStyle = '#7CFFB2'; ctx.fillText('👁 ' + views.toLocaleString('en-IN'), -w / 2 + 30, 305); });
  ctx.restore();
}

// ---------- frame ----------
let lastShot = -1;
function render(t) {
  t = clamp(t, 0, DUR - 1e-4);
  let si = SH.length - 1; while (si > 0 && SH[si].t0 > t) si--; const s = SH[si]; const end = si < SH.length - 1 ? SH[si + 1].t0 : DUR; const lt = t - s.t0, d = end - s.t0;
  const { tw, real } = worldTime(t);
  stage(t); Wd.tick(tw, t);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  if (s.kind === 'phone' || s.kind === 'vid') {
    // background: soft wide of the ghat behind the phone
    setCam({ kind: 'mid', who: 'laddu', az: 0.1, el: 0.5, d: 14 + lt * 0.8 }, lt, d, t); renderer.render(scene, cam); tilt(300, 40);
    ctx.fillStyle = 'rgba(20,10,40,0.35)'; ctx.fillRect(0, 0, W, H);
    if (s.kind === 'phone') ammaCall(t, lt); else videoCard(t, lt);
  } else {
    const tgt = setCam(s, lt, d, t); renderer.render(scene, cam);
    const p = tgt.clone().project(cam); const by = clamp((1 - p.y) / 2 * H, 200, 1700);
    const half = s.kind === 'close' ? 260 : s.kind === 'mid' ? 170 : s.kind === 'top' ? 200 : 120;
    tilt(by, half);
    if (s.vid) videoCard(t, lt - (Wt('नया', 13) - s.t0) + 0.2 > 0 ? lt - (Wt('नया', 13) - s.t0) : -1);
  }
  // hook text on frame 0
  if (t < 2.6) { const k = eob(clamp(t / 0.25)); bigText('₹40 का पेट्रोल!', 540, 430, 130, '#FFE14D', '#C8102E', k * (1 + 0.04 * Math.sin(t * 8)), -0.05); bigText('भद्राचलम', 540, 590, 92, '#FFFFFF', '#0A7A3D', eob(clamp((t - 0.2) / 0.3)), 0.03); }
  if (t > Ls(7) + 0.2 && t < Le(7)) { const k = eob(clamp((t - Ls(7) - 0.2) / 0.3)); ctx.save(); ctx.translate(540, 330); ctx.scale(k, k); ctx.font = `900 64px ${DEV}`; const s1 = 'भद्राचलम · गोदावरी तट'; const w = ctx.measureText(s1).width + 70; ctx.fillStyle = '#0A7A3D'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w / 2, -56, w, 112, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s1, 0, 6); ctx.restore(); }
  if (t > TIS && t < TIS + 1.3) bigText('+₹30', 760, 700 - (t - TIS) * 120, 110, '#7CFF6B', '#0B3D1A', eob(clamp((t - TIS) / 0.2)));
  if (t > PET && t < PET + 1.3) bigText('-₹40', 820, 330 + (t - PET) * 60, 90, '#FF5A5F', '#3D0B0B', eob(clamp((t - PET) / 0.2)));
  if (t > GIR - 0.05 && t < GIR + 1.0) bigText('छन्न!', 700, 820, 120, '#FFFFFF', '#C8102E', eob(clamp((t - GIR) / 0.15)), 0.15);
  clock(real); badge(t); caption(t);
  const fade = clamp((DUR - t) / 0.4); if (fade < 1) { ctx.fillStyle = '#000'; ctx.globalAlpha = 1 - fade; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}

window.DUR = DUR; window.render = render;
window.EV = SH.map((s) => ({ t: +s.t0.toFixed(3), type: 'cut', kind: s.kind })).concat([{ t: GIR, type: 'clink' }, { t: PET, type: 'coin' }, { t: TIS, type: 'coin' }]);
window.TEXTS = () => [];
await document.fonts.load(`900 80px ${DEV}`); await document.fonts.load(`700 80px ${DEV}`);
render(0); window.READY = true;
