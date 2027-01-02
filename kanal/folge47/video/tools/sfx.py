"""Synthesise free sound effects and an OWN light tune for Folge 47 "Die erste Ampel" (earlier effects kept from Folge 1-46) (no external sources, nothing paid).
Folge 47: a NEW tune - a little London music-hall galop in B-flat major, 2/4 at 132 bpm (oom-pah piano, a piccolo-like lead, a woodblock
clip-clop on the off-beats); a short gap before the punchline. New effects: "hoof", "trot", "neigh" (a friendly cartoon whinny), "snort",
"flip" (the paddle turning), "lever", "clock" (distant clock-tower bells), "putt" (an old motor car), "gaslit" (a gas lamp coming on).
Folge 46: a NEW tune - a little Berlin cabaret foxtrot in D minor, 4/4 at 112 bpm (stride bass, piano-like plucks, a muted-horn lead, a soft
brush); a short gap before the punchline. New effect: "hiss" (a soft gas hiss from a leaky fridge door).
Folge 45: a NEW tune - a little fairground waltz in G major, 3/4 at 150 bpm: an organ-like calliope lead with a soft vibrato, a tuba-like bass on
beat 1 and soft organ chords on beats 2 and 3, a tiny glockenspiel every other bar; a short gap before the punchline.
New effects for Folge 45: "whirr" (the spinning head of the machine), "fluff" (a soft airy cotton-candy puff), "brushy" (a tiny toothbrush scrub).
Folge 44 notes:
The tune is an own little alpine oom-pah piece in F major, 4/4 at 116 bpm: a tuba-like bass, accordion-like chords, a dulcimer-like
pluck lead doubled by a soft reed and a tiny bell; a short gap before the punchline.
New effects for Folge 44: "woof" (a friendly cartoon bark), "pant" (happy panting), "tack" (a burr sticking), "ratsch" (hook-and-loop
tape pulled apart), "clap" (a soft hand clap), "cowbell" (a distant alpine cow bell).
Usage: python3 sfx.py <out_dir> <total_seconds> <punch_time>"""
import sys, wave
import numpy as np

OUT = sys.argv[1]
TOTAL = float(sys.argv[2])
PUNCH_T = float(sys.argv[3])
SR = 44100
rng = np.random.default_rng(27)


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




# --- new for Folge 27 ---
def quill(d=0.7):  # a quill scratching on paper: band-passed noise in short strokes (~9 per second), soft
    x = np.zeros(int(SR * d)); k = 0.0; r = np.random.default_rng(27)
    while k < d - 0.08:
        L = r.uniform(0.05, 0.09)
        s = lowpass(bandnoise(L, 0.35, 0.97), 0.8) * np.sin(np.pi * t(L) / L) ** 0.7 * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 70 * t(L))))
        i = int(k * SR); x[i:i + len(s)] += s[: len(x) - i] * r.uniform(0.6, 1); k += L + r.uniform(0.01, 0.04)
    return x * sm(d) ** 0.3
save("quill", quill(), -15)
def clack(d=0.18):  # a wooden ruler set down: a dry bright knock, two quick partials
    return sine(900 * (1 + 0.3 * np.exp(-t(d) * 80)), d) * env(d, 0.0005, 45) + sine(1520, d) * env(d, 0.0005, 70) * 0.35 + \
        lowpass(bandnoise(d, 0.1, 0.8), 0.7) * env(d, 0.0003, 120) * 0.5
save("clack", clack(), -8)
def pin(d=0.16):  # a push pin into cork: a small click with a soft low thunk
    return bandnoise(d, 0.3, 0.95) * env(d, 0.0003, 160) * 0.6 + sine(2600, d) * env(d, 0.0003, 120) * 0.25 + pad(thud(0.1, 200, 110), int(SR * d)) * 0.5
save("pin", pin(), -9)
save("wave", lowpass(bandnoise(1.2, 0.01, 0.35), 0.4) * sm(1.2) ** 1.2 * (0.7 + 0.3 * np.sin(2 * np.pi * 1.2 * t(1.2))), -16)
save("shrink", sine(900 * 2 ** (-2.2 * t(0.8) / 0.8) * (1 + 0.03 * np.sin(2 * np.pi * 9 * t(0.8))), 0.8) * sm(0.8) ** 0.6, -15)
save("grow", sine(300 * 2 ** (2.0 * t(0.7) / 0.7), 0.7) * sm(0.7) ** 0.6 + tri(150 * 2 ** (2.0 * t(0.7) / 0.7), 0.7) * sm(0.7) * 0.25, -15)
def softbrass(f, d):  # rounded horn tone: few harmonics, slow attack, gentle release
    tt = t(d)
    return (sine(f, d) + 0.35 * sine(2 * f, d) + 0.12 * sine(3 * f, d)) * np.minimum(1, tt / 0.05) * np.minimum(1, (d - tt) / 0.12)
save("fanfare2", mix(1.0, [(0, softbrass(392, 0.16), 0.8), (0.17, softbrass(392, 0.1), 0.6), (0.29, softbrass(494, 0.16), 0.8), (0.47, softbrass(587, 0.5), 1),
                           (0.47, softbrass(392, 0.5), 0.4)]), -13)


# --- new for Folge 28 ---
def coins(seed=3, n=5):  # a few coins landing on a stack one after another
    x = np.zeros(int(SR * 0.6))
    for k in range(n):
        c = coin(seed + k) * (0.9 - 0.12 * k); i = int(k * 0.07 * SR); x[i:i + len(c)] += c[: len(x) - i]
    return x
save("coins", coins(), -13)
def latch(d=0.2):  # a safe door latch: a small metal click and a soft low clunk
    return sine(1800, d) * env(d, 0.0003, 90) * 0.4 + bandnoise(d, 0.3, 0.9) * env(d, 0.0003, 140) * 0.5 + pad(thud(0.15, 180, 90), int(SR * d)) * 0.6
save("latch", latch(), -9)
save("glass", sum(sine(f, 0.9) * env(0.9, 0.001, 5 + 2 * i) / (i + 1) for i, f in enumerate([2093, 3140, 4400])), -16)
save("creak", lowpass(square(90 + 40 * np.sin(2 * np.pi * 3 * t(0.5)), 0.5, 0.3), 0.15) * sm(0.5) ** 1.5, -18)
def handbell(d=1.0):  # an auction hand bell: a few quick soft strikes of a small bell
    return mix(d, [(k * 0.09, bell(1760, 0.6, 6), 1 - 0.15 * k) for k in range(4)])
