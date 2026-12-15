// ₹500 Mein Bharat, Ep 10: Godavari bridge (last day in Telangana). Lemo-Opuscar Tilt-Shift Miniature, 9:16. Cast = series v2.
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
const cam = new THREE.PerspectiveCamera(28, W / H, 0.1, 1500);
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
const LAXMI = { body: '#22A6B3', pattern: 'plain', sleeve: '#22A6B3', head: '#B87A50', eyeWhite: true, hat: 'bun', hatCol: '#1F1A24', neck: 'scarf', neckCol: '#FF3EA5', extra: ['bindi', 'blush'], legCol: '#22A6B3' };
const laddu = new Toon(LOOK.laddu, { height: 1.86 * 1.25 }), chintu = new Toon(LOOK.chintu, { height: 1.82 * 1.25 });
const rani = new Critter(drawRani2, { w: 2.3 * 1.25, aspect: 0.7 }), kaalu = new Critter(drawKaalu2, { w: 1.4 * 1.25, aspect: 0.75 });
[laddu, chintu, rani, kaalu].forEach((p) => scene.add(p.group));
const POS = { laddu: V3(3.9, 0, 3.6), rani: V3(1.3, 0, 3.9), kaalu: V3(2.7, 0, 4.6), chintu: V3(0.4, 0, 7.4) };

// ---------- timeline anchors ----------
const PET = Wt('दस', 2), TICK = Wt('टिक', 3), CATCH = Wt('पकड़ा', 5), BUSIN = Ls(5) - 0.4, FLY = Wt('पैकेट', 5);
const money = (t) => (t >= PET ? 330 : 340);
// world clock: time-lapse x24 stepped at 8 Hz, real time on the packet catch, the sea/jungle fight and Amma's call
const RT = [[Ls(5) - 0.5, Le(5) + 0.3], [Ls(8), Le(9)], [Ls(10), Le(11)]];
function worldTime(t) { let tw = 0, last = 0; for (const [a, b] of RT) { if (t <= a) break; tw += (Math.min(t, a) - last) * 24; last = a; if (t <= b) return { tw: tw + (t - a), real: true }; tw += (b - a); last = b; } const qd = Math.floor(t * 8) / 8; return { tw: tw + (Math.max(qd, last) - last) * 24, real: false }; }

// ---------- shots ----------
const SH = [];
function addLineShots(i, kinds) { const a = i === 0 ? 0 : Ls(i), b = i < LINES.length - 1 ? Ls(i + 1) : DUR; const n = kinds.length; for (let k = 0; k < n; k++) SH.push({ t0: a + (b - a) * k / n, ...kinds[k] }); }
addLineShots(0, [{ kind: 'close', who: 'laddu', az: 0.3, d: 4.4, push: 0.8 }, { kind: 'high', who: 'bridge', az: -0.5, el: 0.62, d: 95, dolly: -20, at: 'bridge' }]);
addLineShots(1, [{ kind: 'close', who: 'rani', az: -0.25, d: 5.6 }, { kind: 'mid', who: 'rani', az: 0.45, el: 0.5, d: 11, dolly: -2.5 }]);
addLineShots(2, [{ kind: 'close', who: 'laddu', az: -0.3, d: 4.4 }, { kind: 'close', who: 'tank', az: 0.35, d: 3.6 }]);
addLineShots(3, [{ kind: 'mid', who: 'laddu', az: 0.2, el: 0.45, d: 10, dolly: -3, orbit: 0.35 }, { kind: 'diary' }]);
addLineShots(4, [{ kind: 'voice' }, { kind: 'mid', who: 'kaalu', az: -0.6, el: 0.42, d: 12, dolly: -2 }]);
addLineShots(5, [{ kind: 'high', who: 'bus', az: 0.35, el: 0.7, d: 34, dolly: -8 }, { kind: 'close', who: 'kaalu', az: 0.1, d: 4.3, low: true, shake: true }, { kind: 'close', who: 'kaalu', az: -0.3, d: 4.0, low: true }]);
addLineShots(6, [{ kind: 'high', who: 'river', az: 0.25, el: 0.55, d: 120, dolly: -25, at: 'river' }, { kind: 'top', who: 'bridge', d: 110, at: 'bridge' }, { kind: 'close', who: 'laddu', az: 0.2, d: 4.6 }]);
addLineShots(7, [{ kind: 'high', who: 'chintu', az: 0.2, el: 0.6, d: 40, dolly: -12 }, { kind: 'close', who: 'chintu', az: 0.1, d: 4.8 }]);
addLineShots(8, [{ kind: 'close', who: 'rani', az: 0.15, d: 5.4, whip: true }, { kind: 'mid', who: 'rani', az: -0.3, el: 0.3, d: 8, dolly: -1.5 }]);
addLineShots(9, [{ kind: 'close', who: 'kaalu', az: -0.1, d: 4.2, low: true, whip: true }]);
addLineShots(10, [{ kind: 'phone', who: 'amma' }]);
addLineShots(11, [{ kind: 'close', who: 'laddu', az: 0.25, d: 4.4, phone: true }, { kind: 'high', who: 'laddu', az: -0.4, el: 0.75, d: 55, dolly: 18 }]);
addLineShots(12, [{ kind: 'close', who: 'kaalu', az: 0.0, d: 4.2, low: true }, { kind: 'vote', who: 'kaalu' }]);
const SCENE_OF = (i) => (i <= 3 ? 0 : i <= 6 ? 1 : i <= 9 ? 2 : 3);

