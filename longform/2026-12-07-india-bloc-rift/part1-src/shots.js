// PART 1 of "One Vote Split India's Opposition. Who Leads It Now?" — the shot list.
// A shot: { id, at, cam: [cx, cy], zoom, note, still, draw(lt, d, t) } · lt = time in shot, d = shot length.
// Keep everything important between y 80 and 930: the subtitle strip sits at y 965-1035.
// Colours never code a party: YES = purple (C.red), NO = pink, ABSTAIN = cyan.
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
  const head = (str, y = 140, size = 60, color = C.ink) => text(str, 960, y, { font: F.head, weight: '700', size, color, align: 'center', spacing: 4 });
  const note = (str, x, y, o = {}) => text(str, x, y, { font: F.type, size: 26, color: C.inkSoft, align: 'center', ...o });
  const tagPerson = (x, y, s, color, seed, tag, tsize = 34) => { K.person(x, y, s, color, seed); if (tag) { const tw = measure(tag, F.head, tsize, '700') + 30; ctx.fillStyle = C.white; ctx.fillRect(x - tw / 2, y + 48 * s, tw, tsize + 16); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x - tw / 2, y + 48 * s, tw, tsize + 16); text(tag, x, y + 48 * s + (tsize + 16) / 2, { font: F.head, weight: '700', size: tsize, color: C.ink, align: 'center' }); } };

  // ══ CHANNEL TITLE CARD ══
  if (INTRO) { add({ id: 'S_IN', at: 0, still: true, zoom: 0.02, note: 'Next Week title card', draw: (lt) => K.intro(lt, script.title, {}) });
    cue(0.2, 'stamp'); cue(0.55, 'sting'); cue(0.6, 'marker', { dur: 0.6 }); cue(1.3, 'type', { dur: 1.2 }); }

  // ══ COLD OPEN ══════════════════════════════════════════════════════
  { const st = shot('S00', 0, 'HOOK: giant hemicycle 543 -> 824 glowing, bold hook text', (lt, d, t, st) => {
      K.desk();
      const g = ctx.createRadialGradient(960, 700, 0, 960, 700, 900); g.addColorStop(0, 'rgba(255,62,165,0.45)'); g.addColorStop(1, 'rgba(255,62,165,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const e = w('eight', 0) - st, n = Math.round(lerp(543, 824, eio(seg(lt, e, e + 1.6))));
      K.hemicycle(960, 880, 700, n, { base: 543, rows: 14, show: eo(seg(lt, 0, 0.9)) });
      K.counter(960, 760, 543, 824, seg(lt, e, e + 1.6), { size: 190, color: C.yellow, hideAtZero: false });
      text('LOK SABHA SEATS', 960, 880, { font: F.head, weight: '700', size: 44, color: C.white, align: 'center', spacing: 8 });
      pop(seg(lt, 0.1, 0.5), 960, 150, () => { ctx.save(); ctx.translate(960, 150); ctx.rotate(-0.02); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-720 + 10, -70 + 12, 1440, 140); ctx.fillStyle = C.yellow; ctx.fillRect(-720, -70, 1440, 140); ctx.restore();
        text('THE VOTE THAT SPLIT THE OPPOSITION', 960, 154, { font: F.head, weight: '700', size: 82, color: C.ink, align: 'center', rot: -0.02 }); });
    }, { cam: [960, 520], zoom: 0.06 });
    cue(st + 0.15, 'thud', { gain: 0.6 }); cue(w('eight', 0), 'marker', { dur: 1.4, gain: 0.7 }); }

  { const st = shot('S01', 1, 'vote bars 363 v 166, 2/3 line, PASSED', (lt, d, t, st) => {
      K.page(0.006, 1);
      head('LOK SABHA · 1 DECEMBER 2026', 140);
      const a = w('three', 1) - st;
      K.voteBars(860, 860, 363, 166, 353, seg(lt, a - 0.4, a + 2.4), { scale: 1.6, w: 180 });
      K.stamp('PASSED', 1500, 420, { size: 110, p: seg(lt, d - 1.6, d - 0.8), rot: 0.12 });
    }); cue(Le(1) - 1.0, 'stamp'); }

  { const st = shot('S02', 2, 'big STOP sign "the alliance promised", cracks', (lt, d, t, st) => {
      K.page(-0.006, 2);
      const s = w('stop', 2) - st;
      pop(seg(lt, 0, 0.5), 760, 480, () => K.stopSign(760, 480, 300, 'STOP', { sub: 'THE BILL', crack: seg(lt, s + 0.6, s + 1.4) }));
      K.sticky(1420, 360, 'the\nopposition\nalliance', { rot: 0.06, s: 1.05, color: C.yellow, p: seg(lt, 0.4, 1.2) });
      text('promised:', 1420, 640, { font: F.marker, size: 70, color: C.red, align: 'center', rot: -0.04, p: seg(lt, 1.0, 1.6) });
    }, { zoom: 0.07 }); cue(w('stop', 2) + 0.6, 'marker', { dur: 0.8 }); }

  { const st = shot('S03', 3, 'giant question mark over the extra votes', (lt, d, t, st) => {
      K.page(0.008, 3);
      K.voteBars(620, 860, 363, 166, 353, 1, { scale: 1.6, w: 160, label: false });
      pop(seg(lt, 0.3, 0.8), 1400, 470, () => text('?', 1400, 470, { font: F.marker, size: 520, color: C.pink, align: 'center', rot: 0.08 }));
      text('extra votes', 1400, 820, { font: F.marker, size: 60, color: C.ink, align: 'center', p: seg(lt, 0.9, 1.5) });
      K.circleMark(510, 290, 150, 80, seg(lt, 1.0, 1.6), C.red, 7);
    }, { zoom: 0.07 }); cue(st + 0.35, 'pop', { gain: 0.6 }); }

  { const st = shot('S04', 4, 'alliance round table, figures inside', (lt, d, t, st) => {
      K.desk();
      const i0 = w('inside', 4) - st, hl = (on) => (on ? C.yellow : C.inkSoft);
      K.roundTable(960, 550, 430, 170, [{ tag: 'INC' }, { tag: 'TMC' }, { tag: 'SP' }, { tag: 'RJD', color: hl(lt > i0) }, { tag: 'NCP(SP)', color: hl(lt > i0) }, { tag: 'AAP' }, { tag: 'DMK', color: hl(lt > i0) }, { tag: 'JMM' }],
        { p: seg(lt, 0, 1.2), label: 'THE ALLIANCE' });
      K.arrow(1640, 230, 1420, 420, seg(lt, i0 + 0.2, i0 + 0.7), C.yellow, 8, -0.2);
      text('from in here', 1620, 170, { font: F.marker, size: 58, color: C.yellow, align: 'center', p: seg(lt, i0, i0 + 0.5) });
    }, { cam: [960, 520], zoom: 0.07 }); cue(w('inside', 4), 'marker', { dur: 0.6 }); }

  { const st = shot('S05', 5, '7 of 8 NCP(SP), 3 of 4 RJD as figures', (lt, d, t, st) => {
      K.page(-0.004, 4);
      const a = w('seven', 5) - st, b = w('three', 5) - st;
      text('NCP (SHARAD PAWAR) MPs', 560, 200, { font: F.head, weight: '700', size: 50, align: 'center' });
      for (let i = 0; i < 8; i++) { const on = i < 7 && lt > a + i * 0.12; K.person(260 + (i % 4) * 200, 400 + Math.floor(i / 4) * 230, 1.3, on ? C.red : C.faint, i); }
      text('RJD MPs', 1430, 200, { font: F.head, weight: '700', size: 50, align: 'center' });
      for (let i = 0; i < 4; i++) { const on = i < 3 && lt > b + i * 0.15; K.person(1230 + (i % 2) * 400, 400 + Math.floor(i / 2) * 230, 1.3, on ? C.red : C.faint, 20 + i); }
      pop(seg(lt, a + 0.9, a + 1.3), 560, 850, () => text('7 of 8 voted YES', 560, 850, { font: F.marker, size: 64, color: C.red, align: 'center' }));
      pop(seg(lt, b + 0.6, b + 1.0), 1430, 850, () => text('3 of 4 voted YES', 1430, 850, { font: F.marker, size: 64, color: C.red, align: 'center' }));
      hand([[960, 200], [960, 880]], C.ink, 4, 1, 501, 1);
    }); cue(w('seven', 5), 'pop', { gain: 0.5 }); cue(w('three', 5), 'pop', { gain: 0.5 }); }

  { const st = shot('S06', 6, 'DMK folder, BACKED IT stamp', (lt, d, t, st) => {
      K.desk();
      K.calendar(300, 260, 'Nov', 28, { s: 0.75, rot: -0.07, year: '2026' });
      K.folder(1000, 520, 'DMK · TAMIL NADU', { w: 900, h: 560, sub: 'the most dependable partner', color: C.cyan });
      const b = w('backed', 6) - st;
      K.stamp('BACKED THE BILL', 1060, 640, { size: 90, p: seg(lt, b, b + 0.8), rot: -0.1 });
    }, { zoom: 0.06 }); cue(w('backed', 6), 'stamp'); }

  { const st = shot('S07', 7, 'split: PM thank-you card vs alliance arguing scribbles', (lt, d, t, st) => {
      K.desk();
      sheet(520, 470, 760, 700, { seed: 77, color: '#FFF6D6', torn: 'tblr', rot: -0.02 });
      sheet(1400, 470, 760, 700, { seed: 78, color: '#FFE6F3', torn: 'tblr', rot: 0.02 });
      const a = w('thanking', 7) - st, b = w('arguing', 7) - st;
      K.calendar(250, 230, 'Dec', 6, { s: 0.55, rot: -0.08 });
      tagPerson(560, 430, 2.0, C.inkSoft, 3, 'THE PM');
      pop(seg(lt, a, a + 0.5), 560, 760, () => { ctx.fillStyle = C.white; ctx.fillRect(310, 710, 500, 100); ctx.strokeStyle = C.red; ctx.lineWidth = 5; ctx.strokeRect(310, 710, 500, 100); text('THANK YOU, DMK', 560, 762, { font: F.marker, size: 52, color: C.red, align: 'center' }); });
      for (let i = 0; i < 4; i++) K.person(1200 + (i % 2) * 400, 330 + Math.floor(i / 2) * 300, 1.0, C.inkSoft, 40 + i);
      for (let k = 0; k < 6; k++) { const pts = []; for (let j = 0; j <= 14; j++) pts.push([1300 + rnd(k * 9 + j) * 200, 330 + rnd(k * 7 + j + 3) * 300]); hand(pts, C.pink, 5, seg(lt, b + k * 0.1, b + 0.4 + k * 0.1), 700 + k, 2); }
      text('who is still in?', 1400, 790, { font: F.marker, size: 58, color: C.ink, align: 'center', p: seg(lt, b + 0.5, b + 1.0) });
    }, { zoom: 0.05 }); cue(w('arguing', 7), 'marker', { dur: 0.9 }); }

  { const st = shot('S08', 8, "TODAY'S FILE agenda 1-5, ticks as said", (lt, d, t, st) => {
      K.page(0.004, 5);
      const rows = ['1. What happened in the vote', '2. Tamil Nadu: a friendship falls apart', "3. Recorded 'aye', say they pressed 'no'", '4. The Rahul Gandhi factor', '5. What happens next'];
      const at = [w('one', 8), w('two', 9), w('three', 10), w('four', 11), w('five', 11)].map((x) => x - st);
      sheet(960, 480, 1400, 800, { seed: 33, color: C.white, torn: 't', lines: true });
      text("TODAY'S FILE", 330, 150, { font: F.head, weight: '700', size: 66, color: C.red, p: seg(lt, 0, 0.5) });
      rows.forEach((r, i) => { text(r, 340, 270 + i * 128, { font: F.type, size: 52, p: seg(lt, at[i], at[i] + 0.9) }); K.tick(1560, 270 + i * 128, 1, seg(lt, at[i] + 0.9, at[i] + 1.2)); });
      const rg = w('rahul', 11) - st; K.circleMark(690, 654, 400, 62, seg(lt, rg, rg + 0.6), C.pink, 6);
    }, { cam: [960, 480], zoom: 0.05 });
    [w('one', 8), w('two', 9), w('three', 10), w('four', 11), w('five', 11)].forEach((x) => cue(x, 'type', { dur: 0.7 })); }
  S[S.length - 1].sub = true;

  // ══ CHAPTER 1 ══════════════════════════════════════════════════════
  { const st = shot('S12', 12, 'chapter card 1', (lt) => K.chapter(1, 'The vote', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S13', 13, 'three folders land', (lt, d, t, st) => {
      K.desk();
      const L3 = [['132ND AMENDMENT', 520, -0.04, C.pink], ['DELIMITATION (2ND)', 960, 0.03, C.cyan], ['UT LAWS (2ND)', 1400, -0.02, C.yellow]];
      L3.forEach(([lab, x, r, col], i) => { const p = eo(seg(lt, 0.3 + i * 0.25, 0.7 + i * 0.25)); if (p > 0) K.folder(x, lerp(-300, 500, p), lab, { rot: r, color: col }); });
      text('ON THE TABLE', 960, 850, { font: F.head, weight: '700', size: 64, color: C.white, align: 'center', spacing: 8, p: seg(lt, 1.2, 1.8) });
    }); [0, 1, 2].forEach((i) => cue(L(13) + 0.55 + i * 0.25, 'thud', { gain: 0.45 })); }

  { const st = shot('S14', 14, 'every state +50%: four bars grow', (lt, d, t, st) => {
      K.page(0.006, 6);
      head('EVERY STATE: +50% SEATS', 130, 64);
      const f = w('fifty', 14) - st, g = eo(seg(lt, f, f + 1.4));
      [['UTTAR PRADESH', 80, 120], ['MAHARASHTRA', 48, 72], ['TAMIL NADU', 39, 59], ['KERALA', 20, 30]].forEach(([n, a, b], i) => {
        const x = 420 + i * 360, v = lerp(a, b, g), hgt = v * 5.0, col = [C.red, C.pink, C.cyan, C.coral][i];
        ctx.fillStyle = col; ctx.fillRect(x - 70, 840 - hgt, 140, hgt);
        ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x - 70, 840 - hgt, 140, hgt - a * 5.0);
        text(String(Math.round(v)), x, 840 - hgt - 40, { font: F.head, weight: '700', size: 60, align: 'center' });
        text(n, x, 880, { font: F.type, size: 30, align: 'center' });
      });
      hand([[220, 840], [1700, 840]], C.ink, 5, 1, 1401);
    }, { zoom: 0.04 }); cue(w('fifty', 14), 'slide', { dur: 1.2, gain: 0.5 }); }

  { const st = shot('S15', 15, 'FROZEN until 2051 + 1/3 women sticky', (lt, d, t, st) => {
      K.page(-0.006, 7);
      K.pie(640, 480, 300, [80, 48, 42, 40, 39, 29, 28, 26, 25, 21, 20, 145]);
      const f = w('freezes', 15) - st, wq = w('women', 15) - st;
      K.stamp('FROZEN', 1380, 760, { size: 110, sub: 'state shares until 2051', p: seg(lt, f + 0.2, f + 1.0), rot: -0.08, color: C.ink });
      pop(seg(lt, wq, wq + 0.5), 1380, 360, () => K.sticky(1380, 360, "1/3 seats\nfor women\n→ new map", { rot: 0.06, s: 1.25, color: C.yellow }));
    }, { zoom: 0.05 }); cue(w('freezes', 15) + 0.25, 'stamp'); }

  { const st = shot('S16', 16, 'April: 298 v 230, need 352, DEFEATED -54', (lt, d, t, st) => {
      K.page(0.006, 8);
      K.calendar(250, 230, 'April', 17, { s: 0.7, rot: -0.07, year: '2026' });
      K.voteBars(860, 870, 298, 230, 352, seg(lt, 0.2, 2.0), { scale: 1.65, w: 170 });
      const f = w('fifty', 16) - st;
      K.stamp('DEFEATED', 1520, 640, { size: 100, p: seg(lt, f - 0.6, f + 0.2), rot: 0.12 });
      pop(seg(lt, f, f + 0.4), 1520, 400, () => text('−54', 1520, 400, { font: F.marker, size: 170, color: C.pink, align: 'center' }));
    }); cue(w('fifty', 16) - 0.6, 'stamp'); }

  { const st = shot('S17', 17, 'REVISED folder + giant key labelled THE SOUTH', (lt, d, t, st) => {
      K.desk();
      K.folder(560, 500, 'THE DEAL, v2', { w: 640, h: 480, sub: 'revised', color: C.pink, rot: -0.04 });
      const k = w('key', 17) - st;
      K.bigKey(1330, 480, 1.4, seg(lt, 0.8, 1.4));
      text('THE SOUTH', 1330, 760, { font: F.marker, size: 96, color: C.yellow, align: 'center', p: seg(lt, k, k + 0.5) });
    }, { zoom: 0.07 }); cue(w('key', 17) - 0.3, 'pop', { gain: 0.6 }); }

  { const st = shot('S18', 18, 'Tamil Nadu 39 -> 59 dots + DMK YES stamp', (lt, d, t, st) => {
      K.page(-0.004, 9);
      head('TAMIL NADU · LOK SABHA SEATS', 130, 56);
      const f = w('fifty', 18) - st, n = Math.round(lerp(39, 59, eio(seg(lt, f, f + 1.4))));
      K.dotGrid(640, 500, n, { cols: 10, r: 22, gap: 60, color: C.cyan, on: 39, onColor: C.red, p: 1 });
      K.counter(640, 840, 39, 59, seg(lt, f, f + 1.4), { size: 110, color: C.ink, hideAtZero: false, suffix: ' seats' });
      const y = w('yes', 18) - st;
      K.calendar(1440, 360, 'Nov', 28, { s: 0.8, rot: 0.05 });
      K.stamp('DMK: YES', 1440, 700, { size: 90, p: seg(lt, y - 0.1, y + 0.7), rot: -0.08 });
    }); cue(w('fifty', 18), 'slide', { dur: 1.2, gain: 0.5 }); cue(w('yes', 18), 'stamp'); }

  { const st = shot('S19', 19, 'threshold 353 counter with dashed line', (lt, d, t, st) => {
      K.page(0.006, 10);
      head('VOTES NEEDED · 1 DECEMBER', 140, 56);
      const f = w('three', 19) - st;
      K.counter(960, 470, 0, 353, seg(lt, 0.3, f + 1.2), { size: 300, color: C.red });
      ctx.setLineDash([24, 14]); hand([[360, 680], [1560, 680]], C.pink, 8, seg(lt, f + 1.0, f + 1.8), 1901, 0.8); ctx.setLineDash([]);
      text('two-thirds of those present and voting', 960, 760, { font: F.type, size: 42, align: 'center', p: seg(lt, f + 1.4, f + 2.4) });
    }, { zoom: 0.06 }); cue(w('three', 19), 'marker', { dur: 1.2, gain: 0.6 }); }

  { const st = shot('S20', 20, '363 vs 353 line -> +10 sticky', (lt, d, t, st) => {
      K.page(-0.006, 11);
      K.voteBars(820, 870, 363, 166, 353, seg(lt, 0, 1.4), { scale: 1.65, w: 180 });
      const tn = w('ten', 20) - st;
      pop(seg(lt, tn, tn + 0.5), 1520, 330, () => K.sticky(1520, 330, '+10\nto spare', { rot: 0.08, s: 1.15, color: C.yellow }));
    }); cue(w('ten', 20), 'pop', { gain: 0.6 }); }

  { const st = shot('S21', 21, 'clipping: division records released', (lt, d, t, st) => {
      K.desk();
      for (let i = 0; i < 4; i++) sheet(1440 + i * 10, 520 - i * 12, 520, 640, { seed: 90 + i, color: C.white, torn: '', rot: 0.05 - i * 0.03 });
      text('DIVISION LIST', 1460, 260, { font: F.head, weight: '700', size: 46, align: 'center' });
      for (let i = 0; i < 9; i++) { ctx.fillStyle = 'rgba(40,36,30,0.3)'; ctx.fillRect(1260, 330 + i * 52, 280, 12); text(i % 3 === 0 ? 'AYE' : 'NO', 1620, 336 + i * 52, { font: F.head, weight: '700', size: 32, color: i % 3 === 0 ? C.red : C.pink, align: 'center' }); }
      const y = lerp(-400, 470, eo(seg(lt, 0, 0.6)));
      K.clipping(620, y, 900, 'Lok Sabha voting records released', { rot: -0.03, date: 'New Delhi · 2 December 2026', size: 76, lines: 5 });
    }, { zoom: 0.05 }); cue(st + 0.5, 'thud', { gain: 0.5 }); }

  { const st = shot('S22', 22, 'who crossed: NCP(SP) 7, RJD 3, TMC 1, AAP 1, independents', (lt, d, t, st) => {
      K.page(0.004, 12);
      head('RECORDED YES FROM OUTSIDE THE GOVERNMENT CAMP', 130, 46);
      const groups = [['NCP(SP)', 7, w('seven', 22)], ['RJD', 3, w('three', 22)], ['TMC', 1, w('trinamool', 22)], ['AAP', 1, w('aap', 22)], ['INDEPENDENTS', 5, w('several', 22)]];
      groups.forEach(([lab, n, at], gi) => {
        const x = 260 + gi * 350, p = seg(lt, at - st, at - st + 0.6);
        if (p <= 0) return;
        for (let i = 0; i < n; i++) K.person(x - 100 + (i % 3) * 100, 380 + Math.floor(i / 3) * 150, 0.9, gi === 4 ? C.cyan : C.red, gi * 10 + i);
        pop(p, x, 760, () => { ctx.fillStyle = C.white; const tw = measure(lab, F.head, 40, '700') + 36; ctx.fillRect(x - tw / 2, 730, tw, 60); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x - tw / 2, 730, tw, 60); text(lab, x, 762, { font: F.head, weight: '700', size: 40, align: 'center' }); });
        text(gi === 4 ? 'several' : String(n), x, 850, { font: F.marker, size: 56, color: C.red, align: 'center', p });
      });
    }, { zoom: 0.04 }); }

  { const st = shot('S23', 23, 'job description card: 1. vote together', (lt, d, t, st) => {
      K.desk();
      K.card(960, 420, 1300, 300, 'OPPOSITION ALLIANCE · JOB DESCRIPTION', ['1. Vote together.'], { rot: -0.02, p: seg(lt, 0.2, 1.2), size: 96 });
      const tg = w('together', 23) - st;
      K.underline(330, 1300, 410, seg(lt, tg, tg + 0.5), C.pink, 10);
      text("(that's the whole list)", 960, 680, { font: F.marker, size: 52, color: C.red, align: 'center', p: seg(lt, tg + 0.6, tg + 1.2) });
    }, { zoom: 0.06 }); cue(w('together', 23), 'marker', { dur: 0.5 }); }

  { const st = shot('S24', 24, 'April tick, December cross', (lt, d, t, st) => {
      K.page(-0.006, 13);
      K.calendar(620, 420, 'April', 17, { s: 1.2, rot: -0.05, year: '2026' });
      K.calendar(1300, 420, 'Dec', 1, { s: 1.2, rot: 0.05, year: '2026' });
      const a = w('april', 24) - st, b = w('december', 24) - st;
      K.tick(620, 760, 2.0, seg(lt, a + 0.3, a + 0.8), C.red);
      text('held together', 620, 880, { font: F.marker, size: 48, color: C.red, align: 'center', p: seg(lt, a + 0.6, a + 1.0) });
      K.cross(1300, 760, 1.3, seg(lt, b + 0.6, b + 1.2), C.pink);
      text("didn't", 1300, 880, { font: F.marker, size: 48, color: C.pink, align: 'center', p: seg(lt, b + 1.0, b + 1.4) });
    }); cue(w('april', 24) + 0.3, 'marker', { dur: 0.4 }); cue(w('december', 24) + 0.6, 'marker', { dur: 0.5 }); }

  { const st = shot('S25', 25, 'joke: formed 2023 to take on majority -> MAJORITY SUPPLIED', (lt, d, t, st) => {
      K.page(0.004, 14);
      K.calendar(380, 300, 'July', 18, { s: 0.8, rot: -0.06, year: '2023' });
      text('alliance formed', 380, 520, { font: F.type, size: 40, align: 'center', p: seg(lt, 0.3, 1.0) });
      K.arrow(560, 360, 1000, 360, seg(lt, 0.9, 1.6), C.red, 8, -0.15);
      K.card(1330, 380, 640, 300, 'MISSION', ['Take on the', "government's majority"], { rot: 0.02, p: seg(lt, 0.9, 2.2), size: 44 });
      const s2 = w('supply', 25) - st;
      K.stamp('MAJORITY SUPPLIED', 1100, 740, { size: 84, p: seg(lt, s2, s2 + 0.8), rot: -0.06 });
    }, { zoom: 0.06 }); cue(w('supply', 25), 'stamp'); }

  { const st = shot('S26', 26, 'government folder with ATTEMPT #2 + borrowed votes', (lt, d, t, st) => {
      K.desk();
      K.folder(760, 480, 'GOVERNMENT · FLAGSHIP BILL', { w: 900, h: 540, sub: 'needed its rivals', color: C.red, rot: -0.03 });
      const s2 = w('second', 26) - st;
      pop(seg(lt, s2, s2 + 0.5), 1450, 300, () => K.sticky(1450, 300, 'ATTEMPT\n#2', { rot: 0.1, s: 1.0, color: C.yellow }));
      for (let i = 0; i < 5; i++) { const p = seg(lt, 0.8 + i * 0.15, 1.4 + i * 0.15); if (p > 0) K.person(lerp(2000, 1360 + i * 80, eo(p)), 700, 0.9, C.pink, 80 + i); }
      text('borrowed votes', 1520, 860, { font: F.marker, size: 50, color: C.white, align: 'center', p: seg(lt, 1.6, 2.2) });
    }, { zoom: 0.05 }); cue(w('second', 26), 'pop', { gain: 0.5 }); }

  // ══ CHAPTER 2 ══════════════════════════════════════════════════════
  { const st = shot('S27', 27, 'chapter card 2', (lt) => K.chapter(2, 'From brother to traitor', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S28', 28, 'timeline: two decades of partnership, gap 2013-16', (lt, d, t, st) => {
      K.page(0.004, 15);
      tagPerson(360, 330, 2.4, C.cyan, 1, 'DMK', 44); tagPerson(1560, 330, 2.4, C.coral, 2, 'CONGRESS', 44);
      const p = seg(lt, 0.4, 3.2), x0 = 220, x1 = 1700, yy = 640;
      hand([[x0, yy], [lerp(x0, x1, 0.45), yy]], C.red, 16, clamp(p / 0.45), 2801, 1);
      if (p > 0.55) hand([[lerp(x0, x1, 0.6), yy], [x1, yy]], C.red, 16, seg(p, 0.55, 1), 2802, 1);
      ['2004', '2009', '2013', '2016', '2019', '2024'].forEach((yr, i) => { const fx = [0.02, 0.25, 0.45, 0.6, 0.78, 0.97][i]; text(yr, lerp(x0, x1, fx), yy + 60, { font: F.head, weight: '700', size: 44, align: 'center', p: seg(p, fx - 0.1, fx - 0.01) }); });
      text('break', lerp(x0, x1, 0.525), yy - 50, { font: F.marker, size: 48, color: C.pink, align: 'center', p: seg(p, 0.45, 0.55) });
      text('ABOUT TWENTY YEARS AS PARTNERS', 960, 830, { font: F.head, weight: '700', size: 56, color: C.ink, align: 'center', p: seg(lt, 2.8, 3.6) });
    }, { zoom: 0.04 }); cue(st + 0.4, 'marker', { dur: 2.6, gain: 0.6 }); }

  { const st = shot('S29', 29, 'TN dots 38/39 (2019) then 39/39 (2024)', (lt, d, t, st) => {
      K.page(-0.006, 16);
      const a = w('thirty', 29) - st, b = wk('thirty', 29, 2) - st - 0.4;
      text('2019', 560, 200, { font: F.head, weight: '700', size: 70, align: 'center' });
      K.dotGrid(560, 470, 39, { cols: 8, r: 20, gap: 56, color: C.faint, on: Math.round(38 * eo(seg(lt, a, a + 1.2))), onColor: C.red });
      text('38 of 39', 560, 780, { font: F.marker, size: 70, color: C.red, align: 'center', p: seg(lt, a + 1.0, a + 1.4) });
      text('2024', 1360, 200, { font: F.head, weight: '700', size: 70, align: 'center', p: seg(lt, b - 0.5, b) });
      if (lt > b - 0.5) K.dotGrid(1360, 470, 39, { cols: 8, r: 20, gap: 56, color: C.faint, on: Math.round(39 * eo(seg(lt, b, b + 1.2))), onColor: C.pink });
      text('39 of 39', 1360, 780, { font: F.marker, size: 70, color: C.pink, align: 'center', p: seg(lt, b + 1.0, b + 1.4) });
      note('Tamil Nadu Lok Sabha seats won by the DMK-led alliance', 960, 880, { size: 32 });
    }); cue(w('thirty', 29), 'pop', { gain: 0.4 }); cue(wk('thirty', 29, 2) - 0.4, 'pop', { gain: 0.4 }); }

  { const st = shot('S30', 30, 'clipping: TVK forms government', (lt, d, t, st) => {
      K.desk();
      const y = lerp(-400, 460, eo(seg(lt, 0.2, 0.8)));
      K.clipping(860, y, 1200, 'TVK forms government in Tamil Nadu', { rot: 0.02, date: 'Chennai · 2026', size: 96, lines: 4 });
      const v = w('tvk', 30) - st;
      pop(seg(lt, v, v + 0.5), 1580, 760, () => K.sticky(1580, 760, "actor Vijay's\nparty", { rot: -0.08, s: 0.95, color: C.yellow }));
    }, { zoom: 0.05 }); cue(L(30) + 0.6, 'thud', { gain: 0.5 }); }

  { const st = shot('S31', 31, 'Congress walks from DMK to TVK side, two minister chairs', (lt, d, t, st) => {
      K.page(0.004, 17);
      tagPerson(320, 400, 2.4, C.cyan, 1, 'DMK', 44);
      const m = w('may', 31) - st, x = lerp(640, 1000, eio(seg(lt, m, m + 2.0)));
      tagPerson(x, 400, 2.2, C.coral, 2, 'CONGRESS · 5 MLAs', 38);
      K.bigChair(1420, 620, 0.5, '', C.red); K.bigChair(1640, 620, 0.5, '', C.pink);
      text('TVK GOVERNMENT', 1530, 280, { font: F.head, weight: '700', size: 50, align: 'center' });
      const tw = w('two', 31) - st;
      text('2 MINISTERS', 1530, 840, { font: F.marker, size: 64, color: C.red, align: 'center', p: seg(lt, tw, tw + 0.5) });
      text('MAY 2026', 320, 800, { font: F.head, weight: '700', size: 56, color: C.red, align: 'center', p: seg(lt, m, m + 0.4) });
      K.arrow(620, 680, 980, 680, seg(lt, m + 0.4, m + 1.4), C.pink, 7, 0.1);
    }); cue(w('may', 31), 'slide', { dur: 1.6, gain: 0.5 }); }

  { const st = shot('S32', 32, 'a room split by a line, old friends on different sides', (lt, d, t, st) => {
      K.page(-0.004, 18);
      hand([[260, 200], [1660, 200], [1660, 860], [260, 860], [260, 200]], C.ink, 6, seg(lt, 0, 0.8), 3201, 1);
      ctx.setLineDash([22, 14]); hand([[960, 200], [960, 860]], C.pink, 7, seg(lt, 0.6, 1.4), 3202, 1); ctx.setLineDash([]);
      tagPerson(560, 470, 2.6, C.cyan, 1, 'DMK', 46); tagPerson(1360, 470, 2.6, C.coral, 2, 'CONGRESS', 46);
      text('THE DELIMITATION BILL', 960, 140, { font: F.head, weight: '700', size: 52, align: 'center', p: seg(lt, 0.8, 1.5), color: C.ink });
      const r = w('room', 32) - st;
      text('old friends, different sides', 960, 800, { font: F.marker, size: 48, color: C.red, align: 'center', p: seg(lt, r - 1.5, r - 0.6) });
    }, { zoom: 0.06 }); cue(st + 0.6, 'marker', { dur: 0.8 }); }

  { const st = shot('S33', 33, 'the fear: TN dots shrink under population formula (illustrative)', (lt, d, t, st) => {
      K.page(0.006, 19);
      head("THE DMK'S FEAR", 140, 64);
      note('(illustration: a population-based redistribution)', 960, 210, { size: 30 });
      const p = w('population', 33) - st, n = Math.round(lerp(39, 32, eio(seg(lt, p, p + 1.8))));
      K.dotGrid(760, 540, n, { cols: 8, r: 22, gap: 60, color: C.cyan, on: 0 });
      K.counter(1420, 520, 39, 32, seg(lt, p, p + 1.8), { size: 200, color: C.pink, hideAtZero: false });
      text('TAMIL NADU SEATS?', 1420, 680, { font: F.type, size: 40, align: 'center' });
    }); cue(w('population', 33), 'slide', { dur: 1.6, gain: 0.5 }); }

  { const st = shot('S34', 34, '-6 to -8 vs +20', (lt, d, t, st) => {
      K.page(-0.006, 20);
      const a = w('six', 34) - st, b = w('twenty', 34) - st;
      text('WITHOUT THE BILL', 560, 250, { font: F.head, weight: '700', size: 52, align: 'center' });
      pop(seg(lt, a, a + 0.5), 560, 500, () => text('−6 to −8', 560, 500, { font: F.marker, size: 150, color: C.pink, align: 'center' }));
      note("Stalin's estimate", 560, 650, { size: 34 });
      text('WITH THE BILL', 1360, 250, { font: F.head, weight: '700', size: 52, align: 'center' });
      pop(seg(lt, b, b + 0.5), 1360, 500, () => text('+20', 1360, 500, { font: F.marker, size: 220, color: C.red, align: 'center' }));
      note('39 → 59 seats', 1360, 650, { size: 34 });
      hand([[960, 220], [960, 760]], C.ink, 4, 1, 3401, 1);
    }); cue(w('six', 34), 'pop', { gain: 0.5 }); cue(w('twenty', 34), 'pop', { gain: 0.6 }); }

  { const st = shot('S35', 35, "Stalin quote card + WHAT'S THE ALTERNATIVE? sticky", (lt, d, t, st) => {
      K.desk();
      K.card(700, 440, 1000, 440, 'DMK CHIEF M.K. STALIN · 29 NOV', ['"For us, Tamil Nadu', ' comes first."'], { rot: -0.02, p: seg(lt, 0.2, 2.0), size: 64 });
      text('as reported by Deccan Herald', 1180, 700, { font: F.type, size: 26, color: C.faint, align: 'right' });
      const al = w('alternative', 35) - st;
      pop(seg(lt, al - 0.3, al + 0.3), 1480, 420, () => K.sticky(1480, 420, "WHAT'S THE\nALTERNATIVE?", { rot: 0.08, s: 1.15, color: C.yellow }));
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 1.6 }); cue(w('alternative', 35) - 0.3, 'pop', { gain: 0.6 }); }

  { const st = shot('S36', 36, 'folder ALTERNATIVE PLAN flips open: empty', (lt, d, t, st) => {
      K.desk();
      const o = eio(seg(lt, 0.8, 1.8));
      sheet(960, 480, 1000, 600, { seed: 66, color: '#FBF8FF', torn: '', rot: 0 });
      text('(empty)', 960, 500, { font: F.marker, size: 110, color: C.grey, align: 'center', p: seg(lt, 1.6, 2.2) });
      ctx.save(); ctx.translate(960, 480); ctx.transform(1, 0, 0, lerp(1, 0.08, o), 0, lerp(0, -300, o)); K.folder(0, 0, 'ALTERNATIVE PLAN', { w: 1000, h: 600, color: C.pink }); ctx.restore();
      text('according to Deccan Herald', 960, 870, { font: F.type, size: 32, color: C.white, align: 'center', p: seg(lt, 2.2, 2.8) });
    }, { zoom: 0.05 }); cue(st + 0.8, 'slide', { dur: 1.0, gain: 0.5 }); }

  { const st = shot('S37', 37, 'Rahul Gandhi quote card: difficult thing now', (lt, d, t, st) => {
      K.desk();
      K.card(900, 450, 1300, 460, 'RAHUL GANDHI · CONGRESS · 3 DEC', ['"Patching up with DMK', ' is a difficult thing now."'], { rot: 0.02, p: seg(lt, 0.2, 2.4), size: 64, seed: 12 });
      text('as reported by Outlook', 1500, 740, { font: F.type, size: 26, color: C.faint, align: 'right' });
      const h = w('hurt', 37) - st;
      pop(seg(lt, h, h + 0.4), 1630, 250, () => K.sticky(1630, 250, '"very\nhurt"', { rot: 0.1, s: 0.75, color: C.pink }));
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 2.0 }); }

  { const st = shot('S38', 38, 'Stalin post card: sad and shameful', (lt, d, t, st) => {
      K.desk();
      K.post(960, 470, 1300, 'M.K. Stalin', '"It is sad and shameful that\nRahul Gandhi ... is targeting us"', { p: seg(lt, 0.2, 2.6), size: 54, date: 'posted on X · 3 December 2026', rot: -0.015 });
            text('as reported by Outlook, Daily Jagran', 1600, 800, { font: F.type, size: 26, color: C.faint, align: 'right' });
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 2.2 }); }

  { const st = shot('S39', 39, 'Madurai: calendar Dec 6 + clipping PM thanks DMK', (lt, d, t, st) => {
      K.desk();
      K.calendar(280, 300, 'Dec', 6, { s: 0.9, rot: -0.07, year: '2026' });
      text('MADURAI', 280, 560, { font: F.marker, size: 70, color: C.yellow, align: 'center', p: seg(lt, 0.4, 1.0) });
      const y = lerp(-400, 480, eo(seg(lt, 0.3, 0.9)));
      K.clipping(1130, y, 1100, 'PM Modi thanks DMK for backing the bills', { rot: 0.02, date: 'Madurai · 6 December 2026', size: 82, lines: 4 });
    }, { zoom: 0.05 }); cue(L(39) + 0.8, 'thud', { gain: 0.5 }); }

  { const st = shot('S40', 40, 'PM quote card', (lt, d, t, st) => {
      K.desk();
      K.card(960, 450, 1360, 520, 'PRIME MINISTER NARENDRA MODI · MADURAI', ['Long-standing differences with the DMK,', 'but: "I especially appreciate', ' their decision."'], { rot: -0.015, p: seg(lt, 0.2, 3.0), size: 54 });
      text('as reported by ANI, Public TV, Bombay Samachar', 1620, 770, { font: F.type, size: 26, color: C.faint, align: 'right' });
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 2.6 }); }

  { const st = shot('S41', 41, "DMK folder gets TRAITOR stamp per the PM's account", (lt, d, t, st) => {
      K.page(0.004, 21);
      K.folder(700, 500, 'DMK', { w: 760, h: 520, color: C.cyan, sub: 'backed the bill' });
      const tr = w('traitor', 41) - st;
      K.stamp('"TRAITOR"', 740, 600, { size: 110, p: seg(lt, tr - 0.1, tr + 0.7), rot: -0.12 });
      K.card(1450, 400, 560, 300, "THE PM'S CHARGE", ['Congress is calling', 'the DMK this'], { rot: 0.04, p: seg(lt, 0.3, 1.6), size: 40 });
      K.arrow(1300, 560, 1060, 620, seg(lt, tr + 0.4, tr + 0.9), C.red, 7, 0.2);
    }, { zoom: 0.06 }); cue(w('traitor', 41) - 0.05, 'stamp'); }

  { const st = shot('S42', 42, 'joke: 2026 politics bingo card, square circled', (lt, d, t, st) => {
      K.desk();
      const b = w('bingo', 42) - st, df = w('defending', 42) - st;
      K.bingo(800, 490, ['Old allies\nsplit', 'Records\ndisputed', 'Rally\npostponed', 'Leader\nquestioned', 'PM defends\nDMK', 'Walkout', '"Historic"', 'Select\ncommittee?', 'Cross-\nvoting'], { mark: 4, markP: seg(lt, df + 0.3, df + 1.0), size: 230, title: '2026 BINGO' });
      pop(seg(lt, b, b + 0.5), 1550, 400, () => K.sticky(1550, 400, 'nobody\nhad this\none', { rot: 0.08, s: 1.0, color: C.yellow }));
    }, { cam: [960, 500], zoom: 0.07 }); cue(w('defending', 42) + 0.3, 'marker', { dur: 0.7 }); cue(w('bingo', 42), 'pop', { gain: 0.6 }); }

  // ══ CHAPTER 3 ══════════════════════════════════════════════════════
  { const st = shot('S43', 43, 'chapter card 3', (lt) => K.chapter(3, 'Aye, or no?', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S44', 44, 'stack of division records + calendar Dec 2', (lt, d, t, st) => {
      K.desk();
      K.calendar(300, 300, 'Dec', 2, { s: 0.85, rot: -0.06, year: '2026' });
      for (let i = 0; i < 6; i++) { const p = eo(seg(lt, 0.2 + i * 0.15, 0.6 + i * 0.15)); if (p > 0) sheet(1100 + i * 6, lerp(-500, 500 - i * 14, p), 900, 600, { seed: 140 + i, color: C.white, torn: '', rot: (rnd(i) - 0.5) * 0.08 }); }
      text('LOK SABHA DIVISION RECORDS', 1130, 300, { font: F.head, weight: '700', size: 50, align: 'center', p: seg(lt, 1.2, 1.8) });
      const sg = w('stranger', 44) - st;
      text('...stranger', 1130, 520, { font: F.marker, size: 110, color: C.red, align: 'center', rot: -0.04, p: seg(lt, sg, sg + 0.5) });
    }, { zoom: 0.05 }); [0, 1, 2].forEach((i) => cue(L(44) + 0.4 + i * 0.3, 'paper', { gain: 0.6 })); }

  { const st = shot('S45', 45, 'nine figures recorded AYE', (lt, d, t, st) => {
      K.page(0.004, 22);
      const n = w('nine', 45) - st;
      for (let i = 0; i < 9; i++) { const p = seg(lt, n + i * 0.12, n + 0.3 + i * 0.12); pop(p, 360 + i * 150, 480, () => K.person(360 + i * 150, 480, 1.25, C.red, i)); }
      pop(seg(lt, n, n + 0.4), 960, 230, () => text('9 OPPOSITION & INDEPENDENT MPs', 960, 230, { font: F.head, weight: '700', size: 60, align: 'center' }));
      K.stamp('RECORDED: AYE', 960, 760, { size: 90, p: seg(lt, n + 1.4, n + 2.2), rot: -0.05, color: C.red });
    }); cue(w('nine', 45) + 1.45, 'stamp'); }

  { const st = shot('S46', 46, 'console: record says AYE, MPs say they pressed NO', (lt, d, t, st) => {
      K.desk();
      K.voteConsole(700, 480, 1.15, { lit: 'AYE', litP: seg(lt, 0.2, 0.6), title: 'THE RECORD' });
      const no = w('no', 46) - st;
      pop(seg(lt, no - 0.3, no + 0.2), 1480, 450, () => K.sticky(1480, 450, '"WE\nPRESSED\nNO"', { rot: 0.07, s: 1.2, color: C.pink }));
      text('say some of the MPs', 1480, 760, { font: F.type, size: 38, color: C.white, align: 'center', p: seg(lt, no, no + 0.6) });
    }, { zoom: 0.06 }); cue(st + 0.25, 'pop', { gain: 0.5 }); }

  { const st = shot('S47', 47, 'Misa Bharti: photographed voting slip vs record', (lt, d, t, st) => {
      K.page(-0.004, 23);
      ctx.save(); ctx.translate(640, 470); ctx.rotate(-0.04);
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-330 + 12, -280 + 16, 660, 560);
      ctx.fillStyle = C.white; ctx.fillRect(-330, -280, 660, 560); ctx.fillStyle = '#2A1240'; ctx.fillRect(-300, -250, 600, 440);
      ctx.fillStyle = '#FFB3D9'; ctx.fillRect(-200, -190, 400, 320);
      text('VOTING SLIP', 0, -140, { font: F.head, weight: '700', size: 40, align: 'center' });
      text('NO', 0, -10, { font: F.marker, size: 130, color: C.ink, align: 'center', p: seg(lt, 0.4, 0.8) });
      text('posted as proof', 0, 230, { font: F.marker, size: 44, color: C.red, align: 'center', p: seg(lt, 0.8, 1.4) });
      ctx.restore();
      K.card(1380, 400, 640, 360, 'MISA BHARTI · RJD MP', ['Says she pressed No', 'and the machine', 'recorded Aye.'], { rot: 0.03, p: seg(lt, 1.0, 3.2), size: 42 });
      K.stamp('RECORD: AYE', 1380, 730, { size: 70, p: seg(lt, d - 1.6, d - 0.9), rot: -0.08, color: C.red });
      text('as reported by South First, Deccan Herald', 1720, 880, { font: F.type, size: 24, color: C.inkSoft, align: 'right' });
    }, { zoom: 0.05 }); cue(Le(47) - 1.3, 'stamp', { gain: 0.7 }); }

  { const st = shot('S48', 48, 'Pappu Yadav: complaint envelope to the Speaker', (lt, d, t, st) => {
      K.desk();
      const y = lerp(1300, 500, eo(seg(lt, 0.2, 0.9)));
      ctx.save(); ctx.translate(760, y); ctx.rotate(-0.05);
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-420 + 12, -260 + 16, 840, 520);
      ctx.fillStyle = '#FFF6D6'; ctx.fillRect(-420, -260, 840, 520); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.strokeRect(-420, -260, 840, 520);
      ctx.beginPath(); ctx.moveTo(-420, -260); ctx.lineTo(0, 40); ctx.lineTo(420, -260); ctx.stroke();
      text('TO: THE SPEAKER', 0, 130, { font: F.head, weight: '700', size: 60, align: 'center' });
      text('COMPLAINT', 0, 200, { font: F.marker, size: 52, color: C.red, align: 'center' });
      ctx.restore();
      K.card(1520, 330, 560, 280, 'PAPPU YADAV · INDEPENDENT', ['Denies backing', 'the bill.'], { rot: 0.05, p: seg(lt, 0.8, 2.4), size: 44 });
    }, { zoom: 0.05 }); cue(st + 0.6, 'slide', { dur: 0.6, gain: 0.5 }); }

  { const st = shot('S49', 49, 'THE RECORD SAYS vs THE MEMBERS SAY', (lt, d, t, st) => {
      K.page(0.004, 24);
      K.card(520, 470, 640, 420, 'THE RECORD SAYS', [], { rot: -0.03, p: 1 });
      text('AYE', 520, 500, { font: F.head, weight: '700', size: 170, color: C.red, align: 'center', rot: -0.03, p: seg(lt, 0.4, 0.9) });
      const o = w('another', 49) - st;
      if (lt > o - 1.6) { K.card(1400, 470, 640, 420, 'THE MEMBERS SAY', [], { rot: 0.03, p: 1, seed: 14 }); text('NO', 1400, 500, { font: F.head, weight: '700', size: 170, color: C.pink, align: 'center', rot: 0.03, p: seg(lt, o - 1.2, o - 0.6) }); }
      pop(seg(lt, o, o + 0.4), 960, 480, () => text('≠', 960, 480, { font: F.head, weight: '700', size: 260, color: C.ink, align: 'center' }));
    }, { zoom: 0.06 }); cue(w('another', 49), 'pop', { gain: 0.6 }); }

  { const st = shot('S50', 50, 'Engineer Rashid: card + CUSTODY PAROLE stamp', (lt, d, t, st) => {
      K.desk();
      K.card(800, 440, 1100, 380, 'ENGINEER RASHID · INDEPENDENT MP, BARAMULLA', ['In jail since 2019.', 'Attended Parliament', 'on custody parole.'], { rot: -0.02, p: seg(lt, 0.3, 3.4), size: 54 });
      K.stamp('CUSTODY PAROLE', 1520, 720, { size: 64, rot: 0.12, color: C.pink, p: seg(lt, 2.6, 3.4) });
    }, { zoom: 0.05 }); cue(st + 0.3, 'type', { dur: 2.4 }); cue(st + 2.65, 'stamp', { gain: 0.6 }); }

  { const st = shot('S51', 51, 'speech AGAINST vs record AYE via correction slip', (lt, d, t, st) => {
      K.page(-0.004, 25);
      ctx.save(); ctx.translate(560, 420); ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.beginPath(); ctx.ellipse(10, 14, 360, 200, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = C.white; ctx.beginPath(); ctx.ellipse(0, 0, 360, 200, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(-80, 170); ctx.lineTo(-180, 290); ctx.lineTo(20, 190); ctx.fill(); ctx.restore();
      text('IN THE DEBATE:', 560, 360, { font: F.type, size: 40, align: 'center' });
      text('AGAINST', 560, 450, { font: F.head, weight: '700', size: 100, color: C.pink, align: 'center', p: seg(lt, 0.4, 0.9) });
      const c = w('correction', 51) - st;
      const y = lerp(1300, 470, eo(seg(lt, c - 0.6, c + 0.2)));
      sheet(1380, y, 560, 380, { seed: 151, color: '#FFF6D6', torn: 't', rot: 0.05 });
      text('CORRECTION SLIP', 1380, y - 110, { font: F.head, weight: '700', size: 46, align: 'center', rot: 0.05 });
      text('AYE', 1380, y + 40, { font: F.marker, size: 150, color: C.red, align: 'center', rot: 0.05 });
      text('per Lok Sabha records (PTI, Onmanorama)', 1380, 880, { font: F.type, size: 28, color: C.inkSoft, align: 'center', p: seg(lt, c + 0.4, c + 1.0) });
    }, { zoom: 0.05 }); cue(w('correction', 51) - 0.4, 'slide', { dur: 0.6, gain: 0.5 }); }

  { const st = shot('S52', 52, 'party sticky: he voted against', (lt, d, t, st) => {
      K.page(0.004, 26);
      pop(seg(lt, 0.2, 0.6), 760, 470, () => K.sticky(760, 470, 'HIS PARTY:\n"he voted\nagainst"', { rot: -0.05, s: 1.4, color: C.cyan }));
      text('the record:', 1400, 380, { font: F.type, size: 48, align: 'center', p: seg(lt, 0.9, 1.4) });
      text('AYE', 1400, 520, { font: F.marker, size: 160, color: C.red, align: 'center', p: seg(lt, 1.3, 1.6) });
    }, { zoom: 0.07 }); cue(st + 0.25, 'pop', { gain: 0.5 }); }

  { const st = shot('S53', 53, 'Omar Abdullah: Srinagar card, principles', (lt, d, t, st) => {
      K.desk();
      K.calendar(260, 260, 'Dec', 5, { s: 0.7, rot: -0.07, year: '2026' });
      text('SRINAGAR', 260, 480, { font: F.marker, size: 56, color: C.yellow, align: 'center', p: seg(lt, 0.3, 0.8) });
      K.card(1080, 450, 1180, 480, 'J&K CHIEF MINISTER OMAR ABDULLAH', ['Said Rashid had', 'compromised his principles', 'and helped the BJP.'], { rot: 0.015, p: seg(lt, 0.4, 3.6), size: 56 });
      const pr = w('principles', 53) - st;
      K.underline(530, 1300, 500, seg(lt, pr, pr + 0.5), C.pink, 8);
      text('as reported by The Tribune, ETV Bharat', 1660, 760, { font: F.type, size: 26, color: C.faint, align: 'right' });
    }, { zoom: 0.05 }); cue(st + 0.4, 'type', { dur: 2.6 }); }

  { const st = shot('S54', 54, 'ABSTAIN lit + Omar quote on Owaisi', (lt, d, t, st) => {
      K.desk();
      const ab = w('abstained', 54) - st;
      K.voteConsole(560, 470, 0.95, { lit: 'ABSTAIN', litP: seg(lt, ab, ab + 0.4), title: 'ASADUDDIN OWAISI' });
      K.card(1400, 450, 760, 360, 'OMAR ABDULLAH', ['"His abstention', ' benefited BJP."'], { rot: 0.03, p: seg(lt, ab + 0.8, ab + 2.8), size: 58 });
      text('as reported by The Tribune', 1760, 680, { font: F.type, size: 26, color: C.faint, align: 'right' });
    }, { zoom: 0.05 }); cue(w('abstained', 54), 'pop', { gain: 0.5 }); }

  { const st = shot('S55', 55, 'Owaisi label: NOT IN THE ALLIANCE', (lt, d, t, st) => {
      K.page(-0.006, 27);
      tagPerson(560, 420, 3.4, C.inkSoft, 7, 'AIMIM', 48);
      const m = w('member', 55) - st;
      pop(seg(lt, m - 0.2, m + 0.3), 1280, 430, () => { ctx.save(); ctx.translate(1280, 430); ctx.rotate(-0.06); ctx.fillStyle = C.ink; ctx.fillRect(-360, -70, 720, 140); text('NOT IN THE ALLIANCE', 0, 4, { font: F.head, weight: '700', size: 60, color: C.white, align: 'center', spacing: 4 }); ctx.restore(); });
      text('(his own description)', 1280, 580, { font: F.type, size: 38, align: 'center', p: seg(lt, m + 0.4, m + 1.0) });
    }, { zoom: 0.06 }); cue(w('member', 55) - 0.2, 'pop', { gain: 0.5 }); }

  { const st = shot('S56', 56, 'joke: label matches -> tick, MATCHES THE LABEL stamp', (lt, d, t, st) => {
      K.page(0.006, 28);
      ctx.save(); ctx.translate(820, 430); ctx.rotate(-0.06); ctx.fillStyle = C.ink; ctx.fillRect(-400, -80, 800, 160); text('NOT IN THE ALLIANCE', 0, 4, { font: F.head, weight: '700', size: 68, color: C.white, align: 'center', spacing: 4 }); ctx.restore();
      const lb = w('label', 56) - st;
      K.tick(1380, 420, 2.4, seg(lt, lb - 0.2, lb + 0.3));
      K.stamp('MATCHES THE LABEL', 1050, 740, { size: 76, p: seg(lt, lb + 0.3, lb + 1.1), rot: 0.06 });
    }, { zoom: 0.07 }); cue(w('label', 56) - 0.15, 'marker', { dur: 0.4 }); cue(w('label', 56) + 0.35, 'stamp'); }

  { const st = shot('S57', 57, 'round table: RJD and NCP(SP) chairs slide out, KEPT OUT', (lt, d, t, st) => {
      K.desk();
      const k = w('kept', 57) - st, o = seg(lt, k - 0.3, k + 1.2);
      K.roundTable(960, 550, 430, 170, [{ tag: 'INC' }, { tag: 'NCP(SP)', out: o * 0.3, color: C.pink }, { tag: 'RJD', out: o * 0.2, color: C.pink }, { tag: 'TMC' }, { tag: 'SP' }, { tag: 'AAP' }, { tag: 'JMM' }, { tag: 'SS(UBT)' }], { label: lt < k + 0.9 ? 'STRATEGY TALKS' : '' });
      K.stamp('KEPT OUT', 960, 560, { size: 110, p: seg(lt, k + 1.0, k + 1.8), rot: -0.08, color: C.yellow });
      text("per TMC's Derek O'Brien, 6 Dec", 380, 150, { font: F.type, size: 32, color: C.white, align: 'center', p: seg(lt, 0.6, 1.4) });
    }, { cam: [960, 500], zoom: 0.05 }); cue(w('kept', 57) - 0.2, 'slide', { dur: 1.2, gain: 0.5 }); cue(w('kept', 57) + 1.05, 'stamp'); }

  { const st = shot('S58', 58, 'CONDEMNED + DISQUALIFY? stamps on folders', (lt, d, t, st) => {
      K.desk();
      K.folder(540, 480, 'RJD MPs WHO CROSSED OVER', { w: 720, h: 460, color: C.cyan, rot: -0.04 });
      K.stamp('CONDEMNED', 540, 560, { size: 80, p: seg(lt, 0.6, 1.4), rot: -0.1, sub: 'by Mamata Banerjee', color: C.ink });
      const dq = w('disqualification', 58) - st;
      K.folder(1380, 480, 'OWN MPs WHO VOTED YES', { w: 720, h: 460, color: C.yellow, rot: 0.04 });
      K.stamp('DISQUALIFY?', 1380, 560, { size: 80, p: seg(lt, dq, dq + 0.8), rot: 0.08, sub: 'TMC and AAP petitions', color: C.ink });
    }, { zoom: 0.05 }); cue(st + 0.65, 'stamp'); cue(w('disqualification', 58) + 0.05, 'stamp'); }

  { const st = shot('S59', 59, 'Bhopal rally poster, POSTPONED', (lt, d, t, st) => {
      K.page(0.004, 29);
      sheet(800, 470, 900, 700, { seed: 171, color: C.yellow, torn: '', rot: -0.03 });
      text('JOINT OPPOSITION RALLY', 800, 240, { font: F.head, weight: '700', size: 64, align: 'center', rot: -0.03 });
      text('BHOPAL', 800, 420, { font: F.head, weight: '700', size: 170, color: C.red, align: 'center', rot: -0.03 });
      text('12 DECEMBER', 800, 590, { font: F.head, weight: '700', size: 80, align: 'center', rot: -0.03 });
      K.tape(450, 130, 150, -0.4); K.tape(1150, 130, 150, 0.4);
      const ind = w('indefinitely', 59) - st;
      K.stamp('POSTPONED', 900, 520, { size: 120, p: seg(lt, ind - 0.6, ind + 0.2), rot: -0.15, sub: 'indefinitely' });
      K.snail(1520, 780, 1.0, seg(lt, ind, ind + 1.0));
    }, { zoom: 0.06 }); cue(w('indefinitely', 59) - 0.55, 'stamp'); }

  { const st = shot('S60', 60, 'torn alliance banner gets a plaster: wounds still raw', (lt, d, t, st) => {
      K.desk();
      K.banner(960, 400, 1300, 220, 'THE ALLIANCE', { tear: seg(lt, 0.2, 1.0) * 0.35, color: C.yellow });
      const r = w('raw', 60) - st;
      K.bandage(960, 400, 1.25, seg(lt, r - 0.6, r));
      K.card(960, 740, 980, 200, 'A SENIOR CONGRESS LEADER', ['"The wounds are still raw."'], { rot: 0.01, p: seg(lt, 0.6, 2.2), size: 52 });
    }, { zoom: 0.06 }); cue(st + 0.25, 'paper', { gain: 1 }); cue(w('raw', 60) - 0.5, 'pop', { gain: 0.5 }); }

  { const st = shot('S61', 61, 'teaser: empty LEADER chair + NEXT sticky', (lt, d, t, st) => {
      K.desk();
      const g = ctx.createRadialGradient(820, 380, 0, 820, 380, 560); g.addColorStop(0, 'rgba(255,214,10,0.35)'); g.addColorStop(1, 'rgba(255,214,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      K.bigChair(820, 580, 1.0, 'LEADER', C.red);
      const ld = w('leading', 61) - st;
      pop(seg(lt, ld - 0.6, ld), 820, 170, () => text('?', 820, 150, { font: F.marker, size: 200, color: C.yellow, align: 'center' }));
      pop(seg(lt, ld, ld + 0.5), 1480, 440, () => K.sticky(1480, 440, 'NEXT:\nTHE RAHUL\nGANDHI\nFACTOR', { rot: 0.08, s: 1.15, color: C.pink }));
    }, { cam: [960, 500], zoom: 0.08 }); cue(w('leading', 61), 'pop', { gain: 0.6 }); }

  // source chips on shots with numbers or reported facts
  const SRC = { S00: 'PRS Legislative Research', S01: 'Lok Sabha vote, 1 Dec 2026', S03: 'Lok Sabha vote, 1 Dec 2026', S05: 'The Federal, Pragativadi, 6 Dec 2026',
    S14: 'PRS Legislative Research', S15: 'PRS Legislative Research', S16: 'Lok Sabha division, 17 Apr 2026', S18: 'Deccan Herald, Outlook, 29 Nov 2026',
    S19: 'Onmanorama, 2 Dec 2026', S20: 'Lok Sabha vote, 1 Dec 2026', S22: 'Lok Sabha records via Onmanorama, Deccan Herald', S29: 'Election Commission of India',
    S31: 'Outlook, Deccan Herald, Nov 2026', S34: 'Deccan Herald, 29 Nov 2026', S45: 'Onmanorama, Deccan Herald, 2 Dec 2026', S50: 'PTI via Siasat, 2 Dec 2026',
    S57: 'The Federal / Hindustan Times, 6 Dec 2026', S58: 'Deccan Herald; OneIndia, Dec 2026', S59: 'The Federal, OneIndia, 6 Dec 2026' };
  for (const s of S) if (SRC[s.id]) { const f = s.draw, src = SRC[s.id]; s.draw = (lt, d, t) => { f(lt, d, t); ctx.setTransform(1, 0, 0, 1, 0, 0); K.source(src, seg(lt, 0.4, 0.9)); }; }
  return { shots: S, cues: CUES };
}
