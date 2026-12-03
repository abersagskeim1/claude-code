"""Synthesise free sound effects and an OWN chiptune loop for Folge 17 "13-Jaehriger spielt Tetris kaputt" (no external sources,
nothing paid, no melody from the game: an own D-major tune in 150 bpm).
Usage: python3 sfx.py <out_dir> <total_seconds> <freeze_time> <resume_time> <punch_time>"""
import sys, wave
import numpy as np

OUT = sys.argv[1]
TOTAL = float(sys.argv[2])
FREEZE_T = float(sys.argv[3])
RESUME_T = float(sys.argv[4])
PUNCH_T = float(sys.argv[5])
SR = 44100
rng = np.random.default_rng(2023)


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

# --- new for Folge 17: chip blips, block drops, paper, sign, cartridge, freeze, static, crack, bonk ---
save("blip", chip(880, 0.08, 0.25, 0.5) * env(0.08, 0.001, 30), -10)
save("blip2", chip(1320, 0.08, 0.25, 0.5) * env(0.08, 0.001, 30), -10)
# a block landing: a short low chip thump + a wooden tick
save("drop", chip(120 * np.exp(-t(0.16) * 8) + 70, 0.16, 0.5, 0.2) * env(0.16, 0.001, 18) + pad(bandnoise(0.03, 0.2, 0.9) * env(0.03, 0.0003, 120), int(SR * 0.16)) * 0.5, -6)
save("chime", np.concatenate([chip(f, 0.06, 0.25, 0.45) * env(0.06, 0.001, 12) for f in [587, 740, 880, 1175]]), -10)
save("flip", lowpass(bandnoise(0.18, 0.1, 0.9), 0.7) * np.sin(np.pi * t(0.18) / 0.18) ** 2, -9)


def clang(d=0.7):
    return sum(sine(f, d) * env(d, 0.001, 6 + k * 3) / (k + 1) for k, f in enumerate([410, 655, 1063, 1590])) + thud(d, 200, 90) * 0.5

save("clang", clang(), -5)
save("cart", thud(0.25, 260, 120) + pad(bandnoise(0.05, 0.2, 0.95) * env(0.05, 0.0003, 90), int(SR * 0.25)) * 0.8, -5)


def roll(d=0.6):  # fingers rolling over buttons: quick soft clicks
    return mix(d, [(k * 0.06, (bandnoise(0.03, 0.3, 0.9) + sine(1800 + 200 * (k % 3), 0.03)) * env(0.03, 0.0003, 110), 1 - 0.06 * k) for k in range(9)])

save("roll", roll(), -10)


def ticks(d=1.9):  # counter ticking up, faster and faster
    parts, tt, gap = [], 0.0, 0.11
    while tt < d - 0.05:
        parts.append((tt, chip(1500 + 400 * tt, 0.025, 0.5, 0.5) * env(0.025, 0.0005, 80), 1))
        tt += gap; gap = max(0.035, gap * 0.93)
    return mix(d, parts)

save("ticks", ticks(), -12)


def trophy():  # short own chip fanfare
    notes = [(587, 0.09), (740, 0.09), (880, 0.09), (1175, 0.4)]
    return np.concatenate([chip(f, d, 0.5, 0.3) * np.minimum(1, (d - t(d)) / 0.05) for f, d in notes])

save("trophy", trophy(), -9)


def freeze(d=0.7):  # the game stops: a soft falling chip tone + a gentle sigh of noise
    tt = t(d)
    f = 700 * np.exp(-tt * 3) + 90
    return chip(f, d, 0.5, 0.2) * np.exp(-tt * 3.5) * 0.7 + lowpass(bandnoise(d, 0.05, 0.6), 0.4) * np.sin(np.pi * tt / d) * 0.3

save("freeze", freeze(), -8)


def static(d=1.2):  # soft noise bed (low-passed, smooth envelope, no bursts)
    tt = t(d)
    return lowpass(bandnoise(d, 0.08, 0.7), 0.5) * np.minimum(1, tt / 0.15) * np.minimum(1, (d - tt) / 0.3)

save("static", static(), -14)


