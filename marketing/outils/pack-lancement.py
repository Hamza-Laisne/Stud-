"""Pack de lancement des réseaux : lancement/publications.json + lancement/PLAN.md.
python3 marketing/outils/pack-lancement.py
Légendes : celles de studio/*.md (posts 12 à 38), nettoyées, plus celles écrites ici. 5 hashtags au maximum (limite Instagram)."""
import re, json, glob, os, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PRIX = "Cours particuliers de maths et de physique-chimie à domicile, de la 6e à la terminale, à Paris et dans toute l’Île-de-France. 25 € de l’heure, après crédit d’impôt immédiat."
TEL = "📲 07 82 92 38 89 (appel ou WhatsApp)\n🌐 studplus.fr"
COURT = "Cours de maths et de physique-chimie à domicile, à Paris et dans toute l’Île-de-France.\n📲 07 82 92 38 89 · studplus.fr"
P = {}  # id -> dict

def pub(i, titre, texte, tags, public, medias=None, genre='post'):
    m = medias or sorted(glob.glob(f'{R}/visuels/{i}-*.png'), key=lambda f: int((re.search(r'-(\d+)\.png$', f) or [0, 0])[1]))
    m = [os.path.relpath(f, R) for f in m]
    assert m, i
    tags = tags.split()
    assert len(tags) <= 5, i
    P[i] = dict(id=i, titre=titre, genre=genre, public=public, texte=(texte.strip() + '\n\n' + ' '.join('#' + t for t in tags)).strip(), medias=m)

# --- Posts 12 à 38 : légendes existantes
REMPL = [
    ("Demain, c’est la rentrée. Voici ce que vous verrez", "Voici ce que vous voyez"),
    ("je vous envoie le lien d’un espace de démonstration", "je vous montre à quoi ressemble un espace de suivi"),
    (" On compte les bonnes réponses ce soir.", ""),
    ("🧩 Une énigme par semaine : abonnez-vous pour ne pas rater la prochaine.", "🧩 Abonnez-vous pour ne pas rater la prochaine énigme."),
    ("🧩 Une énigme par semaine : abonnez-vous et envoyez ce post à un lycéen.", "🧩 Abonnez-vous pour la prochaine énigme, et envoyez ce post à un lycéen."),
    ("🧩 Une énigme par semaine, en maths et en physique : abonnez-vous.", "🧩 D’autres énigmes arrivent, en maths et en physique : abonnez-vous."),
    ("Si la note se répète, ce n'est pas une question de niveau : c'est une question de méthode. ", "Si la note se répète, c’est souvent une question de méthode. "),
    (", sans faire passer d’interrogatoire au dîner", ", sans avoir à poser la question au dîner"),
]
PARENTS = {17, 18, 19, 20, 25, 28, 36}
for f in ['janvier-fevrier', 'printemps', 'brevet-blanc']:
    t = open(f'{R}/studio/legendes-{f}.md').read()
    for b in re.split(r'\n(?=## Post \d+)', t)[1:]:
        n = int(re.match(r'## Post (\d+)', b)[1])
        titre = re.sub(r'^## Post \d+( \+ story 3)? · ((lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) \d+ \S+ · )?', '', b.split('\n')[0])
        x = '\n'.join(l[1:].strip() for l in b.split('\n') if l.startswith('>'))
        tags = re.findall(r'#(\w+)', b.split('## Sources')[0].split('\n', 1)[1])
        x = re.sub(r'\n*(#\w+\s*)+$', '', x)
        for a, c in REMPL: x = x.replace(a, c)
        x = x.replace("'", '’')
        lieu = 'iledefrance'
        g = [h for h in tags if h not in ('rentree', 'paris', lieu, 'soutienscolaireparis') and not re.search('hautsdeseine|valdemarne|essonne|yvelines|valdoise|seine', h)]
        pub(f'post-{n}', titre, x + ('' if 'studplus.fr' in x else '\n🌐 studplus.fr'), ' '.join(g[:4] + [lieu]), 'parents' if n in PARENTS else 'élèves')

