"""Synthesize a small library of original sound effects (no samples, nothing licensed).
Writes 48 kHz mono WAVs to audio/sfx/: pop, tick, whoosh, ding, sparkle, buzz, stamp, coin, print,
plus the bigger ones for the 'dramatic' Short variants: boom, swish, rise, hit.
Usage: python3 tools/make_sfx.py"""
import pathlib, wave
import numpy as np

SR = 48000
OUT = pathlib.Path(__file__).resolve().parent.parent / "audio/sfx"
rng = np.random.default_rng(3)

def t(d): return np.arange(int(d * SR)) / SR
def env(x, a=0.003, d=0.2):
    tt = np.arange(len(x)) / SR
    return x * np.minimum(1, tt / a) * np.exp(-tt / d)
def tone(f, d, decay, phase_f=None):
    tt = t(d)
    if phase_f is not None:  # frequency glide f -> phase_f
        fr = np.linspace(f, phase_f, len(tt)); ph = 2 * np.pi * np.cumsum(fr) / SR
        return env(np.sin(ph), d=decay)
    return env(np.sin(2 * np.pi * f * tt), d=decay)
def lowpass(x, a):
    y = np.empty_like(x); acc = 0.0
    for i, v in enumerate(x): acc += a * (v - acc); y[i] = acc
    return y
def mix(*parts):
    n = max(len(p) + int(o * SR) for o, p in parts); y = np.zeros(n)
    for o, p in parts: i = int(o * SR); y[i:i + len(p)] += p
    return y

def save(name, x, peak=0.8):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    OUT.mkdir(parents=True, exist_ok=True)
    with wave.open(str(OUT / f"{name}.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())

# pop: quick downward glide blip
save("pop", mix((0, tone(900, 0.12, 0.035, 380)), (0, 0.3 * tone(1800, 0.06, 0.015))))
# tick: short woody click
save("tick", mix((0, tone(2200, 0.05, 0.008)), (0, 0.5 * env(rng.standard_normal(int(0.03 * SR)), d=0.004))), peak=0.6)
# whoosh: band-limited noise swelling then fading
n = rng.standard_normal(int(0.45 * SR)); tt = t(0.45)
sw = np.sin(np.pi * tt / 0.45) ** 2
save("whoosh", lowpass(n, 0.08) * sw - lowpass(n, 0.01) * sw, peak=0.5)
# ding: register-style bell (two partials) + small 'cha' noise
bell = mix((0, tone(1568, 0.9, 0.35)), (0, 0.6 * tone(2093, 0.9, 0.25)), (0, 0.25 * tone(3136, 0.6, 0.12)))
cha = env(rng.standard_normal(int(0.08 * SR)), d=0.02)
save("ding", mix((0, cha * 0.5), (0.03, bell)))
# sparkle: rising arpeggio of tiny bells
notes = [1319, 1568, 1976, 2637, 3136]
save("sparkle", mix(*[(k * 0.055, tone(f, 0.35, 0.09)) for k, f in enumerate(notes)]), peak=0.55)
# buzz: low 'wrong' tone, two short pulses
def sq(f, d):
    tt = t(d); return env(np.sign(np.sin(2 * np.pi * f * tt)) * 0.6 + np.sin(2 * np.pi * f * tt), a=0.005, d=0.12)
save("buzz", mix((0, lowpass(sq(130, 0.16), 0.15)), (0.18, lowpass(sq(110, 0.22), 0.15))), peak=0.6)
# stamp: low thump + paper slap
thump = tone(140, 0.35, 0.09, 45)
slap = env(lowpass(rng.standard_normal(int(0.12 * SR)), 0.35), d=0.03)
save("stamp", mix((0, thump), (0, slap * 0.7)))
# coin: two bright quick tones
save("coin", mix((0, tone(1976, 0.12, 0.05)), (0.07, tone(2637, 0.4, 0.12))), peak=0.6)
# print: thermal-printer line feed: short buzzy motor burst with a click at the end
pm = np.sign(np.sin(2 * np.pi * 95 * t(0.11))) * 0.5 + lowpass(rng.standard_normal(int(0.11 * SR)), 0.3)
pm *= np.minimum(1, t(0.11) / 0.01) * np.minimum(1, (0.11 - t(0.11)) / 0.02)
save("print", mix((0, lowpass(pm, 0.25)), (0.1, 0.6 * tone(2600, 0.03, 0.006))), peak=0.5)
# boom: sub drop + body thump + noise crack (big reveal)
sub = tone(70, 1.4, 0.45, 32)
body = tone(180, 0.5, 0.12, 60)
crack = env(lowpass(rng.standard_normal(int(0.25 * SR)), 0.5), d=0.04)
save("boom", mix((0, sub), (0, 0.8 * body), (0, 0.6 * crack)), peak=0.9)
# swish: short fast whoosh for whip pans
n = rng.standard_normal(int(0.28 * SR)); tt = t(0.28)
sw = (tt / 0.28) ** 1.5 * np.exp(-((tt - 0.2) / 0.06) ** 2 * 0.5)
save("swish", (lowpass(n, 0.25) - lowpass(n, 0.03)) * sw, peak=0.55)
# rise: 0.9 s noise + tone sweep that builds into a hit (place it 0.9 s before)
tt = t(0.9); n = rng.standard_normal(len(tt))
fr = np.linspace(200, 1400, len(tt)); ph = 2 * np.pi * np.cumsum(fr) / SR
build = (tt / 0.9) ** 2.5
save("rise", (0.5 * lowpass(n, 0.12) + 0.35 * np.sin(ph)) * build * np.minimum(1, (0.9 - tt) / 0.01), peak=0.5)
# hit: tight punchy transient for camera punches
save("hit", mix((0, tone(120, 0.3, 0.06, 50)), (0, 0.7 * env(lowpass(rng.standard_normal(int(0.08 * SR)), 0.6), d=0.012))), peak=0.8)
print("wrote", sorted(p.name for p in OUT.glob("*.wav")))
