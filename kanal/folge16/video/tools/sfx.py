"""Synthesise free sound effects and a light beach groove for Folge 16 "Der gesprengte Wal" (no external sources, nothing paid).
Usage: python3 sfx.py <out_dir> <total_seconds> <boom_time> <punch_time>"""
import sys, wave
import numpy as np

OUT = sys.argv[1]
TOTAL = float(sys.argv[2])
BOOM_T = float(sys.argv[3])
PUNCH_T = float(sys.argv[4])
SR = 44100
rng = np.random.default_rng(1970)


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


def _pad(sig, n):
    return np.pad(sig, (0, max(0, n - len(sig))))[:n]

# --- new for Folge 16 (beach, fuse, explosion, splats, umbrella, car dent, tape measure, camera) ---
def surf(d=1.6):  # a soft wave: lowpassed noise that swells and falls
    tt = t(d)
    n = rng.standard_normal(int(SR * d))
    out = np.zeros_like(n); s = 0.0
    a = 0.02 + 0.06 * np.sin(np.pi * tt / d) ** 2
    for i, v in enumerate(n):
        s += a[i] * (v - s); out[i] = s
    return out * np.sin(np.pi * tt / d) ** 1.5

save("surf", surf(), -8)

def gull():  # two synthetic cries
    def cry(d, f0, f1):
        tt = t(d)
        f = (f1 + (f0 - f1) * np.exp(-tt * 6)) * (1 + 0.02 * np.sin(2 * np.pi * 22 * tt))
        x = sum(sine(f * h, d) / h ** 1.5 for h in range(1, 5))
        return lowpass(x, 0.35) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.08)
    return mix(0.75, [(0, cry(0.3, 1600, 1000), 1), (0.36, cry(0.34, 1450, 900), 0.8)])

save("gull", gull(), -12)

def fuse(d=0.9):  # sizzle: crackling high noise
    n = bandnoise(d, 0.25, 0.95)
    tt = t(d)
    crack = (rng.random(len(n)) < 0.002).astype(float)
    crack = np.convolve(crack, np.exp(-np.arange(200) / 30), mode="same")
    return (n * (0.6 + 0.4 * np.sin(2 * np.pi * 17 * tt)) + crack * 0.8) * np.minimum(1, tt / 0.05) * np.minimum(1, (d - tt) / 0.2)

save("fuse", fuse(), -14)

def boom(d=1.8, big=True):  # a full but clean explosion: low sweep + rumble + soft crackle, smooth envelope (no clipping)
    tt = t(d)
    f = 34 + 70 * np.exp(-tt * 7)
    body = sine(f, d) * np.minimum(1, tt / 0.006) * np.exp(-tt * 2.2)
    n = rng.standard_normal(int(SR * d))
    rum = np.zeros_like(n); s = 0.0
    for i, v in enumerate(n):
        a = 0.004 + 0.06 * np.exp(-i / SR * 5)
        s += a * (v - s); rum[i] = s
    rum = rum / (np.max(np.abs(rum)) or 1) * np.minimum(1, tt / 0.01) * np.exp(-tt * 1.6)
    crack = lowpass(bandnoise(d, 0.08, 0.7), 0.4) * np.exp(-tt * 9) * 0.5
    x = body * 1.0 + rum * 0.9 + crack * (1 if big else 0.5)
    return np.tanh(x * 1.2) / np.tanh(1.2)

save("boom", boom(), -3)
save("boom_small", boom(0.7, False) * np.exp(-t(0.7) * 3), -6)

def splat(d=0.32):  # wet plop: falling tone + short squelch
    tt = t(d)
    return sine(420 * np.exp(-tt * 9) + 80, d) * env(d, 0.002, 16) + lowpass(bandnoise(d, 0.05, 0.6), 0.45) * env(d, 0.001, 22) * 0.8

save("splat", splat(), -5)

