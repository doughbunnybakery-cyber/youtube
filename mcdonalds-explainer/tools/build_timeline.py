"""VO word timings (timing/wordsN.json from ElevenLabs Scribe) -> one timeline.
Writes timing/timeline.json, video/words.js (for cue lookup in the page), output/captions.srt,
output/transcript.txt, output/chapters.txt, and audio/vo_full.wav (scenes placed on the timeline)."""
import json, pathlib, re, subprocess
ROOT = pathlib.Path(__file__).resolve().parent.parent
LEAD, GAP, TAIL = 0.8, 1.3, 4.5
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower().replace("’", "'"))
scenes = json.load(open(ROOT / "narration.json"))
t, out = LEAD, []
for s in scenes:
    n = s["scene"]
    words = [w for w in json.load(open(ROOT / f"timing/words{n}.json"))["words"] if w["type"] == "word"]
    script = " ".join(s["paras"]).replace("—", " ").split()
    said = [x for w in words for x in w["text"].replace("—", " ").split()]
    a, b = [norm(x) for x in script], [norm(x) for x in said]
    assert a == b, (n, [(i, x, y) for i, (x, y) in enumerate(zip(a, b)) if x != y][:5], len(a), len(b))
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", ROOT / f"audio/vo/scene{n}.mp3"]))
    out.append({"scene": n, "title": s["title"], "start": round(t, 3), "dur": round(dur, 3),
                "words": [{"w": w["text"], "s": round(t + w["start"], 3), "e": round(t + w["end"], 3)} for w in words]})
    t += dur + GAP
total = round(t - GAP + TAIL, 3)
json.dump({"total": total, "scenes": out}, open(ROOT / "timing/timeline.json", "w"), indent=0)
(ROOT / "video/words.js").write_text("window.TL = " + json.dumps({"total": total, "scenes": [{k: v for k, v in s.items()} for s in out]}) + ";\n")

# captions: break on sentence ends / commas / ~42 chars
def ts(x): h, r = divmod(x, 3600); m, s = divmod(r, 60); return f"{int(h):02}:{int(m):02}:{s:06.3f}".replace(".", ",")
cues = []
for s in out:
    cur = []
    for w in s["words"]:
        cur.append(w)
        txt = " ".join(x["w"] for x in cur)
        if w["w"][-1] in ".?!" or (w["w"][-1] in ",—:" and len(txt) > 24) or len(txt) > 42:
            cues.append((cur[0]["s"], cur[-1]["e"], txt)); cur = []
    if cur: cues.append((cur[0]["s"], cur[-1]["e"], " ".join(x["w"] for x in cur)))
(ROOT / "output").mkdir(exist_ok=True)
(ROOT / "output/captions.srt").write_text("".join(f"{i}\n{ts(a)} --> {ts(min(b + .25, cues[i][0] if i < len(cues) else b + .25))}\n{x}\n\n" for i, (a, b, x) in enumerate(cues, 1)))
(ROOT / "output/transcript.txt").write_text("\n\n".join("\n\n".join(sc["paras"]) for sc in scenes) + "\n")
ch = lambda x: f"{int(x // 60)}:{int(x % 60):02}"
(ROOT / "output/chapters.txt").write_text("".join(f"{ch(0 if i == 0 else s['start'] - .6)} {s['title']}\n" for i, s in enumerate(out)))
# full VO track on the timeline
args, fc = [], []
for i, s in enumerate(out):
    args += ["-i", str(ROOT / f"audio/vo/scene{s['scene']}.mp3")]
    ms = int(s["start"] * 1000); fc.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=mono,adelay={ms}[v{i}]")
fc.append("".join(f"[v{i}]" for i in range(len(out))) + f"amix=inputs={len(out)}:normalize=0,apad,atrim=end={total}[o]")
subprocess.run(["ffmpeg", "-v", "error", "-y", *args, "-filter_complex", ";".join(fc), "-map", "[o]", "-ar", "48000", str(ROOT / "audio/vo_full.wav")], check=True)
print("total", total, ch(total)); [print(s["scene"], s["start"], s["dur"]) for s in out]
print((ROOT / "output/chapters.txt").read_text())
