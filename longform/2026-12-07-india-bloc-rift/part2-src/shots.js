// PART 2 of "One Vote Split India's Opposition. Who Leads It Now?" — the shot list (chapters 4-5, recap, outro).
// A shot: { id, at, cam: [cx, cy], zoom, note, still, draw(lt, d, t) } · lt = time in shot, d = shot length.
// Keep everything important between y 80 and 930: the subtitle strip sits at y 965-1035.
// Colours never code a party: YES = purple (C.red), NO = pink, ABSTAIN = cyan. Party tags are plain white labels.
import { ctx, C, F, W, H, IMG, clamp, lerp, seg, eo, eio, eob, rnd, TAU, jit, hand, text, measure, sheet, fillAll, circle } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

const POPC = ['#FFD60A', '#FF3EA5', '#22D3EE', '#C9A2F2', '#FF5A5F', '#8E3FD6'];

export function buildShots(script = {}) {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +Math.max(0, t).toFixed(3), type, ...o });
  const INTRO = script.intro !== false && script.part === 1;
  const cut = (i) => (i === 0 && !INTRO ? 0 : L(i) - 0.12);
  const nm = (x) => String(x).toLowerCase().replace(/[^a-z0-9']+/g, '');
  const w = (word, line) => Wd(word, line);
  const wk = (word, line, k) => { const n = nm(word); const hits = T.words.filter((x) => x.line === line && nm(x.w).startsWith(n)); if (!hits[k]) throw new Error(`word ${word}#${k} not in line ${line}`); return hits[k].s; };
  const wx = (word, line, k = 0) => { const n = nm(word); const hits = T.words.filter((x) => x.line === line && nm(x.w) === n); if (!hits[k]) throw new Error(`exact word ${word}#${k} not in line ${line}`); return hits[k].s; };
  const shot = (id, line, note, draw, o = {}) => { const st = cut(line); add({ id, at: st, note, draw: (lt, d, t) => draw(lt, d, t, st), ...o }); cue(st, 'paper', { gain: 0.8 }); return st; };
  const pop = (p, x, y, fn) => { if (p <= 0) return; const s = lerp(0.6, 1, eob(clamp(p))); ctx.save(); ctx.globalAlpha = clamp(p * 3); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); fn(); ctx.restore(); };
  const head = (str, y = 140, size = 60, color = C.ink) => text(str, 960, y, { font: F.head, weight: '700', size, color, align: 'center', spacing: 4 });
  const note = (str, x, y, o = {}) => text(str, x, y, { font: F.type, size: 26, color: C.inkSoft, align: 'center', ...o });
  const label = (str, x, y, size = 40, bg = C.white, fg = C.ink) => { const tw = measure(str, F.head, size, '700') + 36; ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(x - tw / 2 + 6, y - size * 0.75 + 8, tw, size * 1.5); ctx.fillStyle = bg; ctx.fillRect(x - tw / 2, y - size * 0.75, tw, size * 1.5); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x - tw / 2, y - size * 0.75, tw, size * 1.5); text(str, x, y + 2, { font: F.head, weight: '700', size, color: fg, align: 'center' }); };
  const tagPerson = (x, y, s, color, seed, tag, tsize = 34) => { K.person(x, y, s, color, seed); if (tag) label(tag, x, y + 48 * s + tsize * 0.75 + 8, tsize); };
  const glow = (x, y, r, rgba) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400); };
  const bars = (items, x0, base, gap, px, bw, p) => items.forEach(([lab, v, col], i) => { const q = eo(clamp(p * 1.4 - i * 0.12)), x = x0 + i * gap, h = v * px * q; ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x - bw / 2 + 8, base - h + 10, bw, h); ctx.fillStyle = col; ctx.fillRect(x - bw / 2, base - h, bw, h); hand([[x - bw / 2, base - h], [x + bw / 2, base - h]], C.ink, 3, 1, i * 7 + 3, 1); if (h > 2) text(String(Math.round(v * q)), x, base - h - 44, { font: F.head, weight: '700', size: 64, align: 'center' }); text(lab, x, base + 40, { font: F.type, size: 34, align: 'center' }); });
  const mic = (x, y, s, rot, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = C.ink; ctx.fillRect(-8, 0, 16, 260); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-34, -90, 68, 110, 30); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(-22, -70, 10, 60); ctx.restore(); };
  const ALLEGED = (x, y, p) => K.stamp('ALLEGATION', x, y, { size: 64, p, rot: 0.1, color: C.pink, sub: 'not proven' });

  // ══ CHAPTER 4 ══════════════════════════════════════════════════════
  { const st = shot('S00', 0, 'chapter card 4', (lt) => K.chapter(4, 'The Rahul Gandhi factor', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S01', 1, 'QUIZ card: who leads? four answer boxes pop', (lt, d, t, st) => {
      K.desk(); glow(960, 420, 900, 'rgba(255,214,10,0.25)');
      const q = w('quiz', 1) - st, wl = w('who', 1) - st;
      pop(seg(lt, q - 0.2, q + 0.3), 960, 170, () => { ctx.save(); ctx.translate(960, 170); ctx.rotate(-0.02); ctx.fillStyle = C.pink; ctx.fillRect(-300, -70, 600, 140); ctx.restore(); text('QUIZ TIME', 960, 174, { font: F.head, weight: '700', size: 96, color: C.white, align: 'center', spacing: 10, rot: -0.02 }); });
      text("WHO LEADS INDIA'S OPPOSITION ALLIANCE?", 960, 330, { font: F.head, weight: '700', size: 70, color: C.white, align: 'center', p: seg(lt, wl, wl + 1.4) });
      [['A', 'The chairperson', C.yellow], ['B', 'The Leader of the Opposition', C.cyan], ['C', 'Both?', '#C9A2F2'], ['D', 'Depends who you ask', C.coral]].forEach(([k, s, col], i) => {
        const x = 520 + (i % 2) * 880, y = 520 + Math.floor(i / 2) * 190;
        pop(seg(lt, wl + 1.2 + i * 0.25, wl + 1.6 + i * 0.25), x, y, () => { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x - 400 + 10, y - 70 + 12, 800, 140); ctx.fillStyle = col; ctx.fillRect(x - 400, y - 70, 800, 140); circle(x - 320, y, 46, C.ink); text(k, x - 320, y + 2, { font: F.head, weight: '700', size: 60, color: C.white, align: 'center' }); text(s, x - 250, y + 2, { font: F.head, weight: '700', size: 50, color: C.ink, maxW: 600 }); });
      });
    }, { cam: [960, 480], zoom: 0.05 }); cue(w('quiz', 1) - 0.2, 'pop', { gain: 0.6 }); [0, 1, 2, 3].forEach((i) => cue(w('who', 1) + 1.2 + i * 0.25, 'tock', { gain: 0.35 })); }

  { const st = shot('S02', 2, 'Kharge nameplate CHAIRPERSON since Jan 2024', (lt, d, t, st) => {
      K.page(0.006, 1);
      K.calendar(300, 290, 'Jan', 13, { s: 0.8, rot: -0.07, year: '2024' });
      tagPerson(860, 420, 2.6, C.inkSoft, 3, 'MALLIKARJUN KHARGE', 40);
      const k = w('kharge', 2) - st, ch = w('chairperson', 2) - st;
      pop(seg(lt, ch, ch + 0.5), 1460, 380, () => { ctx.save(); ctx.translate(1460, 380); ctx.rotate(0.04); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-300 + 10, -90 + 12, 600, 180); ctx.fillStyle = C.red; ctx.fillRect(-300, -90, 600, 180); text('CHAIRPERSON', 0, -12, { font: F.head, weight: '700', size: 80, color: C.white, align: 'center', spacing: 4 }); text('INDIA BLOC · OFFICIAL', 0, 56, { font: F.type, size: 32, color: C.yellow, align: 'center' }); ctx.restore(); });
      text('Congress president', 1460, 560, { font: F.marker, size: 56, color: C.red, align: 'center', p: seg(lt, k - 1.2, k - 0.4) });
      K.tick(1460, 700, 1.6, seg(lt, k, k + 0.5));
    }, { zoom: 0.05 }); cue(w('chairperson', 2), 'stamp', { gain: 0.6 }); }

  { const st = shot('S03', 3, 'spotlight on Rahul Gandhi silhouette, LoP since June 2024', (lt, d, t, st) => {
      K.desk();
      const r = w('rahul', 3) - st, lo = w('leader', 3) - st, sp = eo(seg(lt, r - 0.3, r + 0.5));
      ctx.save(); ctx.globalAlpha = sp * 0.55; ctx.fillStyle = '#FFE98A'; ctx.beginPath(); ctx.moveTo(840, -50); ctx.lineTo(1080, -50); ctx.lineTo(1300, 860); ctx.lineTo(620, 860); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.save(); ctx.globalAlpha = sp; ctx.fillStyle = 'rgba(255,233,138,0.5)'; ctx.beginPath(); ctx.ellipse(960, 860, 360, 60, 0, 0, TAU); ctx.fill(); ctx.restore();
      tagPerson(960, 520, 3.4, C.ink, 5, 'RAHUL GANDHI', 46);
      for (let i = 0; i < 6; i++) K.person(260 + i * 50 + (i > 2 ? 1180 : 0), 760, 1.1, '#3C2F4A', 30 + i);
      pop(seg(lt, lo, lo + 0.5), 1520, 300, () => K.sticky(1520, 300, 'LEADER OF\nTHE OPPOSITION\nLOK SABHA', { rot: 0.07, s: 1.05, color: C.yellow }));
      text('since June 2024', 400, 300, { font: F.marker, size: 64, color: C.pink, align: 'center', rot: -0.05, p: seg(lt, lo + 1.6, lo + 2.2) });
      text('the face most people picture', 960, 140, { font: F.marker, size: 50, color: C.white, align: 'center', p: seg(lt, 0.3, 1.2) });
    }, { cam: [960, 500], zoom: 0.07 }); cue(w('rahul', 3) - 0.3, 'thud', { gain: 0.5 }); cue(w('leader', 3), 'pop', { gain: 0.5 }); }

  { const st = shot('S04', 4, 'Congress seats 52 (2019) -> 99 (2024) bars', (lt, d, t, st) => {
      K.page(-0.004, 2);
      head('CONGRESS · LOK SABHA SEATS WON', 140, 58);
      const a = Math.min(w('fifty', 4) - st, 1.2), b = w('ninety', 4) - st;
      [[660, 52, '2019', C.cyan, seg(lt, a - 0.3, a + 0.8)], [1180, 99, '2024', C.red, seg(lt, b - 0.2, b + 1.0)]].forEach(([x, v, yr, col, p]) => {
        const h = v * 5.6 * eo(p);
        ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x - 110 + 10, 840 - h + 10, 220, h); ctx.fillStyle = col; ctx.fillRect(x - 110, 840 - h, 220, h);
        if (p > 0) text(String(Math.round(v * eo(p))), x, 840 - h - 60, { font: F.head, weight: '700', size: 100, align: 'center' });
        text(yr, x, 885, { font: F.head, weight: '700', size: 44, align: 'center' });
      });
      hand([[440, 840], [1400, 840]], C.ink, 5, 1, 401);
      K.arrow(800, 520, 1040, 360, seg(lt, b + 1.0, b + 1.6), C.pink, 9, -0.2);
      pop(seg(lt, b + 1.2, b + 1.7), 1590, 420, () => K.sticky(1590, 420, 'nearly\ndoubled', { rot: 0.08, s: 1.0, color: C.yellow }));
    }, { zoom: 0.04 }); cue(w('fifty', 4), 'slide', { dur: 0.8, gain: 0.4 }); cue(w('ninety', 4), 'slide', { dur: 1.0, gain: 0.5 }); }

  { const st = shot('S05', 5, 'INDIA bloc 234; BJP 240 under the 272 majority line', (lt, d, t, st) => {
      K.page(0.006, 3);
      const a = w('thirty', 5) - st, dn = w('deny', 5) - st;
      text('INDIA BLOC, 2024', 520, 200, { font: F.head, weight: '700', size: 54, align: 'center' });
      K.counter(520, 450, 0, 234, seg(lt, a - 1.4, a + 0.4), { size: 260, color: C.red });
      text('seats', 520, 620, { font: F.marker, size: 60, color: C.ink, align: 'center', p: seg(lt, a, a + 0.5) });
      const p = eo(seg(lt, dn - 0.4, dn + 1.0)), px = 1.7, bx = 1340, by = 830;
      text('BJP ON ITS OWN', bx, 200, { font: F.head, weight: '700', size: 50, align: 'center', p: seg(lt, dn - 0.6, dn) });
      if (p > 0) { ctx.fillStyle = C.pink; ctx.fillRect(bx - 110, by - 240 * px * p, 220, 240 * px * p); if (p > 0.3) text(String(Math.round(240 * p)), bx, by - 240 * px * p + 60, { font: F.head, weight: '700', size: 76, color: C.white, align: 'center' }); }
      ctx.setLineDash([20, 12]); hand([[bx - 260, by - 272 * px], [bx + 260, by - 272 * px]], C.red, 6, seg(lt, dn + 0.6, dn + 1.2), 501, 0.6); ctx.setLineDash([]);
      text('MAJORITY: 272', bx, by - 272 * px - 40, { font: F.marker, size: 44, color: C.red, align: 'center', p: seg(lt, dn + 1.0, dn + 1.5) });
      hand([[bx - 200, by], [bx + 200, by]], C.ink, 5, 1, 502);
      pop(seg(lt, dn + 1.6, dn + 2.1), 1640, 560, () => K.sticky(1640, 560, 'short\nby 32', { rot: 0.07, s: 0.75, color: C.yellow }));
      hand([[960, 200], [960, 860]], C.ink, 4, 1, 503, 1);
    }); cue(w('thirty', 5), 'pop', { gain: 0.5 }); cue(w('deny', 5) + 0.6, 'marker', { dur: 0.6 }); }

  { const st = shot('S06', 6, 'biggest opposition party: Congress 99 vs SP 37, TMC 29, DMK 22', (lt, d, t, st) => {
      K.page(-0.006, 4);
      head('OPPOSITION PARTIES · 2024 SEATS', 140, 56);
      bars([['CONGRESS', 99, C.red], ['SP', 37, C.pink], ['TMC', 29, C.cyan], ['DMK', 22, C.yellow]], 520, 840, 300, 4.9, 170, seg(lt, 0.3, 2.4));
      hand([[360, 840], [1500, 840]], C.ink, 5, 1, 601);
      const c = w('close', 6) - st, ld = w('leading', 6) - st;
      K.circleMark(520, 300, 150, 110, seg(lt, c, c + 0.7), C.pink, 8);
      pop(seg(lt, ld - 0.3, ld + 0.3), 1650, 420, () => K.sticky(1650, 420, 'the case\nfor leading', { rot: 0.07, s: 0.9, color: C.yellow }));
    }, { zoom: 0.04 }); cue(L(6) + 0.3, 'slide', { dur: 1.4, gain: 0.4 }); cue(w('close', 6), 'marker', { dur: 0.6 }); }

  { const st = shot('S07', 7, 'balance scale: SEAT COUNT vs TRUST, tips toward trust', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 800, 'rgba(142,63,214,0.35)');
      const tr = w('trust', 7) - st, tilt = lerp(0.14, -0.16, eio(seg(lt, tr - 0.2, tr + 0.9)));
      ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(900, 860); ctx.lineTo(1020, 860); ctx.lineTo(960, 340); ctx.closePath(); ctx.fill();
      ctx.fillStyle = C.ink; ctx.fillRect(820, 850, 280, 30);
      const L0 = [960 - Math.cos(tilt) * 480, 340 - Math.sin(tilt) * 480], R0 = [960 + Math.cos(tilt) * 480, 340 + Math.sin(tilt) * 480];
      hand([L0, R0], C.white, 14, 1, 701, 0.8); circle(960, 340, 26, C.pink);
      const pan = ([x, y], lab, col, fill) => { hand([[x, y], [x - 150, y + 200]], C.white, 3, 1, 702, 0.5); hand([[x, y], [x + 150, y + 200]], C.white, 3, 1, 703, 0.5); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y + 210, 190, 40, 0, 0, TAU); ctx.fill(); fill(x, y + 190); text(lab, x, y + 300, { font: F.head, weight: '700', size: 58, color: C.white, align: 'center', spacing: 4 }); };
      pan(L0, 'SEAT COUNT', C.cyan, (x, y) => { for (let i = 0; i < 12; i++) circle(x - 110 + (i % 6) * 44, y - 10 - Math.floor(i / 6) * 40, 18, C.red); });
      pan(R0, 'TRUST', C.pink, (x, y) => { if (lt > tr - 0.2) { ctx.save(); ctx.translate(x, y - 40); ctx.scale(1.4, 1.4); ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -30); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30); ctx.fill(); ctx.restore(); } });
      text('rivals at home, partners in Delhi', 960, 160, { font: F.marker, size: 52, color: C.yellow, align: 'center', p: seg(lt, tr + 0.8, tr + 1.8) });
    }, { cam: [960, 520], zoom: 0.05 }); cue(w('trust', 7) - 0.1, 'thud', { gain: 0.5 }); }

  { const st = shot('S08', 8, 'BUILDING TRUST sign -> NOT EXACTLY stamp', (lt, d, t, st) => {
      K.page(0.004, 5);
      ctx.save(); ctx.translate(820, 460); ctx.rotate(-0.03);
      ctx.fillStyle = C.ink; ctx.fillRect(-20, 120, 40, 420); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-460 + 12, -220 + 16, 920, 380);
      ctx.fillStyle = C.yellow; ctx.fillRect(-460, -220, 920, 380);
      for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? C.ink : C.yellow; ctx.fillRect(-460 + i * 77, 120, 77, 40); }
      text('WORK IN PROGRESS:', 0, -130, { font: F.type, size: 46, color: C.ink, align: 'center' });
      text('BUILDING TRUST', 0, -10, { font: F.head, weight: '700', size: 120, color: C.ink, align: 'center' });
      ctx.restore();
      const tr = w('trust', 8) - st;
      K.stamp('NOT EXACTLY', 1420, 640, { size: 100, p: seg(lt, tr - 0.5, tr + 0.3), rot: 0.14 });
      K.calendar(1470, 270, 'Dec', 3, { s: 0.6, rot: 0.06, year: '2026' });
    }, { zoom: 0.06 }); cue(w('trust', 8) - 0.45, 'stamp'); }

  { const st = shot('S09', 9, 'press conference: mics + card "allies will have to explain"', (lt, d, t, st) => {
      K.desk(); glow(700, 500, 700, 'rgba(255,62,165,0.3)');
      ctx.fillStyle = C.kraft; ctx.beginPath(); ctx.moveTo(420, 620); ctx.lineTo(980, 620); ctx.lineTo(940, 900); ctx.lineTo(460, 900); ctx.closePath(); ctx.fill();
      text('PRESS CONFERENCE', 700, 720, { font: F.head, weight: '700', size: 50, color: C.white, align: 'center', spacing: 4 });
      [[560, C.pink, -0.25], [640, C.yellow, -0.1], [720, C.cyan, 0.05], [800, C.coral, 0.18], [860, '#C9A2F2', 0.3]].forEach(([x, col, r], i) => { const p = eo(seg(lt, 0.1 + i * 0.1, 0.5 + i * 0.1)); if (p > 0) mic(x, lerp(1100, 470, p), 1.0, r, col); });
      K.calendar(280, 280, 'Dec', 3, { s: 0.65, rot: -0.07, year: '2026' });
      const ex = w('explain', 9) - st;
      K.card(1420, 420, 760, 400, 'RAHUL GANDHI · 3 DEC', ['Allies who broke', 'ranks will have', 'to explain.'], { rot: 0.03, p: seg(lt, 0.8, ex + 0.4), size: 52 });
      K.underline(1100, 1420, 600, seg(lt, ex, ex + 0.5), C.pink, 8);
      text('(paraphrase, per The Tribune, Outlook)', 1420, 700, { font: F.type, size: 26, color: C.faint, align: 'center' });
    }, { zoom: 0.05 }); [0, 1, 2].forEach((i) => cue(L(9) + 0.2 + i * 0.15, 'tock', { gain: 0.3 })); cue(w('explain', 9), 'marker', { dur: 0.5 }); }

  { const st = shot('S10', 10, 'giant ALLEGATION folder zooms in', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 900, 'rgba(255,214,10,0.3)');
      const s = lerp(0.4, 1.15, eob(seg(lt, 0.1, 0.9)));
      ctx.save(); ctx.translate(960, 470); ctx.scale(s, s); ctx.rotate(-0.04); K.folder(0, 0, 'A VERY LARGE', { w: 1100, h: 560, color: C.pink }); text('ALLEGATION', 0, 60, { font: F.head, weight: '700', size: 170, color: C.white, align: 'center', spacing: 6 }); ctx.restore();
    }, { still: true, zoom: 0.08 }); cue(st + 0.2, 'thud', { gain: 0.6 }); }

  { const st = shot('S11', 11, 'Rs 1,000 crore+ counter; bribes threats promises chips; ALLEGATION stamp', (lt, d, t, st) => {
      K.page(-0.004, 6);
      head('WHAT RAHUL GANDHI ALLEGED', 140, 56, C.red);
      const th = w('thousand', 11) - st;
      text('Rs', 540, 420, { font: F.head, weight: '700', size: 120, color: C.ink, align: 'right', p: seg(lt, 0.3, 0.4) });
      K.counter(570, 420, 0, 1000, seg(lt, 0.3, th + 0.9), { size: 230, color: C.red, align: 'left', suffix: '+' });
      text('CRORE', 960, 600, { font: F.head, weight: '700', size: 90, color: C.ink, align: 'center', spacing: 10, p: seg(lt, th + 0.5, th + 0.9) });
      [['bribes', C.yellow], ['threats', C.cyan], ['promises', '#C9A2F2']].forEach(([s, col], i) => { const at = w(s, 11) - st; pop(seg(lt, at, at + 0.4), 560 + i * 400, 760, () => label(s.toUpperCase(), 560 + i * 400, 760, 48, col)); });
      ALLEGED(1560, 330, seg(lt, d - 1.6, d - 0.8));
    }, { zoom: 0.05 }); cue(L(11) + 0.2, 'slide', { dur: 2.0, gain: 0.5 }); ['bribes', 'threats', 'promises'].forEach((s) => cue(w(s, 11), 'pop', { gain: 0.4 })); cue(Le(11) - 1.4, 'stamp', { gain: 0.6 }); }

  { const st = shot('S12', 12, 'Rs 350 crore for three MPs: three figures with question marks', (lt, d, t, st) => {
      K.page(0.006, 7);
      const th = Math.min(w('three', 12) - st, 0.3), mp = Math.min(w('mps', 12) - st, 1.4);
      text('Rs', 680, 300, { font: F.head, weight: '700', size: 100, align: 'right', p: seg(lt, th, th + 0.1) });
      K.counter(710, 300, 0, 350, seg(lt, th, th + 1.2), { size: 200, color: C.pink, align: 'left', suffix: ' crore' });
      for (let i = 0; i < 3; i++) { const p = seg(lt, mp - 0.3 + i * 0.15, mp + 0.1 + i * 0.15); pop(p, 600 + i * 360, 660, () => { K.person(600 + i * 360, 660, 2.0, C.inkSoft, 50 + i); text('?', 600 + i * 360, 520, { font: F.marker, size: 120, color: C.yellow, align: 'center' }); }); }
      text('for three MPs, he alleged', 960, 880, { font: F.marker, size: 52, color: C.red, align: 'center', p: seg(lt, mp + 0.4, mp + 1.0) });
      ALLEGED(1620, 560, seg(lt, mp + 0.8, mp + 1.5));
    }, { zoom: 0.05 }); cue(w('three', 12), 'slide', { dur: 1.0, gain: 0.4 }); cue(w('mps', 12) - 0.3, 'pop', { gain: 0.5 }); }

  { const st = shot('S13', 13, 'evidence file: names none, documents none; NOT PROVEN stamp', (lt, d, t, st) => {
      K.desk();
      K.card(820, 460, 1100, 560, 'EVIDENCE FILE', [], { rot: -0.02, p: 1, size: 60 });
      const nmd = w('named', 13) - st, dc = w('documents', 13) - st, pr = w('proven', 13) - st;
      text('Names given:', 360, 420, { font: F.type, size: 60, p: seg(lt, nmd - 0.3, nmd + 0.2) });
      text('none', 900, 420, { font: F.marker, size: 80, color: C.pink, p: seg(lt, nmd + 0.3, nmd + 0.6) });
      text('Documents:', 360, 580, { font: F.type, size: 60, p: seg(lt, dc - 0.3, dc + 0.2) });
      text('none', 900, 580, { font: F.marker, size: 80, color: C.pink, p: seg(lt, dc + 0.3, dc + 0.6) });
      K.stamp('NOT PROVEN', 1500, 560, { size: 110, p: seg(lt, pr - 0.3, pr + 0.5), rot: 0.12, sub: 'an allegation' });
    }, { zoom: 0.05 }); cue(w('named', 13) + 0.3, 'marker', { dur: 0.4 }); cue(w('documents', 13) + 0.3, 'marker', { dur: 0.4 }); cue(w('proven', 13) - 0.25, 'stamp'); }

  { const st = shot('S14', 14, 'Congress MPs who voted: 97 of 97 NO (pink dots)', (lt, d, t, st) => {
      K.page(-0.004, 8);
      head('CONGRESS MPs WHO VOTED · 1 DECEMBER', 140, 54);
      const r = w('records', 14) - st, no = wx('no', 14) - st, b = w('bought', 14) - st;
      K.dotGrid(720, 520, 97, { cols: 14, r: 20, gap: 52, color: C.faint, on: Math.round(97 * eo(seg(lt, r, no + 0.2))), onColor: C.pink });
      pop(seg(lt, no - 0.1, no + 0.4), 1560, 420, () => text('97 of 97', 1560, 420, { font: F.head, weight: '700', size: 120, color: C.ink, align: 'center' }));
      pop(seg(lt, no + 0.1, no + 0.6), 1560, 580, () => label('VOTED NO', 1560, 580, 64, C.pink, C.white));
      text('He said not one Congress MP was bought.', 960, 870, { font: F.type, size: 34, color: C.inkSoft, align: 'center', p: seg(lt, b - 0.2, b + 0.8) });
    }, { zoom: 0.04 }); cue(w('records', 14), 'slide', { dur: 1.2, gain: 0.4 }); cue(wx('no', 14), 'pop', { gain: 0.6 }); }

  { const st = shot('S15', 15, 'BJP MPs who voted: 239 of 239 YES (purple dots) + JUST AS PERFECT', (lt, d, t, st) => {
      K.page(0.006, 9);
      head('BJP MPs WHO VOTED · 1 DECEMBER', 140, 54);
      const th = w('thirty', 15) - st, ys = wx('yes', 15) - st;
      K.dotGrid(700, 500, 239, { cols: 20, r: 14, gap: 36, color: C.faint, on: Math.round(239 * eo(seg(lt, th - 1.2, ys))), onColor: C.red });
      pop(seg(lt, th, th + 0.5), 1560, 400, () => text('239 of 239', 1560, 400, { font: F.head, weight: '700', size: 104, color: C.ink, align: 'center' }));
      pop(seg(lt, ys, ys + 0.5), 1560, 560, () => label('VOTED YES', 1560, 560, 64, C.red, C.white));
      K.stamp('JUST AS PERFECT', 1060, 830, { size: 70, p: seg(lt, ys + 0.5, ys + 1.2), rot: -0.04, color: C.ink });
    }, { zoom: 0.04 }); cue(w('discipline', 15), 'slide', { dur: 1.2, gain: 0.4 }); cue(wx('yes', 15) + 0.5, 'stamp', { gain: 0.6 }); }

  { const st = shot('S16', 16, 'two neat blocks vs small parties scattered bouncing', (lt, d, t, st) => {
      K.desk(); glow(1400, 500, 700, 'rgba(34,211,238,0.25)');
      const sm = w('smaller', 16) - st, it = w('interesting', 16) - st;
      [[380, C.red, 'BJP: ALL YES'], [800, C.pink, 'CONGRESS: ALL NO']].forEach(([x, col, lab]) => { for (let i = 0; i < 30; i++) circle(x - 125 + (i % 6) * 50, 360 + Math.floor(i / 6) * 50, 19, col); text(lab, x, 680, { font: F.head, weight: '700', size: 42, color: C.white, align: 'center' }); });
      text('as told', 590, 200, { font: F.marker, size: 70, color: C.yellow, align: 'center', p: seg(lt, 0.5, 1.2) });
      const sp = seg(lt, sm - 0.2, sm + 0.6);
      for (let i = 0; i < 18; i++) { const bx = 1250 + rnd(i) * 520, by = 300 + rnd(i + 9) * 420 - Math.abs(Math.sin(lt * 5 + i)) * 50 * sp; if (sp > 0) circle(bx, by, 22, POPC[i % 6]); }
      text('the smaller ones', 1510, 200, { font: F.marker, size: 66, color: C.cyan, align: 'center', p: seg(lt, sm, sm + 0.6) });
      pop(seg(lt, it, it + 0.4), 1510, 830, () => label('"INTERESTING"', 1510, 830, 54, C.yellow));
      hand([[1060, 220], [1060, 760]], C.white, 4, 1, 1601, 1);
    }, { zoom: 0.05 }); cue(w('smaller', 16), 'pop', { gain: 0.5 }); }

  { const st = shot('S17', 17, 'box THE LEADERSHIP QUESTION bursts open, big ? jumps out', (lt, d, t, st) => {
      K.desk(); glow(960, 560, 800, 'rgba(255,62,165,0.35)');
      const o = w('leadership', 17) - st + 0.3, lid = eob(seg(lt, o - 0.5, o + 0.1));
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(600 + 14, 520 + 18, 720, 360);
      ctx.fillStyle = C.kraft; ctx.fillRect(600, 520, 720, 360);
      text('THE LEADERSHIP QUESTION', 960, 700, { font: F.head, weight: '700', size: 56, color: C.white, align: 'center' });
      ctx.save(); ctx.translate(600, 520); ctx.rotate(-1.9 * clamp(lid)); ctx.fillStyle = C.kraftDark; ctx.fillRect(0, -50, 760, 60); ctx.restore();
      const q = eob(seg(lt, o - 0.3, o + 0.5));
      if (q > 0) text('?', 960, lerp(560, 280, q), { font: F.marker, size: lerp(100, 360, q), color: C.yellow, align: 'center', rot: 0.08 * Math.sin(lt * 3) });
      K.calendar(1600, 280, 'Dec', 5, { s: 0.55, rot: 0.08, year: '2026' });
    }, { cam: [960, 540], zoom: 0.06 }); cue(w('leadership', 17) - 0.1, 'pop', { gain: 0.7 }); }

  { const st = shot('S18', 18, 'suggestion box: slip AKHILESH YADAV to lead', (lt, d, t, st) => {
      K.page(0.006, 10);
      const a = w('akhilesh', 18) - st, sy = lerp(560, 270, eo(seg(lt, a - 0.6, a + 0.2)));
      sheet(840, sy, 640, 190, { seed: 181, color: C.white, torn: 't', rot: -0.04 });
      text('Akhilesh Yadav', 840, sy + 5, { font: F.marker, size: 72, color: C.red, align: 'center', rot: -0.04, p: seg(lt, a, a + 0.6) });
      ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(560 + 12, 470 + 16, 560, 420); ctx.fillStyle = C.cyan; ctx.fillRect(560, 470, 560, 420); ctx.fillStyle = C.ink; ctx.fillRect(700, 470, 280, 26);
      text('SUGGESTIONS', 840, 640, { font: F.head, weight: '700', size: 64, color: C.ink, align: 'center', spacing: 4 });
      text('INDIA BLOC LEADER', 840, 720, { font: F.type, size: 36, color: C.ink, align: 'center' });
      K.card(1520, 520, 520, 300, 'PROPOSED BY', ['an SP MP', '(S P Singh Patel)'], { rot: 0.04, p: seg(lt, 0.4, 2.0), size: 42 });
    }, { zoom: 0.05 }); cue(w('akhilesh', 18) - 0.6, 'slide', { dur: 0.7, gain: 0.5 }); }

  { const st = shot('S19', 19, 'quote card: Kharwar "Many are not willing to accept Rahul Gandhi"', (lt, d, t, st) => {
      K.desk();
      const m = w('many', 19) - st, f = w('further', 19) - st;
      K.card(900, 450, 1400, 460, 'SP MP CHHOTELAL SINGH KHARWAR', ['"Many are not willing', ' to accept Rahul Gandhi."'], { rot: -0.015, p: seg(lt, Math.max(0.1, m - 0.6), m + 2.2), size: 66, seed: 19 });
      text('as reported by ANI, The News Mill', 1560, 750, { font: F.type, size: 26, color: C.faint, align: 'right' });
      pop(seg(lt, f, f + 0.4), 1680, 210, () => K.sticky(1680, 210, 'went\nfurther', { rot: 0.1, s: 0.7, color: C.pink }));
    }, { zoom: 0.05 }); cue(w('many', 19), 'type', { dur: 2.0 }); }

  { const st = shot('S20', 20, 'Congress reply: national reach vs regional pockets; backs Rahul', (lt, d, t, st) => {
      K.page(-0.004, 11);
      head('THE CONGRESS REPLY', 140, 60, C.red);
      const n = w('national', 20) - st, pk = w('pockets', 20) - st, sd = w('stands', 20) - st;
      const R = 280 * eob(seg(lt, 0.3, 1.1)); if (R > 0) circle(600, 520, R, 'rgba(142,63,214,0.9)'); if (R > 170) { text('NATIONAL', 600, 500, { font: F.head, weight: '700', size: 70, color: C.white, align: 'center' }); text('reach', 600, 570, { font: F.marker, size: 50, color: C.yellow, align: 'center' }); }
      [[1160, 360, C.cyan], [1360, 600, C.yellow], [1080, 680, C.coral], [1300, 300, C.pink]].forEach(([x, y, col], i) => { const r = 70 * eob(seg(lt, pk - 0.6 + i * 0.12, pk + i * 0.12)); if (r > 0) circle(x, y, r, col); });
      text('regional parties: strong in their own pockets', 1220, 850, { font: F.type, size: 30, align: 'center', p: seg(lt, pk, pk + 0.8) });
      pop(seg(lt, sd, sd + 0.5), 1660, 470, () => K.sticky(1660, 470, 'backs\nRahul\nGandhi', { rot: 0.07, s: 0.9, color: C.yellow }));
      note('Congress MP Sukhdeo Bhagat, per ANI', 600, 880, { size: 26 });
    }, { zoom: 0.04 }); cue(L(20) + 0.3, 'pop', { gain: 0.5 }); cue(w('pockets', 20) - 0.5, 'pop', { gain: 0.4 }); }

  { const st = shot('S21', 21, 'old slip MAMATA BANERJEE + BEEN HERE BEFORE', (lt, d, t, st) => {
      K.desk();
      sheet(760, 470, 900, 360, { seed: 211, color: '#FFF6D6', torn: 'tblr', rot: -0.06 });
      text('EARLIER SUGGESTION', 760, 380, { font: F.type, size: 44, align: 'center', rot: -0.06 });
      const m = w('mamata', 21) - st;
      text('Mamata Banerjee', 760, 500, { font: F.marker, size: 96, color: C.red, align: 'center', rot: -0.06, p: seg(lt, m, m + 0.6) });
      K.stamp('BEEN HERE BEFORE', 1400, 720, { size: 74, p: seg(lt, m + 0.7, m + 1.4), rot: 0.1, color: C.pink });
      for (let i = 0; i < 3; i++) sheet(1500 + i * 30, 300 - i * 20, 280, 180, { seed: 220 + i, color: POPC[i], torn: 'tblr', rot: 0.2 - i * 0.15 });
    }, { zoom: 0.06 }); cue(w('mamata', 21) + 0.7, 'stamp'); }

  { const st = shot('S22', 22, 'tally board: 1 chairperson, 1 LoP, 2+ suggested replacements', (lt, d, t, st) => {
      K.page(0.004, 12);
      head('THE ALLIANCE, AS OF THIS WEEK', 140, 58);
      const o1 = 0.3, o2 = wk('one', 22, 1) - st, tw = w('two', 22) - st;
      [[o1, '1', 'official\nchairperson', C.red], [o2, '1', 'Leader of the\nOpposition', C.cyan], [tw, '2+', 'suggested\nreplacements', C.pink]].forEach(([at, n, lab, col], i) => {
        const x = 420 + i * 540;
        pop(seg(lt, at, at + 0.5), x, 540, () => { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(x - 220 + 10, 260 + 12, 440, 560); ctx.fillStyle = col; ctx.fillRect(x - 220, 260, 440, 560); text(n, x, 440, { font: F.head, weight: '700', size: 220, color: C.white, align: 'center' }); lab.split('\n').forEach((l, k) => text(l, x, 650 + k * 60, { font: F.marker, size: 52, color: C.ink, align: 'center' })); });
      });
    }, { zoom: 0.04 }); [L(22) + 0.2, wk('one', 22, 1), w('two', 22)].forEach((x) => cue(x, 'pop', { gain: 0.5 })); }

  { const st = shot('S23', 23, 'clipboard MEMBER LIST with ? rows; NO SINGLE LIST stamp', (lt, d, t, st) => {
      K.desk(); glow(800, 500, 700, 'rgba(34,211,238,0.25)');
      ctx.fillStyle = C.kraftDark; ctx.beginPath(); ctx.roundRect(420, 140, 760, 780, 24); ctx.fill();
      sheet(800, 550, 660, 690, { seed: 231, color: C.white, torn: '', lines: true });
      ctx.fillStyle = C.ink; ctx.fillRect(680, 120, 240, 60);
      text('MEMBER LIST', 800, 260, { font: F.head, weight: '700', size: 60, align: 'center' });
      const st8 = ['in', 'in', 'in', '?', '?', '?', 'in'];
      ['INC', 'TMC', 'SP', 'DMK', 'RJD', 'NCP(SP)', 'AAP'].forEach((pn, i) => { text(pn, 540, 360 + i * 74, { font: F.type, size: 40 }); text(st8[i], 1000, 360 + i * 74, { font: F.marker, size: 48, color: st8[i] === '?' ? C.pink : C.red, align: 'center', p: seg(lt, 0.4 + i * 0.2, 0.6 + i * 0.2) }); });
      const m = w('member', 23) - st;
      K.stamp('NO SINGLE LIST', 1450, 480, { size: 86, p: seg(lt, m - 0.2, m + 0.6), rot: 0.12 });
      note('(our sketch of the open questions)', 1450, 680, { color: C.faint, size: 28 });
    }, { zoom: 0.05 }); cue(w('member', 23) - 0.15, 'stamp'); }

  { const st = shot('S24', 24, 'fair to Rahul: juggler with many party balls', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 800, 'rgba(255,214,10,0.28)');
      tagPerson(960, 600, 2.6, C.inkSoft, 9, 'THE LEADER', 40);
      const dz = w('dozens', 24) - st, n = 10, an = w('anyone', 24) - st;
      for (let i = 0; i < n; i++) { const p = seg(lt, dz - 0.3 + i * 0.08, dz + i * 0.08); if (p <= 0) continue; const a = lt * 1.8 + i / n * TAU; circle(960 + Math.cos(a) * 520, 380 + Math.sin(a) * 200, 44 * eob(p), POPC[i % POPC.length]); }
      text('holding dozens of parties together', 960, 140, { font: F.marker, size: 54, color: C.white, align: 'center', p: seg(lt, 0.3, 1.4) });
      pop(seg(lt, an, an + 0.4), 1620, 780, () => K.sticky(1620, 780, 'would test\nanyone', { rot: 0.07, s: 0.85, color: C.yellow }));
    }, { cam: [960, 480], zoom: 0.05 }); cue(w('dozens', 24), 'pop', { gain: 0.4 }); }

  { const st = shot('S25', 25, 'round table: convener Nitish chair slides out, Jan 2024', (lt, d, t, st) => {
      K.desk();
      const nt = w('nitish', 25) - st, wt = w('went', 25) - st, o = seg(lt, wt - 0.2, wt + 1.2);
      K.roundTable(860, 560, 400, 160, [{ tag: 'INC' }, { tag: 'TMC' }, { tag: 'SP' }, { tag: 'JD(U)', color: lt > nt ? C.yellow : C.inkSoft, out: o }, { tag: 'DMK' }, { tag: 'RJD' }, { tag: 'AAP' }], { label: 'JAN 2024' });
      pop(seg(lt, nt, nt + 0.4), 1560, 230, () => K.sticky(1560, 230, 'first choice\nfor convener:\nNITISH KUMAR', { rot: 0.06, s: 0.95, color: C.pink }));
      K.arrow(1440, 700, 1780, 760, seg(lt, wt + 0.4, wt + 1.0), C.yellow, 8, -0.2);
      text('back to the NDA', 1620, 860, { font: F.marker, size: 52, color: C.yellow, align: 'center', p: seg(lt, wt + 0.8, wt + 1.3) });
    }, { cam: [960, 520], zoom: 0.05 }); cue(w('went', 25), 'slide', { dur: 1.2, gain: 0.5 }); }

  { const st = shot('S26', 26, 'fair to critics: timeline May 2026 two berths -> Dec 2026 delimitation vote', (lt, d, t, st) => {
      K.page(0.004, 13);
      head('THE DMK–CONGRESS SPLIT: A TIMELINE', 140, 54);
      hand([[260, 560], [1660, 560]], C.ink, 10, seg(lt, 0.2, 1.4), 2601, 1);
      const tw = w('two', 26) - st, dl = w('delimitation', 26) - st;
      pop(seg(lt, tw - 0.3, tw + 0.2), 520, 560, () => { circle(520, 560, 30, C.pink); text('MAY 2026', 520, 470, { font: F.head, weight: '700', size: 56, align: 'center' }); K.bigChair(440, 740, 0.34, '', C.red); K.bigChair(600, 740, 0.34, '', C.pink); text('2 ministerial berths', 520, 880, { font: F.marker, size: 46, color: C.red, align: 'center' }); });
      pop(seg(lt, dl - 0.2, dl + 0.3), 1400, 560, () => { circle(1400, 560, 30, C.red); text('DEC 2026', 1400, 470, { font: F.head, weight: '700', size: 56, align: 'center' }); label('DELIMITATION VOTE', 1400, 700, 46, C.yellow); });
      text('long before', 960, 500, { font: F.marker, size: 58, color: C.pink, align: 'center', p: seg(lt, dl + 0.5, dl + 1.1) });
    }, { zoom: 0.04 }); cue(w('two', 26) - 0.3, 'pop', { gain: 0.5 }); cue(w('delimitation', 26) - 0.2, 'pop', { gain: 0.5 }); }

  { const st = shot('S27', 27, 'split cards: Stalin says / Rahul Gandhi says (paraphrased)', (lt, d, t, st) => {
      K.desk();
      sheet(520, 470, 780, 640, { seed: 271, color: '#E2FAFF', torn: 'tblr', rot: -0.02 });
      sheet(1400, 470, 780, 640, { seed: 272, color: '#FFE6F3', torn: 'tblr', rot: 0.02 });
      const s1 = w('stalin', 27) - st, s2 = wk('says', 27, 1) - st;
      text('STALIN SAYS', 520, 230, { font: F.head, weight: '700', size: 64, color: C.red, align: 'center', p: seg(lt, s1, s1 + 0.4) });
      ['Rahul Gandhi is', 'targeting the DMK', 'to cover up his', 'own failure.'].forEach((l, i) => text(l, 520, 360 + i * 80, { font: F.type, size: 50, align: 'center', p: seg(lt, s1 + 0.3 + i * 0.5, s1 + 0.8 + i * 0.5) }));
      text('RAHUL GANDHI SAYS', 1400, 230, { font: F.head, weight: '700', size: 64, color: C.pink, align: 'center', p: seg(lt, s2 - 1.0, s2 - 0.6) });
      ["The DMK's move", 'is against the', 'Tamil people.'].forEach((l, i) => text(l, 1400, 360 + i * 80, { font: F.type, size: 50, align: 'center', p: seg(lt, s2 + i * 0.5, s2 + 0.5 + i * 0.5) }));
      text('paraphrased · Outlook, Daily Jagran, Dec 2026', 960, 870, { font: F.type, size: 26, color: C.faint, align: 'center' });
    }, { zoom: 0.04 }); cue(w('stalin', 27) + 0.3, 'type', { dur: 2.0 }); cue(wk('says', 27, 1), 'type', { dur: 1.6 }); }

  { const st = shot('S28', 28, 'joke: Venn diagram, overlap partly true + HOW ALLIANCES END', (lt, d, t, st) => {
      K.page(0.006, 14);
      const p = eo(seg(lt, 0.1, 0.9)), dx = lerp(420, 190, p);
      ctx.save(); ctx.globalAlpha = 0.75; circle(960 - dx, 470, 300, C.cyan); circle(960 + dx, 470, 300, C.pink); ctx.restore();
      text("STALIN'S STORY", 960 - dx - 110, 320, { font: F.head, weight: '700', size: 40, align: 'center' });
      text("RAHUL'S STORY", 960 + dx + 110, 320, { font: F.head, weight: '700', size: 40, align: 'center' });
      const pt = w('partly', 28) - st, en = w('end', 28) - st;
      pop(seg(lt, pt, pt + 0.4), 960, 480, () => { text('partly', 960, 450, { font: F.marker, size: 58, color: C.ink, align: 'center' }); text('true', 960, 520, { font: F.marker, size: 58, color: C.ink, align: 'center' }); });
      K.stamp('HOW ALLIANCES END', 960, 840, { size: 76, p: seg(lt, en - 0.1, en + 0.7), rot: -0.04 });
    }, { cam: [960, 500], zoom: 0.06 }); cue(w('partly', 28), 'pop', { gain: 0.5 }); cue(w('end', 28) - 0.05, 'stamp'); }

  // ══ CHAPTER 5 ══════════════════════════════════════════════════════
  { const st = shot('S29', 29, 'chapter card 5', (lt) => K.chapter(5, 'What happens next', lt), { still: true, zoom: 0.03 }); cue(st + 0.1, 'type', { dur: 0.6 }); }

  { const st = shot('S30', 30, 'state grid 28, ticks to 14 + counter', (lt, d, t, st) => {
      K.page(0.004, 15);
      head('STATE LEGISLATURES THAT MUST APPROVE', 140, 54);
      const f = w('fourteen', 30) - st;
      K.stateGrid(760, 540, 28, 14, seg(lt, f - 0.4, f + 1.4), { cols: 7, size: 100 });
      K.counter(1560, 470, 0, 14, seg(lt, f - 0.4, f + 1.4), { size: 220, color: C.red });
      text('of 28', 1560, 640, { font: F.marker, size: 80, color: C.pink, align: 'center', p: seg(lt, f + 0.6, f + 1.2) });
    }, { zoom: 0.04 }); cue(w('fourteen', 30) - 0.4, 'marker', { dur: 1.6, gain: 0.5 }); }

  { const st = shot('S31', 31, 'road ahead: states -> assent -> commission -> drafts/objections/hearings', (lt, d, t, st) => {
      K.desk(); glow(960, 560, 900, 'rgba(142,63,214,0.35)');
      const pts = [[180, 820], [560, 680], [960, 740], [1360, 560], [1760, 440]];
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#3B1E58'; ctx.lineWidth = 90; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore();
      ctx.setLineDash([30, 26]); hand(pts, C.yellow, 6, 1, 3101, 0.3); ctx.setLineDash([]);
      const ms = [['STATES\n14 of 28', C.cyan, 0.2], ["PRESIDENT'S\nASSENT", C.yellow, w("president's", 31) - st], ['DELIMITATION\nCOMMISSION', C.pink, w('commission', 31) - st], ['DRAFTS,\nOBJECTIONS,\nHEARINGS', '#C9A2F2', w('drafts', 31) - st]];
      ms.forEach(([lab, col, at], k) => { const [px, py] = pts[k + 1]; pop(seg(lt, at, at + 0.4), px, py - 160, () => { hand([[px, py], [px, py - 100]], C.white, 6, 1, 3110 + k, 0.5); K.sticky(px, py - 270, lab, { rot: (k % 2 ? 0.05 : -0.05), s: 0.85, color: col }); }); });
      const prog = eio(seg(lt, 0.2, d - 0.6)) * 3.999, i0 = Math.floor(prog), f0 = prog - i0;
      const cx = lerp(pts[i0][0], pts[i0 + 1][0], f0), cy = lerp(pts[i0][1], pts[i0 + 1][1], f0);
      ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.roundRect(cx - 70, cy - 40, 140, 64, 14); ctx.fill(); circle(cx - 40, cy + 26, 15, C.ink); circle(cx + 40, cy + 26, 15, C.ink);
      text('THE BILL', cx, cy - 8, { font: F.head, weight: '700', size: 30, color: C.ink, align: 'center' });
    }, { cam: [960, 540], zoom: 0.04 }); cue(w("president's", 31), 'pop', { gain: 0.4 }); cue(w('commission', 31), 'pop', { gain: 0.4 }); cue(w('drafts', 31), 'pop', { gain: 0.4 }); }

  { const st = shot('S32', 32, 'Winter Session calendar strip 21-30 Dec highlighted', (lt, d, t, st) => {
      K.page(-0.004, 16);
      head('WINTER SESSION OF PARLIAMENT', 140, 60, C.red);
      const a = w('twenty', 32) - st, b = w('thirtieth', 32) - st;
      for (let dd = 15; dd <= 31; dd++) {
        const i = dd - 15, x = 210 + (i % 9) * 185, y = 380 + Math.floor(i / 9) * 230, on = dd >= 21 && dd <= 30 && lt > a + (dd - 21) * ((b - a) / 9);
        ctx.fillStyle = on ? (dd % 2 ? C.pink : C.red) : C.white; ctx.fillRect(x - 75, y - 85, 150, 170); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x - 75, y - 85, 150, 170);
        text(String(dd), x, y + 10, { font: F.head, weight: '700', size: 80, color: on ? C.white : C.ink, align: 'center' });
      }
      text('DECEMBER 2026', 960, 870, { font: F.head, weight: '700', size: 48, align: 'center', spacing: 8 });
      pop(seg(lt, b + 0.3, b + 0.8), 1600, 640, () => K.sticky(1600, 640, 'the next\ntest', { rot: 0.08, s: 0.8, color: C.yellow }));
    }, { zoom: 0.04 }); cue(w('twenty', 32), 'marker', { dur: 1.2, gain: 0.5 }); }

  { const st = shot('S33', 33, 'strategy table without RJD + NCP(SP); NCP(SP) "still in" sticky', (lt, d, t, st) => {
      K.desk();
      const wo = w('without', 33) - st, sl = w('still', 33) - st, o = seg(lt, wo - 0.2, wo + 1.2);
      K.roundTable(860, 560, 420, 165, [{ tag: 'INC' }, { tag: 'TMC' }, { tag: 'SP' }, { tag: 'RJD', out: o * 0.35, color: C.pink }, { tag: 'NCP(SP)', out: o * 0.35, color: C.pink }, { tag: 'AAP' }, { tag: 'SS(UBT)' }, { tag: 'JMM' }], { label: 'STRATEGY TALKS' });
      pop(seg(lt, sl - 0.2, sl + 0.3), 1600, 280, () => K.sticky(1600, 280, 'NCP(SP):\nstill in the\nalliance', { rot: 0.07, s: 0.95, color: C.yellow }));
    }, { cam: [960, 520], zoom: 0.05 }); cue(w('without', 33), 'slide', { dur: 1.2, gain: 0.5 }); cue(w('still', 33) - 0.2, 'pop', { gain: 0.5 }); }

  { const st = shot('S34', 34, 'two DISQUALIFY petitions (TMC, AAP) slide in', (lt, d, t, st) => {
      K.page(0.006, 17);
      const dq = w('disqualification', 34) - st;
      [['FROM: TMC', 'about its own MP who voted yes', 560, -0.05, C.cyan], ['FROM: AAP', 'about its own MP who voted yes', 1360, 0.05, C.yellow]].forEach(([a, b, x, r, col], i) => {
        const y = lerp(1400, 480, eo(seg(lt, dq - 0.4 + i * 0.3, dq + 0.3 + i * 0.3)));
        sheet(x, y, 640, 620, { seed: 340 + i, color: C.white, torn: '', rot: r });
        ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.fillStyle = col; ctx.fillRect(-320, -310, 640, 110);
        text('PETITION', 0, -255, { font: F.head, weight: '700', size: 64, color: C.ink, align: 'center', spacing: 6 });
        text('DISQUALIFY', 0, -110, { font: F.head, weight: '700', size: 84, color: C.red, align: 'center' });
        text(a, 0, 10, { font: F.type, size: 44, align: 'center' }); text(b, 0, 80, { font: F.type, size: 30, align: 'center' });
        for (let k = 0; k < 4; k++) { ctx.fillStyle = 'rgba(40,36,30,0.25)'; ctx.fillRect(-250, 150 + k * 32, 500 * (k === 3 ? 0.6 : 1), 10); }
        ctx.restore();
      });
    }, { zoom: 0.04 }); cue(w('disqualification', 34) - 0.4, 'slide', { dur: 0.9, gain: 0.5 }); }

  { const st = shot('S35', 35, "Speaker's in-tray + clock spinning + snail", (lt, d, t, st) => {
      K.desk(); glow(700, 500, 700, 'rgba(255,214,10,0.25)');
      ctx.fillStyle = C.kraft; ctx.fillRect(360, 520, 680, 260); ctx.fillStyle = C.kraftDark; ctx.fillRect(360, 740, 680, 40);
      for (let i = 0; i < 2; i++) sheet(700 + i * 16, 520 - i * 14, 560, 120, { seed: 350 + i, color: C.white, torn: '', rot: 0.02 - i * 0.04 });
      text("THE SPEAKER'S DESK", 700, 860, { font: F.head, weight: '700', size: 54, color: C.white, align: 'center', spacing: 4 });
      text('IN', 700, 660, { font: F.head, weight: '700', size: 90, color: C.white, align: 'center' });
      const lg = w('long', 35) - st;
      circle(1420, 420, 200, C.white);
      K.clock(1420, 420, 200, seg(lt, 0, d) * 0.9);
      K.snail(1420, 820, 0.9, seg(lt, lg, lg + 1.0));
      text('this can take a while', 1420, 140, { font: F.marker, size: 56, color: C.yellow, align: 'center', p: seg(lt, lg, lg + 0.8) });
    }, { zoom: 0.05 }); cue(w('speaker', 35), 'thud', { gain: 0.4 }); }

  { const st = shot('S36', 36, 'door with IN?/OUT? sign flipping; RJD + NCP(SP) on the threshold', (lt, d, t, st) => {
      K.desk(); glow(800, 480, 800, 'rgba(255,62,165,0.3)');
      ctx.fillStyle = '#2A1240'; ctx.fillRect(540, 140, 520, 760); ctx.fillStyle = C.yellow; ctx.fillRect(560, 160, 480, 740);
      ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(560, 160, 480, 740); circle(980, 540, 20, C.ink);
      const o0 = wx('out', 36) - st, ph = lt < o0 ? 0 : 1, flip = Math.max(0.05, Math.abs(Math.cos(clamp((lt - o0) / 0.4) * Math.PI)));
      ctx.save(); ctx.translate(800, 330); ctx.scale(lt > o0 && lt < o0 + 0.4 ? flip : 1, 1); ctx.fillStyle = ph ? C.pink : C.red; ctx.fillRect(-170, -70, 340, 140); text(ph ? 'OUT?' : 'IN?', 0, 4, { font: F.head, weight: '700', size: 96, color: C.white, align: 'center' }); ctx.restore();
      tagPerson(1300, 600, 1.8, C.inkSoft, 61, 'RJD', 40); tagPerson(1580, 600, 1.8, C.inkSoft, 62, 'NCP(SP)', 40);
      const cg = w('congress', 36) - st, dc = w('decide', 36) - st;
      K.card(1440, 240, 640, 200, 'THE CONGRESS SAYS:', ['alliance leaders decide'], { rot: 0.03, p: seg(lt, cg, dc + 0.6), size: 40 });
    }, { zoom: 0.05 }); cue(wx('out', 36), 'pop', { gain: 0.6 }); }

  { const st = shot('S37', 37, 'looming 2029 rising like a giant shadow', (lt, d, t, st) => {
      K.desk();
      const lm = w('looming', 37) - st, r = eo(seg(lt, lm - 0.4, lm + 1.6)), el = w('election', 37) - st;
      glow(960, 600, 900, `rgba(255,62,165,${(0.45 * r).toFixed(3)})`);
      if (r > 0) text('2029', 960, lerp(700, 500, r), { font: F.head, weight: '700', size: lerp(120, 460, r), color: C.yellow, align: 'center', spacing: 10 });
      for (let i = 0; i < 9; i++) K.person(400 + i * 140, 880, 0.9, C.ink, 70 + i);
      pop(seg(lt, el, el + 0.5), 960, 150, () => label('NEXT GENERAL ELECTION', 960, 150, 56, C.white));
    }, { cam: [960, 540], zoom: 0.06 }); cue(w('looming', 37), 'slide', { dur: 1.6, gain: 0.5 }); }

  { const st = shot('S38', 38, 'the new map: 824-seat chamber, one third for women', (lt, d, t, st) => {
      K.page(0.006, 18);
      const b = w('bigger', 38) - st, th = w('third', 38) - st;
      { const nn = Math.round(lerp(543, 824, eio(seg(lt, b - 0.8, b + 0.6)))); K.hemicycle(760, 820, 600, nn, { base: Math.round(lerp(nn, 549, eo(seg(lt, th, th + 1.2)))), rows: 15, show: 1 }); }
      K.counter(760, 720, 543, 824, seg(lt, b - 0.8, b + 0.6), { size: 130, color: C.ink, hideAtZero: false });
      text('SEATS', 760, 810, { font: F.head, weight: '700', size: 40, align: 'center', spacing: 6 });
      pop(seg(lt, th, th + 0.5), 1640, 420, () => K.sticky(1640, 420, '1 in 3\nseats for\nwomen', { rot: 0.07, s: 0.95, color: C.pink }));
      note('pink = reserved', 1640, 640, { size: 30 }); note('for women', 1640, 680, { size: 30 });
    }, { cam: [960, 520], zoom: 0.05 }); cue(w('bigger', 38) - 0.8, 'marker', { dur: 1.2, gain: 0.5 }); cue(w('third', 38), 'pop', { gain: 0.5 }); }

  // ══ RECAP (one evolving shot, lines 39-43) ══
  { const st = shot('S39', 39, 'RECAP card, four rows ticked as said', (lt, d, t, st) => {
      K.page(0.004, 19);
      sheet(960, 510, 1500, 800, { seed: 391, color: C.white, torn: 't', lines: true });
      text('RECAP', 300, 170, { font: F.head, weight: '700', size: 80, color: C.red, p: seg(lt, 0, 0.5), spacing: 6 });
      const rows = [['April: lost.  December: won.', 'april', 40, 'with help from parties that promised to stop it'], ["Tamil Nadu's oldest alliance broke", 'tamil', 41, 'over ministers, then over maps'], ['9 MPs recorded YES', 'nine', 42, 'several say they pressed no'], ['The leadership question', 'alliance', 43, 'now asked out loud']];
      rows.forEach(([a, k, ln, sub], i) => { const at = w(k, ln) - st, y = 300 + i * 160; if (lt < at - 0.2) return;
        circle(330, y, 40, [C.red, C.pink, C.cyan, C.yellow][i]); text(String(i + 1), 330, y + 2, { font: F.head, weight: '700', size: 52, color: C.white, align: 'center' });
        text(a, 410, y - 18, { font: F.head, weight: '700', size: 60, p: seg(lt, at - 0.2, at + 0.8) });
        text(sub, 410, y + 42, { font: F.marker, size: 40, color: C.red, p: seg(lt, at + 0.8, at + 1.6) });
        K.tick(1600, y, 1.1, seg(lt, Le(ln) - st - 0.6, Le(ln) - st - 0.2)); });
    }, { cam: [960, 500], zoom: 0.04 });
    [40, 41, 42, 43].forEach((ln) => cue(Le(ln) - 0.6, 'marker', { dur: 0.4, gain: 0.5 })); }

  { const st = shot('S44', 44, 'chamber grows 543 -> 824, "fifty percent bigger"', (lt, d, t, st) => {
      K.desk(); glow(960, 700, 900, 'rgba(255,62,165,0.45)');
      const f = w('fifty', 44) - st, n = Math.round(lerp(543, 824, eio(seg(lt, f - 0.3, f + 1.2)))), bg = w('bigger', 44) - st;
      K.hemicycle(960, 860, 700, n, { base: 543, rows: 14, show: 1 });
      K.counter(960, 760, 543, 824, seg(lt, f - 0.3, f + 1.2), { size: 190, color: C.yellow, hideAtZero: false });
      pop(seg(lt, bg, bg + 0.4), 960, 130, () => label('+50% BIGGER', 960, 130, 80, C.yellow));
    }, { cam: [960, 520], zoom: 0.05 }); cue(w('fifty', 44) - 0.3, 'marker', { dur: 1.4, gain: 0.6 }); }

  { const st = shot('S45', 45, 'joke: the alliance in one shrinking room, two slide out', (lt, d, t, st) => {
      K.page(0.004, 20);
      const op = w('opposite', 45) - st, rm = w('room', 45) - st, shrink = lerp(1, 0.8, eio(seg(lt, op, op + 2.0)));
      const rw = 1100 * shrink, rh = 600 * shrink;
      hand([[960 - rw / 2, 500 - rh / 2], [960 + rw / 2, 500 - rh / 2], [960 + rw / 2, 500 + rh / 2], [960 - rw / 2, 500 + rh / 2], [960 - rw / 2, 500 - rh / 2]], C.ink, 9, seg(lt, 0, 0.8), 4501, 1);
      text('ONE ROOM', 960, 500 - rh / 2 - 50, { font: F.head, weight: '700', size: 60, color: C.red, align: 'center', spacing: 6 });
      const tags = ['INC', 'TMC', 'SP', 'DMK', 'RJD', 'NCP(SP)', 'AAP', 'JMM', 'SS(UBT)'];
      tags.forEach((tg, i) => { const x = 960 + ((i % 5) - 2) * 200 * shrink + (i >= 5 ? 100 * shrink : 0), y = 420 + Math.floor(i / 5) * 210 * shrink; const out = (i === 4 || i === 5) ? eo(seg(lt, rm - 0.4, rm + 0.6)) * (i === 4 ? -700 : 700) : 0; K.person(x + out, y, 1.1, POPC[i % 6], 80 + i); label(tg, x + out, y + 80, 26); });
      pop(seg(lt, rm, rm + 0.5), 1660, 230, () => K.sticky(1660, 230, 'still\nfits?', { rot: 0.08, s: 0.9, color: C.yellow }));
    }, { cam: [960, 480], zoom: 0.05 }); cue(w('room', 45), 'pop', { gain: 0.6 }); }

  { const st = shot('S46', 46, 'outro: Next Week logo + sign-off', (lt, d, t, st) => {
      fillAll(C.black); glow(960, 420, 900, 'rgba(142,63,214,0.7)');
      const p = seg(lt, 0, 0.4), s = lerp(1.6, 1, eob(p));
      if (IMG.logo) { ctx.save(); ctx.globalAlpha = clamp(p * 3); ctx.translate(960, 400); ctx.scale(s, s); ctx.drawImage(IMG.logo, -200, -200, 400, 400); ctx.restore(); }
      K.circleMark(960, 400, 236, 232, seg(lt, 0.3, 0.9), C.yellow, 9, 77);
      text('THIS WAS NEXT WEEK', 960, 720, { font: F.head, weight: '700', size: 90, color: C.white, align: 'center', spacing: 6, p: seg(lt, 0.4, 1.2) });
      text('satire based on reported facts · sources in the description', 960, 820, { font: F.type, size: 34, color: C.brandLight, align: 'center', p: seg(lt, 1.0, 2.0) });
    }, { still: true, zoom: 0.03 }); cue(st + 0.15, 'stamp', { gain: 0.6 }); cue(st + 0.35, 'sting'); }

  // source chips on shots with numbers or reported facts
  const SRC = { S02: 'Outlook, The Wire, 13 Jan 2024', S03: 'Lok Sabha; ECI 2024', S04: 'Election Commission of India', S05: 'Election Commission of India, 2024',
    S06: 'Election Commission of India, 2024', S09: 'The Tribune, Outlook, 3 Dec 2026', S11: 'The Tribune, Outlook, 3 Dec 2026', S12: 'The Tribune, Outlook, 3 Dec 2026',
    S13: 'The Tribune, Outlook, 3 Dec 2026', S14: 'Deccan Herald, 2 Dec 2026', S15: 'Deccan Herald, 2 Dec 2026', S18: 'Avenue Mail, The News Mill (ANI), Dec 2026',
    S19: 'The News Mill (ANI), Particle, Dec 2026', S20: 'The News Mill (ANI), 6 Dec 2026', S25: 'Outlook, The Wire, Jan 2024', S26: 'Outlook, Deccan Herald, 29 Nov 2026',
    S27: 'Outlook, Daily Jagran, 4 Dec 2026', S30: 'PRS Legislative Research', S32: 'The Federal, Pragativadi, 6 Dec 2026', S33: 'The Federal / Hindustan Times, 6 Dec 2026',
    S34: 'Deccan Herald, 2 Dec 2026', S36: 'The Quint, Deccan Herald, 4 Dec 2026', S38: 'PRS Legislative Research', S44: 'PRS Legislative Research' };
  for (const s of S) if (SRC[s.id]) { const f = s.draw, src = SRC[s.id]; s.draw = (lt, d, t) => { f(lt, d, t); ctx.setTransform(1, 0, 0, 1, 0, 0); K.source(src, seg(lt, 0.4, 0.9)); }; }
  return { shots: S, cues: CUES };
}
