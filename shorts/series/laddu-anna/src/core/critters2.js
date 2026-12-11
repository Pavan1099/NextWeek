// VERSION v2 (character redesign v2, from Ep 4). Kaalu = big muscular black pit-bull-type dog with French-bulldog bat ears
// and a purple rope collar; Rani = heavy old black classic bullet-style motorcycle, chrome tank stripes, round headlamp "eyes",
// purple handlebar ribbon, no brand names or logos. Camera-facing cut-outs (same Critter class as v1).
//   new Critter(drawKaalu2, { w: 1.35, aspect: 0.75 })   new Critter(drawRani2, { w: 2.3, aspect: 0.7 })
import { INK } from './toon.js';
export { Critter } from './critters.js';
export const VERSION = 'v2';

const FUR = '#26222F', FURHI = '#4C4762', FURDK = '#16131D', SKIN = '#3A3446';
/** Kaalu v2. Canvas 1024 x 768, ground y 730, faces RIGHT. st: { run (phase, 0 = standing), sit, tail, ear, talk, blink, mood, tongue, flip, bob, jowl } */
export function drawKaalu2(g, st = {}) {
  const S = { run: 0, sit: 0, mood: 'neutral', talk: 0, tail: 0, ear: 0, blink: 0, flip: 0, tongue: 0, bob: 0, jowl: 0, mud: 0, ...st };
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  if (S.flip) { g.translate(1024, 0); g.scale(-1, 1); }
  const run = !!S.run, ph = S.run || 0, by = (S.sit ? 34 : 0) - (run ? Math.abs(Math.sin(ph)) * 18 : 0) + S.bob;
  // tail: short, thick, whippy
  const ta = Math.sin(S.tail) * 0.5;
  g.save(); g.translate(250, 400 + by + (S.sit ? 60 : 0)); g.rotate(-0.9 + ta);
  g.strokeStyle = INK; g.lineWidth = 38; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-60, -40, -96, -110); g.stroke(); g.strokeStyle = FUR; g.lineWidth = 24; g.stroke(); g.restore();
  // legs: thick, muscular, short
  const leg = (x, off, back) => {
    if (S.sit && back) { g.fillStyle = FUR; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.ellipse(x + 20, 640 + by * 0.4, 110, 80, -0.2, 0, 7); g.fill(); g.stroke(); g.fillStyle = FURDK; g.beginPath(); g.ellipse(x + 80, 712, 60, 22, 0, 0, 7); g.fill(); g.stroke(); return; }
    const a = run ? Math.sin(ph + off) : 0, lift = run ? Math.max(0, Math.cos(ph + off)) * 46 : 0, fx = x + a * 56, fy = 730 - lift;
    const kx = x + a * 30 + (back ? -14 : 10), ky = 620 + by * 0.5 - lift * 0.5;
    g.strokeStyle = INK; g.lineWidth = 74; g.beginPath(); g.moveTo(x, 470 + by); g.quadraticCurveTo(kx, ky, fx, fy - 30); g.stroke();
    g.strokeStyle = back ? FURDK : FUR; g.lineWidth = 58; g.stroke();
    g.fillStyle = FURDK; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(fx + 18, fy - 14, 50, 24, 0, 0, 7); g.fill(); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 4; [-14, 4, 22].forEach((dx) => { g.beginPath(); g.moveTo(fx + 28 + dx, fy - 4); g.lineTo(fx + 30 + dx, fy - 18); g.stroke(); });
  };
  leg(330, 0, true); leg(640, Math.PI, false); leg(380, Math.PI, true); leg(690, 0, false);
  // body: barrel chest at the front, tucked waist, big haunch
  const bp = new Path2D();
  bp.moveTo(240, 430 + by); bp.bezierCurveTo(230, 330 + by, 340, 300 + by, 470, 318 + by); bp.bezierCurveTo(610, 290 + by, 760, 300 + by, 790, 420 + by);
  bp.bezierCurveTo(810, 540 + by, 720, 600 + by, 620, 584 + by); bp.bezierCurveTo(520, 560 + by, 470, 540 + by, 400, 556 + by); bp.bezierCurveTo(290, 580 + by, 236, 520 + by, 240, 430 + by); bp.closePath();
  g.fillStyle = FUR; g.fill(bp); g.save(); g.clip(bp);
  g.fillStyle = FURHI; g.globalAlpha = 0.55; g.beginPath(); g.ellipse(470, 335 + by, 200, 26, -0.05, 0, 7); g.fill();           // shiny coat sheen
  g.globalAlpha = 0.35; g.beginPath(); g.ellipse(680, 400 + by, 70, 90, 0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(320, 420 + by, 60, 70, -0.2, 0, 7); g.fill();   // shoulder + haunch muscle
  g.globalAlpha = 1; g.fillStyle = FURDK; g.beginPath(); g.ellipse(520, 610 + by, 300, 80, 0, 0, 7); g.fill(); g.restore();
  g.strokeStyle = INK; g.lineWidth = 11; g.stroke(bp);
  g.strokeStyle = FURDK; g.lineWidth = 6; g.beginPath(); g.moveTo(640, 360 + by); g.quadraticCurveTo(680, 440 + by, 650, 520 + by); g.stroke();   // muscle line
  // head: wide square jaw, short muzzle
  const hx = 800, hy = 330 + by + (S.sit ? -26 : 0);
  g.fillStyle = FUR; g.beginPath(); g.ellipse(hx - 50, hy + 110, 96, 90, 0.2, 0, 7); g.fill();                       // thick neck
  // bat ears (behind head edge, upright, rounded)
  const ear = (x, s, tw) => { g.save(); g.translate(x, hy - 92); g.rotate(s * 0.22 + tw); g.fillStyle = FUR; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(-50, 20); g.quadraticCurveTo(-64, -120, 0, -150); g.quadraticCurveTo(64, -120, 50, 20); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#C98AA8'; g.beginPath(); g.moveTo(-28, 6); g.quadraticCurveTo(-36, -96, 0, -116); g.quadraticCurveTo(36, -96, 28, 6); g.closePath(); g.fill(); g.restore(); };
  ear(hx - 70, -1, Math.sin(S.ear * 1.3) * 0.06); ear(hx + 50, 1, Math.sin(S.ear * 1.3 + 1) * 0.08);
  const head = new Path2D(); head.moveTo(hx - 120, hy - 20); head.bezierCurveTo(hx - 120, hy - 120, hx + 110, hy - 128, hx + 128, hy - 20); head.bezierCurveTo(hx + 140, hy + 70, hx + 100, hy + 120, hx, hy + 122); head.bezierCurveTo(hx - 100, hy + 120, hx - 126, hy + 60, hx - 120, hy - 20); head.closePath();
  g.fillStyle = FUR; g.fill(head); g.strokeStyle = INK; g.lineWidth = 11; g.stroke(head);
  g.save(); g.clip(head); g.fillStyle = FURHI; g.globalAlpha = 0.5; g.beginPath(); g.ellipse(hx - 10, hy - 90, 90, 22, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.restore();
  g.strokeStyle = FURDK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 10, hy - 100); g.quadraticCurveTo(hx + 2, hy - 70, hx - 6, hy - 46); g.stroke();       // brow wrinkle
  // collar: purple rope
  g.strokeStyle = INK; g.lineWidth = 36; g.beginPath(); g.moveTo(hx - 150, hy + 96); g.quadraticCurveTo(hx - 60, hy + 170, hx + 36, hy + 132); g.stroke();
  g.strokeStyle = '#8E3FD6'; g.lineWidth = 26; g.stroke(); g.strokeStyle = '#C79BFF'; g.lineWidth = 6; g.setLineDash([12, 10]); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#FFD60A'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(hx - 40, hy + 160, 14, 0, 7); g.fill(); g.stroke();
  // muzzle + jowls (jiggle)
  const jw = S.jowl * 6, m = S.talk > 0.05 ? 10 + S.talk * 40 : 0;
  g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 9;
  g.beginPath(); g.ellipse(hx + 96, hy + 44, 70, 52, 0, 0, 7); g.fill(); g.stroke();
  if (m) { g.fillStyle = '#3A1A2A'; g.beginPath(); g.ellipse(hx + 96, hy + 92 + m * 0.35, 56, m, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#E2697A'; g.beginPath(); g.ellipse(hx + 92, hy + 92 + m * 0.8, 32, m * 0.45, 0, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.fillRect(hx + 56, hy + 84, 12, 12); g.fillRect(hx + 122, hy + 84, 12, 12); }
  g.fillStyle = SKIN; [[hx + 46, 1], [hx + 146, -1]].forEach(([x, s]) => { g.beginPath(); g.ellipse(x, hy + 80 + jw * s * 0.5, 36, 30 + Math.abs(jw), 0, 0, 7); g.fill(); g.stroke(); });
  if (!m && S.tongue) { g.fillStyle = '#FF6F91'; g.beginPath(); g.ellipse(hx + 104, hy + 118, 18, 28, 0, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.ellipse(hx + 150, hy + 24, 30, 22, 0, 0, 7); g.fill();
  g.fillStyle = '#FFFFFF'; g.globalAlpha = 0.6; g.beginPath(); g.ellipse(hx + 140, hy + 16, 9, 6, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  // eyes: two, heavy-lidded, sarcastic
  const bl = S.blink, sar = S.mood === 'sarcastic' || S.mood === 'smug', ang = S.mood === 'angry';
  [[hx + 6, hy - 18, 26], [hx + 74, hy - 22, 30]].forEach(([ex, ey, r], i) => {
    g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(ex, ey, r, r * 1.05 * (1 - bl * 0.9), 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#3A2A1A'; g.beginPath(); g.ellipse(ex + 7, ey + 4, r * 0.46, r * 0.52 * (1 - bl * 0.9), 0, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(ex + 8, ey + 5, r * 0.24 * (1 - bl * 0.8), 0, 7); g.fill();
    if (sar || ang) { g.fillStyle = FUR; g.beginPath(); g.rect(ex - r - 4, ey - r - 6, 2 * r + 8, r * (ang ? 0.75 : 0.95)); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(ex - r, ey - r * 0.1 + (ang && i === 1 ? -8 : 0)); g.lineTo(ex + r, ey - r * 0.1 + (ang ? (i ? 8 : -8) : -4)); g.stroke(); }
    g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(ex - r, ey - r - 14 + (ang ? (i ? 0 : 10) : 0)); g.quadraticCurveTo(ex, ey - r - 30 + (S.mood === 'shock' ? -14 : 0), ex + r, ey - r - 12 + (ang ? (i ? 12 : 0) : sar && i ? -10 : 0)); g.stroke();
  });
  if (S.mud) { g.fillStyle = '#7A5530'; g.globalAlpha = 0.9; [[hx - 30, hy + 40, 40], [hx + 60, hy - 60, 26], [560, 420 + by, 60], [420, 380 + by, 34], [hx + 120, hy + 60, 22]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y, r, r * 0.7, 0.4, 0, 7); g.fill(); }); g.globalAlpha = 1; }
  g.restore();
}

/** Rani v2: bullet-style motorcycle, side view facing RIGHT. Canvas 1024 x 716, ground y 700.
 *  st: { roll (wheel angle), bob (suspension, px), lean, mood (neutral|drama|sulk|shock|happy), talk, blink, sweat, puff (exhaust time, <0 = none), ribbon (time), mud, off (engine off) } */
export function drawRani2(g, st = {}) {
  const S = { roll: 0, bob: 0, lean: 0, mood: 'neutral', talk: 0, blink: 0, sweat: 0, puff: -1, ribbon: 0, mud: 0, flip: 0, ...st };
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  if (S.flip) { g.translate(1024, 0); g.scale(-1, 1); }
  g.translate(512, 700); g.rotate(S.lean * Math.PI / 180); g.translate(-512, -700);
  const wr = 150, rx = 230, fx = 800, wy = 700 - wr, by = S.bob;
  const CHR = '#D9DEE8', CHR2 = '#9AA3B5', BLK = '#15121C', BLK2 = '#2B2638';
  // exhaust puffs (behind)
  if (S.puff >= 0) for (let i = 0; i < 4; i++) { const a = ((S.puff * 1.6 + i / 4) % 1), x = 120 - a * 80, y = 545 - a * 150 + Math.sin(i * 3) * 8; g.fillStyle = `rgba(210,205,225,${0.75 * (1 - a)})`; g.strokeStyle = `rgba(31,28,51,${0.5 * (1 - a)})`; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 18 + a * 46, 0, 7); g.fill(); g.stroke(); }
  const wheel = (cx) => {
    g.fillStyle = BLK; g.beginPath(); g.arc(cx, wy, wr, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
    g.strokeStyle = '#3A3546'; g.lineWidth = 8; g.setLineDash([14, 12]); g.lineDashOffset = -S.roll * wr; g.beginPath(); g.arc(cx, wy, wr - 10, 0, 7); g.stroke(); g.setLineDash([]);   // tread turns
    g.strokeStyle = CHR; g.lineWidth = 12; g.beginPath(); g.arc(cx, wy, wr - 34, 0, 7); g.stroke();
    g.strokeStyle = CHR2; g.lineWidth = 3;
    for (let i = 0; i < 18; i++) { const a = S.roll + i * Math.PI / 9; g.beginPath(); g.moveTo(cx + Math.cos(a) * 22, wy + Math.sin(a) * 22); g.lineTo(cx + Math.cos(a + 0.35) * (wr - 40), wy + Math.sin(a + 0.35) * (wr - 40)); g.stroke(); }
    g.fillStyle = CHR; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(cx, wy, 28, 0, 7); g.fill(); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(cx + Math.cos(S.roll) * 12, wy + Math.sin(S.roll) * 12, 5, 0, 7); g.fill();
  };
  wheel(rx); wheel(fx);
  // fenders (move with suspension a little)
  const fender = (cx, a0, a1) => { g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.arc(cx, wy + by * 0.5, wr + 18, a0, a1); g.stroke(); g.strokeStyle = BLK2; g.lineWidth = 24; g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 3; g.globalAlpha = 0.5; g.beginPath(); g.arc(cx, wy + by * 0.5, wr + 22, a0 + 0.1, a1 - 0.1); g.stroke(); g.globalAlpha = 1; };
  fender(rx, Math.PI * 1.02, Math.PI * 1.78); fender(fx, Math.PI * 1.2, Math.PI * 1.95);
  // rear shock + front fork (spring compresses with bob)
  g.strokeStyle = INK; g.lineWidth = 20; g.beginPath(); g.moveTo(rx, wy); g.lineTo(rx + 90, 380 + by); g.stroke(); g.strokeStyle = CHR; g.lineWidth = 10; g.stroke();
  g.strokeStyle = '#FFC21A'; g.lineWidth = 4; for (let i = 0; i < 6; i++) { const k = 0.2 + i * 0.12; g.beginPath(); g.arc(rx + 90 * k, wy + (380 + by - wy) * k, 12, 0, 7); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.moveTo(fx, wy); g.lineTo(fx - 70, 300 + by); g.stroke(); g.strokeStyle = CHR; g.lineWidth = 16; g.stroke();
  // frame + swingarm
  g.strokeStyle = INK; g.lineWidth = 22; g.beginPath(); g.moveTo(rx, wy); g.lineTo(470, 560 + by * 0.6); g.lineTo(700, 330 + by); g.stroke(); g.strokeStyle = BLK2; g.lineWidth = 12; g.stroke();
  // engine: chrome-grey block with cylinder fins
  g.fillStyle = '#6E7385'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.roundRect(380, 470 + by * 0.7, 200, 120, 26); g.fill(); g.stroke();
  g.fillStyle = CHR; g.beginPath(); g.ellipse(430, 545 + by * 0.7, 46, 40, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#AEB5C4'; g.beginPath(); g.roundRect(470, 380 + by * 0.8, 96, 110, 10); g.fill(); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 5; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(462, 392 + i * 17 + by * 0.8); g.lineTo(574, 392 + i * 17 + by * 0.8); g.stroke(); }
  // exhaust pipe (chrome) sweeping back
  g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.moveTo(540, 480 + by * 0.8); g.quadraticCurveTo(560, 600, 380, 610); g.lineTo(130, 560); g.stroke();
  g.strokeStyle = CHR; g.lineWidth = 22; g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 5; g.beginPath(); g.moveTo(360, 602); g.lineTo(150, 557); g.stroke();
  g.fillStyle = CHR2; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(130, 560, 14, 20, 0, 0, 7); g.fill(); g.stroke();
  // side box + seat
  g.fillStyle = BLK2; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.roundRect(300, 380 + by, 110, 100, 18); g.fill(); g.stroke();
  g.fillStyle = '#4A2E22'; g.beginPath(); g.moveTo(170, 352 + by); g.quadraticCurveTo(170, 300 + by, 300, 306 + by); g.lineTo(470, 318 + by); g.quadraticCurveTo(500, 350 + by, 470, 372 + by); g.lineTo(190, 380 + by); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#6A4434'; g.lineWidth = 4; for (let x = 220; x < 450; x += 40) { g.beginPath(); g.moveTo(x, 318 + by); g.lineTo(x, 366 + by); g.stroke(); }
  // teardrop tank, black with chrome stripes (no logo)
  const tank = new Path2D(); tank.moveTo(470, 360 + by); tank.bezierCurveTo(470, 270 + by, 600, 238 + by, 700, 268 + by); tank.bezierCurveTo(740, 290 + by, 730, 360 + by, 690, 380 + by); tank.lineTo(490, 384 + by); tank.closePath();
  g.fillStyle = BLK; g.fill(tank); g.save(); g.clip(tank);
  g.strokeStyle = CHR; g.lineWidth = 10; [300, 326].forEach((y) => { g.beginPath(); g.moveTo(470, y + by + 20); g.quadraticCurveTo(600, y + by - 30, 740, y + by); g.stroke(); });
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(590, 278 + by, 80, 14, -0.15, 0, 7); g.fill(); g.restore();
  g.strokeStyle = INK; g.lineWidth = 9; g.stroke(tank);
  g.fillStyle = CHR; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(600, 262 + by, 24, 9, 0, 0, 7); g.fill(); g.stroke();   // filler cap
  // handlebar + purple ribbon
  const hbx = 700, hby = 210 + by;
  g.strokeStyle = INK; g.lineWidth = 20; g.beginPath(); g.moveTo(730, 300 + by); g.lineTo(hbx + 10, hby + 30); g.quadraticCurveTo(hbx, hby, hbx - 90, hby + 6); g.stroke(); g.strokeStyle = CHR; g.lineWidth = 10; g.stroke();
  g.fillStyle = BLK; g.beginPath(); g.roundRect(hbx - 120, hby - 8, 50, 26, 10); g.fill();
  const rw = Math.sin(S.ribbon * 9) * 16, rw2 = Math.sin(S.ribbon * 9 + 1.4) * 20;
  g.fillStyle = '#8E3FD6'; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.moveTo(hbx - 70, hby + 4); g.quadraticCurveTo(hbx - 130, hby - 20 + rw, hby ? hbx - 210 : 0, hby + 10 + rw2); g.lineTo(hbx - 196, hby + 40 + rw2); g.quadraticCurveTo(hbx - 128, hby + 20 + rw, hbx - 68, hby + 22); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(hbx - 70, hby + 10); g.quadraticCurveTo(hbx - 110, hby + 30 + rw2, hbx - 160, hby + 70 + rw); g.lineTo(hbx - 140, hby + 82 + rw); g.quadraticCurveTo(hbx - 100, hby + 40 + rw2, hbx - 64, hby + 24); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.arc(hbx - 70, hby + 12, 14, 0, 7); g.fill(); g.stroke();
  // round chrome headlamp = Rani's face, with two eyes on the glass
  const lx = 800, ly = 300 + by;
  g.fillStyle = CHR; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.arc(lx, ly, 98, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#FFF1B8'; g.lineWidth = 7; g.beginPath(); g.arc(lx + 4, ly, 80, 0, 7); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(lx - 36, ly - 44, 18, 10, -0.6, 0, 7); g.fill();
  const bl = S.blink, m = S.mood;
  [[lx - 24, ly - 10, 22], [lx + 34, ly - 12, 25]].forEach(([ex, ey, r], i) => {
    if (m === 'happy') { g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(ex, ey + 8, r * 0.8, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); return; }
    g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(ex, ey, r, r * 1.2 * (1 - bl * 0.85), 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.ellipse(ex + 5, ey + 3, r * 0.45, r * 0.6 * (1 - bl * 0.85), 0, 0, 7); g.fill();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(ex + 1, ey - 4, 3.5, 0, 7); g.fill();
    const lid = m === 'sulk' ? r * 0.9 : m === 'drama' ? r * 0.35 : 0;
    if (lid) { g.fillStyle = '#FFF1B8'; g.fillRect(ex - r - 3, ey - r * 1.3, 2 * r + 6, lid + 4); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(ex - r, ey - r * 1.3 + lid + 4); g.lineTo(ex + r, ey - r * 1.3 + lid + (m === 'drama' ? (i ? -2 : 8) : 4)); g.stroke(); }
    g.strokeStyle = INK; g.lineWidth = 7; const lift = m === 'drama' || m === 'shock' ? 12 : 0;
    g.beginPath(); g.moveTo(ex - r, ey - r * 1.4 - lift + (m === 'angry' ? (i ? 10 : -4) : 0)); g.quadraticCurveTo(ex, ey - r * 1.8 - lift, ex + r, ey - r * 1.4 - lift + (m === 'drama' ? (i ? 6 : -6) : m === 'angry' ? (i ? -4 : 10) : 0)); g.stroke();
  });
  // lashes (she's a drama queen)
  g.strokeStyle = INK; g.lineWidth = 4; [[lx - 40, ly - 36], [lx + 56, ly - 40]].forEach(([x, y], i) => { for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x + k * 8 * (i ? 1 : -1) * 0.6, y); g.lineTo(x + (k - 1) * 10 + (i ? 10 : -10), y - 14); g.stroke(); } });
  // mouth on the lower glass
  const t = S.talk; g.fillStyle = '#3A1A2A'; g.strokeStyle = INK; g.lineWidth = 6;
  if (t > 0.05 || m === 'shock') { g.beginPath(); g.ellipse(lx + 6, ly + 42, 14 + t * 8, 5 + t * 16 + (m === 'shock' ? 10 : 0), 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#E2697A'; g.beginPath(); g.ellipse(lx + 6, ly + 48 + t * 6, 8 + t * 4, 3 + t * 5, 0, 0, 7); g.fill(); }
  else if (m === 'happy') { g.beginPath(); g.moveTo(lx - 18, ly + 38); g.quadraticCurveTo(lx + 6, ly + 60, lx + 30, ly + 38); g.stroke(); }
  else { g.beginPath(); g.moveTo(lx - 14, ly + 48); g.quadraticCurveTo(lx + 6, ly + 38, lx + 26, ly + 48); g.stroke(); }
  if (S.sweat) { g.fillStyle = '#8FD3F4'; g.strokeStyle = INK; g.lineWidth = 4; const sx = lx + 86, sy = ly - 86; g.beginPath(); g.moveTo(sx, sy - 26); g.quadraticCurveTo(sx + 18, sy, sx, sy + 12); g.quadraticCurveTo(sx - 18, sy, sx, sy - 26); g.fill(); g.stroke(); }
  if (S.mud) { g.fillStyle = '#7A5530'; g.globalAlpha = 0.92; [[lx - 30, ly + 30, 30], [lx + 50, ly - 50, 20], [600, 300 + by, 40], [520, 340 + by, 26], [fx, wy - 60, 50], [300, 330 + by, 30], [rx + 40, wy - 90, 36]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y, r, r * 0.7, 0.3, 0, 7); g.fill(); }); g.globalAlpha = 1; }
  g.restore();
}
