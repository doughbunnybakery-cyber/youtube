"""Natural-pace v4 takes -> one paced VO track + timeline (no time-stretching; only silences are edited).
Silences are measured on the audio (word end stamps include trailing air). Gap rules:
  warn line / calc phrase : 0.45 s before it (brief: 0.3-0.6)
  line boundary           : 0.45 s
  inside a line           : natural, capped at 0.55 s
  scene boundary          : 0.60 s
  last line               : picture + audio end 0.12 s after "forty-nine."
Writes audio/vo_full.wav, timing/timeline.json, video/words.js, output/the_business_receipt_printer.srt."""
import json, pathlib, re, subprocess
import numpy as np
ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 48000
LEAD, SCENE_GAP, LINE_GAP, WARN_GAP, IN_CAP, TAIL = 0.35, 0.60, 0.45, 0.45, 0.55, 0.12
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower().replace("’", "'"))
nar = json.load(open(ROOT / "narration.json"))

def load(p):
    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"])
    return np.frombuffer(raw, np.float32).copy()

def env_db(x, hop=0.005):
    n = int(SR * hop); m = len(x) // n
    r = np.sqrt((x[:m * n].reshape(m, n) ** 2).mean(1) + 1e-12)
    return 20 * np.log10(r), hop

def silence(db, hop, a, b, thr):
    """longest run below thr inside [a, b] seconds -> (s0, s1) seconds, or None"""
    i0, i1 = max(0, int(a / hop)), min(len(db), int(b / hop))
    best, cur = None, None
    for i in range(i0, i1):
        if db[i] < thr:
            cur = i if cur is None else cur
            if best is None or (i - cur) > (best[1] - best[0]): best = (cur, i)
        else: cur = None
    return None if best is None else (best[0] * hop, (best[1] + 1) * hop)

pieces, timeline, t_out = [np.zeros(int(LEAD * SR), np.float32)], [], LEAD
for si, sc in enumerate(nar["scenes"]):
    n = sc["scene"]
    x = load(ROOT / f"audio/vo_v4/scene{n}.mp3")
    db, hop = env_db(x); thr = max(db.max() - 42, -60)
    W = [w for w in json.load(open(ROOT / f"timing/v4/words{n}.json"))["words"] if w["type"] == "word" and not w["text"].startswith("[")]
    # map script tokens -> lines
    toks = [(li, tok) for li, ln in enumerate(sc["lines"]) for tok in ln["text"].split()]
    said = [x_ for w in W for x_ in [w["text"]]]
    assert [norm(t) for _, t in toks] == [norm(s) for s in said], (n, [(i, a, b) for i, ((_, a), b) in enumerate(zip(toks, said)) if norm(a) != norm(b)][:4], len(toks), len(said))
    # gap targets before each word
    calc_at = set()
    for li, ln in enumerate(sc["lines"]):
        if ln.get("calc"):
            ph = ln["calc"].split(); idx = [i for i, (l, _) in enumerate(toks) if l == li]
            for k in range(len(idx) - len(ph) + 1):
                if [norm(toks[idx[k + j]][1]) for j in range(len(ph))] == [norm(p) for p in ph]:
                    calc_at.add(idx[k]); break
            else: raise SystemExit(f"calc phrase not found: {n} {ln['calc']}")
    # speech boundaries: true start of first word, true end of last word
    s_first = silence(db, hop, 0, W[0]["start"] + .05, thr); a0 = s_first[1] - .02 if s_first and s_first[0] < .01 else 0
    s_last = silence(db, hop, W[-1]["start"] + .1, len(x) / SR, thr); a1 = min(len(x) / SR, (s_last[0] + .03) if s_last else len(x) / SR)
    cuts = []  # (old_s0, old_s1, new_len)
    for i in range(1, len(W)):
        li, prev_li = toks[i][0], toks[i - 1][0]
        sil = silence(db, hop, W[i - 1]["start"] + .04, W[i]["start"] + .04, thr)
        if not sil:
            if li != prev_li or i in calc_at or (sc["lines"][li].get("warn") and li != prev_li):
                cuts.append((W[i]["start"] - .01, W[i]["start"] - .01, None))  # insert
            continue
        s0, s1 = sil[0] + .015, sil[1] - .015; L = max(0, s1 - s0)
        if li != prev_li: tgt = WARN_GAP if sc["lines"][li].get("warn") else LINE_GAP
        elif i in calc_at: tgt = WARN_GAP
        else: tgt = min(L, IN_CAP) if L > .02 else None
        if tgt is None: continue
        cuts.append((s0, s1, tgt))
    # build scene audio + time map
    out, maps, pos, tnew = [], [], a0, 0.0
    fade = int(.008 * SR)
    for s0, s1, tgt in cuts:
        if tgt is None: tgt = LINE_GAP
        seg = x[int(pos * SR):int(s0 * SR)].copy()
        if len(seg) > 2 * fade: seg[:fade] *= np.linspace(0, 1, fade); seg[-fade:] *= np.linspace(1, 0, fade)
        maps.append((pos, s0, tnew)); out.append(seg); tnew += len(seg) / SR
        out.append(np.zeros(int(tgt * SR), np.float32)); tnew += int(tgt * SR) / SR
        pos = s1
    seg = x[int(pos * SR):int(a1 * SR)].copy(); seg[:fade] *= np.linspace(0, 1, fade); seg[-fade:] *= np.linspace(1, 0, fade)
    maps.append((pos, a1, tnew)); out.append(seg); tnew += len(seg) / SR
    def remap(t):
        for o0, o1, nw in maps:
            if t <= o1 + 1e-6: return nw + max(0.0, t - o0)
        return tnew
    words = []
    for i, w in enumerate(W):
        s, e = remap(max(w["start"], a0)), remap(min(w["end"], a1))
        if i + 1 < len(W): e = min(e, remap(W[i + 1]["start"]))
        words.append({"w": toks[i][1], "line": toks[i][0], "s": round(t_out + s, 3), "e": round(t_out + max(e, s + .06), 3)})
    # trim trailing air on each word end: word end should not run into the gap beyond true speech
    lines = []
    for li, ln in enumerate(sc["lines"]):
        ws = [w for w in words if w["line"] == li]
        lines.append({**ln, "start": ws[0]["s"], "end": ws[-1]["e"], "words": [{k: w[k] for k in ("w", "s", "e")} for w in ws]})
    timeline.append({"scene": n, "title": sc["title"], "start": round(t_out, 3), "end": round(t_out + tnew, 3), "lines": lines})
    pieces += out; t_out += tnew
    last = si == len(nar["scenes"]) - 1
    gap = TAIL if last else SCENE_GAP
    pieces.append(np.zeros(int(gap * SR), np.float32)); t_out += int(gap * SR) / SR