pub('post-1', 'Présentation', f"Les maths et la physique, enfin sous contrôle. 👋\n\nJe suis Hamza, prof particulier. Je viens chez vous, je travaille avec votre enfant sur ce qui bloque vraiment, et après chaque séance vous recevez un compte rendu en ligne : ce qui est acquis, ce qui reste à revoir, les devoirs.\n\n✅ De la 6e à la terminale\n✅ Séances de 2 h à domicile\n✅ Sans engagement, sans acompte\n\n25 € de l’heure, après crédit d’impôt immédiat. À Paris et dans toute l’Île-de-France.\n\n{TEL}", 'coursparticuliers soutienscolaire maths physiquechimie iledefrance', 'parents')
pub('post-2', 'Le suivi en ligne', f"« Alors, ce cours ? — Bien. » Et si vous en saviez un peu plus ? 👇\n\nDans les 24 h après chaque séance, l’espace en ligne de votre enfant est mis à jour :\n📝 ce qu’on a vu, ce qui est réussi, ce qui reste à retravailler\n📚 les devoirs, avec la date\n📈 les compétences et les notes\n\n(L’espace montré ici est un exemple, avec un élève fictif.)\n\n{PRIX}\n{TEL}", 'parents suiviscolaire coursparticuliers soutienscolaire iledefrance', 'parents')
pub('post-3', 'Le crédit d’impôt immédiat', f"Le crédit d’impôt pour les cours à domicile, vous l’attendez un an ? Plus maintenant. 👇\n\nIl est déduit tout de suite, sur chaque facture : vous ne réglez que votre part.\n\n👤 Un enfant : 25 € de l’heure, après crédit d’impôt immédiat\n👥 Fratrie : 35 € de l’heure pour deux enfants, après crédit d’impôt immédiat\n🧾 Une facture en fin de mois, pour les séances faites. Pas d’acompte.\n\nUne question sur le fonctionnement ? Écrivez-moi, je vous explique tout.\n{TEL}", 'creditdimpot coursadomicile coursparticuliers parents iledefrance', 'parents')
pub('post-5', 'Le parrainage', f"Vous connaissez une famille qui cherche un prof de maths ou de physique-chimie ? 🎁\n\nPour elle : la 1re heure offerte.\nPour vous : une séance de 2 h offerte, quand elle a fait sa 4e séance.\n\nIl suffit qu’elle me contacte de votre part. Conditions sur demande.\n\n👉 Identifiez un parent à qui ça pourrait servir.\n{TEL}", 'parrainage parents coursparticuliers soutienscolaire iledefrance', 'parents')
pub('post-6', '3 erreurs en physique-chimie', f"3 erreurs classiques en physique-chimie au lycée. Tu fais laquelle ? 👇\n\n1️⃣ Oublier de convertir les unités\n2️⃣ Confondre masse et poids\n3️⃣ Recopier tous les chiffres de la calculatrice\n\nDis-moi ton numéro en commentaire, et enregistre la fiche pour le prochain contrôle 📌\n\n{COURT}", 'physiquechimie lycee methode seconde iledefrance', 'élèves')
pub('post-7', 'Plan de révision des vacances', f"Les vacances, ce n’est pas pour tout réviser. C’est pour réviser juste ce qu’il faut. 👇\n\n1️⃣ Le premier jour : une heure pour faire le tri\n2️⃣ Trois matinées : un chapitre par matinée\n3️⃣ Le dernier week-end : un sujet complet, en temps limité\n\nLe reste du temps, on se repose. Enregistre ce plan, il sert à chaque vacances 📌\n\n{COURT}", 'revisions vacances methode college lycee', 'élèves')
pub('post-8', 'Fiche : la tangente en 3 lignes', f"L’équation de la tangente, en 3 lignes. 📌\n\n1️⃣ f(a)\n2️⃣ f′(a)\n3️⃣ On remplace dans y = f′(a)(x − a) + f(a)\n\nEt le réflexe pour vérifier : le point de contact doit être sur la tangente. Envoie la fiche à quelqu’un de ta classe.\n\n{COURT}", 'maths premiere terminale fichederevision derivees', 'élèves')
pub('post-9', 'Sprint avant une épreuve', f"Bac blanc, brevet blanc, devoir commun : l’épreuve approche ? ⏱️\n\n3 séances de 2 h à domicile, dans les 3 semaines qui précèdent :\n🎯 les chapitres de l’épreuve, en maths ou en physique-chimie\n📝 un sujet complet, chronométré\n💻 la correction dans l’espace de suivi\n\n25 € de l’heure, après crédit d’impôt immédiat. Facturé en fin de mois, sans acompte.\n\nÉcrivez-moi avec la date de l’épreuve.\n{TEL}", 'bacblanc brevetblanc revisions coursparticuliers iledefrance', 'parents')
pub('post-10', 'Parcoursup : les dates', f"Parcoursup 2027 : 3 dates à noter. 📌\n\n📅 18 janvier : ouverture des vœux\n📅 11 mars : dernier jour pour les formuler\n📅 1er avril : dernier jour pour les confirmer\n\nPour les formations scientifiques, les notes de spécialité du 2e trimestre comptent dans le dossier. C’est maintenant qu’elles se jouent.\n\n{PRIX}\n{TEL}", 'parcoursup terminale bac2027 orientation iledefrance', 'parents')
pub('post-11', 'L’épreuve anticipée de maths', f"En première ? L’épreuve anticipée de mathématiques, c’est le lundi 21 juin 2027, de 8 h à 10 h. 📌\n\nElle concerne tous les élèves de première, voies générale et technologique, avec ou sans la spécialité maths.\n\nAu programme : automatismes, calcul, QCM, problèmes. Ça se prépare un peu chaque semaine, pas la veille.\n\n{PRIX}\n{TEL}", 'bac2027 premiere maths epreuveanticipee iledefrance', 'élèves')

