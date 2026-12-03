"""Script -> narration-only text per scene (narration/sceneN.txt, narration.json).
Drops headings, the title/thumbnail/runtime notes, markdown links and the citation markers glued to
sentence ends (e.g. 'away.delta+1', 'things.q4cdn+1'). Words are otherwise unchanged."""
import json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent
src = (ROOT / "script.md").read_text()
body = src.split("## Voiceover script", 1)[1]
scenes = re.split(r"^### Scene \d+ — .*$", body, flags=re.M)[1:]
titles = re.findall(r"^### Scene \d+ — (.*)$", body, flags=re.M)
CITE = r"(?:delta|vanderbilt|q4cdn|fintechlawblog)(?:\+\d+)?"
out = []
for i, (title, txt) in enumerate(zip(titles, scenes), 1):
    paras = []
    for p in [p.strip() for p in txt.strip().split("\n\n") if p.strip()]:
        p = re.sub(r"\[[^\]]*\]\([^)]*\)", "", p)                 # markdown citation links
        p = re.sub(r"([.!?”\"’])" + CITE + r"(?=\s|$)", r"\1", p)  # glued citation markers
        p = re.sub(r"\s+", " ", p).strip()
        assert not re.search(CITE + r"\b", p), p
        paras.append(p)
    (ROOT / "narration" / f"scene{i}.txt").write_text("\n\n".join(paras) + "\n")
    out.append({"scene": i, "title": title, "paras": paras, "chars": sum(map(len, paras))})
(ROOT / "narration.json").write_text(json.dumps(out, indent=1, ensure_ascii=False))
for s in out: print(s["scene"], s["chars"], s["title"])
print("total chars", sum(s["chars"] for s in out), "words", sum(len(" ".join(s["paras"]).split()) for s in out))
