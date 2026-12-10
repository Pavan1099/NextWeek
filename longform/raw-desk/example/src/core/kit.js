// Raw Desk component kit. Every component is a pure function of its arguments (+ NOW for the boil).
// Coordinates are frame pixels (1920x1080). Progress args (p) run 0..1 so a shot can animate them with seg().
import { IMG, POP, ctx, C, F, W, H, NOW, clamp, lerp, seg, eo, eob, eio, rnd, TAU, jit, hand, text, measure, sheet, fillAll, circle } from './lib.js';

// ───────────── backgrounds ─────────────
const noiseCache = [];
function noiseTile(k) {
  if (noiseCache[k]) return noiseCache[k];
  const c = document.createElement('canvas'); c.width = 480; c.height = 270; const g = c.getContext('2d');
  const img = g.createImageData(480, 270);
  for (let i = 0; i < img.data.length; i += 4) { const v = rnd(i * 0.37 + k * 911) * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
  g.putImageData(img, 0, 0); return (noiseCache[k] = c);
}
/** the dark desk: wood-ish streaks + vignette */
export function desk() {
  fillAll(C.desk);
  const g1 = ctx.createRadialGradient(W * 0.2, H * 0.15, 0, W * 0.2, H * 0.15, W * 0.75); g1.addColorStop(0, 'rgba(142,63,214,0.55)'); g1.addColorStop(1, 'rgba(142,63,214,0)');
  ctx.fillStyle = g1; ctx.fillRect(-400, -400, W + 800, H + 800);
  const g2 = ctx.createRadialGradient(W * 0.85, H * 0.9, 0, W * 0.85, H * 0.9, W * 0.6); g2.addColorStop(0, 'rgba(255,62,165,0.35)'); g2.addColorStop(1, 'rgba(255,62,165,0)');
  ctx.fillStyle = g2; ctx.fillRect(-400, -400, W + 800, H + 800);
  for (let i = 0; i < 26; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.08)'; ctx.fillRect(-400, -400 + i * 75 + rnd(i) * 30, W + 800, 18 + rnd(i + 3) * 40); }
}
/** grain + vignette over the whole frame (main.js calls it after the shot, before subtitles) */
export function filmGrain(strength = 0.03) {
  ctx.save(); ctx.globalAlpha = strength; ctx.globalCompositeOperation = 'overlay';
  ctx.imageSmoothingEnabled = false; ctx.drawImage(noiseTile(Math.floor(NOW.t * 4) % 3), 0, 0, W, H); ctx.restore();
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(40,8,60,0.38)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
/** a big sheet of newsprint filling most of the frame (the "page" most shots happen on) */
export const PASTEL = ['#F3E8FF', '#FFF6D6', '#FFE6F3', '#E2FAFF', '#FBF8FF', '#FFE9E6'];   // lavender, butter, pink, sky, white, peach
export function page(rot = -0.012, seed = 7) { desk(); sheet(W / 2, H / 2, 1760, 980, { rot, seed, torn: 'tblr', color: PASTEL[seed % PASTEL.length] }); }

// ───────────── marks (the hand) ─────────────
export function circleMark(x, y, rx, ry, p = 1, color = C.red, w = 7, seed = 11) {
  const pts = [], turns = 1.12, n = 48;
  for (let i = 0; i <= n; i++) { const a = -2.2 + (i / n) * turns * TAU; const k = 1 + (i / n) * 0.06; pts.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]); }
  hand(pts, color, w, p, seed, 2.2);
}
export function underline(x0, x1, y, p = 1, color = C.red, w = 7, seed = 21) { hand([[x0, y], [lerp(x0, x1, 0.5), y + 5], [x1, y - 3]], color, w, p, seed, 1.5); }
export function strike(x0, x1, y, p = 1, color = C.red, w = 8, seed = 31) { hand([[x0, y + 6], [x1, y - 6]], color, w, p, seed, 1.2); }
export function tick(x, y, s = 1, p = 1, color = C.red, w = 9) { hand([[x - 28 * s, y], [x - 6 * s, y + 24 * s], [x + 34 * s, y - 30 * s]], color, w * s, p, 41, 1.4); }
export function cross(x, y, s = 1, p = 1, color = C.red, w = 10) { hand([[x - 34 * s, y - 34 * s], [x + 34 * s, y + 34 * s]], color, w, clamp(p * 2), 51); hand([[x + 34 * s, y - 34 * s], [x - 34 * s, y + 34 * s]], color, w, clamp(p * 2 - 1), 52); }
/** curved hand arrow from a to b, head drawn at the end */
export function arrow(x0, y0, x1, y1, p = 1, color = C.red, w = 7, bend = 0.25, seed = 61) {
  const mx = (x0 + x1) / 2 - (y1 - y0) * bend, my = (y0 + y1) / 2 + (x1 - x0) * bend, pts = [];
  for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([(1 - t) ** 2 * x0 + 2 * (1 - t) * t * mx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * my + t * t * y1]); }
  hand(pts, color, w, p, seed, 1.3);
  if (p >= 0.98) { const a = Math.atan2(y1 - pts[18][1], x1 - pts[18][0]), L = 30; hand([[x1 - Math.cos(a - 0.5) * L, y1 - Math.sin(a - 0.5) * L], [x1, y1], [x1 - Math.cos(a + 0.5) * L, y1 - Math.sin(a + 0.5) * L]], color, w, 1, seed + 5, 1); }
}
/** yellow highlighter swipe behind a word (draw BEFORE the text) */
export function highlight(x, y, w, h = 56, p = 1, seed = 71) {
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = C.hi; ctx.beginPath();
  const ww = w * clamp(p); ctx.moveTo(x - 8, y - h / 2 + jit(seed, 2)); ctx.lineTo(x + ww, y - h / 2 + 4 + jit(seed + 1, 2)); ctx.lineTo(x + ww + 6, y + h / 2 + jit(seed + 2, 2)); ctx.lineTo(x - 4, y + h / 2 - 3); ctx.closePath(); ctx.fill(); ctx.restore();
}
/** a strip of tape (holds things to the page) */
export function tape(x, y, w = 140, rot = 0.3) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = C.tape; ctx.fillRect(-w / 2, -20, w, 40); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(-w / 2, -20, w, 8); ctx.restore(); }

