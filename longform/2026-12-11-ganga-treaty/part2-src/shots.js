// PART 2 of "India and Bangladesh's 30-Year River Deal Runs Out. Now What?" — the shot list (chapters 4-5 + recap).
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
  const shot = (id, line, note, draw, o = {}) => { const st = cut(line); add({ id, at: st, note, draw: (lt, d, t) => draw(lt, d, t, st), ...o }); cue(st, 'paper', { gain: 0.8 }); return st; };
  const pop = (p, x, y, fn) => { if (p <= 0) return; const s = lerp(0.6, 1, eob(clamp(p))); ctx.save(); ctx.globalAlpha = clamp(p * 3); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); fn(); ctx.restore(); };
  const head = (str, y = 140, size = 60, color = C.ink, p = 1) => text(str, 960, y, { font: F.head, weight: '700', size, color, align: 'center', spacing: 4, p });
  const note = (str, x, y, o = {}) => text(str, x, y, { font: F.type, size: 26, color: C.inkSoft, align: 'center', ...o });
  const tagBox = (str, x, y, { size = 40, fg = C.ink, bg = C.white, p = 1 } = {}) => pop(p, x, y, () => { const tw = measure(str, F.head, size, '700') + 40 + str.length * 2; ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x - tw / 2 + 6, y - size * 0.75 + 8, tw, size * 1.5); ctx.fillStyle = bg; ctx.fillRect(x - tw / 2, y - size * 0.75, tw, size * 1.5); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x - tw / 2, y - size * 0.75, tw, size * 1.5); text(str, x, y + 2, { font: F.head, weight: '700', size, color: fg, align: 'center', spacing: 2 }); });
  const tagPerson = (x, y, s, color, seed, tag, tsize = 34) => { K.person(x, y, s, color, seed); if (tag) tagBox(tag, x, y + 48 * s + tsize * 0.75 + 8, { size: tsize }); };
  const glow = (x, y, r, rgb, a = 0.45) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400); };
  const banner = (str, y, p, { bg = C.yellow, fg = C.ink, size = 82, wd = 1440, rot = -0.02 } = {}) => pop(p, 960, y, () => { ctx.save(); ctx.translate(960, y); ctx.rotate(rot); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-wd / 2 + 10, -size * 0.85 + 12, wd, size * 1.7); ctx.fillStyle = bg; ctx.fillRect(-wd / 2, -size * 0.85, wd, size * 1.7); ctx.restore(); text(str, 960, y + 4, { font: F.head, weight: '700', size, color: fg, align: 'center', rot }); });
  const IN = C.red, BD = '#0E9FB8';    // country label inks (purple pen / deep cyan), never party colours
  const nameplate = (x, y, top, name, { w: nw = 760, size = 72, rot = 0, color = C.white } = {}) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-nw / 2 + 10, -90, nw, 200); ctx.fillStyle = color; ctx.fillRect(-nw / 2, -100, nw, 200); ctx.fillStyle = C.kraft; ctx.fillRect(-nw / 2, 64, nw, 36); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(-nw / 2, -100, nw, 200); ctx.restore();
    text(top, x, y - 52, { font: F.type, size: 34, align: 'center', rot }); text(name, x, y + 18, { font: F.head, weight: '700', size, align: 'center', rot, maxW: nw - 40 }); };
  const xbox = (x, y, s, p, ok) => { ctx.fillStyle = C.white; ctx.fillRect(x - 34 * s, y - 34 * s, 68 * s, 68 * s); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(x - 34 * s, y - 34 * s, 68 * s, 68 * s); if (ok) K.tick(x, y, s, p, C.red); else K.cross(x, y, s * 0.8, p, C.pink); };

  // ── the schematic river map (not a political map), same as Part 1 ──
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
      ctx.restore();
    }
  };

  // ══ CHAPTER 4 ══════════════════════════════════════════════════════
  { const st = shot('S00', 0, 'chapter card 4', (lt) => K.chapter(4, 'The politics back home', lt), { still: true, zoom: 0.03 }); cue(st + 0.15, 'type', { dur: 0.6 }); }

  { const st = shot('S01', 1, 'map: BIHAR zone glows upstream of Farakka, river runs right across it', (lt, d, t, st) => {
      K.desk(); glow(420, 330, 700, '255,214,10', 0.35); glow(1030, 410, 400, '255,62,165', 0.35);
      riverMap(lt, { p: 1, split: 0.38, labels: 1, border: 1, barrage: 1, kolkata: 1, base: 100 });
      const bh = w('bihar', 1) - st, up = w('upstream', 1) - st;
      ctx.save(); ctx.globalAlpha = 0.55 * seg(lt, bh - 0.2, bh + 0.4); ctx.fillStyle = C.yellow; ctx.fillRect(180, 170, 700, 300); ctx.restore();
      ctx.setLineDash([18, 12]); hand([[180, 170], [880, 170], [880, 470], [180, 470], [180, 170]], C.ink, 6, seg(lt, bh - 0.2, bh + 0.8), 9001, 1); ctx.setLineDash([]);
      tagBox('BIHAR', 530, 220, { size: 64, bg: C.yellow, p: seg(lt, bh, bh + 0.4) });
      K.arrow(880, 250, 1000, 370, seg(lt, up, up + 0.6), C.pink, 9, -0.3);
      text('upstream of Farakka', 1260, 200, { font: F.marker, size: 54, color: C.pink, align: 'center', p: seg(lt, up, up + 0.6) });
    }, { cam: [700, 420], zoom: 0.08 }); cue(w('bihar', 1), 'pop', { gain: 0.5 }); }

  { const st = shot('S02', 2, 'Sanjay Kumar Jha (faceless) + quote card "stolen for 30 years"', (lt, d, t, st) => {
      K.desk(); glow(1100, 450, 900, '255,62,165', 0.4);
      tagPerson(380, 600, 2.6, '#C9A2F2', 5, 'SANJAY KUMAR JHA · JD(U)', 32);
      const sl = w('stolen', 2) - st, tr = w('transferred', 2) - st;
      K.card(1170, 400, 1120, 420, 'HE SAID, IN SEPTEMBER:', ['"Bihar\'s water has been', 'stolen for 30 years"'], { p: seg(lt, 0.4, sl + 0.4), size: 62, rot: -0.02 });
      K.highlight(636, 387, 250, 72, seg(lt, sl, sl + 0.5));
      text('...and transferred to Bangladesh', 1170, 740, { font: F.marker, size: 54, color: C.yellow, align: 'center', p: seg(lt, tr - 0.2, tr + 0.6) });
      note('as reported by ThePrint (PTI)', 1170, 830, { color: C.white, size: 28 });
    }, { zoom: 0.05 }); cue(w('stolen', 2), 'marker', { dur: 0.5 }); }

  { const st = shot('S03', 3, 'HIS CLAIM stamp; silt piles up behind barrage, flood water spreads on the Bihar side', (lt, d, t, st) => {
      K.page(0.004, 1);
      const cl = w('claim', 3) - st, sl = w('silt', 3) - st, fl = w('floods', 3) - st;
      K.stamp('HIS CLAIM', 1500, 200, { size: 90, p: seg(lt, cl - 0.1, cl + 0.5), rot: 0.08 });
      const fw = eo(seg(lt, fl - 0.4, fl + 1.2));
      if (fw > 0) { ctx.save(); ctx.globalAlpha = 0.55; ctx.fillStyle = C.cyan; ctx.beginPath(); ctx.ellipse(520, 560, 380 * fw + 40, 140 * fw + 20, 0, 0, TAU); ctx.fill(); ctx.restore(); text('FLOODS WORSE?', 520, 380, { font: F.head, weight: '700', size: 64, color: C.red, align: 'center', p: seg(lt, fl, fl + 0.5) }); }
      K.river([[120, 560], [1100, 560]], 120, { flow: 0.6 }); K.river([[1180, 560], [1800, 600]], 60, { flow: 1.4 });
      K.barrage(1140, 560, 1.1, { gates: 6, open: 0.4 });
      const n = Math.floor(seg(lt, sl - 0.3, sl + 2.0) * 60);
      for (let i = 0; i < n; i++) { const x = 1060 - (i % 15) * 26 - rnd(i) * 10, y = 640 - Math.floor(i / 15) * 22 - rnd(i + 3) * 8; circle(x, y, 11, i % 3 ? '#7B2FD0' : C.coral); }
      text('SILT', 880, 760, { font: F.marker, size: 66, color: '#7B2FD0', align: 'center', p: seg(lt, sl, sl + 0.4) });
      tagBox('BIHAR SIDE', 400, 820, { size: 44 }); tagBox('FARAKKA', 1140, 300, { size: 44, bg: C.yellow });
    }, { zoom: 0.05 }); cue(w('claim', 3), 'stamp'); cue(w('silt', 3), 'slide', { dur: 1.2, gain: 0.4 }); }

  { const st = shot('S04', 4, 'social post card (no logos): "Today is a significant day for Bihar." 11 Dec', (lt, d, t, st) => {
      K.desk(); glow(960, 450, 900, '142,63,214', 0.5);
      const y = lerp(-400, 470, eo(seg(lt, 0, 0.6)));
      K.post(960, y, 1300, 'SANJAY KUMAR JHA · JD(U)', '"Today is a significant\nday for Bihar."', { p: seg(lt, 0.5, 2.2), size: 76, date: 'post, 11 December 2026 · via ThePrint' });
      const sg = w('significant', 4) - st; K.underline(370, 1120, y + 115, seg(lt, sg, sg + 0.5), C.pink, 9);
      pop(seg(lt, 0.8, 1.2), 1600, 180, () => K.calendar(1600, 180, 'Dec', 11, { s: 0.8, rot: 0.08, year: '2026' }));
    }, { zoom: 0.06 }); cue(st + 0.5, 'type', { dur: 1.4 }); }

  { const st = shot('S05', 5, 'WHY card: "not being renewed in its present form" + "That is what Bihar had asked for" big tick', (lt, d, t, st) => {
      K.page(-0.004, 2);
      const pf = w('present', 5) - st, ak = w('asked', 5) - st;
      head('HIS REASON', 150, 70, C.red, seg(lt, 0, 0.4));
      text('"it is not being renewed', 960, 320, { font: F.type, size: 70, align: 'center', p: seg(lt, 0.3, pf - 0.3) });
      text('in its present form."', 960, 420, { font: F.type, size: 70, align: 'center', p: seg(lt, pf - 0.5, pf + 0.3) });
      K.highlight(600, 420, 720, 80, seg(lt, pf, pf + 0.5));
      pop(seg(lt, ak - 0.2, ak + 0.4), 960, 660, () => { sheet(960, 660, 1250, 200, { color: C.yellow, seed: 7, torn: '', rot: -0.02 }); text('"That is what Bihar had asked for"', 960, 660, { font: F.marker, size: 66, color: C.ink, align: 'center', rot: -0.02 }); });
      K.tick(1640, 640, 2.2, seg(lt, ak + 0.5, ak + 0.9), C.red);
      note('Jha, 11 Dec 2026, as reported by ThePrint', 960, 860);
    }, { zoom: 0.05 }); cue(w('asked', 5), 'pop', { gain: 0.5 }); }

  { const st = shot('S06', 6, 'river with 5 Indian basin-state buckets, each gets a "?" share first', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '34,211,238', 0.35);
      K.river([[100, 300], [500, 360], [900, 300], [1300, 380], [1820, 320]], 80, { p: seg(lt, 0, 0.8) });
      const sts = ['UTTARAKHAND', 'UTTAR PRADESH', 'BIHAR', 'JHARKHAND', 'WEST BENGAL'];
      const ws = w('water', 6) - st;
      sts.forEach((s, i) => { const x = 250 + i * 355, p = seg(lt, 0.4 + i * 0.25, 0.8 + i * 0.25); pop(p, x, 600, () => { K.bucket(x, 600, 0.85, { fill: 0.2 + 0.5 * eo(seg(lt, ws + i * 0.2, ws + 1 + i * 0.2)) }); text(s, x, 760, { font: F.head, weight: '700', size: 38, color: C.white, align: 'center' }); text('?', x + 100, 500, { font: F.marker, size: 80, color: C.yellow, align: 'center' }); }); });
      banner('FIRST: SHARE IT AT HOME', 140, seg(lt, 0.3, 0.8), { size: 70, wd: 1200, bg: C.yellow });
      note("states along the Ganga · Jha's demand: settle their allocation first", 960, 880, { color: C.white, size: 28 });
    }, { zoom: 0.04 }); cue(w('water', 6), 'slide', { dur: 1.0, gain: 0.4 }); }

  { const st = shot('S07', 7, '1996 nameplates: DELHI United Front coalition / PATNA Lalu Prasad; sticky NOW A RIVAL', (lt, d, t, st) => {
      K.page(0.004, 3);
      head('IN 1996', 150, 90, C.red, seg(lt, 0, 0.4));
      const dl = w('delhi', 7) - st, bh = w('bihar', 7) - st, rv = w('rival', 7) - st;
      pop(seg(lt, dl - 0.2, dl + 0.3), 560, 430, () => nameplate(560, 430, 'DELHI', 'UNITED FRONT COALITION', { w: 780, size: 58, rot: -0.03 }));
      pop(seg(lt, bh - 0.2, bh + 0.3), 1360, 640, () => nameplate(1360, 640, 'BIHAR (PATNA)', 'LALU PRASAD', { w: 700, size: 78, rot: 0.03 }));
      pop(seg(lt, rv - 0.2, rv + 0.3), 520, 760, () => K.sticky(520, 760, 'now a rival\nof his party', { rot: -0.06, s: 0.8, color: C.cyan }));
      note('historical record', 1580, 880, { size: 26 });
    }, { zoom: 0.05 }); cue(w('delhi', 7), 'pop', { gain: 0.4 }); cue(w('bihar', 7), 'pop', { gain: 0.4 }); }

  { const st = shot('S08', 8, 'joke: folder BLAME THE SIGNATORIES, stamp NEVER NEEDS RENEWING', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 900, '255,214,10', 0.35);
      K.folder(960, 500, 'BLAME THE SIGNATORIES', { w: 980, h: 560, color: C.kraft, sub: 'valid: forever', rot: -0.02 });
      for (let i = 0; i < 3; i++) K.arrow(260 + i * 60, 860, 560 + i * 120, 620, seg(lt, 0.3 + i * 0.2, 0.8 + i * 0.2), [C.pink, C.yellow, C.cyan][i], 9, 0.2 - i * 0.1, 9100 + i);
      const rn = w('renewing', 8) - st; K.stamp('NEVER NEEDS RENEWING', 1060, 230, { size: 74, p: seg(lt, rn - 0.2, rn + 0.5), rot: -0.05 });
    }, { zoom: 0.05 }); cue(w('renewing', 8) - 0.1, 'stamp'); }

  { const st = shot('S09', 9, 'map zooms to Farakka: WEST BENGAL hosts the barrage', (lt, d, t, st) => {
      K.desk(); glow(1030, 420, 700, '255,62,165', 0.45);
      riverMap(lt, { p: 1, split: 0.38, labels: 1, border: 1, barrage: 1, kolkata: 1, base: 100 });
      const ho = w('hosts', 9) - st, wb = w('west', 9) - st;
      ctx.save(); ctx.globalAlpha = 0.45 * seg(lt, wb - 0.2, wb + 0.4); ctx.fillStyle = C.pink; ctx.fillRect(760, 380, 400, 540); ctx.restore();
      tagBox('WEST BENGAL', 760, 240, { size: 62, bg: C.yellow, p: seg(lt, wb, wb + 0.4) });
      K.barrage(1030, 410, 1.0, { rot: 0.35, gates: 6, open: 0.5, p: seg(lt, ho - 0.2, ho + 0.3) });
      K.circleMark(1030, 410, 170, 190, seg(lt, ho, ho + 0.6), C.yellow);
    }, { cam: [1000, 440], zoom: 0.1 }); cue(w('hosts', 9), 'marker', { dur: 0.5 }); }

  { const st = shot('S10', 10, 'letter June 2024 from the then West Bengal CM to the PM: highlight "neither acceptable nor desirable"', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 900, '142,63,214', 0.4);
      const y = lerp(-500, 480, eo(seg(lt, 0, 0.7))), ds = w('desirable', 10) - st, ju = w('june', 10) - st, tk = w('talks', 10) - st;
      sheet(900, y, 1300, 780, { color: C.white, seed: 93, torn: '' });
      text('FROM: CHIEF MINISTER, WEST BENGAL', 300, y - 300, { font: F.type, size: 36, color: C.inkSoft });
      text('MAMATA BANERJEE', 300, y - 235, { font: F.head, weight: '700', size: 70 });
      text('TO: THE PRIME MINISTER', 300, y - 150, { font: F.type, size: 40 });
      text('Talks without West Bengal are', 300, y - 30, { font: F.type, size: 50, p: seg(lt, 1.0, 2.2) });
      K.highlight(290, y + 60, 1080, 74, seg(lt, ds - 0.4, ds + 0.4));
      text('"neither acceptable nor desirable"', 300, y + 60, { font: F.type, size: 54, p: seg(lt, 2.2, Math.min(ds, 4.5)) });
      pop(seg(lt, ju - 0.2, ju + 0.3), 1450, y - 260, () => K.sticky(1450, y - 230, 'JUNE\n2024', { rot: 0.06, s: 0.8, color: C.yellow }));
      note('as reported by ThePrint, Scroll, Deccan Herald', 300, y + 320, { size: 26, align: 'left' });
    }, { cam: [960, 480], zoom: 0.05 }); cue(w('desirable', 10) - 0.4, 'marker', { dur: 0.8 }); }

  { const st = shot('S11', 11, "THE CENTRE card: denied; 'the state was consulted'", (lt, d, t, st) => {
      K.page(-0.006, 4);
      const dn = w('denied', 11) - st, cn = w('consulted', 11) - st;
      tagBox('THE CENTRE', 960, 180, { size: 66, fg: IN, p: seg(lt, 0, 0.3) });
      K.stamp('DENIED', 700, 480, { size: 150, p: seg(lt, dn - 0.1, dn + 0.5), rot: -0.1, color: C.red });
      pop(seg(lt, cn - 0.3, cn + 0.3), 1320, 560, () => K.card(1320, 560, 720, 300, 'ITS ACCOUNT:', ['the state', 'was consulted'], { size: 56, rot: 0.03 }));
    }, { zoom: 0.05 }); cue(w('denied', 11), 'stamp'); }

  { const st = shot('S12', 12, 'TEESTA DEAL 2011 folder, near-final; stamp PULLED OUT', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '34,211,238', 0.4);
      K.river([[200, 900], [500, 700], [420, 420], [700, 200]], 60);
      K.folder(1100, 500, 'TEESTA RIVER DEAL · 2011', { w: 900, h: 520, color: '#1FB8D6', sub: 'near-final', rot: 0.02, p: seg(lt, 0, 0.8) });
      const po = w('pulled', 12) - st; K.stamp('PULLED OUT', 1150, 620, { size: 110, p: seg(lt, po - 0.1, po + 0.5), rot: -0.1 });
      tagBox('WEST BENGAL', 1100, 140, { size: 50, bg: C.yellow, p: seg(lt, 0.3, 0.7) });
    }, { zoom: 0.05 }); cue(w('pulled', 12), 'stamp'); }

  { const st = shot('S13', 13, 'joke: form REASON FOR SLOW WATER DIPLOMACY, one box ticked: KOLKATA', (lt, d, t, st) => {
      K.page(0.004, 5);
      sheet(960, 480, 1300, 780, { color: C.white, seed: 41, torn: 't', lines: true });
      text('REASON FOR SLOW WATER DIPLOMACY:', 960, 170, { font: F.head, weight: '700', size: 58, color: C.red, align: 'center', p: seg(lt, 0, 0.6) });
      const kl = w('diplomacy', 13) - st + 0.3;
      [['too complicated', 330], ['the weather', 480], ['KOLKATA', 640]].forEach(([s, y], i) => { const on = i === 2; ctx.fillStyle = C.white; ctx.fillRect(526, y - 34, 68, 68); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(526, y - 34, 68, 68); if (on) K.tick(560, y, 1.2, seg(lt, kl, kl + 0.3), C.red);
        text(s, 660, y, { font: on ? F.head : F.type, weight: on ? '700' : '400', size: on ? 90 : 52, color: C.ink, p: on ? seg(lt, kl - 0.1, kl + 0.3) : seg(lt, 0.6 + i * 0.4, 1.2 + i * 0.4) }); });
      K.circleMark(820, 640, 260, 90, seg(lt, kl + 0.3, kl + 0.9), C.pink);
      note('(illustration)', 1400, 840);
    }, { zoom: 0.05 }); cue(w('diplomacy', 13) + 0.3, 'marker', { dur: 0.6 }); }

  { const st = shot('S14', 14, 'May 2026: ballot box + result card; nameplate CHIEF MINISTER SUVENDU ADHIKARI', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 900, '142,63,214', 0.5);
      const wb = w('west', 14) - st, sv = w('suvendu', 14) - st;
      pop(seg(lt, 0, 0.4), 330, 300, () => K.calendar(330, 300, 'May', 4, { s: 1.0, rot: -0.06, year: '2026' }));
      if (lt < sv - 0.3) { ctx.save(); ctx.translate(900, 600); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-190, -150, 400, 330); ctx.fillStyle = '#E9E2F2'; ctx.fillRect(-200, -160, 400, 330); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.strokeRect(-200, -160, 400, 330); ctx.fillStyle = C.ink; ctx.fillRect(-90, -170, 180, 18); ctx.restore();
        const bp = eo(seg(lt, 0.3, 1.0)); if (bp < 1) sheet(900, lerp(250, 430, bp), 140, 180, { color: C.white, seed: 3, torn: '' }); text('VOTES', 900, 680, { font: F.head, weight: '700', size: 60, align: 'center' });
        pop(seg(lt, wb - 0.2, wb + 0.3), 1450, 500, () => K.card(1450, 500, 680, 300, 'WEST BENGAL, 2026', ['new government:', 'the BJP'], { size: 54, rot: 0.03 })); }
      else pop(seg(lt, sv - 0.3, sv + 0.3), 1000, 560, () => { nameplate(1000, 560, 'CHIEF MINISTER, WEST BENGAL', 'SUVENDU ADHIKARI', { w: 1100, size: 92 }); });
    }, { zoom: 0.05 }); cue(w('suvendu', 14), 'pop', { gain: 0.5 }); }

  { const st = shot('S15', 15, 'three buildings NEW DELHI / KOLKATA / PATNA joined by one line: SAME ALLIANCE', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 900, '255,62,165', 0.4);
      const sm = w('same', 15) - st, kl = w('kolkata', 15) - st, pt = w('patna', 15) - st;
      [[400, 'NEW DELHI', 0.6], [960, 'KOLKATA', 1.3], [1520, 'PATNA', 2.0]].forEach(([x, lab, a]) => K.building(x, 560, 1.3, { kind: 'hall', color: '#C9A2F2', label: lab, labelColor: C.white, p: seg(lt, a - 0.3, a + 0.2) }));
      hand([[400, 330], [960, 300], [1520, 330]], C.yellow, 12, seg(lt, 2.3, 3.0), 9201, 1);
      banner('SAME ALLIANCE', 150, seg(lt, sm, sm + 0.4), { size: 90, wd: 900, bg: C.yellow });
      note('NDA governments in all three · ETV Bharat; Business Standard; Scroll', 960, 890, { color: C.white, size: 26 });
    }, { zoom: 0.05 }); cue(w('same', 15), 'pop', { gain: 0.5 }); cue(w('patna', 15) + 0.2, 'marker', { dur: 0.7 }); }

  { const st = shot('S16', 16, 'joke: THE USUAL EXPLANATION struck out, UNAVAILABLE; then a snail labelled THE HOLD-UP, stamp SURVIVED', (lt, d, t, st) => {
      K.page(-0.004, 6);
      const ho = w('hold-up', 16) - st, sv = w('survived', 16) - st, us = w('usual', 16) - st;
      if (lt < ho - 0.4) {
        sheet(960, 480, 1300, 640, { color: C.white, seed: 41, torn: 't', lines: true });
        text('THE USUAL EXPLANATION:', 960, 250, { font: F.head, weight: '700', size: 60, color: C.red, align: 'center' });
        text('a difficult state government', 960, 420, { font: F.marker, size: 76, color: C.ink, align: 'center', p: seg(lt, us, us + 1.0) });
        K.strike(420, 1500, 420, seg(lt, us + 1.6, us + 2.2), C.pink, 12);
        K.stamp('UNAVAILABLE', 1250, 640, { size: 100, p: seg(lt, us + 2.2, us + 2.8), rot: -0.08 });
      } else {
        K.river([[100, 760], [1820, 760]], 50, { flow: 0.4 });
        const x = lerp(500, 760, seg(lt, ho - 0.4, d));
        K.snail(x, 620, 2.2, 1); tagBox('THE HOLD-UP', x, 360, { size: 56, bg: C.yellow });
        K.stamp('SURVIVED', 1400, 400, { size: 120, p: seg(lt, sv - 0.1, sv + 0.5), rot: 0.08 });
      }
    }, { zoom: 0.05 }); cue(w('usual', 16) + 1.6, 'marker', { dur: 0.5 }); cue(w('survived', 16), 'stamp'); }

  { const st = shot('S17', 17, 'INDIA ALSO POINTS TO: Kolkata Port channel + Farakka power station cooling', (lt, d, t, st) => {
      K.desk(); glow(900, 700, 700, '255,214,10', 0.3);
      riverMap(lt, { p: 1, split: 0.4, labels: 1, border: 1, barrage: 1, kolkata: 1, base: 100 });
      const pt = w('port', 17) - st, pw = w('power', 17) - st;
      tagBox('INDIA ALSO POINTS TO', 520, 150, { size: 52, fg: IN });
      K.circleMark(900, 860, 120, 70, seg(lt, pt, pt + 0.6), C.yellow);
      text('keep the channel open', 330, 790, { font: F.marker, size: 50, color: C.yellow, align: 'center', p: seg(lt, pt + 0.4, pt + 1.0) });
      pop(seg(lt, pw - 0.2, pw + 0.4), 720, 620, () => { K.building(720, 620, 0.8, { kind: 'hall', color: C.coral, label: 'FARAKKA POWER STATION', labelColor: C.white });
        for (let i = 0; i < 3; i++) { const yy = 440 - ((lt * 60 + i * 50) % 120); ctx.globalAlpha = 0.7; circle(760 + i * 26, yy, 26 + i * 5, '#EDE4F7'); ctx.globalAlpha = 1; } });
      K.arrow(990, 450, 850, 560, seg(lt, pw + 0.3, pw + 0.8), C.cyan, 9, 0.2);
      text('needs cooling water', 720, 790, { font: F.marker, size: 46, color: C.cyan, align: 'center', p: seg(lt, pw + 0.6, pw + 1.2) });
    }, { cam: [960, 560], zoom: 0.05 }); cue(w('power', 17), 'pop', { gain: 0.5 }); }

  { const st = shot('S18', 18, 'cross the border: dashed line, picture slides right, arrows flip direction', (lt, d, t, st) => {
      K.page(0.004, 3);
      const ox = lerp(0, -520, eio(seg(lt, 0.2, 1.6)));
      ctx.save(); ctx.translate(ox, 0);
      ctx.setLineDash([26, 18]); hand([[1180, 120], [1180, 900]], C.ink, 6, 1, 9301, 0.8); ctx.setLineDash([]);
      tagBox('INDIA', 700, 200, { size: 56, fg: IN }); tagBox('BANGLADESH', 1700, 200, { size: 56, fg: BD });
      K.arrow(400, 520, 900, 520, 1, C.red, 12, 0); K.arrow(2200, 520, 1500, 520, seg(lt, 1.0, 1.8), C.cyan, 12, 0);
      text('the other way', 1850, 680, { font: F.marker, size: 70, color: C.pink, align: 'center', p: seg(lt, 1.4, 2.0) });
      ctx.restore();
    }, { zoom: 0.04 }); cue(L(18) + 0.2, 'slide', { dur: 1.2, gain: 0.5 }); }

  { const st = shot('S19', 19, 'Dhaka: three icons FARMS / SALT / PRIDE, sticky NOBODY SETTLES FOR LESS', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 900, '34,211,238', 0.45);
      tagBox('DHAKA', 960, 150, { size: 66, fg: BD, p: seg(lt, 0, 0.3) });
      const fm = w('farms', 19) - st, sa = w('salt', 19) - st, pr = w('pride', 19) - st, ls = w('less', 19) - st;
      pop(seg(lt, fm - 0.2, fm + 0.3), 380, 480, () => { ctx.fillStyle = '#FFF6D6'; ctx.fillRect(230, 360, 300, 240); for (let i = 0; i < 5; i++) hand([[250, 390 + i * 46], [510, 390 + i * 46]], '#2BA84A', 12, 1, 9400 + i, 0.6); text('FARMS', 380, 660, { font: F.head, weight: '700', size: 56, color: C.white, align: 'center' }); });
      pop(seg(lt, sa - 0.2, sa + 0.3), 820, 480, () => { ctx.fillStyle = '#E2FAFF'; ctx.fillRect(670, 360, 300, 240); K.salt(680, 400, 280, 180, 60, 1); text('SALT', 820, 660, { font: F.head, weight: '700', size: 56, color: C.white, align: 'center' }); });
      pop(seg(lt, pr - 0.2, pr + 0.3), 1260, 480, () => { ctx.fillStyle = C.pink; ctx.beginPath(); ctx.moveTo(1210, 360); ctx.lineTo(1240, 470); ctx.lineTo(1280, 470); ctx.lineTo(1310, 360); ctx.fill(); circle(1260, 510, 80, C.yellow); circle(1260, 510, 56, '#FFE58A'); text('1', 1260, 512, { font: F.head, weight: '700', size: 70, color: C.ink, align: 'center' }); text('PRIDE', 1260, 660, { font: F.head, weight: '700', size: 56, color: C.white, align: 'center' }); });
      pop(seg(lt, ls - 0.6, ls), 1620, 520, () => K.sticky(1620, 520, 'NOBODY\nSETTLES\nFOR LESS', { rot: 0.07, s: 0.95, color: C.yellow }));
    }, { zoom: 0.05 }); cue(w('farms', 19), 'pop', { gain: 0.4 }); cue(w('salt', 19), 'pop', { gain: 0.4 }); cue(w('pride', 19), 'pop', { gain: 0.4 }); }

  { const st = shot('S20', 20, 'Bangladesh wish list: WATER MINISTER: longer deal + guarantee clause; EXPERTS: interim sharing like 1982', (lt, d, t, st) => {
      K.page(-0.004, 3);
      const gu = w('guarantee', 20) - st, ex = w('experts', 20) - st, ni = w('nineteen', 20) - st;
      tagBox('BANGLADESH', 960, 140, { size: 56, fg: BD, p: seg(lt, 0, 0.3) });
      K.card(540, 470, 820, 460, 'WATER MINISTER WANTS', ['a longer deal', 'a guarantee clause'], { p: seg(lt, 0.3, gu + 0.3), size: 56, rot: -0.02 });
      K.highlight(170, 560, 600, 66, seg(lt, gu, gu + 0.5));
      if (lt > ex - 0.4) K.card(1380, 500, 760, 460, 'EXPERTS SUGGEST', ['keep sharing on', 'interim terms'], { p: seg(lt, ex - 0.4, ni), size: 56, rot: 0.02, seed: 5 });
      pop(seg(lt, ni - 0.1, ni + 0.4), 1540, 780, () => K.stamp('LIKE 1982', 1540, 780, { size: 70, rot: -0.06 }));
    }, { zoom: 0.04 }); cue(w('guarantee', 20), 'marker', { dur: 0.5 }); cue(w('nineteen', 20), 'stamp', { gain: 0.6 }); }

  { const st = shot('S21', 21, 'river carries floating folders: OTHER DISPUTES, EXTRADITION DEMAND, POLITICS AT HOME (lines 21-22)', (lt, d, t, st) => {
      K.desk(); glow(960, 560, 1000, '34,211,238', 0.4);
      K.river([[-100, 620], [500, 560], [1100, 660], [2100, 580]], 260, { flow: 1.0 });
      const ex = w('former', 21) - st, mo = w('more', 22) - st;
      const items = [['OTHER DISPUTES', C.pink, 0.4], ['EXTRADITION DEMAND', C.yellow, ex - 0.6], ['POLITICS AT HOME', '#C9A2F2', mo - 1.6], ['PRIDE', C.coral, mo - 0.6]];
      items.forEach(([lab, col, a], i) => { if (lt < a) return; const x = 2100 - (lt - a) * 200, y = 600 + Math.sin((lt + i) * 2) * 14; if (x < -400) return; K.folder(x, y, lab, { w: 440, h: 200, color: col, rot: Math.sin(lt * 1.5 + i) * 0.05 }); });
      tagBox('DHAKA WANTS ITS FORMER PM SENT BACK', 960, 180, { size: 50, fg: BD, p: seg(lt, ex - 0.2, ex + 0.4) });
      text('more than water', 960, 880, { font: F.marker, size: 70, color: C.yellow, align: 'center', p: seg(lt, mo, mo + 0.5) });
    }, { zoom: 0.04 }); cue(w('more', 22), 'marker', { dur: 0.5 }); }

  { const st = shot('S23', 23, 'bridge: sticky NEXT: WHAT HAPPENS NOW beside a calendar', (lt, d, t, st) => {
      K.page(0.004, 4);
      pop(seg(lt, 0, 0.4), 620, 480, () => K.calendar(620, 480, 'Dec', 12, { s: 1.5, rot: -0.05, year: '2026' }));
      const ch = w('chapter', 23) - st; pop(seg(lt, ch - 0.2, ch + 0.3), 1300, 480, () => K.sticky(1300, 480, 'NEXT:\nWHAT HAPPENS\nNOW', { rot: 0.05, s: 1.2, color: C.yellow }));
    }, { zoom: 0.06 }); cue(w('chapter', 23), 'pop', { gain: 0.6 }); }

  // ══ CHAPTER 5 ══════════════════════════════════════════════════════
  { const st = shot('S24', 24, 'chapter card 5', (lt) => K.chapter(5, 'What happens now', lt), { still: true, zoom: 0.03 }); cue(st + 0.15, 'type', { dur: 0.6 }); }

  { const st = shot('S25', 25, 'calendar 12 Dec 2026 + END DATE stamp; checklist new treaty / extension / date for talks all crossed', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 900, '255,62,165', 0.4);
      pop(seg(lt, 0, 0.4), 400, 420, () => K.calendar(400, 420, 'Dec', 12, { s: 1.4, rot: -0.07, year: '2026' }));
      const ed = w('end', 25) - st, nt = w('treaty', 25) - st, ex = w('extension', 25) - st, tk = w('talks', 25) - st;
      K.stamp('END DATE', 420, 760, { size: 100, p: seg(lt, ed - 0.1, ed + 0.5), rot: -0.1 });
      sheet(1250, 470, 900, 620, { color: C.white, seed: 66, torn: 't', lines: true });
      text('AS OF 12 DECEMBER', 1250, 220, { font: F.head, weight: '700', size: 56, color: C.red, align: 'center' });
      [['new treaty', nt], ['extension', ex], ['date for talks', tk]].forEach(([s, a], i) => { const y = 360 + i * 150; text(s, 900, y, { font: F.type, size: 60, p: seg(lt, a - 0.3, a + 0.2) }); if (lt > a) xbox(1560, y, 1.1, seg(lt, a, a + 0.4), false); });
    }, { zoom: 0.05 }); cue(w('end', 25), 'stamp'); [w('treaty', 25), w('extension', 25), w('talks', 25)].forEach((x) => cue(x, 'marker', { dur: 0.3, gain: 0.5 })); }

  { const st = shot('S26', 26, 'big vivid river fills the frame, banner THE RIVER DOES NOT STOP', (lt, d, t, st) => {
      K.desk(); glow(960, 540, 1100, '34,211,238', 0.5); glow(960, 560, 500, '255,62,165', 0.35);
      K.river([[-100, 760], [400, 600], [900, 640], [1400, 480], [2100, 420]], 240, { flow: 2.2, p: seg(lt, 0, 0.8) });
      text('GOOD NEWS', 960, 200, { font: F.marker, size: 80, color: C.yellow, align: 'center', p: seg(lt, 0.2, 0.7) });
      const sp = w('stop', 26) - st; banner('THE RIVER DOES NOT STOP', 860, seg(lt, sp - 0.2, sp + 0.3), { size: 84, wd: 1320, bg: C.yellow });
    }, { zoom: 0.06 }); cue(w('stop', 26), 'thud', { gain: 0.6 }); }

  { const st = shot('S27', 27, 'clipping: official told ThePrint: does not mean India will stop or curtail the flow', (lt, d, t, st) => {
      K.desk(); glow(800, 400, 800, '142,63,214', 0.4);
      const y = lerp(-400, 420, eo(seg(lt, 0, 0.6)));
      sheet(960, y, 1500, 520, { color: '#FBF8FF', seed: 44, torn: 'tb', rot: -0.015 });
      text('AN INDIAN OFFICIAL · AS REPORTED BY THEPRINT', 260, y - 180, { font: F.type, size: 32, color: C.inkSoft });
      text('"does not in any way mean', 260, y - 70, { font: F.head, weight: '700', size: 84 }); text('India will stop or curtail', 260, y + 40, { font: F.head, weight: '700', size: 84 }); text('the flow"', 260, y + 150, { font: F.head, weight: '700', size: 84 });
      const cu = w('curtail', 27) - st; K.circleMark(1170, y + 40, 200, 70, seg(lt, cu, cu + 0.5), C.pink);
      K.river([[200, 900], [900, 860], [1700, 900]], 50, { flow: 1.6 });
    }, { zoom: 0.05 }); cue(w('curtail', 27), 'marker', { dur: 0.5 }); }

  { const st = shot('S28', 28, '1982: old deal EXPIRED, water keeps coming: WATER KEPT FLOWING', (lt, d, t, st) => {
      K.page(0.004, 9);
      text('1982', 400, 220, { font: F.head, weight: '700', size: 130, color: C.red, align: 'center', p: seg(lt, 0, 0.4) });
      sheet(400, 560, 500, 360, { color: C.white, seed: 71, torn: '', rot: -0.03 }); text('1977 DEAL', 400, 500, { font: F.head, weight: '700', size: 64, align: 'center', rot: -0.03 });
      K.stamp('EXPIRED', 420, 620, { size: 90, p: seg(lt, 0.4, 1.0), rot: -0.1 });
      const fl = w('flowing', 28) - st;
      K.river([[760, 560], [1200, 520], [1820, 580]], 110, { p: seg(lt, 1.0, fl), flow: 2 });
      text('WATER KEPT FLOWING', 1300, 760, { font: F.head, weight: '700', size: 70, color: '#0E9FB8', align: 'center', p: seg(lt, fl - 0.2, fl + 0.4) });
    }, { zoom: 0.05 }); cue(L(28) + 0.45, 'stamp', { gain: 0.6 }); }

  { const st = shot('S29', 29, 'paperwork flies off: FORMULA, 10-DAY SCHEDULE, JOINT MONITORING, DISPUTE PROCESS; line 30 the water stays, stamp RULEBOOK: GONE', (lt, d, t, st) => {
      K.desk(); glow(960, 540, 1000, '34,211,238', 0.4);
      K.river([[-100, 760], [600, 700], [1200, 780], [2100, 720]], 150, { flow: 1.4 });
      const pw = w('paperwork', 29) - st;
      const items = [['THE FORMULA', w('formula', 29)], ['10-DAY SCHEDULE', w('schedule', 29)], ['JOINT MONITORING', w('monitoring', 29)], ['DISPUTE PROCESS', w('dispute', 29)]];
      items.forEach(([lab, a], i) => { const x0 = 330 + i * 420, y0 = 420, at = a - st;
        const lift = seg(lt, L(30) - st - 0.3 + i * 0.2, L(30) - st + 1.3 + i * 0.2);
        const x = x0 + lift * lift * 900, y = y0 - lift * 560, r = lift * 1.5 * (i % 2 ? 1 : -1);
        pop(seg(lt, at - 0.2, at + 0.2), x0, y0, () => { ctx.save(); ctx.translate(x, y); ctx.rotate(r - 0.04 + i * 0.03); sheet(0, 0, 380, 240, { color: [C.white, '#FFF6D6', '#FFE6F3', '#E2FAFF'][i], seed: 20 + i, torn: '' }); text(lab, 0, 0, { font: F.head, weight: '700', size: 44, align: 'center', maxW: 340 }); ctx.restore(); }); });
      banner('WHAT GOES: THE PAPERWORK', 140, seg(lt, pw - 0.1, pw + 0.4), { size: 64, wd: 1100, bg: C.yellow });
      const ws = w('water', 30) - st, rb = w('rulebook', 30) - st;
      text('the water stays', 960, 900, { font: F.marker, size: 66, color: C.white, align: 'center', p: seg(lt, ws - 0.1, ws + 0.5) });
      K.stamp('RULEBOOK: GONE', 1400, 520, { size: 90, p: seg(lt, rb - 0.1, rb + 0.5), rot: -0.08 });
    }, { zoom: 0.04 }); cue(w('formula', 29) + 0.5, 'slide', { dur: 2.5, gain: 0.4 }); cue(w('rulebook', 30), 'stamp'); }

  { const st = shot('S31', 31, "INDIA'S FOREIGN MINISTRY: joint mechanism folder, 'which also includes the Ganga'", (lt, d, t, st) => {
      K.page(0.004, 17);
      tagBox("INDIA'S FOREIGN MINISTRY", 520, 170, { size: 52, fg: IN, p: seg(lt, 0, 0.4) });
      const jm = w('joint', 31) - st, gg = w('ganga', 31) - st;
      K.folder(1000, 520, 'ALREADY EXISTS', { w: 1100, h: 520, color: '#0E9FB8', p: seg(lt, jm - 0.3, jm + 0.8) });
      text('JOINT MECHANISM', 1000, 530, { font: F.head, weight: '700', size: 100, color: C.white, align: 'center', p: seg(lt, jm - 0.1, jm + 0.6) });
      text('for shared rivers', 1000, 640, { font: F.marker, size: 56, color: C.white, align: 'center', p: seg(lt, jm + 0.5, jm + 1.1) });
      tagBox('"which also includes the Ganga"', 1000, 860, { size: 44, bg: C.yellow, p: seg(lt, gg - 0.4, gg + 0.2) });
    }, { zoom: 0.05 }); }

  { const st = shot('S32', 32, 'Bangladesh: table with sign NEGOTIATING TABLE: OPEN, sticky INDIA: INVITED', (lt, d, t, st) => {
      K.desk(); glow(1100, 500, 900, '34,211,238', 0.45);
      const op = w('open', 32) - st, iv = w('invited', 32) - st;
      K.roundTable(960, 640, 360, 130, [], { p: seg(lt, 0, 0.6), label: '' }); tagPerson(430, 600, 2.0, C.cyan, 4, 'BANGLADESH', 40); K.bigChair(1490, 620, 0.9, '', C.red); tagBox('INDIA?', 1490, 830, { size: 40, fg: IN });
      pop(seg(lt, op - 0.2, op + 0.3), 960, 200, () => { ctx.save(); ctx.translate(960, 200); ctx.rotate(-0.02); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-430, -80, 880, 180); ctx.fillStyle = C.white; ctx.fillRect(-440, -90, 880, 180); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.strokeRect(-440, -90, 880, 180); ctx.restore(); text('NEGOTIATING TABLE:', 960, 160, { font: F.type, size: 44, align: 'center', rot: -0.02 }); text('OPEN', 960, 235, { font: F.head, weight: '700', size: 90, color: '#0E9FB8', align: 'center', rot: -0.02 }); });
      pop(seg(lt, iv - 0.2, iv + 0.3), 1640, 420, () => K.sticky(1640, 420, 'INDIA:\nINVITED', { rot: 0.06, s: 0.85, color: C.yellow }));
    }, { zoom: 0.05 }); cue(w('open', 32), 'pop', { gain: 0.5 }); }

  { const st = shot('S33', 33, "joke: two tables side by side: INDIA'S TABLE (the joint mechanism) vs BANGLADESH'S TABLE (new talks), WHICH ONE?", (lt, d, t, st) => {
      K.page(-0.004, 5);
      const tb = w('table', 33) - st, wh = w('which', 33) - st;
      K.roundTable(480, 560, 280, 110, [], { p: seg(lt, 0, 0.5), label: '' }); K.roundTable(1440, 560, 280, 110, [], { p: seg(lt, 0.2, 0.7), label: '' });
      tagBox("INDIA'S TABLE", 480, 330, { size: 50, fg: IN, p: seg(lt, 0.3, 0.6) }); tagBox("BANGLADESH'S TABLE", 1440, 330, { size: 50, fg: BD, p: seg(lt, 0.5, 0.8) });
      text('the joint mechanism', 480, 780, { font: F.type, size: 44, align: 'center', p: seg(lt, 0.6, 1.4) }); text('new talks, now', 1440, 780, { font: F.type, size: 44, align: 'center', p: seg(lt, 0.8, 1.6) });
      pop(seg(lt, wh - 0.2, wh + 0.3), 960, 560, () => { text('WHICH', 960, 500, { font: F.marker, size: 110, color: C.pink, align: 'center', rot: -0.06 }); text('ONE?', 960, 620, { font: F.marker, size: 110, color: C.pink, align: 'center', rot: -0.06 }); });
      K.tick(800, 170, 1.2, seg(lt, tb, tb + 0.4), C.red); text('a table: agreed', 860, 170, { font: F.marker, size: 50, color: C.red, p: seg(lt, tb, tb + 0.5) });
    }, { zoom: 0.05 }); cue(w('which', 33), 'pop', { gain: 0.6 }); }

  { const st = shot('S34', 34, 'countdown to 1 Jan 2027, LESS THAN 3 WEEKS; line 35: dry-season flow falls Jan-May, the 1996 formula applied here', (lt, d, t, st) => {
      K.desk(); glow(960, 480, 900, '255,214,10', 0.35);
      const ja = w('january', 34) - st, th = w('three', 34) - st, fa = w('fall', 35) - st, fm = w('formula', 35) - st, l35 = L(35) - st;
      if (lt < l35 - 0.2) {
        pop(seg(lt, 0, 0.4), 500, 450, () => K.calendar(500, 450, 'Dec', 12, { s: 1.3, rot: -0.06, year: '2026' }));
        K.arrow(760, 450, 1150, 450, seg(lt, ja - 0.8, ja), C.yellow, 12, -0.2);
        pop(seg(lt, ja - 0.2, ja + 0.3), 1400, 450, () => K.calendar(1400, 450, 'Jan', 1, { s: 1.3, rot: 0.05, year: '2027' }));
        banner('LESS THAN 3 WEEKS', 820, seg(lt, th - 0.2, th + 0.3), { size: 80, wd: 1000, bg: C.pink, fg: C.white });
        text('next dry season starts', 960, 180, { font: F.marker, size: 60, color: C.white, align: 'center', p: seg(lt, 0.3, 1.0) });
      } else {
        sheet(960, 500, 1500, 760, { color: '#FBF8FF', seed: 55, torn: '' });
        ['JAN', 'FEB', 'MAR', 'APR', 'MAY'].forEach((m, i) => text(m, 420 + i * 270, 800, { font: F.head, weight: '700', size: 50, color: C.red, align: 'center' }));
        const pts = []; for (let i = 0; i <= 40; i++) pts.push([330 + i * 30, 300 + Math.pow(i / 40, 0.8) * 380]);
        hand(pts, '#0E9FB8', 14, seg(lt, l35, fa + 1.5), 9501, 0.8);
        text('flow at Farakka', 700, 250, { font: F.type, size: 44, color: '#0E9FB8', p: seg(lt, l35, l35 + 0.6) });
        K.highlight(300, 735, 1360, 40, seg(lt, fm - 0.2, fm + 0.6));
        text('the 1996 formula applied here', 860, 690, { font: F.marker, size: 60, color: C.pink, align: 'center', p: seg(lt, fm, fm + 0.6) });
        note('illustration of the dry-season trend', 1450, 200, { size: 26 });
      }
    }, { zoom: 0.04 }); cue(w('january', 34), 'pop', { gain: 0.5 }); cue(w('fall', 35), 'slide', { dur: 1.2, gain: 0.4 }); }

  // three roads: one evolving signpost shot across lines 36-39
  { const st = shot('S36', 36, 'signpost with 3 roads lighting up on One / Two / Three', (lt, d, t, st) => {
      K.desk(); glow(960, 500, 1000, '142,63,214', 0.5);
      const at = [w('one', 37), w('two', 38), w('three', 39)].map((x) => x - st), rd = w('roads', 36) - st;
      const cur = lt < at[0] - 0.2 ? -1 : lt < at[1] - 0.2 ? 0 : lt < at[2] - 0.2 ? 1 : 2;
      ctx.fillStyle = '#7B2FD0'; ctx.fillRect(250, 300, 30, 640);
      const signs = [['1 · INTERIM / EXTENSION', 'reported: New Delhi considering it', C.yellow, -0.04], ['2 · A NEW TREATY', 'both want one · nobody expects it soon', C.pink, 0.02], ['3 · NOTHING FORMAL', 'mediation talk in Dhaka · minister: not needed', C.cyan, 0.05]];
      signs.forEach(([a, b, col, r], i) => { const y = 340 + i * 210, p = seg(lt, rd + i * 0.3 - 0.4, rd + i * 0.3); pop(p, 300, y, () => { ctx.save(); ctx.translate(265, y); ctx.rotate(r); ctx.globalAlpha = cur === -1 || cur === i ? 1 : 0.45; ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(10, -70, 1340, 150); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, -80); ctx.lineTo(1280, -80); ctx.lineTo(1360, 0); ctx.lineTo(1280, 80); ctx.lineTo(0, 80); ctx.closePath(); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.stroke();
        text(a, 40, -26, { font: F.head, weight: '700', size: 60, color: C.ink }); if (cur >= i) text(b, 40, 40, { font: F.type, size: 40, color: C.ink, p: seg(lt, at[i], at[i] + 1.2) }); ctx.restore(); }); });
      head('THREE ROADS', 150, 80, C.white, seg(lt, 0, 0.4));
    }, { zoom: 0.03 }); cue(w('roads', 36), 'thud', { gain: 0.5 }); [w('one', 37), w('two', 38), w('three', 39)].forEach((x) => cue(x, 'pop', { gain: 0.5 })); }

  { const st = shot('S40', 40, 'dominoes: GANGA first, TEESTA and others behind; stamp THE PRECEDENT', (lt, d, t, st) => {
      K.page(0.004, 6);
      const pc = w('precedent', 40) - st, fall = seg(lt, w('stakes', 40) - st, w('stakes', 40) - st + 1.6);
      for (let i = 6; i >= 0; i--) { const x = 330 + i * 200, a = clamp(fall * 7 - i) * 1.05; ctx.save(); ctx.translate(x + 50, 800); ctx.rotate(a); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-88, -330, 100, 330); ctx.fillStyle = i === 0 ? C.cyan : [C.yellow, C.pink, '#C9A2F2', C.coral][i % 4]; ctx.fillRect(-100, -340, 100, 340); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.strokeRect(-100, -340, 100, 340);
        text(i === 0 ? 'GANGA' : i === 1 ? 'TEESTA' : '…', -50, -170, { font: F.head, weight: '700', size: 44, color: C.ink, align: 'center', rot: -Math.PI / 2 }); ctx.restore(); }
      K.stamp('THE PRECEDENT', 1300, 220, { size: 90, p: seg(lt, pc - 0.1, pc + 0.5), rot: -0.06 });
      text('the real stakes?', 480, 220, { font: F.marker, size: 66, color: C.red, align: 'center', p: seg(lt, 0.4, 1.0) });
    }, { zoom: 0.05 }); cue(w('precedent', 40), 'stamp'); cue(w('precedent', 40) + 0.4, 'tock', { gain: 0.5 }); }

  { const st = shot('S41', 41, '54 dots = shared rivers, one lit GANGA; line 42 it goes out, counter 1 -> 0, A NICE ROUND ZERO', (lt, d, t, st) => {
      K.desk(); glow(700, 500, 900, '34,211,238', 0.4);
      const ff = w('fifty-four', 41) - st, on = w('only', 41) - st, zr = w('number', 42) - st;
      const gone = lt > zr - 0.3 ? seg(lt, zr - 0.3, zr + 0.2) : 0;
      K.dotGrid(620, 500, 54, { cols: 9, r: 26, gap: 74, color: '#22D3EE', p: seg(lt, 0, ff + 0.4) });
      if (lt > on - 0.3) { ctx.save(); ctx.globalAlpha = 1 - gone; circle(324, 315, 40, C.yellow); text('GANGA', 324, 245, { font: F.head, weight: '700', size: 40, color: C.yellow, align: 'center' }); ctx.restore(); }
      text('54', 1450, 330, { font: F.head, weight: '700', size: 220, color: C.yellow, align: 'center', p: seg(lt, ff - 0.2, ff + 0.3) });
      text('SHARED RIVERS', 1450, 480, { font: F.head, weight: '700', size: 60, color: C.white, align: 'center', p: seg(lt, ff, ff + 0.4) });
      if (lt > on - 0.3) { text('with a full treaty:', 1450, 600, { font: F.type, size: 44, color: C.white, align: 'center' }); K.counter(1450, 740, 0, lt > zr - 0.2 ? 0 : 1, 1, { size: 170, color: lt > zr - 0.2 ? C.pink : C.yellow, hideAtZero: false }); }
      if (lt > zr) K.stamp('A NICE ROUND ZERO', 1450, 880, { size: 60, p: seg(lt, zr, zr + 0.5), rot: -0.05 });
    }, { zoom: 0.04 }); cue(w('fifty-four', 41), 'pop', { gain: 0.5 }); cue(w('number', 42), 'stamp'); }

  { const st = shot('S43', 43, 'NEXT IN LINE: TEESTA folder slides in, sticky nearly happened 2011', (lt, d, t, st) => {
      K.page(-0.004, 7);
      const te = w('teesta', 43) - st, tw = w('twenty', 43) - st;
      tagBox('NEXT IN LINE', 960, 170, { size: 70, bg: C.yellow, p: seg(lt, 0, 0.4) });
      K.folder(lerp(2300, 900, eo(seg(lt, te - 0.6, te + 0.2))), 530, 'THE TEESTA', { w: 900, h: 460, color: '#1FB8D6', sub: 'no deal signed' });
      pop(seg(lt, tw - 0.2, tw + 0.3), 1550, 700, () => K.sticky(1550, 700, 'nearly\nhappened:\n2011', { rot: 0.07, s: 0.8, color: C.pink }));
    }, { zoom: 0.05 }); cue(w('teesta', 43) - 0.5, 'slide', { dur: 0.6, gain: 0.5 }); }

  // ══ RECAP ═══════════════════════════════════════════════════════════
  { const st = shot('S44', 44, 'recap board: QUICK RECAP + items 1-2 (lines 44-46)', (lt, d, t, st) => {
      K.page(0.004, 8);
      sheet(960, 490, 1500, 800, { seed: 33, color: C.white, torn: 't', lines: true });
      text('QUICK RECAP', 300, 170, { font: F.head, weight: '700', size: 72, color: C.red, p: seg(lt, 0, 0.5) });
      const a = L(45) - st, b = L(46) - st, nd = w('replied', 46) - st;
      pop(seg(lt, 0.3, 0.7), 1550, 180, () => K.calendar(1550, 180, 'Dec', 12, { s: 0.7, rot: 0.06, year: '2026' }));
      text('1. 30-year deal: end date, 12 Dec 2026', 300, 340, { font: F.type, size: 54, p: seg(lt, a, a + 1.6) });
      K.tick(1640, 340, 1, seg(lt, a + 1.6, a + 2.0));
      text('2. Four letters in. One reply out.', 300, 490, { font: F.type, size: 54, p: seg(lt, b, b + 1.4) });
      for (let i = 0; i < 4; i++) pop(seg(lt, b + i * 0.2, b + 0.3 + i * 0.2), 480 + i * 200, 690, () => K.envelope(480 + i * 200, 690, 0.6, { rot: (i % 2 ? 0.08 : -0.08), stampTxt: String(i + 1) }));
      K.stamp('NO DATE', 1420, 690, { size: 90, p: seg(lt, nd - 0.1, nd + 0.5), rot: -0.08 });
    }, { cam: [960, 480], zoom: 0.05 }); cue(L(44), 'tock', { gain: 0.5 }); cue(w('replied', 46), 'stamp', { gain: 0.7 }); }

  { const st = shot('S47', 47, "four voices: INDIA / BIHAR'S JD(U) / WEST BENGAL (2024) / DHAKA, speech cards pop", (lt, d, t, st) => {
      K.desk(); glow(960, 500, 1000, '255,62,165', 0.35);
      const vs = [['INDIA', 'old formula', 'no longer fits', IN, L(47) - st], ["BIHAR'S JD(U)", 'short-changed', '(its claim)', C.ink, w('bihar', 48) - st], ['WEST BENGAL', 'left out', '(said in 2024)', C.ink, w('west', 48) - st], ['DHAKA', 'needs a', 'guarantee', BD, w('dhaka', 48) - st]];
      vs.forEach(([who, a, b, col, at], i) => { const x = 270 + i * 460; pop(seg(lt, at - 0.2, at + 0.3), x, 500, () => { tagPerson(x, 620, 2.4, ['#C9A2F2', C.yellow, C.pink, C.cyan][i], i + 2, who, 34); sheet(x, 330, 410, 220, { color: C.white, seed: 30 + i, torn: '', rot: (i % 2 ? 0.03 : -0.03) }); text(a, x, 300, { font: F.marker, size: 46, color: C.ink, align: 'center', maxW: 380 }); text(b, x, 362, { font: F.marker, size: 46, color: C.red, align: 'center', maxW: 380 }); }); });
    }, { zoom: 0.04 }); [L(47), w('bihar', 48), w('west', 48), w('dhaka', 48)].forEach((x) => cue(x, 'pop', { gain: 0.45 })); }

  { const st = shot('S49', 49, "scoreboard: old deal can't carry on (tick) / what replaces it (cross)", (lt, d, t, st) => {
      K.page(-0.004, 9);
      sheet(960, 480, 1400, 640, { color: C.white, seed: 17, torn: '' });
      head('WHAT EVERYONE AGREES ON', 240, 70, C.red, seg(lt, 0, 0.4));
      const nb = w('nobody', 49) - st;
      text("the old deal can't simply carry on", 320, 430, { font: F.type, size: 54, p: seg(lt, 0.3, 1.6) }); xbox(1560, 430, 1.2, seg(lt, 1.6, 2.0), true);
      text('what replaces it', 320, 600, { font: F.type, size: 54, p: seg(lt, nb, nb + 1.0) }); xbox(1560, 600, 1.2, seg(lt, nb + 1.6, nb + 2.0), false);
    }, { zoom: 0.05 }); cue(L(49) + 1.6, 'marker', { dur: 0.3 }); cue(w('nobody', 49) + 1.6, 'marker', { dur: 0.3 }); }

  { const st = shot('S50', 50, 'final: big glowing river to the sea; TREATY sheet floats away; NO PAPERWORK stamp on the last word', (lt, d, t, st) => {
      K.desk(); glow(960, 540, 1100, '34,211,238', 0.5); glow(1600, 760, 600, '255,62,165', 0.35);
      ctx.fillStyle = '#0E9FB8'; ctx.fillRect(-200, 860, W + 400, 300); text('THE SEA', 1150, 905, { font: F.head, weight: '700', size: 48, color: C.white, align: 'center', spacing: 8 });
      K.river([[-100, 220], [500, 360], [900, 520], [1300, 640], [1700, 880]], 200, { flow: 1.6, p: seg(lt, 0, 1.2) });
      const pw = w('paperwork', 51) - st, ju = w('just', 51) - st;
      const fl = seg(lt, ju - 0.8, d); const x = lerp(400, 1500, fl), y = lerp(330, 760, fl) - 70;
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(lt * 1.3) * 0.15); ctx.globalAlpha = 1 - seg(lt, d - 1.0, d); sheet(0, 0, 300, 190, { color: C.white, seed: 9, torn: '' }); text('TREATY', 0, 0, { font: F.head, weight: '700', size: 56, align: 'center' }); ctx.restore();
      text('still flowing', 560, 640, { font: F.marker, size: 66, color: C.yellow, align: 'center', p: seg(lt, 1.2, 2.0) });
      K.stamp('NO PAPERWORK', 1300, 250, { size: 110, p: seg(lt, pw - 0.1, pw + 0.5), rot: -0.08 });
    }, { cam: [960, 540], zoom: 0.06 }); cue(w('paperwork', 51), 'stamp'); }

  // source chips: drawn on top of shots that show numbers, dates or quotes
  const SRC = { S02: 'ThePrint (PTI), 10 Sep 2026; Deccan Chronicle', S04: 'ThePrint, 11 Dec 2026', S05: 'ThePrint, 11 Dec 2026', S07: 'Historical record',
    S10: 'ThePrint; Scroll; Deccan Herald, Jun 2024', S11: 'Scroll; Deccan Herald, Jun 2024', S12: 'Al Jazeera; ETV Bharat', S14: 'ETV Bharat; bdnews24, May 2026',
    S15: 'ETV Bharat; Business Standard; Scroll, 2026', S17: 'Wikipedia; Particle', S20: 'Smart Water Magazine; Prothom Alo; Dhaka Tribune', S21: 'SCMP; Al Jazeera, Dec 2026',
    S25: 'National Herald; Smart Water Magazine, 11 Dec 2026', S27: 'ThePrint (via Daily Sun); Outlook', S28: 'Wikipedia; Outlook', S29: 'Outlook; Al Jazeera',
    S31: 'MEA briefing 8 Dec, via Smart Water Magazine', S32: 'BSS, via Smart Water Magazine', S34: 'Treaty terms via Outlook; Al Jazeera',
    S36: 'bdnews24 (NDTV); Dainik Jagran; Prothom Alo', S41: 'Jal Shakti via Smart Water Mag.; Daily Times of Bangladesh', S43: 'Al Jazeera; ETV Bharat', S44: 'Outlook; ThePrint; Dainik Jagran' };
  for (const s of S) if (SRC[s.id]) { const f = s.draw, src = SRC[s.id]; s.draw = (lt, d, t) => { f(lt, d, t); ctx.setTransform(1, 0, 0, 1, 0, 0); K.source(src, seg(lt, 0.4, 0.9)); }; }
  return { shots: S, cues: CUES };
}