# --- Vidéos
OUV = ["Tu fais combien sur 4 ? Écris ton score 👇", "4 questions, 5 secondes chacune. Ton score en commentaire 👇", "Sans calculatrice, sans tricher. Tu as combien de bonnes réponses ? 👇",
       "La dernière est la plus dure. Tu vas jusqu’au bout ? 👇", "Fais le test, puis envoie-le à quelqu’un de ta classe 👇", "Laquelle t’a piégé ? Dis-le en commentaire 👇"]
NIV = {'6e': ('6e', '6eme'), '5e': ('5e', '5eme'), '4e': ('4e', '4eme'), '3e': ('3e', '3eme'), '2nde': ('seconde', 'seconde'), '1re': ('première', 'premiere'), 'tle': ('terminale', 'terminale')}
videos = [re.match(r'video-(\d+)-(defis|pc)-(\w+?)(?:-(\d))?\.html', os.path.basename(f)) for f in sorted(glob.glob(f'{R}/videos/src/video-*.html'))]
def v_medias(n): return [f'{R}/videos/{n}.mp4', f'{R}/videos/{n}-couverture.png']
for m in videos:
    n, mat, c, s = int(m[1]), m[2], m[3], m[4]
    nom = os.path.splitext(m[0])[0]; nv, h = NIV[c]
    quoi = 'physique-chimie' if mat == 'pc' else 'maths'
    pub(f'video-{n:02d}', f"Quiz {quoi} · {nv}{f' (n° {s})' if s else ''}",
        f"4 défis de {quoi}, niveau {nv}. {OUV[(n - 1) % 6]}\n\nEnregistre la vidéo et refais-la dans une semaine : l’objectif, c’est 4 sur 4.\n\n{COURT}",
        ('physiquechimie' if mat == 'pc' else 'maths') + f' {h} quiz ' + ('college revisions' if c in '6e5e4e3e' else 'lycee revisions'), 'élèves', v_medias(nom), 'video')
