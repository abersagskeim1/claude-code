"""Synthesise free sound effects and an OWN Roman march for Folge 20 "Caligulas Pferd" (no external sources,
nothing paid: an own F-major march in 96 bpm, lyre plucks, a soft brass pad, a sine bass and a frame drum).
Usage: python3 sfx.py <out_dir> <total_seconds> <punch_time>"""
import sys, wave
import numpy as np

OUT = sys.argv[1]
TOTAL = float(sys.argv[2])
PUNCH_T = float(sys.argv[3])
SR = 44100
rng = np.random.default_rng(37)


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
save("zoom", sine(300 + 1500 * (t(0.35) / 0.35), 0.35) * np.sin(np.pi * t(0.35) / 0.35), -12)
save("jump", sine(300 + 900 * (t(0.22) / 0.22) ** 0.7, 0.22) * env(0.22, 0.002, 9), -9)

# --- kept recipes ---
save("drop", thud(0.22, 160, 70) * 0.8 + pad(bandnoise(0.03, 0.2, 0.9) * env(0.03, 0.0003, 120), int(SR * 0.22)) * 0.4, -6)
save("kaching", mix(0.9, [(0, bandnoise(0.08, 0.2, 0.9) * env(0.08, 0.0005, 50), 0.6), (0.06, bell(1568, 0.8), 1), (0.06, bell(2093, 0.8), 0.7)]), -7)
save("stamp", thud(0.4, 120, 50) + pad(lowpass(bandnoise(0.12, 0.05, 0.7), 0.5) * env(0.12, 0.0005, 30), int(SR * 0.4)) * 0.9, -2)
save("flutter", mix(0.5, [(k * 0.045, lowpass(bandnoise(0.04, 0.1, 0.8), 0.6) * env(0.04, 0.001, 50), 1 - 0.07 * k) for k in range(10)]), -10)
save("twinkle", np.concatenate([sine(f, 0.09) * env(0.09, 0.001, 14) for f in [2637, 3136, 3951, 3136, 4699]]), -13)
save("draw", sine(1400 + 500 * t(0.45) / 0.45 + 30 * np.sin(2 * np.pi * 40 * t(0.45)), 0.45) * np.sin(np.pi * t(0.45) / 0.45) * 0.5, -16)
save("step", lowpass(bandnoise(0.12, 0.1, 0.7), 0.4) * env(0.12, 0.002, 30) + sine(110, 0.12) * env(0.12, 0.001, 30) * 0.5, -10)

# --- new for Folge 20: neigh, hoof clops, scroll unroll, heart, marble rumble, gem jingle, senators' gasp, gong, wink, brass fanfare ---
def neigh(d=0.9):  # a cartoon whinny: a falling, wobbling tone with a buzzy edge
    tt = t(d)
    f = 900 - 500 * (tt / d) + 90 * np.sin(2 * np.pi * 14 * tt) * (0.4 + tt / d)
    v = sine(f, d) + 0.35 * lowpass(square(f, d, 0.3), 0.4) + 0.2 * sine(2 * f, d)
    return v * np.minimum(1, tt / 0.04) * np.exp(-tt * 1.8)

save("neigh", neigh(), -8)


def clop(d=0.5):  # two hoof clops (coconut-like hollow knocks)
    k = lambda f: (sine(f, 0.09) + 0.5 * sine(f * 2.7, 0.09)) * env(0.09, 0.0005, 55)
    return mix(d, [(0, k(520), 1), (0.16, k(460), 0.9), (0.3, k(540), 0.7)])

save("clop", clop(), -6)
save("unroll", lowpass(bandnoise(0.5, 0.2, 0.9), 0.6) * np.sin(np.pi * t(0.5) / 0.5) * (1 + 0.5 * np.sin(2 * np.pi * 18 * t(0.5))) + pad(thud(0.15, 240, 120), int(SR * 0.5)) * 0.15, -10)
save("heart", np.concatenate([sine(660 + 200 * t(0.08) / 0.08, 0.08) * env(0.08, 0.001, 25), sine(990 + 200 * t(0.1) / 0.1, 0.1) * env(0.1, 0.001, 18)]), -10)
save("rumble", lowpass(bandnoise(0.7, 0.005, 0.08), 0.2) * np.sin(np.pi * t(0.7) / 0.7) + sine(55, 0.7) * np.sin(np.pi * t(0.7) / 0.7) * 0.5, -8)
save("jingle", mix(0.8, [(k * 0.06, sum(sine(f * p, 0.3) * env(0.3, 0.0005, 16) / (j + 1) for j, p in enumerate([1, 2.4])), 1 - 0.08 * k) for k, f in enumerate([2349, 2794, 3136, 3520, 2794, 3729])]), -10)


