# Part 2 source (2026-12-22)
Same layout as part1-src/README.md. cjp2.js = S5 visual-investigation, S6 kino-montage, S7 caption-news (common.js, kit.js, kino.js unchanged).
- Moving footage works: upload.wikimedia.org refuses large ORIGINAL videos (429, retry-after 600) but serves the 1080p/720p TRANSCODES
  (/commons/transcoded/x/xx/File.webm/File.webm.1080p.vp9.webm) at a polite pace: gett.py with v*.txt.
- Commons search is often busy: category listings, category-prefix lookups (list=allpages, apnamespace=14) and thumbnails at 1920/3840 px work.
- prep2.py cuts the clips at real scene bounds and crops the burnt-in captions of the Mumbai timelapse film.
- mix.py now lays original location sound (amb.json) under its own shot. final.sh joins part1.mp4 + Part 2 and encodes once.
