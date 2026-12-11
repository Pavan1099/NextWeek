// Toon people: flat 2D cartoon characters (thick ink outlines, big round heads, bean bodies, stick limbs) that live
// inside the 3D world as camera-facing cut-outs with real shadows.
//
//   drawToon(g, look, st)   draws one character into any 2D context, in a 512 x 1024 box (feet at y 1000)
//   new Toon(look, { height })  a 3D cut-out:  .set(st) every frame, .face(camera), .group (position it), .tint(col)
//
// look = { body: '#E8734A', shade?, pattern: 'plain'|'check'|'stripes'|'overalls'|'vest'|'apron', patCol,
//          hat: 'none'|'cap'|'bowler'|'boater'|'beanie'|'visor'|'tophat'|'bun'|'flower', hatCol, band,
//          neck: 'none'|'bowtie'|'tie'|'scarf'|'collar', neckCol, dots,
//          extra: ['mustache','glasses','freckles','blush','pencil','monocle'], head: '#F7F7FA' }
// st   = { mood: 'neutral'|'smug'|'happy'|'laugh'|'shock'|'worried'|'angry'|'sad'|'sly'|'proud'|'tired'|'dizzy',
//          look: [dx, dy] (-1..1 pupils), blink 0..1, talk 0..1 (mouth open), sweat, tears,
//          armL / armR: [shoulder°, elbow°]  (0 = hanging down, + = outward/up, elbow + = bends up),
//          legs: 'stand'|'walk'|'run'|'sit'|'jump', phase (walk cycle, radians), lean°, bob (px), squash,
//          holdL / holdR: (g, x, y, angle) => draws a prop in that hand,  flip (mirror left/right) }
import * as THREE from 'three';

export const INK = '#1F1C33';
const LW = 9;
const R2D = Math.PI / 180;

export function shadeOf(hex, k = 0.78) {
  const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, gg = (n >> 8) & 255, b = n & 255;
  const f = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return '#' + ((1 << 24) + (f(r) << 16) + (f(gg) << 8) + f(b)).toString(16).slice(1);
}

