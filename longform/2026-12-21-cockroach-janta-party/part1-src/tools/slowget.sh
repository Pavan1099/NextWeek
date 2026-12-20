#!/bin/bash
# slowget.sh out url  — one attempt per 60-75 s, up to 40 min
for i in $(seq 1 36); do
  c=$(curl -s -o "$1.part" -w "%{http_code}" -A "NextWeekVideo/1.0 (https://github.com/Pavan1099/NextWeek)" "$2")
  if [ "$c" = "200" ]; then mv "$1.part" "$1"; echo "OK $1"; exit 0; fi
  sleep $((60 + RANDOM % 15))
done; echo "FAIL $1"
