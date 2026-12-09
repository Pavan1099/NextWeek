// PART 2 of "India's Parliament Just Got Bigger. Its Winter Session Didn't." — the shot list.
// A shot: { id, at, cam: [cx, cy], zoom, note, still, draw(lt, d, t) } · lt = time in shot, d = shot length.
// Keep everything important between y 80 and 930: the subtitle strip sits at y 965-1035.
// Colours never code a party: GOVT / OPPOSITION / CONGRESS / SP tags all on white, people in neutral pops.
import { ctx, C, F, W, H, IMG, clamp, lerp, seg, eo, eio, eob, rnd, TAU, jit, hand, text, measure, sheet, fillAll, circle } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const POPC = ['#FFD60A', '#22D3EE', '#FF3EA5', '#FF5A5F'];

export function buildShots(script = {}) {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +Math.max(0, t).toFixed(3), type, ...o });
  const INTRO = script.intro !== false && script.part === 1;
  const cut = (i) => (i === 0 && !INTRO ? 0 : L(i) - 0.12);
  const wk = (word, line, k) => { const n = word.toLowerCase().replace(/[^a-z0-9']+/g, ''); const hits = T.words.filter((x) => x.line === line && String(x.w).toLowerCase().replace(/[^a-z0-9']+/g, '').startsWith(n)); if (!hits[k]) throw new Error(`word ${word}#${k} not in line ${line}`); return hits[k].s; };
  const w = (word, line) => wk(word, line, 0);
  const shot = (id, line, note, draw, o = {}) => { const st = cut(line); add({ id, at: st, note, draw: (lt, d, t) => draw(lt, d, t, st), ...o }); cue(st, 'paper', { gain: 0.8 }); return st; };
  const pop = (p, x, y, fn) => { if (p <= 0) return; const s = lerp(0.6, 1, eob(clamp(p))); ctx.save(); ctx.globalAlpha = clamp(p * 3); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); fn(); ctx.restore(); };
  const head = (str, y = 140, size = 64, color = C.ink, p = 1) => text(str, 960, y, { font: F.head, weight: '700', size, color, align: 'center', spacing: 4, p });
  const note = (str, x, y, o = {}) => text(str, x, y, { font: F.type, size: 26, color: C.inkSoft, align: 'center', ...o });
  const tag = (str, x, y, size = 36, bg = C.white) => { const tw = measure(str, F.head, size, '700') + 34; ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x - tw / 2 + 6, y - size / 2 - 8 + 8, tw, size + 18); ctx.fillStyle = bg; ctx.fillRect(x - tw / 2, y - size / 2 - 8, tw, size + 18); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x - tw / 2, y - size / 2 - 8, tw, size + 18); text(str, x, y + 2, { font: F.head, weight: '700', size, color: C.ink, align: 'center' }); };
  const tagPerson = (x, y, s, color, seed, label, tsize = 34) => { K.person(x, y, s, color, seed); if (label) tag(label, x, y + 48 * s + tsize / 2 + 8, tsize); };
  const glow = (x, y, r, rgb, a = 0.45) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400); };
  const banner = (str, y, p, { bg = C.yellow, fg = C.ink, size = 82, wd = 1440, rot = -0.02, x = 960 } = {}) => pop(p, x, y, () => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-wd / 2 + 10, -size * 0.85 + 12, wd, size * 1.7); ctx.fillStyle = bg; ctx.fillRect(-wd / 2, -size * 0.85, wd, size * 1.7); ctx.restore(); text(str, x, y + 4, { font: F.head, weight: '700', size, color: fg, align: 'center', rot }); });
  const tile = (x, y, n, { s = 1, fill = C.red, fg = C.white, p = 1, sub = '' } = {}) => pop(p, x, y, () => { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x - 60 * s + 8, y - 70 * s + 10, 120 * s, 140 * s); ctx.fillStyle = fill; ctx.fillRect(x - 60 * s, y - 70 * s, 120 * s, 140 * s); text(String(n), x, y + 8 * s, { font: F.head, weight: '700', size: 72 * s, color: fg, align: 'center' }); if (sub) text(sub, x, y - 50 * s, { font: F.type, size: 20 * s, color: fg, align: 'center' }); });
  // December 2026 starts on a Tuesday (index 1). Sitting days: 21-24, 28-30.
  const SIT = [21, 22, 23, 24, 28, 29, 30];
  const dec = (x, y, cell, opt = {}) => K.monthGrid(x, y, 'December 2026', 31, 1, { cell, ...opt });
  const fcraFolder = (x, y, p = 1, rot = -0.03, s = 1) => pop(p, x, y, () => K.folder(x, y, 'FCRA AMENDMENT', { rot, w: 520 * s, h: 360 * s, sub: 'BILL, 2026', color: C.red }));

  // ══ CHAPTER 4 ══════════════════════════════════════════════════════
  { const st = shot('S00', 0, 'chapter card 4', (lt) => K.chapter(4, 'How the time was used', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S01', 1, 'Monsoon Session: Jul 20 -> Aug 13 calendars, MONSOON SESSION banner', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '34,211,238', 0.3);
      const a = w('twentieth', 1) - st, b = w('thirteenth', 1) - st;
      banner('MONSOON SESSION 2026', 170, seg(lt, 0.1, 0.5), { bg: C.cyan, size: 76, wd: 1100 });
      pop(seg(lt, a - 0.3, a + 0.2), 560, 540, () => K.calendar(560, 540, 'Jul', 20, { s: 1.25, rot: -0.06, year: '2026' }));
      pop(seg(lt, b - 0.3, b + 0.2), 1360, 540, () => K.calendar(1360, 540, 'Aug', 13, { s: 1.25, rot: 0.05, year: '2026' }));
      K.arrow(800, 540, 1120, 540, seg(lt, a + 0.2, b), C.yellow, 12, -0.25);
      text('last sitting', 1360, 850, { font: F.marker, size: 52, color: C.yellow, align: 'center', p: seg(lt, b + 0.2, b + 0.7) });
    }, { zoom: 0.05 }); cue(w('twentieth', 1), 'pop', { gain: 0.5 }); cue(w('thirteenth', 1), 'pop', { gain: 0.5 }); }

  { const st = shot('S02', 2, "government's count: LS gauge 19%, RS gauge 39%", (lt, d, t, st) => {
      K.desk(); glow(560, 560, 600, '255,214,10', 0.3); glow(1360, 560, 600, '34,211,238', 0.25);
      const n = w('nineteen', 2) - st, th = w('thirty', 2) - st;
      banner("THE GOVERNMENT'S OWN COUNT", 150, seg(lt, 0.1, 0.5), { size: 64, wd: 1100, bg: C.pink, fg: C.white });
      K.gauge(560, 600, 300, lerp(0, 19, eo(seg(lt, n - 0.5, n + 0.8))), { label: 'LOK SABHA', color: C.yellow, size: 110, labelColor: C.white });
      if (lt > th - 0.5) K.gauge(1360, 600, 300, lerp(0, 39, eo(seg(lt, th - 0.5, th + 0.6))), { label: 'RAJYA SABHA', color: C.cyan, size: 110, labelColor: C.white });
      note('of scheduled time worked', 960, 900, { size: 34, color: C.faint });
    }, { cam: [960, 520], zoom: 0.05 }); cue(w('nineteen', 2) - 0.2, 'tock', { gain: 0.5 }); cue(w('thirty', 2) - 0.2, 'tock', { gain: 0.5 }); }

  { const st = shot('S03', 3, 'scoreboard: GOVT COUNT 19/39 vs PRS COUNT 15/33', (lt, d, t, st) => {
      K.page(0.004, 1);
      const f = w('fifteen', 3) - st, th = w('thirty', 3) - st;
      head('TWO COUNTS, ONE SESSION', 150, 66, C.red);
      const col = (x, title, a, b, pA, pB, bg) => { ctx.fillStyle = bg; ctx.fillRect(x - 330, 220, 660, 680); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(x - 330, 220, 660, 680); text(title, x, 280, { font: F.head, weight: '700', size: 52, color: C.ink, align: 'center' });
        text('LOK SABHA', x, 390, { font: F.type, size: 34, align: 'center' }); K.counter(x, 500, 0, a, pA, { size: 150, suffix: '%', color: C.red });
        text('RAJYA SABHA', x, 650, { font: F.type, size: 34, align: 'center' }); K.counter(x, 760, 0, b, pB, { size: 150, suffix: '%', color: C.red }); };
      col(540, 'GOVERNMENT', 19, 39, 1, 1, '#FFF6D6');
      if (lt > f - 0.8) col(1380, 'PRS (STRICTER)', 15, 33, seg(lt, f - 0.3, f + 0.6), seg(lt, th - 0.3, th + 0.6), '#FFE6F3');
    }, { zoom: 0.04 }); cue(w('fifteen', 3) - 0.2, 'type', { dur: 0.5 }); }

  { const st = shot('S04', 4, 'joke: DID IT GO BADLY? crossed out, EXACTLY HOW BADLY? circled', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '255,62,165', 0.3);
      const b1 = wk('badly', 4, 0) - st, ex = w('exactly', 4) - st;
      head('THE ARGUMENT', 150, 60, C.yellow);
      pop(seg(lt, 0.2, 0.6), 520, 500, () => K.sticky(520, 500, 'DID IT GO\nBADLY?', { s: 1.4, rot: -0.05, color: C.cyan }));
      K.cross(520, 500, 2.2, seg(lt, b1 + 0.3, b1 + 0.8), C.pink);
      pop(seg(lt, ex - 0.3, ex + 0.2), 1360, 500, () => K.sticky(1360, 500, 'EXACTLY\nHOW BADLY?', { s: 1.4, rot: 0.05, color: C.yellow }));
      K.circleMark(1360, 500, 300, 230, seg(lt, ex + 0.6, ex + 1.3), C.pink, 9);
    }, { zoom: 0.06 }); cue(wk('badly', 4, 0) + 0.3, 'marker', { dur: 0.5 }); cue(w('exactly', 4), 'pop', { gain: 0.5 }); }

  { const st = shot('S05', 5, 'year strip 2016 -> 2026, 2026 marker drops: LOWEST IN ~10 YEARS', (lt, d, t, st) => {
      K.page(-0.004, 3);
      const lo = w('lowest', 5) - st;
      head('LOK SABHA PRODUCTIVITY, BY PRS', 140, 56, C.red);
      for (let i = 0; i <= 10; i++) { const x = 230 + i * 146, p = seg(lt, 0.1 + i * 0.05, 0.4 + i * 0.05); text(String(2016 + i), x, 860, { font: F.head, weight: '700', size: 40, align: 'center', p, color: i === 10 ? C.red : C.inkSoft }); }
      hand([[170, 820], [1750, 820]], C.ink, 6, seg(lt, 0, 0.6), 3);
      const y = lerp(260, 720, eob(seg(lt, lo - 0.1, lo + 0.6)));
      ctx.fillStyle = C.pink; ctx.beginPath(); ctx.arc(1690, y, 58, 0, TAU); ctx.fill(); text('15%', 1690, y + 3, { font: F.head, weight: '700', size: 42, color: C.white, align: 'center' });
      K.stamp('LOWEST IN ~10 YEARS', 860, 470, { size: 92, p: seg(lt, lo + 0.4, lo + 1.0), rot: -0.06 });
    }, { zoom: 0.04 }); cue(w('lowest', 5), 'thud', { gain: 0.5 }); cue(w('lowest', 5) + 0.45, 'stamp'); }

  { const st = shot('S06', 6, 'ADJOURNED stamps slam onto a row of order papers, clock barely moves', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 800, '142,63,214', 0.45);
      const a = w('adjourned', 6) - st;
      for (let i = 0; i < 5; i++) { const x = 560 + i * 200, y = 500 + (i % 2) * 60; sheet(x, y, 400, 500, { seed: 40 + i, rot: (rnd(i + 3) - 0.5) * 0.2, color: K.PASTEL[i % 6] }); text('ORDER PAPER', x, y - 190, { font: F.type, size: 26, align: 'center' }); }
      for (let i = 0; i < 5; i++) K.stamp('ADJOURNED', 560 + i * 200, 530 + (i % 2) * 60, { size: 56, p: seg(lt, a - 0.2 + i * 0.35, a + 0.3 + i * 0.35), rot: -0.2 + i * 0.08 });
      K.clock(1680, 220, 100, seg(lt, 0, d) * 0.02);
      text('most days', 300, 200, { font: F.marker, size: 60, color: C.yellow, align: 'center', p: seg(lt, 0.2, 0.7) });
    }, { zoom: 0.05 }); for (let i = 0; i < 5; i++) cue(w('adjourned', 6) - 0.15 + i * 0.35, 'stamp', { gain: 0.35 }); }

  { const st = shot('S07', 7, 'OPPOSITION WANTED A DEBATE ON: 3 bars (allegations labelled)', (lt, d, t, st) => {
      K.page(0.005, 2);
      const r1 = w('student', 7) - st, r2 = w('exam', 7) - st, r3 = w('donations', 7) - st;
      tagPerson(300, 520, 2.2, C.coral, 3, 'OPPOSITION', 38);
      head('THE OPPOSITION WANTED A DEBATE ON:', 160, 58, C.red);
      const rows = [['Student protests + police action', r1], ['Alleged exam irregularities', r2], ['Allegations: Ram temple donations', r3]];
      rows.forEach(([s, at], i) => { const y = 340 + i * 190; const p = seg(lt, at - 0.4, at + 0.6); if (p <= 0) return; ctx.fillStyle = POPC[i]; ctx.fillRect(560, y - 62, 1180 * eo(p), 124); text(s, 600, y, { font: F.head, weight: '700', size: 56, p: seg(lt, at - 0.2, at + 0.5) }); });
      note('opposition demands, as reported; allegations are not findings', 1150, 880, { size: 26 });
    }, { zoom: 0.04 }); cue(w('student', 7), 'slide', { dur: 0.4, gain: 0.4 }); cue(w('exam', 7), 'slide', { dur: 0.4, gain: 0.4 }); cue(w('donations', 7), 'slide', { dur: 0.4, gain: 0.4 }); }

  { const st = shot('S08', 8, 'GOVT figure points at OPPOSITION: obstructing; blame -> low gauge', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '255,214,10', 0.25);
      const o = w('obstructing', 8) - st, b = w('blamed', 8) - st;
      tagPerson(420, 540, 2.6, C.cyan, 2, 'GOVERNMENT', 40);
      tagPerson(1500, 540, 2.6, C.coral, 3, 'OPPOSITION', 40);
      K.arrow(620, 420, 1300, 420, seg(lt, o - 0.3, o + 0.3), C.yellow, 12, -0.3);
      pop(seg(lt, o, o + 0.4), 960, 230, () => K.sticky(960, 230, 'OBSTRUCTING\nTHE HOUSE', { s: 1.1, rot: -0.04, color: C.yellow }));
      pop(seg(lt, b, b + 0.4), 960, 700, () => K.gauge(960, 700, 150, 19, { color: C.pink, size: 64, labelColor: C.white }));
      note("the government's case, as reported", 960, 910, { size: 26, color: C.faint });
    }, { zoom: 0.05 }); cue(w('obstructing', 8), 'pop', { gain: 0.5 }); }

  { const st = shot('S09', 9, 'conveyor of bill folders, each PASSED, counter ~12', (lt, d, t, st) => {
      K.page(-0.004, 4);
      const ps = w('passing', 9) - st, dz = w('dozen', 9) - st;
      head('MEANWHILE, THE BILLS', 140, 64, C.red);
      for (let i = 0; i < 12; i++) { const x = 1700 - lt * 420 + i * 300; if (x < -300 || x > 2200) continue; K.folder(x, 560, 'BILL', { w: 240, h: 180, color: POPC[i % 4], sub: '' }); if (x < 1500) K.stamp('PASSED', x, 560, { size: 46, rot: -0.15 }); }
      pop(seg(lt, dz - 0.3, dz + 0.3), 1560, 260, () => { ctx.fillStyle = C.ink; ctx.fillRect(1380, 170, 360, 180); text('ABOUT', 1560, 205, { font: F.type, size: 30, color: C.white, align: 'center' }); K.counter(1560, 285, 0, 12, seg(lt, dz - 0.2, dz + 0.6), { size: 110, color: C.yellow }); });
      text('little or no debate', 960, 830, { font: F.marker, size: 64, color: C.pink, align: 'center', p: seg(lt, dz + 0.6, dz + 1.3) });
    }, { zoom: 0.04 }); cue(w('passing', 9), 'stamp', { gain: 0.4 }); cue(w('dozen', 9), 'pop', { gain: 0.5 }); }

  { const st = shot('S10', 10, '11 bill tiles with microphones, 9 crossed: NOBODY SPOKE', (lt, d, t, st) => {
      K.page(0.004, 5);
      const n = w('nine', 10) - st, sp = w('spoke', 10) - st;
      head('11 BILLS PASSED (PRS COUNT)', 140, 60, C.red);
      for (let i = 0; i < 11; i++) { const x = 270 + (i % 6) * 250, y = 380 + Math.floor(i / 6) * 270; const p = seg(lt, 0.1 + i * 0.05, 0.5 + i * 0.05);
        pop(p, x, y, () => { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x - 100 + 6, y - 100 + 8, 200, 200); ctx.fillStyle = C.white; ctx.fillRect(x - 100, y - 100, 200, 200); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(x - 100, y - 100, 200, 200);
          ctx.fillStyle = C.red; ctx.beginPath(); ctx.roundRect(x - 22, y - 70, 44, 80, 22); ctx.fill(); ctx.fillStyle = C.ink; ctx.fillRect(x - 4, y + 10, 8, 40); ctx.fillRect(x - 30, y + 48, 60, 8); });
        if (i < 9) K.cross(x, y - 10, 1.1, seg(lt, n + i * 0.12, n + 0.3 + i * 0.12), C.pink); }
      pop(seg(lt, sp, sp + 0.4), 1660, 680, () => K.sticky(1660, 680, '9 WITH\nNO MP\nSPEAKING', { s: 1.05, rot: 0.06, color: C.yellow }));
    }, { zoom: 0.04 }); cue(w('nine', 10), 'marker', { dur: 1.1, gain: 0.6 }); }

  { const st = shot('S11', 11, 'arithmetic: STOP sign on DEBATE, VOTES keep going (tick)', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '142,63,214', 0.5);
      const db = w('debate', 11) - st, v = w('votes', 11) - st;
      text('WHAT PROTESTS STOP', 960, 160, { font: F.head, weight: '700', size: 76, color: C.white, align: 'center', spacing: 6, p: seg(lt, 0.1, 0.6) });
      pop(seg(lt, 0.3, 0.7), 560, 520, () => K.stopSign(560, 520, 220, 'DEBATE'));
      pop(seg(lt, 0.8, 1.2), 1360, 520, () => { ctx.fillStyle = C.cyan; ctx.beginPath(); ctx.arc(1360, 520, 220, 0, TAU); ctx.fill(); text('VOTES', 1360, 480, { font: F.head, weight: '700', size: 100, color: C.ink, align: 'center' }); });
      K.tick(1360, 610, 1.4, seg(lt, v + 0.2, v + 0.6), C.ink);
      text('stopped', 560, 840, { font: F.marker, size: 60, color: C.pink, align: 'center', p: seg(lt, db + 0.2, db + 0.6) });
      text('not stopped', 1360, 840, { font: F.marker, size: 60, color: C.yellow, align: 'center', p: seg(lt, v + 0.4, v + 0.8) });
    }, { zoom: 0.05 }); cue(w('debate', 11), 'thud', { gain: 0.5 }); cue(w('votes', 11), 'pop', { gain: 0.6 }); }

  { const st = shot('S12', 12, 'both sides got what they came for: OPPOSITION + ON RECORD, GOVERNMENT + BILLS', (lt, d, t, st) => {
      K.page(-0.005, 0);
      const o = w('opposition', 12) - st, g = w('government', 12) - st;
      head('WHAT EACH SIDE GOT', 140, 64, C.red);
      tagPerson(400, 560, 2.2, C.coral, 3, 'OPPOSITION', 36); pop(seg(lt, o - 0.3, o + 0.2), 520, 520, () => { K.sticky(700, 400, 'PROTEST\nON THE\nRECORD', { s: 1, rot: 0.06, color: C.yellow }); });
      K.tick(700, 620, 1.3, seg(lt, o + 0.8, o + 1.2), C.red);
      tagPerson(1220, 560, 2.2, C.cyan, 2, 'GOVERNMENT', 36); pop(seg(lt, g - 0.3, g + 0.2), 1400, 520, () => { K.folder(1560, 420, 'BILLS', { w: 280, h: 200, color: C.pink, rot: 0.05 }); });
      K.tick(1560, 620, 1.3, seg(lt, g + 0.8, g + 1.2), C.red);
    }, { zoom: 0.04 }); cue(w('opposition', 12), 'pop', { gain: 0.4 }); cue(w('government', 12), 'pop', { gain: 0.4 }); }

  { const st = shot('S13', 13, 'joke: lost property box DISCUSSION, stamp UNCLAIMED', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 800, '255,62,165', 0.35);
      const ds = w('discussion', 13) - st;
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(560 + 14, 300 + 18, 800, 520); ctx.fillStyle = C.kraft; ctx.fillRect(560, 300, 800, 520);
      ctx.fillStyle = C.kraftDark; ctx.fillRect(560, 300, 800, 80);
      text('LOST PROPERTY', 960, 340, { font: F.head, weight: '700', size: 54, color: C.white, align: 'center', spacing: 6 });
      pop(seg(lt, ds - 0.3, ds + 0.2), 960, 570, () => { tag('DISCUSSION', 960, 560, 96, C.yellow); });
      K.stamp('UNCLAIMED', 1300, 760, { size: 84, p: seg(lt, ds + 0.7, ds + 1.3), rot: -0.12 });
      text('the part a Parliament is for', 960, 200, { font: F.marker, size: 52, color: C.cyan, align: 'center', p: seg(lt, ds + 1.0, ds + 1.8) });
    }, { zoom: 0.06 }); cue(w('discussion', 13), 'pop', { gain: 0.5 }); cue(w('discussion', 13) + 0.75, 'stamp'); }

  { const st = shot('S14', 14, 'NOT THE NUMBER (7 struck) / THE HABIT (circled)', (lt, d, t, st) => {
      K.page(0.004, 1);
      const nb = w('number', 14) - st, hb = w('habit', 14) - st;
      text('7', 560, 470, { font: F.head, weight: '700', size: 420, color: C.red, align: 'center' });
      text('THE NUMBER', 560, 780, { font: F.head, weight: '700', size: 64, align: 'center' });
      K.strike(330, 790, 520, seg(lt, nb, nb + 0.4), C.pink, 16);
      pop(seg(lt, hb - 0.3, hb + 0.2), 1360, 470, () => text('HABIT', 1360, 470, { font: F.head, weight: '700', size: 220, color: C.ink, align: 'center' }));
      K.circleMark(1360, 470, 380, 190, seg(lt, hb + 0.2, hb + 0.9), C.red, 10);
      text('THE REAL WORRY', 1360, 780, { font: F.head, weight: '700', size: 64, align: 'center', color: C.red, p: seg(lt, hb, hb + 0.5) });
    }, { zoom: 0.05 }); cue(w('number', 14), 'marker', { dur: 0.4 }); cue(w('habit', 14) + 0.2, 'marker', { dur: 0.6 }); }

  { const st = shot('S15', 15, 'seven sitting tiles, FCRA folder drops onto one, sticky NEXT: THE BILL', (lt, d, t, st) => {
      K.desk(); glow(960, 560, 900, '142,63,214', 0.5);
      const b = w('bill', 15) - st, c = w('carefully', 15) - st;
      SIT.forEach((n, i) => tile(300 + i * 220, 300, n, { s: 1.15, fill: i === 0 ? C.pink : C.red, p: seg(lt, 0.1 + i * 0.06, 0.4 + i * 0.06), sub: 'DEC' }));
      K.arrow(760, 560, 400, 420, seg(lt, b + 0.4, b + 0.9), C.yellow, 9, 0.3);
      fcraFolder(800, lerp(-300, 700, eob(seg(lt, b - 0.3, b + 0.4))), 1, -0.04, 0.8);
      pop(seg(lt, c, c + 0.4), 1500, 690, () => K.sticky(1500, 690, 'NEXT:\nTHE BILL', { s: 1.1, rot: 0.07, color: C.yellow }));
    }, { zoom: 0.05 }); cue(w('bill', 15), 'thud', { gain: 0.6 }); cue(w('carefully', 15), 'pop', { gain: 0.5 }); }

  // ══ CHAPTER 5 ══════════════════════════════════════════════════════
  { const st = shot('S16', 16, 'chapter card 5', (lt) => K.chapter(5, 'The bill on the table', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S17', 17, 'words FOREIGN CONTRIBUTION REGULATION AMENDMENT type in, FCRA disc pops', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 900, '255,62,165', 0.35);
      const f = w('fcra', 17) - st;
      const words = ['FOREIGN', 'CONTRIBUTION', 'REGULATION', 'AMENDMENT'];
      words.forEach((s, i) => { const p = seg(lt, 0.2 + i * 0.5, 0.6 + i * 0.5); text(s, 200, 220 + i * 130, { font: F.head, weight: '700', size: 96, color: [C.yellow, C.cyan, C.pink, C.white][i], p }); });
      text('BILL, 2026', 200, 740, { font: F.head, weight: '700', size: 70, color: C.white, p: seg(lt, 2.2, 2.6) });
      pop(seg(lt, f - 0.3, f + 0.3), 1440, 480, () => { ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.arc(1440, 480, 260, 0, TAU); ctx.fill(); text('FCRA', 1440, 490, { font: F.head, weight: '700', size: 170, color: C.ink, align: 'center' }); });
    }, { zoom: 0.05 }); cue(w('fcra', 17), 'stamp', { gain: 0.6 }); }

  { const st = shot('S18', 18, 'money from ABROAD arrow -> charity, school, hospital, religious body buildings', (lt, d, t, st) => {
      K.page(0.004, 3);
      const ab = w('abroad', 18) - st;
      const at = [w('charities', 18), w('schools', 18), w('hospitals', 18), w('religious', 18)].map((x) => x - st);
      const B = [['CHARITY', 'charity', C.pink], ['SCHOOL', 'school', C.yellow], ['HOSPITAL', 'hospital', C.cyan], ['RELIGIOUS BODY', 'hall', C.coral]];
      B.forEach(([lab, kind, col], i) => K.building(300 + i * 320, 600, 0.95, { label: lab, kind, color: col, p: seg(lt, Math.min(at[i], 0.5 + i * 0.5) - 0.3, Math.min(at[i], 0.5 + i * 0.5) + 0.3) }));
      pop(seg(lt, 0.2, 0.6), 1640, 330, () => { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(1640, 330, 130, 0, TAU); ctx.fill(); text('ABROAD', 1640, 334, { font: F.head, weight: '700', size: 56, color: C.white, align: 'center' }); });
      K.arrow(1520, 400, 1330, 480, seg(lt, ab, ab + 0.5), C.red, 10, 0.2);
      text('foreign money', 1640, 520, { font: F.marker, size: 48, color: C.red, align: 'center', p: seg(lt, ab + 0.2, ab + 0.7) });
      head('WHO THE LAW COVERS', 140, 58, C.ink, seg(lt, 0, 0.5));
    }, { zoom: 0.04 }); cue(w('abroad', 18), 'slide', { dur: 0.5, gain: 0.5 }); }

  { const st = shot('S19', 19, 'calendar 25 March + INTRODUCED stamp', (lt, d, t, st) => {
      K.desk(); glow(700, 500, 700, '255,214,10', 0.3);
      const tw = w('twenty', 19) - st;
      pop(seg(lt, tw - 0.4, tw + 0.1), 640, 480, () => K.calendar(640, 480, 'Mar', 25, { s: 1.6, rot: -0.05, year: '2026' }));
      fcraFolder(1360, 440, seg(lt, 0, 0.4), 0.04, 0.9);
      K.stamp('INTRODUCED', 1360, 720, { size: 84, p: seg(lt, tw + 0.5, tw + 1.1), sub: 'LOK SABHA' });
    }, { zoom: 0.05 }); cue(w('twenty', 19) + 0.5, 'stamp'); }

  { const st = shot('S20', 20, 'REGISTRATION CANCELLED on a certificate, then money + building with big ?', (lt, d, t, st) => {
      K.page(-0.004, 5);
      const ls = w('loses', 20) - st, mo = w('money', 20) - st, bu = w('buildings', 20) - st;
      sheet(480, 450, 560, 420, { seed: 9, color: C.white, rot: -0.03 });
      text('FCRA', 480, 320, { font: F.head, weight: '700', size: 70, color: C.red, align: 'center' });
      text('REGISTRATION', 480, 410, { font: F.type, size: 46, align: 'center' });
      K.signature(380, 540, 200, 1);
      K.stamp('CANCELLED', 480, 470, { size: 76, p: seg(lt, ls, ls + 0.6), rot: -0.15 });
      pop(seg(lt, mo - 0.3, mo + 0.2), 1060, 560, () => { ctx.fillStyle = C.yellow; ctx.fillRect(960, 480, 200, 140); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(960, 480, 200, 140); ctx.beginPath(); ctx.arc(1060, 550, 44, 0, TAU); ctx.stroke(); text('Rs', 1060, 552, { font: F.head, weight: '700', size: 50, align: 'center' }); text('MONEY', 1060, 670, { font: F.head, weight: '700', size: 40, align: 'center' }); });
      K.building(1420, 560, 0.85, { label: 'BUILDINGS', kind: 'school', color: C.cyan, p: seg(lt, bu - 0.3, bu + 0.2) });
      pop(seg(lt, bu + 0.4, bu + 0.9), 1240, 250, () => text('?', 1240, 250, { font: F.head, weight: '700', size: 240, color: C.pink, align: 'center' }));
    }, { zoom: 0.04 }); cue(w('loses', 20) + 0.05, 'stamp'); cue(w('buildings', 20) + 0.4, 'pop', { gain: 0.5 }); }

  { const st = shot('S21', 21, 'building slides into DESIGNATED AUTHORITY box, PROVISIONALLY sticky', (lt, d, t, st) => {
      K.desk(); glow(1200, 500, 700, '34,211,238', 0.3);
      const pv = w('provisionally', 21) - st, au = w('authority', 21) - st;
      const m = eio(seg(lt, pv - 0.2, au + 0.4));
      ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fillRect(1180 - 300, 240, 600, 580); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.setLineDash([24, 16]); ctx.strokeRect(1180 - 300, 240, 600, 580); ctx.setLineDash([]);
      K.building(lerp(420, 1180, m), 560, 0.85, { kind: 'school', color: C.cyan, label: 'ASSETS', labelColor: C.white });
      text('DESIGNATED AUTHORITY', 1180, 190, { font: F.head, weight: '700', size: 52, color: C.yellow, align: 'center', p: seg(lt, au - 0.3, au + 0.3) });
      text('(appointed by the government)', 1180, 870, { font: F.type, size: 30, color: C.faint, align: 'center', p: seg(lt, au, au + 0.6) });
      pop(seg(lt, pv, pv + 0.4), 420, 330, () => K.sticky(420, 330, 'PROVISIONALLY', { s: 1.05, rot: -0.06, color: C.pink }));
    }, { zoom: 0.05 }); cue(w('provisionally', 21), 'slide', { dur: 1.0, gain: 0.5 }); }

  { const st = shot('S22', 22, 'flowchart: registration back in time? YES -> returned / NO -> PERMANENT -> public purposes', (lt, d, t, st) => {
      K.page(0.004, 0);
      const bk = w('back', 22) - st, nt = w('not', 22) - st, pm = w('permanently', 22) - st, pu = w('public', 22) - st;
      pop(seg(lt, 0.1, 0.5), 960, 200, () => tag('REGISTRATION BACK IN TIME?', 960, 190, 56, C.yellow));
      K.arrow(800, 260, 480, 420, seg(lt, bk - 0.3, bk + 0.2), C.red, 9, 0.2);
      pop(seg(lt, bk, bk + 0.4), 440, 520, () => { tag('YES', 440, 480, 56, C.cyan); text('assets returned', 440, 600, { font: F.marker, size: 50, color: C.ink, align: 'center' }); });
      K.arrow(1120, 260, 1440, 420, seg(lt, nt - 0.2, nt + 0.3), C.red, 9, -0.2);
      pop(seg(lt, nt, nt + 0.4), 1480, 480, () => tag('NO', 1480, 480, 56, C.pink));
      K.stamp('PERMANENT', 1480, 640, { size: 78, p: seg(lt, pm, pm + 0.6), rot: -0.08 });
      text('-> used for public purposes', 1480, 810, { font: F.marker, size: 46, color: C.red, align: 'center', p: seg(lt, pu, pu + 0.6) });
    }, { zoom: 0.04 }); cue(w('back', 22), 'pop', { gain: 0.4 }); cue(w('permanently', 22) + 0.05, 'stamp'); }

  { const st = shot('S23', 23, 'place of worship building (no symbols), card: religious character must be kept + tick', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 800, '201,162,242', 0.45);
      const ws = w('worship', 23) - st, ch = w('character', 23) - st;
      K.building(700, 560, 1.4, { kind: 'hall', color: '#C9A2F2', p: seg(lt, 0.2, 0.7) });
      text('PLACE OF WORSHIP', 700, 830, { font: F.head, weight: '700', size: 56, color: C.white, align: 'center', p: seg(lt, 0.6, 1.2) });
      pop(seg(lt, ch - 0.2, ch + 0.3), 1400, 420, () => K.card(1400, 420, 620, 320, 'THE BILL SAYS', ['religious character', 'must be kept'], { size: 46, rot: 0.03 }));
      K.tick(1580, 660, 1.4, seg(lt, ch + 0.5, ch + 0.9), C.yellow);
    }, { zoom: 0.05 }); }

  { const st = shot('S24', 24, 'jail bar 5 years -> 1 year counter; PROBE needs Centre approval card', (lt, d, t, st) => {
      K.page(-0.004, 1);
      const f = w('five', 24) - st, o = w('one', 24) - st, ap = w('approval', 24) - st;
      text('MAX JAIL TERM', 560, 190, { font: F.head, weight: '700', size: 60, color: C.red, align: 'center' });
      const v = lerp(5, 1, eio(seg(lt, o - 0.3, o + 0.7)));
      if (lt > f - 0.4) { ctx.fillStyle = C.red; ctx.fillRect(260, 300, 120 * v, 140); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(260, 300, 600, 140); for (let i = 1; i < 5; i++) hand([[260 + i * 120, 300], [260 + i * 120, 440]], C.ink, 3, 1, i); }
      K.counter(560, 620, 5, 1, seg(lt, o - 0.3, o + 0.7), { size: 180, color: C.ink, suffix: v > 1.5 ? ' YRS' : ' YR', hideAtZero: false });
      pop(seg(lt, ap - 0.5, ap), 1400, 440, () => K.card(1400, 440, 620, 360, 'BEFORE A PROBE', ["the Centre's", 'approval needed'], { size: 48, rot: 0.03 }));
      K.stamp('APPROVAL', 1400, 730, { size: 70, p: seg(lt, ap + 0.2, ap + 0.8), rot: -0.1 });
    }, { zoom: 0.04 }); cue(w('one', 24), 'tock', { gain: 0.5 }); cue(w('approval', 24) + 0.2, 'stamp'); }

  { const st = shot('S25', 25, "government's case: TRANSPARENCY, ACCOUNTABILITY, FILLING GAPS stickies", (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '34,211,238', 0.3);
      const a = [w('transparency', 25), w('accountability', 25), w('gaps', 25)].map((x) => x - st);
      tagPerson(270, 540, 2.4, C.cyan, 2, 'GOVERNMENT', 38);
      head("THE GOVERNMENT'S CASE", 150, 64, C.yellow);
      [['TRANSPARENCY', C.yellow, -0.05], ['ACCOUNT-\nABILITY', C.pink, 0.04], ['FILLING\nGAPS', C.cyan, -0.03]].forEach(([s, col, r], i) => pop(seg(lt, a[i] - 0.2, a[i] + 0.3), 760 + i * 420, 520, () => K.sticky(760 + i * 420, 520, s, { s: 1.15, rot: r, color: col })));
    }, { zoom: 0.05 }); cue(w('transparency', 25), 'pop', { gain: 0.4 }); cue(w('accountability', 25), 'pop', { gain: 0.4 }); cue(w('gaps', 25), 'pop', { gain: 0.4 }); }

  { const st = shot('S26', 26, 'card: THE GOVERNMENT DENIES the bill targets any religion or community', (lt, d, t, st) => {
      K.page(0.004, 2);
      const dn = w('denies', 26) - st;
      K.card(960, 460, 1240, 420, 'THE GOVERNMENT DENIES', ['that the bill targets', 'any religion or community'], { size: 64, p: seg(lt, 0.1, 1.2), rot: -0.01 });
      K.stamp('DENIED', 1500, 740, { size: 90, p: seg(lt, dn + 0.2, dn + 0.8), rot: 0.1 });
      note('as reported by LawBeat, PTI', 960, 880, { size: 26 });
    }, { zoom: 0.04 }); cue(w('denies', 26) + 0.2, 'stamp'); }

  { const st = shot('S27', 27, 'critics walk to the HOME MINISTER door: CHURCH BODIES, MIZORAM CM, MEGHALAYA CM, DMK', (lt, d, t, st) => {
      K.page(-0.004, 3);
      const a = [w('church', 27), w('chief', 27), w('chief', 27) + 0.6, w('dmk', 27)].map((x) => x - st), hm = w('home', 27) - st;
      ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(1540 + 10, 230 + 14, 280, 560); ctx.fillStyle = C.kraft; ctx.fillRect(1540, 230, 280, 560); circle(1770, 530, 14, C.yellow);
      text('HOME', 1680, 300, { font: F.head, weight: '700', size: 46, color: C.white, align: 'center', p: seg(lt, hm - 0.3, hm + 0.2) });
      text('MINISTER', 1680, 355, { font: F.head, weight: '700', size: 46, color: C.white, align: 'center', p: seg(lt, hm - 0.3, hm + 0.2) });
      [['CHURCH BODIES', C.pink], ['MIZORAM CM', C.yellow], ['MEGHALAYA CM', C.cyan], ['DMK', C.coral]].forEach(([lab, col], i) => { const p = seg(lt, a[i] - 0.4, a[i] + 0.2); if (p <= 0) return; tagPerson(lerp(-200, 250 + i * 330, eo(p)), 520, 1.9, col, i + 7, lab, 30); });
      head('THE CRITICS', 140, 64, C.red, seg(lt, 0, 0.5));
    }, { zoom: 0.04 }); cue(w('church', 27), 'slide', { dur: 1.6, gain: 0.4 }); }

  { const st = shot('S28', 28, "critics' worry chain: DELAYED RENEWAL / TECHNICAL SLIP -> school/hospital -> THE STATE", (lt, d, t, st) => {
      K.desk(); glow(960, 520, 900, '255,90,95', 0.3);
      const dl = w('delayed', 28) - st, tc = w('technical', 28) - st, sc = w('school', 28) - st, sta = w('state', 28) - st;
      pop(seg(lt, Math.min(dl - 0.2, 0.3), Math.min(dl + 0.3, 0.8)), 330, 360, () => K.sticky(330, 360, 'DELAYED\nRENEWAL', { s: 1, rot: -0.05, color: C.yellow }));
      pop(seg(lt, tc - 0.2, tc + 0.3), 330, 700, () => K.sticky(330, 700, 'TECHNICAL\nSLIP', { s: 1, rot: 0.05, color: C.cyan }));
      K.building(860, 580, 0.9, { kind: 'school', color: C.yellow, label: 'SCHOOL', labelColor: C.white, p: seg(lt, sc - 0.3, sc + 0.2) });
      K.building(1160, 580, 0.9, { kind: 'hospital', color: C.cyan, label: 'HOSPITAL', labelColor: C.white, p: seg(lt, sc, sc + 0.5) });
      K.arrow(1320, 560, 1500, 560, seg(lt, sta - 0.5, sta), C.pink, 12, 0);
      pop(seg(lt, sta - 0.1, sta + 0.3), 1650, 560, () => tag('THE STATE', 1650, 560, 54, C.pink));
      text("the critics' worry", 960, 170, { font: F.marker, size: 56, color: C.yellow, align: 'center', p: seg(lt, 0.1, 0.6) });
    }, { zoom: 0.05 }); cue(w('state', 28), 'thud', { gain: 0.5 }); }

  { const st = shot('S29', 29, 'two cards: CONGRESS demands withdrawal / SAMAJWADI PARTY alleges, ALLEGATION stamp', (lt, d, t, st) => {
      K.page(0.004, 4);
      const c = w('congress', 29) - st, sp = w('samajwadi', 29) - st, al = w('alleges', 29) - st;
      pop(seg(lt, c - 0.2, c + 0.3), 540, 450, () => K.card(540, 450, 680, 360, 'CONGRESS', ['demands the bill', 'be withdrawn'], { size: 50, rot: -0.03 }));
      pop(seg(lt, sp - 0.2, sp + 0.3), 1380, 450, () => K.card(1380, 450, 680, 360, 'SAMAJWADI PARTY', ['alleges it', 'targets minorities'], { size: 50, rot: 0.03 }));
      K.stamp('ALLEGATION', 1380, 740, { size: 64, p: seg(lt, al + 0.3, al + 0.9), rot: -0.08, color: C.red });
    }, { zoom: 0.04 }); cue(w('alleges', 29) + 0.3, 'stamp', { gain: 0.6 }); }

  { const st = shot('S30', 30, 'JPC: 31 seats fill around a table, Aug 12 calendar, counter 31 MPs', (lt, d, t, st) => {
      K.desk(); glow(960, 520, 800, '142,63,214', 0.5);
      const au = w('august', 30) - st, th = w('thirty', 30) - st;
      pop(seg(lt, au - 0.3, au + 0.2), 260, 300, () => K.calendar(260, 300, 'Aug', 12, { s: 0.8, rot: -0.07, year: '2026' }));
      ctx.fillStyle = C.kraft; ctx.beginPath(); ctx.ellipse(1000, 560, 420, 200, 0, 0, TAU); ctx.fill();
      text('JOINT PARLIAMENTARY', 1000, 530, { font: F.head, weight: '700', size: 46, color: C.white, align: 'center' }); text('COMMITTEE', 1000, 590, { font: F.head, weight: '700', size: 46, color: C.white, align: 'center' });
      const n = Math.floor(31 * seg(lt, th - 0.6, th + 0.8));
      for (let i = 0; i < n; i++) { const a = (i / 31) * TAU - Math.PI / 2; circle(1000 + Math.cos(a) * 520, 560 + Math.sin(a) * 280, 24, POPC[i % 4]); }
      if (n > 0) K.counter(1620, 180, 0, 31, seg(lt, th - 0.6, th + 0.8), { size: 110, color: C.yellow, suffix: ' MPs' });
    }, { zoom: 0.05 }); cue(w('thirty', 30) - 0.5, 'tock', { gain: 0.4 }); }

  { const st = shot('S31', 31, 'JPC REPORT folder beside the 7-day December grid', (lt, d, t, st) => {
      K.page(0.004, 5);
      const wi = w('winter', 31) - st, sv = w('seven', 31) - st;
      const days = {}; for (let n = 21; n <= 30; n++) days[n] = { fill: SIT.includes(n) ? 'rgba(142,63,214,0.85)' : 'rgba(0,0,0,0.08)', fp: seg(lt, wi - 0.3, wi + 0.4), color: SIT.includes(n) ? C.white : C.ink };
      SIT.forEach((n, i) => { days[n].ring = seg(lt, sv - 0.2 + i * 0.08, sv + 0.3 + i * 0.08); });
      dec(640, 500, 96, { days, rot: -0.01 });
      pop(seg(lt, wi, wi + 0.4), 1470, 380, () => K.folder(1470, 380, 'JPC REPORT', { w: 400, h: 280, color: C.yellow, sub: 'due this session', rot: 0.05 }));
      pop(seg(lt, sv, sv + 0.4), 1470, 730, () => text('7 DAYS', 1470, 730, { font: F.head, weight: '700', size: 130, color: C.red, align: 'center' }));
    }, { zoom: 0.04 }); cue(w('seven', 31), 'stamp', { gain: 0.6 }); }

  { const st = shot('S32', 32, '9 Dec: chairman quote card "unanimous opinion..." + MORE TIME? stamp', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 900, '255,214,10', 0.3);
      const nn = w('ninth', 32) - st, ex = w('extension', 32) - st;
      pop(seg(lt, nn - 0.3, nn + 0.1), 240, 250, () => K.calendar(240, 250, 'Wed', 9, { s: 0.8, rot: -0.07, year: 'Dec 2026' }));
      K.post(1050, 470, 1260, 'JPC chairman, to reporters', '"the unanimous opinion of the members\nof the committee to extend its tenure"', { p: seg(lt, nn, nn + 2.6), size: 50, date: '9 December 2026', rot: -0.01 });
      K.stamp('MORE TIME?', 1500, 770, { size: 92, p: seg(lt, ex - 0.1, ex + 0.5), rot: -0.08 });
      note('as reported by PTI (ETV Bharat), NewzNow · the Speaker decides', 960, 905, { size: 26, color: C.faint });
    }, { zoom: 0.05 }); cue(w('ninth', 32) + 0.2, 'type', { dur: 2.0 }); cue(w('extension', 32), 'stamp'); }

  { const st = shot('S33', 33, "letter to the Speaker (paraphrase): don't list the bill this session + sticky", (lt, d, t, st) => {
      K.page(-0.004, 0);
      const sp = w('speaker', 33) - st, cn = w('consultations', 33) - st;
      sheet(800, 480, 1040, 700, { seed: 21, color: C.white, rot: -0.02, lines: true });
      text('TO: THE SPEAKER', 360, 220, { font: F.type, size: 44, p: seg(lt, 0.2, 0.8) });
      text('FROM: K C VENUGOPAL, CONGRESS', 360, 290, { font: F.type, size: 36, color: C.inkSoft, p: seg(lt, 0.6, 1.4) });
      text("Please don't list the FCRA", 360, 430, { font: F.marker, size: 58, color: C.red, p: seg(lt, sp + 0.4, sp + 1.6) });
      text('bill in this session.', 360, 515, { font: F.marker, size: 58, color: C.red, p: seg(lt, sp + 1.4, sp + 2.4) });
      text('(our paraphrase)', 360, 620, { font: F.type, size: 28, color: C.inkSoft, p: seg(lt, sp + 2.0, sp + 2.4) });
      pop(seg(lt, cn - 0.2, cn + 0.3), 1560, 640, () => K.sticky(1560, 640, 'committee\nstill\nconsulting', { s: 1.05, rot: 0.07, color: C.cyan }));
      note('as reported by The Open Press, Particle', 800, 880, { size: 24 });
    }, { zoom: 0.04 }); cue(w('speaker', 33) + 0.4, 'marker', { dur: 1.8, gain: 0.5 }); }

  { const st = shot('S34', 34, "joke: opposition's checklist: SIT LONGER tick, NOT CHRISTMAS EVE x, NOT THIS BILL x", (lt, d, t, st) => {
      K.page(0.005, 2);
      const lo = w('longer', 34) - st, ce = w('christmas', 34) - st, bl = w('bill', 34) - st;
      head("THE OPPOSITION'S POSITION, THIS MONTH", 150, 58, C.red);
      const rows = [['Parliament should sit longer', lo, 'tick'], ['...but not on Christmas Eve', ce, 'cross'], ['...and not on this bill', bl, 'cross']];
      rows.forEach(([s, at, m], i) => { const y = 340 + i * 190; text(s, 280, y, { font: F.marker, size: 72, color: C.ink, p: i === 0 ? seg(lt, 0.2, 1.4) : seg(lt, at - 0.3, at + 0.6) }); if (m === 'tick') K.tick(1640, y, 1.3, seg(lt, at + 0.4, at + 0.8), C.red); else K.cross(1640, y, 1.0, seg(lt, at + 0.4, at + 0.8), C.pink); });
    }, { zoom: 0.04 }); cue(w('longer', 34) + 0.4, 'marker', { dur: 0.3 }); cue(w('christmas', 34) + 0.4, 'marker', { dur: 0.3 }); cue(w('bill', 34) + 0.4, 'marker', { dur: 0.3 }); }

  { const st = shot('S35', 35, 'joke: 7 day tiles squeezed by clamps: A VERY SHORT WEEK', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '255,62,165', 0.4);
      const sh = w('short', 35) - st, ar = w('argued', 35) - st;
      const sq = lerp(1, 0.55, eio(seg(lt, sh - 0.8, sh + 0.4)));
      SIT.forEach((n, i) => tile(960 + (i - 3) * 220 * sq, 500, n, { s: 1.15, fill: POPC[i % 4], fg: C.ink, p: seg(lt, 0.05 + i * 0.05, 0.3 + i * 0.05), sub: 'DEC' }));
      ctx.fillStyle = C.white; const cx = 960 - 3 * 220 * sq - 120; ctx.fillRect(cx - 50, 380, 50, 240); ctx.fillRect(1920 - cx, 380, 50, 240);
      text('each point: arguable', 960, 220, { font: F.marker, size: 60, color: C.cyan, align: 'center', p: seg(lt, ar, ar + 0.6) });
      banner('A VERY SHORT WEEK', 790, seg(lt, sh + 0.2, sh + 0.6), { size: 76, wd: 900 });
    }, { zoom: 0.05 }); cue(w('short', 35) - 0.6, 'slide', { dur: 0.9, gain: 0.5 }); }

  { const st = shot('S36', 36, 'FCRA folder beside a giant wobbling ?, stamp NOT CLEAR', (lt, d, t, st) => {
      K.page(-0.004, 4);
      const cl = w('clear', 36) - st;
      fcraFolder(680, 520, seg(lt, 0, 0.4), -0.04, 1);
      text('?', 1350, 500, { font: F.head, weight: '700', size: 460, color: C.red, align: 'center', rot: 0.08 * Math.sin(lt * 2) });
      head("ON THIS MONTH'S AGENDA?", 150, 60, C.ink);
      K.stamp('NOT CLEAR', 1100, 780, { size: 96, p: seg(lt, cl - 0.3, cl + 0.3), rot: -0.06 });
    }, { zoom: 0.05 }); cue(w('clear', 36), 'stamp'); }

  // ══ WHAT HAPPENS NEXT ════════════════════════════════════════════
  { const st = shot('S37', 37, 'WHAT HAPPENS NEXT? big title card', (lt, d, t, st) => {
      K.desk(); glow(960, 540, 1000, '142,63,214', 0.65); glow(960, 540, 500, '255,62,165', 0.4);
      text('WHAT HAPPENS', 960, 410, { font: F.head, weight: '700', size: 150, color: C.white, align: 'center', p: seg(lt, 0.05, 0.5) });
      text('NEXT?', 960, 590, { font: F.head, weight: '700', size: 190, color: C.yellow, align: 'center', p: seg(lt, 0.4, 0.8) });
    }, { still: true, zoom: 0.06 }); cue(st + 0.2, 'thud', { gain: 0.5 }); }

  { const st = shot('S38', 38, 'Mon 21 Dec calendar + three stickies: committee / opposition / government', (lt, d, t, st) => {
      K.page(0.004, 1);
      const tw = w('twenty', 38) - st, cm = w('committee', 38) - st, op = w('opposition', 38) - st, gv = w('government', 38) - st;
      pop(seg(lt, tw - 0.3, tw + 0.2), 330, 360, () => K.calendar(330, 360, 'Mon', 21, { s: 1.1, rot: -0.06, year: 'December' }));
      text('PARLIAMENT MEETS', 330, 640, { font: F.head, weight: '700', size: 44, align: 'center', color: C.red, p: seg(lt, tw, tw + 0.4) });
      pop(seg(lt, cm - 0.2, cm + 0.3), 820, 480, () => K.sticky(820, 480, 'COMMITTEE:\nmore time', { s: 1.05, rot: -0.04, color: C.yellow }));
      pop(seg(lt, op - 0.2, op + 0.3), 1200, 480, () => K.sticky(1200, 480, 'OPPOSITION:\nmore days', { s: 1.05, rot: 0.05, color: C.pink }));
      pop(seg(lt, gv - 0.2, gv + 0.3), 1580, 480, () => K.sticky(1580, 480, 'GOVERNMENT:\n. . .', { s: 1.05, rot: -0.03, color: C.cyan }));
    }, { zoom: 0.04 }); cue(w('committee', 38), 'pop', { gain: 0.4 }); cue(w('opposition', 38), 'pop', { gain: 0.4 }); cue(w('government', 38), 'pop', { gain: 0.4 }); }

  { const st = shot('S39', 39, 'December grid: 25 XMAS, 26-27 weekend crossed, 30 ringed, SESSION OVER stamp', (lt, d, t, st) => {
      K.page(-0.004, 3);
      const c = w('christmas', 39) - st, wk2 = w('weekend', 39) - st, th = w('thirtieth', 39) - st, ov = w('over', 39) - st;
      const days = {}; SIT.forEach((n) => { days[n] = { fill: 'rgba(142,63,214,0.85)', fp: 1, color: C.white }; });
      days[25] = { x: seg(lt, c, c + 0.4), label: 'XMAS', lp: seg(lt, c, c + 0.4) }; days[26] = { x: seg(lt, wk2, wk2 + 0.3) }; days[27] = { x: seg(lt, wk2 + 0.15, wk2 + 0.45) };
      days[30] = { ...days[30], ring: seg(lt, th, th + 0.5) };
      dec(740, 520, 108, { days, rot: 0.01 });
      K.stamp('SESSION OVER', 1560, 660, { size: 74, p: seg(lt, ov, ov + 0.6), rot: -0.12 });
    }, { zoom: 0.04 }); cue(w('christmas', 39), 'marker', { dur: 0.4 }); cue(w('weekend', 39), 'marker', { dur: 0.5 }); cue(w('over', 39), 'stamp'); }

  { const st = shot('S40', 40, 'Constitution book ARTICLE 85 + MAX 6 MONTHS tag; Feb calendar BUDGET SESSION', (lt, d, t, st) => {
      K.desk(); glow(600, 500, 700, '255,214,10', 0.3); glow(1450, 500, 600, '34,211,238', 0.3);
      const ar = w('eighty', 40) - st, sx = w('six', 40) - st, fb = w('february', 40) - st;
      K.book(560, 460, 0.9, 'THE\nCONSTITUTION\nOF INDIA', { page: 'ARTICLE\n85', open: seg(lt, ar - 0.6, ar + 0.4) });
      pop(seg(lt, sx - 0.2, sx + 0.3), 560, 860, () => tag('MAX 6 MONTHS BETWEEN SESSIONS', 560, 860, 40, C.yellow));
      pop(seg(lt, fb - 0.6, fb), 1450, 420, () => K.calendar(1450, 420, 'Feb', 1, { s: 1.2, rot: 0.05, year: '2027' }));
      text('BUDGET SESSION, USUALLY', 1450, 740, { font: F.head, weight: '700', size: 56, color: C.cyan, align: 'center', p: seg(lt, fb, fb + 0.5) });
    }, { zoom: 0.05 }); cue(w('february', 40) - 0.5, 'pop', { gain: 0.5 }); }

  // ══ RECAP ════════════════════════════════════════════════════════
  { const st = shot('S41', 41, 'SO, TO RECAP banner', (lt, d, t, st) => {
      K.desk(); glow(960, 540, 900, '255,62,165', 0.45);
      banner('SO, TO RECAP', 500, seg(lt, 0.05, 0.4), { size: 120, wd: 1200, bg: C.yellow });
    }, { still: true, zoom: 0.05 }); cue(st + 0.1, 'thud', { gain: 0.4 }); }

  const recapHead = (n, lt, dark = true) => text(`RECAP ${n}/4`, 1760, 150, { font: F.head, weight: '700', size: 48, color: dark ? C.yellow : C.red, align: 'right', p: seg(lt, 0, 0.3) });
  { const st = shot('S42', 42, 'recap 1: hemicycle 543 -> 824 + 7 WORKING DAYS tile', (lt, d, t, st) => {
      K.desk(); glow(760, 640, 800, '142,63,214', 0.55); recapHead(1, lt);
      const h = w('half', 42) - st, sv = w('seven', 42) - st;
      const n = Math.round(lerp(543, 824, eio(seg(lt, h - 0.8, h + 0.6))));
      K.hemicycle(720, 830, 560, n, { base: 543, rows: 12 });
      K.counter(720, 730, 543, 824, seg(lt, h - 0.8, h + 0.6), { size: 130, color: C.yellow, hideAtZero: false });
      pop(seg(lt, sv - 0.2, sv + 0.3), 1560, 480, () => { tile(1560, 450, 7, { s: 2.2, fill: C.pink }); text('WORKING DAYS', 1560, 680, { font: F.head, weight: '700', size: 52, color: C.white, align: 'center' }); });
    }, { cam: [960, 520], zoom: 0.05 }); cue(w('seven', 42), 'stamp', { gain: 0.5 }); }

  { const st = shot('S43', 43, 'recap 2: NO LAW SETS THE LENGTH; calendar stretched/squeezed by GOVT, ANY PARTY', (lt, d, t, st) => {
      K.page(0.004, 0); recapHead(2, lt, false);
      const lw = w('law', 43) - st, ev = w('every', 43) - st;
      pop(seg(lt, lw - 0.2, lw + 0.3), 960, 230, () => tag('NO LAW SETS THE LENGTH', 960, 230, 64, C.yellow));
      const sq = 1 + 0.35 * Math.sin(seg(lt, ev - 0.4, d) * TAU * 1.5);
      ctx.save(); ctx.translate(960, 540); ctx.scale(sq, 1); ctx.fillStyle = C.red; ctx.fillRect(-260, -150, 520, 300); ctx.restore();
      text('THE CALENDAR', 960, 540, { font: F.head, weight: '700', size: 70, color: C.white, align: 'center' });
      tagPerson(270, 600, 2, C.cyan, 2, 'GOVT, ANY PARTY', 30); tagPerson(1650, 600, 2, C.coral, 4, 'GOVT, ANY PARTY', 30);
      text('every party, when it suited them', 960, 850, { font: F.marker, size: 52, color: C.red, align: 'center', p: seg(lt, ev, ev + 0.7) });
    }, { zoom: 0.04 }); cue(w('every', 43), 'slide', { dur: 1.2, gain: 0.4 }); }

  { const st = shot('S44', 44, 'recap 3: low gauge, BLAME arrows both ways, BILLS PASSED ANYWAY', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '255,214,10', 0.3); recapHead(3, lt);
      const ds = w('disruption', 44) - st, an = w('anyway', 44) - st;
      K.gauge(960, 540, 250, lerp(0, 15, eo(seg(lt, ds - 0.5, ds + 0.6))), { label: 'LOK SABHA (PRS)', color: C.yellow, size: 90, labelColor: C.white });
      tagPerson(300, 560, 1.8, C.cyan, 2, 'GOVT', 32); tagPerson(1620, 560, 1.8, C.coral, 3, 'OPPN', 32);
      K.arrow(420, 380, 700, 300, seg(lt, ds + 0.4, ds + 1.0), C.pink, 9, -0.3); K.arrow(1500, 380, 1220, 300, seg(lt, ds + 0.6, ds + 1.2), C.pink, 9, 0.3);
      text('blame', 960, 220, { font: F.marker, size: 60, color: C.pink, align: 'center', p: seg(lt, ds + 0.7, ds + 1.2) });
      banner('BILLS PASSED ANYWAY', 840, seg(lt, an - 0.2, an + 0.2), { size: 60, wd: 820, bg: C.yellow });
    }, { zoom: 0.04 }); cue(w('anyway', 44), 'stamp'); }

  { const st = shot('S45', 45, 'recap 4: FCRA folder at a fork: A FEW DAYS? / NEXT SESSION?', (lt, d, t, st) => {
      K.page(-0.004, 5); recapHead(4, lt, false);
      const fw = w('few', 45) - st, nx = w('next', 45) - st;
      fcraFolder(520, 520, seg(lt, 0, 0.4), -0.04, 0.9);
      K.arrow(800, 480, 1160, 330, seg(lt, 0.4, 0.9), C.red, 10, -0.2);
      K.arrow(800, 580, 1160, 720, seg(lt, 0.7, 1.2), C.red, 10, 0.2);
      pop(seg(lt, Math.min(fw, 1.2), Math.min(fw, 1.2) + 0.4), 1450, 300, () => tag('A FEW DAYS?', 1450, 300, 64, C.yellow));
      pop(seg(lt, nx, nx + 0.4), 1450, 740, () => tag('NEXT SESSION?', 1450, 740, 64, C.cyan));
    }, { zoom: 0.04 }); cue(w('few', 45), 'pop', { gain: 0.4 }); cue(w('next', 45), 'pop', { gain: 0.4 }); }

  { const st = shot('S46', 46, 'closing (lines 46-47): glowing hemicycle 824, MORE SEATS THAN EVER -> NOW: MORE DAYS?', (lt, d, t, st) => {
      K.desk(); glow(960, 760, 1000, '255,62,165', 0.5); glow(960, 760, 600, '142,63,214', 0.6);
      K.hemicycle(960, 900, 720, 824, { base: 543, rows: 14, show: eo(seg(lt, 0, 0.9)) });
      const se = w('seats', 46) - st, dy = w('days', 47) - st;
      if (lt < dy - 0.3) banner('MORE SEATS THAN EVER', 170, seg(lt, se - 0.2, se + 0.3), { size: 84, wd: 1200, bg: C.yellow });
      banner('NOW: MORE DAYS?', 170, seg(lt, dy - 0.3, dy + 0.2), { size: 84, wd: 1000, bg: C.pink, fg: C.white, rot: 0.02 });
      text('824', 960, 800, { font: F.head, weight: '700', size: 150, color: C.yellow, align: 'center', p: seg(lt, 0.4, 0.9) });
    }, { cam: [960, 520], zoom: 0.07 }); cue(w('seats', 46), 'thud', { gain: 0.5 }); cue(w('days', 47), 'pop', { gain: 0.6 }); }

  { const st = shot('S48', 48, 'outro: Next Week logo + name', (lt, d, t, st) => {
      fillAll(C.black); glow(960, 480, 800, '142,63,214', 0.6);
      const p = eob(seg(lt, 0.05, 0.6));
      if (IMG.logo && p > 0) { const s = 300 * p; ctx.drawImage(IMG.logo, 960 - s / 2, 400 - s / 2, s, s); }
      text('NEXT WEEK', 960, 670, { font: F.head, weight: '700', size: 110, color: C.white, align: 'center', spacing: 10, p: seg(lt, 0.4, 1.0) });
      K.underline(700, 1220, 750, seg(lt, 0.9, 1.4), C.pink, 9);
      text('satire based on reported facts · sources in the description', 960, 850, { font: F.type, size: 30, color: C.brandLight, align: 'center', p: seg(lt, 1.2, 2.0) });
    }, { still: true, zoom: 0.03 }); cue(st + 0.1, 'stamp', { gain: 0.5 }); cue(st + 0.5, 'sting'); }

  // source chips on shots with numbers or reported facts
  const SRC = { S01: 'Newsgram; IAAN Express, Aug 2026', S02: 'Newsgram, IAAN Express, Aug 2026 (govt figures)', S03: 'PRS, via Dainik Jagran; Newsgram, Aug 2026', S05: 'PRS, via Dainik Jagran, 19 Aug 2026',
    S06: 'Newsgram; IAAN Express, Aug 2026', S07: 'Newsgram; IAAN Express, Aug 2026', S08: 'Newsgram; IAAN Express, Aug 2026', S09: 'Newsgram; Dainik Jagran (PRS), Aug 2026', S10: 'PRS, via Dainik Jagran; Newsgram',
    S17: 'LawBeat; India Today NE, Aug 2026', S19: 'LawBeat, 12 Aug 2026; India Today NE', S21: 'LawBeat; India Today NE, Aug 2026', S22: 'LawBeat; India Today NE, Aug 2026', S23: 'LawBeat; Particle, 2026',
    S24: 'LawBeat; Dainik Jagran, 2026', S25: 'LawBeat, 12 Aug 2026; PTI', S27: 'India Today NE, 11 Aug 2026; Eu SEE', S28: 'India Today NE; DMK memo, Aug 2026', S29: 'LawBeat; The Open Press, 2026',
    S30: 'LawBeat; NewzNow, 2026', S31: 'Dainik Jagran, 5 Dec 2026; Scroll', S32: 'PTI (ETV Bharat); NewzNow, 9 Dec 2026', S33: 'The Open Press, 6 Dec 2026; Particle', S38: 'Asianet (ANI); PTI, Dec 2026',
    S39: 'Asianet (ANI); Deccan Herald, Dec 2026', S40: 'Constitution of India; PRS', S42: 'PRS; Deccan Herald, Dec 2026', S44: 'PRS, via Dainik Jagran; Newsgram' };
  for (const s of S) if (SRC[s.id]) { const f = s.draw, src = SRC[s.id]; s.draw = (lt, d, t) => { f(lt, d, t); ctx.setTransform(1, 0, 0, 1, 0, 0); K.source(src, seg(lt, 0.4, 0.9)); }; }
  return { shots: S, cues: CUES };
}