// ───────────── paper things ─────────────
/** rubber stamp: slams in (scale from 1.7) at p 0→0.25, distressed ink */
export function stamp(label, x, y, { size = 90, rot = -0.14, p = 1, color = C.pink, sub = '' } = {}) {
  if (p <= 0) return;
  const s = lerp(1.7, 1, eob(seg(p, 0, 0.25))), a = clamp(p * 5) * 0.88;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha = a;
  const w = measure(label, F.head, size, '700') + size * 0.7, h = size * (sub ? 1.75 : 1.35);
  ctx.strokeStyle = color; ctx.lineWidth = size * 0.08; ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.lineWidth = size * 0.03; ctx.strokeRect(-w / 2 + size * 0.12, -h / 2 + size * 0.12, w - size * 0.24, h - size * 0.24);
  text(label, 0, sub ? -size * 0.2 : size * 0.04, { font: F.head, weight: '700', size, color, align: 'center', spacing: 4 });
  if (sub) text(sub, 0, size * 0.55, { font: F.type, size: size * 0.32, color, align: 'center' });
  // distress: paper-coloured specks over the ink
  ctx.globalAlpha = 0.8;
  for (let i = 0; i < 90; i++) { ctx.fillStyle = C.paper; ctx.beginPath(); ctx.arc((rnd(i * 3.1 + size) - 0.5) * w, (rnd(i * 5.7) - 0.5) * h, 1 + rnd(i) * 4, 0, TAU); ctx.fill(); }
  ctx.restore();
}
/** newspaper clipping: headline (Oswald) + dateline + grey body lines */
export function clipping(x, y, w, head, { rot = 0, date = '', seed = 5, p = 1, lines = 5, size = 54 } = {}) {
  const words = head.split(' '), rows = []; let cur = '';
  for (const wd of words) { const t = cur ? cur + ' ' + wd : wd; if (measure(t, F.head, size, '700') > w - 80 && cur) { rows.push(cur); cur = wd; } else cur = t; }
  rows.push(cur);
  const h = 70 + rows.length * size * 1.08 + (date ? 50 : 0) + lines * 26 + 30;
  sheet(x, y, w, h, { rot, seed, color: C.news, torn: 'tblr' });
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  let yy = -h / 2 + 50;
  if (date) { text(date.toUpperCase(), -w / 2 + 40, yy, { font: F.type, size: 26, color: C.inkSoft }); yy += 50; }
  rows.forEach((r) => { text(r.toUpperCase(), -w / 2 + 40, yy + size * 0.45, { font: F.head, weight: '700', size, color: C.ink, p: clamp(p * 1.4) }); yy += size * 1.08; });
  yy += 18;
  for (let i = 0; i < lines; i++) { ctx.fillStyle = 'rgba(40,36,30,0.28)'; ctx.fillRect(-w / 2 + 40, yy + i * 26, (w - 80) * (i === lines - 1 ? 0.6 : 0.92 + rnd(seed + i) * 0.08), 9); }
  ctx.restore();
  return h;
}
/** kraft file folder with a typed label on the tab */
export function folder(x, y, label, { rot = 0, w = 420, h = 300, sub = '', p = 1, color = null } = {}) {
  const fc = color || [C.kraft, C.pink, '#1FB8D6'][Math.floor(rnd(label.length * 7.7) * 3)];
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-w / 2 + 10, -h / 2 + 14, w, h);
  ctx.fillStyle = fc; ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(-w / 2 + 30, -h / 2 - 42); ctx.lineTo(-w / 2 + 200, -h / 2 - 42); ctx.lineTo(-w / 2 + 230, -h / 2); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.fillStyle = fc; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = C.white; ctx.fillRect(-w / 2 + 30, -h / 2 + 34, w - 60, 86);
  text(label, 0, -h / 2 + 77, { font: F.type, size: 34, color: C.ink, align: 'center', p, maxW: w - 80 });
  if (sub) text(sub, 0, 40, { font: F.marker, size: 44, color: C.white, align: 'center', maxW: w - 50 });
  ctx.restore();
}
/** sticky note with marker text (lines split by \n) */
export function sticky(x, y, str, { rot = 0.05, s = 1, color = null, p = 1 } = {}) {
  color = color || POP[Math.floor(rnd(str.length * 3.3 + str.charCodeAt(0)) * POP.length)];
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-150 + 8, -150 + 12, 300, 300);
  ctx.fillStyle = color; ctx.fillRect(-150, -150, 300, 300); ctx.fillStyle = 'rgba(0,0,0,0.06)'; ctx.fillRect(-150, -150, 300, 50);
  const ls = str.split('\n'); ls.forEach((l, i) => text(l, 0, (i - (ls.length - 1) / 2) * 62 + 15, { font: F.marker, size: 50, color: C.ink, align: 'center', p, maxW: 270 }));
  ctx.restore();
}
/** typed index card: title + lines */
export function card(x, y, w, h, title, rows = [], { rot = 0, seed = 9, p = 1, size = 38 } = {}) {
  sheet(x, y, w, h, { rot, seed, torn: '', color: C.white, lines: true });
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(171,111,181,0.7)'; ctx.fillRect(-w / 2, -h / 2 + 62, w, 3);
  text(title, -w / 2 + 34, -h / 2 + 34, { font: F.head, weight: '700', size: Math.max(36, Math.min(46, size * 0.72)), color: C.ink, p: clamp(p * 3) });
  const gap = Math.max(52, size * 1.22), y0 = -h / 2 + 62 + Math.max(46, size * 0.95);
  rows.forEach((r, i) => text(r, -w / 2 + 34, y0 + i * gap, { font: F.type, size, color: C.ink, p: clamp(p * rows.length - i) }));
  ctx.restore();
}
/** torn calendar page */
export function calendar(x, y, month, day, { rot = 0.04, s = 1, year = '' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  sheet(0, 0, 300, 340, { seed: day * 3, color: C.white, torn: 'b' });
  ctx.fillStyle = C.red; ctx.fillRect(-150, -170, 300, 90);
  text(month.toUpperCase(), 0, -122, { font: F.head, weight: '700', size: 50, color: C.white, align: 'center', spacing: 3 });
  text(String(day), 0, 40, { font: F.head, weight: '700', size: 170, color: C.ink, align: 'center' });
  if (year) text(year, 0, 140, { font: F.type, size: 30, color: C.inkSoft, align: 'center' });
  ctx.restore();
}

// ───────────── numbers & charts ─────────────
/** big counter in marker or Oswald; value eased from a to b over p */
export function counter(x, y, a, b, p, { size = 200, color = C.ink, font = F.head, align = 'center', suffix = '', prefix = '', hideAtZero = true } = {}) {
  if (hideAtZero && p <= 0) return;
  const v = Math.round(lerp(a, b, eo(clamp(p))));
  text(prefix + v.toLocaleString('en-IN') + suffix, x, y, { font, weight: '700', size, color, align });
}
/** the Lok Sabha as a hemicycle of seats. n seats shown; the first `base` in ink, the rest in red pen. */
export function hemicycle(cx, cy, R, n, { base = n, rows = 11, dot = 0, rIn = 0.38, show = 1 } = {}) {
  const total = Math.max(n, 1), radii = [];
  for (let r = 0; r < rows; r++) radii.push(lerp(R * rIn, R, r / (rows - 1)));
  const sum = radii.reduce((a, b) => a + b, 0), seats = [];
  let left = total; radii.forEach((rr, i) => { const k = i === rows - 1 ? left : Math.round(total * rr / sum); left -= k; for (let j = 0; j < k; j++) { const a = Math.PI + (k > 1 ? j / (k - 1) : 0.5) * Math.PI; seats.push([a, rr]); } });
  seats.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const d = dot || Math.max(2.5, 0.42 * Math.min(R * (1 - rIn) / (rows - 1), Math.PI * sum / total));
  const shown = Math.floor(seats.length * clamp(show));
  seats.slice(0, shown).forEach(([a, rr], i) => {
    const isNew = i % total >= 0 && rankOf(i, total, base);
    circle(cx + Math.cos(a) * rr + jit(i, 0.6), cy + Math.sin(a) * rr + jit(i + 7, 0.6), d, isNew ? C.pink : C.red);
  });
}
// spread the "new" seats evenly through the chamber (every state grows, so new seats are everywhere)
function rankOf(i, total, base) { if (base >= total) return false; const extra = total - base; return Math.floor((i + 1) * extra / total) !== Math.floor(i * extra / total); }

/** two-bar vote tally with the two-thirds line. yes/no/need are counts; scale = px per vote */
export function voteBars(x, y, yes, no, need, p = 1, { scale = 1.6, label = true, pass = null, w = 120 } = {}) {
  const bar = (bx, v, color, name) => {
    const hgt = v * scale * eo(clamp(p));
    ctx.fillStyle = color; ctx.fillRect(bx - w / 2 + jit(bx, 1), y - hgt, w, hgt);
    hand([[bx - w / 2, y - hgt], [bx + w / 2, y - hgt]], C.ink, 3, 1, bx, 1);
    text(String(Math.round(v * eo(clamp(p)))), bx, y - hgt - 44, { font: F.head, weight: '700', size: 64, color: C.ink, align: 'center' });
    text(name, bx, y + 40, { font: F.type, size: 34, color: C.ink, align: 'center' });
  };
  hand([[x - 260, y], [x + 260, y]], C.ink, 5, 1, 3);
  bar(x - 110, yes, C.red, 'YES'); bar(x + 110, no, C.pink, 'NO');
  if (need && p > 0.6) {
    const ny = y - need * scale; ctx.setLineDash([18, 12]); hand([[x - 300, ny], [x + 300, ny]], C.red, 5, seg(p, 0.6, 0.9), 9, 0.8); ctx.setLineDash([]);
    if (label) text(`2/3 NEEDED: ${need}`, x + 310, ny, { font: F.marker, size: 40, color: C.red, p: seg(p, 0.75, 1) });
  }
}
/** a row-grid of paper-cut people (generic, faceless). `mark` people (from the end) are drawn in red pen. */
export function crowd(x, y, cols, rows, { s = 1, mark = 0, p = 1, gap = 46 } = {}) {
  const n = cols * rows, shown = Math.floor(n * clamp(p));
  for (let i = 0; i < shown; i++) {
    const cx = x + (i % cols - (cols - 1) / 2) * gap * s, cy = y + (Math.floor(i / cols) - (rows - 1) / 2) * gap * 1.25 * s;
    person(cx, cy, 0.42 * s, i >= n - mark ? C.red : C.inkSoft, i);
  }
}
/** one faceless paper-cut person, origin at chest */
export function person(x, y, s = 1, color = C.ink, seed = 0, { tag = '' } = {}) {
  ctx.save(); ctx.translate(x + jit(seed, 0.8), y + jit(seed + 3, 0.8)); ctx.scale(s, s);
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(0, -62, 26, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-38, 40); ctx.quadraticCurveTo(-40, -30, 0, -30); ctx.quadraticCurveTo(40, -30, 38, 40); ctx.closePath(); ctx.fill();
  if (tag) { ctx.fillStyle = C.white; ctx.fillRect(-46, 0, 92, 30); text(tag, 0, 15, { font: F.type, size: 20, color: C.ink, align: 'center', maxW: 84 }); }
  ctx.restore();
}
/** grid of boxes (states) with ticks on the first `ticked` */
export function stateGrid(x, y, n, ticked, p = 1, { cols = 7, size = 92 } = {}) {
  for (let i = 0; i < n; i++) {
    const cx = x + (i % cols - (cols - 1) / 2) * (size + 22), cy = y + (Math.floor(i / cols) - (Math.ceil(n / cols) - 1) / 2) * (size + 22);
    hand([[cx - size / 2, cy - size / 2], [cx + size / 2, cy - size / 2], [cx + size / 2, cy + size / 2], [cx - size / 2, cy + size / 2], [cx - size / 2, cy - size / 2]], C.ink, 4, 1, i * 5, 1.2);
    const tp = clamp(p * ticked - i); if (i < ticked && tp > 0) tick(cx, cy, 0.9, tp);
  }
}
/** a signature squiggle along a line */
export function signature(x, y, w, p = 1) {
  hand([[x - w / 2 - 20, y + 40], [x + w / 2 + 20, y + 40]], C.ink, 3, 1, 801, 0.5);
  const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60; pts.push([x - w / 2 + t * w, y + Math.sin(t * 26) * 26 * (1 - t * 0.5) - Math.sin(t * 7) * 18]); }
  hand(pts, C.ink, 5, p, 803, 0.6);
}
/** pie of n equal-ish slices scaled by s, with an ice-blue? no: a "FROZEN" stamp is drawn separately */
export function pie(x, y, r, shares, { s = 1, hiIdx = -1 } = {}) {
  let a = -Math.PI / 2; const tot = shares.reduce((p, q) => p + q, 0);
  shares.forEach((v, i) => {
    const b = a + v / tot * TAU; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * s, a, b); ctx.closePath();
    ctx.fillStyle = i === hiIdx ? C.red : [C.red, C.pink, C.yellow, C.cyan, '#C9A2F2', C.coral][i % 6]; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.stroke(); a = b;
  });
}
/** a capacity bar: value v against a cap line, both in seats; px per seat */
export function capBar(x, y, v, cap, { px = 1.3, w = 150, label = '', capLabel = '', over = C.pink } = {}) {
  const h = v * px, ch = cap * px;
  ctx.fillStyle = C.red; ctx.fillRect(x - w / 2, y - Math.min(h, ch), w, Math.min(h, ch));
  if (h > ch) { ctx.fillStyle = over; ctx.fillRect(x - w / 2, y - h, w, h - ch); }
  hand([[x - w, y - ch], [x + w, y - ch]], C.ink, 6, 1, x, 0.8);
  if (capLabel) text(capLabel, x + w + 16, y - ch, { font: F.marker, size: 38, color: C.ink });
  if (label) text(label, x, y + 44, { font: F.type, size: 34, color: C.ink, align: 'center' });
  hand([[x - w * 1.2, y], [x + w * 1.2, y]], C.ink, 5, 1, x + 9, 0.8);
}

