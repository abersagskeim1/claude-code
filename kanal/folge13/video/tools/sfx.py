"""Synthesise free sound effects and a small-town banjo groove for Folge 13 "Ein Hund als Buergermeister" (no external sources, nothing paid).
Usage: python3 sfx.py <out_dir> <total_seconds> <music_gap_start>"""
import sys, wave
import numpy as np

OUT = sys.argv[1]
TOTAL = float(sys.argv[2])
GAP0 = float(sys.argv[3])
SR = 44100
rng = np.random.default_rng(1998)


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

# --- new for Folge 13 (small river town, dogs, election, coins) ---
def bark(f0=520, d=0.22, n=1, gap=0.17):  # cartoon "wuff": formant-ish buzz with a fast pitch drop
    def one():
        tt = t(d)
        f = f0 * (1.25 - 0.45 * tt / d)
        x = square(f, d, 0.3) * 0.5 + sine(f, d) + 0.4 * sine(2.02 * f, d) + bandnoise(d, 0.05, 0.5) * 0.4
        e = np.minimum(1, tt / 0.01) * np.exp(-tt * 9)
        return lowpass(x * e, 0.25)
    return mix(d + (n - 1) * gap + 0.02, [(k * gap, one(), 1.0 - 0.15 * k) for k in range(n)])

save("bark", bark(520, 0.22, 2), -5)
save("bark2", bark(700, 0.18, 1), -6)
save("bark3", bark(380, 0.26, 2, 0.2), -5)

def cheer(d=1.4):  # small crowd: many band-limited noise voices + a few rising "yay" tones
    tt = t(d)
    x = lowpass(bandnoise(d, 0.02, 0.4), 0.5) * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * tt))
    for k in range(6):
        f0 = rng.uniform(300, 520)
        x += sine(f0 * (1 + 0.25 * tt / d) * (1 + 0.02 * np.sin(2 * np.pi * rng.uniform(4, 7) * tt)), d) * 0.12
    return x * np.minimum(1, tt / 0.08) * np.minimum(1, (d - tt) / 0.5)

save("cheer", cheer(), -9)

def party(d=0.5):  # party horn / blower
    tt = t(d)
    f = 420 + 180 * np.minimum(1, tt / 0.12)
    x = square(f * (1 + 0.01 * np.sin(2 * np.pi * 30 * tt)), d, 0.4)
    return lowpass(x, 0.2) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.08)

save("party", party(), -12)

def coin(d=0.5):  # bright metallic clink
    return sum(sine(f, d) * env(d, 0.0005, k) * g for f, k, g in [(2637, 9, 1), (3951, 12, 0.6), (5274, 16, 0.35), (1318, 7, 0.3)])

save("coin", coin(), -9)

def jingle(d=0.35):
    return mix(d, [(k * 0.05, coin(0.25) * 0.6, 1 - 0.2 * k) for k in range(3)])

save("jingle", jingle(), -11)

def clunk(d=0.35):  # wooden box: knock + body resonance
    tt = t(d)
    return thud(d, 180, 90) * 0.8 + sine(240, d) * env(d, 0.001, 22) * 0.6 + bandnoise(d, 0.1, 0.6) * env(d, 0.0003, 70) * 0.5

save("clunk", clunk(), -4)

def spin(d=0.8):  # spinning coin wobble
    tt = t(d)
    return sine(1800 + 300 * np.sin(2 * np.pi * 9 * tt), d) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * tt)) * np.sin(np.pi * tt / d)

save("spin", spin(), -16)

def flap(d=0.06):  # split-flap card
    return (bandnoise(d, 0.2, 0.9) + sine(900, d) * 0.4) * env(d, 0.0002, 90)

save("flap", flap(), -8)

