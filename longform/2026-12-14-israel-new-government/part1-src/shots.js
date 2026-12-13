// PART 1 of "Netanyahu Is Out. What Changes for Israel, Gaza and India?" — the shot list.
// A shot: { id, at, cam: [cx, cy], zoom, note, still, draw(lt, d, t) } · lt = time in shot, d = shot length.
// Keep everything important between y 80 and 930: the subtitle strip sits at y 965-1035.
// Colours never code a party or a country: FOR = brand purple, AGAINST = pink, ABSTAIN = yellow, camps = purple / cyan, all labelled in words.
// No flags, no faces, no party symbols. People are faceless paper-cut silhouettes with typed name tags.
import { ctx, C, F, W, H, clamp, lerp, seg, eo, eio, eob, rnd, TAU, jit, hand, text, measure, sheet, fillAll, circle } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots(script = {}) {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +Math.max(0, t).toFixed(3), type, ...o });
  const INTRO = script.intro !== false && script.part === 1;
  const cut = (i) => (i === 0 && !INTRO ? 0 : L(i) - 0.12);
  const w = (word, line) => Wd(word, line);
  const shot = (id, line, note, draw, o = {}) => { const st = cut(line); add({ id, at: st, note, draw: (lt, d, t) => draw(lt, d, t, st), ...o }); cue(st, 'paper', { gain: 0.8 }); return st; };
  const pop = (p, x, y, fn) => { if (p <= 0) return; const s = lerp(0.6, 1, eob(clamp(p))); ctx.save(); ctx.globalAlpha = clamp(p * 3); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); fn(); ctx.restore(); };
  const head = (str, y = 140, size = 64, color = C.ink, p = 1) => text(str, 960, y, { font: F.head, weight: '700', size, color, align: 'center', spacing: 3, p });
  const tagBox = (str, x, y, { size = 40, fg = C.ink, bg = C.white, p = 1 } = {}) => pop(p, x, y, () => { const tw = measure(str, F.head, size, '700') + 40 + str.length * 2; ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x - tw / 2 + 6, y - size * 0.75 + 8, tw, size * 1.5); ctx.fillStyle = bg; ctx.fillRect(x - tw / 2, y - size * 0.75, tw, size * 1.5); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x - tw / 2, y - size * 0.75, tw, size * 1.5); text(str, x, y + 2, { font: F.head, weight: '700', size, color: fg, align: 'center', spacing: 2 }); });
  const tagPerson = (x, y, s, color, seed, tag, tsize = 34, p = 1) => pop(p, x, y, () => { K.person(x, y, s, color, seed); if (tag) tagBox(tag, x, y + 48 * s + tsize * 0.75 + 8, { size: tsize }); });
  const glow = (x, y, r, rgb, a = 0.45) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400); };
  const banner = (str, y, p, { bg = C.yellow, fg = C.ink, size = 82, wd = 1440, rot = -0.02, x = 960 } = {}) => pop(p, x, y, () => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-wd / 2 + 10, -size * 0.85 + 12, wd, size * 1.7); ctx.fillStyle = bg; ctx.fillRect(-wd / 2, -size * 0.85, wd, size * 1.7); ctx.restore(); text(str, x, y + 4, { font: F.head, weight: '700', size, color: fg, align: 'center', rot, maxW: wd - 40 }); });
  const badge = (str, sub, x, y, p, { bg = C.pink, fg = C.white, size = 110, rot = 0.06, wd = 420, ht = 250 } = {}) => pop(p, x, y, () => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-wd / 2 + 10, -ht / 2 + 12, wd, ht); ctx.fillStyle = bg; ctx.fillRect(-wd / 2, -ht / 2, wd, ht); ctx.restore();
    text(str, x, y - (sub ? 30 : 0), { font: F.head, weight: '700', size, color: fg, align: 'center', rot, maxW: wd - 30 }); if (sub) text(sub, x, y + 70, { font: F.marker, size: 46, color: fg === C.ink ? C.red : C.yellow, align: 'center', rot, maxW: wd - 30 }); });

  // ── the Knesset: 120 seats in a hemicycle, coloured in labelled groups from left to right ──
  const SEATS = (() => { const rows = 7, rIn = 0.42, radii = []; for (let r = 0; r < rows; r++) radii.push(lerp(rIn, 1, r / (rows - 1)));
    const sum = radii.reduce((a, b) => a + b, 0), out = []; let left = 120;
    radii.forEach((rr, i) => { const k = i === rows - 1 ? left : Math.round(120 * rr / sum); left -= k; for (let j = 0; j < k; j++) out.push([Math.PI + (k > 1 ? j / (k - 1) : 0.5) * Math.PI, rr]); });
    out.sort((p, q) => p[0] - q[0] || p[1] - q[1]); return out; })();
  const knesset = (cx, cy, R, groups, p = 1, { dot = 0 } = {}) => {
    const shown = Math.floor(120 * clamp(p)); const d = dot || R * 0.042;
    const col = []; groups.forEach(([n, c]) => { for (let i = 0; i < n; i++) col.push(c); });
    SEATS.forEach(([a, rr], i) => { if (i >= shown || !col[i]) return;
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rr * R + 3, cy + Math.sin(a) * rr * R + 5, d, 0, TAU); ctx.fill();
      circle(cx + Math.cos(a) * rr * R + jit(i, 0.5), cy + Math.sin(a) * rr * R + jit(i + 7, 0.5), d, col[i]); });
  };
  // ── a revolving door (front view), panels turn with angle a ──
  const revolvingDoor = (x, y, s, a, label = '') => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-250 + 12, -290 + 14, 500, 590);
    ctx.fillStyle = C.kraft; ctx.fillRect(-270, -380, 540, 90);
    text(label, 0, -335, { font: F.head, weight: '700', size: 44, color: C.white, align: 'center', spacing: 3, maxW: 500 });
    ctx.fillStyle = 'rgba(34,211,238,0.22)'; ctx.fillRect(-250, -290, 500, 590);
    for (let k = 0; k < 4; k++) { const ang = a + k * Math.PI / 2, px = Math.sin(ang) * 240, depth = Math.cos(ang);
      if (depth < 0) continue; ctx.globalAlpha = 0.35 + 0.5 * depth; ctx.fillStyle = k % 2 ? C.cyan : '#C9A2F2'; ctx.fillRect(Math.min(0, px), -280, Math.abs(px), 570); ctx.globalAlpha = 1;
      hand([[px, -280], [px, 290]], C.ink, 6, 1, 70 + k); }
    hand([[-250, -290], [-250, 300]], C.ink, 8, 1, 61); hand([[250, -290], [250, 300]], C.ink, 8, 1, 62); hand([[-260, 300], [260, 300]], C.ink, 8, 1, 63);
    hand([[0, -290], [0, 300]], C.ink, 7, 1, 80);
    ctx.restore();
  };
  const podium = (x, y, s = 1, label = '') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-150 + 10, 0 + 12, 300, 260);
    ctx.fillStyle = C.kraft; ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(170, 0); ctx.lineTo(140, 260); ctx.lineTo(-140, 260); ctx.closePath(); ctx.fill();
    hand([[-170, 0], [170, 0], [140, 260], [-140, 260], [-170, 0]], C.ink, 5, 1, 91);
    hand([[60, 0], [110, -90]], C.ink, 5, 1, 92); circle(112, -96, 12, C.ink);
    if (label) text(label, 0, 120, { font: F.head, weight: '700', size: 40, color: C.white, align: 'center', maxW: 260 });
    ctx.restore(); };
  const bar = (x, base, v, scale, color, label, p, { wd = 170, num = true } = {}) => { const h = v * scale * eo(clamp(p)); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x - wd / 2 + 8, base - h + 10, wd, h); ctx.fillStyle = color; ctx.fillRect(x - wd / 2, base - h, wd, h);
    hand([[x - wd / 2, base - h], [x + wd / 2, base - h]], C.ink, 4, 1, x); if (num && p > 0 && h > 90) text(String(Math.round(v * eo(clamp(p)))), x, base - h + 56, { font: F.head, weight: '700', size: 80, color: C.white, align: 'center' });
    text(label, x, base + 44, { font: F.head, weight: '700', size: 38, color: C.white, align: 'center', maxW: wd + 120 }); };
  const line61 = (x0, x1, y, p, label = '61 = MAJORITY') => { if (p <= 0) return; ctx.setLineDash([22, 14]); hand([[x0, y], [x1, y]], C.yellow, 7, clamp(p), 611, 0.6); ctx.setLineDash([]); text(label, x1 + 20, y, { font: F.marker, size: 46, color: C.yellow, p: seg(p, 0.5, 1) }); };
  const magnifier = (x, y, s, rot = -0.6) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = 'rgba(34,211,238,0.25)'; ctx.beginPath(); ctx.arc(0, 0, 90, 0, TAU); ctx.fill();
    const pts = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * TAU; pts.push([Math.cos(a) * 90, Math.sin(a) * 90]); } hand(pts, C.ink, 12, 1, 991); ctx.fillStyle = C.kraft; ctx.fillRect(84, -18, 170, 36); ctx.restore(); };
  const fbig = (str, x, y, p = 1, size = 64) => str.split('\n').forEach((l, i, a) => text(l, x, y + (i - (a.length - 1) / 2) * size * 1.1, { font: F.head, weight: '700', size, color: C.white, align: 'center', p: clamp(p * 2), maxW: 400 }));
  const FOR = C.red, AGN = C.pink, ABS = C.yellow, CAMP_A = '#A45CF0', CAMP_B = C.cyan;

  // ══ CHANNEL TITLE CARD ══
  if (INTRO) { add({ id: 'S_IN', at: 0, still: true, zoom: 0.02, note: 'Next Week title card', draw: (lt) => K.intro(lt, script.title, {}) });
    cue(0.2, 'stamp'); cue(0.55, 'sting'); cue(0.6, 'marker', { dur: 0.6 }); cue(1.3, 'type', { dur: 1.2 }); }

  // ══ COLD OPEN ══════════════════════════════════════════════════════
  { const st = shot('S00', 0, 'HOOK: giant glowing Knesset hemicycle fills 58 FOR / 12 / 50 AGAINST; banner NETANYAHU IS OUT', (lt, d, t, st) => {
      K.desk(); glow(960, 640, 1000, '142,63,214', 0.55); glow(1500, 300, 600, '255,62,165', 0.35);
      const f = w('fifty-eight', 0) - st;
      knesset(960, 880, 580, [[58, FOR], [12, ABS], [50, AGN]], seg(lt, 0.1, f + 0.6), { dot: 27 });
      K.counter(840, 770, 0, 58, seg(lt, f, f + 0.8), { size: 150, color: C.white });
      K.counter(1080, 770, 0, 50, seg(lt, f + 0.3, f + 1.1), { size: 150, color: C.white });
      text('vs', 960, 770, { font: F.marker, size: 80, color: C.yellow, align: 'center', p: seg(lt, f + 0.3, f + 0.6) });
      [['FOR', 840], ['AGAINST', 1080]].forEach(([s, x], i) => text(s, x, 870, { font: F.head, weight: '700', size: 44, color: C.white, align: 'center', p: seg(lt, f + 0.6 + i * 0.3, f + 1.0 + i * 0.3) }));
      const n = w('stopped', 0) - st;
      banner('NETANYAHU IS OUT', 150, seg(lt, n - 0.2, n + 0.3), { size: 104, wd: 1180 });
    }, { cam: [960, 560], zoom: 0.07 });
    cue(st + 0.2, 'thud', { gain: 0.6 }); cue(w('fifty-eight', 0), 'pop', { gain: 0.6 }); cue(w('stopped', 0) - 0.1, 'stamp'); }

  { const st = shot('S01', 1, 'joke: revolving door spins, sticky ALSO JUNE 2021, badge AGAIN', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 800, '34,211,238', 0.35);
      revolvingDoor(820, 590, 0.95, lt * 2.4, "PRIME MINISTER'S OFFICE");
      pop(seg(lt, 0.4, 0.8), 1500, 330, () => K.sticky(1500, 330, 'ALSO\nJUNE 2021', { rot: 0.08, color: C.yellow }));
      badge('AGAIN', '', 1500, 720, seg(lt, 0.9, 1.3), { size: 120, wd: 380, ht: 180, rot: -0.07 });
    }, { zoom: 0.05 }); cue(st + 0.2, 'slide', { dur: 1.2, gain: 0.5 }); cue(st + 0.9, 'stamp', { gain: 0.6 }); }

  { const st = shot('S02', 2, 'Eisenkot silhouette, 15th PRIME MINISTER counter, sticky EX-ARMY CHIEF', (lt, d, t, st) => {
      K.page(0.006, 3); glow(960, 480, 700, '255,214,10', 0.25);
      tagPerson(600, 520, 3.2, C.ink, 4, 'GADI EISENKOT', 48, seg(lt, 0, 0.5));
      const f = w('fifteenth', 2) - st;
      K.counter(1300, 400, 0, 15, seg(lt, f - 0.4, f + 0.3), { size: 260, color: C.red, suffix: 'th' });
      text('PRIME MINISTER', 1300, 580, { font: F.head, weight: '700', size: 70, align: 'center', p: seg(lt, f, f + 0.6) });
      const a = w('former', 2) - st; pop(seg(lt, a, a + 0.4), 1340, 780, () => K.sticky(1340, 780, 'EX-ARMY\nCHIEF', { rot: -0.06, s: 0.75, color: C.cyan }));
    }, { zoom: 0.06 }); cue(w('fifteenth', 2) - 0.2, 'pop', { gain: 0.6 }); }

  { const st = shot('S03', 3, "lines 3-5: bar 58 under the 61 line; RA'AM prop from outside; one own-party MP votes NO", (lt, d, t, st) => {
      K.desk(); glow(960, 600, 900, '142,63,214', 0.45);
      line61(260, 1060, 352, seg(lt, 0.2, 0.8));
      bar(520, 840, 58, 8, FOR, 'GOVERNMENT', seg(lt, 0.1, 0.9), { wd: 260 });
      const m = w('majority', 3) - st; K.stamp('NO MAJORITY', 940, 470, { size: 76, p: seg(lt, m - 0.1, m + 0.5), rot: -0.1 });
      const o = L(4) - st;
      pop(seg(lt, o, o + 0.5), 1000, 700, () => { hand([[680, 560], [1000, 790]], C.yellow, 18, 1, 31); tagBox("RA'AM", 1120, 820, { size: 46, bg: C.yellow }); text('(not in the government)', 1120, 900, { font: F.type, size: 30, color: C.white, align: 'center' }); });
      const a = L(5) - st;
      pop(seg(lt, a, a + 0.5), 1560, 420, () => { K.person(1560, 420, 2.0, C.pink, 9); tagBox('OWN PARTY MP', 1560, 560, { size: 34 }); tagBox('VOTED NO', 1560, 230, { size: 44, bg: C.pink, fg: C.white }); });
    }, { zoom: 0.05 }); cue(w('majority', 3), 'stamp'); cue(L(4), 'slide', { dur: 0.5 }); cue(L(5) + 0.1, 'pop'); }

  { const st = shot('S06', 6, 'joke: tidy INDIAN COALITIONS chart vs tangled ISRAELI COALITIONS scribble', (lt, d, t, st) => {
      K.page(-0.006, 6);
      sheet(520, 500, 660, 640, { color: C.white, seed: 61, torn: '' }); sheet(1400, 500, 660, 640, { color: C.white, seed: 62, torn: '', rot: 0.02 });
      text('INDIAN COALITIONS', 520, 240, { font: F.head, weight: '700', size: 50, align: 'center' }); text('ISRAELI COALITIONS', 1400, 240, { font: F.head, weight: '700', size: 50, align: 'center' });
      const p1 = seg(lt, 0.2, 1.2); [[400, 400], [640, 400], [400, 620], [640, 620]].forEach(([x, y], i) => circle(x, y, 46, ['#FFD60A', '#FF3EA5', '#22D3EE', '#C9A2F2'][i]));
      hand([[400, 400], [640, 400], [640, 620], [400, 620], [400, 400]], C.ink, 5, p1, 601);
      const pts = []; for (let i = 0; i < 46; i++) pts.push([1400 + (rnd(i * 3.1) - 0.5) * 520, 520 + (rnd(i * 7.7) - 0.5) * 440]);
      hand(pts, C.red, 5, seg(lt, 0.6, 2.4), 602, 2);
      [[1250, 420, '#FFD60A'], [1560, 380, '#FF3EA5'], [1300, 640, '#22D3EE'], [1600, 650, '#C9A2F2'], [1450, 520, '#FF5A5F'], [1180, 560, '#FFD60A']].forEach(([x, y, c], i) => pop(seg(lt, 0.8 + i * 0.15, 1.1 + i * 0.15), x, y, () => circle(x, y, 34, c)));
      const ti = w('tidy', 6) - st; badge('TIDY?!', '', 520, 800, seg(lt, ti, ti + 0.4), { size: 70, wd: 280, ht: 120, bg: C.yellow, fg: C.ink, rot: -0.08 });
    }, { zoom: 0.05 }); cue(st + 0.6, 'marker', { dur: 1.6, gain: 0.6 }); cue(w('tidy', 6), 'pop'); }

  { const st = shot('S07', 7, "agenda card TODAY: 1-6, items appear as they're said", (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '255,62,165', 0.35);
      sheet(960, 500, 1300, 830, { color: C.white, seed: 71, torn: '', lines: true });
      text('TODAY', 960, 150, { font: F.head, weight: '700', size: 84, align: 'center', color: C.red, spacing: 8 });
      const items = [['How Netanyahu lost', 8, 'one'], ['Who is in charge now', 8, 'two'], ['The October 7 inquiry', 9, 'three'], ['Gaza, Iran & Washington', 9, 'four'], ["Netanyahu's next move", 10, 'five'], ['Why it matters to India', 10, 'six']];
      const cols = ['#8E3FD6', '#FF3EA5', '#1FB8D6', '#FFD60A', '#FF5A5F', '#A45CF0'];
      items.forEach(([s, ln, wd], i) => { const tt = w(wd, ln) - st, y = 260 + i * 108, x = 420;
        pop(seg(lt, tt - 0.1, tt + 0.3), x, y, () => { circle(x, y, 40, cols[i]); text(String(i + 1), x, y + 2, { font: F.head, weight: '700', size: 52, color: i === 3 ? C.ink : C.white, align: 'center' }); });
        text(s, x + 80, y, { font: F.type, size: 56, p: seg(lt, tt, tt + 0.8) }); });
      const ii = w('India', 10) - st; K.circleMark(1000, 800, 420, 60, seg(lt, ii, ii + 0.6), C.pink);
    }, { cam: [960, 500], zoom: 0.04 }); cue(L(8), 'type', { dur: 1 }); cue(w('three', 9), 'type', { dur: 1 }); cue(w('five', 10), 'type', { dur: 1 }); cue(w('India', 10), 'marker', { dur: 0.6 }); }

  // ══ CHAPTER 1: HOW HE LOST ═════════════════════════════════════════
  { const st = shot('S11', 11, 'chapter card 1', (lt) => K.chapter(1, 'How he lost', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S12', 12, 'calendar 27 Oct 2026 + ballot box, paper drops in', (lt, d, t, st) => {
      K.page(0.004, 12);
      text('ELECTION DAY', 960, 140, { font: F.head, weight: '700', size: 70, align: 'center', color: C.red, p: seg(lt, 0.1, 0.6) });
      pop(seg(lt, 0, 0.4), 620, 500, () => K.calendar(620, 500, 'Oct', 27, { s: 1.5, rot: -0.05, year: '2026' }));
      const y = lerp(300, 520, eo(seg(lt, 0.9, 1.6)));
      if (lt > 0.8 && lt < 1.65) { sheet(1280, y, 150, 200, { color: C.white, seed: 122, torn: '' }); K.tick(1280, y, 1, 1); }
      pop(seg(lt, 0.4, 0.8), 1280, 640, () => { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(1080 + 10, 500 + 12, 400, 330); ctx.fillStyle = C.cyan; ctx.fillRect(1080, 500, 400, 330); hand([[1080, 500], [1480, 500], [1480, 830], [1080, 830], [1080, 500]], C.ink, 6, 1, 121);
        ctx.fillStyle = C.ink; ctx.fillRect(1200, 492, 160, 18); text('BALLOT', 1280, 680, { font: F.head, weight: '700', size: 70, color: C.ink, align: 'center' }); });
    }, { zoom: 0.06 }); cue(st + 1.0, 'slide', { dur: 0.6, gain: 0.5 }); }

  { const st = shot('S13', 13, 'empty hemicycle 120 seats, counter 120, then 61 seats light yellow', (lt, d, t, st) => {
      K.desk(); glow(960, 650, 900, '142,63,214', 0.4);
      text('THE KNESSET', 960, 150, { font: F.head, weight: '700', size: 74, color: C.white, align: 'center', spacing: 6, p: seg(lt, 0.2, 0.8) });
      const s = w('sixty-one', 13) - st;
      knesset(960, 880, 580, [[120, 'rgba(255,255,255,0.55)']], seg(lt, 0, 1.4), { dot: 27 });
      knesset(960, 880, 580, [[61, C.yellow]], seg(lt, s, s + 0.8) * 61 / 120, { dot: 27 });
      K.counter(960, 760, 0, 120, seg(lt, 0, 1.4), { size: 170, color: C.white });
      text('SEATS', 960, 870, { font: F.head, weight: '700', size: 52, color: C.white, align: 'center', p: seg(lt, 1, 1.5) });
      badge('61', 'to govern', 1600, 300, seg(lt, s + 0.4, s + 0.8), { bg: C.yellow, fg: C.ink, size: 120, wd: 340, ht: 240, rot: 0.06 });
    }, { cam: [960, 560], zoom: 0.05 }); cue(w('sixty-one', 13), 'pop'); }

  { const st = shot('S14', 14, 'hemicycle coloured: 53 NETANYAHU CAMP (violet), ~48 EISENKOT CAMP (cyan), others white', (lt, d, t, st) => {
      K.desk(); glow(960, 650, 900, '255,62,165', 0.3);
      const a = w('fifty-three', 14) - st, b = Math.min(w('forty-eight', 14) - st, a + 1.6);
      knesset(960, 880, 580, [[120, '#3A2A4A']], 1, { dot: 27 });
      knesset(960, 880, 580, [[53, CAMP_A]], seg(lt, a - 0.2, a + 0.6) * 53 / 120, { dot: 27 });
      const pb = seg(lt, b - 0.2, b + 0.6); if (pb > 0) knesset(960, 880, 580, [[72, null], [48, CAMP_B]], 72 / 120 + pb * 48 / 120, { dot: 27 });
      const po = seg(lt, b + 0.6, b + 1.2); if (po > 0) knesset(960, 880, 580, [[53, null], [19, 'rgba(255,255,255,0.75)']], (53 + po * 19) / 120, { dot: 27 });
      K.counter(480, 250, 0, 53, seg(lt, a, a + 0.7), { size: 150, color: '#C58BFF' });
      tagBox('NETANYAHU CAMP', 480, 380, { size: 40, p: seg(lt, a, a + 0.4) });
      K.counter(1440, 250, 0, 48, seg(lt, b, b + 0.7), { size: 150, color: C.cyan, prefix: '~' });
      tagBox('EISENKOT CAMP', 1440, 380, { size: 40, p: seg(lt, b, b + 0.4) });
      text('the rest: Arab-led parties', 960, 820, { font: F.type, size: 36, color: C.white, align: 'center', p: seg(lt, b + 0.8, b + 1.6) });
    }, { cam: [960, 540], zoom: 0.05 }); cue(w('fifty-three', 14), 'pop'); cue(w('forty-eight', 14), 'pop'); }

  { const st = shot('S15', 15, 'lines 15-16: bars 53 and 48 under the 61 line; calendar pages flip, stamp THEY NEGOTIATED', (lt, d, t, st) => {
      K.desk(); glow(960, 600, 900, '142,63,214', 0.4);
      line61(300, 1060, 352, seg(lt, 0.2, 0.8));
      bar(560, 840, 53, 8, CAMP_A, 'NETANYAHU CAMP', seg(lt, 0, 0.7), { wd: 230 });
      bar(920, 840, 48, 8, CAMP_B, 'EISENKOT CAMP', seg(lt, 0.2, 0.9), { wd: 230 });
      K.cross(740, 300, 1.0, seg(lt, 0.9, 1.3), C.pink);
      const n = L(16) - st;
      for (let i = 0; i < 6; i++) { const p = seg(lt, n - 1.8 + i * 0.25, n - 1.5 + i * 0.25); pop(p, 1620, 480, () => K.calendar(1620, 480, i < 5 ? 'Nov' : 'Dec', [3, 10, 17, 24, 30, 9][i], { s: 0.9, rot: (i - 3) * 0.03 })); }
      K.stamp('THEY NEGOTIATED', 1560, 800, { size: 64, p: seg(lt, n, n + 0.5), rot: -0.08 });
    }, { zoom: 0.05 }); cue(L(16) - 1.8, 'slide', { dur: 1.4, gain: 0.4 }); cue(L(16), 'stamp'); }

  { const st = shot('S17', 17, 'lines 17-18: coalition agreement 9 Dec signed; a UTJ silhouette walks from Netanyahu camp to Eisenkot camp', (lt, d, t, st) => {
      K.page(-0.005, 17);
      pop(seg(lt, 0, 0.4), 400, 400, () => K.calendar(400, 400, 'Dec', 9, { s: 1.0, rot: -0.05, year: '2026' }));
      sheet(1080, 370, 800, 450, { color: C.white, seed: 171, torn: '' });
      text('COALITION AGREEMENT', 1080, 210, { font: F.head, weight: '700', size: 56, align: 'center' });
      text('YASHAR  +  UNITED TORAH JUDAISM', 1080, 300, { font: F.type, size: 38, align: 'center', p: seg(lt, 0.4, 1.4) });
      const u = w('United', 18) - st; K.signature(1080, 460, 320, seg(lt, u - 0.6, u + 0.6));
      const y = w('years', 18) - st, mv = eio(seg(lt, y - 1.6, y + 0.2));
      tagBox('NETANYAHU CAMP', 480, 700, { size: 36, bg: '#E9D7FF' }); tagBox('EISENKOT CAMP', 1460, 700, { size: 36, bg: '#D2F7FD' });
      const px = lerp(480, 1460, mv);
      tagPerson(px, 840, 1.1, C.inkSoft, 5, '', 30, seg(lt, 0.8, 1.2)); tagBox('UTJ', px, 770, { size: 30, bg: C.yellow, p: seg(lt, 0.8, 1.2) });
      if (mv > 0.05 && mv < 0.98) K.arrow(px + 60, 850, px + 200, 850, 1, C.red, 7, 0);
    }, { zoom: 0.05 }); cue(w('United', 18) - 0.6, 'marker', { dur: 1.2, gain: 0.7 }); cue(w('years', 18) - 1.6, 'slide', { dur: 1.6, gain: 0.5 }); }

  { const st = shot('S19', 19, 'lines 19-21: vote bars 58 FOR vs 50 AGAINST, 61 line; 11 ABSTAINED · 1 ABSENT; stamp MINORITY GOVERNMENT', (lt, d, t, st) => {
      K.desk(); glow(960, 600, 900, '142,63,214', 0.45); glow(1500, 300, 500, '255,62,165', 0.3);
      line61(300, 1040, 352, seg(lt, 0.2, 0.7));
      const f = w('fifty-eight', 19) - st, a = w('against', 19) - st;
      bar(540, 840, 58, 8, FOR, 'FOR', seg(lt, f - 0.2, f + 0.6), { wd: 240 });
      bar(900, 840, 50, 8, AGN, 'AGAINST', seg(lt, a - 0.4, a + 0.4), { wd: 240 });
      const e = L(20) - st;
      pop(seg(lt, e, e + 0.4), 1600, 460, () => K.sticky(1600, 460, '11 ABSTAINED\n1 ABSENT', { rot: 0.06, color: C.yellow, s: 1.05 }));
      const m = w('minority', 21) - st; K.stamp('MINORITY GOVERNMENT', 1420, 800, { size: 56, p: seg(lt, m - 0.1, m + 0.5), rot: -0.08 });
    }, { zoom: 0.05 }); cue(w('fifty-eight', 19), 'pop'); cue(w('against', 19), 'pop'); cue(L(20), 'pop', { gain: 0.5 }); cue(w('minority', 21), 'stamp'); }

  { const st = shot('S22', 22, "lines 22-23: GOVERNMENT hall propped by a RA'AM beam from outside; JOINT LIST on the fence: ABSTAINED", (lt, d, t, st) => {
      K.desk(); glow(800, 520, 800, '34,211,238', 0.35);
      K.building(700, 600, 2.0, { label: 'GOVERNMENT', kind: 'hall', color: '#C9A2F2', p: seg(lt, 0, 0.6), labelColor: C.white });
      const o = w('outside', 22) - st;
      pop(seg(lt, o - 0.3, o + 0.3), 1000, 600, () => { hand([[930, 400], [1120, 860]], C.yellow, 22, 1, 221); tagBox("RA'AM: VOTED FOR", 1100, 250, { size: 42, bg: C.yellow }); text('from outside', 1100, 340, { font: F.marker, size: 44, color: C.white, align: 'center' }); });
      const j = L(23) - st;
      pop(seg(lt, j, j + 0.4), 1560, 760, () => { hand([[1400, 860], [1720, 860]], C.white, 6, 1, 222); for (let i = 0; i < 4; i++) hand([[1420 + i * 90, 780], [1420 + i * 90, 900]], C.white, 6, 1, 223 + i); K.person(1560, 740, 1.2, C.cyan, 3); tagBox('JOINT LIST', 1560, 620, { size: 36 }); });
      const ab = w('abstained', 23) - st; K.stamp('ABSTAINED', 1560, 470, { size: 60, p: seg(lt, ab, ab + 0.5), rot: 0.08, color: C.cyan });
    }, { zoom: 0.05 }); cue(w('outside', 22) - 0.2, 'thud', { gain: 0.5 }); cue(w('abstained', 23), 'stamp', { gain: 0.6 }); }

  { const st = shot('S24', 24, 'joke: dictionary entry "outside support (n.)", see also: Indian politics', (lt, d, t, st) => {
      K.page(0.006, 24); glow(960, 480, 700, '255,214,10', 0.3);
      sheet(960, 470, 1300, 620, { color: '#FFF6D6', seed: 241, torn: 'lr' });
      const o = L(24) - st + 0.2, oo = w('outside', 24) - st;
      K.highlight(400, 300, measure('outside support', F.head, 110, '700') + 30, 100, seg(lt, oo, oo + 0.6));
      text('outside support', 410, 300, { font: F.head, weight: '700', size: 110, color: C.red, p: seg(lt, o, o + 0.6) });
      text('(n.)', 1260, 310, { font: F.type, size: 50, color: C.inkSoft, p: seg(lt, o + 0.5, o + 0.8) });
      text('backing a government', 410, 460, { font: F.type, size: 54, p: seg(lt, o + 0.6, o + 1.6) });
      text('without joining it.', 410, 540, { font: F.type, size: 54, p: seg(lt, o + 1.2, o + 2.2) });
      text('See also: Indian politics, many times.', 410, 660, { font: F.marker, size: 50, color: C.pink, p: seg(lt, o + 2.0, o + 2.8) });
    }, { zoom: 0.06 }); cue(w('outside', 24), 'type', { dur: 1.6 }); }

  { const st = shot('S25', 25, 'lines 25-26: podium NETANYAHU, clock spins, pink ALLOTTED TIME fills; ORDER! then stamp REMOVE HIM', (lt, d, t, st) => {
      K.desk(); glow(800, 520, 800, '255,62,165', 0.35);
      tagPerson(720, 400, 2.0, C.ink, 8, '', 30, seg(lt, 0, 0.4)); podium(720, 450, 1.2, 'KNESSET'); tagBox('NETANYAHU', 720, 170, { size: 44, p: seg(lt, 0.2, 0.6) });
      ctx.save(); ctx.globalAlpha = 0.45; ctx.fillStyle = C.pink; ctx.beginPath(); ctx.moveTo(1380, 380); ctx.arc(1380, 380, 165, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(lt / 6)); ctx.closePath(); ctx.fill(); ctx.restore();
      K.clock(1380, 380, 170, lt / 25);
      text(lt < 6 ? 'ALLOTTED TIME' : 'OVER TIME', 1380, 610, { font: F.head, weight: '700', size: 46, color: lt < 6 ? C.white : C.yellow, align: 'center', p: seg(lt, 0.3, 0.9) });
      const s = w('stop', 26) - st; badge('ORDER!', 'the Speaker', 1380, 800, seg(lt, s - 0.2, s + 0.2), { bg: C.yellow, fg: C.ink, size: 96, wd: 400, ht: 230, rot: -0.05 });
      const r = w('removed', 26) - st; K.stamp('REMOVE HIM', 720, 860, { size: 68, p: seg(lt, r, r + 0.5), rot: -0.06 });
    }, { zoom: 0.05 }); cue(L(25) + 0.2, 'tock', { gain: 0.4 }); cue(w('stop', 26), 'thud', { gain: 0.6 }); cue(w('removed', 26), 'stamp'); }

  { const st = shot('S27', 27, 'his claim, paraphrased: card; underline THE NEXT ONE; sticky CONFIDENT', (lt, d, t, st) => {
      K.page(-0.004, 27);
      K.card(900, 460, 1300, 520, 'NETANYAHU, PARAPHRASED', ["The new government leans on Ra'am.", 'He is certain he will form', 'the next one.'], { p: seg(lt, 0.1, 2.8), size: 60 });
      const n = w('next', 27) - st; K.underline(280, 760, 500, seg(lt, n, n + 0.5), C.pink, 9);
      pop(seg(lt, n + 0.3, n + 0.7), 1620, 780, () => K.sticky(1620, 780, 'CONFIDENT', { rot: 0.08, s: 0.8, color: C.yellow }));
    }, { zoom: 0.05 }); cue(st + 0.2, 'type', { dur: 2.2 }); cue(w('next', 27), 'marker', { dur: 0.5 }); }

  { const st = shot('S28', 28, 'lines 28-30: FLASHBACK: calendar 13 JUNE 2021; coalition RIGHT/CENTRE/LEFT/RA\'AM; bars 60 vs 59; stamp 12 YEARS: OVER', (lt, d, t, st) => {
      K.desk(); glow(960, 540, 1000, '201,162,242', 0.3);
      banner('FLASHBACK', 120, seg(lt, 0, 0.4), { size: 64, wd: 520, bg: C.cyan });
      const j = L(29) - st, v = w('sixty', 30) - st;
      pop(seg(lt, j, j + 0.4), 400, 470, () => K.calendar(400, 470, 'June', 13, { s: 1.1, rot: -0.05, year: '2021' }));
      pop(seg(lt, j + 0.6, j + 1.2), 920, 470, () => { ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(720, 270, 400, 400);
        ['RIGHT', 'CENTRE', 'LEFT', "RA'AM"].forEach((s, i) => tagBox(s, 920, 330 + i * 95, { size: 40, bg: [C.yellow, C.white, C.cyan, '#C9A2F2'][i] })); });
      bar(1400, 840, 60, 7, FOR, 'FOR', seg(lt, v - 0.2, v + 0.6), { wd: 160 }); bar(1640, 840, 59, 7, AGN, 'AGAINST', seg(lt, v + 0.2, v + 1.0), { wd: 160 });
      const tw = w('twelve', 30) - st; K.stamp('12 YEARS: OVER', 620, 830, { size: 72, p: seg(lt, tw, tw + 0.5), rot: -0.07 });
    }, { zoom: 0.04 }); cue(L(29), 'slide', { dur: 0.5 }); cue(w('sixty', 30), 'pop'); cue(w('twelve', 30), 'stamp'); }

  { const st = shot('S31', 31, 'a year on: revolving door spins him back, calendar DEC 2022, stamp BACK', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 800, '34,211,238', 0.3);
      revolvingDoor(760, 590, 0.85, lt * 3.2, "PRIME MINISTER'S OFFICE");
      pop(seg(lt, 0.4, 0.8), 1420, 330, () => K.calendar(1420, 330, 'Dec', 29, { s: 0.9, rot: 0.06, year: '2022' }));
      const b = w('back', 31) - st; K.stamp('BACK', 1420, 700, { size: 130, p: seg(lt, b, b + 0.5), rot: -0.1 });
    }, { zoom: 0.05 }); cue(st + 0.2, 'slide', { dur: 1.2, gain: 0.5 }); cue(w('back', 31), 'stamp'); }

  { const st = shot('S32', 32, 'bridge: political obituary column left blank, sticky NOT YET, tag NEW PM', (lt, d, t, st) => {
      K.page(0.006, 32);
      sheet(760, 480, 900, 640, { color: C.white, seed: 321, torn: 'tb' });
      text('POLITICAL OBITUARIES', 760, 230, { font: F.head, weight: '700', size: 64, align: 'center' });
      text('Netanyahu, B.', 760, 320, { font: F.type, size: 46, align: 'center', color: C.inkSoft });
      for (let i = 0; i < 6; i++) { ctx.setLineDash([10, 14]); hand([[400, 420 + i * 60], [1120, 420 + i * 60]], C.faint, 3, 1, 320 + i); ctx.setLineDash([]); }
      pop(seg(lt, 1.0, 1.4), 1500, 380, () => K.sticky(1500, 380, 'NOT\nYET', { rot: 0.08, color: C.pink }));
      const s = w('someone', 32) - st; pop(seg(lt, s, s + 0.4), 1500, 760, () => tagBox('FOR NOW: A NEW PM', 1500, 760, { size: 48, bg: C.yellow }));
    }, { zoom: 0.05 }); cue(st + 1.0, 'pop', { gain: 0.5 }); }

  // ══ CHAPTER 2: WHO IS IN CHARGE NOW ════════════════════════════════
  { const st = shot('S33', 33, 'chapter card 2', (lt) => K.chapter(2, 'Who is in charge now', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S34', 34, 'folder ARMY CHIEF 2015-2019, silhouette tagged EISENKOT', (lt, d, t, st) => {
      K.page(-0.006, 34);
      tagPerson(500, 520, 2.8, C.ink, 4, 'EISENKOT', 44, seg(lt, 0, 0.5));
      K.folder(1200, 500, 'IDF', { w: 760, h: 480, sub: '', p: seg(lt, 0.2, 0.7), color: C.kraft }); fbig('ARMY CHIEF', 1200, 520, seg(lt, 0.4, 0.9), 76);
      const a = w('army', 34) - st;
      text('2015 – 2019', 1200, 640, { font: F.head, weight: '700', size: 130, color: C.yellow, align: 'center', p: seg(lt, a, a + 1.0) });
    }, { zoom: 0.05 }); cue(w('army', 34), 'type', { dur: 0.8 }); }

  { const st = shot('S35', 35, 'WAR CABINET table: one seat tagged OBSERVER slides out; calendar JUNE 2024', (lt, d, t, st) => {
      K.desk(); glow(900, 520, 800, '142,63,214', 0.4);
      const l = w('left', 35) - st;
      text('after 7 October 2023', 820, 130, { font: F.type, size: 46, color: C.white, align: 'center', p: seg(lt, 0.1, 1.0) });
      K.roundTable(820, 580, 340, 140, [{ tag: '', color: C.inkSoft }, { tag: '', color: C.inkSoft }, { tag: 'OBSERVER', color: C.cyan, out: seg(lt, l, l + 1) }, { tag: '', color: C.inkSoft }, { tag: '', color: C.inkSoft }], { p: seg(lt, 0, 0.8), label: 'WAR CABINET' });
      pop(seg(lt, l, l + 0.4), 1580, 420, () => K.calendar(1580, 420, 'June', 9, { s: 0.9, year: '2024', rot: 0.05 }));
      text('left', 1580, 640, { font: F.marker, size: 60, color: C.yellow, align: 'center', p: seg(lt, l + 0.3, l + 0.7) });
    }, { zoom: 0.05 }); cue(w('left', 35), 'slide', { dur: 0.8, gain: 0.5 }); }

  { const st = shot('S36', 36, 'quiet beat: plain typed card, no joke', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 700, '201,162,242', 0.25);
      sheet(960, 480, 980, 360, { color: C.white, seed: 361, torn: '' });
      text('His son, Gal', 960, 420, { font: F.type, size: 72, align: 'center', p: seg(lt, 0.2, 1.4) });
      text('killed in Gaza, December 2023', 960, 530, { font: F.type, size: 48, color: C.inkSoft, align: 'center', p: seg(lt, 1.2, 2.6) });
    }, { still: true, zoom: 0.02 }); }

  { const st = shot('S37', 37, 'party launch: big banner YASHAR, sticky SEPT 2025', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '255,62,165', 0.4); glow(960, 500, 500, '255,214,10', 0.3);
      const y = w('Yashar', 37) - st;
      pop(seg(lt, 0.1, 0.5), 1560, 250, () => K.sticky(1560, 250, 'SEPT\n2025', { rot: 0.08, s: 0.8, color: C.cyan }));
      text('his own party', 960, 300, { font: F.marker, size: 64, color: C.yellow, align: 'center', p: seg(lt, 0.3, 1.2) });
      banner('YASHAR', 520, seg(lt, 0.3, 0.8), { size: 180, wd: 900, bg: C.white, fg: C.red, rot: -0.03 });
    }, { zoom: 0.05 }); cue(w('Yashar', 37) - 0.1, 'thud', { gain: 0.6 }); }

  { const st = shot('S38', 38, 'three promise folders: UNDO court overhaul / HOLD inquiry / SHARE service; circle the last', (lt, d, t, st) => {
      K.page(0.004, 38);
      head('THE PITCH', 150, 80, C.red, seg(lt, 0, 0.4));
      const ts = [w('undo', 38), w('hold', 38), w('share', 38)].map((x) => x - st);
      [['UNDO THE', 'court overhaul', C.pink], ['HOLD AN', 'independent inquiry', '#1FB8D6'], ['SHARE', 'military service', C.kraft]].forEach(([a, b, c], i) => {
        const x = 420 + i * 540; K.folder(x, 540, a, { w: 460, h: 380, sub: '', p: seg(lt, ts[i] - 0.2, ts[i] + 0.3), color: c, rot: (i - 1) * 0.03 }); fbig(b.replace(' ', '\n'), x, 600, seg(lt, ts[i], ts[i] + 0.4), 60); });
      const e = w('equally', 38) - st; K.circleMark(1500, 560, 270, 240, seg(lt, e, e + 0.6), C.yellow, 9);
    }, { zoom: 0.05 }); cue(w('undo', 38), 'pop', { gain: 0.5 }); cue(w('hold', 38), 'pop', { gain: 0.5 }); cue(w('share', 38), 'pop', { gain: 0.5 }); cue(w('equally', 38), 'marker', { dur: 0.6 }); }

  { const st = shot('S39', 39, 'lines 39-43: cabinet table fills seat by seat with party tags; FOREIGN: LAPID, DEFENCE: LIBERMAN; banner RIGHT LEFT SECULAR RELIGIOUS', (lt, d, t, st) => {
      K.desk(); glow(960, 560, 900, '142,63,214', 0.45); glow(960, 560, 500, '34,211,238', 0.2);
      const t0 = L(40) - st, ap = (word, ln) => seg(lt, w(word, ln) - st - 0.1, w(word, ln) - st + 0.3);
      const seats = [{ tag: 'YASHAR', color: C.ink }, { tag: 'YESH ATID', color: C.inkSoft }, { tag: 'DEMOCRATS', color: C.inkSoft }, { tag: 'YISRAEL BEYTENU', color: C.inkSoft }, { tag: 'UTJ', color: C.inkSoft }];
      const vis = [1, ap('centrist', 40), ap('left-wing', 40), ap('secular', 40), ap('ultra-Orthodox', 41)];
      K.roundTable(960, 560, 360, 140, seats.map((s, i) => ({ ...s, tag: vis[i] > 0.5 ? s.tag : '', color: vis[i] > 0 ? s.color : 'rgba(0,0,0,0)' })), { p: 1, label: 'CABINET' });
      if (lt < t0) text('Now look at who he governs with.', 960, 140, { font: F.type, size: 52, color: C.white, align: 'center', p: seg(lt, 0.1, 1.2) });
      const la = w('Lapid', 42) - st, li = w('Liberman', 42) - st;
      pop(seg(lt, la, la + 0.4), 300, 220, () => K.sticky(300, 220, 'FOREIGN:\nLAPID', { rot: -0.06, s: 0.8, color: C.cyan }));
      pop(seg(lt, li, li + 0.4), 1620, 220, () => K.sticky(1620, 220, 'DEFENCE:\nLIBERMAN', { rot: 0.06, s: 0.8, color: C.yellow }));
      const r = L(43) - st;
      banner('RIGHT · LEFT · SECULAR · RELIGIOUS', 900, seg(lt, r, r + 0.4), { size: 60, wd: 1300, bg: C.pink, fg: C.white });
    }, { cam: [960, 520], zoom: 0.05 }); cue(w('centrist', 40), 'pop', { gain: 0.4 }); cue(w('left-wing', 40), 'pop', { gain: 0.4 }); cue(w('secular', 40), 'pop', { gain: 0.4 }); cue(w('ultra-Orthodox', 41), 'pop', { gain: 0.4 }); cue(L(43), 'thud', { gain: 0.5 }); }

  { const st = shot('S44', 44, 'lines 44-45: coalition receipt; UTJ: draft exemption for full-time yeshiva students', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 800, '255,214,10', 0.3);
      const y = lerp(-300, 470, eo(seg(lt, 0, 0.7)));
      sheet(960, y, 820, 780, { color: C.white, seed: 441, torn: 'tb' });
      text('COALITION RECEIPT', 960, y - 300, { font: F.head, weight: '700', size: 64, align: 'center' });
      ctx.setLineDash([8, 10]); hand([[600, y - 240], [1320, y - 240]], C.inkSoft, 3, 1, 442); ctx.setLineDash([]);
      text('party ............ price', 620, y - 180, { font: F.type, size: 40, color: C.inkSoft });
      const e = w('exemption', 45) - st, u = L(45) - st;
      text('UTJ', 620, y - 90, { font: F.head, weight: '700', size: 64, p: seg(lt, u, u + 0.3) });
      K.highlight(610, y, 640, 64, seg(lt, e + 0.4, e + 1.0));
      text('draft exemption for', 620, y, { font: F.type, size: 50, p: seg(lt, e - 0.3, e + 0.6) });
      text('full-time yeshiva students', 620, y + 75, { font: F.type, size: 50, p: seg(lt, e + 0.4, e + 1.4) });
      text('...and the others', 620, y + 190, { font: F.marker, size: 46, color: C.red, p: seg(lt, e + 1.4, e + 2.0) });
    }, { zoom: 0.06 }); cue(st + 0.1, 'slide', { dur: 0.6, gain: 0.5 }); cue(w('exemption', 45), 'type', { dur: 1.2 }); }

  { const st = shot('S46', 46, 'campaign poster EQUAL BURDEN with balanced scales', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 800, '142,63,214', 0.45);
      sheet(960, 490, 900, 780, { color: '#FFE6F3', seed: 461, torn: '', rot: -0.01 });
      text('CAMPAIGN PROMISE', 960, 170, { font: F.type, size: 46, color: C.inkSoft, align: 'center' });
      const tilt = Math.sin(lt * 1.5) * 0.04;
      ctx.save(); ctx.translate(960, 480); hand([[0, -180], [0, 160]], C.ink, 10, 1, 462); hand([[-140, 170], [140, 170]], C.ink, 10, 1, 463);
      ctx.rotate(tilt); hand([[-300, -160], [300, -160]], C.ink, 10, 1, 464);
      [-300, 300].forEach((x, i) => { hand([[x, -160], [x - 70, -20]], C.ink, 4, 1, 465 + i); hand([[x, -160], [x + 70, -20]], C.ink, 4, 1, 467 + i); ctx.fillStyle = i ? C.cyan : C.yellow; ctx.beginPath(); ctx.ellipse(x, -20, 100, 26, 0, 0, TAU); ctx.fill(); });
      ctx.restore();
      const e = w('equal', 46) - st; text('EQUAL BURDEN', 960, 760, { font: F.head, weight: '700', size: 110, color: C.red, align: 'center', p: seg(lt, e - 0.2, e + 0.5) });
      text('for everyone', 960, 850, { font: F.marker, size: 50, color: C.inkSoft, align: 'center', p: seg(lt, e + 0.4, e + 1.0) });
    }, { zoom: 0.05 }); cue(w('equal', 46), 'pop', { gain: 0.5 }); }

  { const st = shot('S47', 47, 'his voters, a crowd; one speech bubble "I\'m in shock." (a voter, to JTA)', (lt, d, t, st) => {
      K.desk(); glow(960, 620, 900, '255,62,165', 0.4);
      for (let i = 0; i < 7; i++) tagPerson(300 + i * 220, 760 + (i % 2) * 40, 1.6, [C.cyan, '#C9A2F2', C.yellow, C.pink, '#C9A2F2', C.cyan, C.coral][i], 50 + i, '', 30, seg(lt, i * 0.08, 0.3 + i * 0.08));
      text('HIS OWN VOTERS', 960, 150, { font: F.head, weight: '700', size: 70, color: C.white, align: 'center', p: seg(lt, 0.2, 0.7) });
      const s = Math.min(w('shock', 47) - st, 1.2);
      pop(seg(lt, s - 0.2, s + 0.3), 1260, 340, () => { ctx.fillStyle = C.white; ctx.beginPath(); ctx.ellipse(1260, 340, 330, 120, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(1120, 430); ctx.lineTo(1060, 560); ctx.lineTo(1210, 450); ctx.fill();
        text('"I\'m in shock."', 1260, 340, { font: F.marker, size: 68, color: C.ink, align: 'center' }); });
      text('a voter, to JTA', 1500, 500, { font: F.type, size: 32, color: C.white, align: 'center', p: seg(lt, s + 0.4, s + 1.0) });
    }, { zoom: 0.05 }); cue(w('shock', 47) - 0.1, 'pop'); }

  { const st = shot('S48', 48, 'law book NEW LAW ON SERVICE opens; counter 90 DAYS; sticky STILL ENFORCED?', (lt, d, t, st) => {
      K.page(-0.006, 48);
      K.book(560, 500, 0.95, 'NEW LAW\nON SERVICE', { open: seg(lt, 0.6, 1.6), page: 'to be\nwritten' });
      const n = w('ninety', 48) - st;
      K.counter(1380, 450, 0, 90, seg(lt, n - 0.4, n + 0.4), { size: 260, color: C.red });
      text('DAYS', 1380, 630, { font: F.head, weight: '700', size: 90, align: 'center', p: seg(lt, n, n + 0.5) });
      pop(seg(lt, 0.4, 0.8), 1640, 220, () => K.sticky(1640, 220, 'STILL\nENFORCED?', { rot: 0.08, s: 0.7, color: C.yellow }));
    }, { zoom: 0.05 }); cue(w('ninety', 48), 'pop'); }

  { const st = shot('S49', 49, 'joke: THE EQUAL-BURDEN GOVERNMENT banner, pink sticky *EXEMPTION APPLIES slapped on', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 900, '142,63,214', 0.5);
      banner('THE EQUAL-BURDEN GOVERNMENT', 400, seg(lt, 0, 0.4), { size: 92, wd: 1600, bg: C.white, fg: C.red });
      const e = w('exemption', 49) - st;
      pop(seg(lt, e - 0.1, e + 0.3), 1420, 660, () => { K.sticky(1420, 660, '*EXEMPTION\nAPPLIES', { rot: 0.1, s: 1.1, color: C.pink }); K.tape(1420, 500, 160, 0.3); });
    }, { zoom: 0.05 }); cue(w('exemption', 49) - 0.05, 'stamp', { gain: 0.6 }); }

  { const st = shot('S50', 50, 'bridge: THE ARMY folder slides off, calendar OCT 7 2023 slides in', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 700, '255,214,10', 0.25);
      const s = w('seventh', 50) - st, x = lerp(640, -400, eio(seg(lt, s - 1.4, s - 0.4)));
      K.folder(x, 520, 'ARMY', { w: 560, h: 400, color: C.kraft }); fbig('THE ARMY', x, 540, 1, 80); pop(seg(lt, s - 0.6, s), 1260, 500, () => K.calendar(1260, 500, 'Oct', 7, { s: 1.5, rot: 0.04, year: '2023' }));
    }, { zoom: 0.05 }); cue(w('seventh', 50) - 1.4, 'slide', { dur: 1.0, gain: 0.4 }); }

  // ══ CHAPTER 3: THE INQUIRY ═════════════════════════════════════════
  { const st = shot('S51', 51, 'chapter card 3', (lt) => K.chapter(3, 'The inquiry', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S52', 52, 'sombre: typed date card 7 October 2023, no jokes', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 800, '201,162,242', 0.2);
      sheet(960, 480, 1200, 420, { color: C.white, seed: 521, torn: '' });
      text('7 October 2023', 960, 420, { font: F.head, weight: '700', size: 110, align: 'center', p: seg(lt, 0.1, 0.9) });
      text('Hamas-led attack on southern Israel', 960, 550, { font: F.type, size: 50, color: C.inkSoft, align: 'center', p: seg(lt, 1.0, 2.4) });
    }, { still: true, zoom: 0.02 }); }

  { const st = shot('S53', 53, 'lines 53-54: two plain counters ~1,200 killed / 251 taken hostage; deadliest day typed', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 800, '201,162,242', 0.2);
      const a = w('twelve', 53) - st, b = w('two', 53) - st;
      K.counter(560, 420, 0, 1200, seg(lt, a - 0.2, a + 0.8), { size: 180, color: C.white, prefix: '~' });
      text('killed', 560, 560, { font: F.type, size: 58, color: C.white, align: 'center', p: seg(lt, a + 0.4, a + 1.0) });
      K.counter(1360, 420, 0, 251, seg(lt, b - 0.2, b + 0.8), { size: 180, color: C.white });
      text('taken hostage', 1360, 560, { font: F.type, size: 58, color: C.white, align: 'center', p: seg(lt, b + 0.4, b + 1.0) });
      const dd = L(54) - st; text("the deadliest day in Israel's history", 960, 770, { font: F.type, size: 56, color: C.yellow, align: 'center', p: seg(lt, dd, dd + 1.6) });
    }, { still: true, zoom: 0.02 }); }

  { const st = shot('S55', 55, 'lines 55-56: folder STATE COMMISSION OF INQUIRY; SUPREME COURT picks five members; stamp INDEPENDENT', (lt, d, t, st) => {
      K.page(0.005, 55);
      const s = w('state', 55) - st;
      K.folder(560, 480, 'INQUIRY', { w: 680, h: 460, sub: '', p: 1, color: C.kraft }); fbig('STATE COMMISSION\nOF INQUIRY', 560, 520, seg(lt, 0, 0.4), 62);
      const j = L(56) - st;
      K.building(1360, 420, 1.3, { label: 'SUPREME COURT', kind: 'hall', color: C.cyan, p: seg(lt, j, j + 0.6) });
      for (let i = 0; i < 5; i++) tagPerson(1100 + i * 130, 800, 0.9, [C.cyan, '#C9A2F2', C.yellow, C.pink, '#C9A2F2'][i], 20 + i, '', 30, seg(lt, j + 1.0 + i * 0.15, j + 1.3 + i * 0.15));
      const ind = w('independent', 56) - st; K.stamp('INDEPENDENT', 560, 790, { size: 74, p: seg(lt, ind, ind + 0.5), rot: -0.08 });
    }, { zoom: 0.05 }); cue(w('independent', 56), 'stamp'); }

  { const st = shot('S57', 57, 'lines 57-58: grey folder (not set up), 2+ YRS; NETANYAHU silhouette, sticky PANEL WOULD BE BIASED (his argument)', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 800, '255,62,165', 0.35);
      K.folder(600, 480, 'STATE COMMISSION', { w: 680, h: 460, sub: '', color: '#5A4A6A' }); text('not set up', 600, 680, { font: F.marker, size: 50, color: C.yellow, align: 'center', p: seg(lt, 0.8, 1.4) });
      K.counter(600, 580, 0, 2, seg(lt, 0.5, 1.4), { size: 150, color: C.white, suffix: '+ YEARS' });
      const b = w('biased', 58) - st, a = L(58) - st;
      pop(seg(lt, a, a + 0.4), 1420, 380, () => { K.person(1420, 380, 2.0, C.ink, 8); tagBox('NETANYAHU', 1420, 520, { size: 40 }); });
      pop(seg(lt, b - 0.3, b + 0.2), 1420, 740, () => K.sticky(1420, 740, 'PANEL WOULD\nBE BIASED', { rot: 0.06, s: 0.95, color: C.yellow }));
      text('his argument', 1420, 905, { font: F.type, size: 32, color: C.white, align: 'center', p: seg(lt, b + 0.3, b + 0.8) });
    }, { zoom: 0.05 }); cue(w('biased', 58) - 0.2, 'pop'); }

  { const st = shot('S59', 59, 'December wall calendar: 14-day countdown from the 10th shaded; badge 14 DAYS', (lt, d, t, st) => {
      K.page(-0.004, 59);
      const f = w('fourteen', 59) - st, days = {};
      for (let n = 10; n <= 24; n++) days[n] = { fill: n === 24 ? C.pink : '#E9D7FF', fp: seg(lt, f - 0.6 + (n - 10) * 0.06, f - 0.3 + (n - 10) * 0.06), ring: n === 24 };
      days[10].label = 'sworn in'; days[24].label = 'deadline';
      K.monthGrid(740, 520, 'DECEMBER 2026', 31, 1, { cell: 104, days, title: '' });
      badge('14', 'days', 1580, 470, seg(lt, f, f + 0.4), { bg: C.yellow, fg: C.ink, size: 160, wd: 340, ht: 300, rot: 0.05 });
    }, { zoom: 0.05 }); cue(w('fourteen', 59), 'pop'); }

  { const st = shot('S60', 60, 'calendar MON 14 DEC, stamp CABINET VOTE', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 800, '142,63,214', 0.45);
      pop(seg(lt, 0, 0.4), 700, 480, () => K.calendar(700, 480, 'Dec', 14, { s: 1.6, rot: -0.04, year: 'Monday' }));
      const m = w('Monday', 60) - st; K.stamp('CABINET VOTE', 1340, 500, { size: 96, p: seg(lt, m - 0.2, m + 0.4), rot: 0.08 });
      text('(scheduled)', 1340, 680, { font: F.marker, size: 48, color: C.yellow, align: 'center', p: seg(lt, m + 0.4, m + 0.9) });
    }, { zoom: 0.05 }); cue(w('Monday', 60) - 0.1, 'stamp'); }

  { const st = shot('S61', 61, 'five silhouettes, 5 MEMBERS; clock: interim report within a year', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 900, '34,211,238', 0.35);
      const f = w('Five', 61) - st;
      for (let i = 0; i < 5; i++) tagPerson(340 + i * 210, 580, 1.7, [C.cyan, '#C9A2F2', C.yellow, C.pink, '#C9A2F2'][i], 30 + i, '', 30, seg(lt, f + i * 0.12, f + 0.3 + i * 0.12));
      text('5 MEMBERS', 760, 280, { font: F.head, weight: '700', size: 96, color: C.white, align: 'center', p: seg(lt, f + 0.3, f + 0.8) });
      const r = w('interim', 61) - st; K.clock(1580, 420, 150, seg(lt, r, r + 3) * 0.6);
      text('interim report:', 1580, 640, { font: F.type, size: 42, color: C.white, align: 'center', p: seg(lt, r, r + 0.6) });
      text('within a year', 1580, 710, { font: F.marker, size: 56, color: C.yellow, align: 'center', p: seg(lt, r + 0.4, r + 1.0) });
    }, { zoom: 0.05 }); cue(w('Five', 61), 'pop', { gain: 0.5 }); cue(w('interim', 61), 'tock', { gain: 0.4 }); }

  { const st = shot('S62', 62, 'lines 62-63: timeline 2013 → 2023 + the war; POLITICAL/SECURITY/CIVILIAN tags; then 2015-2019 band ARMY CHIEF: EISENKOT circled', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 900, '255,214,10', 0.25);
      const X = (yr) => lerp(220, 1440, (yr - 2013) / 10);
      ['POLITICAL', 'SECURITY', 'CIVILIAN'].forEach((s, i) => tagBox(s, 520 + i * 440, 220, { size: 44, bg: [C.white, C.cyan, '#C9A2F2'][i], p: seg(lt, 0.4 + i * 0.4, 0.8 + i * 0.4) }));
      hand([[180, 560], [1780, 560]], C.white, 8, seg(lt, 0, 0.8), 621);
      for (let yr = 2013; yr <= 2023; yr++) { hand([[X(yr), 540], [X(yr), 580]], C.white, 4, seg(lt, 0.2, 0.8), 622 + yr); if (yr % 2 === 1) text(String(yr), X(yr), 620, { font: F.type, size: 32, color: C.white, align: 'center', p: seg(lt, 0.4, 1.0) }); }
      const dc = w('decade', 62) - st;
      ctx.save(); ctx.globalAlpha = 0.45 * seg(lt, dc, dc + 0.6); ctx.fillStyle = C.yellow; ctx.fillRect(X(2013), 520, X(2023) - X(2013), 80); ctx.restore();
      text('THE DECADE BEFORE', (X(2013) + X(2023)) / 2, 440, { font: F.head, weight: '700', size: 56, color: C.yellow, align: 'center', p: seg(lt, dc, dc + 0.6) });
      ctx.save(); ctx.globalAlpha = 0.7; ctx.fillStyle = C.pink; ctx.fillRect(X(2023), 520, 300 * seg(lt, dc + 0.8, dc + 1.6), 80); ctx.restore();
      text('+ THE WAR', X(2023) + 160, 440, { font: F.head, weight: '700', size: 56, color: C.pink, align: 'center', p: seg(lt, dc + 1.0, dc + 1.6) });
      const e = L(63) - st, ek = w('Eisenkot', 63) - st;
      ctx.save(); ctx.globalAlpha = seg(lt, e, e + 0.6); ctx.fillStyle = 'rgba(142,63,214,0.9)'; ctx.fillRect(X(2015), 690, X(2019) - X(2015), 100); ctx.restore();
      text('ARMY CHIEF: EISENKOT', (X(2015) + X(2019)) / 2, 742, { font: F.head, weight: '700', size: 48, color: C.white, align: 'center', p: seg(lt, e + 0.3, e + 1.0) });
      K.circleMark((X(2015) + X(2019)) / 2, 742, (X(2019) - X(2015)) / 2 + 120, 90, seg(lt, ek + 0.4, ek + 1.0), C.pink, 9);
      if (lt < e) magnifier(lerp(X(2013), X(2023), 0.5 + 0.5 * Math.sin(lt * 0.9)), 760, 0.8);
    }, { cam: [960, 540], zoom: 0.04 }); cue(w('decade', 62), 'marker', { dur: 0.8, gain: 0.5 }); cue(w('Eisenkot', 63) + 0.4, 'marker', { dur: 0.6 }); }

  { const st = shot('S64', 64, 'joke: SUMMONS, To: the Prime Minister / Ordered by: the Prime Minister', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 800, '255,62,165', 0.4);
      sheet(960, 460, 1300, 620, { color: C.white, seed: 641, torn: '' }); ctx.fillStyle = C.pink; ctx.fillRect(1440, 190, 120, 140);
      text('SUMMONS', 960, 250, { font: F.head, weight: '700', size: 86, color: C.red, align: 'center', p: seg(lt, 0.2, 0.7) });
      text('To: the Prime Minister', 960, 470, { font: F.type, size: 58, align: 'center', p: seg(lt, 0.5, 1.6) });
      const s = w('summon', 64) - st;
      text('Ordered by: the Prime Minister', 960, 580, { font: F.type, size: 58, color: C.red, align: 'center', p: seg(lt, s, s + 1.4) });
      K.underline(560, 1360, 630, seg(lt, s + 1.4, s + 1.9), C.pink, 8);
    }, { zoom: 0.06 }); cue(st + 0.5, 'type', { dur: 1 }); cue(w('summon', 64), 'type', { dur: 1.4 }); }

  { const st = shot('S65', 65, 'two cards: FOR NETANYAHU a panel he called unfair / FOR EISENKOT a promise kept, a risk taken', (lt, d, t, st) => {
      K.page(0.004, 65);
      const e = w('Eisenkot', 65) - st;
      K.card(520, 470, 760, 440, 'FOR NETANYAHU', ['a panel he', 'called unfair'], { p: seg(lt, 0, 1.4), size: 60 });
      K.card(1400, 470, 760, 440, 'FOR EISENKOT', ['a promise kept,', 'a risk taken'], { p: seg(lt, e - 0.2, e + 1.6), size: 60, rot: 0.01 });
      const r = w('risk', 65) - st; K.circleMark(1340, 610, 230, 60, seg(lt, r, r + 0.5), C.pink);
    }, { zoom: 0.05 }); cue(w('risk', 65), 'marker', { dur: 0.5 }); }

  { const st = shot('S66', 66, 'recap stickies: THE MATHS / THE MAN / THE INQUIRY, ticked', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '142,63,214', 0.45);
      const ts = [w('maths', 66), w('man', 66), w('inquiry', 66)].map((x) => x - st);
      [['THE\nMATHS', C.yellow], ['THE\nMAN', C.cyan], ['THE\nINQUIRY', C.pink]].forEach(([s, c], i) => { const x = 460 + i * 500;
        pop(seg(lt, ts[i] - 0.1, ts[i] + 0.3), x, 480, () => K.sticky(x, 480, s, { rot: (i - 1) * 0.06, s: 1.15, color: c })); K.tick(x + 130, 680, 1.2, seg(lt, ts[i] + 0.3, ts[i] + 0.7)); });
    }, { zoom: 0.05 }); cue(w('maths', 66), 'pop', { gain: 0.4 }); cue(w('man', 66), 'pop', { gain: 0.4 }); cue(w('inquiry', 66), 'pop', { gain: 0.4 }); }

  { const st = shot('S67', 67, 'teaser (lines 67-68): WHAT ACTUALLY CHANGES?; folders GAZA / IRAN / WASHINGTON; badge NEXT part 2', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 1000, '255,62,165', 0.4); glow(960, 520, 600, '34,211,238', 0.25);
      const c = w('changes', 67) - st;
      text('what actually changes?', 960, 180, { font: F.marker, size: 84, color: C.yellow, align: 'center', p: seg(lt, c - 0.6, c + 0.4) });
      const g0 = L(68) - st; if (lt < g0) { K.arrow(1300, 560, 600, 560, seg(lt, 0.2, 1.0), C.yellow, 14, 0.1); text('THE PAST', 950, 680, { font: F.head, weight: '700', size: 90, color: C.white, align: 'center', p: seg(lt, 0.6, 1.2) }); K.sticky(1550, 560, 'NOW?', { rot: 0.08, s: 0.9, color: C.pink, p: seg(lt, c - 0.4, c + 0.2) }); }
      ['Gaza', 'Iran', 'Washington'].forEach((s, i) => { const tt = w(s, 68) - st, x = 420 + i * 540; if (lt < tt - 0.3) return; K.folder(x, 560, s.toUpperCase(), { w: 460, h: 340, p: seg(lt, tt - 0.2, tt + 0.3), color: [C.kraft, C.pink, '#1FB8D6'][i], rot: (i - 1) * 0.04 }); fbig(s.toUpperCase(), x, 600, seg(lt, tt, tt + 0.3), s.length > 6 ? 66 : 90); });
      const n = w('next', 68) - st; badge('NEXT', 'part 2', 1600, 830, seg(lt, n - 0.1, n + 0.3), { bg: C.yellow, fg: C.ink, size: 100, wd: 340, ht: 220, rot: -0.06 });
    }, { cam: [960, 520], zoom: 0.06 }); cue(w('Gaza', 68), 'pop', { gain: 0.4 }); cue(w('Iran', 68), 'pop', { gain: 0.4 }); cue(w('Washington', 68), 'pop', { gain: 0.4 }); cue(w('next', 68), 'stamp', { gain: 0.6 }); }

  // source chips: drawn on top of shots that show numbers or reported facts
  const SRC = { S00: 'Knesset vote, 10 Dec 2026 (ABC, Euronews)', S02: 'Euronews; Free Press Journal', S03: 'Israel Today; Jerusalem Post', S12: 'Euronews; Israel Today',
    S13: 'Knesset: 120 seats', S14: 'Ynetnews count; Euronews', S15: 'Ynetnews; Euronews', S17: 'Ynetnews; Times of Israel, 9 Dec', S19: 'Israel Today; Free Press Journal',
    S22: 'Israel Today; Jerusalem Post', S25: 'Euronews; IBTimes UK', S27: 'Israel Today; Euronews', S28: 'AP; Al Jazeera, 13 Jun 2021', S31: 'Euronews; AP',
    S34: 'Ynetnews; Times of Israel', S35: 'Ynetnews; Times of Israel', S36: 'Euronews', S37: 'Yashar party; Jerusalem Post', S38: 'Euronews; Israel Today', S39: 'Jerusalem Post, 10 Dec 2026',
    S44: 'JTA; Ynetnews; Jerusalem Post', S46: 'JTA / Jerusalem Post', S47: 'JTA, 13 Dec 2026', S48: 'Jerusalem Post', S53: 'AP; Euronews', S55: 'Times of Israel; Ynetnews',
    S57: 'Times of Israel; Ynetnews', S59: 'Jerusalem Post; Israel Today', S60: 'Times of Israel; Ynetnews', S61: 'Ynetnews; Times of Israel', S62: 'Times of Israel; Ynetnews' };
  for (const s of S) if (SRC[s.id]) { const f = s.draw, src = SRC[s.id]; s.draw = (lt, d, t) => { f(lt, d, t); ctx.setTransform(1, 0, 0, 1, 0, 0); K.source(src, seg(lt, 0.4, 0.9)); }; }
  return { shots: S, cues: CUES };
}
