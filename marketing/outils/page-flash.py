"""Page privée des vidéos flash et « Où est l'erreur ? » : ordre de publication, vidéo, légende. python3 page-flash.py <dossier de sortie>"""
import base64, io, json, os, re, shutil, sys, itertools
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); O = sys.argv[1]; os.makedirs(O + '/m', exist_ok=True)
L = json.load(open(f'{R}/lancement/flash.json'))
TAG = {'6e': '#6eme', '5e': '#5eme', '4e': '#4eme', '3e': '#3eme', '2nde': '#seconde', '1re': '#premiere', 'Terminale': '#terminale'}
def legende(v):
    n = v['niv']; niv = 'niveau ' + (n if n != 'Terminale' else 'terminale'); m = 'maths' if v['mat'] == 'maths' else 'physique-chimie'
    fin = '#brevet' if n == '3e' else '#college' if n in ('6e', '5e', '4e') else '#bac' if n == 'Terminale' else '#lycee'
    tags = f"{'#maths' if v['mat'] == 'maths' else '#physiquechimie'} {TAG[n]} #quiz {fin}"
    if v['type'] == 'flash': return f"Contrôle surprise\u00a0! 3 questions de {m}, {niv} 👇\nDis ta note sur 3 en commentaire.\n\n{tags}"
    return f"Une ligne est fausse. Tu la trouves\u00a0? 👇\nA, B ou C : réponds en commentaire.\n\n{tags}"
# Ordre : les niveaux les plus demandés d'abord, maths et physique alternées, une « erreur » toutes les trois ou quatre vidéos
N = [('maths', '3e'), ('pc', '2nde'), ('maths', '4e'), ('maths', '2nde'), ('pc', '3e'), ('maths', '1re'), ('maths', '5e'), ('pc', '4e'), ('maths', 'Terminale'), ('pc', '1re'), ('maths', '6e'), ('pc', 'Terminale')]
F = [next(v for v in L if v['type'] == 'flash' and (v['mat'], v['niv']) == k and v['id'].endswith(f'-{r}')) for r in range(1, 6) for k in N]
Er = [v for v in L if v['type'] == 'erreur']; S = []; NE = len(Er)
for i, v in enumerate(F):
    S.append(v)
    if i * NE // len(F) != (i + 1) * NE // len(F):
        e = next((x for x in Er if x['niv'] != v['niv']), Er[0]); Er.remove(e); S.append(e)
S += Er; q4 = next(v for v in S if v['id'] == 'flash-maths-4e-1'); S.remove(q4); S.insert(1, q4); assert len(S) == len(L) == len({v['id'] for v in S})
H = {2: ['11 h 30', '18 h'], 5: ['10 h', '13 h', '16 h', '18 h', '20 h 30'], 8: ['9 h', '10 h 45', '12 h 30', '14 h 15', '16 h', '17 h 45', '19 h 30', '21 h']}
J = [('Dimanche 27 décembre', 2), ('Lundi 28 décembre', 5), ('Mardi 29 décembre', 5), ('Mercredi 30 décembre', 5), ('Jeudi 31 décembre', 8)] + [(f'{j} {n} janvier', 8) for j, n in zip(itertools.cycle(['Vendredi', 'Samedi', 'Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi']), ['1er', *range(2, 16)])]
D = []; it = iter(S); n = 0
for j, k in J:
    q = [v for v in itertools.islice(it, k)]
    if not q: break
    items = []
    for v, h in zip(q, H[k]):
        n += 1; nom = f"{n:02d}-{v['id']}"
        src = f"{R}/videos/{v['id']}"; shutil.copy(src + '.mp4', f'{O}/m/{n:02d}.mp4'); b = io.BytesIO()
        Image.open(src + '-couverture.png').convert('RGB').resize((324, 576)).save(b, 'JPEG', quality=80)  # vignette dans la page : un seul fichier par vidéo à publier
        t = ('Maths' if v['mat'] == 'maths' else 'Physique-chimie') + ', ' + v['niv'].replace('Terminale', 'terminale')
        items.append(dict(n=nom, f=f'm/{n:02d}.mp4', c='data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode(), h=h, t=('3 questions · ' if v['type'] == 'flash' else 'Où est l’erreur ? · ') + t, x=legende(v)))
    D.append(dict(j=j, i=items))
json.dump([dict(jour=d['j'], items=[dict(id=i['n'][3:], heure=i['h'], legende=i['x']) for i in d['i']]) for d in D], open(f'{R}/lancement/flash-calendrier.json', 'w'), ensure_ascii=False, indent=1)
js = json.dumps(D, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
open(O + '/index.html', 'w').write(open(f'{R}/lancement/page/modele-flash.html').read().replace('__LOGO__', open(f'{R}/../brand/logo-stud-plus-sur-jaune.svg').read()).replace('__DATA__', js))
print(n, 'vidéos', len(D), 'jours')
