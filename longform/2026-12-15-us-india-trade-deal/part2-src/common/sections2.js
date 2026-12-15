// Part 2 sections. S5: dataviz · S6: visual-investigation · S7: caption-news. Same shared layer as Part 1.
import { W, H, C, clamp, lerp, eo, eio, back, hash, img, frame, cover, txt, wrap, reg, TL, line, L0, L1,
  subtitles, tag, footTag, srcTag, bug, chapter } from './common.js';
import { P1 } from './sections.js';
const H1 = () => P1;
const photo = n => img(`media/img/${n}.jpg`);
const ch = (id, i) => line(id).chunks[i] || line(id).chunks[line(id).chunks.length - 1];

// ===================== S5: the $500 bn (dataviz: one sheet of paper, a red–blue pencil) =====================
const DV = { paper: '#F3EDE0', ink: '#2B2620', grid: '#D9D0BF', blue: '#2F5DA8', red: '#C8382C', pale: '#8A8070' };
function paperBg(ctx) {
  ctx.fillStyle = DV.paper; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(120,100,70,.10)';
  for (let y = 30; y < H; y += 40) for (let x = 30; x < W; x += 40) ctx.fillRect(x, y, 2, 2);
  for (let i = 0; i < 900; i++) { const x = hash(i) * W, y = hash(i + 99) * H; ctx.fillStyle = `rgba(90,70,40,${.04 + .05 * hash(i + 7)})`; ctx.fillRect(x, y, 1 + 2 * hash(i + 3), 1); }
}
// handwriting, written on progressively (k 0..1)
function hand(ctx, s, x, y, size, col, k = 1, id = null, { align = 'left' } = {}) {
  const n = Math.floor(clamp(k) * s.length); const vis = s.slice(0, n);
  ctx.save(); ctx.font = `600 ${size}px Caveat`; ctx.fillStyle = col; ctx.textAlign = align; ctx.fillText(vis, x, y); ctx.restore();
  ctx.font = `600 ${size}px Caveat`; const w = ctx.measureText(s).width; const x0 = align === 'left' ? x : align === 'center' ? x - w / 2 : x - w;
  if (id && k >= 1) reg(id, s, x0, y - size * .8, x0 + w, y + size * .2);
  if (k > 0 && k < 1) { ctx.font = `600 ${size}px Caveat`; pencil(ctx, x0 + ctx.measureText(vis).width, y, col === DV.red); }
}
function pencil(ctx, x, y, red) {   // the red–blue pencil's tip, from the lower right
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.62);
  ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(14, 10, 260, 22);
  ctx.fillStyle = '#E8C9A0'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(44, -11); ctx.lineTo(44, 11); ctx.fill();
  ctx.fillStyle = red ? DV.red : DV.blue; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(12, -3); ctx.lineTo(12, 3); ctx.fill();
  ctx.fillStyle = red ? DV.red : DV.blue; ctx.fillRect(44, -11, 240, 22); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(44, -11, 240, 6);
  ctx.restore();
}
function wobblyLine(ctx, x0, y0, x1, y1, k, col, w = 3, seed = 1) {
  const n = 30, m = Math.floor(n * clamp(k)); if (m < 1) return;
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath();
  for (let i = 0; i <= m; i++) { const u = i / n; const x = lerp(x0, x1, u) + (hash(seed * 31 + i) - .5) * 2.2, y = lerp(y0, y1, u) + (hash(seed * 17 + i) - .5) * 2.2; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke();
}
function ring(ctx, x, y, rx, ry, k, col, seed = 3) {   // un-closed pencil ring
  const m = Math.floor(48 * clamp(k)); if (m < 2) return; ctx.strokeStyle = col; ctx.lineWidth = 3.2; ctx.beginPath();
  for (let i = 0; i <= m; i++) { const a = -2.2 + i / 48 * Math.PI * 1.88; const r = 1 + (hash(seed + i) - .5) * .05; const px = x + Math.cos(a) * rx * r, py = y + Math.sin(a) * ry * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.stroke();
}
function hatchBar(ctx, x, y, w, h, k, col, dashed = false) {
  const hh = h * eo(k); if (hh <= 0) return;
  if (dashed) { ctx.setLineDash([14, 10]); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.strokeRect(x, y - hh, w, hh); ctx.setLineDash([]); return; }
  ctx.save(); ctx.beginPath(); ctx.rect(x, y - hh, w, hh); ctx.clip(); ctx.strokeStyle = col; ctx.globalAlpha = .55; ctx.lineWidth = 3;
  for (let i = -h; i < w + h; i += 12) { ctx.beginPath(); ctx.moveTo(x + i, y); ctx.lineTo(x + i + hh, y - hh); ctx.stroke(); }
  ctx.restore(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.strokeRect(x, y - hh, w, hh);
}
function taped(ctx, pic, kind, lt, x, y, w, h, rot, tagS) {   // a real picture taped to the sheet
  ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(rot); ctx.shadowColor = 'rgba(60,40,20,.35)'; ctx.shadowBlur = 18; ctx.fillStyle = '#fff'; ctx.fillRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 46); ctx.shadowBlur = 0;
  if (kind === 'clip') cover(ctx, frame(pic, lt), -w / 2, -h / 2, w, h); else cover(ctx, photo(pic), -w / 2, -h / 2, w, h, { zoom: 1.02 + .02 * lt / 8 });
  ctx.fillStyle = 'rgba(240,225,170,.75)'; ctx.fillRect(-60, -h / 2 - 26, 120, 34);
  ctx.font = '600 15px PlexMono'; ctx.fillStyle = '#4a4436'; ctx.fillText(tagS, -w / 2, h / 2 + 26); ctx.restore();
  reg('taped', tagS, x, y + h, x + w, y + h + 30, true);
}
// the chart, in chart space: baseline y 800, 6 px per $bn
const CB = { x: 260, base: 830, ppb: 5.0 };
function axis(ctx, k) {
  wobblyLine(ctx, CB.x - 40, CB.base, CB.x + 820, CB.base, k, DV.ink, 3, 5);
  wobblyLine(ctx, CB.x - 40, CB.base, CB.x - 40, CB.base - 600, k, DV.ink, 3, 6);
  if (k > .6) { [25, 50, 75, 100].forEach(v => { const y = CB.base - v * CB.ppb; ctx.fillStyle = DV.grid; ctx.fillRect(CB.x - 40, y, 860, 2); txt(ctx, '$' + v + ' bn', CB.x - 56, y + 8, '600 22px PlexMono', DV.pale, { align: 'right', pass: true }); }); }
}
function S5(ctx, gt) {
  const { runShots, bottomGrad, topGrad, clip, still, claim, freeze, viGround, viTag, flashIn, paper, circle, panelImg, claimCard, VI } = H1();
  paperBg(ctx);
  const t = gt, a4 = L0('p2_04'), a5 = L0('p2_05');
  // opening (match cut from Part 1's last frame: $500 BN)
  if (t < L0('p2_03')) {
    const s = 1 - .15 * eo((t - .3) / 1.2);
    ctx.save(); ctx.translate(960, 420); ctx.scale(s, s); txt(ctx, '$500 BN', 0, 80, '700 220px Oswald', DV.ink, { align: 'center', pass: true }); ctx.restore(); reg('o500', '$500 BN', 600, 300, 1320, 520);
    hand(ctx, '÷ 5 years', 960, 640, 72, DV.blue, (t - ch('p2_01', 0).t0 - 1.6) / .8, 'div', { align: 'center' });
    hand(ctx, '= $100 bn a year', 960, 740, 84, DV.red, (t - ch('p2_01', 1).t0 - .2) / 1.0, 'yr', { align: 'center' });
    txt(ctx, 'NEWS · 15 DEC 2026', 120, 150, '600 22px PlexMono', DV.pale, { track: 3, pass: true });
    srcTag(ctx, 'PIB · USTR · 15 DEC 2026');
    chapter(ctx, gt, 4, line('p2_02').sub, L0('p2_02'));
  } else if (t < L0('p2_07')) {
    txt(ctx, 'What India buys from the US, per year', CB.x - 40, 190, '600 54px Newsreader', DV.ink, { id: 'ct' });
    axis(ctx, (t - L0('p2_03')) / 1.2);
    // bar 1: FY2024-25 actual
    const k1 = (t - (a4 + 1.0)) / 1.2; hatchBar(ctx, CB.x + 60, CB.base, 240, 45.3 * CB.ppb, k1, DV.blue);
    if (k1 > 1) { hand(ctx, '$45 bn', CB.x + 180, CB.base - 45.3 * CB.ppb - 24, 64, DV.blue, (t - a4 - 2.3) / .5, 'b1', { align: 'center' }); txt(ctx, 'FY2024-25, ALL GOODS', CB.x + 180, CB.base + 40, '600 22px PlexMono', DV.ink, { align: 'center', id: 'b1l' }); }
    if (t > ch('p2_04', 1).t0 + .3) { hand(ctx, 'everything: oil, parts, almonds…', CB.x + 330, CB.base - 120, 44, DV.blue, (t - ch('p2_04', 1).t0 - .3) / 1.4, 'n1'); wobblyLine(ctx, CB.x + 320, CB.base - 132, CB.x + 280, CB.base - 180, (t - ch('p2_04', 1).t0 - 1.4) / .3, DV.blue, 2.5, 9); }
    // bar 2: promised — the empty next cell (dashed)
    const k2 = (t - (a5 + .4)) / 1.4; hatchBar(ctx, CB.x + 480, CB.base, 240, 100 * CB.ppb, k2, DV.red, true);
    if (k2 > 1) { hand(ctx, '$100 bn', CB.x + 600, CB.base - 100 * CB.ppb - 24, 64, DV.red, (t - a5 - 1.9) / .5, 'b2', { align: 'center' }); txt(ctx, 'PROMISED, EVERY YEAR', CB.x + 600, CB.base + 40, '600 22px PlexMono', DV.ink, { align: 'center', id: 'b2l' }); }
    if (t > ch('p2_05', 1).t0) { hand(ctx, '× 2.2', CB.x + 880, CB.base - 330, 96, DV.red, (t - ch('p2_05', 1).t0) / .6, 'x22'); ring(ctx, CB.x + 940, CB.base - 360, 120, 70, (t - ch('p2_05', 1).t0 - .6) / .6, DV.red); }
    if (t > L0('p2_06')) { hand(ctx, 'possible? — economists, via Reuters', CB.x + 780, CB.base - 470, 46, DV.red, (t - L0('p2_06') - .1) / .9, 'rq'); }
    srcTag(ctx, t < a5 ? 'PTI (COMMERCE MINISTRY DATA) · APR 2025' : 'PIB · AL JAZEERA / REUTERS · DEC 2026', 1, 905);
    bug(ctx);
  } else if (t < L0('p2_11')) {
    txt(ctx, 'Same deal, two verbs', 120, 150, '600 58px Newsreader', DV.ink, { id: 'tv' });
    const a = L0('p2_08'), b = L0('p2_09');
    if (t > L0('p2_07') + .6 && t <= a) { hand(ctx, 'INDIA (PIB):', 120, 290, 40, DV.blue, 1, 'i0'); hand(ctx, 'USTR:', 120, 600, 40, DV.red, 1, 'u0'); taped(ctx, 'd_wide', 'clip', t - L0('p2_07'), 1100, 300, 640, 360, .02, 'DORAL · 14 DEC 2026 · WHITE HOUSE (PD)'); }
    if (t > a) { hand(ctx, 'INDIA (PIB):', 120, 290, 40, DV.blue, 1, 'i1'); ['“…intends to purchase, subject to availability,', 'technical feasibility and commercial terms…”'].forEach((s, i) => hand(ctx, s, 120, 370 + i * 70, 56, DV.blue, (t - a - .3 - i * 1.6) / 1.6, 'iq' + i)); }
    if (t > b) { hand(ctx, 'USTR:', 120, 600, 40, DV.red, 1, 'u1'); hand(ctx, '“…committed to purchase…”', 120, 680, 64, DV.red, (t - b - .2) / 1.2, 'uq'); }
    if (t > L0('p2_10')) { ring(ctx, 330, 352, 120, 44, (t - L0('p2_10') - .2) / .6, DV.blue, 5); ring(ctx, 360, 662, 170, 50, (t - L0('p2_10') - 1.0) / .6, DV.red, 8); }
    if (t > ch('p2_10', 1).t0) { hand(ctx, 'a wish', 1220, 380, 80, DV.blue, (t - ch('p2_10', 1).t0) / .6, 'w1'); hand(ctx, 'a bill', 1220, 680, 80, DV.red, (t - ch('p2_10', 1).t0 - 1.2) / .6, 'w2'); }
    if (t > L0('p2_10b') + 2) { wobblyLine(ctx, 1200, 760, 1700, 760, (t - L0('p2_10b') - 2) / .8, DV.red, 4, 12); hand(ctx, 'and who decides when it falls short?', 1000, 840, 44, DV.red, (t - L0('p2_10b') - 3) / 2.2, 'wd'); }
    viTagPaper(ctx, 'PIB · 15 DEC 2026   ·   USTR VIA NEWSGRAM · 15 DEC 2026', 120, 940);
    bug(ctx);
  } else if (t < L0('p2_12')) {
    taped(ctx, 'd_sign', 'clip', t - L0('p2_11'), 120, 200, 760, 428, -.02, 'GOYAL SIGNS · DORAL · 14 DEC 2026 · WHITE HOUSE (PD)');
    hand(ctx, 'Piyush Goyal:', 1000, 300, 48, DV.blue, 1, 'g0');
    ['“there is no commitment;', 'it is an intention.”'].forEach((s, i) => hand(ctx, s, 1000, 390 + i * 76, 64, DV.blue, (t - L0('p2_11') - .5 - i * .9) / 1.0, 'gq' + i));
    if (t > ch('p2_11', 1).t0 - .4) { hand(ctx, '→ then write it in the text.', 1000, 620, 56, DV.red, (t - ch('p2_11', 1).t0 + .4) / .9, 'gw'); }
    viTagPaper(ctx, 'BUSINESS TODAY · NEWSBYTES · 15 DEC 2026', 1000, 700);
    bug(ctx);
  } else {
    txt(ctx, 'Who actually does the buying?', 120, 150, '600 58px Newsreader', DV.ink, { id: 'wb' });
    hatchBar(ctx, 160, 860, 240, 100 * CB.ppb * .9, 1, DV.red, true); hand(ctx, '$100 bn / yr', 280, 300, 52, DV.red, 1, 'pb', { align: 'center' });
    const rows = [['AIRLINES', 'aircraft & engines'], ['REFINERS', 'crude & gas'], ['COMPANIES', 'chips & data-centre kit']];
    rows.forEach(([a, b], i) => { const at = ch('p2_12', 2).t0 + i * 1.0; if (t < at) return; const y = 380 + i * 150;
      wobblyLine(ctx, 420, 600, 620, y - 16, (t - at) / .4, DV.ink, 3, 20 + i);
      hand(ctx, a, 650, y, 64, DV.ink, (t - at - .3) / .5, 'wa' + i); hand(ctx, b, 980, y, 48, DV.pale, (t - at - .6) / .8, 'wbb' + i); });
    if (t > L0('p2_13')) { hand(ctx, 'not the government', 650, 860, 56, DV.red, (t - L0('p2_13')) / 1.0, 'ng'); }
    if (t > ch('p2_13', 2).t0) taped(ctx, 'loksabha', 'img', t - ch('p2_13', 2).t0, 1320, 560, 480, 300, .03, 'LOK SABHA · 2023 · GODL-INDIA');
    viTagPaper(ctx, 'PIB · 15 DEC 2026 (CATEGORIES)', 650, 940);
    bug(ctx);
  }
  subtitles(ctx, gt);
}
function viTagPaper(ctx, s, x, y) { ctx.fillStyle = DV.red; ctx.fillRect(x, y - 13, 6, 14); txt(ctx, s, x + 14, y, '600 17px PlexMono', DV.pale, { pass: true }); }

// ===================== S6: moving ground + the case against (visual-investigation) =====================
function S6(ctx, gt) {
  const { runShots, bottomGrad, topGrad, clip, still, claim, freeze, viGround, viTag, flashIn, paper, circle, panelImg, claimCard, VI } = H1();
  viGround(ctx);
  const shots = [
    [0, L0('p2_15'), (c, lt) => { panelImg(c, 'd_trump', 0, 0, W, H, 'clip', lt); footTag(c, 'DORAL · 14 DEC 2026 · WHITE HOUSE (PD)'); }],
    [L0('p2_15'), L0('p2_16'), (c, lt) => {
      txt(c, 'THE RATE, IN SIXTEEN MONTHS', 120, 170, '700 56px Oswald', VI.t, { id: 'r16' });
      const seq = [['2025', '50%'], ['FEB 2026', '18%'], ['20 FEB', '—'], ['JUL 2026', '10%'], ['NOV 2026 · PROPOSED', '25%'], ['DEC 2026', '17%']];
      seq.forEach(([d, v], i) => { const at = L0('p2_15') + 1.3 + i * .85; if (gt < at) return; const x = 120 + i * 285;
        c.fillStyle = VI.p; c.fillRect(x, 300, 260, 300); c.strokeStyle = i === 5 ? VI.red : VI.hl; c.lineWidth = i === 5 ? 3 : 1; c.strokeRect(x, 300, 260, 300);
        txt(c, d, x + 20, 350, '600 24px PlexMono', VI.t2, { id: 'sd' + i }); txt(c, v, x + 20, 520, '700 104px Oswald', i === 5 ? VI.red : VI.t, { id: 'sv' + i }); flashIn(c, gt, at); });
      viTag(c, 'WHITE HOUSE · PTI · USTR · COMMERCE MINISTRY', 120, 660);
      panelImg(c, 'g_room', 120, 700, 1680, 220, 'clip', lt); viTag(c, 'G20 SUMMIT · DORAL · DEC 2026 · WHITE HOUSE (PD)', 120, 950); }],
    [L0('p2_16'), L0('p2_17'), (c, lt) => {
      panelImg(c, 'd_folders', 120, 130, 900, 506, 'clip', lt); viTag(c, 'JOINT STATEMENT SIGNED · DORAL · 14 DEC 2026 · WHITE HOUSE (PD)', 120, 670);
      const a = ch('p2_16', 1).t0; if (gt > a) { paper(c, 1080, 130, 720, ['Tariff rate on Indian goods:', '— not mentioned —'], gt, a, { title: 'THE SIGNED JOINT STATEMENT · 14 DEC 2026', size: 40 }); circle(c, 1360, 290, 210, gt, a + 1.2); }
      if (gt > ch('p2_16', 3).t0) { txt(c, 'THE 17%: OFFICIALS + A US PROPOSAL', 120, 790, '700 60px Oswald', VI.red, { id: 'off' }); viTag(c, 'ETV BHARAT LIVE · 15 DEC 2026 · USTR NOTICE 25 NOV 2026', 120, 850); } }],
    [L0('p2_17'), L0('p2_18'), (c, lt) => { panelImg(c, 'd_sign', 300, 500, 1320, 400, 'clip', lt + 4); viTag(c, 'DORAL · 14 DEC 2026 · WHITE HOUSE (PD)', 300, 930); paper(c, 300, 150, 1320, ['…either side to rebalance in the event of', 'a tariff modification by the other.'], gt, L0('p2_17') + .2, { title: 'PIB · COMMERCE MINISTRY · 15 DEC 2026 · QUOTED LINE', hi: { 0: L0('p2_17') + 1.4, 1: L0('p2_17') + 2.6 }, size: 48 }); }],
    [L0('p2_18'), L0('p2_19'), (c, lt) => {
      txt(c, 'WASHINGTON', 120, 170, '700 56px Oswald', VI.t, { id: 'wa' }); txt(c, 'NEW DELHI', 1000, 170, '700 56px Oswald', VI.t, { id: 'nd' }); c.fillStyle = VI.hl; c.fillRect(960, 120, 1, 760);
      panelImg(c, 'd_trump', 120, 220, 780, 440, 'clip', lt + 3); viTag(c, 'DORAL · 14 DEC 2026 · WHITE HOUSE (PD)', 120, 690);
      panelImg(c, 'pranpur08', 1000, 220, 800, 440, 'img', lt, { fy: .5 }); viTag(c, 'PHOTO · PRANPUR, MP · 2025 · CC BY 4.0', 1000, 690);
      if (gt > ch('p2_18', 1).t0) txt(c, 'One signature to change', 120, 780, '600 46px InterTight', VI.t, { id: 'os' });
      if (gt > ch('p2_18', 2).t0) txt(c, 'Hard to take back', 1000, 780, '600 46px InterTight', VI.red, { id: 'hb' });
      if (gt > L0('p2_18b')) { c.fillStyle = 'rgba(11,12,14,.78)'; c.fillRect(0, 300, W, 330); txt(c, 'A RENT DEAL WHERE THE LANDLORD', 960, 430, '700 64px Oswald', VI.t, { align: 'center', id: 'rent1' }); txt(c, 'CAN CHANGE THE RENT BY TEXT.', 960, 520, '700 64px Oswald', VI.red, { align: 'center', id: 'rent2' }); viTag(c, 'OPINION', 880, 590); } }],
    [L0('p2_19'), L0('p2_20'), (c, lt) => claimCard(c, gt, L0('p2_19'), 'kharge', 'FILE PHOTO · NEW DELHI, 2011 · GODL-INDIA', 'MALLIKARJUN KHARGE', 'CONGRESS PRESIDENT', 'India cannot afford permanent concessions in exchange for temporary tariff relief.', 'PTI VIA SIASAT · PUBLIC TV · 15 DEC 2026', { fx: .9 })],
    [L0('p2_20'), L0('p2_24'), (c, lt) => {
      txt(c, 'THE BEST CASE AGAINST ME', 120, 170, '700 60px Oswald', VI.t, { id: 'bca' });
      const items = [['1', 'Parliament doesn’t vote on trade deals, under any government', 'p2_21', 'POLICY CIRCLE · NEXT IAS'], ['2', 'You don’t publish a contract mid-scrub', 'p2_22', 'ARGUMENT'], ['3', '“I think these matters can be addressed later.”', 'p2_23', 'FICCI PRESIDENT, VIA IANS · 15 DEC 2026']];
      items.forEach(([n, s, id, src], i) => { const at = L0(id); if (gt < at) return; const y = 240 + i * 225;
        c.fillStyle = VI.p; c.fillRect(120, y, 1680, 200); c.strokeStyle = VI.hl; c.strokeRect(120, y, 1680, 200);
        txt(c, n, 160, y + 140, '700 120px Oswald', VI.red, { pass: true }); txt(c, s, 280, y + 110, i === 2 ? 'italic 500 60px SerifIt' : '600 54px InterTight', VI.t, { id: 'ca' + i }); viTag(c, src, 280, y + 170); flashIn(c, gt, at); });
      const pY = gt < L0('p2_21') ? 250 : gt < L0('p2_22') ? 465 : gt < L0('p2_23') ? 690 : 0;
      if (pY) { panelImg(c, 'winter23', 120, pY, 1680, 900 - pY, 'img', lt, { fy: .35 }); viTag(c, 'FILE PHOTO · PARLIAMENT, WINTER SESSION · DEC 2023 · GODL-INDIA', 120, 930); } }],
    [L0('p2_24'), L0('p2_27'), (c, lt) => {
      txt(c, 'MY ANSWER', 120, 170, '700 60px Oswald', VI.t, { id: 'ma' });
      c.fillStyle = VI.red; c.fillRect(120, 230, 50, 50); txt(c, '✓', 129, 270, '700 40px InterTight', '#fff', { pass: true }); txt(c, 'Conceded: no legal rule requires it', 196, 270, '600 44px InterTight', VI.t, { id: 'cn1' });
      const a = L0('p2_25') + 1.5; if (gt > a) {   // the window: legal scrubbing 2–3 months
        const x0 = 120, x1 = 1800, y = 470; c.strokeStyle = VI.hl; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke();
        const k = eo((gt - a) / 1.2); c.fillStyle = 'rgba(255,74,46,.25)'; c.fillRect(x0 + 200, y - 50, (1100) * k, 100); c.strokeStyle = VI.red; c.strokeRect(x0 + 200, y - 50, 1100 * k, 100);
        txt(c, 'LEGAL SCRUBBING · 2–3 MONTHS', x0 + 220, y + 12, '700 40px Oswald', VI.t, { id: 'lsb' });
        txt(c, '14 DEC', x0, y + 90, '600 22px PlexMono', VI.t2, { pass: true }); txt(c, 'CABINET SIGNS', x0 + 1320, y + 90, '600 22px PlexMono', VI.t2, { pass: true });
        viTag(c, 'OUTLOOK / IANS · CLASH REPORT · 15 DEC 2026', x0, y - 80); }
      const b = L0('p2_26'); if (gt > b) { const k = eo((gt - b) / .8); c.fillStyle = VI.red; c.fillRect(320, 600, 700 * k, 90); txt(c, 'PARLIAMENT READS IT HERE', 340, 660, '700 48px Oswald', '#fff', { id: 'prh' }); txt(c, '= 0 days of delay', 1060, 660, '700 56px Oswald', VI.t, { id: 'zd' }); viTag(c, 'OPINION', 320, 730); }
      if (gt < L0('p2_25') + 1.5) { panelImg(c, 'loksabha', 120, 330, 1680, 560, 'img', lt, { fy: .5 }); viTag(c, 'PHOTO · LOK SABHA CHAMBER · 2023 · GODL-INDIA', 120, 925); }
      else { panelImg(c, 'loksabha', 120, 770, 1680, 140, 'img', lt, { fy: .5 }); } }],
  ];
  runShots(ctx, gt, shots);
  if (gt < L0('p2_15')) chapter(ctx, gt, 5, line('p2_14').sub, L0('p2_14'));
  subtitles(ctx, gt); bug(ctx);
}

// ===================== S7: what should happen + verdict (caption-news) =====================
function S7(ctx, gt) {
  const { runShots, bottomGrad, topGrad, clip, still, claim, freeze, viGround, viTag, flashIn, paper, circle, panelImg, claimCard, VI } = H1();
  const E = L1('p2_34') + .3;
  const shots = [
    [0, L0('p2_28'), (c, lt) => { still(c, 'parl_bldg', lt, 3, { z0: 1.0 }); footTag(c, 'PHOTO · NEW PARLIAMENT BUILDING, NEW DELHI · 2023 · GODL-INDIA'); }],
    [L0('p2_28'), L0('p2_29'), (c, lt, d) => { still(c, 'lungi', lt, d, { z0: 1.02 }); footTag(c, 'PHOTO · COTTON THREADS, INDIA · 2008 · CC BY 2.0'); }],
    [L0('p2_29'), L0('p2_30'), (c, lt, d) => { still(c, 'loksabha', lt, d, { z0: 1.0, dz: .06 }); footTag(c, 'PHOTO · LOK SABHA CHAMBER · 2023 · GODL-INDIA'); }],
    [L0('p2_30'), L0('p2_30b'), (c, lt) => { clip(c, 'd_folders', lt); footTag(c, 'JOINT STATEMENT · DORAL · 14 DEC 2026 · WHITE HOUSE (PD)'); }],
    [L0('p2_30b'), L0('p2_31'), (c, lt, d) => { still(c, 'winter23', lt, d, { z0: 1.0, fy: .4 }); footTag(c, 'FILE PHOTO · DEC 2023 · GODL-INDIA'); }],
    [L0('p2_31'), L0('p2_32'), (c, lt) => { clip(c, 'd_wide', lt); footTag(c, 'DORAL · 14 DEC 2026 · WHITE HOUSE (PD)'); }],
    [L0('p2_32'), L0('p2_33'), (c, lt, d) => { still(c, 'pranpur00', lt, d, { z0: 1.0, fy: .5 }); footTag(c, 'PHOTO · WEAVER, PRANPUR, MP · 2025 · CC BY 4.0'); }],
    [L0('p2_33'), L0('p2_34'), (c, lt, d) => { still(c, 'parl_bldg', lt, d, { z0: 1.05, dz: .08 }); footTag(c, 'PHOTO · NEW PARLIAMENT BUILDING · 2023 · GODL-INDIA'); }],
    [L0('p2_34'), E, (c, lt) => { freeze(c, 'd_close', 3.5, lt, 'YOUR CALL'); }],
    [E, 9999, (c, lt) => { c.fillStyle = '#0D0C0B'; c.fillRect(0, 0, W, H); const L = img('logo.png'); const s = lerp(1.5, 1, back(lt / .35)), sz = 220 * s; if (L) c.drawImage(L, 960 - sz / 2, 420 - sz / 2, sz, sz);
      txt(c, 'NEXT WEEK', 960, 640, '700 64px Oswald', '#fff', { align: 'center', pass: true }); txt(c, 'OPINION · SOURCES IN THE DESCRIPTION', 960, 700, '600 22px PlexMono', C.logoPurple, { align: 'center', track: 4, pass: true }); }],
  ];
  runShots(ctx, gt, shots);
  if (gt < E) { bottomGrad(ctx); topGrad(ctx); }
  claim(ctx, gt, L0('p2_27') - .2, ['WHAT', 'SHOULD', '{HAPPEN?}'], { hold: L0('p2_28') - L0('p2_27') + .45 });
  claim(ctx, gt, L0('p2_28') + .3 + .01, ['1.', '{PUBLISH}', 'THE CUT LIST'], { hold: L0('p2_29') - L0('p2_28') - .3 });
  claim(ctx, gt, L0('p2_29') + .3, ['2.', '{TABLE IT}', 'BEFORE SIGNING'], { hold: L0('p2_30') - L0('p2_29') - .3 });
  claim(ctx, gt, L0('p2_30') + .3, ['3.', '$500 BN:', '{FORECAST}', 'OR BILL?'], { hold: L0('p2_30b') - L0('p2_30') - .3 });
  claim(ctx, gt, ch('p2_30b', 1).t0 + .3, ['READ IT.', 'KNOW THE PRICE.', '{KNOW WHO PAYS.}'], { size: 66, hold: L0('p2_31') - ch('p2_30b', 1).t0 - .3 });
  claim(ctx, gt, L0('p2_31') + 1.0, ['WHAT WOULD', '{CHANGE MY MIND}'], { size: 70, hold: 4.6 });
  claim(ctx, gt, ch('p2_31', 2).t0 + .2, ['CAUTION,', 'NOT', '{COVER}'], { size: 84, hold: L0('p2_32') - ch('p2_31', 2).t0 - .2 });
  claim(ctx, gt, ch('p2_32', 1).t0, ['17% IS WORTH IT.', '{TAKE THE DEAL.}'], { hold: L0('p2_33') - ch('p2_32', 1).t0 });
  claim(ctx, gt, L0('p2_33') + .5, ['…JUST LET US', '{READ IT.}'], { size: 110, hold: L0('p2_34') - L0('p2_33') - .5 });
  if (gt > ch('p2_34', 1).t0 && gt < E) claim(ctx, gt, ch('p2_34', 1).t0, ['SOYBEAN OIL + FRUIT IN THE LIST:', '{STILL WORTH IT?}'], { size: 62, hold: 99 });
  if (gt < E) subtitles(ctx, gt);
  bug(ctx);
}
export const SECTIONS2 = { S5, S6, S7 };
