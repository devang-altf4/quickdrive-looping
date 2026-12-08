#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

videos=../assets/flow-videos
images=../assets/flow-images
mkdir -p public/media/hero public/media/loops
only_source="${1:-}"

prepare() {
  local source="$1" target="$2" width="$3" still extension
  local crop='crop=trunc(iw*0.94/2)*2:trunc(ih*0.94/2)*2:0:0'
  [[ -z "$only_source" || "$only_source" == "$source" ]] || return 0
  if [[ -f "$videos/$source.mp4" ]]; then
    # Flow's ✦ mark sits at ~89-93% across / 80-87% down on 16:9 clips (plus an "AI"
    # badge in the corner) and ~89-93% down on 9:16 clips: crop 12% off the right
    # edge (landscape) or the bottom edge (portrait).
    if [[ "$source" == *9x16* ]]; then
      crop='crop=trunc(iw*0.88/2)*2:trunc(ih*0.88/2)*2:trunc(iw*0.06/2)*2:0'
    else
      crop='crop=trunc(iw*0.88/2)*2:trunc(ih*0.88/2)*2:0:trunc(ih*0.06/2)*2'
    fi
    ffmpeg -hide_banner -loglevel error -y -i "$videos/$source.mp4" \
      -map 0:v:0 -vf "$crop,scale=$width:-2:flags=lanczos,setsar=1" \
      -an -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -movflags +faststart "$target.mp4"
    ffmpeg -hide_banner -loglevel error -y -i "$target.mp4" -frames:v 1 -update 1 -q:v 3 "$target.jpg"
    return
  fi

  for extension in jpg jpeg png webp avif; do
    for still in "$images/$source.$extension" "$images/$(basename "$target").$extension"; do
      if [[ -f "$still" ]]; then
        # The supplied open-road still puts the Flow mark farther from the right edge.
        if [[ "$still" == "$images/loop-open-road.webp" ]]; then
          crop='crop=trunc(iw*0.88/2)*2:trunc(ih*0.94/2)*2:0:0'
        fi
        ffmpeg -hide_banner -loglevel error -y -i "$still" -vf "$crop,scale=$width:-2:flags=lanczos,setsar=1" \
          -frames:v 1 -update 1 -q:v 3 "$target.jpg"
        return
      fi
    done
  done
  printf 'Missing %s source; the site will use its gradient fallback.\n' "$source"
}

prepare loop-hero-16x9 public/media/hero/hero-landscape 1920
prepare loop-hero-9x16 public/media/hero/hero-portrait 1080
prepare loop-delivery public/media/loops/delivery 1920
prepare loop-airport public/media/loops/airport 1920
prepare loop-roadside public/media/loops/roadside 1920
prepare loop-open-road public/media/loops/open-road 1920

