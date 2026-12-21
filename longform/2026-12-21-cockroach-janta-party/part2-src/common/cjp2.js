// Part 2 sections for 2026-12-21-cockroach-janta-party: S5 visual-investigation, S6 kino-montage, S7 caption-news.
import { W, H, C, clamp, lerp, eo, eio, back, hash, img, frame, cover, txt, wrap, reg, TL, line, L0, L1, CLIPS,
  subtitles, tag, footTag, srcTag, bug, chapter, wipe } from './common.js';
import { runShots, photo, bottomGrad, topGrad, still, claim, ch, VI, viTag, flashIn, circle, panelImg, YEL, INK } from './kit.js';
import { K, ground, texture, shake, slamK, band, windowPic, block, digits, ring, stair, flashK } from './kino.js';

const MT = 'FILE · MUMBAI · 2016 · ZOSHUA COLAH & ISHAN DUTTA, CC BY 3.0', MM = 'FILE · MUMBAI · 2016 · INCENDIARY FILMS, CC BY 3.0', II = 'FILE · MUMBAI · 2018 · INCREDIBLE INDIA, CC BY 3.0';
export const TAG = {
  dadar_plat: MT.replace('MUMBAI', 'DADAR, MUMBAI'), dadar_train: MT.replace('MUMBAI', 'DADAR, MUMBAI'), dadar_west: MT.replace('MUMBAI', 'DADAR WEST, MUMBAI'), dadar_bridge: MT.replace('MUMBAI', 'DADAR STATION, MUMBAI'),
  churchgate: MT.replace('MUMBAI', 'CHURCHGATE STATION, MUMBAI'), tardeo: MT.replace('MUMBAI', 'WORLI SEA FACE, MUMBAI'),
  monsoon: MM, rain: MM, drive: MM, sealink: MM, nighttraf: MM, landing: 'FILE · CITY LIGHTS FROM A PLANE · 2016 · INCENDIARY FILMS, CC BY 3.0',
  wing: 'FILE · TAKE-OFF, DELHI AIRPORT · AUG 2016 · BISWARUP GANGULY, CC BY 3.0', vistara: 'FILE · DELHI AIRPORT RUNWAY · AUG 2016 · BISWARUP GANGULY, CC BY 3.0',
  local: 'FILE · MUMBAI LOCAL TRAIN · 2014 · ANITA PALIWAL, CC BY 3.0', local2: 'FILE · MUMBAI LOCAL TRAIN · 2014 · ANITA PALIWAL, CC BY 3.0',
  lightson: II.replace('MUMBAI', 'MARINE DRIVE, MUMBAI'), cst: II.replace('MUMBAI', 'CSMT STATION, MUMBAI'), bridge: II.replace('MUMBAI', 'BANDRA–WORLI SEA LINK'),
  shops: 'FILE · DWARKA ROAD, DELHI · 2014 · GLOBAL LIVES PROJECT, CC BY 3.0', roach: 'FILE · COCKROACH, LAB FOOTAGE · MONGEAU ET AL., PLOS ONE 2012 · CC BY 2.5',
  shivaji_ground: 'FILE · SHIVAJI PARK, MUMBAI · 2009 · PUBLIC DOMAIN', mpol_van: 'FILE · MUMBAI POLICE VAN, PARADE · JAN 2009 · SUYOGAEROSPACE, CC BY 3.0', mpol_patrol: 'FILE · MUMBAI POLICE ON DUTY · SUYOGAEROSPACE, CC BY 3.0',
  airport: 'FILE · TERMINAL 3, DELHI AIRPORT · 2016 · BISWARUP GANGULY, CC BY 3.0', oxu: 'FILE · OXFORD UNION LIBRARY · 2022 · MICHAEL D BECKWITH, CC0', pass_pd: 'FILE · INDIAN PASSPORT COVER · PUBLIC DOMAIN',
  js_pod: 'FILE · JITENDRA SINGH, NEW DELHI · 15 MARCH 2018 · GODL-INDIA', js_desk: 'FILE · JITENDRA SINGH (CENTRE), PRESS CONFERENCE · FEB 2018 · GODL-INDIA', js_press: 'FILE · JITENDRA SINGH, PRESS CONFERENCE · FEB 2018 · GODL-INDIA', js_cons: 'FILE · JITENDRA SINGH · MARCH 2018 · GODL-INDIA', parl_ls: 'FILE · LOK SABHA CHAMBER · 2023 · GODL-INDIA', parl_new2: 'FILE · PARLIAMENT HOUSE, NEW DELHI · 2023 · GODL-INDIA',
  jm_ritu: 'FILE · JANTAR MANTAR, NEW DELHI · RITU RAJ, CC BY 3.0', dpol_square: 'FILE · POLICE AT INDIA GATE, DELHI · AUG 2011 · BARRY POUSMAN, CC BY 2.0', cp_ph: 'FILE · CONNAUGHT PLACE, DELHI · 2010 · PUBLIC DOMAIN', cp_view: 'FILE · CONNAUGHT PLACE, DELHI · 2007 · CARLTON BROWNE, CC BY 2.0', cp_flag: 'FILE · CENTRAL PARK, DELHI · 2014 · HARIVYASI, CC0',
  cjp_stage: 'PHOTO · CJP STAGE, NEET PROTEST · BENGALURU · JUNE 2026 · SUBIN SIBY, CC0', neet_crowd: 'PHOTO · NEET PAPER-LEAK PROTEST · BENGALURU · JUNE 2026 · SUBIN SIBY, CC0', gyanesh: 'FILE · CEC GYANESH KUMAR · OCT 2025 · ELECTION COMMISSION, GODL-INDIA',
};
// full-frame moving footage, slowed if the clip is shorter than the shot (never reversed)
function vid(c, n, lt, d, o = {}) {
  const len = CLIPS[n] / 24 - .05, from = o.from || 0, sp = Math.min(o.speed || 1, (len - from) / Math.max(d, .1));
  cover(c, frame(n, lt, { from, speed: sp }), 0, 0, W, H, { zoom: (o.zoom || 1) + (o.push ?? .03) * lt / Math.max(d, 1), fx: o.fx ?? .5, fy: o.fy ?? .5, filter: o.filter });
  if (o.dim) { c.fillStyle = `rgba(8,8,12,${o.dim})`; c.fillRect(0, 0, W, H); }
}
function pic(c, n, lt, d, o = {}) { still(c, n, lt, d, { z0: 1.0, dz: .07, ...o }); if (o.dim) { c.fillStyle = `rgba(8,8,12,${o.dim})`; c.fillRect(0, 0, W, H); } }
function shade(c) { bottomGrad(c, .9, 480); topGrad(c); }

