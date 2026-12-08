"""Synthesise free sound effects and an OWN 1950s swing tune for Folge 22 "Die Spaghetti-Ernte" (no external sources,
nothing paid: an own F-major tune in 116 bpm, vibraphone-like bell tones, a walking sine bass, brushed snare and soft clicks).
Usage: python3 sfx.py <out_dir> <total_seconds> <punch_time>"""
import sys, wave
import numpy as np

OUT = sys.argv[1]
TOTAL = float(sys.argv[2])
PUNCH_T = float(sys.argv[3])
SR = 44100
rng = np.random.default_rng(22)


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

# --- new for Folge 22 ---
sm = lambda d: np.sin(np.pi * t(d) / d)  # smooth swell envelope
save("tvhum", (sine(120, 0.9) * 0.6 + sine(240, 0.9) * 0.25 + lowpass(bandnoise(0.9, 0.3, 0.9), 0.6) * 0.15) * sm(0.9) ** 0.7, -14)
save("click", bandnoise(0.06, 0.2, 0.95) * env(0.06, 0.0003, 90) + sine(1800, 0.06) * env(0.06, 0.0003, 70) * 0.4, -6)
save("tvon", sine(60 + 240 * (t(0.6) / 0.6) ** 0.5, 0.6) * sm(0.6) * 0.5 + lowpass(bandnoise(0.6, 0.2, 0.9), 0.5) * sm(0.6) * 0.3, -12)
# soft TV noise: band-limited hiss with a smooth swell, no gating
save("static", lowpass(bandnoise(1.3, 0.15, 0.9), 0.55) * sm(1.3) ** 0.6, -16)
save("tap", thud(0.25, 180, 80) + pad(bandnoise(0.05, 0.1, 0.7) * env(0.05, 0.0005, 60) * 0.5, int(SR * 0.25)), -4)
def horn(f, d):
    return (sine(f, d) + 0.5 * sine(2 * f, d) + 0.3 * sine(3 * f, d)) * np.minimum(1, t(d) / 0.03) * np.minimum(1, (d - t(d)) / 0.06)
save("fanfare", mix(0.75, [(0, horn(523, 0.16), 1), (0.17, horn(659, 0.16), 1), (0.34, horn(784, 0.4), 1)]), -12)
save("wind", lowpass(bandnoise(1.4, 0.02, 0.2), 0.3) * sm(1.4) ** 1.5, -14)
def cowbell(d=0.6):
    return (square(562, d, 0.5) * 0.5 + square(845, d, 0.5) * 0.5) * env(d, 0.001, 9)
save("cowbell", lowpass(cowbell(), 0.4), -14)
def pluck(f, d=0.35):  # Karplus-Strong string
    n = int(SR / f); buf = rng.uniform(-1, 1, n); out = np.zeros(int(SR * d))
    for i in range(len(out)):
        out[i] = buf[i % n]; buf[i % n] = 0.5 * (buf[i % n] + buf[(i + 1) % n]) * 0.996
    return out
save("pluck", pluck(392) + pad(pluck(587) * 0.5, int(SR * 0.35)), -8)
save("dirt", lowpass(bandnoise(0.25, 0.1, 0.8), 0.5) * env(0.25, 0.002, 18) + pad(thud(0.15, 160, 70) * 0.5, int(SR * 0.25)), -8)
def plop(f0=500, d=0.16):
    tt = t(d); f = f0 + 700 * tt / d
    return sine(f, d) * env(d, 0.001, 22)
save("plops", mix(0.8, [(k * 0.13, plop(380 + 60 * k), 1) for k in range(6)]), -10)
save("plop", plop(300, 0.22) + pad(lowpass(bandnoise(0.12, 0.1, 0.8), 0.6) * env(0.12, 0.001, 30) * 0.4, int(SR * 0.22)), -6)
def bug(d=0.7):  # insect buzz with vibrato
    tt = t(d); f = 220 + 25 * np.sin(2 * np.pi * 18 * tt)
    return lowpass(square(f, d, 0.3), 0.3) * sm(d) * (0.7 + 0.3 * np.sin(2 * np.pi * 7 * tt))
save("bug", bug(), -14)
save("swish", whoosh(0.22), -6)
def murmur(d=1.2):  # a calm, wordless voice-like hum (no speech)
    tt = t(d); f = 140 + 20 * np.sin(2 * np.pi * 2.3 * tt) + 10 * np.sin(2 * np.pi * 5.1 * tt)
    v = sum(sine(f * h, d) / h for h in range(1, 6))
    return lowpass(v, 0.25) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 3 * tt))) * sm(d) ** 0.5
