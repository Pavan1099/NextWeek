// FCRA video, Part 2. S5: news-package · S6: visual-investigation · S7: caption-news. Shared layer: common.js (unchanged from Part 1).
import { W, H, C, clamp, lerp, eo, eio, back, hash, img, frame, cover, txt, wrap, reg, TL, line, L0, L1,
  subtitles, tag, footTag, srcTag, bug, chapter, wipe } from './common.js';
import { runShots, photo, bottomGrad, topGrad, still, print, claim, grid3, ch,
  NP, strap, eyebrow, flap, stamp, plate, docCard, VI, viGround, viTag, flashIn, paper, circle, panelImg, YEL, INK, RED } from './kit.js';

const TAGS = {
  ph_lit2010: 'PHOTO · PARLIAMENT HOUSE, NEW DELHI · 29 JAN 2010 · MIN. OF DEFENCE (GODL-INDIA)',
  northblock: 'FILE PHOTO · NORTH BLOCK, HOME OF THE HOME MINISTRY · PIB ARCHIVE (CC0)',
  ls_chamber2: 'PHOTO · LOK SABHA, NEW PARLIAMENT BUILDING · MAY 2023 · GODL-INDIA',
  ls_chamber_wide: 'PHOTO · LOK SABHA CHAMBER · MAY 2023 · GODL-INDIA',
  central2010: 'FILE PHOTO · MPs IN CENTRAL HALL, PARLIAMENT · 8 NOV 2010 · PIB (CC0)',
  npb_ext: 'PHOTO · NEW PARLIAMENT BUILDING, NEW DELHI · MAY 2023 · GODL-INDIA',
  raisina2008: 'FILE PHOTO · RAISINA HILL, NEW DELHI · 2008 · PIB (CC0)',
  sc_building: 'PHOTO · SUPREME COURT OF INDIA, CENTRAL WING · 2014 · CC BY 3.0',
  kol_courtyard: 'PHOTO · MISSIONARIES OF CHARITY HOME, KOLKATA · 2015 · CC BY 2.0',
  nirmal2007: 'FILE PHOTO · NIRMAL HRIDAY HOME, DELHI · DEC 2007 · GODL-INDIA',
  moc_house2012: 'PHOTO · MISSIONARIES OF CHARITY MOTHER HOUSE, KOLKATA · 2012 · CC BY 2.0',
  moc_house2015: 'PHOTO · MOTHER HOUSE, KOLKATA · 2015 · CC BY 3.0',
  moc_house2007: 'PHOTO · MOTHER HOUSE, KOLKATA · 2007 · CC BY 2.0',
  nirmal_fac: 'PHOTO · NIRMAL HRIDAY, KOLKATA · 2007 · CC BY 2.0',
  nirmal2005: 'PHOTO · NIRMAL HRIDAY, KOLKATA · 2005 · PUBLIC DOMAIN',
  lightlife2006: 'FILE PHOTO · MOTHER TERESA LIGHT OF LIFE HOME, DELHI · 2 MAR 2006 · GODL-INDIA',
};
const VTAG = 'FILE · BARNA VILLAGE, RAJASTHAN · 2013 · GLOBAL LIVES PROJECT (CC BY 3.0) · ILLUSTRATIVE';
const IDX = await (await fetch('media/img/index.json')).json();
const real = n => IDX[n] || n;
const T = n => TAGS[real(n)] || real(n).toUpperCase();
const shortT = n => { const q = T(n).split(' · '); return [q[0], q[1].split(',')[0], q[q.length - 1]].join(' · '); };
const at = (id, i = 0) => (line(id).chunks[i] || line(id).chunks[line(id).chunks.length - 1]).t0;
const ph = (n, o = {}) => (c, lt, d) => { still(c, n, lt, d, o); bottomGrad(c); topGrad(c); footTag(c, T(n)); };
function opinionChip(ctx, y = 92) { tag(ctx, 'OPINION', 56, y, 'footage'); }
const ID = n => `p2_${String(n).padStart(2, '0')}`;
const S = n => L0(ID(n)), E = n => L1(ID(n));

