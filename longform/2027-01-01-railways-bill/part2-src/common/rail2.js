// Part 2 sections for 2027-01-01-railways-bill: S5 dataviz, S6 kino-montage, S7 caption-news (shared layer unchanged: common.js).
import { W, H, C, clamp, lerp, eo, eio, back, hash, img, frame, cover, txt, wrap, reg, TL, line, L0, L1, CLIPS,
  subtitles, tag, footTag, srcTag, bug, chapter, wipe } from './common.js';
import { runShots, photo, bottomGrad, topGrad, still, print, claim, ledger, grid3, ch, YEL, INK, RED } from './kit.js';
import { K, ground, texture, shake, band, windowPic, ktag, block, digits, flashK, ring, stair } from './kino.js';
import { P as DP, applyCam, w2s, drawPaper, pencilStroke, leader, ringPath, handText, setType, dataDot, dashedCell, drawPencil } from './dvz.js';

export const TAG = {
  lud_arr: 'FILE · RAJDHANI EXPRESS ARRIVING, LUDHIANA · 2016 · SOHAN LAL SAINI, CC BY 3.0',
  ml_a: 'FILE · MUMBAI SUBURBAN LOCAL · 2014 · ANITA PALIWAL, CC BY 3.0',
  ml_b: 'FILE · MUMBAI SUBURBAN LOCAL · 2014 · ANITA PALIWAL, CC BY 3.0',
  dumdum: 'FILE · DUM DUM JUNCTION, KOLKATA · 2025 · PROJJALM, CC0',
  ddj: 'FILE · DUM DUM JUNCTION, KOLKATA · 2024 · PROJJALM, CC0',
  tvm: 'FILE · THIRUVANANTHAPURAM NORTH, KERALA · 2025 · 4-RAZOR 01, CC BY 4.0',
  gwalior: 'FILE · GWALIOR–SHEOPUR NARROW GAUGE, MP · 2018 · YANN FORGET, CC BY 3.0',
  ghum: 'FILE · GHUM STATION, DARJEELING · 2021 · INDRAJIT DAS, CC BY 3.0',
  aurangabad: 'FILE · AURANGABAD STATION, MAHARASHTRA · 2015 · MACIEK ROSZKOWSKI, CC BY 3.0',
  suryanagari: 'FILE · SURYANAGARI EXPRESS, BASNI, RAJASTHAN · 2022 · VIJAY SINGH CHOUDHARY, CC BY 3.0',
  cst: 'FILE · CSMT STATION, MUMBAI · 2014 · RAJENDRA B. AKLEKAR, CC BY 3.0',
  mag_st: 'FILE · SHANGHAI MAGLEV, CHINA · DR. TERRELL NEUAGE, CC BY 2.5',
  mag_348: 'FILE · SHANGHAI MAGLEV, CHINA · DR. TERRELL NEUAGE, CC BY 2.5',
  mag_run: 'FILE · SHANGHAI MAGLEV, CHINA · DR. TERRELL NEUAGE, CC BY 2.5',
  mag_hwy: 'FILE · SHANGHAI MAGLEV, CHINA · DR. TERRELL NEUAGE, CC BY 2.5',
  vaishnaw_rb: 'FILE · ASHWINI VAISHNAW AT RAIL BHAVAN, NEW DELHI · 2024 · MINISTRY OF RAILWAYS, GODL-INDIA',
  vaishnaw_cab: 'FILE · ASHWINI VAISHNAW BRIEFS THE MEDIA, NEW DELHI · 2023 · GODL-INDIA',
  vb_bhopal: 'FILE · VANDE BHARAT TRAINS, BHOPAL · JUNE 2023 · PMO, GODL-INDIA',
  vb_katra: 'FILE · VANDE BHARAT TO SRINAGAR, KATRA · 2025 · PMO, GODL-INDIA',
  chenab: 'FILE · CHENAB RAIL BRIDGE, J&K · 2025 · PMO, GODL-INDIA',
  parl: 'FILE · NEW PARLIAMENT BUILDING, NEW DELHI · 2023 · MINISTRY OF PARLIAMENTARY AFFAIRS, GODL-INDIA',
  parl_old: 'FILE · OLD PARLIAMENT HOUSE (NOW SAMVIDHAN SADAN) · 2010 · GODL-INDIA',
  parl_1926: 'ARCHIVE · PARLIAMENT HOUSE, NEW DELHI · 1926 · CC0',
  ws_2026: 'PHOTO · PARLIAMENT HOUSE, START OF THE WINTER SESSION · 21 DEC 2026 · PMO, GODL-INDIA',
  ls_chamber: 'FILE · LOK SABHA CHAMBER, NEW PARLIAMENT BUILDING · 2023 · GODL-INDIA',
  rs_chamber: 'FILE · RAJYA SABHA CHAMBER, NEW PARLIAMENT BUILDING · 2023 · GODL-INDIA',
  r61_cov: 'DOCUMENT · SELECT COMMITTEE REPORT, LOK SABHA SECRETARIAT · AUG 1961 · PUBLIC DOMAIN',
  r61_p5: 'DOCUMENT · SELECT COMMITTEE REPORT, P. V · 1961 · PUBLIC DOMAIN',
  r61_p6: 'DOCUMENT · SELECT COMMITTEE REPORT, P. VI · 1961 · PUBLIC DOMAIN',
};
const has = n => !!CLIPS[n];
const IMGS = new Set(await (await fetch('media/imgs.json')).json());
const hasI = n => IMGS.has(n);
const pick = (...ns) => ns.find(n => hasI(n) || has(n)) || ns[ns.length - 1];
const SHORT = n => (TAG[n] || '').replace(/ · [^·]*, (CC0|CC BY [0-9.]+|GODL-INDIA)$/, ' · $1');
const ft = (c, n, a = 1) => footTag(c, TAG[n] || '', a);
const OPN = (c, a = 1, x = 56, y = 92) => tag(c, 'OPINION', x, y, 'source', { alpha: a });
const THEIRS = c => tag(c, 'THEIR ARGUMENT', 56, 92, 'source');
function fc(c, name, lt, o = {}) {
  const im = frame(name, lt, { from: o.from || 0, speed: o.speed || 1 });
  const hd = im && im.naturalWidth >= 1900;
  cover(c, im, 0, 0, W, H, { zoom: hd ? 1 + (o.push ?? .03) * Math.min(lt, 6) / 6 : 1, fx: o.fx ?? .5, fy: o.fy ?? .5 });
}
function pic(c, name, lt, d, o = {}) { const im = photo(name); if (im && im.naturalWidth < 1700 && !o.force) return print(c, name, lt, d, { maxw: o.maxw || 1300, cy: o.cy || 440 }); still(c, name, lt, d, o); }
const show = (c, n, lt, d, o = {}) => { if (has(n)) fc(c, n, lt, o); else pic(c, n, lt, d, o); ft(c, n); };