save("murmur", murmur(), -16)
def ring(d=0.85):  # an old telephone bell: fast hammer on two bells
    x = np.zeros(int(SR * d)); k = 0
    while k * 0.04 < d - 0.05:
        b = bell(1760 if k % 2 else 1480, 0.1, 30); i = int(k * 0.04 * SR); j = min(len(x), i + len(b)); x[i:j] += b[: j - i]; k += 1
    return x * np.minimum(1, (d - t(d)) / 0.08)
save("ring", ring(), -10)
save("hmm", mix(0.6, [(0, sine(330 + 40 * t(0.22) / 0.22, 0.22) * sm(0.22), 1), (0.28, sine(370 + 90 * t(0.3) / 0.3, 0.3) * sm(0.3), 1)]), -12)
def clank(d=0.5):
    return sum(sine(f, d) * env(d, 0.0005, 9 + i * 3) / (i + 1) for i, f in enumerate([523, 1307, 2190, 3140])) + bandnoise(d, 0.2, 0.9) * env(d, 0.0003, 80) * 0.5
save("clank", clank(), -6)
save("roll", lowpass(bandnoise(0.5, 0.05, 0.5), 0.4) * sm(0.5) * (0.6 + 0.4 * np.sin(2 * np.pi * 16 * t(0.5))), -14)
def pour(d=1.1):  # water trickle: many tiny bubbles
    x = np.zeros(int(SR * d)); r = np.random.default_rng(5)
    for k in range(40):
        at = r.uniform(0, d - 0.06); x[int(at * SR): int(at * SR) + int(SR * 0.05)] += plop(r.uniform(900, 1800), 0.05) * r.uniform(0.3, 1)
    return x * sm(d) ** 0.4 + lowpass(bandnoise(d, 0.3, 0.95), 0.7) * sm(d) * 0.15
save("pour", pour(), -10)
save("shrug", mix(0.5, [(0, sine(392, 0.16) * sm(0.16), 1), (0.2, sine(330 - 60 * t(0.26) / 0.26, 0.26) * sm(0.26), 1)]), -11)
def slurp(d=0.4):
    tt = t(d); return lowpass(bandnoise(d, 0.2, 0.9), 0.4) * sm(d) * (0.5 + 0.5 * np.sin(2 * np.pi * (6 + 20 * tt) * tt)) + sine(300 + 600 * tt / d, d) * sm(d) * 0.3
save("slurp", slurp(), -8)


# --- music: own 1950s swing tune in F major, 116 bpm (vibraphone-like bells, walking sine bass, brushed snare, soft rim clicks);
# a short gap before the punchline ---
def music(total, gaps):
    N = int(round(SR * total))
    x = np.zeros(N)
    q = 60 / 116

    def put(sig, at, g=1.0):
        for g0, g1 in gaps:
            if g0 <= at < g1:
                return
        i = int(at * SR); j = min(N, i + len(sig))
        if i < N:
            x[i:j] += sig[: j - i] * g

    st = lambda s: 349.23 * 2 ** (s / 12)  # F4
    chords = [[0, 4, 7, 11], [2, 5, 9, 12], [-5, -1, 2, 5], [0, 4, 7, 9]]  # Fmaj7, Gm7, C7, F6 (own progression)
    walk = [[0, 4, 7, 9], [2, 5, 9, 7], [-5, -3, -1, 2], [0, -1, -3, -5]]
    mel = [7, 9, 7, 4, 5, 4, 2, 0, 2, 4, 5, 7, 9, 7, 5, 4]
    tt, k = 0.0, 0
    while tt < total:
        bar = (k // 4) % 4; ch = chords[bar]
        put(sine(st(walk[bar][k % 4] - 24), q * 0.9) * np.minimum(1, t(q * 0.9) / 0.01) * np.exp(-t(q * 0.9) * 3), tt, 0.34)
        if k % 2 == 1:
            put(lowpass(bandnoise(0.12, 0.3, 0.95), 0.8) * env(0.12, 0.002, 25), tt, 0.1)
        put(lowpass(bandnoise(0.05, 0.6, 0.99), 0.95) * env(0.05, 0.001, 60), tt + q * 0.66, 0.04)
        s = mel[k % 16] + (12 if (k // 16) % 2 else 0)
        if k % 4 != 3:
            put(bell(st(s), 0.45, 6) * 0.6, tt + (q * 0.66 if k % 2 else 0), 0.12)
        if k % 4 == 0:
            for n_ in ch[1:]:
                put(sine(st(n_ - 12), q * 1.6) * env(q * 1.6, 0.01, 2.5), tt, 0.05)
        tt += q; k += 1
    fi = int(0.02 * SR); x[:fi] *= np.linspace(0, 1, fi)
    fo = int(0.2 * SR); x[-fo:] *= np.linspace(1, 0.6, fo)
    return x

save("music", music(TOTAL, ((PUNCH_T - 0.4, PUNCH_T + 0.05),)), -6)
print("ok")
