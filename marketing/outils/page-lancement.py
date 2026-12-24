"""Assemble la page privée de lancement (images en JPEG + vidéos). python3 page-lancement.py <dossier de sortie>"""
import json, os, re, shutil, sys
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); O = sys.argv[1]; os.makedirs(O + '/m', exist_ok=True)
MANQUE = []; VUS = {}
def med(f):
    n = os.path.splitext(os.path.basename(f))[0]
    c = re.match(r'(video|court|serie|post)-(\d+)', n)  # noms courts : court-21.mp4, court-21-couverture.jpg, post-26-3.jpg
    if c: n = c[0] + ('-couverture' if n.endswith('couverture') else ''.join(re.findall(r'-\d+$', n[len(c[0]):])) if c[1] == 'post' else '')
    assert VUS.setdefault(n + f[-4:], f) == f, (n, f, VUS[n + f[-4:]])
    if not os.path.exists(f'{R}/{f}'): MANQUE.append(f); return f'm/{n}' + ('.mp4' if f.endswith('.mp4') else '.jpg')
    if f.endswith('.mp4'):  # LEGER : dossier de vidéos allégées (la page est limitée à 256 Mo)
        shutil.copy(next(p for p in (f"{os.environ.get('LEGER', '')}/{n}.mp4", f'{R}/{f}') if os.path.exists(p)), f'{O}/m/{n}.mp4')
        return f'm/{n}.mp4'
    Image.open(f'{R}/{f}').convert('RGB').save(f'{O}/m/{n}.jpg', quality=84 if n.endswith('couverture') else 90, subsampling=0, optimize=True); return f'm/{n}.jpg'
D = json.load(open(f'{R}/lancement/publications.json'))
fiche = lambda i: dict(id=i['id'], t=i['titre'], g=i['genre'], p=i['public'], x=i['texte'], f=[med(m) for m in i['medias']])
J = dict(f=[fiche(i) for i in D['toutes']], i=[dict(j=d['jour'], i=[[i['id'], i['heure']] for i in d['items']]) for d in D['plan']])
K = [dict(j=d['jour'], i=[[i['id'], i['heure']] for i in d['items']]) for d in json.load(open(f'{R}/lancement/tiktok.json'))]
IG = "Maths et physique-chimie à domicile\n6e → terminale · Paris et Île-de-France\n25 € de l’heure après crédit d’impôt immédiat\n📲 07 82 92 38 89"
TT = "Maths et physique-chimie, 6e → terminale 📍 Paris et Île-de-France"
LG = "Stud+, ce sont des cours particuliers de maths et de physique-chimie à domicile, de la 6e à la terminale, à Paris et dans toute l’Île-de-France.\n\nSéances de 2 h, compte rendu en ligne dans les 24 h après chaque séance, sans engagement ni acompte. 25 € de l’heure, après crédit d’impôt immédiat.\n\n📲 07 82 92 38 89 (appel ou WhatsApp)\n🌐 https://studplus.fr\n✉️ contact@studplus.fr"
assert len(IG) <= 150 and len(TT) <= 80, (len(IG), len(TT))
p = lambda *n: [med(f'profils/{x}.png') for x in n]
B = [dict(n='Photo de profil', f=p('photo-de-profil')), dict(n='Bio Instagram', t=IG), dict(n='Bio TikTok', t=TT), dict(n='Description Facebook et YouTube', t=LG), dict(n='Lien à mettre partout', t='https://studplus.fr'),
     dict(n='Bannières Facebook et YouTube', f=p('banniere-facebook', 'banniere-youtube')), dict(n='Stories à la une', f=p(*['a-la-une-' + x for x in ('tarif', 'suivi', 'defis', 'fiches', 'contact')])),
     dict(n='Story contact, avec le lien WhatsApp', t='https://wa.me/33782923889', f=[med('visuels/story-2-contact.png')])]
shutil.copy(f'{R}/lancement/page/fflate.js', O)
js = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
logo = open(f'{R}/../brand/logo-stud-plus-sur-jaune.svg').read()
open(O + '/index.html', 'w').write(open(f'{R}/lancement/page/modele.html').read().replace('__LOGO__', logo).replace('__DATA__', js(J)).replace('__TIKTOK__', js(K)).replace('__BIOS__', js(B)))
print(sum(os.path.getsize(f'{O}/m/{f}') for f in os.listdir(O + '/m')) // 1048576, 'Mo,', len(os.listdir(O + '/m')), 'fichiers ; manquants :', len(MANQUE))
