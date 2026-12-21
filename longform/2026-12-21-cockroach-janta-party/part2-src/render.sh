cd ~/lemo-opuscar; for s in S6 S7; do node core/render/video.mjs ~/lf/p2/sec/$s --fps 24 --workers 2 --out ~/lf/p2/out/$s.mp4 && echo done $s; done