VF = {1: ("(a + b)² = a² + b²", 'maths identitesremarquables'), 2: ("+ 20 % puis − 20 % : on retombe sur le même prix", 'maths pourcentages'), 3: ("Sur la Lune, ta masse est 6 fois plus petite", 'physiquechimie sciences'),
      4: ("1 m² = 100 cm²", 'maths college'), 5: ("0,999… = 1", 'maths lycee'), 6: ("Dans le vide, une boule de bowling tombe plus vite qu’une plume", 'physiquechimie sciences'), 7: ("1 est un nombre premier", 'maths college'),
      8: ("−3² = 9", 'maths calculmental'), 9: ("√16 = 4 ou −4", 'maths seconde'), 10: ("L’eau bout toujours à 100 °C", 'chimie sciences'), 11: ("3,12 est plus grand que 3,9", 'maths 6eme'), 12: ("60 km/h à l’aller, 40 km/h au retour : 50 de moyenne", 'physiquechimie maths')}
courts = {int(re.search(r'court-(\d+)', f)[1]): os.path.splitext(os.path.basename(f))[0] for f in glob.glob(f'{R}/videos/src/court-*.html')}
for n, (ph, tg) in VF.items():
    fin = ["Ta réponse en commentaire AVANT la fin de la vidéo 👇", "Réponds avant le verdict 👇", "À revoir la veille du contrôle 📌"][n % 3]
    pub(f'court-{n:02d}', f'Vrai ou faux : {ph}', f"{ph}. Vrai ou faux ?\n{fin}\n\n{COURT}", tg + ' vraioufaux revisions', 'élèves', v_medias(courts[n]), 'video')
pub('court-13', 'Parents : 25 € de l’heure', f"Un prof de maths chez vous, 25 € de l’heure ? Oui, après crédit d’impôt immédiat. 👇\n\nPas d’avance, pas d’acompte, pas d’engagement : une facture en fin de mois, pour les séances faites.\n\nMaths et physique-chimie, de la 6e à la terminale, à Paris et dans toute l’Île-de-France.\n{TEL}", 'coursparticuliers creditdimpot parents soutienscolaire iledefrance', 'parents', v_medias(courts[13]), 'video')
pub('court-14', 'Parents : « Alors, ce cours ? »', f"« Alors, ce cours ? — Bien. » Vous aussi, vous n’en saurez pas plus ? 😅\n\nAvec Stud+, vous recevez un compte rendu dans les 24 h après chaque séance.\n\n{PRIX}\n{TEL}", 'parents suiviscolaire coursparticuliers college iledefrance', 'parents', v_medias(courts[14]), 'video')
pub('court-15', 'Parents : la mauvaise note', f"Votre enfant rentre avec un 7/20. La première phrase compte. 👇\n\nEnvoyez cette vidéo à un parent qui en a besoin cette semaine.\n\n{PRIX}\n{TEL}", 'parents parentalite college lycee iledefrance', 'parents', v_medias(courts[15]), 'video')
pub('court-16', 'Parents : le premier cours', f"Le premier cours, comment ça se passe ? 👇\n\nOn parle de votre enfant, je viens chez vous 2 h, et vous recevez le compte rendu ensuite. Sans engagement.\n\n{PRIX}\n{TEL}", 'parents coursparticuliers coursadomicile soutienscolaire iledefrance', 'parents', v_medias(courts[16]), 'video')