save("handbell", handbell(), -12)
save("whistle", sine(1500 * 2 ** (-1.6 * (t(0.8) / 0.8) ** 1.2), 0.8) * sm(0.8) ** 0.7 * (1 + 0.04 * np.sin(2 * np.pi * 6 * t(0.8))), -17)
def crunch(d=0.3):  # a crisp bite: three quick bursts of band-passed noise with a soft low thump
    r = np.random.default_rng(28); x = np.zeros(int(SR * d))
    for k in range(3):
        L = 0.05; b = lowpass(bandnoise(L, 0.15, 0.85), 0.75) * env(L, 0.0008, 60) * r.uniform(0.7, 1)
        i = int(k * 0.045 * SR); x[i:i + len(b)] += b[: len(x) - i]
    return x + pad(thud(0.15, 160, 80), int(SR * d)) * 0.3
save("crunch", crunch(), -8)
save("clang", sum(sine(f, 0.6) * env(0.6, 0.001, 9 + 3 * i) / (i + 1) for i, f in enumerate([520, 780, 1210])) * 0.8 + pad(thud(0.2, 200, 100), int(SR * 0.6)) * 0.3, -14)
save("sigh", lowpass(bandnoise(0.8, 0.03, 0.4), 0.4) * sm(0.8) ** 1.2 * np.exp(-t(0.8) * 1.2), -13)
def sniff():  # two short soft nose sniffs
    a = lowpass(bandnoise(0.1, 0.2, 0.8), 0.6) * sm(0.1)
    return mix(0.35, [(0, a, 1), (0.16, a, 0.8)])
save("sniff", sniff(), -14)


# --- new for Folge 29 ---
def box(d=0.45):  # a cardboard box lid flapping open: a soft papery whoosh into a dull cardboard thump
    w = lowpass(bandnoise(0.25, 0.05, 0.6), 0.5) * sm(0.25) * 0.5
    th = thud(0.3, 110, 60) * 0.8 + lowpass(bandnoise(0.3, 0.05, 0.4), 0.4) * env(0.3, 0.001, 40) * 0.5
    return mix(d, [(0, w, 1), (0.16, th, 1)])
save("box", box(), -6)
def pencil(d=0.42, seed=29):  # pencil on paper: short soft graphite strokes, quicker and lighter than a quill
    x = np.zeros(int(SR * d)); k = 0.0; r = np.random.default_rng(seed)
    while k < d - 0.06:
        L = r.uniform(0.035, 0.06)
        st_ = lowpass(bandnoise(L, 0.4, 0.97), 0.85) * np.sin(np.pi * t(L) / L) ** 0.8
        i = int(k * SR); x[i:i + len(st_)] += st_[: len(x) - i] * r.uniform(0.6, 1); k += L + r.uniform(0.005, 0.02)
    return x * sm(d) ** 0.3
save("pencil", pencil(), -15)
def ping(d=0.9):  # a light bulb coming on: a soft warm "ping" with a gentle shimmer, slow-ish attack (no beep)
    tt = t(d)
    a = np.minimum(1, tt / 0.012)
    return (sine(1568, d) * np.exp(-tt * 5) + 0.35 * sine(2350, d) * np.exp(-tt * 7) + 0.2 * sine(3136 * (1 + 0.003 * np.sin(2 * np.pi * 6 * tt)), d) * np.exp(-tt * 9)) * a
save("ping", ping(), -12)
save("plopp", plop(0.2, 420, 150) + pad(plop(0.12, 700, 300) * 0.25, int(SR * 0.2)), -8)
def slide(d=0.3):  # something sliding on a table: a soft rising-then-falling friction hiss
    return lowpass(bandnoise(d, 0.08, 0.6), 0.55) * sm(d) ** 1.2 * (0.8 + 0.2 * np.sin(2 * np.pi * 14 * t(d)))
save("slide", slide(), -12)
def brush(d=0.35):  # a calligraphy brush stroke: a soft airy swish with a little bristle texture
    return lowpass(bandnoise(d, 0.15, 0.8), 0.6) * sm(d) ** 0.8 * (0.85 + 0.15 * np.abs(np.sin(2 * np.pi * 23 * t(d))))
save("brush", brush(), -13)


# --- new for Folge 30 (all soft, no scare effects) ---
def blubb(d=0.7, seed=30):  # aquarium bubbles: a short run of small round plops rising in pitch
    r = np.random.default_rng(seed); x = np.zeros(int(SR * d)); k = 0.0; f0 = 380
    while k < d - 0.12:
        p = plop(0.09, f0 * r.uniform(0.9, 1.1), f0 * 0.55) * r.uniform(0.5, 1)
        i = int(k * SR); x[i:i + len(p)] += p[: len(x) - i]; k += r.uniform(0.05, 0.1); f0 *= 1.07
    return x * sm(d) ** 0.3
save("blubb", blubb(), -10)
def splash(d=0.5):  # a box dipping into water: a soft low plunge and a gentle airy wash, no sharp attack
    return pad(plop(0.3, 260, 90), int(SR * d)) * 0.8 + lowpass(bandnoise(d, 0.05, 0.5), 0.45) * np.minimum(1, t(d) / 0.03) * np.exp(-t(d) * 7) * 0.5
save("splash", splash(), -9)
def lid(d=0.18):  # a plastic box lid clicking open: a small soft click and a hollow tick
    return sine(1300, d) * env(d, 0.0008, 70) * 0.35 + lowpass(bandnoise(d, 0.2, 0.8), 0.6) * env(d, 0.0005, 110) * 0.5 + pad(thud(0.1, 260, 150), int(SR * d)) * 0.4
save("lid", lid(), -9)
save("tick", sine(1568, 0.12) * env(0.12, 0.002, 30) + 0.3 * sine(2350, 0.12) * env(0.12, 0.002, 45), -12)
def grumble(d=1.2):  # a distant, soft crowd murmur (low-passed noise with slow syllable-like swells), no shouting
    tt = t(d); mod = 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 3.1 * tt)) * np.abs(np.sin(2 * np.pi * 1.7 * tt + 1))
    return lowpass(bandnoise(d, 0.01, 0.12), 0.12) * mod * sm(d) ** 0.8
save("grumble", grumble(), -16)
save("roll", lowpass(bandnoise(0.9, 0.01, 0.15), 0.15) * sm(0.9) * (0.8 + 0.2 * np.sin(2 * np.pi * 7 * t(0.9))), -14)
def stadium(d=1.6):  # a synthetic, soft stadium cheer: warm noise swell with a gentle rising "ooh" chord
    tt = t(d); sw = np.minimum(1, tt / 0.35) * np.minimum(1, (d - tt) / 0.6)
    crowd = lowpass(bandnoise(d, 0.03, 0.5), 0.45) * (0.75 + 0.25 * np.sin(2 * np.pi * 4 * tt)) * sw
    ooh = sum(sine(f * (1 + 0.03 * tt), d) / (k + 1) for k, f in enumerate([294, 370, 440])) * sw * 0.25
    return crowd + ooh
