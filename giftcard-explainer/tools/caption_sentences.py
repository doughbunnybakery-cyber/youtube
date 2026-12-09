"""Group output/captions.srt cues into whole sentences -> captions/sentences.json
[{id, start, end, cues:[[start,end,text]...], text}]. Translations are done per sentence so word order can change."""
import json, re, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
blocks = re.split(r"\n\s*\n", (R / "output/captions.srt").read_text().strip())
cues = []
for b in blocks:
    L = b.splitlines(); a, z = L[1].split(" --> "); cues.append([a, z, " ".join(L[2:])])
sents, cur = [], []
for c in cues:
    cur.append(c)
    if re.search(r"[.?!][”\"’)]*$", c[2]):
        sents.append(cur); cur = []
if cur: sents.append(cur)
out = [{"id": i, "start": s[0][0], "end": s[-1][1], "cues": s, "text": " ".join(c[2] for c in s)} for i, s in enumerate(sents)]
(R / "captions/sentences.json").write_text(json.dumps(out, ensure_ascii=False, indent=1))
(R / "captions/sentences_en.txt").write_text("\n".join(f"{o['id']}\t{o['text']}" for o in out) + "\n")
print(len(out), "sentences from", len(cues), "cues")
