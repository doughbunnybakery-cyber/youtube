"""Snap caption boundaries to real pauses in the VO (ffmpeg silencedetect).
Chunk ends that close a sentence move to the nearest pause within 1.5 s; others stay proportional.
Rewrites output/captions.srt."""
import json, pathlib, re, subprocess
ROOT = pathlib.Path(__file__).resolve().parent.parent
tl = json.loads((ROOT / "timeline.json").read_text())

def pauses(mp3):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(mp3), "-af", "silencedetect=n=-38dB:d=0.12", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", r)]
    en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r)]
    return [(a + b) / 2 for a, b in zip(st, en)]

def chunks(text, maxlen=84):
    """Sentence-first: one caption per sentence; long sentences split near the middle,
    preferring a comma/dash, and short neighbours merged up to maxlen."""
    sents = re.findall(r".+?(?:[.?!]”?(?=\s|$)|$)", text)
    sents = [x.strip() for x in sents if x.strip()]
    def split(x):
        if len(x) <= maxlen: return [x]
        words = x.split(); best, score = 1, 1e9
        for i in range(1, len(words)):
            left = " ".join(words[:i]); sc = abs(len(left) - len(x) / 2)
            if re.search(r"[,;:—]”?$", words[i - 1]): sc -= 12
            if sc < score: best, score = i, sc
        return split(" ".join(words[:best])) + split(" ".join(words[best:]))
    out = []
    for x in sents:
        for c in split(x):
            if out and len(out[-1]) + len(c) + 1 <= 48 and re.search(r"[.?!]”?$", out[-1]) and len(c) < 30:
                out[-1] += " " + c
            else:
                out.append(c)
    return out

def fmt(x):
    h, r = divmod(max(x, 0), 3600); m, s = divmod(r, 60)
    return f"{int(h):02}:{int(m):02}:{int(s):02},{int(round((s - int(s)) * 1000)) % 1000:03}"

def two_lines(c, width=42):
    if len(c) <= width: return c
    w = c.split(); best = min(range(1, len(w)), key=lambda i: abs(len(" ".join(w[:i])) - len(c) / 2))
    return " ".join(w[:best]) + "\n" + " ".join(w[best:])

srt, n = [], 1
for s in tl["scenes"]:
    mp3 = ROOT / f"audio/vo/scene{s['id']}.mp3"
    pz = pauses(mp3)
    text = " ".join(p["text"] for p in s["paras"])
    parts = chunks(text); tot = sum(len(c) + 1 for c in parts)
    dur = s["vo_dur"]; acc = 0; bounds = [0.0]
    for c in parts[:-1]:
        acc += len(c) + 1; t = dur * acc / tot
        if re.search(r"[.?!:,]”?$", c) and pz:
            near = min(pz, key=lambda p: abs(p - t))
            if abs(near - t) < 1.5: t = near
        bounds.append(max(t, bounds[-1] + 0.6))
    bounds.append(dur)
    for i, c in enumerate(parts):
        a, b = s["vo_start"] + bounds[i], s["vo_start"] + bounds[i + 1]
        srt.append(f"{n}\n{fmt(a)} --> {fmt(b - 0.04)}\n{two_lines(c)}\n"); n += 1
(ROOT / "output/captions.srt").write_text("\n".join(srt))
print(n - 1, "captions")
