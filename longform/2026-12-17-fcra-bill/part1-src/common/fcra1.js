// FCRA video, Part 1. S1 + S4: caption-news · S2: news-package · S3: kino-montage.
import { W, H, C, clamp, lerp, eo, eio, back, hash, img, cover, txt, wrap, reg, TL, line, L0, L1,
  subtitles, tag, footTag, srcTag, bug, chapter, titleCard, wipe } from './common.js';
import { runShots, photo, bottomGrad, topGrad, still, print, claim, ledger, grid3, quoteBig, ch,
  NP, strap, eyebrow, flap, stamp, plate, docCard, YEL, INK, RED } from './kit.js';
import { K, ground, texture, shake, band, windowPic, ktag, block, digits, docMark, flashK, ring, stair } from './kino.js';

const TAGS = {
  ph_lit2010: 'PHOTO · PARLIAMENT HOUSE, NEW DELHI · 29 JAN 2010 · MIN. OF DEFENCE (GODL-INDIA)',
  northblock: 'FILE PHOTO · NORTH BLOCK, HOME OF THE HOME MINISTRY · PIB ARCHIVE (CC0)',
  ls_chamber2: 'PHOTO · LOK SABHA, NEW PARLIAMENT BUILDING · MAY 2023 · GODL-INDIA',
  ls_chamber_wide: 'PHOTO · LOK SABHA CHAMBER · MAY 2023 · GODL-INDIA',
  central2010: 'FILE PHOTO · MPs IN CENTRAL HALL, PARLIAMENT · 8 NOV 2010 · PIB (CC0)',
  npb_ext: 'PHOTO · NEW PARLIAMENT BUILDING, NEW DELHI · MAY 2023 · GODL-INDIA',
  raisina2008: 'FILE PHOTO · RAISINA HILL, NEW DELHI · 2008 · PIB (CC0)',
  kol_courtyard: 'PHOTO · MISSIONARIES OF CHARITY HOME, KOLKATA · 2015 · CC BY 2.0',
  nirmal2007: 'FILE PHOTO · NIRMAL HRIDAY HOME, DELHI · DEC 2007 · GODL-INDIA',
  delhi_night: 'PHOTO · NEW DELHI FROM THE ISS · AUG 2025 · NASA (PD)',
  ph1958: 'ARCHIVE PHOTO · PARLIAMENT HOUSE, REPUBLIC DAY · 1958 · PIB (CC0)',
  chid2010: 'PHOTO · P. CHIDAMBARAM, HOME MINISTER · KOCHI, NOV 2010 · PIB (CC0)',
  sc_model1954: 'ARCHIVE PHOTO · MODEL OF THE SUPREME COURT · 1954 · PUBLIC DOMAIN',
  sc_building: 'PHOTO · SUPREME COURT OF INDIA, CENTRAL WING · 2014 · CC BY 3.0',
  sardar2006: 'PHOTO · SARDAR SAROVAR DAM, NARMADA · 2006 · PUBLIC DOMAIN',
  kudankulam: 'PHOTO · KUDANKULAM NUCLEAR PLANT · 2009 · COMMONS (ATTRIBUTION)',
  school: 'PHOTO · A VILLAGE PRIMARY SCHOOL, RAJASTHAN · 2026 · CC BY 4.0 · ILLUSTRATIVE',
  nhome: 'FILE PHOTO · A STUDENT HOSTEL, INDIA · 2003 · CC BY 2.0 · ILLUSTRATIVE',
  nclinic: 'ARCHIVE PHOTO · RURAL HEALTH CENTRE, NAJAFGARH · 1957 · PIB (CC0)',
};
const IDX = await (await fetch('media/img/index.json')).json();
const real = n => IDX[n] || n;
const T = n => TAGS[real(n)] || TAGS[real(n).replace(/_[pc]$/, '')] || real(n).toUpperCase();
const P = n => `media/img/${n}.jpg`;
const has = n => IDX[n] === n;
// photo full frame with tag
const ph = (n, o = {}) => (c, lt, d) => { still(c, n, lt, d, o); footTag(c, T(n)); };
const at = (id, i = 0) => (line(id).chunks[i] || line(id).chunks[line(id).chunks.length - 1]).t0;

// ---------- caption-news helpers for this film ----------
function hookN(ctx, t, t0, val, kicker, { y = 850, size = 300 } = {}) {   // a big number in a yellow block, rolling with fixed width
  const k = clamp((t - t0) / .45), v = Math.round(eo(k) * val).toLocaleString('en-IN');
  const full = val.toLocaleString('en-IN');
  txt(ctx, kicker, 120, y - size - 10, '600 30px PlexMono', '#F7F5EF', { track: 3, id: 'kicker', pass: true });
  ctx.font = `700 ${size}px Oswald`; const w = ctx.measureText(full).width;
  ctx.fillStyle = YEL; ctx.fillRect(100, y - size * .93, (w + 40) * eo((t - t0) / .12), size * .97);
  ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(v, 120, y);
  reg('hook', full, 120, y - size * .9, 120 + w, y);
}
function splitLedger(ctx, t, t0, a, b) {   // two counters racing, then the stamp
  ledger(ctx);
  txt(ctx, 'FCRA REGISTER', 120, 150, '700 56px Oswald', '#F7F5EF', { id: 'slh' });
  [[a, 0], [b, 1]].forEach(([it, i]) => {
    const x = 120 + i * 860, k = clamp((t - t0 - i * .25) / .9), v = Math.round(eo(k) * it.v).toLocaleString('en-IN');
    ctx.fillStyle = i ? '#26261f' : 'rgba(255,74,61,.16)'; ctx.fillRect(x, 230, 800, 520);
    txt(ctx, it.label, x + 40, 310, '700 52px Oswald', i ? '#F7F5EF' : RED, { id: 'sll' + i });
    ctx.font = '700 200px Oswald'; ctx.fillStyle = i ? YEL : '#F7F5EF'; ctx.fillText(v, x + 40, 560);
    reg('slv' + i, it.v.toLocaleString('en-IN'), x + 40, 400, x + 760, 570);
    txt(ctx, it.sub, x + 40, 640, '500 30px InterTight', '#8D8B83', { id: 'sls' + i, pass: true });
  });
  srcTag(ctx, 'FCRA PORTAL VIA PRS LEGISLATIVE BRIEF · JUL 2026', 1, 52);
}
function photoFreeze(ctx, n, lt, label, o = {}) {
  cover(ctx, photo(n), 0, 0, W, H, { zoom: 1.08 + .1 * eo(lt / .3), fx: o.fx ?? .5, fy: o.fy ?? .5, filter: 'saturate(.5) contrast(1.05)' });
  if (lt < .14) { ctx.fillStyle = `rgba(255,255,255,${1 - lt / .14})`; ctx.fillRect(0, 0, W, H); }
  const b = lerp(140, 70, eo(lt / .3)); ctx.strokeStyle = YEL; ctx.lineWidth = 8;
  [[b, b, 1, 1], [W - b, b, -1, 1], [b, H - b - 120, 1, -1], [W - b, H - b - 120, -1, -1]].forEach(([x, y, sx, sy]) => { ctx.beginPath(); ctx.moveTo(x + 70 * sx, y); ctx.lineTo(x, y); ctx.lineTo(x, y + 70 * sy); ctx.stroke(); });
  ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(W - 360, 140, 250, 44); txt(ctx, '❚❚ ' + label, W - 345, 171, '600 22px PlexMono', '#fff', { pass: true });
}
function opinionChip(ctx, y = 92) { tag(ctx, 'OPINION', 56, y, 'footage'); }

