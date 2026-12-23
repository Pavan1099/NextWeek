// Part 1 sections for 2026-12-23-chinakuri-mine: S1 caption-news, S2 news-package, S3 visual-investigation, S4 caption-news.
import { W, H, C, clamp, lerp, eo, eio, back, hash, img, frame, cover, txt, wrap, reg, TL, line, L0, L1, CLIPS,
  subtitles, tag, footTag, srcTag, bug, chapter, titleCard, wipe } from './common.js';
import { runShots, photo, bottomGrad, topGrad, still, print, claim, hookNumber, ledger, freeze, grid3, lowerThird, quoteBig, ch,
  NP, strap, eyebrow, flap, stamp, plate, docCard, VI, viGround, viTag, flashIn, paper, circle, panelImg, board, YEL, INK, RED } from './kit.js';

// ---------- tags: what it is · place · date · licence ----------
const MSHA = 'US MINE-SAFETY TRAINING FILM';
export const TAG = {
  pm_vc: "PM'S REVIEW MEETING ON THE CHINAKURI BLAST · 18 DEC 2026 · PMO INDIA, CC BY 4.0",
  jharia_pit: 'FILE · OPEN-PIT COAL MINE, JHARIA, JHARKHAND · 2013 · INTL ACCOUNTABILITY PROJECT, CC BY 2.0',
  jharia_view: 'FILE · INSIDE AN OPEN-PIT MINE, JHARIA · 2013 · INTL ACCOUNTABILITY PROJECT, CC BY 2.0',
  dhanbad_mine: 'FILE · COAL MINE, DHANBAD, JHARKHAND · CC BY 2.0',
  open_mines: 'FILE · OPEN-CAST COAL MINES, INDIA · 2023 · HARSHADDU, CC BY 4.0',
  raniganj1867: 'ARCHIVE · OUTLINE MAP OF THE RANEEGUNJ COAL FIELD · 1867 · BRITISH LIBRARY (PD)',
  raniganj_temple: 'FILE · TEMPLE IN A COAL MINE, RANIGANJ · 2017 · ABHINABA BASU, CC BY 2.0',
  swarup: 'FILE · ANIL SWARUP (LEFT), THEN COAL SECRETARY · NEW DELHI · 2015 · GODL-INDIA',
  reddy2025: 'FILE · COAL MINISTER G. KISHAN REDDY · 2025 · GODL-INDIA',
  reddy_guwahati: 'FILE · COAL MINISTER G. KISHAN REDDY · GUWAHATI · JUNE 2025 · GODL-INDIA',
  rs_chamber: 'FILE · RAJYA SABHA CHAMBER, NEW PARLIAMENT BUILDING · 2023 · GODL-INDIA',
  mock: 'MOCK-UP COAL MINE · BIRLA INDUSTRIAL & TECHNOLOGICAL MUSEUM, KOLKATA · 2010 · BISWARUP GANGULY, CC BY 3.0',
  det: `FILE · METHANE DETECTOR · ${MSHA} · 1994 · MSHA (PD)`,
  head_walk: `FILE · PRE-SHIFT GAS CHECK · ${MSHA} · 1994 · MSHA (PD)`,
  walk2: `FILE · PRE-SHIFT GAS CHECK · ${MSHA} · 1994 · MSHA (PD)`,
  lamp_dark: `FILE · UNDERGROUND HEADING · ${MSHA} · 1994 · MSHA (PD)`,
  board: `FILE · FIRE BOSS CHALKS THE DATE OF HIS GAS CHECK · ${MSHA} · 1994 · MSHA (PD)`,
  cables: `FILE · UNDERGROUND ELECTRICAL GEAR · ${MSHA} · 1994 · MSHA (PD)`,
  fan: `FILE · A MINE'S MAIN VENTILATION FAN · ${MSHA} · 1994 · MSHA (PD)`,
  lamproom: `FILE · LAMP ROOM BEFORE A SHIFT · ${MSHA} · 1994 · MSHA (PD)`,
  helmet: `FILE · MINER, UNDERGROUND · ${MSHA} · 1994 · MSHA (PD)`,
  miner2: `FILE · MINER, UNDERGROUND · ${MSHA} · 1994 · MSHA (PD)`,
  crew_lamps: `FILE · MINERS UNDERGROUND · ${MSHA} · 1998 · MSHA (PD)`,
  rescue_gear: `FILE · MINE RESCUE TEAM · ${MSHA} · 1998 · MSHA (PD)`,
  res_walk: `FILE · MINE RESCUE DRILL · ${MSHA} · 1998 · MSHA (PD)`,
  res_group: `FILE · MINE RESCUE DRILL · ${MSHA} · 1998 · MSHA (PD)`,
  res_mask: `FILE · MINE RESCUE DRILL · ${MSHA} · 1998 · MSHA (PD)`,
  res_dark: `FILE · MINE RESCUE DRILL · ${MSHA} · 1998 · MSHA (PD)`,
  res_team: `FILE · MINE RESCUE DRILL · ${MSHA} · 1998 · MSHA (PD)`,
};
const tg = n => TAG[n] || (n.startsWith('mock') ? TAG.mock : '');
const has = n => !!CLIPS[n];

// ---------- shared helpers for this video ----------
// SD archive clip: never enlarged beyond its prepared 960x720 frame; sits in a window over its own blurred enlargement
export function clipWin(ctx, name, lt, { cx = 960, cy = 452, from = 0, speed = 1, w = 960, h = 720, dark = .5 } = {}) {
  const im = frame(name, lt, { from, speed });
  cover(ctx, im, 0, 0, W, H, { zoom: 1.15, filter: `blur(26px) brightness(${dark}) saturate(1.05)` });
  const x = cx - w / 2, y = cy - h / 2;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.65)'; ctx.shadowBlur = 50; ctx.fillStyle = '#000'; ctx.fillRect(x, y, w, h); ctx.restore();
  cover(ctx, im, x, y, w, h, { zoom: 1 + .02 * Math.min(lt, 6) / 6, filter: 'contrast(1.05) saturate(1.04)' });
  return { x, y, w, h };
}
// a photo that may be small: full bleed if big enough, else a print
function pic(ctx, name, lt, d, o = {}) {
  const im = photo(name);
  if (im && im.naturalWidth < 1700 && !o.force) return print(ctx, name, lt, d, { maxw: o.maxw || 1300, cy: o.cy || 440 });
  still(ctx, name, lt, d, o);
}
const opinion = (ctx, a = 1, x = 56, y = 92) => tag(ctx, 'OPINION', x, y, 'source', { alpha: a });
function dateChip(ctx, s, x = 120, y = 700, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.font = '700 40px Oswald'; const w = ctx.measureText(s).width + 40; ctx.fillStyle = YEL; ctx.fillRect(x, y, w, 64); txt(ctx, s, x + 20, y + 48, '700 40px Oswald', INK, { id: 'date' }); ctx.restore(); }
const chap = (ctx, gt, id) => { const L = line(id); if (L.chapter) chapter(ctx, gt, L.chapter.n, L.chapter.title, L.t0); };
// caption that holds for a whole line (or a span)
const capL = (ctx, gt, id, parts, o = {}) => claim(ctx, gt, L0(id) + (o.d || .2), parts, { hold: (o.until ?? L1(id) + line(id).gap) - L0(id) - (o.d || .2), size: o.size || 84, y: o.y || 880 });