// ---------- character staging ----------
function stage(t) {
  // SUV drives in on line 7, stops behind Chintu
  const chArrive = seg(t, Ls(7) - 1.4, Ls(7) + 0.4);
  Wd.suv.position.set(t < Ls(7) - 1.4 ? -220 : lerp(-90, -2.5, eo(chArrive)), 0, 10.1);
  // bus: arrives, slows past the cast, packet flies to Kaalu, bus leaves
  const bk = seg(t, BUSIN, FLY + 0.2), bl = seg(t, CATCH + 0.3, CATCH + 2.5);
  Wd.bus.position.set(t < BUSIN ? -240 : lerp(-70, 3, eo(bk)) + eio(bl) * 120, 0, 10.1);
  const pk = seg(t, FLY, CATCH);
  if (t < FLY) Wd.packet.position.set(0, -50, 0);
  else if (t < CATCH) { Wd.packet.position.set(lerp(3, POS.kaalu.x + 0.35, pk), 2.2 + Math.sin(pk * Math.PI) * 2.6 - pk * 1.0, lerp(9.0, POS.kaalu.z + 0.3, pk)); Wd.packet.rotation.set(pk * 6, pk * 4, 0); }
  else if (t < Ls(7)) { Wd.packet.position.set(POS.kaalu.x + 0.35, 1.15 + Math.sin(t * 3) * 0.03, POS.kaalu.z + 0.3); Wd.packet.rotation.set(0, 0.3, 0); }
  else Wd.packet.position.set(POS.laddu.x - 0.45, 1.0, POS.laddu.z + 0.5);
  // petrol can pour on line 2
  const pour = seg(t, PET - 0.5, PET + 0.3), pend = seg(t, Le(2) - 0.4, Le(2));
  if (t > PET - 0.6 && t < Le(2)) { Wd.can.position.set(POS.rani.x + 0.35, 1.6 + (1 - pour) * 0.4 - pend * 0.4, POS.rani.z + 0.35); Wd.can.rotation.set(0, 0, 1.2 * eob(pour) * (1 - pend)); } else Wd.can.position.y = -50;
  // hide traffic in the near lane around the SUV and bus
  // Laddu
  laddu.at(POS.laddu.x, 0, POS.laddu.z);
  const lt = talking('laddu', t), g = Math.sin(t * 3.1);
  const tickPose = t > TICK - 0.3 && t < TICK + 0.8; const antic = seg(t, TICK - 0.4, TICK - 0.1), hit = seg(t, TICK - 0.1, TICK + 0.15);
  laddu.set({ mood: t > Ls(7) && t < Ls(8) ? 'shock' : 'happy', look: [0, 0], blink: blink(t), talk: spk('laddu', t),
    armL: lt ? [40 + g * 25, 40 + g * 20] : [12, 8], armR: tickPose ? [lerp(60, 150, eob(hit)) - antic * 30, 40] : lt ? [25 + Math.sin(t * 2.3) * 30, 70] : [10, 8],
    holdR: t > Ls(10) - 0.2 && t < Le(11) + 0.2 ? PROPS.phone : undefined,
    jig: Math.sin(t * 2.4) * 0.5 + (lt ? Math.sin(t * 9) * 0.4 : 0) + (tickPose ? Math.sin(t * 20) * 1.2 * (1 - hit) : 0), bob: Math.sin(t * 2.0) * 3 + (lt ? Math.sin(t * 6.5) * 4 : 0) - antic * 8 + hit * 10 * (1 - seg(t, TICK + 0.15, TICK + 0.6)), lean: lt ? Math.sin(t * 1.7) * 3 : 0, phase: 0, legs: 'stand' });
  const rt = talking('rani', t);
  rani.at(POS.rani.x, 0, POS.rani.z);
  rani.set({ roll: 0, bob: Math.sin(t * 3) * 1.5 + (rt ? Math.sin(t * 10) * 3 : 0) + (t > PET && t < PET + 0.6 ? Math.sin((t - PET) * 30) * 4 : 0), mood: t >= Ls(8) && t < Ls(8) + 0.8 ? 'shock' : rt ? 'drama' : 'neutral', talk: spk('rani', t), blink: blink(t, 1), ribbon: t, puff: t < 3 ? t : t > PET && t < PET + 2 ? t - PET : -1, lean: rt ? Math.sin(t * 2) * 2 : 0 });
  const kt = talking('kaalu', t);
  kaalu.at(POS.kaalu.x, 0, POS.kaalu.z);
  const jump = seg(t, CATCH - 0.35, CATCH + 0.35); const jy = Math.sin(jump * Math.PI) * 0.55;
  kaalu.group.position.y = jy; kaalu.group.scale.set(1 - Math.sin(jump * Math.PI) * 0.06, 1 + Math.sin(jump * Math.PI) * 0.1, 1);
  kaalu.set({ tail: t * (kt ? 9 : 6), ear: t * 2.2 + (kt ? Math.sin(t * 9) : 0), jowl: kt ? Math.sin(t * 22) : Math.sin(t * 3) * 0.3, talk: spk('kaalu', t), blink: blink(t, 2), mood: t > Ls(9) && t < Le(9) ? 'angry' : kt ? 'smug' : 'neutral', sit: t > Ls(12) ? 1 : 0, bob: Math.sin(t * 2.6) * 2 });
  const chv = t > Ls(7) - 0.2 && t < Ls(10);
  chintu.group.visible = chv; chintu.at(POS.chintu.x, 0, POS.chintu.z);
  chintu.set({ mood: 'smug', blink: blink(t, 0.7), talk: spk('chintu', t), armL: talking('chintu', t) ? [60 + Math.sin(t * 5) * 25, 40] : [10, 8], armR: [120, 30 + Math.sin(t * 3) * 8], holdR: PROPS.selfie, v: 's', bob: Math.sin(t * 2.2 + 1) * 3 });
}

