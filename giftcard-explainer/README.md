# Would You Sell a $100 Gift Card for $80? — review draft (not published)

The Business Receipt · faceless 16:9 long form · a decision game: the viewer owns a fictional restaurant and decides
whether to send a gift-card promotion, tested against three customers, ending on what the owner would approve.

## Files
| File | What |
|---|---|
| `output/giftcard_review.mp4` | review encode (1600×900, ~42 MB) — committed |
| `output/giftcard_master.mp4` | full master 1920×1080, 6:46, −14.5 LUFS / −1.2 dBTP — **local only** (193 MB, over GitHub's limit; rebuild below) |
| `output/stems/{vo,music,sfx}.flac` | voice, music bed, real-SFX layer |
| `output/captions.srt`, `transcript.txt`, `chapters.txt` | English captions, transcript, chapter list |
| `output/thumbnail.png` | 1280×720 thumbnail ("$100 for $80?", HYPOTHETICAL chip) |
| `output/sfx_cue_report.md`, `audio/sfx_cue_sheet.json` | real-SFX cue report and sheet |
| `script.md` → `narration/sceneN.txt` | the narration, verbatim, split into 8 scenes |

## Runtime
**6:46.** The complete narration (~1,270 words), read at a natural pace by the voice (ElevenLabs "Steven", eleven_v4), runs 6:46.
The brief asked for 10–12 minutes *only if the voiceover supports it naturally* and not to pad pauses or add filler, so
nothing was stretched. Reaching 10+ minutes would need more script.

## Requirements checklist
- [x] Complete narration, in order, nothing summarized; word-for-word check passes (`tools/build_timeline.py` asserts it)
- [x] No logo intro; opens on the decision ("Your restaurant is about to sell…")
- [x] Decision-game structure: the offer + 10-second clock → Customer 1 (Tuesday regular) → Customer 2 (Wednesday table,
      then the same table on Saturday) → Customer 3 (cash came first) → back to the laptop → "NOT THIS ONE" → what I'd test → final call
- [x] Every dollar amount is hypothetical: a "HYPOTHETICAL · ALL NUMBERS MADE UP" badge is pinned on every frame, plus local labels
      ("ALL NUMBERS MADE UP", "IN THIS SCENARIO", "in this hypothetical", "in this example")
- [x] No real company names, no invented industry averages; the Wednesday special shows no invented price
- [x] Cash upfront never shown as profit: the $8,000 is "cash in the account" with "$10,000 of spending power still out there";
      the $55 is "left after those costs", stamped NOT NET PROFIT, with rent/insurance/other bills still to pay
- [x] Math appears as the narrator says it (every cue is timed to the VO word timings)
- [x] Ends on the final line (trimmed to the last word + 1 s fade)
- [x] Long-form house style: drama 0.6, real recorded CC0 SFX (same sound map as the McDonald's film), voice-safe mix
- [x] Exported for review only — not published

## Notes for review
- SFX: one critique pass lowered 17 cues that sat on words. The CC0 pool is small, so some sounds repeat (stamps/paper slaps up to 14×);
  a bigger library would add variety.
- Thumbnail is a suggestion; no title card or logo in the video itself.

## Rebuild
```
python3 tools/build_timeline.py       # needs audio/vo/sceneN.mp3 + timing/wordsN.json; checks the words
node tools/render.js 4                # output/.video.mp4 + output/sfx.json
python3 tools/make_base.py            # VO + music -> output/.film_nosfx.mov, stems
python3 tools/sfx_events.py           # -> audio/sfx_events.json
# real-sfx skill folder: from_cues.py (--map audio/sfx_sound_map.json --ui library), sheet.py gain, mix.py --voice-safe --target-lufs -14
```
Preview: `node tools/snap.js out.png - 3:20 5:12` (scene:offset or seconds).