function bigDoc(ctx, lines, x, y, t, t0, o) { ctx.save(); ctx.translate(x, y); ctx.scale(1.45, 1.45); docCard(ctx, lines, 0, 0, t, t0, { ...o, w: (o.w || 840) / 1.45 }); ctx.restore(); }
// ===================== S5: Chapter 4 — credit where it's due (news-package) =====================
function npGround(ctx) {
  ctx.fillStyle = NP.ink; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(1400, 300, 50, 1400, 300, 1200); g.addColorStop(0, 'rgba(242,207,29,.07)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function flow2(ctx, t, steps) {   // vertical package flow: [{at, title, sub}]
  steps.forEach((s, i) => {
    const k = eo((t - s.at + .1) / .3); if (k <= 0) return; const y = 250 + i * 190;
    ctx.save(); ctx.globalAlpha = k; ctx.translate((1 - k) * -60, 0);
    ctx.fillStyle = NP.ink3; ctx.fillRect(96, y, 830, 130); ctx.fillStyle = i === steps.length - 1 ? NP.acc : NP.gold; ctx.fillRect(96, y, 12, 130);
    txt(ctx, s.title, 136, y + 62, '800 48px BarlowXB', NP.paper, { id: 'f2' + i });
    txt(ctx, s.sub, 136, y + 104, '600 28px BarlowSB', NP.gold, { id: 'f2s' + i });
    if (i) { ctx.fillStyle = NP.gold; ctx.beginPath(); ctx.moveTo(160, y - 10); ctx.lineTo(180, y - 40); ctx.lineTo(140, y - 40); ctx.fill(); }
    ctx.restore();
  });
}
function posCard(ctx, t, t0, name, rows, { x = 96, y = 230 } = {}) {   // a party's / group's position on paper, dated
  const k = eo((t - t0) / .35); if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = k; ctx.translate(x, y + (1 - k) * 30);
  ctx.fillStyle = NP.paper; ctx.fillRect(0, 0, 840, 150 + rows.length * 70); ctx.fillStyle = NP.acc; ctx.fillRect(0, 0, 840, 10);
  txt(ctx, name, 30, 100, '800 80px BarlowXB', NP.ink, { id: 'pc' });
  rows.forEach((r, i) => { const a = clamp((t - t0 - .4 - i * .5) / .3); ctx.globalAlpha = k * a; txt(ctx, r, 30, 170 + i * 70, '600 38px BarlowSB', i ? NP.olive : '#1a1a1a', { id: 'pcr' + i }); });
  ctx.restore();
}
function twoCol(ctx, t, t0) {
  const items = [['GENUINE NGOs', '✓', NP.acc, 0], ['DELINQUENT ONES', '✗', '#FF5A5F', .6]];
  items.forEach(([s, m, col, d], i) => { const k = eo((t - t0 - d) / .3); if (k <= 0) return; const y = 260 + i * 230;
    ctx.globalAlpha = k; ctx.fillStyle = NP.ink3; ctx.fillRect(96, y, 830, 190); ctx.fillStyle = col; ctx.fillRect(96, y, 150, 190);
    txt(ctx, m, 171, y + 130, '800 110px BarlowXB', NP.ink, { align: 'center', pass: true });
    txt(ctx, s, 280, y + 120, '800 66px BarlowXB', NP.paper, { id: 'tc' + i }); ctx.globalAlpha = 1; });
}
function S5(ctx, gt) {
  npGround(ctx);
  const pl = (n, lt, d, o = {}) => plate(ctx, n, lt, d, 'img', { tag: T(n), ...o });
  const shots = [
    [0, S(2), (c, lt, d) => { still(c, 'nirmal2007', lt, d, { z0: 1.10, dz: .03, filter: 'brightness(.75)' }); bottomGrad(c); topGrad(c); footTag(c, T('nirmal2007'));
      const k = lt < 2.2 ? 1 : back(1 - (lt - 2.2) / .35); if (k > 0) { c.save(); c.translate(960, 470); c.scale(k, k); c.fillStyle = YEL; c.fillRect(-420, -120, 840, 170); txt(c, '25 DEC 2021', 0, 10, '700 140px Oswald', INK, { align: 'center', pass: true }); c.restore(); reg('xmas', '25 DEC 2021', 540, 350, 1380, 520); } }],
    [S(2), S(3), ph('central2010', { z0: 1.05, dz: .05, fy: .6 })],
    [S(3), S(4), ph('ls_chamber_wide', { z0: 1.0, dz: .05 })],
    [S(4), S(6) + 1.0, (c, lt, d, g) => { eyebrow(c, 'MAXIMUM PRISON TERM · FCRA OFFENCES'); flap(c, 96, 260, '5', '1', g, S(5) + .1, { tile: 240, hgt: 300 });
      txt(c, g < S(5) + .2 ? 'YEARS' : 'YEAR', 380, 520, '800 150px BarlowXB', NP.paper, { id: 'yrs' });
      txt(c, g < S(5) + .2 ? 'TODAY' : 'UNDER THE BILL', 96, 640, '800 44px BarlowXB', g < S(5) + .2 ? NP.gold : NP.acc, { id: 'td' });
      if (g > S(5) + .6) stamp(c, 'CUT', 740, 700, g, S(5) + .6, { size: 70 });
      pl('ls_chamber2', lt, d, { fy: .9 }); srcTag(c, 'PRS BILL SUMMARY · 27 MAR 2026', 1, 160); }],
    [S(6) + 1.0, S(7), (c, lt, d, g) => { eyebrow(c, 'OPINION'); bigDoc(c, ['A missed form, a late return:', 'not worth 5 years of anyone’s life.'], 96, 300, g, S(6) + 1.0, { w: 860, title: 'NEXT WEEK’S VIEW', hi: [1] });
      pl('northblock', lt, d); opinionChip(c, 160); }],
    [S(7), S(8), (c, lt, d, g) => { eyebrow(c, 'BEFORE ANY INVESTIGATION UNDER THE ACT');
      flow2(c, g, [{ at: S(7) + .4, title: 'AN FCRA INVESTIGATION', sub: 'any agency, any state' }, { at: S(7) + 1.4, title: 'CENTRAL GOVT’S PRIOR APPROVAL', sub: 'required before it can start' }]);
      pl('northblock', lt, d); srcTag(c, 'PRS BILL SUMMARY · 27 MAR 2026', 1, 160); }],
    [S(8), S(10), (c, lt, d, g) => { ph('raisina2008', { z0: 1.0, dz: .05 })(c, lt, d); if (g > at(ID(8), 1)) stamp(c, 'A BRAKE', 1400, 420, g, at(ID(8), 1), { size: 96 }); opinionChip(c); }],
    [S(10), S(11), (c, lt, d, g) => { eyebrow(c, 'OPINION · THE CATCH'); bigDoc(c, ['Yes: Delhi decides.', 'A brake is only as good as', 'the hand on it.'], 96, 280, g, S(10) + .1, { w: 860, title: 'NEXT WEEK’S VIEW', hi: [1, 2] }); pl('raisina2008', lt, d, { fx: .3 }); opinionChip(c, 160); }],
    [S(11), S(12), ph('ls_chamber_wide', { z0: 1.08, dz: .05, fx: .4 })],
    [S(12), S(13), (c, lt, d, g) => { eyebrow(c, 'DMK · JOINT PARLIAMENTARY COMMITTEE · 9 DEC 2026');
      posCard(c, g, S(12) + .2, 'DMK', ['Opposes the bill “in its present form”', 'Could support it if its amendments are accepted']);
      pl('ls_chamber2', lt, d, { fx: .5, fy: .9 }); srcTag(c, 'IANS · PTI · 9 DEC 2026', 1, 160); }],
    [S(13), S(14), (c, lt, d, g) => { eyebrow(c, 'LEGAL EXPERTS BEFORE THE COMMITTEE · 9 DEC 2026');
      bigDoc(c, ['“…differentiating between the bonafide', 'NGOs doing good social work and', 'those who are delinquent.”'], 96, 280, g, S(13) + .2, { w: 860, title: 'AS REPORTED BY PTI, CITING SOURCES', hi: [0, 2] });
      pl('sc_building', lt, d); srcTag(c, 'PTI VIA THEPRINT · 9 DEC 2026', 1, 160); }],
    [S(14), S(15), (c, lt, d, g) => { eyebrow(c, 'OPINION · SEPARATE THEM'); twoCol(c, g, S(14) + .5); pl('kol_courtyard', lt, d); opinionChip(c, 160); }],
    [S(15), 9999, (c, lt, d, g) => { eyebrow(c, 'THE ONE CLAUSE');
      bigDoc(c, ['“…foreign contribution and assets will', 'vest provisionally in the', 'Designated Authority…”'], 96, 280, g, S(15) + .2, { w: 860, title: 'PRS BILL SUMMARY · 27 MAR 2026', hi: [1, 2] });
      if (g > at(ID(15), 1)) stamp(c, 'ONE CLAUSE', 560, 720, g, at(ID(15), 1), { size: 60 }); pl('ls_chamber2', lt, d, { fx: .5, fy: .9 }); }],
  ];
  runShots(ctx, gt, shots);
  if (gt >= S(2) + .5) {
    const critics = gt >= S(11) + .2;
    strap(ctx, gt, critics ? 'THE CRITICS' : 'THE BILL', critics ? 'NOT ALL OF THEM SAY SCRAP IT' : 'TWO THINGS IT GETS RIGHT', critics ? 'DMK and legal experts before the joint committee, 9 Dec 2026' : 'A lighter penalty · Delhi’s approval before any probe', S(2) + .5);
  }
  if (gt >= S(3) && gt < S(4)) chapter(ctx, gt, 4, line(ID(3)).chapter[1], S(3));
  subtitles(ctx, gt); bug(ctx);
}

// ===================== S6: Chapter 5 — a hearing, a clock, a judge (visual-investigation) =====================
function head(ctx, s, x, y, size = 64, col = VI.t, id = 'h') { txt(ctx, s, x, y, `700 ${size}px Oswald`, col, { id }); }
function readout(ctx, s, x, y, size = 96, col = VI.red) { txt(ctx, s, x, y, `600 ${size}px PlexMono`, col, { pass: true }); }
function dashBox(ctx, x, y, w, h, col = VI.red) { ctx.setLineDash([10, 8]); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); ctx.setLineDash([]); }
function tick(ctx, x, y, s = 52) { ctx.fillStyle = VI.red; ctx.fillRect(x, y, s, s); txt(ctx, '✓', x + s * .18, y + s * .8, `700 ${s * .8}px InterTight`, '#fff', { pass: true }); }
function board2(ctx, t, t0, lt, rt, left, right, { t1 = t0 + 1 } = {}) {
  head(ctx, lt, 120, 170, 56, VI.t, 'bl'); ctx.fillStyle = VI.hl; ctx.fillRect(960, 120, 1, 440);
  left.forEach((s, i) => { if (t < t0 + i * .3) return; tick(ctx, 120, 236 + i * 120); txt(ctx, s, 196, 278 + i * 120, '600 42px InterTight', VI.t, { id: 'bk' + i }); });
  if (t < t1) return; head(ctx, rt, 1000, 170, 56, VI.red, 'br');
  right.forEach((s, i) => { if (t < t1 + i * .3) return; dashBox(ctx, 1000, 236 + i * 120, 52, 52); txt(ctx, s, 1076, 278 + i * 120, '600 42px InterTight', VI.t, { id: 'bu' + i }); });
}
function chain(ctx, t, items, { y = 330, w = 400, gap = 40, x0 = 80 } = {}) {   // schematic boxes left → right, each [label, at, red]
  items.forEach(([s, a, red], i) => { if (t < a) return; const x = x0 + i * (w + gap);
    ctx.fillStyle = VI.p; ctx.fillRect(x, y, w, 220); ctx.strokeStyle = red ? VI.red : VI.hl; ctx.lineWidth = red ? 3 : 1; ctx.strokeRect(x, y, w, 220);
    wrap(ctx, s, w - 50, '700 46px Oswald').forEach((q, j) => txt(ctx, q, x + 25, y + 80 + j * 56, '700 46px Oswald', red ? VI.red : VI.t, { id: 'ch' + i + j }));
    if (i) { const k = eo((t - a) / .4); ctx.strokeStyle = VI.red; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - gap + 4, y + 110); ctx.lineTo(x - gap + 4 + (gap - 10) * k, y + 110); ctx.stroke(); }
    if (t - a < .1) { ctx.fillStyle = `rgba(255,255,255,${.3 * (1 - (t - a) / .1)})`; ctx.fillRect(x, y, w, 220); } });
}
function clockLine(ctx, t, t0) {   // 25 Dec 2021 → 7 Jan 2022, one tick per day; the red playhead runs at one day per 0.22 s
  const x0 = 200, x1 = 1720, y = 520, n = 13; head(ctx, 'ONE CLOCK', 120, 170, 56, VI.t, 'oc');
  ctx.fillStyle = VI.hl; ctx.fillRect(x0, y, x1 - x0, 2);
  for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; ctx.fillStyle = VI.tick; ctx.fillRect(x, y - 14, 2, 28); }
  const k = clamp((t - t0 - .3) / (n * .15)), day = Math.floor(k * n + 1e-6), px = x0 + (x1 - x0) * k;
  ctx.fillStyle = VI.red; ctx.fillRect(x0, y - 2, px - x0, 6); ctx.fillRect(px - 2, y - 60, 4, 120);
  readout(ctx, '25 DEC 2021', x0 - 60, y + 110, 48, VI.t); txt(ctx, 'RENEWAL REFUSED', x0 - 60, y + 160, '600 26px PlexMono', VI.t2, { id: 'rr' });
  readout(ctx, `T+${String(day).padStart(2, '0')} DAYS`, 760, y - 120, 88);
  reg('tdays', 'T+13 DAYS', 760, y - 200, 1300, y - 110, true);
  if (k >= 1) { readout(ctx, '7 JAN 2022', x1 - 300, y + 110, 48, VI.t); tick(ctx, x1 - 300, y + 140, 40); txt(ctx, 'RESTORED', x1 - 244, y + 172, '600 30px PlexMono', VI.red, { id: 'rs' }); flashIn(ctx, t, t0 + .3 + n * .15); }
  viTag(ctx, 'TRIBUNE · THE WIRE · VATICAN NEWS · JAN 2022', 120, 900);
}
function building(ctx, t, t0) {   // line schematic: a building whose foreign-funded share is hatched; then the whole vests
  const x = 1000, y = 200, w = 700, h = 560; head(ctx, 'PARTLY FOREIGN-FUNDED', 120, 260, 60, VI.t, 'b1'); head(ctx, '= WHOLLY VESTED', 120, 340, 60, VI.red, 'b2');
  const whole = t > t0 + 2.4;
  ctx.strokeStyle = VI.t; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y + 160); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w, y + 160); ctx.stroke(); ctx.strokeRect(x + 40, y + 160, w - 80, h - 160);
  ctx.save(); ctx.beginPath(); ctx.rect(x + 40, y + 160, whole ? w - 80 : (w - 80) * .35, h - 160); ctx.clip();
  ctx.strokeStyle = VI.red; ctx.lineWidth = 2; for (let i = -h; i < w; i += 22) { ctx.beginPath(); ctx.moveTo(x + i, y + h); ctx.lineTo(x + i + h, y + 160); ctx.stroke(); } ctx.restore();
  if (whole) { ctx.fillStyle = 'rgba(255,74,46,.18)'; ctx.fillRect(x + 40, y + 160, w - 80, h - 160); flashIn(ctx, t, t0 + 2.4); }
  txt(ctx, whole ? 'THE WHOLE ASSET VESTS' : 'FOREIGN SHARE', x + 60, y + h + 60, '600 30px PlexMono', VI.red, { id: 'bl3' });
  viTag(ctx, 'SCHEMATIC · PRS LEGISLATIVE BRIEF · 15 JUL 2026', 120, 900);
}
function dots(ctx, t, t0) {
  head(ctx, 'RISK-BASED:', 120, 170, 60, VI.t, 'd1'); head(ctx, 'WATCH THE RISKY ONES HARDEST', 520, 170, 60, VI.red, 'd2');
  const risky = new Set([7, 23, 58, 91, 104, 133, 161]);
  for (let i = 0; i < 180; i++) { const cx = 160 + (i % 30) * 54, cy = 300 + Math.floor(i / 30) * 80, r = risky.has(i);
    const lit = r && t > t0 + 1 + [...risky].indexOf(i) * .2;
    ctx.fillStyle = lit ? VI.red : VI.tick; ctx.beginPath(); ctx.arc(cx, cy, lit ? 14 : 10, 0, 7); ctx.fill();
    if (lit) { ctx.strokeStyle = VI.red; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 24, 0, 7); ctx.stroke(); } }
  viTag(ctx, 'FATF · INDIA MUTUAL EVALUATION · 19 SEP 2024 · “RISK-BASED APPROACH”', 120, 900);
}
function claimText(ctx, t, t0, pic, picTag, name, role, rows, src, { quote = true } = {}) {
  panelImg(ctx, pic, 120, 130, 640, 760, 'img', t - t0, { fy: pic === 'ls_chamber2' ? .9 : .3 }); viTag(ctx, picTag, 120, 920);
  txt(ctx, name, 820, 230, '700 72px Oswald', VI.t, { id: 'cn' }); txt(ctx, role, 820, 284, '600 24px PlexMono', VI.t2, { id: 'cr' });
  rows.forEach((s, i) => txt(ctx, s, 820, 420 + i * 88, 'italic 500 66px SerifIt', VI.t, { id: 'cq' + i }));
  ctx.fillStyle = VI.red; ctx.fillRect(820, 450 + rows.length * 88 - 40, 300 * eo((t - t0 - .6) / .5), 4);
  viTag(ctx, src, 820, 500 + rows.length * 88); flashIn(ctx, t, t0);
}
function strip(ctx, n, lt, fy = .5) { panelImg(ctx, n, 60, 640, 1800, 280, 'img', lt, { fy }); viTag(ctx, T(n), 60, 945); return false; }
function S6(ctx, gt) {
  viGround(ctx);
  const full = (n, lt, o = {}) => { cover(ctx, photo(n), 0, 0, W, H, { zoom: 1.02 + .04 * lt / 6, fx: o.fx ?? .5, fy: o.fy ?? .45 }); };
  const shots = [
    [0, S(17), (c, lt, d, g) => { full('moc_house2012', lt, { fy: .35 }); c.fillStyle = 'rgba(11,12,14,.5)'; c.fillRect(0, 0, W, H); viTag(c, T('moc_house2012'), 60, 1050 - 120);
      if (g > S(16) + 2.1) { ['A HEARING', 'A CLOCK', 'A JUDGE'].forEach((s, i) => { const a = S(16) + 2.1 + i * .25; if (g < a) return; dashBox(c, 120, 230 + i * 150, 70, 70); txt(c, s, 230, 290 + i * 150, '700 76px Oswald', VI.t, { id: 'hcj' + i }); flashIn(c, g, a); });
        txt(c, 'NOT IN THE CLAUSE', 120, 760, '600 30px PlexMono', VI.red, { id: 'nic' }); } }],
    [S(17), S(18), (c, lt, d, g) => { panelImg(c, 'moc_house2012', 120, 100, 600, 790, 'img', lt, { fy: .3 }); viTag(c, T('moc_house2012'), 120, 920);
      readout(c, '25 DEC 2021', 820, 470, 110); txt(c, 'BACK TO CHRISTMAS', 820, 560, '600 30px PlexMono', VI.t2, { id: 'btc', pass: true }); flashIn(c, g, S(17)); }],
    [S(18), S(19), (c, lt, d, g) => { txt(c, '240+', 120, 520, '700 300px Oswald', VI.t, { id: 'n240' }); txt(c, 'HOMES IN INDIA', 130, 600, '600 40px PlexMono', VI.red, { id: 'hii' });
      txt(c, 'MISSIONARIES OF CHARITY', 130, 660, '600 30px PlexMono', VI.t2, { id: 'moc' }); viTag(c, 'BUSINESS TODAY · 8 JAN 2022', 130, 720);
      panelImg(c, 'lightlife2006', 1000, 130, 800, 620, 'img', lt, { fy: .4 }); viTag(c, T('lightlife2006'), 1000, 780); flashIn(c, g, S(18)); }],
    [S(19), S(20), (c, lt, d, g) => { head(c, 'DESTITUTE · ORPHANS · AIDS', 120, 150, 56, VI.t, 'dop');
      [['nirmal2005'], ['kol_courtyard'], ['nirmal_fac']].forEach(([n], i) => { const s = T(n).replace(/^(FILE )?PHOTO · /, ''); const a = S(19) + i * .3; if (g < a) return;
        panelImg(c, n, 120 + i * 570, 220, 540, 620, 'img', lt, { fy: .4 }); viTag(c, shortT(n).replace(/^(FILE )?PHOTO · /, ''), 120 + i * 570, 880); flashIn(c, g, a); }); }],
    [S(20), S(21), (c, lt, d, g) => { panelImg(c, 'northblock', 120, 130, 700, 560, 'img', lt); viTag(c, T('northblock'), 120, 720);
      readout(c, '25 DEC 2021', 920, 260, 96); paper(c, 920, 340, 880, ['Missionaries of Charity: renewal', 'of FCRA registration NOT APPROVED'], g, S(20) + .8, { title: 'HOME MINISTRY · AS REPORTED', hi: { 1: S(20) + 1.6 }, size: 40 });
      viTag(c, 'BUSINESS TODAY · TRIBUNE · THE WIRE', 920, 620); }],
    [S(21), S(23), (c, lt, d, g) => { if (g > S(22)) { dashBox(c, 120, 690, 1080, 160); txt(c, 'THE INPUTS: NEVER MADE PUBLIC', 160, 770, '700 56px Oswald', VI.t, { id: 'inp' }); txt(c, 'AS FAR AS WE CAN FIND · OPINION', 160, 825, '600 26px PlexMono', VI.red, { id: 'nmp' }); } panelImg(c, 'northblock', 1260, 130, 560, 760, 'img', lt); viTag(c, shortT('northblock'), 1260, 920); paper(c, 120, 250, 1080, ['“…while considering the MoC’s renewal', 'application, some adverse inputs', 'were noticed.”'], g, S(21), { title: 'MHA STATEMENT, AS QUOTED · 27 DEC 2021', hi: { 1: S(21) + .9, 2: S(21) + 1.6 }, size: 50 }); viTag(c, 'VATICAN NEWS · BUSINESS TODAY', 120, 620); }],
    [S(23), S(24), (c, lt, d, g) => clockLine(c, g, S(23))],
    [S(24), S(25), (c, lt, d, g) => strip(c, 'moc_house2012', lt, .3) || board2(c, g, S(24) + .1, 'KNOWN', 'UNRESOLVED', ['Refused: 25 Dec 2021', 'Restored: 7 Jan 2022'], ['What the inputs were', 'Why they stopped mattering'], { t1: S(24) + 1.4 })],
    [S(25), S(27), (c, lt, d, g) => { head(c, 'RUN IT THROUGH THE BILL', 120, 200, 64, VI.t, 'rib');
      chain(c, g, [['RENEWAL REFUSED', S(25) + .3], ['LICENCE CEASES', at(ID(25), 1) + .8], ['ASSETS VEST PROVISIONALLY', S(26) + 1.2, true], ['DESIGNATED AUTHORITY', at(ID(26), 1) + .6, true]]);
      strip(c, 'moc_house2015', lt, .5); viTag(c, 'OUR READING · PRS BILL SUMMARY · 27 MAR 2026', 120, 600);  }],
    [S(27), S(28), (c, lt, d, g) => { panelImg(c, 'nirmal_fac', 60, 60, 1800, 860, 'img', lt, { fy: .42 }); viTag(c, T('nirmal_fac'), 60, 950 - 20);
      c.fillStyle = 'rgba(11,12,14,.72)'; c.fillRect(1300, 90, 520, 130); const k = clamp((g - S(27) - .5) / 4), dd = Math.round(k * 13);
      readout(c, `T+${String(dd).padStart(2, '0')} DAYS`, 1330, 180, 70); reg('t13', 'T+13 DAYS', 1330, 110, 1800, 200, true); flashIn(c, g, S(27)); }],
    [S(28), S(29), (c, lt, d, g) => { panelImg(c, 'moc_house2007', 120, 100, 600, 800, 'img', lt, { fy: .3 }); viTag(c, T('moc_house2007'), 120, 930);
      tag(c, 'WHAT-IF', 820, 220, 'footage'); txt(c, 'LICENCE RESTORED · 7 JAN 2022', 820, 330, '600 34px PlexMono', VI.t2, { id: 'lr' });
      if (g > at(ID(28), 1)) { head(c, 'JUDGE A LAW BY', 820, 480, 84, VI.t, 'j1'); head(c, 'ITS WORST WEEK', 820, 580, 84, VI.red, 'j2'); viTag(c, 'OPINION', 820, 650); } flashIn(c, g, S(28)); }],
    [S(29), S(30), (c, lt, d, g) => { if (g < at(ID(29), 1)) { txt(c, 'NO HEARING FIRST', 220, 460, '700 120px Oswald', VI.t, { id: 'nh', pass: true }); flashIn(c, g, S(29)); return; }
      panelImg(c, 'moc_house2012', 1260, 130, 560, 760, 'img', lt, { fy: .3 }); viTag(c, shortT('moc_house2012'), 1260, 920); paper(c, 120, 250, 1080, ['“The organisation will also not get', 'an opportunity to be heard before', 'denying the renewal.”'], g, at(ID(29), 1), { title: 'PRS LEGISLATIVE BRIEF · 15 JUL 2026', hi: { 1: at(ID(29), 1) + 1.2, 2: at(ID(29), 1) + 2 }, size: 50 }); }],
    [S(30), S(31), (c, lt, d, g) => { panelImg(c, 'sc_building', 1260, 130, 560, 760, 'img', lt); viTag(c, shortT('sc_building'), 1260, 920); paper(c, 120, 250, 1080, ['“Any person aggrieved by an order of the', 'Designated Authority may appeal to the', 'District Judge within 90 days.”'], g, S(30), { title: 'PRS BILL SUMMARY · 27 MAR 2026', hi: { 2: S(30) + 1.4 }, size: 46 }); }],
    [S(31), S(32), (c, lt, d, g) => { panelImg(c, 'ls_chamber2', 1260, 130, 560, 760, 'img', lt, { fy: .9 }); viTag(c, shortT('ls_chamber2'), 1260, 920); paper(c, 120, 250, 1080, ['“The Bill does not provide a mechanism', 'for the organisation to appeal against', 'such decisions of the government.”'], g, S(31), { title: 'PRS LEGISLATIVE BRIEF · ON NON-RENEWAL · 15 JUL 2026', hi: { 0: S(31) + 1.4, 1: S(31) + 2.2 }, size: 46 }); }],
    [S(32), S(33), (c, lt, d, g) => { txt(c, 'AS DRAFTED', 80, 210, '600 30px PlexMono', VI.t2, { id: 'ad' });
      chain(c, g, [['OFFICIAL DECIDES', S(32) + .1], ['BUILDING MOVES', S(32) + .4, true], ['JUDGE (APPEAL)', S(32) + .7]], { y: 240, w: 520, gap: 50 });
      if (g > S(32) + 1.5) { txt(c, 'WHAT I WANT', 80, 560, '600 30px PlexMono', VI.red, { id: 'wiw' }); chain(c, g, [['HEARING', S(32) + 1.5], ['JUDGE', S(32) + 1.7, true], ['THEN THE BUILDING', S(32) + 1.9]], { y: 590, w: 520, gap: 50 }); viTag(c, 'OPINION', 80, 880); } }],
    [S(33), S(34), (c, lt, d, g) => building(c, g, S(33))],
    [S(34), S(35), (c, lt, d, g) => { panelImg(c, 'barna_houses', 1260, 130, 560, 760, 'clip', lt + 5, { fx: .4 }); viTag(c, 'FILE · BARNA, RAJASTHAN · 2013 · CC BY 3.0', 1260, 920); paper(c, 120, 250, 1080, ['“…utilisation of at least Rs 10 lakh', 'of foreign contribution in the previous', 'two financial years.”'], g, S(34), { title: 'FCRA AMENDMENT RULES · NOTIFIED 22 JUN 2026 · VIA PRS', hi: { 0: at(ID(34), 1) }, size: 46 }); txt(c, '“REASONABLE ACTIVITY”', 120, 640, '700 64px Oswald', VI.red, { id: 'ra' }); }],
    [S(35), S(36), (c, lt) => { cover(c, frame('barna_village', lt + 2), 0, 0, W, H, { zoom: 1 + .02 * lt / 7 }); bottomGrad(c, .7); topGrad(c); footTag(c, VTAG); tag(c, 'HYPOTHETICAL', 56, 92, 'footage'); }],
    [S(36), S(37), (c, lt, d, g) => { const fr = Math.min(lt, .7); cover(c, frame('barna_houses', 4 + fr), 0, 0, W, H, { filter: lt > .7 ? 'saturate(.6) contrast(1.05)' : '' }); bottomGrad(c, .6); topGrad(c); footTag(c, VTAG);
      if (lt > .7) { if (lt < .82) { c.fillStyle = `rgba(255,255,255,${.7 * (1 - (lt - .7) / .12)})`; c.fillRect(0, 0, W, H); } circle(c, 960, 470, 230, g, S(36) + .72); if (lt > .8) { c.fillStyle = 'rgba(11,12,14,.8)'; c.fillRect(1230, 300, 520, 90); txt(c, 'ITS BUILDING?', 1255, 365, '700 60px Oswald', VI.t, { id: 'ib' }); } } }],
    [S(37), S(38), (c, lt, d, g) => { txt(c, 'FATF · MUTUAL EVALUATION OF INDIA · 19 SEP 2024', 120, 170, '600 28px PlexMono', VI.t2, { id: 'ff' });
      head(c, 'RECOMMENDATION 8', 120, 330, 90, VI.t, 'r8'); head(c, 'NON-PROFIT ORGANISATIONS', 120, 430, 70, VI.t2, 'npo');
      if (g > at(ID(37), 1) - .3) { c.strokeStyle = VI.red; c.lineWidth = 6; c.strokeRect(1240, 220, 440, 300); txt(c, 'PC', 1460, 450, '700 220px Oswald', VI.red, { align: 'center', id: 'pc' }); txt(c, 'PARTIALLY COMPLIANT', 1460, 590, '600 34px PlexMono', VI.red, { align: 'center', id: 'pcc' }); flashIn(c, g, at(ID(37), 1) - .3); }
      viTag(c, 'FATF RATINGS TABLE · AMNESTY · ICNL', 120, 900); }],
    [S(38), S(39), (c, lt, d, g) => dots(c, g, S(38))],
    [S(39), S(40), (c, lt, d, g) => { head(c, 'THE CASE AGAINST', 120, 420, 120, VI.t, 'tca'); txt(c, 'AS ITS OPPONENTS MAKE IT', 130, 500, '600 34px PlexMono', VI.red, { id: 'aio' });
      panelImg(c, 'ls_chamber_wide', 1060, 130, 760, 760, 'img', lt, { fx: .5 }); viTag(c, T('ls_chamber_wide'), 1060, 920); flashIn(c, g, S(39)); }],
    [S(40), S(41), (c, lt, d, g) => claimText(c, g, S(40), 'ls_chamber2', T('ls_chamber2'), 'MANISH TEWARI', 'CONGRESS MP', ['“wide and unguided', 'executive control', 'over property”'], 'THEPRINT 26 MAR · TRIBUNE 27 MAR 2026')],
    [S(41), S(42), (c, lt, d, g) => claimText(c, g, S(41), 'moc_house2015', T('moc_house2015'), 'CHRISTIAN GROUPS', 'BEFORE THE JOINT COMMITTEE · 9 DEC 2026', ['It would “drastically', 'curb their social work”'], 'PTI (SOURCES) VIA THEPRINT · 9 DEC 2026')],
    [S(42), S(43), (c, lt, d, g) => { strip(c, 'kol_courtyard', lt, .55); txt(c, 'THEIR ARGUMENT', 120, 200, '600 30px PlexMono', VI.t2, { id: 'tha' });
      ['ANY POWER TO TAKE BUILDINGS', 'WILL BE USED AGAINST', 'THE GROUPS A GOVERNMENT DISLIKES.'].forEach((s, i) => { const a = S(42) + 1 + i * .9; if (g < a) return; head(c, s, 120, 290 + i * 100, 76, i === 2 ? VI.red : VI.t, 'ta' + i); });
      if (g > at(ID(42), 1) + .4) { head(c, '→ SO DON’T CREATE IT', 1100, 590, 56, VI.t, 'dci'); } flashIn(c, g, S(42)); }],
    [S(43), S(45), (c, lt, d, g) => strip(c, 'ls_chamber_wide', lt, .5) || board2(c, g, S(43) + .2, 'I CONCEDE', 'BUT', ['The fear isn’t paranoia', 'Refused, then restored, in 13 days'], ['22,498 cancelled licences', 'No clear answer on what they built'], { t1: S(44) + .2 })],
    [S(45), S(46), (c, lt, d, g) => { txt(c, 'THE GOVERNMENT’S FAIR POINT', 80, 210, '600 30px PlexMono', VI.t2, { id: 'gfp' });
      chain(c, g, [['HEARING ANNOUNCED', at(ID(45), 1)], ['ACCOUNT EMPTIED', at(ID(45), 1) + 1.0, true]], { y: 300, w: 700, gap: 80 }); strip(c, 'central2010', lt, .5); viTag(c, 'OPINION', 80, 590); }],
    [S(46), 9999, (c, lt, d, g) => { const a = S(46) + .1, b = S(46) + .45;
      if (g > a) { c.fillStyle = VI.p; c.fillRect(120, 200, 800, 340); c.strokeStyle = VI.red; c.lineWidth = 3; c.strokeRect(120, 200, 800, 340); head(c, 'A FREEZE', 180, 420, 120, VI.t, 'fz'); tick(c, 760, 340, 90); flashIn(c, g, a); }
      if (g > b) { c.fillStyle = VI.p; c.fillRect(1000, 200, 800, 340); c.strokeStyle = VI.hl; c.strokeRect(1000, 200, 800, 340); head(c, 'A SEIZURE', 1060, 420, 120, VI.t2, 'sz');
        const k = eo((g - b - .2) / .4); c.strokeStyle = VI.red; c.lineWidth = 10; c.beginPath(); c.moveTo(1050, 380); c.lineTo(1050 + 640 * k, 380); c.stroke(); }
      strip(c, 'moc_house2007', lt, .4); viTag(c, 'OPINION', 120, 590); }],
  ];
  runShots(ctx, gt, shots);
  if (gt >= S(16) && gt < S(16) + 2.4) chapter(ctx, gt, 5, line(ID(16)).chapter[1], S(16));
  subtitles(ctx, gt); bug(ctx);
}