// ---------- the drawing ----------
export function drawToon(g, look = {}, st = {}) {
  const L = { body: '#E8734A', head: '#F7F7FA', hat: 'none', neck: 'none', pattern: 'plain', extra: [], ...look };
  const S = { mood: 'neutral', look: [0, 0], blink: 0, talk: 0, armL: [8, 6], armR: [8, 6], legs: 'stand', phase: 0, lean: 0, bob: 0, squash: 0, ...st };
  g.save();
  g.lineCap = 'round'; g.lineJoin = 'round';
  if (S.flip) { g.translate(512, 0); g.scale(-1, 1); }
  // whole-body lean pivots at the feet
  g.translate(256, 1000); g.rotate((S.lean || 0) * R2D); g.translate(-256, -1000);
  const sit = S.legs === 'sit', jump = S.legs === 'jump';
  const by = (sit ? 210 : 0) + (L.kid ? 190 : 0) + (S.bob || 0) + (jump ? -60 : 0);       // how far the upper body drops (kids: short legs)
  const sq = 1 + (S.squash || 0);
  // body box
  const BIG = !!L.big, jig = S.jig || 0;
  const bx = 256, top = 330 + by, bot = (BIG ? 640 : 600) + by * 0.98, bw = BIG ? 172 + jig * 5 : 92;     // half width at the hips (v2 big: round belly)
  const SH = BIG ? 104 : 58;
  const hipY = bot - 26;

  // ---- backpack (behind the body) ----
  if (L.pack) {
    const pk = L.pack, px = 256, py = top + 20;
    g.save(); g.strokeStyle = INK; g.lineWidth = LW;
    g.fillStyle = '#E8C84A'; g.beginPath(); g.roundRect(px - 128, py - 44, 256, 44, 22); g.fill(); g.stroke();      // rolled mat on top
    g.strokeStyle = '#B89A2A'; g.lineWidth = 5; for (let i = -100; i <= 100; i += 40) { g.beginPath(); g.moveTo(px + i, py - 40); g.lineTo(px + i, py - 4); g.stroke(); }
    g.strokeStyle = INK; g.lineWidth = LW; g.fillStyle = pk; g.beginPath(); g.roundRect(px - 112, py - 8, 224, 270, 38); g.fill(); g.stroke();
    g.fillStyle = shadeOf(pk, 0.8); g.beginPath(); g.roundRect(px - 112, py + 170, 224, 92, [0, 0, 38, 38]); g.fill(); g.stroke();
    g.fillStyle = '#F2A5C8'; g.lineWidth = 4; g.beginPath(); g.rect(px + 38, py + 40, 50, 44); g.fill(); g.stroke();                 // patch
    g.setLineDash([6, 5]); g.strokeStyle = '#FFF'; g.strokeRect(px + 42, py + 44, 42, 36); g.setLineDash([]);
    g.fillStyle = '#CBD3DA'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(px + 96, py + 120, 34, 86, 10); g.fill(); g.stroke();   // steel tumbler
    g.fillStyle = '#FFFFFF'; g.globalAlpha = 0.6; g.fillRect(px + 103, py + 128, 8, 60); g.globalAlpha = 1;
    g.restore();
  }
  // ---- legs (behind the body) ----
  g.strokeStyle = L.legCol || INK; g.lineWidth = BIG ? 52 : L.legCol ? 24 : 15;
  const leg = (sx, side) => {
    let kx, ky, fx, fy;
    if (sit) {                                           // thighs come toward us (short), shins hang down
      const kx2 = sx + side * 30, ky2 = hipY + 44; fx = sx + side * 34; fy = 1000;
      g.beginPath(); g.moveTo(sx, hipY); g.lineTo(kx2, ky2); g.lineTo(fx, fy); g.stroke();
      g.fillStyle = INK; g.beginPath(); g.ellipse(fx + side * 10, fy - 4, 20, 10, 0, 0, Math.PI * 2); g.fill(); return;
    }
    else if (S.legs === 'walk' || S.legs === 'run') {
      const amp = S.legs === 'run' ? 1.0 : 0.55, a = Math.sin(S.phase + (side > 0 ? Math.PI : 0)) * amp;
      const lift = Math.max(0, -Math.cos(S.phase + (side > 0 ? Math.PI : 0))) * (S.legs === 'run' ? 70 : 34);
      kx = sx + a * 22 + side * 6; ky = hipY + 200 - lift * 0.6; fx = sx + a * 34 + side * 8; fy = 1000 - lift;
    } else if (jump) { kx = sx + side * 40; ky = hipY + 170; fx = sx + side * 18; fy = 940; }
    else { kx = sx + side * 4; ky = hipY + 210; fx = sx + side * 10; fy = 1000; }
    if (BIG) { g.save(); g.strokeStyle = INK; g.lineWidth = 64; g.beginPath(); g.moveTo(sx, hipY); g.quadraticCurveTo(kx, ky, fx, fy - 26); g.stroke(); g.strokeStyle = L.legCol; g.lineWidth = 50; g.stroke(); g.strokeStyle = '#D9DCE6'; g.lineWidth = 10; g.beginPath(); g.moveTo(sx + side * 14, hipY + 30); g.quadraticCurveTo(kx + side * 14, ky, fx + side * 14, fy - 40); g.stroke(); g.restore();
      g.fillStyle = '#F4F1EA'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(fx + side * 12, fy - 6, 36, 13, 0, 0, Math.PI * 2); g.fill(); g.stroke(); g.fillStyle = '#B98863'; g.beginPath(); g.ellipse(fx + side * 8, fy - 16, 22, 10, 0, 0, 7); g.fill(); return; }
    g.beginPath(); g.moveTo(sx, hipY); g.quadraticCurveTo(kx, ky, fx, fy); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.ellipse(fx + side * 10, fy - 4, 20, 10, 0, 0, Math.PI * 2); g.fill();
  };
  leg(bx - (BIG ? 64 : 42), -1); leg(bx + (BIG ? 64 : 42), 1);
  if (L.pin) { g.strokeStyle = '#DDE4EA'; g.lineWidth = 5; g.beginPath(); g.moveTo(bx - 70, 984); g.lineTo(bx - 50, 984); g.arc(bx - 70, 990, 6, -1.5, 1.5, true); g.stroke(); }

  // ---- body (a bean) ----
  const body = new Path2D();
  const sw = BIG ? 1.75 : 1, bj = BIG ? jig * 8 : 0;
  body.moveTo(bx - SH, top + 10);
  body.bezierCurveTo(bx - 80 * sw, top + 40, bx - bw - 6 - (BIG ? 40 : 0), bot - 150, bx - bw, bot - 50 + bj);
  body.bezierCurveTo(bx - bw + (BIG ? 30 : 4), bot + (BIG ? 40 : 6) + bj * 1.5, bx + bw - (BIG ? 30 : 4), bot + (BIG ? 40 : 6) + bj * 1.5, bx + bw, bot - 50 + bj);
  body.bezierCurveTo(bx + bw + 6 + (BIG ? 40 : 0), bot - 150, bx + 80 * sw, top + 40, bx + SH, top + 10);
  body.bezierCurveTo(bx + 30 * sw, top - 8, bx - 30 * sw, top - 8, bx - SH, top + 10);
  body.closePath();
  g.fillStyle = L.body; g.fill(body);
  g.save(); g.clip(body);
  drawPattern(g, L, bx, top, bot, bw);
  g.fillStyle = L.shade || shadeOf(L.body, 0.8); g.globalAlpha = 0.85;
  g.beginPath(); g.ellipse(bx + bw + 40, (top + bot) / 2 + 20, 70, 260, 0, 0, Math.PI * 2); g.fill();
  g.globalAlpha = 0.25; g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(bx - 50, top + 90, 16, 60, 0.2, 0, Math.PI * 2); g.fill();
  g.globalAlpha = 1; g.restore();
  g.strokeStyle = INK; g.lineWidth = LW; g.stroke(body);
  drawNeckwear(g, L, bx, top);
  if (L.chains) drawChains(g, L, bx, top, jig);
  if (L.diary) { g.save(); g.translate(bx + 44, top + 150); g.rotate(0.12); g.fillStyle = '#7A4A2A'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(-20, -34, 40, 62, 4); g.fill(); g.stroke(); g.fillStyle = '#E8C77A'; g.fillRect(-12, -22, 24, 6); g.fillStyle = '#F2E6CF'; g.fillRect(-20, -34, 6, 62); g.restore(); }

  // ---- arms (in front of the body) ----
  const hands = {};
  const arm = (side, [a, e], hold) => {
    const sx = bx + side * (BIG ? SH + 6 : 66), sy = top + (BIG ? 56 : 46);
    const u = BIG ? 124 : 118, lo = BIG ? 116 : 112;
    const a1 = a * R2D, a2 = (a + e) * R2D;
    const ex = sx + side * Math.sin(a1) * u, ey = sy + Math.cos(a1) * u;
    const hx = ex + side * Math.sin(a2) * lo, hy = ey + Math.cos(a2) * lo;
    if (BIG) {   // thick skin forearm, rolled white sleeve, gold bracelet + rings
      g.strokeStyle = INK; g.lineWidth = 46; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(ex, ey, hx, hy); g.stroke();
      g.strokeStyle = L.head; g.lineWidth = 34; g.stroke();
      g.strokeStyle = INK; g.lineWidth = 76; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.stroke();
      g.strokeStyle = L.sleeve || '#FFFFFF'; g.lineWidth = 62; g.stroke();
      g.fillStyle = L.sleeve || '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(ex, ey, 34, 20, Math.atan2(ey - sy, ex - sx) + Math.PI / 2, 0, 7); g.fill(); g.stroke();   // roll
      const wx = hx + (ex - hx) * 0.2, wy = hy + (ey - hy) * 0.2;
      if (hold) { g.save(); hold(g, hx, hy, side * (a + e) * R2D, side); g.restore(); }
      g.fillStyle = L.head; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(hx, hy, 26, 28, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      if (side > 0 || L.bothBracelets) { g.save(); g.translate(wx, wy); g.rotate(Math.atan2(ey - hy, ex - hx) + Math.PI / 2); g.fillStyle = '#FFC21A'; g.strokeStyle = '#8A5A00'; g.lineWidth = 5; g.beginPath(); g.roundRect(-24, -9, 48, 18, 7); g.fill(); g.stroke(); g.fillStyle = '#FFF3B0'; g.fillRect(-16, -5, 12, 4); g.restore(); }
      g.fillStyle = '#FFC21A'; g.strokeStyle = '#8A5A00'; g.lineWidth = 3; [[-8, 10], [8, 12]].forEach(([dx, dy]) => { g.beginPath(); g.arc(hx + dx, hy + dy, 7, 0, 7); g.fill(); g.stroke(); });
      hands[side < 0 ? 'L' : 'R'] = [hx, hy]; return;
    }
    g.strokeStyle = INK; g.lineWidth = 14;
    g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(ex, ey, hx, hy); g.stroke();
    if (L.sleeve) { const mx = (sx + ex) / 2, my = (sy + ey) / 2; g.strokeStyle = INK; g.lineWidth = 36; g.beginPath(); g.moveTo(sx, sy); g.lineTo(mx, my); g.stroke(); g.strokeStyle = L.sleeve; g.lineWidth = 27; g.beginPath(); g.moveTo(sx, sy); g.lineTo(mx, my); g.stroke(); }
    if (hold) { g.save(); hold(g, hx, hy, side * (a + e) * R2D, side); g.restore(); }
    g.fillStyle = INK; g.beginPath(); g.ellipse(hx, hy, 15, 17, 0, 0, Math.PI * 2); g.fill();
    hands[side < 0 ? 'L' : 'R'] = [hx, hy];
  };
  arm(-1, S.armL, S.holdL); arm(1, S.armR, S.holdR);

  // ---- head ----
  const hx = 256, hy = 178 + by * 0.99, r = 138;
  g.save(); g.translate(hx, hy); g.scale(1 + (S.squash || 0) * -0.3, sq); g.translate(-hx, -hy);
  if (L.hat === 'bun') { g.fillStyle = L.hatCol || '#6B4A3A'; g.beginPath(); g.arc(hx + 10, hy - r - 8, 46, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = LW; g.stroke(); }
  const head = new Path2D(); head.ellipse(hx, hy, r, r * 0.97, 0, 0, Math.PI * 2);
  g.fillStyle = L.head; g.fill(head);
  g.save(); g.clip(head);
  g.fillStyle = shadeOf(L.head, 0.9); g.beginPath(); g.arc(hx + 52, hy + 44, r, 0, Math.PI * 2); g.rect(hx - 400, hy - 400, 800, 800); g.fill('evenodd');
  g.restore();
  g.strokeStyle = INK; g.lineWidth = LW + 1; g.stroke(head);
  drawFace(g, L, S, hx, hy);
  drawHat(g, L, hx, hy, r);
  g.restore();
  g.restore();
  return hands;
}

function drawPattern(g, L, bx, top, bot, bw) {
  const pc = L.patCol || shadeOf(L.body, 0.7);
  if (L.pattern === 'whiteshirt') {     // v2: spotless white shirt, top buttons open (skin V), placket, pocket
    g.fillStyle = L.head; g.beginPath(); g.moveTo(bx - 52, top - 4); g.lineTo(bx, top + 118); g.lineTo(bx + 52, top - 4); g.closePath(); g.fill();
    g.fillStyle = shadeOf(L.head, 0.85); g.beginPath(); g.moveTo(bx - 20, top + 30); g.quadraticCurveTo(bx, top + 50, bx + 20, top + 30); g.lineTo(bx, top + 80); g.fill();
    g.strokeStyle = '#D6DAE4'; g.lineWidth = 5; g.beginPath(); g.moveTo(bx, top + 118); g.lineTo(bx, bot + 10); g.stroke();
    g.fillStyle = '#E3E6EE'; [160, 210, 260].forEach((dy) => { g.beginPath(); g.arc(bx + 10, top + dy, 6, 0, 7); g.fill(); });
    g.strokeStyle = '#D6DAE4'; g.lineWidth = 5; g.beginPath(); g.roundRect(bx + 30, top + 120, 60, 64, 6); g.stroke();
    g.strokeStyle = '#E8EAF0'; g.lineWidth = 4; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(bx - 120 + i * 18, top + 120 + i * 30); g.quadraticCurveTo(bx - 60, top + 160 + i * 30, bx - 30, top + 150 + i * 32); g.stroke(); }
  } else if (L.pattern === 'kurta') {
    g.strokeStyle = shadeOf(L.body, 0.65); g.lineWidth = 5; g.beginPath(); g.moveTo(bx, top + 10); g.lineTo(bx, top + 150); g.stroke();
    g.fillStyle = '#FFF7D0'; [40, 80, 120].forEach((dy) => { g.beginPath(); g.arc(bx + 12, top + dy, 6, 0, 7); g.fill(); });
    g.strokeStyle = shadeOf(L.body, 0.7); g.lineWidth = 4; g.beginPath(); g.moveTo(bx - 60, bot - 10); g.lineTo(bx + 60, bot - 10); g.stroke();
    g.fillStyle = '#C56A7C'; g.beginPath(); g.rect(bx - 62, top + 150, 36, 40); g.fill();                                  // sewn patch
  } else if (L.pattern === 'check') {
    g.strokeStyle = pc; g.globalAlpha = 0.55; g.lineWidth = 6;
    for (let x = bx - 120; x < bx + 120; x += 34) { g.beginPath(); g.moveTo(x, top - 20); g.lineTo(x, bot + 20); g.stroke(); }
    for (let y = top; y < bot + 20; y += 34) { g.beginPath(); g.moveTo(bx - 130, y); g.lineTo(bx + 130, y); g.stroke(); }
    g.lineWidth = 2; g.globalAlpha = 0.5; g.strokeStyle = L.patCol2 || '#B5372E';
    for (let x = bx - 103; x < bx + 120; x += 68) { g.beginPath(); g.moveTo(x, top - 20); g.lineTo(x, bot + 20); g.stroke(); }
    g.globalAlpha = 1;
  } else if (L.pattern === 'stripes') {
    g.fillStyle = pc; for (let x = bx - 130; x < bx + 130; x += 36) g.fillRect(x, top - 20, 14, bot - top + 40);
  } else if (L.pattern === 'overalls') {
    g.fillStyle = L.patCol || '#3E5FA8';
    g.beginPath(); g.roundRect(bx - 62, top + 110, 124, 110, 14); g.fill(); g.fillRect(bx - 130, top + 190, 260, 200);
    g.strokeStyle = shadeOf(g.fillStyle, 0.75); g.lineWidth = 4; g.setLineDash([8, 7]); g.strokeRect(bx - 48, top + 124, 96, 80); g.setLineDash([]);
    g.fillStyle = L.patCol || '#3E5FA8'; g.fillRect(bx - 58, top, 16, 120); g.fillRect(bx + 42, top, 16, 120);
    g.fillStyle = '#F1C24B'; [[-50, 118], [50, 118]].forEach(([dx, dy]) => { g.beginPath(); g.arc(bx + dx, top + dy, 8, 0, 7); g.fill(); });
  } else if (L.pattern === 'vest') {
    g.fillStyle = L.patCol || '#3B3346';
    g.beginPath(); g.moveTo(bx - 140, top - 10); g.lineTo(bx - 8, top + 120); g.lineTo(bx - 8, bot + 20); g.lineTo(bx - 140, bot + 20); g.fill();
    g.beginPath(); g.moveTo(bx + 140, top - 10); g.lineTo(bx + 8, top + 120); g.lineTo(bx + 8, bot + 20); g.lineTo(bx + 140, bot + 20); g.fill();
    g.fillStyle = '#E9C46A'; [150, 195, 240].forEach((dy) => { g.beginPath(); g.arc(bx + 26, top + dy, 6, 0, 7); g.fill(); });
  } else if (L.pattern === 'stamps' || L.stamps) {
    const n = L.stamps ?? 6; const spots = [[-50, 70, -0.2], [30, 60, 0.15], [-10, 140, 0.05], [50, 150, -0.12], [-60, 180, 0.18], [10, 215, -0.1], [-30, 100, 0.3], [60, 105, 0.08], [20, 175, 0.25], [-45, 240, -0.05]];
    spots.slice(0, n).forEach(([dx, dy, r], i) => { g.save(); g.translate(bx + dx, top + dy); g.rotate(r); const cols = ['#D8343F', '#3C6FB6', '#2E8A5A', '#E2B33C', '#8C6FC9']; g.fillStyle = '#FFFDF4'; g.strokeStyle = INK; g.lineWidth = 3;
      g.beginPath(); g.rect(-22, -27, 44, 54); g.fill(); g.stroke(); g.fillStyle = cols[i % 5]; g.fillRect(-15, -20, 30, 32); g.fillStyle = '#FFFDF4'; g.font = '900 13px Inter'; g.textAlign = 'center'; g.fillText(i % 2 ? '5¢' : '2¢', 0, 22);
      g.beginPath(); g.arc(0, -6, 8, 0, 7); g.fill(); g.restore(); });
  } else if (L.pattern === 'apron') {
    g.fillStyle = L.patCol || '#F4EFE4'; g.beginPath(); g.roundRect(bx - 70, top + 90, 140, bot - top, 18); g.fill();
    g.strokeStyle = shadeOf(L.patCol || '#F4EFE4', 0.8); g.lineWidth = 4; g.beginPath(); g.roundRect(bx - 40, top + 190, 80, 60, 8); g.stroke();
  }
}

function drawNeckwear(g, L, bx, top) {
  const c = L.neckCol || '#D8343F';
  g.strokeStyle = INK; g.lineWidth = 6;
  if (L.neck === 'bowtie') {
    const y = top + 24, bt = new Path2D();
    bt.moveTo(bx, y); bt.bezierCurveTo(bx - 30, y - 30, bx - 64, y - 26, bx - 62, y); bt.bezierCurveTo(bx - 64, y + 26, bx - 30, y + 30, bx, y);
    bt.bezierCurveTo(bx + 30, y - 30, bx + 64, y - 26, bx + 62, y); bt.bezierCurveTo(bx + 64, y + 26, bx + 30, y + 30, bx, y);
    g.fillStyle = c; g.fill(bt);
    if (L.dots) { g.save(); g.clip(bt); g.fillStyle = '#FFFFFF'; for (let i = -3; i <= 3; i++) for (let j = -1; j <= 1; j++) { g.beginPath(); g.arc(bx + i * 18 + (j & 1) * 9, y + j * 15, 4.5, 0, 7); g.fill(); } g.restore(); }
    g.stroke(bt); g.fillStyle = shadeOf(c, 0.75); g.beginPath(); g.roundRect(bx - 13, y - 13, 26, 26, 6); g.fill(); g.stroke();
  } else if (L.neck === 'tie') {
    g.fillStyle = c; g.beginPath(); g.moveTo(bx - 14, top + 10); g.lineTo(bx + 14, top + 10); g.lineTo(bx + 20, top + 140); g.lineTo(bx, top + 170); g.lineTo(bx - 20, top + 140); g.closePath(); g.fill(); g.stroke();
  } else if (L.neck === 'scarf') {
    g.fillStyle = c; g.beginPath(); g.moveTo(bx + 20, top + 20); g.lineTo(bx + 58, top + 130); g.lineTo(bx + 24, top + 138); g.lineTo(bx + 6, top + 26); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(bx - 70, top + 4); g.quadraticCurveTo(bx, top + 44, bx + 70, top + 4); g.lineTo(bx + 66, top + 34); g.quadraticCurveTo(bx, top + 76, bx - 66, top + 34); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = shadeOf(c, 0.75); g.lineWidth = 4; g.beginPath(); g.moveTo(bx - 50, top + 26); g.quadraticCurveTo(bx, top + 56, bx + 50, top + 26); g.stroke();
  } else if (L.neck === 'opencollar') {
    g.fillStyle = '#FFFFFF'; g.lineWidth = 6;
    [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(bx + s * 50, top - 8); g.lineTo(bx + s * 96, top + 6); g.lineTo(bx + s * 70, top + 74); g.lineTo(bx + s * 14, top + 104); g.closePath(); g.fill(); g.stroke(); });
  } else if (L.neck === 'collar') {
    g.fillStyle = '#FFFFFF';
    [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(bx, top + 18); g.lineTo(bx + s * 56, top + 2); g.lineTo(bx + s * 40, top + 46); g.closePath(); g.fill(); g.stroke(); });
  }
}

