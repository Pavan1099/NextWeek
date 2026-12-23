// Part 2 sections for 2026-12-23-chinakuri-mine: S5 dataviz, S6 kino-montage, S7 caption-news.
import { W, H, C, clamp, lerp, eo, eio, back, hash, img, frame, cover, txt, wrap, reg, TL, line, L0, L1, CLIPS,
  subtitles, tag, footTag, srcTag, bug, chapter, wipe } from './common.js';
import { runShots, photo, bottomGrad, topGrad, still, print, claim, hookNumber, ledger, freeze, grid3, lowerThird, quoteBig, ch,
  NP, stamp, YEL, INK, RED } from './kit.js';
import { K, AX, ground, texture, shake, band, windowPic, ktag, block, digits, flashK, ring, stair } from './kino.js';
import { TAG as TAG1, clipWin } from './chin1.js';

const MSHA = 'US MINE-SAFETY TRAINING FILM';
const TAG = Object.assign({}, TAG1, {
  lampwalk: `FILE · MINER WALKING A HEADING · ${MSHA} · 1994 · MSHA (PD)`,
  lampdark: `FILE · CAP LAMP IN A DARK HEADING · ${MSHA} · 1994 · MSHA (PD)`,
  board2: `FILE · FIRE BOSS ON HIS PRE-SHIFT GAS CHECK · ${MSHA} · 1994 · MSHA (PD)`,
  gear: `FILE · MINER AT UNDERGROUND EQUIPMENT · ${MSHA} · 1994 · MSHA (PD)`,
  crew2: `FILE · MINERS UNDERGROUND · ${MSHA} · 1998 · MSHA (PD)`,
  miner3: `FILE · MINER UNDERGROUND · ${MSHA} · 1994 · MSHA (PD)`,
  resgrp: `FILE · US MINE INSPECTORS AND RESCUE TEAMS · ${MSHA} · 1998 · MSHA (PD)`,
  resug: `FILE · RESCUE TEAMS UNDERGROUND · ${MSHA} · 1998 · MSHA (PD)`,
  ulights: `FILE · MINERS' CAP LAMPS UNDERGROUND · ${MSHA} · 1998 · MSHA (PD)`,
  insp: `FILE · US MINE INSPECTORS UNDERGROUND · ${MSHA} · 1998 · MSHA (PD)`,
  pm_vcw: "PHOTO · PM'S REVIEW MEETING ON THE CHINAKURI BLAST · 18 DEC 2026 · PMO INDIA, CC BY 4.0",
  coal_train: 'FILE · COAL TRAIN, INDIAN RAILWAYS · CC0',
  mock_6143: 'FILE · MOCK-UP COAL MINE · BIRLA MUSEUM, KOLKATA · 2010 · B. GANGULY, CC BY 3.0',
  mock_6159: 'FILE · MOCK-UP COAL MINE · BIRLA MUSEUM, KOLKATA · 2010 · B. GANGULY, CC BY 3.0',
  mock_wagon: 'FILE · MOCK-UP MINE WAGON · BIRLA MUSEUM, KOLKATA · 2010 · B. GANGULY, CC BY 3.0',
  sing_pit: 'ARCHIVE · SINGARENI COLLIERIES, TELANGANA · 1928 · NOT THE MINES NAMED (PD)',
  sing_belt: 'ARCHIVE · COAL-PICKING BELT, SINGARENI · 1928 · (PD)',
  asn_police: 'FILE · ASANSOL–DURGAPUR POLICE COMMISSIONERATE, ASANSOL · 2026 · PINAKPANI, CC BY 4.0',
  asn_circuit: 'FILE · ASANSOL · 2025 · PINAKPANI, CC BY 4.0',
  asn_court: 'FILE · COURT BUILDING, ASANSOL · 2026 · PINAKPANI, CC BY 4.0',
});
const has = n => !!CLIPS[n];
const has0 = n => (window.IMGS || []).includes(n);
const chap = (ctx, gt, id) => { const L = line(id); if (L.chapter) chapter(ctx, gt, L.chapter.n, L.chapter.title, L.t0); };
const opinion = (ctx, a = 1, x = 56, y = 92) => tag(ctx, 'OPINION', x, y, 'source', { alpha: a });
const capL = (ctx, gt, id, parts, o = {}) => claim(ctx, gt, L0(id) + (o.d || .2), parts, { hold: (o.until ?? L1(id) + line(id).gap) - L0(id) - (o.d || .2), size: o.size || 84, y: o.y || 880 });
const last = id => ch(id, line(id).chunks.length - 1);

