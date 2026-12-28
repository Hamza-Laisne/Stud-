"""Télécharge les répliques d'un film ElevenLabs, règle le volume, calcule l'ouverture des bouches et les mots.
python3 -I outils/preparer-voix.py <nom> <journal.jsonl> session=clé[:vitesse] …"""
import array, json, math, os, re, subprocess, sys
nom, journal, cles = sys.argv[1], sys.argv[2], dict(a.split('=') for a in sys.argv[3:])
ici = os.path.dirname(os.path.abspath(__file__)); audio = os.path.join(ici, '../videos/audio'); brut = os.environ['BRUT']
with open(journal, 'rb') as f:
    f.seek(max(0, os.path.getsize(journal) - 4_000_000)); lignes = f.read().decode('utf8', 'ignore').split('\n')[1:]
liens, mots = {}, {}
def voir(o):
    if isinstance(o, str):
        if '"generation_links"' in o[:40]:
            try: d = json.loads(o)
            except ValueError: return
            for g in d['generation_links']: liens.update({s: g['fallback_download_url'] for s in cles if s in g['fallback_download_url']})
            for m in d.get('media', []): mots.update({s: [[w['text'], w['start'], w['end']] for w in m.get('words', [])] for s in cles if s in m['url']})
    elif isinstance(o, list): [voir(x) for x in o]
    elif isinstance(o, dict): [voir(x) for x in o.values()]
for l in lignes:
    if 'generation_links' in l:
        try: voir(json.loads(l))
        except ValueError: pass
M, E = {}, {}
for s, c in cles.items():
    n, _, k = c.partition(':'); src, dst = f'{brut}/{nom}-{n}.mp3', f'{audio}/voix-{nom}-{n}.mp3'
    subprocess.run(['curl', '-sfL', '--max-time', '40', '-o', src, liens[s]], check=True)
    i = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', src, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', src, '-af', (f'atempo={k},' if k else '') + f'volume={(-16.5 if n[0] == "n" else -17) - i:.1f}dB,alimiter=limit=0.89:level=0', '-ar', '44100', '-b:a', '160k', dst], check=True)
    a = array.array('h', subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', dst, '-f', 's16le', '-ac', '1', '-ar', '12000', '-'], capture_output=True, check=True).stdout)
    e = [math.sqrt(sum(x * x for x in a[q:q + 400]) / len(a[q:q + 400])) for q in range(0, len(a), 400)]; r = sorted(e)[int(len(e) * .93)]
    E[n] = [round(min(1, x / r), 2) for x in e]; M[n] = mots[s]
    fin = next(q for q in range(len(e) - 1, -1, -1) if E[n][q] > .1) / 30
    print(n, round(len(a) / 12000, 2), 's, parole jusqu’à', round(fin, 2), '·', ' '.join(w for w, *_ in M[n] if not re.match(r'^\[|.*\]$', w)))
json.dump(M, open(f'{ici}/{nom}-mots.json', 'w'), ensure_ascii=False); json.dump(E, open(f'{ici}/{nom}-levres.json', 'w'))
