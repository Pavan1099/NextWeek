// PART 1 of "India's Parliament Is Getting 281 New MPs. Who Asked?" — the shot list.
// A shot: { id, at, cam: [cx, cy], zoom, note, still, draw(lt, d, t) } · lt = time in shot, d = shot length.
// Keep everything important between y 80 and 930: the subtitle strip sits at y 965-1035.
import { ctx, C, F, W, H, clamp, lerp, seg, eo, eio, eob, rnd, TAU, jit, hand, text, measure, sheet, fillAll, circle } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots(script = {}) {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +Math.max(0, t).toFixed(3), type, ...o });
  const INTRO = script.intro !== false && script.part === 1;     // channel title card opens Part 1 only
  const cut = (i) => (i === 0 && !INTRO ? 0 : L(i) - 0.12);
  const w = (word, line) => Wd(word, line);                    // film time of a word
  const shot = (id, line, note, draw, o = {}) => { const st = cut(line); add({ id, at: st, note, draw: (lt, d, t) => draw(lt, d, t, st), ...o }); cue(st, 'paper', { gain: 0.8 }); return st; };
  const typed = (str, x, y, lt, a, b, o = {}) => text(str, x, y, { font: F.type, size: 44, p: seg(lt, a, b), ...o });

  // ══ CHANNEL TITLE CARD (lead silence before line 0 is long enough for it: script.json "lead": 4.4) ══
  if (INTRO) { add({ id: 'S_IN', at: 0, still: true, zoom: 0.02, note: 'Next Week title card', draw: (lt) => K.intro(lt, script.title, {}) });
    cue(0.2, 'stamp'); cue(0.55, 'sting'); cue(0.6, 'marker', { dur: 0.6 }); cue(1.3, 'type', { dur: 1.2 }); }

  // ══ COLD OPEN ══════════════════════════════════════════════════════
  { const st = shot('S00', 0, 'clipping: parliament votes to make itself bigger, circled', (lt, d, t, st) => {
      K.page();
      const y = lerp(-500, 470, eo(seg(lt, 0, 0.6)));
      const h = K.clipping(960, y, 1300, 'Parliament votes to make itself bigger', { rot: 0, date: 'New Delhi · December 2026', lines: 6, size: 96 });
      K.tape(330, y - h / 2 + 4, 150, -0.5); K.tape(1590, y - h / 2 + 4, 150, 0.45);
      // circle the word BIGGER on the headline's second row
      const bx = 350 + measure('ITSELF ', F.head, 96, '700'), bw = measure('BIGGER', F.head, 96, '700'), by = y - h / 2 + 100 + 96 * 1.08 + 96 * 0.45;
      const b = w('bigger', 0) - st; K.circleMark(bx + bw / 2, by, bw / 2 + 40, 70, seg(lt, b - 0.1, b + 0.5));
    }, { cam: [960, 470], zoom: 0.08 });
    cue(st + 0.5, 'thud', { gain: 0.5 }); cue(w('bigger', 0) - 0.1, 'marker', { dur: 0.6 }); }

  { const st = shot('S01', 1, '+50% counter', (lt, d, t, st) => {
      K.page(0.01, 8);
      typed('Not a little bigger.', 960, 230, lt, 0.1, 1.0, { align: 'center', size: 60 });
      const f = w('fifty', 1) - st;
      K.counter(960, 560, 0, 50, seg(lt, f, f + 0.7), { size: 360, font: F.head, suffix: '%', prefix: '+', color: C.red });
      K.underline(700, 1330, 760, seg(lt, f + 0.7, f + 1.1));
    }); cue(w('fifty', 1) + 0.6, 'marker', { dur: 0.4 }); }

  { const st = shot('S02', 2, 'hemicycle 543 -> 824, new seats in red', (lt, d, t, st) => {
      K.page(-0.006, 9);
      const e = w('eight', 2) - st, n = Math.round(lerp(543, 824, eio(seg(lt, e, e + 1.6))));
      K.hemicycle(960, 800, 600, n, { base: 543, rows: 13 });
      K.counter(960, 690, 543, 824, seg(lt, e, e + 1.6), { size: 150, color: n > 543 ? C.pink : C.red, hideAtZero: false });
      text('LOK SABHA SEATS', 960, 860, { font: F.head, weight: '700', size: 46, color: C.ink, align: 'center', spacing: 6 });
    }, { cam: [960, 600], zoom: 0.05 }); cue(w('eight', 2), 'marker', { dur: 1.4, gain: 0.7 }); }

  { const st = shot('S03', 3, 'rulebook card: max 550 struck, 850', (lt, d, t, st) => {
      K.page(0.008, 10);
      K.card(960, 450, 1100, 560, 'THE CONSTITUTION · ARTICLE 81', ['Lok Sabha: maximum members', '', ''], { rot: -0.02, p: seg(lt, 0, 0.8), size: 46 });
      text('550', 760, 520, { font: F.head, weight: '700', size: 180, color: C.ink, align: 'center' });
      K.strike(640, 880, 520, seg(lt, 0.8, 1.2));
      const e = w('eight', 3) - st;
      K.arrow(900, 520, 1060, 520, seg(lt, e - 0.2, e + 0.2), C.red, 8, 0.05);
      text('850', 1200, 520, { font: F.marker, size: 190, color: C.red, align: 'center', p: seg(lt, e, e + 0.4) });
    }); cue(st + 0.8, 'marker', { dur: 0.4 }); }

  { const st = shot('S04', 4, '281 red paper people fill in', (lt, d, t, st) => {
      K.page(-0.01, 11);
      K.crowd(900, 470, 24, 12, { s: 0.85, mark: 288, p: seg(lt, 0.1, 2.2), gap: 56 });
      ctx.save(); ctx.globalAlpha = seg(lt, 1.6, 2.0); K.sticky(1660, 330, '+281\nnew MPs', { rot: 0.08, s: 1.0 }); ctx.restore();
      text('1 figure ≈ 1 new MP', 300, 900, { font: F.type, size: 28, color: C.inkSoft, align: 'center', p: seg(lt, 1.2, 1.8) });
    }, { zoom: 0.07 }); }

  { const st = shot('S05', 5, 'more democracy / more traffic', (lt, d, t, st) => {
      K.page(0.006, 12);
      const a = w('democracy', 5) - st, b = w('traffic', 5) - st;
      K.sticky(600, 460, 'MORE\nDEMOCRACY', { rot: -0.06, s: 1.25, color: C.cyan });
      K.sticky(1320, 460, 'MORE\nTRAFFIC', { rot: 0.07, s: 1.25, color: C.yellow });
      text('or', 960, 470, { font: F.type, size: 70, color: C.ink, align: 'center', p: seg(lt, a + 0.3, a + 0.6) });
      K.circleMark(600, 460, 250, 240, seg(lt, a - 0.1, a + 0.5), C.red, 7, 3);
      K.circleMark(1320, 460, 250, 240, seg(lt, b - 0.1, b + 0.5), C.red, 7, 5);
      // little doodled jam under "traffic"
      for (let i = 0; i < 6; i++) { const x = 1110 + i * 80, y = 800; const p = seg(lt, b + 0.2 + i * 0.08, b + 0.4 + i * 0.08); hand([[x - 30, y], [x - 30, y - 30], [x + 30, y - 30], [x + 30, y]], C.ink, 4, p, 1200 + i, 1); }
    }); cue(w('democracy', 5) - 0.1, 'marker', { dur: 0.5 }); cue(w('traffic', 5) - 0.1, 'marker', { dur: 0.5 }); }

  { const st = shot('S06', 6, 'clipping: women\'s reservation 33%', (lt, d, t, st) => {
      K.page(-0.004, 13);
      K.clipping(960, 440, 1240, "Women's reservation: one-third of seats", { rot: 0.015, date: 'The official reason', size: 92, lines: 4, p: seg(lt, 0, 0.6) });
      const r = w('reservation', 6) - st; K.underline(420, 1500, 455, seg(lt, r, r + 0.5));
    }); cue(w('reservation', 6), 'marker', { dur: 0.5 }); }

  { const st = shot('S07', 7, 'calendar Sept 2023, PASSED stamp', (lt, d, t, st) => {
      K.page(0.01, 14);
      K.calendar(700, 470, 'Sept', 21, { year: '2023', s: 1.3, rot: -0.05 });
      text('Nari Shakti Vandan Adhiniyam', 1360, 330, { font: F.type, size: 40, align: 'center', p: seg(lt, 0.2, 1.0) });
      text('(the 2023 women\'s quota law)', 1360, 390, { font: F.type, size: 32, color: C.inkSoft, align: 'center', p: seg(lt, 0.6, 1.2) });
      K.stamp('PASSED', 1360, 560, { size: 120, p: seg(lt, 1.1, 2.0) });
    }, { zoom: 0.04 }); cue(st + 1.15, 'stamp'); }

  { const st = shot('S08', 8, 'switch labelled women\'s quota stays OFF', (lt, d, t, st) => {
      K.page(-0.008, 15);
      ctx.save(); ctx.translate(800, 480);
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-160 + 10, -240 + 14, 320, 480);
      ctx.fillStyle = C.white; ctx.fillRect(-160, -240, 320, 480); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.strokeRect(-160, -240, 320, 480);
      ctx.fillStyle = C.paperShade; ctx.fillRect(-60, -140, 120, 280);
      const wob = Math.sin(lt * 9) * 6 * seg(lt, 0.8, 1.2) * (1 - seg(lt, 1.6, 2.0)); // a nervous almost-flick
      ctx.fillStyle = C.ink; ctx.fillRect(-48, 20 - wob, 96, 110);
      text('ON', 0, -190, { font: F.head, weight: '700', size: 40, color: C.grey, align: 'center' });
      text('OFF', 0, 200, { font: F.head, weight: '700', size: 40, color: C.red, align: 'center' });
      ctx.restore();
      text("WOMEN'S QUOTA", 800, 160, { font: F.marker, size: 56, color: C.ink, align: 'center' });
      K.sticky(1380, 470, 'waiting for\na census\n+ delimitation', { rot: 0.06, s: 1.0, p: seg(lt, 1.0, 1.8) });
    }); }

  { const st = shot('S09', 9, 'TODAY\'S FILE: agenda card, items tick as they are said', (lt, d, t, st) => {
      K.page(0.004, 16);
      const rows = ['1. What actually passed', '2. Why it failed the first time', '3. What the maths does to your state', "4. Women's quota: real, or wrapped?"];
      const at = [w('what', 9), w('why', 9), w('maths', 10), w('whether', 11)].map((x) => x - st);
      sheet(960, 470, 1300, 760, { seed: 33, color: C.white, torn: 't', lines: true });
      text("TODAY'S FILE", 360, 170, { font: F.head, weight: '700', size: 64, p: seg(lt, 0, 0.5) });
      rows.forEach((r, i) => { text(r, 380, 300 + i * 140, { font: F.type, size: 54, p: seg(lt, at[i], at[i] + 0.9) }); K.tick(1540, 300 + i * 140, 1, seg(lt, at[i] + 0.9, at[i] + 1.2)); });
      K.circleMark(1010, 720, 420, 62, seg(lt, w('wrapped', 11) - st, w('wrapped', 11) - st + 0.5), C.red, 6);
    }, { cam: [960, 450], zoom: 0.06 });
    [w('what', 9), w('why', 9), w('maths', 10), w('whether', 11)].forEach((x) => cue(x, 'type', { dur: 0.8 })); }

  // ══ CHAPTER 1 ══════════════════════════════════════════════════════
  { const st = shot('S12', 12, 'chapter card 1', (lt) => K.chapter(1, 'What just happened', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S13', 13, 'three folders land on the desk, calendar Nov 30', (lt, d, t, st) => {
      K.desk();
      K.calendar(240, 230, 'Nov', 30, { s: 0.8, rot: -0.08, year: '2026' });
      const b = w('three', 13) - st;
      const L3 = [['132ND AMENDMENT', 620, -0.04], ['DELIMITATION (2ND)', 1060, 0.03], ['UT LAWS (2ND)', 1500, -0.02]];
      L3.forEach(([lab, x, r], i) => { const p = eo(seg(lt, b + i * 0.25, b + i * 0.25 + 0.4)); if (p > 0) K.folder(x, lerp(-300, 560, p), lab, { rot: r }); });
    }); const b = w('three', 13); [0, 1, 2].forEach((i) => cue(b + i * 0.25 + 0.35, 'thud', { gain: 0.45 })); }

  { const st = shot('S14', 14, 'the big one: 132nd amendment folder, stamp', (lt, d, t, st) => {
      K.desk();
      K.folder(960, 500, 'CONSTITUTION (132ND AMENDMENT) BILL, 2026', { w: 1100, h: 640, sub: 'the big one' });
      K.stamp('CONSTITUTIONAL', 1180, 720, { size: 70, p: seg(lt, 1.2, 2.2), rot: 0.1 });
    }, { zoom: 0.06 }); cue(st + 1.25, 'stamp', { gain: 0.8 }); }

  { const st = shot('S15', 15, 'two passenger folders ride along', (lt, d, t, st) => {
      K.desk();
      K.folder(960, 330, '132ND AMENDMENT', { w: 560, h: 330 });
      const a = w('delimitation', 15) - st, b = w('union', 15) - st;
      if (lt > a - 0.2) K.folder(620, lerp(1300, 760, eo(seg(lt, a - 0.2, a + 0.3))), 'DELIMITATION (2ND) BILL', { w: 520, h: 300, rot: -0.05 });
      if (lt > b - 0.2) K.folder(1300, lerp(1300, 760, eo(seg(lt, b - 0.2, b + 0.3))), 'UT LAWS (2ND) BILL', { w: 520, h: 300, rot: 0.05 });
      hand([[700, 610], [860, 490]], C.red, 6, seg(lt, a + 0.4, a + 0.8), 1501); hand([[1220, 610], [1060, 490]], C.red, 6, seg(lt, b + 0.4, b + 0.8), 1502);
      text('passengers', 1560, 240, { font: F.marker, size: 54, color: C.red, rot: 0.08, p: seg(lt, b + 0.6, b + 1.2) });
    }); }

  { const st = shot('S16', 16, 'dictionary card + a state redrawn into constituencies', (lt, d, t, st) => {
      K.page(-0.006, 17);
      K.card(560, 420, 760, 470, 'DE·LIM·I·TA·TION  (n.)', ['1. redraw constituency', '   boundaries', '2. decide seats per state'], { rot: -0.03, p: seg(lt, 0.2, 2.6), size: 44 });
      // a "state": a hand-drawn blob whose inner borders slide (being redrawn)
      const cx = 1360, cy = 470, pts = [];
      for (let i = 0; i <= 36; i++) { const a = i / 36 * TAU, r = 300 + Math.sin(a * 3) * 36 + Math.cos(a * 5) * 22; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.9]); }
      hand(pts, C.ink, 6, seg(lt, 0, 1.0), 1601, 1.2);
      const sh = Math.sin(lt * 1.3) * 60 * seg(lt, 2.0, 3.0);
      hand([[cx - 280, cy - 60 + sh], [cx + 40, cy - 20], [cx + 290, cy - 90 - sh]], C.red, 5, seg(lt, 1.0, 1.6), 1602);
      hand([[cx - 40 + sh, cy - 260], [cx + 40, cy - 20], [cx - 10 - sh, cy + 270]], C.red, 5, seg(lt, 1.3, 1.9), 1603);
      hand([[cx + 40, cy - 20], [cx + 250 + sh, cy + 160]], C.red, 5, seg(lt, 1.6, 2.2), 1604);
      const s2 = w('seats', 17) - st;
      text('how many seats?', cx, 860, { font: F.marker, size: 52, color: C.ink, align: 'center', p: seg(lt, s2, s2 + 0.5) });
    }, { zoom: 0.05 }); cue(st + 1.0, 'marker', { dur: 1.2, gain: 0.7 }); }

  { const st = shot('S18', 18, 'Lok Sabha vote 363-166, PASSED', (lt, d, t, st) => {
      K.page(0.006, 18);
      text('LOK SABHA · 1 DECEMBER', 960, 140, { font: F.head, weight: '700', size: 56, align: 'center', spacing: 4 });
      const a = w('three', 18) - st;
      K.voteBars(960, 820, 363, 166, 0, seg(lt, a, a + 2.5), { scale: 1.45, w: 170 });
      K.stamp('PASSED', 1480, 420, { size: 110, p: seg(lt, d - 1.4, d - 0.6), rot: 0.12 });
    }); cue(L(18) + 6.0, 'stamp'); }

  { const st = shot('S19', 19, 'one abstention: phone, seen', (lt, d, t, st) => {
      K.page(-0.01, 19);
      const a = w('read', 19) - st;
      K.phone(960, 470, 0.95, '1 abstention', seg(lt, a - 0.3, a + 0.2));
      text('1', 560, 470, { font: F.marker, size: 220, color: C.red, align: 'center', p: seg(lt, 0.3, 0.6) });
      text('lonely', 560, 640, { font: F.type, size: 44, color: C.inkSoft, align: 'center', p: seg(lt, 0.8, 1.4) });
    }, { cam: [960, 470], zoom: 0.08 }); cue(w('read', 19) - 0.2, 'pop', { gain: 0.5 }); }

  { const st = shot('S20', 20, 'Rajya Sabha clock spins sixteen hours', (lt, d, t, st) => {
      K.page(0.004, 20);
      text('RAJYA SABHA · 3 DECEMBER', 960, 140, { font: F.head, weight: '700', size: 56, align: 'center', spacing: 4 });
      const a = w('sixteen', 20) - st;
      K.clock(700, 530, 260, seg(lt, 0.3, a + 0.8));
      K.counter(1330, 520, 0, 16, seg(lt, 0.3, a + 0.8), { size: 240, color: C.red, font: F.marker });
      text('HOURS of debate', 1330, 690, { font: F.type, size: 48, align: 'center', p: seg(lt, a, a + 0.6) });
    }); cue(st + 0.3, 'tock', { gain: 0.4 }); cue(st + 0.9, 'tock', { gain: 0.4 }); }

  { const st = shot('S21', 21, 'Rajya Sabha vote 177-65, PASSED', (lt, d, t, st) => {
      K.page(-0.006, 21);
      text('RAJYA SABHA', 960, 140, { font: F.head, weight: '700', size: 56, align: 'center', spacing: 4 });
      const a = w('seventy', 21) - st;
      K.voteBars(960, 820, 177, 65, 0, seg(lt, 0.3, a + 0.6), { scale: 2.9, w: 170 });
      K.stamp('PASSED', 1480, 420, { size: 110, p: seg(lt, d - 1.2, d - 0.4), rot: -0.1 });
    }); cue(Le(21) - 0.6, 'stamp'); }

  { const st = shot('S22', 22, 'select committee folder + slow snail', (lt, d, t, st) => {
      K.page(0.008, 22);
      K.folder(700, 470, 'SELECT COMMITTEE', { w: 640, h: 440, sub: 'study it slowly' });
      const s = w('slowly', 22) - st; K.snail(1380, 600, 1.4, seg(lt, s - 0.6, s + 0.6));
      text('opposition asked', 1380, 260, { font: F.type, size: 44, align: 'center', p: seg(lt, 0.2, 1.0) });
    }); cue(w('slowly', 22) - 0.5, 'marker', { dur: 1.0 }); }

  { const st = shot('S23', 23, 'REJECTED by voice vote, speed lines', (lt, d, t, st) => {
      K.page(0.008, 22);
      K.folder(700, 470, 'SELECT COMMITTEE', { w: 640, h: 440, sub: 'study it slowly' });
      K.stamp('REJECTED', 700, 520, { size: 100, p: seg(lt, 0.9, 1.8), sub: 'voice vote' });
      const q = w('quickly', 23) - st;
      text('decided quickly', 1400, 470, { font: F.marker, size: 70, color: C.red, align: 'center', rot: -0.05, p: seg(lt, q - 0.1, q + 0.3) });
      for (let i = 0; i < 4; i++) hand([[1080, 420 + i * 30], [1150 - i * 10, 420 + i * 30]], C.red, 5, seg(lt, q + 0.2, q + 0.4), 2300 + i);
    }); cue(st + 0.95, 'stamp'); }

  { const st = shot('S24', 24, 'DONE? not quite', (lt, d, t, st) => {
      K.page(-0.004, 23);
      text('DONE?', 960, 400, { font: F.head, weight: '700', size: 260, align: 'center', p: seg(lt, 0, 0.3) });
      const n = w('not', 24) - st; text('not quite.', 1100, 640, { font: F.marker, size: 130, color: C.red, align: 'center', rot: -0.06, p: seg(lt, n, n + 0.4) });
    }, { zoom: 0.1 }); cue(w('not', 24), 'marker', { dur: 0.4 }); }

  { const st = shot('S25', 25, '28 state boxes, 14 get ticked', (lt, d, t, st) => {
      K.page(0.006, 24);
      text('STATE LEGISLATURES THAT MUST SAY YES', 960, 130, { font: F.head, weight: '700', size: 52, align: 'center', p: seg(lt, 0.3, 1.2) });
      const f = w('fourteen', 26) - st;
      K.stateGrid(960, 500, 28, 14, seg(lt, f - 1.4, f + 0.4), { cols: 7, size: 96 });
      ctx.save(); ctx.globalAlpha = seg(lt, f, f + 0.3); K.sticky(1650, 760, '14 of 28', { rot: 0.1, s: 0.8 }); ctx.restore();
    }, { zoom: 0.05 }); cue(w('fourteen', 26) - 1.2, 'marker', { dur: 1.4, gain: 0.7 }); }

  { const st = shot('S27', 27, 'President signs: ASSENT', (lt, d, t, st) => {
      K.page(-0.006, 25);
      sheet(960, 470, 1100, 720, { color: C.white, seed: 41, torn: '' });
      text('CONSTITUTION (132ND AMENDMENT)', 960, 200, { font: F.head, weight: '700', size: 54, align: 'center' });
      for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(40,36,30,0.25)'; ctx.fillRect(520, 280 + i * 40, 880 * (i === 5 ? 0.6 : 1), 10); }
      const sg = w('signature', 27) - st; K.signature(960, 620, 420, seg(lt, sg - 0.2, sg + 1.2));
      text('ASSENT · PRESIDENT OF INDIA', 960, 720, { font: F.type, size: 34, color: C.inkSoft, align: 'center' });
    }, { cam: [960, 600], zoom: 0.08 }); cue(w('signature', 27) - 0.2, 'marker', { dur: 1.3, gain: 0.8 }); }

  // ══ CHAPTER 2 ══════════════════════════════════════════════════════
  { const st = shot('S28', 28, 'chapter card 2', (lt) => K.chapter(2, 'The April flop', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S29', 29, 'attempt #2 sticky on the december clipping', (lt, d, t, st) => {
      K.desk();
      ctx.save(); ctx.globalAlpha = 0.75; K.clipping(640, 430, 820, 'Delimitation bill defeated in Lok Sabha', { rot: -0.06, date: 'April 2026', size: 64, lines: 5 }); ctx.restore();
      K.clipping(1280, 520, 820, 'Delimitation bill passes Parliament', { rot: 0.04, date: 'December 2026', size: 64, lines: 5, seed: 8 });
      const s2 = w('second', 29) - st;
      ctx.save(); ctx.globalAlpha = seg(lt, s2 - 0.1, s2 + 0.2); K.sticky(1560, 250, 'ATTEMPT\n#2', { rot: 0.1, s: 0.9 }); ctx.restore();
    }); cue(w('second', 29), 'pop', { gain: 0.5 }); }

  { const st = shot('S30', 30, '131st amendment folder + calendar April 16', (lt, d, t, st) => {
      K.desk();
      K.calendar(330, 330, 'April', 16, { s: 0.95, rot: -0.06, year: '2026' });
      K.folder(1150, 520, 'CONSTITUTION (131ST AMENDMENT) BILL', { w: 1000, h: 560, sub: 'almost identical' });
    }, { zoom: 0.05 }); }

  { const st = shot('S31', 31, 'the rule: two-thirds of present and voting', (lt, d, t, st) => {
      K.page(0.004, 26);
      text('ARTICLE 368', 960, 160, { font: F.head, weight: '700', size: 60, align: 'center' });
      const a = w('two', 31) - st;
      text('2/3', 960, 470, { font: F.marker, size: 320, color: C.red, align: 'center', p: seg(lt, a, a + 0.3) });
      text('of members present & voting', 960, 700, { font: F.type, size: 54, align: 'center', p: seg(lt, a + 0.5, a + 2.0) });
      text('(and a majority of the whole House)', 960, 780, { font: F.type, size: 36, color: C.inkSoft, align: 'center', p: seg(lt, a + 2.0, a + 2.8) });
    }, { zoom: 0.06 }); cue(w('two', 31), 'marker', { dur: 0.5 }); }

  { const st = shot('S32', 32, '528 present -> 352 needed', (lt, d, t, st) => {
      K.page(-0.006, 27);
      K.calendar(260, 250, 'April', 17, { s: 0.75, rot: -0.06 });
      const a = w('five', 32) - st, m = w('three', 32) - st;
      K.counter(960, 330, 0, 528, seg(lt, a, a + 1.4), { size: 170 });
      text('MPs present', 960, 450, { font: F.type, size: 46, align: 'center', p: seg(lt, a + 0.8, a + 1.6) });
      text('× 2/3 =', 960, 560, { font: F.type, size: 54, color: C.inkSoft, align: 'center', p: seg(lt, m - 0.6, m - 0.2) });
      K.counter(960, 720, 0, 352, seg(lt, m, m + 1.2), { size: 200, color: C.red, font: F.marker });
      K.circleMark(960, 720, 230, 110, seg(lt, m + 1.3, m + 1.9), C.red, 6);
    }); cue(w('three', 32) + 1.3, 'marker', { dur: 0.6 }); }

  { const st = shot('S33', 33, 'vote 298 vs 230, threshold 352, DEFEATED, -54', (lt, d, t, st) => {
      K.page(0.006, 28);
      K.voteBars(860, 860, 298, 230, 352, seg(lt, 0, 1.8), { scale: 1.65, w: 170 });
      const f = w('missed', 33) - st;
      K.stamp('DEFEATED', 1500, 660, { size: 100, p: seg(lt, f - 0.2, f + 0.6), rot: 0.12 });
      text('−54', 1500, 420, { font: F.marker, size: 170, color: C.red, align: 'center', p: seg(lt, f + 0.8, f + 1.1) });
    }); cue(w('missed', 33) - 0.15, 'stamp'); }

  { const st = shot('S34', 34, 'twelve years tally marks, then a red X', (lt, d, t, st) => {
      K.page(-0.004, 29);
      text('12 YEARS WITHOUT A FAILED AMENDMENT', 960, 160, { font: F.head, weight: '700', size: 46, align: 'center', p: seg(lt, 0.2, 1.0) });
      for (let i = 0; i < 12; i++) {
        const g = Math.floor(i / 5), k = i % 5, x = 520 + g * 330 + k * 46, p = seg(lt, 0.4 + i * 0.2, 0.55 + i * 0.2);
        if (k === 4) hand([[x - 200, 560], [x + 10, 400]], C.ink, 9, p, 3400 + i); else hand([[x, 360], [x + 4, 600]], C.ink, 9, p, 3400 + i);
      }
      const f = w('failed', 34) - st;
      K.cross(1560, 480, 1.4, seg(lt, f, f + 0.5));
      text('April 17', 1560, 660, { font: F.marker, size: 56, color: C.red, align: 'center', p: seg(lt, f + 0.4, f + 0.8) });
    }); cue(st + 0.4, 'marker', { dur: 2.4, gain: 0.6 }); cue(w('failed', 34), 'marker', { dur: 0.5 }); }

  { const st = shot('S35', 35, 'govt side card: Shah - women will not forgive', (lt, d, t, st) => {
      K.desk();
      K.card(960, 470, 1300, 560, 'GOVERNMENT SIDE · HOME MINISTER AMIT SHAH', ['Told the opposition:', 'the women of this country', 'would not forgive them.'], { rot: -0.02, p: seg(lt, 0.2, 3.5), size: 56 });
      text('as reported by The Wire, 17 April', 1560, 820, { font: F.type, size: 26, color: C.faint, align: 'right' });
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 2.6 }); }

  { const st = shot('S36', 36, 'congress card quote', (lt, d, t, st) => {
      K.desk();
      const q = w('unconstitutional', 36) - st;
      K.card(960, 470, 1300, 560, 'CONGRESS', ['Said the government used', '"an unconstitutional trick', ' in the name of women."'], { rot: 0.02, p: seg(lt, 0.2, q + 2.0), size: 56, seed: 12 });
      text('as reported by Scroll, 17 April', 1560, 820, { font: F.type, size: 26, color: C.faint, align: 'right' });
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 2.6 }); }

  { const st = shot('S37', 37, 'two figures pointing, both holding WOMEN shields', (lt, d, t, st) => {
      K.page(0.004, 30);
      const p = eo(seg(lt, 0, 0.5));
      [[600, 'GOVT', 1], [1320, 'OPPN', -1]].forEach(([x, tag, dir], i) => {
        K.person(x, 560, 2.6, C.inkSoft, i * 9); text(tag, x, 300, { font: F.marker, size: 64, color: C.ink, align: 'center' });
        ctx.save(); ctx.translate(x + dir * 120, 560); ctx.rotate(dir * 0.08);
        ctx.fillStyle = C.kraft; ctx.beginPath(); ctx.moveTo(-90, -120); ctx.lineTo(90, -120); ctx.lineTo(90, 30); ctx.quadraticCurveTo(0, 140, -90, 30); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.stroke(); text('WOMEN', 0, -40, { font: F.marker, size: 38, color: C.white, align: 'center' }); ctx.restore();
        K.arrow(x + dir * 220, 300, x + dir * 520, 300, seg(lt, 0.8 + i * 0.3, 1.3 + i * 0.3), C.red, 7, -0.15 * dir, 3700 + i);
      });
    }); cue(st + 0.8, 'marker', { dur: 0.9 }); }

  { const st = shot('S38', 38, '543 paper people, 74 in red', (lt, d, t, st) => {
      K.page(-0.004, 31);
      const cols = 31, n = 543, shown = Math.floor(n * seg(lt, 0.2, 2.4)), wz = w('seventy', 38) - st;
      for (let i = 0; i < shown; i++) { const x = 180 + (i % cols) * 42, y = 210 + Math.floor(i / cols) * 37; K.person(x, y, 0.22, i >= n - 74 && lt > wz ? C.red : C.inkSoft, i); }
      ctx.save(); ctx.globalAlpha = seg(lt, wz + 0.6, wz + 1.0); K.sticky(1660, 400, '74 of 543\n= 14%', { rot: 0.08, s: 0.85 }); ctx.restore();
      text('women MPs, elected 2024', 1660, 620, { font: F.type, size: 26, color: C.ink, align: 'center', p: seg(lt, wz + 1.0, wz + 1.6) });
    }, { cam: [960, 450], zoom: 0.06 }); }
  S[S.length - 1].note += ' (source chip)';

  { const st = shot('S39', 39, 'folders slide off, WITHDRAWN', (lt, d, t, st) => {
      K.desk();
      const p = eio(seg(lt, 1.2, 2.6));
      K.folder(lerp(700, -500, p), 470, 'DELIMITATION BILL', { rot: -0.04 }); K.folder(lerp(1220, 2400, p), 520, 'UT LAWS BILL', { rot: 0.05 });
      K.stamp('WITHDRAWN', 960, 470, { size: 120, p: seg(lt, 0.2, 1.0) });
      text('everyone went home', 960, 800, { font: F.marker, size: 60, color: C.white, align: 'center', p: seg(lt, 2.4, 3.2) });
    }); cue(st + 0.25, 'stamp'); cue(st + 1.3, 'slide', { dur: 1.2, gain: 0.5 }); }

  { const st = shot('S40', 40, 'calendar flips April -> November, FIXES', (lt, d, t, st) => {
      K.page(0.006, 32);
      const flip = eio(seg(lt, 0.6, 1.4));
      if (flip < 0.5) K.calendar(700, 470, 'April', 18, { s: 1.2, rot: -0.04 }); else K.calendar(700, 470, 'Nov', 27, { s: 1.2, rot: -0.04 });
      text('THE FIXES', 1350, 330, { font: F.head, weight: '700', size: 100, align: 'center', p: seg(lt, 1.5, 2.0) });
      K.underline(1110, 1590, 400, seg(lt, 2.0, 2.4));
    }); cue(st + 0.6, 'paper', { gain: 1 }); }

  // the UP ceiling gag: one continuous chart across lines 41-45
  { const st = shot('S41', 41, 'assembly cap bar: max 500, UP 403 grows to 605, ceiling lifts to 650', (lt, d, t, st) => {
      K.page(-0.004, 33);
      const a = w('uttar', 42) - st, b = w('half', 43) - st, c = w('raises', 45) - st, sk = w('skipped', 44) - st;
      const cap = lerp(500, 650, eio(seg(lt, c, c + 1.2)));
      const v = lt < a ? 0 : lt < b ? 403 * eo(seg(lt, a, a + 1.0)) : lerp(403, 605, eo(seg(lt, b, b + 1.0)));
      text('STATE ASSEMBLY · MAXIMUM SEATS', 960, 120, { font: F.head, weight: '700', size: 52, align: 'center' });
      K.capBar(760, 860, v, cap, { px: 1.05, w: 200, label: lt > a ? 'UTTAR PRADESH' : '', capLabel: `MAX ${Math.round(cap)}`, over: lt > c + 1.2 ? C.inkSoft : C.red });
      if (v > 1) text(String(Math.round(v)), 760 - 140, 860 - v * 1.05 + 40, { font: F.head, weight: '700', size: 70, align: 'right', color: v > cap ? C.red : C.ink }); if (false) text('', 0, 0, { font: F.head, weight: '700', size: 70, align: 'center', color: v > cap ? C.red : C.ink });
      if (lt > sk - 0.1 && lt < c) { K.cross(1400, 420, 1.3, seg(lt, sk - 0.1, sk + 0.4)); text('biggest state', 1400, 600, { font: F.marker, size: 60, color: C.red, align: 'center', p: seg(lt, sk + 0.3, sk + 0.8) }); }
      if (lt > c) K.stamp('PROBLEM SOLVED', 1420, 400, { size: 80, sub: 'by moving the ceiling', p: seg(lt, c + 2.4, c + 3.2), rot: 0.08 });
    }, { cam: [960, 560], zoom: 0.03 });
    cue(w('uttar', 42), 'slide', { dur: 1.0, gain: 0.5 }); cue(w('half', 43), 'slide', { dur: 1.0, gain: 0.6 }); cue(w('skipped', 44) - 0.1, 'marker', { dur: 0.5 });
    cue(w('raises', 45), 'slide', { dur: 1.2, gain: 0.5 }); cue(w('raises', 45) + 2.45, 'stamp'); }
  S[S.length - 1].sub = true;

  { const st = shot('S46', 46, 'fairness between states', (lt, d, t, st) => {
      K.page(0.006, 34);
      text('FAIRNESS', 960, 380, { font: F.head, weight: '700', size: 200, align: 'center', p: seg(lt, 0, 0.4) });
      text('between states', 960, 560, { font: F.marker, size: 80, color: C.red, align: 'center', p: seg(lt, 0.6, 1.2) });
    }, { zoom: 0.08 }); }

  { const st = shot('S47', 47, 'the fear: seat stacks, south shrinks under a population formula (illustrative)', (lt, d, t, st) => {
      K.page(-0.006, 35);
      const p = eio(seg(lt, w('population', 47) - st, w('population', 47) - st + 2.0));
      const stack = (x, label, n) => { for (let i = 0; i < Math.round(n); i++) circle(x - 90 + (i % 6) * 36, 800 - Math.floor(i / 6) * 36, 14, C.ink); text(label, x, 860, { font: F.type, size: 42, align: 'center' }); };
      stack(620, 'NORTH', lerp(60, 84, p)); stack(1300, 'SOUTH', lerp(60, 42, p));
      text('THE FEAR', 960, 140, { font: F.head, weight: '700', size: 80, align: 'center' });
      text('(illustration, not real seat numbers)', 960, 215, { font: F.type, size: 28, color: C.inkSoft, align: 'center' });
      const pu = w('punish', 47) - st; K.circleMark(1300, 640, 200, 190, seg(lt, pu, pu + 0.6), C.red, 6);
    }); cue(w('punish', 47), 'marker', { dur: 0.6 }); }

  { const st = shot('S48', 48, 'pie grows evenly +50% each, then FROZEN TILL 2051', (lt, d, t, st) => {
      K.page(0.004, 36);
      const sh = [80, 48, 42, 40, 39, 29, 28, 26, 25, 21, 20, 145];
      const a = w('same', 48) - st, f = w('freezes', 49) - st;
      K.pie(780, 500, 260, sh, { s: lerp(1, 1.4, eo(seg(lt, a, a + 1.4))) });
      text('+50% EACH', 1420, 380, { font: F.marker, size: 100, color: C.red, align: 'center', p: seg(lt, a + 0.6, a + 1.2) });
      text('same slices, bigger pie', 1420, 500, { font: F.type, size: 40, align: 'center', p: seg(lt, a + 1.2, a + 2.0) });
      K.stamp('FROZEN', 1420, 700, { size: 110, sub: 'until 2051', p: seg(lt, f + 1.0, f + 1.8), rot: -0.1 });
    }, { zoom: 0.04 }); cue(w('freezes', 49) + 1.05, 'stamp'); }
  S[S.length - 1].sub = true;

  { const st = shot('S50', 50, 'peace treaty, signed', (lt, d, t, st) => {
      K.page(-0.006, 37);
      sheet(960, 460, 1100, 700, { color: C.white, seed: 52, torn: '' });
      text('PEACE TREATY', 960, 200, { font: F.head, weight: '700', size: 90, align: 'center' });
      text('Everyone grows.', 960, 330, { font: F.type, size: 54, align: 'center', p: seg(lt, 0.2, 1.0) });
      text('Nobody shrinks.', 960, 410, { font: F.type, size: 54, align: 'center', p: seg(lt, 1.0, 1.8) });
      const tr = w('treaty', 50) - st; K.signature(960, 600, 380, seg(lt, tr - 0.6, tr + 0.4));
    }, { zoom: 0.06 }); cue(st + 0.2, 'type', { dur: 1.6 }); cue(w('treaty', 50) - 0.6, 'marker', { dur: 1.0 }); }

  { const st = shot('S51', 51, 'pie gets a dashed knife line', (lt, d, t, st) => {
      K.page(0.004, 36);
      K.pie(960, 470, 360, [80, 48, 42, 40, 39, 29, 28, 26, 25, 21, 20, 145]);
      ctx.setLineDash([22, 16]); hand([[560, 170], [1360, 770]], C.red, 8, seg(lt, 0.6, 1.6), 5101, 1); ctx.setLineDash([]);
    }, { zoom: 0.07 }); cue(st + 0.6, 'marker', { dur: 1.0 }); }

  { const st = shot('S52', 52, 'teaser: hemicycle 824 + "the maths" sticky', (lt, d, t, st) => {
      K.page(-0.006, 38);
      K.hemicycle(800, 800, 600, 824, { base: 543, rows: 13 });
      text('824', 800, 700, { font: F.head, weight: '700', size: 160, align: 'center' });
      const m = w('maths', 52) - st;
      ctx.save(); ctx.globalAlpha = seg(lt, m, m + 0.3); K.sticky(1580, 300, 'NEXT:\nTHE MATHS', { rot: 0.1, s: 1.0 }); ctx.restore();
      text('?', 1580, 700, { font: F.marker, size: 300, color: C.red, align: 'center', p: seg(lt, m + 1.0, m + 1.3) });
    }, { cam: [960, 540], zoom: 0.07 }); cue(w('maths', 52), 'pop', { gain: 0.5 }); }

  // source chips: drawn on top of shots that show numbers (pure function of the shot's local time)
  const SRC = { S02: 'PRS Legislative Research', S03: 'PRS Legislative Research', S18: 'Lok Sabha vote, 1 Dec 2026', S21: 'Rajya Sabha vote, 3 Dec 2026',
    S25: 'Constitution, Art. 368(2)', S32: 'Lok Sabha division, 17 Apr 2026', S33: 'Lok Sabha division, 17 Apr 2026', S38: 'PRS Vital Stats, 18th Lok Sabha',
    S41: 'Deccan Herald, 27 Nov 2026; PRS', S48: 'PRS Legislative Research' };
  for (const s of S) if (SRC[s.id]) { const f = s.draw, src = SRC[s.id]; s.draw = (lt, d, t) => { f(lt, d, t); ctx.setTransform(1, 0, 0, 1, 0, 0); K.source(src, seg(lt, 0.4, 0.9)); }; }
  return { shots: S, cues: CUES };
}
