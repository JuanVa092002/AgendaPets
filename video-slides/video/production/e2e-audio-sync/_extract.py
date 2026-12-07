"""Dense E2E still extraction + mix RMS. Temporary helper; not part of the film."""
from __future__ import annotations

import array
import math
import os
import subprocess
import wave

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FF = os.path.join(ROOT, "node_modules", "@remotion", "compositor-win32-x64-msvc", "ffmpeg.exe")
OUT = os.path.join(ROOT, "production", "e2e-audio-sync")
MP4_16 = os.path.join(ROOT, "production", "test-renders", "agendapets-16x9-elevenlabs-tuned-test.mp4")
MP4_9 = os.path.join(ROOT, "production", "test-renders", "agendapets-9x16-elevenlabs-tuned-test.mp4")

SCENES = [
    ("E1", 0, 150),
    ("E2", 150, 465),
    ("E3", 465, 645),
    ("E4", 645, 870),
    ("E5", 870, 1140),
    ("E6", 1140, 1410),
    ("E7", 1410, 1650),
    ("E8", 1650, 1920),
    ("E9", 1920, 2130),
    ("E10", 2130, 2370),
    ("E11", 2370, 2550),
]
PRIORITY = {"E2", "E3", "E9", "E11"}
STATE = [
    0, 18, 70, 149,
    150, 174, 210, 240, 290, 350, 370, 390, 410, 422, 432, 445, 458, 464,
    465, 490, 515, 535, 555, 575, 600, 620, 629, 635, 644,
    645, 653, 675, 700, 723, 750, 770, 795, 820, 850, 869,
    870, 878, 909, 910, 940, 969, 970, 1000, 1040, 1080, 1139,
    1140, 1168, 1190, 1220, 1260, 1300, 1350, 1409,
    1410, 1434, 1460, 1480, 1500, 1540, 1570, 1600, 1649,
    1650, 1680, 1690, 1720, 1760, 1820, 1850, 1880, 1919,
    1920, 1960, 2000, 2040, 2070, 2088, 2089, 2095, 2110, 2118, 2129,
    2130, 2160, 2200, 2260, 2320, 2369,
    2370, 2400, 2420, 2460, 2490, 2520, 2549,
]


def collect_frames() -> list[int]:
    frames: set[int] = set(STATE)
    for name, start, end in SCENES:
        for f in range(start, min(start + 30, end)):
            frames.add(f)
        for f in range(max(start, end - 30), end):
            frames.add(f)
        step = 5 if name in PRIORITY else 10
        for f in range(start, end, step):
            frames.add(f)
        frames.add(start)
        frames.add(end - 1)
    return sorted(f for f in frames if 0 <= f < 2550)


def extract(mp4: str, dest: str, frames: list[int], prefix: str) -> None:
    os.makedirs(dest, exist_ok=True)
    for i, f in enumerate(frames):
        out = os.path.join(dest, f"{prefix}-f{f:04d}.jpg")
        if os.path.exists(out) and os.path.getsize(out) > 2000:
            continue
        ss = f / 30.0
        r = subprocess.run(
            [
                FF, "-y", "-hide_banner", "-loglevel", "error",
                "-ss", f"{ss:.6f}", "-i", mp4,
                "-frames:v", "1", "-q:v", "4", out,
            ],
            capture_output=True, text=True,
        )
        if r.returncode != 0:
            print("FAIL", f, r.stderr[-200:])
        if i % 40 == 0:
            print(f"  {prefix} {i+1}/{len(frames)} frame {f}")


def rms_window(samples: array.array, sr: int, t0: float, t1: float) -> float:
    a = int(t0 * sr)
    b = min(len(samples), int(t1 * sr))
    if b <= a:
        return 0.0
    acc = 0.0
    n = 0
    for i in range(a, b):
        v = samples[i] / 32768.0
        acc += v * v
        n += 1
    return math.sqrt(acc / n) if n else 0.0


def mix_report(mp4: str) -> None:
    wav = os.path.join(OUT, "_mix.wav")
    subprocess.check_call(
        [FF, "-y", "-hide_banner", "-loglevel", "error", "-i", mp4, "-ac", "1", "-ar", "48000", wav]
    )
    with wave.open(wav, "rb") as w:
        n = w.getnframes()
        sr = w.getframerate()
        raw = w.readframes(n)
        samples = array.array("h")
        samples.frombytes(raw)
    windows = [
        ("E2 orig-EL-would-be-silent 13.50-14.20", 13.50, 14.20),
        ("E2 tuned-should-speak 13.20-14.20", 13.20, 14.20),
        ("E2 after-tuned / canon-would-speak 14.45-14.70", 14.45, 14.70),
        ("E2 tail before E3 14.80-15.45", 14.80, 15.45),
        ("E3 voice 15.55-20.60", 15.55, 20.60),
        ("E3 freeze window 20.97-21.50", 20.967, 21.50),
        ("E9 voice 64.10-69.40", 64.10, 69.40),
        ("E9 after voice 69.50-71.00", 69.50, 71.00),
        ("E11 voice 79.05-84.32", 79.05, 84.32),
        ("E11 breath 84.40-85.00", 84.40, 85.00),
        ("full mix", 0.0, 85.0),
    ]
    print("=== mix RMS ===")
    for label, a, b in windows:
        r = rms_window(samples, sr, a, b)
        db = 20 * math.log10(r) if r > 1e-9 else -120.0
        print(f"{label}\tRMS={r:.6f}\tdBFS={db:.2f}")


def main() -> None:
    os.makedirs(OUT, exist_ok=True)
    frames = collect_frames()
    print(f"unique frames 16:9: {len(frames)}")
    with open(os.path.join(OUT, "frame-index.txt"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(str(f) for f in frames))
    extract(MP4_16, os.path.join(OUT, "16x9"), frames, "16x9")
    key9 = sorted({
        0, 149, 150, 350, 410, 432, 464,
        465, 535, 629, 644,
        700, 910, 970, 1260, 1460, 1500, 1680, 1760,
        1920, 2000, 2088, 2129,
        2200, 2370, 2460, 2549,
        *range(150, 465, 15),
        *range(465, 645, 15),
        *range(1920, 2130, 15),
        *range(2370, 2550, 15),
        *range(0, 30),
        *range(2520, 2550),
    })
    print(f"unique frames 9:16: {len(key9)}")
    extract(MP4_9, os.path.join(OUT, "9x16"), key9, "9x16")
    mix_report(MP4_16)


if __name__ == "__main__":
    main()
