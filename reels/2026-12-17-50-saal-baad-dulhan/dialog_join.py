"""Join two voice takes into one dialogue track. Usage: dialog_join.py out.mp3  (edit PLAN below)."""
import sys, subprocess, imageio_ffmpeg
M, F = 'output/male-50-saal-dada-take1.mp3', 'output/female-50-saal-owner-take1.mp3'
mc = [0, 3.40, 5.55, 11.20, 17.10, 22.30]   # Dada line cuts (5 lines)
fc = [0, 3.30, 11.65, 15.80, 19.50]   # Owner line cuts (4 lines)
# (speaker, line index, gap before in s)
PLAN = [('M', 0, 1.6), ('F', 0, 0.35), ('M', 1, 0.3), ('M', 2, 0.6), ('M', 3, 0.4), ('M', 4, 0.4), ('F', 1, 0.8),
        ('F', 2, 0.9), ('F', 3, 0.6)]
ff = imageio_ffmpeg.get_ffmpeg_exe(); parts = []; t = 0; flt = []
for k, (sp, i, gap) in enumerate(PLAN):
    a, b = (mc if sp == 'M' else fc)[i:i + 2]
    flt.append(f"[{0 if sp == 'M' else 1}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={b - a - 0.05:.2f}:d=0.05,adelay={int(gap * 1000)}:all=1[s{k}]")
    t += gap; print(f"{sp} line {i + 1}: starts {t:.2f}s, length {b - a:.2f}s"); t += b - a
flt.append(''.join(f'[s{k}]' for k in range(len(PLAN))) + f'concat=n={len(PLAN)}:v=0:a=1[out]')
subprocess.run([ff, '-y', '-loglevel', 'error', '-i', M, '-i', F, '-filter_complex', ';'.join(flt), '-map', '[out]', '-ar', '24000', '-b:a', '160k', sys.argv[1]], check=True)
print(f'total {t:.2f}s ->', sys.argv[1])
