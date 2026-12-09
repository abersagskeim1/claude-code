"""Synthesise free sound effects and an OWN playful tune for Folge 23 "Der Creeper war ein Fehler" (no external sources,
nothing paid: an own G-major tune in 124 bpm, marimba-like tones, a plucked sine bass, a soft shaker; all effects synthesised).
Usage: python3 sfx.py <out_dir> <total_seconds> <punch_time>"""
import sys, wave
import numpy as np

OUT = sys.argv[1]
TOTAL = float(sys.argv[2])
PUNCH_T = float(sys.argv[3])
SR = 44100
rng = np.random.default_rng(23)


def save(name, x, peak_db=-3.0):
    x = np.asarray(x, dtype=np.float64)
    m = np.max(np.abs(x)) or 1.0
    x = x / m * (10 ** (peak_db / 20))
    n = min(64, len(x) // 4)
    x[:n] *= np.linspace(0, 1, n)
    x[-n:] *= np.linspace(1, 0, n)
    pcm = (x * 32767).astype(np.int16)
    st = np.stack([pcm, pcm], axis=1)
    with wave.open(f"{OUT}/{name}.wav", "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(st.tobytes())


def t(d):
    return np.arange(int(SR * d)) / SR


def env(d, a=0.003, k=20.0):
    tt = t(d)
    e = np.exp(-tt * k)
    na = max(1, int(a * SR))
    e[:na] *= np.linspace(0, 1, na)
    return e


def lowpass(x, a):
    y = np.zeros_like(x); s = 0.0
    for i, v in enumerate(x):
        s += a * (v - s); y[i] = s
    return y


def bandnoise(d, lo_a, hi_a):
    n = rng.standard_normal(int(SR * d))
    return lowpass(n, hi_a) - lowpass(n, lo_a)


def sine(f, d):
    f = np.broadcast_to(np.asarray(f, dtype=np.float64), (int(SR * d),))
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def square(f, d, duty=0.5):
    f = np.broadcast_to(np.asarray(f, dtype=np.float64), (int(SR * d),))
    ph = (np.cumsum(f) / SR) % 1.0
    return np.where(ph < duty, 1.0, -1.0)


def tri(f, d):
    f = np.broadcast_to(np.asarray(f, dtype=np.float64), (int(SR * d),))
    ph = (np.cumsum(f) / SR) % 1.0
    return 4 * np.abs(ph - 0.5) - 1


def mix(d, parts):
    x = np.zeros(int(SR * d))
    for at, sig, g in parts:
        i = int(at * SR); j = min(len(x), i + len(sig))
        x[i:j] += sig[: j - i] * g
    return x


def pad(sig, n):
    return np.pad(sig, (0, max(0, n - len(sig))))[:n]


# soft square: a gently low-passed pulse (chip timbre without harsh edges)
def chip(f, d, duty=0.25, a=0.35):
    return lowpass(square(f, d, duty), a)


# --- cartoon basics (shared recipes) ---
def pop(f0, f1, d=0.12):
    tt = t(d)
    f = f1 + (f0 - f1) * np.exp(-tt * 40)
    return sine(f, d) * env(d, 0.001, 35)

save("pop1", pop(900, 300))
save("pop2", pop(1250, 420, 0.1))


def whoosh(d, rev=False):
    n = rng.standard_normal(int(SR * d))
    tt = t(d)
    out = np.zeros_like(n); s = 0.0
    for i, v in enumerate(n):
        a = 0.03 + 0.2 * (i / len(n))
        s += a * (v - s); out[i] = s
    e = np.sin(np.pi * tt / d) ** 2
    if rev:
        e = e * (tt / d) ** 0.5
    return out * e

save("whoosh1", whoosh(0.3))
save("whoosh2", whoosh(0.24, True))


def thud(d=0.45, f0=140, f1=45):
    tt = t(d)
    f = f1 + (f0 - f1) * np.exp(-tt * 18)
    body = sine(f, d) * env(d, 0.002, 7)
    click = bandnoise(d, 0.05, 0.6) * env(d, 0.0005, 60) * 0.6
    return body + click

save("impact", thud(0.55, 150, 40), -2)


def boing(d=0.5):
    tt = t(d)
    f = 180 + 120 * np.sin(2 * np.pi * 9 * tt) * np.exp(-tt * 4) + 140 * tt
    return (sine(f, d) + 0.3 * sine(2 * f, d)) * env(d, 0.002, 6)

save("boing", boing(), -5)


def bell(f, d=0.8, k0=4.0):
    return sum(sine(f * p, d) * env(d, 0.001, k0 + 2 * i) / (i + 1) for i, p in enumerate([1, 2.0, 3.01, 4.2]))

save("ding", bell(1320, 0.7), -7)
save("sparkle", np.concatenate([sine(f, 0.07) * env(0.07, 0.001, 18) for f in [1760, 2217, 2637, 3520]] + [sine(4186, 0.3) * env(0.3, 0.001, 10) * 0.6]), -9)
save("shine", np.concatenate([sine(f, 0.06) * env(0.06, 0.001, 14) for f in [2093, 2637, 3136, 4186]]), -12)
save("jump", sine(300 + 900 * (t(0.22) / 0.22) ** 0.7, 0.22) * env(0.22, 0.002, 9), -9)


save("twinkle", np.concatenate([sine(f, 0.09) * env(0.09, 0.001, 14) for f in [2637, 3136, 3951, 3136, 4699]]), -13)
save("paper", lowpass(bandnoise(0.25, 0.2, 0.95), 0.8) * env(0.25, 0.002, 14) + pad(thud(0.12, 220, 120) * 0.3, int(SR * 0.25)), -10)
save("blip", sine(880 + 600 * t(0.12) / 0.12, 0.12) * env(0.12, 0.001, 20), -10)
save("rise", sine(300 + 700 * (t(0.5) / 0.5) ** 1.5, 0.5) * np.sin(np.pi * t(0.5) / 0.5) * 0.6 + tri(150 + 350 * t(0.5) / 0.5, 0.5) * np.sin(np.pi * t(0.5) / 0.5) * 0.3, -11)
save("fall", sine(1100 - 850 * (t(0.6) / 0.6) ** 0.8, 0.6) * np.sin(np.pi * t(0.6) / 0.6) ** 0.5 * 0.7 + tri(500 - 400 * t(0.6) / 0.6, 0.6) * np.sin(np.pi * t(0.6) / 0.6) * 0.3, -9)
save("buzz", lowpass(square(110, 0.35, 0.5), 0.3) * env(0.35, 0.002, 6), -12)
save("glow", sum(sine(f, 1.0) * np.minimum(1, t(1.0) / (0.05 + 0.08 * i)) * np.exp(-t(1.0) * 2.5) / (i + 1) for i, f in enumerate([698, 880, 1047, 1397])), -9)
save("gong", sum(sine(f, 1.4) * env(1.4, 0.002, 2.4 + i) / (i + 1) for i, f in enumerate([110, 165.4, 220.8, 296, 372])) + pad(thud(0.4, 140, 50), int(SR * 1.4)) * 0.6, -3)

# --- new for Folge 23 ---
sm = lambda d: np.sin(np.pi * t(d) / d)  # smooth swell envelope
save("paper", lowpass(bandnoise(0.25, 0.2, 0.95), 0.8) * env(0.25, 0.002, 14), -10)
def clack(f=900, d=0.12):  # a wooden toy block put down
    return sine(f, d) * env(d, 0.0005, 45) + sine(f * 2.7, d) * env(d, 0.0005, 70) * 0.4 + bandnoise(d, 0.1, 0.8) * env(d, 0.0003, 120) * 0.4
save("clack", clack(), -6)
def keys(d=1.3):  # soft keyboard typing, own rhythm
    x = np.zeros(int(SR * d)); r = np.random.default_rng(7); at = 0.0
    while at < d - 0.05:
        c = clack(r.uniform(1400, 2200), 0.04) * r.uniform(0.4, 1); i = int(at * SR); x[i:i + len(c)] += c[: len(x) - i]; at += r.uniform(0.07, 0.14)
    return lowpass(x, 0.5)
save("keys", keys(), -12)
save("spin", sine(400 + 300 * np.sin(2 * np.pi * 1.2 * t(1.2)), 1.2) * sm(1.2) * 0.5 + lowpass(bandnoise(1.2, 0.05, 0.4), 0.5) * sm(1.2) * 0.4, -16)
def swap(d=0.5):  # two glides crossing: one up, one down
    return (sine(400 + 600 * t(d) / d, d) + sine(1000 - 600 * t(d) / d, d)) * sm(d) * 0.5
save("swap", swap(), -11)
save("creak", lowpass(square(90 + 160 * (t(0.7) / 0.7) ** 1.5, 0.7, 0.3), 0.15) * sm(0.7) * (0.7 + 0.3 * np.sin(2 * np.pi * 23 * t(0.7))), -13)
save("thump", thud(0.35, 120, 50), -4)
save("steps", mix(0.6, [(k * 0.08, clack(500 + 80 * k, 0.07), 1) for k in range(6)]), -9)
def softpuff(d=0.35):
    return lowpass(bandnoise(d, 0.03, 0.4), 0.4) * sm(d) ** 1.5
save("poofs", mix(0.6, [(k * 0.1, softpuff(0.3), 1) for k in range(3)]), -14)
save("click", bandnoise(0.05, 0.2, 0.95) * env(0.05, 0.0003, 90) + sine(2400, 0.05) * env(0.05, 0.0003, 80) * 0.4, -8)
save("lid", sum(sine(f, 0.4) * env(0.4, 0.0005, 14 + i * 4) / (i + 1) for i, f in enumerate([620, 1490, 2610])) * 0.6 + pad(thud(0.15, 200, 90) * 0.4, int(SR * 0.4)), -10)
save("paint", lowpass(bandnoise(1.1, 0.05, 0.5), 0.35) * sm(1.1) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t(1.1))), -13)
save("leaves", lowpass(bandnoise(0.9, 0.3, 0.98), 0.8) * sm(0.9) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 7 * t(0.9)))), -17)
save("fuse", lowpass(bandnoise(0.75, 0.4, 0.95), 0.6) * sm(0.75) ** 0.5 * 0.5, -22)
save("swell", sine(110 + 60 * np.sin(2 * np.pi * 4 * t(0.75)) ** 2, 0.75) * sm(0.75) * 0.7, -14)
def boom(d=1.8):  # full but soft: slow attack, sub sweep, low-passed brown noise, no click transient
    tt = t(d)
    a = np.minimum(1, tt / 0.025)
    sub = sine(32 + 58 * np.exp(-tt * 3), d) * a * np.exp(-tt * 2.2)
    br = np.cumsum(rng.standard_normal(len(tt))); br = br - lowpass(br, 0.002); br = lowpass(lowpass(br, 0.02), 0.03)
    br = br / (np.max(np.abs(br)) or 1)
    rum = br * a * np.exp(-tt * 1.6)
    return sub * 0.9 + rum * 0.8
