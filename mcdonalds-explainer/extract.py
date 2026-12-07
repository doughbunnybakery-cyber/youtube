"""Script -> narration-only text per scene (narration/sceneN.txt, narration.json).
Drops the title/thumbnail/production notes, the numbered section headings, the "Before you render" notes and the
[[sec](…)] citation links. Words are otherwise unchanged."""
import json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent
src = (ROOT / "script.md").read_text()
body = src.split("Before you render", 1)[0]
heads = list(re.finditer(r"^(\d)\. (.*)$", body, flags=re.M))
(ROOT / "narration").mkdir(exist_ok=True)
out = []
for i, h in enumerate(heads):
    txt = body[h.end(): heads[i + 1].start() if i + 1 < len(heads) else len(body)]
    paras = []
    for p in [p.strip() for p in txt.strip().split("\n") if p.strip()]:
        p = re.sub(r"\[\[[^\]]*\]\([^)]*\)\]", "", p)   # [[sec](url)] citations
        p = re.sub(r"\s+", " ", p).strip()
        assert "sec.gov" not in p and "[[" not in p, p
        paras.append(p)
    n = int(h.group(1))
    (ROOT / "narration" / f"scene{n}.txt").write_text("\n\n".join(paras) + "\n")
    out.append({"scene": n, "title": h.group(2), "paras": paras, "chars": sum(map(len, paras))})
(ROOT / "narration.json").write_text(json.dumps(out, indent=1, ensure_ascii=False))
for s in out: print(s["scene"], s["chars"], len(" ".join(s["paras"]).split()), s["title"])
print("total chars", sum(s["chars"] for s in out), "words", sum(len(" ".join(s["paras"]).split()) for s in out))
