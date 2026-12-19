# Part 2 source (cycle 2026-12-17-fcra-bill) — S5 news-package, S6 visual-investigation, S7 caption-news
Same layout as part1-src: ~/lf/common/{common.js (unchanged from Part 1), kit.js, fcra2.js, fonts/, logo.png}; ~/lf/<cycle>-part2/{timeline.json, voice/, media/img (+index.json), media/clips (barna_village, barna_houses at 24 fps), sec/S5..S7/index.html symlinked}.
Build: mkscript.py → script-part2.json → tts.py (af_heart en-us 1.05) → build_timeline.py → prep2.py → video.mjs per section (--fps 24 --workers 2) → SIL=p2_17,p2_27,p2_56 mix.py → CRF=20 finish.sh <part dir> 2.
Assets: Commons photos via upload.wikimedia.org thumbnails at 1920 px (heavily rate-limited; dl queue with long backoff), PIB propix + Global Lives clips via archive.org. thumb.wikimedia.org is blocked by the proxy.
