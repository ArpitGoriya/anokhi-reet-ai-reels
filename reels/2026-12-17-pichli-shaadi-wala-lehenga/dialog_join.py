"""Join two voice takes into one dialogue track. Usage: dialog_join.py out.mp3  (edit PLAN below)."""
import sys, subprocess, imageio_ffmpeg
M, F = 'output/male-pichli-shaadi-pati-take1.mp3', 'output/female-pichli-shaadi-patni-take1.mp3'
mc = [0, 2.80, 9.30, 10.80, 15.00, 16.80, 18.50, 20.10, 24.75]   # Pati line cuts (8 lines)
fc = [0, 3.00, 7.42, 12.55, 17.75]                              # Patni line cuts (4 lines)
# (speaker, line index, gap before in s)
PLAN = [('M', 0, 0.15), ('M', 1, 0.25), ('F', 0, 0.3), ('M', 2, 0.2), ('M', 3, 0.35), ('M', 4, 1.4), ('F', 1, 0.3),
        ('M', 5, 0.25), ('M', 6, 0.35), ('F', 2, 0.25), ('M', 7, 0.3), ('F', 3, 0.5)]
ff = imageio_ffmpeg.get_ffmpeg_exe(); parts = []; t = 0; flt = []
for k, (sp, i, gap) in enumerate(PLAN):
    a, b = (mc if sp == 'M' else fc)[i:i + 2]
    flt.append(f"[{0 if sp == 'M' else 1}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={b - a - 0.05:.2f}:d=0.05,adelay={int(gap * 1000)}:all=1[s{k}]")
    t += gap; print(f"{sp} line {i + 1}: starts {t:.2f}s, length {b - a:.2f}s"); t += b - a
flt.append(''.join(f'[s{k}]' for k in range(len(PLAN))) + f'concat=n={len(PLAN)}:v=0:a=1[out]')
subprocess.run([ff, '-y', '-loglevel', 'error', '-i', M, '-i', F, '-filter_complex', ';'.join(flt), '-map', '[out]', '-ar', '24000', '-b:a', '160k', sys.argv[1]], check=True)
print(f'total {t:.2f}s ->', sys.argv[1])
