// Hindi (Devanagari) captions, word-synced: 1-3 words at a time, white heavy Noto Sans Devanagari with a black edge,
// the word being spoken in sunshine yellow. A speaker pill ("लड्डू अन्ना") shows the first time each character speaks.
import { ctx, clamp, lerp, seg, eob } from './lib.js';
import { T, lineWords } from './timing.js';

export const CAP = { y: 1370, size: 108, maxW: 1000 };
export const NAMES = { laddu: ['लड्डू अन्ना', '#FFD60A'], rani: ['रानी', '#FF3EA5'], chintu: ['चिंटू', '#22D3EE'], amma: ['अम्मा', '#FF8A8A'], kaalu: ['कालू', '#C9A2F2'], dhaba: ['ढाबे वाले भैया', '#3DDC84'] };
const FONT = (s) => `900 ${s}px 'Noto Sans Devanagari', 'Inter', sans-serif`;
let caps = [], pills = [];

export function buildCaptions(script) {
  caps = []; pills = []; const seen = new Set();
  script.lines.forEach((ln, i) => {
    const ws = lineWords(i); if (!ws.length) return;
    // chunks of up to 2-3 short words (<= 15 characters)
    let k = 0;
    while (k < ws.length) {
      let j = k, len = ws[k].w.length;
      while (j + 1 < ws.length && j - k < 2 && len + 1 + ws[j + 1].w.length <= 15 && !/[,.?!।]$/.test(ws[j].w)) { j++; len += 1 + ws[j].w.length; }
      caps.push({ line: i, s: ws[k].s - 0.03, words: ws.slice(k, j + 1).map((w) => ({ txt: w.w, s: w.s, e: w.e })) });
      k = j + 1;
    }
    if (ln.who && !seen.has(ln.who) && NAMES[ln.who]) { seen.add(ln.who); pills.push({ who: ln.who, s: T.lines[i].start - 0.05, e: T.lines[i].start + Math.min(2.2, T.lines[i].end - T.lines[i].start) }); }
  });
  caps.forEach((c, n) => { const next = caps[n + 1], lineEnd = T.lines[c.line].end; c.e = next ? (next.line !== c.line && next.s - lineEnd > 0.4 ? lineEnd + 0.25 : next.s) : T.dur; });
  return caps;
}
export const captionList = () => caps.map((c) => ({ ...c, text: c.words.map((w) => w.txt).join(' '), words: c.words.map((w) => ({ txt: w.txt, hi: false })) }));

function pill(who, x, y, sc = 1) {
  const [name, col] = NAMES[who]; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.font = `900 54px 'Noto Sans Devanagari', sans-serif`; const w = ctx.measureText(name).width + 70;
  ctx.fillStyle = '#2A1745'; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w / 2, -42, w, 84, 42); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(name, 0, 4); ctx.restore();
}
export function drawCaption(t) {
  const p = pills.find((p) => t >= p.s && t < p.e); if (p) pill(p.who, 540, CAP.y - 140, lerp(0.8, 1, eob(seg(t - p.s, 0, 0.18))));
  const c = caps.find((c) => t >= c.s && t < c.e); if (!c) return;
  const lt = t - c.s, size = CAP.size;
  ctx.save(); ctx.font = FONT(size); ctx.letterSpacing = '0px'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.lineJoin = 'round';
  const sp = size * 0.28, ws = c.words.map((w) => ctx.measureText(w.txt).width), total = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  const fit = Math.min(1, CAP.maxW / total), pop = lt < 0.1 ? lerp(0.88, 1, eob(seg(lt, 0, 0.1))) : 1;
  ctx.translate(540, CAP.y); ctx.scale(fit * pop, fit * pop); let x = -total / 2;
  c.words.forEach((w, i) => {
    const on = t >= w.s - 0.02 && t < (c.words[i + 1] ? c.words[i + 1].s - 0.02 : c.e);
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillText(w.txt, x + 3, 9);
    ctx.lineWidth = 18; ctx.strokeStyle = '#0B0B10'; ctx.strokeText(w.txt, x, 0);
    ctx.fillStyle = on ? '#FFD60A' : '#FFFFFF'; ctx.fillText(w.txt, x, 0); x += ws[i] + sp;
  });
  ctx.restore();
}
