# Part 2 source (cycle 2026-12-23-chinakuri-mine)
Same layout as part1-src: ~/lf/common/{common.js (unchanged), kit.js, kino.js, chin1.js (imported for TAG and clipWin), chin2.js (S5 dataviz, S6 kino-montage, S7 caption-news), prep2.py, mix.py (+ dataviz re-colour), mksec.sh (now links chin1.js and loads media/imgs.json), finish.sh, build_timeline.py}.
Build: python3 mkscript.py (p2rows.py) → voice/lines.json → tts.py (af_heart en-us 1.05) → build_timeline.py script-part2.json <part> → prep2.py <part> → mksec.sh <part> chin2.js S5 S6 S7 → still.mjs / readcheck.mjs → video.mjs --fps 24 per section → SIL=p2_04,p2_54 mix.py → CRF=20 finish.sh <part> 2.
Never run prep2.py while a section renders (it rebuilds the clip frame folders).
Commons was throttled (HTTP 429, IP-wide) for the whole run: ~1 image per 10-15 min. Queue only what you need; tools/dlq2.py waits 45-65 s between retries.