// ---------- camera ----------
const subj = (s) => { if (s.at === 'river') return Wd.RIVER.clone(); if (s.at === 'bridge') return V3(2, 0, 7.5); if (s.who === 'tank') return V3(POS.rani.x + 0.4, 1.2, POS.rani.z); if (s.who === 'bus') return V3(lerp(POS.kaalu.x, 3, 0.5), 1.2, 7);
  const p = POS[s.who] || POS.laddu; const h = { laddu: 1.6, rani: 0.9, kaalu: 0.7, chintu: 1.6 }[s.who] || 1.2; const dx = s.kind === 'close' ? ({ rani: 0.75, kaalu: 0.45 }[s.who] || 0) : 0; return V3(p.x + dx, h, p.z); };
function setCam(s, lt, d, t) {
  const k = eio(clamp(lt / d)); const tgt = subj(s);
  if (s.kind === 'top') { const r = lerp(0, 0.45, k); cam.fov = 30; cam.position.set(tgt.x + Math.sin(r) * 2, s.d - k * 20, tgt.z + 6 + Math.cos(r) * 2); cam.up.set(Math.sin(r), 0, -Math.cos(r)); cam.lookAt(tgt.x, 0, tgt.z); cam.up.set(0, 1, 0); }
  else {
    const az = s.az + (s.orbit || 0) * (k - 0.5); const el = s.kind === 'close' ? (s.low ? 0.12 : 0.2) : s.el; const dist = (s.d || 10) + (s.dolly || 0) * k - (s.push || 0) * k;
    cam.fov = s.kind === 'close' ? 32 : 28;
    cam.position.set(tgt.x + Math.sin(az) * Math.cos(el) * dist, tgt.y + Math.sin(el) * dist, tgt.z + Math.cos(az) * Math.cos(el) * dist);
    const aim = tgt.clone(); if (s.kind === 'close') aim.y -= 0.15;
    if (s.shake) { const a = Math.max(0, 1 - Math.abs(t - CATCH) * 3) * 0.08; cam.position.x += Math.sin(t * 61) * a; cam.position.y += Math.cos(t * 53) * a; }
    if (s.whip) { const w = 1 - eo(clamp(lt / 0.3)); cam.position.x += w * 3; }
    cam.lookAt(aim);
  }
  cam.updateProjectionMatrix();
  const fwd = new THREE.Vector3(); cam.getWorldDirection(fwd); const sa = Math.atan2(-fwd.x, -fwd.z) + 0.7;
  const span = s.kind === 'close' ? 12 : s.kind === 'mid' ? 25 : 80;
  Wd.sun.position.set(tgt.x + Math.sin(sa) * 60, 70, tgt.z + Math.cos(sa) * 60); Wd.sun.target.position.copy(tgt); Wd.sun.target.updateMatrixWorld();
  const sc = Wd.sun.shadow.camera; sc.left = -span; sc.right = span; sc.top = span; sc.bottom = -span; sc.near = 1; sc.far = 260; sc.updateProjectionMatrix();
  [laddu, chintu, rani, kaalu].forEach((p) => p.face(cam));
  for (const p of Wd.pil) { const v = p.m.position.distanceTo(cam.position) > 4.5; p.m.visible = v; p.hd.visible = v; }
  return tgt;
}

