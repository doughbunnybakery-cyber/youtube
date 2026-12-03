# Why Does Costco Charge You to Shop There? — editable draft

**Status: DRAFT FOR REVIEW. Not published, not uploaded.**

Faceless 16:9 explainer (1920×1080, 30 fps). All on-screen words, numbers and charts are live
HTML/SVG text in `video/scenes.js`. There is no text baked into images, so any label can be
edited and re-rendered.

## What's here

| Path | What it is |
|---|---|
| `script.md` | The final script, as supplied (source of truth) |
| `extract.py` → `narration/` | Narration-only text per scene. Headings, visual notes, markdown and citation links are removed. Words are unchanged. |
| `timing/` | VO durations, scene 1 word cues, and the ElevenLabs flow and take IDs |
| `tools/build_timeline.py` → `timeline.json` | Scene and paragraph timing, plus `output/captions.srt`, `transcript.txt` and `chapters.txt` |
| `video/index.html`, `engine.js`, `scenes.js` | The animation. Open `video/index.html?t=95` to jump to a time, or `?play` to play it. |
| `video/thumbnail.html` | Thumbnail: “PAY TO SHOP?” |
| `tools/render.js` | Renders frames to `output/picture.mp4` |
| `tools/make_music.py` | Original synthesized music bed (generated here, with no samples or third-party audio) |
| `tools/mix_audio.py` | Places the VO, ducks the music under the voice, and normalizes to −14 LUFS |
| `build.sh` | Runs everything end to end and writes `output/costco_pay_to_shop_DRAFT.mp4` |

## Voiceover

- ElevenLabs, voice **Steven – Warm Explainer & Narrator**, model `eleven_v4`, one take per scene.
  See the flow linked in `timing/elevenlabs_sources.json`.
- The text sent to ElevenLabs is exactly `narration/sceneN.txt`. Scene 2's take had a leading
  `[slowly]` delivery tag, which isn't spoken.
- The MP3s live in `audio/vo/scene1.mp3` … `scene6.mp3`. They aren't committed (audio is
  gitignored), so in a fresh checkout, download them from the flow again, then run `./build.sh`.

## Runtime: 7:04, short of the 8–9 minute target

At a natural pace the VO runs 6:40 (about 185 words per minute). The draft adds:

- a 2.4 s chapter card between scenes
- a short breath before each scene
- a 6 s end card for the comment prompt

No filler or long pauses were added. Ways to reach 8+ minutes without padding:

1. Re-record with a slower voice or delivery. This needs about 7,000 more ElevenLabs characters.
2. Add short beats at paragraph breaks once the MP3s are local.
3. Extend the script.

## Scene map

| # | Starts | Visuals | Labels |
|---|---|---|---|
| 1 | 0:00 | Shopper walks to an illustrated, unbranded warehouse. The membership card appears before the cart. On screen: “$65/year — U.S. Gold Star membership.” | Illustration |
| 2 | 0:44 | Two receipts become a $100 bill (98 blue cells, 2 red). The main chart legend uses the exact required labels and source line. | Costco FY2026, ended August 30, 2026 |
| 3 | 1:46 | Detergent aisle: 20 varieties collapse to 3 (60 bottles each). The trade Costco describes. Gross margin ≠ profit. Pallet-speed lanes. | Illustration (aisle, pallets) |
| 4 | 3:20 | Two paths (Checkout / Membership). The “shortcut” myth. Fee revenue ≈ $5.9B vs net income ≈ $9.2B. | Costco FY2026, ended August 30, 2026 |
| 5 | 4:50 | Hypothetical receipts: 7 trips (+$5), 3 trips (−$35). Stale bulk package and patio set. Renewal-rate bars (92.3%, 89.8%). | Hypothetical (renewal chart excluded, since it's real data) |
| 6 | 6:04 | Four connected cards. 2% slice. The two questions. The opening membership card, comment prompt, next-up line. | — |

## Before publishing, please check

- [ ] **Stock footage:** none is in this draft. I had no access to a licensed stock library from
      here, so every shot is an original illustration or diagram. If you want B-roll, good slots
      are scene 2's last paragraph (supplier/trucks), scene 3's pallet lanes (warehouse forklifts),
      and scene 4's first paragraph (shoppers with carts). Use clips you have a license for, and
      don't use footage that shows Costco's logo or store unless the license covers that.
- [ ] **Scene 3's VO is exactly 90.00 s.** It ends on about 0.25 s of silence, so it doesn't
      look cut off, but listen to the last sentence (“…is part of the explanation.”) to be sure.
- [ ] **Caption timing:** `tools/snap_captions.py` snaps sentence breaks to real pauses in the VO (within a few tenths of a second). Spot-check, or
      upload `output/transcript.txt` to YouTube and use its
      auto-sync, or re-align once the MP3s are local.
- [ ] **Figures:** every figure on screen comes from the script. The net income (≈ $9.2B) and
      renewal rates appear exactly as the script states them. Please confirm them against the
      10-K before publishing.
- [ ] **Music:** synthesized here and royalty-free. Its level is −24 dB plus sidechain ducking under the VO.

## Shorts (vertical, 1×, original VO)

All five Shorts share Short 01's "receipt world": a dark grid mat the camera travels across, ivory
receipt paper, Fraunces numbers, handwritten notes and one big moment each. See
`video/short01_brief.md`. Pages: `video/short01.html` … `short05.html`. Short 01 is self-contained;
Shorts 02–05 use `video/kit.js` and `video/kit.css`. Visual cues follow the real pauses in the VO.

- Render one Short: `node tools/render_short.js shortNN.html <name> <start> <end>`. Set `AUDIO_ONLY=1`
  to remix the sound onto the existing MP4. The page's sound-effect cues are mixed straight in with
  the VO and music.
- Sound effects: `python3 tools/make_sfx.py`. This builds a simple, original synthesized set: pop,
  tick, whoosh, ding, sparkle, buzz, stamp, coin and print. Cues named "impact" use the stamp, and
  "riser" and "swell" cues are skipped.
- Times: 01 = 295.33–322.73, 02 = 243.59–279.79, 03 = 107.24–136.74, 04 = 165.89–184.14,
  05 = 367.72–406.82.