def river(d=2.6):  # soft water babble
    tt = t(d)
    x = lowpass(bandnoise(d, 0.01, 0.15), 0.5)
    for k in range(18):
        at = rng.uniform(0, d - 0.1)
        f0 = rng.uniform(500, 1100)
        g = sine(f0 + 600 * t(0.06) / 0.06, 0.06) * env(0.06, 0.003, 40)
        i = int(at * SR); x[i:i + len(g)] += g * 0.25
    return x * np.minimum(1, tt / 0.3) * np.minimum(1, (d - tt) / 0.6)

save("river", river(), -10)

def bird(d=0.5):
    tt = t(d)
    x = np.zeros(int(SR * d))
    for k, at in enumerate([0.0, 0.16, 0.3]):
        dd = 0.1
        g = sine(2600 + 1200 * np.sin(np.pi * t(dd) / dd), dd) * np.sin(np.pi * t(dd) / dd)
        i = int(at * SR); x[i:i + len(g)] += g
    return x

save("bird", bird(), -14)

def brass(f, d, bright=0.7):
    tt = t(d)
    x = sum(sine(f * h, d) * bright ** (h - 1) for h in range(1, 8))
    return lowpass(x, 0.3) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.06) * (1 + 0.03 * np.sin(2 * np.pi * 6 * tt))

def fanfare():  # small kazoo-trumpet fanfare
    n = [(0, 392, 0.12), (0.13, 392, 0.12), (0.26, 523, 0.36)]
    return mix(0.7, [(a, brass(f, d), 1) for a, f, d in n])

save("fanfare", fanfare(), -9)
save("salute", mix(0.5, [(0, brass(523, 0.12), 1), (0.14, brass(659, 0.3), 1)]), -10)

# --- music: small-town banjo groove (112 bpm): plucked banjo rolls, upright-bass, brushed snare; G major; short gap before the punchline ---
def pluck(f, d, bright=0.5):
    tt = t(d)
    return sum(sine(f * h, d) * np.exp(-tt * (3 + h * 2.2)) * (bright ** (h - 1)) for h in range(1, 7)) * env(d, 0.002, 0.1)

def banjo(f, d=0.3):
    tt = t(d)
    return sum(sine(f * h, d) * np.exp(-tt * (9 + h * 5)) * (0.7 ** (h - 1)) for h in range(1, 8)) * env(d, 0.001, 0.1)

def music(total, gaps):
    N = int(round(SR * total))
    x = np.zeros(N)
    spb = 60 / 112

    def put(sig, at, g=1.0):
        for g0, g1 in gaps:
            if g0 <= at < g1:
                return
        i = int(at * SR); j = min(N, i + len(sig))
        if i < N:
            x[i:j] += sig[: j - i] * g

    st = lambda s: 196.0 * 2 ** (s / 12)  # G3
    prog = [0, 5, 7, 0]  # G C D G
    roll = [[0, 4, 7, 12], [5, 9, 12, 17], [7, 11, 14, 19], [0, 4, 7, 12]]
    brush = bandnoise(0.12, 0.3, 0.95) * env(0.12, 0.004, 25)
    kick = thud(0.22, 100, 45)
    bar = 0
    while bar * 4 * spb < total:
        tb = bar * 4 * spb
        r = prog[bar % 4]
        for beat in range(4):
            at = tb + beat * spb
            put(pluck(st(r - 12 + (7 if beat % 2 else 0)), spb * 0.9, 0.3), at, 0.6)
            if beat in (0, 2):
                put(kick, at, 0.3)
            else:
                put(brush, at, 0.18)
            for k in range(2):
                put(banjo(st(roll[bar % 4][(beat * 2 + k) % 4] + 12)), at + k * spb / 2, 0.16)
        bar += 1
    fi = int(0.02 * SR); x[:fi] *= np.linspace(0, 1, fi)
    fo = int(0.2 * SR); x[-fo:] *= np.linspace(1, 0.6, fo)
    return x

save("music", music(TOTAL, ((GAP0, GAP0 + 0.3),)), -6)
print("ok")
