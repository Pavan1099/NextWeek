"""Patient Commons queue: python3 cq.py jobs.txt outdir  (each line: name<TAB>api-params-as-query-string). Retries on 429 forever, respecting Retry-After."""
import sys, os, time, json, random, urllib.request, urllib.error
UA = "NextWeekVideo/1.0 (https://github.com/Pavan1099/NextWeek; contact via GitHub)"
jobs = [l.rstrip('\n').split('\t') for l in open(sys.argv[1]) if l.strip()]; out = sys.argv[2]
for name, qs in jobs:
    f = f"{out}/{name}.json"
    if os.path.exists(f): continue
    url = "https://commons.wikimedia.org/w/api.php?" + qs
    n = 0
    while True:
        n += 1
        try:
            d = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60).read()
            j = json.loads(d)
            if 'error' in j and 'busy' in str(j['error']): raise Exception('busy')
            open(f, 'wb').write(d); print('ok', name, n, flush=True); break
        except urllib.error.HTTPError as e:
            ra = int(e.headers.get('retry-after') or 20); time.sleep(ra + random.uniform(1, 6))
        except Exception as e:
            time.sleep(25)
    time.sleep(3)
