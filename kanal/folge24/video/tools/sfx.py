"""Synthesise free sound effects and an OWN playful tune for Folge 24 "Der große Mond-Schwindel" (no external sources,
nothing paid: an own D-major tune in 112 bpm, celesta-like bells over a plucked bass and a soft brush; all effects synthesised,
soft, no scare effect).
Usage: python3 sfx.py <out_dir> <total_seconds> <punch_time>"""
import sys, wave
import numpy as np

OUT = sys.argv[1]
TOTAL = float(sys.argv[2])
PUNCH_T = float(sys.argv[3])
SR = 44100
rng = np.random.default_rng(24)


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

# --- new for Folge 24 ---
sm = lambda d: np.sin(np.pi * t(d) / d)  # smooth swell envelope
def softpuff(d=0.35):
    return lowpass(bandnoise(d, 0.03, 0.4), 0.4) * sm(d) ** 1.5
def crinkle(d, rate=30, seed=1):  # paper: many tiny soft crackles in band-passed noise
    r = np.random.default_rng(seed); x = np.zeros(int(SR * d))
    for k in range(int(d * rate)):
        at = r.uniform(0, d - 0.03); c = bandnoise(0.025, 0.25, 0.9) * env(0.025, 0.001, 120) * r.uniform(0.3, 1)
        i = int(at * SR); x[i:i + len(c)] += c[: len(x) - i]
    return x + lowpass(bandnoise(d, 0.1, 0.7), 0.6) * sm(d) * 0.3
save("paper", crinkle(0.35, 40, 3) * sm(0.35) ** 0.4, -9)
save("rustle", crinkle(0.7, 28, 5) * sm(0.7) ** 0.6, -13)
save("flick", lowpass(bandnoise(0.09, 0.2, 0.9), 0.7) * env(0.09, 0.002, 30) + sine(1400, 0.09) * env(0.09, 0.001, 60) * 0.15, -10)
def flutter(d=0.6, rate=9):  # soft wing beats: low-passed puffs at ~9 Hz
    x = np.zeros(int(SR * d)); k = 0.0
    while k < d - 0.06:
        p = lowpass(bandnoise(0.06, 0.02, 0.35), 0.4) * np.sin(np.pi * t(0.06) / 0.06); i = int(k * SR); x[i:i + len(p)] += p[: len(x) - i]; k += 1 / rate
    return x * sm(d) ** 0.5
save("flutter", flutter(), -12)
save("flap", flutter(0.3, 7), -12)
save("hop", sine(260 + 380 * (t(0.18) / 0.18) ** 0.6, 0.18) * env(0.18, 0.002, 10), -11)
def ratchet(d=0.32, n=6):  # telescope segment sliding out: a few soft clicks rising
    x = np.zeros(int(SR * d))
    for k in range(n):
        c = sine(1100 + 120 * k, 0.03) * env(0.03, 0.0005, 90) + bandnoise(0.03, 0.2, 0.9) * env(0.03, 0.0003, 150) * 0.3
        i = int(k * d / n * SR); x[i:i + len(c)] += c[: len(x) - i]
    return x
save("ratchet", ratchet(), -12)
save("zoom", sine(220 + 500 * (t(1.2) / 1.2) ** 1.4, 1.2) * sm(1.2) * 0.5 + lowpass(bandnoise(1.2, 0.05, 0.4), 0.4) * sm(1.2) * 0.3, -15)
save("snip", bandnoise(0.07, 0.3, 0.98) * env(0.07, 0.0005, 60) + sine(3200, 0.07) * env(0.07, 0.0005, 80) * 0.3, -11)
def step(d=0.12):  # soft padded footstep
    return lowpass(bandnoise(d, 0.01, 0.2), 0.2) * env(d, 0.004, 30) + sine(110, d) * env(d, 0.003, 30) * 0.5
save("step", step(), -9)
save("cheer", lowpass(bandnoise(1.1, 0.05, 0.7), 0.6) * sm(1.1) * (0.7 + 0.3 * np.sin(2 * np.pi * 5 * t(1.1))) + mix(1.1, [(0.1, sine(880 + 300 * t(0.3) / 0.3, 0.3) * sm(0.3), 0.15), (0.35, sine(990 + 300 * t(0.3) / 0.3, 0.3) * sm(0.3), 0.12)]), -18)
def plop(d=0.22, f0=520, f1=180):  # soft bubbly plop, no click
    tt = t(d); f = f1 + (f0 - f1) * np.exp(-tt * 25)
    return sine(f, d) * np.minimum(1, tt / 0.006) * np.exp(-tt * 18)
