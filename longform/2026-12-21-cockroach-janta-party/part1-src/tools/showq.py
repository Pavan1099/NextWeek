import json,sys,re,glob
g=lambda m,k: re.sub(r"<[^>]+>","",m.get(k,{}).get("value","")).strip()
for f in sys.argv[1:]:
    d=json.load(open(f)); print("###",f.split('/')[-1])
    for p in sorted(d.get("query",{}).get("pages",{}).values(),key=lambda p:p["title"]):
        if p["title"].startswith("Category:"): print("  SUBCAT",p["title"]); continue
        ii=(p.get("imageinfo") or [{}])[0]; m=ii.get("extmetadata",{}); lic=g(m,"LicenseShortName")
        bad=bool(re.search(r"SA|GFDL|NC|ND|[Ff]air",lic)) or not lic
        dur=f"{ii.get('duration',0):.0f}s" if ii.get("duration") else ""
        print(f"  {'x' if bad else '+'} {p['title'][5:90]}\t{ii.get('width')}x{ii.get('height')} {dur}\t{lic}\t{g(m,'DateTimeOriginal')[:10]}\t{g(m,'Artist')[:30]}")
