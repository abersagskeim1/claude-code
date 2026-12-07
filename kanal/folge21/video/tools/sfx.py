"""Synthesise free sound effects and an OWN road-trip tune for Folge 21 "Dagen H" (no external sources,
nothing paid: an own G-major tune in 120 bpm, plucked marimba-like tones, a sine bass, soft claps and a shaker).
Usage: python3 sfx.py <out_dir> <total_seconds> <punch_time>"""
import sys, wave
import numpy as np

OUT = sys.argv[1]
TOTAL = float(sys.argv[2])
PUNCH_T = float(sys.argv[3])
SR = 44100
rng = np.random.default_rng(21)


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

# --- kept recipes (stamp, twinkle) ---
save("stamp", thud(0.4, 120, 50) + pad(lowpass(bandnoise(0.12, 0.05, 0.7), 0.5) * env(0.12, 0.0005, 30), int(SR * 0.4)) * 0.9, -2)
save("twinkle", np.concatenate([sine(f, 0.09) * env(0.09, 0.001, 14) for f in [2637, 3136, 3951, 3136, 4699]]), -13)

# --- new for Folge 21: toy horn, tyre skid, drive-by, bus rumble, map blips, ballot paper, rising/falling slides, buzz, clock tick,
# alarm bell, brake squeal, sign glow, sand, gong ---
def honk(d=0.42):  # a two-tone toy horn "meep-meep"
    a = lowpass(square(466, 0.16, 0.5), 0.25) + 0.6 * lowpass(square(587, 0.16, 0.5), 0.25)
    b = lowpass(square(440, 0.2, 0.5), 0.25) + 0.6 * lowpass(square(554, 0.2, 0.5), 0.25)
    ea = np.minimum(1, t(0.16) / 0.01) * np.minimum(1, (0.16 - t(0.16)) / 0.02)
    eb = np.minimum(1, t(0.2) / 0.01) * np.minimum(1, (0.2 - t(0.2)) / 0.04)
    return mix(d, [(0, a * ea, 1), (0.2, b * eb, 1)])

save("honk", honk(), -7)
save("skid", lowpass(bandnoise(0.5, 0.3, 0.95), 0.7) * np.sin(np.pi * t(0.5) / 0.5) * 0.6 + sine(1700 - 500 * t(0.5), 0.5) * np.sin(np.pi * t(0.5) / 0.5) * 0.25, -10)


def drive(d=0.8):  # a little car passing by: a buzzy engine that swells and drops in pitch
    tt = t(d)
    f = 120 - 40 * tt / d
    v = lowpass(square(f, d, 0.35), 0.15) + 0.4 * sine(2 * f, d)
    return v * np.sin(np.pi * tt / d) ** 1.5

