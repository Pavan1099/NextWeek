#!/bin/bash
# glpseg.sh name hour start dur
B=globallivesproject_Prakash_Singh_2014_hin_Delhi_IN-DL_$2
U="https://archive.org/download/$B/$B.mov"
[ -s $1.mp4 ] && exit 0
ffmpeg -v error -y -user_agent "NextWeekVideo/1.0" -ss $3 -i "$U" -t $4 -an -vf "yadif=0:-1:1,scale=1920:-2:flags=lanczos" -c:v libx264 -crf 14 -preset fast -pix_fmt yuv420p $1.mp4 && echo "OK $1 $U @$3" || echo "FAIL $1"
