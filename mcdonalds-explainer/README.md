# McDonald’s Charges Rent? (draft for review)

A faceless 16:9 explainer for The Business Receipt, in the channel's receipt-world look: a dark grid mat the camera
travels across, ivory receipt paper, Fraunces numbers, Caveat handwriting and JetBrains Mono receipts.
It uses the long-form house style, which is the drama layer at 60% (`drama: .6`) with real recorded CC0 sound effects.
**This is a draft for review. Nothing has been published.**

| File | What it is |
|---|---|
| `output/mcdonalds_draft_review.mp4` | **The draft to watch.** 1920×1080, 30 fps, 10:18, with VO, music bed and real SFX at about −14 LUFS. This is a smaller review encode. The full-quality master `output/mcdonalds_draft.mp4` is too big for GitHub, so it isn't in the repo; rebuild it with the steps below. |
| `output/stems/vo.flac`, `music.flac`, `sfx.flac` | **Editable stems** (48 kHz FLAC, lossless, each starting at 0:00 on the video timeline): the voice, the music bed as ducked in the mix, and the real-SFX layer as heard in the mix. All three summed (then normalised to −14 LUFS) give the draft. Mute or rebalance any of them in an editor. |
| `output/thumbnail.png` | 1280×720 thumbnail: **McDONALD’S EMPIRE**, a plain unbranded restaurant with a "BILL #2 · TO: THE OPERATOR · RENT" receipt slapped on it, and the hook "they charge rent?" (source: `video/thumbnail.html`). |
| `output/captions/en.srt`, `es.srt`, `pt.srt`, `hi.srt` | captions in English (from the VO word timings), Spanish, Brazilian Portuguese and Hindi (translated per sentence from `captions/<lang>.txt`, spread over the same 292 cue timings by `tools/build_captions.py`; brand names stay in English). Upload: YouTube Studio → Subtitles → Add language → Upload file → With timing. |
| `output/chapters.txt` | YouTube chapters (paste into the description) |
| `output/transcript.txt` | the narration exactly as spoken |
| `audio/sfx_cue_sheet.json` | the real-SFX cue sheet (time, sound id, gain, high-pass) for re-editing with the real-sfx skill; `sfx_resolved_cues.json` / `sfx_cue_report.md` list the exact files placed |
| `video/` | the editable picture: `mcd.html` plus one file per scene (`s1.js` … `s8.js`). Every visual is a function of time, and cue times are tied to phrases in the real VO (`T("phrase")`), so edits stay in sync. |
| `script.md` | the supplied script, verbatim (citations and the "Before you render" notes included) |
| `narration/sceneN.txt` | the text sent to the voice, with headings, citations and production notes removed and the words unchanged |

## Voiceover
- ElevenLabs voice "Steven – Warm Explainer & Narrator", model `eleven_v4`, one take per scene, natural pace.
- `tools/build_timeline.py` checks that the Scribe transcript matches the script word for word before it builds the
  timeline, and it fails if any word is missing or changed. All 8 scenes passed, 1,810 words in total.
- Scenes are joined with 1.3 s gaps, and the end card holds 4.5 s after the last line. Total length: 10:18.

## How each requirement was met
1. **Hook (0:00).** It opens straight on a generic drive-thru: a car pulls up, a burger, "YOUR RECEIPT".
   - **BILL #2** is addressed **TO: FRANCHISE OPERATOR**, with "✗ not on the customer's receipt", and the operator figure is labelled FRANCHISE OPERATOR. It is then stamped RENT.
   - Operator ⇄ McDonald's Corporation: rent goes one way; "permission to use the name" and "use of the building" come the other way.
   - Hook overlay: **$10.4B** with **"in franchise rent revenue | FY2025"**, stamped **REVENUE ≠ PROFIT**, plus the source credit. Rent $10.4B vs royalties $6.0B bars, then the question.
2. **Intro (0:44).**
   - Callback to the airline video.
   - Three identical restaurants. Tags read "RUN BY McDONALD'S CORPORATION" and "RUN BY A FRANCHISEE", labelled "some / most" and **ILLUSTRATION · NOT THE ACTUAL MIX**; no ratio is invented.
   - The franchisee definition card, brand vs operator, and the two needs: ① permission, ② a place.
3. **Money flow (1:40).** Two colour-coded flows:
   - **THE CUSTOMER'S PURCHASE** (green): customer → the operator's SALES, minus ingredients, wages, utilities and equipment.
   - **THE FRANCHISEE'S PAYMENTS TO McDONALD'S** (red/amber): ROYALTY (licence) and RENT (property), "separate charges · both can be tied to sales".
   - Company-operated vs franchised cards: "the corporation's revenue" vs "the franchisee's sale", with "McDonald's records the fees it earns". The receipt has no RENT line, and the franchise agreement is redacted.
