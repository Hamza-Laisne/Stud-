"""Retire un blanc dans une réplique : son, bouche et mots restent calés.
python3 -I outils/couper-blanc.py <nom> <réplique> <image début> <image fin> (30 images par seconde)"""
import json, os, subprocess, sys
nom, rep, a, b = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); ici = os.path.dirname(os.path.abspath(__file__))
f = f'{ici}/../videos/audio/voix-{nom}-{rep}.mp3'; tmp = f + '.tmp.mp3'; A, B = a / 30, b / 30
subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f, '-filter_complex', f'[0]atrim=0:{A},afade=t=out:st={A - .02}:d=0.02[x];[0]atrim={B},asetpts=PTS-STARTPTS,afade=t=in:d=0.02[y];[x][y]concat=n=2:v=0:a=1', '-b:a', '160k', tmp], check=True); os.replace(tmp, f)
for g in ('levres', 'mots'):
    p = f'{ici}/{nom}-{g}.json'; d = json.load(open(p))
    if g == 'levres': d[rep] = d[rep][:a] + d[rep][b:]
    else: d[rep] = [[w, *(round(t if t <= A else max(A, t - (B - A)), 3) for t in q)] for w, *q in d[rep]]
    json.dump(d, open(p, 'w'), ensure_ascii=False)