save("stadium", stadium(), -16)
save("gulp", plop(0.25, 300, 110) + pad(plop(0.18, 220, 90) * 0.6, int(SR * 0.25)), -9)
def stempel(d=0.45):  # a rubber stamp on paper: a soft rounded thump with a papery press, nothing sharp
    return thud(0.4, 130, 55) * 0.9 + pad(lowpass(bandnoise(0.12, 0.05, 0.5), 0.5) * env(0.12, 0.003, 30) * 0.35, int(SR * 0.4))
save("stempel", stempel(), -4)


# --- new effects for Folge 31 ---
def delay(sig, at, n):  # sig starting at `at` seconds inside n samples
    return pad(np.concatenate([np.zeros(int(SR * at)), np.asarray(sig)]), n)
def zap(d=0.7):  # the radar set warming up: a soft warbling hum with a gentle rising shimmer (no beep, no buzz)
    tt = t(d); f = 180 + 40 * np.sin(2 * np.pi * 7 * tt) + 120 * tt / d
    return (sine(f, d) * 0.6 + sine(2 * f, d) * 0.25 + sine(3.01 * f, d) * 0.1) * np.minimum(1, tt / 0.08) * np.exp(-tt * 2.5)
save("zap", zap(), -8)
def beep(d=0.16):  # a meter tick-beep: a short rounded sine with a soft attack
    tt = t(d); return sine(1100, d) * np.minimum(1, tt / 0.01) * np.exp(-tt * 22)
save("beep", beep(), -10)
def clank(d=0.35):  # a metal cabinet set down: a low knock with a few short inharmonic partials
    tt = t(d); return thud(d, 160, 70) * 0.8 + sum(sine(f, d) * np.exp(-tt * k) * g for f, k, g in ((523, 18, 0.25), (811, 24, 0.18), (1237, 30, 0.1)))
save("clank", clank(), -5)
def melt(d=0.9):  # gooey melting: slow low bubbly glides
    tt = t(d); f = 260 - 140 * tt / d + 25 * np.sin(2 * np.pi * 3 * tt)
    return sine(f, d) * np.minimum(1, tt / 0.1) * np.exp(-tt * 1.6) * 0.7 + sum(delay(plop(0.18, 420 - 60 * i, 160), 0.2 + 0.2 * i, int(SR * d)) for i in range(3)) * 0.4
save("melt", melt(), -6)
def rattle(d=0.7, n=14):  # corn kernels jiggling in a bowl: many tiny soft ticks
    x = np.zeros(int(SR * d)); r = np.random.default_rng(5)
    for i in range(n):
        at = int((i / n) * (d - 0.05) * SR); s_ = lowpass(bandnoise(0.03, 0.3, 0.9), 0.7) * env(0.03, 0.001, 120) * (0.6 + 0.4 * r.random())
        x[at:at + len(s_)] += s_[: len(x) - at]
    return x
save("rattle", rattle(), -8)
def popcorn(d=1.0, n=11):  # popcorn popping: a run of soft round pops at irregular times
    x = np.zeros(int(SR * d)); r = np.random.default_rng(11)
    ts = np.sort(r.random(n)) * (d - 0.15)
    for i, a_ in enumerate(ts):
        s_ = pop(500 + 300 * r.random(), 160 + 80 * r.random(), 0.1)
        at = int(a_ * SR); x[at:at + len(s_)] += s_[: len(x) - at] * (0.6 + 0.4 * r.random())
    return x
save("popcorn", popcorn(), -5)
def crack(d=0.14):  # an egg shell cracking: two tiny dry clicks of band-passed noise
    return pad(lowpass(bandnoise(0.03, 0.2, 0.8), 0.6) * env(0.03, 0.001, 90), int(SR * d)) + delay(lowpass(bandnoise(0.04, 0.2, 0.8), 0.6) * env(0.04, 0.001, 80) * 0.8, 0.05, int(SR * d))
save("crack", crack(), -8)
def splat(d=0.4):  # a soft wet splat: a low thump with a short squishy noise burst, no sharp attack
    return thud(d, 110, 50) * 0.7 + pad(lowpass(bandnoise(0.18, 0.05, 0.45), 0.4) * env(0.18, 0.006, 16) * 0.8, int(SR * d))
save("splat", splat(), -4)
def rumble(d=1.0):  # the floor shaking: low-passed rumble noise with a slow decay plus a deep sine
    tt = t(d); return lowpass(bandnoise(d, 0.005, 0.06), 0.06) * np.exp(-tt * 3) * 3 + sine(48, d) * np.exp(-tt * 4) * 0.5
save("rumble", rumble(), -4)
def wipe(d=0.5):  # a cloth wiping: two soft airy swishes
    tt = t(0.22); s_ = lowpass(bandnoise(0.22, 0.1, 0.6), 0.5) * np.sin(np.pi * tt / 0.22) ** 2
    return pad(s_, int(SR * d)) + delay(s_ * 0.8, 0.24, int(SR * d))
save("wipe", wipe(), -9)


# --- new effects for Folge 33 (all soft, nothing gross) ---
def squeak(d=0.5, f0=380, f1=760):  # a modelling balloon stretching: a rubbery rising squeak with a slight wobble
    tt = t(d); f = f0 + (f1 - f0) * (tt / d) ** 1.3 + 18 * np.sin(2 * np.pi * 23 * tt)
    ph = 2 * np.pi * np.cumsum(f) / SR
    tone = np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.25 * np.sin(3 * ph)
    return lowpass(tone, 0.3) * np.minimum(1, tt / 0.03) * np.minimum(1, (d - tt) / 0.08)
def pump(d=0.22):  # a hand pump stroke: a soft airy puff with a low plastic thunk
    tt = t(d)
    return lowpass(bandnoise(d, 0.05, 0.4), 0.4) * np.sin(np.pi * tt / d) ** 2 + sine(150, d) * env(d, 0.002, 30) * 0.4
def giggle(d=0.9, n=5):  # a trophy giggling: a run of short rounded "ha" tones bouncing down (no voice)
    x = np.zeros(int(SR * d))
    for k in range(n):
        f = 620 - 40 * k; dd = 0.11; tt = t(dd)
        c = (sine(f, dd) + 0.5 * sine(2 * f, dd) + 0.2 * sine(3 * f, dd)) * np.sin(np.pi * tt / dd) ** 1.5
        i = int(k * 0.15 * SR); x[i:i + len(c)] += lowpass(c, 0.35)[: len(x) - i]
    return x
