// Kino-montage kit (Constructivist Montage, adapted to Next Week's one-video rules):
// paper / ink / one red; bands on a -18° axis; windows hold real photos (modern ones in natural colour,
// archive ones pre-graded to print in prep.py); documents marked with a red multiply bar; slams with shake.
import { W, H, C, clamp, lerp, eo, eio, back, hash, img, cover, txt, wrap, reg, tag, footTag, srcTag } from './common.js';
export const K = { red: '#D52B1E', ink: '#141210', paper: '#EDE4D0', paper2: '#E3D8C0' };
export const AX = -18 * Math.PI / 180;
const photo = n => img(`media/img/${n}.jpg`);
let fibre = null;
function fibreCanvas() {
  if (fibre) return fibre;
  fibre = document.createElement('canvas'); fibre.width = 480; fibre.height = 270;
  const c = fibre.getContext('2d'); const d = c.createImageData(480, 270);
  for (let i = 0; i < 480 * 270; i++) { const v = 225 + Math.floor(hash(i * .731) * 30); d.data[i * 4] = v; d.data[i * 4 + 1] = v - 4; d.data[i * 4 + 2] = v - 12; d.data[i * 4 + 3] = 255; }
  c.putImageData(d, 0, 0); return fibre;
}
export function ground(ctx, kind = 'paper') {
  ctx.fillStyle = kind === 'ink' ? K.ink : kind === 'red' ? K.red : K.paper; ctx.fillRect(0, 0, W, H);
}
export function texture(ctx) {   // paper fibre, multiplied, over the whole sheet
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .45; ctx.imageSmoothingEnabled = true;
  ctx.drawImage(fibreCanvas(), 0, 0, W, H); ctx.restore();
}
// shake after a slam at t0
export function shake(ctx, t, t0, amp = 10) { const d = t - t0; if (d < 0 || d > .5) return; const a = amp * Math.exp(-14 * d); ctx.translate(Math.sin(d * 90) * a, Math.cos(d * 70) * a * .6); }
export function slamK(t, t0, dur = .14) { return eo((t - t0) / dur); }
// a band along the axis through (cx, cy), length len, thickness th; slides in from `from` side
export function band(ctx, t, t0, cx, cy, len, th, col = K.red, { from = -1, text = null, size = 64, tcol = K.paper, align = 'center', id = 'band' } = {}) {
  const k = slamK(t, t0, .16); if (k <= 0) return;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(AX); ctx.translate(from * (1 - k) * 2200, 0);
  ctx.fillStyle = col; ctx.fillRect(-len / 2, -th / 2, len, th);
  if (text) {
    ctx.font = `700 ${size}px Oswald`; ctx.letterSpacing = '4px'; ctx.fillStyle = tcol; ctx.textBaseline = 'middle'; ctx.textAlign = align;
    const x = align === 'center' ? 0 : align === 'left' ? -len / 2 + 40 : len / 2 - 40; ctx.fillText(text, x, 4); ctx.letterSpacing = '0px';
    ctx.textBaseline = 'alphabetic';
  }
  ctx.restore();
  if (text && k > .9) { ctx.font = `700 ${size}px Oswald`; const tw = ctx.measureText(text).width * Math.cos(AX) + 20; const hh = tw * Math.abs(Math.sin(AX)) / 2 + size;
    reg(id, text, Math.max(2, cx - tw / 2), Math.max(2, cy - hh), Math.min(1918, cx + tw / 2), Math.min(1078, cy + hh)); }
}
// a window: parallelogram (skew) or rectangle holding a photo; natural colour unless the asset is pre-graded
export function windowPic(ctx, t, t0, pic, x, y, w, h, { skew = 0, from = 1, zoom = 1.04, fx = .5, fy = .5, push = .04, border = K.ink, tag = null, tagY = null, dur = 6 } = {}) {
  const k = slamK(t, t0, .15); if (k <= 0) return;
  ctx.save(); ctx.translate(from * (1 - k) * 2100, 0);
  ctx.beginPath(); ctx.moveTo(x + skew, y); ctx.lineTo(x + w + skew, y); ctx.lineTo(x + w - skew, y + h); ctx.lineTo(x - skew, y + h); ctx.closePath();
  ctx.save(); ctx.clip(); cover(ctx, photo(pic), x - Math.abs(skew), y, w + 2 * Math.abs(skew), h, { zoom: zoom + push * clamp((t - t0) / dur), fx, fy }); ctx.restore();
  ctx.lineWidth = 8; ctx.strokeStyle = border; ctx.stroke();
  ctx.restore();
  if (tag && k > .5) ktag(ctx, tag, x - skew + 4, (tagY ?? y + h + 14));
}
export function ktag(ctx, s, x, y, col = K.ink) {   // the shared Next Week tag design (common.js): footage tags dark/pink, citations purple
  const photoTag = /^(PHOTO|FILE|ARCHIVE|OPINION)/.test(s);
  tag(ctx, photoTag ? s : 'SOURCE · ' + s, x, y, photoTag ? 'footage' : 'source');
}
// solid type block (ink or red), text in paper; arrives with a slam
export function block(ctx, t, t0, s, x, y, { size = 72, col = K.ink, tcol = K.paper, pad = 26, from = -1, id = 'blk', rot = 0 } = {}) {
  const k = slamK(t, t0, .12); if (k <= 0) return 0;
  ctx.font = `700 ${size}px Oswald`; const w = ctx.measureText(s).width + pad * 2, h = size * 1.22;
  ctx.save(); ctx.translate(x + from * (1 - k) * 1400, y); ctx.rotate(rot);
  ctx.fillStyle = col; ctx.fillRect(0, -h * .8, w, h);
  ctx.fillStyle = tcol; ctx.textAlign = 'left'; ctx.fillText(s, pad, size * .1); ctx.restore();
  reg(id, s, x, y - h * .8, x + w, y + h * .2);
  return w;
}
// big digits stamped one by one
export function digits(ctx, t, t0, s, x, y, { size = 300, col = K.red, step = .07, id = 'dig' } = {}) {
  ctx.font = `700 ${size}px Oswald`; let cx = x;
  for (let i = 0; i < s.length; i++) {
    const k = (t - t0 - i * step) / .1; const ch = s[i]; const cw = ctx.measureText(ch).width;
    if (k > 0) { const sc = lerp(1.6, 1, eo(k)); ctx.save(); ctx.translate(cx + cw / 2, y); ctx.scale(sc, sc); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.fillText(ch, 0, 0); ctx.restore(); }
    cx += cw;
  }
  ctx.textAlign = 'left'; reg(id, s, x, y - size * .8, cx, y + size * .1);
}
// document close-up: the scan (pre-cropped strip) tilted on the sheet, a red multiply bar sweeps one band of rows
export function docMark(ctx, t, t0, pic, x, y, w, { rot = -.02, bars = [], from = 1, tag = null } = {}) {   // bars: [{y0,y1 (0..1 of strip height), x0, x1, at}]
  const im = photo(pic); const k = slamK(t, t0, .16); if (k <= 0 || !im) return null;
  const h = w * im.naturalHeight / im.naturalWidth;
  ctx.save(); ctx.translate(x + from * (1 - k) * 2000, y); ctx.rotate(rot);
  ctx.shadowColor = 'rgba(20,18,16,.45)'; ctx.shadowBlur = 30; ctx.fillStyle = '#F4EFE2'; ctx.fillRect(-14, -14, w + 28, h + 28); ctx.shadowBlur = 0;
  ctx.filter = 'grayscale(1) contrast(1.08)'; ctx.drawImage(im, 0, 0, w, h); ctx.filter = 'none';
  for (const b of bars) {
    const kk = clamp((t - b.at) / .45); if (kk <= 0) continue;
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = K.red; ctx.globalAlpha = .62;
    const x0 = (b.x0 ?? 0) * w, x1 = (b.x1 ?? 1) * w; ctx.fillRect(x0, b.y0 * h, (x1 - x0) * kk, (b.y1 - b.y0) * h); ctx.restore();
  }
  ctx.restore();
  if (tag && k > .5) ktag(ctx, tag, x, y + h + 26);
  return { h };
}
export function flashK(ctx, t, t0, a = .6) { const d = t - t0; if (d >= 0 && d < 1 / 24 * 1.5) { ctx.fillStyle = `rgba(237,228,208,${a})`; ctx.fillRect(0, 0, W, H); } }
// red circle drawn round a point
export function ring(ctx, t, t0, x, y, rx, ry = rx) { const k = eo((t - t0) / .5); if (k <= 0) return; ctx.save(); ctx.strokeStyle = K.red; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, -.08, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); ctx.stroke(); ctx.restore(); }
// staircase of dated blocks rising along the diagonal
export function stair(ctx, t, items) {   // [{at, year, label}]
  items.forEach((it, i) => {
    const k = slamK(t, it.at, .14); if (k <= 0) return;
    const x = 150 + i * 560, y = 760 - i * 190;
    ctx.save(); ctx.translate(0, (1 - k) * 300);
    ctx.fillStyle = i === items.length - 1 ? K.red : K.ink; ctx.fillRect(x, y - 150, 500, 190);
    txt(ctx, it.year, x + 30, y - 20, '700 150px Oswald', K.paper, { id: 'sy' + i });
    ctx.fillStyle = K.paper; ctx.fillRect(x, y + 40, 500, 58); txt(ctx, it.label, x + 22, y + 82, '700 34px Oswald', K.ink, { id: 'sl' + i, track: 2 });
    if (i) { ctx.fillStyle = K.red; ctx.beginPath(); ctx.moveTo(x - 50, y - 40); ctx.lineTo(x - 10, y - 70); ctx.lineTo(x - 50, y - 100); ctx.fill(); }
    ctx.restore();
  });
}
// subtitles must stay readable on paper grounds: common subtitles draw their own strip, nothing to do here.
export function kTagTop(ctx, s) { footTag(ctx, s); }
