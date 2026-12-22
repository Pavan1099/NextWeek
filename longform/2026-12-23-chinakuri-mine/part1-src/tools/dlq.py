"""Patient Commons file downloader: dlq.py list.txt outdir (name<TAB>File:title<TAB>width). Thumb first, original fallback; obeys Retry-After."""
import sys, os, time, random, hashlib, urllib.parse, urllib.request, urllib.error
UA = "NextWeekVideo/1.0 (https://github.com/Pavan1099/NextWeek; contact via GitHub)"
for l in open(sys.argv[1]):
    if not l.strip(): continue
    n, t, w = l.rstrip('\n').split('\t'); ext = os.path.splitext(t)[1].lower()
    out = f"{sys.argv[2]}/{n}{'.jpg' if ext in ('.jpg','.jpeg','.png','.tif','.tiff') else ext}"
    if os.path.exists(out) and os.path.getsize(out) > 1000: continue
    fn = t.removeprefix("File:").replace(" ", "_"); h = hashlib.md5(fn.encode()).hexdigest(); q = urllib.parse.quote(fn)
    suf = '.jpg' if ext in ('.png', '.tif', '.tiff') else ''
    urls = ([f"https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/{w}px-{q}{suf}"] if w != '0' else []) + [f"https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{q}"]
    done = False
    for url in urls:
        for a in range(40):
            try:
                d = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=300).read()
                open(out, "wb").write(d); print("OK", n, len(d), url[-50:], flush=True); done = True; break
            except urllib.error.HTTPError as e:
                if e.code in (400, 404): print("  ", e.code, url[-50:], flush=True); break
                time.sleep(int(e.headers.get('retry-after') or 20) + random.uniform(2, 8))
            except Exception as e:
                time.sleep(20)
        if done: break
    if not done: print("FAIL", n, flush=True)
    time.sleep(3)