// ===================== S5 visual-investigation: one clock, read in the picture =====================
function clock(c, gt, t0, date, label, { x = 96, y = 800 } = {}) {   // the section's clock: a big date on the evidence
  if (gt < t0) return; c.font = '700 130px Oswald'; const w = c.measureText(date).width;
  c.fillStyle = 'rgba(11,12,14,.82)'; c.fillRect(x, y - 122, w + 56, 150); c.fillStyle = VI.red; c.fillRect(x, y - 122, 12, 150);
  txt(c, date, x + 34, y, '700 130px Oswald', VI.t, { id: 'clk' });
  if (label) { c.font = '700 46px Oswald'; const lw = c.measureText(label).width; c.fillStyle = 'rgba(11,12,14,.82)'; c.fillRect(x, y + 36, lw + 56, 68); txt(c, label, x + 34, y + 87, '700 46px Oswald', VI.t, { id: 'clkl' }); }
  flashIn(c, gt, t0);
}
function bigVI(c, gt, t0, s, x, y, size, col = VI.t) { if (gt < t0) return; c.save(); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 24; txt(c, s, x, y, `700 ${size}px Oswald`, col, { id: 'b' + s.slice(0, 6) }); c.restore(); }
function strip(c, gt, t0, x, y, w, head, lines, src, hi, hat) {   // a quoted line re-set from the court report, the decisive words highlighted
  if (gt < t0) return; const h = 130 + lines.length * 76; c.fillStyle = VI.paper; c.fillRect(x, y, w, h);
  txt(c, head, x + 34, y + 50, '600 21px PlexMono', '#5b574c', { track: 1, id: 'sh' + y });
  lines.forEach((s, i) => { const f = 'italic 500 54px SerifIt'; c.font = f;
    if (hi[i] && gt > hat) { const a = s.indexOf(hi[i]), x0 = c.measureText(s.slice(0, a)).width, ww = c.measureText(hi[i]).width; c.save(); c.globalAlpha = .62; c.globalCompositeOperation = 'multiply'; c.fillStyle = VI.red; c.fillRect(x + 34 + x0 - 6, y + 76 + i * 76, (ww + 12) * clamp((gt - hat - i * .35) / .4), 62); c.restore(); }
    txt(c, s, x + 34, y + 124 + i * 76, f, VI.pink, { id: 'sl' + y + i }); });
  tag(c, 'SOURCE · ' + src, x + w - 420, y + h - 48, 'source'); flashIn(c, gt, t0);
}
function check(c, gt, t0, s, x, y, ok = true) { if (gt < t0) return; c.fillStyle = 'rgba(11,12,14,.86)'; c.font = '600 48px InterTight'; const w = c.measureText(s).width; c.fillRect(x - 16, y - 58, w + 124, 86);
  if (ok) { c.fillStyle = VI.red; c.fillRect(x, y - 42, 54, 54); txt(c, '✓', x + 10, y + 2, '700 42px InterTight', '#fff', { pass: true }); } else { c.setLineDash([8, 6]); c.strokeStyle = VI.red; c.lineWidth = 3; c.strokeRect(x, y - 42, 54, 54); c.setLineDash([]); }
  txt(c, s, x + 80, y, '600 48px InterTight', VI.t, { id: 'ck' + s.slice(0, 8) }); }
