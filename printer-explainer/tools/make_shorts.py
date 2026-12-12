"""Five vertical Shorts: continuous extracts of existing narration + scenes (no new narration or story shots).
Picture: the same scene code rendered in its vertical recomposition (?v=1), hook title from frame 0.
Sound: the matching span of the finished long-form mix, re-normalised to -14 LUFS.
Usage: python3 tools/make_shorts.py MASTER_AUDIO.wav [names...]"""
import json, pathlib, subprocess, sys, re
R = pathlib.Path(__file__).resolve().parent.parent
TL = json.load(open(R / "timing/timeline.json")); N = json.load(open(R / "narration.json"))
master = sys.argv[1]; only = sys.argv[2:]; VIDEO_ONLY = master == "--video-only"
allw = [w for s in TL["scenes"] for l in s["lines"] for w in l["words"]]
spans = {}
for c in N["clips"]:
    sc = TL["scenes"][c["scene"] - 1]; first, last = sc["lines"][c["first"] - 1], sc["lines"][c["last"] - 1]
    i0 = allw.index(first["words"][0]); i1 = allw.index(last["words"][-1])
    a = max(first["start"] - .35, (allw[i0 - 1]["e"] + .05) if i0 else 0)
    b = min(last["end"] + .35, (allw[i1 + 1]["s"] - .05) if i1 + 1 < len(allw) else TL["total"])
    a, b = round(round(a * 30) / 30, 3), round(round(b * 30) / 30, 3)
    spans[c["name"]] = {"a": a, "b": b, "scene": c["scene"], "hook": c["hook"], "lines": [c["first"], c["last"]]}
json.dump(spans, open(R / "output/work/short_spans.json", "w"), indent=1)
for name, s in spans.items():
    if only and name not in only: continue
    vid = R / f"output/work/{name}_v.mp4"
    if not vid.exists(): subprocess.run(["node", str(R / "tools/render.js"), str(vid), "3", str(s["a"]), str(s["b"]), "1", str(s["scene"]), s["hook"], f"{s['a']},{s['b']}"], check=True)
    if VIDEO_ONLY: continue
    d = s["b"] - s["a"]
    # sound: same span of the finished mix; short fades at the cut points; loudness -14 LUFS, true peak <= -2.0 dBTP (two-pass)
    pre = f"atrim=start={s['a']}:end={s['b']},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={d - .06:.3f}:d=0.06"
    m = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", master, "-af", pre + ",loudnorm=I=-14:TP=-2.0:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
    ln = f"loudnorm=I=-14:TP=-2.0:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(vid), "-i", master, "-filter_complex", f"[1:a]{pre},{ln},aresample=48000[a]",
                    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-t", f"{d:.3f}", "-movflags", "+faststart",
                    str(R / f"output/{name}.mp4")], check=True)
    print(name, s, "done")
