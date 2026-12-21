"""Polite transcode fetch: one file at a time, honours Retry-After."""
import sys,time,urllib.request,urllib.error,os
UA="NextWeekVideo/1.0 (https://github.com/Pavan1099/NextWeek; contact via GitHub)"
for l in open(sys.argv[1]):
    if not l.strip(): continue
    n,p,res=l.split(); out=f'raw/{n}.webm'; fn=p.split('/')[-1]
    if os.path.exists(out): continue
    u=f'https://upload.wikimedia.org/wikipedia/commons/transcoded/{p}/{fn}.{res}.vp9.webm'
    for a in range(12):
        try:
            d=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':UA}),timeout=600).read(); open(out,'wb').write(d); print('OK',n,len(d),flush=True); break
        except urllib.error.HTTPError as e:
            print(n,e.code,e.headers.get('retry-after'),flush=True)
            if e.code==404: break
            time.sleep(int(e.headers.get('retry-after') or 60)+3)
        except Exception as e: print(n,e,flush=True); time.sleep(30)
    time.sleep(8)
