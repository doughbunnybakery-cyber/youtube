"""output/sfx.json (the page's own cue list) -> audio/sfx_events.json for the real-sfx skill.
g = min(1, 10**((db+15)/20)); the biggest stamps (db <= -12) also get a low 'hit' at g .4 (drama big moments)."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
cues = json.load(open(R / "output/sfx.json"))
ev = []
for c in cues:
    ev.append({"t": round(c["t"], 3), "type": c["name"], "g": round(min(1, 10 ** ((c["db"] + 15) / 20)), 3)})
    if c["name"] == "stamp" and c["db"] <= -12: ev.append({"t": round(c["t"] + .01, 3), "type": "hit", "g": .4})
ev.sort(key=lambda e: e["t"])
json.dump(ev, open(R / "audio/sfx_events.json", "w"), indent=0)
print(len(ev), "events")
