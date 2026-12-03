"""Final soundtrack + mux: VO (audio/vo_full.wav) + music bed ducked under the voice + the page's simple SFX.
Usage: python3 tools/mix.py  -> output/airlines_draft.mp4 (needs output/.video.mp4 and output/sfx.json from render.js)"""
import json, pathlib, subprocess
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "output"
total = json.load(open(ROOT / "timing/timeline.json"))["total"]
music = ROOT / "audio/music_bed.wav"
if not music.exists():
    subprocess.run(["python3", str(ROOT / "tools/make_music.py"), str(int(total) + 5), str(music)], check=True)
sfx = [c for c in json.load(open(OUT / "sfx.json")) if 0 <= c["t"] < total]
inp = ["-i", str(ROOT / "audio/vo_full.wav"), "-i", str(music)]
fc = ["[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[vo][key]",
      # music: well below the voice, ducked further while he speaks, fades in/out
      f"[1:a]aresample=48000,aformat=channel_layouts=stereo,atrim=end={total},volume=-21dB,afade=t=in:d=2,afade=t=out:st={total - 4}:d=4[m0]",
      "[m0][key]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[mus]"]
for i, c in enumerate(sfx):
    inp += ["-i", str(ROOT / f"audio/sfx/{c['name']}.wav")]
    ms = int(c["t"] * 1000)
    fc.append(f"[{i + 2}:a]aresample=48000,aformat=channel_layouts=stereo,volume={c['db'] + 2}dB,adelay={ms}|{ms}[s{i}]")
fc.append("[vo][mus]" + "".join(f"[s{i}]" for i in range(len(sfx))) + f"amix=inputs={len(sfx) + 2}:normalize=0:duration=first,apad,atrim=end={total},"
          "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[out]")
(OUT / ".fc.txt").write_text(";".join(fc))
subprocess.run(["ffmpeg", "-v", "error", "-y", *inp, "-filter_complex_script", str(OUT / ".fc.txt"), "-map", "[out]", "-c:a", "aac", "-b:a", "192k", str(OUT / ".audio.m4a")], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(OUT / ".video.mp4"), "-i", str(OUT / ".audio.m4a"), "-map", "0:v", "-map", "1:a", "-c", "copy",
                "-t", f"{total:.3f}", "-movflags", "+faststart", str(OUT / "airlines_draft.mp4")], check=True)
print(len(sfx), "sound effects; wrote output/airlines_draft.mp4")
