# name src start dur
cut(){ n=$1; src=$2; ss=$3; du=$4; mkdir -p ~/lf/media/raw; ffmpeg -v error -y -ss $ss -i "$src" -t $du -an -vf "yadif=0:-1:0,scale=960:720:flags=lanczos,setsar=1,hqdn3d=1.5:1.5:3:3,unsharp=5:5:0.4,fps=24" -c:v libx264 -crf 14 -preset fast ~/lf/media/raw/$n.mp4 && echo ok $n; }
M=~/lf/media/msha
U595=https://archive.org/download/gov.msha.dvd595/dvd595.msha.gov.mp4
cut res_walk $U595 158 22
cut res_group $U595 176 16
cut res_mask $U595 336 18
cut res_dark $U595 376 18
cut res_lights $U595 555 15
cut res_team $U595 716 22
cut res_str $U595 836 26
while [ ! -s $M/hi_dvd614.mp4 ] || pgrep -f "hi_dvd614.mp4" >/dev/null; do sleep 15; done
cut crew_lamps $M/hi_dvd572.mp4 38 20
cut rescue_gear $M/hi_dvd572.mp4 22 12
cut det $M/hi_dvd614.mp4 262 26
cut head_walk $M/hi_dvd614.mp4 530 40
cut lamp_dark $M/hi_dvd614.mp4 615 50
cut board $M/hi_dvd614.mp4 680 34
cut cables $M/hi_dvd614.mp4 842 24
cut walk2 $M/hi_dvd614.mp4 920 30
cut helmet $M/hi_dvd614.mp4 1535 34
cut miner2 $M/hi_dvd614.mp4 1575 30
echo ALLDONE