save("boom", boom(), -2)
save("tada", mix(0.8, [(0, horn := (lambda f, d: (sine(f, d) + 0.5 * sine(2 * f, d) + 0.3 * sine(3 * f, d)) * np.minimum(1, t(d) / 0.02) * np.exp(-t(d) * 3))(587, 0.18), 1), (0.16, (sine(784, 0.6) + 0.5 * sine(1568, 0.6)) * np.minimum(1, t(0.6) / 0.02) * np.exp(-t(0.6) * 3), 1)]), -11)
save("stamp", thud(0.4, 160, 60) + pad(bandnoise(0.08, 0.05, 0.6) * env(0.08, 0.002, 40) * 0.4, int(SR * 0.4)), -3)
def brass(f, d):
    return (sine(f, d) + 0.5 * sine(2 * f, d) + 0.3 * sine(3 * f, d)) * np.minimum(1, t(d) / 0.03) * np.minimum(1, (d - t(d)) / 0.06)
save("fanfare", mix(0.95, [(0, brass(392, 0.14), 1), (0.15, brass(494, 0.14), 1), (0.3, brass(587, 0.14), 1), (0.45, brass(784, 0.45), 1)]), -12)
save("cheer", lowpass(bandnoise(1.2, 0.05, 0.7), 0.6) * sm(1.2) * (0.7 + 0.3 * np.sin(2 * np.pi * 5 * t(1.2))), -18)
save("tink", sum(sine(f, 0.25) * env(0.25, 0.0005, 18 + 6 * i) / (i + 1) for i, f in enumerate([1900, 4700, 7100])), -10)
save("poof", lowpass(bandnoise(0.6, 0.02, 0.5), 0.45) * np.minimum(1, t(0.6) / 0.02) * np.exp(-t(0.6) * 5) + pad(thud(0.2, 110, 60) * 0.3, int(SR * 0.6)), -6)
save("hmm", mix(0.6, [(0, sine(330 + 40 * t(0.22) / 0.22, 0.22) * sm(0.22), 1), (0.28, sine(370 + 90 * t(0.3) / 0.3, 0.3) * sm(0.3), 1)]), -12)


