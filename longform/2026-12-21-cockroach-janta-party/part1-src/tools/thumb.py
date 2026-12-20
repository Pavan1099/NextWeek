import sys, hashlib, urllib.parse, urllib.request, time, os
UA = "NextWeekVideo/1.0 (https://github.com/Pavan1099/NextWeek)"
t, out, w = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 1920
fn = t.removeprefix("File:").replace(" ", "_"); h = hashlib.md5(fn.encode()).hexdigest(); q = urllib.parse.quote(fn)
urls = [f"https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/{w}px-{q}",
        f"https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{q}"]
for url in urls:
    for a in range(4):
        try:
            d = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=90).read()
            open(out, "wb").write(d); print("ok", out, len(d), url[:90]); sys.exit(0)
        except Exception as e:
            print("  ", getattr(e, 'code', e), url[-60:], file=sys.stderr)
            if getattr(e, 'code', 0) in (404, 400): break
            time.sleep(40 * (a + 1))
sys.exit(1)