// ===================== S5: Parliament has stopped reading its laws (dataviz) =====================
// One cream sheet in world space. Doc zone (left): the 1961 report. Chart zone (right): five Lok Sabhas. Unit zone (below chart).
const PT = 900 / 380;                                          // world px per PDF point on the p.5 / p.6 prints
const DOC = { cov: [80, 120, 560], p5: [720, 60, 900], p6: [1700, 100, 900] };   // x, y, w
const p5y = pt => DOC.p5[1] + (pt - 25) * PT, p5x = pt => DOC.p5[0] + (pt - 60) * PT;
const p6y = pt => DOC.p6[1] + (pt - 45) * PT, p6x = pt => DOC.p6[0] + (pt - 60) * PT;
const CH = { x0: 2960, base: 1010, k: 7.2 };                  // chart: y = base - v * k
const BARS = [['14th', 60, '2004–09'], ['15th', 71, '2009–14'], ['16th', 26, '2014–19', 28], ['17th', 16, '2019–24'], ['18th', 22, '2024– · so far']];
const bx = i => 3300 + i * 270;
let tip = null; let ZM = 1;   // pencil tip (world) of the stroke currently being drawn
function pstroke(g, pts, t, t0, dur, o = {}) { const k = clamp((t - t0) / dur); if (k <= 0) return; const p = pencilStroke(g, pts, { progress: k, ...o }); if (k < 1) tip = { p, red: (o.color || '') === DP.red }; }
function hand(g, s, x, y, t, t0, o = {}) { const dur = o.dur ?? Math.max(.5, s.length * .045); const k = clamp((t - t0) / dur); if (k <= 0) return; const r = handText(g, s, x, y, { progress: k, size: o.size || 44, color: o.color || DP.blue, weight: 600, zoom: o.zoom || ZM }); if (k < 1) tip = { p: r.tip, red: o.color === DP.red }; return r; }
function uline(g, x0, x1, y, t, t0, col = DP.red, w = 4) { pstroke(g, [[x0, y], [x1, y + 2]], t, t0, .45, { color: col, width: w, wobble: .5 }); }
function pinPrint(g, name, x, y, w, t, t0, o = {}) {           // a real picture as a print pinned to the sheet (natural colour)
  const k = eo((t - t0) / .3); if (k <= 0) return;
  const im = o.clip ? frame(name, t - t0 + (o.from || 0)) : photo(name); if (!im) return;
  const h = o.h || w * im.naturalHeight / im.naturalWidth;
  g.save(); g.globalAlpha *= k; g.translate(x, y + (1 - k) * 20); g.rotate(o.rot || 0);
  g.shadowColor = 'rgba(70,50,30,.35)'; g.shadowBlur = 24; g.shadowOffsetY = 8; g.fillStyle = '#fff'; g.fillRect(-10, -10, w + 20, h + 20); g.shadowColor = 'transparent';
  cover(g, im, 0, 0, w, h, { filter: o.gray ? 'grayscale(1) contrast(1.05)' : '' });
  g.restore(); return h;
}
const WS = []; // screen-space tags to draw after the camera pass
function cam5(t) {
  const K5 = [
    [L0('p2_03'), { x: 360, y: 520, zoom: 1.2 }],
    [L0('p2_03') + 3.2, { x: 420, y: 520, zoom: 1.12 }],
    [L0('p2_04') + .2, { x: 1195, y: 340, zoom: 1.75 }],
    [L0('p2_05') + .2, { x: 1195, y: 680, zoom: 1.45 }],
    [L0('p2_06') + .1, { x: 1195, y: 990, zoom: 1.75 }],
    [L0('p2_07') + .2, { x: 2150, y: 330, zoom: 1.7 }],
    [L0('p2_08') + .2, { x: 1195, y: 1250, zoom: 1.75 }],
    [L0('p2_09') + .2, { x: 1420, y: 900, zoom: .66 }],
    [L0('p2_10') + .3, { x: 2600, y: 800, zoom: .5 }],
    [L0('p2_11') + .2, { x: 3830, y: 700, zoom: 1.0 }],
    [L0('p2_14') - .2, { x: 3830, y: 700, zoom: 1.0 }],
    [L0('p2_14') + .4, { x: 3830, y: 1700, zoom: 1.0 }],
    [L0('p2_16') - .1, { x: 3830, y: 1700, zoom: 1.0 }],
    [L0('p2_16') + .5, { x: 1660, y: 760, zoom: .82 }],
    [L0('p2_18') - .2, { x: 1660, y: 760, zoom: .82 }],
    [L0('p2_18') + .5, { x: 3830, y: 700, zoom: 1.0 }],
    [L0('p2_22') - .1, { x: 3900, y: 700, zoom: 1.0 }],
    [L0('p2_23') + .2, { x: 2700, y: 820, zoom: .44 }],
  ];
  if (t <= K5[0][0]) return K5[0][1];
  for (let i = 0; i < K5.length - 1; i++) { const [a, A] = K5[i], [b, B] = K5[i + 1]; if (t < b) { const k = eio((t - a) / Math.max(.01, b - a)); return { x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), zoom: lerp(A.zoom, B.zoom, k) }; } }
  return K5[K5.length - 1][1];
}
function sheet(g, t) {   // everything in world space
  // --- doc zone ---
  const cov = pick('r61_cov'); pinPrint(g, cov, DOC.cov[0], DOC.cov[1], DOC.cov[2], t, L0('p2_03') - .1, { gray: true, rot: -.012 });
  pinPrint(g, 'r61_p5', DOC.p5[0], DOC.p5[1], DOC.p5[2], t, L0('p2_04') - .35, { gray: true });
  pinPrint(g, 'r61_p6', DOC.p6[0], DOC.p6[1], DOC.p6[2], t, L0('p2_07') - .35, { gray: true, rot: .01 });
  const ls = pick('parl_1926', 'parl'); pinPrint(g, ls, 80, 1000, 560, t, L0('p2_03') - .1, { rot: .015, h: 315 });
  hand(g, '1961', 160, 1420, t, L0('p2_03') + 1.0, { size: 90, color: DP.red, dur: .5 });
  // p2_04: moved by the Deputy Minister of Railways, adopted the same day
  uline(g, p5x(81), p5x(423), p5y(143), t, ch('p2_04', 0).t0 + .6); uline(g, p5x(81), p5x(377), p5y(169), t, ch('p2_04', 1).t0 + .2);
  if (t < L0('p2_07')) hand(g, 'the government', 1640, p5y(150), t, ch('p2_04', 0).t0 + 1.2, { size: 34, color: DP.red });
  if (t < L0('p2_07')) hand(g, 'itself asked', 1640, p5y(165), t, ch('p2_04', 0).t0 + 1.8, { size: 34, color: DP.red });
  // p2_05: 6 sittings, 9 memoranda, evidence
  const n5 = (y, x0, x1, at, note) => { uline(g, p5x(x0), p5x(x1), p5y(y), t, at); if (t < L0('p2_07')) hand(g, note, 1636, p5y(y) + 4, t, at + .4, { size: 31, color: DP.red }); };
  n5(195, 180, 298, L0('p2_05') + .3, '6 sittings');
  n5(311, 94, 205, ch('p2_05', 0).t0 + 1.6, '9 submissions');
  n5(367, 180, 265, ch('p2_05', 1).t0 + .3, 'evidence');
  // p2_06 clause by clause
  uline(g, p5x(230), p5x(360), p5y(417), t, L0('p2_06') + .5);
  hand(g, 'clause by clause', p5x(250), p5y(452), t, L0('p2_06') + 1.0, { size: 34, color: DP.red });
  // p2_07 compensation change on p.6
  [[118, 79, 419], [131, 79, 419], [143, 79, 421], [156, 79, 419], [169, 79, 369]].forEach(([y, a, b], i) => uline(g, p6x(a), p6x(b), p6y(y + 10), t, L0('p2_07') + .6 + i * .35, DP.red, 3.5));
  hand(g, 'changed it — for the claimant', p6x(100), p6y(215), t, ch('p2_07', 1).t0 + .2, { size: 36 });
  // p2_08 Hindi phrase
  pstroke(g, ringPath(p5x(300), p5y(521), 150, 7, 1.1), t, L0('p2_08') + .6, .5, { color: DP.blue, width: 3 });
  hand(g, '“redundant” — they read every word', p5x(110), p5y(560), t, ch('p2_08', 1).t0 + .1, { size: 34 });
  // p2_09 dated strip + trains kept running
  const S9 = L0('p2_09'); const TY = 1480;
  pstroke(g, [[720, TY], [2600, TY]], t, S9 + .1, .6, { color: DP.ink, width: 2.5 });
  [['2 MAY', 'introduced', 720], ['5 MAY', 'sent to committee', 1000], ['11–13 JUL', 'clause by clause', 1800], ['7 AUG 1961', 'report', 2420]].forEach(([d, s, x], i) => {
    const at = S9 + .3 + i * .35; if (t < at) return; dataDot(g, x, TY, 12, i === 3 ? DP.red : DP.blue, { fresh: t - at });
    setType(g, d, x - 30, TY + 60, { size: 30, color: DP.ink, weight: 600 }); hand(g, s, x - 30, TY + 110, t, at + .1, { size: 34 });
  });
  pstroke(g, [[1000, TY - 40], [1400, TY - 90], [2420, TY - 40]], t, ch('p2_09', 0).t1 - .5, .5, { color: DP.red, width: 3 });
  hand(g, '≈ 3 months', 1500, TY - 110, t, ch('p2_09', 0).t1 - .1, { size: 56, color: DP.red });
  if (t > ch('p2_09', 1).t0 - .2) pinPrint(g, 'ghum', 1700, 760, 900, t, ch('p2_09', 1).t0 - .2, { clip: true, h: 506, from: 2, rot: -.01 });
  // p2_16-17: the 2026 bill has no report: an empty dashed cell beside the 1961 page
  if (t > L0('p2_16')) { const kk = clamp((t - L0('p2_16') - .3) / .3); g.fillStyle = `rgba(246,243,236,${kk})`; g.fillRect(1690, 750, 920, 526); dashedCell(g, 1700, 760, 2600, 1266, { progress: clamp((t - L0('p2_16') - .4) / .8) });
    hand(g, 'committee report, 1961 ↑', 760, 1350, t, L0('p2_16') + .8, { size: 40 });
    hand(g, '2026: no report', 1880, 1040, t, L0('p2_17') + .2, { size: 64, color: DP.red }); }
  // --- chart zone ---
  const C0 = L0('p2_10');
  if (t > C0) {
    const ax = clamp((t - C0 - .6) / .8);
    pstroke(g, [[CH.x0, CH.base], [4720, CH.base]], t, C0 + .4, .6, { color: DP.ink, width: 2.5 });
    if (t > L0('p2_11')) { pstroke(g, [[3180, CH.base], [3180, CH.base - 100 * CH.k]], t, L0('p2_11'), .6, { color: DP.ink, width: 2 });
      [0, 25, 50, 75, 100].forEach(v => setType(g, v + '%', 3165, CH.base - v * CH.k + 8, { size: 24, color: DP.inkSoft, align: 'right', progress: clamp((t - L0('p2_11') - .2) / .4) }));
      setType(g, 'SHARE OF BILLS SENT TO PARLIAMENTARY COMMITTEES, BY LOK SABHA', 3180, 290, { size: 28, color: DP.ink, weight: 600, progress: clamp((t - L0('p2_11')) / .6) }); }
    if (t > L0('p2_11')) { pinPrint(g, pick('ls_chamber', 'parl'), 3770, 420, 440, t, L0('p2_11') + .8, { rot: .012, h: 214 });
      if (t > L0('p2_11') + 1.1) setType(g, 'LOK SABHA CHAMBER · 2023 · GODL-INDIA', 3770, 668, { size: 16, color: DP.inkSoft }); }
    // the 1961 mark (the report becomes the first mark)
    dataDot(g, 3040, CH.base - 100 * CH.k, 22, DP.red, { fresh: t - C0 - .5 });
    if (t > C0 + .5) { dashedCell(g, 3110, CH.base - 100 * CH.k - 60, 3111, CH.base, { color: DP.inkSoft, progress: clamp((t - C0 - .5) / .6) });
      setType(g, 'ONE BILL', 3040, CH.base + 44, { size: 24, color: DP.ink, weight: 600, align: 'center' }); setType(g, '1961', 3040, CH.base + 80, { size: 20, color: DP.inkSoft, align: 'center' });
      hand(g, 'sent to', 2990, CH.base - 100 * CH.k + 70, t, C0 + .7, { size: 30, color: DP.red }); hand(g, 'committee', 2990, CH.base - 100 * CH.k + 104, t, C0 + 1.1, { size: 30, color: DP.red }); }
    const landing = [ch('p2_11', 1).t0 + .2, ch('p2_11', 1).t0 + 1.2, L0('p2_12') + .3, ch('p2_12', 0).t1 + .3, L0('p2_13') + .6];
    BARS.forEach(([n, v, yrs, v2], i) => {
      const at = landing[i]; if (t < at) return; const k = eo((t - at) / .5), x = bx(i), top = CH.base - v * CH.k * k;
      const col = i === 3 ? DP.red : i === 4 ? 'rgba(47,93,138,.35)' : DP.blue;
      g.fillStyle = col; g.fillRect(x - 70, top, 140, CH.base - top);
      if (v2) { g.fillStyle = 'rgba(47,93,138,.35)'; g.fillRect(x - 70, CH.base - v2 * CH.k * k, 140, (v2 - v) * CH.k * k); }
      if (i === 4) dashedCell(g, x - 70, CH.base - v * CH.k, x + 70, CH.base, { progress: k, color: DP.blue });
      setType(g, n, x, CH.base + 44, { size: 30, color: DP.ink, weight: 600, align: 'center' });
      setType(g, yrs, x, CH.base + 80, { size: 20, color: DP.inkSoft, align: 'center' });
      if (k > .9) hand(g, v2 ? `${v}–${v2}%` : `${v}%`, x, CH.base - (v2 || v) * CH.k - 24, t, at + .45, { size: 52, color: i === 3 ? DP.red : DP.ink, zoom: ZM });
    });
    if (t > L0('p2_13') + 1.2) hand(g, 'to Monsoon 2026', bx(4) - 60, CH.base - 22 * CH.k - 80, t, L0('p2_13') + 1.2, { size: 30 });
    // p2_19 FCRA ring + note on the 18th bar
    if (t > L0('p2_19')) { if (t < L0('p2_22')) pstroke(g, ringPath(bx(4), CH.base - 22 * CH.k - 40, 120, 5, 1.12), t, ch('p2_19', 1).t0, .6, { color: DP.blue, width: 3 });
      hand(g, 'FCRA amendment → joint committee, Aug 2026', 4240, 365, t, ch('p2_19', 1).t0 + .5, { size: 29 }); leader(g, [4480, 380], [bx(4) - 60, CH.base - 22 * CH.k - 120], { progress: clamp((t - ch('p2_19', 1).t0 - .9) / .4), color: DP.blue }); }
    if (t > L0('p2_20') + .4) hand(g, 'who decides?', 4240, 440, t, ch('p2_20', 1).t0, { size: 46, color: DP.red });
    if (t > L0('p2_21')) hand(g, '→ the government of the day', 4240, 492, t, L0('p2_21') + .8, { size: 34, color: DP.red });
    // p2_22 the 2026 railways bill: a red X, 0 committees
    if (t > L0('p2_22')) { const x = 4640, y = CH.base - 20; const a = L0('p2_22') + .3;
      pstroke(g, [[x - 34, y - 34], [x + 34, y + 34]], t, a, .2, { color: DP.red, width: 6 }); pstroke(g, [[x + 34, y - 34], [x - 34, y + 34]], t, a + .2, .2, { color: DP.red, width: 6 });
      hand(g, 'Railways Bill 2026:', 4420, CH.base - 170, t, a + .5, { size: 36, color: DP.red }); hand(g, 'no committee', 4440, CH.base - 128, t, a + 1.1, { size: 36, color: DP.red }); }
    // unit zone: 34 of 64 bills passed in the session introduced; 9 with only the minister speaking
    const U0 = L0('p2_14');
    if (t > U0) { setType(g, 'BILLS OF THE 18TH LOK SABHA (TO AUG 2026)', 3000, 1290, { size: 26, color: DP.ink, weight: 600, progress: clamp((t - U0 - .3) / .5) });
      for (let i = 0; i < 64; i++) { const at = U0 + .5 + i * .03; if (t < at) continue; const cx = 3010 + (i % 16) * 62, cy = 1350 + Math.floor(i / 16) * 62; const f = i < 34 && t > ch('p2_14', 0).t0 + 2.4 + i * .02;
        g.fillStyle = f ? DP.red : 'rgba(43,39,35,.12)'; g.fillRect(cx, cy, 50, 50); g.strokeStyle = DP.ink; g.lineWidth = 1.2; g.strokeRect(cx, cy, 50, 50); }
      if (t > ch('p2_14', 0).t0 + 3.2) { hand(g, '34 of 64: passed in the same session', 3010, 1640, t, ch('p2_14', 0).t0 + 3.2, { size: 40, color: DP.red }); }
    }
    const N0 = L0('p2_15');
    if (t > N0) { setType(g, 'MONSOON SESSION 2026 · LOK SABHA', 4080, 1290, { size: 24, color: DP.ink, weight: 600, align: 'left', progress: clamp((t - N0) / .5) });
      for (let i = 0; i < 9; i++) { const at = ch('p2_15', 0).t0 + 1.0 + i * .12; dataDot(g, 4110 + (i % 3) * 90, 1380 + Math.floor(i / 3) * 90, 28, DP.red, { fresh: t - at }); }
      hand(g, '9 bills: only', 4400, 1440, t, ch('p2_15', 1).t0 - .2, { size: 40, color: DP.red }); hand(g, 'the minister spoke', 4400, 1490, t, ch('p2_15', 1).t0 + .4, { size: 40, color: DP.red }); }
  }
}
function S5(c, gt) {
  tip = null;
  const paperFrom = L0('p2_03');
  if (gt < paperFrom) {   // real photos before the sheet arrives
    if (gt < L0('p2_02')) { show(c, pick('ls_chamber', 'parl'), gt, L0('p2_02'), { force: true }); }
    else { show(c, pick('parl_1926', 'parl_old'), gt - L0('p2_02'), paperFrom - L0('p2_02'), { force: true, dz: .03 }); }
    bottomGrad(c); topGrad(c);
  } else {
    const cm = cam5(gt); ZM = cm.zoom; drawPaper(c, cm); applyCam(c, cm); sheet(c, gt);
    c.setTransform(1, 0, 0, 1, 0, 0);
    // the Lok Sabha photo lands on the sheet as a pinned print (photo → print, no dissolve)
    const k = eo((gt - paperFrom) / .5);
    if (k < 1) { const a = w2s(cm, 80, 1000), b = w2s(cm, 640, 1315); const im = photo(pick('parl_1926', 'parl'));
      cover(c, im, lerp(0, a[0], k), lerp(0, a[1], k), lerp(W, b[0] - a[0], k), lerp(H, b[1] - a[1], k)); }
    if (tip) drawPencil(c, { tip: w2s(cm, tip.p[0], tip.p[1]), s: cm.zoom * .8, lift: 0, flip: tip.red ? 1 : 0 });
    // screen tags for what is on the sheet
    const src = gt < L0('p2_10') ? TAG.r61_cov : gt < L0('p2_14') ? 'PRS: 14TH-15TH LS (2019 ARTICLE) · 16TH 26-28% · 17TH 16% · 18TH 22% (MONSOON 2026)'
      : gt < L0('p2_15') ? 'PTI VIA BUSINESS STANDARD / THEPRINT · 22 AUG 2026' : gt < L0('p2_16') ? 'PRS · MONSOON SESSION 2026 VITAL STATS' : gt < L0('p2_18') ? TAG.r61_p5 : gt < L0('p2_22') ? 'PRS · MONSOON SESSION 2026' : 'PRS BILL TRACK · PASSED 28-29 DEC 2026';
    if (gt < L0('p2_10') || (gt >= L0('p2_16') && gt < L0('p2_18'))) footTag(c, src); else srcTag(c, src, 1, 52);
    if (gt >= L0('p2_16') && gt < L0('p2_18') || gt >= L0('p2_20') && gt < L0('p2_22') || gt >= L0('p2_23')) OPN(c, 1, 56, 92);
  }
  if (gt < L0('p2_01') + 2.4) chapter(c, gt, 4, line('p2_01').chapter.title, L0('p2_01'));
  wipe(c, gt, window.SEC, cx => { cx.fillStyle = K.red; cx.fillRect(700, 470, 520, 140); txt(cx, '3 MONTHS', 740, 575, '700 96px Oswald', K.paper, { pass: true }); });
  subtitles(c, gt); bug(c);
}

