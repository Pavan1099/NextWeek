// Subtitles for long-form: a black label-maker strip at the bottom, white type, 3-8 words at a time.
// Each script line is split into phrases at punctuation (and every ~7 words). Optional "hi": ["word", ...] on a line
// marks words to print in highlighter yellow. A phrase appears with its first spoken word and stays until the next.
import { ctx, C, F, W, clamp } from './lib.js';
import { T, lineWords } from './timing.js';

export const CAP = { y: 1000, size: 44, maxW: 1500 };
let caps = [];
const nm = (w) => String(w).toLowerCase().replace(/[^a-z0-9']+/g, '');

function phrases(words) {
  const out = []; let cur = [];
  words.forEach((w, i) => {
    cur.push(i);
    const end = /[,.;:?!]$/.test(w.w) || /[—–]$/.test(w.w);
    if ((end && cur.length >= 3) || cur.length >= 8) { out.push(cur); cur = []; }
  });
  if (cur.length) { if (cur.length < 3 && out.length) out[out.length - 1].push(...cur); else out.push(cur); }
  return out;
}

export function buildCaptions(script) {
  caps = [];
  script.lines.forEach((ln, i) => {
    const ws = lineWords(i); if (!ws.length) return;
    const hi = new Set((ln.hi || []).map(nm));
    for (const ph of phrases(ws)) caps.push({ line: i, s: ws[ph[0]].s - 0.05, words: ph.map((k) => ({ txt: ws[k].w, hi: hi.has(nm(ws[k].w)) })) });
  });
  caps.forEach((c, k) => { const next = caps[k + 1], lineEnd = T.lines[c.line].end; c.e = next ? (next.s - lineEnd > 0.8 && next.line !== c.line ? lineEnd + 0.4 : next.s) : T.dur; });
  return caps;
}
export const captionList = () => caps;

export function drawCaption(t) {
  const c = caps.find((c) => t >= c.s && t < c.e); if (!c) return;
  const size = CAP.size; ctx.font = `900 ${size}px ${F.cap}`;
  const sp = size * 0.28; c.words.forEach((w) => (w.w = ctx.measureText(w.txt).width));
  const tw = c.words.reduce((a, w) => a + w.w, 0) + sp * (c.words.length - 1), sc = Math.min(1, CAP.maxW / tw);
  ctx.save(); ctx.translate(W / 2, CAP.y); ctx.scale(sc, sc);
  ctx.fillStyle = 'rgba(10,9,8,0.88)'; ctx.fillRect(-tw / 2 - 26, -size * 0.78, tw + 52, size * 1.56);
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; let x = -tw / 2;
  for (const w of c.words) { ctx.fillStyle = w.hi ? C.brandLight : C.white; ctx.fillText(w.txt, x, 2); x += w.w + sp; }
  ctx.restore();
}