function S5(ctx, gt) {
  const T = i => L0('p2_' + String(i).padStart(2, '0'));
  const F = (n, o) => (c, lt, d) => { (CLIPS[n] ? vid : pic)(c, n, lt, d, o); shade(c); footTag(c, TAG[n]); };
  const mix = (n, o, f) => (c, lt, d, g) => { F(n, o)(c, lt, d); f(c, lt, d, g); };
  runShots(ctx, gt, [
    [0, T(2), F('dadar_plat', {})],
    [T(2), T(3), mix('shivaji_ground', { fy: .35 }, c => { clock(c, gt, T(2) + .2, '2 OCT 2026', 'RALLY CALLED: SHIVAJI PARK'); srcTag(c, 'PTI · 27 SEP & 3 OCT 2026'); })],
    [T(3), T(4), mix('mpol_patrol', { fy: .35, fx: .55, z0: 1.2, dim: .15 }, c => { bigVI(c, gt, T(3) + .15, 'PERMISSION: REFUSED', 96, 850, 120, VI.t); if (gt > T(3) + .5) { c.fillStyle = VI.red; c.fillRect(96, 876, 900 * eo((gt - T(3) - .5) / .4), 10); } srcTag(c, 'PTI VIA SIASAT · 27 SEP 2026'); })],
    [T(4), T(5), mix('dadar_train', {}, c => clock(c, gt, T(4) + 1.4, '3 OCT 2026', 'FIR REGISTERED'))],
    [T(5), T(6), mix('mpol_van', { fy: .45, dim: .2 }, c => { check(c, gt, T(5) + .1, 'Unlawful assembly · BNS s.189', 112, 770, false); check(c, gt, T(5) + .5, 'Disobeying a lawful order · BNS s.223', 112, 880, false); srcTag(c, 'PTI · 3 OCT · FREE PRESS JOURNAL · 26 NOV 2026'); })],
    [T(6), T(7), mix('dadar_west', {}, c => { bigVI(c, gt, T(6) + .9, 'SO FAR: FAIR.', 96, 860, 150); tag(c, 'OPINION', 56, 92, 'source'); })],
    [T(7), T(8), mix('mpol_van', { fy: .55, z0: 1.25, dz: .05, fx: .8, dim: .35 }, c => { bigVI(c, gt, T(7) + .1, 'MAXIMUM SENTENCE', 96, 520, 64, VI.t); bigVI(c, gt, T(7) + 1.6, '6 MONTHS', 96, 820, 300, VI.t); srcTag(c, 'BHARATIYA NYAYA SANHITA, s.189(2)'); })],
    [T(8), T(9), mix('vistara', {}, c => clock(c, gt, T(8) + .15, '7 WEEKS LATER', 'THREE NAMES GO TO THE AIRPORTS'))],
    [T(9), T(10), mix('airport', { dim: .45 }, c => { c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 18; ['“…concerns that they might', 'leave the country.”'].forEach((s, i) => txt(c, s, 110, 640 + i * 104, 'italic 500 90px SerifIt', VI.t, { id: 'lc' + i })); c.restore(); txt(c, 'Senior police officer, as reported', 110, 820, '600 40px InterTight', VI.t, { id: 'who' }); srcTag(c, 'DAILY PIONEER · 26 NOV · CHENAB TIMES · 15 DEC 2026'); })],
    [T(10), T(11), mix('wing', {}, c => { bigVI(c, gt, T(10) + 1.9, 'THE PROBLEM IS THEY WON’T GO AWAY', 96, 860, 92); tag(c, 'OPINION', 56, 92, 'source'); })],
    [T(11), T(14), (c, lt, d) => { vid(c, 'landing', lt, d, { from: 1, dim: .3 }); topGrad(c); footTag(c, TAG.landing);
      bigVI(c, gt, T(11) + .1, 'WHAT IS A LOOKOUT CIRCULAR FOR?', 110, 200, 76);
      strip(c, gt, T(12), 110, 250, 1500, 'J&K HIGH COURT · AMAN GEHLOT v. ACB · AS REPORTED', ['“…in cases where the accused is', 'deliberately evading summons/arrest…”'], 'LIVELAW · 13 JAN 2024', ['', 'deliberately evading'], T(12) + 4.6);
      strip(c, gt, T(13), 110, 600, 1500, 'DELHI HIGH COURT · RITU SINGAL · 17 APR 2026', ['An LOC is a “last-resort measure”.'], 'SCC ONLINE · 15 OCT 2026', ['last-resort'], T(13) + 2.4); }],
    [T(14), T(15), mix('nighttraf', {}, c => { bigVI(c, gt, T(14) + .2, 'DID HE EVADE A SUMMONS?', 96, 860, 120); })],
    [T(15), T(16), mix('local', { from: .5 }, c => { clock(c, gt, T(15) + .2, '16 DEC 2026', null, { y: 560 }); check(c, gt, T(15) + .9, 'Summoned by Mumbai Police', 112, 680); check(c, gt, T(15) + 2.3, 'Turned up', 112, 780); check(c, gt, T(15) + 3.5, 'Questioned for nearly 2 hours', 112, 880); srcTag(c, 'PTI VIA DECCAN HERALD · 16 DEC 2026'); })],
    [T(16), T(17), mix('local', { from: 7.6 }, c => { bigVI(c, gt, T(16) + .4, 'A MAN WITH AN APPOINTMENT', 96, 860, 118); })],
    [T(17), T(17) + 2.3, mix('airport', { z0: 1.1 }, c => { bigVI(c, gt, T(17) + .05, 'SAURAV DAS', 96, 830, 110); bigVI(c, gt, T(17) + .05, 'Stopped, 23 Nov', 96, 910, 54); srcTag(c, 'ANI · 18 DEC · NEWSDRUM · 26 NOV 2026'); })],
    [T(17) + 2.3, T(18), mix('oxu', { fy: .6 }, c => { bigVI(c, gt, T(17) + 2.3, 'BOUND FOR OXFORD', 96, 880, 90); })],
    [T(18), T(18) + 3.1, (c, lt, d) => { cover(c, photo('pass_pd'), 0, 0, W, H, { zoom: 1 + .06 * lt, fy: .45, filter: 'brightness(1.15)' }); shade(c); footTag(c, TAG.pass_pd); bigVI(c, gt, T(18) + .1, 'A SECOND, SEPARATE CASE', 96, 860, 110); }],
    [T(18) + 3.1, T(20), (c, lt, d) => { cover(c, photo('pass_pd'), 0, 0, W, H, { zoom: 1.2, filter: 'blur(30px) brightness(.38)' }); panelImg(c, 'pass_pd', 110, 120, 560, 790, 'img', lt); footTag(c, TAG.pass_pd);
      const x = 780; txt(c, 'PASSPORT OFFICE, TO THE COURT:', x, 200, '700 76px Oswald', VI.t, { id: 'st' });
      check(c, gt, T(18) + 3.2, 'No birth record found in Puducherry', x, 330); check(c, gt, T(19) + .5, 'Passport still valid', x, 440); check(c, gt, T(19) + 2.0, 'No decision taken', x, 550);
      check(c, gt, T(19) + 3.4, 'His birthplace: Das disputes the inquiry', x, 680, false); check(c, gt, T(19) + 6.0, 'Next hearing: 22 January 2027', x, 790, false);
      tag(c, 'SOURCE · ANI 18 DEC · HANS INDIA · OPEN PRESS 18 DEC 2026', x, 850, 'source'); flashIn(c, gt, T(18) + 3.1); }],
    [T(20), T(20) + 2.75, mix('dadar_bridge', {}, c => { bigVI(c, gt, T(20) + .05, 'FAIR QUESTION.', 96, 860, 150); tag(c, 'OPINION', 56, 92, 'source'); })],
    [T(20) + 2.75, 9999, mix('shivaji_ground', { fy: .5, z0: 1.12 }, c => { bigVI(c, gt, T(20) + 2.8, 'A BIRTHPLACE ISN’T', 96, 730, 120); bigVI(c, gt, T(20) + 4.0, 'AN ESCAPE PLAN.', 96, 870, 120, VI.red); tag(c, 'OPINION', 56, 92, 'source'); })],
  ]);
  chapter(ctx, gt, 4, line('p2_01').chapter.title, .5);
  subtitles(ctx, gt); bug(ctx);
}

