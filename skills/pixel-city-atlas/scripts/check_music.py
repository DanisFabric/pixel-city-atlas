#!/usr/bin/env python3
"""Inspect short local music loops and optionally export end-to-start previews with FFmpeg."""
import argparse
import json
import math
from pathlib import Path
import re
import subprocess
import sys
import wave


def inspect(path, seconds, seam):
    if not path.is_file():
        raise ValueError(f"{path} is not a regular file")
    source = str(path.resolve())
    meta = subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries",
        "stream=sample_rate,channels", "-of", "json", source,
    ])
    streams = json.loads(meta)["streams"]
    if not streams:
        raise ValueError(f"{path} has no audio")
    rate, channels = int(streams[0]["sample_rate"]), int(streams[0]["channels"])
    # Use an independent measurement branch, leaving decoded samples unfiltered.
    result = subprocess.run([
        "ffmpeg", "-nostdin", "-hide_banner", "-nostats", "-xerror", "-i", source,
        "-filter_complex", "[0:a:0]asplit=2[dry][meter];[meter]ebur128=peak=true:framelog=verbose,anullsink",
        "-map", "[dry]", "-c:a", "pcm_s16le", "-f", "s16le", "pipe:1",
    ], capture_output=True)
    if result.returncode:
        raise ValueError(f"{path} failed to decode or measure. Check FFmpeg and its ebur128 filter.")
    summary = result.stderr.decode(errors="replace").rsplit("Summary:", 1)[-1]
    loudness = re.search(r"\bI:\s+([-\d.]+)\s+LUFS", summary)
    peak = re.search(r"Peak:\s+([-\d.]+|-inf)\s+dBFS", summary)
    if not loudness or not peak:
        raise ValueError(f"No loudness or true peak reading for {path}")
    pcm = result.stdout
    stride = 2 * channels
    frames = len(pcm) // stride
    if not frames or not any(pcm):
        raise ValueError(f"{path} decodes to silence")
    print(f"{path.name}  {frames/rate:.5f} s  {rate} Hz  {channels} ch  "
          f"{loudness[1]} LUFS  {peak[1]} dBTP")
    if seam:
        size = min(frames // 2, 5 * rate) * stride
        with wave.open(str(seam), "wb") as out:
            out.setnchannels(channels)
            out.setsampwidth(2)
            out.setframerate(rate)
            out.writeframes(pcm[-size:] + pcm[:size])
    if seconds is not None and frames != round(seconds * rate):
        raise ValueError(f"{path} has {frames} decoded frames, expected {round(seconds * rate)}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("files", nargs="+", type=Path, help="Local WAV or encoded tracks")
    parser.add_argument("--seconds", type=float, help="Require this exact decoded duration for each track")
    parser.add_argument("--seams", type=Path, help="New directory for end-to-start listening copies")
    args = parser.parse_args()
    if args.seconds is not None and (not math.isfinite(args.seconds) or args.seconds <= 0):
        parser.error("--seconds must be finite and positive")
    if args.seams:
        args.seams.mkdir(parents=True, exist_ok=False)
    for i, path in enumerate(args.files, 1):
        seam = args.seams / f"{i:02}-{path.stem}-seam.wav" if args.seams else None
        inspect(path, args.seconds, seam)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, subprocess.CalledProcessError) as exc:
        sys.exit(f"check_music: {exc}")
