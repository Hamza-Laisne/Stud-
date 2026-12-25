"""Découpe les voix des astuces (une seule prise) en 5 morceaux : exemple, cas difficile, « À toi ! », réponse, fin.
Usage : decouper-voix.py <réponse ElevenLabs .json> <dossier des mp3> nom=identifiant... (nom=identifiant:entier : garde la voix d'un seul tenant)
Écrit videos/audio/voix-<n>-<morceau>.mp3 et outils/voix-mots.json (minutage des mots, repris par courtes-demo2.js)."""
import json, os, re, subprocess, sys
ici = os.path.dirname(os.path.abspath(__file__)); aud = os.path.join(ici, '../videos/audio'); fj = os.path.join(ici, 'voix-mots.json')
rep = json.load(open(sys.argv[1])); dos = sys.argv[2]
tout = json.load(open(fj)) if os.path.exists(fj) else {}
# Début du cas difficile quand ce n'est pas « Et si… »
CAS = {73: ('et', "s'ils"), 74: ('attention', 'avec'), 76: ('et', 'avec'), 77: ('attention', 'avec'), 79: ("l'erreur", 'à'), 80: ('et', 'sur'), 82: ("l'erreur", 'à')}
norm = lambda t: re.sub(r"[^\w'-]", '', t.lower().replace('’', "'"))
for a in sys.argv[3:]:
    nom, gid = a.split('='); entier = gid.endswith(':entier'); gid = gid.split(':')[0]; m = next(x for x in rep['media'] if x['generation_id'] == gid)
    url = next(x['fallback_download_url'] for x in rep['generation_links'] if x['generation_id'] == gid)
    src = os.path.join(dos, nom + '.mp3')
    if not os.path.exists(src): subprocess.run(['curl', '-sSf', '-o', src, url], check=True)
    W = [[norm(w['text']), w['start'], w['end']] for w in m['words'] if norm(w['text'])]
    if entier:
        f = f'voix-{nom}.mp3'; subprocess.run(['cp', src, os.path.join(aud, f)], check=True)
        d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout)
        tout[nom] = [{'f': f, 'd': round(d, 2), 'mots': [[w[0], round(w[1], 2)] for w in W]}]; print(nom, round(d, 1), 'entier'); continue
    log = subprocess.run(['ffmpeg', '-nostdin', '-i', src, '-af', 'silencedetect=n=-33dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
    sil = [(float(x), float(y)) for x, y in zip(re.findall(r'silence_start: ([\d.]+)', log), re.findall(r'silence_end: ([\d.]+)', log))]
    def debut(*s, apres=0): return next(i for i in range(apres, len(W)) if [w[0] for w in W[i:i + len(s)]] == list(s))
    def premier(l, ap): return min(debut(*s, apres=ap) for s in l if any([w[0] for w in W[i:i + len(s)]] == list(s) for i in range(ap, len(W))))
    i1 = premier([('et', 'si'), ('et', 'avec'), ('et', "s'il"), ('et', 'comment'), ('et', 'dans')] if int(nom[:2]) < 71 else [('et', 'si')] if int(nom[:2]) not in CAS else [CAS[int(nom[:2])]], 0); i2 = debut('à', 'toi', apres=i1)
    i3 = premier([('le', 'résultat'), ('la', 'réponse')], i2); i4 = debut('et', 'voilà', apres=i3); idx = [0, i1, i2, i3, i4, len(W)]
    cuts = [(0, 0)]
    for i in idx[1:5]:
        x = min(sil, key=lambda s: abs(s[1] - W[i][1])); assert abs(x[1] - W[i][1]) < .6, (nom, W[i], x); cuts.append(x)
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout)
    C = []
    for k, n in enumerate(['exemple', 'cas', 'a-toi', 'reponse', 'fin']):
        d0 = max(0, cuts[k][1] - .04); d1 = cuts[k + 1][0] + .08 if k < 4 else dur; L = d1 - d0; f = f'voix-{nom}-{n}.mp3'
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-ss', f'{d0:.3f}', '-t', f'{L:.3f}', '-i', src, '-af', f'afade=t=in:d=0.01,afade=t=out:st={L - .05:.3f}:d=0.05', '-b:a', '192k', os.path.join(aud, f)], check=True)
        C.append({'f': f, 'd': round(L, 2), 'mots': [[w[0], round(max(0, w[1] - d0), 2)] for w in W[idx[k]:idx[k + 1]]]})
    tout[nom] = C; print(nom, round(dur, 1), [c['d'] for c in C])
json.dump(tout, open(fj, 'w'), ensure_ascii=False, separators=(',', ':'))