4. **Owned vs leased (2:58).**
   - The site checklist, and who pays for what.
   - The myth "McDonald's owns the land…" is stamped "doesn't have to own the land to charge rent".
   - Header: **TWO EXAMPLE ARRANGEMENTS — NOT EVERY McDONALD'S**.
     - **Location A:** land owned by McDonald's, rent → McDonald's.
     - **Location B:** landowner (someone else). McDonald's pays rent to the owner, and the operator pays rent → McDonald's (separate agreement): "pays rent and earns rent at the same time".
   - "On paper": money invested vs lease obligation.
   - Teaser chart: rent moves with sales, but has a floor.
5. **Rent example (4:31).**
   - Apartment rent vs the 10-K's "% of sales + minimum rent payments".
   - Header: **"Hypothetical terms — not McDonald’s pricing"**. Two cards side by side, **MONTH 1** and **MONTH 2**, each also tagged hypothetical.
   - Both cards show **Rent rate 10% of sales** and **Minimum rent $5,000** from the moment they appear until the scene moves on:
     - Month 1: $80,000 sales → $8,000 → **RENT: $8,000**.
     - Month 2: $40,000 sales → $4,000 → minimum applies → **RENT: $5,000**.
   - "rent only — not royalties, wages, food or other costs".
   - Stronger/weaker month bars with the dashed $5,000 minimum, **BASED ON SALES — NOT PROFIT**, and "not risk-free for McDonald's".
6. **FY2025 reveal (6:13).**
   - A 10-K page titled "Revenues from franchised restaurants": **Rent $10.442B, Royalties $6.018B, Initial fees $88M**.
   - Total: **$16.548B = FY2025 revenue from franchised restaurants**.
   - **63%** is labelled "rent's share of FY2025 revenue from franchised restaurants", with "≈ 63¢ of every $1 in this franchise revenue category". Then three ✗ lines: not your lunch dollar, not all McDonald's revenue, not $10B of profit.
   - "rent = revenue, before the costs McDonald's bears — including its own rent at leased sites".
   - Rent vs royalties with "rent > royalties by more than $4B".
   - The source credit **"McDonald’s Corporation FY2025 Form 10-K — Franchise Arrangements"** is on screen with the figures.
7. **End of the term (7:35).**
   - A 20-year timeline, then TERM ENDS.
   - "McDonald's keeps control of the property". Three outcome cards: **1 Renew** (a new agreement with the same operator), **2 New operator**, **3 Close**. They stay on screen through "where it is doesn't have to change".
   - Same address with a new operator; the name-only flip side.
   - **NOT EVERY McDONALD'S IS ON THIS DEAL**: company-operated stores / other franchise & licensing arrangements / conventional franchise (this video).
8. **Outro (9:08).**
   - YES; the right to run it + the place to run it.
   - The entrance and the road-to-window path; "a mile away?".
   - The real-estate myth is crossed out; burger business + property deal work together; the two receipts.
   - **End card**: the scripted question ("If you were opening a restaurant, which would you rather have:" with "a name everyone recognizes" or "the best spot in town" and "tell me which one you'd pick — and why"), then THE BUSINESS RECEIPT and **Subscribe**.

All figures come from the script. Rent revenue is never labelled profit. There are no real logos: no Golden Arches
shape anywhere, and "McDonald's" appears only as plain text on generic buildings. There is no footage of real
restaurants.