def gasp(d=0.6):  # a little crowd "ooh!": breathy noise through a falling vowel formant
    tt = t(d)
    n = rng.standard_normal(int(SR * d))
    out = np.zeros_like(n); s1 = s2 = 0.0
    for i, v in enumerate(n):
        a = 0.08 - 0.05 * (i / len(n))
        s1 += a * (v - s1); s2 += a * (s1 - s2); out[i] = s1 - s2
    tone = sine(300 - 80 * tt / d, d) * 0.3 + sine(420 - 100 * tt / d, d) * 0.2
    return (out * 4 + tone) * np.sin(np.pi * tt / d) ** 0.7

save("gasp", gasp(), -8)
save("gong", sum(sine(f, 1.6) * env(1.6, 0.002, 2.2 + i) / (i + 1) for i, f in enumerate([98, 147.3, 196.5, 263, 331])) + pad(thud(0.4, 140, 50), int(SR * 1.6)) * 0.6, -3)
save("wink", np.concatenate([sine(1760, 0.05) * env(0.05, 0.001, 30), sine(2637, 0.22) * env(0.22, 0.001, 12)]), -11)


def brass(f, d):
    tt = t(d)
    v = lowpass(square(f * (1 + 0.004 * np.sin(2 * np.pi * 5 * tt)), d, 0.45), 0.18) + 0.5 * sine(f, d)
    return v * np.minimum(1, tt / 0.03) * np.exp(-tt * 1.2)

save("fanfare", mix(1.1, [(0, brass(349, 0.18), 0.8), (0.16, brass(349, 0.18), 0.8), (0.32, brass(440, 0.18), 0.9), (0.48, brass(523, 0.6), 1), (0.48, brass(698, 0.6), 0.5)]), -6)


# --- music: own Roman march in F major, 96 bpm (lyre plucks, soft brass pad, sine bass, frame drum); a short gap before the punchline ---
def music(total, gaps):
    N = int(round(SR * total))
    x = np.zeros(N)
    e8 = 60 / 96 / 2

    def put(sig, at, g=1.0):
        for g0, g1 in gaps:
            if g0 <= at < g1:
                return
        i = int(at * SR); j = min(N, i + len(sig))
        if i < N:
            x[i:j] += sig[: j - i] * g

    st = lambda s: 349.23 * 2 ** (s / 12)  # F4
    chords = [[0, 4, 7, 12], [5, 9, 12, 17], [-3, 0, 4, 9], [-5, -1, 2, 7]]  # F, Bb, Dm, C (own progression)
    arp = [0, 1, 2, 3, 2, 1, 2, 3]
    tt, k = 0.0, 0
    while tt < total:
        ch = chords[(k // 8) % 4]
        s = ch[arp[k % 8]] + (12 if (k // 32) % 2 else 0)
        put(lowpass(tri(st(s), 0.35), 0.45) * env(0.35, 0.002, 10), tt, 0.15)
        if k % 8 == 0:
            put(sine(st(ch[0] - 24), e8 * 7.5) * np.minimum(1, t(e8 * 7.5) / 0.02) * np.exp(-t(e8 * 7.5) * 0.5), tt, 0.3)
            pad_ = sum(lowpass(square(st(n - 12), e8 * 8, 0.4), 0.06) for n in ch[:3]) / 3
            put(pad_ * np.sin(np.pi * t(e8 * 8) / (e8 * 8)), tt, 0.12)
        if k % 4 == 0:  # frame drum on the beats 1 and 3
            put(thud(0.25, 110, 60) * 0.6, tt, 0.22)
        if k % 2 == 1:
            put(lowpass(bandnoise(0.03, 0.5, 0.98), 0.9) * env(0.03, 0.001, 90), tt, 0.05)
        tt += e8; k += 1
    fi = int(0.02 * SR); x[:fi] *= np.linspace(0, 1, fi)
    fo = int(0.2 * SR); x[-fo:] *= np.linspace(1, 0.6, fo)
    return x

save("music", music(TOTAL, ((PUNCH_T - 0.35, PUNCH_T + 0.05),)), -6)
print("ok")
