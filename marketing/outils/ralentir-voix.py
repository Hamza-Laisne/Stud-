"""Ajoute des pauses dans une voix déjà découpée, sans la réenregistrer. À lancer une seule fois après decouper-voix.py.
Usage : ralentir-voix.py <n> <morceau 0-4>:<mot>:<n-ième>:<secondes>...   (la pause se place juste avant le mot, dans le silence le plus proche)"""
import json, os, re, subprocess, sys
ici = os.path.dirname(os.path.abspath(__file__)); fj = os.path.join(ici, 'voix-mots.json'); T = json.load(open(fj)); C = T[sys.argv[1]]
par = {}
for a in sys.argv[2:]: m, mot, n, s = a.split(':'); par.setdefault(int(m), []).append((mot, int(n), float(s)))
for m, L in par.items():
    c = C[m]; f = os.path.join(ici, '../videos/audio', c['f']); run = lambda *x: subprocess.run(['ffmpeg', '-nostdin', *x], capture_output=True, text=True)
    log = run('-i', f, '-af', 'silencedetect=n=-33dB:d=0.08', '-f', 'null', '-').stderr
    sil = list(zip(map(float, re.findall(r'silence_start: ([\d.]+)', log)), map(float, re.findall(r'silence_end: ([\d.]+)', log)))); P = []
    for mot, n, s in L:
        t = [x[1] for x in c['mots'] if x[0] == mot][n - 1]; a, b = min(sil, key=lambda z: abs(z[1] - t)); ok = abs(b - t) < .3; print('' if ok else f'pas de silence avant {mot} {n} : pause ignorée', end=''); ok and P.append(((a + b) / 2, s, mot))
    P.sort(); b = [0] + [p[0] for p in P] + [c['d']]; k = len(b) - 1
    g = ';'.join(f"[0]atrim={b[i]:.3f}:{b[i+1]:.3f},asetpts=PTS-STARTPTS" + (',afade=t=in:d=0.02' if i else '') + (f",afade=t=out:st={b[i+1]-b[i]-.02:.3f}:d=0.02,apad=pad_dur={P[i][1]}" if i < k - 1 else '') + f'[s{i}]' for i in range(k)) + ';' + ''.join(f'[s{i}]' for i in range(k)) + f'concat=n={k}:v=0:a=1'
    r = run('-v', 'error', '-y', '-i', f, '-filter_complex', g, '-b:a', '192k', f + '.tmp.mp3'); assert r.returncode == 0, r.stderr; os.replace(f + '.tmp.mp3', f)
    c['mots'] = [[w, round(t + sum(s for p, s, _ in P if t > p - .05), 2)] for w, t in c['mots']]; c['d'] = round(c['d'] + sum(p[1] for p in P), 2); print(m, c['d'], [(round(p, 2), s, w) for p, s, w in P], c['mots'][-14:])
json.dump(T, open(fj, 'w'), ensure_ascii=False, separators=(',', ':'))
