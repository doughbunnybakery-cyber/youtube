"""Synthesize an original, royalty-free ambient music bed (no samples, no third-party audio).

Soft electric-piano-style chords over a gentle pulse, I–V–vi–IV in C major at 92 BPM.
Usage: python3 make_music.py <seconds> <out.wav>
"""
import sys, wave
import numpy as np

SR = 44100
BPM = 92
BEAT = 60 / BPM
BAR = 4 * BEAT

def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)

# C, G, Am, F (voicings in MIDI)
CHORDS = [
    [48, 60, 64, 67, 71],  # Cmaj7
    [43, 59, 62, 67, 74],  # G(add9)
    [45, 60, 64, 69, 72],  # Am
    [41, 60, 65, 69, 72],  # Fmaj
]

def tone(freq, dur, amp, decay):
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t / decay) * np.minimum(1, t / 0.02)
    sig = (np.sin(2 * np.pi * freq * t)
           + 0.35 * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t / (decay * 0.4))
           + 0.12 * np.sin(2 * np.pi * 3 * freq * t) * np.exp(-t / (decay * 0.2)))
    return amp * env * sig

def main(seconds, out):
    n = int(seconds * SR)
    mix = np.zeros(n + SR * 4)
    bar_i, t0 = 0, 0.0
    rng = np.random.default_rng(7)
    while t0 < seconds:
        chord = CHORDS[bar_i % 4]
        # pad: whole-bar chord
        for k, note in enumerate(chord):
            s = tone(midi(note), BAR * 1.6, 0.05 if k else 0.08, 1.6)
            i = int(t0 * SR); mix[i:i + len(s)] += s[: len(mix) - i]
        # soft arpeggio on eighths, upper chord tones
        for e in range(8):
            if rng.random() < 0.35:
                continue
            note = chord[1 + (e * 3 + bar_i) % 4] + 12
            s = tone(midi(note), 0.9, 0.022, 0.35)
            i = int((t0 + e * BEAT / 2) * SR); mix[i:i + len(s)] += s[: len(mix) - i]
        bar_i += 1; t0 += BAR
    mix = mix[:n]
    # gentle low-pass (one-pole) for warmth
    y = np.empty_like(mix); a = 0.25; acc = 0.0
    for i, x in enumerate(mix):
        acc += a * (x - acc); y[i] = acc
    # fade in/out
    f = int(3 * SR); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    y = y / np.max(np.abs(y)) * 0.5
    st = np.stack([y, np.roll(y, int(0.012 * SR))], axis=1)  # slight stereo width
    with wave.open(out, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())

if __name__ == "__main__":
    main(float(sys.argv[1]), sys.argv[2])