// ===================== dataviz kit: one cream sheet, ink, red/blue pencil =====================
const DV = { paper: '#F3ECDD', ink: '#2A251F', grey: '#B9AE9A', red: '#C23A2E', blue: '#2E5C9A', tape: 'rgba(236,224,170,.82)' };
function sheet(ctx, cam = { x: 0, y: 0, z: 1 }) {
  ctx.fillStyle = DV.paper; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(cam.z, cam.z); ctx.translate(-W / 2 - cam.x, -H / 2 - cam.y);
  ctx.fillStyle = 'rgba(42,37,31,.10)';
  for (let x = -200; x < W + 200; x += 48) for (let y = -200; y < H + 200; y += 48) { ctx.beginPath(); ctx.arc(x, y, 1.6, 0, 7); ctx.fill(); }
  ctx.restore(); texture(ctx);
}
// the pencil: only its tip end shows, from the lower right; blue half / red half
function pencil(ctx, x, y, lead = 'red', lift = 0) {
  const ang = -2.45, L = 420, wdt = 26;
  ctx.save(); ctx.translate(x + 10 + lift * 8, y + 14 + lift * 10); ctx.fillStyle = `rgba(42,37,31,${.18 - lift * .08})`; ctx.rotate(ang + Math.PI);
  ctx.fillRect(40, -wdt / 2, L, wdt); ctx.restore();
  ctx.save(); ctx.translate(x, y - lift * 18); ctx.rotate(ang + Math.PI);
  ctx.fillStyle = '#E8C9A0'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(70, -wdt / 2); ctx.lineTo(70, wdt / 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lead === 'red' ? DV.red : DV.blue; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(18, -4); ctx.lineTo(18, 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lead === 'red' ? '#B5332A' : '#2C5590'; ctx.fillRect(70, -wdt / 2, L / 2, wdt);
  ctx.fillStyle = lead === 'red' ? '#2C5590' : '#B5332A'; ctx.fillRect(70 + L / 2, -wdt / 2, L / 2, wdt);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(70, -wdt / 2 + 4, L, 6);
  ctx.restore();
}
// handwriting written on over dur; returns tip position
function hand(ctx, s, x, y, t, t0, { col = DV.ink, size = 46, dur = null, id = 'hand', align = 'left' } = {}) {
  if (t < t0) return null; dur = dur ?? Math.max(.5, s.length * .045);
  const k = clamp((t - t0) / dur), n = Math.ceil(k * s.length), sub = s.slice(0, n);
  const f = `600 ${size}px Caveat`; ctx.font = f; const fw = ctx.measureText(s).width; const x0 = align === 'center' ? x - fw / 2 : align === 'right' ? x - fw : x;
  ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.fillText(sub, x0, y);
  reg(id, s, x0, y - size * .8, x0 + fw, y + size * .25);
  return k < 1 ? [x0 + ctx.measureText(sub).width, y - size * .2] : null;
}
// pinned print: a real photo or clip frame, taped to the sheet, natural colour
function pinned(ctx, src, x, y, w, h, rot, t, t0, { clipT = null, fx = .5, fy = .5, tagS = null } = {}) {
  const k = eo((t - t0) / .35); if (k <= 0) return;
  ctx.save(); ctx.translate(x + w / 2, y + h / 2 + (1 - k) * 60); ctx.rotate(rot); ctx.globalAlpha = k;
  ctx.shadowColor = 'rgba(40,30,20,.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; ctx.fillStyle = '#FCFAF4'; ctx.fillRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28); ctx.shadowColor = 'transparent';
  const im = clipT !== null ? frame(src, clipT) : photo(src); cover(ctx, im, -w / 2, -h / 2, w, h, { fx, fy });
  ctx.fillStyle = DV.tape; ctx.save(); ctx.translate(-w / 2 + 30, -h / 2 - 8); ctx.rotate(-.5); ctx.fillRect(-50, -14, 100, 28); ctx.restore();
  ctx.save(); ctx.translate(w / 2 - 30, -h / 2 - 8); ctx.rotate(.5); ctx.fillRect(-50, -14, 100, 28); ctx.restore();
  ctx.restore();
  if (tagS && k > .6) { ctx.font = '600 15px PlexMono'; const lines = wrap(ctx, tagS, w + 20, '600 15px PlexMono'); lines.forEach((l, i) => txt(ctx, l, x - 10, y + h + 42 + i * 20, '600 15px PlexMono', '#6B6152', { pass: true })); }
}
// the one rupee scale (lakh): x = X0 + v * SX
const X0 = 430, SX = 1260 / 160;
const xs = v => X0 + v * SX;
function axis(ctx, t, t0, y = 820) {
  const k = eo((t - t0) / .8); if (k <= 0) return;
  ctx.strokeStyle = DV.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X0, y); ctx.lineTo(X0 + 1260 * k, y); ctx.stroke();
  [[0, '0'], [40, '₹40 L'], [80, '₹80 L'], [100, '₹1 CR'], [150, '₹1.5 CR']].forEach(([v, s]) => { if (xs(v) > X0 + 1260 * k) return; ctx.fillStyle = DV.ink; ctx.fillRect(xs(v) - 1.5, y, 3, 14); txt(ctx, s, xs(v), y + 46, '600 22px PlexMono', '#5A5144', { align: 'center', pass: true }); });
  ctx.strokeStyle = 'rgba(42,37,31,.14)'; ctx.lineWidth = 2; [40, 80, 100, 150].forEach(v => { if (xs(v) > X0 + 1260 * k) return; ctx.setLineDash([4, 8]); ctx.beginPath(); ctx.moveTo(xs(v), 250); ctx.lineTo(xs(v), y); ctx.stroke(); ctx.setLineDash([]); });
  reg('axis', '₹0 ₹40 L ₹80 L ₹1 CR ₹1.5 CR', X0, y, X0 + 1260, y + 50, true);
}
// a bar drawn by the pencil from v0..v1 (range part hatched); returns tip
function bar(ctx, y, v1, t, t0, { v0 = null, col = DV.ink, label = '', val = '', hgt = 74, dashed = false, dur = .9 } = {}) {
  const k = eo((t - t0) / dur); if (k <= 0) return null;
  const end = v0 === null ? v1 : v0, xe = xs(end * k);
  ctx.save();
  if (dashed) { ctx.setLineDash([12, 8]); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.strokeRect(X0, y, xe - X0, hgt); ctx.setLineDash([]); }
  else { ctx.fillStyle = col; ctx.fillRect(X0, y, xe - X0, hgt); }
  if (v0 !== null && t > t0 + dur) {   // range: hatched from v0 to v1
    const kk = eo((t - t0 - dur) / .6), xr = xs(lerp(v0, v1, kk));
    ctx.save(); ctx.beginPath(); ctx.rect(xs(v0), y, xr - xs(v0), hgt); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = 6;
    for (let i = -20; i < 60; i++) { ctx.beginPath(); ctx.moveTo(xs(v0) + i * 18, y + hgt); ctx.lineTo(xs(v0) + i * 18 + hgt, y); ctx.stroke(); } ctx.restore();
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(xs(v0), y, xr - xs(v0), hgt);
  }
  ctx.restore();
  txt(ctx, label, X0 - 30, y + hgt / 2 + 12, '700 34px Oswald', col === DV.red ? DV.red : DV.ink, { align: 'right', id: 'bl' + y });
  const done = t > t0 + dur + (v0 !== null ? .6 : 0);
  if (done && val) txt(ctx, val, xs(v1) + 24, y + hgt / 2 + 16, '800 48px InterTight', col === DV.red ? DV.red : DV.ink, { id: 'bv' + y });
  return done ? null : [xe, y + hgt / 2];
}
function headline(ctx, s, sub = '') { txt(ctx, s, 120, 170, '700 64px Newsreader', DV.ink, { id: 'dvh' }); if (sub) txt(ctx, sub, 120, 214, '600 20px PlexMono', '#6B6152', { id: 'dvhs', track: 2 }); }
// unfinished ring round a mark (pencil leader end)
function pring(ctx, x, y, r, t, t0, col = DV.red) { const k = eo((t - t0) / .45); if (k <= 0) return; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, y, r * 1.25, r, -.1, .3, .3 + k * Math.PI * 1.85); ctx.stroke(); }
function strike(ctx, x0, y0, x1, y1, t, t0, col = DV.ink) { const k = eo((t - t0) / .35); if (k <= 0) return; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, k), lerp(y0, y1, k)); ctx.stroke(); }
function waffle(ctx, t, t0, x, y, { cell = 46, gap = 8, red = 50, label = '' } = {}) {
  for (let i = 0; i < 100; i++) { const k = eo((t - t0 - i * .012) / .2); if (k <= 0) continue; const cx = x + (i % 10) * (cell + gap), cy = y + Math.floor(i / 10) * (cell + gap);
    ctx.save(); ctx.globalAlpha = k; if (i < red) { ctx.fillStyle = DV.red; ctx.fillRect(cx, cy, cell, cell); } else { ctx.strokeStyle = DV.ink; ctx.lineWidth = 2; ctx.strokeRect(cx + 1, cy + 1, cell - 2, cell - 2); } ctx.restore(); }
}

