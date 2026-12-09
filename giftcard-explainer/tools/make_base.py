"""Base soundtrack + mux, before the sound effects: VO (audio/vo_full.wav) + music bed ducked under the voice.
Usage: python3 tools/make_base.py  -> output/.film_nosfx.mov (video copied, PCM audio) and output/stems/{vo,music}.flac
The real recorded SFX go on top with the real-sfx skill (see README, "Rebuild")."""
import json, pathlib, subprocess
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "output"; (OUT / "stems").mkdir(parents=True, exist_ok=True)
total = json.load(open(ROOT / "timing/timeline.json"))["total"]
music = ROOT / "audio/music_bed.wav"
if not music.exists():
    subprocess.run(["python3", str(ROOT / "tools/make_music.py"), str(int(total) + 5), str(music)], check=True)
fc = ("[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[vo][key];"
      # music: well below the voice (-21 dB), ducked further while he speaks, fades in/out
      f"[1:a]aresample=48000,aformat=channel_layouts=stereo,atrim=end={total},volume=-21dB,afade=t=in:d=2,afade=t=out:st={total - 4}:d=4[m0];"
      "[m0][key]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400,asplit=2[mus][mss];"
      f"[vo][mus]amix=inputs=2:normalize=0:duration=first,apad,atrim=end={total}[out]")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(ROOT / "audio/vo_full.wav"), "-i", str(music), "-filter_complex", fc,
                "-map", "[out]", str(OUT / ".base.wav"), "-map", "0:a", "-c:a", "flac", str(OUT / "stems/vo.flac"),
                "-map", "[mss]", "-c:a", "flac", str(OUT / "stems/music.flac")], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(OUT / ".video.mp4"), "-i", str(OUT / ".base.wav"), "-map", "0:v", "-map", "1:a",
                "-c:v", "copy", "-c:a", "pcm_s16le", "-t", f"{total:.3f}", str(OUT / ".film_nosfx.mov")], check=True)
print("wrote output/.film_nosfx.mov and output/stems/{vo,music}.flac")
