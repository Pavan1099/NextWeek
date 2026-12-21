set -e
until grep -q "done S7" ~/lf/p2/render.log; do sleep 5; done
CRF=20 bash ~/lf/common/finish.sh ~/lf/p2 2
cd ~/lf/p2/out
G="[0:v]setsar=1,fps=24,format=yuv420p[a];[1:v]setsar=1,fps=24,format=yuv420p,trim=duration=302.831,setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1:a=0[v]"
ffmpeg -v error -y -i /tmp/part1.mp4 -i master.wav -filter_complex "[0:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=duration=325.208333[x];[1:a]aresample=48000,aformat=channel_layouts=stereo[y];[x][y]concat=n=2:v=0:a=1[a]" -map "[a]" final.wav
D=$(python3 -c "print(325.208333+302.831)"); K=$(python3 -c "import math;print(math.floor(88*8192/$D)-160)"); echo "D $D K $K"
ffmpeg -v error -y -i /tmp/part1.mp4 -i joined.mp4 -filter_complex "$G" -map "[v]" -fps_mode cfr -r 24 -c:v libx265 -preset medium -b:v ${K}k -x265-params pass=1:stats=x265.log:log-level=error -an -f null /dev/null
echo pass1
ffmpeg -v error -y -i /tmp/part1.mp4 -i joined.mp4 -i final.wav -filter_complex "$G" -map "[v]" -map 2:a -fps_mode cfr -r 24 -c:v libx265 -preset medium -tag:v hvc1 -pix_fmt yuv420p -b:v ${K}k -x265-params pass=2:stats=x265.log:log-level=error -c:a aac -b:a 160k -movflags +faststart final.mp4
ls -la final.mp4; echo FINALDONE