vo = np.concatenate(pieces)
# post-pass: any measured silence longer than MAXSIL anywhere (breaths count as speech) is shortened in its middle
MAXSIL = 0.58
db, hop = env_db(vo); thr = max(db.max() - 42, -60)
runs, cur = [], None
for i, v in enumerate(np.append(db, 0)):
    if v < thr: cur = i if cur is None else cur
    elif cur is not None: runs.append((cur * hop, i * hop)); cur = None
cutlist = [((a + b) / 2 - (b - a - MAXSIL) / 2, (b - a) - MAXSIL) for a, b in runs if b - a > MAXSIL and b < len(vo) / SR - TAIL]
keep, pos = [], 0
for c0, L in cutlist:
    keep.append(vo[int(pos * SR):int(c0 * SR)]); pos = c0 + L
keep.append(vo[int(pos * SR):]); vo = np.concatenate(keep)
def shift(t):
    return t - sum(L for c0, L in cutlist if c0 + L <= t + 1e-9) - sum(max(0, t - c0) for c0, L in cutlist if c0 < t < c0 + L)
for sc in timeline:
    sc["start"], sc["end"] = round(shift(sc["start"]), 3), round(shift(sc["end"]), 3)
    for ln in sc["lines"]:
        ln["start"], ln["end"] = round(shift(ln["start"]), 3), round(shift(ln["end"]), 3)
        for w in ln["words"]: w["s"], w["e"] = round(shift(w["s"]), 3), round(shift(w["e"]), 3)
print("shortened", len(cutlist), "silences by", round(sum(L for _, L in cutlist), 2), "s")
total = round(len(vo) / SR, 3)
import wave
with wave.open(str(ROOT / "audio/vo_full.wav"), "wb") as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR)
    f.writeframes((np.clip(vo, -1, 1) * 32767).astype(np.int16).tobytes())
TL = {"total": total, "scenes": timeline}
json.dump(TL, open(ROOT / "timing/timeline.json", "w"), indent=1)

# caption phrases: break on sentence end, on comma when long, or at ~38 chars
phrases = []
for sc in timeline:
    for ln in sc["lines"]:
        cur = []
        for w in ln["words"]:
            cur.append(w); txt = " ".join(x["w"] for x in cur)
            if w["w"][-1] in ".?!”" and w["w"].rstrip("”")[-1:] in ".?!" or (w["w"][-1] in ",:;" and len(txt) > 20) or len(txt) > 38:
                phrases.append({"s": cur[0]["s"], "e": cur[-1]["e"], "words": cur}); cur = []
        if cur: phrases.append({"s": cur[0]["s"], "e": cur[-1]["e"], "words": cur})
for i in range(len(phrases) - 1):  # hold briefly through short gaps, never overlap
    phrases[i]["hold"] = round(min(phrases[i]["e"] + .3, phrases[i + 1]["s"] - .02), 3)
phrases[-1]["hold"] = total
(ROOT / "video/words.js").write_text("window.TL = " + json.dumps(TL) + ";\nwindow.CAP = " + json.dumps(phrases) + ";\n")
def ts(x): h, r = divmod(x, 3600); m, s = divmod(r, 60); return f"{int(h):02}:{int(m):02}:{s:06.3f}".replace(".", ",")
(ROOT / "output").mkdir(exist_ok=True)
(ROOT / "output/the_business_receipt_printer.srt").write_text("".join(
    f"{i}\n{ts(p['s'])} --> {ts(p['hold'])}\n{' '.join(w['w'] for w in p['words'])}\n\n" for i, p in enumerate(phrases, 1)))
# dead-air check on the final audio
db, hop = env_db(vo); thr = max(db.max() - 42, -60)
runs, cur = [], None
for i, v in enumerate(db):
    if v < thr: cur = i if cur is None else cur
    else:
        if cur is not None: runs.append(((i - cur) * hop, cur * hop)); cur = None
runs.sort(reverse=True)
print("total", total, f"{int(total // 60)}:{total % 60:05.2f}", "words", sum(len(l["words"]) for s in timeline for l in s["lines"]))
print("longest silences:", [(round(a, 2), round(b, 2)) for a, b in runs[:6]])
for s in timeline: print(s["scene"], s["start"], s["end"], s["title"])