## Sound
- Music: the original synthesized bed (`tools/make_music.py`), −21 dB and side-chain ducked under the voice.
- SFX: real CC0 recordings from `../airlines-explainer/audio/sfx_real/` (credits in its `CREDITS.txt`), placed on the
  page's own cue list (`audio/sfx_events.json`, 205 events) with the real-sfx skill and the same sound map as Short 1.
  The levels are toned down for long form (cues 1 dB under the Short's reference); whooshes and buzzers sit under the voice.
- Levels: whooshes −4 dB, buzzers −8 dB, stamps/thuds −5 dB with a 140 Hz high-pass; 11 cues that sat on top of a word were lowered a further 2–9 dB after the critique pass.
- Final mix: `--voice-safe`, −14.7 LUFS integrated, true peak −1.2 dBTP.

## Shorts (vertical 1080×1920, 1×, original VO)

Five Shorts cut from the long-form draft, each rebuilt as its own 9:16 page in the same receipt world. House Shorts style:
the drama layer at full strength (`drama: 1`: whip pans, zoom punches, flashes, shakes, speed lines, whip-in opening),
**no camera rotation**, and real recorded CC0 sound effects. **Not published.**

| File (`output/shorts/`) | VO (long-form s) | Page |
|---|---|---|
| `01_mcdonalds_charges_rent.mp4` | 0.80–43.68 | `video/short01.html`: the hook. Bill #2 goes to the franchise operator, not the customer; it's rent, collected by McDonald's; $10.4B FY2025 rent revenue, stamped REVENUE ≠ PROFIT, with the source credit; rent > royalties; the question |
| `02_your_lunch_is_their_sale.mp4` | 101.57–139.09 | `video/short02.html`: lunch → the operator's sales → costs; royalty (licence) and rent (property), separate charges |
| `03_they_dont_have_to_own_the_land.mp4` | 212.46–263.52 | `video/short03.html`: the myth; "doesn't have to own the land to charge rent"; header **TWO EXAMPLE ARRANGEMENTS — NOT EVERY McDONALD'S** |
| `04_the_rent_has_a_floor.mp4` | 289.29–350.57 | `video/short04.html`: **"HYPOTHETICAL TERMS — NOT McDONALD’S PRICING" pinned on every frame**; both month cards show 10% and the $5,000 minimum from the moment they appear, and both are in view together at the end of the example |
| `05_10.4_billion_in_rent_isnt_profit.mp4` | 377.34–428.54 | `video/short05.html`: $10.442B / $6.018B / $88M, total labelled "FY2025 revenue from franchised restaurants", 63% labelled as rent's share of that category only, NOT $10B OF PROFIT; **source credit pinned on every frame** |

- `output/shorts/descriptions.txt`: a title and description for each.
- The picture and music start 0.5 s before the first word and run 1.4 s after the last one; the voice is never extended.
  Music is ducked under the voice like the long form.
- Pages use `video/kit9.js` / `kit9.css` / `shorts9.css` / `clip9.js` (the vertical kit from the airline Shorts), plus `video/mshorts.css` / `mshorts.js` and `mcd_art.js`.
- Render: `node tools/render_short.js shortNN.html <name>` (picture + VO + music, and the page's cue list as `audio/shorts/<name>_events.json`),
  then `python3 tools/short_sfx.py <name>` (real-sfx skill: same sound map and level tweaks as the long form, `--voice-safe`, −14 LUFS).
  Cue sheets and critiques: `audio/shorts/`. Check frames first: `node tools/snap9.js shortNN.html out.png <t> <t> ...`.

## Known nit
- In the rendered draft, the small "HYPOTHETICAL TERMS — NOT McDONALD’S PRICING" tag inside each month card is clipped by a few letters at the right edge (the full header above both cards is complete). Fixed in `video/s5.js`; it will be clean on the next render.

## Review checklist
- [ ] Narration: every word of the script, in order; no headings, citations or production notes read aloud
- [ ] Second bill: addressed to the franchise operator, not the customer
- [ ] Rent example: "Hypothetical terms — not McDonald’s pricing"; 10% and $5,000 minimum visible on both months
- [ ] FY2025: $10.442B / $6.018B / $88M; total labelled "FY2025 revenue from franchised restaurants"; 63% labelled as rent's share of that category; never "profit"
- [ ] Owned vs leased: labelled as two example arrangements, not every McDonald's
- [ ] Three end-of-term outcomes shown
- [ ] Labels on screen long enough to read; music and SFX under the voice
- [ ] No logos or Golden Arches shape

## Rebuild
```
python3 extract.py                    # narration/sceneN.txt from script.md
python3 tools/build_timeline.py       # needs audio/vo/sceneN.mp3 + timing/wordsN.json; checks the words
node tools/render.js 4                # output/.video.mp4 + output/sfx.json (≈ 18,500 frames)
python3 tools/make_base.py            # VO + ducked music -> output/.film_nosfx.mov, stems/vo.flac, stems/music.flac
# real SFX (real-sfx skill folder):
python3 scripts/from_cues.py <project>/audio/sfx_events.json --video <project>/output/.film_nosfx.mov \
  --map <project>/audio/sfx_sound_map.json --ui library --out <project>/audio/sfx_cue_sheet.json
python3 scripts/mix.py <project>/audio/sfx_cue_sheet.json --out <project>/output/mcdonalds_draft.mp4 --voice-safe --target-lufs -14
```
Preview any moment: `node tools/snap.js out.png - 5:30 6:12` (scene:offset or seconds); `video/mcd.html?scenes=5&t=300`
opens one scene in a browser (add `&play` to play it).
