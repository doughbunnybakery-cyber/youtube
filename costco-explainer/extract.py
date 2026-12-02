"""Extract narration-only paragraphs from script.md: skips headings, metadata lines,
italic visual notes; strips citation links and markdown emphasis."""
import re, json, pathlib
src = pathlib.Path(__file__).with_name("script.md").read_text()
scenes, cur = [], None
for block in re.split(r"\n\s*\n", src):
    b = block.strip()
    m = re.match(r"### Scene (\d+) — (.+)", b)
    if m:
        cur = {"id": int(m[1]), "title": m[2], "paragraphs": []}; scenes.append(cur); continue
    if cur is None or b.startswith("*Visual") or b.startswith("#"): continue
    b = re.sub(r"\s*\[[^\]]+\]\([^)]+\)", "", b)      # citation links
    b = re.sub(r"\*([^*]+)\*", r"\1", b)              # *emphasis*
    cur["paragraphs"].append(b.strip())
out = pathlib.Path(__file__).with_name("narration")
for s in scenes:
    (out / f"scene{s['id']}.txt").write_text("\n\n".join(s["paragraphs"]) + "\n")
(out / "narration.json").write_text(json.dumps(scenes, indent=2, ensure_ascii=False))
tot = sum(len("\n\n".join(s["paragraphs"])) for s in scenes)
words = sum(len(p.split()) for s in scenes for p in s["paragraphs"])
for s in scenes: print(s["id"], len("\n\n".join(s["paragraphs"])), "chars", len(s["paragraphs"]), "paras")
print("total chars", tot, "words", words, "-> min at 150wpm:", round(words/150,1))
