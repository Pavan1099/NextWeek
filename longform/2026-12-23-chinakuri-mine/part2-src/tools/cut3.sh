cut(){ n=$1; src=$2; ss=$3; du=$4; ffmpeg -v error -y -ss $ss -i "$src" -t $du -an -vf "yadif=0:-1:0,scale=960:720:flags=lanczos,setsar=1,hqdn3d=1.5:1.5:3:3,unsharp=5:5:0.4,fps=24" -c:v libx264 -crf 14 -preset fast ~/lf/media/raw/$n.mp4 && echo ok $n || echo FAIL $n; }
U=https://archive.org/download/gov.msha.dvd614/dvd614.msha.gov.mp4
U595=https://archive.org/download/gov.msha.dvd595/dvd595.msha.gov.mp4
U572=https://archive.org/download/gov.msha.dvd572/dvd572.msha.gov.mp4
cut p_lamp $U 645 20 &
cut p_board $U 680 16 &
cut p_helmet $U 1535 27 &
wait
cut p_walk2 $U 920 30 &
cut p_cables $U 856 10 &
cut p_miner $U 1575 8 &
wait
cut p_reslights $U595 555 15 &
cut p_resstr $U595 836 26 &
cut p_resgroup $U595 176 16 &
wait
cut p_crew $U572 53 6 &
cut p_rgear $U572 22 12 &
cut p_det $U 262 13 &
wait
echo ALLDONE
