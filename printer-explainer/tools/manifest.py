"""scene_manifest.json: one entry per visual beat (3-6 s), all times from the final paced VO.
Usage: python3 tools/manifest.py [resolved_cues.json]"""
import json, pathlib, subprocess, sys, re
R = pathlib.Path(__file__).resolve().parent.parent
TL = json.load(open(R / "timing/timeline.json"))
D = json.loads(subprocess.check_output(["node", str(R / "tools/dump_page.js")]))
res = json.load(open(sys.argv[1]))["cues"] if len(sys.argv) > 1 else None
lv = json.load(open(R / "output/work/base_levels.json"))
words = [(w, sc["scene"], li, ln) for sc in TL["scenes"] for li, ln in enumerate(sc["lines"]) for w in ln["words"]]
# merge beats closer than 1.2 s (one visual beat); keep phrase-aligned order
B = sorted(D["beats"], key=lambda b: b["t"])
groups = []
for b in B:
    if groups and b["scene"] == groups[-1][0]["scene"] and b["t"] - groups[-1][0]["t"] < 1.2: groups[-1].append(b)
    else: groups.append([b])
cam = D["cam"]
def cam_desc(a, z):
    ks = [k for k in cam if a <= k[0] < z]
    if not ks: return "hold (slow push-in)"
    moves = [(k1, k2) for k1, k2 in zip(cam, cam[1:]) if a - .9 <= k2[0] < z and (abs(k2[1] - k1[1]) + abs(k2[2] - k1[2]) > 300)]
    if moves: return "camera travels to the next set (whip move with motion blur), then holds"
    zs = [k[3] for k in ks]; return f"hold, gentle reframe (zoom {min(zs):.2f}-{max(zs):.2f})"
out = []
scene_start = {s["scene"]: s["start"] for s in TL["scenes"]}; scene_end = {s["scene"]: s["end"] for s in TL["scenes"]}
for i, g in enumerate(groups):
    n = g[0]["scene"]; a = g[0]["t"] if i == 0 or groups[i - 1][0]["scene"] != n else g[0]["t"]
    if i == 0 or groups[i - 1][0]["scene"] != n: a = min(a, scene_start[n] - .3) if n > 1 else 0.0
    z = groups[i + 1][0]["t"] if i + 1 < len(groups) and groups[i + 1][0]["scene"] == n else (scene_start[n + 1] - .3 if n < 10 else TL["total"])
    if i + 1 < len(groups) and groups[i + 1][0]["scene"] != n: z = scene_start[n + 1] - .3 if n < 10 else TL["total"]
    if i + 1 < len(groups) and groups[i + 1][0]["scene"] != n and groups[i + 1][0]["scene"] > 1: pass
    vo = " ".join(w["w"] for w, *_ in words if a <= w["s"] < z)
    lines = {(sn, li): ln for w, sn, li, ln in words if a <= w["s"] < z}
    dl = ["gloomy, formal, darkly comic; natural pace (no time-stretch)"]
    for (sn, li), ln in lines.items():
        if ln.get("warn") and a <= ln["start"] < z: dl.append("0.3-0.6 s pause before this warning")
        if ln.get("calc"): dl.append("0.3-0.6 s pause before the first number of the calculation; no cutaway mid-calculation")
        if ln.get("final"): dl.append("final line: delivered over silence (music dropped)")
    sfx = sorted({c["name"] for c in D["sfx"] if a <= c["t"] < z}) if not res else sorted({re.sub(r" x[\d.]+$", "", c["label"]) for c in res if a <= c["t"] < z})
    first = i == 0 or groups[i - 1][0]["scene"] != n
    trans = "cold open (fade from black is not used: starts on the receipt)" if i == 0 else ("scene change: camera travels to a new set" if first else "in-set: elements enter on the phrase (pop / drop / slam)")
    if z >= TL["total"] - .01: trans = "cut-free hold into the end card after “forty-nine”"
    out.append({"id": f"S{n:02d}-B{sum(1 for x in out if x['id'].startswith(f'S{n:02d}')) + 1:02d}", "start": round(a, 2), "end": round(z, 2),
        "vo_speaker": "NARRATOR", "vo_text": vo, "delivery": "; ".join(dict.fromkeys(dl)),
        "visual": " + ".join(dict.fromkeys(b["visual"] for b in g)), "on_screen_text": " | ".join(dict.fromkeys(b["text"] for b in g if b["text"])),
        "camera": cam_desc(a, z), "sfx": sfx,
        "music": "none: music dropped for the sign's final line" if a >= lv["music_cut"] - .01 else f"original synthesized bed (A minor, 76 BPM), {abs(lv['music_gain_db']) and 18:.0f} LU under the voice",
        "transition": trans})
# fix the last beat before the music cut (it spans the cut)
for o in out:
    if o["start"] < lv["music_cut"] < o["end"]: o["music"] = f"original bed ~18 LU under the voice; cut to silence at {lv['music_cut']:.2f} s, before the final line"
# end card (requested): the final sign shot holds (no narration) to 8:00 under the last bars of the music bed
END = 480.0
out.append({"id": "S10-END", "start": round(TL["total"], 2), "end": END, "vo_speaker": "NARRATOR", "vo_text": "", "delivery": "no narration",
    "visual": "end card: hold on the turned sign ($49 / $42 at the same size), YOU and the customer with the full receipt", "on_screen_text": "PRINTER $49 · REPLACEMENT INK $42 | FICTIONAL PRICES",
    "camera": "static hold", "sfx": [], "music": "last bars of the original bed return softly (fade in 0.5 s, fade out 2.5 s), same level as the bed", "transition": "cut to black at 8:00"})
json.dump(out, open(R / "output/scene_manifest.json", "w"), indent=1, ensure_ascii=False)
d = [o["end"] - o["start"] for o in out]
print(len(out), "beats; duration min/median/max", round(min(d), 2), sorted(d)[len(d) // 2], round(max(d), 2))
print("longer than 6 s:", [(o["id"], round(o["end"] - o["start"], 1)) for o in out if o["end"] - o["start"] > 6])
