import json, sys, time, re, urllib.request, urllib.parse
UA = "NextWeekVideo/1.0 (https://github.com/Pavan1099/NextWeek)"
g = lambda m, k: re.sub("<[^>]+>", "", m.get(k, {}).get("value", "")).strip()
def get(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    for k in range(6):
        try:
            d = json.loads(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60).read())
            if "error" in d: raise Exception(d["error"].get("code"))
            return d
        except Exception as e:
            print("  retry", e, file=sys.stderr); time.sleep(15 * (k + 1))
    return {}
for cat in sys.argv[1:]:
    print("###", cat)
    d = get({"action": "query", "generator": "categorymembers", "gcmtitle": cat, "gcmlimit": 200, "gcmtype": "file|subcat",
             "prop": "imageinfo", "iiprop": "size|mime|extmetadata", "format": "json"})
    for p in sorted(d.get("query", {}).get("pages", {}).values(), key=lambda p: p["title"]):
        if p["title"].startswith("Category:"): print("  SUBCAT", p["title"]); continue
        ii = (p.get("imageinfo") or [{}])[0]; m = ii.get("extmetadata", {})
        lic = g(m, "LicenseShortName")
        if re.search(r"SA|GFDL|NC|ND", lic): continue
        dur = f"{ii.get('duration',0):.0f}s" if ii.get("duration") else ""
        print(f"  {p['title']}\t{ii.get('width')}x{ii.get('height')} {dur} {ii.get('mime','')}\t{lic}\t{g(m,'DateTimeOriginal')[:20]}")
    time.sleep(4)
