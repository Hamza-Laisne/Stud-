"""Génère manuels/maths/6e/17-vision-dans-l-espace.md (figures de cubes calculées)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import cubes as C

def patron(cells, w=18):
    xs = [a for a, b in cells]; ys = [b for a, b in cells]
    W = (max(xs) + 1) * w + 4; H = (max(ys) + 1) * w + 4
    r = ''.join(f'<rect x="{a * w + 2}" y="{b * w + 2}" width="{w}" height="{w}" fill="#FFF3D1"/>' for a, b in cells)
    return f'<svg viewBox="0 0 {W} {H}" width="{W}" height="{H}"><g stroke="#0A0F1F" stroke-width="1.5">{r}</g></svg>'

def vues(A):
    return C.figure([(C.vue(A, s), f'vue de {s}' if s != 'dessus' else 'vue de dessus') for s in ('face', 'dessus', 'gauche', 'droite')])

EX = C.perspective
A1 = [(0,0,0),(1,0,0),(2,0,0),(0,1,0),(0,0,1)]
A2 = [(0,0,0),(1,0,0),(1,1,0),(1,0,1),(1,1,1),(1,1,2)]
A3 = [(0,0,0),(1,0,0),(2,0,0),(2,1,0),(2,0,1),(0,0,1)]
A4 = [(0,0,0),(0,1,0),(1,1,0),(0,0,1),(0,1,1),(0,1,2)]
A5 = [(x,y,0) for x in range(3) for y in range(2)] + [(0,0,1),(1,0,1),(0,1,1)]
A6 = [(0,0,0),(1,0,0),(2,0,0),(1,0,1)]
A7 = [(0,0,0),(1,0,0),(1,1,0),(2,1,0)]
A8 = [(0,0,0),(0,1,0),(0,0,1),(1,0,0),(1,0,1),(1,0,2)]

nets = {
 'A': [(1,0),(0,1),(1,1),(2,1),(3,1),(1,2)],   # croix : oui
 'B': [(0,0),(1,0),(2,0),(3,0),(1,1),(2,1)],   # non
 'C': [(0,0),(0,1),(1,1),(2,1),(2,2),(3,2)],   # escalier : oui
 'D': [(0,0),(1,0),(2,0),(0,1),(1,1),(2,1)],   # 2x3 : non
 'E': [(0,0),(1,0),(1,1),(2,1),(3,1),(3,2)],   # oui (1-3-... ) check below
 'F': [(0,1),(1,1),(2,1),(3,1),(4,1),(2,0)],   # 5 en ligne : non
}

md = f'''---
titre: Vision dans l’espace
niveau: 6e
matiere: maths
numero: 17
objectifs: Connaître le cube et le pavé droit | Lire une perspective cavalière | Dessiner les vues d’un assemblage de cubes | Reconnaître un patron
---

## Le cours

### 1. Le cube et le pavé droit

::: def
- Un **pavé droit** est un solide qui a $6$ **faces** rectangulaires, $12$ **arêtes** et $8$ **sommets**. C’est la forme d’une boîte à chaussures.
- Un **cube** est un pavé droit dont les $6$ faces sont des **carrés** identiques : ses $12$ arêtes ont la même longueur.
:::

### 2. La perspective cavalière

::: def
La **perspective cavalière** permet de dessiner un solide sur une feuille plane en donnant une impression de relief :
- la face de devant est dessinée **en vraie grandeur** ;
- les arêtes qui partent vers l’arrière (les **fuyantes**) sont dessinées en biais et **raccourcies** ;
- des arêtes parallèles dans la réalité restent parallèles sur le dessin ;
- les arêtes **cachées** sont dessinées en **pointillés**.
:::

{C.figure([(EX(A1), 'un assemblage de 5 cubes')], 'Un des cubes est placé derrière les autres : on n’en voit qu’une petite partie.')}

### 3. Les vues d’un assemblage

::: def
Une **vue** est le dessin de ce qu’on voit en regardant l’assemblage bien en face, d’un seul côté : **de face**, **de dessus**, **de gauche** ou **de droite**. Chaque cube visible devient un carré.
:::

::: methode Dessiner une vue
1. On se place (en imagination) du côté demandé.
2. Pour chaque colonne, on regarde la **plus haute** pile de cubes (pour une vue de face ou de côté), ou s’il y a **au moins un cube** (pour la vue de dessus).
3. On dessine un carré par case occupée.
:::

::: exemple Les quatre vues de l’assemblage ci-dessus
Pour la vue de dessus, l’avant de l’assemblage est en bas du dessin.
:::

{vues(A1)}

::: attention
Les vues de gauche et de droite sont l’image l’une de l’autre dans un miroir. Une seule vue ne suffit pas toujours à connaître l’assemblage : il peut y avoir des cubes **cachés**.
:::

### 4. Les patrons

::: def Patron
Un **patron** d’un solide est une figure plane qui, une fois découpée et pliée, permet de fabriquer ce solide **sans recouvrement** ni trou.
:::

{C.figure([(patron(nets['A']), 'un patron du cube'), (patron([(0,1),(1,0),(1,1),(1,2),(2,1),(3,1)]), 'un autre patron du cube')], 'Il existe $11$ patrons différents du cube.')}

::: prop
Un patron du cube est formé de $6$ carrés. Quand on le plie, deux faces **opposées** du cube ne sont jamais côte à côte sur le patron.
:::

## Exercices

### Niveau 1 · Le cube et le pavé

#### Exercice {{Échauffement}}
Compléter :
1. Un cube a … faces, … arêtes et … sommets.
2. Les faces d’un pavé droit sont des ….
3. Les faces d’un cube sont des … identiques.

::: corrige
1. $6$ ; $12$ ; $8$.
2. rectangles.
3. carrés.
:::

#### Exercice Les arêtes
Une boîte en forme de pavé droit mesure $10$ cm de long, $6$ cm de large et $4$ cm de haut. On veut entourer toutes ses arêtes de ruban adhésif. Quelle longueur de ruban faut-il ?

::: corrige
Il y a $4$ arêtes de chaque longueur : $4 \\times (10 + 6 + 4) = 4 \\times 20 = 80$ cm.
:::

#### Exercice Le dé
Sur un dé, la somme des points de deux faces opposées vaut toujours $7$. Quelle face est opposée à la face $2$ ? À la face $6$ ?

::: corrige
Face $5$ (car $2 + 5 = 7$) ; face $1$ (car $6 + 1 = 7$).
:::

### Niveau 2 · Compter les cubes

#### Exercice {{Échauffement}}
Combien de cubes compte chaque assemblage ? (Aucun cube n’est caché, sauf ceux qui sont nécessaires pour porter les cubes du dessus.)

{C.figure([(EX(A6), 'A'), (EX(A2), 'B'), (EX(A5), 'C')])}

::: corrige
- A : $4$ cubes.
- B : $6$ cubes (le cube de derrière en bas porte les cubes du dessus).
- C : $9$ cubes ($6$ en bas, $3$ au-dessus).
:::

#### Exercice Compléter en cube
Combien de petits cubes faut-il ajouter à l’assemblage C de l’exercice précédent pour obtenir un pavé de $3$ cubes de long, $2$ de large et $2$ de haut ?

::: corrige
Le pavé complet a $3 \\times 2 \\times 2 = 12$ cubes. Il faut en ajouter $12 - 9 = 3$.
:::

#### Exercice Le grand cube
On veut construire un grand cube de $3$ petits cubes d’arête.
1. Combien de petits cubes faut-il ?
2. On peint le grand cube en rouge. Combien de petits cubes ont exactement $3$ faces peintes ?

::: corrige
1. $3 \\times 3 \\times 3 = 27$ petits cubes.
2. Ce sont les cubes des coins : $8$.
:::

### Niveau 3 · Les vues

#### Exercice {{Échauffement}}
Dessiner sur papier quadrillé les vues de face, de dessus, de gauche et de droite de cet assemblage.

{C.figure([(EX(A6), '')])}

::: corrige
{vues(A6)}
:::

#### Exercice
Même consigne pour cet assemblage.

{C.figure([(EX(A3), '')])}

::: corrige
{vues(A3)}
:::

#### Exercice
Même consigne pour cet assemblage.

{C.figure([(EX(A2), '')])}

::: corrige
{vues(A2)}
:::

#### Exercice
Même consigne pour cet assemblage.

{C.figure([(EX(A8), '')])}

::: corrige
{vues(A8)}
:::

#### Exercice Retrouver l’assemblage {{Approfondissement}}
Voici les vues de face et de dessus d’un assemblage. Lequel des assemblages A, B, C correspond ?

{C.figure([(C.vue(A7, 'face'), 'vue de face'), (C.vue(A7, 'dessus'), 'vue de dessus')])}

{C.figure([(EX(A6), 'A'), (EX(A7), 'B'), (EX([(0,0,0),(1,0,0),(2,0,0),(1,1,0)]), 'C')])}

::: corrige
La vue de face (une rangée de $3$ cubes, sans étage) élimine A. La vue de dessus (deux cubes devant à gauche, deux derrière à droite) correspond à B. L’assemblage C a une vue de dessus en forme de T.
:::

### Niveau 4 · Patrons

#### Exercice {{Échauffement}}
Parmi ces figures formées de $6$ carrés, lesquelles sont des patrons de cube ?

{C.figure([(patron(nets[k]), k) for k in 'ABCDEF'])}

::: corrige
- A : oui (en croix).
- B : non (en pliant, deux faces se superposent).
- C : oui.
- D : non (deux rangées de trois : on ne peut pas fermer le cube).
- E : oui.
- F : non (cinq carrés en ligne : deux faces se superposent).
:::

#### Exercice Faces opposées
Sur le patron A de l’exercice précédent, on numérote les carrés de $1$ à $6$ en lisant de gauche à droite et de haut en bas. Quelles faces seront opposées une fois le cube plié ?

::: corrige
Les carrés sont : $1$ en haut ; $2$, $3$, $4$, $5$ sur la rangée du milieu ; $6$ en bas. Si la face $3$ est le fond du cube, les faces $1$, $2$, $4$ et $6$ se relèvent autour, et la face $5$ se rabat par-dessus comme un couvercle. Donc $3$ et $5$ sont opposées, $2$ et $4$ sont opposées, $1$ et $6$ sont opposées.
:::

#### Exercice Le patron du pavé
Dessiner, à main levée, un patron d’un pavé droit de $4$ cm de long, $2$ cm de large et $1$ cm de haut. Combien de faces de chaque dimension faut-il ?

::: corrige
Il faut $2$ faces de $4$ cm sur $2$ cm, $2$ faces de $4$ cm sur $1$ cm et $2$ faces de $2$ cm sur $1$ cm. Par exemple : une bande de quatre rectangles ($4 \\times 2$, $4 \\times 1$, $4 \\times 2$, $4 \\times 1$) avec deux petits rectangles $2 \\times 1$ de part et d’autre.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Bilan {{Contrôle}}
{C.figure([(EX(A4), '')])}

1. Combien de cubes compte cet assemblage (on suppose qu’aucun cube n’est caché en dehors de ceux qui portent les autres) ?
2. Dessiner ses vues de face, de dessus et de droite.

::: corrige
1. $6$ cubes.
2. {C.figure([(C.vue(A4, 'face'), 'face'), (C.vue(A4, 'dessus'), 'dessus'), (C.vue(A4, 'droite'), 'droite')])}
:::

#### Exercice Défi
Avec $4$ cubes identiques collés face contre face, combien d’assemblages différents peut-on construire (deux assemblages qu’on peut faire tourner pour qu’ils se superposent comptent pour un seul) ? En dessiner le plus possible.

::: corrige
On peut en construire $8$ : la barre de $4$, le carré $2 \\times 2$, le T, le L, le S (ou Z), et trois assemblages « en relief » qui ne tiennent pas à plat (dont deux sont l’image l’un de l’autre dans un miroir). Toute réponse bien justifiée avec au moins les $5$ formes planes est déjà très bien.
:::
'''
open(os.path.join(os.path.dirname(__file__), '..', '..', 'maths', '6e', '17-vision-dans-l-espace.md'), 'w', encoding='utf-8').write(md)
print('ok')