def jingle(d=0.8):  # a small medal: two light metallic rings
    x = np.zeros(int(SR * d))
    for at, f in ((0, 2637), (0.12, 3136)):
        c = bell(f, d - at, 7.0); i = int(at * SR); x[i:i + len(c)] += c[: len(x) - i]
    return x
save("squeak", squeak(), -12)
save("pump", pump(), -10)
save("giggle", giggle(), -12)
save("jingle", jingle(), -12)

# --- new effects for Folge 34 (all soft; no shot, no gun, no animal in pain) ---
def stitch(d=0.5, n=4):  # needle and thread: short soft pulls of thread through cloth (band-passed swishes) with tiny pricks
    x = np.zeros(int(SR * d))
    for k in range(n):
        dd = 0.08; c = lowpass(bandnoise(dd, 0.25, 0.8), 0.6) * np.sin(np.pi * t(dd) / dd) ** 2 + sine(2600, dd) * env(dd, 0.0005, 90) * 0.15
        i = int(k * (d / n) * SR); x[i:i + len(c)] += c[: len(x) - i]
    return x
def croak(d=0.45):  # a distant swamp frog: two soft low pulsed tones
    x = np.zeros(int(SR * d))
    for at in (0, 0.22):
        dd = 0.16; tt = t(dd); c = lowpass(square(140 + 30 * tt / dd, dd, 0.3), 0.12) * (0.5 + 0.5 * np.sin(2 * np.pi * 38 * tt)) * np.sin(np.pi * tt / dd)
        i = int(at * SR); x[i:i + len(c)] += c[: len(x) - i]
    return x
def chirp(d=0.5, n=3):  # a cricket far away: three short soft high trills
    x = np.zeros(int(SR * d))
    for k in range(n):
        dd = 0.07; tt = t(dd); c = sine(4200, dd) * (0.5 + 0.5 * np.sin(2 * np.pi * 60 * tt)) * np.sin(np.pi * tt / dd)
        i = int(k * 0.14 * SR); x[i:i + len(c)] += c[: len(x) - i]
    return x
save("stitch", stitch(), -12)
save("croak", croak(), -14)
save("chirp", chirp(), -20)

# --- new effects (Folge 35) ---
def cork(d=0.28):  # a cork pulled from a bottle: a hollow rounded pop with a short air release
    tt = t(d)
    f = 520 + 300 * np.exp(-tt * 30)
    return sine(f, d) * env(d, 0.001, 22) + lowpass(bandnoise(d, 0.05, 0.4), 0.5) * env(d, 0.004, 30) * 0.5
def tin(d=0.5):  # a tin lid lifting: a small dull click and a short soft metallic ring
    return mix(d, [(0, bandnoise(0.05, 0.1, 0.7) * env(0.05, 0.0005, 80), 0.7), (0.005, bell(1850, 0.45, 9) * 0.5, 1.0)])
def pills(d=0.8, n=12, seed=35):  # small pills tumbling onto a table: soft round ticks at irregular times
    r = np.random.default_rng(seed); x = np.zeros(int(SR * d))
    for k in range(n):
        at = (k / n) ** 1.4 * (d - 0.06) + r.uniform(0, 0.02); c = pop(r.uniform(1500, 2300), r.uniform(700, 1000), 0.045) * (1 - k / (n + 4))
        i = int(at * SR); x[i:i + len(c)] += c[: len(x) - i]
    return x
def gears(d=1.2, n=10):  # gears turning: soft regular wooden ticks, every second one lower
    x = np.zeros(int(SR * d))
    for k in range(n):
        c = lowpass(bandnoise(0.03, 0.1, 0.8), 0.5) * env(0.03, 0.0005, 120) + sine(900 if k % 2 else 640, 0.03) * env(0.03, 0.0005, 90) * 0.5
        i = int(k * d / n * SR); x[i:i + len(c)] += c[: len(x) - i]
    return x
def dollop(d=0.35):  # a soft ketchup dollop landing: a round low "plop" with a little body, no squish
    tt = t(d)
    f = 200 + 260 * np.exp(-tt * 25)
    return sine(f, d) * env(d, 0.003, 14) + lowpass(bandnoise(d, 0.02, 0.2), 0.3) * env(d, 0.002, 30) * 0.3
save("cork", cork(), -6)
save("tin", tin(), -10)
save("pills", pills(), -9)
save("gears", gears(), -12)
save("dollop", dollop(), -6)

# --- new effects for Folge 36 ---
def chug(d=1.0, n=8):  # a steam train: soft rhythmic puffs of low-passed noise, every second one weaker
    x = np.zeros(int(SR * d))
    for k in range(n):
        c = lowpass(bandnoise(0.11, 0.02, 0.5), 0.35) * env(0.11, 0.006, 26) * (1.0 if k % 2 == 0 else 0.6)
        i = int(k * d / n * SR); x[i:i + len(c)] += c[: len(x) - i]
    return x
def posthorn(d=0.9):  # a soft two-note post horn call (fifth up), rounded brass
    return mix(d, [(0, softbrass(523.25, 0.3), 0.8), (0.32, softbrass(783.99, 0.55), 1.0)])
def peel(d=0.35):  # a sticker peeled off: a short rising crackly tear, soft
    tt = t(d)
    return lowpass(bandnoise(d, 0.2, 0.9), 0.6) * np.minimum(1, tt / 0.25) * np.exp(-np.maximum(0, tt - 0.25) * 40) * (0.6 + 0.4 * np.sin(2 * np.pi * 60 * tt) ** 2)
save("chug", chug(), -8)
save("posthorn", posthorn(), -10)
save("peel", peel(), -10)

# --- new effects for Folge 37 ---
def dice(d=0.7):  # a die shaken in a hand: soft plastic ticks, then two small table knocks
    r = np.random.default_rng(37); x = np.zeros(int(SR * d))
    for k in range(9):
        at = k * 0.045 + r.uniform(0, 0.01); c = pop(r.uniform(1800, 2600), r.uniform(900, 1200), 0.03) * 0.5
        i = int(at * SR); x[i:i + len(c)] += c[: len(x) - i]
    for at, g in ((0.5, 1.0), (0.6, 0.6)):
        c = lowpass(bandnoise(0.05, 0.1, 0.8), 0.5) * env(0.05, 0.0005, 90) + sine(820, 0.05) * env(0.05, 0.0005, 70) * 0.6
        i = int(at * SR); x[i:i + len(c)] += c[: len(x) - i] * g
    return x
