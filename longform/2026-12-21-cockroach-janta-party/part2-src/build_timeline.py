"""Build timeline.json (global seconds) for a part from the script and the real voice durations.
python3 build_timeline.py <script.json> <part dir> [title_after_id]"""
import json, re, sys, os
S = json.load(open(sys.argv[1])); P = sys.argv[2]; TITLE_AFTER = sys.argv[3] if len(sys.argv) > 3 else None
D = json.load(open(f'{P}/voice/dur.json'))
SEC_STYLE = {'S1': 'caption-news', 'S2': 'news-package', 'S3': 'visual-investigation', 'S4': 'news-package',
             'S5': 'visual-investigation', 'S6': 'kino-montage', 'S7': 'caption-news'}
TITLE_LEN = 3.6; LEAD = 0.45 if TITLE_AFTER else 0.6
def chunks(text, maxc=64):
    words = text.split(); out = []; cur = ''
    for w in words:
        if cur and len(cur) + 1 + len(w) > maxc: out.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
        if re.search(r'[.?!:]["”]?$', w) and len(cur) > maxc * 0.45: out.append(cur); cur = ''
    if cur: out.append(cur)
    while len(out) > 1 and len(out[-1]) < 18 and len(out[-2]) + len(out[-1]) < 80:
        last = out.pop(); out[-1] = out[-1] + ' ' + last
    return out
t = LEAD; out = []; title = None
for L in S['lines']:
    L = dict(L, wav=L['id'], off=0.0, dur=D[L['id']])
    L['t0'] = round(t, 3); L['t1'] = round(t + L['dur'], 3)
    cs = chunks(L['sub']); tot = sum(len(c) for c in cs); a = L['t0']; L['chunks'] = []
    for c in cs:
        b = a + L['dur'] * len(c) / tot; L['chunks'].append({'t0': round(a, 3), 't1': round(b, 3), 'text': c}); a = b
    t = L['t1'] + L['gap']
    if L['id'] == TITLE_AFTER: title = [round(t, 3), round(t + TITLE_LEN, 3)]; t += TITLE_LEN + 0.15
    out.append({k: L[k] for k in ('id', 'wav', 'off', 'dur', 't0', 't1', 'sec', 'kind', 'sub', 'chunks', 'gap')} | ({'chapter': L['chapter']} if 'chapter' in L else {}))
END = round(t + 0.6, 3); secs = []
ids = []
for L in out:
    if L['sec'] not in ids: ids.append(L['sec'])
for sid in ids:
    ls = [L for L in out if L['sec'] == sid]
    secs.append({'id': sid, 'style': SEC_STYLE[sid], 't0': ls[0]['t0'] - (0 if sid == ids[0] else 0.35)})
for i, s in enumerate(secs):
    s['t0'] = 0.0 if i == 0 else round(s['t0'], 3)
    s['t1'] = round(secs[i + 1]['t0'] if i + 1 < len(secs) else END, 3)
json.dump({'dur': END, 'title': title, 'sections': secs, 'lines': out}, open(f'{P}/timeline.json', 'w'), indent=1)
print('END', END, 'title', title)
for s in secs: print(s, round(s['t1'] - s['t0'], 1))
words = sum(len(re.findall(r"[\w'’-]+", L['tts'])) for L in S['lines']); print('words', words, 'wpm', round(words / END * 60))
