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
- **The MP3s aren't in the repo yet.** Downloading them from inside the build container was
  blocked. To add them, download each take from the flow and save it as
  `audio/vo/scene1.mp3` … `scene6.mp3`, then run `./build.sh`. Until then, the soundtrack is music only.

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
- [ ] **Scene 3's VO is exactly 90.00 s.** Listen to the end and confirm the last sentence
      (“…is part of the explanation.”) isn't cut off.
- [ ] **Caption timing:** scene 1 is timed from word timestamps. Scenes 2–6 are estimated by
      character count. For exact sync, upload `output/transcript.txt` to YouTube and use its
      auto-sync, or re-align once the MP3s are local.
- [ ] **Figures:** every figure on screen comes from the script. The net income (≈ $9.2B) and
      renewal rates appear exactly as the script states them. Please confirm them against the
      10-K before publishing.
- [ ] **Music:** synthesized here and royalty-free. Its level is −24 dB plus sidechain ducking under the VO.
