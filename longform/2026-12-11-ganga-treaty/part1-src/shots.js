// PART 1 of "India and Bangladesh's 30-Year River Deal Runs Out. Now What?" — the shot list.
// A shot: { id, at, cam: [cx, cy], zoom, note, still, draw(lt, d, t) } · lt = time in shot, d = shot length.
// Keep everything important between y 80 and 930: the subtitle strip sits at y 965-1035.
// Colours never code a party. Countries are labelled in words: INDIA tags in purple-pen ink, BANGLADESH tags in cyan ink, both on white.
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
  const wk = (word, line, k) => { const n = word.toLowerCase(); const hits = T.words.filter((x) => x.line === line && String(x.w).toLowerCase().replace(/[^a-z0-9']+/g, '').startsWith(n)); if (!hits[k]) throw new Error(`word ${word}#${k} not in line ${line}`); return hits[k].s; };
  const shot = (id, line, note, draw, o = {}) => { const st = cut(line); add({ id, at: st, note, draw: (lt, d, t) => draw(lt, d, t, st), ...o }); cue(st, 'paper', { gain: 0.8 }); return st; };
  const pop = (p, x, y, fn) => { if (p <= 0) return; const s = lerp(0.6, 1, eob(clamp(p))); ctx.save(); ctx.globalAlpha = clamp(p * 3); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); fn(); ctx.restore(); };
  const head = (str, y = 140, size = 60, color = C.ink, p = 1) => text(str, 960, y, { font: F.head, weight: '700', size, color, align: 'center', spacing: 4, p });
  const note = (str, x, y, o = {}) => text(str, x, y, { font: F.type, size: 26, color: C.inkSoft, align: 'center', ...o });
  const tagBox = (str, x, y, { size = 40, fg = C.ink, bg = C.white, p = 1 } = {}) => pop(p, x, y, () => { const tw = measure(str, F.head, size, '700') + 40 + str.length * 2; ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x - tw / 2 + 6, y - size * 0.75 + 8, tw, size * 1.5); ctx.fillStyle = bg; ctx.fillRect(x - tw / 2, y - size * 0.75, tw, size * 1.5); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x - tw / 2, y - size * 0.75, tw, size * 1.5); text(str, x, y + 2, { font: F.head, weight: '700', size, color: fg, align: 'center', spacing: 2 }); });
  const tagPerson = (x, y, s, color, seed, tag, tsize = 34) => { K.person(x, y, s, color, seed); if (tag) tagBox(tag, x, y + 48 * s + tsize * 0.75 + 8, { size: tsize }); };
  const glow = (x, y, r, rgb, a = 0.45) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400); };
  const banner = (str, y, p, { bg = C.yellow, fg = C.ink, size = 82, wd = 1440, rot = -0.02 } = {}) => pop(p, 960, y, () => { ctx.save(); ctx.translate(960, y); ctx.rotate(rot); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-wd / 2 + 10, -size * 0.85 + 12, wd, size * 1.7); ctx.fillStyle = bg; ctx.fillRect(-wd / 2, -size * 0.85, wd, size * 1.7); ctx.restore(); text(str, 960, y + 4, { font: F.head, weight: '700', size, color: fg, align: 'center', rot }); });
  const IN = C.red, BD = '#0E9FB8';    // country label inks (purple pen / deep cyan), never party colours

  // ── the schematic river map (not a political map): Ganga flows east, Farakka splits it, Hooghly south to Kolkata, Padma east into Bangladesh ──
  const MAP = { up: [[120, 330], [380, 290], [640, 360], [880, 330], [1030, 410]], hoo: [[1030, 410], [1010, 560], [940, 700], [900, 860]], pad: [[1030, 410], [1240, 470], [1460, 440], [1640, 560], [1720, 760], [1700, 900]] };
  const riverMap = (lt, o = {}) => {
    const { p = 1, split = 0.4, labels = 1, border = 1, barrage = 1, kolkata = 1, base = 96, flow = 1 } = o;
    ctx.save(); ctx.globalAlpha = 0.5 * clamp(border); ctx.fillStyle = 'rgba(142,63,214,0.18)'; ctx.fillRect(40, 80, 1140, 860); ctx.fillStyle = 'rgba(34,211,238,0.22)'; ctx.fillRect(1180, 80, 700, 860); ctx.restore();
    if (border > 0) { ctx.setLineDash([26, 18]); hand([[1180, 90], [1180, 930]], C.ink, 5, clamp(border), 7401, 0.8); ctx.setLineDash([]); }
    K.river(MAP.up, base, { p: seg(p, 0, 0.45), flow });
    if (split > 0.01) K.river(MAP.hoo, base * clamp(split) * 1.15 + 6, { p: seg(p, 0.45, 0.8), flow });
    K.river(MAP.pad, base * (1 - clamp(split)) * 1.15 + 6, { p: seg(p, 0.45, 1), flow });
    if (barrage > 0) K.barrage(1030, 410, 0.55, { rot: 0.35, gates: 6, open: 0.5, p: barrage });
    if (kolkata > 0) pop(kolkata, 900, 860, () => { circle(900, 860, 26, C.pink); circle(900, 860, 12, C.white); });
    if (labels > 0) {
      ctx.save(); ctx.globalAlpha = clamp(labels);
      tagBox('INDIA', 300, 560, { size: 50, fg: IN }); tagBox('BANGLADESH', 1530, 300, { size: 50, fg: BD });
      text('GANGA', 430, 410, { font: F.marker, size: 58, color: C.white, align: 'center' });
      text('PADMA', 1420, 560, { font: F.marker, size: 58, color: C.white, align: 'center' });
      if (kolkata > 0) text('KOLKATA PORT', 680, 870, { font: F.head, weight: '700', size: 40, color: C.white, align: 'center' });
      if (split > 0.05) text('HOOGHLY', 1150, 690, { font: F.marker, size: 44, color: C.white, align: 'center' });
      text('to the sea', 1560, 900, { font: F.type, size: 30, color: C.white, align: 'center' });
      ctx.restore();
    }
  };

  // ══ CHANNEL TITLE CARD ══
  if (INTRO) { add({ id: 'S_IN', at: 0, still: true, zoom: 0.02, note: 'Next Week title card', draw: (lt) => K.intro(lt, script.title, {}) });
    cue(0.2, 'stamp'); cue(0.55, 'sting'); cue(0.6, 'marker', { dur: 0.6 }); cue(1.3, 'type', { dur: 1.2 }); }

  // ══ COLD OPEN ══════════════════════════════════════════════════════
  { const st = shot('S00', 0, 'HOOK: giant glowing river splits across a border; banner ONE RIVER. TWO COUNTRIES. + 10 DAYS badge', (lt, d, t, st) => {
      K.desk(); glow(960, 560, 1000, '34,211,238', 0.35); glow(1030, 420, 520, '255,62,165', 0.45);
      riverMap(lt, { p: seg(lt, 0, 1.6), split: 0.38, labels: seg(lt, 1.2, 1.8), border: seg(lt, 0.6, 1.3), barrage: seg(lt, 1.4, 1.9), kolkata: seg(lt, 1.6, 2.0), base: 110 });
      const tn = w('ten', 0) - st;
      banner('ONE RIVER. TWO COUNTRIES.', 120, seg(lt, 0.1, 0.5), { size: 84, wd: 1300 });
      pop(seg(lt, tn - 0.1, tn + 0.4), 300, 760, () => { ctx.save(); ctx.translate(300, 760); ctx.rotate(0.06); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-185, -115, 390, 250); ctx.fillStyle = C.pink; ctx.fillRect(-195, -125, 390, 250); ctx.restore();
        text('10 DAYS', 295, 725, { font: F.head, weight: '700', size: 110, color: C.white, align: 'center', rot: 0.06 }); text('at a time', 295, 825, { font: F.marker, size: 52, color: C.yellow, align: 'center', rot: 0.06 }); });
    }, { cam: [960, 520], zoom: 0.07 });
    cue(st + 0.2, 'thud', { gain: 0.6 }); cue(st + 0.3, 'slide', { dur: 1.4, gain: 0.5 }); cue(w('ten', 0), 'pop', { gain: 0.7 }); }

  { const st = shot('S01', 1, 'treaty document: signed 12 Dec 1996, stamp 30 YEARS', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 800, '255,214,10', 0.25);
      const y = lerp(-500, 470, eo(seg(lt, 0, 0.6)));
      sheet(960, y, 1100, 760, { color: C.white, seed: 52, torn: '' });
      text('GANGA WATER TREATY', 960, y - 280, { font: F.head, weight: '700', size: 84, align: 'center', spacing: 3 });
      text('India · Bangladesh', 960, y - 190, { font: F.type, size: 44, color: C.inkSoft, align: 'center' });
      for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(40,36,30,0.22)'; ctx.fillRect(560, y - 120 + i * 42, 800 * (i === 3 ? 0.55 : 1), 10); }
      const tw = w('twelfth', 1) - st; K.signature(960, y + 140, 380, seg(lt, tw - 0.3, tw + 1.0));
      text('New Delhi · 12 December 1996', 960, y + 260, { font: F.type, size: 36, align: 'center', p: seg(lt, tw, tw + 1.0) });
      const th = w('thirty', 1) - st; K.stamp('30 YEARS', 1380, y + 160, { size: 110, p: seg(lt, th - 0.1, th + 0.7), rot: 0.12 });
    }, { zoom: 0.06 }); cue(w('twelfth', 1) - 0.3, 'marker', { dur: 1.1, gain: 0.7 }); cue(w('thirty', 1), 'stamp'); }

  { const st = shot('S02', 2, 'two calendars 12 Dec 1996 -> 12 Dec 2026, years counter 0->30; line 3: sticky 3 DECADES OF NOTICE', (lt, d, t, st) => {
      K.page(0.004, 1);
      pop(seg(lt, 0, 0.4), 470, 430, () => K.calendar(470, 430, 'Dec', 12, { s: 1.3, rot: -0.06, year: '1996' }));
      const tw = wk('twelfth', 2, 1) - st;
      K.arrow(700, 430, 1180, 430, seg(lt, 0.6, tw), C.red, 10, -0.18);
      K.counter(940, 250, 0, 30, seg(lt, 0.6, tw), { size: 120, color: C.red, suffix: ' yrs', font: F.marker });
      pop(seg(lt, tw, tw + 0.4), 1450, 430, () => K.calendar(1450, 430, 'Dec', 12, { s: 1.3, rot: 0.05, year: '2026' }));
      const th = w('three', 3) - st;
      pop(seg(lt, th, th + 0.4), 960, 770, () => K.sticky(960, 770, '3 DECADES\nOF NOTICE', { rot: -0.04, s: 0.95, color: C.yellow }));
    }, { zoom: 0.05 }); cue(L(2) + 0.6, 'slide', { dur: 1.2, gain: 0.5 }); cue(w('three', 3), 'pop', { gain: 0.6 }); }
  S[S.length - 1].sub = true;

  { const st = shot('S04', 4, 'empty talks table, TALKS folder sealed, stamp NOT STARTED', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 700, '142,63,214', 0.45);
      K.roundTable(960, 600, 380, 150, [], { p: 1, label: '' }); tagPerson(380, 560, 1.8, C.inkSoft, 3, 'INDIA', 40); tagPerson(1540, 560, 1.8, C.inkSoft, 8, 'BANGLADESH', 40);
      K.folder(960, 580, 'FORMAL TALKS', { w: 460, h: 240, sub: 'unopened', color: C.pink, rot: -0.03 });
      const tk = w('talks', 4) - st; K.stamp('NOT STARTED', 960, 230, { size: 100, p: seg(lt, tk - 0.1, tk + 0.6), rot: -0.06 });
      note('as of 10 Dec 2026 · Al Jazeera, ThePrint', 1520, 900, { size: 26, color: C.faint, align: 'right' });
    }, { zoom: 0.05 }); cue(w('talks', 4), 'stamp'); }

  { const st = shot('S05', 5, "INDIA'S POSITION card: old terms cannot continue in present form", (lt, d, t, st) => {
      K.desk(); glow(700, 400, 800, '142,63,214', 0.45);
      const pf = w('present', 5) - st;
      K.card(900, 470, 1240, 470, "INDIA'S POSITION", ['The old terms cannot continue', '"in its present form"'], { rot: 0, p: seg(lt, 0.2, 2.6), size: 60 });
      K.highlight(305, 427, 660, 66, seg(lt, pf, pf + 0.5));
      text('"in its present form"', 314, 427, { font: F.type, size: 60, color: C.ink, p: seg(lt, 0.2, 2.6) > 0.6 ? 1 : 0 });
      note('Indian officials, as reported by ThePrint, 10 Dec 2026', 1500, 770, { size: 26, color: C.faint, align: 'right' });
      tagBox('INDIA', 1560, 210, { size: 54, fg: IN, p: seg(lt, 0, 0.4) });
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 1.8 }); }

  { const st = shot('S06', 6, "BANGLADESH'S POSITION: a guarantee + a reply (envelope pops)", (lt, d, t, st) => {
      K.desk(); glow(1200, 400, 800, '34,211,238', 0.4);
      K.card(760, 440, 1060, 440, "BANGLADESH'S POSITION", ['We would like:', '1. a guarantee'], { rot: 0.02, p: seg(lt, 0.2, 1.8), size: 60, seed: 12 });
      const r = w('reply', 6) - st;
      text('2. a reply', 290, 600, { font: F.marker, size: 76, color: C.pink, p: seg(lt, r - 0.1, r + 0.3), rot: -0.03 });
      pop(seg(lt, r, r + 0.5), 1500, 600, () => K.envelope(1500, 600, 1.1, { rot: 0.08, label: 'RE: RENEWAL TALKS', stampTxt: '?' }));
      tagBox('BANGLADESH', 1480, 220, { size: 54, fg: BD, p: seg(lt, 0, 0.4) });
    }, { zoom: 0.05 }); cue(w('reply', 6), 'pop', { gain: 0.6 }); }

  { const st = shot('S07', 7, 'joke: the river position: a slope, water rolling downhill, sticky THE RIVER', (lt, d, t, st) => {
      K.page(-0.006, 3);
      const dh = w('downhill', 7) - st;
      hand([[160, 300], [700, 420], [1200, 620], [1760, 860]], C.ink, 10, seg(lt, 0, 0.8), 7501, 1.4);
      K.river([[160, 270], [700, 390], [1200, 590], [1760, 830]], 56, { p: seg(lt, 0.3, dh + 0.6), flow: 1.6 });
      K.sticky(420, 660, "THE RIVER'S\nPOSITION", { rot: -0.06, s: 1.0, color: C.cyan });
      text('DOWNHILL', 1330, 330, { font: F.head, weight: '700', size: 150, color: C.red, align: 'center', rot: 0.18, p: seg(lt, dh, dh + 0.4) });
      K.arrow(1100, 470, 1500, 650, seg(lt, dh + 0.2, dh + 0.7), C.pink, 9, 0.1);
    }, { zoom: 0.06 }); cue(w('downhill', 7), 'marker', { dur: 0.5 }); }

  { const st = shot('S08', 8, "TODAY'S FILE agenda 1-5, ticks as said (lines 8-11)", (lt, d, t, st) => {
      K.page(0.004, 5);
      const rows = ['1. What actually runs out', '2. How we got here', '3. The letters', '4. The politics back home', '5. What happens to the water'];
      const at = [w('one', 9), w('two', 9), w('three', 10), w('four', 10), w('five', 11)].map((x) => x - st);
      sheet(960, 480, 1400, 800, { seed: 33, color: C.white, torn: 't', lines: true });
      text("TODAY'S FILE", 330, 150, { font: F.head, weight: '700', size: 66, color: C.red, p: seg(lt, 0, 0.5) });
      K.river([[1580, 120], [1640, 400], [1580, 680], [1650, 900]], 40, { p: seg(lt, 0, 1.2) });
      rows.forEach((r, i) => { const p = seg(lt, at[i], at[i] + 0.7); text(r, 340, 270 + i * 128, { font: F.type, size: 58, p }); K.tick(1460, 270 + i * 128, 1, seg(lt, at[i] + 0.7, at[i] + 1.0)); });
    }, { cam: [960, 480], zoom: 0.05 });
    [w('one', 9), w('two', 9), w('three', 10), w('four', 10), w('five', 11)].forEach((x) => cue(x, 'type', { dur: 0.6 })); }
  S[S.length - 1].sub = true;

  // ══ CHAPTER 1 ══════════════════════════════════════════════════════
  { const st = shot('S12', 12, 'chapter card 1', (lt) => K.chapter(1, 'What runs out', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S13', 13, 'map draws: GANGA -> border -> PADMA', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '34,211,238', 0.3);
      const pd = w('padma', 13) - st;
      riverMap(lt, { p: seg(lt, 0, pd), split: 0, labels: seg(lt, 0.4, 1.0), border: seg(lt, 0.2, 1.0), barrage: 0, kolkata: 0, base: 100 });
      if (lt > pd) K.circleMark(1420, 560, 150, 70, seg(lt, pd, pd + 0.5), C.yellow);
    }, { cam: [960, 520], zoom: 0.05 }); cue(w('padma', 13), 'marker', { dur: 0.5 }); }

  { const st = shot('S14', 14, 'zoom on the junction: Farakka Barrage stamps in, built 1975', (lt, d, t, st) => {
      K.desk(); glow(1030, 420, 700, '255,62,165', 0.45);
      riverMap(lt, { p: 1, split: 0, labels: 1, border: 1, barrage: 0, kolkata: 0, base: 100 });
      const fk = w('farakka', 14) - st, ns = w('nineteen', 14) - st;
      K.barrage(1030, 410, 0.95, { rot: 0.35, gates: 6, open: 0.4, p: seg(lt, fk - 0.2, fk + 0.4) });
      tagBox('FARAKKA BARRAGE', 700, 210, { size: 56, bg: C.yellow, p: seg(lt, fk, fk + 0.4) });
      K.arrow(860, 260, 980, 350, seg(lt, fk + 0.3, fk + 0.7), C.yellow, 8, -0.2);
      pop(seg(lt, ns, ns + 0.4), 600, 640, () => { sheet(600, 640, 360, 220, { color: C.white, seed: 5, torn: 'b', rot: -0.05 }); text('BUILT 1975', 600, 610, { font: F.head, weight: '700', size: 64, color: C.red, align: 'center', rot: -0.05 }); text('by India', 600, 690, { font: F.type, size: 40, align: 'center', rot: -0.05 }); });
    }, { cam: [1000, 430], zoom: 0.12 }); cue(w('farakka', 14), 'thud', { gain: 0.6 }); }

  { const st = shot('S15', 15, 'Hooghly branch opens to Kolkata Port, silt dots flushed', (lt, d, t, st) => {
      K.desk(); glow(900, 760, 600, '255,214,10', 0.3);
      const hg = w('hooghly', 15) - st, kl = w('kolkata', 15) - st;
      riverMap(lt, { p: 1, split: lerp(0.02, 0.4, eio(seg(lt, hg - 0.6, hg + 0.6))), labels: 1, border: 1, barrage: 1, kolkata: seg(lt, kl - 0.3, kl + 0.2), base: 100 });
      for (let i = 0; i < 14; i++) { const q = clamp((lt - kl + 0.4) * 0.5 - i * 0.04); const x = lerp(990, 860, q) + (rnd(i) - 0.5) * 50, y = lerp(560, 930, q) + rnd(i + 5) * 30; if (lt > hg) circle(x, y, 10, '#56209A'); }
      text('flush the silt', 1290, 820, { font: F.marker, size: 62, color: C.yellow, align: 'center', p: seg(lt, kl, kl + 0.5) });
    }, { cam: [960, 600], zoom: 0.06 }); cue(w('hooghly', 15), 'slide', { dur: 1.0, gain: 0.5 }); }

  { const st = shot('S16', 16, 'CUSEC explainer: 1 cubic foot cube + bucket pouring every second, seconds counter', (lt, d, t, st) => {
      K.page(0.006, 3);
      text('1 CUSEC', 520, 210, { font: F.head, weight: '700', size: 150, color: C.red, align: 'center', p: seg(lt, 0, 0.3) });
      text('= 1 cubic foot of water', 520, 340, { font: F.type, size: 48, align: 'center', p: seg(lt, 0.4, 1.4) });
      text('every second', 520, 410, { font: F.marker, size: 60, color: C.pink, align: 'center', p: seg(lt, 1.2, 1.8) });
      ctx.save(); ctx.translate(500, 670); ctx.fillStyle = C.cyan; ctx.fillRect(-110, -110, 220, 220); ctx.fillStyle = '#7DE8F7'; ctx.beginPath(); ctx.moveTo(-110, -110); ctx.lineTo(-50, -170); ctx.lineTo(170, -170); ctx.lineTo(110, -110); ctx.fill(); ctx.fillStyle = '#0E9FB8'; ctx.beginPath(); ctx.moveTo(110, -110); ctx.lineTo(170, -170); ctx.lineTo(170, 50); ctx.lineTo(110, 110); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.strokeRect(-110, -110, 220, 220); ctx.restore();
      text('1 ft', 500, 820, { font: F.type, size: 34, align: 'center' });
      const bk = w('bucket', 16) - st, tilt = Math.abs(Math.sin(Math.max(0, lt - bk) * 3)) * 0.3 * seg(lt, bk, bk + 0.3);
      pop(seg(lt, bk - 0.2, bk + 0.3), 1360, 470, () => { if (lt > bk + 0.2) K.river([[1240, 400], [1190, 620], [1180, 840]], 34, { flow: 2.5 }); K.bucket(1360, 470, 1.2, { fill: 0.75, tilt: -0.35 - tilt }); });
      text('…every second, forever', 1450, 870, { font: F.marker, size: 54, color: C.pink, align: 'center', p: seg(lt, bk + 0.8, bk + 1.6) });
    }, { zoom: 0.05 }); cue(w('bucket', 16), 'pop', { gain: 0.5 }); }

  { const st = shot('S17', 17, 'split slider: water to KOLKATA vs on to BANGLADESH swings', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '34,211,238', 0.3);
      const sp = 0.4 + Math.sin(lt * 1.6) * 0.22 * seg(lt, 0.5, 1.2);
      riverMap(lt, { p: 1, split: sp, labels: 1, border: 1, barrage: 1, kolkata: 1, base: 104 });
      const bd = w('bangladesh', 17) - st;
      tagBox('MORE → KOLKATA', 560, 640, { size: 46, bg: C.yellow });
      tagBox('LESS → BANGLADESH', 1520, 330, { size: 46, bg: C.yellow, p: seg(lt, bd - 0.6, bd) });
      note('(illustration, not real shares)', 560, 720, { size: 28, color: C.white });
    }, { cam: [960, 520], zoom: 0.04 }); }

  { const st = shot('S18', 18, 'Jan-May strip of 15 ten-day blocks filling', (lt, d, t, st) => {
      K.page(-0.004, 4);
      head('THE DRY SEASON, IN TEN-DAY BLOCKS', 160, 58, C.ink, seg(lt, 0, 0.8));
      const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY'], tn = 1.6;
      months.forEach((m, i) => text(m, 345 + i * 315, 340, { font: F.head, weight: '700', size: 58, color: C.red, align: 'center', p: seg(lt, 0.4 + i * 0.15, 0.7 + i * 0.15) }));
      for (let k = 0; k < 15; k++) { const x = 190 + k * 105, p = seg(lt, tn - 0.5 + k * 0.1, tn - 0.2 + k * 0.1);
        if (p > 0) { ctx.fillStyle = ['#FFD60A', '#FF3EA5', '#22D3EE'][k % 3]; ctx.globalAlpha = p; ctx.fillRect(x, 420, 92, 260); ctx.globalAlpha = 1; hand([[x, 420], [x + 92, 420], [x + 92, 680], [x, 680], [x, 420]], C.ink, 4, p, 7600 + k, 1); text('10', x + 46, 550, { font: F.head, weight: '700', size: 50, color: C.ink, align: 'center', p }); } }
      text('15 periods · 1 January to 31 May', 960, 790, { font: F.type, size: 44, align: 'center', p: seg(lt, tn + 1.4, tn + 2.6) });
    }, { zoom: 0.05 }); cue(w('ten', 18) - 0.5, 'marker', { dur: 1.6, gain: 0.5 }); }

  // the formula: one evolving tube across lines 19-21
  { const st = shot('S19', 19, 'formula: flow tube at 70k split half/half; 72k -> BD 35k; 80k -> IN 40k; table rows highlight', (lt, d, t, st) => {
      K.page(0.004, 6);
      const a = w('seventy', 19) - st, b = w('between', 20) - st, c = w('above', 21) - st;
      const stage = lt < b - 0.2 ? 0 : lt < c - 0.2 ? 1 : 2;
      const tot = [70000, 72000, 80000][stage];
      const grow = stage === 0 ? eo(seg(lt, a - 0.3, a + 1.0)) : 1;
      const IN0 = stage === 0 ? 35000 : stage === 1 ? tot - 35000 : 40000, BD0 = tot - IN0;
      K.flowTube(430, 880, IN0 * grow, BD0 * grow, { scale: 0.0072, w: 270, max: 85000, colA: C.red, colB: C.cyan, labA: 'INDIA', labB: 'BANGLADESH' });
      K.counter(430, 165, 0, tot, stage === 0 ? seg(lt, a - 0.3, a + 1.0) : 1, { size: 74, suffix: ' cusecs', color: C.ink });
      text('example flow', 430, 230, { font: F.type, size: 30, color: C.inkSoft, align: 'center' });
      const rows = [['70,000 or less', 'half and half'], ['70,000 – 75,000', 'Bangladesh 35,000 · India the rest'], ['over 75,000', 'India 40,000 · Bangladesh the rest']];
      sheet(1220, 500, 1000, 720, { seed: 61, color: C.white, torn: '', lines: false });
      text('THE 1996 FORMULA (AT FARAKKA)', 1220, 200, { font: F.head, weight: '700', size: 50, align: 'center' });
      rows.forEach((r, i) => { const on = [a, b, c][i]; const p = seg(lt, on - 0.2, on + 0.6); const y = 330 + i * 190;
        if (stage === i) { ctx.fillStyle = 'rgba(255,214,10,0.75)'; ctx.fillRect(745, y - 55, 950, 150); }
        text(r[0], 780, y, { font: F.head, weight: '700', size: 56, color: C.red, p }); text(r[1], 780, y + 66, { font: F.type, size: 40, color: C.ink, p: seg(lt, on + 0.2, on + 1.2) }); });
    }, { zoom: 0.03 });
    cue(w('seventy', 19), 'slide', { dur: 0.9, gain: 0.5 }); cue(w('between', 20), 'pop', { gain: 0.5 }); cue(w('above', 21), 'pop', { gain: 0.5 }); }
  S[S.length - 1].sub = true;

  { const st = shot('S22', 22, 'turns: two taps alternate on/off, 35,000 each, 10 days on 10 days off', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '255,62,165', 0.35);
      const tn = w('turns', 22) - st, ph = lt > tn ? Math.floor((lt - tn) / 1.1) % 2 : -1;
      const onA = ph === 0 ? 1 : ph === 1 ? 0.15 : 0.6, onB = ph === 1 ? 1 : ph === 0 ? 0.15 : 0.6;
      K.tap(560, 360, 1.15, { on: onA, color: C.red }); K.tap(1360, 360, 1.15, { on: onB, color: '#0E9FB8' });
      tagBox('INDIA', 540, 800, { size: 52, fg: IN }); tagBox('BANGLADESH', 1340, 800, { size: 52, fg: BD });
      banner('35,000 CUSECS EACH · IN TURNS', 140, seg(lt, 0.2, 0.7), { size: 70, wd: 1400, bg: C.yellow });
      if (ph >= 0) { const a = ph === 0 ? 560 : 1360; text('10 DAYS ON', a + 20, 660, { font: F.marker, size: 62, color: C.yellow, align: 'center' }); text('10 days off', (ph === 0 ? 1360 : 560) + 20, 660, { font: F.type, size: 44, color: C.white, align: 'center' }); }
      note('guaranteed turns, 11 March - 10 May', 960, 905, { size: 30, color: C.white });
    }, { zoom: 0.05 }); cue(w('turns', 22), 'tock', { gain: 0.5 }); cue(w('turns', 22) + 1.1, 'tock', { gain: 0.5 }); cue(w('turns', 22) + 2.2, 'tock', { gain: 0.5 }); }

  { const st = shot('S23', 23, 'joke: LUXURY TIMESHARE brochure with a river, stamp FOR A RIVER', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 900, '255,214,10', 0.35);
      ctx.save(); ctx.translate(960, 470); ctx.rotate(-0.03); sheet(0, 0, 1100, 700, { seed: 81, color: '#FFE6F3', torn: '' });
      text('one property · two owners · strict dates', 0, -160, { font: F.type, size: 38, align: 'center' });
      ctx.fillStyle = '#E2FAFF'; ctx.fillRect(-420, -110, 840, 330); ctx.restore();
      K.river([[560, 540], [800, 620], [1100, 560], [1360, 650]], 60, { flow: 1.2 });
      for (let i = 0; i < 3; i++) K.tree(640 + i * 330, 470 + (i % 2) * 20, 0.6, ['#C9A2F2', '#FFD60A', '#FF5A5F'][i]);
      const tm = w('timeshare', 23) - st, rv = w('river', 23) - st;
      K.highlight(600, 215, 720, 96, seg(lt, tm - 0.1, tm + 0.4));
      text('LUXURY TIMESHARE', 960, 215, { font: F.head, weight: '700', size: 96, color: C.red, align: 'center', spacing: 4, rot: -0.03 });
      K.stamp('FOR A RIVER', 1420, 790, { size: 96, p: seg(lt, rv - 0.1, rv + 0.6), rot: 0.1 });
    }, { zoom: 0.06 }); cue(w('river', 23), 'stamp'); }

  { const st = shot('S24', 24, 'flow gauge sinks below 50,000 line, "?" no number; line 25: meeting table + IMMEDIATE CONSULTATIONS stamp', (lt, d, t, st) => {
      K.page(-0.006, 7);
      const ff = w('fifty', 24) - st, mt = w('meeting', 25) - st, im = w('immediate', 25) - st;
      const v = lerp(70000, 42000, eio(seg(lt, 0.4, ff + 0.6)));
      K.flowTube(420, 880, 0, v, { scale: 0.0085, w: 240, max: 85000, colB: C.cyan, labB: '' });
      const ly = 880 - 50000 * 0.0085; ctx.setLineDash([20, 12]); hand([[230, ly], [620, ly]], C.pink, 6, seg(lt, 0.2, 0.8), 7701, 0.6); ctx.setLineDash([]);
      text('50,000', 640, ly, { font: F.marker, size: 50, color: C.pink });
      K.counter(420, 140, 0, Math.round(v / 1000) * 1000, 1, { size: 70, suffix: ' cusecs', hideAtZero: false });
      if (lt < mt - 0.2) { text('promised number:', 1250, 330, { font: F.type, size: 56, align: 'center', p: seg(lt, ff + 0.6, ff + 1.4) }); text('?', 1250, 580, { font: F.marker, size: 320, color: C.red, align: 'center', p: seg(lt, ff + 1.2, ff + 1.5) }); }
      else { K.roundTable(1250, 600, 300, 120, [{ tag: 'INDIA' }, { tag: 'BANGLADESH' }], { p: seg(lt, mt - 0.2, mt + 0.3), label: 'MEETING' });
        K.stamp('IMMEDIATE CONSULTATIONS', 1250, 200, { size: 62, p: seg(lt, im, im + 0.7), rot: -0.05 }); }
    }, { zoom: 0.04 }); cue(w('meeting', 25), 'pop', { gain: 0.6 }); cue(w('immediate', 25), 'stamp'); }
  S[S.length - 1].sub = true;

  { const st = shot('S26', 26, 'calendar 12 Dec 2026 + END DATE stamp on the treaty', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 800, '255,62,165', 0.4);
      sheet(1150, 480, 900, 640, { color: C.white, seed: 52, torn: '' });
      text('GANGA WATER TREATY', 1150, 250, { font: F.head, weight: '700', size: 66, align: 'center' });
      for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(40,36,30,0.22)'; ctx.fillRect(800, 330 + i * 46, 700 * (i === 5 ? 0.5 : 1), 10); }
      pop(seg(lt, 0, 0.4), 450, 450, () => K.calendar(450, 450, 'Dec', 12, { s: 1.35, rot: -0.07, year: '2026' }));
      const ed = w('end', 26) - st; K.stamp('END DATE', 1180, 580, { size: 120, p: seg(lt, ed - 0.1, ed + 0.6), rot: -0.1 });
    }, { zoom: 0.06 }); cue(w('end', 26), 'stamp'); }

  // ══ CHAPTER 2 ══════════════════════════════════════════════════════
  { const st = shot('S27', 27, 'chapter card 2', (lt) => K.chapter(2, 'How we got here', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  const YEARS = [[1975, 220], [1977, 470], [1982, 760], [1996, 1240], [2026, 1700]];
  const timeline = (lt, upto) => { hand([[140, 300], [1800, 300]], C.ink, 7, seg(lt, 0, 0.8), 7801, 1);
    YEARS.forEach(([y, x], i) => { if (i > upto) return; circle(x, 300, 18, i === upto ? C.pink : C.red); text(String(y), x, 230, { font: F.head, weight: '700', size: 54, color: i === upto ? C.red : C.inkSoft, align: 'center' }); }); };

  { const st = shot('S28', 28, 'timeline 1975: barrage starts running, sticky NO DEAL', (lt, d, t, st) => {
      K.page(0.004, 8); timeline(lt, 0);
      K.river([[140, 600], [420, 620]], 70, { p: seg(lt, 0.4, 0.8) }); K.river([[420, 620], [900, 660]], 70, { p: seg(lt, 0.6, 1.0) });
      K.barrage(420, 620, 0.9, { rot: 0, gates: 6, open: 0.6, p: seg(lt, 0.2, 0.7) });
      text('FARAKKA STARTS', 520, 860, { font: F.head, weight: '700', size: 52, align: 'center', p: seg(lt, 0.6, 1.2) });
      const nd = w('deal', 28) - st; pop(seg(lt, nd - 0.2, nd + 0.3), 1300, 620, () => K.sticky(1300, 620, 'LONG-TERM\nDEAL:\nNONE', { rot: 0.06, s: 1.1, color: C.yellow }));
    }, { zoom: 0.05 }); cue(w('deal', 28), 'pop', { gain: 0.6 }); }

  { const st = shot('S29', 29, 'United Nations General Assembly: hall doodle + COMPLAINT folder flies in', (lt, d, t, st) => {
      K.desk(); glow(960, 420, 900, '34,211,238', 0.35);
      K.building(1100, 560, 2.0, { kind: 'hall', color: '#E2FAFF', p: seg(lt, 0, 0.5) });
      const un = w('united', 29) - st;
      banner('UNITED NATIONS GENERAL ASSEMBLY', 150, seg(lt, un - 0.2, un + 0.3), { size: 70, wd: 1500, bg: C.cyan });
      const p = eo(seg(lt, 0.3, 1.1)); if (p > 0) K.folder(lerp(-300, 470, p), 700, 'COMPLAINT', { w: 420, h: 260, color: C.pink, rot: -0.08, sub: 'Bangladesh' });
      text('1976', 1580, 760, { font: F.marker, size: 120, color: C.yellow, align: 'center', p: seg(lt, un + 0.5, un + 0.8) });
    }, { zoom: 0.05 }); cue(L(29) + 0.4, 'slide', { dur: 0.8, gain: 0.5 }); }

  { const st = shot('S30', 30, '1977 agreement doc: 5 YEARS, highlighted GUARANTEE CLAUSE', (lt, d, t, st) => {
      K.page(-0.004, 9); timeline(lt, 1);
      sheet(960, 640, 1300, 520, { color: C.white, seed: 71, torn: '' });
      text('1977 AGREEMENT · 5 YEARS', 960, 450, { font: F.head, weight: '700', size: 60, align: 'center' });
      const g = w('guarantee', 30) - st, by = w('bad', 30) - st;
      K.highlight(600, 570, 720, 80, seg(lt, g - 0.1, g + 0.6));
      text('GUARANTEE CLAUSE', 960, 570, { font: F.head, weight: '700', size: 76, color: C.ink, align: 'center' });
      text('a minimum share for Bangladesh', 960, 670, { font: F.type, size: 46, align: 'center', p: seg(lt, g + 0.4, g + 1.6) });
      text('even in a bad year', 960, 760, { font: F.marker, size: 58, color: C.pink, align: 'center', p: seg(lt, by - 0.2, by + 0.4) });
    }, { zoom: 0.04 }); cue(w('guarantee', 30), 'marker', { dur: 0.6 }); }

  { const st = shot('S31', 31, '1982: EXPIRED, not renewed', (lt, d, t, st) => {
      K.page(0.006, 10); timeline(lt, 2);
      sheet(960, 640, 1100, 460, { color: C.white, seed: 71, torn: '', rot: 0.02 });
      text('1977 AGREEMENT', 960, 520, { font: F.head, weight: '700', size: 70, align: 'center', color: C.inkSoft });
      K.stamp('EXPIRED', 960, 670, { size: 140, p: seg(lt, 0.6, 1.4), sub: 'not renewed', rot: -0.08 });
    }, { zoom: 0.05 }); cue(L(31) + 0.65, 'stamp'); }

  { const st = shot('S32', 32, 'between 1982 and 1996: stickies SHORT-TERM, SHORT-TERM, then dashed empty box NOTHING BINDING', (lt, d, t, st) => {
      K.page(-0.004, 11); timeline(lt, 2);
      const sh = w('short', 32) - st, nb = w('nothing', 32) - st;
      pop(seg(lt, sh - 0.1, sh + 0.3), 760, 600, () => K.sticky(760, 600, 'SHORT-\nTERM', { rot: -0.05, s: 0.75, color: C.yellow }));
      pop(seg(lt, sh + 0.3, sh + 0.7), 1020, 630, () => K.sticky(1020, 630, 'SHORT-\nTERM', { rot: 0.06, s: 0.75, color: C.cyan }));
      ctx.setLineDash([16, 14]); hand([[1200, 470], [1640, 470], [1640, 790], [1200, 790], [1200, 470]], C.red, 5, seg(lt, nb - 0.2, nb + 0.6), 7901, 1); ctx.setLineDash([]);
      text('nothing binding', 1420, 630, { font: F.marker, size: 56, color: C.red, align: 'center', p: seg(lt, nb, nb + 0.6) });
      hand([[760, 380], [1240, 380]], C.pink, 10, seg(lt, 0.2, 1.0), 7911, 0.6);
    }, { zoom: 0.05 }); }

  { const st = shot('S33', 33, '1996: two faceless PMs sign, tags, stamp 30-YEAR TREATY', (lt, d, t, st) => {
      K.page(0.004, 12); timeline(lt, 3);
      tagPerson(480, 640, 2.0, C.inkSoft, 3, 'INDIA · PM DEVE GOWDA', 32); tagPerson(1440, 640, 2.0, C.inkSoft, 8, 'BANGLADESH · PM SHEIKH HASINA', 30);
      sheet(960, 640, 380, 260, { color: C.white, seed: 23, torn: '' }); K.signature(960, 620, 220, seg(lt, 1.0, 2.6));
      const ty = w('thirty', 33) - st; K.stamp('30-YEAR TREATY', 960, 450, { size: 80, p: seg(lt, ty - 0.1, ty + 0.6), rot: -0.05 });
      note('New Delhi · 12 Dec 1996', 960, 810, { size: 30 });
    }, { zoom: 0.05 }); cue(w('thirty', 33), 'stamp'); }

  { const st = shot('S34', 34, 'checklist: formula tick, turns tick, meeting tick, minimum guarantee cross', (lt, d, t, st) => {
      K.page(-0.006, 13);
      sheet(960, 480, 1200, 780, { color: C.white, seed: 31, torn: 't', lines: true });
      text('WHAT 1996 HAD', 420, 170, { font: F.head, weight: '700', size: 64, color: C.red });
      const items = [['the formula', w('formula', 34)], ['turns in the driest weeks', w('turn', 34)], ['that meeting', w('meeting', 34)], ['a minimum-share guarantee', w('guarantee', 34)]];
      items.forEach(([s, at], i) => { const a = at - st, y = 310 + i * 140; text(s, 440, y, { font: F.type, size: 56, p: seg(lt, a - 0.3, a + 0.3) }); if (i < 3) K.tick(1420, y, 1, seg(lt, a, a + 0.3)); else { K.cross(1420, y, 1.1, seg(lt, a, a + 0.5), C.pink); K.strike(430, 1240, y, seg(lt, a + 0.3, a + 0.8), C.pink); } });
    }, { zoom: 0.05 }); cue(w('guarantee', 34), 'marker', { dur: 0.5 }); }

  { const st = shot('S35', 35, 'thirty years of governments: nameplates pile up on both sides', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '142,63,214', 0.45);
      head('30 YEARS', 170, 110, C.yellow, seg(lt, 0, 0.3));
      const n = Math.floor(seg(lt, 0.6, d - 0.4) * 7);
      [[540, 'INDIA', IN], [1380, 'BANGLADESH', BD]].forEach(([x, lab, col], j) => {
        tagBox(lab, x, 330, { size: 50, fg: col });
        for (let k = 0; k <= n; k++) { const yy = 520 + (k % 4) * 30, xx = x + (k % 4) * 18 - 25; ctx.save(); ctx.translate(xx, yy); ctx.rotate((rnd(k + j * 9) - 0.5) * 0.25); ctx.fillStyle = [C.yellow, C.pink, C.cyan, '#C9A2F2', C.coral][(k + j) % 5]; ctx.fillRect(-200, -60, 400, 120); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(-200, -60, 400, 120); text('NEW GOVERNMENT', 0, 2, { font: F.head, weight: '700', size: 46, color: C.ink, align: 'center' }); ctx.restore(); }
      });
      note('(illustration)', 960, 840, { color: C.white, size: 28 });
    }, { zoom: 0.05 }); }

  { const st = shot('S36', 36, 'signatory lost power 2024, now lives in India: faceless figure with suitcase crosses the border line', (lt, d, t, st) => {
      K.page(0.004, 14);
      ctx.setLineDash([26, 18]); hand([[960, 150], [960, 880]], C.ink, 5, 1, 8001, 0.8); ctx.setLineDash([]);
      tagBox('INDIA', 520, 190, { size: 46, fg: IN }); tagBox('BANGLADESH', 1400, 190, { size: 46, fg: BD });
      const pw = w('power', 36) - st, li = w('lives', 36) - st, x = lerp(1400, 560, eio(seg(lt, pw, li + 0.6)));
      K.person(x, 600, 2.2, C.inkSoft, 4); ctx.fillStyle = C.coral; ctx.fillRect(x - 170, 640, 90, 110); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(x - 170, 640, 90, 110);
      tagBox('THE 1996 SIGNATORY', x, 380, { size: 38 });
      pop(seg(lt, pw - 0.2, pw + 0.3), 1450, 770, () => K.sticky(1450, 770, 'lost power\n2024', { rot: 0.07, s: 0.75, color: C.yellow }));
    }, { zoom: 0.05 }); cue(w('power', 36), 'slide', { dur: 1.4, gain: 0.5 }); }

  { const st = shot('S37', 37, 'nameplate PM TARIQUE RAHMAN (BNP); sticky in opposition in 1996; line 38 card: ties depend on renewing it', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '34,211,238', 0.4);
      const op = w('opposition', 37) - st, rl = w('relations', 38) - st;
      ctx.save(); ctx.translate(700, 400); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-430, -100, 880, 220); ctx.fillStyle = C.white; ctx.fillRect(-440, -110, 880, 220); ctx.fillStyle = C.kraft; ctx.fillRect(-440, 70, 880, 40); ctx.restore();
      text('PRIME MINISTER', 700, 340, { font: F.type, size: 40, align: 'center' }); text('TARIQUE RAHMAN', 700, 420, { font: F.head, weight: '700', size: 86, align: 'center' });
      tagBox('BANGLADESH · BNP', 700, 580, { size: 40, fg: BD });
      pop(seg(lt, op - 0.2, op + 0.3), 1480, 380, () => K.sticky(1480, 380, 'in opposition\nin 1996', { rot: 0.07, s: 0.9, color: C.yellow }));
      if (lt > rl - 0.3) K.card(1100, 790, 1240, 230, 'HIS PARTY NOW SAYS', ['ties with India depend on renewing it'], { p: seg(lt, rl - 0.3, rl + 1.8), size: 46, rot: -0.01 });
    }, { zoom: 0.05 }); cue(w('opposition', 37), 'pop', { gain: 0.5 }); }
  S[S.length - 1].sub = true;

  { const st = shot('S39', 39, 'New Delhi side: sticky also in opposition in 1996; line 40: handover of TREATY between faceless figures, stamp WARMEST HANDOVER', (lt, d, t, st) => {
      K.page(-0.004, 15);
      const op = w('opposition', 39) - st, ih = w('inherited', 40) - st, wm = w('warmest', 40) - st;
      if (lt < ih - 0.3) { K.building(700, 620, 1.5, { kind: 'hall', color: '#C9A2F2', p: seg(lt, 0, 0.5) }); tagBox('NEW DELHI · TODAY', 700, 300, { size: 64, fg: IN }); pop(seg(lt, op - 0.2, op + 0.3), 1280, 540, () => K.sticky(1280, 540, 'ALSO in\nopposition\nin 1996', { rot: -0.05, s: 1.1, color: C.cyan })); }
      else {
        const p = eio(seg(lt, ih - 0.3, ih + 1.2));
        tagPerson(500, 620, 2.0, C.inkSoft, 2, 'RIVALS, 1996', 36); tagPerson(1420, 620, 2.0, C.inkSoft, 7, 'OWNERS, 2026', 36);
        const fx = lerp(660, 1260, p); ctx.save(); ctx.translate(fx, 540); ctx.rotate(lerp(-0.1, 0.1, p)); sheet(0, 0, 260, 170, { color: C.white, seed: 9, torn: '' }); text('TREATY', 0, 0, { font: F.head, weight: '700', size: 50, align: 'center' }); ctx.restore();
        K.stamp('WARMEST POSSIBLE HANDOVER', 960, 240, { size: 70, p: seg(lt, wm, wm + 0.7), rot: -0.04 });
      }
    }, { zoom: 0.05 }); cue(w('inherited', 40), 'slide', { dur: 1.0, gain: 0.5 }); cue(w('warmest', 40), 'stamp'); }
  S[S.length - 1].sub = true;

  // ══ CHAPTER 3 ══════════════════════════════════════════════════════
  { const st = shot('S41', 41, 'chapter card 3', (lt) => K.chapter(3, 'The letters', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S42', 42, 'calendar Feb -> June; Bangladesh committee table fills', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 900, '34,211,238', 0.35);
      const jn = w('june', 42) - st, cm = w('committee', 42) - st;
      pop(1, 360, 330, () => { sheet(360, 330, 360, 260, { color: C.white, seed: 4, torn: 'b', rot: -0.06 }); text(lt < jn - 0.2 ? 'FEBRUARY' : 'JUNE', 360, 300, { font: F.head, weight: '700', size: 70, color: C.red, align: 'center', rot: -0.06 }); text(lt < jn - 0.2 ? 'new government' : 'committee ready', 360, 380, { font: F.type, size: 32, align: 'center', rot: -0.06 }); });
      K.roundTable(1180, 580, 380, 150, ['', '', '', '', '', '', ''].map(() => ({ color: C.cyan })), { p: seg(lt, cm - 0.4, cm + 0.8), label: 'BANGLADESH TEAM' });
      text('READY', 1180, 900, { font: F.marker, size: 70, color: C.yellow, align: 'center', p: seg(lt, cm + 0.6, cm + 1.0) });
    }, { zoom: 0.05 }); cue(w('june', 42) - 0.2, 'paper', { gain: 1 }); }

  { const st = shot('S43', 43, "empty INDIA'S MATCHING COMMITTEE chair, envelopes fly in on each 'again'", (lt, d, t, st) => {
      K.page(0.004, 16);
      K.bigChair(560, 580, 1.0, '', C.red); tagBox("INDIA'S MATCHING COMMITTEE?", 560, 180, { size: 44, fg: IN });
      const ag = [wk('again', 43, 0) - st, wk('again', 43, 1) - st];
      K.envelope(lerp(2200, 1250, eo(seg(lt, 0.8, 1.4))), 300, 0.85, { rot: 0.05, label: 'TO: NEW DELHI', stampTxt: '1' });
      ag.forEach((a, i) => { const p = eo(seg(lt, a - 0.3, a + 0.3)); if (p > 0) K.envelope(lerp(2200, 1330 + i * 90, p), 500 + i * 180, 0.85, { rot: -0.08 + i * 0.12, label: 'TO: NEW DELHI', stampTxt: String(i + 2) }); });
    }, { zoom: 0.05 }); cue(wk('again', 43, 0), 'slide', { dur: 0.5, gain: 0.5 }); cue(wk('again', 43, 1), 'slide', { dur: 0.5, gain: 0.5 }); }

  { const st = shot('S44', 44, 'four envelopes stacked, giant 4', (lt, d, t, st) => {
      K.desk(); glow(1300, 480, 700, '255,214,10', 0.35);
      const fr = w('four', 44) - st;
      for (let i = 0; i < 4; i++) { const p = eo(seg(lt, 0.2 + i * 0.35, 0.6 + i * 0.35)); if (p > 0) K.envelope(lerp(-400, 600, p), 250 + i * 160, 0.95, { rot: (i % 2 ? 0.06 : -0.05), label: ['June', 'August', '17 November', '3 December'][i], stampTxt: String(i + 1) }); }
      pop(seg(lt, fr - 0.2, fr + 0.4), 1380, 470, () => { text('4', 1380, 420, { font: F.head, weight: '700', size: 420, color: C.yellow, align: 'center' }); text('LETTERS SINCE JUNE', 1380, 720, { font: F.head, weight: '700', size: 64, color: C.white, align: 'center', spacing: 3 }); });
    }, { zoom: 0.05 }); [0, 1, 2, 3].forEach((i) => cue(L(44) + 0.5 + i * 0.35, 'thud', { gain: 0.35 })); cue(w('four', 44), 'pop', { gain: 0.6 }); }

  { const st = shot('S45', 45, "reply letter from India's Jal Shakti Minister; highlight 'the necessary urgency and commitment'; line 47 DATE blank circled + NO DATE stamp", (lt, d, t, st) => {
      K.desk(); glow(960, 480, 900, '142,63,214', 0.4);
      const ur = w('urgency', 46) - st, dt = w('date', 47) - st;
      const y = lerp(-500, 480, eo(seg(lt, 0, 0.7)));
      sheet(900, y, 1240, 800, { color: C.white, seed: 91, torn: '' });
      text("FROM: INDIA'S JAL SHAKTI MINISTER", 330, y - 320, { font: F.type, size: 36, color: C.inkSoft });
      text('C R PATIL', 330, y - 255, { font: F.head, weight: '700', size: 64 });
      text('India will approach the process with', 330, y - 150, { font: F.type, size: 44, p: seg(lt, ur - 2.0, ur - 0.6) });
      K.highlight(320, y - 70, 1060, 66, seg(lt, ur - 0.2, ur + 0.8));
      text('"the necessary urgency and commitment"', 330, y - 70, { font: F.type, size: 46, p: seg(lt, ur - 0.6, ur + 0.6) });
      text('DATE FOR TALKS:', 330, y + 90, { font: F.head, weight: '700', size: 60, p: seg(lt, dt - 0.6, dt - 0.2) });
      hand([[800, y + 120], [1300, y + 120]], C.ink, 4, seg(lt, dt - 0.4, dt), 8101, 0.6);
      K.circleMark(1050, y + 95, 300, 70, seg(lt, dt, dt + 0.6));
      if (lt < L(46) - st - 0.2) K.stamp('REPLIED', 1250, y + 120, { size: 120, p: seg(lt, 1.4, 2.2), rot: -0.08, color: C.red });
      K.stamp('NO DATE', 1360, y + 280, { size: 110, p: seg(lt, dt + 0.7, dt + 1.4), rot: 0.1 });
      note('as reported by Dainik Jagran and ThePrint', 330, y + 360, { size: 26, color: C.inkSoft, align: 'left' });
    }, { cam: [960, 480], zoom: 0.05 }); cue(w('urgency', 46) - 0.2, 'marker', { dur: 0.8 }); cue(w('date', 47) + 0.7, 'stamp'); }
  S[S.length - 1].sub = true;

  { const st = shot('S48', 48, 'Bangladesh water minister complaint: giant WHEN? on a sticky over the letter', (lt, d, t, st) => {
      K.desk(); glow(1200, 500, 800, '34,211,238', 0.4);
      sheet(700, 500, 900, 600, { color: C.white, seed: 91, torn: '', rot: -0.04 });
      text('"the necessary urgency"', 700, 420, { font: F.type, size: 48, align: 'center', rot: -0.04 });
      tagBox("BANGLADESH'S WATER MINISTER", 700, 170, { size: 44, fg: BD });
      const wn = w('when', 48) - st;
      text('the reply "skipped" the timing', 700, 600, { font: F.marker, size: 52, color: C.pink, align: 'center', p: seg(lt, wn - 1.2, wn - 0.2), rot: -0.04 });
      note('his complaint, as reported by ThePrint', 700, 720, { size: 28, rot: -0.04 });
      pop(seg(lt, wn - 0.2, wn + 0.4), 1420, 540, () => { K.sticky(1420, 540, ' ', { rot: 0.06, s: 1.5, color: C.yellow }); text('WHEN?', 1420, 560, { font: F.marker, size: 130, color: C.red, align: 'center', rot: 0.06 }); });
    }, { zoom: 0.05 }); cue(w('when', 48), 'pop', { gain: 0.6 }); }

  { const st = shot('S49', 49, 'Joint Rivers Commission folder: the official route', (lt, d, t, st) => {
      K.page(0.004, 17);
      const jr = w('joint', 49) - st, bo = w('both', 49) - st;
      K.folder(1060, 500, 'THE OFFICIAL ROUTE', { w: 1040, h: 560, color: '#0E9FB8', sub: '', p: seg(lt, jr - 0.3, jr + 1.0) });
      tagBox('INDIA SAYS', 330, 300, { size: 52, fg: IN, p: seg(lt, 0, 0.4) });
      K.arrow(360, 380, 520, 520, seg(lt, 0.3, 0.9), C.red, 8, 0.2);
      text('JOINT RIVERS', 1060, 470, { font: F.head, weight: '700', size: 96, color: C.white, align: 'center', p: seg(lt, jr - 0.2, jr + 0.6) }); text('COMMISSION', 1060, 580, { font: F.head, weight: '700', size: 96, color: C.white, align: 'center', p: seg(lt, jr + 0.2, jr + 0.9) });
      tagBox('BOTH COUNTRIES ALREADY HAVE ONE', 1060, 880, { size: 40, bg: C.yellow, p: seg(lt, bo, bo + 0.4) });
    }, { zoom: 0.05 }); }

  { const st = shot('S50', 50, 'clipping: talks before 12 Dec highly unlikely; snail; will take time', (lt, d, t, st) => {
      K.desk(); glow(800, 400, 800, '255,62,165', 0.3);
      const y = lerp(-400, 400, eo(seg(lt, 0, 0.6)));
      K.clipping(820, y, 1240, 'Talks before 12 December "highly unlikely"', { rot: -0.02, date: 'Government sources · ThePrint · 10 Dec 2026', size: 76, lines: 3 });
      const hu = w('highly', 50) - st, tm = w('time', 50) - st;
      K.snail(1480, 760, 1.9, seg(lt, tm - 1.6, tm));
      text('renegotiation "will take time"', 740, 830, { font: F.marker, size: 60, color: C.yellow, align: 'center', p: seg(lt, tm - 0.5, tm + 0.3) });
      K.underline(260, 1400, y + 92, seg(lt, hu, hu + 0.5), C.pink, 8);
    }, { zoom: 0.05 }); cue(w('highly', 50), 'marker', { dur: 0.5 }); }

  // INDIA'S CASE: one evolving shot across lines 51-53
  { const st = shot('S51', 51, "INDIA'S CASE board: population crowd, thermometer, Bihar + West Bengal tags; line 53 scale tips: RISK on India's side", (lt, d, t, st) => {
      K.page(-0.004, 18);
      head("INDIA'S CASE", 140, 84, IN, seg(lt, 0, 0.5));
      const pp = w('population', 52) - st, cl = w('climate', 52) - st, bh = w('bihar', 52) - st, gu = w('guarantee', 53) - st, rk = w('risk', 53) - st;
      const un = w('unreasonable', 51) - st;
      if (lt < pp - 0.3) { K.stamp('NOT UNREASONABLE', 960, 500, { size: 120, p: seg(lt, un - 0.1, un + 0.6), rot: -0.05, color: C.red }); text('on its own terms', 960, 680, { font: F.marker, size: 60, color: C.ink, align: 'center', p: seg(lt, 0.3, 1.0) }); }
      else if (lt < gu - 0.8) {
        K.crowd(400, 500, 6, 5, { s: 1.2, p: seg(lt, pp - 0.2, pp + 1.0), gap: 56 }); text('more people', 400, 760, { font: F.marker, size: 54, color: C.red, align: 'center', p: seg(lt, pp + 0.4, pp + 0.9) });
        if (lt > cl - 0.3) { const p = seg(lt, cl - 0.3, cl + 0.6); ctx.save(); ctx.globalAlpha = clamp(p * 3); ctx.fillStyle = C.white; ctx.fillRect(930, 300, 70, 360); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.strokeRect(930, 300, 70, 360); ctx.fillStyle = C.coral; const hh = lerp(80, 300, eo(p)); ctx.fillRect(940, 660 - hh, 50, hh); circle(965, 700, 60, C.coral); ctx.restore(); text('a changed climate', 965, 820, { font: F.marker, size: 50, color: C.red, align: 'center', p }); }
        tagBox('BIHAR', 1500, 400, { size: 64, bg: C.yellow, p: seg(lt, bh - 0.2, bh + 0.3) }); tagBox('WEST BENGAL', 1500, 540, { size: 64, bg: C.yellow, p: seg(lt, bh + 0.3, bh + 0.8) });
        text('need more water', 1500, 690, { font: F.marker, size: 54, color: C.red, align: 'center', p: seg(lt, bh + 0.8, bh + 1.4) });
      } else {
        const tip = eio(seg(lt, rk - 0.2, rk + 0.8)) * 0.16;
        ctx.save(); ctx.translate(960, 420); ctx.fillStyle = C.ink; ctx.fillRect(-12, 0, 24, 440); ctx.rotate(-tip); ctx.fillRect(-520, -12, 1040, 24); ctx.restore();
        const lx = 960 - Math.cos(tip) * 500, ly = 420 + Math.sin(tip) * 500, rx = 960 + Math.cos(tip) * 500, ry = 420 - Math.sin(tip) * 500;
        hand([[lx, ly], [lx - 110, ly + 180], [lx + 110, ly + 180], [lx, ly]], C.ink, 5, 1, 8201, 0.6); hand([[rx, ry], [rx - 110, ry + 180], [rx + 110, ry + 180], [rx, ry]], C.ink, 5, 1, 8202, 0.6);
        tagBox('INDIA', lx, ly + 250, { size: 46, fg: IN }); tagBox('BANGLADESH', rx, ry + 250, { size: 46, fg: BD });
        pop(seg(lt, rk - 0.2, rk + 0.4), lx, ly + 130, () => { ctx.fillStyle = C.coral; ctx.fillRect(lx - 100, ly + 70, 200, 110); text('RISK', lx, ly + 127, { font: F.head, weight: '700', size: 60, color: C.white, align: 'center' }); });
        text('A FIXED GUARANTEE?', 960, 290, { font: F.head, weight: '700', size: 70, color: C.ink, align: 'center', p: seg(lt, gu - 0.6, gu + 0.4) });
        note("Indian analysts' argument", 960, 900, { size: 30 });
      }
    }, { zoom: 0.04 }); cue(w('population', 52), 'pop', { gain: 0.4 }); cue(w('risk', 53), 'thud', { gain: 0.6 }); }
  S[S.length - 1].sub = true;

  // BANGLADESH'S CASE: lines 54-55
  { const st = shot('S54', 54, "BANGLADESH'S CASE: downstream arrow; line 55 sea salt creeps inland toward farms and Sundarbans, river pushes it back", (lt, d, t, st) => {
      K.page(0.004, 3);
      head("BANGLADESH'S CASE", 140, 84, BD, seg(lt, 0, 0.5));
      const ds = w('downstream', 54) - st, sl = w('salt', 55) - st, sb = w('sundarbans', 55) - st;
      ctx.fillStyle = '#0E9FB8'; ctx.fillRect(100, 830, 1720, 110); text('THE SEA', 1560, 885, { font: F.head, weight: '700', size: 46, color: C.white, align: 'center', spacing: 6 });
      K.river([[760, 220], [820, 420], [760, 620], [820, 830]], 80, { p: seg(lt, 0.2, 1.2) });
      K.arrow(1000, 260, 1000, 600, seg(lt, ds - 0.3, ds + 0.4), C.pink, 10, 0.05); text('DOWNSTREAM', 1240, 430, { font: F.marker, size: 66, color: C.pink, align: 'center', p: seg(lt, ds, ds + 0.4) });
      if (lt > sl - 0.3) { const push = Math.sin(Math.max(0, lt - sl) * 1.4 - 1.57) * 0.5 + 0.5; K.salt(180, 780 - 220 * push, 1600, 80, 70, seg(lt, sl - 0.3, sl + 0.6)); }
      for (let i = 0; i < 4; i++) K.tree(1300 + i * 140, 720, 0.6);
      text('SUNDARBANS', 1510, 560, { font: F.head, weight: '700', size: 48, color: C.ink, align: 'center', p: seg(lt, sb - 0.3, sb + 0.3) });
      for (let i = 0; i < 4; i++) hand([[200 + i * 110, 720], [280 + i * 110, 720]], '#56209A', 10, seg(lt, sl, sl + 0.6), 8301 + i, 0.5);
      text('FARMS', 360, 640, { font: F.head, weight: '700', size: 48, color: C.ink, align: 'center', p: seg(lt, sl, sl + 0.5) });
      text('SEA SALT', 1060, 720, { font: F.marker, size: 58, color: C.red, align: 'center', p: seg(lt, sl, sl + 0.4) });
    }, { zoom: 0.04 }); cue(w('downstream', 54), 'marker', { dur: 0.5 }); }
  S[S.length - 1].sub = true;

  // two ministers, two positions: lines 56-59
  { const st = shot('S56', 56, 'two Bangladeshi ministers with speech cards; line 59 scoreboard INDIA no date / BANGLADESH 2 positions', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '34,211,238', 0.35);
      const nd = w('new', 57) - st, rn = w('renew', 58) - st, nt = w('no', 59) - st, tw = w('two', 59) - st;
      if (lt < nt - 0.6) {
        tagPerson(480, 640, 2.6, C.cyan, 2, 'WATER MINISTER', 38); tagPerson(1440, 640, 2.6, C.cyan, 6, 'STATE MINISTER, FOREIGN AFFAIRS', 34);
        pop(seg(lt, nd - 0.3, nd + 0.3), 560, 280, () => K.card(540, 270, 820, 260, 'SAYS:', ['new deal + 1977 guarantee'], { size: 54, rot: -0.03 }));
        pop(seg(lt, rn - 0.4, rn + 0.2), 1360, 280, () => K.card(1380, 270, 820, 260, 'SAYS:', ['renew the existing one'], { size: 54, rot: 0.03, seed: 4 }));
        tagBox('BANGLADESH', 960, 560, { size: 56, fg: BD, p: seg(lt, 0, 0.4) });
      } else {
        sheet(960, 480, 1400, 640, { color: C.white, seed: 17, torn: '' });
        head('SCOREBOARD', 230, 80, C.red);
        text('INDIA', 360, 420, { font: F.head, weight: '700', size: 84, color: IN }); text('no date', 1000, 420, { font: F.marker, size: 96, color: C.ink, p: seg(lt, nt - 0.2, nt + 0.3) });
        text('BANGLADESH', 360, 620, { font: F.head, weight: '700', size: 84, color: BD, p: seg(lt, tw - 1.0, tw - 0.6) }); text('2 positions', 1000, 620, { font: F.marker, size: 96, color: C.ink, p: seg(lt, tw - 0.1, tw + 0.4) });
        K.circleMark(1170, 420, 220, 70, seg(lt, nt + 0.2, nt + 0.7), C.pink); K.circleMark(1250, 620, 300, 70, seg(lt, tw + 0.3, tw + 0.8), C.pink);
      }
    }, { zoom: 0.05 }); cue(w('renew', 58), 'pop', { gain: 0.5 }); cue(w('two', 59), 'marker', { dur: 0.5 }); }
  S[S.length - 1].sub = true;

  { const st = shot('S60', 60, 'teaser: two home buildings either side of the border with the river between, sticky NEXT: POLITICS AT HOME (lines 60-61)', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 900, '255,62,165', 0.4);
      ctx.setLineDash([26, 18]); hand([[960, 120], [960, 900]], C.white, 5, 1, 8401, 0.8); ctx.setLineDash([]);
      K.river([[760, 120], [880, 400], [1040, 640], [1160, 900]], 70);
      K.building(420, 560, 1.4, { kind: 'hall', color: '#C9A2F2', label: 'HOME FRONT: INDIA', labelColor: C.white, p: seg(lt, 0.3, 0.8) });
      K.building(1520, 560, 1.4, { kind: 'hall', color: C.cyan, label: 'HOME FRONT: BANGLADESH', labelColor: C.white, p: seg(lt, 0.6, 1.1) });
      const ch = w('chapter', 61) - st;
      pop(seg(lt, ch - 0.2, ch + 0.3), 960, 240, () => K.sticky(960, 240, 'NEXT:\nPOLITICS AT HOME', { rot: 0.05, s: 0.95, color: C.yellow }));
    }, { zoom: 0.06 }); cue(w('chapter', 61), 'pop', { gain: 0.6 }); }
  S[S.length - 1].sub = true;

  // source chips: drawn on top of shots that show numbers or dates
  const SRC = { S01: 'Outlook India; Dainik Jagran, Dec 2026', S02: 'Treaty terms via Outlook; Al Jazeera', S04: 'Al Jazeera, 8 Dec; ThePrint, 10 Dec 2026',
    S14: 'ThePrint; The Quint', S18: 'Treaty terms via Outlook; ThePrint', S19: 'Treaty terms via Outlook; ThePrint; Wikipedia', S22: 'Treaty terms via ThePrint; Dainik Jagran',
    S24: 'Treaty terms via Outlook; ThePrint', S29: 'Ganges water dispute (Wikipedia); Al Jazeera', S30: 'Outlook; Dainik Jagran; Wikipedia', S31: 'Wikipedia; ThePrint',
    S32: 'Al Jazeera; Shafaqna', S33: 'Outlook; Wikipedia', S37: 'Al Jazeera; Dawn; Dhaka Tribune', S42: 'Al Jazeera; Outlook', S44: 'Outlook; ThePrint (via Daily Sun)',
    S45: 'Dainik Jagran; ThePrint; Al Jazeera', S50: 'ThePrint (via Daily Sun), 10 Dec 2026', S51: 'Dainik Jagran; ThePrint', S56: 'Outlook; Al Jazeera' };
  for (const s of S) if (SRC[s.id]) { const f = s.draw, src = SRC[s.id]; s.draw = (lt, d, t) => { f(lt, d, t); ctx.setTransform(1, 0, 0, 1, 0, 0); K.source(src, seg(lt, 0.4, 0.9)); }; }
  return { shots: S, cues: CUES };
}
