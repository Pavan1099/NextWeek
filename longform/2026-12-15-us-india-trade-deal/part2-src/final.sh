set -e
cd /root/lf/final
printf "file '/root/lf/2026-12-15-us-india-trade-deal-part1/out/S1.mp4'\nfile '/root/lf/2026-12-15-us-india-trade-deal-part1/out/S2.mp4'\nfile '/root/lf/2026-12-15-us-india-trade-deal-part1/out/S3.mp4'\nfile '/root/lf/2026-12-15-us-india-trade-deal-part1/out/S4.mp4'\nfile '/root/lf/2026-12-15-us-india-trade-deal-part2/out/S5.mp4'\nfile '/root/lf/2026-12-15-us-india-trade-deal-part2/out/S6.mp4'\nfile '/root/lf/2026-12-15-us-india-trade-deal-part2/out/S7.mp4'\n" > list.txt
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy joined.mp4
# master part 2 audio (same two-pass loudnorm as part 1)
M=$(ffmpeg -hide_banner -i /root/lf/2026-12-15-us-india-trade-deal-part2/out/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
gi() { echo "$M" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i /root/lf/2026-12-15-us-india-trade-deal-part2/out/mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(gi input_i):measured_TP=$(gi input_tp):measured_LRA=$(gi input_lra):measured_thresh=$(gi input_thresh):offset=$(gi target_offset):linear=true,aresample=48000" -ar 48000 master2.wav
ffmpeg -v error -y -i /root/lf/2026-12-15-us-india-trade-deal-part1/out/master.wav -af "apad=whole_dur=348.458333" -ar 48000 m1.wav
ffmpeg -v error -y -i m1.wav -i master2.wav -filter_complex "[0:a][1:a]concat=n=2:v=0:a=1" -ar 48000 audio.wav
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 joined.mp4)
K=$(python3 -c "import math; print(math.floor(88*8192/$D)-160)")
echo "dur $D kbps $K"
ffmpeg -v error -y -i joined.mp4 -an -c:v libx265 -preset medium -b:v ${K}k -pix_fmt yuv420p -tag:v hvc1 -x265-params pass=1:stats=x265.log:no-slow-firstpass=1:log-level=error -f mp4 /dev/null
ffmpeg -v error -y -i joined.mp4 -i audio.wav -map 0:v -map 1:a -c:v libx265 -preset medium -b:v ${K}k -pix_fmt yuv420p -tag:v hvc1 -x265-params pass=2:stats=x265.log:log-level=error -c:a aac -b:a 160k -movflags +faststart -shortest final.mp4
ls -la final.mp4
ffmpeg -hide_banner -i final.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
echo FINALDONE