function drawChains(g, L, bx, top, jig) {
  const n = L.chains || 3;
  for (let i = 0; i < n; i++) {
    const w = 46 + i * 16, d = 70 + i * 30, sw = jig * (3 + i * 2), th = 12 + i * 2;
    const p = new Path2D(); p.moveTo(bx - w, top + 6); p.quadraticCurveTo(bx + sw, top + d * 1.9, bx + w, top + 6);
    g.strokeStyle = '#6B4300'; g.lineWidth = th + 7; g.stroke(p); g.strokeStyle = '#FFC21A'; g.lineWidth = th; g.stroke(p);
    g.strokeStyle = '#FFF0A0'; g.lineWidth = 3; g.setLineDash([7, 9]); g.lineDashOffset = i * 5; g.stroke(p); g.setLineDash([]);
    if (i === n - 1) { const px = bx + sw * 0.5, py = top + d * 0.95 + 14; g.fillStyle = '#FFC21A'; g.strokeStyle = '#6B4300'; g.lineWidth = 5; g.beginPath(); g.arc(px, py, 22, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#FFF3B0'; g.beginPath(); g.arc(px - 6, py - 6, 6, 0, 7); g.fill(); }
  }
}

function eye(g, x, y, S, side, L) {
  const [lx, ly] = S.look; const m = S.mood; const bl = S.blink || 0;
  g.fillStyle = INK; g.strokeStyle = INK;
  if (m === 'happy' || m === 'laugh' || (m === 'proud' && side > 0 && false)) {
    g.lineWidth = 10; g.beginPath(); g.arc(x, y + 10, 20, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); return;
  }
  if (m === 'dizzy') { g.lineWidth = 6; g.beginPath(); for (let a = 0; a < 12; a += 0.3) { const rr = a * 1.6; g.lineTo(x + Math.cos(a * side) * rr, y + Math.sin(a * side) * rr); } g.stroke(); return; }
  if (m === 'angry' && false) return;
  if (m === 'shock') {
    g.fillStyle = '#FFFFFF'; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y, 26, 30, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(x + lx * 8, y + ly * 8, 7, 0, 7); g.fill(); return;
  }
  if (bl > 0.6) { g.lineWidth = 8; g.beginPath(); g.moveTo(x - 14, y + 4); g.quadraticCurveTo(x, y + 10, x + 14, y + 4); g.stroke(); return; }
  if (L.eyeWhite) { g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y, 24, 28 * (1 - bl * 0.5), 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; }
  // pupil
  const px = x + lx * 9, py = y + ly * 8;
  g.beginPath(); g.ellipse(px, py, 13, 17 * (1 - bl * 0.6), 0, 0, 7); g.fill();
  if (m === 'smug' || m === 'tired' || m === 'sly' || m === 'proud') {           // heavy lid over the top half
    g.fillStyle = L.head; g.fillRect(x - 24, y - 28, 48, 26 + (m === 'tired' ? 6 : 0));
    g.lineWidth = 7; g.beginPath(); g.moveTo(x - 20, y - 2 + (m === 'tired' ? 6 : 0)); g.lineTo(x + 20, y - 2 + (m === 'tired' ? 6 : 0)); g.stroke();
  }
  if (m === 'sad' || m === 'worried') { g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(px - 3, py - 5, 3.5, 0, 7); g.fill(); }
}

function drawFace(g, L, S, hx, hy) {
  const m = S.mood, ex = 46, ey = hy + 4;
  // eyebrows
  const brow = { neutral: [4, 0], smug: [-8, 10], happy: [8, 0], laugh: [10, 0], shock: [24, 0], worried: [10, -16], angry: [-10, 22],
    sad: [8, -18], sly: [-6, 12], proud: [6, 4], tired: [-2, 0], dizzy: [14, 0] }[m] || [4, 0];
  g.strokeStyle = INK; g.lineWidth = 12;
  [-1, 1].forEach((s) => {
    let lift = brow[0], tilt = brow[1] * s;           // tilt > 0: inner end lower (angry)
    if ((m === 'smug' || m === 'sly') && s > 0) { lift = 16; tilt = -4; }
    const y = ey - 44 - lift;
    g.beginPath(); g.moveTo(hx + s * (ex - 26), y + tilt * 0.5); g.quadraticCurveTo(hx + s * ex, y - 7, hx + s * (ex + 26), y - tilt * 0.5);
    g.stroke();
  });
  eye(g, hx - ex, ey, S, -1, L); eye(g, hx + ex, ey, S, 1, L);
  if (L.extra.includes('glasses')) { g.strokeStyle = INK; g.lineWidth = 5; [-1, 1].forEach((s) => { g.beginPath(); g.arc(hx + s * ex, ey, 30, 0, 7); g.stroke(); }); g.beginPath(); g.moveTo(hx - 16, ey - 4); g.lineTo(hx + 16, ey - 4); g.stroke(); }
  if (L.extra.includes('sunglasses')) { g.fillStyle = '#16121F'; g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach((s) => { g.beginPath(); g.roundRect(hx + s * ex - 34, ey - 22, 68, 46, 14); g.fill(); g.stroke(); }); g.fillStyle = 'rgba(255,255,255,0.45)'; [-1, 1].forEach((s) => g.fillRect(hx + s * ex - 24, ey - 14, 20, 8)); g.beginPath(); g.moveTo(hx - 14, ey - 6); g.lineTo(hx + 14, ey - 6); g.stroke(); }
  if (L.extra.includes('bindi')) { g.fillStyle = '#C8102E'; g.beginPath(); g.arc(hx, hy - 62, 8, 0, 7); g.fill(); }
  if (L.extra.includes('monocle')) { g.strokeStyle = '#C9A13B'; g.lineWidth = 5; g.beginPath(); g.arc(hx + ex, ey, 30, 0, 7); g.stroke(); g.beginPath(); g.moveTo(hx + ex + 22, ey + 22); g.quadraticCurveTo(hx + ex + 40, ey + 90, hx + ex + 10, ey + 140); g.stroke(); }
  if (L.extra.includes('blush') || m === 'laugh' || m === 'proud') { g.fillStyle = 'rgba(240,120,130,0.35)'; [-1, 1].forEach((s) => { g.beginPath(); g.ellipse(hx + s * 78, ey + 40, 22, 12, 0, 0, 7); g.fill(); }); }
  if (L.extra.includes('freckles')) { g.fillStyle = '#C98A64'; [-1, 1].forEach((s) => [[0, 0], [12, 8], [-10, 10]].forEach(([dx, dy]) => { g.beginPath(); g.arc(hx + s * (74 + dx), ey + 36 + dy, 3.5, 0, 7); g.fill(); })); }
  // mouth
  const my = ey + 62, t = S.talk || 0;
  g.strokeStyle = INK; g.fillStyle = INK; g.lineWidth = 8;
  const openMouth = (w, h, tongue = true) => {
    g.beginPath(); g.ellipse(hx, my + h * 0.3, w, Math.max(4, h), 0, 0, 7); g.fillStyle = '#3A1A2A'; g.fill(); g.stroke();
    if (tongue && h > 12) { g.save(); g.clip(); g.fillStyle = '#E2697A'; g.beginPath(); g.ellipse(hx, my + h * 1.1, w * 0.7, h * 0.6, 0, 0, 7); g.fill(); g.restore(); }
  };
  if (m === 'shock') openMouth(16, 20 + t * 6);
  else if (m === 'laugh') { g.beginPath(); g.moveTo(hx - 40, my - 6); g.quadraticCurveTo(hx, my - 2, hx + 40, my - 6); g.quadraticCurveTo(hx + 34, my + 52, hx, my + 52); g.quadraticCurveTo(hx - 34, my + 52, hx - 40, my - 6); g.closePath(); g.fillStyle = '#3A1A2A'; g.fill(); g.save(); g.clip(); g.fillStyle = '#E2697A'; g.beginPath(); g.ellipse(hx, my + 50, 24, 18, 0, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.fillRect(hx - 40, my - 10, 80, 12); g.restore(); g.stroke(); }
  else if (t > 0.05) openMouth(14 + t * 10, 6 + t * 18);
  else if (m === 'happy' || m === 'proud') { g.beginPath(); g.moveTo(hx - 28, my); g.quadraticCurveTo(hx, my + 26, hx + 28, my); g.stroke(); }
  else if (m === 'smug' || m === 'sly') { g.beginPath(); g.moveTo(hx - 22, my + 6); g.quadraticCurveTo(hx + 4, my + 16, hx + 24, my - 4); g.stroke(); }
  else if (m === 'worried') { g.beginPath(); g.moveTo(hx - 26, my + 8); g.bezierCurveTo(hx - 12, my - 4, hx + 8, my + 14, hx + 26, my + 2); g.stroke(); }
  else if (m === 'angry') { g.beginPath(); g.moveTo(hx - 30, my + 12); g.quadraticCurveTo(hx, my - 8, hx + 30, my + 12); g.stroke(); g.lineWidth = 5; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(hx - 24, my - 2, 48, 14, 6); g.fill(); g.stroke(); }
  else if (m === 'sad') { g.beginPath(); g.moveTo(hx - 24, my + 12); g.quadraticCurveTo(hx, my - 4, hx + 24, my + 12); g.stroke(); }
  else if (m === 'tired' || m === 'dizzy') { g.beginPath(); g.moveTo(hx - 18, my + 6); g.lineTo(hx + 18, my + 6); g.stroke(); }
  else { g.beginPath(); g.moveTo(hx - 20, my + 2); g.quadraticCurveTo(hx, my + 14, hx + 20, my + 2); g.stroke(); }
  if (L.extra.includes('thinstache')) { g.strokeStyle = '#1A1420'; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 34, my - 14); g.quadraticCurveTo(hx - 12, my - 28, hx, my - 17); g.quadraticCurveTo(hx + 12, my - 28, hx + 34, my - 14); g.stroke(); }
  if (L.extra.includes('mustache')) {
    g.fillStyle = L.mustacheCol || '#3A2A22'; g.strokeStyle = INK; g.lineWidth = 4;
    g.beginPath(); g.moveTo(hx, my - 18); g.bezierCurveTo(hx - 20, my - 32, hx - 60, my - 22, hx - 64, my - 2); g.bezierCurveTo(hx - 44, my - 8, hx - 20, my - 4, hx, my - 10);
    g.bezierCurveTo(hx + 20, my - 4, hx + 44, my - 8, hx + 64, my - 2); g.bezierCurveTo(hx + 60, my - 22, hx + 20, my - 32, hx, my - 18); g.fill(); g.stroke();
  }
  if (L.extra.includes('pencil')) { g.save(); g.translate(hx + 132, hy - 50); g.rotate(-0.5); g.fillStyle = '#F2C230'; g.fillRect(-8, -60, 16, 120); g.fillStyle = '#E58A9A'; g.fillRect(-8, -70, 16, 14); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(-8, -70, 16, 130); g.restore(); }
  if (S.sweat || m === 'worried') { const k = S.sweat ?? 1; g.globalAlpha = Math.min(1, k); g.fillStyle = '#8FD3F4'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); const sx = hx + 104, sy = hy - 70; g.moveTo(sx, sy - 26); g.quadraticCurveTo(sx + 18, sy, sx, sy + 12); g.quadraticCurveTo(sx - 18, sy, sx, sy - 26); g.fill(); g.stroke(); g.globalAlpha = 1; }
  if (S.tears || m === 'sad') { g.fillStyle = '#8FD3F4'; [-1, 1].forEach((s) => { g.beginPath(); g.ellipse(hx + s * (ex + 6), ey + 40, 7, 14, 0, 0, 7); g.fill(); }); }
}

function drawHat(g, L, hx, hy, r) {
  const c = L.hatCol || '#7A5236', top = hy - r * 0.97;
  g.strokeStyle = INK; g.lineWidth = LW; g.fillStyle = c;
  const band = (y, w, col) => { g.fillStyle = col; g.fillRect(hx - w, y - 12, w * 2, 24); g.strokeRect(hx - w, y - 12, w * 2, 24); };
  if (L.hat === 'oiled') {                                  // v2: oiled black hair combed back + gold-rimmed sunglasses pushed up
    g.fillStyle = '#14101C'; g.beginPath(); g.moveTo(hx - r * 0.98, hy - 10); g.bezierCurveTo(hx - r * 1.04, top - 20, hx + r * 1.04, top - 20, hx + r * 0.98, hy - 10);
    g.bezierCurveTo(hx + r * 0.7, top + 50, hx - r * 0.5, top + 70, hx - r * 0.98, hy - 10); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#5A4F7A'; g.lineWidth = 5; g.globalAlpha = 0.8; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(hx + k * 30, top + 50 - Math.abs(k) * 4); g.quadraticCurveTo(hx + k * 32, top + 24, hx + k * 26 + 10, top + 6 + Math.abs(k) * 6); g.stroke(); } g.globalAlpha = 1;
    g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(hx - 40, top + 4, 40, 8, -0.2, 0, 7); g.fill();
    const sy = top + 30; g.strokeStyle = '#C99A16'; g.lineWidth = 6; g.fillStyle = '#231B33';
    [-1, 1].forEach((s) => { g.beginPath(); g.roundRect(hx + s * 48 - 36, sy - 18, 72, 38, 14); g.fill(); g.stroke(); });
    g.beginPath(); g.moveTo(hx - 12, sy - 4); g.lineTo(hx + 12, sy - 4); g.stroke(); g.fillStyle = 'rgba(190,160,255,0.55)'; [-1, 1].forEach((s) => g.fillRect(hx + s * 48 - 24, sy - 10, 18, 7));
    g.strokeStyle = INK;
  } else if (L.hat === 'turban') {                                // gamchha turban over messy hair
    g.fillStyle = '#1A1420'; [[-1, 0], [1, 0]].forEach(([s]) => { for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(hx + s * (r - 4), hy - 70 + k * 30); g.lineTo(hx + s * (r + 30 + k * 4), hy - 60 + k * 30); g.lineTo(hx + s * (r - 12), hy - 44 + k * 30); g.fill(); } });
    g.beginPath(); g.moveTo(hx - 40, top + 62); g.lineTo(hx - 16, top + 100); g.lineTo(hx - 4, top + 66); g.lineTo(hx + 12, top + 100); g.lineTo(hx + 30, top + 64); g.fill();       // fringe
    g.fillStyle = c; g.beginPath(); g.ellipse(hx, top + 40, r * 0.98, 72, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
    g.save(); g.clip(); g.strokeStyle = '#D8A6FF'; g.lineWidth = 6; g.globalAlpha = 0.7; for (let x = -r; x < r; x += 30) { g.beginPath(); g.moveTo(hx + x, top - 40); g.lineTo(hx + x + 12, top + 60); g.stroke(); } for (let y = top - 20; y < top + 50; y += 26) { g.beginPath(); g.moveTo(hx - r, y); g.lineTo(hx + r, y + 8); g.stroke(); } g.globalAlpha = 1; g.restore();
    g.fillStyle = shadeOf(c, 0.8); g.beginPath(); g.roundRect(hx - r * 0.99, top + 30, r * 1.98, 34, 16); g.fill(); g.stroke();
    g.fillStyle = c; g.beginPath(); g.moveTo(hx + r * 0.92, top + 36); g.quadraticCurveTo(hx + r * 1.35, top + 40, hx + r * 1.3, top + 118); g.lineTo(hx + r * 1.12, top + 112); g.quadraticCurveTo(hx + r * 1.14, top + 70, hx + r * 0.86, top + 62); g.closePath(); g.fill(); g.stroke();   // knot tail
  } else if (L.hat === 'cap') {                                  // newsboy cap
    g.beginPath(); g.ellipse(hx + 6, top + 34, r * 0.98, 62, -0.05, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = shadeOf(c, 0.75); g.beginPath(); g.ellipse(hx - 24, top + 40, r * 0.78, 22, 0.05, 0, Math.PI); g.fill(); g.stroke();
    g.fillStyle = shadeOf(c, 1.15); g.beginPath(); g.arc(hx + 6, top - 26, 12, 0, 7); g.fill(); g.stroke();
  } else if (L.hat === 'bowler') {
    g.beginPath(); g.ellipse(hx, top + 26, r * 1.02, 22, 0, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(hx, top + 14, r * 0.66, 80, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
    band(top + 4, r * 0.64, L.band || shadeOf(c, 0.6));
  } else if (L.hat === 'boater') {
    g.fillStyle = c; g.beginPath(); g.ellipse(hx, top + 30, r * 1.3, 26, 0, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.roundRect(hx - r * 0.66, top - 46, r * 1.32, 76, [16, 16, 4, 4]); g.fill(); g.stroke();
    band(top + 8, r * 0.66, L.band || '#3C6FB6');
    g.strokeStyle = shadeOf(c, 0.82); g.lineWidth = 3; for (let x = -r * 0.6; x < r * 0.6; x += 16) { g.beginPath(); g.moveTo(hx + x, top - 40); g.lineTo(hx + x + 6, top - 6); g.stroke(); }
  } else if (L.hat === 'beanie') {
    g.beginPath(); g.ellipse(hx, top + 50, r * 0.95, 96, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = shadeOf(c, 0.8); g.beginPath(); g.roundRect(hx - r * 0.98, top + 30, r * 1.96, 40, 18); g.fill(); g.stroke();
    g.fillStyle = L.band || '#F4EFE4'; g.beginPath(); g.arc(hx, top - 52, 22, 0, 7); g.fill(); g.stroke();
  } else if (L.hat === 'visor') {
    g.fillStyle = 'rgba(70,190,120,0.85)'; g.beginPath(); g.moveTo(hx - r * 1.0, top + 70); g.quadraticCurveTo(hx, top + 10, hx + r * 1.0, top + 70); g.lineTo(hx + r * 1.15, top + 98); g.quadraticCurveTo(hx, top + 54, hx - r * 1.15, top + 98); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = c; g.beginPath(); g.moveTo(hx - r * 0.96, top + 64); g.quadraticCurveTo(hx, top + 4, hx + r * 0.96, top + 64); g.lineTo(hx + r * 0.9, top + 80); g.quadraticCurveTo(hx, top + 24, hx - r * 0.9, top + 80); g.closePath(); g.fill(); g.stroke();
  } else if (L.hat === 'tophat') {
    g.beginPath(); g.ellipse(hx, top + 24, r * 1.0, 20, 0, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.roundRect(hx - r * 0.6, top - 140, r * 1.2, 164, 8); g.fill(); g.stroke();
    band(top - 4, r * 0.6, L.band || '#B5372E');
  } else if (L.hat === 'bow') {
    const fx = hx + r * 0.5, fy = top + 26, c2 = L.hatCol || '#D8343F'; g.fillStyle = c2; g.lineWidth = 6;
    [-1, 1].forEach((s2) => { g.beginPath(); g.moveTo(fx, fy); g.bezierCurveTo(fx + s2 * 30, fy - 46, fx + s2 * 66, fy - 30, fx + s2 * 60, fy); g.bezierCurveTo(fx + s2 * 66, fy + 30, fx + s2 * 30, fy + 40, fx, fy); g.fill(); g.stroke(); });
    g.beginPath(); g.arc(fx, fy, 15, 0, 7); g.fill(); g.stroke();
    g.fillStyle = L.hairCol || '#6B4A3A'; [-1, 1].forEach((s2) => { g.beginPath(); g.ellipse(hx + s2 * (r + 4), hy + 10, 22, 50, s2 * -0.2, 0, 7); g.fill(); g.stroke(); });
  } else if (L.hat === 'mailcap') {
    g.fillStyle = c; g.beginPath(); g.roundRect(hx - r * 0.72, top - 40, r * 1.44, 70, [20, 20, 4, 4]); g.fill(); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.ellipse(hx - 10, top + 34, r * 0.82, 18, 0.04, 0, Math.PI); g.fill();
    g.fillStyle = '#E2B33C'; g.beginPath(); g.arc(hx, top - 6, 13, 0, 7); g.fill(); g.lineWidth = 4; g.stroke();
  } else if (L.hat === 'flower') {
    const fx = hx + r * 0.62, fy = top + 40;
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.fillStyle = L.hatCol || '#F29BB5'; g.beginPath(); g.arc(fx + Math.cos(a) * 18, fy + Math.sin(a) * 18, 14, 0, 7); g.fill(); g.lineWidth = 4; g.stroke(); }
    g.fillStyle = '#F6C945'; g.beginPath(); g.arc(fx, fy, 11, 0, 7); g.fill(); g.stroke();
  }
}

// ---------- props held in a hand: (g, x, y, angle, side) ----------
export const PROPS = {
  selfie: (g, x, y) => { g.save(); g.translate(x + 6, y - 60); g.rotate(-0.15); g.fillStyle = '#17121F'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(-34, -64, 68, 128, 10); g.fill(); g.stroke(); g.fillStyle = '#8E3FD6'; g.beginPath(); g.roundRect(-28, -56, 56, 100, 6); g.fill(); g.fillStyle = '#FF3EA5'; g.beginPath(); g.arc(0, -8, 14, 0, 7); g.fill(); g.fillStyle = '#FFF'; g.beginPath(); g.arc(0, -8, 5, 0, 7); g.fill(); g.fillStyle = '#FF2D2D'; g.beginPath(); g.arc(18, -48, 5, 0, 7); g.fill(); g.restore(); },
  dabba: (g, x, y) => { g.save(); g.translate(x, y - 50); g.strokeStyle = INK; g.lineWidth = 6; g.fillStyle = '#C9D2D8'; [[-34, 0], [-34, -34], [-34, -68]].forEach(([dx, dy], i) => { g.beginPath(); g.roundRect(dx - 12, dy - 16, 92, 32, 8); g.fill(); g.stroke(); }); g.strokeStyle = '#8E3FD6'; g.lineWidth = 8; g.beginPath(); g.moveTo(-46, -90); g.lineTo(-46, 16); g.moveTo(80, -90); g.lineTo(80, 16); g.stroke(); g.beginPath(); g.arc(17, -92, 40, Math.PI, 0); g.stroke(); g.restore(); },
  notes: (g, x, y) => { for (let i = 0; i < 3; i++) { g.save(); g.translate(x - 4 + i * 6, y - 40 - i * 7); g.rotate(-0.25 + i * 0.12); g.fillStyle = ['#E8B4D8', '#CDB6F2', '#F2D37A'][i]; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.roundRect(-10, -26, 100, 52, 6); g.fill(); g.stroke(); g.fillStyle = INK; g.font = '900 30px Inter'; g.textAlign = 'center'; g.fillText('500', 40, 10); g.restore(); } },
  phone: (g, x, y) => { g.save(); g.translate(x + 4, y - 36); g.rotate(0.18); g.fillStyle = '#3A3A44'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(-22, -56, 44, 104, 8); g.fill(); g.stroke(); g.fillStyle = '#9ED39A'; g.fillRect(-15, -44, 30, 26); g.fillStyle = '#C9C2B5'; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) g.fillRect(-15 + i * 11, -10 + j * 14, 8, 9); g.restore(); },
  glass: (g, x, y) => { g.fillStyle = '#F4D9A8'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(x - 22, y - 62, 44, 62, [4, 4, 12, 12]); g.fill(); g.stroke(); g.fillStyle = '#B5732E'; g.fillRect(x - 17, y - 56, 34, 12); },
  parcels: (g, x, y) => { [[0, 0, 150, 90], [10, -88, 120, 80], [-6, -160, 96, 64]].forEach(([dx, dy, w, h], i) => { g.fillStyle = ['#C8935A', '#B9844E', '#D3A26A'][i]; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.rect(x - w / 2 + dx - 40, y - h + dy, w, h); g.fill(); g.stroke(); g.fillStyle = '#E9D7A5'; g.fillRect(x + dx - 46, y - h + dy, 12, h); g.fillStyle = '#D8343F'; g.fillRect(x + dx + w / 2 - 70, y - h + dy + 10, 18, 22); }); },
  book: (title = 'RULES', open = 0) => (g, x, y) => { g.save(); g.translate(x, y - 70); g.strokeStyle = INK; g.lineWidth = 6;
    if (open > 0.5) { g.fillStyle = '#F4EFE4'; g.beginPath(); g.rect(-110, -70, 110, 140); g.rect(0, -70, 110, 140); g.fill(); g.stroke(); g.fillStyle = '#9B958A'; for (let i = 0; i < 6; i++) { g.fillRect(-96, -50 + i * 20, 82, 6); g.fillRect(14, -50 + i * 20, 82, 6); } }
    else { g.fillStyle = '#8A2E2E'; g.beginPath(); g.roundRect(-80, -100, 160, 200, 8); g.fill(); g.stroke(); g.fillStyle = '#E2B33C'; g.font = '900 30px Inter'; g.textAlign = 'center'; g.fillText(title, 0, -20); g.fillRect(-50, 10, 100, 6); }
    g.restore(); },
  ticket: (g, x, y) => { g.save(); g.translate(x + 10, y - 40); g.rotate(-0.2); g.fillStyle = '#F2D37A'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(-70, -40, 140, 80, 6); g.fill(); g.stroke(); g.fillStyle = INK; g.font = '900 24px Inter'; g.textAlign = 'center'; g.fillText('TICKET', 0, -4); g.font = '900 30px Inter'; g.fillStyle = '#B5372E'; g.fillText('$$$', 0, 30); g.restore(); },
  purse: (g, x, y) => { g.fillStyle = '#7A5236'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y - 30, 44, 34, 0, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#C9A13B'; g.beginPath(); g.moveTo(x - 30, y - 56); g.lineTo(x + 30, y - 56); g.stroke(); g.fillStyle = '#C9C2B5'; g.beginPath(); g.arc(x + 30, y - 6, 4, 0, 7); g.fill(); },
  letters: (g, x, y) => { for (let i = 0; i < 3; i++) { g.save(); g.translate(x - 10 + i * 10, y - 40 - i * 8); g.rotate(-0.3 + i * 0.2); g.fillStyle = i === 1 ? '#F2E6CF' : '#FFFDF4'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.rect(-50, -30, 100, 60); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-50, -30); g.lineTo(0, 6); g.lineTo(50, -30); g.stroke(); g.fillStyle = '#D8343F'; g.fillRect(28, -24, 14, 16); g.restore(); } },
  rubberStamp: (g, x, y) => { g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = '#7A5236'; g.beginPath(); g.roundRect(x - 14, y - 90, 28, 60, 8); g.fill(); g.stroke(); g.fillStyle = '#B5372E'; g.beginPath(); g.roundRect(x - 40, y - 34, 80, 28, 4); g.fill(); g.stroke(); g.fillStyle = '#7A5236'; g.beginPath(); g.arc(x, y - 100, 20, 0, 7); g.fill(); g.stroke(); },
  stamp: (g, x, y) => { g.save(); g.translate(x, y - 40); g.fillStyle = '#FFFDF4'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.rect(-24, -30, 48, 60); g.fill(); g.stroke(); g.fillStyle = '#D8343F'; g.fillRect(-16, -22, 32, 36); g.restore(); },
  cash: (n = 1) => (g, x, y) => { for (let i = 0; i < n; i++) bill(g, x - 30, y - 34 - i * 12, 0.06 * (i % 2 ? -1 : 1)); },
  bill: (g, x, y) => bill(g, x - 10, y - 50, -0.5),
  stack: (g, x, y) => { for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#7FBF7A' : '#8FD08A'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(x - 60, y - 40 - i * 16, 120, 18, 4); g.fill(); g.stroke(); } g.fillStyle = '#E9D7A5'; g.fillRect(x - 12, y - 120, 24, 82); g.strokeRect(x - 12, y - 120, 24, 82); },
  paper: (text = 'NEWS') => (g, x, y) => { g.save(); g.translate(x, y - 70); g.rotate(-0.08); g.fillStyle = '#F2EDE0'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.rect(-70, -90, 140, 180); g.fill(); g.stroke(); g.fillStyle = INK; g.font = '900 30px Inter'; g.textAlign = 'center'; g.fillText(text, 0, -50); g.fillStyle = '#9B958A'; for (let i = 0; i < 6; i++) g.fillRect(-56, -26 + i * 18, i === 2 ? 60 : 112, 7); g.restore(); },
  mirror: (g, x, y) => { g.strokeStyle = '#B8862F'; g.lineWidth = 12; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 60); g.stroke(); g.fillStyle = '#E6B850'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(x, y - 110, 54, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#BFE6F5'; g.beginPath(); g.arc(x, y - 110, 40, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.ellipse(x - 14, y - 124, 9, 18, 0.6, 0, 7); g.fill(); },
  cup: (g, x, y) => { g.fillStyle = '#F4EFE4'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(x - 30, y - 70, 60, 70, [4, 4, 14, 14]); g.fill(); g.stroke(); g.beginPath(); g.arc(x + 34, y - 36, 16, -1.4, 1.4); g.stroke(); g.fillStyle = '#7A4A2A'; g.fillRect(x - 24, y - 64, 48, 10); },
  key: (g, x, y) => { g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = '#E6B850'; g.beginPath(); g.arc(x, y - 60, 22, 0, 7); g.fill(); g.stroke(); g.fillRect(x - 5, y - 40, 10, 50); g.strokeRect(x - 5, y - 40, 10, 50); },
  sign: (text = 'SALE', col = '#F2EDE0') => (g, x, y) => { g.strokeStyle = INK; g.lineWidth = 6; g.fillStyle = '#9A6A43'; g.fillRect(x - 6, y - 150, 12, 160); g.strokeRect(x - 6, y - 150, 12, 160); g.fillStyle = col; g.beginPath(); g.roundRect(x - 100, y - 250, 200, 110, 10); g.fill(); g.stroke(); g.fillStyle = INK; g.font = '900 44px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x, y - 194); },
};
function bill(g, x, y, rot) {
  g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#9ED39A'; g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath(); g.roundRect(-10, -26, 100, 52, 6); g.fill(); g.stroke();
  g.strokeStyle = '#4F8F55'; g.lineWidth = 3; g.beginPath(); g.roundRect(-2, -18, 84, 36, 4); g.stroke();
  g.fillStyle = '#4F8F55'; g.beginPath(); g.arc(40, 0, 11, 0, 7); g.fill(); g.restore();
}

// ---------- the 3D cut-out ----------
let shadowTex = null;
function blobTex() {
  if (shadowTex) return shadowTex;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(30,20,40,0.75)'); gr.addColorStop(0.6, 'rgba(30,20,40,0.25)'); gr.addColorStop(1, 'rgba(30,20,40,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); shadowTex = new THREE.CanvasTexture(c); return shadowTex;
}

export class Toon {
  /** height = metres from feet to the top of the head (≈1.75); res = canvas scale (2 = 1024x2048) */
  constructor(look = {}, { height = 1.75, res = 2, castShadow = true } = {}) {
    this.look = look; this.res = res;
    this.canvas = document.createElement('canvas'); this.canvas.width = 512 * res; this.canvas.height = 1024 * res;
    this.g = this.canvas.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4;
    const H = height / 0.96, Wd = H / 2;                       // the head top sits ~4% below the canvas top
    const geo = new THREE.PlaneGeometry(Wd, H); geo.translate(0, H / 2 - H * (24 / 1024), 0);
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: 0.04, side: THREE.DoubleSide, toneMapped: false });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.castShadow = castShadow;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.tex, alphaTest: 0.5 });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(Wd * 0.9, Wd * 0.34), new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, depthWrite: false, opacity: 0.55 }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.position.y = 0.01;
    this.group = new THREE.Group(); this.pivot = new THREE.Group(); this.pivot.add(this.mesh); this.group.add(this.pivot, this.blob);
    this.key = ''; this.H = H; this.set({});
  }
  /** redraws only when the state changed */
  set(st = {}) {
    const key = JSON.stringify(st, (k, v) => (typeof v === 'function' ? (v.name || String(v).length) : typeof v === 'number' ? Math.round(v * 100) / 100 : v));
    if (key === this.key) return this;
    this.key = key; this.st = st;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    g.scale(this.res, this.res); this.hands = drawToon(g, this.look, st);
    this.tex.needsUpdate = true; return this;
  }
  /** turn the cut-out to face the camera (around the vertical axis only) */
  face(cam) { const p = new THREE.Vector3(); this.group.getWorldPosition(p); this.pivot.rotation.y = Math.atan2(cam.position.x - p.x, cam.position.z - p.z) - this.group.rotation.y; return this; }
  tint(col) { this.mat.color.set(col); return this; }
  /** change the look (e.g. more stamps) and force a redraw */
  restyle(patch) { Object.assign(this.look, patch); this.key = ''; return this; }
  at(x, y, z) { this.group.position.set(x, y, z); return this; }
}
