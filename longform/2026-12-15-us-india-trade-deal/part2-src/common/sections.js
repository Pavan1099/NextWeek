// Part 1 sections. S1 + S3: caption-news · S2: news-package · S4: visual-investigation.
import { W, H, C, clamp, lerp, eo, eio, back, hash, img, frame, cover, txt, wrap, reg, TL, line, L0, L1,
  subtitles, tag, footTag, srcTag, bug, chapter, titleCard, wipe } from './common.js';

const ch = (id, i) => line(id).chunks[i] || line(id).chunks[line(id).chunks.length - 1];
// shot table helper: [t0, t1, fn(ctx, lt, d, gt)]
function runShots(ctx, gt, shots) { for (const [a, b, f] of shots) if (gt >= a && gt < b) { f(ctx, gt - a, b - a, gt); return true; } return false; }
const photo = n => img(`media/img/${n}.jpg`);
function bottomGrad(ctx, a = .86, from = 560) { const g = ctx.createLinearGradient(0, from, 0, H); g.addColorStop(0, 'rgba(8,6,12,0)'); g.addColorStop(1, `rgba(8,6,12,${a})`); ctx.fillStyle = g; ctx.fillRect(0, from, W, H - from); }
function topGrad(ctx) { const g = ctx.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 200); }
function clip(ctx, name, lt, o = {}) { cover(ctx, frame(name, lt, o), 0, 0, W, H, { zoom: (o.zoom || 1) * (1 + (o.push || .02) * lt / 4), fx: o.fx ?? .5, fy: o.fy ?? .5, filter: o.filter }); }
function still(ctx, name, lt, d, o = {}) { const z = (o.z0 || 1) + (o.dz ?? .05) * lt / Math.max(d, 1); cover(ctx, photo(name), 0, 0, W, H, { zoom: z, fx: o.fx ?? .5, fy: o.fy ?? .5, filter: o.filter }); }
// a small photo shown at most 1:1, as a framed print on its own blurred enlargement
function print(ctx, name, lt, d, o = {}) {
  const im = photo(name); cover(ctx, im, 0, 0, W, H, { zoom: 1.1, filter: 'blur(22px) brightness(.55) saturate(1.1)' });
  if (!im) return; const s = Math.min(1, (o.maxw || 1200) / im.naturalWidth, 820 / im.naturalHeight) * (1 + .03 * lt / d);
  const w = im.naturalWidth * s, h = im.naturalHeight * s, x = (o.cx || 960) - w / 2, y = (o.cy || 470) - h / 2;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 40; ctx.fillStyle = '#fff'; ctx.fillRect(x - 10, y - 10, w + 20, h + 20); ctx.restore();
  cover(ctx, im, x, y, w, h);
}

// ===================== caption-news parts =====================
const YEL = C.yellow, INK = '#0E0E0C', RED = '#FF4A3D';
// claim caption: chunks slam in; {word} gets a yellow block
function claim(ctx, t, t0, parts, { y = 880, size = 84, hold = 99, x = 120 } = {}) {
  if (t < t0 || t > t0 + hold) return;
  const f = `700 ${size}px Oswald`; ctx.font = f; let cx = x;
  const full = parts.join(' ').replace(/[{}]/g, '');
  parts.forEach((p, i) => {
    const k = (t - t0 - i * .12) / .13; if (k < 0) return;
    const sc = lerp(1.3, 1, back(k)), al = clamp(k / .3);
    const segs = p.split(/(\{[^}]+\})/).filter(Boolean);
    let w = 0; segs.forEach(s => { ctx.font = f; w += ctx.measureText(s.replace(/[{}]/g, '')).width; });
    ctx.save(); ctx.globalAlpha = al; ctx.translate(cx, y); ctx.scale(sc, sc);
    let sx = 0;
    segs.forEach(s => {
      const kw = s.startsWith('{'), str = s.replace(/[{}]/g, ''); ctx.font = f; const sw = ctx.measureText(str).width;
      if (kw) { const kk = clamp((t - t0 - i * .12 - .1) / .12); ctx.fillStyle = YEL; ctx.fillRect(sx - 10, -size * .86, (sw + 20) * kk, size * 1.06); }
      ctx.shadowColor = kw ? 'transparent' : 'rgba(0,0,0,.55)'; ctx.shadowBlur = 20; ctx.fillStyle = kw ? INK : '#F7F5EF';
      ctx.fillText(str, sx, 0); sx += sw;
    });
    ctx.restore(); cx += w + size * .28;
  });
  reg('claim', full, x, y - size, cx, y + size * .2);
}
function hookNumber(ctx, t, t0, val, unit, kicker) {
  const k = clamp((t - t0) / .45), v = Math.round(eo(k) * val);
  txt(ctx, kicker, 120, 560, '600 30px PlexMono', '#F7F5EF', { track: 3, id: 'kicker' });
  ctx.font = '700 300px Oswald'; const s = `${v}${unit}`; const w = ctx.measureText(`${val}${unit}`).width;
  ctx.fillStyle = YEL; ctx.fillRect(100, 590, (w + 40) * eo((t - t0) / .12), 290);
  txt(ctx, s, 120, 850, '700 300px Oswald', INK, { pass: true }); reg('hook', `${val}${unit}`, 120, 600, 120 + w, 860);
}
function ledger(ctx, lt) {
  ctx.fillStyle = '#151512'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,.045)'; for (let y = 54; y < H; y += 54) ctx.fillRect(0, y, W, 2);
  ctx.fillStyle = 'rgba(255,74,61,.7)'; ctx.fillRect(78, 0, 2, H); ctx.fillRect(86, 0, 2, H);
}
function freeze(ctx, name, at, lt, label) {
  const im = frame(name, at); const z = 1 + .12 * eo(lt / .3);
  cover(ctx, im, 0, 0, W, H, { zoom: z, filter: 'saturate(.45) contrast(1.05)' });
  if (lt < .14) { ctx.fillStyle = `rgba(255,255,255,${1 - lt / .14})`; ctx.fillRect(0, 0, W, H); }
  const b = lerp(140, 70, eo(lt / .3)); ctx.strokeStyle = YEL; ctx.lineWidth = 8;
  [[b, b, 1, 1], [W - b, b, -1, 1], [b, H - b - 120, 1, -1], [W - b, H - b - 120, -1, -1]].forEach(([x, y, sx, sy]) => { ctx.beginPath(); ctx.moveTo(x + 70 * sx, y); ctx.lineTo(x, y); ctx.lineTo(x, y + 70 * sy); ctx.stroke(); });
  ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(W - 360, 140, 250, 44); txt(ctx, '❚❚ ' + label, W - 345, 171, '600 22px PlexMono', '#fff', { pass: true });
}
function grid3(ctx, t, items) {   // items: [{at, label, pic, kind:'clip'|'img', mark}]
  ctx.fillStyle = '#0d0c10'; ctx.fillRect(0, 0, W, H);
  items.forEach((it, i) => {
    const x = 96 + i * 588, y = 110, w = 560, h = 640, k = eo((t - it.at + .3) / .3);
    if (k <= 0) return;
    ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - k) * 60);
    if (it.kind === 'clip') cover(ctx, frame(it.pic, t - it.at + 1), x, y, w, h); else cover(ctx, photo(it.pic), x, y, w, h, { fx: it.fx ?? .5 });
    const lit = t >= it.at; ctx.strokeStyle = lit ? YEL : 'rgba(255,255,255,.3)'; ctx.lineWidth = lit ? 8 : 2; ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = lit ? YEL : '#333'; ctx.fillRect(x, y + h + 18, w, 92);
    txt(ctx, it.label, x + 24, y + h + 84, '700 52px Oswald', lit ? INK : '#aaa', { id: 'grid' + i });
    if (it.mark) txt(ctx, it.mark, x + w - 24, y + h + 86, '700 64px Oswald', lit ? INK : '#aaa', { align: 'right', pass: true });
    ctx.restore();
  });
}
function lowerThird(ctx, lt, a, b) {
  const k = eo(lt / .2); ctx.fillStyle = YEL; ctx.fillRect(0, 742, 120 + (ctx.measureText(a).width) * 0, 0);
  ctx.save(); ctx.translate(lerp(-900, 0, k), 0);
  ctx.font = '700 44px Oswald'; const w = Math.max(ctx.measureText(a).width, 300) + 60;
  ctx.fillStyle = YEL; ctx.fillRect(96, 730, w, 66); txt(ctx, a, 120, 780, '700 44px Oswald', INK, { id: 'lt' });
  ctx.fillStyle = 'rgba(14,14,12,.85)'; ctx.font = '600 26px InterTight'; const w2 = ctx.measureText(b).width + 48; ctx.fillRect(96, 796, w2, 46);
  txt(ctx, b, 120, 828, '600 26px InterTight', '#F7F5EF', { id: 'lt2' }); ctx.restore();
}
function quoteBig(ctx, t, t0, q, who, src) {
  ctx.fillStyle = 'rgba(10,8,14,.62)'; ctx.fillRect(0, 0, W, H);
  const k = eo((t - t0) / .3);
  txt(ctx, '“', 110, 420, '700 260px Oswald', YEL, { pass: true });
  const ls = wrap(ctx, q, 1500, 'italic 600 76px SerifIt');
  ls.forEach((s, i) => { ctx.save(); ctx.globalAlpha = clamp((t - t0 - i * .18) / .25); txt(ctx, s, 250, 420 + i * 96, 'italic 600 76px SerifIt', '#FFFFFF', { id: 'q' + i }); ctx.restore(); });
  ctx.globalAlpha = k; txt(ctx, '— ' + who, 250, 420 + ls.length * 96 + 40, '600 34px InterTight', YEL, { id: 'qwho' }); ctx.globalAlpha = 1;
  srcTag(ctx, src);
}