# --- music: own playful tune in G major, 124 bpm (marimba-like tones, plucked sine bass, soft shaker); a short gap before the punchline ---
def marimba(f, d=0.35):
    return (sine(f, d) + 0.25 * sine(4 * f, d) * np.exp(-t(d) * 30)) * env(d, 0.002, 9)
def music(total, gaps):
    N = int(round(SR * total))
    x = np.zeros(N)
    q = 60 / 124 / 2  # eighth notes

    def put(sig, at, g=1.0):
        for g0, g1 in gaps:
            if g0 <= at < g1:
                return
        i = int(at * SR); j = min(N, i + len(sig))
        if i < N:
            x[i:j] += sig[: j - i] * g

    st = lambda s: 392.0 * 2 ** (s / 12)  # G4
    bass = [-12, -12, -5, -12, -7, -7, -2, -7, -9, -9, -2, -9, -5, -5, 2, -5]  # G, E-, C, D (own)
    mel = [7, None, 4, 7, 9, None, 7, 4, 2, 4, None, 7, 4, None, 2, None,
           0, None, 4, 0, 2, None, 4, 7, 9, 7, None, 4, 2, None, -1, None]
    tt, k = 0.0, 0
    while tt < total:
        if k % 2 == 0:
            put(sine(st(bass[(k // 2) % 16] - 12), 0.3) * env(0.3, 0.004, 7), tt, 0.34)
        put(lowpass(bandnoise(0.06, 0.5, 0.99), 0.9) * env(0.06, 0.004, 40), tt, 0.035 if k % 2 else 0.02)
        m = mel[k % 32]
        if m is not None:
            put(marimba(st(m + (12 if (k // 32) % 2 else 0)), 0.4), tt, 0.13)
        if k % 8 == 0:
            ch = [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]][(k // 8) % 4]
            for n_ in ch:
                put(sine(st(n_ - 12), q * 7) * env(q * 7, 0.02, 2.0), tt, 0.04)
        tt += q; k += 1
    fi = int(0.02 * SR); x[:fi] *= np.linspace(0, 1, fi)
    fo = int(0.2 * SR); x[-fo:] *= np.linspace(1, 0.6, fo)
    return x

save("music", music(TOTAL, ((PUNCH_T - 0.4, PUNCH_T + 0.05),)), -6)
print("ok")