save("drive", drive(), -10)
save("bus", drive(1.0) * 0.8 + pad(lowpass(bandnoise(0.15, 0.05, 0.4), 0.3) * env(0.15, 0.002, 20), int(SR * 1.0)) * 0.3, -9)
save("blip", sine(880 + 600 * t(0.12) / 0.12, 0.12) * env(0.12, 0.001, 20), -10)
save("paper", lowpass(bandnoise(0.25, 0.2, 0.95), 0.8) * env(0.25, 0.002, 14) + pad(thud(0.12, 220, 120) * 0.3, int(SR * 0.25)), -10)
save("rise", sine(300 + 700 * (t(0.5) / 0.5) ** 1.5, 0.5) * np.sin(np.pi * t(0.5) / 0.5) * 0.6 + tri(150 + 350 * t(0.5) / 0.5, 0.5) * np.sin(np.pi * t(0.5) / 0.5) * 0.3, -11)
save("fall", sine(1100 - 850 * (t(0.6) / 0.6) ** 0.8, 0.6) * np.sin(np.pi * t(0.6) / 0.6) ** 0.5 * 0.7 + tri(500 - 400 * t(0.6) / 0.6, 0.6) * np.sin(np.pi * t(0.6) / 0.6) * 0.3, -9)
save("buzz", lowpass(square(110, 0.35, 0.5), 0.3) * env(0.35, 0.002, 6), -12)
save("tick", (sine(2400, 0.05) * env(0.05, 0.0005, 80) + bandnoise(0.05, 0.3, 0.95) * env(0.05, 0.0003, 120) * 0.5), -8)
save("alarm", mix(0.5, [(k * 0.05, bell(1760 if k % 2 else 1568, 0.12, 30), 1) for k in range(9)]), -10)
save("brake", sine(2200 + 120 * np.sin(2 * np.pi * 30 * t(0.6)), 0.6) * np.sin(np.pi * t(0.6) / 0.6) * (1 - t(0.6) / 0.6) * 0.4 + lowpass(bandnoise(0.6, 0.3, 0.9), 0.6) * np.sin(np.pi * t(0.6) / 0.6) * 0.3, -12)
save("glow", sum(sine(f, 1.0) * np.minimum(1, t(1.0) / (0.05 + 0.08 * i)) * np.exp(-t(1.0) * 2.5) / (i + 1) for i, f in enumerate([784, 988, 1175, 1568])), -9)
save("sand", lowpass(bandnoise(0.8, 0.4, 0.98), 0.9) * np.sin(np.pi * t(0.8) / 0.8) * (0.6 + 0.4 * np.sin(2 * np.pi * 23 * t(0.8))), -18)
save("gong", sum(sine(f, 1.4) * env(1.4, 0.002, 2.4 + i) / (i + 1) for i, f in enumerate([110, 165.4, 220.8, 296, 372])) + pad(thud(0.4, 140, 50), int(SR * 1.4)) * 0.6, -3)


# --- music: own road-trip tune in G major, 120 bpm (marimba-like plucks, sine bass, soft claps, shaker); a short gap before the punchline ---
def music(total, gaps):
    N = int(round(SR * total))
    x = np.zeros(N)
    e8 = 60 / 120 / 2

    def put(sig, at, g=1.0):
        for g0, g1 in gaps:
            if g0 <= at < g1:
                return
        i = int(at * SR); j = min(N, i + len(sig))
        if i < N:
            x[i:j] += sig[: j - i] * g

    st = lambda s: 392.0 * 2 ** (s / 12)  # G4
    chords = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [2, 7, 11]]  # G, Em, C, D (own progression)
    mel = [0, 2, 1, 2, 0, 1, 2, 1]
    tt, k = 0.0, 0
    while tt < total:
        ch = chords[(k // 8) % 4]
        s = ch[mel[k % 8]] + (12 if (k // 16) % 2 else 0)
        mar = (sine(st(s), 0.3) + 0.3 * sine(st(s) * 4, 0.3) * env(0.3, 0.001, 40)) * env(0.3, 0.001, 14)
        if k % 8 not in (3, 7):
            put(mar, tt, 0.16)
        if k % 4 == 0:
            put(sine(st(ch[0] - 24), e8 * 3.6) * np.minimum(1, t(e8 * 3.6) / 0.02) * np.exp(-t(e8 * 3.6) * 2), tt, 0.32)
            put(thud(0.2, 120, 55) * 0.5, tt, 0.22)
        if k % 4 == 2:
            put(lowpass(bandnoise(0.08, 0.2, 0.9), 0.7) * env(0.08, 0.001, 40), tt, 0.12)
        put(lowpass(bandnoise(0.03, 0.6, 0.99), 0.95) * env(0.03, 0.001, 90), tt + e8 * 0.5, 0.035)
        tt += e8; k += 1
    fi = int(0.02 * SR); x[:fi] *= np.linspace(0, 1, fi)
    fo = int(0.2 * SR); x[-fo:] *= np.linspace(1, 0.6, fo)
    return x

save("music", music(TOTAL, ((PUNCH_T - 0.35, PUNCH_T + 0.05),)), -6)
print("ok")
