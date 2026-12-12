# QA report: "Why Your Cheap Printer Gets Expensive" (The Business Receipt)

Nothing was uploaded or published. All files are local in `printer-explainer/output/`.

## Verdict

All required deliverables exist and pass the checks below. **One target is not met: runtime.** The episode runs **8:00.00** (480.00 s); the brief asked for 12–15 min. The narration runs 7:54.36 at its natural pace (no padding, no time-stretch, no invented lines). At your request, an end card then holds the final sign shot for 5.64 s to reach 8:00. The original brief said "no end card, hard cut on forty-nine"; your request overrides that.

## Deliverables

| File | Status |
|---|---|
| `the_business_receipt_printer.mp4` | done: 1920×1080, 30 fps, H.264 High + AAC 48 kHz, 8:00.00 (narration ends 7:54.36, end card to 8:00). 181 MB, so it is not committed (repo limit 100 MB); rebuild with the commands at the end. |
| `the_business_receipt_printer.srt` | done: 232 cues |
| `printer_thumbnail.png` | done: 1280×720 |
| `short_01_second_sale.mp4` … `short_05_which_printer.mp4` | done: 1080×1920, 30 fps, H.264 + AAC |
| `scene_manifest.json` | done: 163 beats (162 narrated + the end card), every one ≤ 6 s (median 2.66 s), SFX resolved from the final mix |
| `upload_description.txt` | done: 9 chapters from 0:00, all ≥ 10 s apart, plus the 2 sources |
| `source_notes.md` | done |
| `qa_report.md` | this file; contact sheets in `qa/` |

## 1. ffprobe and loudness (every video)

| File | Size | Rate | Video | Audio | Duration | Integrated | True peak | File |
|---|---|---|---|---|---|---|---|---|
| `the_business_receipt_printer.mp4` | 1920x1080 | 30 fps | h264 | aac 48000 Hz 2ch | 8:00.00 | -14.0 LUFS | -1.4 dBTP | 181.4 MB |
| `short_01_second_sale.mp4` | 1080x1920 | 30 fps | h264 | aac 48000 Hz 2ch | 0:42.87 | -14.1 LUFS | -1.9 dBTP | 14.4 MB |
| `short_02_maintenance_ink.mp4` | 1080x1920 | 30 fps | h264 | aac 48000 Hz 2ch | 0:33.80 | -13.9 LUFS | -1.9 dBTP | 10.6 MB |
| `short_03_page_yield.mp4` | 1080x1920 | 30 fps | h264 | aac 48000 Hz 2ch | 0:40.10 | -14.0 LUFS | -1.9 dBTP | 14.8 MB |
| `short_04_receipt_math.mp4` | 1080x1920 | 30 fps | h264 | aac 48000 Hz 2ch | 0:32.90 | -14.3 LUFS | -1.9 dBTP | 11.7 MB |
| `short_05_which_printer.mp4` | 1080x1920 | 30 fps | h264 | aac 48000 Hz 2ch | 0:44.97 | -13.9 LUFS | -2.0 dBTP | 17.1 MB |

- **Loudness.** Target about −14 LUFS with true peak below −1 dBTP: **PASS for all six.**
- **Short 03 fixed.** It first measured −0.7 dBTP after AAC encoding. The Shorts' loudnorm ceiling was lowered to −2.0 dBTP and all five were re-muxed.
- **Long-form frame count:** 14,400 frames = 480.000 s. The narration ends at 474.364 s; the end card runs from 474.37 to 480.00 s.

## 2. Mix

- **Voice.** ElevenLabs v4 takes, one voice (NARRATOR) for all 10 scenes, at natural pace. Pacing edits only shorten or lengthen silences between words; nothing is time-stretched.
- **Music.**
  - Original synthesized bed (A minor, 76 BPM), at a static gain of −16.6 dB.
  - Measured: voice −16.5 LUFS, music −34.5 LUFS, so the music sits **18.0 LU under the voice**.
  - The music drops out completely at 471.194 s, after "Do not." and before the sign's final line.
- **End.** After "forty-nine" (474.36 s), the final sign shot holds as an end card until 8:00. The last 5.6 s of the original music bed come back softly under it: same level as the bed, 0.5 s fade in, 2.5 s fade out. The end card has no logo, call to action or new text. Picture and sound end together at 480.00 s.
- **SFX.**
  - Real recorded CC0 sounds (Openverse library, 40 recordings) via the real-sfx pipeline: 79 cues, ducked under speech (voice-safe), no synthesized SFX.
  - Round 2 critique scores: hook 10, sync 9.9, headroom 10, loudness 10, balance 10, hierarchy 10, audibility 8.9, speech 7.0, low end 7.0, pacing 3.2, variety 1.0.
  - Round 1 → round 2 changes: the companion thud under each stamp was removed, a 140 Hz highpass was put on every hit, and the stamps were lowered 3 dB.
  - Variety stays low because the library has only 40 sounds. Pacing is low by design: this is a voice-led film with a music bed under it.
