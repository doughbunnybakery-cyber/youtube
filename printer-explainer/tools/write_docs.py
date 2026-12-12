"""upload_description.txt (real chapter times from the final timeline) — never uploaded or published by this project."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
TL = json.load(open(R / "timing/timeline.json"))
S = TL["scenes"]
# chapters: scene starts (first word, rounded down). Scene 5 (4.5 s) is folded into scene 6 so chapters stay >= 10 s apart.
ch = [(0, "The warning")]
names = {2: "The price cut", 3: "The second sale", 4: "The whiteboard", 5: "The sound, and where the ink went", 7: "The box promise",
         8: "The rewind: when the $49 printer loses", 9: "Who it is cheaper for", 10: "The new sign"}
for n, name in names.items(): ch.append((int(S[n - 1]["lines"][0]["start"] - .3), name))
gaps = [b[0] - a[0] for a, b in zip(ch, ch[1:])]; assert min(gaps) >= 10, gaps
fmt = lambda x: f"{x // 60}:{x % 60:02d}"
txt = f"""Why Your Cheap Printer Gets Expensive

A $49 printer flies off the shelf. Then the customer comes back for ink. A gloomy, formal and slightly unfair investigation into the
second price on the sign: the razor-and-blades model, why revenue is not profit, ink used for printhead maintenance on some inkjets,
what a page-yield estimate does (and does not) promise, and, in a made-up example, the point where the cheap printer stops being cheaper.

Chapters
""" + "\n".join(f"{fmt(t)} {n}" for t, n in ch) + """

All prices, characters and events in this video are fictional. The $49 vs $119 comparison is hypothetical: it counts the printer
plus the same number of replacement ink sets, excludes all other costs, and is illustrative only. "Bait" is satire. No real company or product is named or depicted.

Sources
Consumer Reports, "Why Is Printer Ink So Expensive?"
https://www.consumerreports.org/electronics-computers/printers/why-is-printer-ink-so-expensive-a2101590645/
Consumer Reports, "The High Cost of Wasted Printer Ink"
https://www.consumerreports.org/printers/the-high-cost-of-wasted-printer-ink/
"""
(R / "output/upload_description.txt").write_text(txt)
print(txt)
