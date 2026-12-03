#!/usr/bin/env bash
# Rebuild the draft end to end. Edit narration/ timing/ video/ files, then run: ./build.sh
set -euo pipefail
cd "$(dirname "$0")"
python3 extract.py                 # script.md -> narration/*.txt (narration only)
python3 tools/build_timeline.py    # timing -> timeline.json, video/timeline.js, captions, chapters
node tools/render.js 4             # picture -> output/picture.mp4
python3 tools/mix_audio.py         # VO + ducked music -> output/soundtrack.wav
python3 tools/snap_captions.py     # caption timing snapped to real pauses in the VO
ffmpeg -v error -y -i output/picture.mp4 -i output/soundtrack.wav -map 0:v -map 1:a \
  -c:v copy -c:a aac -b:a 192k -movflags +faststart output/costco_pay_to_shop_DRAFT.mp4
node -e '
const { chromium } = require("playwright");
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.goto("file://" + require("path").resolve("video/thumbnail.html")); await p.evaluate(() => document.fonts.ready);
  await (await p.$("#thumb")).screenshot({ path: "output/thumbnail.png" }); await b.close(); })();'
ffprobe -v error -show_entries format=duration -of csv=p=0 output/costco_pay_to_shop_DRAFT.mp4
