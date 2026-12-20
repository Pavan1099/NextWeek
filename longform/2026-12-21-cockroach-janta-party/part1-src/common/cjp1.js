// Part 1 sections for 2026-12-21-cockroach-janta-party: S1 caption-news, S2 news-package, S3 visual-investigation, S4 news-package.
import { W, H, C, clamp, lerp, eo, eio, back, hash, img, frame, cover, txt, wrap, reg, TL, line, L0, L1, CLIPS,
  subtitles, tag, footTag, srcTag, bug, chapter, titleCard, wipe } from './common.js';
import { runShots, photo, bottomGrad, topGrad, still, print, claim, hookNumber, ledger, freeze, grid3, lowerThird, quoteBig, ch,
  NP, strap, eyebrow, flap, stamp, plate, docCard, VI, viGround, viTag, flashIn, paper, circle, panelImg, claimCard, YEL, INK, RED } from './kit.js';

// picture slots -> footage tag (what it is, place, date, licence). media/img/index.json maps slot -> actual picture.
export const TAG = {
  sc_kant: 'PHOTO · JUSTICE SURYA KANT · SUPREME COURT OF INDIA · 2019 · GODL-INDIA',
  neet_blr: 'PHOTO · NEET PAPER-LEAK PROTEST · BENGALURU · JUNE 2026 · SUBIN SIBY, CC0',
  dipke: 'ABHIJEET DIPKE · INTERVIEW STILL · AUG 2026 · LETSUPP MARATHI, CC BY 4.0',
  jm: 'FILE · JANTAR MANTAR, NEW DELHI · 2025 · PIET PARKIET, CC BY 4.0',
  jm_ritu: 'FILE · JANTAR MANTAR, NEW DELHI · RITU RAJ, CC BY 3.0',
  parl_new2: 'FILE · PARLIAMENT HOUSE, NEW DELHI · 2023 · GODL-INDIA',
  parl_ls: 'FILE · LOK SABHA CHAMBER · 2023 · GODL-INDIA',
  pradhan: 'FILE · DHARMENDRA PRADHAN AT A NEET PRESS CONFERENCE · 20 JUNE 2024 · GODL-INDIA',
  airport: 'FILE · TERMINAL 3, DELHI AIRPORT · 2016 · BISWARUP GANGULY, CC BY 3.0',
  roach_clip: 'FILE · COCKROACH (PERIPLANETA AMERICANA), LAB FOOTAGE · MONGEAU ET AL., PLOS ONE 2012 · CC BY 2.5',
  gyanesh: 'FILE · CEC GYANESH KUMAR · OCT 2025 · ELECTION COMMISSION, GODL-INDIA',
  majumdar: 'FILE · SUKANTA MAJUMDAR · SEPT 2024 · MINISTRY OF EDUCATION, GODL-INDIA',
  rijiju: 'FILE · KIREN RIJIJU · 2017 · MINISTRY OF HOME AFFAIRS, GODL-INDIA',
  shivaji_ground: 'FILE · SHIVAJI PARK, MUMBAI · 2009 · PUBLIC DOMAIN',
  sp_police: 'FILE · POLICE CONSTABLE, SHIVAJI PARK · 2009 · CC BY 3.0',
  street: 'FILE · DWARKA, NEW DELHI · 2014 · GLOBAL LIVES PROJECT, CC BY 3.0',
};
let IDX = null; fetch('media/img/index.json').then(r => r.json()).then(j => { IDX = j; }).catch(() => { IDX = {}; });
const tagOf = n => TAG[(IDX && IDX[n]) || n] || '';
const has = n => !!CLIPS[n];
const eb = (c, s) => eyebrow(c, s, 160);

