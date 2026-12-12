"""Synthesize an original, gloomy, slightly comic music bed (no samples, no third-party audio).
A-minor progression Am - F - Dm - E at 76 BPM: soft low pad, a walking pizzicato-like bass, a sparse muted pluck motif.
Usage: python3 tools/make_music.py <seconds> <out.wav>"""
import sys, wave
import numpy as np
SR = 44100; BPM = 76; BEAT = 60 / BPM; BAR = 4 * BEAT
midi = lambda n: 440.0 * 2 ** ((n - 69) / 12)
CH = [[45, 57, 60, 64], [41, 57, 60, 65], [38, 57, 62, 65], [40, 56, 59, 64]]   # Am, F, Dm, E
BASS = [[45, 52, 48, 52], [41, 48, 45, 48], [38, 45, 41, 45], [40, 47, 44, 47]]
MOTIF = [[69, None, 72, None, 71, None, None, 69], [None] * 8, [74, None, 72, None, 69, None, 68, None], [None] * 8]
def tone(f, dur, amp, decay, bright=.3):
    t = np.arange(int(dur * SR)) / SR; env = np.exp(-t / decay) * np.minimum(1, t / .015)
    return amp * env * (np.sin(2 * np.pi * f * t) + bright * np.sin(4 * np.pi * f * t) * np.exp(-t / (decay * .3)))
def pad(f, dur, amp):
    t = np.arange(int(dur * SR)) / SR; env = np.minimum(1, t / 1.2) * np.minimum(1, (dur - t) / 1.2)
    return amp * env * (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 1.003 * t) + .2 * np.sin(4 * np.pi * f * t))
def main(seconds, out):
    n = int(seconds * SR); mix = np.zeros(n + SR * 8); t0, b = 0.0, 0; rng = np.random.default_rng(49)
    def add(s, at):
        i = int(at * SR); mix[i:i + len(s)] += s[:len(mix) - i]
    while t0 < seconds:
        k = b % 4
        for note in CH[k][1:]: add(pad(midi(note), BAR + .6, .022), t0)
        for q, note in enumerate(BASS[k]): add(tone(midi(note), BEAT * 1.1, .11, .28, .5), t0 + q * BEAT)
        if b % 8 >= 4:
            for e, note in enumerate(MOTIF[k]):
                if note and rng.random() > .2: add(tone(midi(note), .5, .035, .16, .8), t0 + e * BEAT / 2)
        b += 1; t0 += BAR
    mix = mix[:n]
    y = np.empty_like(mix); a, acc = .2, 0.0
    for i, x in enumerate(mix): acc += a * (x - acc); y[i] = acc
    f = int(2 * SR); y[:f] *= np.linspace(0, 1, f)
    y = y / np.max(np.abs(y)) * .5
    st = np.stack([y, np.roll(y, int(.011 * SR))], axis=1)
    with wave.open(out, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
if __name__ == "__main__": main(float(sys.argv[1]), sys.argv[2])
