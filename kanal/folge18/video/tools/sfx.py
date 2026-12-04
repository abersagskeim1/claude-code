"""Synthesise free sound effects and an OWN spacey tune for Folge 18 "Der Mann, der den Mond verkauft" (no external sources,
nothing paid: an own A-minor tune in 112 bpm, soft bell arpeggios over a sine bass).
Usage: python3 sfx.py <out_dir> <total_seconds> <punch_time>"""
import sys, wave
import numpy as np

OUT = sys.argv[1]
TOTAL = float(sys.argv[2])
PUNCH_T = float(sys.argv[3])
SR = 44100
rng = np.random.default_rng(1980)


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

# --- new for Folge 18: coins, cash register, stamp, gavel, paper, mailbox, flag ---
save("drop", thud(0.22, 160, 70) * 0.8 + pad(bandnoise(0.03, 0.2, 0.9) * env(0.03, 0.0003, 120), int(SR * 0.22)) * 0.4, -6)


def clink(f=3200, d=0.35):  # a coin: three inharmonic metal partials
    return sum(sine(f * p, d) * env(d, 0.0005, 14 + 6 * i) / (i + 1) for i, p in enumerate([1, 1.47, 2.31]))

save("coin", mix(0.45, [(0, clink(3000), 1), (0.07, clink(3600, 0.3), 0.6)]), -8)
save("coins", mix(1.0, [(k * 0.07 + 0.02 * (k % 3), clink(2600 + 300 * (k % 4), 0.3), 1 - 0.05 * k) for k in range(12)]), -9)
save("kaching", mix(0.9, [(0, bandnoise(0.08, 0.2, 0.9) * env(0.08, 0.0005, 50), 0.6), (0.06, bell(1568, 0.8), 1), (0.06, bell(2093, 0.8), 0.7)]), -7)
save("stamp", thud(0.4, 120, 50) + pad(lowpass(bandnoise(0.12, 0.05, 0.7), 0.5) * env(0.12, 0.0005, 30), int(SR * 0.4)) * 0.9, -2)


def knock(d=0.3):  # wood on wood
    tt = t(d)
    return sine(680 * np.exp(-tt * 3) + 300, d) * env(d, 0.0005, 30) + bandnoise(d, 0.2, 0.8) * env(d, 0.0003, 90) * 0.7

save("gavel", mix(0.5, [(0, knock(), 1), (0.11, knock(), 0.45)]), -3)
save("unroll", lowpass(bandnoise(0.6, 0.08, 0.8), 0.6) * np.sin(np.pi * t(0.6) / 0.6) ** 1.5 * (1 + 0.5 * np.sin(2 * np.pi * 22 * t(0.6))), -10)


def creak(d=0.5):  # a little door creak: a wobbling soft tone
    tt = t(d)
    f = 240 + 140 * tt / d + 18 * np.sin(2 * np.pi * 31 * tt)
    return lowpass(tri(f, d) + 0.4 * square(f * 2, d, 0.3), 0.3) * np.sin(np.pi * tt / d)

save("creak", creak(), -10)
save("flutter", mix(0.5, [(k * 0.045, lowpass(bandnoise(0.04, 0.1, 0.8), 0.6) * env(0.04, 0.001, 50), 1 - 0.07 * k) for k in range(10)]), -10)
save("strike", lowpass(bandnoise(0.22, 0.15, 0.95), 0.8) * np.minimum(1, t(0.22) / 0.01) * np.exp(-t(0.22) * 6), -8)
save("magnify", sine(500 + 500 * (t(0.4) / 0.4) ** 2, 0.4) * np.sin(np.pi * t(0.4) / 0.4) * 0.8, -14)
save("spider", sine(900 + 300 * np.sin(2 * np.pi * 12 * t(0.3)), 0.3) * env(0.3, 0.002, 9), -14)
save("plant", thud(0.3, 220, 80) + pad(bandnoise(0.05, 0.3, 0.9) * env(0.05, 0.0003, 80), int(SR * 0.3)) * 0.6, -4)


def flop(d=0.6):  # a slide whistle going down
    tt = t(d)
    f = 1100 * np.exp(-tt * 2.2) + 180
    return (sine(f, d) + 0.25 * sine(2 * f, d)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.08)

save("flop", flop(), -8)
save("twinkle", np.concatenate([sine(f, 0.09) * env(0.09, 0.001, 14) for f in [2637, 3136, 3951, 3136, 4699]]), -13)
save("cart", mix(0.4, [(k * 0.05, bandnoise(0.03, 0.3, 0.9) * env(0.03, 0.0003, 90), 1 - 0.1 * k) for k in range(7)]), -12)


# --- music: own spacey tune in A minor, 112 bpm (bell arpeggios, soft pad, sine bass); a short gap before the punchline ---
def music(total, gaps):
    N = int(round(SR * total))
    x = np.zeros(N)
    e8 = 60 / 112 / 2

    def put(sig, at, g=1.0):
        for g0, g1 in gaps:
            if g0 <= at < g1:
                return
        i = int(at * SR); j = min(N, i + len(sig))
        if i < N:
            x[i:j] += sig[: j - i] * g

    st = lambda s: 440.0 * 2 ** (s / 12)  # A4
    chords = [[0, 3, 7, 12], [-4, 0, 3, 8], [-7, -3, 0, 5], [-5, -1, 2, 7]]  # Am, F, Dm, G (own progression)
    arp = [0, 1, 2, 3, 2, 1, 2, 3]
    tt, k = 0.0, 0
    while tt < total:
        ch = chords[(k // 8) % 4]
        s = ch[arp[k % 8]] + (12 if (k // 32) % 2 else 0)
        put(bell(st(s), 0.5, 6.0), tt, 0.13)
        if k % 8 == 0:  # bass + soft pad per bar
            put(sine(st(ch[0] - 24), e8 * 7.5) * np.minimum(1, t(e8 * 7.5) / 0.02) * np.exp(-t(e8 * 7.5) * 0.6), tt, 0.32)
            pad_ = sum(tri(st(n - 12), e8 * 8) for n in ch[:3]) / 3
            put(lowpass(pad_, 0.08) * np.sin(np.pi * t(e8 * 8) / (e8 * 8)), tt, 0.22)
        if k % 2 == 1:
            put(lowpass(bandnoise(0.03, 0.5, 0.98), 0.9) * env(0.03, 0.001, 90), tt, 0.06)
        tt += e8; k += 1
    fi = int(0.02 * SR); x[:fi] *= np.linspace(0, 1, fi)
    fo = int(0.2 * SR); x[-fo:] *= np.linspace(1, 0.6, fo)
    return x

save("music", music(TOTAL, ((PUNCH_T - 0.35, PUNCH_T + 0.05),)), -6)
print("ok")
