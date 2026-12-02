"""Mix the soundtrack: VO scenes placed at their timeline positions + music bed ducked under the voice.

Needs audio/vo/scene1.mp3 … scene6.mp3 (download from the ElevenLabs flow listed in
timing/elevenlabs_sources.json). Without them, writes a music-only bed so the picture can be reviewed.
Output: output/soundtrack.wav (−14 LUFS integrated, YouTube's playback target).
"""
import json, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
tl = json.loads((ROOT / "timeline.json").read_text())
dur = tl["duration"]
music = ROOT / "audio/music_bed.wav"
(ROOT / "audio/vo").mkdir(parents=True, exist_ok=True)
(ROOT / "output").mkdir(exist_ok=True)
subprocess.run([sys.executable, str(ROOT / "tools/make_music.py"), str(dur), str(music)], check=True)

vo = [ROOT / f"audio/vo/scene{s['id']}.mp3" for s in tl["scenes"]]
have_vo = all(p.exists() for p in vo)
out = ROOT / "output/soundtrack.wav"
MUSIC_DB = -24  # music sits well under the voice even before ducking

if have_vo:
    inputs, chains = [], []
    for i, (s, p) in enumerate(zip(tl["scenes"], vo)):
        inputs += ["-i", str(p)]
        ms = int(round(s["vo_start"] * 1000))
        chains.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{i}]")
    n = len(vo)
    inputs += ["-i", str(music)]
    fc = ";".join(chains)
    fc += ";" + "".join(f"[v{i}]" for i in range(n)) + f"amix=inputs={n}:normalize=0,apad=whole_dur={dur}[vo]"
    fc += ";[vo]asplit=2[vo1][vokey]"
    fc += f";[{n}:a]aresample=48000,volume={MUSIC_DB}dB[mus]"
    fc += ";[mus][vokey]sidechaincompress=threshold=0.02:ratio=6:attack=40:release=600[duck]"
    fc += ";[vo1][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]"
    cmd = ["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", fc, "-map", "[out]", "-t", str(dur), "-ar", "48000", str(out)]
else:
    missing = [p.name for p in vo if not p.exists()]
    print("VO missing:", ", ".join(missing), "-> writing music-only bed for picture review")
    cmd = ["ffmpeg", "-v", "error", "-y", "-i", str(music), "-af", f"volume={MUSIC_DB + 8}dB", "-ar", "48000", "-t", str(dur), str(out)]
subprocess.run(cmd, check=True)
print("wrote", out.relative_to(ROOT), "(with voiceover)" if have_vo else "(music only)")
