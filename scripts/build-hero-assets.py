#!/usr/bin/env python3
"""Seamless hero loop. Usage: python scripts/build-hero-assets.py intro.mp4 [x y w h]
Default crop = 4:5 window centred on the person (1280x720 source: 576x720 @ x=352)."""
import subprocess, sys, numpy as np, os
src = sys.argv[1]; x, y, w, h = (int(v) for v in (sys.argv[2:6] or (352, 0, 576, 720)))
X = 0.5; out = "public/hero"; tmp = "/tmp/hero"; os.makedirs(tmp, exist_ok=True)
dur = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",src]))
L = min(dur, 10.0)
vf = f"crop={w}:{h}:{x}:{y},scale=768:960:flags=lanczos,colorlevels=rimax=0.90:gimax=0.90:bimax=0.90,format=yuv420p"
subprocess.run(["ffmpeg","-v","error","-y","-t",str(L),"-i",src,"-an","-vf",vf,f"{tmp}/v.mp4"],check=True)
# last 0.5s cross-fades into first 0.5s; loop = [fade] + body
subprocess.run(["ffmpeg","-v","error","-y","-i",f"{tmp}/v.mp4","-i",f"{tmp}/v.mp4","-filter_complex",
  f"[0:v]trim={L-X}:{L},setpts=PTS-STARTPTS[b];[1:v]trim=0:{X},setpts=PTS-STARTPTS[c];"
  f"[1:v]trim={X}:{L-X},setpts=PTS-STARTPTS[d];"
  f"[b][c]xfade=transition=fade:duration={X}:offset=0[bc];[bc][d]concat=n=2:v=1:a=0[o]",
  "-map","[o]","-r","24",f"{tmp}/loop.mp4"],check=True)
sr = 44100; n = int(X*sr)
a = np.frombuffer(subprocess.check_output(["ffmpeg","-v","error","-t",str(L),"-i",src,"-vn","-ac","1","-ar",str(sr),"-f","f32le","-"]), np.float32)
t = np.linspace(0, np.pi/2, n, dtype=np.float32)
loop = np.concatenate([a[:n]*np.sin(t) + a[-n:]*np.cos(t), a[n:len(a)-n]])  # sample-accurate, no acrossfade
open(f"{tmp}/a.f32","wb").write(loop.astype(np.float32).tobytes())
aud = ["-f","f32le","-ar",str(sr),"-ac","1","-i",f"{tmp}/a.f32"]
subprocess.run(["ffmpeg","-v","error","-y","-i",f"{tmp}/loop.mp4",*aud,"-shortest","-movflags","+faststart","-c:v","libx264","-crf","24","-preset","slow","-pix_fmt","yuv420p","-c:a","aac","-b:a","96k",f"{out}/hero.mp4"],check=True)
subprocess.run(["ffmpeg","-v","error","-y","-i",f"{tmp}/loop.mp4",*aud,"-shortest","-c:v","libvpx-vp9","-crf","36","-b:v","0","-c:a","libopus","-b:a","80k",f"{out}/hero.webm"],check=True)
print("done")
