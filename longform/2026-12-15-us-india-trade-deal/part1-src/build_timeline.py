"""Build timeline.json (global seconds) for Part 1 from the script and the real voice durations.
Splits p1_02 at its first sentence so the Next Week title card plays inside the first 10 s."""
import json, re, subprocess, os
HERE = os.path.dirname(os.path.abspath(__file__))
S = json.load(open('/home/claude/nextweek/longform/2026-12-15-us-india-trade-deal/script-part1.json'))
D = json.load(open(f'{HERE}/voice/dur.json'))
SPLIT = {'p1_02': (3.65, 3.88)}            # cut point, start of second half (after the pause)
SEC_STYLE = {'S1': 'caption-news', 'S2': 'news-package', 'S3': 'caption-news', 'S4': 'visual-investigation'}
TITLE_AFTER = 'p1_02a'; TITLE_LEN = 3.6
LEAD = 0.45

def chunks(text, maxc=66):
    words = text.split(); out = []; cur = ''
    for w in words:
        if cur and len(cur) + 1 + len(w) > maxc:
            out.append(cur); cur = w
        else:
            cur = (cur + ' ' + w).strip()
        if re.search(r'[.?!:]["”]?$', w) and len(cur) > maxc * 0.45:
            out.append(cur); cur = ''
    if cur: out.append(cur)
    while len(out) > 1 and len(out[-1]) < 18 and len(out[-2]) + len(out[-1]) < 82:
        last = out.pop(); out[-1] = out[-1] + ' ' + last
    return out

lines = []
for L in S['lines']:
    if L['id'] in SPLIT:
        cut, s2 = SPLIT[L['id']]
        # split the subtitle at the first sentence end
        i = L['sub'].index('.') + 1
        lines.append(dict(L, id=L['id'] + 'a', wav=L['id'], off=0.0, dur=cut, sub=L['sub'][:i].strip(), gap=0.25))
        lines.append(dict(L, id=L['id'] + 'b', wav=L['id'], off=s2, dur=D[L['id']] - s2, sub=L['sub'][i:].strip()))
    else:
        lines.append(dict(L, wav=L['id'], off=0.0, dur=D[L['id']]))

t = LEAD; out = []; title = None
for L in lines:
    L['t0'] = round(t, 3); L['t1'] = round(t + L['dur'], 3)
    cs = chunks(L['sub']); tot = sum(len(c) for c in cs); a = L['t0']; L['chunks'] = []
    for c in cs:
        b = a + L['dur'] * len(c) / tot
        L['chunks'].append({'t0': round(a, 3), 't1': round(b, 3), 'text': c}); a = b
    t = L['t1'] + L['gap']
    if L['id'] == TITLE_AFTER:
        title = [round(t, 3), round(t + TITLE_LEN, 3)]; t += TITLE_LEN + 0.15
    out.append({k: L[k] for k in ('id', 'wav', 'off', 'dur', 't0', 't1', 'sec', 'kind', 'sub', 'chunks', 'gap') } | ({'chapter': L['chapter']} if 'chapter' in L else {}))
END = round(t + 0.6, 3)
secs = []
for sid in ['S1', 'S2', 'S3', 'S4']:
    ls = [L for L in out if L['sec'] == sid]
    secs.append({'id': sid, 'style': SEC_STYLE[sid], 't0': ls[0]['t0'] - (0 if sid == 'S1' else 0.35)})
for i, s in enumerate(secs):
    s['t0'] = 0.0 if i == 0 else round(s['t0'], 3)
    s['t1'] = round(secs[i + 1]['t0'] if i + 1 < len(secs) else END, 3)
json.dump({'dur': END, 'title': title, 'sections': secs, 'lines': out}, open(f'{HERE}/timeline.json', 'w'), indent=1)
print('END', END, 'title', title)
for s in secs: print(s)