// ===================== S7: Chapter 6 — fix it, then pass it + verdict (caption-news) =====================
function hookN(ctx, t, t0, val, kicker, { y = 850, size = 300 } = {}) {   // identical to Part 1's hook block
  const k = clamp((t - t0) / .45), v = Math.round(eo(k) * val).toLocaleString('en-IN');
  const full = val.toLocaleString('en-IN');
  txt(ctx, kicker, 120, y - size - 10, '600 30px PlexMono', '#F7F5EF', { track: 3, id: 'kicker', pass: true });
  ctx.font = `700 ${size}px Oswald`; const w = ctx.measureText(full).width;
  ctx.fillStyle = YEL; ctx.fillRect(100, y - size * .93, (w + 40) * eo((t - t0) / .12), size * .97);
  ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(v, 120, y);
  reg('hook', full, 120, y - size * .9, 120 + w, y);
}
function S7(ctx, gt) {
  const shots = [
    [0, S(48), ph('npb_ext', { z0: 1.0, dz: .05 })],
    [S(48), S(49), ph('ls_chamber2', { z0: 1.05, dz: .06, fy: .85 })],
    [S(49), S(52), (c, lt, d, g) => { grid3(c, g, [
      { at: S(49) + .2, label: 'A HEARING', mark: '1', pic: 'ls_chamber_wide' },
      { at: S(50) + .2, label: 'A DEADLINE', mark: '2', pic: 'northblock' },
      { at: S(51) + .2, label: 'A JUDGE', mark: '3', pic: 'sc_building' }]);
      footTag(c, 'PHOTOS · ' + ['ls_chamber_wide', 'northblock', 'sc_building'].map(n => T(n).replace(/^(FILE )?PHOTO · /, '').split(' · ')[0]).join(' · ')); opinionChip(c); }],
    [S(52), S(53), ph('central2010', { z0: 1.08, dz: .05, fy: .6 })],
    [S(53), S(54), ph('raisina2008', { z0: 1.0, dz: .05 })],
    [S(54), S(55), ph('ph_lit2010', { z0: 1.1, dz: .05 })],
    [S(55), S(56), ph('ph_lit2010', { z0: 1.0, dz: .05 })],
    [S(56), S(57), ph('kol_courtyard', { z0: 1.0, dz: .05, fx: .6 })],
    [S(57), S(58), (c, lt, d) => { print(c, 'sc_building', lt, d, { maxw: 450, cy: 390 }); footTag(c, T('sc_building')); }],
    [S(58), S(59), ph('npb_ext', { z0: 1.1, dz: .05, fx: .45 })],
    [S(59), 9999, ph('moc_house2012', { z0: 1.0, dz: .05, fy: .35 })],
  ];
  runShots(ctx, gt, shots);
  if (gt < S(48)) chapter(ctx, gt, 6, line(ID(47)).chapter[1], S(47));
  claim(ctx, gt, S(48) + .3, ['MORE TIME', '= {ROOM TO FIX IT}'], { hold: E(48) - S(48) + .1 });
  if (gt >= S(48) && gt < S(49)) srcTag(ctx, 'PTI · IANS · 9 DEC 2026');
  claim(ctx, gt, at(ID(52), 0) + .3, ['PUBLISH', '{THE DATA}'], { size: 100, hold: E(52) - S(52) });
  claim(ctx, gt, at(ID(53), 1) + .1, ['MISUSE RARE?', '→ {DROP THE CLAUSE}'], { hold: E(53) - at(ID(53), 1) });
  claim(ctx, gt, S(54) + .3, ['NO HEARING, NO JUDGE?', '→ {OPPOSE IT}'], { size: 76, hold: E(54) - S(54) });
  if (gt >= S(55) && gt < S(56)) { hookN(ctx, gt, S(55) + .5, 22498, 'FOREIGN-FUNDING LICENCES CANCELLED · INDIA'); srcTag(ctx, 'FCRA PORTAL VIA PRS · JUL 2026'); }
  claim(ctx, gt, at(ID(56), 0) + .3, ['A GOOD LAW', 'CAN TELL {THEM APART}'], { size: 80, hold: E(56) - S(56) + .3 });
  claim(ctx, gt, at(ID(57), 1) + .1, ['POLICE FOREIGN MONEY:', '{RIGHT.}'], { size: 72, y: 760, hold: E(57) - at(ID(57), 1) + .3 });
  claim(ctx, gt, at(ID(57), 1) + .8, ['TAKE A BUILDING, NO JUDGE:', '{WRONG.}'], { size: 72, y: 880, hold: E(57) - at(ID(57), 1) - .4 });
  claim(ctx, gt, at(ID(58), 1) + .1, ['WATCH', '{THE WATCHMAN}'], { size: 100, hold: E(58) - at(ID(58), 1) + .5 });
  claim(ctx, gt, S(59) + 1.4, ['A CHARITY’S BUILDING,', 'NO JUDGE:', '{OK?}'], { size: 76, y: 760, hold: 99 });
  if (gt > at(ID(59), 1) + .3) txt(ctx, 'TELL ME IN THE COMMENTS ↓', 120, 880, '600 44px PlexMono', '#F7F5EF', { track: 3, id: 'cm' });
  if (gt >= S(53) && gt < S(55) || gt >= S(56) && gt < S(59)) opinionChip(ctx);
  if (gt >= S(52) && gt < S(53)) opinionChip(ctx);
  subtitles(ctx, gt); bug(ctx);
}

export const SECTIONS = { S5, S6, S7 };
export function drawSection(ctx, gt, sec) {
  SECTIONS[sec.id](ctx, gt);
  const nxt = TL.sections[TL.sections.findIndex(s => s.id === sec.id) + 1];
  // the band carries the next section number; Part 2 continues Part 1's numbering (sections 4, 5, 6)
  wipe(ctx, gt, sec, c => { const n = (nxt && gt > sec.t1 - .4 ? TL.sections.indexOf(nxt) : TL.sections.indexOf(sec)) + 4;
    txt(c, String(n), 960, 640, '700 360px Oswald', 'rgba(255,255,255,.9)', { align: 'center', pass: true }); });
}
