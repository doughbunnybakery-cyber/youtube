# Why Airlines Care So Much About Credit Cards (draft for review)

A faceless 16:9 explainer for The Business Receipt, in the same receipt-world look as the Costco Shorts:
a dark grid mat the camera travels across, ivory receipt paper, Fraunces numbers, Caveat handwriting,
JetBrains Mono receipts, and the original simple synthesized sound effects.
**This is a draft for review. Nothing has been published.**

| File | What it is |
|---|---|
| `output/airlines_draft_review.mp4` | **the draft to watch**: 1920×1080, 30 fps, 10:20, VO + music bed + SFX, about −14 LUFS. This is a smaller review encode (76 MB, film grain smoothed); the full-quality master `output/airlines_draft.mp4` (307 MB) is over GitHub's file limit, so it isn't in the repo. Rebuild it with the steps below. |
| `output/thumbnail.png` | 1280×720 thumbnail v2: "MILES FOR SALE", a plain jet with a "$???" price tag hanging over a large credit card, and the hook "who's paying them?" (source: `video/thumbnail.html`). The first version is kept as `output/thumbnail_v1.png` for A/B testing. |
| `output/captions.srt` | captions from the VO word timings |
| `output/chapters.txt` | YouTube chapters (paste into the description) |
| `output/transcript.txt` | the narration exactly as spoken |
| `script.md` | the supplied script, verbatim (headings and citation markers included) |
| `narration/sceneN.txt` | the narration text sent to the voice: headings, `delta+1`-style markers and `[q4cdn](…)` links removed, words unchanged |

## Voiceover
ElevenLabs, voice "Steven – Warm Explainer & Narrator", model `eleven_v4`, one take per scene, conversational read
(no added pauses). `tools/build_timeline.py` checks that the transcribed words match the script word-for-word
before building the timeline (it fails if any word is missing or changed). Scenes are joined with 1.3 s gaps;
the end card holds 4.5 s after the last line.

## Scene map (what each requirement became)
1. **Checkout** (0:00): eggs and coffee, card tap, "+ miles earned" notification. `$8.2B` counts up on
   "eight point two billion", labelled **FY2025 compensation from American Express**, stamped **≠ PROFIT** and
   **≠ TICKET SALES**, with the source label.
2. **Two receipts** (1:03): Receipt 1 = shopper / store / card issuer (card payment, charge on your account,
   "fee to accept the card" with no amount). The store never connects to Delta, and the receipt says "DELTA: NOT ON
   THIS RECEIPT". Receipt 2 = American Express ⇄ Delta marketing agreement (miles one way, payment the other,
   no amount), which also covers the brand and certain travel benefits. The miles reward is a separate box.
3. **Why Amex buys miles** (2:16): two cards, co-branded = both names; merchant fees / annual fees *on cards that
   charge them* / interest *from customers who carry a balance*, stamped **NOT EVERY CARDHOLDER PAYS ALL THREE**;
   issuer costs; everyday spending; drawer vs. wallet.
4. **Why Delta sells miles** (3:42): timing; two travelers comparing the same flight, labelled
   **ILLUSTRATION · ONE EXAMPLE, NOT ALL CARDHOLDERS**; "NOT LOCKED IN"; what each partner brings.
5. **Timing** (4:58): allocation across travel / brand / benefits (equal boxes, marked not to scale); deferred
   revenue for the travel portion only; **Partner pays → Future travel obligation → Passenger flies**, with
   "only the travel portion waits for the flight"; cash ≠ revenue ≠ profit; $8.2B = rewards, benefits, rights.
6. **Redemption examples** (6:39): Example A / Example B side by side. Every card and the header say
   **HYPOTHETICAL — NOT DELTA PRICING**: $300 cash fare, $20 award taxes & fees, $280 saved,
   20,000 mi = 1.4¢/mile, 40,000 mi = 0.7¢/mile.
7. **The headline number** (8:08): $8.2B, FY2025, up approximately 11%, the source label, three things it doesn't
   tell us, **Partnership compensation ≠ profit**, and the store-receipt analogy. There's no pie chart and no
   "slice of revenue".
8. **Back at the checkout + end card** (9:21): the same counter; Store – You – American Express – Delta linked
   in a row (Delta links only to American Express); a ticket vs. a card; seat 24A vs. American Express.
   The **end card** (from the comment question to the end, ~20 s) has the comment question, three answer chips,
   and a dashed "NEXT UP" McDonald's tile you can cover with a YouTube end-screen video element.

## Review checklist
- [ ] Narration: every word of the script, in order; no headings, citations or links read aloud
- [ ] $8.2B is always "compensation from American Express", never profit or ticket sales, never a revenue slice
- [ ] Scene 2: no store→Delta payment arrow, no swipe-fee or per-mile amount
- [ ] Scene 6: both examples visibly HYPOTHETICAL — NOT DELTA PRICING; figures match the script
- [ ] Labels on screen long enough to read; music sits under the voice
- [ ] No real logos (cards are a generic "AIRLINE CARD"; company names appear as plain text only)
- [ ] Thumbnail text: MILES FOR SALE

