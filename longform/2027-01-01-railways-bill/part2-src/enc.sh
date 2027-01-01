set -e
cd ~/lf/final
IN="-i part1.mp4 -i /root/lf/rail-part2/out/joined2.mp4 -i /root/lf/rail-part2/out/master.wav"
FC="[2:a]apad=whole_dur=318.0833,aresample=48000[a2];[0:v][0:a][1:v][a2]concat=n=2:v=1:a=1[v][a]"
ffmpeg -v error -y $IN -filter_complex "$FC" -map "[v]" -an -c:v libx265 -preset medium -b:v 970k -x265-params pass=1:stats=x265.log:log-level=error -pix_fmt yuv420p -tag:v hvc1 -f mp4 /dev/null
ffmpeg -v error -y $IN -filter_complex "$FC" -map "[v]" -map "[a]" -c:v libx265 -preset medium -b:v 970k -x265-params pass=2:stats=x265.log:log-level=error -pix_fmt yuv420p -tag:v hvc1 -c:a aac -b:a 160k -movflags +faststart final.mp4
echo ENCDONE
