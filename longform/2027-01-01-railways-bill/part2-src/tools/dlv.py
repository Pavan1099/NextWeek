"""Patient Commons video downloader: dlv.py list.txt outdir   (name<TAB>File:title<TAB>res). Tries the transcode at res, then smaller, then the original."""
import sys, os, time, random, hashlib, urllib.parse, urllib.request, urllib.error
UA = "NextWeekVideo/1.0 (https://github.com/Pavan1099/NextWeek)"
def tryget(url, out):
    for a in range(30):
        try:
            d = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=600).read()
            open(out, "wb").write(d); return len(d)
        except urllib.error.HTTPError as e:
            if e.code in (400, 403, 404): return -e.code
            w = int(e.headers.get('retry-after') or 60); print("  429 wait", w, flush=True); time.sleep(min(w, 900) + random.uniform(5, 20))
        except Exception as e:
            print("  err", e, flush=True); time.sleep(30)
    return 0
for l in open(sys.argv[1]):
    if not l.strip() or l.startswith('#'): continue
    n, t, res = l.rstrip('\n').split('\t'); out = f"{sys.argv[2]}/{n}.webm"
    if os.path.exists(out) and os.path.getsize(out) > 10000: continue
    fn = t.removeprefix("File:").replace(" ", "_"); h = hashlib.md5(fn.encode()).hexdigest(); q = urllib.parse.quote(fn)
    ress = [r for r in ['1080p', '720p', '480p'] if ['1080p', '720p', '480p'].index(r) >= ['1080p', '720p', '480p'].index(res)]
    urls = [f"https://upload.wikimedia.org/wikipedia/commons/transcoded/{h[0]}/{h[:2]}/{q}/{q}.{r}.vp9.webm" for r in ress] + [f"https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{q}"]
    for u in urls:
        r = tryget(u, out); print(n, r, u[-40:], flush=True)
        if r > 10000: break
        time.sleep(5)
    time.sleep(8)
print("DONE")
