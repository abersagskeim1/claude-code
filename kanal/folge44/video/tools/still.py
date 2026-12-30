"""Stillness and loop check (Folge 44): longest run of consecutive frames without visible change (mean abs difference < 0.5/255 in the
whole picture) and frame 0 vs. the last frame (mean delta and mean brightness, so the loop has no dimming jump).
Usage: python3 tools/still.py <video.mp4>"""
import subprocess, sys
import numpy as np
W, H = 270, 480
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3).astype(np.float32)
d = np.abs(np.diff(fr, axis=0)).mean((1, 2, 3))
run = best = 0; at = 0
for i, v in enumerate(d):
    run = run + 1 if v < 0.5 else 0
    if run > best: best, at = run, i
print(f"frames {len(fr)}; longest still run {best} frame(s) ({best / 30:.2f} s) ending at f{at + 1}")
print(f"loop: frame0 vs last mean delta {np.abs(fr[0] - fr[-1]).mean():.2f}/255, brightness {fr[0].mean():.2f} / {fr[-1].mean():.2f}")
