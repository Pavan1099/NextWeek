"""Robust Commons search: python3 csearch.py out.tsv video|image "q1" "q2" ...  (serial, retries on 429)"""
import json, sys, time, re, urllib.request, urllib.parse
UA = "NextWeekVideo/1.0 (https://github.com/Pavan1099/NextWeek)"
out, kind, qs = sys.argv[1], sys.argv[2], sys.argv[3:]
if qs and qs[0].startswith("@"): qs = [l.strip() for l in open(qs[0][1:]) if l.strip()]
g = lambda m, k: re.sub(r"<[^>]+>", "", m.get(k, {}).get("value", "")).strip()
def get(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    for k in range(30):
        try:
            d = json.loads(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60).read())
            if "error" in d: raise Exception("apierr " + str(d["error"].get("code")))
            return d
        except Exception as e:
            print("  wait", getattr(e, 'code', e), file=sys.stderr, flush=True); time.sleep(20)
    return {}
ft = {"video": " filetype:video", "image": " filetype:bitmap", "any": ""}[kind]
with open(out, "a") as fo:
    for q in qs:
        d = get({"action": "query", "generator": "search", "gsrsearch": q + ft, "gsrnamespace": 6, "gsrlimit": 50,
                 "prop": "imageinfo", "iiprop": "size|mime|extmetadata", "iiextmetadatafilter": "LicenseShortName|Artist|ImageDescription|DateTimeOriginal", "format": "json"})
        pages = d.get("query", {}).get("pages", {})
        n = 0
        for p in sorted(pages.values(), key=lambda p: p.get("index", 0)):
            ii = (p.get("imageinfo") or [{}])[0]; m = ii.get("extmetadata", {}); lic = g(m, "LicenseShortName")
            if re.search(r"SA|GFDL|NC|ND|[Ff]air", lic) or not lic: continue
            dur = ii.get("duration") or 0
            fo.write(f"{q}\t{p['title']}\t{ii.get('width')}x{ii.get('height')}\t{dur:.0f}\t{ii.get('size',0)/1e6:.0f}MB\t{lic}\t{g(m,'Artist')[:50]}\t{g(m,'DateTimeOriginal')[:20]}\t{g(m,'ImageDescription')[:160]}\n"); n += 1
        fo.flush(); print(q, len(pages), n, flush=True); time.sleep(6)