// ===================== S1: hook + title + thesis (caption-news) =====================
function S1(ctx, gt) {
  const TT = TL.title;
  if (titleCard(ctx, gt, TT[0], TT[1], 'INDIA SHOULD POLICE FOREIGN MONEY. NOT WITHOUT A JUDGE.')) return;
  const shots = [
    [0, L0('p1_02'), ph('ph_lit2010', { z0: 1.0, dz: .06 })],
    [L0('p1_02'), TT[0], (c, lt, d) => { print(c, 'northblock', lt, d, { maxw: 900, cy: 430 }); footTag(c, T('northblock')); }],
    [TT[1], L0('p1_04'), (c, lt, d, g) => splitLedger(c, g, L0('p1_03') - .6, { v: 22498, label: 'CANCELLED', sub: 'licence to take foreign money withdrawn' }, { v: 14449, label: 'ACTIVE', sub: 'still allowed to receive it' })],
    [L0('p1_04'), L0('p1_05'), (c, lt, d, g) => { grid3(c, g, [
      { at: L0('p1_04') + .25, label: 'HOSTELS', pic: 'nhome' },
      { at: L0('p1_04') + 1.1, label: 'CLINICS', pic: 'nclinic' },
      { at: L0('p1_04') + 1.9, label: 'SCHOOLS', pic: 'school' }]); footTag(c, 'ILLUSTRATIVE PHOTOS · HOSTEL 2003 (CC BY 2.0) · HEALTH CENTRE 1957 (PIB) · SCHOOL 2026 (CC BY 4.0)'); }],
    [L0('p1_05'), L0('p1_06'), (c, lt) => { photoFreeze(c, 'nhome', lt, 'WHO OWNS IT?'); footTag(c, T('nhome')); }],
    [L0('p1_06'), L0('p1_07'), ph('ls_chamber2', { z0: 1.0, dz: .07 })],
    [L0('p1_07'), L0('p1_09'), ph('central2010', { z0: 1.05, dz: .05, fy: .6 })],
    [L0('p1_09'), L0('p1_10'), ph('npb_ext', { z0: 1.0, dz: .05 })],
    [L0('p1_10'), L0('p1_11'), (c, lt, d) => { print(c, 'sc_building', lt, d, { maxw: 606, cy: 440 }); footTag(c, T('sc_building')); }],
    [L0('p1_11'), L0('p1_12'), (c, lt, d, g) => { grid3(c, g, [
      { at: L0('p1_11') + .25, label: 'A HEARING', mark: '1', pic: 'ls_chamber_wide' },
      { at: L0('p1_11') + 1.0, label: 'A DEADLINE', mark: '2', pic: 'northblock' },
      { at: L0('p1_11') + 1.8, label: 'A JUDGE', mark: '3', pic: 'sc_building' }]); footTag(c, 'PHOTOS · LOK SABHA 2023 (GODL) · NORTH BLOCK (PIB, CC0) · SUPREME COURT 2014 (CC BY 3.0)'); }],
    [L0('p1_12'), 999, ph('raisina2008', { z0: 1.0, dz: .05 })],
  ];
  runShots(ctx, gt, shots);
  const card = (gt >= TT[1] && gt < L0('p1_05')) || (gt >= L0('p1_11') && gt < L0('p1_12'));
  if (!card) { bottomGrad(ctx); topGrad(ctx); }
  if (gt < L0('p1_02')) { hookN(ctx, gt, .17, 22498, 'FOREIGN-FUNDING LICENCES CANCELLED · INDIA'); srcTag(ctx, 'FCRA PORTAL VIA PRS · JUL 2026', clamp((gt - .3) / .2)); }
  claim(ctx, gt, at('p1_02', 0) + .6, ['LICENCE TO TAKE', 'FOREIGN MONEY:', '{CANCELLED}'], { hold: L1('p1_02') - L0('p1_02') - .2, size: 76 });
  claim(ctx, gt, L0('p1_05') + .2, ['WHO OWNS', 'THE {BUILDING}?'], { size: 110, hold: L0('p1_06') - L0('p1_05') - .2 });
  claim(ctx, gt, L0('p1_06') + .3, ['FCRA AMENDMENT', '{BILL 2026}'], { hold: L1('p1_06') - L0('p1_06') });
  claim(ctx, gt, L0('p1_07') + .1, ['PASS IT?', '{YES.}'], { size: 100, y: 760, hold: L0('p1_09') - L0('p1_07') + 1.0 });
  claim(ctx, gt, L0('p1_08') + .1, ['AS WRITTEN?', '{NO.}'], { size: 100, y: 890, hold: L0('p1_09') - L0('p1_08') + .9 });
  claim(ctx, gt, L0('p1_09') + 1.15, ['FOREIGN MONEY', 'ANSWERS TO', '{INDIAN LAW}'], { size: 80, hold: L0('p1_10') - L0('p1_09') - 1.15 });
  claim(ctx, gt, L0('p1_10') + .6, ['TAKING A BUILDING', 'ANSWERS TO', '{A JUDGE}'], { size: 80, hold: L0('p1_11') - L0('p1_10') - .6 });
  claim(ctx, gt, L0('p1_12') + .2, ['WHAT IT DOES', '→ WHY IT’S FAIR', '→ {THE GAP}'], { size: 62, hold: L1('p1_12') - L0('p1_12') });
  if (gt >= L0('p1_07') && gt < L0('p1_12')) opinionChip(ctx);
  subtitles(ctx, gt); bug(ctx);
}