def topple(d=0.9):  # a tall stack of paper money toppling: a fluttery papery swish, then a soft dull thump
    tt = t(d)
    sw = lowpass(bandnoise(d, 0.15, 0.7), 0.5) * np.minimum(1, tt / 0.3) * np.exp(-np.maximum(0, tt - 0.45) * 12) * (0.6 + 0.4 * np.sin(2 * np.pi * 14 * tt) ** 2)
    th = np.zeros(len(tt)); c = thud(0.35, 120, 50); i = int(0.5 * SR); th[i:i + len(c)] += c[: len(th) - i]
    return sw * 0.7 + th * 0.8
def alarm(d=0.9):  # a soft two-tone warning chime (no siren): two rounded bell tones, a fourth apart, twice
    x = np.zeros(int(SR * d))
    for at, f in ((0, 784.0), (0.2, 587.3), (0.45, 784.0), (0.65, 587.3)):
        c = bell(f, 0.3, 9.0); i = int(at * SR); x[i:i + len(c)] += c[: len(x) - i]
    return lowpass(x, 0.5)
def seal(d=0.4):  # a wax seal pressed on paper: a soft round squish with a low thump
    tt = t(d)
    return thud(d, 160, 60) * 0.8 + lowpass(bandnoise(d, 0.03, 0.3), 0.3) * np.exp(-tt * 18) * 0.5
save("dice", dice(), -8)
save("topple", topple(), -8)
save("alarm", alarm(), -12)
save("seal", seal(), -6)

# --- new effects for Folge 39 ---
def sm(d):
    tt = t(d)
    return np.sin(np.pi * tt / d)
def bzz(d=0.8):  # a cute fly buzz: a soft wing hum around 230 Hz with a fast gentle flutter and a slow pitch wobble, low-passed
    tt = t(d)
    f = 230 + 25 * np.sin(2 * np.pi * 3 * tt)
    hum = sine(f, d) + 0.35 * sine(2 * f, d) + 0.15 * sine(3 * f, d)
    return lowpass(hum, 0.25) * (0.75 + 0.25 * np.sin(2 * np.pi * 38 * tt)) * np.sin(np.pi * tt / d) ** 0.8
def rocket(d=1.8):  # lift-off: a warm low rumble that swells, plus a rising airy whoosh (low-passed, no harsh noise)
    tt = t(d)
    rum = lowpass(bandnoise(d, 0.002, 0.05), 0.05) * np.minimum(1, tt / 0.25) * np.exp(-np.maximum(0, tt - 1.0) * 2.5)
    wh = lowpass(bandnoise(d, 0.05, 0.35), 0.3) * (tt / d) ** 1.5 * np.exp(-np.maximum(0, tt - 1.4) * 6)
    return rum * 1.0 + wh * 0.5 + sine(55 + 20 * tt / d, d) * np.minimum(1, tt / 0.2) * np.exp(-tt * 1.2) * 0.3
def beep2(d=0.3):  # the last countdown beep: higher, a little longer, round
    tt = t(d)
    return (sine(1320, d) + 0.25 * sine(2640, d)) * np.minimum(1, tt / 0.01) * np.exp(-tt * 9)
def wind(d=1.4):  # soft desert wind: low-passed noise with slow swells
    tt = t(d)
    return lowpass(bandnoise(d, 0.004, 0.06), 0.06) * np.sin(np.pi * tt / d) ** 1.2 * (0.7 + 0.3 * np.sin(2 * np.pi * 0.9 * tt))
def chute(d=0.6):  # a parachute opening: a fabric whoomp (soft low noise burst) and a short flap
    tt = t(d)
    return lowpass(bandnoise(d, 0.01, 0.2), 0.2) * np.minimum(1, tt / 0.04) * np.exp(-tt * 7) + pad(flutter(0.3, 14), int(SR * d)) * 0.4
def sandthud(d=0.6):  # landing in sand: a soft low thump and a grainy hiss settling
    tt = t(d)
    return thud(d, 120, 45) + lowpass(bandnoise(d, 0.08, 0.6), 0.5) * np.minimum(1, tt / 0.01) * np.exp(-tt * 6) * 0.5
save("bzz", bzz(), -12)
save("rocket", rocket(), -4)
save("beep2", beep2(), -10)
save("wind", wind(), -12)
save("chute", chute(), -6)
save("sandthud", sandthud(), -4)

# --- new effects for Folge 40 (all soft, nothing violent: no shot, no gun sound) ---
def snare(d=0.14, k=28):  # one soft snare hit: band-passed noise with a short round body
    tt = t(d)
    return lowpass(bandnoise(d, 0.15, 0.85), 0.75) * env(d, 0.001, k) + 0.5 * sine(190 - 40 * tt / d, d) * env(d, 0.001, 30)
def drum(d=0.9):  # a short marching drum figure: a flam, a soft roll, a closing accent
    n = int(SR * d); x = np.zeros(n)
    hits = [(0.0, 0.7), (0.03, 1.0)] + [(0.18 + i * 0.045, 0.35 + 0.03 * i) for i in range(10)] + [(0.66, 1.0)]
    for at, g in hits:
        h = snare(); i = int(at * SR); j = min(n, i + len(h)); x[i:j] += h[: j - i] * g
    return x
def boot(d=0.16):  # one boot on cobbles: a dull low thump with a short leather scuff
    tt = t(d)
    return thud(d, 110, 50) + lowpass(bandnoise(d, 0.05, 0.5), 0.4) * env(d, 0.002, 40) * 0.6
def boots(d=1.0, n=6):  # a few soldiers marching: left-right steps, every second one a little weaker
    x = np.zeros(int(SR * d))
    for k in range(n):
        h = boot() * (1.0 if k % 2 == 0 else 0.7); i = int(k * d / n * SR); j = min(len(x), i + len(h)); x[i:j] += h[: j - i]
    return x
def poof(d=0.5):  # a soft cloud puff: low-passed noise burst with a round body
    return lowpass(bandnoise(d, 0.02, 0.4), 0.3) * env(d, 0.01, 7) + sine(180 - 80 * t(d) / d, d) * env(d, 0.005, 9) * 0.4
def ratsq(d=0.3):  # a cute rat squeak: two short soft high chirps gliding up, rounded (no harsh edge)
    def one(L):
        tt = t(L); f = 1500 + 900 * (tt / L) ** 0.7 + 60 * np.sin(2 * np.pi * 38 * tt)
        return lowpass(sine(f, L) * np.sin(np.pi * tt / L) ** 1.5, 0.5)
    return mix(d, [(0, one(0.07), 1), (0.11, one(0.09), 0.8)])
