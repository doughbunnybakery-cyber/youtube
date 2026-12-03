"""Synthesize a cinematic sound-effect library (original, no samples, nothing licensed).
48 kHz stereo WAVs in audio/sfx/. Every sound gets a sub layer, stereo width and a synthetic
reverb tail, so effects feel like trailer hits rather than UI blips.

  pop      soft low "thock" for things appearing
  tick     tight click in a room
  print    thermal printer line feed (mechanical, short room)
  whoosh   swept, panned air pass with a sub swell
  ding     inharmonic bell with a hall tail and a sub kiss
  coin     metallic ting, hall tail
  sparkle  rising shimmer with long reverb
  buzz     low detuned "braam" for something going wrong
  stamp    big impact: sub drop, crack and boom tail
  impact   heavier stamp for the one big moment
  riser    1.5 s tension build that ends on its cue (place it 1.5 s early)
  swell    reverse-cymbal swell, 1 s, ends on its cue

Usage: python3 tools/make_sfx.py
"""
import pathlib, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
OUT = pathlib.Path(__file__).resolve().parent.parent / "audio/sfx"
rng = np.random.default_rng(7)


def t(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))
def filt(x, kind, f, order=2):
    return sosfilt(butter(order, f, btype=kind, fs=SR, output="sos"), x)
def env(n, a=.003, d=.2):
    tt = np.arange(n) / SR
    return np.minimum(1, tt / a) * np.exp(-tt / d)
def glide(f0, f1, d, curve=1.0):
    tt = t(d); fr = f0 + (f1 - f0) * (tt / d) ** curve
    return np.sin(2 * np.pi * np.cumsum(fr) / SR)
def place(n, *parts):
    y = np.zeros(n)
    for o, p in parts:
        i = int(o * SR); m = min(len(p), n - i); y[i:i + m] += p[:m]
    return y
def stereo(x, pan=0.0, width=0.0):
    """Mono -> stereo with constant-power pan and a short Haas offset for width."""
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    d = int(width * 0.012 * SR)
    R = np.concatenate([np.zeros(d), x])[:len(x)] if d else x
    return np.stack([x * l * 1.414, R * r * 1.414])
def reverb(st, secs=1.8, wet=.35, bright=5000, pre=.02):
    """Synthetic stereo hall: decorrelated decaying noise IRs, darkened, convolved."""
    n = int(secs * SR); out = []
    for ch in range(2):
        ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 6.9 / secs)
        ir = filt(ir, "low", bright); ir[: int(pre * SR)] = 0; ir /= np.sqrt(np.sum(ir ** 2))
        c = fftconvolve(st[ch], ir); out.append(np.pad(c, (0, max(0, st.shape[1] + n - len(c))))[: st.shape[1] + n])
    dry = np.pad(st, ((0, 0), (0, n)))
    wet *= .6                                   # keep hits tight and upfront
    return dry * (1 - wet) + np.array(out) * wet * 1.6
def punch(st):
    """Make a sound cut through on small speakers: transient emphasis, upper-mid presence
    (phones can't play sub-bass, so give the low end audible harmonics) and soft saturation."""
    out = []
    for x in st:
        x = x / (np.max(np.abs(x)) + 1e-9)
        envf = filt(np.abs(x), "low", 30); envs = filt(np.abs(x), "low", 4)
        x = x * (1 + 2.5 * np.clip(envf - envs, 0, None) / (np.max(envf) + 1e-9))   # transient shaper
        x = x + .55 * filt(x, "band", [1800, 5000]) + .35 * np.tanh(4 * filt(x, "low", 200))  # presence + low harmonics
        out.append(np.tanh(2.2 * x / (np.max(np.abs(x)) + 1e-9)))                  # saturation
    return np.array(out)
def save(name, st, peak=.95):
    st = punch(st)
    st = st / (np.max(np.abs(st)) + 1e-9) * peak
    tail = np.where(np.max(np.abs(st), axis=0) > 1e-3)[0]
    st = st[:, : (tail[-1] + 1 if len(tail) else st.shape[1])]
    st[:, -480:] *= np.linspace(1, 0, min(480, st.shape[1]))
    OUT.mkdir(parents=True, exist_ok=True)
    with wave.open(str(OUT / f"{name}.wav"), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st.T * 32767).astype(np.int16).tobytes())


# pop: low thock (pitch-dropping sine + felt click), small room
d = .25; x = glide(220, 70, d, .5) * env(int(d * SR), .002, .06) + .4 * filt(noise(d), "band", [800, 3000]) * env(int(d * SR), .001, .008)
save("pop", reverb(stereo(x, 0, .5), .7, .25, 4000))

# tick: tight click in a room
d = .08; x = filt(noise(d), "band", [1500, 6000]) * env(int(d * SR), .0005, .006) + .5 * np.sin(2 * np.pi * 1800 * t(d)) * env(int(d * SR), .001, .01)
save("tick", reverb(stereo(x, 0, .3), .5, .2, 6000), .6)

