"""Synthesise free sound effects and an OWN playful tune for Folge 26 "Nintendo verkaufte erst Spielkarten" (no external sources,
nothing paid: an own D-major-pentatonic tune in 100 bpm, soft plucked koto-like strings over a light bass and a woodblock;
all effects synthesised, soft, no scare effect; new: card shuffle riffle, wooden stamp knock, a soft two-tone horn, rice steam,
a grabber crank (soft ratchet), a wind chime, a cheering chime).
Usage: python3 sfx.py <out_dir> <total_seconds> <punch_time>"""
import sys, wave
import numpy as np

OUT = sys.argv[1]
TOTAL = float(sys.argv[2])
PUNCH_T = float(sys.argv[3])
SR = 44100
rng = np.random.default_rng(26)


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

# --- new for Folge 25 ---
def brew(d=1.2):  # coffee machine bubbling: many soft low plops over a warm hiss
    r = np.random.default_rng(7); x = np.zeros(int(SR * d))
    for k in range(int(d * 22)):
        at = r.uniform(0, d - 0.12); f0 = r.uniform(260, 520); p = plop(0.1, f0, f0 * 0.5) * r.uniform(0.3, 1)
        i = int(at * SR); x[i:i + len(p)] += p[: len(x) - i]
    return x + lowpass(bandnoise(d, 0.02, 0.3), 0.3) * sm(d) * 0.5
save("brew", brew() * sm(1.2) ** 0.3, -12)
def click():  # camera shutter: two soft mechanical clicks
    c1 = bandnoise(0.03, 0.3, 0.95) * env(0.03, 0.0003, 160) + sine(2400, 0.03) * env(0.03, 0.0003, 200) * 0.3
    c2 = bandnoise(0.04, 0.2, 0.9) * env(0.04, 0.0003, 120) + sine(1700, 0.04) * env(0.04, 0.0003, 150) * 0.3
    return mix(0.16, [(0, c1, 1), (0.07, c2, 0.8)])
save("click", click(), -10)
save("hum", sine(120, 0.9) * sm(0.9) * 0.5 + sine(240, 0.9) * sm(0.9) * 0.2 + lowpass(bandnoise(0.9, 0.3, 0.9), 0.7) * sm(0.9) * 0.15, -16)
def clink(f=2400):  # mug against mug: a short ceramic ring
    return sum(sine(f * p, 0.3) * env(0.3, 0.0005, 18 + 6 * i) / (i + 1) for i, p in enumerate([1, 1.57, 2.31]))
save("clink", clink(), -12)
def pour(d=0.6):  # an empty pour: just a dry airy swoosh, falling
    return lowpass(bandnoise(d, 0.05, 0.5), 0.5) * sm(d) * 0.6 + sine(500 - 250 * t(d) / d, d) * sm(d) * 0.1
save("pour", pour(), -15)
save("drip", plop(0.25, 900, 300) + pad(sine(1400, 0.08) * env(0.08, 0.001, 50) * 0.2, int(SR * 0.25)), -9)
save("tvon", sine(60 + 900 * (t(0.35) / 0.35) ** 2, 0.35) * sm(0.35) * 0.4 + bandnoise(0.35, 0.3, 0.95) * env(0.35, 0.002, 12) * 0.2, -14)
def scan(d=1.0, n=16):  # pixel rows appear: soft rising blips
    x = np.zeros(int(SR * d))
    for k in range(n):
        b = sine(500 + 40 * k, 0.04) * env(0.04, 0.001, 70); i = int(k * 0.06 * SR); x[i:i + len(b)] += b[: len(x) - i]
    return x
save("scan", scan(), -13)
def knock():  # wooden gavel on its block: a dry hollow knock
    d = 0.25
    return sine(240 * (1 + 0.6 * np.exp(-t(d) * 60)), d) * env(d, 0.0005, 30) + lowpass(bandnoise(d, 0.1, 0.7), 0.6) * env(d, 0.0003, 80) * 0.6 + sine(480, d) * env(d, 0.0005, 45) * 0.3
save("knock", knock(), -4)
def coin(seed=1):  # a coin landing on a stack: bright short clink
    r = np.random.default_rng(seed); f = r.uniform(3000, 3600)
    return sum(sine(f * p, 0.22) * env(0.22, 0.0003, 25 + 10 * i) / (i + 1) for i, p in enumerate([1, 1.34, 2.08, 2.76]))
save("coin", coin(), -14)



# --- new for Folge 26 ---
def shuffle(d=0.32):  # riffle: a fast run of soft paper flicks, slowing down
    x = np.zeros(int(SR * d)); k = 0.0; step = 0.012
    r = np.random.default_rng(11)
    while k < d - 0.03:
        c = lowpass(bandnoise(0.02, 0.3, 0.95), 0.75) * env(0.02, 0.0005, 160) * r.uniform(0.5, 1)
        i = int(k * SR); x[i:i + len(c)] += c[: len(x) - i]; k += step; step *= 1.06
    return x