// ---------- tilt-shift post ----------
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
  md.clearRect(0, 0, W, H); md.drawImage(B1, 0, 0, W, H); mask(md, half * 1.9, half * 1.2); ctx.filter = GRADE; ctx.drawImage(MID, 0, 0);
  sp.clearRect(0, 0, W, H); sp.drawImage(GL, 0, 0, W, H); mask(sp, half, half * 0.7); ctx.drawImage(SHP, 0, 0);
  ctx.filter = 'none';
  const v = ctx.createRadialGradient(540, 900, 420, 540, 960, 1250); v.addColorStop(0, 'rgba(10,20,50,0)'); v.addColorStop(1, 'rgba(10,20,50,0.30)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}

// ---------- 2D overlays ----------
const DEV = "'Noto Sans Devanagari'";
function badge(t) {
  const ch = t - PET; const pulse = ch >= 0 && ch < 0.6 ? Math.sin(ch / 0.6 * Math.PI) : 0;
  ctx.save(); ctx.translate(W - 36, 150); ctx.scale(1 + pulse * 0.15, 1 + pulse * 0.15); ctx.font = `900 46px ${DEV}`; const s1 = 'राज्य 1/36 · जेब ', s2 = '₹' + money(t); const w = ctx.measureText(s1 + s2).width + 64;
  ctx.fillStyle = '#FFD60A'; ctx.strokeStyle = '#111'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w, -46, w, 92, 14); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-w + 9, -37, w - 18, 74, 9); ctx.stroke();
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#C8102E'; ctx.fillText(s2, -32, 4); ctx.fillStyle = '#111'; ctx.fillText(s1, -32 - ctx.measureText(s2).width, 4); ctx.restore();
}
function clock(real) { ctx.save(); ctx.font = '700 30px monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const s = real ? '×1  REAL TIME' : '×24 TIME-LAPSE'; const w = ctx.measureText(s).width + 36; ctx.fillStyle = 'rgba(15,15,25,0.72)'; ctx.beginPath(); ctx.roundRect(36, 250, w, 48, 10); ctx.fill(); ctx.fillStyle = real ? '#FF5A5F' : '#7CFFB2'; ctx.fillText(s, 54, 275); ctx.restore(); }
function bigText(txt, x, y, size, fill, stroke, sc = 1, rot = 0) { if (sc <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `900 ${size}px ${DEV}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.22; ctx.strokeStyle = stroke; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
const NAMES = { laddu: ['लड्डू अन्ना', '#FFD60A'], rani: ['रानी', '#FF7AC6'], chintu: ['चिंटू', '#5EE7FF'], amma: ['अम्मा', '#FFB0B0'], kaalu: ['कालू', '#D3B3FF'], laxmi: ['लक्ष्मी (वारंगल)', '#8CF2E8'] };
const firstInScene = new Set(); { const seen = new Set(); LINES.forEach((l, i) => { const k = SCENE_OF(i) + l.who; if (!seen.has(k)) { seen.add(k); firstInScene.add(i); } }); }
const CHUNKS = []; LINES.forEach((l, i) => { const ws = WORDS.filter((w) => w.line === i); for (let k = 0; k < ws.length;) { let n = Math.min(4, ws.length - k); if (ws.length - k - n === 1) n = Math.min(ws.length - k, n + 1) > 4 ? 3 : n + 1; const part = ws.slice(k, k + n); CHUNKS.push({ line: i, words: part, s: part[0].s - 0.05, e: k + n < ws.length ? ws[k + n].s - 0.05 : l.end + 0.12 }); k += n; } });
function caption(t) {
  const c = CHUNKS.find((c) => t >= c.s && t < c.e); if (!c) return; const y = 1500;
  ctx.save(); ctx.font = `900 76px ${DEV}`; ctx.textBaseline = 'middle';
  const gap = 22; const widths = c.words.map((w) => ctx.measureText(w.w).width); let tw = widths.reduce((a, b) => a + b, 0) + gap * (c.words.length - 1);
  let sc = Math.min(1, 940 / tw); const pw = tw * sc + 80, ph = 130; const pop = eob(clamp((t - c.s) / 0.15)) * 0.1 + 0.9;
  ctx.translate(540, y); ctx.scale(pop, pop);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.roundRect(-pw / 2 + 8, -ph / 2 + 10, pw, ph, 18); ctx.fill();
  ctx.fillStyle = '#0A7A3D'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, 18); ctx.fill(); ctx.stroke();
  ctx.scale(sc, sc); let x = -tw / 2;
  c.words.forEach((w, i) => { const on = t >= w.s - 0.03; ctx.fillStyle = on && t < (c.words[i + 1]?.s ?? c.e) ? '#FFE14D' : '#FFFFFF'; ctx.textAlign = 'left'; ctx.fillText(w.w, x, 6); x += widths[i] + gap; });
  ctx.restore();
  if (firstInScene.has(c.line) && c === CHUNKS.find((k) => k.line === c.line)) { const [nm, col] = NAMES[LINES[c.line].who]; ctx.save(); ctx.font = `900 50px ${DEV}`; const w = ctx.measureText(nm).width + 50; const s = eob(clamp((t - c.s) / 0.2)); ctx.translate(540 - pw * pop / 2 + w / 2, y - ph / 2 - 40); ctx.scale(s, s); ctx.fillStyle = '#1B1B24'; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -36, w, 72, 36); ctx.fill(); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(nm, 0, 4); ctx.restore(); }
}
const CALLER = document.createElement('canvas'); CALLER.width = 512; CALLER.height = 1024; const am = CALLER.getContext('2d');
function phone(x, y, w, h, fn) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#16161E'; ctx.beginPath(); ctx.roundRect(-w / 2 - 22, -h / 2 - 60, w + 44, h + 150, 40); ctx.fill(); ctx.strokeStyle = '#555'; ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.clip(); fn(w, h); ctx.restore(); }
function callCard(t, lt, who) {
  const s = eob(clamp(lt / 0.35)); const isA = who === 'amma';
  ctx.save(); ctx.translate(540, 800); ctx.scale(s, s); ctx.rotate(isA ? -0.03 : 0.03);
  phone(0, 0, 520, 620, (w, h) => { const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, isA ? '#FFE3A3' : '#B8F5EE'); g.addColorStop(1, isA ? '#FF9DB5' : '#FFD3F0'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
    am.setTransform(1, 0, 0, 1, 0, 0); am.clearRect(0, 0, 512, 1024); drawToon(am, isA ? LOOK.amma : LAXMI, { mood: isA ? 'worried' : 'happy', blink: blink(t, 0.3), talk: spk(who, t), armL: isA ? [10, 8] : [50 + Math.sin(t * 4) * 25, 50], armR: [130, 120], holdR: PROPS.phone, bob: Math.sin(t * 2) * 3 });
    ctx.drawImage(CALLER, -300, -h / 2 - 20, 600, 1200);
    if (isA) for (let i = 0; i < 4; i++) { ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-w / 2 + 60 + i * 30, -h / 2); ctx.lineTo(-w / 2 + 120 + i * 18, -h / 2 + 140 + i * 20); ctx.stroke(); }
    else { // green bangle in the corner + a voice-note waveform
      ctx.save(); ctx.translate(150, -200); ctx.rotate(t * 0.8); ctx.strokeStyle = '#18B85A'; ctx.lineWidth = 22; ctx.beginPath(); ctx.ellipse(0, 0, 70, 70, 0, 0, 7); ctx.stroke(); ctx.strokeStyle = '#FFE14D'; ctx.lineWidth = 5; ctx.setLineDash([10, 14]); ctx.beginPath(); ctx.ellipse(0, 0, 70, 70, 0, 0, 7); ctx.stroke(); ctx.restore();
      ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(-w / 2, h / 2 - 90, w, 90); for (let i = 0; i < 40; i++) { const a = 8 + Math.abs(Math.sin(i * 1.7 + t * 9)) * 30 * (spk('laxmi', t) > 0 ? 1 : 0.2); ctx.fillStyle = i / 40 < clamp(lt / 5.5) ? '#7CFFB2' : '#FFFFFF'; ctx.fillRect(-w / 2 + 30 + i * 11.5, h / 2 - 45 - a / 2, 7, a); } }
  });
  ctx.font = `900 46px ${DEV}`; ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.fillText(isA ? '📞 अम्मा' : '🎤 लक्ष्मी · वॉइस नोट', 0, 390); ctx.restore();
}
const LIST = ['चारमीनार / पुराना शहर', 'वारंगल किला', 'रामप्पा मंदिर', 'लक्नावरम झील', 'बोगता झरना', 'भद्राचलम'];
function diary(t, lt) {
  const s = eob(clamp(lt / 0.3)); ctx.save(); ctx.translate(540, 820); ctx.scale(s, s); ctx.rotate(-0.04);
  ctx.fillStyle = '#5A3A22'; ctx.beginPath(); ctx.roundRect(-400, -470, 800, 940, 26); ctx.fill();
  ctx.fillStyle = '#FFF4DA'; ctx.beginPath(); ctx.roundRect(-370, -440, 740, 880, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(80,120,200,0.35)'; ctx.lineWidth = 2; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(-350, -330 + i * 66); ctx.lineTo(350, -330 + i * 66); ctx.stroke(); }
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#7B2D12'; ctx.font = `900 62px ${DEV}`; ctx.fillText('अब्बा की लिस्ट', -320, -370);
  ctx.font = `700 50px ${DEV}`; LIST.forEach((x, i) => { ctx.fillStyle = '#2A2A40'; ctx.fillText(x, -250, -262 + i * 66); ctx.strokeStyle = '#1BA34A'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-320, -266 + i * 66); ctx.lineTo(-300, -246 + i * 66); ctx.lineTo(-268, -290 + i * 66); ctx.stroke(); });
  ctx.font = `900 84px ${DEV}`; ctx.fillStyle = '#C8102E'; ctx.fillText('तेलंगाना', -250, 250);
  const tk = seg(t, TICK - 0.05, TICK + 0.35); if (tk > 0) { ctx.strokeStyle = '#1BA34A'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); const p1 = [-330, 240], p2 = [-280, 300], p3 = [-170, 150]; const k1 = clamp(tk * 2), k2 = clamp(tk * 2 - 1); ctx.moveTo(...p1); ctx.lineTo(lerp(p1[0], p2[0], k1), lerp(p1[1], p2[1], k1)); if (k2 > 0) ctx.lineTo(lerp(p2[0], p3[0], k2), lerp(p2[1], p3[1], k2)); ctx.stroke(); }
  if (t > TICK + 0.3) { ctx.save(); ctx.translate(200, 340); ctx.rotate(-0.15); ctx.scale(eob(seg(t, TICK + 0.3, TICK + 0.55)), eob(seg(t, TICK + 0.3, TICK + 0.55))); ctx.strokeStyle = '#C8102E'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-150, -55, 300, 110, 14); ctx.stroke(); ctx.fillStyle = '#C8102E'; ctx.font = `900 64px ${DEV}`; ctx.textAlign = 'center'; ctx.fillText('पूरा!', 0, 6); ctx.restore(); }
  ctx.restore();
}
function voteCard(t, lt) {
  const s = eob(clamp(lt / 0.35)); ctx.save(); ctx.translate(540, 700); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(20,16,40,0.88)'; ctx.beginPath(); ctx.roundRect(-460, -330, 920, 660, 36); ctx.fill(); ctx.strokeStyle = '#FFD60A'; ctx.lineWidth = 8; ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFD60A'; ctx.font = `900 70px ${DEV}`; ctx.fillText('आप बताओ!', 0, -240);
  const opt = (y, col, txt, k) => { const sc = eob(clamp(k)) * (1 + 0.03 * Math.sin(t * 6 + y)); ctx.save(); ctx.translate(0, y); ctx.scale(sc, sc); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-400, -80, 800, 160, 80); ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = 6; ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.font = `900 60px ${DEV}`; ctx.fillText(txt, 0, 6); ctx.restore(); };
  opt(-60, '#1E88E5', '🌊 आंध्र का समंदर', (lt - 0.3) / 0.3); opt(150, '#2E9E44', '🌳 छत्तीसगढ़ के जंगल', (lt - 0.6) / 0.3);
  ctx.fillStyle = '#FFFFFF'; ctx.font = `700 44px ${DEV}`; ctx.fillText('👇 कमेंट करो', 0, 280); ctx.restore();
}

// ---------- frame ----------
function render(t) {
  t = clamp(t, 0, DUR - 1e-4);
  let si = SH.length - 1; while (si > 0 && SH[si].t0 > t) si--; const s = SH[si]; const end = si < SH.length - 1 ? SH[si + 1].t0 : DUR; const lt = t - s.t0, d = end - s.t0;
  const { tw, real } = worldTime(t);
  stage(t); Wd.tick(tw, t);
  // keep time-lapse cars off the SUV and bus
  for (const o of scene.children) if (o.isGroup && o !== Wd.suv && o !== Wd.bus && Math.abs(o.position.z - 10.1) < 0.01) { const nb = Math.abs(o.position.x - Wd.bus.position.x) < 7 || Math.abs(o.position.x - Wd.suv.position.x) < 5; o.visible = !nb; }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  if (s.kind === 'phone' || s.kind === 'voice' || s.kind === 'diary') {
    setCam({ kind: 'mid', who: 'laddu', az: 0.1, el: 0.5, d: 14 + lt * 0.8 }, lt, d, t); renderer.render(scene, cam); tilt(300, 40);
    ctx.fillStyle = 'rgba(20,10,40,0.35)'; ctx.fillRect(0, 0, W, H);
    if (s.kind === 'phone') callCard(t, lt, 'amma'); else if (s.kind === 'voice') callCard(t, lt, 'laxmi'); else diary(t, lt);
  } else if (s.kind === 'vote') {
    setCam({ kind: 'close', who: 'kaalu', az: 0.2, d: 5 + lt * 0.3, low: true }, lt, d, t); renderer.render(scene, cam); tilt(1250, 240); voteCard(t, lt);
  } else {
    const tgt = setCam(s, lt, d, t); renderer.render(scene, cam);
    const p = tgt.clone().project(cam); const by = clamp((1 - p.y) / 2 * H, 200, 1700);
    const half = s.kind === 'close' ? 260 : s.kind === 'mid' ? 190 : s.kind === 'top' ? 200 : 130;
    tilt(by, half);
  }
  if (t < 2.4) { const k = eob(clamp(t / 0.25)); bigText('आख़िरी दिन!', 540, 1120, 140, '#FFE14D', '#C8102E', k * (1 + 0.04 * Math.sin(t * 8)), -0.05); bigText('तेलंगाना', 540, 1290, 96, '#FFFFFF', '#0A7A3D', eob(clamp((t - 0.2) / 0.3)), 0.03); }
  if (t > Ls(6) + 0.2 && t < Le(6)) { const k = eob(clamp((t - Ls(6) - 0.2) / 0.3)); ctx.save(); ctx.translate(540, 420); ctx.scale(k, k); ctx.font = `900 60px ${DEV}`; const s1 = 'गोदावरी नदी', s2 = 'गंगा के बाद भारत की दूसरी सबसे लंबी'; const w = Math.max(ctx.measureText(s1).width, (ctx.font = `700 46px ${DEV}`, ctx.measureText(s2).width)) + 80; ctx.fillStyle = '#0A7A3D'; ctx.strokeStyle = '#FFF'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w / 2, -95, w, 190, 16); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `900 60px ${DEV}`; ctx.fillText(s1, 0, -36); ctx.font = `700 46px ${DEV}`; ctx.fillStyle = '#FFE14D'; ctx.fillText(s2, 0, 44); ctx.restore(); }
  if (t > PET && t < PET + 1.3) bigText('-₹10 ⛽', 760, 760 + (t - PET) * 60, 96, '#FF5A5F', '#3D0B0B', eob(clamp((t - PET) / 0.2)));
  if (t > CATCH - 0.05 && t < CATCH + 1.0) bigText('लपक!', 720, 760, 130, '#FFFFFF', '#C8102E', eob(clamp((t - CATCH) / 0.15)), 0.15);
  clock(real); badge(t); caption(t);
  const fade = clamp((DUR - t) / 0.4); if (fade < 1) { ctx.fillStyle = '#000'; ctx.globalAlpha = 1 - fade; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}

window.DUR = DUR; window.render = render;
window.EV = SH.map((s) => ({ t: +s.t0.toFixed(3), type: 'cut', kind: s.kind })).concat([{ t: CATCH, type: 'clink' }, { t: PET, type: 'coin' }, { t: TICK, type: 'coin' }]);
window.TEXTS = () => [];
await document.fonts.load(`900 80px ${DEV}`); await document.fonts.load(`700 80px ${DEV}`);
render(0); window.READY = true;