// ---------- locator map (Natural Earth coastline + rivers; no borders; coalfield extent schematic) ----------
let MAP = null; fetch('media/map.json').then(r => r.json()).then(j => { MAP = j; }).catch(() => { MAP = { rivers: [], coast: [] }; });
const PLACES = [['KOLKATA', 88.36, 22.57], ['DURGAPUR', 87.32, 23.55], ['ASANSOL', 86.98, 23.68]];
function mapShot(ctx, t, t0, d) {
  ctx.fillStyle = NP.ink; ctx.fillRect(0, 0, W, H);
  const k = eio(clamp((t - t0 - 2.4) / Math.max(1, d - 3.4)));
  const cx = 87.3 + .05 * k, cy = 23.35, s = lerp(520, 560, k);
  const P = (lon, lat) => [960 + (lon - cx) * s * Math.cos(23.5 * Math.PI / 180), 470 - (lat - cy) * s];
  if (!MAP) return;
  ctx.lineJoin = 'round';
  // land hint: coast drawn; sea side darker
  ctx.strokeStyle = 'rgba(244,241,232,.7)'; ctx.lineWidth = 3;
  for (const r of MAP.coast) { ctx.beginPath(); r.pts.forEach(([x, y], i) => { const [a, b] = P(x, y); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); }); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(120,170,200,.75)'; ctx.lineWidth = 3;
  for (const r of MAP.rivers) { ctx.beginPath(); r.pts.forEach(([x, y], i) => { const [a, b] = P(x, y); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); }); ctx.stroke(); }
  // coalfield: dashed schematic extent along the Damodar between Dhanbad and Durgapur
  const kc = eo((t - t0 - .9) / .8);
  if (kc > 0) { const [ex, ey] = P(87.0, 23.67); ctx.save(); ctx.globalAlpha = kc; ctx.setLineDash([12, 9]); ctx.strokeStyle = NP.acc; ctx.lineWidth = 3; ctx.fillStyle = 'rgba(242,207,29,.10)';
    ctx.beginPath(); ctx.ellipse(ex, ey, .42 * s, .13 * s, -.12, 0, 7); ctx.fill(); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    txt(ctx, 'RANIGANJ COALFIELD', ex - .30 * s, ey + .13 * s + 44, '800 34px BarlowXB', NP.acc, { pass: true }); }
  PLACES.forEach(([n, lo, la], i) => { const [a, b] = P(lo, la); if (a < 40 || a > W - 40 || b < 60 || b > 900) return; ctx.fillStyle = NP.paper; ctx.beginPath(); ctx.arc(a, b, 7, 0, 7); ctx.fill(); txt(ctx, n, a + 14, b - 12, '600 24px PlexMono', NP.paper, { id: 'pl' + i, track: 2 }); });
  const kk = eo((t - t0 - 1.6) / .5);
  if (kk > 0) { const [a, b] = P(86.85, 23.73); ctx.strokeStyle = '#FE6B3D'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(a, b, 26 + 40 * (1 - kk), 0, 7); ctx.stroke(); ctx.fillStyle = '#FE6B3D'; ctx.beginPath(); ctx.arc(a, b, 9, 0, 7); ctx.fill();
    txt(ctx, 'CHINAKURI NO. 3 · KULTI', a - 470, b - 40, '800 40px BarlowXB', '#FE6B3D', { pass: true }); }
  txt(ctx, 'SCHEMATIC · COALFIELD EXTENT APPROXIMATE · NATURAL EARTH', 96, 760, '600 16px PlexMono', NP.gold, { pass: true, track: 2 });
}

// ===================== S1 hook + thesis (caption-news) =====================
function S1(ctx, gt) {
  const T = TL.title;
  if (titleCard(ctx, gt, T[0], T[1], 'CHINAKURI WASN’T BAD LUCK. INDIA OUTSOURCED THE RISK.')) return;
  const shots = [
    [0, L0('p1_02') - .1, (c, lt, d) => { still(c, 'jharia_pit', lt, d, { z0: 1.0, dz: .07, fy: .6 }); footTag(c, TAG.jharia_pit); }],
    [L0('p1_02') - .1, T[0], (c, lt, d) => { clipWin(c, 'lamp_dark', lt, { from: 17, dark: .35 * (1 - clamp((lt - 2) / 1.5)) }); c.fillStyle = `rgba(0,0,0,${clamp((lt - 2.2) / 1.2) * .85})`; c.fillRect(0, 0, W, H); footTag(c, TAG.lamp_dark); }],
    [T[1], L0('p1_04'), (c, lt, d) => { still(c, 'pm_vc', lt, d, { z0: 1.0, dz: .10, fx: .1, fy: .2 }); footTag(c, TAG.pm_vc); }],
    [L0('p1_04'), L0('p1_05'), (c, lt, d) => { still(c, 'pm_vc', lt, d, { z0: 2.0, dz: .06, fx: .0, fy: .1 }); footTag(c, TAG.pm_vc); lowerThird(c, lt - .3, 'CHINAKURI NO. 3', 'Kulti, near Asansol, Paschim Bardhaman district, West Bengal'); }],
    [L0('p1_05'), L0('p1_06'), (c, lt) => { c.save(); cover(c, photo('pm_vc'), 0, 0, W, H, { zoom: 2.12 + .1 * eo(lt / .3), fx: .0, fy: .1, filter: 'saturate(.5) contrast(1.05)' }); c.restore(); if (lt < .14) { c.fillStyle = `rgba(255,255,255,${1 - lt / .14})`; c.fillRect(0, 0, W, H); } footTag(c, TAG.pm_vc); }],
    [L0('p1_06'), L0('p1_08'), (c, lt, d) => { still(c, 'jharia_view', lt, d, { z0: 1.0, dz: .06 }); footTag(c, TAG.jharia_view); }],
    [L0('p1_08'), L0('p1_09'), (c, lt, d) => { still(c, 'open_mines', lt, d, { z0: 1.0, dz: .06 }); footTag(c, TAG.open_mines); }],
    [L0('p1_09'), L0('p1_12'), (c, lt, d, g) => grid3(c, g, [
      { at: L0('p1_09') + .5, label: 'OWNER LIABLE', mark: '1', pic: 'pm_vc', fx: .0 },
      { at: L0('p1_10') + .3, label: 'GAS CHECKED', mark: '2', pic: 'det', kind: 'clip', from: 7 },
      { at: L0('p1_11') + .3, label: 'SAME INSURANCE', mark: '3', pic: 'jharia_pit', fx: .45 }])],
    [L0('p1_12'), 999, (c, lt) => { clipWin(c, 'crew_lamps', lt, { from: 1 }); footTag(c, TAG.crew_lamps); }],
  ];
  runShots(ctx, gt, shots);
  const card = gt >= L0('p1_09') && gt < L0('p1_12');
  if (!card) { bottomGrad(ctx); topGrad(ctx); }
  if (gt < L0('p1_02') - .1) hookNumber(ctx, gt, .17, 61, '', 'MEN ON THE SECOND SHIFT · SUNDAY 13 DEC 2026');
  if (gt < L0('p1_02') - .1) srcTag(ctx, 'BUSINESS STANDARD · 22 DEC 2026', clamp((gt - .3) / .2));
  capL(ctx, gt, 'p1_02', ['ABOUT', '{7 PM}'], { size: 110, until: T[0] - .3 });
  claim(ctx, gt, ch('p1_03', 0).t0 + .1, ['3 OUT ALIVE'], { hold: ch('p1_03', 1).t0 - ch('p1_03', 0).t0 });
  claim(ctx, gt, ch('p1_03', 1).t0 + .1, ['{42 BODIES} FOUND'], { hold: ch('p1_03', 2).t0 - ch('p1_03', 1).t0 });
  claim(ctx, gt, ch('p1_03', 2).t0 + .1, ['16+', '{STILL MISSING}'], { hold: L0('p1_04') - ch('p1_03', 2).t0 - .1 });
  if (gt > ch('p1_03', 0).t0 && gt < L0('p1_04')) srcTag(ctx, 'BUSINESS STANDARD · IANS · 22 DEC 2026');
  claim(ctx, gt, ch('p1_04', 1).t0 - .7, ['COAL INDIA', '{OWNS IT.}'], { hold: 2.65 });
  claim(ctx, gt, ch('p1_04', 1).t0 + 2.0, ['A PRIVATE FIRM', '{RAN IT.}'], { hold: L0('p1_05') + .25 - ch('p1_04', 1).t0 - 2.0 });
  capL(ctx, gt, 'p1_05', ['THAT’S', '{THE ARGUMENT.}'], { size: 110 });
  capL(ctx, gt, 'p1_06', ['REOPEN OLD MINES?', '{FINE.}']);
  capL(ctx, gt, 'p1_07', ['INDIA NEEDS', '{THE COAL.}']);
  capL(ctx, gt, 'p1_08', ['OUTSOURCED', '{THE RISK.}', 'NOT THE BLAME.'], { size: 80 });
  capL(ctx, gt, 'p1_12', ['HOW I', 'GOT', '{THERE →}'], { size: 72 });
  if (gt >= L0('p1_06') && gt < L0('p1_12')) opinion(ctx);
  subtitles(ctx, gt); bug(ctx);
  wipe(ctx, gt, window.SEC, c => { c.fillStyle = YEL; c.fillRect(760, 470, 400, 90); txt(c, 'THE DEAL', 800, 535, '700 64px Oswald', INK, { pass: true }); });
}