save("shuffle", shuffle(), -11)
def block(d=0.3):  # wooden stamp on paper: a dull hollow wood knock with a soft paper thump
    return sine(320 * (1 + 0.4 * np.exp(-t(d) * 70)), d) * env(d, 0.0005, 26) + sine(640, d) * env(d, 0.0005, 40) * 0.25 + \
        lowpass(bandnoise(d, 0.05, 0.5), 0.5) * env(d, 0.0005, 60) * 0.5 + pad(thud(0.2, 130, 60), int(SR * d)) * 0.4
save("block", block(), -5)
def horn(d=0.55):  # a soft two-tone car horn: rounded, low-passed, gentle attack
    a = lowpass(square(370, 0.24, 0.5), 0.12) + lowpass(square(466, 0.24, 0.5), 0.12)
    b = lowpass(square(370, 0.28, 0.5), 0.12) + lowpass(square(466, 0.28, 0.5), 0.12)
    sh = lambda s: s * np.minimum(1, t(len(s) / SR) / 0.03) * np.minimum(1, (len(s) / SR - t(len(s) / SR)) / 0.05)
    return mix(d, [(0, sh(a), 1), (0.27, sh(b), 1)])
save("horn", horn(), -14)
save("steam", lowpass(bandnoise(1.0, 0.2, 0.9), 0.7) * sm(1.0) ** 1.5 * (0.8 + 0.2 * np.sin(2 * np.pi * 3 * t(1.0))), -17)
def crank(d=0.45, n=9):  # grabber: soft plastic ratchet clicks
    x = np.zeros(int(SR * d))
    for k in range(n):
        c = sine(700 + 40 * k, 0.025) * env(0.025, 0.0005, 120) + lowpass(bandnoise(0.025, 0.2, 0.8), 0.6) * env(0.025, 0.0003, 160) * 0.4
        i = int(k * d / n * SR); x[i:i + len(c)] += c[: len(x) - i]
    return x
save("crank", crank(), -12)
save("windchime", mix(1.2, [(i * 0.11, bell(f, 0.9, 5), 1) for i, f in enumerate([1568, 1976, 1760, 2349, 2093])]), -13)
save("chime", mix(1.3, [(i * 0.09, bell(f, 1.0, 4), 1) for i, f in enumerate([587, 740, 880, 1175, 1480, 1760])]), -9)


# --- music: own tune in D major pentatonic, 100 bpm (soft plucked strings, light bass, woodblock); a short gap before the punchline ---
def pluck(f, d=0.6):
    tt = t(d)
    return (sine(f * (1 + 0.004 * np.exp(-tt * 30)), d) + 0.35 * sine(2 * f, d) * np.exp(-tt * 8) + 0.12 * sine(3 * f, d) * np.exp(-tt * 16)) * env(d, 0.002, 6)
def music(total, gaps):
    N = int(round(SR * total))
    x = np.zeros(N)
    q = 60 / 100 / 2  # eighth notes

    def put(sig, at, g=1.0):
        for g0, g1 in gaps:
            if g0 <= at < g1:
                return
        i = int(at * SR); j = min(N, i + len(sig))
        if i < N:
            x[i:j] += sig[: j - i] * g

    st = lambda s: 293.66 * 2 ** (s / 12)  # D4
    bass = [0, None, 7, None, 9, None, 7, None, -3, None, 4, None, 2, None, 7, None]
    mel = [12, None, 9, 7, 9, None, 4, None, 7, 9, None, 12, 14, None, None, None,
           16, None, 14, 12, 9, None, 7, None, 4, 7, None, 9, 7, None, None, None]
    tt, k = 0.0, 0
    while tt < total:
        b = bass[k % 16]
        if b is not None:
            put(sine(st(b - 24), 0.35) * env(0.35, 0.004, 7), tt, 0.33)
        if k % 2 == 1:
            put(sine(1100, 0.05) * env(0.05, 0.0005, 70) + lowpass(bandnoise(0.05, 0.2, 0.8), 0.6) * env(0.05, 0.0005, 90) * 0.3, tt, 0.035)
        m = mel[k % 32]
        if m is not None:
            put(pluck(st(m)), tt, 0.12)
        if k % 8 == 0:
            for n_ in [[0, 7, 12], [-3, 4, 9], [-5, 2, 7], [-3, 4, 9]][(k // 8) % 4]:
                put(sine(st(n_ - 12), q * 7) * env(q * 7, 0.03, 1.8), tt, 0.03)
        tt += q; k += 1
    fi = int(0.02 * SR); x[:fi] *= np.linspace(0, 1, fi)
    fo = int(0.2 * SR); x[-fo:] *= np.linspace(1, 0.6, fo)
    return x

save("music", music(TOTAL, ((PUNCH_T - 0.4, PUNCH_T + 0.05),)), -6)
print("ok")
