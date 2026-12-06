// Raw Desk engine: canvas, palette, math, and the hand-made primitives every kit component uses.
// The look: a dark desk, newsprint paper, black ink, red pen, yellow highlighter. Lines "boil" (redrawn with a tiny
// wobble 8 times a second) so everything feels drawn by hand and shot on a rostrum camera.
export const W = 1920, H = 1080, FPS = 30;
export let ctx = null;
export function setCtx(c) { ctx = c; }

// Film time of the frame being drawn (main.js sets it). Used for the 8 fps "boil".
export const NOW = { t: 0 };
export const boil = () => Math.floor(NOW.t * 8);

// Palette: the Next Week brand (logo black + purple) used consciously everywhere. Still no party colours (no saffron, green, blue).
export const C = {
  // Next Week brand palette, used on purpose almost everywhere: logo black + logo purple, with lavender paper.
  desk: '#0C0B0D', deskHi: '#1A1520', paper: '#EFEBF1', paperShade: '#DED5E3', paperEdge: '#C9BDD0', news: '#E7E0EC',
  ink: '#141216', inkSoft: '#3A3340', grey: '#8E8496', faint: '#BDB3C4',
  red: '#9A5AA8', redDark: '#7E4D88',            // "red pen" is now the brand-purple pen (kept the name so shots read the same)
  hi: '#D9B8E0', tape: 'rgba(211,166,220,0.55)', kraft: '#4A2F55', kraftDark: '#33203B', white: '#FAF7FB', black: '#0B0A0C',
  brand: '#AB6FB5', brandDark: '#7E4D88', brandLight: '#D3A6DC',
};
export const F = { type: 'Elite', marker: 'Marker', head: 'Oswald', cap: 'Inter' };

// ---------- math ----------
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => clamp((t - a) / ((b - a) || 1e-6));
export const eo = (t) => 1 - Math.pow(1 - t, 3);
export const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const eob = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
export const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const TAU = Math.PI * 2;
/** hand wobble: a small offset that changes 8x a second (seeded so each line wobbles on its own) */
export const jit = (seed, amp = 2) => (rnd(seed * 7.13 + boil() * 13.7) - 0.5) * 2 * amp;

// ---------- primitives ----------
export function fillAll(color) { ctx.fillStyle = color; ctx.fillRect(-400, -400, W + 800, H + 800); }
export function circle(x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }

/** a hand-drawn polyline: points subdivided and wobbled, drawn up to progress p (0..1) */
export function hand(pts, color, w, p = 1, seed = 1, amp = 1.6) {
  if (p <= 0) return;
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 40));
    for (let k = 0; k < n; k++) out.push([lerp(x0, x1, k / n), lerp(y0, y1, k / n)]);
  }
  out.push(pts[pts.length - 1]);
  // length-based progress
  const L = [0]; for (let i = 1; i < out.length; i++) L.push(L[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
  const stop = L[L.length - 1] * clamp(p);
  ctx.beginPath();
  for (let i = 0; i < out.length; i++) {
    let [x, y] = out[i];
    if (L[i] > stop) { const a = out[i - 1], f = (stop - L[i - 1]) / ((L[i] - L[i - 1]) || 1); x = lerp(a[0], x, f); y = lerp(a[1], y, f); }
    x += jit(seed + i, amp); y += jit(seed + i + 99, amp);
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    if (L[i] > stop) break;
  }
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
}

/** text helpers. align: 'left' | 'center' | 'right'. p reveals characters (typewriter). */
export function text(str, x, y, { font = F.type, size = 40, color = C.ink, align = 'left', weight = '400', rot = 0, p = 1, base = 'middle', spacing = 0, maxW } = {}) {
  const s = p >= 1 ? str : str.slice(0, Math.floor(str.length * clamp(p)));
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.font = `${weight} ${size}px ${font}`; ctx.textAlign = align; ctx.textBaseline = base; ctx.fillStyle = color;
  ctx.letterSpacing = spacing + 'px';
  if (maxW) { const w = ctx.measureText(str).width; if (w > maxW) ctx.scale(maxW / w, 1); }
  ctx.fillText(s, 0, 0); ctx.letterSpacing = '0px'; ctx.restore();
}
export function measure(str, font, size, weight = '400') { ctx.font = `${weight} ${size}px ${font}`; return ctx.measureText(str).width; }

/** a torn-edged sheet of paper with a soft drop shadow. Draws in local coords centred at x, y. */
export function sheet(x, y, w, h, { rot = 0, color = C.paper, seed = 3, torn = 'tb', shadow = true, lines = false } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const edge = (x0, y0, x1, y1, n, amp, s) => { const pts = []; for (let i = 0; i <= n; i++) { const t = i / n; pts.push([lerp(x0, x1, t) + (x0 === x1 ? (rnd(s + i) - 0.5) * amp : 0), lerp(y0, y1, t) + (y0 === y1 ? (rnd(s + i) - 0.5) * amp : 0)]); } return pts; };
  const hw = w / 2, hh = h / 2, n = Math.max(6, Math.round(w / 22));
  const top = torn.includes('t') ? edge(-hw, -hh, hw, -hh, n, 10, seed) : [[-hw, -hh], [hw, -hh]];
  const right = torn.includes('r') ? edge(hw, -hh, hw, hh, Math.round(h / 22), 10, seed + 50) : [[hw, hh]];
  const bot = torn.includes('b') ? edge(hw, hh, -hw, hh, n, 10, seed + 100) : [[hw, hh], [-hw, hh]];
  const left = torn.includes('l') ? edge(-hw, hh, -hw, -hh, Math.round(h / 22), 10, seed + 150) : [[-hw, hh], [-hw, -hh]];
  const poly = [...top, ...right, ...bot, ...left];
  const path = () => { ctx.beginPath(); poly.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); };
  if (shadow) { ctx.save(); ctx.translate(12, 16); path(); ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fill(); ctx.translate(-5, -6); path(); ctx.fill(); ctx.restore(); }
  path(); ctx.fillStyle = color; ctx.fill();
  // fibres / photocopy specks (fixed per sheet, so they don't crawl)
  ctx.save(); path(); ctx.clip();
  for (let i = 0; i < w * h / 2600; i++) { ctx.fillStyle = rnd(seed * 3 + i) > 0.5 ? 'rgba(50,30,60,0.10)' : 'rgba(255,255,255,0.25)'; ctx.fillRect(-hw + rnd(seed + i * 1.7) * w, -hh + rnd(seed + i * 2.3) * h, 2 + rnd(i) * 3, 1.5); }
  if (lines) for (let ly = -hh + 70; ly < hh - 20; ly += 44) { ctx.fillStyle = 'rgba(80,110,140,0.18)'; ctx.fillRect(-hw, ly, w, 2); }
  ctx.restore();
  ctx.restore();
}

// images (the channel logo): main.js preloads them before the first frame
export const IMG = {};
export function loadImage(key, src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => { IMG[key] = i; res(i); }; i.onerror = () => rej(new Error('missing ' + src)); i.src = src; }); }