// ===================== S1: hook + title + thesis (caption-news) =====================
function S1(ctx, gt) {
  const T = TL.title;
  if (titleCard(ctx, gt, T[0], T[1], '17% IS A GOOD DEAL FOR INDIA. SO WHY CAN’T WE READ IT?')) return;
  const d1 = L0('p1_02a');
  const shots = [
    [0, d1, (c, lt) => { clip(c, 'g_flags', lt, { push: .05 }); footTag(c, 'G20 SUMMIT · DORAL, MIAMI · DEC 2026 · WHITE HOUSE (PD)'); }],
    [d1, T[0], (c, lt) => { clip(c, 'voa_hug', lt); footTag(c, 'FILE · ROSE GARDEN, WASHINGTON · JUNE 2017 · VOA (PD)'); }],
    [T[1], L0('p1_02b') + 2.6, (c, lt, d) => { still(c, 'pranpur00', lt, d, { z0: 1.0, fy: .55 }); footTag(c, 'PHOTO · WEAVER AT A LOOM, PRANPUR, MP · 2025 · CC BY 4.0'); }],
    [L0('p1_02b') + 2.6, L0('p1_03'), (c, lt, d) => { print(c, 'textile_workers', lt, d); footTag(c, 'PHOTO · GARMENT FACTORY, TIRUPPUR · 2008 · CC BY 2.0'); }],
    [L0('p1_03'), L0('p1_03') + 1.4, (c, lt) => { clip(c, 'g_usflag', lt); footTag(c, 'G20 SUMMIT · DORAL, MIAMI · DEC 2026 · WHITE HOUSE (PD)'); }],
    [L0('p1_03') + 1.4, L0('p1_03') + 2.4, (c, lt) => { clip(c, 'g_modi', lt, { fx: .3, from: .67 }); footTag(c, 'G20 SUMMIT · DORAL, MIAMI · DEC 2026 · WHITE HOUSE (PD)'); }],
    [L0('p1_03') + 2.4, L0('p1_03') + 3.6, (c, lt) => { clip(c, 'g_sign', lt, { from: 0 }); footTag(c, 'G20 SUMMIT · DORAL, MIAMI · DEC 2026 · WHITE HOUSE (PD)'); }],
    [L0('p1_03') + 3.6, L0('p1_03') + 5.6, (c, lt) => { clip(c, 'g_family', lt, { from: 1.0 }); footTag(c, 'G20 LEADERS · DORAL, MIAMI · DEC 2026 · WHITE HOUSE (PD)'); }],
    [L0('p1_03') + 5.6, L0('p1_04'), (c, lt) => { clip(c, 'd_folders', lt + 1); footTag(c, 'JOINT STATEMENT · DORAL · 14 DEC 2026 · WHITE HOUSE (PD)'); }],
    [999, 999, (c, lt) => { clip(c, 'g_family', lt, { speed: .57 }); footTag(c, 'G20 LEADERS · DORAL, MIAMI · DEC 2026 · WHITE HOUSE (PD)'); }],
    [L0('p1_04'), L0('p1_05'), (c, lt) => { clip(c, 'd_talk', lt); footTag(c, 'TRUMP–MODI MEETING · DORAL · 14 DEC 2026 · WHITE HOUSE (PD)'); }],
    [L0('p1_05'), L0('p1_06'), (c, lt) => { freeze(c, 'd_talk', 2.9, lt, 'NOT YET'); }],
    [L0('p1_06'), L0('p1_07'), (c, lt) => { clip(c, 'd_wide', lt); footTag(c, 'TRUMP–MODI MEETING · DORAL · 14 DEC 2026 · WHITE HOUSE (PD)'); }],
    [L0('p1_07'), L0('p1_08'), (c, lt, d, g) => { grid3(c, g, [
      { at: ch('p1_07', 0).t0 + .3, label: 'PROTECTED', mark: '✓', pic: 'dairy_woman', fx: .5 },
      { at: ch('p1_07', 1).t0 + .3, label: 'GAVE', mark: '?', pic: 'd_sign', kind: 'clip' },
      { at: ch('p1_07', 2).t0 + 1.2, label: '$500 BN', mark: '!', pic: 'd_wide', kind: 'clip' }]); }],
    [L0('p1_08'), 99, (c, lt, d) => { still(c, 'oval_hand', lt, 5, { z0: 1.02, dz: .08, fy: .35 }); footTag(c, 'PHOTO · OVAL OFFICE · FEB 2025 · GODL-INDIA'); }],
  ];
  runShots(ctx, gt, shots);
  bottomGrad(ctx); topGrad(ctx);
  // captions (caption-news: the claim is the graphic)
  if (gt < T[0]) hookNumber(ctx, gt, .17, 50, '%', 'US TARIFF ON MOST INDIAN GOODS · 2025');
  if (gt < T[0]) srcTag(ctx, 'AL JAZEERA / REUTERS · PTI', clamp((gt - .3) / .2));
  claim(ctx, gt, L0('p1_02b') + .2, ['SHIRTS.', 'SHRIMP.', 'CARPETS.', '{+50%}'], { hold: L1('p1_02b') - L0('p1_02b') });
  if (gt > L0('p1_03') + 6.2 && gt < L0('p1_04')) { hookNumber(ctx, gt, L0('p1_03') + 6.25, 17, '%', 'THE NEW NUMBER · 14 DEC 2026'); srcTag(ctx, 'COMMERCE MINISTRY · 15 DEC 2026'); }
  claim(ctx, gt, L0('p1_04') + .3, ['GOOD DEAL?', '{PROBABLY.}'], { hold: L0('p1_05') - L0('p1_04') - .3 });
  claim(ctx, gt, L0('p1_05') + .2, ['SIGN IT NOW?', '{NOT YET.}'], { hold: L0('p1_06') - L0('p1_05') - .2, size: 110 });
  claim(ctx, gt, L0('p1_06') + 1.6, ['TAKE THE DEAL.', '{READ} IT FIRST.'], { hold: L0('p1_07') - L0('p1_06') - 1.6 });
  claim(ctx, gt, L0('p1_08') + .2, ['HOW WE GOT HERE', '→ WHY 17', '→ {WHAT’S MISSING}'], { size: 62, hold: 6 });
  subtitles(ctx, gt); bug(ctx);
}