// ===================== S6: the case against us (kino-montage) =====================
function winClip(c, t, t0, name, x, y, w, h, { skew = 0, from = 1, fromT = 0, speed = 1, tagIt = true } = {}) {   // a window of moving film, natural colour
  const k = eo((t - t0) / .15); if (k <= 0) return;
  c.save(); c.translate(from * (1 - k) * 2100, 0);
  c.beginPath(); c.moveTo(x + skew, y); c.lineTo(x + w + skew, y); c.lineTo(x + w - skew, y + h); c.lineTo(x - skew, y + h); c.closePath();
  c.save(); c.clip(); cover(c, frame(name, (t - t0) * speed + fromT), x - Math.abs(skew), y, w + 2 * Math.abs(skew), h); c.restore();
  c.lineWidth = 8; c.strokeStyle = K.ink; c.stroke(); c.restore();
  if (tagIt && k > .5) ktag(c, SHORT(name), x - skew + 4, y + h + 14);
}
const WP = (c, t, t0, n, x, y, w, h, o = {}) => { if (has(n)) winClip(c, t, t0, n, x, y, w, h, o); else windowPic(c, t, t0, n, x, y, w, h, { ...o, tag: SHORT(n) }); };
function doc6(c, t, t0, rows, hiRow, title) {   // typeset transcription on paper, one sentence marked red (multiply)
  const k = eo((t - t0) / .16); c.save(); c.translate((1 - k) * 2000, 0); c.translate(160, 250); c.rotate(-.025);
  c.shadowColor = 'rgba(20,18,16,.4)'; c.shadowBlur = 30; c.fillStyle = '#F4EFE2'; c.fillRect(0, 0, 1100, 150 + rows.length * 70); c.shadowBlur = 0;
  txt(c, title, 36, 56, '600 18px PlexMono', '#6b6656', { pass: true, track: 2 });
  rows.forEach((r, i) => { const y = 130 + i * 70;
    if (i >= hiRow) { c.font = '500 46px Newsreader'; const w = c.measureText(r).width; const kk = clamp((t - t0 - .5 - (i - hiRow) * .4) / .4); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(213,43,30,.55)'; c.fillRect(30, y - 40, (w + 12) * kk, 54); c.restore(); }
    txt(c, r, 36, y, '500 46px Newsreader', '#1a1a1a', { id: 'd6' + i }); });
  c.restore();
}
function S6(c, gt) {
  const shots = [
    [0, L0('p2_26'), (c, lt, d, g) => { ground(c, 'ink'); WP(c, g, 0, 'mag_st', 240, 150, 1440, 810, { from: 1, fromT: 2 });
      if (g > L0('p2_25')) band(c, g, L0('p2_25') + .2, 960, 560, 2400, 170, K.red, { text: 'THEIR BEST CASE', size: 96, tcol: K.paper }); }],
    [L0('p2_26'), L0('p2_27'), (c, lt, d, g) => { ground(c, 'paper'); shake(c, g, L0('p2_26') + .3, 10);
      WP(c, g, L0('p2_26'), pick('vb_katra', 'vb_bhopal'), 980, 140, 840, 620, { skew: 60, from: 1 });
      digits(c, g, L0('p2_26') + .3, '508', 96, 460, { size: 330, col: K.red }); block(c, g, L0('p2_26') + .9, 'KM · MUMBAI–AHMEDABAD', 100, 560, { size: 52, col: K.ink });
      block(c, g, ch('p2_26', 1).t0 + .1, '350 KM/H', 100, 720, { size: 120, col: K.red, from: 1 }); ktag(c, 'BW BUSINESSWORLD · 30 DEC 2026', 100, 820); }],
    [L0('p2_27'), L0('p2_28'), (c, lt, d, g) => { ground(c, 'ink'); doc6(c, g, L0('p2_27'), ['“The first high speed railway', 'corridor is getting ready to be', 'commercially operated.”'], 0, 'TRANSCRIPTION · THE BILL, AS INTRODUCED · STATEMENT OF OBJECTS AND REASONS');
      WP(c, g, L0('p2_27') + .4, 'mag_348', 1360, 560, 480, 270, { from: 1, fromT: 0, tagIt: false }); ktag(c, 'BILL AS INTRODUCED · PRS', 160, 940); }],
    [L0('p2_28'), L0('p2_29'), (c, lt, d, g) => { ground(c, 'paper'); shake(c, g, L0('p2_28') + .4, 8);
      WP(c, g, L0('p2_28'), pick('suryanagari', 'gwalior'), 900, 90, 940, 420, { skew: 50, from: 1 });
      WP(c, g, L0('p2_28') + .3, 'ddj', 860, 540, 940, 380, { skew: 50, from: -1, fromT: 4 });
      digits(c, g, L0('p2_28') + .4, '7', 110, 440, { size: 360, col: K.red }); block(c, g, L0('p2_28') + .8, 'MORE HIGH-SPEED CORRIDORS', 110, 540, { size: 46 });
      block(c, g, ch('p2_28', 1).t0, '≈ 4,000 KM', 110, 720, { size: 110, col: K.red, from: 1 }); ktag(c, 'MINISTER, VIA NEWSBYTES · BW · 30 DEC 2026', 110, 820); }],
    [L0('p2_29'), L0('p2_30'), (c, lt, d, g) => { ground(c, 'red'); WP(c, g, L0('p2_29'), 'mag_run', 180, 120, 1440, 810, { from: -1, fromT: 0 });
      block(c, g, L0('p2_29') + .1, 'MAGLEV', 1120, 300, { size: 120, col: K.ink, from: 1 }); block(c, g, L0('p2_29') + .35, 'HYPERLOOP', 1120, 470, { size: 120, col: K.paper, tcol: K.ink, from: 1 }); ktag(c, 'NAMED IN THE BILL’S STATEMENT OF REASONS · PRS', 1120, 530); }],
    [L0('p2_30'), L0('p2_31'), (c, lt, d, g) => { ground(c, 'ink'); WP(c, g, L0('p2_30'), 'dumdum', 860, 150, 960, 620, { skew: 70, from: 1, fromT: 6 });
      digits(c, g, L0('p2_30') + .2, '1989', 100, 520, { size: 300, col: K.paper }); block(c, g, L0('p2_30') + .8, 'NOT BUILT FOR 350 KM/H', 100, 660, { size: 60, col: K.red }); }],
    [L0('p2_31'), L0('p2_32'), (c, lt, d, g) => { ground(c, 'paper'); WP(c, g, L0('p2_31'), pick('vaishnaw_cab', 'vaishnaw_rb'), 980, 130, 840, 640, { skew: 0, from: 1, fy: .35 });
      block(c, g, L0('p2_31') - .02, 'A GOVERNMENT COMPANY', 100, 300, { size: 64, col: K.ink });
      ['CENTRE', 'MAHARASHTRA', 'GUJARAT'].forEach((s, i) => block(c, g, ch('p2_31', 1).t0 + i * .35, s, 100 + i * 20, 450 + i * 130, { size: 84, col: K.red, from: -1 }));
      ktag(c, 'MINISTER IN PARLIAMENT · PTI · DD NEWS · ANGEL ONE', 100, 860); }],
    [L0('p2_32'), L0('p2_33'), (c, lt, d, g) => { ground(c, 'ink'); WP(c, g, L0('p2_32'), pick('ls_chamber', 'parl'), 320, 170, 1000, 600, { from: -1 });
      band(c, g, L0('p2_32') + .5, 1300, 720, 1500, 160, K.red, { text: 'MONTHS OF WAITING', size: 80, from: 1 }); THEIRS(c); }],
    [L0('p2_33'), L0('p2_34'), (c, lt, d, g) => { ground(c, 'paper'); WP(c, g, L0('p2_33'), pick('rs_chamber', 'parl_old'), 820, 120, 1000, 600, { skew: 50, from: 1 });
      band(c, g, L0('p2_33') + .3, 980, 600, 2400, 150, K.ink, { text: 'EVERY RULE LAID BEFORE PARLIAMENT', size: 64 }); ktag(c, 'BILL MEMORANDUM ON DELEGATED LEGISLATION · PTI', 100, 990 - 60); }],
    [L0('p2_34'), L0('p2_35'), (c, lt, d, g) => { ground(c, 'ink'); WP(c, g, L0('p2_34'), pick('parl', 'parl_old'), 900, 120, 920, 620, { skew: -50, from: 1 });
      digits(c, g, L0('p2_34') + .5, '≈5', 100, 480, { size: 320, col: K.red }); block(c, g, L0('p2_34') + 1.0, 'HOURS OF DEBATE · LOK SABHA', 100, 580, { size: 50, col: K.paper, tcol: K.ink });
      THEIRS(c); block(c, g, ch('p2_34', 1).t0, 'MAJORITY: YES', 100, 740, { size: 96, col: K.red, from: 1 }); ktag(c, 'PTI VIA VARTHABHARATI · BW · 30 DEC 2026', 100, 830); }],
    [L0('p2_35'), L0('p2_36'), (c, lt, d, g) => { ground(c, 'red'); WP(c, g, L0('p2_35'), 'mag_hwy', 240, 60, 1440, 810, { from: 1, fromT: 2 });
      THEIRS(c); band(c, g, L0('p2_35') + .9, 960, 720, 2600, 150, K.ink, { text: 'DON’T SEND A BULLET TRAIN TO A COMMITTEE', size: 62 }); }],
    [L0('p2_36'), L0('p2_38'), (c, lt, d, g) => { ground(c, 'paper'); WP(c, g, L0('p2_36'), 'tvm', 1020, 120, 800, 560, { skew: 40, from: 1, fromT: 3 }); OPN(c, 1, 56, 92);
      txt(c, 'WHAT I CONCEDE', 100, 240, '700 44px Oswald', K.ink, { track: 4, id: 'wc' });
      block(c, g, ch('p2_36', 0).t1 - .3, 'THE OLD ACT DOESN’T FIT  ✓', 100, 400, { size: 64, col: K.ink });
      block(c, g, ch('p2_36', 1).t0 + .3, 'A NEW FRAMEWORK WAS NEEDED  ✓', 100, 540, { size: 64, col: K.ink, from: 1 });
      block(c, g, L0('p2_37') + .5, 'TECHNOLOGY, NOT A SALE?  MAYBE ✓', 100, 680, { size: 64, col: K.red }); }],
    [L0('p2_38'), L0('p2_39'), (c, lt, d, g) => { ground(c, 'ink'); OPN(c, 1, 56, 92);
      WP(c, g, L0('p2_38') + .2, pick('rs_chamber', 'parl_old'), 100, 200, 780, 500, { from: -1 }); WP(c, g, ch('p2_38', 1).t0, pick('ls_chamber', 'parl'), 1040, 200, 780, 500, { from: 1 });
      block(c, g, L0('p2_38') + .8, 'ON THE TABLE', 100, 820, { size: 80, col: K.paper, tcol: K.ink }); if (g > ch('p2_38', 1).t0) { digits(c, g, ch('p2_38', 1).t0 + .2, '≠', 900, 560, { size: 220, col: K.red }); block(c, g, ch('p2_38', 1).t0 + .5, 'DEBATED', 1040, 820, { size: 80, col: K.red, from: 1 }); } }],
    [L0('p2_39'), L0('p2_40'), (c, lt, d, g) => { ground(c, 'paper'); OPN(c, 1, 56, 92); WP(c, g, L0('p2_39'), 'ml_a', 1000, 140, 820, 600, { skew: 60, from: 1, fromT: 6 });
      block(c, g, ch('p2_39', 0).t1 - .2, 'NOT A YEAR.', 100, 400, { size: 110, col: K.ink }); block(c, g, ch('p2_39', 1).t0, 'ONE LIST.', 100, 580, { size: 150, col: K.red, from: 1 });
      if (g > ch('p2_39', 1).t0 - .3) txt(c, 'THE SECTIONS NOBODY CAN SWITCH OFF', 110, 680, '700 44px Oswald', K.ink, { track: 3, id: 'sn' }); }],
    [L0('p2_40'), L0('p2_41'), (c, lt, d, g) => { ground(c, 'ink'); OPN(c, 1, 56, 92);
      stair(c, g, [{ at: L0('p2_40') + .3, year: '1961', label: '≈ 3 MONTHS IN COMMITTEE' }, { at: ch('p2_40', 0).t1 - .3, year: '2026', label: '< 2 DAYS · NO COMMITTEE' }, { at: ch('p2_40', 1).t0 + .2, year: 'ASK', label: '3 WEEKS' }]); }],
    [L0('p2_41'), L0('p2_42'), (c, lt, d, g) => { ground(c, 'red'); WP(c, g, L0('p2_41'), 'mag_hwy', 360, 130, 1200, 676, { from: 1, fromT: 12, speed: 1.0 });
      block(c, g, L0('p2_41') + .05, 'NO DELAY.', 160, 980 - 120, { size: 64, col: K.ink }); }],
    [L0('p2_42'), 999, (c, lt, d, g) => { ground(c, 'paper'); OPN(c, 1, 56, 92); WP(c, g, L0('p2_42'), pick('parl', 'parl_old'), 940, 140, 880, 580, { skew: -40, from: 1 });
      band(c, g, L0('p2_42') + .2, 700, 330, 1700, 140, K.ink, { text: 'WHAT WOULD CHANGE MY MIND', size: 56 });
      block(c, g, ch('p2_42', 1).t0, 'PROTECTIONS IN THE RULES', 100, 600, { size: 60, col: K.red }); block(c, g, ch('p2_42', 1).t0 + .8, '+ A DEBATE IN PARLIAMENT', 100, 730, { size: 60, col: K.ink, from: 1 });
      if (g > ch('p2_42', 1).t1 - .3) block(c, g, ch('p2_42', 1).t1 - .3, '→ I WAS TOO WORRIED', 100, 860, { size: 60, col: K.red }); }],
  ];
  c.save(); runShots(c, gt, shots); c.restore(); texture(c);
  [L0('p2_26'), L0('p2_28'), L0('p2_30'), L0('p2_32'), L0('p2_34'), L0('p2_36'), L0('p2_38'), L0('p2_40'), L0('p2_42')].forEach(a => flashK(c, gt, a, .5));
  if (gt < L0('p2_24') + 2.4) chapter(c, gt, 5, line('p2_24').chapter.title, L0('p2_24'));
  wipe(c, gt, window.SEC, gt < window.SEC.t0 + 1 ? (cx => { cx.fillStyle = K.red; cx.fillRect(700, 470, 520, 140); txt(cx, '3 MONTHS', 740, 575, '700 96px Oswald', K.paper, { pass: true }); })
    : (cx => { cx.fillStyle = YEL; cx.fillRect(760, 470, 400, 140); txt(cx, '2C', 880, 575, '700 96px Oswald', INK, { pass: true }); }));
  subtitles(c, gt); bug(c);
}

// ===================== S7: fence the cheque + verdict (caption-news) =====================
function grid3b(ctx, t, t0, items) {   // caption-news lit grid: all panels rise together (staggered 0.1 s), each lights on its word
  ctx.fillStyle = '#0d0c10'; ctx.fillRect(0, 0, W, H);
  items.forEach((it, i) => {
    const x = 96 + i * 588, y = 140, w = 560, h = 620, k = eo((t - t0 - i * .1) / .3);
    if (k <= 0) return;
    ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - k) * 60);
    const lit = t >= it.at;
    cover(ctx, frame(it.pic, t - t0 + (it.from ?? 1)), x, y, w, h, { filter: lit ? '' : 'brightness(.45) saturate(.6)' });
    ctx.strokeStyle = lit ? YEL : 'rgba(255,255,255,.3)'; ctx.lineWidth = lit ? 8 : 2; ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = lit ? YEL : '#333'; ctx.fillRect(x, y + h + 18, w, 92);
    txt(ctx, lit ? it.label : String(i + 1), x + 24, y + h + 84, '700 52px Oswald', lit ? INK : '#aaa', { id: 'grid' + i, pass: !lit });
    if (lit) txt(ctx, it.mark, x + w - 24, y + h + 86, '700 64px Oswald', INK, { align: 'right', pass: true });
    ctx.restore();
  });
}
function S7(c, gt) {
  const shots = [
    [0, L0('p2_45'), (c, lt) => { fc(c, 'lud_arr', lt + 6.5); ft(c, 'lud_arr'); }],
    [L0('p2_45'), L0('p2_46'), (c, lt, d) => show(c, pick('parl', 'parl_old'), lt, d)],
    [L0('p2_46'), L0('p2_47'), (c, lt) => { fc(c, 'gwalior', lt + 20); ft(c, 'gwalior'); }],
    [L0('p2_47'), L0('p2_49'), (c, lt, d, g) => { grid3b(c, g, L0('p2_47') - .15, [
      { at: L0('p2_47') + 1.0, label: 'RULES → COMMITTEE', pic: 'tvm', kind: 'clip', from: 5, mark: '1' },
      { at: L0('p2_48') + .3, label: 'A LIST IN 2C', pic: pick('aurangabad', 'ml_a'), kind: 'clip', from: 20, mark: '2' },
      { at: L0('p2_50') + .2, label: 'SAY WHAT’S OFF', pic: 'ml_b', kind: 'clip', from: 4, mark: '3' }]); }],
    [L0('p2_49'), L0('p2_50'), (c, lt) => { fc(c, 'ml_a', lt + 20); ft(c, 'ml_a'); }],
    [L0('p2_50'), L0('p2_51'), (c, lt, d, g) => { grid3b(c, g, -9, [
      { at: -9, label: 'RULES → COMMITTEE', pic: 'tvm', kind: 'clip', from: 5, mark: '1' },
      { at: -9, label: 'A LIST IN 2C', pic: pick('aurangabad', 'ml_a'), kind: 'clip', from: 20, mark: '2' },
      { at: L0('p2_50') + .3, label: 'SAY WHAT’S OFF', pic: 'ml_b', kind: 'clip', from: 4, mark: '3' }]); }],
    [L0('p2_51'), L0('p2_52'), (c, lt, d) => show(c, pick('ls_chamber', 'parl_old'), lt, d)],
    [L0('p2_52'), L0('p2_53'), (c, lt) => { const n = 'ml_b'; fc(c, n, lt + 24); ft(c, n); }],
    [L0('p2_53'), L0('p2_55'), (c, lt) => { fc(c, 'ddj', lt + 2); ft(c, 'ddj'); }],
    [L0('p2_55'), L0('p2_56'), (c, lt) => { fc(c, 'lud_arr', lt + 5.2); ft(c, 'lud_arr'); }],
    [L0('p2_56'), 999, (c, lt) => { const n = pick('aurangabad', 'lud_arr'); fc(c, n, lt + 30); ft(c, n); }],
  ];
  runShots(c, gt, shots);
  const card = gt >= L0('p2_47') && gt < L0('p2_49') || gt >= L0('p2_50') && gt < L0('p2_51');
  if (!card) { bottomGrad(c); topGrad(c); }
  const hold = (a, b) => L0(b) - a;
  claim(c, gt, L0('p2_44') + .5, ['IS IT TOO LATE?', '{NO.}'], { hold: hold(L0('p2_44') + .5, 'p2_45') });
  claim(c, gt, L0('p2_45') + .05, ['SIGNED:', '{NOW AN ACT}'], { size: 96, hold: hold(L0('p2_45') + .05, 'p2_46') });
  if (gt >= L0('p2_45') && gt < L0('p2_46')) srcTag(c, 'THE TRIBUNE · SHAFAQNA · 1 JAN 2027');
  claim(c, gt, L0('p2_46') + .3, ['NOTIFIED RAILWAYS SO FAR:', '{NONE REPORTED}'], { size: 76, hold: hold(L0('p2_46') + .3, 'p2_47') });
  if (gt >= L0('p2_46') && gt < L0('p2_47')) srcTag(c, 'AS OF 2 JAN 2027 · BILL CL. 1(2), 3 · PRS');
  if (gt >= L0('p2_46')) OPN(c, gt < L0('p2_47') ? 0 : 1);
  if (gt >= L0('p2_49') && gt < L0('p2_50')) { claim(c, gt, L0('p2_49') + .02, ['NO OFF-SWITCH:', '{COMPENSATION}'], { size: 76, hold: ch('p2_49', 0).t1 + .3 - L0('p2_49') });
    claim(c, gt, ch('p2_49', 0).t1 + .35, ['+', '{INQUIRIES}'], { size: 76, hold: 9 }); }
  claim(c, gt, L0('p2_51') + .3, ['OPPOSITION:', '{TABLE IT}', '— DON’T WALK OUT'], { size: 76, hold: hold(L0('p2_51') + .3, 'p2_52') });
  claim(c, gt, L0('p2_52') + .3, ['SLOWS NO TRAIN.', '{PROTECTS} THE PASSENGER.'], { size: 76, hold: hold(L0('p2_52') + .3, 'p2_53') });
  claim(c, gt, L0('p2_53') + .3, ['STONE-THROWERS:', '{FINE.}'], { size: 96, hold: hold(L0('p2_53') + .3, 'p2_54') });
  claim(c, gt, L0('p2_54') + .3, ['NO FENCE.', '< 2 DAYS.', '{NO COMMITTEE.}'], { size: 84, hold: hold(L0('p2_54') + .3, 'p2_55') });
  claim(c, gt, L0('p2_55') + .05, ['FINE THE STONE-THROWERS.', '{FENCE THE BLANK CHEQUE.}'], { size: 70, hold: L0('p2_56') + 1.4 - L0('p2_55') - .05 });
  claim(c, gt, L0('p2_56') + 1.5, ['2 DAYS, NO COMMITTEE:', '{OK?}'], { size: 84, hold: hold(L0('p2_56') + 1.5, 'p2_57') });
  claim(c, gt, L0('p2_57') + .2, ['WHERE’S YOUR LINE?', '{COMMENTS}'], { size: 84, hold: 9 });
  if (gt < L0('p2_44') + 2.4) chapter(c, gt, 6, line('p2_44').chapter.title, L0('p2_44'));
  wipe(c, gt, window.SEC, cx => { cx.fillStyle = YEL; cx.fillRect(760, 470, 400, 140); txt(cx, '2C', 880, 575, '700 96px Oswald', INK, { pass: true }); });
  subtitles(c, gt); bug(c);
}
export function drawSection(ctx, gt, sec) { ({ S5, S6, S7 })[sec.id](ctx, gt); }