// ===================== S2 the deal (news-package) =====================
function flow(ctx, t, t0) {   // revenue sharing in three boxes
  const B = [['PRIVATE FIRM', 'mines the coal', 96], ['SELLS IT', 'keeps the revenue', 400], ['COAL INDIA', 'gets a cut', 704]];
  B.forEach(([a, b, x], i) => { const k = eo((t - t0 - i * .7) / .3); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = i === 2 ? NP.acc : NP.ink3; ctx.fillRect(x, 300, 270, 200);
    txt(ctx, a, x + 20, 380, '800 42px BarlowXB', i === 2 ? NP.ink : NP.paper, { id: 'fb' + i }); txt(ctx, b, x + 20, 430, '600 28px BarlowSB', i === 2 ? NP.ink : NP.gold, { id: 'fbb' + i });
    if (i) { ctx.fillStyle = NP.gold; ctx.beginPath(); ctx.moveTo(x - 28, 390); ctx.lineTo(x - 8, 400); ctx.lineTo(x - 28, 410); ctx.fill(); } ctx.restore(); });
}
function split892(ctx, t, t0) {   // spec card: one scale, 8 vs 92
  eyebrow(ctx, 'REVENUE SPLIT · CHINAKURI NO. 3 · 25 YEARS', 160);
  const k = eo((t - t0) / .9), x = 96, w = 1640;
  ctx.fillStyle = NP.ink3; ctx.fillRect(x, 300, w, 150);
  ctx.fillStyle = NP.acc; ctx.fillRect(x, 300, w * .08 * k, 150);
  ctx.fillStyle = 'rgba(244,241,232,.85)'; ctx.fillRect(x + w * .08 * k, 300, w * .92 * clamp((t - t0 - .9) / 1.1), 150);
  txt(ctx, `${Math.round(8 * k)}%`, x, 560, '800 120px BarlowXB', NP.acc, { pass: true }); reg('s8', '8%', x, 440, x + 200, 570); txt(ctx, 'EASTERN COALFIELDS (OWNER)', x, 610, '600 28px BarlowSB', NP.paper, { id: 's8b' });
  if (t > t0 + 1.4) { txt(ctx, '92%', x + w, 560, '800 120px BarlowXB', NP.paper, { align: 'right', id: 's92' }); txt(ctx, 'THE OPERATOR', x + w, 610, '600 28px BarlowSB', NP.paper, { align: 'right', id: 's92b' }); }
  srcTag(ctx, 'OPEN · THE WIRE · 20 DEC 2026', 1, 680);
}
function chain(ctx, t, items) {   // dated chain: [{at, date, what, col}]
  items.forEach((it, i) => { if (t < it.at) return; const k = eo((t - it.at) / .3), x = 96 + i * 460;
    ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = NP.ink3; ctx.fillRect(x, 260, 420, 260); ctx.fillStyle = it.col || NP.acc; ctx.fillRect(x, 260, 420, 8);
    txt(ctx, it.date, x + 28, 360, '800 64px BarlowXB', it.col || NP.acc, { id: 'cd' + i }); wrap(ctx, it.what, 370, '600 32px BarlowSB').forEach((s, j) => txt(ctx, s, x + 28, 420 + j * 40, '600 32px BarlowSB', NP.paper, { id: `cw${i}_${j}` }));
    if (i) { ctx.fillStyle = NP.gold; ctx.fillRect(x - 40, 388, 40, 4); } ctx.restore(); });
}
function quoteNP(ctx, t, t0, lines, who, src, { ul = null, pinAt = null, pin = '' } = {}) {   // package quote card
  ctx.fillStyle = NP.ink; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = `rgba(212,176,100,${.03 + .01 * i})`; ctx.fillRect(1200 + i * 90, 0, 40, H); }
  txt(ctx, '“', 96, 330, '800 260px BarlowXB', NP.acc, { pass: true });
  lines.forEach((s, i) => { const k = eo((t - t0 - .2 - i * .18) / .3); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - k) * 30); txt(ctx, s, 250, 300 + i * 92, 'italic 600 70px SerifIt', NP.paper, { id: 'nq' + i }); ctx.restore(); });
  if (ul) { const [li, a, b, at] = ul; const kk = eo((t - at) / .5); if (kk > 0) { ctx.font = 'italic 600 70px SerifIt'; const pre = ctx.measureText(lines[li].slice(0, a)).width, w = ctx.measureText(lines[li].slice(a, b)).width; ctx.fillStyle = NP.acc; ctx.fillRect(250 + pre, 300 + li * 92 + 16, w * kk, 8); } }
  ctx.fillStyle = NP.gold; ctx.fillRect(250, 330 + lines.length * 92, 600, 3);
  txt(ctx, who, 250, 390 + lines.length * 92, '600 30px BarlowSB', NP.gold, { id: 'nqw' });
  if (pinAt && t > pinAt) stamp(ctx, pin, 1500, 740, t, pinAt, { size: 46 });
  srcTag(ctx, src, 1, 52);
}
function S2(ctx, gt) {
  ctx.fillStyle = NP.ink; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(1400, 300, 50, 1400, 300, 1200); g.addColorStop(0, 'rgba(242,207,29,.06)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const pibA = ['“…minimize the import of thermal coal…”', 'Revive closed mines · produce more coal', '“…creating employment opportunities', 'for local people.”'];
  const t13 = L0('p1_13'), mapEnd = ch('p1_13', 1).t0 + 1.2;
  const shots = [
    [0, mapEnd, (c, lt, d) => mapShot(c, gt, t13 - .2, mapEnd - t13 + .2)],
    [mapEnd, L0('p1_14'), (c, lt, d) => { const im = photo('raniganj1867'); c.fillStyle = '#2a2722'; c.fillRect(0, 0, W, H);
      if (im) { const k = eio(clamp((lt - .2) / 1.6)), z = lerp(1.0, 2.1, k), px = lerp(960, 632, k), py = lerp(546, 532, k), sx = lerp(960, 900, k), sy = lerp(540, 460, k);
        c.save(); c.translate(sx, sy); c.scale(z * W / im.naturalWidth, z * W / im.naturalWidth); c.translate(-px * im.naturalWidth / W, -py * im.naturalWidth / W); c.filter = 'contrast(1.04)'; c.drawImage(im, 0, 0); c.restore();
        if (lt > 1.9) { const kk = eo((lt - 1.9) / .5); c.strokeStyle = NP.acc; c.lineWidth = 7; c.beginPath(); c.ellipse(sx, sy - 4, 150, 62, -.05, -Math.PI / 2, -Math.PI / 2 + kk * Math.PI * 2); c.stroke();
          if (lt > 2.4) { c.fillStyle = NP.ink; c.fillRect(sx + 180, sy + 40, 640, 120); txt(c, '“CHEENACOORY” = CHINAKURI', sx + 204, sy + 98, '800 46px BarlowXB', NP.acc, { id: 'chee' }); txt(c, 'with its yearly output, as printed in 1867', sx + 204, sy + 140, '600 28px BarlowSB', NP.paper, { id: 'chee2' }); } } }
      footTag(c, TAG.raniganj1867); }],
    [L0('p1_14'), L0('p1_15'), (c, lt, d) => { eyebrow(c, 'CHINAKURI NO. 3 · EASTERN COALFIELDS (COAL INDIA)'); flap(c, 96, 260, 'OPEN', 'SHUT', gt, L0('p1_14') + 1.6, { tile: 190, hgt: 220 });
      const k = eo((gt - ch('p1_14', 1).t0) / .3); c.globalAlpha = k; txt(c, 'COAL > 500 M DOWN', 96, 590, '800 72px BarlowXB', NP.paper, { id: 'deep' }); c.globalAlpha = 1;
      plate(c, 'mock_6133', lt, d, 'img', { tag: 'MOCK-UP UNDERGROUND COAL MINE · BIRLA MUSEUM, KOLKATA · 2010 · B. GANGULY, CC BY 3.0' }); srcTag(c, 'MINISTRY OF COAL, LOK SABHA, MAR 2026 · VIA THE WIRE', 1, 160); }],
    [L0('p1_15'), L0('p1_16'), (c, lt, d) => { eyebrow(c, '6 MAY 2022 · MUMBAI · COAL INDIA INVESTORS’ MEET'); txt(c, '20', 96, 470, '800 300px BarlowXB', NP.acc, { id: 'n20' }); txt(c, 'CLOSED UNDERGROUND MINES', 96, 540, '800 50px BarlowXB', NP.paper, { id: 'n20b' }); txt(c, 'offered to private players · revenue sharing', 96, 590, '600 30px BarlowSB', NP.gold, { id: 'n20c' });
      plate(c, 'dhanbad_mine', lt, d, 'img', { tag: TAG.dhanbad_mine }); srcTag(c, 'PIB · MINISTRY OF COAL · 6 MAY 2022', 1, 160); }],
    [L0('p1_16'), L0('p1_17'), (c, lt, d) => { eyebrow(c, 'HOW REVENUE SHARING WORKS'); flow(c, gt, L0('p1_16') + 1.2); plate(c, 'mock_6136', lt, d, 'img', { tag: 'MOCK-UP COAL MINE · BIRLA MUSEUM, KOLKATA · 2010 · B. GANGULY, CC BY 3.0' }); srcTag(c, 'PIB · 24 FEB & 6 MAY 2022', 1, 160); }],
    [L0('p1_17'), L0('p1_18'), (c, lt, d) => { eyebrow(c, 'THE GOVERNMENT’S CASE · 6 MAY 2022'); docCard(c, pibA, 96, 220, gt, L0('p1_17') + .1, { w: 1100, title: 'PIB · MINISTRY OF COAL · 6 MAY 2022 · EXCERPTS', hi: [0, 2] }); plate(c, 'jharia_view', lt, d, 'img', { tag: 'FILE · JHARIA · 2013 · IAP, CC BY 2.0' }); }],
    [L0('p1_18'), L0('p1_20'), (c, lt) => quoteNP(c, gt, L0('p1_18'), ['“…will also ensure safety and maintain', 'the social, environmental, and operational', 'sustainability at these mines through', 'the help of private participation.”'], 'PIB RELEASE · COAL INDIA’S CLOSED-MINES OFFER · MUMBAI, 6 MAY 2022', 'PIB · 6 MAY 2022', { ul: [0, 12, 25, ch('p1_18', 0).t0 + .3], pinAt: L0('p1_19') + .2, pin: 'COMING BACK TO THIS' })],
    [L0('p1_20'), L0('p1_21'), (c, lt, d) => { eyebrow(c, 'DECEMBER 2022 · AWARDED'); txt(c, 'RANCHI COAL', 96, 340, '800 96px BarlowXB', NP.paper, { id: 'rc1' }); txt(c, 'TRANSPORT CONTRACTOR', 96, 440, '800 96px BarlowXB', NP.paper, { id: 'rc2' }); stamp(c, '25 YEARS', 560, 600, gt, ch('p1_20', 1).t0 + .3);
      plate(c, 'open_mines', lt, d, 'img', { tag: 'FILE · OPEN-CAST COAL MINES, INDIA · 2023 · CC BY 4.0' }); srcTag(c, 'OPEN · THE WIRE · 20 DEC 2026', 1, 160); }],
    [L0('p1_21'), L0('p1_22'), (c, lt, d) => split892(c, gt, L0('p1_21') + 1.0)],
    [L0('p1_22'), L0('p1_25'), (c, lt, d) => { eyebrow(c, 'WHO RAN THE MINE');
      chain(c, gt, [{ at: L0('p1_22') + .2, date: 'DEC 2022', what: 'Contract awarded to the parent contractor' }, { at: ch('p1_22', 1).t0 + .6, date: '14 MAR 2023', what: 'Innovative Mining Projects Pvt Ltd registered (subsidiary)' }]);
      if (gt > L0('p1_23') + .3) stamp(c, '+3 MONTHS', 760, 620, gt, L0('p1_23') + .3);
      if (gt > L0('p1_24')) { opinion(c, 1, 56, 210); txt(c, 'Legal. Common. And a 2-year-old firm on the gate.', 96, 740, '600 40px BarlowSB', NP.gold, { id: 'op24' }); }
      plate(c, 'mock_6140', lt, d, 'img', { tag: 'MOCK-UP COAL MINE · BIRLA MUSEUM, KOLKATA · 2010 · B. GANGULY, CC BY 3.0' }); srcTag(c, 'THE WIRE · 20 DEC 2026 · INDIAN EXPRESS VIA VISIONIAS', 1, 160); }],
    [L0('p1_25'), L0('p1_26'), (c, lt, d) => { eyebrow(c, 'HANDED OVER → EXPLOSION'); flap(c, 96, 250, 'JUN 2025', 'DEC 2026', gt, ch('p1_25', 1).t0 - .2, { tile: 98, hgt: 150 });
      const k = eo((gt - ch('p1_25', 1).t0 - .6) / .3); c.globalAlpha = k; txt(c, '18 MONTHS', 96, 600, '800 120px BarlowXB', '#FE6B3D', { id: 'm18' }); c.globalAlpha = 1;
      plate(c, 'jharia_pit', lt, d, 'img', { tag: 'FILE · JHARIA · 2013 · IAP, CC BY 2.0' }); srcTag(c, 'LOK SABHA ANSWER, MAR 2026 · VIA THE WIRE', 1, 160); }],
    [L0('p1_26'), L0('p1_28'), (c, lt, d) => { still(c, 'raniganj_temple', lt, d, { z0: 1.06, dz: .06, fx: .4 }); bottomGrad(c, .7, 400); footTag(c, TAG.raniganj_temple); opinion(c);
      const s = gt < L0('p1_27') ? ['8% ISN’T THE SCANDAL.', 'Reviving a mine nobody wants is normal.'] : ['WHAT DID COAL INDIA THINK IT SOLD?', 'Not just the coal. The worry.'];
      c.fillStyle = 'rgba(18,20,23,.86)'; c.fillRect(70, 540, 1500, 170); txt(c, s[0], 96, 620, '800 78px BarlowXB', NP.paper, { id: 'op1' }); txt(c, s[1], 96, 680, '600 38px BarlowSB', NP.acc, { id: 'op2' }); }],
    [L0('p1_28'), L0('p1_29'), (c, lt) => quoteNP(c, gt, L0('p1_28') + .15, ['Labour and safety at handed-over mines:', '“matters for the respective authority”'], 'EASTERN COALFIELDS, ASKED BY THE WIRE', 'THE WIRE · 20 DEC 2026', { ul: [1, 13, 37, ch('p1_28', 1).t0 + .6] })],
    [L0('p1_29'), 9999, (c, lt, d) => { still(c, 'pm_vc', lt, d, { z0: 1.6, dz: .08, fx: .0, fy: .25 }); bottomGrad(c, .75, 380); footTag(c, TAG.pm_vc); opinion(c);
      c.fillStyle = 'rgba(18,20,23,.86)'; c.fillRect(70, 560, 1100, 170); txt(c, 'IN A MINE IT OWNS.', 96, 640, '800 84px BarlowXB', NP.paper, { id: 'own' }); if (gt > ch('p1_29', 1).t0) txt(c, 'With its own officers on site.', 96, 700, '600 40px BarlowSB', NP.acc, { id: 'own2' }); }],
  ];
  runShots(ctx, gt, shots);
  chap(ctx, gt, 'p1_13');
  if (gt >= L0('p1_14') && gt < L0('p1_26') && !(gt >= L0('p1_18') && gt < L0('p1_20'))) strap(ctx, gt, 'MINES · KULTI, WEST BENGAL', 'HOW A SHUT MINE WAS REOPENED', 'Coal India’s 2022 revenue-sharing offer for closed mines', L0('p1_14'));
  subtitles(ctx, gt); bug(ctx);
  wipe(ctx, gt, window.SEC, c => { c.save(); c.translate(700, 380); c.rotate(-.03); c.fillStyle = VI.paper; c.fillRect(0, 0, 520, 300); c.fillStyle = '#1D1D1B'; c.fillRect(0, 0, 520, 40); txt(c, 'UNION LETTER · 11 DEC 2026', 16, 28, '600 16px PlexMono', '#E4E0D4', { pass: true }); txt(c, 'RECEIVED', 120, 190, '700 64px Oswald', VI.red, { pass: true }); c.restore(); });
}

// ===================== S3 the warning (visual-investigation) =====================
function readout(ctx, s, sub, t, t0, { x = 120, y = 210, size = 120 } = {}) {
  if (t < t0) return; txt(ctx, s, x, y, `700 ${size}px Oswald`, VI.t, { id: 'ro' }); if (sub) txt(ctx, sub, x, y + 46, '600 22px PlexMono', VI.t2, { id: 'ros', track: 2 }); flashIn(ctx, t, t0);
}
function dots(ctx, t, t0, n, { cols = 20, x = 120, y = 320, gap = 46, r = 14, red = 0, redAt = 0, dashFrom = 999, label = '' } = {}) {
  for (let i = 0; i < n; i++) { const k = clamp((t - t0 - i * .012) / .1); if (k <= 0) continue; const cx = x + (i % cols) * gap, cy = y + Math.floor(i / cols) * gap;
    ctx.globalAlpha = k; if (i >= dashFrom) { ctx.setLineDash([4, 4]); ctx.strokeStyle = VI.t2; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
    else if (i < red && t > redAt + i * .02) { ctx.strokeStyle = VI.red; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); }
    else { ctx.fillStyle = VI.t; ctx.beginPath(); ctx.arc(cx, cy, r * .7, 0, 7); ctx.fill(); } }
  ctx.globalAlpha = 1;
}
function rstamp(ctx, s, x, y, t, t0) { const k = (t - t0) / .14; if (k < 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-.08); ctx.scale(lerp(1.6, 1, eo(k)), lerp(1.6, 1, eo(k))); ctx.font = '700 34px PlexMono'; const w = ctx.measureText(s).width + 36; ctx.strokeStyle = VI.red; ctx.lineWidth = 4; ctx.strokeRect(-w / 2, -32, w, 54); txt(ctx, s, 0, 6, '700 34px PlexMono', VI.red, { align: 'center', pass: true }); ctx.restore(); reg('rs' + s.length, s, x - 200, y - 40, x + 200, y + 30, true); }
function col(ctx, x, title, items, t, { dashed = false, red = false, size = 40, w = 820 } = {}) {
  txt(ctx, title, x, 170, '700 56px Oswald', red ? VI.red : VI.t, { id: 'colh' + x });
  items.forEach(([s, at], i) => { if (t < at) return; const y = 236 + i * 128; if (dashed) { ctx.setLineDash([8, 6]); ctx.strokeStyle = VI.red; ctx.lineWidth = 2; ctx.strokeRect(x, y, 50, 50); ctx.setLineDash([]); }
    else { ctx.fillStyle = VI.red; ctx.fillRect(x, y, 50, 50); txt(ctx, '✓', x + 9, y + 40, '700 40px InterTight', '#fff', { pass: true }); }
    wrap(ctx, s, w - 80, `600 ${size}px InterTight`).forEach((l, j) => txt(ctx, l, x + 74, y + 40 + j * (size + 8), `600 ${size}px InterTight`, VI.t, { id: `ci${x}_${i}_${j}` })); flashIn(ctx, t, at); });
}
function S3(ctx, gt) {
  viGround(ctx);
  const letter = ['To: ECL CMD · DGMS Sitarampur · Dy. Chief Labour Commissioner', 'Alleges: unreported fatal accidents', 'Alleges: mining without approval', 'Asks: an independent probe', 'Asks: preserve CCTV and attendance records'];
  const shots = [
    [0, L0('p1_32'), (c, lt) => { panelImg(c, 'pm_vc', 120, 300, 1680, 560, 'img', lt, { fy: .25 }); viTag(c, 'PMO INDIA · 18 DEC 2026 · CC BY 4.0', 120, 890); readout(c, 'THE THREE DAYS BEFORE', null, gt, L0('p1_31') + .5, { size: 90 }); }],
    [L0('p1_32'), L0('p1_33'), (c, lt) => { readout(c, 'THU 10 DEC', 'CHINAKURI 1 & 2 · NEIGHBOURING MINE', gt, L0('p1_32'));
      if (gt > ch('p1_32', 1).t0) { txt(c, 'Transformer explosion', 120, 400, '600 54px InterTight', VI.t, { id: 't1' }); txt(c, 'A contract worker injured', 120, 470, '600 54px InterTight', VI.t, { id: 't2' }); viTag(c, 'THE WIRE · 20 DEC · RNA MEDIA · 17 DEC', 120, 530); }
      if (has('cables')) { panelImg(c, 'cables', 1100, 300, 720, 540, 'clip', lt); viTag(c, TAG.cables, 1100, 870); } }],
    [L0('p1_33'), L0('p1_36'), (c, lt) => { readout(c, 'FRI 11 DEC', 'A UNION LETTER (NTUI)', gt, L0('p1_33'));
      paper(c, 120, 300, 1100, letter, gt, L0('p1_33') + 1.2, { title: 'TRANSCRIPTION OF THE LETTER’S CONTENTS, AS REPORTED BY THE WIRE', hi: { 1: ch('p1_34', 0).t0 + .2, 2: ch('p1_34', 0).t0 + 1.6, 3: L0('p1_34') + 3.6 }, size: 34 });
      if (gt > L0('p1_35')) { rstamp(c, 'RECEIVED 11 DEC · DGMS', 1530, 380, gt, ch('p1_35', 1).t0); rstamp(c, 'RECEIVED 11 DEC · LABOUR OFFICE', 1520, 500, gt, ch('p1_35', 1).t0 + .6); rstamp(c, 'RECEIVED 12 DEC · ECL HQ', 1530, 620, gt, ch('p1_35', 2).t0 + .2); viTag(c, 'STAMPS AS DESCRIBED BY THE WIRE · 20 DEC 2026', 1290, 720); } }],
    [L0('p1_36'), L0('p1_37'), (c, lt) => { c.fillStyle = '#050506'; c.fillRect(0, 0, W, H); readout(c, 'SUN 13 DEC · 19:00', 'CHINAKURI NO. 3 · SECOND SHIFT', gt, ch('p1_36', 1).t0 - .1, { x: 120, y: 520, size: 150 }); }],
    [L0('p1_37'), L0('p1_39'), (c, lt) => { col(c, 120, 'ALLEGED', [['Ventilation fan off before the men went in (families’ complaints to police)', L0('p1_37') + .3], ['Blasting while ventilation was down (a workers’ federation)', ch('p1_37', 1).t0 + .2]], gt, { dashed: true, red: true, size: 38, w: 1000 });
      if (gt > L0('p1_38')) { c.fillStyle = VI.p; c.fillRect(120, 560, 1000, 120); txt(c, 'NOT PROVEN · NO PUBLIC ANSWER FROM THE COMPANY', 150, 636, '700 40px Oswald', VI.t, { id: 'np' }); }
      viTag(c, 'RNA MEDIA · 17 DEC · THE WIRE · 20 DEC 2026', 120, 730);
      if (has('fan')) { panelImg(c, 'fan', 1200, 160, 620, 465, 'clip', lt); wrap(c, TAG.fan, 600, '600 17px PlexMono').forEach((l, i) => viTag(c, l, 1200, 655 + i * 24)); } }],
    [L0('p1_39'), L0('p1_40'), (c, lt) => { col(c, 120, 'NOT DISPUTED', [['Ventilation carries methane out of a mine', ch('p1_39', 0).t0 + .8], ['Minister: the blast damaged the exhaust fan; CO and methane above limits', ch('p1_39', 1).t0 + .3]], gt, { size: 38, w: 1000 });
      viTag(c, 'COAL MINISTER IN THE RAJYA SABHA · 22 DEC 2026 · BUSINESS STANDARD', 120, 560);
      if (has('det')) { panelImg(c, 'det', 1200, 160, 620, 465, 'clip', lt + 7); viTag(c, TAG.det, 1200, 655); } }],
    [L0('p1_40'), L0('p1_42'), (c, lt) => { readout(c, '19 FEB 1958', 'CHINAKURI · A GAS OUTBURST', gt, L0('p1_40') + .4);
      if (gt > ch('p1_40', 1).t0 + .6) { dots(c, gt, ch('p1_40', 1).t0 + .6, 176, { cols: 32, x: 130, y: 330, gap: 38, r: 11 }); txt(c, '176 MINERS KILLED', 120, 690, '700 72px Oswald', VI.t, { id: 'd58' }); viTag(c, 'GOVERNMENT DISASTER RECORDS VIA OUTLOOK · 16 DEC 2026 · AL JAZEERA', 120, 740); }
      if (gt > L0('p1_41')) { opinion(c, 1, 120, 790); txt(c, 'Nobody can say nobody knew.', 120, 880, 'italic 500 54px SerifIt', VI.red, { id: 'op41' }); } }],
    [L0('p1_42'), L0('p1_44'), (c, lt) => { readout(c, 'HOW MANY UNDERGROUND?', null, gt, L0('p1_42'), { size: 90 });
      if (gt > ch('p1_42', 1).t0) { txt(c, '48', 120, 520, '700 240px Oswald', VI.t2, { id: 'h48' }); if (gt > ch('p1_42', 1).t0 + 1.0) { c.strokeStyle = VI.red; c.lineWidth = 10; c.beginPath(); c.moveTo(100, 440); c.lineTo(400, 440); c.stroke(); } viTag(c, '14 DEC · AL JAZEERA (AFP)', 120, 570); }
      if (gt > ch('p1_42', 1).t0 + 1.0) { txt(c, '58', 560, 520, '700 240px Oswald', VI.t, { id: 'h58' }); viTag(c, '16 DEC LIST · THE WIRE', 560, 570); }
      if (has('lamproom')) { panelImg(c, 'lamproom', 120, 620, 640, 280, 'clip', gt - L0('p1_42')); viTag(c, 'FILE · CAP LAMPS ISSUED AT THE LAMP ROOM · US TRAINING FILM 1994 · MSHA (PD)', 120, 930); }
      if (gt > L0('p1_43')) { c.fillStyle = VI.p; c.fillRect(1000, 300, 820, 300); c.strokeStyle = VI.hl; c.strokeRect(1000, 300, 820, 300); txt(c, 'MINE MANAGER ARRESTED', 1030, 390, '700 56px Oswald', VI.t, { id: 'ma' }); wrap(c, 'He was responsible for records of who went in and out', 760, '500 36px InterTight').forEach((s, i) => txt(c, s, 1030, 460 + i * 46, '500 36px InterTight', VI.t2, { id: 'ma' + i })); viTag(c, 'RNA MEDIA · 17 DEC · THE WIRE · 20 DEC', 1030, 580); flashIn(c, gt, L0('p1_43')); } }],
    [L0('p1_44'), L0('p1_46'), (c, lt) => { txt(c, '58 TRAPPED', 120, 190, '700 72px Oswald', VI.t, { id: 'd58t' }); dots(c, gt, L0('p1_44'), 58, { cols: 20, x: 150, y: 290, gap: 70, r: 22, red: 42, redAt: L0('p1_44') + 1.2, dashFrom: 42 });
      if (gt > L0('p1_44') + 2.4) { txt(c, '42 FOUND', 1580, 330, '700 56px Oswald', VI.red, { id: 'f42' }); txt(c, '16+ MISSING', 1580, 470, '700 56px Oswald', VI.t2, { id: 'm16' }); }
      viTag(c, 'ECL VIA BUSINESS STANDARD · 22 DEC 2026', 120, 560); opinion(c, 1, 120, 620);
      if (has('miner2')) { panelImg(c, 'miner2', 1300, 520, 520, 390, 'clip', gt - L0('p1_44')); viTag(c, 'FILE · MINER · US TRAINING FILM 1994 · MSHA (PD)', 1300, 935); }
      if (gt > L0('p1_45')) txt(c, 'Can’t count the men → can’t count the methane.', 120, 790, 'italic 500 56px SerifIt', VI.t, { id: 'q45' }); }],
    [L0('p1_46'), L0('p1_48'), (c, lt) => { col(c, 120, 'SO FAR', [['8 arrested, including the operator’s managing director', L0('p1_46') + .3], ['2 sought, including a director', ch('p1_46', 1).t0 + .2], ['ECL: moving to suspend the operator’s agreement', L0('p1_47') + .3]], gt, { size: 42, w: 1200 });
      viTag(c, 'BUSINESS STANDARD · DECCAN HERALD · 22 DEC · OPEN / REUTERS · 20 DEC', 120, 650); if (has('res_mask')) { panelImg(c, 'res_mask', 1360, 200, 460, 345, 'clip', lt); viTag(c, 'FILE · RESCUE DRILL · US 1998 · MSHA (PD)', 1360, 575); } }],
    [L0('p1_48'), 9999, (c, lt) => { txt(c, 'IN THE DOCK', 120, 170, '700 56px Oswald', VI.t, { id: 'dk' }); c.fillStyle = VI.hl; c.fillRect(960, 120, 1, 520);
      c.fillStyle = VI.red; c.fillRect(120, 260, 50, 50); txt(c, '✓', 129, 300, '700 40px InterTight', '#fff', { pass: true }); txt(c, 'THE CONTRACTOR', 194, 302, '700 60px Oswald', VI.t, { id: 'ctr' });
      if (gt > ch('p1_48', 1).t0 + .8) { c.setLineDash([8, 6]); c.strokeStyle = VI.red; c.lineWidth = 2; c.strokeRect(1000, 260, 50, 50); c.setLineDash([]); txt(c, 'THE OWNER', 1074, 302, '700 60px Oswald', VI.t2, { id: 'own' }); txt(c, 'who received the letter', 1074, 360, '500 34px InterTight', VI.t2, { id: 'own2' }); }
      opinion(c, 1, 120, 440); panelImg(c, 'jharia_view', 120, 520, 1680, 400, 'img', lt, { fy: .5 }); viTag(c, 'FILE · JHARIA · 2013 · INTL ACCOUNTABILITY PROJECT, CC BY 2.0', 120, 950); }],
  ];
  runShots(ctx, gt, shots);
  chap(ctx, gt, 'p1_31');
  subtitles(ctx, gt); bug(ctx);
  wipe(ctx, gt, window.SEC, c => { c.fillStyle = VI.red; c.beginPath(); c.arc(960, 500, 28, 0, 7); c.fill(); });
}

// ===================== S4 the watchmen (caption-news) =====================
function deathsBars(ctx, t, t0) {
  ledger(ctx);
  txt(ctx, 'DEATHS IN INDIA’S COAL MINES', 120, 150, '700 60px Oswald', '#F7F5EF', { id: 'db' }); txt(ctx, 'Operational coal mines, per year', 120, 196, '500 28px InterTight', '#8D8B83', { id: 'db2' });
  const rows = [['2021', 51], ['2022', 28], ['2023', 41], ['2024', 49], ['2025', 52]];
  rows.forEach(([y, v], i) => { const at = t0 + i * .35, k = eo((t - at) / .5); if (k <= 0) return; const lit = i === 1 || i === 4; const yy = 260 + i * 118, w = v * 22 * k;
    txt(ctx, y, 120, yy + 62, '700 52px Oswald', lit ? YEL : '#D9D6CC', { id: 'dy' + i }); ctx.fillStyle = lit ? (i === 4 ? RED : YEL) : '#5E5C55'; ctx.fillRect(300, yy + 12, w, 70);
    if (k > .9) txt(ctx, String(v), 320 + w, yy + 66, '800 56px InterTight', lit ? (i === 4 ? RED : YEL) : '#F7F5EF', { id: 'dv' + i }); });
  srcTag(ctx, 'MINISTRY OF COAL, RAJYA SABHA REPLY, 21 DEC 2026 · VIA THE WIRE', 1, 52);
}
function inspSplit(ctx, t, t0) {
  ledger(ctx);
  txt(ctx, 'SAFETY INSPECTIONS OF COAL MINES', 120, 150, '700 60px Oswald', '#F7F5EF', { id: 'is' });
  const a = eo((t - t0) / .9), b = eo((t - t0 - 1.6) / .9);
  ctx.fillStyle = YEL; ctx.fillRect(956, 220, 6, 600 * eo((t - t0) / .2));
  txt(ctx, '2024', 120, 330, '700 56px Oswald', '#8D8B83', { id: 'i24' }); txt(ctx, Math.round(4278 * a).toLocaleString('en-IN'), 120, 520, '800 200px InterTight', '#F7F5EF', { pass: true });
  if (t > t0 + 1.6) { txt(ctx, '2025', 1020, 330, '700 56px Oswald', '#8D8B83', { id: 'i25' }); txt(ctx, Math.round(3565 * b).toLocaleString('en-IN'), 1020, 520, '800 200px InterTight', RED, { pass: true }); }
  if (t > t0 + 2.8) { ctx.fillStyle = RED; ctx.fillRect(1020, 600, 380, 80); txt(ctx, '−17%', 1040, 664, '800 64px InterTight', '#0E0E0C', { id: 'm17' }); }
  reg('iv', '4,278  3,565', 120, 360, 1700, 540);
  srcTag(ctx, 'MINISTRY OF COAL, RAJYA SABHA REPLY, 21 DEC 2026 · VIA THE WIRE', 1, 52);
}
function pibPage(ctx, t, t0) {   // the release returns, the safety line highlighted
  ctx.fillStyle = '#151512'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(360, 150); ctx.rotate(-.015); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 40; ctx.fillStyle = '#F4F1E8'; ctx.fillRect(0, 0, 1200, 640); ctx.restore();
  ctx.save(); ctx.translate(360, 150); ctx.rotate(-.015);
  txt(ctx, 'PRESS INFORMATION BUREAU · MINISTRY OF COAL · 6 MAY 2022', 60, 70, '600 22px PlexMono', '#5b574c', { pass: true });
  const L = ['Coal India to offer its 20 closed/discontinued', 'underground mines to private players on', 'Revenue Sharing Model', '', '“…will also ensure safety and maintain the social,', 'environmental, and operational sustainability…', '…through the help of private participation.”'];
  L.forEach((s, i) => { const y = 150 + i * 64; if (i === 4 && t > t0 + .8) { ctx.font = '500 40px Newsreader'; ctx.save(); ctx.globalAlpha = .75; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = YEL; const pre = ctx.measureText(s.slice(0, 13)).width, w = ctx.measureText(s.slice(13, 26)).width; ctx.fillRect(56 + pre, y - 34, (w + 12) * clamp((t - t0 - .8) / .4), 46); ctx.restore(); }
    txt(ctx, s, 60, y, (i < 3 ? '700 42px Newsreader' : '500 40px Newsreader'), '#1a1a1a', { id: 'pib' + i, pass: true }); });
  ctx.restore(); reg('pibp', 'ensure safety', 400, 400, 1500, 700);
  srcTag(ctx, 'PIB · 6 MAY 2022', 1, 52);
}
function darkSweep(ctx, name, t, t0, pct) {   // proportion by darkness
  still(ctx, name, t - t0 + 2, 6, { z0: 1.02, dz: .04 });
  const k = eo((t - t0 - .4) / 1.2), x = W * pct * k;
  ctx.fillStyle = 'rgba(10,8,8,.72)'; ctx.fillRect(0, 0, x, H); ctx.fillStyle = YEL; ctx.fillRect(x - 3, 0, 6, H);
}
function S4(ctx, gt) {
  const shots = [
    [0, L0('p1_51'), (c, lt, d) => { print(c, 'rs_chamber', lt, d, { maxw: 1200, cy: 440 }); footTag(c, TAG.rs_chamber); }],
    [L0('p1_51'), L0('p1_52'), (c, lt, d, g) => deathsBars(c, g, L0('p1_51') + .8)],
    [L0('p1_52'), L0('p1_53'), (c, lt, d, g) => inspSplit(c, g, L0('p1_52') + .3)],
    [L0('p1_53'), L0('p1_54'), (c, lt, d) => { still(c, 'jharia_view', lt + 2, d + 2, { z0: 1.08, dz: .05, fx: .7 }); footTag(c, TAG.jharia_view); }],
    [L0('p1_54'), L0('p1_55'), (c, lt, d, g) => pibPage(c, g, L0('p1_54') + .3)],
    [L0('p1_55'), L0('p1_56'), (c, lt, d, g) => { darkSweep(c, 'jharia_pit', g, L0('p1_55'), .53); footTag(c, TAG.jharia_pit); }],
    [L0('p1_56'), L0('p1_57'), (c, lt, d, g) => { still(c, 'swarup', lt, d, { z0: 1.25, dz: .05, fx: .25, fy: .35 }); c.fillStyle = 'rgba(10,8,14,.35)'; c.fillRect(0, 0, W, H); footTag(c, TAG.swarup); if (g > L0('p1_56') + .9) quoteBig(c, g, L0('p1_56') + .9, 'The real problem is with underground mining.', 'ANIL SWARUP, FORMER COAL SECRETARY', 'REUTERS · 17 DEC 2026'); }],
    [L0('p1_57'), L0('p1_58'), (c, lt) => { clipWin(c, 'head_walk', lt, { from: 3 }); footTag(c, TAG.head_walk); }],
    [L0('p1_58'), L0('p1_59'), (c, lt, d) => { still(c, 'jharia_pit', lt + 4, d + 4, { z0: 1.12, dz: .06, fx: .3 }); footTag(c, TAG.jharia_pit); }],
    [L0('p1_59'), L0('p1_60'), (c, lt) => { clipWin(c, 'board', lt, { from: 0 }); footTag(c, TAG.board); }],
    [L0('p1_60'), L0('p1_61'), (c, lt, d) => { pic(c, 'reddy_guwahati', lt, d, { z0: 1.0, dz: .05, fy: .3 }); footTag(c, TAG.reddy_guwahati); }],
    [L0('p1_61'), L0('p1_63'), (c, lt, d, g) => { print(c, 'reddy2025', lt, d, { maxw: 520, cx: 1500, cy: 430 }); footTag(c, TAG.reddy2025);
      if (g < L0('p1_62')) { c.fillStyle = 'rgba(10,8,14,.55)'; c.fillRect(0, 0, 1150, H); txt(c, '“', 110, 360, '700 220px Oswald', YEL, { pass: true });
        ['No stone will be left unturned', 'in fixing full accountability', 'for this incident.'].forEach((s, i) => txt(c, s, 220, 340 + i * 86, 'italic 600 66px SerifIt', '#fff', { id: 'rq' + i }));
        txt(c, '— G. KISHAN REDDY, COAL MINISTER, RAJYA SABHA, 22 DEC 2026', 220, 640, '600 26px InterTight', YEL, { id: 'rqw' }); srcTag(c, 'BUSINESS STANDARD · 22 DEC 2026'); } }],
    [L0('p1_63'), 9999, (c, lt, d, g) => { if (g < L0('p1_63') + 1.2) still(c, 'jharia_pit', lt, 6, { z0: 1.2, dz: .03, fx: .55, fy: .7 }); else { const a = L0('p1_63') + 1.2; cover(c, photo('jharia_pit'), 0, 0, W, H, { zoom: 1.22 + .1 * eo((g - a) / .3), fx: .55, fy: .7, filter: 'saturate(.45) contrast(1.05)' }); if (g - a < .14) { c.fillStyle = `rgba(255,255,255,${1 - (g - a) / .14})`; c.fillRect(0, 0, W, H); } }
      footTag(c, TAG.jharia_pit); if (g > L0('p1_64') + .6) txt(c, 'PART 2 →', 1800, 180, '700 54px Oswald', YEL, { align: 'right', id: 'p2' }); c.textAlign = 'left'; }],
  ];
  runShots(ctx, gt, shots);
  const card = (gt >= L0('p1_51') && gt < L0('p1_53')) || (gt >= L0('p1_54') && gt < L0('p1_55'));
  if (!card) { bottomGrad(ctx); topGrad(ctx); }
  chap(ctx, gt, 'p1_50');
  capL(ctx, gt, 'p1_53', ['MORE DEATHS.', '{FEWER CHECKS.}']);
  claim(ctx, gt, ch('p1_54', line('p1_54').chunks.length - 1).t0 - .5, ['THE', '{PRIVATE}', 'PART HAPPENED.'], { hold: L0('p1_55') - ch('p1_54', line('p1_54').chunks.length - 1).t0 + .5 });
  if (gt >= L0('p1_55') && gt < L0('p1_56')) { claim(ctx, gt, L0('p1_55') + 1.6, ['MORE THAN', '{HALF}', 'OF THE DEAD'], { hold: 9 }); txt(ctx, 'were contract workers, every year since 2023', 120, 960 - 30, '600 34px InterTight', '#F7F5EF', { id: 'half2' }); srcTag(ctx, 'AL JAZEERA · REUTERS · DEC 2026'); }
  capL(ctx, gt, 'p1_57', ['UNDERGROUND', '=', '{THESE MINES.}']);
  capL(ctx, gt, 'p1_58', ['NEW GUARD.', '{NOBODY CHECKS', 'THE GATE.}'], { size: 76 });
  capL(ctx, gt, 'p1_59', ['MORE PEOPLE IN.', '{FEWER INSPECTORS.}'], { size: 80 });
  if (gt >= L0('p1_60') && gt < L0('p1_61')) { dateChip(ctx, 'HIGH-LEVEL COMMITTEE · 17 DEC + 15 DAYS', 120, 820); srcTag(ctx, 'BUSINESS STANDARD · 22 DEC · OPEN · 20 DEC 2026'); }
  capL(ctx, gt, 'p1_62', ['{FULL}', 'MEANS THE OWNER TOO.']);
  claim(ctx, gt, ch('p1_63', 1).t0, ['WHAT IS A CONTRACT MINER’S LIFE', '{WORTH?}'], { hold: 99, size: 70 });
  if ((gt >= L0('p1_53') && gt < L0('p1_54')) || (gt >= L0('p1_57') && gt < L0('p1_60')) || (gt >= L0('p1_62') && gt < L0('p1_63'))) opinion(ctx, 1, 56, gt >= L0('p1_57') && gt < L0('p1_58') ? 92 : 92);
  subtitles(ctx, gt); bug(ctx);
}

export function drawSection(ctx, gt, sec) { ({ S1, S2, S3, S4 })[sec.id](ctx, gt); }