# print: thermal printer line feed (stepper buzz + paper hiss), short room
d = .14; tt = t(d)
x = (np.sign(np.sin(2 * np.pi * 110 * tt)) * .4 + filt(noise(d), "band", [2000, 7000]) * .5) * np.minimum(1, tt / .01) * np.minimum(1, (d - tt) / .02)
x = filt(x, "low", 5000) + place(len(tt), (.12, .4 * filt(noise(.02), "high", 3000) * env(int(.02 * SR), .0005, .004)))
save("print", reverb(stereo(x, 0, .4), .4, .15, 6000), .5)

# whoosh: noise through a sweeping band-pass, panned left to right, plus a sub swell
d = .9; n = int(d * SR); tt = t(d); shape = np.sin(np.pi * tt / d) ** 2.2
src = noise(d); y = np.zeros(n); blk = 1024
for i in range(0, n, blk):
    fc = 300 + 2200 * np.sin(np.pi * min(i / n, 1)) ** 2
    y[i:i + blk] = filt(src[max(0, i - 4096):i + blk], "band", [fc * .6, fc * 1.6])[-len(y[i:i + blk]):]
y *= shape; sub = glide(60, 38, d) * shape * .6
L = y * np.clip(1 - tt / d, .15, 1); R = y * np.clip(tt / d, .15, 1)
save("whoosh", reverb(np.stack([L + sub, R + sub]), 1.4, .3, 4500), .8)

# ding: inharmonic bell + sub kiss, hall
d = 2.2; f = 784
x = sum(a * np.sin(2 * np.pi * f * k * t(d)) * env(int(d * SR), .002, dd) for k, a, dd in [(1, 1, .9), (2.76, .45, .5), (5.4, .25, .25), (8.9, .1, .12)])
x = place(len(x), (0, x), (0, .7 * glide(120, 45, .5) * env(int(.5 * SR), .002, .15)))
save("ding", reverb(stereo(x, 0, .7), 2.6, .4, 7000), .8)

# coin: bright metallic ting, hall
d = 1.4; x = sum(a * np.sin(2 * np.pi * f0 * t(d)) * env(int(d * SR), .001, dd) for f0, a, dd in [(2637, 1, .35), (3951, .5, .2), (5274, .3, .12)])
x = place(len(x), (0, .7 * x), (.07, x))
save("coin", reverb(stereo(x, .1, .6), 2.0, .4, 9000), .65)

# sparkle: rising shimmer, long verb
notes = [1047, 1319, 1568, 2093, 2637, 3136]; d = 1.6
x = place(int(d * SR), *[(k * .06, np.sin(2 * np.pi * fq * t(.9)) * env(int(.9 * SR), .002, .25) * (.7 + .3 * np.sin(2 * np.pi * 7 * t(.9)))) for k, fq in enumerate(notes)])
x += .25 * filt(noise(d), "high", 7000) * np.sin(np.pi * t(d) / d) ** 2
save("sparkle", reverb(stereo(x, 0, 1), 3.2, .5, 10000), .6)

# buzz -> low braam: detuned saws, swelling, saturated, dark hall
d = 1.3; tt = t(d)
saw = lambda fq: 2 * ((fq * tt) % 1) - 1
x = sum(saw(fq) for fq in [55, 55.6, 82.4, 110.3]) / 4
x = np.tanh(2.2 * filt(x, "low", 900)) * np.minimum(1, tt / .06) * np.exp(-np.maximum(0, tt - .25) / .45)
x += .8 * glide(70, 40, d) * np.exp(-tt / .5)
save("buzz", reverb(stereo(x, 0, .8), 2.4, .35, 2500), .85)

# stamp: sub drop + crack + boom tail
def impact(scale):
    d = 2.0; tt = t(d)
    sub = glide(95 * scale, 28, d, .35) * np.exp(-tt / (.55 * scale))
    crack = filt(noise(.3), "band", [300, 4000]) * env(int(.3 * SR), .0005, .03)
    body = filt(noise(.6), "low", 400) * env(int(.6 * SR), .002, .12)
    x = place(len(tt), (0, 1.2 * sub), (0, .9 * crack), (0, .8 * body))
    return reverb(stereo(np.tanh(1.6 * x), 0, .9), 3.0 * scale, .4, 3000, .03)
save("stamp", impact(1.0), .95)
save("impact", impact(1.3), .95)

# riser: 1.5 s noise + rising tone, ends hard on the cue
d = 1.5; tt = t(d); r = (tt / d) ** 2
y = np.zeros(len(tt)); src = noise(d); blk = 1024
for i in range(0, len(tt), blk):
    fc = 400 + 6000 * (i / len(tt)) ** 2
    y[i:i + blk] = filt(src[max(0, i - 4096):i + blk], "band", [fc * .7, fc * 1.4])[-len(y[i:i + blk]):]
x = y * r * .8 + .5 * glide(180, 1400, d, 2) * r + .4 * glide(45, 90, d) * r
save("riser", reverb(stereo(x, 0, 1), 1.2, .25, 8000), .75)

# swell: reverse-cymbal style swell (bright noise, rising envelope), ends on the cue
d = 1.0; tt = t(d); x = filt(noise(d), "high", 3000) * (tt / d) ** 3 + .3 * glide(80, 50, d) * (tt / d) ** 2
save("swell", np.stack([x, np.roll(x, 300)]), .6)

print("wrote", sorted(p.name for p in OUT.glob("*.wav")))
