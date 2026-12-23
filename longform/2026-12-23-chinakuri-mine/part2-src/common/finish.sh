#!/bin/bash
# Join section renders, master the one continuous mix to -14 LUFS (two-pass loudnorm), encode the part in x265.
set -e
P=$1; N=$2   # part dir, part number
cd $P/out
ls S*.mp4 | sort | sed "s/^/file '/; s/$/'/" > list.txt
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy joined.mp4
J=$(ffprobe -v error -show_entries format=duration -of csv=p=0 joined.mp4)
A=$(ffprobe -v error -show_entries format=duration -of csv=p=0 mix.wav)
echo "video $J s, audio $A s"
M=$(ffmpeg -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
gi() { echo "$M" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(gi input_i):measured_TP=$(gi input_tp):measured_LRA=$(gi input_lra):measured_thresh=$(gi input_thresh):offset=$(gi target_offset):linear=true,aresample=48000" -ar 48000 master.wav
CRF=${CRF:-20}
ffmpeg -v error -y -i joined.mp4 -i master.wav -map 0:v -map 1:a -c:v libx265 -preset medium -crf $CRF -pix_fmt yuv420p -tag:v hvc1 -x265-params log-level=error \
  -c:a aac -b:a 192k -movflags +faststart -shortest part$N.mp4
ls -la part$N.mp4
ffmpeg -hide_banner -i part$N.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
