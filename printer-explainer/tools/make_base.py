"""Base soundtrack (before the real SFX): VO + original music bed held ~18 LU under the voice (static, no pumping);
the music drops out completely before the sign's final line. Picture + audio end together on "forty-nine".
Usage: python3 tools/make_base.py VIDEO.mp4 OUT.mov  -> also output/stems/{vo,music}.flac"""
import json, pathlib, re, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
TL = json.load(open(ROOT / "timing/timeline.json")); total = TL["total"]
final = TL["scenes"][-1]["lines"][-1]; prev = TL["scenes"][-1]["lines"][-2]
cut = round(prev["end"] + .05, 3)       # music gone in the pause after "Do not.", before the final line
def lufs(path, filt=""):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af", (filt + "," if filt else "") + "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1])
vo = ROOT / "audio/vo_full.wav"; mus = ROOT / "audio/music_bed.wav"
L_vo = lufs(vo, "aformat=channel_layouts=stereo"); L_mu = lufs(mus, f"atrim=end={cut}")
g = (L_vo - 18) - L_mu
print(f"VO {L_vo:.1f} LUFS, music {L_mu:.1f} LUFS -> music gain {g:+.1f} dB (target 18 LU under the voice); music cut at {cut}s")
(ROOT / "output/stems").mkdir(parents=True, exist_ok=True)
fc = (f"[0:a]aformat=sample_rates=48000:channel_layouts=stereo[v];"
      f"[1:a]aresample=48000,aformat=channel_layouts=stereo,atrim=end={cut},volume={g:.2f}dB,afade=t=in:d=2.5,afade=t=out:st={cut - .04}:d=0.04,apad,atrim=end={total}[m];"
      f"[m]asplit=2[m1][m2];[v][m1]amix=inputs=2:normalize=0:duration=first,apad,atrim=end={total}[out]")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(vo), "-i", str(mus), "-filter_complex", fc, "-map", "[out]", "-ar", "48000", str(ROOT / "output/work/base.wav"),
                "-map", "[m2]", "-c:a", "flac", str(ROOT / "output/stems/music.flac")], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(vo), "-c:a", "flac", str(ROOT / "output/stems/vo.flac")], check=True)
json.dump({"vo_lufs": L_vo, "music_lufs_before": L_mu, "music_gain_db": g, "music_cut": cut, "total": total}, open(ROOT / "output/work/base_levels.json", "w"))
if len(sys.argv) > 2:
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", sys.argv[1], "-i", str(ROOT / "output/work/base.wav"), "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-c:a", "pcm_s16le", "-t", f"{total:.3f}", sys.argv[2]], check=True)
    print("wrote", sys.argv[2])