// ---------- caption-news extras ----------
function race(ctx, t, t0, rows, { title, src }) {   // horizontal bars on one scale, values roll (caption-news ledger)
  ledger(ctx, t - t0);
  txt(ctx, title, 120, 190, '700 64px Oswald', '#F7F5EF', { id: 'rt' });
  const mx = Math.max(...rows.map(r => r.v));
  rows.forEach((r, i) => {
    const at = t0 + .3 + i * .45, k = eo((t - at) / (i ? .6 : .9)); if (t < at) return;
    const y = 300 + i * 170, w = 1180 * r.v / mx * k;
    ctx.fillStyle = r.hi ? YEL : '#5E5C55'; ctx.fillRect(420, y, w, 110);
    txt(ctx, r.label, 120, y + 74, '700 52px Oswald', r.hi ? YEL : '#D9D6CC', { id: 'rl' + i });
    txt(ctx, (r.v * k).toFixed(1) + ' M', 440 + w, y + 78, '800 60px InterTight', r.hi ? YEL : '#F7F5EF', { pass: true });
    reg('rv' + i, r.v.toFixed(1) + ' M', 440 + w, y, 640 + w, y + 110);
  });
  srcTag(ctx, src);
}
function dateChip(ctx, s, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.font = '700 40px Oswald'; const w = ctx.measureText(s).width + 40; ctx.fillStyle = YEL; ctx.fillRect(120, 700, w, 64); txt(ctx, s, 140, 748, '700 40px Oswald', INK, { id: 'date' }); ctx.restore(); }
function roach(ctx, lt, d) {   // the word: real insect footage when licensed, else the portrait held
  if (has('roach')) { ctx.fillStyle = '#0D0C0B'; ctx.fillRect(0, 0, W, H); const g = ctx.createRadialGradient(960, 400, 50, 960, 400, 900); g.addColorStop(0, 'rgba(142,63,214,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 40; ctx.fillStyle = '#fff'; ctx.fillRect(552, 92, 816, 612); ctx.restore(); cover(ctx, frame('roach', lt), 560, 100, 800, 596); footTag(ctx, TAG.roach_clip); }
  else { still(ctx, 'sc_kant', lt + 3, 6, { z0: 1.12, dz: .02, fy: .22 }); ctx.fillStyle = 'rgba(8,6,12,.35)'; ctx.fillRect(0, 0, W, H); footTag(ctx, TAG.sc_kant); }
}

// ===================== S1 hook + thesis (caption-news) =====================
function S1(ctx, gt) {
  const T = TL.title;
  if (titleCard(ctx, gt, T[0], T[1], 'THE COCKROACH JANTA PARTY: JOKE, THREAT OR PARTY?')) return;
  const shots = [
    [0, L0('p1_02') - .05, (c, lt, d) => { still(c, 'sc_kant', lt, d, { z0: 1.0, dz: .06, fy: .2 }); footTag(c, tagOf('sc_kant')); }],
    [L0('p1_02') - .05, T[0], (c, lt, d) => roach(c, lt, d)],
    [T[1], L0('p1_04'), (c, lt, d) => { still(c, 'neet_crowd', lt, d, { z0: 1.0, dz: .05, fx: .5, fy: .5 }); footTag(c, tagOf('neet_blr')); }],
    [L0('p1_04'), L0('p1_05'), (c, lt) => { ledger(c, lt);
      docCard(c, ['“I am pained to read how a section of the', 'media has misquoted my oral observations.”', 'Criticised: those who entered the Bar', '“with the aid of fake and bogus degrees.”'], 120, 230, gt, L0('p1_04') + .1, { w: 1240, title: 'CJI SURYA KANT · CLARIFICATION · 16 MAY 2026', hi: [0, 3] });
      panelImg(c, 'sc_kant', 1440, 200, 380, 570, 'img', lt, { fy: .2 }); srcTag(c, 'TRIBUNE · BAR & BENCH · 16-17 MAY 2026'); }],
    [L0('p1_05'), L0('p1_06'), (c, lt, d) => { still(c, 'neet_crowd', lt + 3, d + 3, { z0: 1.06, dz: .05, fx: .6, fy: .55 }); footTag(c, tagOf('neet_blr')); }],
    [L0('p1_06'), L0('p1_07'), (c, lt, d) => { cover(c, frame('street', lt + 6), 0, 0, W, H); footTag(c, TAG.street); lowerThird(c, lt - .6, 'ABHIJEET DIPKE', 'Founder, Cockroach Janta Party · launched 16 May 2026'); }],
    [L0('p1_07'), L0('p1_08'), (c, lt) => race(c, gt, L0('p1_07'), [{ label: 'CJP', v: 13.4, hi: true }, { label: 'CONGRESS', v: 13.3 }, { label: 'BJP', v: 8.8 }], { title: 'INSTAGRAM FOLLOWERS · 21 MAY 2026', src: 'BUSINESS TODAY · 21 MAY 2026' })],
    [L0('p1_08'), L0('p1_09'), (c, lt, d, g) => grid3(c, g, [
      { at: ch('p1_08', 0).t0 + 1.3, label: 'PAKISTANI?', mark: '?', pic: 'rijiju', fx: .45 },
      { at: ch('p1_08', 0).t0 + 2.6, label: 'IN COURT', mark: '§', pic: 'sc_kant', fx: .5 },
      { at: ch('p1_08', 1).t0 + .8, label: 'WATCH-LISTED', mark: '!', pic: 'shivaji_ground', fx: .5 }])],
    [L0('p1_09'), L0('p1_10'), (c, lt, d) => { still(c, 'jm', lt, d, { z0: 1.0, dz: .06 }); footTag(c, tagOf('jm')); }],
    [L0('p1_10'), L0('p1_11'), (c, lt, d) => { print(c, 'parl_new2', lt, d, { maxw: 1280, cy: 420 }); footTag(c, tagOf('parl_new2')); }],
    [L0('p1_11'), L0('p1_12'), (c, lt, d, g) => grid3(c, g, [
      { at: ch('p1_11', 0).t0 + .2, label: 'CLAIM FELL APART', mark: '✗', pic: 'majumdar', fx: .5 },
      { at: ch('p1_11', 1).t0 - .2, label: 'COURTS: 2–0', mark: '§', pic: 'sc_kant', fx: .5 },
      { at: ch('p1_11', 1).t0 + 1.4, label: 'SLEDGEHAMMER', mark: '!', pic: 'shivaji_ground', fx: .5 }])],
    [L0('p1_12'), L0('p1_14'), (c, lt, d) => { print(c, 'parl_ls', lt, d, { maxw: 1280, cy: 420 }); footTag(c, tagOf('parl_ls')); }],
    [L0('p1_14'), 999, (c, lt, d) => { cover(c, frame('street', lt + 1), 0, 0, W, H, { zoom: 1.0 }); footTag(c, TAG.street); }],
  ];
  runShots(ctx, gt, shots);
  const grid = (gt >= L0('p1_08') && gt < L0('p1_09')) || (gt >= L0('p1_11') && gt < L0('p1_12'));
  const card = (gt >= L0('p1_04') && gt < L0('p1_05')) || (gt >= L0('p1_07') && gt < L0('p1_08'));
  if (!grid && !card) { bottomGrad(ctx); topGrad(ctx); }
  if (gt < L0('p1_02')) { dateChip(ctx, '15 MAY 2026 · SUPREME COURT', clamp((gt - .3) / .2)); }
  claim(ctx, gt, L0('p1_02') + .05, ['{COCKROACHES.}'], { size: 130, y: 860, hold: T[0] - L0('p1_02') });
  claim(ctx, gt, L0('p1_03') + .2, ['“UNEMPLOYED', 'YOUTH”?'], { hold: L0('p1_04') - L0('p1_03') - .2 });
  claim(ctx, gt, L0('p1_05') + .1, ['TOO', '{LATE.}'], { size: 120, hold: L0('p1_06') - L0('p1_05') - .1 });
  claim(ctx, gt, L0('p1_09') + .2, ['JOKE?', 'THREAT?', '{PARTY?}'], { size: 110, hold: L0('p1_10') - L0('p1_09') - .2 });
  claim(ctx, gt, L0('p1_10') + 1.0, ['NOT A', '{THREAT.}'], { size: 120, hold: L0('p1_11') - L0('p1_10') - 1.0 });
  claim(ctx, gt, L0('p1_12') + .6, ['BUT IT OWES US', '{ANSWERS.}'], { hold: L0('p1_13') - L0('p1_12') - .6 });
  claim(ctx, gt, L0('p1_13') + .2, ['WHO PAYS?', 'WHO’S', '{ACCOUNTABLE?}'], { hold: L0('p1_14') - L0('p1_13') - .2 });
  claim(ctx, gt, L0('p1_14') + .3, ['1 · THE MOVEMENT', '2 · THE CHARGES', '3 · {THE COURTS}'], { size: 58, hold: 6 });
  if (gt >= L0('p1_10') && gt < L0('p1_14')) tag(ctx, 'OPINION', 56, 92, 'source');
  subtitles(ctx, gt); bug(ctx);
}

// ===================== S2 what happened (news-package) =====================
function npGround(ctx) { ctx.fillStyle = NP.ink; ctx.fillRect(0, 0, W, H); const g = ctx.createRadialGradient(1400, 300, 50, 1400, 300, 1200); g.addColorStop(0, 'rgba(142,63,214,.16)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function npQuote(ctx, t, t0, q, who, src, { x = 96, w = 860, size = 58 } = {}) {
  const k = eo((t - t0) / .3); if (k <= 0) return;
  txt(ctx, '“', x - 6, 330, '800 200px BarlowXB', NP.acc, { pass: true });
  const ls = wrap(ctx, q, w, `600 ${size}px BarlowSB`);
  ls.forEach((s, i) => { ctx.save(); ctx.globalAlpha = clamp((t - t0 - .15 - i * .18) / .2); ctx.translate(0, (1 - clamp((t - t0 - .15 - i * .18) / .2)) * 20); txt(ctx, s, x, 330 + i * (size + 16), `600 ${size}px BarlowSB`, '#F4F1E8', { id: 'nq' + i }); ctx.restore(); });
  const yy = 330 + ls.length * (size + 16) + 10; ctx.fillStyle = NP.gold; ctx.fillRect(x, yy, 220 * eo((t - t0 - .5) / .4), 4);
  txt(ctx, who, x, yy + 50, '800 34px BarlowXB', NP.acc, { id: 'nqw' }); txt(ctx, src, x, yy + 88, '500 20px PlexMono', NP.gold, { id: 'nqs', track: 2 });
}
function barsNP(ctx, t, t0, rows, src) {
  const mx = Math.max(...rows.map(r => r.v));
  rows.forEach((r, i) => { const at = t0 + .4 + i * .5; if (t < at) return; const k = eo((t - at) / .7), y = 330 + i * 190, w = 760 * r.v / mx * k;
    ctx.fillStyle = i ? NP.paper : NP.acc; ctx.fillRect(96, y, w, 120); txt(ctx, String(Math.round(r.v * k)), 120, y + 96, '800 104px BarlowXB', NP.ink, { pass: true });
    txt(ctx, r.label, 96, y + 160, '600 30px BarlowSB', NP.gold, { id: 'bl' + i }); reg('bv' + i, String(r.v), 96, y, 400, y + 120); });
  srcTag(ctx, src);
}
function S2(ctx, gt) {
  npGround(ctx);
  const P = (c, n, lt, d, o = {}) => plate(c, n, lt, d, 'img', { tag: tagOf(n), ...o });
  const shots = [
    [0, L0('p1_17'), (c, lt, d) => { eb(c, 'THE FOUNDER · CJP · 2026'); plate(c, 'street', lt, d, 'clip', { tag: TAG.street, from: 2 });
      txt(c, 'ABHIJEET', 96, 360, '800 120px BarlowXB', NP.paper, { id: 'n1' }); txt(c, 'DIPKE', 96, 480, '800 120px BarlowXB', NP.acc, { id: 'n2' });
      if (gt > L0('p1_15') + 1.2) txt(c, 'Communications graduate, Boston University', 96, 560, '600 34px BarlowSB', NP.paper, { id: 'n3' });
      if (gt > L0('p1_16') + .2) { txt(c, 'Former volunteer, AAP social-media team', 96, 616, '600 34px BarlowSB', NP.acc, { id: 'n4' }); srcTag(c, 'THEPRINT 13 AUG · THE STATESMAN 20 MAY 2026'); } }],
    [L0('p1_17'), L0('p1_18'), (c, lt) => { eb(c, 'LAUNCH · 16 MAY 2026'); flap(c, 96, 220, '15 MAY', '16 MAY', gt, L0('p1_17') + .5, { tile: 150, hgt: 190 });
      docCard(c, ['No office.', 'A website.', 'A manifesto.', 'A slogan.'], 96, 450, gt, L0('p1_17') + 1.6, { w: 700, title: 'HOW IT STARTED · THE STATESMAN · 20 MAY 2026', hi: [0] }); }],
    [L0('p1_18'), L0('p1_20'), (c, lt) => { eb(c, 'THE SLOGAN · CJP WEBSITE · MAY 2026'); npQuote(c, gt, L0('p1_18') + .3, 'Voice of the Lazy & Unemployed', 'COCKROACH JANTA PARTY', 'ITS OWN SLOGAN', { size: 92, w: 1500 }); }],
    [L0('p1_20'), L0('p1_23'), (c, lt, d) => { eb(c, 'NEET-UG 2026'); P(c, 'neet_blr', lt, d, { fx: .8 });
      docCard(c, ['Paper leaked → exam cancelled', 'Probe handed to the CBI', 'Re-exam held on 21 June'], 96, 230, gt, L0('p1_21') + .2, { w: 860, title: 'EDUCATION MINISTER’S LETTER · NEWS ON AIR · 25 JUL 2026', hi: [0] }); }],
    [L0('p1_23'), L0('p1_24'), (c, lt, d) => { eb(c, 'CHALO SANSAD · 20 JULY 2026'); P(c, 'parl_new2', lt, d); flap(c, 96, 260, '19 JUL', '20 JUL', gt, L0('p1_23') + .4, { tile: 128, hgt: 170 }); }],
    [L0('p1_24'), L0('p1_25'), (c, lt, d) => { eb(c, 'INJURED, 20 JULY · DELHI POLICE FIGURES'); barsNP(c, gt, L0('p1_24') + .8, [{ v: 118, label: 'POLICE & SECURITY PERSONNEL' }, { v: 60, label: 'PROTESTERS' }], 'DELHI POLICE VIA AL JAZEERA / REUTERS · 21 JUL'); P(c, 'parl_ls', lt, d); }],
    [L0('p1_25'), L0('p1_27'), (c, lt, d) => { eb(c, 'RESIGNED · 25 JULY 2026'); P(c, 'pradhan', lt, d, { fx: .55, fy: .3 });
      if (gt < L0('p1_26')) { txt(c, 'DHARMENDRA', 96, 360, '800 110px BarlowXB', NP.paper, { id: 'dp1' }); txt(c, 'PRADHAN', 96, 470, '800 110px BarlowXB', NP.acc, { id: 'dp2' }); txt(c, 'Union Education Minister, resigned 25 July', 96, 540, '600 34px BarlowSB', NP.paper, { id: 'dp3' }); }
      else npQuote(c, gt, L0('p1_26') + .2, '…to prevent anti-national forces from exploiting the situation.', 'DHARMENDRA PRADHAN', 'NEWS ON AIR · 25 JUL 2026', { size: 54, w: 840 }); }],
    [L0('p1_27'), L0('p1_29'), (c, lt, d) => { eb(c, 'OPINION'); cover(c, photo('pradhan'), 96, 150, 840, 590, { fx: .55, fy: .3 }); cover(c, photo('neet_blr'), 984, 150, 840, 590, { fx: .85 });
      c.fillStyle = NP.acc; c.fillRect(956, 150, 8, 590); txt(c, 'HE WENT…', 120, 230, '800 64px BarlowXB', '#fff', { id: 'bw1' }); if (gt > L0('p1_28')) txt(c, '…THEY TOOK A TROPHY', 1008, 230, '800 64px BarlowXB', '#fff', { id: 'bw2' });
      stamp(c, 'BOTH SIDES', 960, 420, gt, L0('p1_28') + 2.0, { size: 70 }); }],
    [L0('p1_29'), L0('p1_30'), (c, lt, d) => { eb(c, 'NEXT TARGET · SEPT 2026'); P(c, 'gyanesh', lt, d, { fx: .5, fy: .35 }); txt(c, 'GYANESH', 96, 360, '800 110px BarlowXB', NP.paper, { id: 'g1' }); txt(c, 'KUMAR', 96, 470, '800 110px BarlowXB', NP.acc, { id: 'g2' });
      txt(c, 'Chief Election Commissioner', 96, 540, '600 34px BarlowSB', NP.paper, { id: 'g3' }); txt(c, 'CJP demands he resign over the voter-roll revision', 96, 594, '600 30px BarlowSB', NP.gold, { id: 'g4' }); srcTag(c, 'ONMANORAMA 24 SEP · PTI 3 OCT 2026'); }],
    [L0('p1_30'), 999, (c, lt, d) => { eb(c, 'WILL IT REGISTER? · NAGPUR · 14 OCT 2026'); P(c, 'jm', lt, d); npQuote(c, gt, L0('p1_30') + 1.2, 'An independent pressure group.', 'ABHIJEET DIPKE', 'FREE PRESS JOURNAL / ANI · 14 OCT 2026', { size: 64, w: 840 }); }],
  ];
  runShots(ctx, gt, shots);
  const st = gt < L0('p1_20') ? ['ORIGIN', 'A JOKE BECAME A MOVEMENT', 'From a courtroom remark to a party in a day'] : gt < L0('p1_27') ? ['NEET', 'AN EXAM LEAK GAVE IT A CAUSE', 'Cancelled exam · a march · a resignation'] : ['NOW', 'NOT A PARTY, IT SAYS: A PRESSURE GROUP', 'Next target: the Chief Election Commissioner'];
  strap(ctx, gt, st[0], st[1], st[2], L0('p1_15') + .2);
  if (gt < L0('p1_16')) chapter(ctx, gt, 1, line('p1_15').chapter.title, L0('p1_15'));
  subtitles(ctx, gt); bug(ctx);
}

// ===================== S3 the Pakistan claim (visual-investigation) =====================
function dataBars(ctx, t, t0, rows, x, y, { w = 900, src }) {
  rows.forEach((r, i) => { const at = t0 + i * .25; if (t < at) return; const k = eo((t - at) / .5), yy = y + i * 96;
    ctx.fillStyle = i ? VI.tick : VI.red; ctx.fillRect(x + 260, yy, Math.max(4, w * r.v / 100 * k), 60);
    txt(ctx, r.label, x, yy + 44, '600 36px InterTight', VI.t, { id: 'db' + i }); txt(ctx, r.v + '%', x + 280 + w * r.v / 100 * k, yy + 46, '700 40px PlexMono', i ? VI.t2 : VI.t, { pass: true }); reg('dv' + i, r.v + '%', x + 280, yy, x + 500, yy + 60); });
  viTag(ctx, src, x, y + rows.length * 96 + 20);
}
function fakeGraphic(ctx, t, t0, x, y, { strike = 1e9, scale = 1 } = {}) {   // the claim, re-set as a claim (never a screenshot)
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.setLineDash([10, 8]); ctx.strokeStyle = VI.t2; ctx.lineWidth = 2; ctx.strokeRect(0, 0, 820, 520); ctx.setLineDash([]);
  txt(ctx, 'THE CLAIM · AS CIRCULATED, 21 MAY 2026', 30, 50, '600 18px PlexMono', VI.t2, { pass: true });
  txt(ctx, '49%', 30, 250, '700 190px Oswald', VI.t, { id: 'fg1' }); txt(ctx, 'PAKISTAN', 520, 250, '700 64px Oswald', VI.t, { id: 'fg2' });
  txt(ctx, '9%', 30, 440, '700 150px Oswald', VI.t2, { id: 'fg3' }); txt(ctx, 'INDIA', 390, 440, '700 64px Oswald', VI.t2, { id: 'fg4' });
  if (t > strike) { const k = eo((t - strike) / .4); ctx.strokeStyle = VI.red; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(20, 190); ctx.lineTo(20 + 700 * k, 190); ctx.stroke(); ctx.beginPath(); ctx.moveTo(20, 380); ctx.lineTo(20 + 520 * k, 380); ctx.stroke(); }
  ctx.restore();
  viTag(ctx, 'RECONSTRUCTION · ALT NEWS 22 MAY · DECCAN HERALD', x, y + 520 * scale + 34);
}
function S3(ctx, gt) {
  viGround(ctx);
  const shots = [
    [0, L0('p1_34'), (c, lt) => { fakeGraphic(c, gt, L0('p1_32'), 120, 150); flashIn(c, gt, L0('p1_32'));
      if (gt > L0('p1_33') + .3) { txt(c, 'Pakistan', 1000, 330, '700 96px Oswald', VI.t, { id: 'p1' }); txt(c, 'is a hostile', 1000, 430, '700 96px Oswald', VI.t2, { id: 'p2' }); txt(c, 'neighbour.', 1000, 530, '700 96px Oswald', VI.t2, { id: 'p3' }); txt(c, 'The charge: a foreign project.', 1000, 620, 'italic 500 44px SerifIt', VI.t, { id: 'p4' }); viTag(c, 'WHAT THE CLAIM IMPLIED', 1000, 680); } }],
    [L0('p1_34'), L0('p1_35'), (c, lt) => claimCard(c, gt, L0('p1_34'), 'majumdar', tagOf('majumdar'), 'SUKANTA MAJUMDAR', 'UNION MINISTER OF STATE, BJP', '49 per cent of followers are from Pakistan, while only 9 per cent are from India.', 'DECCAN HERALD · PTI · MAY 2026')],
    [L0('p1_35'), L0('p1_36'), (c, lt) => claimCard(c, gt, L0('p1_35'), 'rijiju', tagOf('rijiju'), 'KIREN RIJIJU', 'UNION MINISTER, POST ON X · 23 MAY 2026', 'No need to seek validation from the anti India gang.', 'DECCAN HERALD · THE FEDERAL · 23-24 MAY 2026', { fx: .4 })],
    [L0('p1_36'), L0('p1_39'), (c, lt) => { fakeGraphic(c, gt, L0('p1_36'), 120, 170, { scale: .9 }); flashIn(c, gt, L0('p1_36'));
      if (gt < L0('p1_37') + .4) { panelImg(c, 'majumdar', 1000, 170, 380, 470, 'img', lt, { fy: .3 }); panelImg(c, 'rijiju', 1420, 170, 380, 470, 'img', lt, { fx: .45, fy: .3 }); txt(c, 'Two Union ministers', 1000, 720, 'italic 500 56px SerifIt', VI.t, { id: 'tm2' }); viTag(c, 'FILE PHOTOS · GODL-INDIA', 1000, 780); }
      if (gt > L0('p1_37') + .4) { c.setLineDash([12, 8]); c.strokeStyle = VI.red; c.lineWidth = 3; c.strokeRect(1000, 200, 760, 420); c.setLineDash([]); txt(c, 'SOURCE:', 1040, 330, '700 80px Oswald', VI.t, { id: 's1' }); circle(c, 1380, 480, 110, gt, L0('p1_37') + .8);
        txt(c, '?', 1380, 530, '700 160px Oswald', VI.red, { align: 'center', pass: true }); }
      if (gt > L0('p1_38') + .2) { txt(c, 'None in the reports.', 1000, 720, 'italic 500 64px SerifIt', VI.t, { id: 's2' }); viTag(c, 'ALT NEWS · 22 MAY 2026', 1000, 780); } }],
    [L0('p1_39'), L0('p1_42'), (c, lt) => { txt(c, 'THE PAGE’S OWN AUDIENCE DATA', 120, 170, '700 60px Oswald', VI.t, { id: 'ad' }); txt(c, 'Instagram analytics, screen recording shared by the founder', 120, 222, '500 28px InterTight', VI.t2, { id: 'ad2' });
      if (gt > L0('p1_39') + 1.2) dataBars(c, gt, L0('p1_39') + 1.3, [{ label: 'India', v: 94.7 }, { label: 'United States', v: 1 }, { label: 'United Kingdom', v: .7 }, { label: 'Canada', v: .6 }, { label: 'UAE', v: .6 }], 120, 300, { w: 760, src: 'DECCAN HERALD · THE FEDERAL · 24 MAY 2026' });
      if (gt > L0('p1_41')) { c.fillStyle = VI.p; c.fillRect(1260, 300, 540, 460); c.strokeStyle = VI.red; c.lineWidth = 2; c.strokeRect(1260, 300, 540, 460);
        txt(c, 'PAKISTAN', 1290, 380, '700 60px Oswald', VI.t, { id: 'pk' }); txt(c, 'not in the top five', 1290, 440, 'italic 500 40px SerifIt', VI.t2, { id: 'pk2' });
        if (gt > ch('p1_41', ch('p1_41', 1) ? 1 : 0).t0) { txt(c, 'ALT NEWS:', 1290, 580, '600 30px PlexMono', VI.t2, { id: 'an' }); c.fillStyle = VI.red; c.fillRect(1290, 610, 300, 100); txt(c, 'FALSE', 1310, 690, '700 84px Oswald', '#fff', { id: 'fl' }); } } }],
    [L0('p1_42'), L0('p1_45'), (c, lt) => { const t0 = L0('p1_42');
      txt(c, 'KNOWN', 120, 170, '700 56px Oswald', VI.t, { id: 'kh' }); txt(c, 'NOT KNOWN', 1000, 170, '700 56px Oswald', VI.red, { id: 'uh' }); c.fillStyle = VI.hl; c.fillRect(960, 120, 1, 640);
      const K = [['No source named for “49%”', t0 + .2], ['Founder’s data: 94.7% India', t0 + .8], ['Two ministers repeated it', L0('p1_43') + 2.4]], U = [['An independent audit', L0('p1_42') + 3.0], ['Any data behind “49%”', L0('p1_43') + 3.2]];
      K.forEach(([s, a], i) => { if (gt < a) return; c.fillStyle = VI.red; c.fillRect(120, 236 + i * 120, 54, 54); txt(c, '✓', 130, 279 + i * 120, '700 42px InterTight', '#fff', { pass: true }); txt(c, s, 200, 279 + i * 120, '600 44px InterTight', VI.t, { id: 'k' + i }); });
      U.forEach(([s, a], i) => { if (gt < a) return; c.setLineDash([8, 6]); c.strokeStyle = VI.red; c.lineWidth = 2; c.strokeRect(1000, 236 + i * 120, 54, 54); c.setLineDash([]); txt(c, s, 1080, 279 + i * 120, '600 44px InterTight', VI.t, { id: 'u' + i }); });
      if (gt > L0('p1_44')) { panelImg(c, 'rijiju', 120, 640, 400, 250, 'img', lt, { fy: .3 }); panelImg(c, 'majumdar', 540, 640, 400, 250, 'img', lt, { fy: .3 }); txt(c, 'A minister needs more than a forward.', 1000, 780, 'italic 500 48px SerifIt', VI.t, { id: 'op1' }); viTag(c, 'OPINION', 1000, 840); } }],
    [L0('p1_45'), L0('p1_47'), (c, lt) => { panelImg(c, 'parl_ls', 0, 0, W, H, 'img', lt); c.fillStyle = 'rgba(11,12,14,.72)'; c.fillRect(0, 0, W, H); viTag(c, tagOf('parl_ls'), 60, 60);
      txt(c, 'CRITICS TO ANSWER', 120, 420, '700 96px Oswald', VI.t2, { id: 'ca' }); if (gt > L0('p1_46') + .2) { c.strokeStyle = VI.red; c.lineWidth = 8; c.beginPath(); c.moveTo(110, 385); c.lineTo(110 + 920 * eo((gt - L0('p1_46') - .2) / .4), 385); c.stroke(); }
      if (gt > L0('p1_46') + .6) txt(c, 'A THREAT TO MANAGE', 120, 580, '700 120px Oswald', VI.red, { id: 'tm' }); viTag(c, 'OPINION', 120, 660); }],
    [L0('p1_47'), 999, (c, lt) => { panelImg(c, 'sc_kant', 120, 120, 560, 780, 'img', lt, { fy: .2 }); viTag(c, tagOf('sc_kant'), 120, 930); txt(c, 'NEXT:', 760, 400, '600 40px PlexMono', VI.t2, { id: 'nx' }); txt(c, 'THE COURTS', 760, 520, '700 110px Oswald', VI.t, { id: 'nx2' }); flashIn(c, gt, L0('p1_47')); }],
  ];
  runShots(ctx, gt, shots);
  if (gt < L0('p1_33')) chapter(ctx, gt, 2, line('p1_32').chapter.title, L0('p1_32'));
  subtitles(ctx, gt); bug(ctx);
}

// ===================== S4 the courts (news-package) =====================
function S4(ctx, gt) {
  npGround(ctx);
  const P = (c, n, lt, d, o = {}) => plate(c, n, lt, d, 'img', { tag: tagOf(n), ...o });
  const shots = [
    [0, L0('p1_49'), (c, lt) => { eb(c, 'X ACCOUNT · INDIA · MAY 2026'); flap(c, 96, 220, '20 MAY', '21 MAY', gt, L0('p1_48') + .5, { tile: 150, hgt: 190 });
      docCard(c, ['CJP’s X account withheld in India', 'on a government order'], 96, 470, gt, L0('p1_48') + 1.5, { w: 820, title: 'BLOCKED · ALT NEWS 22 MAY · LIVELAW 7 JUL 2026', hi: [0] }); }],
    [L0('p1_49'), L0('p1_51'), (c, lt, d) => { eb(c, 'DELHI HIGH COURT · ABHIJIT DIPKE v. UNION OF INDIA'); P(c, 'neet_crowd', lt, d, { tag: TAG.neet_blr });
      if (gt > L0('p1_50')) npQuote(c, gt, L0('p1_50') + .2, '…can lead to chaos among students and parents during the NEET exam.', 'TUSHAR MEHTA, SOLICITOR GENERAL', 'LIVELAW · DELHI HIGH COURT · 7 JUL 2026', { size: 54, w: 840 }); }],
    [L0('p1_51'), L0('p1_53'), (c, lt, d) => { eb(c, 'OPINION'); P(c, 'neet_blr', lt, d, { fx: .85 }); txt(c, 'THE EXAM LEAKED.', 96, 400, '800 84px BarlowXB', NP.paper, { id: 'el' }); if (gt > L0('p1_51') + 2) txt(c, 'THE CHAOS WAS ALREADY THERE.', 96, 500, '800 56px BarlowXB', NP.acc, { id: 'el2' });
      stamp(c, 'BLOCK ≠ FIX', 520, 660, gt, L0('p1_52') + 1.8, { size: 64 }); }],
    [L0('p1_53'), L0('p1_55'), (c, lt) => { eb(c, 'DELHI HIGH COURT · 7 JULY 2026'); flap(c, 96, 220, '21 JUN', '07 JUL', gt, L0('p1_53') + .4, { tile: 150, hgt: 190 });
      docCard(c, ['Re-exam over: “the primary concern is resolved”', 'Centre: “no objection” to unblocking', 'Justice Swarana Kanta Sharma: account restored'], 96, 470, gt, L0('p1_53') + 2.2, { w: 1100, title: 'LIVELAW · BUSINESS TODAY · 7 JUL 2026', hi: [1] });
      stamp(c, 'RESTORED', 1500, 300, gt, L0('p1_54') + .6, { size: 80 }); }],
    [L0('p1_55'), L0('p1_58'), (c, lt, d) => { eb(c, 'SUPREME COURT · 25 MAY 2026 · PLEA FOR A CBI PROBE'); P(c, 'sc_kant', lt + 4, d + 4, { fy: .2 });
      if (gt > L0('p1_56')) npQuote(c, gt, L0('p1_56') + 1.6, 'Don’t take it sentimentally.', 'CJI SURYA KANT, REFUSING AN URGENT HEARING', 'BUSINESS TODAY · SCROLL · BAR & BENCH · 25 MAY', { size: 76, w: 840 }); }],
    [L0('p1_58'), L0('p1_60'), (c, lt) => { eb(c, 'THE TWO TESTS WE CAN CHECK · OPINION'); txt(c, 'THE STATE', 300, 230, '800 54px BarlowXB', NP.gold, { align: 'center', id: 'sb1' }); txt(c, 'CJP', 1560, 230, '800 54px BarlowXB', NP.gold, { align: 'center', id: 'sb2' });
      flap(c, 220, 290, '-', '0', gt, L0('p1_58') + .6, { tile: 170, hgt: 240 }); flap(c, 1470, 290, '-', '2', gt, L0('p1_58') + 1.2, { tile: 170, hgt: 240 }); txt(c, ':', 960, 490, '800 200px BarlowXB', NP.paper, { align: 'center', pass: true });
      if (gt > L0('p1_59')) { txt(c, 'BLOCK → HEADLINE', 96, 700, '800 60px BarlowXB', NP.paper, { id: 'bh' }); if (gt > ch('p1_59', 1) ? gt > L0('p1_59') + 3.2 : false) {} if (gt > L0('p1_59') + 2.5) txt(c, 'PETITION → MEME', 1000, 700, '800 60px BarlowXB', NP.acc, { id: 'pm' }); } }],
    [L0('p1_60'), L0('p1_62'), (c, lt, d) => { eb(c, 'MUMBAI POLICE · NOVEMBER 2026'); P(c, 'shivaji_ground', lt, d);
      if (gt > L0('p1_61') + .3) docCard(c, ['Abhijeet Dipke', 'Ashutosh Ranka', 'Saurav Das'], 96, 260, gt, L0('p1_61') + .3, { w: 820, title: 'LOOKOUT CIRCULARS · AT MUMBAI POLICE’S REQUEST', hi: [0, 1, 2] });
      if (gt > L0('p1_61') + .3) srcTag(c, 'VARTHABHARATI 27 NOV · DECCAN HERALD/PTI 16 DEC'); }],
    [L0('p1_62'), L0('p1_63'), (c, lt, d) => { eb(c, 'DELHI AIRPORT · 23 NOVEMBER 2026'); P(c, 'airport', lt, d);
      txt(c, 'SAURAV DAS', 96, 380, '800 110px BarlowXB', NP.paper, { id: 'sd' }); txt(c, 'Journalist, CJP co-convenor', 96, 450, '600 34px BarlowSB', NP.paper, { id: 'sd2' }); txt(c, 'Stopped from flying to London', 96, 510, '600 40px BarlowSB', NP.acc, { id: 'sd3' }); srcTag(c, 'VARTHABHARATI 27 NOV · PTI 16 DEC 2026'); }],
    [L0('p1_63'), 9999, (c, lt) => { c.fillStyle = '#060509'; c.fillRect(0, 0, W, H); const a = L0('p1_63') + 3.4;
      txt(c, 'A LOOKOUT CIRCULAR:', 960, 380, '600 34px PlexMono', NP.gold, { align: 'center', track: 6, id: 'lc0' }); txt(c, 'FOR PEOPLE WHO MIGHT FLEE', 960, 470, '800 72px BarlowXB', NP.paper, { align: 'center', id: 'lc1' });
      if (gt > a) { txt(c, 'ACCUSED OF WHAT?', 960, 600, '800 96px BarlowXB', NP.acc, { align: 'center', id: 'lc2' }); txt(c, 'PART 2 →', 960, 720, '600 40px PlexMono', C.pink, { align: 'center', track: 8, id: 'p2' }); } }],
  ];
  runShots(ctx, gt, shots);
  const st = gt < L0('p1_55') ? ['COURTS', 'BLOCKED FOR “CHAOS”, RESTORED IN JULY', 'Delhi High Court · Abhijit Dipke v. Union of India'] : gt < L0('p1_60') ? ['COURTS', 'SUPREME COURT: NO URGENT HEARING', 'CBI-probe plea, 25 May 2026'] : ['NOVEMBER', 'LOOKOUT CIRCULARS FOR THREE LEADERS', 'At the request of Mumbai Police'];
  if (gt < L0('p1_63')) strap(ctx, gt, st[0], st[1], st[2], L0('p1_48') + .2);
  if (gt < L0('p1_49')) chapter(ctx, gt, 3, line('p1_48').chapter.title, L0('p1_48'));
  subtitles(ctx, gt); bug(ctx);
}

const SECTIONS = { S1, S2, S3, S4 };
export function drawSection(ctx, gt, sec) {
  SECTIONS[sec.id](ctx, gt);
  const nxt = TL.sections[TL.sections.findIndex(s => s.id === sec.id) + 1];
  wipe(ctx, gt, sec, c => { const n = (nxt && gt > sec.t1 - .4 ? TL.sections.indexOf(nxt) : TL.sections.indexOf(sec)) + 0;
    txt(c, String(n), 960, 640, '700 360px Oswald', 'rgba(255,255,255,.9)', { align: 'center', pass: true }); });
}
