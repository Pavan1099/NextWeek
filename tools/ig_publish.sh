#!/usr/bin/env bash
# Publish a public MP4 URL as an Instagram Reel via the Instagram API with Instagram Login.
# Usage: IG_TOKEN=... bash tools/ig_publish.sh <public video url> <caption file>
# Env:   IG_TOKEN (required, long-lived Instagram User token for @nextweek.2024)
#        IG_API_VERSION (optional, e.g. v24.0; default: unversioned = app default)
#        IG_EXPECT_USERNAME (optional, default nextweek.2024; refuses to post to any other account)
# Prints, on success, lines:  IG_OK media_id=<id> permalink=<url>
#                             IG_NEW_TOKEN=<token>   (only when a refresh returned a different token)
# Exit codes: 0 ok, 2 bad input, 3 wrong account / auth error, 4 container failed, 5 publish failed.
set -euo pipefail
VIDEO_URL="${1:?video url}"; CAPTION_FILE="${2:?caption file}"
: "${IG_TOKEN:?IG_TOKEN not set}"
EXPECT="${IG_EXPECT_USERNAME:-nextweek.2024}"
BASE="https://graph.instagram.com"; [ -n "${IG_API_VERSION:-}" ] && BASE="$BASE/$IG_API_VERSION"
[ -s "$CAPTION_FILE" ] || { echo "IG_ERR empty caption file"; exit 2; }

jget() { python3 -c 'import sys,json
d=json.load(sys.stdin)
if "error" in d: print("ERR:"+str(d["error"].get("message",d["error"])),end=""); sys.exit(0)
v=d
for k in sys.argv[1].split("."): v=v.get(k,"") if isinstance(v,dict) else ""
print(v,end="")' "$1"; }
call() { curl -sS --max-time 120 "$@"; }

# 1. Who is this token for? Never post anywhere but @nextweek.2024.
ME=$(call -G "$BASE/me" --data-urlencode "fields=user_id,username" --data-urlencode "access_token=$IG_TOKEN")
USER=$(echo "$ME" | jget username); UID_=$(echo "$ME" | jget user_id)
case "$USER" in ERR:*|"") echo "IG_ERR auth: ${USER:-no username}"; exit 3;; esac
[ "$USER" = "$EXPECT" ] || { echo "IG_ERR token is for @$USER, expected @$EXPECT"; exit 3; }
[ -n "$UID_" ] || UID_=me

# 2. Create the Reel container.
C=$(call -X POST "$BASE/$UID_/media" --data-urlencode "media_type=REELS" \
      --data-urlencode "video_url=$VIDEO_URL" --data-urlencode "caption@$CAPTION_FILE" \
      --data-urlencode "share_to_feed=true" --data-urlencode "access_token=$IG_TOKEN")
CID=$(echo "$C" | jget id)
case "$CID" in ERR:*|"") echo "IG_ERR container: ${CID:-no id}"; exit 4;; esac

# 3. Wait for Instagram to finish processing (up to ~10 min).
for i in $(seq 1 60); do
  S=$(call -G "$BASE/$CID" --data-urlencode "fields=status_code,status" --data-urlencode "access_token=$IG_TOKEN")
  SC=$(echo "$S" | jget status_code)
  case "$SC" in
    FINISHED) break;;
    ERROR|EXPIRED|ERR:*) echo "IG_ERR processing: $SC $(echo "$S" | jget status)"; exit 4;;
  esac
  sleep 10
done
[ "$SC" = FINISHED ] || { echo "IG_ERR processing timed out (last: $SC)"; exit 4; }

# 4. Publish.
P=$(call -X POST "$BASE/$UID_/media_publish" --data-urlencode "creation_id=$CID" --data-urlencode "access_token=$IG_TOKEN")
MID=$(echo "$P" | jget id)
case "$MID" in ERR:*|"") echo "IG_ERR publish: ${MID:-no id}"; exit 5;; esac
PL=$(call -G "$BASE/$MID" --data-urlencode "fields=permalink" --data-urlencode "access_token=$IG_TOKEN" | jget permalink || true)
echo "IG_OK media_id=$MID permalink=$PL"

# 5. Keep the 60-day token alive (refresh needs a token at least 24 h old; failure here is harmless).
R=$(call -G "https://graph.instagram.com/refresh_access_token" --data-urlencode "grant_type=ig_refresh_token" \
      --data-urlencode "access_token=$IG_TOKEN" 2>/dev/null || echo '{}')
NT=$(echo "$R" | jget access_token 2>/dev/null || true)
case "$NT" in ""|ERR:*) :;; *) [ "$NT" != "$IG_TOKEN" ] && echo "IG_NEW_TOKEN=$NT";; esac
exit 0
