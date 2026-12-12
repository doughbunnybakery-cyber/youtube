"""OUT.meta.json (the page's own cue list: K.sfx + drama swishes) -> audio/sfx_events.json for the real-sfx skill.
g = min(1, 10**((db+15)/20)); stamps at db <= -12 also get a low 'hit' at g .4."""
import json, pathlib, sys
R = pathlib.Path(__file__).resolve().parent.parent
meta = json.load(open(sys.argv[1] if len(sys.argv) > 1 else R / "output/work/wide_video.meta.json"))
end = meta["total"] - .15
ev = []
for c in meta["sfx"]:
    if c["t"] < 0 or c["t"] > end: continue
    ev.append({"t": round(c["t"], 3), "type": c["name"], "g": round(min(1, 10 ** ((c["db"] + 15) / 20)), 3)})
    if c["name"] == "stamp" and c["db"] <= -12: ev.append({"t": round(c["t"] + .01, 3), "type": "hit", "g": .4})
ev.sort(key=lambda e: e["t"])
json.dump(ev, open(R / "audio/sfx_events.json", "w"), indent=0)
print(len(ev), "events")