// ───────────── doodles (red/black marker, for the jokes) ─────────────
export function snail(x, y, s = 1, p = 1) {
  const pts = []; for (let i = 0; i <= 50; i++) { const a = i / 50 * TAU * 2.2, r = 70 * (1 - i / 62); pts.push([x + Math.cos(a) * r * s, y - 40 * s + Math.sin(a) * r * s]); }
  hand(pts.reverse(), C.ink, 6, p, 901, 1);
  hand([[x - 120 * s, y + 30 * s], [x + 110 * s, y + 30 * s], [x + 150 * s, y - 10 * s], [x + 150 * s, y - 70 * s]], C.ink, 6, p, 903, 1);
  hand([[x + 150 * s, y - 70 * s], [x + 140 * s, y - 110 * s]], C.ink, 4, p, 905, 1); hand([[x + 155 * s, y - 70 * s], [x + 180 * s, y - 105 * s]], C.ink, 4, p, 906, 1);
}
export function phone(x, y, s = 1, msg = 'one abstention', seen = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = C.black; ctx.beginPath(); ctx.roundRect(-150, -280, 300, 560, 36); ctx.fill();
  ctx.fillStyle = C.white; ctx.fillRect(-130, -240, 260, 470);
  ctx.fillStyle = C.paperShade; ctx.beginPath(); ctx.roundRect(-110, -170, 210, 80, 18); ctx.fill();
  text('vote now?', -95, -130, { font: F.type, size: 28, color: C.ink });
  ctx.fillStyle = C.hi; ctx.beginPath(); ctx.roundRect(-110, -60, 220, 80, 18); ctx.fill();
  text(msg, 0, -20, { font: F.type, size: 24, color: C.ink, align: 'center', maxW: 200 });
  if (seen > 0) text('Seen ✓✓', 110, 50, { font: F.type, size: 26, color: C.grey, align: 'right', p: seen });
  ctx.restore();
}
/** hand-drawn clock face with hands moving by p (for long debates) */
export function clock(x, y, r, p = 0) {
  const pts = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } hand(pts, C.ink, 6, 1, 1001, 1.5);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; hand([[x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85], [x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95]], C.ink, 4, 1, 1010 + i, 0.5); }
  const am = -Math.PI / 2 + p * TAU * 16, ah = -Math.PI / 2 + p * TAU * 16 / 12;
  hand([[x, y], [x + Math.cos(am) * r * 0.8, y + Math.sin(am) * r * 0.8]], C.ink, 5, 1, 1030, 0.5);
  hand([[x, y], [x + Math.cos(ah) * r * 0.5, y + Math.sin(ah) * r * 0.5]], C.red, 8, 1, 1031, 0.5);
}

