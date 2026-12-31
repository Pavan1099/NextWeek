// Part 1 sections for 2027-01-01-railways-bill: S1 caption-news, S2 news-package, S3 caption-news, S4 visual-investigation.
import { W, H, C, clamp, lerp, eo, eio, back, hash, img, frame, cover, txt, wrap, reg, TL, line, L0, L1, CLIPS,
  subtitles, tag, footTag, srcTag, bug, chapter, titleCard, wipe } from './common.js';
import { runShots, photo, bottomGrad, topGrad, still, print, claim, ledger, grid3, ch,
  NP, strap, eyebrow, flap, stamp, plate, docCard, VI, viGround, viTag, flashIn, paper, circle, panelImg, YEL, INK, RED } from './kit.js';

// ---------- tags: what it is · place · date · author, licence ----------
export const TAG = {
  lud_arr: 'FILE · RAJDHANI EXPRESS ARRIVING, LUDHIANA · 2016 · SOHAN LAL SAINI, CC BY 3.0',
  lud_plat: 'FILE · LUDHIANA STATION, PUNJAB · 2016 · SOHAN LAL SAINI, CC BY 3.0',
  ml_a: 'FILE · MUMBAI SUBURBAN LOCAL · 2014 · ANITA PALIWAL, CC BY 3.0',
  ml_b: 'FILE · MUMBAI SUBURBAN LOCAL · 2014 · ANITA PALIWAL, CC BY 3.0',
  dumdum: 'FILE · DUM DUM JUNCTION, KOLKATA · 2025 · PROJJALM, CC0',
  ddj: 'FILE · DUM DUM JUNCTION, KOLKATA · 2024 · PROJJALM, CC0',
  tvm: 'FILE · THIRUVANANTHAPURAM NORTH, KERALA · 2025 · 4-RAZOR 01, CC BY 4.0',
  gwalior: 'FILE · GWALIOR–SHEOPUR NARROW GAUGE, MP · 2018 · YANN FORGET, CC BY 3.0',
  ghum: 'FILE · GHUM STATION, DARJEELING · 2021 · INDRAJIT DAS, CC BY 3.0',
  aurangabad: 'FILE · AURANGABAD STATION, MAHARASHTRA · 2015 · MACIEK ROSZKOWSKI, CC BY 3.0',
  crowded: 'FILE · INSIDE A CROWDED TRAIN, INDIA · 2012 · ICE TRAINRIDER, CC BY 3.0',
  suryanagari: 'FILE · SURYANAGARI EXPRESS, BASNI, RAJASTHAN · 2022 · VIJAY SINGH CHOUDHARY, CC BY 3.0',
  cst: 'FILE · CSMT STATION, MUMBAI · 2014 · RAJENDRA B. AKLEKAR, CC BY 3.0',
  kol_pis: 'FILE · INSIDE A KOLKATA LOCAL TRAIN · 2025 · PROJJALM, CC0',
  vaishnaw_rb: 'FILE · ASHWINI VAISHNAW AT RAIL BHAVAN, NEW DELHI · 2024 · MINISTRY OF RAILWAYS, GODL-INDIA',
  vaishnaw_media: 'FILE · ASHWINI VAISHNAW, RAIL BHAVAN · 2024 · MINISTRY OF RAILWAYS, GODL-INDIA',
  vaishnaw_cab: 'FILE · ASHWINI VAISHNAW BRIEFS THE MEDIA, NEW DELHI · 2023 · GODL-INDIA',
  vb_bhopal: 'FILE · VANDE BHARAT TRAINS, BHOPAL · JUNE 2023 · PMO, GODL-INDIA',
  vb_katra: 'FILE · VANDE BHARAT TO SRINAGAR, KATRA · 2025 · PMO, GODL-INDIA',
  chenab: 'FILE · CHENAB RAIL BRIDGE, J&K · 2025 · PMO, GODL-INDIA',
  parl: 'FILE · NEW PARLIAMENT BUILDING, NEW DELHI · 2023 · MINISTRY OF PARLIAMENTARY AFFAIRS, GODL-INDIA',
  parl_old: 'FILE · OLD PARLIAMENT HOUSE (NOW SAMVIDHAN SADAN) · 2010 · GODL-INDIA',
  rs: 'FILE · RAJYA SABHA CHAMBER · GODL-INDIA',
};
const has = n => !!CLIPS[n];
const IMGS = new Set(await (await fetch('media/imgs.json')).json());
const hasI = n => IMGS.has(n);
// short tags for narrow evidence panels (full credits in the description)
const SHORT = n => (TAG[n] || '').replace(/ · [^·]*, (CC0|CC BY [0-9.]+|GODL-INDIA)$/, ' · $1');
const ft = (c, n, a = 1) => footTag(c, TAG[n] || '', a);
const OPN = (c, a = 1, x = 56, y = 92) => tag(c, 'OPINION', x, y, 'source', { alpha: a });
// full-bleed clip, natural colour; 720p sources sit at exactly 1.5x (no push), 1080p+ may push gently
function fc(c, name, lt, o = {}) {
  const im = frame(name, lt, { from: o.from || 0, speed: o.speed || 1 });
  const hd = im && im.naturalWidth >= 1900;
  cover(c, im, 0, 0, W, H, { zoom: hd ? 1 + (o.push ?? .03) * Math.min(lt, 6) / 6 : 1, fx: o.fx ?? .5, fy: o.fy ?? .5 });
}
// an SD clip in a window over its own blurred enlargement (never blown up soft)
function win(c, name, lt, { cx = 960, cy = 452, from = 0, w = 960, h = 720 } = {}) {
  const im = frame(name, lt, { from });
  cover(c, im, 0, 0, W, H, { zoom: 1.15, filter: 'blur(26px) brightness(.5) saturate(1.05)' });
  const x = cx - w / 2, y = cy - h / 2;
  c.save(); c.shadowColor = 'rgba(0,0,0,.65)'; c.shadowBlur = 50; c.fillStyle = '#000'; c.fillRect(x, y, w, h); c.restore();
  cover(c, im, x, y, w, h);
}
// a photo: full bleed if it is wide enough, else a framed print on its own blurred enlargement
function pic(c, name, lt, d, o = {}) {
  const im = photo(name);
  if (im && im.naturalWidth < 1700 && !o.force) return print(c, name, lt, d, { maxw: o.maxw || 1300, cy: o.cy || 440 });
  still(c, name, lt, d, o);
}
// picture with a fallback when an asset is missing
const P = (c, a, b, lt, d, o = {}) => { if (a.img ? hasI(a.img) : has(a.clip)) { a.img ? pic(c, a.img, lt, d, o) : fc(c, a.clip, lt, o); ft(c, a.img || a.clip); } else { fc(c, b, lt, o); ft(c, b); } };
const fmt = n => n.toLocaleString('en-IN');
// big rolling number in a yellow block (caption-news frame-4 hook), with a prefix (₹) and kicker
function hookN(c, t, t0, val, kicker, { pre = '', post = '', y = 850, size = 260, approx = false } = {}) {
  if (t < t0) return;
  const k = clamp((t - t0) / .45), v = Math.round(eo(k) * val);
  txt(c, kicker, 120, y - size - 30, '600 30px PlexMono', '#F7F5EF', { track: 3, id: 'kicker' });
  const f = `700 ${size}px Oswald`; c.font = f; const full = (approx ? '≈' : '') + pre + fmt(val) + post; const w = c.measureText(full).width;
  c.fillStyle = YEL; c.fillRect(100, y - size * .97, (w + 40) * eo((t - t0) / .12), size * 1.0);
  txt(c, (approx ? '≈' : '') + pre + fmt(v) + post, 120, y - size * .08, f, INK, { pass: true }); reg('hook', full, 120, y - size, 120 + w, y);
}
// a sentence of a document on white paper, tilted on a dark desk; one phrase swept with the highlighter
function docLine(c, t, t0, rows, hiRow, hiFrom, hiTo, title, { x = 260, y = 230, w = 1400, size = 52 } = {}) {
  c.fillStyle = '#0d0c10'; c.fillRect(0, 0, W, H);
  const k = eo((t - t0) / .25); c.save(); c.translate(x, y + (1 - k) * 40); c.rotate(-.015);
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 60; c.fillStyle = '#F4F1E8'; const h = 130 + rows.length * (size * 1.45); c.fillRect(0, 0, w, h); c.shadowBlur = 0;
  txt(c, title, 40, 60, '600 20px PlexMono', '#6b6656', { track: 2, pass: true });
  rows.forEach((r, i) => {
    const yy = 140 + i * size * 1.45;
    if (i === hiRow && t > hiFrom) { c.font = `500 ${size}px Newsreader`; const pre = r.slice(0, r.indexOf(hiTo)); const x0 = c.measureText(pre).width; const ww = c.measureText(hiTo).width;
      const kk = clamp((t - hiFrom) / .45); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(255,214,10,.85)'; c.fillRect(36 + x0, yy - size * .85, (ww + 12) * kk, size * 1.12); c.restore(); }
    txt(c, r, 40, yy, `500 ${size}px Newsreader`, '#1a1a1a', { id: 'dl' + i });
  });
  c.restore();
}
// ===================== S1: hook + title + thesis (caption-news) =====================
function S1(c, gt) {
  const T = TL.title;
  if (titleCard(c, gt, T[0], T[1], 'FINE THE STONE-THROWERS. DON’T SIGN A BLANK CHEQUE.')) { subtitles(c, gt); return; }
  const shots = [
    [0, L0('p1_02'), (c, lt) => { fc(c, 'lud_arr', lt + 5.2); ft(c, 'lud_arr'); }],
    [L0('p1_02'), T[0], (c, lt, d) => P(c, { img: 'parl' }, 'lud_plat', lt, d)],
    [T[1], L0('p1_04'), (c, lt, d) => P(c, { img: hasI('rs') ? 'rs' : 'vaishnaw_cab' }, 'lud_arr', lt + 16, d)],
    [L0('p1_04'), L0('p1_05'), (c, lt) => { fc(c, 'ml_a', lt + 2); ft(c, 'ml_a'); }],
    [L0('p1_05'), L0('p1_07'), (c, lt) => { fc(c, 'ddj', lt); ft(c, 'ddj'); }],
    [L0('p1_07'), L0('p1_08'), (c, lt) => { fc(c, 'tvm', lt); ft(c, 'tvm'); }],
    [L0('p1_08'), L0('p1_09'), (c, lt, d, g) => { docLine(c, g, L0('p1_08'), ['2C. (1) The Central Government may notify one or more', 'railways or part thereof, … may exempt such notified', 'railway from any of the provisions of this Act.'], 2, ch('p1_08', 1).t0 + 1.0, 'any of the provisions', 'RAILWAYS (AMENDMENT) BILL, 2026 · AS INTRODUCED · CLAUSE 3 (EXCERPT)', { size: 50 }); srcTag(c, 'BILL AS INTRODUCED, CL. 3 · PRS', 1, 52); }],
    [L0('p1_09'), L0('p1_11'), (c, lt) => { fc(c, 'gwalior', lt + 3); ft(c, 'gwalior'); }],
    [L0('p1_11'), L0('p1_12'), (c, lt) => { fc(c, has('aurangabad') ? 'aurangabad' : 'lud_plat', lt + 4); ft(c, has('aurangabad') ? 'aurangabad' : 'lud_plat'); }],
    [L0('p1_12'), 999, (c, lt) => { fc(c, 'dumdum', lt + 16); ft(c, 'dumdum'); }],
  ];
  runShots(c, gt, shots);
  const doc = gt >= L0('p1_08') && gt < L0('p1_09');
  if (!doc) { bottomGrad(c); topGrad(c); }
  claim(c, gt, L0('p1_01') + .3, ['MONDAY AFTERNOON:', '{INTRODUCED}'], { hold: L0('p1_02') - L0('p1_01') - .3 });
  if (gt > L0('p1_01') + .3 && gt < L0('p1_02')) srcTag(c, 'PRS BILL TRACK · DECCAN HERALD, 28 DEC 2026');
  claim(c, gt, L0('p1_02') + .2, ['SAME EVENING:', '{PASSED}'], { hold: T[0] - L0('p1_02') - .2 });
  if (gt > L0('p1_02') && gt < T[0]) srcTag(c, 'PRS · PARTICLE · ANGEL ONE');
  claim(c, gt, TL.title[1] + .05, ['LOK SABHA:', '{NEXT NIGHT}'], { hold: L0('p1_04') + .25 - TL.title[1] - .05 });
  if (gt > L0('p1_03') && gt < L0('p1_04')) srcTag(c, 'PRS · PTI · 29 DEC 2026');
  claim(c, gt, L0('p1_04') + .3, ['A LOT OF IT IS', '{GOOD.}'], { hold: L0('p1_05') - L0('p1_04') - .3 });
  if (gt >= L0('p1_05') && gt < L0('p1_06')) { hookN(c, gt, L0('p1_05') + .2, 3000, 'PENALTY · THROWING A STONE AT A TRAIN', { pre: '₹' }); srcTag(c, 'BILL AS INTRODUCED, CL. 9 · PRS'); }
  claim(c, gt, L0('p1_06') + .1, ['{FINE.}'], { size: 120, hold: L0('p1_07') - L0('p1_06') - .1 });
  claim(c, gt, L0('p1_07') + .3, ['BUT IN THE', '{SAME BILL}', '…'], { hold: L0('p1_08') - L0('p1_07') - .3 });
  if (doc && gt > ch('p1_08', 1).t0 + 1.4) { c.fillStyle = YEL; c.fillRect(260, 760, 430, 120); txt(c, 'ANY', 290, 852, '700 100px Oswald', INK, { id: 'any' }); }
  if (gt >= L0('p1_09')) OPN(c, clamp((gt - L0('p1_09')) / .2));
  claim(c, gt, L0('p1_09') + .05, ['FINE THE', '{STONE-THROWERS.}'], { hold: ch('p1_09', 1).t0 + .64 - L0('p1_09') - .05 });
  claim(c, gt, ch('p1_09', 1).t0 + .69, ['NO', '{BLANK CHEQUE}', 'IN 2 DAYS.'], { hold: L0('p1_10') + .2 - ch('p1_09', 1).t0 - .69 });
  claim(c, gt, L0('p1_10') + .3, ['LIMITS', '{FIRST.}'], { size: 110, hold: L0('p1_11') - L0('p1_10') - .3 });
  claim(c, gt, L0('p1_11') + .3, ['NO OFF-SWITCH FOR', '{PASSENGERS’ RIGHTS}'], { size: 76, hold: L0('p1_12') - L0('p1_11') - .3 });
  claim(c, gt, L0('p1_12') + .05, ['FIRST:', '{TWO DAYS}'], { size: 84, hold: 6 });
  wipe(c, gt, window.SEC, cx => { cx.fillStyle = YEL; cx.fillRect(760, 470, 400, 140); txt(cx, '2 DAYS', 800, 575, '700 96px Oswald', INK, { pass: true }); });
  subtitles(c, gt); bug(c);
}
// ===================== S2: two days (news-package) =====================
function rowsTick(c, t, items, { x = 96, y = 300, w = 820 } = {}) {   // [{at, s}]
  items.forEach((it, i) => { const k = eo((t - it.at) / .3); if (k <= 0) return; const yy = y + i * 108;
    c.save(); c.globalAlpha = k; c.translate(0, (1 - k) * 24); c.fillStyle = NP.ink3; c.fillRect(x, yy, w, 88); c.fillStyle = NP.acc; c.fillRect(x, yy, 88, 88);
    txt(c, String(i + 1), x + 30, yy + 64, '800 54px BarlowXB', NP.ink, { pass: true }); txt(c, it.s, x + 116, yy + 60, '800 44px BarlowXB', NP.paper, { id: 'row' + i }); c.restore(); });
}
function big(c, s, y, col = NP.paper, size = 120, id = 'big') { txt(c, s, 96, y, `800 ${size}px BarlowXB`, col, { id }); }
function quoteNP(c, t, t0, q, who, src) {
  c.fillStyle = NP.ink; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 5; i++) { c.fillStyle = `rgba(212,176,100,${.04 + .02 * i})`; c.save(); c.translate(1300 + i * 90, 0); c.rotate(.35); c.fillRect(0, -200, 26, 1600); c.restore(); }
  const k = eo((t - t0) / .25); txt(c, '“', 96, 360, '800 300px BarlowXB', NP.acc, { pass: true });
  const ls = wrap(c, q, 1500, '600 74px BarlowSB');
  ls.forEach((s, i) => { const kk = eo((t - t0 - .2 - i * .18) / .3); if (kk <= 0) return; c.save(); c.globalAlpha = kk; c.translate(0, (1 - kk) * 30); txt(c, s, 250, 330 + i * 92, '600 74px BarlowSB', NP.paper, { id: 'q' + i }); c.restore(); });
  const y2 = 330 + ls.length * 92 + 30; c.globalAlpha = k; c.fillStyle = NP.gold; c.fillRect(250, y2, 700 * eo((t - t0 - .6) / .5), 4);
  txt(c, who, 250, y2 + 60, '800 40px BarlowXB', NP.acc, { id: 'qw' }); txt(c, src, 250, y2 + 104, '600 22px PlexMono', NP.gold, { id: 'qs', track: 2 }); c.globalAlpha = 1;
}
function S2(c, gt) {
  c.fillStyle = NP.ink; c.fillRect(0, 0, W, H);
  const g = c.createRadialGradient(1400, 300, 50, 1400, 300, 1200); g.addColorStop(0, 'rgba(242,207,29,.07)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const pl = (c, n, lt, d, o = {}) => { if (CLIPS[n]) plate(c, n, lt, d, 'clip', { ...o, tag: SHORT(n) }); else if (hasI(n)) plate(c, n, lt, d, 'img', { ...o, tag: SHORT(n) }); else plate(c, o.alt || 'lud_plat', lt, d, 'clip', { tag: SHORT(o.alt || 'lud_plat') }); };
  const shots = [
    [0, L0('p1_14'), (c, lt, d) => { if (gt < L0('p1_13') + 2.1) { fc(c, 'lud_plat', lt + 8); ft(c, 'lud_plat'); bottomGrad(c); return; }
      eyebrow(c, 'THE RAILWAYS ACT, 1989'); flap(c, 96, 260, '    ', '1989', gt, L0('p1_13') + 2.2); pl(c, 'aurangabad', lt + 10, d, { alt: 'lud_plat' }); }],
    [L0('p1_14'), L0('p1_15'), (c, lt, d, g) => { eyebrow(c, 'WHAT THE ACT DECIDES'); rowsTick(c, g, [{ at: L0('p1_14') + .2, s: 'WHO RUNS A TRAIN' }, { at: L0('p1_14') + 1.5, s: 'WHO PAYS WHEN YOU’RE HURT' }, { at: ch('p1_14', 1).t0 + .1, s: 'WHO INVESTIGATES' }], { y: 220, w: 860 }); pl(c, 'lud_arr', lt + 8, d); }],
    [L0('p1_15'), L0('p1_16'), (c, lt, d, g) => { eyebrow(c, 'THE BILL · STATEMENT OF OBJECTS AND REASONS'); flap(c, 96, 220, '      ', '24 DEC', g, L0('p1_15') + .3, { tile: 130, hgt: 190 });
      docCard(c, ['AS INTRODUCED IN THE RAJYA SABHA', 'Bill No. CVI of 2026', 'THE RAILWAYS (AMENDMENT) BILL, 2026', '“The 24th December, 2026.”'], 1010, 210, g, L0('p1_15') + .9, { w: 810, title: 'THE BILL · COVER + SIGNATURE LINE (TRANSCRIPTION)', hi: [3] });
      stamp(c, 'CHRISTMAS EVE', 480, 620, g, ch('p1_15', 0).t1 - 1.2); srcTag(c, 'BILL AS INTRODUCED · PRS', 1, 160); }],
    [L0('p1_16'), L0('p1_17'), (c, lt, d, g) => { eyebrow(c, 'MONDAY 28 DEC · RAJYA SABHA'); flap(c, 96, 220, '24 DEC', '28 DEC', g, L0('p1_16') + .3, { tile: 130, hgt: 190 });
      big(c, 'INTRODUCED', 560, NP.acc, 100); txt(c, 'by Railway Minister Ashwini Vaishnaw', 96, 620, '600 34px BarlowSB', NP.paper, { id: 'by' });
      pl(c, 'vaishnaw_rb', lt, d, { alt: 'tvm', fy: .3 }); srcTag(c, 'PRS BILL TRACK · DECCAN HERALD, 28 DEC', 1, 160); }],
    [L0('p1_17'), L0('p1_18'), (c, lt, d, g) => { eyebrow(c, 'THE OPPOSITION’S ASK');
      big(c, 'SEND IT TO A', 300, NP.paper, 84, 'ask1'); big(c, 'COMMITTEE FIRST', 400, NP.acc, 84, 'ask2');
      ['CONGRESS', 'DMK', 'LEFT'].forEach((s, i) => { const k = eo((g - ch('p1_17', 1).t0 - .2 - i * .45) / .25); if (k <= 0) return; c.globalAlpha = k; c.fillStyle = NP.ink3; c.fillRect(96 + i * 280, 470, 260, 84); c.fillStyle = NP.acc; c.fillRect(96 + i * 280, 470, 260, 6); txt(c, s, 116 + i * 280, 532, '800 46px BarlowXB', NP.paper, { id: 'pt' + i }); c.globalAlpha = 1; });
      pl(c, 'rs', lt, d, { alt: 'ml_b' }); srcTag(c, 'DECCAN HERALD, 28 DEC 2026', 1, 160); }],
    [L0('p1_18'), L0('p1_19'), (c, lt, d, g) => quoteNP(c, g, L0('p1_18') + .1, 'Clause 3 of the Bill opens the door for privatisation.', 'JAIRAM RAMESH, CONGRESS', 'AS QUOTED BY DECCAN HERALD · 28 DEC 2026')],
    [L0('p1_19'), L0('p1_20'), (c, lt, d, g) => { eyebrow(c, 'THE GOVERNMENT’S POSITION, AS REPORTED');
      docCard(c, ['“Sources said the government has', 'not given any commitment on sending', 'the Bill to a Parliamentary committee.”'], 96, 230, g, L0('p1_19') + .2, { w: 860, title: 'DECCAN HERALD · 28 DEC 2026 · 15:04 IST', hi: [1] });
      pl(c, 'parl', lt, d, { alt: 'tvm' }); }],
    [L0('p1_20'), L0('p1_21'), (c, lt, d, g) => { eyebrow(c, 'MONDAY 28 DEC · EVENING'); big(c, 'RAJYA SABHA', 330, NP.paper, 110);
      const k = eo((g - ch('p1_20', 1).t0) / .3); c.globalAlpha = k; txt(c, 'CONGRESS WALKS OUT', 96, 420, '800 48px BarlowXB', '#FE6B3D', { id: 'wo' }); c.globalAlpha = 1;
      stamp(c, 'PASSED · VOICE VOTE', 470, 590, g, ch('p1_20', 1).t0 + 2.2, { size: 54 }); pl(c, 'parl', lt, d, { alt: 'ddj' }); srcTag(c, 'PRS · PARTICLE · ARCHYNEWSY · PTI', 1, 160); }],
    [L0('p1_21'), L0('p1_22'), (c, lt, d, g) => { eyebrow(c, 'TUESDAY 29 DEC · NIGHT'); big(c, 'LOK SABHA', 330, NP.paper, 110);
      const k = eo((g - L0('p1_21') - 1.6) / .3); c.globalAlpha = k; txt(c, '≈5 HOURS OF DEBATE', 96, 420, '800 48px BarlowXB', NP.acc, { id: 'hr' }); c.globalAlpha = 1;
      stamp(c, 'PASSED · VOICE VOTE', 470, 590, g, ch('p1_21', 1).t0 + .6, { size: 54 }); pl(c, 'rs', lt + 3, d, { alt: 'dumdum' }); srcTag(c, 'PTI VIA VARTHABHARATI · BW · PRS', 1, 160); }],
    [L0('p1_22'), L0('p1_23'), (c, lt, d, g) => { eyebrow(c, 'INTRODUCED → PASSED BY BOTH HOUSES');
      const cell = (x, s1, s2, at, col) => { const k = eo((g - at) / .3); if (k <= 0) return; c.globalAlpha = k; c.fillStyle = NP.ink3; c.fillRect(x, 260, 780, 300); c.fillStyle = col; c.fillRect(x, 260, 780, 8); txt(c, s1, x + 40, 380, '800 90px BarlowXB', NP.paper, { id: 'c1' + x }); txt(c, s2, x + 40, 480, '800 64px BarlowXB', col, { id: 'c2' + x }); c.globalAlpha = 1; };
      cell(96, 'MONDAY', 'AFTERNOON', L0('p1_22') + .2, NP.acc); cell(1044, 'TUESDAY', 'NIGHT', ch('p1_22', 1).t0, '#FE6B3D');
      const k = eo((g - ch('p1_22', 1).t0 + .2) / .3); c.fillStyle = NP.gold; c.fillRect(880, 405, 160 * k, 10); stamp(c, '< 2 DAYS', 960, 680, g, ch('p1_22', 1).t0 + 1.6); }],
    [L0('p1_23'), L0('p1_24'), (c, lt) => { fc(c, has('cst') ? 'cst' : 'ml_b', lt); ft(c, has('cst') ? 'cst' : 'ml_b'); }],
    [L0('p1_24'), L0('p1_25'), (c, lt, d, g) => { eyebrow(c, 'TO BE FAIR'); big(c, 'SPEED ISN’T', 330, NP.paper, 100, 's1'); big(c, 'A CRIME', 440, NP.acc, 100, 's2');
      const k = eo((g - ch('p1_24', 1).t0) / .3); c.globalAlpha = k; txt(c, 'Small, simple bills pass quickly all the time', 96, 520, '600 34px BarlowSB', NP.paper, { id: 's3' }); c.globalAlpha = 1; pl(c, has('suryanagari') ? 'suryanagari' : 'ddj', lt + 4, d); }],
    [L0('p1_25'), 999, (c, lt, d, g) => { eyebrow(c, 'BUT'); big(c, 'THIS BILL', 330, NP.paper, 110, 'b1'); big(c, 'ISN’T SMALL', 450, NP.acc, 110, 'b2');
      const k = eo((g - ch('p1_25', 1).t0) / .3); c.globalAlpha = k; txt(c, 'FIRST, THE PART WE LIKE →', 96, 560, '800 44px BarlowXB', NP.paper, { id: 'b3' }); c.globalAlpha = 1; pl(c, 'tvm', lt, d); }],
  ];
  runShots(c, gt, shots);
  const full = gt >= L0('p1_18') && gt < L0('p1_19') || gt >= L0('p1_23') && gt < L0('p1_24') || gt < L0('p1_13') + 2.1;
  if (!full) strap(c, gt, 'PARLIAMENT · RAILWAYS', gt < L0('p1_24') ? 'RAILWAYS (AMENDMENT) BILL, 2026' : 'NOT A SMALL BILL', gt < L0('p1_24') ? 'Introduced Monday afternoon · passed by both Houses by Tuesday night' : 'It rewrites who runs, who pays and who investigates', L0('p1_13') + 2.4);
  if (gt >= L0('p1_23') && gt < L0('p1_24')) { bottomGrad(c); claim(c, gt, L0('p1_23') + .2, ['FASTER THAN A', '{TATKAL REFUND}'], { hold: 4 }); }
  if (gt < L0('p1_13') + 2.4) chapter(c, gt, 1, line('p1_13').chapter.title, L0('p1_13'));
  wipe(c, gt, window.SEC, cx => { cx.fillStyle = YEL; cx.fillRect(700, 470, 520, 140); txt(cx, '₹3,000', 740, 575, '700 96px Oswald', INK, { pass: true }); });
  subtitles(c, gt); bug(c);
}
// ===================== S3: the stone-throwers deserve the fine (caption-news) =====================
function ladder(c, t, t0) {
  ledger(c); txt(c, 'WHAT THE BILL SETS', 120, 150, '700 60px Oswald', '#F7F5EF', { id: 'lt' }); txt(c, 'Penalties, fines and jail terms for stones thrown at trains', 120, 196, '500 28px InterTight', '#8D8B83', { id: 'lt2' });
  const rows = [['STONE AT A TRAIN', '₹3,000 PENALTY', 3000, YEL, 0], ['DON’T PAY', 'COURT', null, '#5E5C55', 0], ['HURT SOMEONE / DAMAGE', 'UP TO 1 YR · ₹5,000 · OR BOTH', 5000, RED, 0], ['DO IT AGAIN (WITH DAMAGE)', 'UP TO 3 YEARS', null, RED, 2]];
  rows.forEach(([a, b, v, col, ci], i) => {
    const at = i === 0 ? t0 - .2 : i === 1 ? L0('p1_29') + .1 : i === 2 ? ch('p1_30', 1).t0 : ch('p1_30', 2).t0; const k = eo((t - at) / .4); if (k <= 0) return;
    const y = 270 + i * 150; txt(c, a, 120, y + 50, '700 44px Oswald', '#F7F5EF', { id: 'la' + i });
    c.fillStyle = col; const w = v ? v / 5000 * 900 * k : 0; if (w) c.fillRect(120, y + 72, w, 40);
    txt(c, b, v ? 140 + w : 120, y + 108, '700 40px Oswald', v ? (i ? RED : YEL) : '#F7F5EF', { id: 'lb' + i });
  });
  srcTag(c, 'BILL AS INTRODUCED, CL. 9 (NEW S. 153) · PRS SUMMARY', 1, 52);
}
function S3(c, gt) {
  const shots = [
    [0, L0('p1_27'), (c, lt) => { fc(c, 'tvm', lt + 2); ft(c, 'tvm'); }],
    [L0('p1_27'), L0('p1_28'), (c, lt) => { fc(c, 'dumdum', lt + 4); ft(c, 'dumdum'); }],
    [L0('p1_28'), L0('p1_29'), (c, lt) => { fc(c, 'ddj', lt + 6); ft(c, 'ddj'); }],
    [L0('p1_29'), L0('p1_31') + .2, (c, lt, d, g) => ladder(c, g, L0('p1_29') + .2)],
    [L0('p1_31') + .2, L0('p1_32'), (c, lt) => { const n = has('kol_pis') ? 'kol_pis' : 'tvm'; fc(c, n, lt + 1); ft(c, n); }],
    [L0('p1_32'), L0('p1_33'), (c, lt, d, g) => { grid3(c, g, [
      { at: L0('p1_32') + .3, label: '35 LAKH BEDSHEETS', pic: has('crowded') ? 'crowded' : 'ml_b', kind: 'clip', from: 3 },
      { at: ch('p1_32', 1).t0 + .8, label: '28 LAKH PILLOWCASES', pic: has('kol_pis') ? 'kol_pis' : 'tvm', kind: 'clip', from: 8 },
      { at: ch('p1_32', 2).t0 + .1, label: '8 LAKH BLANKETS', pic: 'lud_arr', kind: 'clip', from: 26 }]);
      txt(c, 'STOLEN FROM TRAINS IN 4 YEARS', 96, 88, '600 26px PlexMono', '#F7F5EF', { track: 3, id: 'g4' }); srcTag(c, 'MINISTER IN RAJYA SABHA · DD NEWS · ANGEL ONE', 1, 870); }],
    [L0('p1_33'), L0('p1_34'), (c, lt) => { fc(c, 'ml_b', lt + 12); ft(c, 'ml_b'); }],
    [L0('p1_34'), L0('p1_35'), (c, lt) => { fc(c, 'dumdum', lt + 12); ft(c, 'dumdum'); }],
    [L0('p1_35'), L0('p1_36'), (c, lt) => { const n = has('aurangabad') ? 'aurangabad' : 'lud_plat'; fc(c, n, lt + 30); ft(c, n); }],
    [L0('p1_36'), L0('p1_37'), (c, lt) => { const n = has('suryanagari') ? 'suryanagari' : 'ml_a'; fc(c, n, lt + 8); ft(c, n); }],
    [L0('p1_37'), 999, (c, lt) => { fc(c, 'ml_a', lt + 14); ft(c, 'ml_a'); }],
  ];
  runShots(c, gt, shots);
  const card = gt >= L0('p1_29') && gt < L0('p1_31') + .2 || gt >= L0('p1_32') && gt < L0('p1_33');
  if (!card) { bottomGrad(c); topGrad(c); }
  if (gt < L0('p1_27') - .1 && gt > L0('p1_26')) { hookN(c, gt, ch('p1_26', 0).t1 - 1.4, 15000, 'STONE-PELTING CASES ON TRAINS · LAST 4-5 YEARS', { approx: true }); srcTag(c, 'MINISTER IN PARLIAMENT · PTI · BW · DD NEWS'); }
  if (gt < L0('p1_26') + 2.4) chapter(c, gt, 2, line('p1_26').chapter.title, L0('p1_26'));
  if (gt >= L0('p1_27') && gt < L0('p1_28')) { hookN(c, gt, L0('p1_27') + .4, 525, 'ATTEMPTS TO DERAIL TRAINS'); srcTag(c, 'MINISTER IN PARLIAMENT · BW · PTI · NEWSBYTES'); }
  if (gt >= L0('p1_28') && gt < L0('p1_29')) { hookN(c, gt, L0('p1_28') + .3, 3000, 'PENALTY · STONE OR OBJECT THROWN AT A TRAIN', { pre: '₹' }); srcTag(c, 'BILL AS INTRODUCED, CL. 9 · PRS'); }
  claim(c, gt, L0('p1_31') + .25, ['SEAT:', '{₹3,000}'], { hold: ch('p1_31', 1).t0 - L0('p1_31') - .25 });
  claim(c, gt, ch('p1_31', 1).t0 + .1, ['TAKE THE LINEN:', '{₹2,000}'], { hold: L0('p1_32') - ch('p1_31', 1).t0 - .1 });
  if (gt >= L0('p1_31') && gt < L0('p1_32')) srcTag(c, 'BILL AS INTRODUCED, CL. 8 · PRS');
  claim(c, gt, L0('p1_33') + .2, ['35 LAKH BEDSHEETS', '= A {TEXTILE INDUSTRY}'], { size: 76, hold: L0('p1_34') - L0('p1_33') - .2 });
  claim(c, gt, L0('p1_34') + .4, ['WRECKING A TRAIN TO KILL', '→ {NIA}'], { size: 76, hold: L0('p1_35') - L0('p1_34') - .4 });
  if (gt >= L0('p1_34') && gt < L0('p1_35')) srcTag(c, 'BILL AS INTRODUCED, CL. 11 · PRS');
  if (gt >= L0('p1_35')) OPN(c, clamp((gt - L0('p1_35')) / .2), 56, 92);
  claim(c, gt, L0('p1_35') + .3, ['NOT MISCHIEF.', 'IT CAN {BLIND.}'], { hold: L0('p1_36') - L0('p1_35') - .3 });
  claim(c, gt, L0('p1_36') + .3, ['A FINE THAT’S {PAID}', '> A SENTENCE ON PAPER'], { size: 72, hold: L0('p1_37') - L0('p1_36') - .3 });
  claim(c, gt, L0('p1_37') + .3, ['I’D HAVE VOTED', '{YES.}'], { size: 110, hold: L0('p1_38') - L0('p1_37') - .3 });
  claim(c, gt, L0('p1_38') + .3, ['BUT…', '{CLAUSE 3}'], { size: 110, hold: 6 });
  wipe(c, gt, window.SEC, cx => { cx.fillStyle = '#E4E0D4'; cx.fillRect(700, 470, 520, 140); txt(cx, 'CLAUSE 3', 740, 575, '700 96px Oswald', '#1D1D1B', { pass: true }); });
  subtitles(c, gt); bug(c);
}
// ===================== S4: clause 3 is a blank cheque (visual-investigation) =====================
function head(c, s, y = 150, col = VI.t, size = 64, id = 'vh') { txt(c, s, 96, y, `700 ${size}px Oswald`, col, { id }); }
function evid(c, name, x, y, w, h, lt, o = {}) {   // a real source in an evidence panel, natural colour
  c.fillStyle = VI.p; c.fillRect(x, y, w, h);
  if (CLIPS[name]) cover(c, frame(name, lt, { from: o.from || 0 }), x, y, w, h, { fx: o.fx ?? .5, fy: o.fy ?? .5 });
  else cover(c, photo(name), x, y, w, h, { zoom: 1 + .03 * Math.min(lt, 6) / 6, fx: o.fx ?? .5, fy: o.fy ?? .35 });
  c.strokeStyle = VI.hl; c.lineWidth = 1; c.strokeRect(x, y, w, h); viTag(c, w < 700 ? SHORT(name) : TAG[name] || '', x, y + h + 26);
}
function viBoard(c, t, t0, known, unres, { kTitle = 'IN THE BILL', uTitle = 'NOT IN THE BILL' } = {}) {
  txt(c, kTitle, 120, 170, '700 56px Oswald', VI.t, { id: 'kh' }); txt(c, uTitle, 1000, 170, '700 56px Oswald', VI.red, { id: 'uh' });
  c.fillStyle = VI.hl; c.fillRect(960, 120, 1, 520);
  known.forEach((s, i) => { const k = clamp((t - t0 - i * .35) / .1); if (k <= 0) return; c.fillStyle = VI.red; c.fillRect(120, 236 + i * 120, 50, 50); txt(c, '✓', 129, 276 + i * 120, '700 40px InterTight', '#fff', { pass: true }); txt(c, s, 194, 276 + i * 120, '600 40px InterTight', VI.t, { id: 'k' + i }); });
  unres.forEach((s, i) => { const k = clamp((t - t0 - 1.4 - i * .3) / .1); if (k <= 0) return; c.setLineDash([8, 6]); c.strokeStyle = VI.red; c.lineWidth = 2; c.strokeRect(1000, 236 + i * 120, 50, 50); c.setLineDash([]); wrap(c, s, 760, '600 40px InterTight').forEach((r, j) => txt(c, r, 1074, 276 + i * 120 + j * 52, '600 40px InterTight', VI.t, { id: 'u' + i + j })); });
  flashIn(c, t, t0);
}
function quoteCard(c, t, t0, pic, name, role, q, src, { quoted = true } = {}) {
  evid(c, pic, 96, 130, 640, 720, t - t0, { fy: .3 });
  const tx = 800; txt(c, name, tx, 230, '700 68px Oswald', VI.t, { id: 'cn' }); txt(c, role, tx, 282, '600 22px PlexMono', VI.t2, { id: 'cr' });
  const ls = wrap(c, quoted ? '“' + q + '”' : q, 1000, (quoted ? 'italic ' : '') + '500 62px SerifIt');
  ls.forEach((s, i) => txt(c, s, tx, 410 + i * 82, (quoted ? 'italic ' : '') + '500 62px SerifIt', VI.t, { id: 'cq' + i }));
  c.fillStyle = VI.red; c.fillRect(tx, 440 + ls.length * 82 - 40, 300 * eo((t - t0 - .6) / .5), 4);
  viTag(c, src, tx, 490 + ls.length * 82); flashIn(c, t, t0);
}
function S4(c, gt) {
  viGround(c);
  const clauseRows = ['2C. (1) The Central Government may notify one or more', 'railways or part thereof, for the purposes of this section,', '…', 'may exempt such notified railway from', 'any of the provisions of this Act.'];
  const TT = 'TRANSCRIPTION · RAILWAYS (AMENDMENT) BILL, 2026, AS INTRODUCED · CL. 3 (NEW S. 2C)';
  const shots = [
    [0, L0('p1_40') + .4, (c, lt, d, g) => { if (g < L0('p1_39') + 2.4) { fc(c, 'tvm', lt + 6); ft(c, 'tvm'); bottomGrad(c); return; }
      head(c, 'SECTION 2C', 420, VI.t, 140); evid(c, 'lud_plat', 1000, 170, 824, 600, lt + 20); }],
    [L0('p1_40') + .4, L0('p1_42'), (c, lt, d, g) => { paper(c, 96, 170, 1180, clauseRows, g, L0('p1_40') + .3, { title: TT, size: 44, hi: { 0: L0('p1_40') + .9, 1: L0('p1_40') + 2.2, 3: L0('p1_41') + .5, 4: L0('p1_41') + 1.6 } }); evid(c, 'tvm', 1340, 170, 484, 640, lt + 8, { fx: .4 }); }],
    [L0('p1_42'), L0('p1_43'), (c, lt, d, g) => { paper(c, 96, 170, 1180, clauseRows, g, -1, { title: TT, size: 44, hi: { 4: -1 } }); const yAny = 170 + 90 + 4 * 66 - 15;
      c.font = '500 40px InterTight'; const w0 = c.measureText('any of the provisions').width; c.strokeStyle = VI.red; c.lineWidth = 4; c.beginPath(); c.ellipse(120 + w0 / 2, yAny, w0 / 2 + 30, 42, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * eo((g - L0('p1_42') - .1) / .5)); c.stroke();
      head(c, 'ANY OF THE PROVISIONS', 740, VI.red, 96, 'any4'); evid(c, 'tvm', 1340, 170, 484, 640, lt + 12, { fx: .4 }); }],
    [L0('p1_43'), L0('p1_45'), (c, lt, d, g) => {
      paper(c, 96, 110, 1180, ['“railway administration”, in relation to —', '(c) a notified railway, means such person', 'as the Central Government may notify;'], g, L0('p1_43') - .1, { title: 'TRANSCRIPTION · THE BILL, CL. 2 (DEFINITIONS)', size: 38, hi: { 1: ch('p1_43', 1).t0 + .3, 2: ch('p1_43', 1).t0 + 1.0 } });
      paper(c, 96, 470, 1180, ['“the Central Government may notify an', 'authority or a board or any other body', 'as Commissioner”'], g, L0('p1_44') - .1, { title: 'TRANSCRIPTION · THE BILL, CL. 4 (FOR A NOTIFIED RAILWAY)', size: 38, hi: { 1: ch('p1_44', 1).t0 + .1 } });
      evid(c, has('kol_pis') ? 'kol_pis' : 'ml_b', 1340, 110, 484, 700, lt, { fx: .5 }); }],
    [L0('p1_45'), L0('p1_46'), (c, lt, d, g) => { head(c, 'THE RAILWAYS ACT TODAY', 420, VI.t, 76); evid(c, has('crowded') ? 'crowded' : 'ml_a', 1000, 170, 824, 620, lt + 6); flashIn(c, g, L0('p1_45')); }],
    [L0('p1_46'), L0('p1_47'), (c, lt, d, g) => { paper(c, 96, 140, 1180, ['“the railway administration shall,', 'notwithstanding anything contained in any', 'other law, be liable to pay compensation”', '… “whether or not there has been any', 'wrongful act, neglect or default”'], g, L0('p1_46') - .1, { title: 'TRANSCRIPTION · RAILWAYS ACT, 1989 · S. 124A (UNTOWARD INCIDENTS)', size: 40, hi: { 2: ch('p1_46', 1).t0 + .8, 4: ch('p1_46', 1).t0 + 2.8 } });
      head(c, 'S. 124A · NO-FAULT COMPENSATION', 820, VI.red, 52, 'h124'); evid(c, has('crowded') ? 'crowded' : 'ml_a', 1340, 140, 484, 600, lt + 14); }],
    [L0('p1_47'), L0('p1_48'), (c, lt, d, g) => { paper(c, 96, 140, 1180, ['The Commissioner shall hold an inquiry into', 'an accident to a passenger train causing', 'loss of life, grievous hurt causing permanent', 'disablement, or serious damage to railway property.'], g, L0('p1_47') - .1, { title: 'SUMMARY (NOT VERBATIM) · RAILWAYS ACT, 1989 · S. 114', size: 40, hi: { 0: ch('p1_47', 1).t0 + .4 } });
      head(c, 'S. 114 · ACCIDENT INQUIRY', 760, VI.red, 52, 'h114'); evid(c, 'lud_arr', 1340, 140, 484, 600, lt + 24); }],
    [L0('p1_48'), L0('p1_50'), (c, lt, d, g) => { c.save(); c.translate(0, 90); viBoard(c, g, L0('p1_48') + .1, ['“any of the provisions”', '“such person”', '“any other body as Commissioner”'], ['a list of sections that can never be exempted']);
      evid(c, has('aurangabad') ? 'aurangabad' : 'ml_a', 1080, 385, 744, 250, lt + 36); OPN(c, 1, 120, 700); txt(c, 'OUR READING OF THE TEXT', 260, 724, '600 22px PlexMono', VI.t2, { track: 2, id: 'or' });
      if (g > L0('p1_49')) { const k = clamp((g - ch('p1_49', 1).t0) / .2); c.globalAlpha = k; txt(c, 'THE LAW NO LONGER SAYS IT CAN’T.', 120, 800, '700 64px Oswald', VI.red, { id: 'nl' }); c.globalAlpha = 1; } c.restore(); }],
    [L0('p1_50'), L0('p1_51'), (c, lt, d, g) => quoteCard(c, g, L0('p1_50') + .1, hasI('vb_katra') ? 'vb_katra' : 'tvm', 'THE BILL’S OWN REASONS', 'STATEMENT OF OBJECTS AND REASONS · 24 DEC 2026', 'This enabling framework is generic and will be technology agnostic.', 'BILL AS INTRODUCED · PRS')],
    [L0('p1_51'), L0('p1_52'), (c, lt, d, g) => quoteCard(c, g, L0('p1_51') + .1, hasI('vaishnaw_rb') ? 'vaishnaw_rb' : 'tvm', 'ASHWINI VAISHNAW', 'RAILWAY MINISTER · IN PARLIAMENT, 28-29 DEC', 'No question of privatising the railways. The bullet-train company: the Centre, Maharashtra, Gujarat.', 'PARAPHRASE, NOT A QUOTE · PTI · BW · DD NEWS', { quoted: false })],
    [L0('p1_52'), L0('p1_54'), (c, lt, d, g) => { evid(c, 'gwalior', 1000, 130, 824, 600, lt + 30); OPN(c, 1, 96, 120);
      [['ANY RAILWAY', ch('p1_53', 0).t0 + .3], ['ANY PERSON', ch('p1_53', 1).t0 + .1], ['ANY PROVISION', ch('p1_53', 1).t0 + .8]].forEach(([s, at], i) => { const k = clamp((g - at) / .1); if (k <= 0) return; txt(c, s, 96, 330 + i * 150, '700 104px Oswald', VI.t, { id: 'an' + i }); c.fillStyle = VI.red; c.fillRect(96, 350 + i * 150, 560 * eo((g - at) / .4), 6); });
      if (g < L0('p1_53')) { txt(c, 'THIS BULLET TRAIN ≠', 96, 330, '700 84px Oswald', VI.t2, { id: 'bt1' }); txt(c, 'THIS LAW', 96, 430, '700 84px Oswald', VI.red, { id: 'bt2' }); } }],
    [L0('p1_54'), L0('p1_56'), (c, lt, d, g) => { const n = has('cst') ? 'cst' : 'ml_a'; evid(c, n, 96, 130, 1000, 640, lt + 2); OPN(c, 1, 1160, 160);
      txt(c, 'ONE MASTER KEY', 1160, 300, '700 72px Oswald', VI.t, { id: 'mk' }); txt(c, '“ONLY FOR THE NEW LIFT”', 1160, 380, 'italic 500 44px SerifIt', VI.t2, { id: 'mk2' });
      if (g > L0('p1_55')) { const k = clamp((g - L0('p1_55') - .6) / .1); c.globalAlpha = k; txt(c, 'THE NEXT WATCHMAN', 1160, 520, '700 60px Oswald', VI.red, { id: 'mk3' }); txt(c, 'GETS THE SAME KEY.', 1160, 590, '700 60px Oswald', VI.red, { id: 'mk4' }); c.globalAlpha = 1; } }],
    [L0('p1_56'), 999, (c, lt, d, g) => { const n = hasI('parl_old') ? 'parl_old' : 'lud_arr'; evid(c, n, 96, 120, 1728, 640, hasI('parl_old') ? lt : 30);
      const k = clamp((g - L0('p1_56') - .9) / .1); c.globalAlpha = k; txt(c, 'WHY DID NOBODY GET THE TIME TO FIX THIS?', 96, 860, '700 64px Oswald', VI.red, { id: 'why' }); c.globalAlpha = 1;
      if (g > ch('p1_56', 1).t0 + .3) { c.fillStyle = C.purple; c.fillRect(1500, 140, 324, 52); txt(c, 'PART 2 →', 1530, 178, '600 26px PlexMono', '#fff', { track: 3, id: 'p2' }); } }],
  ];
  runShots(c, gt, shots);
  if (gt < L0('p1_39') + 2.4) chapter(c, gt, 3, line('p1_39').chapter.title, L0('p1_39'));
  wipe(c, gt, window.SEC, null);
  subtitles(c, gt); bug(c);
}
export function drawSection(ctx, gt, sec) { ({ S1, S2, S3, S4 })[sec.id](ctx, gt); }