// ===================== S2: what happened (news-package) =====================
const NP = { ink: '#121417', ink2: '#1B1E23', ink3: '#22262C', acc: '#F2CF1D', gold: '#D4B064', paper: '#F4F1E8', olive: '#6E5A1E' };
function strap(ctx, gt, tab, head, en) {
  const k = eo((gt - L0('p1_10')) / .3); if (k <= 0) return;
  ctx.save(); ctx.translate(lerp(-1500, 0, k), 0);
  ctx.font = '800 30px BarlowXB'; const tw = ctx.measureText(tab).width + 80;
  ctx.fillStyle = NP.acc; ctx.fillRect(96, 778, tw, 44); txt(ctx, tab, 116, 810, '800 30px BarlowXB', NP.ink, { id: 'tab', track: 2 });
  ctx.fillStyle = NP.paper; ctx.fillRect(96, 822, 1250, 112); ctx.fillStyle = NP.ink; ctx.fillRect(1346, 822, 120, 112);
  ctx.fillStyle = NP.acc; ctx.fillRect(1346, 822, 10, 112);
  txt(ctx, head, 124, 880, '800 50px BarlowXB', NP.ink, { id: 'strap' });
  txt(ctx, en, 124, 918, '600 27px BarlowSB', NP.olive, { id: 'strap2' });
  ctx.restore();
}
function eyebrow(ctx, s, y = 120) { txt(ctx, s, 96, y, '600 22px PlexMono', NP.gold, { track: 3, id: 'eyebrow' }); }
// split-flap board: old and new value, tiles flip
function flap(ctx, x, y, oldv, newv, t, t0, { tile = 210, hgt = 250, col = NP.paper } = {}) {
  const n = Math.max(oldv.length, newv.length), o = oldv.padStart(n, ' '), nv = newv.padStart(n, ' ');
  for (let i = 0; i < n; i++) {
    const k = clamp((t - t0 - i * .07) / .22), tx = x + i * (tile + 14);
    ctx.fillStyle = NP.ink3; ctx.fillRect(tx, y, tile, hgt); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(tx, y + hgt / 2 - 2, tile, 4);
    const ch2 = k < .5 ? o[i] : nv[i]; const sy = k < .5 ? 1 - k * 2 : (k - .5) * 2;
    ctx.save(); ctx.beginPath(); ctx.rect(tx, y, tile, hgt); ctx.clip(); ctx.translate(tx + tile / 2, y + hgt / 2); ctx.scale(1, Math.max(.02, sy));
    ctx.font = `800 ${hgt * .84}px BarlowXB`; ctx.textAlign = 'center'; ctx.fillStyle = col; ctx.fillText(ch2, 0, hgt * .3); ctx.restore();
  }
  ctx.textAlign = 'left'; reg('flap', newv, x, y, x + n * (tile + 14), y + hgt);
}
function stamp(ctx, s, x, y, t, t0, { col = NP.acc, rot = -.12, size = 64 } = {}) {
  const k = (t - t0) / .16; if (k < 0) return; const sc = lerp(1.9, 1, eo(k));
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `800 ${size}px BarlowXB`; const w = ctx.measureText(s).width + 50;
  ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.strokeRect(-w / 2, -size * .78, w, size * 1.25); ctx.strokeRect(-w / 2 + 9, -size * .78 + 9, w - 18, size * 1.25 - 18);
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.fillText(s, 0, size * .28); ctx.restore(); ctx.textAlign = 'left';
  reg('stamp', s, x - 200, y - 60, x + 200, y + 40, true);
}
function plate(ctx, pic, lt, d, kind = 'img', o = {}) {   // a real picture in the right window, natural colour
  const x = 1010, y = 150, w = 814, h = 590;
  if (kind === 'clip') cover(ctx, frame(pic, lt + (o.from || 0)), x, y, w, h, { zoom: 1 + .03 * lt / d, fx: o.fx ?? .5 });
  else cover(ctx, photo(pic), x, y, w, h, { zoom: 1.02 + .04 * lt / d, fx: o.fx ?? .5, fy: o.fy ?? .5 });
  ctx.fillStyle = NP.acc; ctx.fillRect(x, y - 6, w, 6);
  if (o.tag) { ctx.font = '600 15px PlexMono'; const tw = ctx.measureText(o.tag).width + 20; ctx.fillStyle = 'rgba(13,12,11,.78)'; ctx.fillRect(x, y + h - 30, tw, 30); txt(ctx, o.tag, x + 10, y + h - 10, '600 15px PlexMono', '#fff', { pass: true }); }
}
function docCard(ctx, lines, x, y, t, t0, { w = 820, title = '', hi = [] } = {}) {
  const k = eo((t - t0) / .4); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y + (1 - k) * 40); ctx.rotate(-.012); ctx.globalAlpha = k;
  ctx.fillStyle = NP.paper; ctx.fillRect(0, 0, w, 80 + lines.length * 52); ctx.fillStyle = NP.ink; ctx.fillRect(0, 0, w, 46);
  txt(ctx, title, 20, 31, '600 18px PlexMono', NP.acc, { track: 2, pass: true });
  lines.forEach((s, i) => {
    const hk = hi.includes(i) ? clamp((t - t0 - .5 - i * .25) / .4) : 0;
    if (hk > 0) { ctx.font = '600 30px InterTight'; ctx.fillStyle = 'rgba(242,207,29,.75)'; ctx.fillRect(14, 70 + i * 52 - 30, (ctx.measureText(s).width + 16) * hk, 42); }
    txt(ctx, s, 22, 70 + i * 52, '600 30px InterTight', '#1a1a1a', { id: 'doc' + i });
  });
  ctx.restore();
}
function S2(ctx, gt) {
  ctx.fillStyle = NP.ink; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(1400, 300, 50, 1400, 300, 1200); g.addColorStop(0, 'rgba(242,207,29,.07)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const fl = (o, n, at) => flap(ctx, 96, 330, o, n, gt, at);
  const shots = [
    [0, L0('p1_10'), (c, lt) => { clip(c, 'g_logo', lt, { speed: .7 }); footTag(c, 'G20 SUMMIT · DORAL, MIAMI · DEC 2026 · WHITE HOUSE (PD)'); }],
    [L0('p1_10'), L0('p1_11'), (c, lt, d) => { eyebrow(c, 'US TARIFF ON MOST INDIAN GOODS · THE LAST 16 MONTHS'); fl('   ', '  ?', L0('p1_10') + .4); plate(c, 'voa_wide', lt, d, 'clip', { tag: 'FILE · ROSE GARDEN · 2017 · VOA (PD)' }); }],
    [L0('p1_11'), L0('p1_12'), (c, lt, d) => { eyebrow(c, '2025 · TRUMP TARIFFS'); fl('  ?', '50%', L0('p1_11') + 1.2);
      const k = eo((lt - 3.5) / .4); c.globalAlpha = k; c.fillStyle = NP.acc; c.fillRect(96, 610, 340, 70); txt(c, '25% RECIPROCAL', 116, 657, '800 36px BarlowXB', NP.ink, { id: 'b1' });
      c.fillStyle = '#FE6B3D'; c.fillRect(450, 610, 460, 70); txt(c, '+25% RUSSIAN-OIL PENALTY', 470, 657, '800 36px BarlowXB', NP.ink, { id: 'b2' }); c.globalAlpha = 1;
      plate(c, 'tm02', lt, d, 'img', { tag: 'PHOTO · OVAL OFFICE · FEB 2025 · WHITE HOUSE (PD)' }); srcTag(c, 'AL JAZEERA / REUTERS · PTI', 1, 160); }],
    [L0('p1_12'), L0('p1_13'), (c, lt, d) => { eyebrow(c, '6–9 FEB 2026 · FRAMEWORK DEAL'); fl('50%', '18%', L0('p1_12') + 2.0);
      docCard(c, ['US to “lower the Reciprocal Tariff on India', 'from 25% to 18%”', 'India to “stop purchasing', 'Russian Federation oil”'], 1010, 200, gt, L0('p1_12') + 3.0, { title: 'WHITE HOUSE FACT SHEET · 9 FEB 2026 · EXCERPTS', hi: [1, 3] });
      srcTag(c, 'WHITE HOUSE · 9 FEB 2026', 1, 160); }],
    [L0('p1_13'), L0('p1_14'), (c, lt, d) => { eyebrow(c, '20 FEB 2026 · US SUPREME COURT'); fl('18%', ' — ', L0('p1_13') + 1.5);
      plate(c, 'scotus', lt, d, 'img', { tag: 'PHOTO · US SUPREME COURT, WASHINGTON · NPS (PD)' }); stamp(c, 'STRUCK DOWN', 480, 690, gt, L0('p1_13') + 3.0, { col: '#FE6B3D' }); srcTag(c, 'PTI / DECCAN CHRONICLE · WWD', 1, 160); }],
    [L0('p1_14'), L0('p1_15'), (c, lt, d) => { eyebrow(c, '24 JULY 2026 · SECTION 301 · 60 COUNTRIES'); fl(' — ', '10%', L0('p1_14') + .6);
      plate(c, 'evian', lt, d, 'clip', { tag: 'FILE · G7 EVIAN · JUNE 2026 · WHITE HOUSE (PD)' }); srcTag(c, 'PTI / DECCAN CHRONICLE · 27 NOV 2026', 1, 160); }],
    [L0('p1_15'), L0('p1_16'), (c, lt, d) => { eyebrow(c, '25 NOV 2026 · USTR PROPOSAL'); fl('10%', '25%', L0('p1_15') + 1.6);
      const k = eo((lt - 4.6) / .4); c.globalAlpha = k; txt(c, '…OR 17% WITH A DEAL', 96, 660, '800 56px BarlowXB', NP.acc, { id: 'or17' }); c.globalAlpha = 1;
      plate(c, 'g_trump', lt, d, 'clip', { tag: 'G20 · DORAL · DEC 2026 · WHITE HOUSE (PD)' }); srcTag(c, 'PTI · WWD · THE EASTERN STRATEGIST', 1, 160); }],
    [L0('p1_16'), L0('p1_17'), (c, lt, d) => { eyebrow(c, '14 DEC 2026 · DORAL, MIAMI · INTERIM DEAL'); flap(c, 96, 330, '25%', '17%', gt, L0('p1_16') + 1.9, { col: NP.acc });
      plate(c, 'd_folders', lt, d, 'clip', { tag: 'DORAL · 14 DEC 2026 · WHITE HOUSE (PD)' }); stamp(c, 'DEAL', 520, 690, gt, L0('p1_16') + 2.4); srcTag(c, 'COMMERCE MINISTRY · 15 DEC 2026', 1, 160); }],
    [L0('p1_17'), L0('p1_18'), (c, lt, d) => { eyebrow(c, 'WHAT INDIA GETS · PIB · 15 DEC 2026');
      txt(c, '$30 BN', 96, 330, '800 170px BarlowXB', NP.acc, { id: 'n30' }); txt(c, 'OF LABOUR-INTENSIVE EXPORTS GET “ADVANTAGEOUS DUTIES”', 96, 392, '600 30px BarlowSB', NP.paper, { id: 'n30b' });
      ['TEXTILES & APPAREL', 'LEATHER', 'GEMS & JEWELLERY', 'TOYS'].forEach((s, i) => { const k = eo((gt - ch('p1_17', 2).t0 - i * .45) / .3); if (k <= 0) return; c.globalAlpha = k; c.fillStyle = NP.ink3; c.fillRect(96, 440 + i * 76, 760, 62); c.fillStyle = NP.acc; c.fillRect(96, 440 + i * 76, 10, 62); txt(c, s, 126, 484 + i * 76, '800 38px BarlowXB', NP.paper, { id: 'sec' + i }); c.globalAlpha = 1; });
      plate(c, 'textile_workers', lt, d, 'img', { tag: 'PHOTO · GARMENT FACTORY, TIRUPPUR · 2008 · CC BY 2.0' }); srcTag(c, 'PIB · COMMERCE MINISTRY · 15 DEC 2026', 1, 160); }],
    [L0('p1_18'), L0('p1_19'), (c, lt, d) => { eyebrow(c, 'WHAT STAYS PROTECTED · PIB · 15 DEC 2026');
      ['DAIRY', 'MEAT', 'POULTRY', 'GM FOOD', 'MAIZE', 'CEREALS', 'MILLETS', 'ETHANOL', 'TOBACCO'].forEach((s, i) => { const k = eo((lt - .9 - i * .38) / .2); if (k <= 0) return; const x = 96 + (i % 3) * 300, y = 200 + Math.floor(i / 3) * 110; c.globalAlpha = k; c.fillStyle = NP.ink3; c.fillRect(x, y, 280, 88); txt(c, '✓ ' + s, x + 20, y + 60, '800 44px BarlowXB', NP.paper, { id: 'p' + i }); c.globalAlpha = 1; });
      plate(c, 'dairy_woman', lt, d, 'img', { tag: 'PHOTO · DAIRY FARMER, INDIA · 2008 · CC BY 2.0' }); stamp(c, 'PROTECTED', 500, 600, gt, L0('p1_18') + 5.2); srcTag(c, 'PIB · COMMERCE MINISTRY · 15 DEC 2026', 1, 160); }],
    [L0('p1_19'), L0('p1_20'), (c, lt, d) => { eyebrow(c, 'WHAT INDIA PROMISES · OVER FIVE YEARS');
      txt(c, '$500 BN', 96, 400, '800 230px BarlowXB', NP.acc, { id: 'n500' }); txt(c, 'OF US GOODS · 5 YEARS', 96, 460, '600 36px BarlowSB', NP.paper, { id: 'n500b' });
      ['ENERGY', 'AIRCRAFT', 'CHIPS', 'COAL'].forEach((s, i) => { const k = eo((gt - ch('p1_19', 1).t0 - i * .4) / .25); if (k <= 0) return; c.globalAlpha = k; c.fillStyle = NP.ink3; c.fillRect(96 + i * 215, 520, 200, 70); txt(c, s, 116 + i * 215, 568, '800 36px BarlowXB', NP.paper, { id: 'pr' + i }); c.globalAlpha = 1; });
      plate(c, 'd_sign', lt, d, 'clip', { tag: 'DORAL · 14 DEC 2026 · WHITE HOUSE (PD)' }); srcTag(c, 'PIB · USTR · REUTERS', 1, 160); }],
    [L0('p1_20'), L0('p1_21'), (c, lt, d) => { eyebrow(c, 'WHAT WAS SIGNED · 14 DEC 2026');
      const a = ch('p1_20', 1).t0, b = ch('p1_20', 2).t0;
      if (gt > a) { c.fillStyle = NP.ink3; c.fillRect(96, 200, 820, 150); txt(c, 'JOINT STATEMENT', 126, 268, '800 60px BarlowXB', NP.paper, { id: 'js' }); txt(c, 'Signed by Goyal and Greer', 126, 320, '600 30px BarlowSB', NP.gold, { id: 'js2' }); stamp(c, 'SIGNED', 760, 300, gt, a + .6, { size: 44 }); }
      if (gt > b) { c.fillStyle = NP.ink3; c.fillRect(96, 400, 820, 150); txt(c, 'THE AGREEMENT', 126, 468, '800 60px BarlowXB', NP.paper, { id: 'ag' }); txt(c, 'Final text: not published', 126, 520, '600 30px BarlowSB', NP.gold, { id: 'ag2' }); stamp(c, 'NOT YET', 760, 500, gt, b + .8, { size: 44, col: '#FE6B3D' }); }
      plate(c, 'd_folders', lt, d, 'clip', { tag: 'JOINT STATEMENT SIGNED · DORAL · 14 DEC 2026 · WHITE HOUSE (PD)' }); srcTag(c, 'PIB · THEPRINT VIA THE EASTERN STRATEGIST · CLASH REPORT', 1, 160); }],
    [L0('p1_21'), 999, (c, lt, d) => { eyebrow(c, 'THE GOVERNMENT’S OWN WORD');
      txt(c, '“', 96, 400, '800 220px BarlowXB', NP.acc, { pass: true }); txt(c, 'SUBSTANTIAL', 200, 360, '800 110px BarlowXB', NP.paper, { id: 'sc1' }); txt(c, 'CONCLUSION”', 200, 470, '800 110px BarlowXB', NP.paper, { id: 'sc2' });
      const k = eo((gt - ch('p1_21', 1).t0) / .3); c.globalAlpha = k; c.fillStyle = NP.gold; c.fillRect(96, 520, 820, 4); txt(c, 'LEGAL SCRUBBING: 2 TO 3 MONTHS', 96, 590, '800 52px BarlowXB', NP.acc, { id: 'ls' }); txt(c, 'COMMERCE SECRETARY RAJESH AGRAWAL, VIA IANS', 96, 636, '600 24px PlexMono', NP.gold, { id: 'ls2' }); c.globalAlpha = 1;
      plate(c, 'd_trump', lt, d, 'clip', { tag: 'DORAL · 14 DEC 2026 · WHITE HOUSE (PD)' }); srcTag(c, 'PIB · OUTLOOK / IANS · 15 DEC 2026', 1, 160); }],
  ];
  runShots(ctx, gt, shots);
  if (gt < L0('p1_10')) { bottomGrad(ctx); chapter(ctx, gt, 1, line('p1_09').sub, L0('p1_09')); }
  else strap(ctx, gt, 'TRADE · INDIA–US', 'HOW 50% BECAME 17%', 'Sixteen months of US tariffs on Indian goods');
  subtitles(ctx, gt); bug(ctx);
}

// ===================== S3: the jobs case (caption-news) =====================
function bars(ctx, t, t0) {
  ledger(ctx);
  txt(ctx, 'US TARIFF UNDER EACH DEAL', 120, 150, '700 60px Oswald', '#F7F5EF', { id: 'bt' }); txt(ctx, 'Per cent, on top of normal duties', 120, 196, '500 28px InterTight', '#8D8B83', { id: 'bt2' });
  const rows = [['INDIA', 17, YEL, 0], ['BANGLADESH', 18, '#5E5C55', 1], ['INDONESIA', 18, '#5E5C55', 1], ['VIETNAM', 20, '#5E5C55', 2], ['CHINA', 20, '#5E5C55', 2]];
  rows.forEach(([n, v, col, ci], i) => {
    const at = ch('p1_25', Math.min(ci, line('p1_25').chunks.length - 1)).t0 + (ci === 0 ? .9 : ci === 1 ? .5 + (i - 1) * .4 : 1.4 + (i - 3) * .35);
    const k = eo((t - at) / .5); if (k <= 0) return; const y = 260 + i * 120, w = v * 58 * k;
    txt(ctx, n, 120, y + 62, '700 48px Oswald', i ? '#F7F5EF' : YEL, { id: 'bn' + i });
    ctx.fillStyle = col; ctx.fillRect(520, y + 14, w, 64);
    if (k > .95) txt(ctx, v + '%', 540 + w, y + 66, '700 54px Oswald', i ? '#F7F5EF' : YEL, { id: 'bv' + i });
  });
  srcTag(ctx, 'COMMERCE MINISTRY VIA NEWSGRAM · CLASH REPORT · 15 DEC 2026', 1, 52);
}
function pathChart(ctx, t, t0) {
  ledger(ctx);
  txt(ctx, 'THE TARIFF AN EXPORTER HAD TO PLAN AROUND', 120, 150, '700 56px Oswald', '#F7F5EF', { id: 'pc' });
  const pts = [['2025', 50], ['6 FEB 2026', 18], ['20 FEB', null], ['JUL 2026', 10], ['NOV 2026', 25], ['DEC 2026', 17]];
  const x0 = 200, x1 = 1700, y0 = 820, sc = 9;
  ctx.strokeStyle = '#3a3a36'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
  const k = clamp((t - t0) / 3.2) * (pts.length - 1);
  ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.beginPath(); let started = false;
  pts.forEach(([lab, v], i) => {
    const x = x0 + i * (x1 - x0) / (pts.length - 1); txt(ctx, lab, x, y0 + 50, '600 26px PlexMono', '#8D8B83', { align: 'center', pass: true });
    if (i > k + .001) return;
    if (v === null) { txt(ctx, 'STRUCK DOWN', x, 520, '700 34px Oswald', '#F7F5EF', { align: 'center', pass: true }); started = false; return; }
    const y = y0 - v * sc; if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
    txt(ctx, v + '%', x, y - 24, '700 48px Oswald', i === pts.length - 1 ? YEL : '#F7F5EF', { align: 'center', pass: true });
  });
  ctx.stroke(); reg('pcv', '50% 18% struck down 10% 25% 17%', 200, 300, 1700, 870);
  srcTag(ctx, 'WHITE HOUSE · PTI · USTR · COMMERCE MINISTRY', 1, 52);
}
function S3(ctx, gt) {
  const shots = [
    [0, L0('p1_23'), (c, lt) => { still(c, 'pranpur08', lt, 4, { z0: 1.0, fy: .6 }); footTag(c, 'PHOTO · YARN WORKERS, PRANPUR, MP · 2025 · CC BY 4.0'); }],
    [L0('p1_23'), L0('p1_24'), (c, lt) => { clip(c, 'd_talk', lt + 5); footTag(c, 'TRUMP–MODI MEETING · DORAL · 14 DEC 2026 · WHITE HOUSE (PD)'); }],
    [L0('p1_24'), L0('p1_25'), (c, lt, d) => { still(c, 'pranpur03', lt, d, { z0: 1.0, fy: .55 }); footTag(c, 'PHOTO · CHARKHA, PRANPUR, MP · 2025 · CC BY 4.0'); }],
    [L0('p1_25'), L0('p1_26'), (c, lt, d, g) => bars(c, g)],
    [L0('p1_26'), L0('p1_26') + 5.4, (c, lt, d) => { still(c, 'pranpur00', lt, d, { z0: 1.08, fy: .5, fx: .3 }); footTag(c, 'PHOTO · WEAVER AT A LOOM, PRANPUR, MP · 2025 · CC BY 4.0'); }],
    [L0('p1_26') + 5.4, L0('p1_27'), (c, lt, d) => { still(c, 'lungi', lt, d, { z0: 1.0 }); footTag(c, 'PHOTO · COTTON THREADS, INDIA · 2008 · CC BY 2.0'); }],
    [L0('p1_27'), L0('p1_28'), (c, lt, d) => { print(c, 'textile_workers', lt, d); footTag(c, 'PHOTO · GARMENT FACTORY, TIRUPPUR · 2008 · CC BY 2.0'); }],
    [L0('p1_28'), L0('p1_29'), (c, lt, d, g) => { grid3(c, g, [
      { at: L0('p1_28') + .2, label: 'LOOMS', pic: 'pranpur00' },
      { at: ch('p1_28', 1).t0 + .6, label: 'COTTON', pic: 'lungi' },
      { at: ch('p1_28', 1).t0 + 2.6, label: 'YARN', pic: 'pranpur08' }]); }],
    [L0('p1_29'), L0('p1_30'), (c, lt, d, g) => pathChart(c, g, L0('p1_29') + 1.2)],
    [L0('p1_30'), L0('p1_31'), (c, lt, d) => { clip(c, 'd_folders', lt); footTag(c, 'DORAL · 14 DEC 2026 · WHITE HOUSE (PD)'); }],
    [L0('p1_31'), L0('p1_32'), (c, lt) => { clip(c, 'd_close', lt); footTag(c, 'DORAL · 14 DEC 2026 · WHITE HOUSE (PD)'); }],
    [L0('p1_32'), 999, (c, lt) => { freeze(c, 'd_close', 3.5, lt, 'BLIND?'); }],
  ];
  runShots(ctx, gt, shots);
  const isCard = gt >= L0('p1_25') && gt < L0('p1_26') || gt >= L0('p1_29') && gt < L0('p1_30') || gt >= L0('p1_28') && gt < L0('p1_29');
  if (!isCard) { bottomGrad(ctx); topGrad(ctx); }
  if (gt < L0('p1_23')) chapter(ctx, gt, 2, line('p1_22').sub, L0('p1_22'));
  claim(ctx, gt, L0('p1_23') + .3, ['WHAT’S {GOOD}', 'FIRST.'], { hold: 2.6 });
  claim(ctx, gt, L0('p1_24') + 2.2, ['LOWER', 'THAN THE', '{OTHER GUY}'], { hold: L1('p1_24') - L0('p1_24') - 1.8 });
  claim(ctx, gt, L0('p1_26') + 3.2, ['A FEW POINTS', '=', '{THE ORDER}'], { hold: L1('p1_26') - L0('p1_26') - 3 });
  if (gt >= L0('p1_27') + 1.0 && gt < L0('p1_28')) quoteBig(ctx, gt, L0('p1_27') + 1.0, 'Tiruppur is going to flourish.', 'K.M. SUBRAMANIAN, TIRUPPUR EXPORTERS’ ASSOCIATION', 'IANS · 15 DEC 2026');
  if (gt >= L0('p1_30') + .3 && gt < L0('p1_31')) quoteBig(ctx, gt, L0('p1_30') + .3, 'A major confidence booster for Indian exporters.', 'ABHISHEK PODDAR, FIEO (EASTERN REGION)', 'PTI VIA DD NEWS · 15 DEC 2026');
  if (gt >= L0('p1_29') + 7.2 && gt < L0('p1_30')) { ctx.fillStyle = YEL; ctx.fillRect(1180, 230, 620, 90); txt(ctx, 'A DEAL = PREDICTABILITY', 1200, 294, '700 52px Oswald', INK, { id: 'pred' }); }
  claim(ctx, gt, L0('p1_31') + 1.1, ['TAKE 17?', '{YES. EASILY.}'], { size: 110, hold: L0('p1_32') - L0('p1_31') - 1.1 });
  claim(ctx, gt, L0('p1_32') + .3, ['…BUT NOT', '{BLIND.}'], { size: 110, hold: 4 });
  subtitles(ctx, gt); bug(ctx);
}

// ===================== S4: what India gave (visual-investigation) =====================
const VI = { g: '#0B0C0E', p: '#141619', hl: '#2E3238', t: '#ECEAE4', t2: '#8B9097', tick: '#4A4F57', red: '#FF4A2E', paper: '#E4E0D4', pink: '#1D1D1B' };
function viGround(ctx) { ctx.fillStyle = VI.g; ctx.fillRect(0, 0, W, H); }
function viTag(ctx, s, x, y) { ctx.fillStyle = VI.red; ctx.fillRect(x, y - 13, 6, 14); txt(ctx, s, x + 14, y, '600 17px PlexMono', VI.t2, { pass: true }); }
function flashIn(ctx, t, t0) { const k = t - t0; if (k >= 0 && k < .12) { ctx.fillStyle = `rgba(255,255,255,${.7 * (1 - k / .12)})`; ctx.fillRect(0, 0, W, H); } }
function paper(ctx, x, y, w, rows, t, t0, { title, hi = {}, size = 30 } = {}) {   // transcription panel: hi = {rowIndex: startTime}
  if (t < t0) return; ctx.fillStyle = VI.paper; const h = 90 + rows.length * (size + 22); ctx.fillRect(x, y, w, h);
  txt(ctx, title, x + 24, y + 40, '600 17px PlexMono', '#5b574c', { track: 1, pass: true });
  rows.forEach((r, i) => {
    const yy = y + 90 + i * (size + 22); const ht = hi[i];
    if (ht !== undefined && t > ht) { ctx.font = `500 ${size}px InterTight`; const k = clamp((t - ht) / .4); ctx.save(); ctx.globalAlpha = .6; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = VI.red; ctx.fillRect(x + 18, yy - size * .85, (ctx.measureText(r).width + 12) * k, size * 1.15); ctx.restore(); }
    txt(ctx, r, x + 24, yy, `500 ${size}px InterTight`, VI.pink, { id: 'pp' + i });
  });
  flashIn(ctx, t, t0);
}
function circle(ctx, x, y, r, t, t0) { const k = eo((t - t0) / .5); if (k <= 0) return; ctx.strokeStyle = VI.red; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); ctx.stroke(); }
function panelImg(ctx, pic, x, y, w, h, kind, lt, o = {}) { ctx.fillStyle = VI.p; ctx.fillRect(x, y, w, h); if (kind === 'clip') cover(ctx, frame(pic, lt), x, y, w, h, { fx: o.fx ?? .5 }); else cover(ctx, photo(pic), x, y, w, h, { zoom: 1 + .03 * lt / 6, fx: o.fx ?? .5, fy: o.fy ?? .3 }); ctx.strokeStyle = VI.hl; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h); }
function board(ctx, t, t0, known, unres, { kTitle = 'KNOWN', uTitle = 'UNRESOLVED' } = {}) {
  txt(ctx, kTitle, 120, 170, '700 56px Oswald', VI.t, { id: 'kh' }); txt(ctx, uTitle, 1000, 170, '700 56px Oswald', VI.red, { id: 'uh' });
  ctx.fillStyle = VI.hl; ctx.fillRect(960, 120, 1, 470);
  cover(ctx, frame('d_folders', t - t0 + 2), 120, 620, 1680, 300, { fy: .35 }); ctx.strokeStyle = VI.hl; ctx.strokeRect(120, 620, 1680, 300); viTag(ctx, 'JOINT STATEMENT SIGNED · DORAL · 14 DEC 2026 · WHITE HOUSE (PD)', 120, 950);
  known.forEach((s, i) => { const k = clamp((t - t0 - i * .3) / .1); if (k <= 0) return; ctx.fillStyle = VI.red; ctx.fillRect(120, 236 + i * 110, 50, 50); txt(ctx, '✓', 129, 276 + i * 110, '700 40px InterTight', '#fff', { pass: true }); txt(ctx, s, 194, 276 + i * 110, '600 44px InterTight', VI.t, { id: 'k' + i }); });
  unres.forEach((s, i) => { const k = clamp((t - t0 - 1 - i * .3) / .1); if (k <= 0) return; ctx.setLineDash([8, 6]); ctx.strokeStyle = VI.red; ctx.lineWidth = 2; ctx.strokeRect(1000, 236 + i * 110, 50, 50); ctx.setLineDash([]); txt(ctx, s, 1074, 276 + i * 110, '600 44px InterTight', VI.t, { id: 'u' + i }); });
}
function claimCard(ctx, t, t0, pic, picTag, name, role, q, src, { x = 120, kind = 'img', fx = .5 } = {}) {
  panelImg(ctx, pic, x, 130, kind === 'clip' ? 900 : 640, 760, kind, t - t0, { fx, fy: .25 }); viTag(ctx, picTag, x, 920);
  const tx = x + (kind === 'clip' ? 960 : 700);
  txt(ctx, name, tx, 230, '700 72px Oswald', VI.t, { id: 'cn' }); txt(ctx, role, tx, 284, '600 24px PlexMono', VI.t2, { id: 'cr' });
  const ls = wrap(ctx, '“' + q + '”', kind === 'clip' ? 720 : 960, 'italic 500 68px SerifIt');
  ls.forEach((s, i) => txt(ctx, s, tx, 420 + i * 88, 'italic 500 68px SerifIt', VI.t, { id: 'cq' + i }));
  ctx.fillStyle = VI.red; ctx.fillRect(tx, 450 + ls.length * 88 - 40, 300 * eo((t - t0 - .6) / .5), 4);
  viTag(ctx, src, tx, 500 + ls.length * 88); flashIn(ctx, t, t0);
}
function S4(ctx, gt) {
  viGround(ctx);
  const pibRows = ['Protected: dairy, meat, poultry, GM foods,', 'maize, cereals, millets, fuel ethanol, tobacco.', '“…intends to purchase, subject to availability,', 'technical feasibility and commercial terms,', 'products worth USD 500 billion…”'];
  const shots = [
    [0, L0('p1_34') + .45, (c, lt) => { paper(c, 300, 180, 1320, pibRows, gt, -1, { title: 'PIB · COMMERCE MINISTRY · 15 DEC 2026 · SUMMARY + QUOTED LINE', size: 40 }); }],
    [L0('p1_34') + .45, L0('p1_36'), (c, lt) => { paper(c, 120, 130, 1080, pibRows.slice(0, 2), gt, L0('p1_34') + .3, { title: 'PIB · 15 DEC 2026 · WHAT INDIA PROTECTED (SUMMARY)', hi: { 0: ch('p1_35', 1).t0, 1: ch('p1_35', 1).t0 + 1.4 }, size: 44 });
      panelImg(c, 'dairy_woman', 1260, 130, 560, 760, 'img', lt); viTag(c, 'PHOTO · DAIRY FARMER, INDIA · 2008 · CC BY 2.0', 1260, 920);
      if (gt > ch('p1_35', 2).t0 - .45) txt(c, 'A LONG, REASSURING LIST', 120, 520, '700 72px Oswald', VI.t, { id: 'lrl' }); }],
    [L0('p1_36'), L0('p1_37'), (c, lt) => { txt(c, 'INDIA PROTECTS', 120, 170, '700 56px Oswald', VI.t, { id: 'ip' }); txt(c, 'INDIA CUTS TARIFFS ON', 1000, 170, '700 56px Oswald', VI.red, { id: 'ic' }); c.fillStyle = VI.hl; c.fillRect(960, 120, 1, 700);
      ['Dairy', 'Meat & poultry', 'GM food', 'Maize, cereals, millets', 'Fuel ethanol, tobacco'].forEach((s, i) => { c.fillStyle = VI.red; c.fillRect(120, 236 + i * 128, 52, 52); txt(c, '✓', 129, 278 + i * 128, '700 42px InterTight', '#fff', { pass: true }); txt(c, s, 196, 278 + i * 128, '600 50px InterTight', VI.t, { id: 'pl' + i }); });
      const k = clamp((lt - 2.4) / .1); if (k > 0) { c.setLineDash([10, 8]); c.strokeStyle = VI.red; c.lineWidth = 3; c.strokeRect(1000, 230, 800, 620); c.setLineDash([]); txt(c, 'NOT PUBLISHED', 1400, 560, '700 64px Oswald', VI.red, { align: 'center', id: 'npb' }); }
      viTag(c, 'PIB · 15 DEC 2026', 120, 780); flashIn(c, gt, L0('p1_36')); }],
    [L0('p1_37'), L0('p1_38'), (c, lt) => { panelImg(c, 'greer', 120, 130, 560, 760, 'img', lt, { fy: .2 }); viTag(c, 'PHOTO · OFFICIAL PORTRAIT, 2025 · USTR (PD)', 120, 920);
      txt(c, 'JAMIESON GREER · US TRADE REPRESENTATIVE', 740, 200, '600 24px PlexMono', VI.t2, { id: 'gn' });
      const q = ['India will “eliminate or reduce tariffs on', 'all US industrial goods and a wide range of', 'US food and agricultural products.”'];
      q.forEach((s, i) => { const hs = ch('p1_37', 2).t0 + i * 1.6; if (gt > hs) { c.font = 'italic 500 60px SerifIt'; c.save(); c.globalAlpha = .55; c.fillStyle = VI.red; c.fillRect(732, 330 + i * 96 - 52, (c.measureText(s).width + 16) * clamp((gt - hs) / .5), 70); c.restore(); } c.font = 'italic 500 60px SerifIt'; txt(c, s, 740, 330 + i * 96, 'italic 500 60px SerifIt', VI.t, { id: 'gq' + i }); });
      viTag(c, 'USTR VIA NEWSGRAM · 15 DEC 2026', 740, 650); viTag(c, 'SAME WORDING: WHITE HOUSE JOINT STATEMENT · 6 FEB 2026', 740, 690); flashIn(c, gt, L0('p1_37')); }],
    [L0('p1_38'), L0('p1_39'), (c, lt) => { txt(c, 'FEBRUARY 2026: THE “WIDE RANGE” HAD NAMES', 120, 170, '700 52px Oswald', VI.t, { id: 'fh' });
      ['Distillers’ grains (DDGs)', 'Red sorghum for animal feed', 'Tree nuts', 'Fresh & processed fruit', 'Soybean oil', 'Wine & spirits'].forEach((s, i) => { const at = ch('p1_38', 1).t0 + i * .75; if (gt < at) return; c.fillStyle = VI.p; c.fillRect(120 + (i % 2) * 840, 240 + Math.floor(i / 2) * 150, 800, 120); c.strokeStyle = VI.hl; c.strokeRect(120 + (i % 2) * 840, 240 + Math.floor(i / 2) * 150, 800, 120); txt(c, s, 160 + (i % 2) * 840, 316 + Math.floor(i / 2) * 150, '600 46px InterTight', i === 4 ? VI.red : VI.t, { id: 'fl' + i }); });
      viTag(c, 'WHITE HOUSE · US–INDIA JOINT STATEMENT · 6 FEB 2026', 120, 760); flashIn(c, gt, L0('p1_38')); }],
    [L0('p1_39'), L0('p1_40'), (c, lt) => board(c, gt, L0('p1_39') + .2, ['17% US tariff (eligible goods)', 'India’s protected list', '$500 bn purchase intent'], ['India’s tariff-cut list', 'Is February’s list still in?', 'The final text'])],
    [L0('p1_40'), L0('p1_41'), (c, lt) => claimCard(c, gt, L0('p1_40'), 'ramesh', 'FILE PHOTO · JAIPUR, 2013 · GODL-INDIA', 'JAIRAM RAMESH', 'CONGRESS · RAJYA SABHA MP', 'High on intent, opaque in content.', 'SCROLL · THE WIRE · 15 DEC 2026')],
    [L0('p1_41'), L0('p1_42'), (c, lt) => claimCard(c, gt, L0('p1_41'), 'd_sign', 'GOYAL (LEFT) SIGNS · DORAL · 14 DEC 2026 · WHITE HOUSE (PD)', 'PIYUSH GOYAL', 'COMMERCE MINISTER', 'Dairy is off the table.', 'OUTLOOK INDIA · 15 DEC 2026', { kind: 'clip', fx: .3 })],
    [L0('p1_42'), ch('p1_43', 1).t0 + .7, (c, lt) => { panelImg(c, 'dairy_woman', 0, 0, W, H, 'img', lt); c.fillStyle = 'rgba(11,12,14,.55)'; c.fillRect(0, 0, W, H); c.fillStyle = VI.red; c.fillRect(120, 380, 90, 90); txt(c, '✓', 136, 450, '700 76px InterTight', '#fff', { pass: true }); txt(c, 'ON DAIRY: I BELIEVE HIM.', 250, 455, '700 80px Oswald', VI.t, { id: 'od' }); if (gt > L0('p1_43')) txt(c, 'BUT DAIRY ISN’T THE ONLY FARM.', 250, 560, '700 64px Oswald', VI.red, { id: 'od2' }); viTag(c, 'OPINION', 120, 540); viTag(c, 'PHOTO · DAIRY FARMER · 2008 · CC BY 2.0', 120, 900); }],
    [ch('p1_43', 1).t0 + .7, L0('p1_44'), (c, lt) => { txt(c, 'SAME CROP, TWO LISTS', 120, 170, '700 64px Oswald', VI.t, { id: 'sc' });
      const a = ch('p1_43', 1).t0, b = ch('p1_43', 2).t0;
      if (gt > a) { c.fillStyle = VI.p; c.fillRect(120, 300, 800, 400); c.strokeStyle = VI.hl; c.strokeRect(120, 300, 800, 400); txt(c, 'SOYBEANS', 160, 420, '700 96px Oswald', VI.t, { id: 's1' }); c.fillStyle = VI.red; c.fillRect(160, 490, 50, 50); txt(c, '✓', 169, 530, '700 40px InterTight', '#fff', { pass: true }); txt(c, 'Protected: no concession', 230, 530, '500 42px InterTight', VI.t, { id: 's1b' }); viTag(c, 'OUTLOOK INDIA (GOYAL) · 15 DEC 2026', 160, 660); flashIn(c, gt, a); }
      if (gt > b) { c.fillStyle = VI.p; c.fillRect(1000, 300, 800, 400); c.strokeStyle = VI.red; c.strokeRect(1000, 300, 800, 400); txt(c, 'SOYBEAN OIL', 1040, 420, '700 96px Oswald', VI.red, { id: 's2' }); txt(c, 'On the Feb 2026 concession list', 1040, 530, '500 42px InterTight', VI.t, { id: 's2b' }); viTag(c, 'WHITE HOUSE JOINT STATEMENT · 6 FEB 2026', 1040, 660); flashIn(c, gt, b); }
      if (gt > ch('p1_43', 3).t0) { txt(c, 'Is that still in the deal? The text would tell us.', 120, 820, 'italic 500 60px SerifIt', VI.t, { id: 'q43' }); viTag(c, 'OPINION', 120, 890); } }],
    [L0('p1_44'), L0('p1_46'), (c, lt) => { txt(c, 'SAMYUKT KISAN MORCHA · 8 DEC 2026', 120, 190, '700 64px Oswald', VI.t, { id: 'skm' });
      const rows = [['Nationwide protests at district centres', true], ['Place the draft agreement before Parliament', true]];
      rows.forEach(([s], i) => { const at = L0('p1_44') + 1.5 + i * 2.6; if (gt < at) return; c.fillStyle = VI.p; c.fillRect(120, 260 + i * 170, 1680, 140); txt(c, s, 170, 350 + i * 170, '600 58px InterTight', VI.t, { id: 'sk' + i }); });
      viTag(c, 'DECCAN HERALD · 8 DEC 2026', 120, 630);
      if (gt > L0('p1_45') + .8) { c.strokeStyle = VI.red; c.lineWidth = 4; c.beginPath(); c.moveTo(120, 700); c.lineTo(900, 700); c.stroke(); txt(c, 'THE SLOGANS: OVERHEATED', 120, 790, '700 64px Oswald', VI.t2, { id: 'ov' }); }
      if (gt > L0('p1_45') + 3.2) { circle(c, 1380, 520, 150, gt, L0('p1_45') + 3.2); txt(c, 'THE REQUEST: FAIR', 1000, 790, '700 64px Oswald', VI.red, { id: 'fr' }); }
      if (gt > L0('p1_45') + .8) viTag(c, 'OPINION', 120, 860); }],
    [L0('p1_46'), 9999, (c, lt) => { c.fillStyle = '#050506'; c.fillRect(0, 0, W, H); const a = L0('p1_46') + 1.2; if (gt < a) { c.fillStyle = VI.red; c.beginPath(); c.arc(960, 470, 10, 0, 7); c.fill(); } if (gt > a) { const k = back((gt - a) / .3); c.save(); c.translate(960, 470); c.scale(k, k); txt(c, '$500 BN', 0, 60, '700 220px Oswald', VI.t, { align: 'center', pass: true }); c.restore(); reg('f500', '$500 BN', 600, 360, 1320, 560); }
      if (gt > ch('p1_46', 2).t0) txt(c, 'PART 2 →', 960, 720, '600 40px PlexMono', VI.red, { align: 'center', track: 8, id: 'p2' }); }],
  ];
  runShots(ctx, gt, shots);
  if (gt < L0('p1_34')) chapter(ctx, gt, 3, line('p1_33').sub, L0('p1_33'));
  subtitles(ctx, gt); bug(ctx);
}

export const P1 = { runShots, photo, bottomGrad, topGrad, clip, still, print, claim, freeze, quoteBig, ch, viGround, viTag, flashIn, paper, circle, panelImg, board, claimCard, VI, YEL, INK };
import { SECTIONS2 } from './sections2.js';
export const SECTIONS = { S1, S2, S3, S4 };
export function drawSection(ctx, gt, sec) {
  (SECTIONS[sec.id] || SECTIONS2[sec.id])(ctx, gt);
  const nxt = TL.sections[TL.sections.findIndex(s => s.id === sec.id) + 1];
  wipe(ctx, gt, sec, c => { const n = nxt && gt > sec.t1 - .4 ? TL.sections.indexOf(nxt) : TL.sections.indexOf(sec);
    txt(c, String(n), 960, 640, '700 360px Oswald', 'rgba(255,255,255,.9)', { align: 'center', pass: true }); });
}
