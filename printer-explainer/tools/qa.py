"""Automated QA -> output/work/qa_auto.json (the report text is written from it): ffprobe, loudness/true peak,
caption monotonicity, narration order vs script, math, dead air, brand-name scan."""
import json, pathlib, re, subprocess
R = pathlib.Path(__file__).resolve().parent.parent; O = R / "output"
TL = json.load(open(R / "timing/timeline.json")); N = json.load(open(R / "narration.json"))
vids = ["the_business_receipt_printer.mp4"] + [c["name"] + ".mp4" for c in N["clips"]]
res = {"videos": {}, "srt": {}, "math": {}, "narration": {}, "brand_scan": [], "dead_air": {}}
for v in vids:
    p = O / v
    if not p.exists(): res["videos"][v] = "MISSING"; continue
    pr = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels:format=duration", "-of", "json", str(p)]))
    vs = [s for s in pr["streams"] if s["codec_type"] == "video"][0]; aus = [s for s in pr["streams"] if s["codec_type"] == "audio"]
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(p), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1]); TP = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", e)[-1])
    res["videos"][v] = {"codec": vs["codec_name"], "size": f"{vs['width']}x{vs['height']}", "fps": vs["r_frame_rate"], "duration": round(float(pr["format"]["duration"]), 3),
                        "audio": [f"{a['codec_name']} {a['sample_rate']} Hz {a['channels']}ch" for a in aus], "lufs": I, "true_peak_dbtp": TP,
                        "size_mb": round(p.stat().st_size / 1e6, 1)}
# SRT
def t(s): h, m, x = s.split(":"); return int(h) * 3600 + int(m) * 60 + float(x.replace(",", "."))
cues = [(t(a), t(b), txt) for a, b, txt in re.findall(r"\d+\n(\S+) --> (\S+)\n(.+?)\n\n", (O / "the_business_receipt_printer.srt").read_text(), re.S)]
res["srt"] = {"cues": len(cues), "monotonic": all(a < b for a, b, _ in cues) and all(cues[i][1] <= cues[i + 1][0] for i in range(len(cues) - 1)),
              "max_chars": max(len(x) for *_, x in cues), "last_end": cues[-1][1], "total": TL["total"]}
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
srt_words = [norm(w) for *_, x in cues for w in x.split()]
script_words = [norm(w) for s in N["scenes"] for l in s["lines"] for w in l["text"].split()]
tl_words = [norm(w["w"]) for s in TL["scenes"] for l in s["lines"] for w in l["words"]]
res["narration"] = {"script_words": len(script_words), "timeline_words_match_script": tl_words == script_words, "srt_words_match_script": srt_words == script_words,
                    "lines_in_order": all(TL["scenes"][i]["lines"][j]["start"] < TL["scenes"][i]["lines"][j + 1]["start"] for i in range(10) for j in range(len(TL["scenes"][i]["lines"]) - 1))
                    and all(TL["scenes"][i]["end"] <= TL["scenes"][i + 1]["start"] for i in range(9)),
                    "speakers": ["NARRATOR"], "voice_sources": sorted(p.name for p in (R / "audio/vo_v4").glob("*.mp3"))}
# math
M = {"3x42": (3 * 42, 126), "49+42": (49 + 42, 91), "119+15": (119 + 15, 134), "49+2x42": (49 + 2 * 42, 133), "119+2x15": (119 + 2 * 15, 149),
     "49+3x42": (49 + 3 * 42, 175), "119+3x15": (119 + 3 * 15, 164), "gap0 119-49": (119 - 49, 70), "gap1 134-91": (134 - 91, 43), "gap2 149-133": (149 - 133, 16), "gap3 175-164": (175 - 164, 11)}
res["math"] = {k: {"computed": a, "shown": b, "ok": a == b} for k, (a, b) in M.items()}
s8 = (R / "video/s8.js").read_text()
res["math"]["table_strings_in_scene8"] = all(x in s8 for x in ['"$91", "49 + 42"', '"$134", "119 + 15"', '"$133", "49 + 2×42"', '"$149", "119 + 2×15"', '"$175", "49 + 3×42"', '"$164", "119 + 3×15"', '"A by $70"', '"A by $43"', '"A by $16"', '"B by $11"'])
# brand scan over everything that reaches the screen or the description
brands = ["hp", "hewlett", "canon", "epson", "brother", "lexmark", "xerox", "kodak", "ricoh", "samsung", "dell", "kyocera", "sharp", "amazon", "walmart", "costco", "staples", "best buy", "officemax", "office depot"]
txt = " ".join(p.read_text() for p in list((R / "video").glob("*.js")) + list((R / "video").glob("*.html")) + [O / "upload_description.txt", R / "narration.json"]).lower()
res["brand_scan"] = [b for b in brands if re.search(r"\b" + re.escape(b) + r"\b", txt)]
# dead air in the final mix (speech + music + sfx): silences > 0.7 s below -50 dBFS
p = O / "the_business_receipt_printer.mp4"
if p.exists():
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(p), "-af", "silencedetect=n=-50dB:d=0.7", "-f", "null", "-"], capture_output=True, text=True).stderr
    res["dead_air"]["full_mix_silences_over_0.7s_below_-50dB"] = re.findall(r"silence_start: ([\d.]+)", e)
e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(R / "audio/vo_full.wav"), "-af", "silencedetect=n=-45dB:d=0.7", "-f", "null", "-"], capture_output=True, text=True).stderr
res["dead_air"]["vo_only_pauses_over_0.7s"] = [x for x in re.findall(r"silence_start: ([\d.]+)", e)]
json.dump(res, open(O / "work/qa_auto.json", "w"), indent=1)
print(json.dumps(res, indent=1)[:4000])