# --- Deuxième série de vidéos courtes (contenu : outils/courtes-serie2.js)
S2 = json.load(open(f'{R}/lancement/courtes.json'))
def tags_s2(x):
    m = {'Maths': 'maths', 'Physique': 'physiquechimie', 'Chimie': 'physiquechimie', 'Méthode': 'methode'}[x['mat']]
    n = x['niv']; niv = 'college' if n.startswith(('6e', '5e', 'Collège', '4e à 3e', '3e')) else 'lycee'
    return f"{m} {niv} {dict(vf='vraioufaux', duel='defi', astuce='astuce')[x['type']]} revisions"
# Peu de légendes appellent à répondre : le reste s'arrête à la question.
VFIN = ['Réponds avant le verdict 👇', '', '', 'Tu en es sûr à combien de % ? 👇', '', '', 'À revoir la veille du contrôle 📌', '', '', '']
DFIN = ['', 'Choisis avant la fin du chrono ⏱️', '', '', '', 'Ta réponse, sans calculatrice 👇', '', '']
for k, x in enumerate(S2):
    n = 'court-' + x['nom'].split('-')[0]; med = v_medias('court-' + x['nom']); t = x['texte'].rstrip('.')
    if x['type'] == 'vf': pub(n, f'Vrai ou faux : {t}', f"{t}. Vrai ou faux ?" + (f"\n{VFIN[k % 10]}" if VFIN[k % 10] else '') + f"\n\n{COURT}", tags_s2(x), 'élèves', med, 'video')
    elif x['type'] == 'duel': pub(n, f"{x['a']} ou {x['b'][0].lower() + x['b'][1:] if x['b'].startswith('Environ') else x['b']} ?", f"{t}\nA. {x['a']}\nB. {x['b']}\n\n" + (f"{DFIN[k % 8]}\n\n" if DFIN[k % 8] else '') + COURT, tags_s2(x), 'élèves', med, 'video')
    elif x['type'] == 'astuce': pub(n, f'Astuce : {t}', f"{t}. 📌\nÀ garder pour le prochain contrôle.\n\n{COURT}", tags_s2(x), 'élèves', med, 'video')
    else:
        px = PRIX if x['prix'] == 25 else 'Cours de maths et de physique-chimie à domicile, de la 6e à la terminale, à Paris et dans toute l’Île-de-France. 35 € de l’heure pour deux enfants, après crédit d’impôt immédiat.'
        pub(n, 'Parents : ' + t, f"{x['texte']}\n\n{px}\n{TEL}", 'parents coursparticuliers soutienscolaire college iledefrance', 'parents', med, 'video')

# --- Séries de 4 questions (contenu : outils/generer-videos-courtes.js). Elles remplacent les vidéos à une question, gardées en réserve.
SER = json.load(open(f'{R}/lancement/series.json')); num = {}
for x in SER:
    n = '-'.join(x['nom'].split('-')[:2]); pc = x['mat'] != 'Maths'; m = 'physique-chimie' if pc else 'maths'
    quoi = dict(vf='4 vrai ou faux', duel='4 duels A ou B', mix='4 questions')[x['type']]; num[quoi, m] = num.get((quoi, m), 0) + 1
    pub(n, f"{quoi} · {m} (n° {num[quoi, m]})", f"{quoi} de {m}, niveau {x['classe']}. Tu fais 4 sur 4 ? Dis-nous ton score en commentaire.\n\n" + '\n'.join(f'{k + 1}. {q}' for k, q in enumerate(x['q'])) + f"\n\n{COURT}",
        f"{'physiquechimie' if pc else 'maths'} {'lycee' if x['niv'] == 'lycée' else 'college'} {dict(vf='vraioufaux', duel='defi', mix='quiz')[x['type']]} revisions", 'élèves', v_medias(x['nom']), 'video')
RESERVE = [f'court-{n:02d}' for n in range(1, 13)] + ['court-' + x['nom'].split('-')[0] for x in S2 if x['type'] in ('vf', 'duel')]
assert len(RESERVE) == 130
for x in RESERVE: del P[x]
NV = sum(x['genre'] == 'video' for x in P.values())

