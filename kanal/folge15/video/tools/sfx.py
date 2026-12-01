"""Synthesise free sound effects and a light sea-shanty groove for Folge 15 "Sealand" (no external sources, nothing paid).
Usage: python3 sfx.py <out_dir> <total_seconds> <music_gap_start>"""
import sys, wave
import numpy as np

OUT = sys.argv[1]
TOTAL = float(sys.argv[2])
GAP0 = float(sys.argv[3])
SR = 44100
rng = np.random.default_rng(1967)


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




# --- cartoon basics (same recipes as before) ---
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
save("swish", whoosh(0.18), -6)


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


def sparkle():
    notes = [1760, 2217, 2637, 3520]
    return np.concatenate([sine(f, 0.07) * env(0.07, 0.001, 18) for f in notes] + [sine(4186, 0.3) * env(0.3, 0.001, 10) * 0.6])

save("sparkle", sparkle(), -9)


def jump():
    d = 0.22
    tt = t(d)
    return sine(300 + 900 * (tt / d) ** 0.7, d) * env(d, 0.002, 9)

save("jump", jump(), -9)


def stamp():
    d = 0.45
    return thud(d, 120, 50) + bandnoise(d, 0.1, 0.8) * env(d, 0.0003, 45) * 0.9

save("stamp", stamp(), -2)


def hmm():
    d = 0.55
    tt = t(d)
    f = np.where(tt < 0.3, 180, 180 + 120 * (tt - 0.3) / 0.25)
    x = sum(sine(f * h, d) / h ** 1.3 for h in range(1, 6))
    return lowpass(x * np.minimum(1, tt / 0.04) * np.minimum(1, (d - tt) / 0.1), 0.25)

save("hmm", hmm(), -8)
save("zoom", sine(300 + 1500 * (t(0.35) / 0.35), 0.35) * np.sin(np.pi * t(0.35) / 0.35), -12)
save("error", mix(0.4, [(0, sine(330, 0.18) * env(0.18, 0.002, 4), 1), (0.2, sine(247, 0.2) * env(0.2, 0.002, 4), 1)]), -9)

# --- shared helpers from Folge 12 ---
save("click", bandnoise(0.05, 0.3, 0.95) * env(0.05, 0.0002, 120) + sine(2400, 0.05) * env(0.05, 0.0005, 90) * 0.5, -6)
save("paper", lowpass(bandnoise(0.35, 0.1, 0.9), 0.7) * np.sin(np.pi * t(0.35) / 0.35) ** 2, -9)
save("brush", lowpass(bandnoise(0.4, 0.05, 0.8), 0.5) * np.sin(np.pi * t(0.4) / 0.4), -8)
save("thud", thud(0.35, 120, 55), -5)
save("shine", np.concatenate([sine(f, 0.06) * env(0.06, 0.001, 14) for f in [2093, 2637, 3136, 4186]]), -12)

def womp():
    parts = []
    for k, (f0, d) in enumerate([(233, 0.32), (220, 0.32), (207, 0.32), (196, 0.7)]):
        tt = t(d)
        f = f0 * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * tt)) * (1 - (0.06 * tt / d if k == 3 else 0))
        x = sum(sine(f * h, d) / h ** 0.9 for h in range(1, 7))
        parts.append((k * 0.34, lowpass(x, 0.2) * np.minimum(1, tt / 0.03) * np.minimum(1, (d - tt) / 0.08), 1))
    return mix(1.75, parts)

save("womp", womp(), -9)

def cricket(d=1.2):
    x = np.zeros(int(SR * d))
    for k in range(4):
        at = 0.1 + k * 0.28
        for j in range(5):
            g = sine(4200, 0.012) * env(0.012, 0.0005, 150)
            i = int((at + j * 0.022) * SR); x[i:i + len(g)] += g
    return x

save("cricket", cricket(), -12)

def wind(d=1.4):
    tt = t(d)
    n = rng.standard_normal(int(SR * d))
    out = np.zeros_like(n); s = 0.0
    a = 0.015 + 0.025 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.9 * tt))
    for i, v in enumerate(n):
        s += a[i] * (v - s); out[i] = s
    return out * np.sin(np.pi * tt / d)

save("wind", wind(), -9)


# --- shared from Folge 14 ---
def tick1(f=2200):
    return (sine(f, 0.04) + bandnoise(0.04, 0.3, 0.9) * 0.6) * env(0.04, 0.0003, 120)

save("ratchet", mix(0.9, [(k * 0.09, tick1(1400 + 80 * (k % 3)), 1 - 0.05 * k) for k in range(10)]), -10)
save("drop", thud(0.18, 300, 160) + bandnoise(0.18, 0.1, 0.7) * env(0.18, 0.0003, 70) * 0.4, -8)

def shimmer(d=1.0):
    tt = t(d)
    x = sum(sine(f, d) * (0.5 + 0.5 * np.sin(2 * np.pi * r * tt + k)) for k, (f, r) in enumerate([(2637, 5), (3136, 7), (3951, 6), (5274, 9)]))
    return x * np.minimum(1, tt / 0.15) * np.minimum(1, (d - tt) / 0.5)

save("shimmer", shimmer(), -14)

def scribble(d=0.5):
    x = np.zeros(int(SR * d))
    for k in range(6):
        at = 0.02 + k * 0.075
        g = lowpass(bandnoise(0.05, 0.2, 0.9), 0.6) * np.sin(np.pi * t(0.05) / 0.05)
        i = int(at * SR); x[i:i + len(g)] += g
    return x

save("scribble", scribble(), -10)

def _pad(sig, n):
    return np.pad(sig, (0, max(0, n - len(sig))))[:n]