// ───────────── chapter card + source chip ─────────────
export function chapter(num, title, lt) {
  fillAll(C.black); { const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#3B0F6B'); g.addColorStop(0.6, '#160A22'); g.addColorStop(1, '#5A0F3F'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800); }
  text(`CHAPTER ${num}`, W / 2, H / 2 - 90, { font: F.type, size: 44, color: C.yellow, align: 'center', p: seg(lt, 0.1, 0.6), spacing: 8 });
  text(title.toUpperCase(), W / 2, H / 2 + 20, { font: F.head, weight: '700', size: 130, color: C.white, align: 'center', p: seg(lt, 0.5, 1.3), spacing: 2 });
  const tw = measure(title.toUpperCase(), F.head, 130, '700');
  underline(W / 2 - tw / 2, W / 2 + tw / 2, H / 2 + 105, seg(lt, 1.2, 1.7), C.pink, 9);
  if (IMG.logo) { ctx.save(); ctx.globalAlpha = seg(lt, 0, 0.4); ctx.drawImage(IMG.logo, W / 2 - 50, 150, 100, 100); ctx.restore(); }
}
/** small typed source line, top-left, so viewers can see where a number comes from */
export function source(str, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; const w = measure('SOURCE: ' + str, F.type, 24) + 40;
  ctx.fillStyle = 'rgba(13,12,11,0.82)'; ctx.fillRect(40, 36, w, 46);
  text('SOURCE: ' + str, 60, 60, { font: F.type, size: 24, color: C.white }); ctx.restore();
}

// ───────────── channel intro (brand: Next Week, black + purple) ─────────────
/** the opening title card: logo stamps in, purple marker ring, episode title typed underneath. ~4 s. */
export function intro(lt, title, { channel = 'NEXT WEEK', kicker = '' } = {}) {
  fillAll(C.black);
  // faint purple paper texture strips
  for (let i = 0; i < 14; i++) { ctx.fillStyle = i % 2 ? 'rgba(171,111,181,0.035)' : 'rgba(0,0,0,0.25)'; ctx.fillRect(-400, -400 + i * 140 + rnd(i) * 40, W + 800, 30 + rnd(i + 2) * 60); }
  const cx = W / 2, cy = 400, r = 230;
  { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 900); g.addColorStop(0, 'rgba(142,63,214,0.75)'); g.addColorStop(0.45, 'rgba(255,62,165,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = seg(lt, 0.1, 0.6); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800); ctx.globalAlpha = 1; }
  const p = seg(lt, 0.15, 0.55), s = lerp(1.9, 1, eob(p));
  if (lt > 0.15 && IMG.logo) {
    ctx.save(); ctx.globalAlpha = clamp(p * 4); ctx.translate(cx, cy); ctx.rotate(lerp(-0.35, 0, eo(p)) + jit(3, 0.004)); ctx.scale(s, s);
    ctx.drawImage(IMG.logo, -r, -r, r * 2, r * 2); ctx.restore();
  }
  // purple marker ring drawn around the logo, then an ink-splash pulse on impact
  circleMark(cx, cy, r + 34, r + 30, seg(lt, 0.55, 1.15), C.yellow, 9, 77);
  if (lt > 0.5 && lt < 0.95) { const q = seg(lt, 0.5, 0.95); ctx.save(); ctx.globalAlpha = (1 - q) * 0.6; ctx.strokeStyle = C.brand; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, r + lerp(10, 160, eo(q)), 0, TAU); ctx.stroke(); ctx.restore(); }
  if (kicker) text(kicker.toUpperCase(), cx, 700, { font: F.type, size: 34, color: C.brand, align: 'center', spacing: 8, p: seg(lt, 1.0, 1.5) });
  text(title, cx, 790, { font: F.head, weight: '700', size: 76, color: C.white, align: 'center', p: seg(lt, 1.3, 2.6), maxW: 1700 });
  const tw = Math.min(1700, measure(title, F.head, 76, '700'));
  underline(cx - tw / 2, cx + tw / 2, 850, seg(lt, 2.6, 3.0), C.pink, 8, 79);
}

/** small channel bug, top-right (main.js draws it on every shot except the intro and chapter cards) */
export function bug(a = 0.85) { if (!IMG.logo || a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.drawImage(IMG.logo, W - 128, 34, 88, 88); ctx.restore(); }

// ───────────── added for 2026-12-07 "One Vote Split India's Opposition" ─────────────
/** a round meeting table seen from above-ish, with faceless people around it. seats: [{tag, color, out}] ; out 0..1 slides a chair away */
export function roundTable(cx, cy, rx, ry, seats, { p = 1, label = '' } = {}) {
  const n = seats.length;
  seats.forEach((s, i) => {
    const a = -Math.PI / 2 + (i / n) * TAU, o = eo(clamp(s.out || 0)), k = 1.32 + o * 0.9;
    if (Math.sin(a) < 0) seatAt(cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k, s, i, p, o, true);
  });
  ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(cx + 10, cy + 16, rx, ry, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = C.kraft; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.fill(); ctx.restore();
  const pts = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } hand(pts, C.ink, 5, 1, 4401, 1.2);
  if (label) text(label, cx, cy, { font: F.head, weight: '700', size: 56, color: C.white, align: 'center', spacing: 3 });
  seats.forEach((s, i) => {
    const a = -Math.PI / 2 + (i / n) * TAU, o = eo(clamp(s.out || 0)), k = 1.32 + o * 0.9;
    if (Math.sin(a) >= 0) seatAt(cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k, s, i, p, o);
  });
}
function seatAt(x, y, s, i, p, o, top = false) {
  if (clamp(p * 8 - i * 0.6) <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(p * 8 - i * 0.6) * (1 - o * 0.35);
  person(x, y, 1.45, s.color || C.inkSoft, i * 13);
  if (s.tag) { const ty = top ? y - 190 : y + 62, w = measure(s.tag, F.head, 40, '700') + 28; ctx.fillStyle = C.white; ctx.fillRect(x - w / 2, ty, w, 54); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x - w / 2, ty, w, 54);
    text(s.tag, x, ty + 28, { font: F.head, weight: '700', size: 40, color: C.ink, align: 'center' }); }
  ctx.restore();
}
/** a big hand-drawn key */
export function bigKey(x, y, s = 1, p = 1, color = C.yellow) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = clamp(p * 3);
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(-160, 0, 90, 0, TAU); ctx.fill(); ctx.fillRect(-90, -26, 330, 52); ctx.fillRect(170, 0, 30, 80); ctx.fillRect(110, 0, 30, 60);
  ctx.fillStyle = C.desk; ctx.beginPath(); ctx.arc(-160, 0, 38, 0, TAU); ctx.fill(); ctx.restore();
  const pts = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * TAU; pts.push([x + (-160 + Math.cos(a) * 90) * s, y + Math.sin(a) * 90 * s]); } hand(pts, C.ink, 5, p, 4501, 1.2);
}
/** voting console with three buttons; lit = 'AYE' | 'NO' | 'ABSTAIN' | '' ; press 0..1 animates a finger-dot on `press` button */
export function voteConsole(x, y, s = 1, { lit = '', litP = 1, title = 'DIVISION' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-330 + 12, -220 + 16, 660, 440);
  ctx.fillStyle = '#2A1240'; ctx.beginPath(); ctx.roundRect(-330, -220, 660, 440, 30); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.stroke();
  text(title, 0, -170, { font: F.head, weight: '700', size: 40, color: C.brandLight, align: 'center', spacing: 6 });
  [['AYE', -200, C.red], ['NO', 0, C.pink], ['ABSTAIN', 200, C.cyan]].forEach(([lab, bx, col]) => {
    const on = lab === lit ? litP : 0;
    if (on > 0) { const g = ctx.createRadialGradient(bx, 10, 0, bx, 10, 150); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = on * 0.8; ctx.fillStyle = g; ctx.fillRect(bx - 150, -140, 300, 300); ctx.globalAlpha = 1; }
    ctx.fillStyle = on > 0.5 ? col : '#4A2A66'; ctx.beginPath(); ctx.arc(bx, 10, 78, 0, TAU); ctx.fill(); ctx.strokeStyle = on > 0.5 ? C.white : col; ctx.lineWidth = 8; ctx.stroke();
    text(lab, bx, 150, { font: F.head, weight: '700', size: lab.length > 4 ? 38 : 48, color: C.white, align: 'center', spacing: 3 });
  });
  ctx.restore();
}
/** a social-media style post card (no logos): handle line + big text */
export function post(x, y, w, handle, body, { p = 1, rot = 0, size = 52, date = '' } = {}) {
  const lines = body.split('\n'), h = 150 + lines.length * size * 1.25 + (date ? 40 : 0);
  sheet(x, y, w, h, { rot, seed: 61, torn: '', color: C.white });
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(-w / 2 + 70, -h / 2 + 70, 34, 0, TAU); ctx.fill();
  text(handle, -w / 2 + 125, -h / 2 + 70, { font: F.head, weight: '700', size: 40, color: C.ink });
  lines.forEach((l, i) => text(l, -w / 2 + 50, -h / 2 + 160 + i * size * 1.25, { font: F.type, size, color: C.ink, p: clamp(p * lines.length - i) }));
  if (date) text(date, -w / 2 + 50, h / 2 - 34, { font: F.type, size: 26, color: C.grey });
  ctx.restore();
}
/** bingo card 3x3; cells = labels; mark = index to circle at markP */
export function bingo(x, y, cells, { mark = -1, markP = 0, size = 230, title = 'BINGO' } = {}) {
  const w = size * 3 + 60, h = size * 3 + 150;
  sheet(x, y, w, h, { seed: 71, torn: '', color: C.white });
  text(title, x, y - h / 2 + 60, { font: F.head, weight: '700', size: 64, color: C.red, align: 'center', spacing: 10 });
  cells.forEach((c, i) => {
    const cx = x + ((i % 3) - 1) * size, cy = y - h / 2 + 130 + Math.floor(i / 3) * size + size / 2;
    ctx.fillStyle = [C.yellow, C.cyan, '#C9A2F2', C.pink, C.coral][i % 5]; ctx.globalAlpha = 0.45; ctx.fillRect(cx - size / 2 + 6, cy - size / 2 + 6, size - 12, size - 12); ctx.globalAlpha = 1;
    const ls = c.split('\n'); ls.forEach((l, k) => text(l, cx, cy + (k - (ls.length - 1) / 2) * 36, { font: F.type, size: 30, color: C.ink, align: 'center', maxW: size - 24 }));
    if (i === mark) circleMark(cx, cy, size * 0.46, size * 0.44, markP, C.red, 9, 4701);
  });
}
/** STOP sign (octagon), with an optional crack */
export function stopSign(x, y, r, label = 'STOP', { crack = 0, sub = '' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 8);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); for (let i = 0; i < 8; i++) ctx.lineTo(12 + Math.cos(i * TAU / 8) * r, 16 + Math.sin(i * TAU / 8) * r); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.pink; ctx.beginPath(); for (let i = 0; i < 8; i++) ctx.lineTo(Math.cos(i * TAU / 8) * r, Math.sin(i * TAU / 8) * r); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = C.white; ctx.lineWidth = r * 0.06; ctx.beginPath(); for (let i = 0; i < 8; i++) ctx.lineTo(Math.cos(i * TAU / 8) * r * 0.9, Math.sin(i * TAU / 8) * r * 0.9); ctx.closePath(); ctx.stroke();
  ctx.restore();
  text(label, x, y + (sub ? -r * 0.1 : 0), { font: F.head, weight: '700', size: r * 0.5, color: C.white, align: 'center', spacing: 4 });
  if (sub) text(sub, x, y + r * 0.35, { font: F.type, size: r * 0.14, color: C.white, align: 'center' });
  if (crack > 0) hand([[x - r * 0.2, y - r * 1.0], [x + r * 0.05, y - r * 0.45], [x - r * 0.15, y - r * 0.1], [x + r * 0.2, y + r * 0.35], [x - r * 0.05, y + r * 1.0]], C.ink, 9, crack, 4801, 2);
}
/** grid of seat dots; first `on` dots in onColor */
export function dotGrid(x, y, n, { cols = 10, r = 18, gap = 48, color = C.faint, on = 0, onColor = C.red, p = 1 } = {}) {
  const rows = Math.ceil(n / cols), shown = Math.floor(n * clamp(p));
  for (let i = 0; i < shown; i++) { const cx = x + (i % cols - (cols - 1) / 2) * gap, cy = y + (Math.floor(i / cols) - (rows - 1) / 2) * gap; circle(cx, cy, r, i < on ? onColor : color); }
}
/** a sticking plaster */
export function bandage(x, y, rot = 0.4, p = 1, w = 300) {
  if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(lerp(1.4, 1, eob(clamp(p))), lerp(1.4, 1, eob(clamp(p)))); ctx.globalAlpha = clamp(p * 4);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -45 + 8, w, 90, 45); ctx.fill();
  ctx.fillStyle = '#FFC9A8'; ctx.beginPath(); ctx.roundRect(-w / 2, -45, w, 90, 45); ctx.fill();
  ctx.fillStyle = '#F2A98A'; ctx.fillRect(-w * 0.16, -45, w * 0.32, 90);
  for (let i = 0; i < 10; i++) circle(-w * 0.4 + (i % 5) * 18 + (i > 4 ? w * 0.64 : 0), -14 + (i % 2) * 24, 3, '#E08C70');
  ctx.restore();
}
/** a big empty chair (the leader's seat) with a label */
export function bigChair(x, y, s = 1, label = '', color = C.red) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-150 + 12, -320 + 16, 300, 640);
  ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(-140, -320, 280, 330, 40); ctx.fill();
  ctx.fillStyle = C.redDark; ctx.fillRect(-170, 10, 340, 70);
  ctx.fillStyle = C.ink; ctx.fillRect(-150, 80, 26, 240); ctx.fillRect(124, 80, 26, 240);
  ctx.restore();
  if (label) text(label, x, y - 170 * s, { font: F.head, weight: '700', size: 56 * s, color: C.white, align: 'center', spacing: 4 });
}
/** a banner (bunting strip) that tears into two halves by tear 0..1 */
export function banner(x, y, w, h, label, { tear = 0, color = C.yellow } = {}) {
  const half = (side) => {
    const o = eo(clamp(tear)) * 160 * side, r = eo(clamp(tear)) * 0.12 * side;
    ctx.save(); ctx.translate(x + o, y + eo(clamp(tear)) * 40); ctx.rotate(r);
    ctx.beginPath(); ctx.rect(side < 0 ? -w / 2 : 0, -h / 2 - 20, w / 2, h + 40); ctx.clip();
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-w / 2 + 12, -h / 2 + 16, w, h);
    ctx.fillStyle = color; ctx.fillRect(-w / 2, -h / 2, w, h);
    text(label, 0, 4, { font: F.head, weight: '700', size: h * 0.62, color: C.ink, align: 'center', spacing: 6 });
    ctx.restore();
  };
  half(-1); half(1);
  if (tear > 0) hand([[x, y - h / 2 - 10], [x + 14, y - h / 4], [x - 12, y], [x + 10, y + h / 4], [x - 4, y + h / 2 + 10]], C.ink, 5, clamp(tear * 3), 4901, 2);
}