// ===================== S6 kino-montage: the case against us, at full force =====================
function win(c, gt, t0, n, x, y, w, h, o = {}) {   // window with a photo or running footage, natural colour, ink border
  const k = slamK(gt, t0, .15); if (k <= 0) return; const sk = o.skew || 0;
  c.save(); c.translate((o.from ?? 1) * (1 - k) * 2100, 0); c.beginPath(); c.moveTo(x + sk, y); c.lineTo(x + w + sk, y); c.lineTo(x + w - sk, y + h); c.lineTo(x - sk, y + h); c.closePath();
  c.save(); c.clip(); const im = CLIPS[n] ? frame(n, Math.min(gt - t0, CLIPS[n] / 24 - .1), { from: o.at || 0 }) : photo(n);
  cover(c, im, x - Math.abs(sk), y, w + 2 * Math.abs(sk), h, { zoom: (o.zoom || 1.02) + .012 * (gt - t0), fx: o.fx ?? .5, fy: o.fy ?? .4 }); c.restore();
  c.beginPath(); c.moveTo(x + sk, y); c.lineTo(x + w + sk, y); c.lineTo(x + w - sk, y + h); c.lineTo(x - sk, y + h); c.closePath(); c.lineWidth = 8; c.strokeStyle = o.border || K.ink; c.stroke(); c.restore();
}
const B = (c, gt, t0, s, x, y, o) => block(c, gt, t0, s, x, y, o);
function S6(ctx, gt) {
  const T = i => L0('p2_' + String(i).padStart(2, '0'));
  const sheet = (kind, hit, f) => (c, lt, d) => { c.save(); ground(c, kind); shake(c, gt, hit, 9); f(c, lt, d); c.restore(); };
  runShots(ctx, gt, [
    [0, T(22), sheet('ink', T(21), (c, lt, d) => { win(c, gt, T(21) - .4, 'parl_new2', 0, 0, W, H, { border: K.ink, from: 0, fy: .5 }); c.fillStyle = 'rgba(20,18,16,.35)'; c.fillRect(0, 0, W, H); band(c, gt, T(21) + 1.75, 1250, 560, 2600, 170, K.red, { text: 'THE CASE AGAINST US', size: 104 }); footTag(c, TAG.parl_new2); })],
    [T(22), T(23), sheet('paper', T(22), c => { band(c, gt, T(22), 1500, 330, 2400, 420, K.red); win(c, gt, T(22) + .1, 'js_pod', 900, 110, 860, 760, { skew: 60, fx: .3, fy: .2, zoom: 1 });
      B(c, gt, T(22) + .5, '5 NOV 2026', 96, 250, { size: 84 }); B(c, gt, T(22) + 1.8, 'JITENDRA SINGH', 96, 370, { size: 60, col: K.red }); B(c, gt, T(22) + 5.4, '“ENOUGH EVIDENCE”', 96, 640, { size: 100 }); B(c, gt, T(22) + 7.6, '“ANTI-INDIA NGOs”', 96, 800, { size: 100, col: K.red });
      texture(c); footTag(c, TAG.js_pod); srcTag(c, 'THE WEEK · THE FEDERAL · 5 NOV 2026'); })],
    [T(23), T(24), sheet('ink', T(23), c => { win(c, gt, T(23), 'js_desk', 1000, 100, 840, 760, { skew: 50, border: K.paper, fx: .45 });
      B(c, gt, T(23) + .5, 'DIPKE', 96, 330, { size: 110, col: K.paper, tcol: K.ink }); B(c, gt, T(23) + 1.2, '← “US-BASED DONORS”', 96, 455, { size: 62, col: K.red });
      B(c, gt, T(23) + 4.2, 'RANKA', 96, 640, { size: 110, col: K.paper, tcol: K.ink }); B(c, gt, T(23) + 4.9, '← “PAKISTANI POLITICIANS”', 96, 770, { size: 62, col: K.red });
      B(c, gt, T(23) + .2, 'HIS ALLEGATION:', 96, 196, { size: 40, col: K.red }); footTag(c, TAG.js_desk); srcTag(c, 'THE WEEK · THE FEDERAL · 5 NOV 2026'); })],
    [T(24), T(25), sheet('red', T(24), c => { win(c, gt, T(24), 'shops', 700, 90, 1180, 780, { skew: 70, from: -1, at: 1 }); B(c, gt, T(24) + 1.4, 'IF IT’S TRUE,', 96, 480, { size: 130 }); B(c, gt, T(24) + 2.4, 'I’M WRONG.', 96, 670, { size: 130, col: K.paper, tcol: K.ink }); texture(c); footTag(c, TAG.shops); tag(c, 'OPINION', 56, 92, 'source'); })],
    [T(25), T(26), sheet('paper', T(25), c => { band(c, gt, T(25), 400, 760, 2600, 300, K.ink); win(c, gt, T(25) + .1, 'cjp_stage', 960, 90, 880, 740, { skew: 50, fx: .92, fy: 0, zoom: 1 }); B(c, gt, T(25) + .3, 'SAURAV DAS, CJP', 96, 260, { size: 56 }); B(c, gt, T(25) + .9, '“BASELESS”', 96, 440, { size: 150, col: K.red });
      B(c, gt, T(25) + 1.7, '“NO EVIDENCE OR', 96, 630, { size: 76, col: K.paper2, tcol: K.ink }); B(c, gt, T(25) + 1.8, 'JUSTIFICATION HAS BEEN PROVIDED”', 96, 730, { size: 56, col: K.paper2, tcol: K.ink }); texture(c); footTag(c, TAG.cjp_stage); srcTag(c, 'THE WEEK · 7 NOV 2026'); })],
    [T(26), T(27), sheet('ink', T(26), c => { win(c, gt, T(26), 'dpol_square', 900, 50, 940, 900, { skew: 60, border: K.paper, fy: .78, zoom: 1.0 }); digits(c, gt, T(26) + 2.0, '118', 96, 640, { size: 420 }); B(c, gt, T(26) + 2.0, 'POLICE & SECURITY PERSONNEL HURT', 96, 780, { size: 50, col: K.paper, tcol: K.ink }); B(c, gt, T(26) + 1.2, '20 JULY 2026 · DELHI', 96, 230, { size: 54, col: K.red }); footTag(c, TAG.dpol_square); srcTag(c, 'DELHI POLICE VIA AL JAZEERA / REUTERS · 21 JUL 2026'); })],
    [T(27), T(29), sheet('paper', T(27), (c, lt) => { win(c, gt, T(27), 'jm_ritu', 0, 0, W, H, { from: 0, border: K.ink }); c.fillStyle = 'rgba(237,228,208,.25)'; c.fillRect(0, 0, W, H);
      if (gt < T(28)) stair(c, gt, [{ at: T(27) + .6, year: '10 OCT', label: 'PEACE BONDS SIGNED' }, { at: ch('p2_27', 1).t0 + .6, year: '13 OCT', label: 'BACK AT JANTAR MANTAR' }]);
      else { B(c, gt, T(28) + 1.0, '“NO RESPECT FOR LAW”', 150, 420, { size: 130, col: K.red }); B(c, gt, T(28) + 2.6, '7 DAYS IN TIHAR JAIL', 150, 620, { size: 110 }); B(c, gt, T(28) + 1.2, 'SPECIAL EXECUTIVE MAGISTRATE, DELHI', 150, 500, { size: 40, col: K.paper, tcol: K.ink }); }
      texture(c); footTag(c, TAG.jm_ritu); srcTag(c, gt < T(28) ? 'NEWSX 21 OCT · MILLENNIUM POST · OCT 2026' : 'LAWBEAT 20 OCT · THE WIRE 21 OCT 2026'); })],
    [T(29), T(30), sheet('ink', T(29), c => { win(c, gt, T(29), 'cp_ph', 0, 0, W, H, { from: -1, border: K.ink, fy: .4 }); c.fillStyle = 'rgba(20,18,16,.3)'; c.fillRect(0, 0, W, H); band(c, gt, T(29) + 1.4, 960, 560, 2600, 190, K.red, { text: 'OCTOBER WAS NOT A WIN', size: 118 }); footTag(c, TAG.cp_ph); tag(c, 'OPINION', 56, 92, 'source'); })],
    [T(30), T(31), sheet('paper', T(30), c => { const big = gt > ch('p2_30', 2).t0 - 1.2;
      win(c, gt, T(30), 'cp_flag', 1300, 60, 560, 880, { skew: 40, fy: .1 });
      for (let i = 0; i < 12; i++) { const at = T(30) + 1.4 + i * .13, k = slamK(gt, at, .1); if (k <= 0) continue; const x = 96 + (i % 6) * 178, y = 170 + Math.floor(i / 6) * 178; const lit = i < 6 && gt > T(30) + 3.1 + i * .12; c.fillStyle = lit ? K.red : K.ink; c.globalAlpha = k; c.fillRect(x, y, 158, 158); c.globalAlpha = 1; txt(c, String(i + 1), x + 79, y + 112, '700 92px Oswald', K.paper, { align: 'center', pass: true }); }
      B(c, gt, T(30) + 3.6, '6 OF 12: PAST LINKS TO AAP', 96, 640, { size: 78, col: K.red }); if (big) B(c, gt, ch('p2_30', 2).t0 - .9, 'RANKA: ₹21,100 DONATED TO AAP, 2025-26', 96, 790, { size: 54 });
      texture(c); footTag(c, TAG.cp_flag); srcTag(c, 'THEPRINT · 13 AUG · OUTLOOK / AAP FILING · 29 SEP 2026'); })],
    [T(31), T(32), sheet('red', T(31), c => { win(c, gt, T(31), 'dadar_bridge', 620, 80, 1240, 800, { skew: 70, from: 1 }); B(c, gt, T(31) + 1.8, 'SATIRE?', 96, 420, { size: 150, col: K.paper, tcol: K.ink }); if (gt > T(31) + 3.0) { c.fillStyle = K.ink; c.fillRect(80, 370, 520 * eo((gt - T(31) - 3.4) / .2), 16); } B(c, gt, T(31) + 3.3, 'POLITICS IN A COSTUME', 96, 640, { size: 110 }); texture(c); footTag(c, TAG.dadar_bridge); tag(c, 'THE OTHER SIDE’S ARGUMENT', 56, 92, 'source'); })],
    [T(32), T(33), sheet('paper', T(32), c => { win(c, gt, T(32), 'parl_ls', 0, 0, W, H, { from: 0, border: K.ink }); c.fillStyle = 'rgba(20,18,16,.35)'; c.fillRect(0, 0, W, H); B(c, gt, T(32) + 1.2, 'THE AAP QUESTION: FAIR', 110, 480, { size: 110, col: K.paper, tcol: K.ink }); B(c, gt, T(32) + 2.3, 'BROKEN PROMISES: A PRICE', 110, 670, { size: 110, col: K.red }); footTag(c, TAG.parl_ls); tag(c, 'OPINION', 56, 92, 'source'); })],
    [T(33), T(34), sheet('ink', T(33), c => { win(c, gt, T(33), 'js_pod', 1000, 80, 800, 800, { skew: 50, border: K.paper, fx: .2, fy: .1, zoom: 1.12 }); const n = Math.round(47 * eo((gt - T(33) - 1.2) / 1.6)); if (gt > T(33) + .8) { txt(c, String(n), 96, 640, '700 440px Oswald', K.red, { pass: true }); reg('d47', '47', 96, 300, 560, 650); } B(c, gt, T(33) + 1.7, 'DAYS SINCE THE CHARGE', 96, 780, { size: 64, col: K.paper, tcol: K.ink }); B(c, gt, T(33) + .3, '5 NOV → 22 DEC 2026', 96, 230, { size: 54, col: K.red }); footTag(c, TAG.js_pod); })],
    [T(34), T(35), sheet('paper', T(34), c => { win(c, gt, T(34), 'cp_view', 1080, 60, 780, 860, { skew: 60, fy: .2 }); const a = ch('p2_34', 1).t0; [['0 DOCUMENTS', a + .4], ['0 CASES', a + 1.3], ['0 FINDINGS', a + 2.0]].forEach(([s, t], i) => B(c, gt, t, s, 96, 330 + i * 190, { size: 130, col: i % 2 ? K.ink : K.red })); B(c, gt, a + .4, 'MADE PUBLIC, THAT WE COULD FIND', 96, 850, { size: 44, col: K.paper2, tcol: K.ink }); texture(c); footTag(c, TAG.cp_view); srcTag(c, 'NEXT WEEK SEARCH · 22 DEC 2026'); })],
    [T(35), T(36), sheet('ink', T(35), c => { win(c, gt, T(35), 'js_cons', 0, 0, W, H, { from: 0, border: K.ink, fx: 0, fy: .3 }); c.fillStyle = 'rgba(20,18,16,.25)'; c.fillRect(0, 0, W, H); B(c, gt, T(35) + 3.2, 'NOT A LINE FOR REPORTERS.', 720, 560, { size: 88, col: K.paper, tcol: K.ink }); B(c, gt, T(35) + 5.0, 'A PROSECUTION.', 720, 760, { size: 160, col: K.red }); footTag(c, TAG.js_cons); tag(c, 'OPINION', 56, 92, 'source'); })],
    [T(36), T(38), sheet('paper', T(36), c => { if (gt < T(37)) { win(c, gt, T(36), 'jm_ritu', 1060, 60, 800, 860, { skew: 60, fx: .3 }); B(c, gt, T(36) + .2, 'THE MAGISTRATE:', 96, 330, { size: 84 }); B(c, gt, T(36) + 2.0, 'ASST. COMMISSIONER, DELHI POLICE', 96, 510, { size: 56, col: K.red }); B(c, gt, T(36) + 4.0, 'NOT A JUDGE', 96, 700, { size: 130 }); footTag(c, TAG.jm_ritu); srcTag(c, 'NEWSLAUNDRY · 20 OCT · NEWSX · 21 OCT 2026'); }
      else { win(c, gt, T(37), 'dpol_square', 0, 0, W, H, { from: 0, fy: .8 }); c.fillStyle = 'rgba(237,228,208,.18)'; c.fillRect(0, 0, W, H); [['ARRESTED THEM', 'POLICE', T(37) + .3], ['ASKED FOR MORE CUSTODY', 'POLICE', T(37) + 1.8], ['SAID YES', 'POLICE OFFICER', T(37) + 3.3]].forEach(([a, b, t], i) => { const w = B(c, gt, t, b, 110 + i * 130, 370 + i * 180, { size: 90, col: K.red, id: 'pp' + i }); if (w) B(c, gt, t + .15, a, 110 + i * 130 + w + 14, 370 + i * 180, { size: 90, id: 'pa' + i }); }); footTag(c, TAG.dpol_square); }
      texture(c); })],
    [T(38), 9999, sheet('ink', T(38), c => { win(c, gt, T(38), 'shops', 0, 0, W, H, { from: 0, at: 5.2, border: K.ink }); band(c, gt, T(38) + .25, 960, 560, 2600, 190, K.red, { text: 'THAT SHOULD BOTHER YOU', size: 112 }); footTag(c, TAG.shops); tag(c, 'OPINION', 56, 92, 'source'); })],
  ]);
  chapter(ctx, gt, 5, line('p2_21').chapter.title, L0('p2_21'));
  subtitles(ctx, gt); bug(ctx);
}