def umbrella(d=0.45):  # quick fabric whoosh + snap
    tt = t(d)
    sw = lowpass(bandnoise(d, 0.05, 0.7), 0.5) * np.sin(np.pi * np.minimum(1, tt / 0.3)) ** 2 * (tt < 0.3)
    snap = np.zeros(int(SR * d)); i = int(0.28 * SR); c = bandnoise(0.05, 0.2, 0.95) * env(0.05, 0.0003, 90) + sine(900, 0.05) * env(0.05, 0.0005, 60)
    snap[i:i + len(c)] += c[: len(snap) - i]
    return sw + snap * 1.2

save("umbrella", umbrella(), -7)

def crunch(d=0.6):  # metal dent: low thunk + metallic ring + crackle
    tt = t(d)
    ring = sum(sine(f, d) * env(d, 0.001, 9 + k * 2) / (k + 1) for k, f in enumerate([523, 811, 1307, 1911]))
    return thud(d, 160, 60) + ring * 0.5 + bandnoise(d, 0.1, 0.9) * env(d, 0.0005, 30) * 0.7

save("crunch", crunch(), -3)
save("crate", thud(0.25, 180, 90) + _pad(bandnoise(0.06, 0.1, 0.8) * env(0.06, 0.0005, 70), int(SR * 0.25)) * 0.6, -6)
save("clonk", thud(0.3, 320, 180) + _pad(sine(1200, 0.12) * env(0.12, 0.001, 30), int(SR * 0.3)) * 0.4, -5)

def tape(d=0.65):  # tape measure: fast ratchet + zip
    x = mix(d, [(k * 0.035, tick1(1800 + 30 * (k % 4)), 0.8) for k in range(16)])
    return x + lowpass(bandnoise(d, 0.1, 0.8), 0.6) * np.sin(np.pi * t(d) / d) * 0.4

save("tape", tape(), -10)

def creak(d=0.5):  # sign swing creak
    tt = t(d)
    f = 260 + 60 * np.sin(2 * np.pi * 1.6 * tt)
    return lowpass(square(f, d, 0.2) * (0.5 + 0.5 * np.sin(2 * np.pi * 31 * tt)), 0.25) * np.sin(np.pi * tt / d)

save("creak", creak(), -12)
save("rec", mix(0.35, [(0, sine(1760, 0.1) * env(0.1, 0.002, 12), 1), (0.15, sine(1760, 0.15) * env(0.15, 0.002, 10), 1)]), -12)
save("thought", np.concatenate([sine(f, 0.09) * env(0.09, 0.002, 12) for f in [784, 988, 1175]]), -12)

def _pad(sig, n):
    return np.pad(sig, (0, max(0, n - len(sig))))[:n]

# --- music: light beach groove (marimba-like plucks, round bass, shaker), F major, 112 bpm; gaps for the BUMM and before the punchline ---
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

    st = lambda s: 349.23 * 2 ** (s / 12)  # F4
    prog = [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]]  # F Dm Bb C
    def mar(f, d):
        tt = t(d)
        return (sine(f, d) + 0.35 * sine(4 * f, d) * np.exp(-tt * 30)) * env(d, 0.002, 9)
    shaker = lowpass(bandnoise(0.06, 0.4, 0.98), 0.8) * env(0.06, 0.004, 50)
    kick = thud(0.18, 110, 50)
    pattern = [0, 2, 1, 2, 0, 1, 2, 1]
    beat = 0
    while beat * spb < total:
        tb = beat * spb
        ch = prog[(beat // 8) % 4]
        if beat % 4 in (0, 2):
            put(sine(st(ch[0] - 24), spb * 0.8) * env(spb * 0.8, 0.004, 4), tb, 0.4)
        if beat % 4 == 0:
            put(kick, tb, 0.2)
        for h in range(2):
            put(mar(st(ch[pattern[(beat * 2 + h) % 8]] + 12), spb * 0.5), tb + h * spb / 2, 0.08)
            put(shaker, tb + h * spb / 2 + spb / 4, 0.05)
        beat += 1
    fi = int(0.02 * SR); x[:fi] *= np.linspace(0, 1, fi)
    fo = int(0.2 * SR); x[-fo:] *= np.linspace(1, 0.6, fo)
    return x

save("music", music(TOTAL, ((BOOM_T - 0.15, BOOM_T + 0.8), (PUNCH_T - 0.3, PUNCH_T))), -6)
print("ok")
