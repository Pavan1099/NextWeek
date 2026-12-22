cut(){ n=$1; src=$2; ss=$3; du=$4; ffmpeg -v error -y -ss $ss -i "$src" -t $du -an -vf "yadif=0:-1:0,scale=960:720:flags=lanczos,setsar=1,hqdn3d=1.5:1.5:3:3,unsharp=5:5:0.4,fps=24" -c:v libx264 -crf 14 -preset fast ~/lf/media/raw/$n.mp4 && echo ok $n; }
M=~/lf/media/msha; U=https://archive.org/download/gov.msha.dvd614/dvd614.msha.gov.mp4
cut crew_lamps $M/hi_dvd572.mp4 38 20
cut rescue_gear $M/hi_dvd572.mp4 22 12
cut lamp_dark $U 615 50 &
cut det $U 262 26 &
cut head_walk $U 530 40 &
wait
cut board $U 680 34 &
cut cables $U 842 24 &
cut walk2 $U 920 30 &
wait
cut helmet $U 1535 34 &
cut miner2 $U 1575 30 &
wait
echo ALLDONE