def munch(d=0.2):  # a rat nibbling barley: three tiny soft crunchy nibbles
    return mix(d, [(i * 0.055, lowpass(bandnoise(0.04, 0.25, 0.85), 0.6) * env(0.04, 0.001, 70), 1 - i * 0.2) for i in range(3)])
def unroll(d=0.45):  # a parchment unrolling: a dry papery crinkle that rises and fades
    return crinkle(d, 36, 41) * sm(d) ** 0.5 * (0.6 + 0.4 * t(d) / d)
def tremble(d=0.6, n=14):  # little rats trembling: a fast run of tiny soft ticks
    x = np.zeros(int(SR * d))
    for i in range(n):
        at = i * d / n; s_ = lowpass(bandnoise(0.02, 0.3, 0.9), 0.7) * env(0.02, 0.0005, 120); j = int(at * SR); x[j:j + len(s_)] += s_[: len(x) - j] * (0.6 + 0.4 * (i % 2))
    return x
def grr(d=0.9):  # a grim cat: a soft low purr-growl (pulsed low-passed noise and a deep hum), not scary
    tt = t(d); am = 0.55 + 0.45 * np.sin(2 * np.pi * 24 * tt) ** 2
    return (lowpass(bandnoise(d, 0.004, 0.05), 0.05) * 3 + sine(95 + 10 * np.sin(2 * np.pi * 3 * tt), d) * 0.5) * am * sm(d) ** 0.8
def patter(d=0.1):  # one tiny paw step on a dusty path
    return lowpass(bandnoise(d, 0.05, 0.5), 0.4) * env(d, 0.002, 40) + sine(520 - 200 * t(d) / d, d) * env(d, 0.001, 50) * 0.3
save("ratsq", ratsq(), -12)
save("munch", munch(), -11)
save("unroll", unroll(), -11)
save("tremble", tremble(), -13)
save("grr", grr(), -10)
save("patter", patter(), -12)
save("poof", poof(), -8)
save("wigpuff", poof(0.3) * 0.8 + pad(sine(900 + 400 * t(0.12) / 0.12, 0.12) * env(0.12, 0.002, 30) * 0.15, int(SR * 0.3)), -11)
save("tock", sine(1046, 0.12) * env(0.12, 0.002, 30) + 0.3 * sine(1568, 0.12) * env(0.12, 0.002, 45), -12)

# --- new effects for Folge 43 ---
def owl(d=0.9):  # a soft distant owl: two round low hoots, the second longer
    def hoot(L, f):
        tt = t(L); return lowpass(sine(f * (1 - 0.06 * tt / L), L), 0.2) * np.sin(np.pi * tt / L) ** 1.5
    return mix(d, [(0, hoot(0.18, 420), 0.8), (0.3, hoot(0.42, 400), 1.0)])
def tiptoe(d=0.12):  # one sneaky tiptoe step: a short soft pizzicato-like pluck, low-passed
    tt = t(d)
    return lowpass(sine(330 * (1 + 0.02 * np.exp(-tt * 40)), d) + 0.3 * sine(660, d), 0.3) * env(d, 0.002, 34)
def stall(d=0.6):  # everything stops dead: a soft "tape stop", a warm tone gliding down and fading (no scratch)
    tt = t(d); f = 520 * (1 - 0.85 * (tt / d) ** 1.4)
    return lowpass(tri(f, d) * 0.6 + sine(f / 2, d) * 0.5, 0.25) * np.minimum(1, tt / 0.01) * (1 - tt / d) ** 0.8
def sizzle(d=0.8):  # chips: a soft crackly sizzle (band-passed noise with tiny pops), gentle
    tt = t(d); r = np.random.default_rng(43); x = lowpass(bandnoise(d, 0.2, 0.8), 0.6) * 0.35
    for k in range(18):
        at = r.uniform(0, d - 0.03); c = lowpass(bandnoise(0.012, 0.3, 0.9), 0.7) * env(0.012, 0.0005, 200); i = int(at * SR); x[i:i + len(c)] += c[: len(x) - i]
    return x * np.sin(np.pi * tt / d) ** 0.6
def burble(d=1.0):  # a garden fountain: soft watery burble (low-passed noise with quick swells and a few bubbles)
    tt = t(d); x = lowpass(bandnoise(d, 0.01, 0.2), 0.15) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * tt) ** 2)
    return (x + pad(blubb(0.6), int(SR * d)) * 0.25) * np.sin(np.pi * tt / d) ** 0.7
def potland(d=0.3):  # a potato landing on soil: a soft round thud with a little dusty crumble
    tt = t(d)
    return thud(d, 150, 60) + lowpass(bandnoise(d, 0.05, 0.4), 0.3) * env(d, 0.002, 22) * 0.4
def toss(d=0.22):  # a small toss into the air: a short soft rising swish
    tt = t(d)
    return lowpass(bandnoise(d, 0.1, 0.6), 0.4) * np.sin(np.pi * tt / d) ** 1.2 * (0.5 + tt / d)
def mill(d=1.6):  # a windmill turning: slow soft wooden creaks and a gentle airy whoosh per sail
    tt = t(d); x = lowpass(bandnoise(d, 0.02, 0.25), 0.2) * (0.4 + 0.6 * np.sin(np.pi * 2.5 * tt) ** 2) * 0.5
    for at in (0.1, 0.9):
        c = lowpass(sine(160 + 30 * np.sin(2 * np.pi * 9 * t(0.35)), 0.35) * env(0.35, 0.02, 6), 0.2); i = int(at * SR); x[i:i + len(c)] += c[: len(x) - i] * 0.7
    return x
save("owl", owl(), -12)
save("tiptoe", tiptoe(), -10)
save("stall", stall(), -9)
save("sizzle", sizzle(), -12)
save("burble", burble(), -12)
save("potland", potland(), -6)
save("toss", toss(), -11)
save("mill", mill(), -12)

# --- new effects for Folge 44 (all soft; the dog is happy, nothing hurts) ---
def woof(d=0.32):  # a friendly cartoon "wuff": a short rounded tone gliding down with a soft breathy body (no growl)
    tt = t(d); f = 300 * (1 + 0.5 * np.exp(-tt * 30)) * (1 - 0.25 * tt / d)
    body = lowpass(tri(f, d) * 0.7 + sine(f, d) * 0.6 + bandnoise(d, 0.02, 0.2) * 0.25, 0.22)
    return body * np.minimum(1, tt / 0.012) * np.exp(-tt * 9)