- **Clipping.** None. Peak limiting is in the mix; the true peak is −1.4 dBTP.
- **Dead air.**
  - Full mix: **no** silences longer than 0.7 s below −50 dBFS, end card included.
  - Voice stem: no pauses longer than 0.7 s; the longest silence is 0.58 s.
- **Planned pauses** (measured in the audio before every warning and every first number of a calculation, rule 300–600 ms). All PASS:
  - 0.37 s: cold-open warning
  - 0.54 s: "Here is the problem…"
  - 0.57 s: 42 × 3
  - 0.47 s: "Be careful here."
  - 0.58 s: "Allow the narrator to pause time."
  - 0.47 s each: rows "two printers", 0, 1 and 2
  - 0.57 s: row 3
  - 0.47 s: "Do not."

## 3. Captions

- **SRT order:** 232 cues, strictly monotonic and non-overlapping. Longest cue is 50 characters. The last cue ends at 474.364 s, equal to the runtime.
- **SRT text** matches the script word for word: 1,319 words, in order.
- **Burned-in captions** show a phrase with one restrained active-word underline.
- **DOM check, wide** (every caption phrase, all scenes):
  - No caption ever leaves its zone.
  - Fonts load: Inter and JetBrains Mono.
  - One character size everywhere: 325×450 px.
  - Overlaps with content are transient only:
    - **248.43 s:** a camera move between rows, about 0.3 s.
    - **472.22 s:** the caption box's corner touches the customer's torso. The face, receipt and sign stay clear; confirmed by eye.
- **DOM check, vertical** (all five Short windows):
  - No caption overlaps.
  - No hook, caption, key text or face in the bottom 25% or right 15% once elements have settled.
  - The remaining flags are entrance animations (slide-in, slam, stamp) that settle inside the zone within about 0.5 s. These were checked frame by frame at 196.7, 207.2, 383.7, 405.7 and 409.7 s.
- **Shorts window fix:**
  - Captions from before a clip's first line are suppressed. Short 01 had shown the previous line in its first frame.
  - The camera holds if it is already moving at a clip's end. Short 02's last frame had been motion-blurred.

## 4. Narration

- Timeline words are identical to the script (1,319 words); lines are in script order; scenes do not overlap.
- **One voice only:** NARRATOR, the same ElevenLabs voice for scene1–scene10.mp3. Every other character is silent: no lip-sync, no voice reactions.

## 5. Math (rendered table strings checked in `video/s8.js`)

| Check | Computed | Shown | Result |
|---|---|---|---|
| 3x42 | 126 | 126 | PASS |
| 49+42 | 91 | 91 | PASS |
| 119+15 | 134 | 134 | PASS |
| 49+2x42 | 133 | 133 | PASS |
| 119+2x15 | 149 | 149 | PASS |
| 49+3x42 | 175 | 175 | PASS |
| 119+3x15 | 164 | 164 | PASS |
| gap0 119-49 | 70 | 70 | PASS |
| gap1 134-91 | 43 | 43 | PASS |
| gap2 149-133 | 16 | 16 | PASS |
| gap3 175-164 | 11 | 11 | PASS |

All rendered table cells are present in the scene code: PASS. The narration matches the figures.

## 6. Frame inspection

Contact sheets are in `qa/wide_checkpoints.png` and `qa/shorts_hooks_and_ends.png`.

| Moment | Result |
|---|---|
| Cold open (0.5 s, 3 s) | receipt prints down the dark frame; caption clear of the receipt |
| Diagram reveal (196.5 s, 207 s) | ink → printhead → page / maintenance, labelled "SOME INKJETS · SIMPLIFIED ILLUSTRATION" |
| Intermittent-use test (223 s) | bar labelled PAGE / MAINTENANCE plus "A TEST RESULT, NOT A RULE"; colour is never the only cue |
| Row 0 (321 s) | $49 / $119, A by $70 |
| Row 1 (334 s) | $91 (49 + 42) / $134 (119 + 15), A by $43 |
| Row 2 (346 s) | $133 / $149, A by $16 |
| Row 3 (358 s, 361 s) | $175 / $164, **B by $11** + "THE CHEAP PRINTER LOST" |
| Vertical hooks (0.5 s into each Short) | hook title and FICTIONAL PRICES pin visible in all five |
| Shorts' last frames | sharp, no camera move under way |
| Final line (474.3 s) and end card (474.4–480 s) | the sign with both prices at the same size; the caption clears after "forty-nine", then a static hold to 8:00, checked at 474.6, 477.0 and 479.96 s |