pub('story-3', 'Story du stage d’hiver', "À publier en story, avec le sticker « Lien » vers https://wa.me/33782923889 sous le numéro.\n\nTexte du lien : Réserver une semaine", '', 'parents')

# --- Ordre de publication (jour 1 : la grille, puis 3 par jour)
J1 = 'post-1 post-19 post-18 serie-01 post-21 video-04 post-25 court-13 post-30'.split()
posts = 'post-29 post-3 post-31 post-17 post-32 post-28 post-33 post-36 post-35 post-2 post-34 post-12 post-24 post-5 post-27 post-37 post-15 post-22 post-6 post-26 post-13 post-23 post-7 post-14 post-38 post-16 post-8'.split()
def mele(*ls):  # répartit chaque liste régulièrement
    return [x for _, x in sorted(((k + .5) / len(l) + i * 1e-4, x) for i, l in enumerate(ls) if l for k, x in enumerate(l))]
SV = {t: ['-'.join(x['nom'].split('-')[:2]) for x in SER if x['type'] == t] for t in ('vf', 'duel', 'mix')}
def alterne(l): return mele([x for x in l if P[x]['titre'].find('maths') > 0], [x for x in l if P[x]['titre'].find('maths') < 0])
SV = {t: alterne(l) for t, l in SV.items()}
FIXES = [f"court-{x['nom'].split('-')[0]}" for x in S2 if x['type'] in ('astuce', 'parents')]
SEULES = mele([x for x in FIXES if P[x]['public'] == 'élèves'], ['court-14', 'court-15', 'court-16'] + [x for x in FIXES if P[x]['public'] == 'parents'])
# Instagram et Facebook : 84 vidéos (3 le jour 1, 81 ensuite), pas toutes. TikTok et YouTube les ont toutes.
IGQ = [f'video-{n:02d}' for n in (9, 6, 27, 5, 33, 7, 29, 10, 34, 1, 28, 12, 31, 8, 39, 45, 41, 40, 46, 26)]
IGS = [x for x in SV['vf'] + SV['duel'] if x != 'serie-01'] + SV['mix'][:81 - len(IGQ) - len(SEULES) - 30]
IGV = mele(IGS, IGQ, SEULES)
assert len(IGV) == 81
HORS = {'post-9': 'Du 4 au 29 janvier', 'post-20': 'Du 4 janvier au 5 février', 'story-3': 'Même jour que le post du stage', 'post-10': 'Du 18 janvier au 11 mars', 'post-11': 'De janvier à juin'}
JOURS = [('Jour 1', J1)]
k, iv, ip = 0, list(IGV), list(posts)
while iv or ip:  # un post par jour, et une ou deux vidéos
    n = -(-len(iv) // max(len(ip), 1)) if ip else 3
    j = [iv.pop(0) for _ in range(min(n, len(iv)))]
    if ip: j.append(ip.pop(0))
    JOURS.append((f'Jour {k + 2}', j)); k += 1
tous = [x for _, j in JOURS for x in j] + list(HORS)
assert len(tous) == len(set(tous)) and not [x for x in P if x not in tous and P[x]['genre'] != 'video'] and len([x for x in tous if P[x]['genre'] == 'video']) == 84
HEURES = {9: ['10 h', '10 h 10', '10 h 20', '13 h', '13 h 10', '13 h 20', '18 h', '18 h 10', '18 h 20'], 4: ['8 h', '12 h 30', '17 h 30', '19 h 30'], 3: ['12 h 30', '17 h 30', '19 h 30'], 2: ['17 h 30', '19 h 30'], 1: ['19 h 30']}
INTERDITS = r'100 €|50 €|que la moitié|acompte de|avis client|mention bien|La Courneuve|-50|2 matières'
sortie = []
for nom, j in JOURS:
    sortie.append(dict(jour=nom, items=[dict(P[x], heure=HEURES[len(j)][k]) for k, x in enumerate(j)]))
sortie.append(dict(jour='À date', items=[dict(P[x], heure=h) for x, h in HORS.items()]))
for x in P.values():
    assert not re.search(INTERDITS, x['texte']), (x['id'], re.search(INTERDITS, x['texte']))
    if '€' in x['texte'] and not x['id'].startswith('serie'): assert 'après crédit d’impôt immédiat' in x['texte'], x['id']
    assert len(x['texte']) <= 2200
json.dump(dict(plan=sortie, toutes=list(P.values())), open(f'{R}/lancement/publications.json', 'w'), ensure_ascii=False, indent=1)
# --- TikTok, mode intensif : toutes les vidéos et les posts en mode photo, 10 par jour
H8 = ['7 h 15', '8 h 30', '10 h', '12 h 15', '13 h 30', '16 h', '17 h 15', '18 h 30', '20 h', '21 h 30']
QZ = [f'video-{n:02d}' for n in (4, 9, 5, 6, 3, 10, 7, 1, 8, 2, 11, 13, 14, 22, 12, 16, 18, 20, 15, 19, 21, 17, 23, 24,
                                   27, 33, 29, 28, 34, 30, 26, 32, 31, 35, 25, 36, 39, 45, 41, 40, 46, 42, 38, 44, 43, 47, 37, 48)]
photos = [x for _, j in JOURS for x in j if x.startswith('post-')]
# Les séries mélangées reprennent des questions déjà vues : elles passent dans la seconde moitié.
SIMPLES = mele(['serie-01'] + [x for x in SV['vf'] if x != 'serie-01'], SV['duel']); QZ = QZ[:]
flux = mele(SIMPLES + SV['mix'], QZ, ['court-13'] + SEULES, photos)
tk = [list(zip(flux[k:k + 10], H8)) for k in range(0, len(flux), 10)]
vus = [x for j in tk for x, _ in j]
assert sorted(vus) == sorted(x for x in P if x not in HORS), set(P) - set(HORS) ^ set(vus)
json.dump([dict(jour=f'Jour {k + 1}', items=[dict(id=x, heure=h) for x, h in j]) for k, j in enumerate(tk)], open(f'{R}/lancement/tiktok.json', 'w'), ensure_ascii=False, indent=1)
t = ['# TikTok, mode intensif', '', '> 10 publications par jour : toutes les vidéos, et les posts en mode photo. Les espacer dans la journée. Généré par `outils/pack-lancement.py`.', '']
for k, j in enumerate(tk):
    t += [f'## Jour {k + 1}', ''] + [f"- **{h}** · {P[x]['titre']} (`{x}`)" for x, h in j] + ['']
open(f'{R}/lancement/PLAN-TIKTOK.md', 'w').write('\n'.join(t))
print('TikTok :', len(vus), 'publications en', len(tk), 'jours')
manque = [m for x in P.values() for m in x['medias'] if not os.path.exists(f'{R}/{m}')]
l = ['# Plan de lancement : Instagram et Facebook', '', '> Fichier généré par `outils/pack-lancement.py`. Les légendes complètes sont dans `publications.json`.', '']
for d in sortie:
    l += [f"## {d['jour']}", '', '| Heure | Publication | Pour | Fichiers |', '|---|---|---|---|'] + [f"| {i['heure']} | {i['titre']} | {i['public']} | `{i['id']}` · {'vidéo' if i['genre'] == 'video' else str(len(i['medias'])) + ' image' + 's' * (len(i['medias']) > 1)} |" for i in d['items']] + ['']
open(f'{R}/lancement/PLAN.md', 'w').write('\n'.join(l))
print(len(P), 'publications dont', NV, 'vidéos,', len(JOURS), 'jours ; fichiers manquants :', len(manque), '; plus longue légende :', max(len(x['texte']) for x in P.values()))
if '-v' in sys.argv:
    for x in P.values(): print('\n###', x['id'], '|', x['titre'], '\n' + x['texte'])