// ===================== S5 two prices for a life (dataviz) =====================
function S5(ctx, gt) {
  const T = (id, k = 0) => ch(id, k).t0;
  let tip = null, lead = 'red';
  const chart = (c, g, o = {}) => {   // the chart as built so far
    sheet(c); headline(c, 'WHAT A FAMILY GETS', 'LIFE COVER / PAYOUT FOR ONE MINER WHO DIES · ₹ LAKH, ONE SCALE');
    axis(c, g, L0('p2_02') + .6);
    const r1 = bar(c, 300, 150, g, T('p2_03') + 1.2, { v0: 100, col: DV.ink, label: 'PERMANENT', val: '₹1–1.5 CR' });
    const r2 = bar(c, 400, 40, g, L0('p2_04') + .3, { col: DV.red, label: 'CONTRACT', val: '₹40 LAKH' });
    tip = r1 || r2 || tip;
    if (g > L0('p2_03')) { txt(c, 'MINISTER IN THE RAJYA SABHA · 22 DEC 2026', X0, 284, '600 18px PlexMono', '#6B6152', { id: 'ra', track: 1 }); }
    if (g > L0('p2_05') + .3) {
      txt(c, 'EARLIER PARLIAMENT ANSWER, VIA THE WIRE', X0, 534, '600 18px PlexMono', '#6B6152', { id: 'rb', track: 1 });
      const r3 = bar(c, 550, 127, g, T('p2_06', 0) + .4, { col: DV.ink, label: 'CIL EMPLOYEE', val: '₹1.27 CR', hgt: 64 });
      const r4 = bar(c, 640, 65, g, T('p2_06', 1) + .3, { col: DV.red, label: 'CONTRACT', val: '₹65 LAKH', hgt: 64 });
      tip = r3 || r4 || tip;
    }
    if (o.topup && g > L0('p2_09') + 2.2) { const r5 = bar(c, 730, 99, g, L0('p2_09') + 2.2, { col: DV.blue, label: 'THIS TIME ONLY', val: '+₹99 LAKH', dashed: true, hgt: 56 }); tip = r5 || tip; if (r5) lead = 'blue'; }
  };
  const shots = [
    [0, L0('p2_02'), (c, lt, d) => { still(c, 'pm_vc', lt, d, { z0: 1.05, dz: .06, fx: .3, fy: .3 }); bottomGrad(c, .7, 420); footTag(c, TAG.pm_vc);
      if (gt > T('p2_01', 1) - .2) { c.save(); c.translate(1180, 300); c.rotate(.025); c.fillStyle = '#FCFAF4'; c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 30; c.fillRect(0, 0, 600, 330); c.restore();
        c.save(); c.translate(1180, 300); c.rotate(.025); c.fillStyle = DV.tape; c.fillRect(250, -14, 100, 28); c.restore();
        c.save(); c.translate(1180, 300); c.rotate(.025);
        hand(c, '36 bodies brought out', 40, 110, gt, T('p2_01', 1) + .1, { size: 56, id: 'u1' }); hand(c, '~20 still feared trapped', 40, 200, gt, T('p2_01', 1) + 1.6, { size: 56, col: DV.red, id: 'u2' });
        txt(c, 'BY 23 DEC 2026 · PTI', 40, 280, '600 18px PlexMono', '#6B6152', { id: 'u3', track: 2 }); c.restore();
        srcTag(c, 'PTI VIA DECCAN HERALD · 23 DEC 2026'); } }],
    [L0('p2_02'), L0('p2_07'), (c, lt, d, g) => { chart(c, g); if (g < L0('p2_03') + .8) pinned(c, 'reddy_guwahati', 1240, 300, 520, 300, .03, g, L0('p2_02') + .2, { fx: .3, fy: .3, tagS: TAG.reddy_guwahati });
      if (g > L0('p2_02') && g < L0('p2_05')) srcTag(c, 'DECCAN HERALD / PTI · 22 DEC 2026', 1, 240);
      if (g > L0('p2_05')) srcTag(c, 'THE WIRE · 20 DEC 2026', 1, 240); }],
    [L0('p2_07'), L0('p2_08'), (c, lt, d, g) => { chart(c, g); opinion(c, 1, 56, 240);
      pring(c, xs(40) + 140, 437, 70, g, L0('p2_07') + .1); pring(c, xs(65) + 140, 672, 66, g, T('p2_07', 1) - .2);
      const p = hand(c, 'Same mine. Same gas. Same blast.', 1110, 455, g, L0('p2_07') + .2, { size: 54, col: DV.blue, id: 'sm', dur: 1.6 }) ; if (p) { tip = p; lead = 'blue'; }
      hand(c, '≈ half the price', 1280, 700, g, T('p2_07', 1) + .2, { size: 54, col: DV.red, id: 'hp' }); }],
    [L0('p2_08'), L0('p2_09'), (c, lt) => { clipWin(c, 'lampwalk', lt, { from: 0 }); footTag(c, TAG.lampwalk); opinion(c); }],
    [L0('p2_09'), L0('p2_11'), (c, lt, d, g) => { chart(c, g, { topup: true }); srcTag(c, 'THE WIRE · OPEN · 20 DEC · DECCAN HERALD · 22 DEC 2026', 1, 240);
      if (g > L0('p2_10')) { opinion(c, 1, 56, 286); pring(c, xs(99) + 170, 758, 60, g, L0('p2_10') + .2, DV.red); const p = hand(c, 'why this time?', 1500, 690, g, L0('p2_10') + .3, { size: 56, col: DV.red, id: 'wt' }); if (p) tip = p; } }],
    [L0('p2_11'), L0('p2_12'), (c, lt, d) => { clipWin(c, 'miner3', lt, { from: 0 }); footTag(c, TAG.miner3); opinion(c); }],
    [L0('p2_12'), L0('p2_13'), (c, lt, d, g) => { chart(c, g, { topup: true }); opinion(c, 1, 56, 240); strike(c, X0 - 10, 758, xs(99) + 330, 758, g, L0('p2_12') + .4, DV.ink);
      pring(c, xs(40) + 140, 437, 70, g, L0('p2_12') + .2); const p = hand(c, 'no headline, no top-up', 1110, 455, g, L0('p2_12') + .3, { size: 54, col: DV.red, id: 'nh' }); if (p) tip = p; }],
    [L0('p2_13'), L0('p2_14'), (c, lt, d, g) => { sheet(c); headline(c, 'WHO DIES IN INDIA’S COAL MINES', 'SHARE OF COAL-MINE DEATHS · CONTRACT WORKERS · EVERY YEAR SINCE 2023');
      waffle(c, g, L0('p2_13') + .3, 160, 300, { red: 53 });
      const k = eo((g - T('p2_13', 1)) / .5); if (k > 0) { c.strokeStyle = DV.ink; c.lineWidth = 5; c.beginPath(); c.moveTo(150, 300 + 5 * 54 - 4); c.lineTo(150 + 540 * k, 300 + 5 * 54 - 4); c.stroke(); txt(c, '50%', 720, 300 + 5 * 54 + 8, '700 40px Oswald', DV.ink, { id: 'w50' }); }
      if (g > T('p2_13', 1) + .3) { txt(c, 'MORE THAN HALF', 900, 470, '700 110px Oswald', DV.red, { id: 'mth' }); txt(c, 'were contract workers,', 900, 540, '600 46px InterTight', DV.ink, { id: 'mth2' }); txt(c, 'every year since 2023', 900, 600, '600 46px InterTight', DV.ink, { id: 'mth3' });
      }
      txt(c, 'ILLUSTRATIVE: 53 OF 100 = THE LOWEST REPORTED YEAR', 160, 860, '600 17px PlexMono', '#6B6152', { pass: true });
      srcTag(c, 'AL JAZEERA · 14 DEC · REUTERS · 17 DEC 2026', 1, 240); }],
    [L0('p2_14'), L0('p2_15'), (c, lt, d, g) => { sheet(c); headline(c, 'THE MEN TRAPPED AT CHINAKURI', 'EACH MARK = ONE MAN · 58 ON THE LIST OF 16 DEC');
      for (let i = 0; i < 58; i++) { const k = eo((g - L0('p2_14') - .2 - i * .02) / .2); if (k <= 0) continue; const cx = 200 + (i % 15) * 100, cy = 320 + Math.floor(i / 15) * 110; c.globalAlpha = k; c.strokeStyle = DV.red; c.lineWidth = 5; c.beginPath(); c.arc(cx, cy, 30, 0, 7); c.stroke(); c.fillStyle = DV.red; c.beginPath(); c.arc(cx, cy, 10, 0, 7); c.fill(); c.globalAlpha = 1; }
      const p = hand(c, 'unions: every one a contract worker', 200, 800, g, L0('p2_14') + .6, { size: 58, col: DV.red, id: 'uc' }); if (p) tip = p;
      srcTag(c, 'UNIONS, VIA THE WIRE · 20 DEC 2026', 1, 240); }],
    [L0('p2_15'), L0('p2_16'), (c, lt, d) => { still(c, 'asn_police', lt, d, { z0: 1.02, dz: .06, fy: .4 }); footTag(c, TAG.asn_police); srcTag(c, 'AL JAZEERA · 22 DEC · IANS VIA TELANGANA TODAY · 22 DEC 2026'); }],
    [L0('p2_16'), L0('p2_17'), (c, lt, d, g) => { sheet(c); headline(c, 'WHAT THE FAMILIES ASKED FOR', 'OUTSIDE ASANSOL DISTRICT HOSPITAL · DEC 2026');
      pinned(c, 'jharia_pit', 1240, 300, 540, 360, -.03, g, L0('p2_16') + .1, { tagS: TAG.jharia_pit });
      const p1 = hand(c, 'a permanent job for one family member', 140, 420, g, L0('p2_16') + .4, { size: 58, col: DV.ink, id: 'j1' }); const p2 = hand(c, 'with Coal India — not with a contractor', 140, 520, g, T('p2_16', 1), { size: 58, col: DV.red, id: 'j2' }); tip = p2 || p1;
      srcTag(c, 'PTI VIA DECCAN HERALD · 23 DEC · IANS · 22 DEC 2026', 1, 240); }],
    [L0('p2_17'), L0('p2_18'), (c, lt, d, g) => { sheet(c); headline(c, '23 DECEMBER', 'EASTERN COALFIELDS AGREES');
      c.save(); c.translate(220, 300); c.rotate(-.015); c.fillStyle = '#FCFAF4'; c.shadowColor = 'rgba(40,30,20,.3)'; c.shadowBlur = 24; c.fillRect(0, 0, 1480, 380); c.shadowColor = 'transparent';
      txt(c, 'PTI · 23 DEC 2026', 40, 60, '600 20px PlexMono', '#6B6152', { pass: true, track: 2 });
      ['ECL agreed to “permanent employment to an eligible', 'dependent of each deceased worker”'].forEach((s, i) => txt(c, s, 40, 160 + i * 80, '500 58px Newsreader', DV.ink, { id: 'pq' + i }));
      const k = eo((g - T('p2_17', 1) - .3) / .6); if (k > 0) { c.fillStyle = DV.red; c.fillRect(440, 180, 920 * k, 6); }
      c.restore(); srcTag(c, 'PTI VIA DECCAN HERALD / DECCAN CHRONICLE · 23 DEC 2026', 1, 240); }],
    [L0('p2_18'), L0('p2_20'), (c, lt, d, g) => { sheet(c); headline(c, 'A JOB FOR THE FAMILY', ''); opinion(c, 1, 56, 240);
      pinned(c, 'jharia_view', 1300, 300, 480, 320, .03, g, L0('p2_18') + .1, { tagS: TAG.jharia_view });
      txt(c, 'PERMANENT WORKER’S FAMILY', 160, 360, '700 44px Oswald', DV.ink, { id: 'pf' }); const p1 = hand(c, 'by right', 160, 440, g, L0('p2_19') + .2, { size: 64, col: DV.blue, id: 'br' });
      txt(c, 'CONTRACT WORKER’S FAMILY', 160, 600, '700 44px Oswald', DV.red, { id: 'cf' }); const p2 = hand(c, 'after a sit-in, beside the body', 160, 680, g, T('p2_18', 1) - .1, { size: 64, col: DV.red, id: 'si' });
      tip = p2 || p1; if (p1) lead = 'blue'; }],
    [L0('p2_20'), L0('p2_21'), (c, lt) => { clipWin(c, 'ulights', lt * .5, {}); footTag(c, TAG.ulights); opinion(c); }],
    [L0('p2_21'), 9999, (c, lt, d, g) => { chart(c, g, { topup: false }); opinion(c, 1, 56, 240);
      if (g > T('p2_21', 0) + .5) { pring(c, xs(40) + 140, 437, 70, g, T('p2_21', 0) + .5); pring(c, xs(65) + 140, 672, 66, g, T('p2_21', 0) + .8); }
      const p = hand(c, 'cheapest life = cheapest way to run it', 1110, 455, g, T('p2_21', 1) + .2, { size: 46, col: DV.red, id: 'cl' }); if (p) tip = p;
      if (g > L0('p2_22')) hand(c, 'the rules reward it', 1280, 700, g, T('p2_22', 1), { size: 58, col: DV.red, id: 'rr' }); }],
  ];
  runShots(ctx, gt, shots);
  if (tip) pencil(ctx, tip[0], tip[1], lead, 0);
  chap(ctx, gt, 'p2_01');
  subtitles(ctx, gt); bug(ctx);
  wipe(ctx, gt, window.SEC, carry40);
}