# --- new for Folge 15 (North Sea, flag, crown, ship's bell, paddle, splash) ---
def surf(d=1.6):  # a soft wave: lowpassed noise that swells and falls
    tt = t(d)
    n = rng.standard_normal(int(SR * d))
    out = np.zeros_like(n); s = 0.0
    a = 0.02 + 0.06 * np.sin(np.pi * tt / d) ** 2
    for i, v in enumerate(n):
        s += a[i] * (v - s); out[i] = s
    return out * np.sin(np.pi * tt / d) ** 1.5

save("surf", surf(), -8)

def flap(d=0.5):  # flag flutter: noise bursts at ~14 Hz
    tt = t(d)
    n = lowpass(bandnoise(d, 0.05, 0.6), 0.5)
    return n * (0.5 + 0.5 * np.sin(2 * np.pi * 14 * tt)) ** 2 * np.sin(np.pi * tt / d)

save("flap", flap(), -10)

def gull():  # two synthetic cries: falling glide with vibrato and harmonics
    def cry(d, f0, f1):
        tt = t(d)
        f = (f1 + (f0 - f1) * np.exp(-tt * 6)) * (1 + 0.02 * np.sin(2 * np.pi * 22 * tt))
        x = sum(sine(f * h, d) / h ** 1.5 for h in range(1, 5))
        return lowpass(x, 0.35) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.08)
    return mix(0.75, [(0, cry(0.3, 1500, 950), 1), (0.36, cry(0.34, 1400, 880), 0.8)])

save("gull", gull(), -12)
save("step", thud(0.14, 260, 140) + _pad(tick1(900), int(SR * 0.14)) * 0.4, -9)

def fanfare():  # short brassy D-major call
    def note(f, d):
        tt = t(d)
        x = sum(square(f * (1 + 0.004 * k), d, 0.42) for k in range(2))
        return lowpass(x, 0.18) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.06)
    return mix(0.75, [(0, note(293.7, 0.14), 1), (0.15, note(370, 0.14), 1), (0.3, note(440, 0.42), 1), (0.3, note(587.3, 0.42), 0.6)])

save("fanfare", fanfare(), -8)
save("hoist", mix(1.0, [(k * 0.1, tick1(900 + 90 * k), 0.8) for k in range(9)]), -11)
save("shipbell", bell(880, 1.4, 2.5) + bell(1320, 1.4, 3.5) * 0.3, -6)

def paddle():  # plop + small splash
    d = 0.3
    tt = t(d)
    return sine(500 - 300 * tt / d, d) * env(d, 0.002, 18) * 0.7 + lowpass(bandnoise(d, 0.1, 0.8), 0.5) * env(d, 0.002, 14)

save("paddle", paddle(), -8)

def splash2(d=0.8):
    tt = t(d)
    n = rng.standard_normal(int(SR * d))
    out = np.zeros_like(n); s = 0.0
    for i, v in enumerate(n):
        a = 0.5 * np.exp(-i / len(n) * 3) + 0.03
        s += a * (v - s); out[i] = s
    x = out * env(d, 0.004, 4.5)
    for k in range(6):
        f0 = rng.uniform(500, 1100)
        b = np.concatenate([np.zeros(int(SR * (0.15 + k * 0.08))), sine(f0 + 1500 * t(0.05), 0.05) * env(0.05, 0.001, 50) * 0.2])
        x = x + _pad(b, len(x))
    return x

save("splash", splash2(), -4)

# --- music: light sea shanty (oom-pah-pah, 3/4 at 168 bpm): accordion chords, bass, triangle melody; D minor; short gap before the punchline ---
def music(total, gaps):
    N = int(round(SR * total))
    x = np.zeros(N)
    spb = 60 / 168

    def put(sig, at, g=1.0):
        for g0, g1 in gaps:
            if g0 <= at < g1:
                return
        i = int(at * SR); j = min(N, i + len(sig))
        if i < N:
            x[i:j] += sig[: j - i] * g

    st = lambda s: 293.66 * 2 ** (s / 12)  # D4
    prog = [[0, 3, 7], [-2, 2, 5], [-4, 0, 3], [-5, -1, 2]]  # Dm C Bb A
    mel = [[7, 3, 0], [5, 2, -2], [3, 0, -4], [4, 2, -1]]
    kick = thud(0.18, 110, 50)

    def accord(notes, d):
        tt = t(d)
        sig = sum(lowpass(square(st(s) * (1 + 0.003 * k), d, 0.4), 0.12) for k, s in enumerate(notes))
        return sig * np.minimum(1, tt / 0.01) * np.minimum(1, (d - tt) / 0.04)

    bar = 0
    while bar * 3 * spb < total:
        tb = bar * 3 * spb
        ch = prog[(bar // 2) % 4]
        put(tri(st(ch[0] - 24), spb * 0.9) * env(spb * 0.9, 0.003, 5), tb, 0.35)
        put(kick, tb, 0.18)
        for k in (1, 2):
            put(accord(ch, spb * 0.55), tb + k * spb, 0.05)
        m = mel[(bar // 2) % 4]
        for k in range(3):
            put(tri(st(m[k] + 12), spb * 0.8) * env(spb * 0.8, 0.003, 7), tb + k * spb, 0.07 if bar % 2 == 0 else 0.05)
        bar += 1
    fi = int(0.02 * SR); x[:fi] *= np.linspace(0, 1, fi)
    fo = int(0.2 * SR); x[-fo:] *= np.linspace(1, 0.6, fo)
    return x

save("music", music(TOTAL, ((GAP0, GAP0 + 0.3),)), -6)
print("ok")