## Rebuild
```bash
cd airlines-explainer
python3 tools/make_sfx.py            # audio/sfx/*.wav
python3 tools/build_timeline.py      # timeline, captions, chapters, audio/vo_full.wav
node tools/render.js 3               # output/.video.mp4 + output/sfx.json (≈10 min on 3 workers)
python3 tools/mix.py                 # output/airlines_draft.mp4
node tools/snap.js out.png scenes=2,6 2:10 6:20   # contact sheets of any moments
```
Preview a scene live: open `video/airlines.html?scenes=6&t=420&play`.

## Captions in other languages

`output/captions/<code>.srt`: Spanish (es), Portuguese/Brazil (pt), French (fr), German (de), Hindi (hi), Indonesian (id),
Japanese (ja), Arabic (ar). Same 298 cue timings as the English `output/captions.srt`. Translated titles are in
`output/captions/titles.txt`. Brand names (Delta, American Express, SkyMiles, The Business Receipt) stay in English and
every figure keeps its value; the hypothetical example's numbers are unchanged.

How they're made: `tools/caption_sentences.py` groups the English cues into 146 sentences (`captions/sentences.json`);
each language is a sentence-per-line file `captions/<code>.txt`; `tools/build_captions.py` spreads each translated
sentence back over the English cue timings (Japanese breaks only at phrase boundaries). The translations were written
in this session, not by a professional translator, so a native speaker's spot-check is worthwhile before upload.

Upload: YouTube Studio → Subtitles → Add language → Upload file → With timing.

## Shorts (vertical 1080×1920, 1×, original VO)

Five Shorts cut from the long-form draft, each rebuilt as its own 9:16 page in the same receipt world (dark grid mat,
ivory paper, Fraunces / Caveat / JetBrains Mono, the original simple SFX). No captions burned in.

| File (`output/shorts/`) | VO (long-form s) | Page |
|---|---|---|
| `01_who_paid_delta_for_your_miles.mp4` | 0.80–56.45 | `video/short01.html` |
| `02_your_card_purchase_is_two_transactions.mp4` | 59.68–133.46 | `video/short02.html` |
| `03_which_card_would_you_pull_out.mp4` | 137.07–170.95 | `video/short03.html` |
| `04_same_flight_half_the_value.mp4` | 409.14–479.06 | `video/short04.html` (pinned "HYPOTHETICAL — NOT DELTA PRICING" on every frame) |
| `05_8.2_billion_isnt_profit.mp4` | 491.37–546.57 | `video/short05.html` |

- The VO is cut exactly at word boundaries and never extended; picture and music run ~0.4 s before and ~1.3 s after
  so the Shorts don't start or stop on a hard cut. Mixed like the long-form: music ducked under the voice, −14 LUFS.
- Pages use `video/kit9.js` / `kit9.css` (the Costco Shorts kit), `video/shorts9.css`, and `video/clip9.js`
  (`Clip(A, B)` sets the window; `T("phrase")` places cues on the real word timings).
- Render: `node tools/render_short.js shortNN.html <name>` (`AUDIO_ONLY=1` remixes sound only).
  Check frames first: `node tools/snap9.js shortNN.html out.png <t> [t ...]`.

## House style for future videos (reference)

Agreed after Short 1 (`output/shorts/01c_who_paid_delta_for_your_miles_real_sfx.mp4` is the model):
- **Shorts:** the dramatic style at full strength, meaning whip pans, zoom punches, flashes, bigger shakes, speed lines on the
  biggest reveals and a whip-in opening, with **no camera rotation**, and **real recorded sound effects**, not synthesized ones.
- **Long form:** the same style toned down a little (about 60% strength), also with real sound effects.
- How: `video/drama.js` is an opt-in layer for both kits. Add `<script src="drama.js"></script>` before the kit and pass
  `Kit({ A, drama: 1 })` for a Short or `drama: .6` for the long form. It reads the moments a page already marks (`hit()`,
  slam entrances, buzz/coin/ding cues) and never changes text, figures or timing. Without `drama`, the kits behave exactly as before.
- Real sound effects: 40 CC0 recordings in `audio/sfx_real/` (credits in `CREDITS.txt`; found via Openverse), placed on a page's cue list
  with the real-sfx skill. Short 1's cue sheet and sound map are in `audio/sfx_real/short01b_*.json`. Level tweaks that
  worked: whooshes −4 dB, buzzers −8 dB under the voice, booms −5 dB with a 70 Hz high-pass, stamps and thuds −4 to −6 dB with a 140 Hz high-pass,
  risers placed to peak on their boom.