def pant(d=0.9, n=4):  # happy dog panting: soft airy "ha" puffs
    return mix(d, [(i * d / n, lowpass(bandnoise(0.12, 0.06, 0.4), 0.3) * np.sin(np.pi * t(0.12) / 0.12) ** 1.5, 1 - (i % 2) * 0.35) for i in range(n)])
def tack(d=0.12):  # a burr sticking: a tiny soft velcro-ish "tsk" with a little low tap
    tt = t(d)
    return lowpass(bandnoise(d, 0.25, 0.9), 0.6) * env(d, 0.0005, 70) * 0.8 + sine(380 - 160 * tt / d, d) * env(d, 0.001, 45) * 0.5
def ratsch(d=0.45):  # hook-and-loop tape pulled apart: a rough crackly rip (dense tiny clicks in band-passed noise), soft at the ends
    tt = t(d); r = np.random.default_rng(44); x = lowpass(bandnoise(d, 0.15, 0.7), 0.5) * 0.4
    for k in range(90):
        at = r.uniform(0, d - 0.01); c = lowpass(bandnoise(0.006, 0.3, 0.95), 0.7) * env(0.006, 0.0002, 400); i = int(at * SR); x[i:i + len(c)] += c[: len(x) - i] * r.uniform(0.4, 1)
    return x * np.sin(np.pi * tt / d) ** 0.5
def clap(d=0.18):  # one soft hand clap: a short band-passed noise burst with a round body
    tt = t(d)
    return lowpass(bandnoise(d, 0.08, 0.5), 0.5) * env(d, 0.0008, 38) + sine(220, d) * env(d, 0.001, 40) * 0.25
def cowbell(d=1.2):  # a distant alpine cow bell: two soft inharmonic bell partials, gently swaying
    tt = t(d); am = 0.75 + 0.25 * np.sin(2 * np.pi * 3 * tt)
    return (sine(560, d) * 0.6 + sine(845, d) * 0.4 + sine(1310, d) * 0.15) * env(d, 0.004, 4) * am
save("woof", woof(), -8)
save("pant", pant(), -12)
save("tack", tack(), -9)
save("ratsch", ratsch(), -8)
save("clap", clap(), -6)
save("cowbell", cowbell(), -12)

# --- new for Folge 45 ---
def whirr(d=1.2):  # the spinning head: a soft motor hum rising in pitch with a fast gentle flutter, low-passed
    tt = t(d); f = 140 + 160 * np.minimum(1, tt / 0.5)
    am = 0.75 + 0.25 * np.sin(2 * np.pi * 24 * tt)
    x = lowpass(square(f, d, 0.4), 0.15) * 0.5 + sine(2 * f, d) * 0.3 + lowpass(bandnoise(d, 0.2, 0.8), 0.5) * 0.3
    return x * am * np.minimum(1, tt / 0.08) * np.minimum(1, np.maximum(0, d - tt) / 0.3)
def fluff(d=0.4):  # a soft airy puff, like cotton candy growing: low-passed noise swelling, a little rising tone
    return lowpass(bandnoise(d, 0.04, 0.5), 0.45) * sm(d) ** 1.3 + sine(500 + 500 * t(d) / d, d) * sm(d) * 0.12
def brushy(d=0.7, n=6):  # a tiny toothbrush scrub: quick soft back-and-forth swishes
    x = np.zeros(int(SR * d)); L = d / n
    for k in range(n):
        c = bandnoise(L * 0.9, 0.3, 0.95) * sm(L * 0.9) * (0.8 if k % 2 else 1.0)
        i0 = int(k * L * SR); x[i0:i0 + len(c)] += c[: len(x) - i0]
    return x
save("whirr", whirr(), -12)
save("fluff", fluff(), -10)
save("brushy", brushy(), -14)

# --- new for Folge 46 ---
def hiss(d=0.8):  # a soft gas hiss from a leaky door: airy high band noise that swells and fades (gentle, not a siren)
    tt = t(d)
    return lowpass(bandnoise(d, 0.35, 0.92), 0.75) * np.sin(np.pi * tt / d) ** 0.8 * (0.8 + 0.2 * np.sin(2 * np.pi * 5 * tt))
save("hiss", hiss(), -16)

# --- new for Folge 47 ---
def hoof(d=0.16, f=900):  # one hoof on cobbles: a dry hollow "clip" (short woodblock-like partials with a tiny stony tick)
    tt = t(d)
    return (sine(f, d) * env(d, 0.0005, 60) + 0.6 * sine(f * 1.47, d) * env(d, 0.0005, 80) + lowpass(bandnoise(d, 0.3, 0.9), 0.8) * env(d, 0.0005, 120) * 0.5)