// ───────────── added for 2026-12-09 "India's Parliament Just Got Bigger. Its Winter Session Didn't." ─────────────
/** a month wall-calendar grid (Mon-first). days: {n: {fill, x: crossP, label}}; first = weekday index (0=Mon) of day 1; cell = px */
export function monthGrid(x, y, month, ndays, first, { cell = 110, days = {}, p = 1, rot = 0, title = '' } = {}) {
  const cols = 7, rows = Math.ceil((first + ndays) / 7), w = cols * cell, h = rows * cell + 150;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  sheet(0, 0, w + 60, h + 40, { seed: 41, color: C.white, torn: 'b' });
  ctx.fillStyle = C.red; ctx.fillRect(-w / 2 - 30, -h / 2 - 20, w + 60, 96);
  text((title || month).toUpperCase(), 0, -h / 2 + 28, { font: F.head, weight: '700', size: 58, color: C.white, align: 'center', spacing: 6 });
  const x0 = -w / 2, y0 = -h / 2 + 120;
  ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].forEach((d, i) => text(d, x0 + (i + 0.5) * cell, y0, { font: F.type, size: 26, color: i > 4 ? C.pink : C.inkSoft, align: 'center' }));
  for (let n = 1; n <= ndays; n++) {
    const k = first + n - 1, cx = x0 + (k % 7 + 0.5) * cell, cy = y0 + 30 + (Math.floor(k / 7) + 0.5) * cell, o = days[n] || {};
    const q = clamp(p * ndays - (n - 1) * 0.35);
    if (o.fill && (o.fp ?? 1) > 0) { ctx.save(); ctx.globalAlpha = clamp(o.fp ?? 1); ctx.fillStyle = o.fill; ctx.fillRect(cx - cell / 2 + 5, cy - cell / 2 + 5, cell - 10, cell - 10); ctx.restore(); }
    hand([[cx - cell / 2, cy - cell / 2], [cx + cell / 2, cy - cell / 2]], C.faint, 2, 1, n * 3, 0.5);
    text(String(n), cx, cy, { font: F.head, weight: '700', size: cell * 0.42, color: o.color || C.ink, align: 'center', p: q > 0 ? 1 : 0 });
    if (o.label) text(o.label, cx, cy + cell * 0.34, { font: F.type, size: Math.max(16, cell * 0.16), color: C.ink, align: 'center', p: o.lp ?? 1 });
    if ((o.x || 0) > 0) cross(cx, cy, cell / 95, o.x, C.pink, 9);
    if ((o.ring || 0) > 0) circleMark(cx, cy, cell * 0.48, cell * 0.44, o.ring, C.yellow, 7, n * 7);
  }
  ctx.restore();
}
/** a red hardback book standing up (e.g. THE CONSTITUTION), open p 0..1 reveals a page with `page` text */
export function book(x, y, s, title, { page = '', open = 0, color = C.red } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-250 + 14, -330 + 18, 500, 660);
  const o = eio(clamp(open));
  if (o > 0) { sheet(lerp(0, 260, o) , 0, 480, 620, { seed: 88, color: '#FFF6D6', torn: '', shadow: false }); if (page) page.split('\n').forEach((l, i, a) => text(l, lerp(0, 260, o), (i - (a.length - 1) / 2) * 70, { font: F.head, weight: '700', size: 58, color: C.ink, align: 'center', p: seg(o, 0.6, 1) })); }
  ctx.save(); ctx.transform(lerp(1, 0.12, o), 0, 0, 1, lerp(0, -240, o), 0);
  ctx.fillStyle = color; ctx.fillRect(-250, -330, 500, 660); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(-250, -330, 40, 660);
  hand([[-190, -240], [210, -240]], C.yellow, 6, 1, 71, 0.6); hand([[-190, 240], [210, 240]], C.yellow, 6, 1, 72, 0.6);
  title.split('\n').forEach((l, i, a) => text(l, 10, (i - (a.length - 1) / 2) * 76, { font: F.head, weight: '700', size: 66, color: C.yellow, align: 'center', spacing: 3 }));
  ctx.restore(); ctx.restore();
}
/** a half-dial gauge 0..100 with needle at v (percent), label under it */
export function gauge(x, y, r, v, { label = '', color = C.pink, size = 120, labelColor = C.ink } = {}) {
  const seg3 = [[0, 0.33, C.coral], [0.33, 0.66, C.yellow], [0.66, 1, C.cyan]];
  seg3.forEach(([a, b, c]) => { ctx.beginPath(); ctx.arc(x, y, r, Math.PI + a * Math.PI, Math.PI + b * Math.PI); ctx.arc(x, y, r * 0.7, Math.PI + b * Math.PI, Math.PI + a * Math.PI, true); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.stroke(); });
  const a = Math.PI + clamp(v / 100) * Math.PI;
  hand([[x, y], [x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92]], C.ink, 12, 1, 1201, 0.6); circle(x, y, 22, C.ink);
  text(Math.round(v) + '%', x, y + size * 0.62, { font: F.head, weight: '700', size, color, align: 'center' });
  if (label) text(label, x, y + size * 1.3, { font: F.type, size: 38, color: labelColor, align: 'center' });
}
/** a simple doodled building (no symbols of any faith): kind = 'school' | 'hospital' | 'charity' | 'hall' */
export function building(x, y, s = 1, { label = '', color = C.cyan, kind = 'hall', p = 1, labelColor = C.ink } = {}) {
  if (p <= 0) return; const k = lerp(0.6, 1, eob(clamp(p)));
  ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.globalAlpha = clamp(p * 3);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-110 + 10, -120 + 14, 220, 240);
  ctx.fillStyle = color; ctx.fillRect(-110, -120, 220, 240);
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(-135, -118); ctx.lineTo(0, -200); ctx.lineTo(135, -118); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.white; for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) ctx.fillRect(-80 + c * 60, -90 + r * 70, 40, 44);
  ctx.fillStyle = C.ink; ctx.fillRect(-25, 50, 50, 70);
  if (kind === 'school') { ctx.fillRect(100, -260, 6, 140); ctx.fillStyle = C.yellow; ctx.fillRect(106, -260, 60, 38); }
  if (kind === 'hospital') { ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(0, -150, 30, 0, TAU); ctx.fill(); ctx.fillStyle = C.cyan; ctx.fillRect(-7, -170, 14, 40); ctx.fillRect(-20, -157, 40, 14); }
  if (kind === 'charity') { ctx.fillStyle = C.pink; ctx.beginPath(); ctx.moveTo(0, -128); ctx.bezierCurveTo(-40, -150, -30, -185, 0, -165); ctx.bezierCurveTo(30, -185, 40, -150, 0, -128); ctx.fill(); }
  ctx.restore();
  if (label) text(label, x, y + 150 * s, { font: F.head, weight: '700', size: 40 * s, color: labelColor, align: 'center', p: clamp(p * 2) });
}

