#!/usr/bin/env bash
# Cut the five 9:16 Shorts from the long-form draft (original picture + audio only).
# Cut points sit inside VO pauses between sentences. Usage: tools/cut_shorts.sh
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=output/costco_pay_to_shop_DRAFT.mp4
mkdir -p output/shorts
cut(){ # name start end (seconds in the long-form draft)
  d=$(python3 -c "print(round($3-$2,3))"); fo=$(python3 -c "print(round($3-$2-0.06,3))")
  ffmpeg -v error -y -ss "$2" -i "$SRC" -t "$d" \
    -vf "scale=1080:608:flags=lanczos,pad=1080:1920:0:(1920-608)/2:color=0xF4EFE6,setsar=1" \
    -af "afade=t=in:d=0.04,afade=t=out:st=$fo:d=0.06" \
    -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -movflags +faststart \
    "output/shorts/$1.mp4"
  echo "$1  $2 -> $3  (${d}s)"; }
cut 01_how_many_costco_trips_cover_the_65_fee   295.33 322.73   # "Say you save ten dollars…" -> "…a bad deal for another."
cut 02_costcos_5.9_billion_isnt_profit           243.59 279.79   # "This is where you'll sometimes hear…" -> "…how Costco prices things."
cut 03_why_costco_gives_you_fewer_choices        107.24 136.74   # "Imagine two stores…" -> "…much of a sacrifice."
cut 04_how_costco_sells_inventory_before_paying  165.89 184.14   # "And there's another piece…" -> "…before it has to pay for it."
cut 05_why_costco_charges_you_just_to_shop       367.72 406.82   # "So why does Costco charge you…" -> "…keep shopping here next year?"
