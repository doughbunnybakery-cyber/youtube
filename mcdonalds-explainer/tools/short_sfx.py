"""Real recorded SFX on a rendered Short (house style), with the real-sfx skill.
Usage: python3 tools/short_sfx.py <name>   (after node tools/render_short.js shortNN.html <name>)
-> output/shorts/<name>.mp4 (-14 LUFS, voice-safe), audio/shorts/<name>_cue_sheet.json, critique in audio/shorts/<name>_critique.txt"""
import pathlib, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
SK = pathlib.Path("/root/.claude/skills/synced/ae78b388-abbd-4b93-ba94-7825c23f73b2_4318cae5-d821-4ae5-b514-a37515b3da07/real-sfx")
name = sys.argv[1]
ev, sheet = ROOT / f"audio/shorts/{name}_events.json", ROOT / f"audio/shorts/{name}_cue_sheet.json"
base, out = ROOT / f"output/shorts/.{name}_nosfx.mov", ROOT / f"output/shorts/{name}.mp4"
run = lambda *a: subprocess.run(["python3", *map(str, a)], cwd=SK, check=True)
run("scripts/from_cues.py", ev, "--video", base, "--map", ROOT / "audio/sfx_sound_map.json", "--ui", "library", "--out", sheet)
for role, db in (("whoosh", -4), ("error", -8), ("hit", -5)):   # a role a Short doesn't use is skipped
    subprocess.run(["python3", "scripts/sheet.py", "gain", str(sheet), "--role", role, f"--db={db}"], cwd=SK)
import json
s = json.load(open(sheet))
for c in s["cues"]:
    if c.get("role") == "hit": c["highpass"] = 140
json.dump(s, open(sheet, "w"), indent=1)
res = out.with_name(f"{name}_resolved_cues.json"); trk = out.with_name(f"{name}_sfx_track.wav")
def mix_and_critique():
    run("scripts/mix.py", sheet, "--out", out, "--voice-safe", "--target-lufs", "-14")
    c = subprocess.run(["python3", "scripts/critique.py", str(res), str(trk)], cwd=SK, capture_output=True, text=True)
    return c.stdout + c.stderr
crit = mix_and_critique()
# one refinement pass, as on the long form: lower each cue the critique finds on top of a word (by its suggestion, at most 9 dB)
# and each sound that piles onto the low end (by half its suggestion, at most 6 dB), then mix again
import re
edits = []
for t, lab, db in re.findall(r"^\s+([\d.]+)s\s+1 sound\(s\)\s+'([^']+)'.*?lower by (\d+) dB", crit, re.M):
    edits.append((float(t), lab, min(9, int(db))))
for lab, t, db in re.findall(r"low end: '([^']+)' at ([\d.]+)s .*?lower it (\d+) dB", crit):
    edits.append((float(t), lab, min(6, int(db) // 2)))
done = {}
for t, lab, db in edits:
    k = (t, lab)
    if done.get(k, 0) >= db: continue
    r = subprocess.run(["python3", "scripts/sheet.py", "gain", str(sheet), "--at", f"{t:.2f}", "--label", lab, f"--db={-(db - done.get(k, 0))}"], cwd=SK)
    if r.returncode == 0: done[k] = db
if done:
    crit = "first pass lowered: " + ", ".join(f"{lab} @{t:.2f}s -{db} dB" for (t, lab), db in done.items()) + "\n\n" + mix_and_critique()
(ROOT / f"audio/shorts/{name}_critique.txt").write_text(crit)
for f in (res, out.with_name(f"{name}_cue_report.md")):
    f.replace(ROOT / "audio/shorts" / f.name)
print(crit[-2500:])