// ───────────── added 11 Dec 2026 "India and Bangladesh's 30-Year River Deal Runs Out" ─────────────
/** a flowing water ribbon along a polyline: bright cyan body + moving white flow dashes. w = width px, p = draw progress */
export function river(pts, w = 60, { p = 1, color = C.cyan, flow = 1, seed = 7001, t = NOW.t } = {}) {
  if (p <= 0 || w <= 0.5) return;
  const out = []; for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 30)); for (let k = 0; k < n; k++) out.push([lerp(x0, x1, k / n), lerp(y0, y1, k / n)]); }
  out.push(pts[pts.length - 1]);
  const Ls = [0]; for (let i = 1; i < out.length; i++) Ls.push(Ls[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
  const tot = Ls[Ls.length - 1], stop = tot * clamp(p);
  const path = () => { ctx.beginPath(); let first = true; for (let i = 0; i < out.length; i++) { if (Ls[i] > stop) break; const [x, y] = out[i]; first ? ctx.moveTo(x, y) : ctx.lineTo(x, y); first = false; } };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  path(); ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = w + 14; ctx.translate(6, 8); ctx.stroke(); ctx.translate(-6, -8);
  path(); ctx.strokeStyle = '#0E7490'; ctx.lineWidth = w + 10; ctx.stroke();
  path(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.stroke();
  if (flow > 0 && w > 10) { path(); ctx.setLineDash([w * 0.9, w * 1.6]); ctx.lineDashOffset = -t * 160 * flow; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = Math.max(3, w * 0.16); ctx.stroke(); ctx.setLineDash([]); }
  ctx.restore();
}
/** a barrage across a river: concrete deck with gates; gate opening 0..1 shown by gate lift */
export function barrage(x, y, s = 1, { rot = 0, label = '', gates = 7, open = 0.5, p = 1 } = {}) {
  if (p <= 0) return; const k = lerp(0.6, 1, eob(clamp(p)));
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k); ctx.globalAlpha = clamp(p * 3);
  const w = 120, h = 40 * gates + 30;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-w / 2 + 8, -h / 2 + 10, w, h);
  ctx.fillStyle = '#E9E2F2'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.strokeRect(-w / 2, -h / 2, w, h);
  for (let i = 0; i < gates; i++) { const gy = -h / 2 + 15 + i * 40; ctx.fillStyle = C.ink; ctx.fillRect(-w / 2 + 14, gy + 4, w - 28, 30 * (1 - clamp(open) * 0.75)); ctx.fillStyle = C.yellow; ctx.fillRect(-w / 2 + 14, gy + 4, 10, 30); }
  ctx.restore();
  if (label) text(label, x, y + (h / 2 + 40) * s, { font: F.head, weight: '700', size: 40 * s, color: C.ink, align: 'center', p: clamp(p * 2) });
}
/** a letter envelope; open 0..1 lifts the flap; label typed on the front */
export function envelope(x, y, s = 1, { rot = 0, label = '', open = 0, color = C.white, p = 1, stampTxt = '' } = {}) {
  if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha = clamp(p * 3);
  const w = 420, h = 260;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-w / 2 + 10, -h / 2 + 14, w, h);
  ctx.fillStyle = color; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(-w / 2, -h / 2, w, h);
  const fy = lerp(20, -h * 0.95, eo(clamp(open)));
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(0, fy); ctx.lineTo(w / 2, -h / 2); ctx.fillStyle = C.paperShade; ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.pink; ctx.fillRect(w / 2 - 90, -h / 2 + 20, 64, 76);
  if (stampTxt) text(stampTxt, w / 2 - 58, -h / 2 + 58, { font: F.head, weight: '700', size: 34, color: C.white, align: 'center' });
  if (label) text(label, 0, 60, { font: F.type, size: 36, color: C.ink, align: 'center', maxW: w - 60 });
  ctx.restore();
}
/** a bucket, fill 0..1 of water, tilt pours */
export function bucket(x, y, s = 1, { fill = 0.7, tilt = 0, label = '' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.moveTo(-110 + 10, -120 + 12); ctx.lineTo(110 + 10, -120 + 12); ctx.lineTo(80 + 10, 120 + 12); ctx.lineTo(-80 + 10, 120 + 12); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.moveTo(-110, -120); ctx.lineTo(110, -120); ctx.lineTo(80, 120); ctx.lineTo(-80, 120); ctx.closePath(); ctx.fillStyle = C.yellow; ctx.fill(); ctx.clip();
  const wy = 120 - 240 * clamp(fill); ctx.fillStyle = C.cyan; ctx.fillRect(-120, wy, 240, 260); ctx.restore();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-110, -120); ctx.lineTo(110, -120); ctx.lineTo(80, 120); ctx.lineTo(-80, 120); ctx.closePath(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -120, 120, Math.PI, TAU); ctx.lineWidth = 5; ctx.stroke();
  if (label) text(label, 0, 30, { font: F.head, weight: '700', size: 46, color: C.ink, align: 'center' });
  ctx.restore();
}
/** a vertical glass tube of flow split in two: a (bottom, colA) and b (top, colB) in flow units; scale px/unit */
export function flowTube(x, y, a, b, { scale = 0.008, w = 220, max = 90000, colA = C.red, colB = C.cyan, labA = '', labB = '' } = {}) {
  const H0 = max * scale;
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(x - w / 2 + 10, y - H0 + 12, w, H0);
  ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillRect(x - w / 2, y - H0, w, H0);
  const ha = a * scale, hb = b * scale;
  ctx.fillStyle = colA; ctx.fillRect(x - w / 2, y - ha, w, ha);
  ctx.fillStyle = colB; ctx.fillRect(x - w / 2, y - ha - hb, w, hb);
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x - w / 2 + 14, y - H0, 16, H0);
  hand([[x - w / 2, y - H0], [x - w / 2, y], [x + w / 2, y], [x + w / 2, y - H0]], C.ink, 6, 1, 7101, 0.8);
  if (ha > 60 && labA) text(labA, x, y - ha / 2, { font: F.head, weight: '700', size: 40, color: C.white, align: 'center', maxW: w - 20 });
  if (hb > 60 && labB) text(labB, x, y - ha - hb / 2, { font: F.head, weight: '700', size: 40, color: C.ink, align: 'center', maxW: w - 20 });
}
/** a tap/valve icon with water stream (on 0..1) */
export function tap(x, y, s = 1, { on = 1, label = '', color = C.red } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (on > 0) { ctx.fillStyle = C.cyan; ctx.globalAlpha = clamp(on); const sw = 70 * on; ctx.fillRect(58 - sw / 2, 40, sw, 230); ctx.beginPath(); ctx.ellipse(58, 275, 60 + 90 * on, 26, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.fillStyle = color; ctx.fillRect(-120, -30, 200, 60); ctx.fillRect(30, -30, 56, 80);
  ctx.fillStyle = C.ink; ctx.fillRect(-20, -90, 30, 60); ctx.save(); ctx.translate(-5, -95); ctx.rotate(on * 1.2); ctx.fillRect(-70, -12, 140, 24); ctx.restore();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(-120, -30, 200, 60);
  ctx.restore();
  if (label) text(label, x - 20 * s, y + 340 * s, { font: F.head, weight: '700', size: 48 * s, color: C.ink, align: 'center' });
}
/** salt crystals (little white cubes) drifting; n crystals in a box, spread by p */
export function salt(x, y, w, h, n, p = 1, seed = 7301) {
  for (let i = 0; i < Math.floor(n * clamp(p)); i++) { const cx = x + rnd(seed + i) * w, cy = y + rnd(seed + i * 3) * h; ctx.save(); ctx.translate(cx + jit(seed + i, 1.5), cy); ctx.rotate(rnd(i) * 1.5); ctx.fillStyle = C.white; ctx.fillRect(-9, -9, 18, 18); ctx.strokeStyle = C.inkSoft; ctx.lineWidth = 2; ctx.strokeRect(-9, -9, 18, 18); ctx.restore(); }
}
/** a doodled tree (mangrove-ish) */
export function tree(x, y, s = 1, color = '#C9A2F2') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; [[-30, 60], [0, 70], [30, 60]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(dx, dy * 0.4, dx * 1.4, dy); ctx.stroke(); });
  ctx.fillStyle = C.kraftDark; ctx.fillRect(-8, -80, 16, 80);
  ctx.fillStyle = color; [[-40, -100, 50], [30, -110, 55], [0, -140, 60]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU); ctx.fill(); });
  ctx.restore();
}
