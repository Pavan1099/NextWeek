"""Patient category lister with licence filter: python3 pcat.py out.txt 'Category:A' ..."""
import json, sys, time, re, random, urllib.request, urllib.parse, urllib.error
UA = "NextWeekVideo/1.0 (https://github.com/Pavan1099/NextWeek)"
g = lambda m, k: re.sub("<[^>]+>", "", m.get(k, {}).get("value", "")).strip()
def get(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    for k in range(60):
        try:
            d = json.loads(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60).read())
            if "error" in d: raise Exception(d["error"].get("code"))
            return d
        except urllib.error.HTTPError as e:
            time.sleep(int(e.headers.get('retry-after') or 15) + random.uniform(2, 8))
        except Exception as e:
            time.sleep(25)
    return {}
out = open(sys.argv[1], 'a')
for cat in sys.argv[2:]:
    out.write(f"### {cat}\n"); cont = {}
    while True:
        d = get({"action": "query", "generator": "categorymembers", "gcmtitle": cat, "gcmlimit": 200, "gcmtype": "file|subcat",
                 "prop": "imageinfo", "iiprop": "size|mime|extmetadata", "format": "json", **cont})
        for p in sorted(d.get("query", {}).get("pages", {}).values(), key=lambda p: p["title"]):
            if p["title"].startswith("Category:"): out.write(f"  SUBCAT {p['title']}\n"); continue
            ii = (p.get("imageinfo") or [{}])[0]; m = ii.get("extmetadata", {})
            lic = g(m, "LicenseShortName")
            ok = not re.search(r"SA|GFDL|NC|ND", lic)
            dur = f"{ii.get('duration',0):.0f}s" if ii.get("duration") else ""
            out.write(f"  {'OK ' if ok else 'xx '}{p['title']}\t{ii.get('width')}x{ii.get('height')} {dur} {ii.get('mime','')}\t{lic}\t{g(m,'DateTimeOriginal')[:20]}\t{g(m,'Artist')[:40]}\n")
        out.flush()
        if 'continue' in d: cont = {'gcmcontinue': d['continue']['gcmcontinue']}
        else: break
        time.sleep(3)
    time.sleep(4)