// ===================== S6 the case against us (kino-montage) =====================
function S6(ctx, gt) {
  const T = (id, k = 0) => ch(id, k).t0;
  const shots = [
    [L0('p2_24') - 1, L0('p2_25'), (c, lt, d, g) => { ground(c, 'paper'); windowPic(c, g, g - lt, has0('coal_train') ? 'coal_train' : 'dhanbad_mine', 760, 120, 1060, 640, { skew: 60, from: 1, tag: has0('coal_train') ? TAG.coal_train : TAG.dhanbad_mine, dur: d });
      band(c, g, L0('p2_24') + .5, 820, 820, 1250, 120, K.red, { text: 'INDIA STILL IMPORTS COAL', size: 62, id: 'b24' }); }],
    [L0('p2_25'), L0('p2_26'), (c, lt, d, g) => { ground(c, 'ink'); windowPic(c, g, L0('p2_25'), 'open_mines', 120, 120, 820, 560, { skew: -40, from: -1, tag: TAG.open_mines, dur: d });
      block(c, g, T('p2_25', 1) - .2, '“TO MINIMIZE THE IMPORT', 1000, 420, { size: 60, col: K.red, from: 1, id: 'q1' }); block(c, g, T('p2_25', 1) + .1, 'OF THERMAL COAL”', 1000, 520, { size: 60, col: K.red, from: 1, id: 'q2' });
      ktag(c, 'PIB · MINISTRY OF COAL · 6 MAY 2022', 1000, 580); }],
    [L0('p2_26'), L0('p2_27'), (c, lt, d, g) => { ground(c, 'paper'); windowPic(c, g, L0('p2_26'), has('thermal') ? 'thermal' : 'jharia_pit', 140, 140, 1640, 640, { skew: 0, from: -1, tag: has('thermal') ? TAG.thermal : TAG.jharia_pit, dur: d });
      if (g > T('p2_26', 1)) { band(c, g, T('p2_26', 1), 1100, 720, 1300, 110, K.ink, { text: 'THE COAL BEHIND YOUR FAN', size: 56, from: 1, id: 'b26' }); opinion(c); } }],
    [L0('p2_27'), L0('p2_28'), (c, lt, d, g) => { ground(c, 'paper'); windowPic(c, g, L0('p2_27'), 'dhanbad_mine', 1060, 140, 740, 620, { skew: 40, from: 1, tag: TAG.dhanbad_mine, dur: d });
      shake(c, g, T('p2_27', 0) + 1.6, 12); digits(c, g, T('p2_27', 0) + 1.4, '380', 140, 560, { size: 380, id: 'd380' }); block(c, g, T('p2_27', 0) + 2.0, 'MILLION TONNES', 150, 680, { size: 64, id: 'mt' }); ktag(c, 'PIB · 6 MAY 2022 · EXTRACTABLE RESERVE, 20 MINES', 150, 740); }],
    [L0('p2_28'), L0('p2_29'), (c, lt, d, g) => { ground(c, 'ink'); windowPic(c, g, L0('p2_28'), has0('mock_6159') ? 'mock_6159' : 'open_mines', 160, 120, 1600, 620, { skew: -50, from: -1, fx: .7, tag: has0('mock_6159') ? TAG.mock_6159 : TAG.open_mines, dur: d });
      block(c, g, L0('p2_28') + .6, 'GIVEN UP ON', 200, 880, { size: 76, col: K.red, id: 'gu' }); if (g > T('p2_28', 1)) block(c, g, T('p2_28', 1), 'LOWER COSTS MIGHT WORK', 760, 880, { size: 60, col: K.paper, tcol: K.ink, from: 1, id: 'lc' }); opinion(c, 1, 56, 92); }],
    [L0('p2_29'), L0('p2_30'), (c, lt, d, g) => { ground(c, 'paper'); windowPic(c, g, L0('p2_29'), 'raniganj_temple', 120, 100, 1680, 680, { from: 1, tag: TAG.raniganj_temple, dur: d });
      band(c, g, T('p2_29', 1) - .3, 1100, 790, 1250, 110, K.red, { text: 'WORK — OR LEAVE HOME', size: 58, id: 'b29' }); opinion(c); }],
    [L0('p2_30'), L0('p2_31'), (c, lt, d, g) => { ground(c, 'red'); texture(c); shake(c, g, T('p2_30', 1), 14);
      band(c, g, T('p2_30', 1) - .1, 960, 460, 2300, 200, K.ink, { text: 'STATE OWNERSHIP ≠ SAFE', size: 104, id: 'b30' }); }],
    [L0('p2_31'), L0('p2_34'), (c, lt, d, g) => { ground(c, 'paper'); windowPic(c, g, L0('p2_31'), 'jharia_view', 120, 90, 560, 400, { from: 1, tag: 'FILE · JHARIA COALFIELD, NEAR DHANBAD · 2013 · IAP, CC BY 2.0', tagY: 504, dur: 15 });
      stair(c, g, [{ at: L0('p2_31') + .3, year: '1975', label: 'CHASNALA · 375 DEAD' }, { at: L0('p2_32') + .3, year: '1995', label: 'GASLITAND · 60+ DEAD' }, { at: L0('p2_33') + .2, year: '2006', label: 'BHATDIH · 50 DEAD' }]);
      if (g > L0('p2_32')) ktag(c, 'STATE-OWNED: BHARAT COKING COAL', 710, 820);
      ktag(c, 'THE FEDERAL · 16 DEC · AL JAZEERA · 14 DEC 2026', 120, 980 - 80); }],
    [L0('p2_34'), L0('p2_35'), (c, lt, d, g) => { ground(c, 'ink'); windowPic(c, g, L0('p2_34'), 'swarup', 1000, 120, 800, 540, { skew: 40, from: 1, fx: .3, tag: TAG.swarup, dur: d });
      block(c, g, L0('p2_34') + .5, 'NATIONALISE', 120, 330, { size: 96, col: K.paper, tcol: K.ink, id: 'n1' }); block(c, g, L0('p2_34') + .8, 'EVERYTHING?', 120, 460, { size: 96, col: K.paper, tcol: K.ink, id: 'n2' });
      if (g > T('p2_34', 1)) { shake(c, g, T('p2_34', 1) + .2, 10); block(c, g, T('p2_34', 1) + .2, 'HISTORY SAYS NO', 120, 640, { size: 84, col: K.red, id: 'n3' }); } opinion(c, 1, 56, 92); }],
    [L0('p2_35'), L0('p2_36'), (c, lt, d, g) => { ground(c, 'paper'); const im = frame('board2', lt); c.save(); c.beginPath(); c.rect(980, 120, 840, 630); c.clip(); cover(c, im, 980, 120, 840, 630); c.restore(); c.strokeStyle = K.ink; c.lineWidth = 8; c.strokeRect(980, 120, 840, 630); ktag(c, TAG.board2, 980, 770);
      block(c, g, T('p2_35', 1) + .1, 'OWNERSHIP ISN’T WHAT KILLS', 120, 300, { size: 54, col: K.ink, id: 'ow' });
      ['GAS', 'BAD AIR', 'NOBODY CHECKING'].forEach((s, i) => { block(c, g, T('p2_35', 1) + .5 + i * .35, s, 120, 460 + i * 130, { size: 92, col: i === 2 ? K.red : K.ink, id: 'kk' + i }); }); opinion(c); }],
    [L0('p2_36'), L0('p2_38'), (c, lt, d, g) => { ground(c, 'ink'); windowPic(c, g, L0('p2_36'), 'pm_vc', 140, 120, 1640, 600, { fx: .3, fy: .3, from: -1, tag: TAG.pm_vcw, dur: 10 });
      if (g < L0('p2_37')) { opinion(c, 1, 56, 92); block(c, g, T('p2_36', 1), 'I COULD BE WRONG', 160, 880, { size: 72, col: K.paper, tcol: K.ink, id: 'cbw' }); }
      else { block(c, g, L0('p2_37') + .2, 'METHANE: SUSPECTED', 160, 880, { size: 70, col: K.paper, tcol: K.ink, id: 'ms' }); shake(c, g, T('p2_37', 1), 10); block(c, g, T('p2_37', 1), 'NOT CONFIRMED', 1000, 880, { size: 70, col: K.red, from: 1, id: 'nc' }); ktag(c, 'OUTLOOK · AL JAZEERA · DEC 2026', 160, 930); } }],
    [L0('p2_38'), L0('p2_39'), (c, lt, d, g) => { ground(c, 'paper'); texture(c); band(c, g, L0('p2_38') + .3, 960, 380, 2300, 150, K.ink, { text: 'IT DEFENDS THE IDEA', size: 80, id: 'b38a' });
      band(c, g, T('p2_38', 1) + .3, 960, 620, 2300, 150, K.red, { text: 'NOT THE WAY IT WAS DONE', size: 80, from: 1, id: 'b38b' }); opinion(c); }],
    [L0('p2_39'), L0('p2_42'), (c, lt, d, g) => { ground(c, 'paper');
      const P = [['swarup', 'OWNER', 120, T('p2_40', 0), 'SAFETY = “THE RESPECTIVE AUTHORITY”'], [has0('mock_6159') ? 'mock_6159' : 'gear', 'OPERATOR', 700, T('p2_40', 1), 'KEEPS 92%'], ['resgrp', 'REGULATOR', 1280, T('p2_40', 2), 'INSPECTIONS 4,278 → 3,565']];
      P.forEach(([pic, lab, x, at, sub], i) => { const a = Math.min(at, L0('p2_39') + .4 + i * .5);
        if (pic === 'resgrp' || pic === 'gear') { const k = eo((g - a) / .15); if (k > 0) { c.save(); c.translate((1 - k) * 2000, 0); cover(c, frame(pic, (g - a) * (pic === 'gear' ? .5 : 1)), x, 160, 520, 420); c.strokeStyle = K.ink; c.lineWidth = 8; c.strokeRect(x, 160, 520, 420); c.restore(); } }
        else windowPic(c, g, a, pic, x, 160, 520, 420, { from: i ? 1 : -1, fx: pic === 'swarup' ? .3 : .5, dur: 12 });
        block(c, g, a + .1, lab, x, 680, { size: 64, col: i === 1 ? K.red : K.ink, id: 'lab' + i });
        if (g > at) { c.font = '700 26px Oswald'; txt(c, sub, x, 770, '700 28px Oswald', K.ink, { id: 'sub' + i, track: 1 }); } });
      if (g > L0('p2_41')) { c.strokeStyle = K.red; c.lineWidth = 9; [[380, 960, 60], [960, 1540, 60], [1540, 380, 20]].forEach(([a, b, top], j) => { const kk = eo((g - L0('p2_41') - j * .35) / .45); if (kk <= 0) return; const N = 30; c.beginPath(); for (let i = 0; i <= N * kk; i++) { const u = i / N, x = lerp(a, b, u), y = 150 - (150 - top) * 4 * u * (1 - u) * (j === 2 ? 1.3 : 1); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
          if (kk >= 1) { const ang = Math.atan2(150 - (150 - top) * 4 * .98 * .02 * (j === 2 ? 1.3 : 1) - 150, b - lerp(a, b, .98)); c.fillStyle = K.red; c.save(); c.translate(b, 150); c.rotate(ang); c.beginPath(); c.moveTo(0, 0); c.lineTo(-30, -16); c.lineTo(-30, 16); c.fill(); c.restore(); } }); opinion(c); }
      ktag(c, has0('mock_6159') ? 'FILE PHOTOS · MoU, COAL MINISTRY & COAL INDIA, 2015 (GODL-INDIA) · MOCK-UP MINE (CC BY 3.0) · US MSHA 1998 (PD)' : 'FILE · MoU, COAL MINISTRY & COAL INDIA, 2015 (GODL-INDIA) · US MSHA TRAINING FILMS 1994, 1998 (PD)', 120, 820);
      ktag(c, 'THE WIRE · OPEN · 20 DEC · RAJYA SABHA REPLY 21 DEC 2026', 120, 870); }],
    [L0('p2_42'), L0('p2_43'), (c, lt, d, g) => { ground(c, 'ink'); windowPic(c, g, L0('p2_42'), 'asn_court', 120, 100, 1680, 640, { from: 1, tag: TAG.asn_court, dur: d });
      band(c, g, T('p2_42', 1) - .2, 1080, 700, 1500, 110, K.red, { text: 'THE FIRE EXIT? SOMEONE ELSE’S JOB', size: 54, id: 'b42' }); opinion(c); }],
    [L0('p2_43'), 9999, (c, lt, d, g) => { ground(c, 'ink'); texture(c);
      block(c, g, L0('p2_43') + .2, 'WHAT WOULD CHANGE MY MIND', 120, 220, { size: 64, col: K.red, id: 'cm' });
      if (g > T('p2_43', 1)) { block(c, g, T('p2_43', 1), '1', 120, 420, { size: 120, col: K.paper, tcol: K.ink, id: 'c1n' }); block(c, g, T('p2_43', 1) + .3, 'THE INQUIRY CLEARS THE OPERATOR', 300, 420, { size: 60, col: K.ink, tcol: K.paper, id: 'c1' }); }
      if (g > L0('p2_44')) { block(c, g, L0('p2_44') + .3, '2', 120, 620, { size: 120, col: K.paper, tcol: K.ink, id: 'c2n' }); block(c, g, L0('p2_44') + .6, 'HANDED-OVER MINES ARE NO MORE DANGEROUS', 300, 620, { size: 54, col: K.ink, tcol: K.paper, id: 'c2' }); }
      if (g > T('p2_44', 2)) block(c, g, T('p2_44', 2), 'THEN I’LL SAY SO.', 300, 800, { size: 64, col: K.red, id: 'iss' });
      opinion(c); }],
  ];
  runShots(ctx, gt, shots);
  chap(ctx, gt, 'p2_24');
  subtitles(ctx, gt); bug(ctx);
  wipe(ctx, gt, window.SEC, gt < window.SEC.t0 + 1 ? carry40 : carryNext);
}

const carry40 = c => { c.fillStyle = K.red; c.fillRect(700, 450, 520, 120); txt(c, '₹40 LAKH', 740, 535, '700 80px Oswald', K.paper, { pass: true }); };
const carryNext = c => { c.fillStyle = YEL; c.fillRect(640, 450, 640, 110); txt(c, 'WHAT SHOULD HAPPEN', 670, 530, '700 64px Oswald', INK, { pass: true }); };
// ===================== S7 what should happen + verdict (caption-news) =====================
function S7(ctx, gt) {
  const T = (id, k = 0) => ch(id, k).t0;
  const shots = [
    [0, L0('p2_47'), (c, lt, d) => { still(c, 'pm_vc', lt + 3, d + 3, { z0: 1.3, dz: .06, fx: .7, fy: .3 }); footTag(c, TAG.pm_vc); }],
    [L0('p2_47'), L0('p2_48'), (c, lt, d) => { still(c, 'jharia_pit', lt, d, { z0: 1.15, dz: .06, fx: .2, fy: .4 }); footTag(c, TAG.jharia_pit); }],
    [L0('p2_48'), L0('p2_49'), (c, lt) => { clipWin(c, 'board2', lt, { from: 8 }); footTag(c, TAG.board2); }],
    [L0('p2_49'), L0('p2_50'), (c, lt, d) => { if (lt < 3.1) { clipWin(c, 'gear', lt, {}); footTag(c, TAG.gear); } else { print(c, 'dhanbad_mine', lt - 3.1, d - 3.1, { maxw: 960, cy: 440 }); footTag(c, TAG.dhanbad_mine); } }],
    [L0('p2_50'), L0('p2_51'), (c, lt) => { clipWin(c, 'crew2', lt * .5); footTag(c, TAG.crew2); }],
    [L0('p2_51'), L0('p2_52'), (c, lt, d) => { still(c, 'raniganj_temple', lt, d, { z0: 1.05, dz: .06, fx: .4 }); footTag(c, TAG.raniganj_temple); }],
    [L0('p2_52'), L0('p2_53'), (c, lt) => { clipWin(c, lt < 3.8 ? 'insp' : 'resug', lt < 3.8 ? lt : lt - 3.8); footTag(c, lt < 3.8 ? TAG.insp : TAG.resug); }],
    [L0('p2_53'), L0('p2_54'), (c, lt, d) => { still(c, 'open_mines', lt, d, { z0: 1.05, dz: .07, fx: .6 }); footTag(c, TAG.open_mines); }],
    [L0('p2_54'), L0('p2_57'), (c, lt, d, g) => { const a = L0('p2_54') + 1.5; if (g < a) still(c, 'jharia_view', lt, 6, { z0: 1.0, dz: .03, fy: .55 }); else { cover(c, photo('jharia_view'), 0, 0, W, H, { zoom: 1.04 + .1 * eo((g - a) / .3), fy: .55, filter: 'saturate(.45) contrast(1.05)' }); if (g - a < .14) { c.fillStyle = `rgba(255,255,255,${1 - (g - a) / .14})`; c.fillRect(0, 0, W, H); } } footTag(c, TAG.jharia_view); }],
    [L0('p2_57'), L0('p2_58'), (c, lt) => { clipWin(c, 'lampdark', lt, { from: 1, dark: .35 }); footTag(c, TAG.lampdark); }],
    [L0('p2_58'), 9999, (c, lt, d) => { still(c, 'pm_vc', lt, 12, { z0: 1.0, dz: .05, fx: .3, fy: .3 }); footTag(c, TAG.pm_vc); }],
  ];
  runShots(ctx, gt, shots);
  bottomGrad(ctx); topGrad(ctx);
  chap(ctx, gt, 'p2_46');
  const op = () => opinion(ctx);
  if (gt > L0('p2_46') + 2.6) capL(ctx, gt, 'p2_46', ['1 · PUBLISH', '{THE REPORT}'], { d: 2.6 });
  capL(ctx, gt, 'p2_47', ['2 · NO NEW', '{HANDOVERS}', 'TILL THEN']);
  capL(ctx, gt, 'p2_48', ['3 · COAL INDIA', '{SIGNS}', 'THE GAS CHECK']);
  capL(ctx, gt, 'p2_49', ['4 · GAS READINGS', '{LIVE}']);
  capL(ctx, gt, 'p2_50', ['5 · {ONE}', 'INSURANCE FLOOR']);
  capL(ctx, gt, 'p2_51', ['THE JOB PROMISE', '{IN THE CONTRACT}'], { size: 78 });
  capL(ctx, gt, 'p2_52', ['6 · MORE', '{INSPECTORS}', '· PUBLISHED']);
  capL(ctx, gt, 'p2_53', ['NO BAN.', '{A NAME}', 'NEXT TO THE RISK.'], { size: 80 });
  if (gt >= L0('p2_46') && gt < L0('p2_57')) op();
  claim(ctx, gt, T('p2_54', 0) + 1.5, ['NOT', '{BAD LUCK.}'], { size: 120, hold: L0('p2_56') - T('p2_54') - 1.5 });
  capL(ctx, gt, 'p2_56', ['SOMEBODY HAS TO', '{OWN IT.}'], { size: 110 });
  if (gt >= L0('p2_57') && gt < L0('p2_58')) { hookNumber(ctx, gt, L0('p2_57') + .1, 61, '', 'MEN ON THE SECOND SHIFT · SUNDAY 13 DEC 2026'); srcTag(ctx, 'BUSINESS STANDARD · 22 DEC 2026'); }
  if (gt >= T('p2_58', 1) - .2) { claim(ctx, gt, T('p2_58', 1) - .2, ['SHOULD COAL INDIA BE', '{LEGALLY RESPONSIBLE?}'], { size: 72, hold: 99, y: 860 }); if (gt > T('p2_58', 2)) txt(ctx, 'YES OR NO, AND WHY? · COMMENTS ↓', 120, 930 - 230, '700 40px Oswald', YEL, { id: 'cmt' }); }
  subtitles(ctx, gt); bug(ctx);
  wipe(ctx, gt, window.SEC, carryNext);
}

export function drawSection(ctx, gt, sec) { ({ S5, S6, S7 })[sec.id](ctx, gt); }