save("plop", plop(), -9)
save("scraps", crinkle(1.0, 22, 9) * np.exp(-t(1.0) * 1.5), -14)
def scribble(d=0.45):
    return lowpass(bandnoise(d, 0.3, 0.95), 0.7) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 11 * t(d)))) * sm(d) ** 0.5
save("scribble", scribble(), -16)
save("stamp", thud(0.4, 160, 60) + pad(bandnoise(0.08, 0.05, 0.6) * env(0.08, 0.002, 40) * 0.4, int(SR * 0.4)), -3)
save("thump", thud(0.35, 120, 50), -5)
save("fall", sine(900 - 600 * (t(0.5) / 0.5) ** 0.8, 0.5) * sm(0.5) * 0.6, -13)
save("tada", mix(0.8, [(0, (lambda f, d: (sine(f, d) + 0.5 * sine(2 * f, d) + 0.3 * sine(3 * f, d)) * np.minimum(1, t(d) / 0.02) * np.exp(-t(d) * 3))(587, 0.18), 1), (0.16, (sine(880, 0.6) + 0.5 * sine(1760, 0.6)) * np.minimum(1, t(0.6) / 0.02) * np.exp(-t(0.6) * 3), 1)]), -11)
def brass(f, d):
    return (sine(f, d) + 0.5 * sine(2 * f, d) + 0.3 * sine(3 * f, d)) * np.minimum(1, t(d) / 0.03) * np.minimum(1, (d - t(d)) / 0.06)
save("fanfare", mix(0.95, [(0, brass(440, 0.14), 1), (0.15, brass(554, 0.14), 1), (0.3, brass(659, 0.14), 1), (0.45, brass(880, 0.45), 1)]), -12)
save("hmm", mix(0.6, [(0, sine(330 + 40 * t(0.22) / 0.22, 0.22) * sm(0.22), 1), (0.28, sine(370 + 90 * t(0.3) / 0.3, 0.3) * sm(0.3), 1)]), -12)


# --- music: own tune in D major, 112 bpm (celesta-like bells, plucked bass, soft brush); a short gap before the punchline ---
def celesta(f, d=0.5):
    return (sine(f, d) + 0.35 * sine(2 * f, d) * np.exp(-t(d) * 12) + 0.12 * sine(3.98 * f, d) * np.exp(-t(d) * 20)) * env(d, 0.002, 6)
def music(total, gaps):
    N = int(round(SR * total))
    x = np.zeros(N)
    q = 60 / 112 / 2  # eighth notes

    def put(sig, at, g=1.0):
        for g0, g1 in gaps:
            if g0 <= at < g1:
                return
        i = int(at * SR); j = min(N, i + len(sig))
        if i < N:
            x[i:j] += sig[: j - i] * g

    st = lambda s: 293.66 * 2 ** (s / 12)  # D4
    bass = [0, 0, 7, 0, -3, -3, 4, -3, -5, -5, 2, -5, -7, -7, 0, 2]  # D, B-, G, A (own)
    mel = [12, None, 9, None, 7, 9, 12, None, 14, 12, None, 9, 7, None, None, None,
           9, None, 7, 4, None, 7, 9, None, 7, None, 4, 2, 4, None, None, None]
    tt, k = 0.0, 0
    while tt < total:
        if k % 2 == 0:
            put(sine(st(bass[(k // 2) % 16] - 12), 0.32) * env(0.32, 0.004, 7), tt, 0.32)
        put(lowpass(bandnoise(0.08, 0.4, 0.95), 0.8) * sm(0.08), tt + (q * 0.5 if k % 2 else 0), 0.03)
        m = mel[k % 32]
        if m is not None:
            put(celesta(st(m), 0.55), tt, 0.12)
        if k % 8 == 0:
            ch = [[0, 4, 7], [-3, 0, 4], [-5, -1, 2], [-7, -3, 0]][(k // 8) % 4]
            for n_ in ch:
                put(sine(st(n_ - 12), q * 7) * env(q * 7, 0.03, 1.8), tt, 0.035)
        tt += q; k += 1
    fi = int(0.02 * SR); x[:fi] *= np.linspace(0, 1, fi)
    fo = int(0.2 * SR); x[-fo:] *= np.linspace(1, 0.6, fo)
    return x

save("music", music(TOTAL, ((PUNCH_T - 0.4, PUNCH_T + 0.05),)), -6)
print("ok")