Fixes made after this inspection, with only the affected parts re-rendered:
- **Row 3 hidden.** "B by $11" was hidden behind YOU. The table was narrowed and YOU moved right; frames 9480–10860 were re-rendered and spliced in.
- **Receipt overflow.** The new receipt line "Ink needs vary by use" ran past the paper. It is now "Ink use: varies".
- **Final push.** The final push cropped the customer's receipt at the frame edge, so the push is now gentler: zoom 1.07, centred right. Frames 13770–14230 were re-rendered and spliced in.
- **Right 15% (Shorts).** Short 01's note "it needs something to do" and Short 04's phone calculator crossed into the right 15%. Both were moved inside and the two Shorts re-rendered.

## 7. Other checks

- **Character proportions.** YOU, BOSS and CUSTOMER render at 325×450 px in both layouts. YOU always holds the cracked navy phone. There is no drift.
- **Fonts.** Inter (by width measurement) and JetBrains Mono are loaded, with no fallback.
- **Brands.**
  - On-screen text, narration and description were scanned for 20 printer and retail brand names. The only hit is a source-code comment naming an older project folder, which never appears on screen.
  - The Consumer Reports test is named, per the brief.
  - "BAIT" appears only as satire, in the thumbnail.
- **Fact lock.**
  - Never says all printers are sold at a loss. $42 is called revenue, not profit.
  - Maintenance ink: "some inkjets". Half or less: "many models in the test", shown as "a test result, not a rule". Cleaning "has a job".
  - Page yield: "under test conditions".
  - FICTIONAL PRICES pin from the first price to the end, and on every Short.
  - The comparison is labelled "Hypothetical • same number of replacement sets • other costs excluded".
- **Shorts.** All five are continuous extracts of the long-form audio and picture: no new narration or story shots. Each keeps the FICTIONAL PRICES pin and has a hook title from frame 0.

| Short | Source span | Lines | Hook |
|---|---|---|---|
| `short_01_second_sale` | 1:27.73–2:10.60 | scene 3, lines 1–5 | THE SECOND SALE |
| `short_02_maintenance_ink` | 3:15.30–3:49.10 | scene 6, lines 1–3 | WHERE SOME INK GOES |
| `short_03_page_yield` | 4:15.87–4:55.97 | scene 7, lines 1–5 | THE BOX DOESN’T KNOW YOU |
| `short_04_receipt_math` | 5:39.63–6:12.53 | scene 8, lines 5–8 | WHEN THE $49 PRINTER LOSES |
| `short_05_which_printer` | 6:19.17–7:04.13 | scene 9, lines 1–4 | WINS FOR WHOM? |

## 8. Known limits (honest list)

- **Runtime** is 8:00 including the 5.6 s end card, below the 12–15 min target (see the verdict).
- **Sources not verified.** consumerreports.org is not reachable from this build environment, so the claims follow the brief's fact lock as given and were not re-checked against the articles. `source_notes.md` says so.
- **SFX variety is limited** by the 40-sound CC0 library. Some thuds and paper sounds repeat.
- **Camera whips.** Fast moves between rows in the wide cut show about 0.5 s of motion-blurred empty grid. This is intended and never happens mid-calculation.
- **No one has listened yet.** The mix was judged by measurement only. Listen on headphones and a phone speaker, especially at 0:05 (stamp over the voice), 2:14 (coin) and 6:08 (the busiest two seconds).

## Rebuild the master (the large files are not in git)

```
python3 tools/pace.py && python3 tools/make_music.py
node tools/render.js output/work/wide_video.mp4 3
python3 tools/make_base.py output/work/wide_video.mp4 output/work/film_nosfx.mov
python3 tools/sfx_events.py output/work/wide_video.meta.json
# real-sfx: from_cues.py -> sheet edits (see section 2) -> mix.py --voice-safe --target-lufs -14
# end card: render 474.36667-480 (segC), append the bed's last 5.6 s at -14.1 dB to the master audio, mux to 480 s
python3 tools/make_shorts.py output/work/master_audio.wav
python3 tools/qa.py
```
