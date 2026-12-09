"""Build output/captions/<lang>.srt from captions/<lang>.txt ("id<TAB>translated sentence", one line per sentence in
captions/sentences.json). Each translated sentence is split across the same cue timings the English sentence used,
in proportion to the English cue lengths, at word boundaries (character boundaries for CJK, preferring punctuation).
Usage: python3 tools/build_captions.py [lang ...]   (default: every captions/*.txt except sentences_en)"""
import json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parent.parent
S = json.loads((R / "captions/sentences.json").read_text())
CJK = {"ja", "zh", "ko"}
OUT = R / "output/captions"; OUT.mkdir(parents=True, exist_ok=True)

def tokens(text, lang):
    if lang in CJK and lang != "ko":   # Japanese: phrase chunks ending in punctuation or a particle, never mid-word
        return re.findall(r".+?(?:[、。？！」）]|(?:から|まで|には|では|とは|けど|ので|ため|は|が|を|に|で|と|も|へ|て|の|や)、?(?=[^ぁ-んー、])|$)", text)
    return re.findall(r"\S+\s*", text)

def split(text, weights, lang):
    tok = tokens(text, lang); n = len(weights)
    if n == 1 or len(tok) <= n: return [text.strip()] + [""] * (n - 1) if n > 1 and len(tok) < n else ([text.strip()] if n == 1 else [t.strip() for t in tok])
    total = sum(weights); L = len("".join(tok)); cuts = []; acc = 0
    for w in weights[:-1]:
        acc += w; target = L * acc / total; pos = 0; best = None
        for i in range(1, len(tok)):
            pos += len(tok[i - 1]); d = abs(pos - target)
            if tok[i - 1].rstrip()[-1:] in ",、，;:—。": d -= L * 0.06          # prefer breaking after punctuation
            if (best is None or d < best[0]) and (not cuts or i > cuts[-1]) and i <= len(tok) - (n - len(cuts) - 1): best = (d, i)
        cuts.append(best[1])
    parts, prev = [], 0
    for c in cuts + [len(tok)]: parts.append("".join(tok[prev:c]).strip()); prev = c
    return parts

def wrap(line, lang):
    lim = 16 if lang in CJK - {"ko"} else 42
    if len(line) <= lim: return line
    if lang in CJK - {"ko"}:   # break at the phrase boundary nearest the middle
        tok = tokens(line, lang); best = None; pos = 0
        for i in range(1, len(tok)):
            pos += len(tok[i - 1]); sc = max(pos, len(line) - pos)
            if best is None or sc < best[0]: best = (sc, pos)
        return line if best is None else line[:best[1]] + "\n" + line[best[1]:]
    words = line.split(); best = None
    for i in range(1, len(words)):
        a, b = " ".join(words[:i]), " ".join(words[i:]); score = max(len(a), len(b))
        if best is None or score < best[0]: best = (score, a + "\n" + b)
    return best[1]

def build(lang):
    rows = {}
    for ln in (R / f"captions/{lang}.txt").read_text().splitlines():
        if ln.strip(): i, t = ln.split("\t", 1); rows[int(i)] = t.strip()
    missing = [s["id"] for s in S if s["id"] not in rows]
    assert not missing, f"{lang}: missing sentences {missing}"
    out, k = [], 1
    for s in S:
        parts = split(rows[s["id"]], [max(1, len(c[2])) for c in s["cues"]], lang)
        # merge empty parts into the previous cue's time span
        spans = []
        for (a, z, _), p in zip(s["cues"], parts):
            if p or not spans: spans.append([a, z, p])
            else: spans[-1][1] = z
        for a, z, p in spans:
            if not p: continue
            out.append(f"{k}\n{a} --> {z}\n{wrap(p, lang)}\n"); k += 1
    (OUT / f"{lang}.srt").write_text("\n".join(out))
    print(f"{lang}: {k - 1} cues")

langs = sys.argv[1:] or sorted(p.stem for p in (R / "captions").glob("*.txt") if p.stem != "sentences_en")
for l in langs: build(l)
