#!/bin/bash
# Put a video on the `media` branch of Pavan1099/NextWeek and keep ONLY the current and the previous video.
#   bash tools/media_push.sh <local file> <path in media branch>
#     e.g. bash tools/media_push.sh renders/x.mp4 shorts/2026-12-07-1100-trending-why-cats-purr.mp4
#          bash tools/media_push.sh renders/part2.mp4 longform/2026-12-06-delimitation/part2.mp4
# Retention (Pavan's rule: current + previous only, everything older is removed from GitHub):
#   shorts/    keep the 2 newest files (names start with the date, so name order = time order)
#   longform/  keep the newest cycle folder (all its parts while it is being made) + the previous cycle's final.mp4 only
# The media branch is always ONE commit (force-pushed), so removed videos leave the branch's history too and GitHub
# can garbage-collect them. Never put anything but videos on this branch. Prints the raw URL of the pushed file.
set -euo pipefail
SRC="$1"; DEST="$2"
REPO=https://github.com/Pavan1099/nextweek
DIR=/home/claude/nextweek-media
RAW=https://raw.githubusercontent.com/Pavan1099/NextWeek/media
for attempt in 1 2 3; do
  rm -rf "$DIR"
  if git ls-remote --exit-code --heads "$REPO" media >/dev/null 2>&1; then
    (cd /home/claude && git clone -q --depth 1 --branch media "$REPO" "$DIR")
  else
    mkdir -p "$DIR" && git -C "$DIR" init -q && git -C "$DIR" remote add origin "$REPO"
  fi
  cd "$DIR"
  mkdir -p "$(dirname "$DEST")" && cp "$SRC" "$DEST"
  # --- retention ---
  if [ -d shorts ]; then ls shorts/*.mp4 2>/dev/null | sort -r | tail -n +3 | xargs -r rm -f; fi
  if [ -d longform ]; then
    mapfile -t CYC < <(ls -d longform/*/ 2>/dev/null | sort -r)
    for i in "${!CYC[@]}"; do
      if [ "$i" -eq 1 ]; then find "${CYC[$i]}" -type f ! -name final.mp4 -delete; fi
      if [ "$i" -ge 2 ]; then rm -rf "${CYC[$i]}"; fi
    done
    find longform -type d -empty -delete
  fi
  # --- one-commit branch ---
  git checkout -q --orphan media-new
  git add -A
  git -c user.name="Next Week bot" -c user.email="noreply@anthropic.com" commit -q -m "Videos (current + previous only)" || true
  git branch -M media-new media
  if git -c push.negotiate=true push -q -f origin media 2>/dev/null; then
    SIZE=$(stat -c %s "$DEST"); sleep 3
    GOT=$(curl -sL -o /dev/null -w '%{http_code} %{size_download}' "$RAW/$DEST")
    echo "kept: $(git ls-files | tr '\n' ' ')"
    echo "raw: $RAW/$DEST  ($GOT, local $SIZE)"
    exit 0
  fi
  echo "push failed (attempt $attempt), retrying" >&2; sleep 10
done
echo "media push FAILED" >&2; exit 1
