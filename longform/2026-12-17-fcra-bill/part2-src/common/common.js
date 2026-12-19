// Next Week long-form: shared layer for every section (one video, not a showreel).
// Subtitles, source/footage tags, logo bug, chapter card, title card, the one transition, media loading, text registry.
export const W = 1920, H = 1080, FPS = 24;
export const C = { purple: '#8E3FD6', logoPurple: '#AB6FB5', pink: '#FF3EA5', yellow: '#FFD60A', deep: '#160A22', ivory: '#F7F3FF', cyan: '#22D3EE' };
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const eo = k => 1 - Math.pow(1 - clamp(k), 3);
export const eio = k => { k = clamp(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
export const back = k => { k = clamp(k); const s = 1.6; return 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
export function hash(n) { let x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

// ---------- media ----------
const cache = new Map(); let pending = [];
export function img(url) {
  let e = cache.get(url);
  if (!e) { e = { im: new Image(), ok: false }; e.p = new Promise(r => { e.im.onload = () => { e.ok = true; r(); }; e.im.onerror = () => { console.error('missing ' + url); r(); }; }); e.im.src = url; cache.set(url, e); }
  if (!e.ok) pending.push(e.p);
  return e.ok ? e.im : null;
}
// frame of a prepared clip: media/clips/<name>/00001.jpg … at 24 fps; loops by ping-pong if asked beyond its length
export const CLIPS = {};
export function frame(name, t, { speed = 1, from = 0 } = {}) {
  const n = CLIPS[name]; if (!n) { console.error('unknown clip ' + name); return null; }
  let f = Math.floor((from + t * speed) * FPS); const L = n - 1;
  if (L > 0) { const p = f % (2 * L); f = p > L ? 2 * L - p : p; } else f = 0;
  return img(`media/clips/${name}/${String(f + 1).padStart(5, '0')}.jpg`);
}
// cover-fit an image into a box with zoom and focus; returns the source->screen transform
export function cover(ctx, im, x, y, w, h, { zoom = 1, fx = .5, fy = .5, alpha = 1, filter = '' } = {}) {
  if (!im) { ctx.fillStyle = '#111'; ctx.fillRect(x, y, w, h); return null; }
  const iw = im.naturalWidth, ih = im.naturalHeight, s = Math.max(w / iw, h / ih) * zoom;
  const dw = iw * s, dh = ih * s, dx = x + (w - dw) * fx, dy = y + (h - dh) * fy;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.globalAlpha = alpha;
  ctx.filter = filter || 'contrast(1.04) saturate(1.03)';
  ctx.drawImage(im, dx, dy, dw, dh); ctx.restore();
  return { s, dx, dy };
}
export async function settle(draw) {
  for (let i = 0; i < 4; i++) { pending = []; draw(); if (!pending.length) return; await Promise.all(pending); }
  pending = []; draw();
}

// ---------- text registry for readcheck ----------
let texts = [];
export function resetTexts() { texts = []; }
export function reg(id, text, x0, y0, x1, y1, pass = false) { texts.push({ id, text, x0, y0, x1, y1, ...(pass ? { pass: true } : {}) }); }
export function getTexts() { return texts; }
export function font(ctx, f) { ctx.font = f; }
export function txt(ctx, s, x, y, f, color, { align = 'left', id = null, pass = false, track = 0 } = {}) {
  ctx.font = f; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  if (track) ctx.letterSpacing = track + 'px';
  ctx.fillText(s, x, y);
  const w = ctx.measureText(s).width, sz = parseInt(f.match(/(\d+)px/)[1]);
  const x0 = align === 'left' ? x : align === 'center' ? x - w / 2 : x - w;
  if (track) ctx.letterSpacing = '0px';
  if (id) reg(id, s, x0, y - sz * .8, x0 + w, y + sz * .25, pass);
  return w;
}
export function wrap(ctx, s, maxw, f) {
  ctx.font = f; const words = s.split(' '); const out = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxw && cur) { out.push(cur); cur = w; } else cur = t; }
  if (cur) out.push(cur); return out;
}

// ---------- timeline ----------
export let TL = null;
export async function loadTimeline() {
  TL = await (await fetch('timeline.json')).json();
  const m = await (await fetch('media/clips.json')).json(); Object.assign(CLIPS, m);
  const faces = [['Oswald', 'fonts/Oswald.ttf', '200 700'], ['InterTight', 'fonts/InterTight.ttf', '100 900'], ['PlexMono', 'fonts/PlexMono.ttf', '600'],
    ['BarlowXB', 'fonts/BarlowXB.ttf', '800'], ['BarlowSB', 'fonts/BarlowSB.ttf', '600'], ['SerifIt', 'fonts/SerifItalic.ttf', '200 900'], ['Caveat', 'fonts/Caveat.ttf', '400 700'], ['Newsreader', 'fonts/Newsreader.ttf', '200 800']];
  await Promise.all(faces.map(async ([n, u, w]) => { const ff = new FontFace(n, `url(${u})`, { weight: w }); await ff.load(); document.fonts.add(ff); }));
  await new Promise(r => { const e = img('logo.png'); if (e) r(); else Promise.all(pending).then(r); });
  return TL;
}
export const line = id => TL.lines.find(l => l.id === id);
export const L0 = id => line(id).t0, L1 = id => line(id).t1;

// ---------- subtitles (identical everywhere) ----------
export function subtitles(ctx, t) {
  let c = null;
  for (const L of TL.lines) { if (t >= L.t0 - .05 && t < L.t1 + Math.min(.45, L.gap)) { for (const k of L.chunks) if (t >= k.t0 - .05) c = k; if (t >= L.t1) c = L.chunks[L.chunks.length - 1]; } }
  if (!c) return;
  const f = '600 34px InterTight'; ctx.font = f;
  const w = ctx.measureText(c.text).width, x = 96, y = 972, h = 62;
  ctx.fillStyle = 'rgba(22,10,34,0.88)'; ctx.fillRect(x, y, w + 52, h);
  ctx.fillStyle = C.purple; ctx.fillRect(x, y, 8, h);
  // numbers in yellow, the rest ivory
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; let cx = x + 30;
  for (const tok of c.text.split(/(\s+)/)) {
    ctx.fillStyle = /[0-9]/.test(tok) ? C.yellow : C.ivory; ctx.fillText(tok, cx, y + 43); cx += ctx.measureText(tok).width;
  }
  reg('sub', c.text, x, y, x + w + 52, y + h, true);
}

// ---------- tags ----------
export function tag(ctx, s, x, y, kind = 'source', { alpha = 1 } = {}) {
  const f = '600 17px PlexMono'; ctx.font = f; ctx.letterSpacing = '1px';
  const w = ctx.measureText(s).width; ctx.letterSpacing = '0px';
  ctx.save(); ctx.globalAlpha = alpha;
  if (kind === 'source') { ctx.fillStyle = C.purple; ctx.fillRect(x, y, w + 24, 32); }
  else { ctx.fillStyle = 'rgba(13,12,11,0.74)'; ctx.fillRect(x, y, w + 28, 32); ctx.fillStyle = C.pink; ctx.fillRect(x, y, 4, 32); }
  txt(ctx, s, x + (kind === 'source' ? 12 : 16), y + 22, f, '#FFFFFF', { track: 1, id: 'tag', pass: true });
  ctx.restore();
}
export function footTag(ctx, s, a = 1) { tag(ctx, s, 56, 52, 'footage', { alpha: a }); }
export function srcTag(ctx, s, a = 1, y = 92) { tag(ctx, 'SOURCE · ' + s, 56, y, 'source', { alpha: a }); }

// ---------- logo bug ----------
export function bug(ctx) { const L = img('logo.png'); if (!L) return; ctx.save(); ctx.globalAlpha = .92; ctx.drawImage(L, W - 56 - 76, 40, 76, 76); ctx.restore(); }

// ---------- chapter card (identical everywhere): over the picture, ≤ 2.4 s ----------
export function chapter(ctx, t, n, title, t0) {
  const k = t - t0, D = 2.4; if (k < 0 || k > D) return;
  const inn = eo(k / .28), out = eo((k - (D - .3)) / .3), p = inn - out;
  const x = lerp(-1150, 0, p);
  ctx.save();
  const g = ctx.createLinearGradient(x, 0, x + 1150, 0); g.addColorStop(0, 'rgba(22,10,34,0.96)'); g.addColorStop(.75, 'rgba(126,77,136,0.92)'); g.addColorStop(1, 'rgba(142,63,214,0.0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, 360); ctx.lineTo(x + 1150, 360); ctx.lineTo(x + 1060, 720); ctx.lineTo(x, 720); ctx.fill();
  const L = img('logo.png'); if (L) ctx.drawImage(L, x + 96, 400, 92, 92);
  txt(ctx, 'CHAPTER ' + n, x + 212, 458, '600 26px PlexMono', C.yellow, { track: 4, id: 'chlabel', pass: true });
  const lines = wrap(ctx, title.toUpperCase(), 900, '700 62px Oswald');
  lines.forEach((s, i) => txt(ctx, s, x + 96, 580 + i * 72, '700 62px Oswald', '#FFFFFF', { id: 'chtitle', pass: true }));
  const uw = 900 * eo((k - .3) / .5); ctx.fillStyle = C.pink; ctx.fillRect(x + 96, 580 + (lines.length - 1) * 72 + 22, uw * (lines.length ? 1 : 0), 8);
  ctx.restore();
}

// ---------- Next Week title card (Part 1 only) ----------
export function titleCard(ctx, t, t0, t1, title) {
  const k = t - t0; if (k < 0 || t > t1) return false;
  ctx.fillStyle = '#0D0C0B'; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(960, 470, 40, 960, 470, 900); g.addColorStop(0, 'rgba(142,63,214,0.35)'); g.addColorStop(1, 'rgba(22,10,34,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const L = img('logo.png'); const s = lerp(1.7, 1, back(k / .35)), sz = 260 * s;
  if (L) { ctx.save(); ctx.globalAlpha = clamp(k / .12); ctx.drawImage(L, 960 - sz / 2, 400 - sz / 2, sz, sz); ctx.restore(); }
  const r = 175 + 60 * eo((k - .1) / .5); ctx.strokeStyle = C.purple; ctx.lineWidth = 10; ctx.globalAlpha = clamp(1 - (k - .2) / .8);
  ctx.beginPath(); ctx.arc(960, 400, r, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
  const n = Math.floor(clamp((k - .7) / 1.4) * title.length); const s2 = title.slice(0, n);
  ctx.font = '700 64px Oswald'; const tw = ctx.measureText(title).width;
  txt(ctx, s2, 960 - tw / 2, 700, '700 64px Oswald', '#FFFFFF', { pass: true });
  if (k > .7) reg('title', title, 960 - tw / 2, 650, 960 + tw / 2, 716, true);
  ctx.fillStyle = C.purple; ctx.fillRect(960 - tw / 2, 728, tw * eo((k - 2.0) / .5), 10);
  txt(ctx, 'NEXT WEEK · OPINION', 960, 790, '600 22px PlexMono', C.logoPurple, { align: 'center', track: 6, pass: true });
  return true;
}

// ---------- the one transition: a purple push-through panel carrying one element ----------
// out: last 0.35 s of a section (panel slides in from the left and covers); in: first 0.35 s of the next (panel leaves to the right)
export const WIPE = .35;
export function wipe(ctx, t, sec, carry) {
  let p = null;
  if (t > sec.t1 - WIPE && sec.id !== TL.sections[TL.sections.length - 1].id) p = eio((t - (sec.t1 - WIPE)) / WIPE) - 1;   // -1 → 0
  if (t < sec.t0 + WIPE && sec.id !== TL.sections[0].id) p = eio((t - sec.t0) / WIPE);           // 0 → 1
  if (p === null) return;
  const x = p * (W + 260);
  ctx.save();
  ctx.fillStyle = C.purple; ctx.beginPath(); ctx.moveTo(x - 130, 0); ctx.lineTo(x + W + 130, 0); ctx.lineTo(x + W - 130, H); ctx.lineTo(x - 390, H); ctx.fill();
  ctx.fillStyle = C.pink; ctx.beginPath(); ctx.moveTo(x + W + 130, 0); ctx.lineTo(x + W + 166, 0); ctx.lineTo(x + W - 94, H); ctx.lineTo(x + W - 130, H); ctx.fill();
  ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(x - 130, 0); ctx.lineTo(x - 112, 0); ctx.lineTo(x - 372, H); ctx.lineTo(x - 390, H); ctx.fill();
  if (carry) { ctx.translate(x, 0); carry(ctx); }
  ctx.restore();
}

// ---------- page boilerplate ----------
export function boot(drawSection) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  window.TEXTS = () => getTexts();
  window.render = async (t) => {
    const sec = window.SEC; const gt = sec.t0 + t;
    await settle(() => { resetTexts(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H); drawSection(ctx, gt, sec); });
  };
  return ctx;
}