def trot(d=1.2, n=8):  # a horse trotting: clip-clop pairs, the second one lower and softer
    x = np.zeros(int(SR * d))
    for k in range(n):
        h = hoof(0.16, 980 if k % 2 == 0 else 760) * (1.0 if k % 2 == 0 else 0.75)
        i = int((k // 2) * (d / (n / 2)) * SR + (k % 2) * 0.11 * SR); j = min(len(x), i + len(h)); x[i:j] += h[: j - i]
    return x
def neigh(d=0.95):  # a friendly cartoon whinny: a bright tone with a fast wide vibrato that rises, then tumbles down (no scream)
    tt = t(d); u = tt / d
    f = 520 + 380 * np.sin(np.pi * np.minimum(1, u * 1.6)) - 260 * np.maximum(0, u - 0.6) / 0.4
    vib = 1 + 0.06 * np.sin(2 * np.pi * (14 + 10 * u) * tt)
    x = tri(f * vib, d) * 0.6 + sine(f * vib, d) * 0.5 + sine(2 * f * vib, d) * 0.15
    return lowpass(x, 0.3) * np.minimum(1, tt / 0.04) * (1 - u) ** 0.6 * (0.8 + 0.2 * np.sin(2 * np.pi * 9 * tt))
def snort(d=0.4):  # a horse snort: two soft airy nose puffs with a low flutter
    tt = t(d)
    x = lowpass(bandnoise(d, 0.03, 0.5), 0.4) * (np.exp(-((tt - 0.06) / 0.04) ** 2) + 0.8 * np.exp(-((tt - 0.22) / 0.06) ** 2))
    return x * (0.7 + 0.3 * np.sin(2 * np.pi * 38 * tt))
def flip(d=0.16):  # the traffic paddle flipping: a short soft swish and a tiny plastic tick
    tt = t(d)
    return lowpass(bandnoise(d, 0.2, 0.8), 0.6) * np.sin(np.pi * tt / d) ** 2 * 0.7 + sine(1800, d) * env(d, 0.0005, 90) * 0.4
def lever(d=0.5):  # an iron lever pulled: a few ratchet clicks, then a dull metal clunk
    x = np.zeros(int(SR * d))
    for k in range(4):
        c = sine(2200 - k * 150, 0.03) * env(0.03, 0.0005, 150) * 0.6; i = int(k * 0.05 * SR); x[i:i + len(c)] += c
    c = clank(0.3); i = int(0.2 * SR); x[i:i + len(c)] += c[: len(x) - i]
    return x
def clock(d=2.0):  # a distant clock tower: four soft bell strokes (a little descending tune), far away (low-passed)
    x = np.zeros(int(SR * d))
    for k, f in enumerate([659, 523, 587, 392]):
        c = bell(f, 1.0, 2.5); i = int(k * 0.42 * SR); j = min(len(x), i + len(c)); x[i:j] += c[: j - i]
    return lowpass(x, 0.35)
def putt(d=1.2, n=10):  # an old motor car: soft low "putt-putt" pulses, a bit uneven, with a small rattle
    x = np.zeros(int(SR * d)); r = np.random.default_rng(47)
    for k in range(n):
        L = 0.08; c = (lowpass(bandnoise(L, 0.02, 0.35), 0.3) + 0.6 * sine(70, L)) * env(L, 0.004, 35) * (0.8 + 0.2 * r.random())
        i = int((k * d / n + r.uniform(-0.01, 0.01)) * SR); i = max(0, i); x[i:i + len(c)] += c[: len(x) - i]
    return x
def gaslit(d=0.9):  # a gas lamp coming on: a soft airy "fff" swelling into a warm hum (gentle, nothing bursts)
    tt = t(d)
    return lowpass(bandnoise(d, 0.1, 0.6), 0.5) * np.minimum(1, tt / 0.25) * np.exp(-tt * 3) * 0.6 + sine(220, d) * np.minimum(1, tt / 0.3) * np.exp(-tt * 2) * 0.3
save("hoof", hoof(), -8)
save("trot", trot(), -9)
save("neigh", neigh(), -9)
save("snort", snort(), -10)
save("flip", flip(), -11)
save("lever", lever(), -8)
save("clock", clock(), -10)
save("putt", putt(), -9)
save("gaslit", gaslit(), -11)

# --- music: an own little London music-hall galop in B-flat major, 2/4 at 132 bpm: an oom-pah piano (bass note on 1, chord on "and"),
# a piccolo-like lead (soft sine with a breathy edge and a light vibrato), a woodblock clip-clop on the off-beats; a short gap before the
# punchline ---
def pno(f, d):
    tt = t(d)
    x = sine(f, d) + 0.45 * sine(2 * f, d) * np.exp(-tt * 7) + 0.2 * sine(3 * f, d) * np.exp(-tt * 10)
    return x * np.minimum(1, tt / 0.003) * np.exp(-tt * 6)
def picc(f, d):
    tt = t(d); ff = f * (1 + 0.006 * np.sin(2 * np.pi * 5.5 * tt) * np.minimum(1, tt / 0.12))
    x = sine(ff, d) + 0.18 * sine(2 * ff, d) + lowpass(bandnoise(d, 0.4, 0.95), 0.8) * 0.04
    return x * np.minimum(1, tt / 0.02) * np.minimum(1, np.maximum(0, d - tt) / 0.04)
def music(total, gaps):
    N = int(round(SR * total))
    x = np.zeros(N)
    q = 60 / 132
    def put(sig, at, g=1.0):
        for g0, g1 in gaps:
            if g0 <= at < g1:
                return
        i = int(at * SR); j = min(N, i + len(sig))
        if i < N:
            x[i:j] += sig[: j - i] * g
    st = lambda s: 466.16 * 2 ** (s / 12)  # B-flat 4
    # 8 bars of 2/4: Bb, F7, Bb, Eb, Bb, F7, Bb-F7, Bb; (bass step, chord)
    BB, F7, EB = [0, 4, 7], [-5, -1, 2, 5], [-7, -3, 0]
    bars = [(-24, BB), (-29, F7), (-24, BB), (-31, EB), (-24, BB), (-29, F7), (-24, F7), (-24, BB)]
    mel = [[(0, 7, 0.5), (0.5, 9, 0.5), (1, 12, 0.5), (1.5, 7, 0.5)], [(0, 5, 0.5), (0.5, 7, 0.25), (0.75, 9, 0.25), (1, 10, 1)],
           [(0, 12, 0.5), (0.5, 11, 0.25), (0.75, 12, 0.25), (1, 14, 0.5), (1.5, 12, 0.5)], [(0, 15, 1), (1, 12, 0.5), (1.5, 10, 0.5)],
           [(0, 7, 0.5), (0.5, 9, 0.5), (1, 12, 0.5), (1.5, 16, 0.5)], [(0, 14, 0.5), (0.5, 12, 0.5), (1, 9, 0.5), (1.5, 5, 0.5)],
           [(0, 7, 0.5), (0.5, 9, 0.5), (1, 11, 0.5), (1.5, 14, 0.5)], [(0, 12, 1.5), (1.5, 0, 0.5)]]
    tt, bar = 0.0, 0
    while tt < total:
        b8 = bar % 8
        bs, ch = bars[b8]
        put(sbass(st(bs), q * 0.8), tt, 0.3)
        put(sbass(st(bs + 7), q * 0.8), tt + q, 0.24)
        for b in (0.5, 1.5):
            for s_ in ch:
                put(pno(st(s_ - 12), q * 0.4), tt + b * q, 0.04)
            put(hoof(0.1, 1250 if b < 1 else 980), tt + b * q, 0.05)
        if bar >= 2:
            for b0, s_, L in mel[b8]:
                put(picc(st(s_), q * L * 0.9), tt + b0 * q, 0.07)
        tt += 2 * q; bar += 1
    fi = int(0.02 * SR); x[:fi] *= np.linspace(0, 1, fi)
    fo = int(0.2 * SR); x[-fo:] *= np.linspace(1, 0.6, fo)
    return x
def sbass(f, d):
    tt = t(d)
    return lowpass(sine(f, d) + 0.3 * sine(2 * f, d) + 0.1 * tri(f, d), 0.15) * np.minimum(1, tt / 0.01) * np.exp(-tt * 4)
save("music", music(TOTAL, ((PUNCH_T - 0.4, PUNCH_T + 0.05),)), -6)
print("ok")
