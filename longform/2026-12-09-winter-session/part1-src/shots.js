// PART 1 of "India's Parliament Just Got Bigger. Its Winter Session Didn't." — the shot list.
// A shot: { id, at, cam: [cx, cy], zoom, note, still, draw(lt, d, t) } · lt = time in shot, d = shot length.
// Keep everything important between y 80 and 930: the subtitle strip sits at y 965-1035.
// Colours never code a party: GOVT / OPPOSITION / CONGRESS tags all on white, people in neutral pops.
import { ctx, C, F, W, H, clamp, lerp, seg, eo, eio, eob, rnd, TAU, jit, hand, text, measure, sheet, fillAll, circle } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const POPC = ['#FFD60A', '#FF3EA5', '#22D3EE', '#FF5A5F'];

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
  const head = (str, y = 140, size = 60, color = C.ink) => text(str, 960, y, { font: F.head, weight: '700', size, color, align: 'center', spacing: 4 });
  const note = (str, x, y, o = {}) => text(str, x, y, { font: F.type, size: 26, color: C.inkSoft, align: 'center', ...o });
  const tagPerson = (x, y, s, color, seed, tag, tsize = 34) => { K.person(x, y, s, color, seed); if (tag) { const tw = measure(tag, F.head, tsize, '700') + 30; ctx.fillStyle = C.white; ctx.fillRect(x - tw / 2, y + 48 * s, tw, tsize + 16); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x - tw / 2, y + 48 * s, tw, tsize + 16); text(tag, x, y + 48 * s + (tsize + 16) / 2, { font: F.head, weight: '700', size: tsize, color: C.ink, align: 'center' }); } };
  const glow = (x, y, r, rgb, a = 0.45) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400); };
  const banner = (str, y, p, { bg = C.yellow, fg = C.ink, size = 82, wd = 1440, rot = -0.02 } = {}) => pop(p, 960, y, () => { ctx.save(); ctx.translate(960, y); ctx.rotate(rot); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-wd / 2 + 10, -size * 0.85 + 12, wd, size * 1.7); ctx.fillStyle = bg; ctx.fillRect(-wd / 2, -size * 0.85, wd, size * 1.7); ctx.restore(); text(str, 960, y + 4, { font: F.head, weight: '700', size, color: fg, align: 'center', rot }); });
  // December 2026 starts on a Tuesday (index 1). Sitting days: 21-24, 28-30.
  const SIT = [21, 22, 23, 24, 28, 29, 30];
  const dec = (x, y, cell, opt = {}) => K.monthGrid(x, y, 'December 2026', 31, 1, { cell, ...opt });

  // ══ CHANNEL TITLE CARD ══
  if (INTRO) { add({ id: 'S_IN', at: 0, still: true, zoom: 0.02, note: 'Next Week title card', draw: (lt) => K.intro(lt, script.title, {}) });
    cue(0.2, 'stamp'); cue(0.55, 'sting'); cue(0.6, 'marker', { dur: 0.6 }); cue(1.3, 'type', { dur: 1.2 }); }

  // ══ COLD OPEN ══════════════════════════════════════════════════════
  { const st = shot('S00', 0, 'HOOK: giant glowing hemicycle 543 -> 824, banner 824 SEATS. 7 WORKING DAYS.', (lt, d, t, st) => {
      K.desk(); glow(960, 720, 950, '255,62,165', 0.5); glow(960, 760, 600, '142,63,214', 0.55);
      const e = w('eight', 0) - st, n = Math.round(lerp(543, 824, eio(seg(lt, e - 0.3, e + 1.5))));
      K.hemicycle(960, 900, 720, n, { base: 543, rows: 14, show: eo(seg(lt, 0, 0.9)) });
      K.counter(960, 770, 543, 824, seg(lt, e - 0.3, e + 1.5), { size: 200, color: C.yellow, hideAtZero: false });
      text('LOK SABHA SEATS', 960, 885, { font: F.head, weight: '700', size: 44, color: C.white, align: 'center', spacing: 8 });
      banner('824 SEATS. 7 WORKING DAYS.', 150, seg(lt, 0.15, 0.55), { size: 88 });
    }, { cam: [960, 520], zoom: 0.07 });
    cue(st + 0.2, 'thud', { gain: 0.6 }); cue(w('eight', 0) - 0.3, 'marker', { dur: 1.4, gain: 0.7 }); }

  { const st = shot('S01', 1, 'calendar Dec 5 + clipping: Winter Session dates announced', (lt, d, t, st) => {
      K.desk(); glow(400, 300, 600, '255,214,10', 0.25);
      pop(seg(lt, 0, 0.4), 330, 330, () => K.calendar(330, 330, 'Dec', 5, { s: 1.0, rot: -0.07, year: '2026' }));
      const y = lerp(-400, 520, eo(seg(lt, 0.4, 1.0)));
      K.clipping(1180, y, 1050, 'Winter Session dates announced', { rot: 0.02, date: 'New Delhi · 5 December 2026', size: 88, lines: 4 });
      const da = w('days', 1) - st; K.arrow(520, 330, 700, 420, seg(lt, da, da + 0.5), C.yellow, 8, -0.2);
      text('4 days later', 330, 600, { font: F.marker, size: 56, color: C.yellow, align: 'center', p: seg(lt, da, da + 0.5) });
    }, { zoom: 0.05 }); cue(L(1) + 0.5, 'thud', { gain: 0.5 }); }

  { const st = shot('S02', 2, 'December grid: 21-30 shaded, 25/26/27 crossed, counter 7 (lines 2-3)', (lt, d, t, st) => {
      K.page(0.004, 1);
      const a = w('twenty', 2) - st, b = w('thirtieth', 2) - st, c = w('christmas', 3) - st, wk2 = w('weekend', 3) - st, sv = w('seven', 3) - st;
      const days = {};
      for (let n = 21; n <= 30; n++) { const fp = n === 21 ? seg(lt, a, a + 0.3) : seg(lt, b - 0.3 + (n - 22) * 0.07, b + (n - 22) * 0.07); days[n] = { fill: 'rgba(142,63,214,0.85)', fp, color: fp > 0.5 ? C.white : C.ink }; }
      days[25] = { ...days[25], x: seg(lt, c, c + 0.5), label: 'XMAS', lp: seg(lt, c, c + 0.4) };
      days[26] = { ...days[26], x: seg(lt, wk2, wk2 + 0.4) }; days[27] = { ...days[27], x: seg(lt, wk2 + 0.2, wk2 + 0.6) };
      SIT.forEach((n, i) => { days[n] = { ...days[n], ring: seg(lt, sv - 0.2 + i * 0.1, sv + 0.3 + i * 0.1) }; });
      dec(700, 520, 112, { days, rot: -0.01 });
      pop(seg(lt, sv, sv + 0.5), 1500, 470, () => { text('7', 1500, 430, { font: F.head, weight: '700', size: 360, color: C.red, align: 'center' }); text('WORKING DAYS', 1500, 690, { font: F.head, weight: '700', size: 62, color: C.ink, align: 'center', spacing: 4 }); });
    }, { zoom: 0.05 });
    cue(w('christmas', 3), 'marker', { dur: 0.5 }); cue(w('weekend', 3), 'marker', { dur: 0.6 }); cue(w('seven', 3), 'stamp', { gain: 0.7 }); }

  { const st = shot('S04', 4, 'joke: BIGGER HOUSE tick vs LONG SESSION cross', (lt, d, t, st) => {
      K.page(-0.006, 2);
      K.hemicycle(560, 620, 360, 824, { base: 543, rows: 10, show: eo(seg(lt, 0, 0.6)) });
      text('BIGGER HOUSE', 560, 720, { font: F.head, weight: '700', size: 64, align: 'center' }); K.tick(560, 820, 1.6, seg(lt, 0.5, 0.9), C.red);
      const l = w('long', 4) - st;
      K.clock(1360, 470, 190, seg(lt, l - 0.4, l + 0.4) * 0.03);
      text('LONG SESSION', 1360, 720, { font: F.head, weight: '700', size: 64, align: 'center', p: seg(lt, l - 0.6, l - 0.2) }); K.cross(1360, 820, 1.2, seg(lt, l, l + 0.5), C.pink);
    }, { zoom: 0.06 }); cue(w('long', 4), 'marker', { dur: 0.5 }); }

  { const st = shot('S05', 5, 'opposition quote card + SHORTEST? stamp', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 800, '255,62,165', 0.3);
      K.card(760, 470, 1100, 420, 'THE OPPOSITION SAYS', ['"the shortest regular', ' Winter Session"'], { rot: -0.02, p: seg(lt, 0.2, 1.8), size: 66 });
      const s = w('shortest', 5) - st;
      K.stamp('SHORTEST?', 1480, 720, { size: 110, p: seg(lt, s, s + 0.7), rot: 0.1 });
      note('as reported by Scroll, Asianet (ANI)', 1300, 730, { size: 26, color: C.faint, align: 'right' });
    }, { zoom: 0.05 }); cue(w('shortest', 5) + 0.05, 'stamp'); }

  { const st = shot('S06', 6, 'govt post: constructive debate, discussion and decisions', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 800, '34,211,238', 0.22);
      K.post(960, 460, 1380, 'Parliamentary Affairs Minister', '"constructive debate, discussion and\ndecisions on issues of National Importance"', { p: seg(lt, 0.2, 2.4), size: 52, date: 'posted on X · 5 December 2026', rot: 0.012 });
      note('as reported by Asianet (ANI)', 1600, 800, { size: 26, color: C.faint, align: 'right' });
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 1.8 }); }

  { const st = shot('S07', 7, 'joke: DEBATE, DISCUSSION, DECISIONS queue at one door marked 7 DAYS', (lt, d, t, st) => {
      K.page(0.006, 3);
      ctx.save(); ctx.translate(1450, 520); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-170 + 10, -300 + 14, 340, 600); ctx.fillStyle = C.kraft; ctx.fillRect(-170, -300, 340, 600); ctx.restore();
      circle(1560, 540, 18, C.yellow);
      text('PARLIAMENT', 1450, 270, { font: F.head, weight: '700', size: 44, color: C.white, align: 'center' });
      K.sticky(1450, 480, '7 DAYS\nONLY', { rot: 0.06, s: 0.8, color: C.yellow });
      const tn = w('turns', 7) - st, labs = [['DEBATE', C.pink, 1060], ['DISCUSSION', C.cyan, 730], ['DECISIONS', C.coral, 400]];
      labs.forEach(([lab, col, tx], i) => { const x = lerp(2300, tx, eo(seg(lt, 0.0 + i * 0.15, 0.7 + i * 0.15))); tagPerson(x, 540, 1.9, col, i + 5, lab, 34); });
      pop(seg(lt, tn, tn + 0.5), 700, 200, () => text('please take a number', 700, 200, { font: F.marker, size: 64, color: C.red, align: 'center', rot: -0.03 }));
    }, { zoom: 0.06 }); cue(st + 0.3, 'slide', { dur: 1.2, gain: 0.5 }); cue(w('turns', 7), 'pop', { gain: 0.6 }); }

  { const st = shot('S08', 8, "TODAY'S FILE agenda 1-5, ticks as said (lines 8-11)", (lt, d, t, st) => {
      K.page(0.004, 5);
      const rows = ['1. Seven days', '2. Who sets the calendar', "3. Everybody's done it", '4. How the time was used', '5. The bill on the table'];
      const at = [w('one', 8), w('two', 9), w('three', 10), w('four', 11), w('five', 11)].map((x) => x - st);
      sheet(960, 480, 1400, 800, { seed: 33, color: C.white, torn: 't', lines: true });
      text("TODAY'S FILE", 330, 150, { font: F.head, weight: '700', size: 66, color: C.red, p: seg(lt, 0, 0.5) });
      rows.forEach((r, i) => { const p = seg(lt, at[i], at[i] + 0.7); text(r, 340, 270 + i * 128, { font: F.type, size: 58, p }); K.tick(1560, 270 + i * 128, 1, seg(lt, at[i] + 0.7, at[i] + 1.0)); });
    }, { cam: [960, 480], zoom: 0.05 });
    [w('one', 8), w('two', 9), w('three', 10), w('four', 11), w('five', 11)].forEach((x) => cue(x, 'type', { dur: 0.6 })); }
  S[S.length - 1].sub = true;

  // ══ CHAPTER 1 ══════════════════════════════════════════════════════
  { const st = shot('S12', 12, 'chapter card 1', (lt) => K.chapter(1, 'Seven days', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S13', 13, 'minister post: President approved summoning both Houses', (lt, d, t, st) => {
      K.desk(); glow(400, 300, 500, '255,214,10', 0.2);
      K.calendar(260, 300, 'Sat', 5, { s: 0.8, rot: -0.07, year: 'Dec 2026' });
      K.post(1130, 450, 1200, 'Kiren Rijiju · Parliamentary Affairs Minister', '"approved the summoning of both\nthe Houses of Parliament for the\nWinter Session 2026"', { p: seg(lt, 0.3, 2.8), size: 50, date: 'posted on X · 5 December 2026', rot: -0.012 });
      const pr = w('president', 13) - st;
      K.stamp('SUMMONED', 420, 700, { size: 80, p: seg(lt, pr, pr + 0.7), rot: -0.08 });
      note('as reported by Asianet (ANI), Dainik Jagran', 1700, 880, { size: 24, color: C.faint, align: 'right' });
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 2.2 }); cue(w('president', 13) + 0.05, 'stamp', { gain: 0.6 }); }

  { const st = shot('S14', 14, 'two big calendars Mon 21 -> Wed 30 with arrow', (lt, d, t, st) => {
      K.page(-0.004, 6);
      const o = w('opens', 14) - st, c = w('closes', 14) - st;
      pop(seg(lt, o - 0.2, o + 0.3), 560, 430, () => K.calendar(560, 430, 'Mon', 21, { s: 1.3, rot: -0.05, year: 'December' }));
      pop(seg(lt, c - 0.2, c + 0.3), 1360, 430, () => K.calendar(1360, 430, 'Wed', 30, { s: 1.3, rot: 0.05, year: 'December' }));
      K.arrow(800, 430, 1120, 430, seg(lt, o + 0.3, c), C.red, 10, -0.2);
      text('OPENS', 560, 780, { font: F.marker, size: 64, color: C.red, align: 'center', p: seg(lt, o, o + 0.4) });
      text('CLOSES', 1360, 780, { font: F.marker, size: 64, color: C.pink, align: 'center', p: seg(lt, c, c + 0.4) });
    }); cue(w('opens', 14), 'pop', { gain: 0.5 }); cue(w('closes', 14), 'pop', { gain: 0.5 }); }

  { const st = shot('S15', 15, 'count the days: 10 -> minus Christmas, minus weekend -> 7 (lines 15-16)', (lt, d, t, st) => {
      K.page(0.004, 7);
      const tn = w('ten', 15) - st, c = w('christmas', 15) - st, sa = w('saturday', 15) - st, sv = w('seven', 16) - st;
      const tiles = [21, 22, 23, 24, 25, 26, 27, 28, 29, 30];
      tiles.forEach((n, i) => {
        const x = 250 + i * 158, y = 440, p = seg(lt, tn - 0.6 + i * 0.06, tn - 0.2 + i * 0.06);
        if (p <= 0) return;
        const off = (n === 25 && lt > c) || ((n === 26 || n === 27) && lt > sa);
        pop(p, x, y, () => { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x - 66 + 8, y - 90 + 10, 132, 180); ctx.fillStyle = off ? '#E9E1F2' : C.red; ctx.fillRect(x - 66, y - 90, 132, 180);
          text(String(n), x, y - 6, { font: F.head, weight: '700', size: 80, color: off ? C.grey : C.white, align: 'center' }); text(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'][i % 7], x, y + 62, { font: F.type, size: 24, color: off ? C.grey : C.white, align: 'center' }); });
      });
      K.cross(250 + 4 * 158, 440, 1.3, seg(lt, c, c + 0.5), C.pink); text('Christmas', 250 + 4 * 158, 590, { font: F.marker, size: 40, color: C.pink, align: 'center', p: seg(lt, c, c + 0.5) });
      K.cross(250 + 5 * 158, 440, 1.3, seg(lt, sa, sa + 0.4), C.pink); K.cross(250 + 6 * 158, 440, 1.3, seg(lt, sa + 0.3, sa + 0.7), C.pink);
      text('weekend', 250 + 5.5 * 158, 590, { font: F.marker, size: 40, color: C.pink, align: 'center', p: seg(lt, sa, sa + 0.5) });
      if (lt > tn - 0.6) text(`${lt < c ? 10 : lt < sa ? 9 : 7} DAYS`, 960, 230, { font: F.head, weight: '700', size: 130, color: C.ink, align: 'center' });
      pop(seg(lt, sv, sv + 0.5), 960, 790, () => { ctx.fillStyle = C.yellow; ctx.fillRect(560, 730, 800, 120); text('7 SITTING DAYS', 960, 792, { font: F.head, weight: '700', size: 80, color: C.ink, align: 'center' }); });
    }, { zoom: 0.04 });
    cue(w('christmas', 15), 'marker', { dur: 0.5 }); cue(w('saturday', 15), 'marker', { dur: 0.7 }); cue(w('seven', 16), 'pop', { gain: 0.6 }); }

  { const st = shot('S17', 17, 'post line: Christmas holiday would be taken into consideration', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 700, '201,162,242', 0.3);
      K.card(960, 450, 1400, 380, "THE MINISTER'S POST", ['"Christmas holiday would be', ' taken into consideration"'], { rot: 0.015, p: seg(lt, 0.2, 2.2), size: 66 });
      note('as reported by Asianet (ANI)', 1630, 700, { size: 26, color: C.faint, align: 'right' });
      const cs = w('consideration', 17) - st; K.underline(330, 1300, 560, seg(lt, cs, cs + 0.6), C.pink, 9);
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 1.8 }); }

  { const st = shot('S18', 18, 'joke: Dec 25 with a big tick + sticky: the one date nobody argues about', (lt, d, t, st) => {
      K.page(-0.006, 8); glow(700, 450, 500, '255,214,10', 0.25);
      pop(seg(lt, 0, 0.4), 700, 430, () => K.calendar(700, 430, 'Dec', 25, { s: 1.4, rot: -0.05, year: 'Christmas Day' }));
      K.tick(700, 790, 2.0, seg(lt, 0.4, 0.9), C.red);
      const nb = w('nobody', 18) - st;
      pop(seg(lt, nb - 0.2, nb + 0.3), 1400, 440, () => K.sticky(1400, 440, 'the one date\nnobody is\narguing about', { rot: 0.07, s: 1.25, color: C.pink }));
    }, { zoom: 0.06 }); cue(st + 0.45, 'marker', { dur: 0.4 }); cue(w('nobody', 18) - 0.2, 'pop', { gain: 0.6 }); }

  { const st = shot('S19', 19, 'Congress general secretary figure + less impressed sticky', (lt, d, t, st) => {
      K.page(0.004, 9);
      tagPerson(760, 400, 3.0, C.coral, 4, 'CONGRESS GENERAL SECRETARY', 40);
      text('K C VENUGOPAL', 760, 720, { font: F.head, weight: '700', size: 54, color: C.ink, align: 'center', p: seg(lt, 0.4, 0.9) });
      const im = w('impressed', 19) - st;
      pop(seg(lt, im - 0.2, im + 0.3), 1420, 400, () => K.sticky(1420, 400, 'less\nimpressed', { rot: 0.08, s: 1.1, color: C.yellow }));
    }, { zoom: 0.06 }); cue(w('impressed', 19) - 0.2, 'pop', { gain: 0.5 }); }

  { const st = shot('S20', 20, 'Venugopal quote post + A MERE RUBBER STAMP stamp', (lt, d, t, st) => {
      K.desk(); glow(1400, 700, 600, '255,62,165', 0.3);
      K.post(800, 400, 1250, 'K C Venugopal · Congress', '"blatant subversion of our\nparliamentary system"', { p: seg(lt, 0.2, 2.2), size: 58, date: 'posted on X · December 2026', rot: -0.015 });
      const rs = w('rubber', 20) - st;
      K.stamp('"A MERE RUBBER STAMP"', 1200, 760, { size: 80, p: seg(lt, rs, rs + 0.7), rot: -0.07 });
      note('as reported by Asianet (ANI), Scroll', 260, 880, { size: 26, color: C.faint, align: 'left' });
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 1.8 }); cue(w('rubber', 20) + 0.05, 'stamp'); }

  { const st = shot('S21', 21, 'Dec 24 Christmas Eve calendar, SITTING DAY? circled', (lt, d, t, st) => {
      K.page(-0.004, 10);
      pop(seg(lt, 0, 0.4), 640, 430, () => K.calendar(640, 430, 'Dec', 24, { s: 1.4, rot: 0.04, year: 'Christmas Eve' }));
      const sd = w('sitting', 21) - st;
      pop(seg(lt, sd - 0.2, sd + 0.3), 1360, 430, () => { text('SITTING', 1360, 360, { font: F.head, weight: '700', size: 120, color: C.red, align: 'center' }); text('DAY?', 1360, 510, { font: F.head, weight: '700', size: 120, color: C.red, align: 'center' }); });
      K.circleMark(1360, 440, 260, 170, seg(lt, sd + 0.4, sd + 1.0), C.pink, 8);
      text('he objected', 1360, 720, { font: F.marker, size: 54, color: C.ink, align: 'center', p: seg(lt, sd + 0.6, sd + 1.1) });
    }); cue(w('sitting', 21), 'marker', { dur: 0.6 }); }

  { const st = shot('S22', 22, 'joke: counter 7 -> 6 days', (lt, d, t, st) => {
      K.page(0.006, 11); glow(960, 470, 600, '142,63,214', 0.25);
      const sx = w('six', 22) - st;
      text(lt < sx ? '7' : '6', 820, 460, { font: F.head, weight: '700', size: 420, color: lt < sx ? C.red : C.pink, align: 'center' });
      if (lt > sx - 0.3 && lt < sx + 0.3) K.strike(700, 940, 460, seg(lt, sx - 0.3, sx), C.pink, 14);
      text('DAYS', 1200, 540, { font: F.head, weight: '700', size: 120, color: C.ink, align: 'center' });
      pop(seg(lt, 0.3, 0.8), 1540, 280, () => K.sticky(1540, 280, 'fair point\nabout\nthe calendar', { rot: 0.08, s: 0.9, color: C.cyan }));
      note('if 24 December were dropped too', 960, 800, { size: 36, p: seg(lt, sx, sx + 0.6) });
    }, { zoom: 0.05 }); cue(w('six', 22) - 0.1, 'tock', { gain: 0.6 }); }

  { const st = shot('S23', 23, 'folder PUBLIC REASONS GIVEN FOR THE DATES opens: one sticky "Christmas."', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 700, '255,214,10', 0.18);
      const o = eio(seg(lt, 0.6, 1.5));
      sheet(960, 480, 1000, 600, { seed: 61, color: '#FBF8FF', torn: '', rot: 0 });
      pop(seg(lt, 1.3, 1.8), 960, 500, () => K.sticky(960, 500, 'Christmas.', { rot: -0.05, s: 1.1, color: C.yellow }));
      ctx.save(); ctx.translate(960, 480); ctx.transform(1, 0, 0, lerp(1, 0.08, o), 0, lerp(0, -300, o)); K.folder(0, 0, 'PUBLIC REASONS FOR THE DATES', { w: 1000, h: 600, color: C.pink }); ctx.restore();
      text('(that is the list)', 960, 870, { font: F.marker, size: 50, color: C.white, align: 'center', p: seg(lt, 2.0, 2.6) });
    }, { zoom: 0.05 }); cue(st + 0.6, 'slide', { dur: 0.9, gain: 0.5 }); }

  { const st = shot('S24', 24, 'timeline: special sitting 30 Nov - 3 Dec, then winter session', (lt, d, t, st) => {
      K.page(-0.004, 12);
      head('PARLIAMENT · LATE 2026', 150, 56);
      const p = seg(lt, 0.2, 1.6), x0 = 260, x1 = 1660, y = 500;
      hand([[x0, y], [lerp(x0, x1, p), y]], C.ink, 8, 1, 2401, 1);
      const a = lerp(x0, x1, 0.08), b = lerp(x0, x1, 0.26); if (p > 0.26) { ctx.fillStyle = C.pink; ctx.fillRect(a, y - 40, b - a, 80); }
      text('SPECIAL SITTING', (a + b) / 2, y - 100, { font: F.head, weight: '700', size: 58, align: 'center', p: seg(p, 0.26, 0.4) });
      text('30 Nov - 3 Dec', (a + b) / 2, y + 100, { font: F.type, size: 46, align: 'center', p: seg(p, 0.26, 0.4) });
      const c = lerp(x0, x1, 0.72), e = lerp(x0, x1, 0.94); if (p > 0.94) { ctx.fillStyle = C.red; ctx.fillRect(c, y - 40, e - c, 80); }
      text('WINTER SESSION', (c + e) / 2, y - 100, { font: F.head, weight: '700', size: 58, align: 'center', p: seg(p, 0.94, 1) });
      text('21 - 30 Dec', (c + e) / 2, y + 100, { font: F.type, size: 46, align: 'center', p: seg(p, 0.94, 1) });
      const js = w('just', 24) - st; pop(seg(lt, js, js + 0.4), 560, 740, () => text('just finished', 560, 740, { font: F.marker, size: 64, color: C.red, align: 'center' }));
    }, { zoom: 0.04 }); cue(st + 0.2, 'marker', { dur: 1.3, gain: 0.5 }); }

  { const st = shot('S25', 25, 'three delimitation bill folders land, PASSED stamps', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '142,63,214', 0.3);
      const L3 = [['132ND AMENDMENT', 520, -0.04, C.pink], ['DELIMITATION (2ND)', 960, 0.03, C.cyan], ['UT LAWS (2ND)', 1400, -0.02, C.yellow]];
      const ps = w('passed', 25) - st;
      L3.forEach(([lab, x, r, col], i) => { const p = eo(seg(lt, 0.2 + i * 0.25, 0.6 + i * 0.25)); if (p > 0) K.folder(x, lerp(-300, 440, p), lab, { rot: r, color: col }); K.stamp('PASSED', x, 520, { size: 64, p: seg(lt, ps + i * 0.2, ps + 0.5 + i * 0.2), rot: -0.12 }); });
      text('THE SPECIAL SITTING', 960, 850, { font: F.head, weight: '700', size: 60, color: C.white, align: 'center', spacing: 6, p: seg(lt, 1.0, 1.6) });
    }); [0, 1, 2].forEach((i) => cue(w('passed', 25) + i * 0.2, 'stamp', { gain: 0.45 })); }

  { const st = shot('S26', 26, 'Aug 13 last sitting -> Dec 4 closed, counter 113 days', (lt, d, t, st) => {
      K.page(0.004, 13);
      head('MONSOON SESSION', 140, 60);
      K.calendar(380, 430, 'Aug', 13, { s: 0.95, rot: -0.05, year: 'last sitting' });
      const fo = w('fourth', 26) - st;
      pop(seg(lt, fo - 0.2, fo + 0.2), 1540, 430, () => K.calendar(1540, 430, 'Dec', 4, { s: 0.95, rot: 0.05, year: 'formally closed' }));
      const th = w('hundred', 26) - st;
      ctx.setLineDash([22, 14]); hand([[580, 430], [1340, 430]], C.red, 7, seg(lt, th - 0.4, th + 1.4), 2601, 0.8); ctx.setLineDash([]);
      K.counter(960, 640, 0, 113, seg(lt, th - 0.4, th + 1.4), { size: 180, color: C.red });
      text('DAYS', 960, 790, { font: F.head, weight: '700', size: 60, align: 'center', p: seg(lt, th + 0.8, th + 1.2) });
    }, { zoom: 0.05 }); cue(w('hundred', 26) - 0.4, 'marker', { dur: 1.6, gain: 0.6 }); }

  { const st = shot('S27', 27, 'joke: two bars, in session ~5 months vs met < 1 month', (lt, d, t, st) => {
      K.page(-0.006, 14);
      const tech = w('lasted', 27) - st, one = w('one', 27) - st;
      ['JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'].forEach((m, i) => text(m, 380 + i * 240, 760, { font: F.head, weight: '700', size: 40, color: C.inkSoft, align: 'center' }));
      const x0 = 260 + (19 / 31) * 240, xEnd = 260 + 5 * 240 + (4 / 31) * 240, xMet = 260 + 240 + (13 / 31) * 240;
      const p1 = eo(seg(lt, 0.2, Math.max(1.4, tech + 1.2))), p2 = eo(seg(lt, one - 0.6, one + 0.2));
      ctx.fillStyle = C.cyan; ctx.fillRect(x0, 330, (xEnd - x0) * p1, 120); text('OFFICIALLY IN SESSION', x0 + 20, 390, { font: F.head, weight: '700', size: 46, color: C.ink, p: seg(p1, 0.5, 1) });
      ctx.fillStyle = C.red; ctx.fillRect(x0, 520, (xMet - x0) * p2, 120); text('MET', x0 + 20, 580, { font: F.head, weight: '700', size: 46, color: C.white, p: seg(p2, 0.6, 1) });
      text('almost five months', 1400, 260, { font: F.marker, size: 58, color: C.ink, align: 'center', p: seg(p1, 0.8, 1) });
      pop(seg(lt, one, one + 0.5), 1100, 580, () => text('less than one', 1100, 580, { font: F.marker, size: 64, color: C.pink, align: 'center' }));
    }, { zoom: 0.04 }); cue(w('lasted', 27) - 0.4, 'slide', { dur: 1.4, gain: 0.5 }); cue(w('one', 27), 'pop', { gain: 0.6 }); }

  { const st = shot('S28', 28, 'giant WHO DECIDES? beside a blank calendar', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 900, '255,62,165', 0.35);
      K.monthGrid(640, 500, '????', 31, 1, { cell: 86, p: 1, rot: -0.02, title: 'NEXT SESSION?' });
      const dc = w('decides', 28) - st;
      pop(seg(lt, dc - 0.2, dc + 0.3), 1440, 420, () => { text('WHO', 1440, 330, { font: F.head, weight: '700', size: 170, color: C.yellow, align: 'center' }); text('DECIDES?', 1440, 510, { font: F.head, weight: '700', size: 140, color: C.yellow, align: 'center' }); });
    }, { zoom: 0.06 }); cue(w('decides', 28) - 0.2, 'pop', { gain: 0.6 }); }

  // ══ CHAPTER 2 ══════════════════════════════════════════════════════
  { const st = shot('S29', 29, 'chapter card 2', (lt) => K.chapter(2, 'Who sets the calendar', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S30', 30, 'GOVERNMENT figure, arrow to calendar: picks the dates', (lt, d, t, st) => {
      K.page(0.004, 15); glow(1300, 480, 600, '255,214,10', 0.2);
      tagPerson(620, 400, 3.0, C.cyan, 2, 'THE GOVERNMENT', 44);
      pop(seg(lt, 0.2, 0.6), 1320, 440, () => K.calendar(1320, 440, 'Session', '?', { s: 1.2, rot: 0.05, year: 'dates: TBD' }));
      const g = w('government', 30) - st;
      K.arrow(820, 330, 1120, 380, seg(lt, g, g + 0.5), C.red, 9, -0.25);
      text('picks the dates', 980, 220, { font: F.marker, size: 60, color: C.red, align: 'center', p: seg(lt, g + 0.2, g + 0.7) });
    }, { zoom: 0.06 }); cue(w('government', 30), 'marker', { dur: 0.5 }); }

  { const st = shot('S31', 31, 'THE CONSTITUTION book opens to ARTICLE 85', (lt, d, t, st) => {
      K.desk(); glow(800, 480, 700, '142,63,214', 0.4);
      const e = w('eighty', 31) - st;
      K.book(700, 470, 1.05, 'THE\nCONSTITUTION\nOF INDIA', { page: 'ARTICLE\n85', open: seg(lt, e - 0.6, e + 0.4) });
      pop(seg(lt, 0.4, 0.9), 1560, 330, () => K.sticky(1560, 330, 'no fixed\ncalendar', { rot: 0.07, s: 1.05, color: C.yellow }));
      text('one real rule', 1560, 700, { font: F.marker, size: 58, color: C.yellow, align: 'center', p: seg(lt, e + 0.6, e + 1.2) });
    }, { zoom: 0.06 }); cue(w('eighty', 31) - 0.6, 'slide', { dur: 0.9, gain: 0.5 }); }

  { const st = shot('S32', 32, 'ruler: max six months between sittings', (lt, d, t, st) => {
      K.page(-0.004, 16);
      head('ARTICLE 85', 150, 66, C.red);
      const x0 = 260, x1 = 1660, y = 520, sx = w('six', 32) - st;
      hand([[x0, y], [x1, y]], C.ink, 6, 1, 3201, 0.8);
      for (let i = 0; i <= 6; i++) { const x = lerp(x0, x1, i / 6); hand([[x, y - 26], [x, y + 26]], C.ink, 5, 1, 3210 + i, 0.6); text(String(i), x, y + 70, { font: F.head, weight: '700', size: 44, align: 'center' }); }
      text('months', 960, y + 140, { font: F.type, size: 34, align: 'center' });
      ctx.fillStyle = C.pink; const p = eo(seg(lt, sx - 0.6, sx + 0.8)); ctx.fillRect(x0, y - 110, (x1 - x0) * p, 60);
      text('LAST SITTING', x0, y - 170, { font: F.head, weight: '700', size: 38, align: 'left', p: seg(lt, 0.3, 0.8) });
      text('NEXT SESSION MUST START', x1, y - 170, { font: F.head, weight: '700', size: 38, align: 'right', p: seg(p, 0.8, 1) });
      K.stamp('MAX 6 MONTHS', 1300, 800, { size: 72, p: seg(lt, sx + 0.8, sx + 1.4), rot: -0.06 });
    }, { zoom: 0.04 }); cue(w('six', 32) - 0.6, 'slide', { dur: 1.3, gain: 0.5 }); cue(w('six', 32) + 0.85, 'stamp', { gain: 0.6 }); }

  { const st = shot('S33', 33, 'year strip: BUDGET, MONSOON, WINTER blocks', (lt, d, t, st) => {
      K.page(0.006, 17);
      head('BY CONVENTION · THREE SESSIONS A YEAR', 140, 52);
      'JFMAMJJASOND'.split('').forEach((m, i) => text(m, 260 + i * 125 + 62, 660, { font: F.head, weight: '700', size: 40, color: C.inkSoft, align: 'center' }));
      hand([[260, 620], [1760, 620]], C.ink, 5, 1, 3301, 0.8);
      const bl = [['BUDGET', 0.0, 3.5, C.yellow, w('budget', 33)], ['MONSOON', 6.6, 8.3, C.cyan, w('monsoon', 33)], ['WINTER', 10.7, 11.8, C.pink, w('winter', 33)]];
      bl.forEach(([lab, a, b, col, at]) => { const p = eo(seg(lt, at - st - 0.2, at - st + 0.4)); if (p <= 0) return; ctx.fillStyle = col; ctx.fillRect(260 + a * 125, 600 - 220 * p, (b - a) * 125, 220 * p); text(lab, 260 + (a + b) / 2 * 125, 600 - 260 * p, { font: F.head, weight: '700', size: 46, align: 'center' }); });
      pop(seg(lt, 0.3, 0.8), 930, 290, () => K.sticky(930, 290, 'dates:\nthe\ngovernment', { rot: 0.07, s: 0.8, color: C.yellow })); const pr = w('president', 33) - st; text('the President summons', 960, 790, { font: F.marker, size: 50, color: C.red, align: 'center', p: seg(lt, pr, pr + 0.5) });
    }, { zoom: 0.04 }); ['budget', 'monsoon', 'winter'].forEach((k) => cue(w(k, 33), 'pop', { gain: 0.45 })); }

  { const st = shot('S34', 34, 'card DECIDED BY THE GOVERNMENT: dates, length, sittings + NO FIXED RULE stamp', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 800, '34,211,238', 0.25);
      K.card(800, 460, 1100, 520, 'DECIDED BY THE GOVERNMENT OF THE DAY', ['1. The dates', '2. The length', '3. The number of sittings'], { rot: -0.02, p: seg(lt, 0.2, 3.4), size: 64 });
      const ds = w('day', 34) - st;
      K.stamp('NO FIXED RULE', 1480, 720, { size: 80, p: seg(lt, ds - 0.3, ds + 0.4), rot: 0.12 });
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 2.6 }); cue(w('day', 34) - 0.25, 'stamp', { gain: 0.6 }); }

  { const st = shot('S35', 35, 'sitting-day pages fly off, SHRUNK', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 800, '255,62,165', 0.3);
      const sh = w('shrunk', 35) - st;
      for (let i = 0; i < 8; i++) { const p = eo(seg(lt, 0.2 + i * 0.12, 0.9 + i * 0.12)); K.calendar(lerp(960, 300 + i * 190, p), lerp(480, 170 + (i % 2) * 110, p), 'Sitting', 'day', { s: lerp(1.1, 0.42, p), rot: lerp(0, (rnd(i) - 0.5) * 0.8, p) }); }
      pop(seg(lt, sh, sh + 0.4), 960, 660, () => text('SHRUNK', 960, 660, { font: F.head, weight: '700', size: 220, color: C.yellow, align: 'center', rot: -0.03 }));
    }, { zoom: 0.05 }); cue(st + 0.3, 'slide', { dur: 1.0, gain: 0.5 }); cue(w('shrunk', 35), 'thud', { gain: 0.5 }); }

  { const st = shot('S36', 36, 'bars: 1st Lok Sabha 135 -> 17th Lok Sabha 55 (lines 36-37)', (lt, d, t, st) => {
      K.page(0.004, 18);
      head('AVERAGE SITTING DAYS A YEAR · LOK SABHA', 130, 52);
      const a = w('hundred', 36) - st, b = w('fifty', 37) - st;
      const bar = (x, v, p, col, lab, sub) => { const hgt = v * 3.5 * eo(p); ctx.fillStyle = col; ctx.fillRect(x - 130, 820 - hgt, 260, hgt); if (p > 0) { hand([[x - 130, 820 - hgt], [x + 130, 820 - hgt]], C.ink, 4, 1, x, 0.6); text(String(Math.round(v * eo(p))), x, 820 - hgt - 60, { font: F.head, weight: '700', size: 110, color: C.ink, align: 'center' }); } text(lab, x, 862, { font: F.head, weight: '700', size: 40, align: 'center' }); text(sub, x, 905, { font: F.type, size: 26, align: 'center', color: C.inkSoft }); };
      hand([[400, 820], [1560, 820]], C.ink, 5, 1, 3601, 0.6);
      bar(620, 135, seg(lt, 0.3, Math.max(1.5, a + 1.0)), C.red, '1ST LOK SABHA', '1952-57');
      bar(1300, 55, seg(lt, b - 0.6, b + 0.6), C.pink, '17TH LOK SABHA', '2019-24');
      K.arrow(800, 300, 1150, 520, seg(lt, b + 0.4, b + 1.0), C.ink, 9, 0.2);
      pop(seg(lt, b + 0.7, b + 1.1), 1620, 420, () => K.sticky(1620, 420, 'about\n60% fewer', { rot: 0.08, s: 0.85, color: C.yellow }));
    }, { zoom: 0.04 }); cue(w('hundred', 36) - 0.6, 'slide', { dur: 1.4, gain: 0.5 }); cue(w('fifty', 37) - 0.6, 'slide', { dur: 1.0, gain: 0.5 }); }

  { const st = shot('S38', 38, 'low years: 2020 33 days, 2008 46 days vs 50 line (lines 38-39)', (lt, d, t, st) => {
      K.page(-0.006, 19);
      head('PARLIAMENT SITTING DAYS IN A YEAR', 130, 52);
      const a = w('thirty', 38) - st, b = w('two', 39) - st, fl = w('fewer', 39) - st;
      hand([[400, 820], [1560, 820]], C.ink, 5, 1, 3801, 0.6);
      ctx.setLineDash([22, 14]); hand([[400, 820 - 50 * 9], [1520, 820 - 50 * 9]], C.ink, 5, seg(lt, fl - 0.3, fl + 0.6), 3802, 0.6); ctx.setLineDash([]);
      text('50 DAYS', 1540, 820 - 50 * 9, { font: F.marker, size: 44, color: C.ink, p: seg(lt, fl, fl + 0.5) });
      const bar = (x, v, p, col, lab) => { if (p <= 0) return; const hgt = v * 9 * eo(p); ctx.fillStyle = col; ctx.fillRect(x - 130, 820 - hgt, 260, hgt); text(String(Math.round(v * eo(p))), x, 820 - hgt - 56, { font: F.head, weight: '700', size: 100, color: C.ink, align: 'center' }); text(lab, x, 870, { font: F.head, weight: '700', size: 48, align: 'center' }); };
      bar(1260, 33, seg(lt, 0.3, Math.max(1.3, a + 0.6)), C.pink, '2020');
      bar(660, 46, seg(lt, b - 0.5, b + 0.6), C.cyan, '2008');
      text('pandemic', 1420, 680, { font: F.marker, size: 54, color: C.pink, align: 'left', p: seg(lt, a + 0.8, a + 1.3) });
    }, { zoom: 0.04 }); cue(w('thirty', 38) - 0.6, 'slide', { dur: 1.0, gain: 0.45 }); cue(w('forty', 39) - 0.5, 'slide', { dur: 1.0, gain: 0.45 }); }

  { const st = shot('S40', 40, 'four year pages 1975 1979 1984 2020: NONE stamps', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '142,63,214', 0.35);
      const ys = [['1975', w('nineteen', 40)], ['1979', w('seventynine', 40)], ['1984', w('eightyfour', 40)], ['2020', wk('twenty', 40, 0)]];
      ys.forEach(([y, at], i) => { const x = 330 + i * 420, p = seg(lt, Math.min(at - st - 0.3, 0.1 + i * 0.3), Math.min(at - st + 0.2, 0.6 + i * 0.3)); pop(p, x, 420, () => { K.calendar(x, 420, 'Winter', '', { s: 1.0, rot: (i % 2 ? 0.05 : -0.05), year: 'session' }); text(y, x, 440, { font: F.head, weight: '700', size: 120, color: C.ink, align: 'center', rot: (i % 2 ? 0.05 : -0.05) }); }); });
      const no = w('no', 40) - st;
      ys.forEach((_, i) => K.stamp('NONE', 330 + i * 420, 470, { size: 70, p: seg(lt, no + i * 0.15, no + 0.5 + i * 0.15), rot: -0.15 }));
      text('NO WINTER SESSION AT ALL', 960, 790, { font: F.head, weight: '700', size: 70, color: C.yellow, align: 'center', p: seg(lt, no + 0.4, no + 1.0) });
    }); [0, 1, 2, 3].forEach((i) => cue(w('no', 40) + i * 0.15, 'stamp', { gain: 0.4 })); }

  { const st = shot('S41', 41, 'joke: 7 day blocks above the floor labelled 0 DAYS', (lt, d, t, st) => {
      K.page(0.006, 20);
      ctx.fillStyle = C.ink; ctx.fillRect(220, 780, 1480, 24);
      const z = w('zero', 41) - st, fl = w('floor', 41) - st;
      text('THE FLOOR: 0 DAYS', 960, 860, { font: F.head, weight: '700', size: 56, color: C.pink, align: 'center', p: seg(lt, z - 0.2, z + 0.3) });
      for (let i = 0; i < 7; i++) { const p = eob(seg(lt, 0.2 + i * 0.1, 0.6 + i * 0.1)); if (p > 0) { ctx.fillStyle = C.red; ctx.fillRect(400 + i * 165, 780 - 260 * p, 140, 260 * p); text(String(SIT[i]), 470 + i * 165, 780 - 130 * p, { font: F.head, weight: '700', size: 70, color: C.white, align: 'center' }); } }
      text('7 days is not the floor', 960, 380, { font: F.marker, size: 66, color: C.ink, align: 'center', p: seg(lt, fl - 0.2, fl + 0.4) });
    }, { zoom: 0.05 }); cue(w('zero', 41), 'thud', { gain: 0.5 }); }

  { const st = shot('S42', 42, 'three arrows up (country, laws, House) then SITTING DAYS down (lines 42-43)', (lt, d, t, st) => {
      K.page(-0.004, 21); glow(1500, 600, 500, '255,62,165', 0.2);
      const ups = [['THE COUNTRY', w('country', 42)], ['THE LAWS', w('laws', 42)], ['THE HOUSE', w('house', 42)]];
      head('THE DIRECTION OF TRAVEL', 150, 60); ups.forEach(([lab, at], i) => { const x = 330 + i * 380, p = seg(lt, at - st, at - st + 0.6); K.arrow(x, 760, x, 300, p, C.red, 16, 0); text(lab, x, 830, { font: F.head, weight: '700', size: 46, align: 'center', p: seg(lt, 0.2 + i * 0.2, 0.6 + i * 0.2) }); });
      const ow = w('other', 43) - st;
      K.arrow(1520, 280, 1520, 760, seg(lt, ow - 0.5, ow + 0.3), C.pink, 18, 0);
      text('SITTING DAYS', 1520, 830, { font: F.head, weight: '700', size: 46, color: C.pink, align: 'center', p: seg(lt, ow - 0.5, ow) });
    }, { zoom: 0.04 }); ['country', 'laws', 'house'].forEach((k) => cue(w(k, 42), 'pop', { gain: 0.4 })); cue(w('other', 43) - 0.4, 'slide', { dur: 0.8, gain: 0.5 }); }

  { const st = shot('S44', 44, 'THE CALENDAR bending between GOVERNMENT 2013 and GOVERNMENT 2017', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 800, '255,214,10', 0.2);
      const bend = Math.sin(lt * 2) * 0.08 + 0.12;
      ctx.save(); ctx.translate(960, 440); ctx.transform(1, bend * 0.4, -bend, 1, 0, 0); K.monthGrid(0, 0, 'Session', 28, 0, { cell: 76, p: 1, title: 'THE CALENDAR' }); ctx.restore();
      const sm = w('same', 44) - st;
      tagPerson(330, 400, 2.0, C.cyan, 6, 'GOVERNMENT, 2013', 34); tagPerson(1590, 400, 2.0, C.coral, 7, 'GOVERNMENT, 2017', 34);
      text('bends the same way', 960, 860, { font: F.marker, size: 60, color: C.yellow, align: 'center', p: seg(lt, sm, sm + 0.5) });
    }, { zoom: 0.05 }); cue(w('same', 44), 'marker', { dur: 0.5 }); }

  // ══ CHAPTER 3 ══════════════════════════════════════════════════════
  { const st = shot('S45', 45, 'chapter card 3', (lt) => K.chapter(3, "Everybody's done it", lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S46', 46, 'big 2017 drops on the page', (lt, d, t, st) => {
      K.page(0.004, 22); glow(960, 480, 600, '142,63,214', 0.25);
      const y = lerp(-400, 470, eob(seg(lt, 0, 0.6)));
      text('2017', 960, y, { font: F.head, weight: '700', size: 360, color: C.red, align: 'center', rot: -0.04 });
    }, { zoom: 0.06 }); cue(st + 0.5, 'thud', { gain: 0.6 }); }

  { const st = shot('S47', 47, 'clipping: Winter Session pushed back to 15 Dec + Gujarat election sticky', (lt, d, t, st) => {
      K.desk();
      const y = lerp(-400, 470, eo(seg(lt, 0.2, 0.8)));
      K.clipping(820, y, 1150, 'Winter Session delayed to 15 December', { rot: -0.02, date: '2017', size: 74, lines: 4 });
      const g = w('gujarat', 47) - st;
      pop(seg(lt, g - 0.1, g + 0.4), 1560, 700, () => K.sticky(1560, 700, 'because:\nGujarat\nelection', { rot: 0.08, s: 1.1, color: C.yellow }));
    }, { zoom: 0.05 }); cue(L(47) + 0.6, 'thud', { gain: 0.5 }); cue(w('gujarat', 47) - 0.1, 'pop', { gain: 0.5 }); }

  { const st = shot('S48', 48, 'CONGRESS · OPPOSITION, 2017 figure with DELAY! scribble', (lt, d, t, st) => {
      K.page(-0.006, 23);
      tagPerson(700, 400, 2.8, C.coral, 8, 'CONGRESS · IN OPPOSITION, 2017', 36);
      const ld = w('loudly', 48) - st;
      for (let k = 0; k < 4; k++) hand([[930, 260 + k * 45], [1080, 220 + k * 55]], C.pink, 8, seg(lt, ld - 0.6 + k * 0.08, ld - 0.2 + k * 0.08), 4800 + k, 1.5);
      pop(seg(lt, ld - 0.2, ld + 0.3), 1440, 400, () => text('DELAY!', 1440, 400, { font: F.marker, size: 150, color: C.pink, align: 'center', rot: 0.05 }));
    }, { zoom: 0.06 }); cue(w('loudly', 48) - 0.4, 'marker', { dur: 0.6 }); }

  { const st = shot('S49', 49, 'Jaitley quote card: They (Congress) did so in 2011', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 700, '34,211,238', 0.25);
      K.card(900, 450, 1400, 460, 'ARUN JAITLEY · THEN FINANCE MINISTER · NOV 2017', ['"They (Congress) did so in 2011,', ' and even before that..."'], { rot: 0.015, p: seg(lt, 0.3, 3.4), size: 62 });
      note('as reported by Business Standard (IANS)', 1580, 730, { size: 26, color: C.faint, align: 'right' });
      const sm = w('same', 49) - st;
      pop(seg(lt, sm, sm + 0.4), 1660, 200, () => K.sticky(1660, 200, 'you did\nit too', { rot: 0.1, s: 0.75, color: C.pink }));
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 2.4 }); }

  { const st = shot('S50', 50, 'Rajya Sabha written reply: 4 shorter winter sessions listed', (lt, d, t, st) => {
      K.page(0.004, 0);
      K.card(720, 470, 1000, 660, 'RAJYA SABHA · WRITTEN REPLY · DEC 2017', ['Winter Sessions even shorter', 'than 2017:', '  1976', '  1990-91', '  1994', '  2013'], { rot: -0.015, p: seg(lt, 0.3, 3.2), size: 52 });
      const sh = w('shorter', 50) - st;
      pop(seg(lt, sh - 0.2, sh + 0.3), 1480, 450, () => { text('4', 1480, 420, { font: F.head, weight: '700', size: 300, color: C.pink, align: 'center' }); text('even shorter', 1480, 620, { font: F.marker, size: 56, color: C.ink, align: 'center' }); });
      note('Millennium Post (IANS), 15 Dec 2017', 1480, 720, { size: 28 });
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 2.4 }); cue(w('shorter', 50) - 0.15, 'pop', { gain: 0.6 }); }

  { const st = shot('S51', 51, '2013: 10 sitting tiles + a Congress-led government', (lt, d, t, st) => {
      K.page(-0.004, 1);
      head('WINTER SESSION 2013', 140, 64);
      const tn = w('ten', 51) - st;
      pop(seg(lt, 0.1, 0.5), 960, 300, () => {}); for (let i = 0; i < 10; i++) { hand([[320 + i * 142 - 55, 380], [320 + i * 142 + 55, 380], [320 + i * 142 + 55, 520], [320 + i * 142 - 55, 520], [320 + i * 142 - 55, 380]], C.faint, 4, seg(lt, 0.1 + i * 0.05, 0.5 + i * 0.05), 5100 + i, 1); const p = seg(lt, tn - 0.3 + i * 0.08, tn + i * 0.08); pop(p, 320 + i * 142, 450, () => { ctx.fillStyle = C.red; ctx.fillRect(320 + i * 142 - 55, 450 - 70, 110, 140); text(String(i + 1), 320 + i * 142, 450, { font: F.head, weight: '700', size: 70, color: C.white, align: 'center' }); }); }
      text('10 SITTINGS · 5-18 DECEMBER', 960, 650, { font: F.head, weight: '700', size: 60, color: C.ink, align: 'center', p: seg(lt, tn + 0.8, tn + 1.3) });
      text('a Congress-led government', 960, 770, { font: F.marker, size: 54, color: C.pink, align: 'center', p: seg(lt, 0.6, 1.2) });
    }, { zoom: 0.04 }); cue(w('ten', 51) - 0.3, 'tock', { gain: 0.5 }); }

  { const st = shot('S52', 52, '2008: Monsoon Session strip stretched into December', (lt, d, t, st) => {
      K.page(0.006, 2);
      head('2008', 140, 90, C.red);
      ['JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'].forEach((m, i) => text(m, 380 + i * 240, 700, { font: F.head, weight: '700', size: 44, color: C.inkSoft, align: 'center' }));
      const s2 = w('stretched', 52) - st, p = eio(seg(lt, s2 - 0.3, s2 + 1.4));
      ctx.fillStyle = C.cyan; ctx.fillRect(280, 460, lerp(160, 1380, p), 140); text('MONSOON SESSION', 310, 530, { font: F.head, weight: '700', size: 54, color: C.ink });
      K.cross(1620, 360, 1.3, seg(lt, 0.8, 1.3), C.pink); text('no separate winter session', 1180, 290, { font: F.marker, size: 58, color: C.pink, align: 'center', p: seg(lt, 0.8, 1.3) });
    }, { zoom: 0.04 }); cue(w('stretched', 52) - 0.3, 'slide', { dur: 1.5, gain: 0.5 }); }

  { const st = shot('S53', 53, 'split: IN OPPOSITION "MORE SITTINGS!" / IN GOVERNMENT a busy calendar (lines 53-54)', (lt, d, t, st) => {
      K.page(-0.006, 3);
      hand([[960, 180], [960, 880]], C.ink, 5, 1, 5301, 1);
      const m = w('more', 53) - st, gv = w('government', 54) - st, b = w('busy', 54) - st;
      text('IN OPPOSITION', 520, 170, { font: F.head, weight: '700', size: 60, align: 'center' });
      text('IN GOVERNMENT', 1400, 170, { font: F.head, weight: '700', size: 60, align: 'center', p: seg(lt, gv - 0.3, gv) });
      K.person(520, 600, 2.4, C.pink, 11);
      pop(seg(lt, m - 0.2, m + 0.3), 520, 330, () => { ctx.fillStyle = C.white; ctx.fillRect(250, 275, 540, 110); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(250, 275, 540, 110); text('MORE SITTINGS!', 520, 331, { font: F.marker, size: 58, color: C.red, align: 'center' }); });
      if (lt > gv - 0.3) { K.person(1180, 600, 2.4, C.cyan, 12); const days = {}; [3, 5, 9, 12, 14, 17, 19, 23, 26].forEach((n, i) => (days[n] = { fill: POPC[i % 4], fp: seg(lt, b - 0.3 + i * 0.05, b + i * 0.05) })); K.monthGrid(1540, 540, 'm', 28, 0, { cell: 46, days, title: 'SO BUSY' }); }
      text('any party', 960, 900, { font: F.marker, size: 44, color: C.inkSoft, align: 'center', p: seg(lt, 0.6, 1.2) });
    }, { zoom: 0.04 }); cue(w('more', 53) - 0.2, 'pop', { gain: 0.5 }); cue(w('busy', 54) - 0.3, 'type', { dur: 0.6 }); }

  { const st = shot('S55', 55, "joke: 'YOU DID IT FIRST' sign, REUSABLE since 2017 stamp", (lt, d, t, st) => {
      K.desk(); glow(960, 460, 800, '255,62,165', 0.3);
      ctx.save(); ctx.translate(820, 420); ctx.rotate(-0.03); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-560 + 12, -150 + 16, 1120, 300); ctx.fillStyle = C.yellow; ctx.fillRect(-560, -150, 1120, 300); ctx.restore();
      text('"YOU DID IT FIRST"', 820, 420, { font: F.head, weight: '700', size: 110, color: C.ink, align: 'center', rot: -0.03, p: seg(lt, 0.2, 1.0) });
      K.stamp('REUSABLE', 1400, 730, { size: 120, p: seg(lt, 0.9, 1.6), rot: 0.1, sub: 'in service since 2017' });
    }, { zoom: 0.05 }); cue(st + 0.95, 'stamp', { gain: 0.6 }); }

  { const st = shot('S56', 56, 'session circle in two halves: HOW LONG | HOW IT IS USED', (lt, d, t, st) => {
      K.page(0.004, 4);
      const hf = w('half', 56) - st, oh = wk('half', 56, 1) - st;
      { const pts = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU; pts.push([960 + Math.cos(a) * 310, 520 + Math.sin(a) * 310]); } hand(pts, C.ink, 6, seg(lt, 0, 0.8), 5601, 1); }
      text('A SESSION', 960, 150, { font: F.head, weight: '700', size: 60, align: 'center', p: seg(lt, 0.1, 0.5) });
      ctx.save(); ctx.globalAlpha = clamp(seg(lt, hf - 0.3, hf + 0.2)); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(945, 520); ctx.arc(945, 520, 300, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.save(); ctx.globalAlpha = clamp(seg(lt, oh - 0.3, oh + 0.2)); ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(975, 520); ctx.arc(975, 520, 300, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.restore();
      text('HOW LONG', 450, 520, { font: F.head, weight: '700', size: 70, align: 'center', p: seg(lt, hf, hf + 0.4) });
      text('HOW IT', 1480, 480, { font: F.head, weight: '700', size: 70, align: 'center', p: seg(lt, oh, oh + 0.4) });
      text('IS USED', 1480, 570, { font: F.head, weight: '700', size: 70, align: 'center', p: seg(lt, oh, oh + 0.4) });
    }, { zoom: 0.05 }); cue(w('half', 56), 'pop', { gain: 0.45 }); cue(wk('half', 56, 1), 'pop', { gain: 0.45 }); }

  { const st = shot('S57', 57, 'joke: poster THE LAST SESSION, 1 of 5 stars', (lt, d, t, st) => {
      K.desk(); glow(900, 480, 700, '201,162,242', 0.35);
      ctx.save(); ctx.translate(820, 470); ctx.rotate(0.02); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-380 + 12, -380 + 16, 760, 760); ctx.fillStyle = C.kraft; ctx.fillRect(-380, -380, 760, 760); ctx.restore();
      text('NOW SHOWING', 820, 170, { font: F.type, size: 34, color: C.yellow, align: 'center', spacing: 8 });
      text('THE LAST', 820, 330, { font: F.head, weight: '700', size: 120, color: C.white, align: 'center' });
      text('SESSION', 820, 470, { font: F.head, weight: '700', size: 120, color: C.white, align: 'center' });
      for (let i = 0; i < 5; i++) text('★', 640 + i * 90, 650, { font: F.head, weight: '700', size: 80, color: i === 0 ? C.yellow : 'rgba(255,255,255,0.25)', align: 'center', p: seg(lt, 0.6 + i * 0.1, 0.8 + i * 0.1) });
      const an = w('anyone', 57) - st;
      pop(seg(lt, an - 0.2, an + 0.3), 1500, 420, () => K.sticky(1500, 420, 'not a\ngreat advert\nfor anyone', { rot: 0.07, s: 1.05, color: C.pink }));
    }, { zoom: 0.06 }); cue(w('anyone', 57) - 0.2, 'pop', { gain: 0.5 }); }

  { const st = shot('S58', 58, 'teaser: work-done gauge + NEXT sticky', (lt, d, t, st) => {
      K.desk(); glow(820, 500, 600, '255,214,10', 0.3);
      K.gauge(800, 560, 340, lerp(0, 19, eo(seg(lt, 0.4, 2.0))), { label: 'SCHEDULED TIME USED, LOK SABHA', color: C.yellow, size: 110, labelColor: C.white });
      const u = w('used', 58) - st;
      pop(seg(lt, u, u + 0.5), 1520, 360, () => K.sticky(1520, 360, 'NEXT:\nHOW THE\nTIME WAS\nUSED', { rot: 0.08, s: 1.15, color: C.pink }));
    }, { cam: [960, 500], zoom: 0.07 }); cue(w('used', 58), 'pop', { gain: 0.6 }); }

  // source chips on shots with numbers or reported facts
  const SRC = { S00: 'PRS; Scroll, Dainik Jagran, Dec 2026', S02: 'Scroll, Dainik Jagran, 5-6 Dec 2026', S05: 'Asianet (ANI), Scroll, 5-6 Dec 2026', S13: 'Asianet (ANI), Dainik Jagran, 5 Dec 2026',
    S15: 'Scroll, The Open Press, Dec 2026', S21: 'Asianet (ANI), The Open Press, Dec 2026', S24: 'Dainik Jagran, Asianet (ANI), Dec 2026', S25: 'PRS; Dainik Jagran, 5 Dec 2026',
    S26: 'Scroll, 6 Dec 2026; Business Standard', S27: 'Scroll; Dainik Jagran, Dec 2026', S31: 'Constitution of India; PRS', S32: 'Article 85; PRS; Business Standard', S33: 'PRS Legislative Research',
    S36: 'PRS Legislative Research, via Scroll', S38: 'PRS Legislative Research', S40: 'Business Standard, 22 Nov 2026; PRS', S47: 'PRS; Business Standard', S49: 'Business Standard (IANS), 20 Nov 2017',
    S50: 'Rajya Sabha reply, via Millennium Post', S51: 'Rajya Sabha reply, via Millennium Post', S52: 'PRS; Business Standard', S58: 'Newsgram; IAAN Express, Aug 2026' };
  for (const s of S) if (SRC[s.id]) { const f = s.draw, src = SRC[s.id]; s.draw = (lt, d, t) => { f(lt, d, t); ctx.setTransform(1, 0, 0, 1, 0, 0); K.source(src, seg(lt, 0.4, 0.9)); }; }
  return { shots: S, cues: CUES };
}