// ===================== S7 caption-news: two lists and the verdict =====================
function listCard(c, gt, title, items, { x = 110, y = 250 } = {}) {
  c.fillStyle = 'rgba(14,14,12,.84)'; c.fillRect(x, y - 90, 1080, 130 + items.length * 118); c.fillStyle = YEL; c.fillRect(x, y - 90, 1080, 82); txt(c, title, x + 26, y - 30, '700 52px Oswald', INK, { id: 'lt' });
  items.forEach(([s, t], i) => { if (gt < t) return; const yy = y + 84 + i * 118, k = back((gt - t) / .14); c.save(); c.translate(x + 26, yy); c.scale(k, k); c.strokeStyle = YEL; c.lineWidth = 6; c.strokeRect(0, -46, 52, 52); c.restore(); txt(c, s, x + 108, yy, '700 58px Oswald', '#F7F5EF', { id: 'li' + i }); });
}
function roachWin(c, lt) { c.fillStyle = '#0D0C0B'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(960, 400, 50, 960, 400, 900); g.addColorStop(0, 'rgba(142,63,214,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 40; c.fillStyle = '#fff'; c.fillRect(552, 92, 816, 612); c.restore(); cover(c, frame('roach', Math.min(lt, 8.8)), 560, 100, 800, 596); }
function S7(ctx, gt) {
  const T = i => L0('p2_' + String(i).padStart(2, '0'));
  const F = (n, o) => (c, lt, d) => { (CLIPS[n] ? vid : pic)(c, n, lt, d, o); shade(c); footTag(c, TAG[n]); };
  const cap = (n, o, parts, at, co = {}, src) => (c, lt, d) => { F(n, o)(c, lt, d); claim(c, gt, at, parts, co); if (src) srcTag(c, src); else tag(c, 'OPINION', 56, 92, 'source'); };
  const t44 = ch('p2_44', 1), r = ch('p2_53', 1);
  runShots(ctx, gt, [
    [0, T(40), F('bridge', {})],
    [T(40), T(41), cap('vistara', { from: 4.5 }, ['WITHDRAW', 'THE', '{CIRCULARS.}'], T(40) + .3, { size: 120 })],
    [T(41), T(42), cap('js_press', { fy: .25 }, ['PUBLISH IT', '{OR DROP IT.}'], T(41) + .1, { size: 120 })],
    [T(42), T(43), cap('landing', { from: 4.2 }, ['A {HEARING.}', 'IN THE OPEN.'], T(42) + .8, { size: 110 })],
    [T(43), T(44), (c, lt) => { roachWin(c, lt + .5); footTag(c, TAG.roach); claim(c, gt, T(43) + .4, ['NOW, THE', '{COCKROACHES.}'], { size: 110 }); }],
    [T(44), T(45), cap('churchgate', {}, ['“VERY', '{TRANSPARENT”}'], T(44) + 3.3, { size: 130 }, 'DIPKE · BUSINESS TODAY · 3 AUG 2026')],
    [T(45), T(46), cap('cst', {}, ['WHAT’S IT', 'GOT TO DO', '{WITH THE EC?}'], T(45) + 2.4, { size: 92 }, 'DIPKE, 1 OCT, PARAPHRASED · IANS 18 OCT · NEWSBYTES 2 OCT 2026')],
    [T(46), T(46) + 1.2, cap('cjp_stage', { z0: 1.0 }, ['{EVERYTHING.}'], T(46) + .05, { size: 170 })],
    [T(46) + 1.2, T(47), cap('gyanesh', { fy: .3 }, ['YOUR BOOKS: OPEN.', '{MINE: IN A DRAWER.}'], T(46) + 2.2, { size: 88 })],
    [T(47), T(48), (c, lt, d) => { F('local2', {})(c, lt, d); const a = T(47); listCard(c, gt, 'PUBLISH IT', [['WHO GAVE', a + 1.1], ['HOW MUCH', a + 1.8], ['WHAT IT WAS SPENT ON', a + 2.4], ['WHO CAME FROM WHICH PARTY', a + 2.9]]); }],
    [T(48), T(49), cap('monsoon', {}, ['{HOUSING SOCIETIES}', 'MANAGE IT.'], T(48) + .5, { size: 100 })],
    [T(49), T(50), cap('tardeo', {}, ['REFUSED A GROUND?', '{GO TO COURT.}'], T(49) + .9, { size: 96 })],
    [T(50), T(51), (c, lt, d) => { vid(c, 'rain', lt, d, {}); shade(c); footTag(c, TAG.rain); tag(c, 'OPINION', 56, 92, 'source'); listCard(c, gt, 'WHAT WOULD CHANGE MY MIND', [['A COURT FINDS FOREIGN MONEY', T(50) + 1.6], ['PROOF ITS LEADERS PLANNED VIOLENCE', T(50) + 2.5]], { y: 480 }); }],
    [T(51), T(52), cap('drive', {}, ['I COULD', '{BE WRONG.}'], T(51) + .15, { size: 130 })],
    [T(52), T(53), (c, lt) => { roachWin(c, lt * 1.4 + 2.2); footTag(c, TAG.roach); claim(c, gt, T(52) + .4, ['IT', '{SURVIVES', 'BEING STEPPED ON.}'].slice(0, 0).concat(['IT SURVIVES', '{BEING STEPPED ON.}']), { size: 100 }); }],
    [T(53), T(54), (c, lt, d) => { vid(c, 'lightson', Math.max(0, lt - .2), d - .2, { push: .02 }); shade(c); footTag(c, TAG.lightson); claim(c, gt, T(53) + .1, ['STOP STEPPING.'], { size: 110, hold: r.t0 - T(53) - .15 - .6 }); claim(c, gt, T(53) + 1.25, ['{SWITCH ON THE LIGHT.}'], { size: 130 }); }],
    [T(54), T(54) + 5.2, cap('cjp_stage', { z0: 1.0, dz: .08 }, ['20 MILLION FOLLOWERS.', '{OPEN BOOKS?}'], T(54) + .9, { size: 90 })],
    [T(54) + 5.2, 9999, (c, lt, d) => { vid(c, 'sealink', lt, 6, {}); shade(c); footTag(c, TAG.sealink); claim(c, gt, T(54) + 5.4, ['{YES,}', 'LIKE A PARTY'], { size: 100, y: 700 }); claim(c, gt, T(54) + 6.3, ['{NO,}', 'THAT’S SQUASHING IT'], { size: 100, y: 850 }); if (gt > T(54) + 8.2) tag(c, 'TELL US IN THE COMMENTS', 56, 92, 'source'); }],
  ]);
  chapter(ctx, gt, 6, line('p2_39').chapter.title, L0('p2_39'));
  subtitles(ctx, gt); bug(ctx);
}

const SECTIONS = { S5, S6, S7 };
export function drawSection(ctx, gt, sec) {
  SECTIONS[sec.id](ctx, gt);
  const nxt = TL.sections[TL.sections.findIndex(s => s.id === sec.id) + 1];
  wipe(ctx, gt, sec, c => { const n = (nxt && gt > sec.t1 - .4 ? TL.sections.indexOf(nxt) : TL.sections.indexOf(sec)) + 4;
    txt(c, String(n), 960, 640, '700 360px Oswald', 'rgba(255,255,255,.9)', { align: 'center', pass: true }); });
}