// ===================== S2: what the bill does (news-package) =====================
function flow(ctx, t) {   // the four-step mechanism, built as the voice names each step
  const steps = [
    { at: at('p1_20', 0), title: 'LICENCE ENDS', sub: 'cancelled · surrendered · not renewed', x: 96, y: 150 },
    { at: at('p1_21', 0), title: 'DESIGNATED AUTHORITY', sub: 'money + assets vest provisionally', x: 96, y: 285 },
    { at: at('p1_22', 0), title: 'RESTORED → RETURNED', sub: 'licence back, assets back', x: 96, y: 420 },
    { at: at('p1_23', 0), title: 'NOT RESTORED → STATE’S', sub: 'after a period “prescribed” later', x: 96, y: 555 },
  ];
  steps.forEach((s, i) => {
    const k = eo((t - s.at + .1) / .3); if (k <= 0) return;
    ctx.save(); ctx.globalAlpha = k; ctx.translate((1 - k) * -60, 0);
    const lit = i === steps.filter(q => t >= q.at - .1).length - 1;
    ctx.fillStyle = NP.ink3; ctx.fillRect(s.x, s.y, 830, 116); ctx.fillStyle = lit ? NP.acc : NP.gold; ctx.fillRect(s.x, s.y, 12, 116);
    ctx.fillStyle = lit ? NP.acc : NP.ink2; ctx.fillRect(s.x + 24, s.y + 18, 80, 80);
    txt(ctx, String(i + 1), s.x + 64, s.y + 84, '800 66px BarlowXB', lit ? NP.ink : NP.paper, { align: 'center', pass: true });
    txt(ctx, s.title, s.x + 134, s.y + 58, '800 48px BarlowXB', NP.paper, { id: 'fl' + i });
    txt(ctx, s.sub, s.x + 134, s.y + 98, '600 28px BarlowSB', NP.gold, { id: 'fs' + i });
    if (i) { ctx.fillStyle = NP.gold; ctx.beginPath(); ctx.moveTo(s.x + 60, s.y - 6); ctx.lineTo(s.x + 76, s.y - 26); ctx.lineTo(s.x + 44, s.y - 26); ctx.fill(); }
    ctx.restore();
  });
}
function S2(ctx, gt) {
  ctx.fillStyle = NP.ink; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(1400, 300, 50, 1400, 300, 1200); g.addColorStop(0, 'rgba(242,207,29,.07)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const pl = (n, lt, d, o = {}) => plate(ctx, n, lt, d, 'img', { tag: T(n), ...o });
  const shots = [
    [0, L0('p1_14'), (c, lt, d) => { print(c, 'northblock', lt, d, { maxw: 900, cy: 430 }); footTag(c, T('northblock')); }],
    [L0('p1_14'), L0('p1_15'), (c, lt, d) => { eyebrow(c, 'FOREIGN CONTRIBUTION (REGULATION) ACT · SINCE 1976');
      txt(c, 'FCRA', 96, 380, '800 220px BarlowXB', NP.acc, { id: 'fcra' });
      txt(c, 'WHO MAY TAKE MONEY FROM ABROAD', 96, 450, '800 44px BarlowXB', NP.paper, { id: 'fd1' });
      txt(c, '— AND WHAT THEY MAY DO WITH IT', 96, 506, '800 44px BarlowXB', NP.paper, { id: 'fd2' }); pl('northblock', lt, d); srcTag(c, 'PRS LEGISLATIVE BRIEF · JUL 2026', 1, 160); }],
    [L0('p1_15'), L0('p1_16'), (c, lt, d) => { eyebrow(c, 'TO RECEIVE FOREIGN MONEY, AN NGO NEEDS');
      docCard(c, ['FCRA certificate', 'issued by the Ministry of Home Affairs', 'valid 5 years, must be renewed'], 96, 230, gt, L0('p1_15') + .3, { w: 820, title: 'REGISTRATION · SINCE 2010', hi: [2] });
      flap(c, 96, 560, '     ', '5 YRS', gt, at('p1_15', 1), { tile: 140, hgt: 190 }); pl('northblock', lt, d, { fy: .45 }); srcTag(c, 'PRS LEGISLATIVE BRIEF · JUL 2026', 1, 160); }],
    [L0('p1_16'), L0('p1_17'), (c, lt, d) => { eyebrow(c, 'BARRED FROM FOREIGN CONTRIBUTION');
      ['POLITICAL PARTIES', 'ELECTION CANDIDATES', 'JUDGES', 'NEWS MEDIA'].forEach((s, i) => { const k = eo((lt - .3 - i * .5) / .25); if (k <= 0) return; c.globalAlpha = k; c.fillStyle = NP.ink3; c.fillRect(96, 200 + i * 120, 820, 96); c.fillStyle = '#FE6B3D'; c.fillRect(96, 200 + i * 120, 10, 96); txt(c, '✕  ' + s, 130, 264 + i * 120, '800 50px BarlowXB', NP.paper, { id: 'bar' + i }); c.globalAlpha = 1; });
      pl('ls_chamber_wide', lt, d); srcTag(c, 'PRS BILL SUMMARY · MAR 2026', 1, 160); }],
    [L0('p1_17'), L0('p1_18'), (c, lt, d) => { eyebrow(c, 'LOK SABHA · 2026');
      flap(c, 96, 300, '      ', '25 MAR', gt, L0('p1_17') + .5, { tile: 128, hgt: 190 }); txt(c, 'BILL INTRODUCED', 96, 580, '800 60px BarlowXB', NP.acc, { id: 'bi' });
      pl('ls_chamber2', lt, d); srcTag(c, 'PRS · NEWZNOW · THEPRINT', 1, 160); }],
    [L0('p1_18'), L0('p1_19'), (c, lt, d) => { eyebrow(c, 'JOINT PARLIAMENTARY COMMITTEE');
      flap(c, 96, 300, '25 MAR', '12 AUG', gt, L0('p1_18') + .3, { tile: 128, hgt: 190 });
      const k = eo((lt - 1.6) / .3); c.globalAlpha = k; txt(c, '31', 96, 700, '800 200px BarlowXB', NP.acc, { id: 'n31' }); txt(c, 'MPs ON THE COMMITTEE', 330, 640, '800 44px BarlowXB', NP.paper, { id: 'n31b' }); txt(c, 'CHAIR: SANJAY JAISWAL (BJP)', 330, 694, '600 32px BarlowSB', NP.gold, { id: 'n31c' }); c.globalAlpha = 1;
      pl('central2010', lt, d, { fy: .6 }); srcTag(c, 'PRS · PTI VIA NAGALAND POST · 9 DEC 2026', 1, 160); }],
    [L0('p1_19'), L0('p1_25'), (c, lt, d, g) => { eyebrow(c, 'THE ASSET CLAUSE · HOW IT WORKS', 128); flow(c, g);
      if (g < L0('p1_21')) { txt(c, '4 STEPS', 96, 640, '800 200px BarlowXB', NP.acc, { id: 'four' }); txt(c, 'FROM LICENCE TO STATE PROPERTY', 96, 710, '800 44px BarlowXB', NP.paper, { id: 'four2' }); }
      const k2 = eo((g - at('p1_24', 0)) / .3);
      if (k2 > 0) { c.globalAlpha = k2; c.fillStyle = NP.acc; c.fillRect(96, 690, 830, 64); txt(c, 'MINISTRY · OR SALE → CONSOLIDATED FUND', 116, 735, '800 34px BarlowXB', NP.ink, { id: 'cf' }); c.globalAlpha = 1; }
      plate(c, g < L0('p1_23') ? 'northblock' : 'ls_chamber_wide', lt, d, 'img', { tag: T(g < L0('p1_23') ? 'northblock' : 'ls_chamber_wide') });
      srcTag(c, 'PRS BILL SUMMARY · MAR 2026 · THEPRINT', 1, 52); }],
    [L0('p1_25'), L0('p1_26'), (c, lt, d) => { eyebrow(c, 'PART-FUNDED FROM ABROAD?');
      docCard(c, ['The whole asset vests in the Authority,', 'even if only partly foreign-funded.', 'The NGO may apply to get back the', '“distinct or ascertainable portion”', 'built with Indian money.'], 96, 200, gt, L0('p1_25') + .3, { w: 840, title: 'PRS LEGISLATIVE BRIEF · JUL 2026 · SUMMARY + QUOTED PHRASE', hi: [0, 3] });
      pl('nhome', lt, d); srcTag(c, 'PRS LEGISLATIVE BRIEF · JUL 2026', 1, 160); }],
    [L0('p1_26'), L0('p1_27'), (c, lt, d) => { eyebrow(c, 'PLACES OF WORSHIP');
      docCard(c, ['The Authority must ensure the', 'religious character of a place of', 'worship is maintained.'], 96, 220, gt, L0('p1_26') + .3, { w: 820, title: 'PRS BILL SUMMARY · MAR 2026', hi: [1] });
      pl('npb_ext', lt, d); srcTag(c, 'PRS BILL SUMMARY · MAR 2026', 1, 160); }],
    [L0('p1_27'), L0('p1_28'), (c, lt, d) => { eyebrow(c, 'JOINT COMMITTEE · DECEMBER 2026');
      flap(c, 96, 300, '12 AUG', ' 9 DEC', gt, L0('p1_27') + .5, { tile: 128, hgt: 190 }); stamp(c, 'MORE TIME', 470, 640, gt, at('p1_27', 0) + 2.2);
      const k = eo((g2 => g2)(lt - 4.6) / .3); if (k > 0) { c.globalAlpha = clamp(k); txt(c, 'WINTER SESSION: UNLIKELY', 96, 780, '800 44px BarlowXB', NP.paper, { id: 'ws' }); c.globalAlpha = 1; }
      pl('ph_lit2010', lt, d); srcTag(c, 'PTI · NATIONPRESS · 9 DEC 2026', 1, 160); }],
    [L0('p1_28'), 999, (c, lt, d) => { print(c, 'ph1958', lt, d, { maxw: 900 }); footTag(c, T('ph1958')); }],
  ];
  runShots(ctx, gt, shots);
  if (gt < L0('p1_14')) { bottomGrad(ctx); chapter(ctx, gt, 1, line('p1_13').chapter[1], L0('p1_13')); }
  else if (gt < L0('p1_28')) strap(ctx, gt, 'POLICY · FOREIGN FUNDING', 'THE FCRA AMENDMENT BILL, 2026', 'What happens to a charity’s assets when its licence ends', L0('p1_14'));
  else bottomGrad(ctx);
  subtitles(ctx, gt); bug(ctx);
}

// ===================== S3: policing foreign money is fair (kino-montage) =====================
function S3(ctx, gt) {
  const shots = [
    [0, L0('p1_30'), (c, lt, d, g) => { ground(c, 'ink'); windowPic(c, g, -1, 'ph1958_p', 160, 120, 1600, 760, { skew: 0, push: .05, dur: 6 }); }],
    [L0('p1_30'), L0('p1_31'), (c, lt, d, g) => { ground(c, 'paper'); windowPic(c, g, L0('p1_30'), 'ph1958_p', 760, 90, 1060, 700, { skew: 60, tag: T('ph1958') });
      band(c, g, L0('p1_30') + .25, 700, 640, 1900, 150, K.red, { text: 'OLDER THAN THIS GOVERNMENT', size: 70, id: 'b1' }); }],
    [L0('p1_31'), L0('p1_32'), (c, lt, d, g) => { ground(c, 'ink'); shake(c, g, at('p1_31', 0) + 1.6, 14);
      windowPic(c, g, L0('p1_31'), 'northblock_p', 1080, 100, 740, 700, { skew: 40, tag: T('northblock') });
      digits(c, g, at('p1_31', 0) + 1.6, '1976', 120, 520, { size: 330 });
      band(c, g, at('p1_31', 0) + 2.8, 640, 690, 1500, 110, K.paper, { text: 'THE EMERGENCY', size: 64, tcol: K.ink, id: 'b2' }); }],
    [L0('p1_32'), L0('p1_33'), (c, lt, d, g) => { ground(c, 'paper');
      block(c, g, L0('p1_32') + .2, 'THE FEAR', 120, 260, { size: 90, col: K.red });
      const q = ['“…SUBVERSIVE ACTIVITIES', 'SPONSORED BY THE', 'FOREIGN POWERS…”'];
      q.forEach((s, i) => block(c, g, L0('p1_32') + .6 + i * .25, s, 120, 430 + i * 118, { size: 84, id: 'q' + i, from: i % 2 ? 1 : -1 }));
      if (g > L0('p1_32') + 1.3) ktag(c, 'DELHI HIGH COURT ON THE 1976 ACT · VIA BAR & BENCH', 120, 790);
      windowPic(c, g, L0('p1_32') + .1, 'ph1958_p', 1300, 120, 520, 640, { skew: 30, from: 1 }); }],
    [L0('p1_33'), L0('p1_34'), (c, lt, d, g) => { ground(c, 'ink'); shake(c, g, at('p1_33', 0) + .3, 14);
      digits(c, g, at('p1_33', 0) + .3, '2010', 120, 440, { size: 300 });
      band(c, g, at('p1_33', 0) + 1.6, 560, 640, 1300, 110, K.red, { text: 'A STRICTER LAW · UPA', size: 60, id: 'b3' });
      windowPic(c, g, L0('p1_33') + .1, 'chid2010', 1040, 110, 780, 620, { skew: 40, tag: T('chid2010'), fx: .2, fy: .3 }); }],
    [L0('p1_34'), L0('p1_35'), (c, lt, d, g) => { ground(c, 'paper');
      docMark(c, g, L0('p1_34') + .1, 'deb_motion', 150, 140, 1620, { bars: [{ y0: .5, y1: .76, x0: .57, x1: .87, at: at('p1_34', 0) + 1.2 }], tag: 'LOK SABHA DEBATES · 27 AUG 2010 · LOK SABHA SECRETARIAT (PUBLIC DOMAIN)' }); }],
    [L0('p1_35'), L0('p1_36'), (c, lt, d, g) => { ground(c, 'ink');
      docMark(c, g, L0('p1_35'), 'deb_dubey', 100, 100, 1720, { rot: .015, from: -1, bars: [{ y0: .73, y1: 1.0, x0: .225, x1: .63, at: L0('p1_35') + .8 }] });
      block(c, g, L0('p1_35') + 1.4, '“ON BEHALF OF MY PARTY,', 140, 690, { size: 70, col: K.red, id: 'dq1' });
      block(c, g, L0('p1_35') + 1.6, 'I STAND IN SUPPORT OF THIS BILL.”', 140, 790, { size: 70, col: K.red, id: 'dq2', from: 1 });
      if (g > L0('p1_35') + 2) ktag(c, 'NISHIKANT DUBEY (BJP) · LOK SABHA · 27 AUG 2010 · TRANSLATED', 140, 850); }],
    [L0('p1_36'), L0('p1_38'), (c, lt, d, g) => { ground(c, 'paper');
      stair(c, g, [{ at: L0('p1_36') - .1, year: '1976', label: 'INDIRA GANDHI GOVT' }, { at: L0('p1_36') + .25, year: '2010', label: 'UPA · CONGRESS-LED' }, { at: L0('p1_36') + .6, year: '2020', label: 'NDA · BJP-LED' }]);
      if (g > at('p1_37', 0) + 1.6) block(c, g, at('p1_37', 0) + 1.6, 'BOTH SIDES TIGHTENED IT', 120, 210, { size: 80, col: K.red, id: 'bs' }); }],
    [L0('p1_38'), L0('p1_39'), (c, lt, d, g) => { ground(c, 'ink');
      windowPic(c, g, L0('p1_38'), 'sc_model1954_p', 120, 110, 1100, 650, { skew: 50, tag: T('sc_model1954') });
      windowPic(c, g, L0('p1_38') + 1.2, 'sc_building', 1380, 90, 400, 492, { skew: 0, from: 1, push: .02, tag: 'PHOTO · SUPREME COURT · 2014 · CC BY 3.0', tagY: 600 });
      band(c, g, at('p1_38', 0) + 2.4, 1300, 770, 1100, 120, K.red, { text: '8 APR 2022', size: 76, id: 'b4' });
      if (g > at('p1_38', 0) + 3.4) block(c, g, at('p1_38', 0) + 3.4, 'UPHELD', 1320, 900, { size: 96, col: K.paper, tcol: K.ink }); }],
    [L0('p1_39'), L0('p1_40'), (c, lt, d, g) => { ground(c, 'paper');
      const q = ['“RECEIVING FOREIGN DONATIONS', 'CANNOT BE AN ABSOLUTE', 'OR EVEN A VESTED RIGHT.”'];
      q.forEach((s, i) => block(c, g, L0('p1_39') + .5 + i * .3, s, 120, 300 + i * 130, { size: 92, col: i === 1 ? K.red : K.ink, id: 'sq' + i, from: i % 2 ? 1 : -1 }));
      if (g > L0('p1_39') + 1.5) ktag(c, 'SUPREME COURT OF INDIA · 8 APR 2022 · VIA THE TRIBUNE, THEPRINT', 120, 700); }],
    [L0('p1_40'), L0('p1_41'), (c, lt, d, g) => { ground(c, 'ink');
      windowPic(c, g, L0('p1_40'), 'delhi_night', 120, 130, 1680, 560, { skew: 0, tag: T('delhi_night'), fy: .6 });
      band(c, g, at('p1_40', 0) + 2.6, 960, 800, 1500, 120, K.red, { text: '“GLOBALLY RECOGNISED”', size: 76, id: 'b5' }); }],
    [L0('p1_41'), L0('p1_42'), (c, lt, d, g) => { ground(c, 'paper');
      windowPic(c, g, L0('p1_41'), 'central2010', 120, 100, 1100, 720, { skew: -40, tag: T('central2010'), fy: .7 });
      block(c, g, at('p1_41', 0) + 1.6, 'NO PARTY', 1260, 380, { size: 96, col: K.ink, from: 1 });
      block(c, g, at('p1_41', 0) + 1.9, 'ON FOREIGN', 1260, 510, { size: 96, col: K.red, from: 1 });
      block(c, g, at('p1_41', 0) + 2.2, 'CHEQUES', 1260, 640, { size: 96, col: K.ink, from: 1 }); ktag(c, 'OPINION', 1260, 700, K.red); }],
    [L0('p1_42'), L0('p1_43'), (c, lt, d, g) => { const a = Math.floor((g - L0('p1_42')) / 1.03) % 2; ground(c, a ? 'red' : 'ink');
      windowPic(c, g, L0('p1_42'), a ? 'ls_chamber_wide' : 'sardar2006', 140, 110, 1640, 600, { skew: a ? 40 : -40, from: a ? 1 : -1, tag: T(a ? 'ls_chamber_wide' : 'sardar2006') });
      ['DAMS', 'MINES', 'LAWS'].forEach((s, i) => block(c, g, L0('p1_42') + 1.0 + i * .5, s, 140 + i * 420, 860, { size: 84, col: a ? K.ink : K.red, id: 'dml' + i })); }],
    [L0('p1_43'), L0('p1_45'), (c, lt, d, g) => { ground(c, 'paper');
      windowPic(c, g, L0('p1_43') + .2, 'sardar2006', 100, 150, 840, 560, { skew: 30, tag: T('sardar2006') });
      if (g > at('p1_43', 0) + 2.6) { block(c, g, at('p1_43', 0) + 2.6, 'KUDANKULAM', 1010, 360, { size: 110, col: K.red, from: 1, id: 'kk1' }); block(c, g, at('p1_43', 0) + 2.8, 'NUCLEAR PLANT', 1010, 520, { size: 90, col: K.ink, from: 1, id: 'kk2' }); block(c, g, at('p1_43', 0) + 3.0, 'TAMIL NADU', 1010, 650, { size: 64, col: K.ink, from: 1, id: 'kk3' }); }
      block(c, g, L0('p1_43') + .4, 'THE CHAIRMAN’S EXAMPLES', 100, 110, { size: 56, col: K.ink });
      if (g > L0('p1_44')) { block(c, g, L0('p1_44') + .2, 'DISPUTED', 560, 860, { size: 110, col: K.red, rot: -.08 }); } }],
    [L0('p1_45'), L0('p1_46'), (c, lt, d, g) => { ground(c, 'ink');
      windowPic(c, g, L0('p1_45') + .1, 'nirmal2007', 100, 120, 840, 620, { skew: -30, tag: T('nirmal2007') });
      windowPic(c, g, at('p1_45', 0) + 2.5, has('school') ? 'school' : 'kol_courtyard', 980, 120, 840, 620, { skew: -30, from: 1, tag: T(has('school') ? 'school' : 'kol_courtyard') });
      block(c, g, L0('p1_45') + .6, 'MOST OF IT ISN’T SINISTER', 100, 880, { size: 72, col: K.red }); }],
    [L0('p1_46'), L0('p1_47'), (c, lt, d, g) => { ground(c, 'paper');
      band(c, g, L0('p1_46') + .2, 960, 420, 2300, 170, K.ink, { text: 'CLEAR RULES', size: 110, id: 'b6' });
      band(c, g, L0('p1_46') + .7, 960, 640, 2300, 150, K.red, { text: 'PROTECT THE HONEST', size: 96, from: 1, id: 'b7' }); ktag(c, 'OPINION', 120, 860, K.red); }],
    [L0('p1_47'), 999, (c, lt, d, g) => { ground(c, 'ink'); shake(c, g, at('p1_47', 1) + .3, 16);
      block(c, g, L0('p1_47') + .3, 'WHERE DID IT COME FROM?', 120, 260, { size: 70, col: K.paper, tcol: K.ink });
      digits(c, g, at('p1_47', 1) + .3, '₹50,000', 120, 640, { size: 260 });
      block(c, g, at('p1_47', 1) + 1.4, 'IN CASH → PAN CARD, PLEASE.', 120, 840, { size: 76, col: K.red }); }],
  ];
  runShots(ctx, gt, shots);
  texture(ctx);
  if (gt < L0('p1_30')) chapter(ctx, gt, 2, line('p1_29').chapter[1], L0('p1_29'));
  subtitles(ctx, gt); bug(ctx);
}

// ===================== S4: the gap is real (caption-news) =====================
function registerBars(ctx, t, t0) {
  ledger(ctx);
  txt(ctx, 'THE OFFICIAL FCRA REGISTER', 120, 150, '700 60px Oswald', '#F7F5EF', { id: 'rt' }); txt(ctx, 'Certificates, by status', 120, 196, '500 28px InterTight', '#8D8B83', { id: 'rt2' });
  const rows = [['ACTIVE', 14449, YEL, at('p1_49', 0) + 1.2], ['CANCELLED', 22498, RED, at('p1_50', 0) + .3], ['DEEMED EXPIRED', 15212, '#8D8B83', at('p1_50', 1) + .2]];
  rows.forEach(([n, v, col, a], i) => {
    const k = eo((t - a) / .6); if (k <= 0) return; const y = 300 + i * 170, w = v / 22498 * 1150 * k;
    txt(ctx, n, 120, y + 66, '700 46px Oswald', '#F7F5EF', { id: 'rn' + i });
    ctx.fillStyle = col; ctx.fillRect(560, y + 14, w, 76);
    if (k > .95) txt(ctx, v.toLocaleString('en-IN'), 580 + w, y + 72, '700 60px Oswald', col === '#8D8B83' ? '#F7F5EF' : col, { id: 'rv' + i });
  });
  srcTag(ctx, 'FCRA PORTAL VIA PRS LEGISLATIVE BRIEF · JUL 2026', 1, 52);
}
function hypo(ctx, t) {   // a hypothetical, drawn as a chain (no real organisation pictured)
  ledger(ctx); tag(ctx, 'HYPOTHETICAL · NOT A REAL CASE', 56, 52, 'footage');
  const st = [['LICENCE LAPSES', at('p1_55', 0) + .8], ['TRUSTEES SELL THE HOSTEL', at('p1_55', 1) + .1], ['MONEY → A PRIVATE FLAT', at('p1_55', 1) + 2.0]];
  st.forEach(([s2, a], i) => { const k = eo((t - a) / .3); if (k <= 0) return; ctx.globalAlpha = k; const y = 230 + i * 190;
    ctx.fillStyle = i === 2 ? RED : '#26261f'; ctx.fillRect(160, y, 1100, 130); txt(ctx, s2, 200, y + 88, '700 70px Oswald', '#F7F5EF', { id: 'hy' + i });
    if (i) { ctx.fillStyle = YEL; ctx.beginPath(); ctx.moveTo(200, y - 50); ctx.lineTo(240, y - 10); ctx.lineTo(280, y - 50); ctx.fill(); } ctx.globalAlpha = 1; });
  if (t > L0('p1_56')) { const k = back((t - L0('p1_56') - .1) / .3); ctx.save(); ctx.translate(1520, 520); ctx.scale(k, k); ctx.rotate(-.1); ctx.strokeStyle = YEL; ctx.lineWidth = 12; ctx.strokeRect(-230, -110, 460, 220); txt(ctx, 'STOP IT', 0, 30, '700 110px Oswald', YEL, { align: 'center', pass: true }); ctx.restore(); reg('stopit', 'STOP IT', 1290, 410, 1750, 630); }
}
function docBig(ctx, t, t0, lines, x, y, w, title, hi = []) {
  const k = eo((t - t0) / .35); if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = k; ctx.translate(x, y + (1 - k) * 40); ctx.rotate(-.01);
  ctx.fillStyle = '#F4F1E8'; ctx.fillRect(0, 0, w, 110 + lines.length * 84); ctx.fillStyle = '#121417'; ctx.fillRect(0, 0, w, 56);
  txt(ctx, title, 24, 38, '600 22px PlexMono', YEL, { pass: true });
  lines.forEach((s2, i) => { const yy = 136 + i * 84; if (hi.includes(i)) { ctx.font = 'italic 600 60px SerifIt'; const hk = clamp((t - t0 - .5 - i * .3) / .4); ctx.fillStyle = 'rgba(255,214,10,.8)'; ctx.fillRect(18, yy - 54, (ctx.measureText(s2).width + 20) * hk, 72); }
    txt(ctx, s2, 28, yy, 'italic 600 60px SerifIt', '#1a1a1a', { id: 'db' + i }); });
  ctx.restore();
}
function S4(ctx, gt) {
  const shots = [
    [0, L0('p1_49'), ph('delhi_night', { z0: 1.0, dz: .05, fy: .6 })],
    [L0('p1_49'), L0('p1_51'), (c, lt, d, g) => registerBars(c, g)],
    [L0('p1_51'), L0('p1_52'), ph('delhi_night', { z0: 1.1, dz: .06, fy: .55, fx: .45 })],
    [L0('p1_52'), L0('p1_53'), ph('nhome', { z0: 1.0, dz: .05 })],
    [L0('p1_53'), L0('p1_55'), (c, lt, d, g) => { ledger(c);
      docBig(c, g, L0('p1_53') + .2, ['…vest in such Authority', 'as may be prescribed…'], 140, 130, 1000, 'THE ACT TODAY · AS QUOTED BY PRS', [1]);
      if (g > L0('p1_54')) docBig(c, g, L0('p1_54') + .1, ['“administrative uncertainty', 'and scope for misuse”'], 760, 520, 1040, 'THE 2026 BILL’S OWN STATEMENT · VIA THEPRINT', [0, 1]);
      srcTag(c, g < L0('p1_54') ? 'PRS LEGISLATIVE BRIEF · JUL 2026' : 'THEPRINT · 26 MAR 2026', 1, 52); }],
    [L0('p1_55'), L0('p1_57'), (c, lt, d, g) => hypo(c, g)],
    [L0('p1_57'), L0('p1_59'), ph('central2010', { z0: 1.1, dz: .06, fy: .65 })],
    [L0('p1_59'), L0('p1_60'), (c, lt, d, g) => { cover(c, photo('ls_chamber2'), 0, 0, W, H, { zoom: 1.05, filter: 'brightness(.7)' }); quoteBig(c, g, L0('p1_59') + .4, 'The Bill is not religion-specific.', 'THE GOVERNMENT’S RESPONSE TO CRITICS', 'PTI VIA DAILY JAGRAN · 9 DEC 2026'); }],
    [L0('p1_60'), L0('p1_62'), ph('raisina2008', { z0: 1.0, dz: .04 })],
    [L0('p1_62'), L0('p1_63'), (c, lt) => photoFreeze(c, 'kol_courtyard', lt, 'A HOSPITAL?', { fx: .6 })],
    [L0('p1_63'), L0('p1_64'), (c, lt, d, g) => { ledger(c);
      const k = eo((g - L0('p1_63') - .3) / .4); c.save(); c.translate(1380, 470); c.strokeStyle = '#F7F5EF'; c.lineWidth = 14; c.beginPath(); c.arc(0, 0, 230, 0, Math.PI * 2); c.stroke();
      c.rotate(k * Math.PI * 1.5); c.fillStyle = YEL; c.fillRect(-6, -200, 12, 200); c.restore();
      txt(c, '?', 1380, 560, '700 260px Oswald', RED, { align: 'center', pass: true });
      txt(c, 'THE DEADLINE', 120, 380, '700 90px Oswald', '#F7F5EF', { id: 'dl1' }); txt(c, 'IS NOT IN', 120, 490, '700 90px Oswald', '#F7F5EF', { id: 'dl2' });
      c.fillStyle = YEL; c.fillRect(110, 520, 520, 110); txt(c, 'THE BILL', 130, 605, '700 90px Oswald', INK, { id: 'dl3' });
      srcTag(c, 'PRS BILL SUMMARY · “WITHIN A PRESCRIBED PERIOD”', 1, 52); }],
    [L0('p1_64'), 999, (c, lt, d, g) => { still(c, 'nirmal2007', lt, d, { z0: 1.05, dz: .05, filter: 'brightness(.75)' }); footTag(c, T('nirmal2007'));
      const a = at('p1_64', 0) + .3; if (g > a) { const k = back((g - a) / .3); c.save(); c.translate(960, 470); c.scale(k, k); c.fillStyle = YEL; c.fillRect(-420, -120, 840, 170); txt(c, '25 DEC 2021', 0, 10, '700 140px Oswald', INK, { align: 'center', pass: true }); c.restore(); reg('xmas', '25 DEC 2021', 540, 350, 1380, 520); }
      if (g > L0('p1_64') + 2.6) txt(c, 'PART 2 →', 960, 680, '600 44px PlexMono', '#fff', { align: 'center', track: 8, id: 'p2' }); }],
  ];
  runShots(ctx, gt, shots);
  const card = (gt >= L0('p1_55') && gt < L0('p1_57')) || (gt >= L0('p1_49') && gt < L0('p1_51')) || (gt >= L0('p1_53') && gt < L0('p1_55')) || (gt >= L0('p1_63') && gt < L0('p1_64')) || (gt >= L0('p1_59') && gt < L0('p1_60'));
  if (!card) { bottomGrad(ctx); topGrad(ctx); }
  if (gt < L0('p1_49')) chapter(ctx, gt, 3, line('p1_48').chapter[1], L0('p1_48'));
  if (gt >= L0('p1_51') && gt < L0('p1_52')) { hookN(ctx, gt, L0('p1_51') + 3.2, 55741, 'FOREIGN CONTRIBUTION RECEIVED · 2019–2022 · ₹ CRORE', { size: 250, y: 820 }); srcTag(ctx, 'MHA, LOK SABHA REPLY · 19 DEC 2023 · VIA PRS'); }
  claim(ctx, gt, at('p1_52', 1) + .1, ['LAND.', 'BUILDINGS.', '{VEHICLES.}'], { hold: L1('p1_52') - at('p1_52', 1) });
  
  
  claim(ctx, gt, L0('p1_57') + 1.6, ['TRUSTEES', 'PRESUMED', '{LIABLE}'], { hold: L1('p1_57') - L0('p1_57') - 1.6 });
  claim(ctx, gt, L0('p1_58') + .6, ['NOT A', '{HIDING PLACE}'], { hold: L1('p1_58') - L0('p1_58') });
  claim(ctx, gt, L0('p1_60') + .1, ['GOAL: {RIGHT.}', 'GAP: {REAL.}'.replace('{REAL.}', 'REAL.')], { hold: L0('p1_61') - L0('p1_60') });
  claim(ctx, gt, L0('p1_61') + .1, ['BUT…'], { size: 130, hold: L0('p1_62') - L0('p1_61') + .2 });
  claim(ctx, gt, at('p1_62', 0) + .6, ['A CROOK’S', 'BUILDING =', '{A HOSPITAL’S}'], { size: 80, hold: L1('p1_62') - L0('p1_62') - .4 });
  if (gt >= L0('p1_55') && gt < L0('p1_59') || gt >= L0('p1_60') && gt < L0('p1_63')) opinionChip(ctx);
  if (gt >= L0('p1_57') && gt < L0('p1_58')) srcTag(ctx, 'PRS BILL SUMMARY · KEY FUNCTIONARIES');
  subtitles(ctx, gt); bug(ctx);
}

export const SECTIONS = { S1, S2, S3, S4 };
export function drawSection(ctx, gt, sec) {
  SECTIONS[sec.id](ctx, gt);
  const nxt = TL.sections[TL.sections.findIndex(s => s.id === sec.id) + 1];
  wipe(ctx, gt, sec, c => { const n = nxt && gt > sec.t1 - .4 ? TL.sections.indexOf(nxt) : TL.sections.indexOf(sec);
    txt(c, String(n), 960, 640, '700 360px Oswald', 'rgba(255,255,255,.9)', { align: 'center', pass: true }); });
}