def crack(d=0.5):  # glass crack: a few sharp ticks + a dry crunch
    x = mix(d, [(k * 0.035, bandnoise(0.02, 0.4, 0.98) * env(0.02, 0.0002, 150), 1 - 0.1 * k) for k in range(6)])
    return x + lowpass(bandnoise(d, 0.1, 0.9), 0.5) * env(d, 0.001, 9) * 0.6

save("crack", crack(), -5)
save("shard", mix(0.6, [(k * 0.15, sine(3000 + 600 * k, 0.12) * env(0.12, 0.001, 30), 1) for k in range(3)]), -12)


def bonk(d=0.35):  # wood block on the head + a little boing
    tt = t(d)
    return sine(520 * np.exp(-tt * 6) + 200, d) * env(d, 0.001, 14) + bandnoise(d, 0.1, 0.8) * env(d, 0.0003, 70) * 0.6

save("bonk", bonk(), -4)
save("stars", mix(0.7, [(k * 0.12, sine(f, 0.12) * env(0.12, 0.001, 16), 1) for k, f in enumerate([2349, 2794, 2349, 3136])]), -12)


def gameover():  # own sad chip phrase (descending, slow)
    notes = [(784, 0.18), (740, 0.18), (659, 0.18), (523, 0.5)]
    return np.concatenate([chip(f * (1 + 0.01 * np.sin(2 * np.pi * 6 * t(d))), d, 0.5, 0.25) * np.minimum(1, t(d) / 0.01) * np.minimum(1, (d - t(d)) / 0.06) for f, d in notes])

save("gameover", gameover(), -7)


# --- music: own chiptune in D major, 150 bpm (pulse lead, square bass, noise hats); silent from the freeze until the trophy, and before the punchline ---
def music(total, gaps):
    N = int(round(SR * total))
    x = np.zeros(N)
    e8 = 60 / 150 / 2  # eighth note

    def put(sig, at, g=1.0):
        for g0, g1 in gaps:
            if g0 <= at < g1:
                return
        i = int(at * SR); j = min(N, i + len(sig))
        if i < N:
            x[i:j] += sig[: j - i] * g

    st = lambda s: 587.33 * 2 ** (s / 12)  # D5
    # own melody: (semitones from D5, length in eighths), 4 bars of 8 eighths
    mel = [(0, 2), (4, 1), (7, 1), (9, 2), (7, 1), (4, 1),
           (2, 2), (4, 1), (2, 1), (-3, 2), (0, 2),
           (0, 2), (4, 1), (7, 1), (12, 2), (11, 1), (9, 1),
           (7, 2), (9, 1), (7, 1), (4, 4)]
    roots = [-12, -15, -17, -10]  # D, B, A... as bass roots per bar (D, B, G#? no: D B A E? kept simple: D Bm A E-ish)
    roots = [-24, -27, -29, -22]  # D3, B2, A2, E3
    hat = lowpass(bandnoise(0.03, 0.5, 0.98), 0.9) * env(0.03, 0.001, 90)
    tt, k, bar = 0.0, 0, 0
    while tt < total:
        # melody (one 4-bar phrase, then repeats)
        s, ln = mel[k % len(mel)]
        d = ln * e8
        put(chip(st(s), d * 0.92, 0.25, 0.4) * np.minimum(1, (d * 0.92 - t(d * 0.92)) / 0.03), tt, 0.16)
        tt += d; k += 1
    bt, bi = 0.0, 0
    while bt < total:
        r = roots[(bi // 8) % 4]
        put(chip(st(r + (12 if bi % 2 else 0)), e8 * 0.85, 0.5, 0.25) * env(e8 * 0.85, 0.002, 5), bt, 0.18)
        if bi % 2:
            put(hat, bt, 0.12)
        if bi % 4 == 0:
            put(thud(0.14, 120, 55), bt, 0.25)
        bt += e8; bi += 1
    fi = int(0.02 * SR); x[:fi] *= np.linspace(0, 1, fi)
    fo = int(0.2 * SR); x[-fo:] *= np.linspace(1, 0.6, fo)
    return x

save("music", music(TOTAL, ((FREEZE_T, RESUME_T), (PUNCH_T - 0.3, PUNCH_T + 0.05))), -6)
print("ok")
