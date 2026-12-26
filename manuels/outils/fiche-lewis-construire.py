"""Fiche « construire un schéma de Lewis » (2de) : python3 manuels/outils/fiche-lewis-construire.py, puis node manuels/outils/construire.js 2de-fiches/lewis-construire"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import figpc as f
V = {'H': 1, 'C': 4, 'N': 5, 'O': 6, 'F': 7, 'Cl': 7}
h = lambda x, y: ('H', x, y, [])
c0 = lambda x, y: ('C', x, y, [])
f.LEWIS.update({
 'F2': ([('F', 0, 0, [90, 180, -90]), ('F', 1, 0, [90, 0, -90])], [(0, 1, 1)]),
 'H2O2': ([h(0, 0), ('O', 1, 0, [90, -90]), ('O', 2, 0, [90, -90]), h(3, 0)], [(0, 1, 1), (1, 2, 1), (2, 3, 1)]),
 'CH2Cl2': ([h(0, 1), c0(1, 1), ('Cl', 2, 1, [90, 0, -90]), h(1, 0), ('Cl', 1, 2, [0, 180, -90])], [(0, 1, 1), (1, 2, 1), (1, 3, 1), (1, 4, 1)]),
 'CH5N': ([h(0, 1), c0(1, 1), h(1, 0), h(1, 2), ('N', 2, 1, [90]), h(3, 1), h(2, 2)], [(0, 1, 1), (1, 2, 1), (1, 3, 1), (1, 4, 1), (4, 5, 1), (4, 6, 1)]),
 'C2H6': ([h(0, 1), c0(1, 1), h(1, 0), h(1, 2), c0(2, 1), h(2, 0), h(2, 2), h(3, 1)], [(0, 1, 1), (1, 2, 1), (1, 3, 1), (1, 4, 1), (4, 5, 1), (4, 6, 1), (4, 7, 1)]),
 'C2H4': ([h(0, 1), c0(1, 1), h(1, 0), c0(2, 1), h(2, 0), h(3, 1)], [(0, 1, 1), (1, 2, 1), (1, 3, 2), (3, 4, 1), (3, 5, 1)]),
 'C2H2': ([h(0, 0), c0(1, 0), c0(2, 0), h(3, 0)], [(0, 1, 1), (1, 2, 3), (2, 3, 1)]),
 'C2H6Ob': ([h(0, 1), c0(1, 1), h(1, 0), h(1, 2), ('O', 2, 1, [90, -90]), c0(3, 1), h(3, 0), h(3, 2), h(4, 1)], [(0, 1, 1), (1, 2, 1), (1, 3, 1), (1, 4, 1), (4, 5, 1), (5, 6, 1), (5, 7, 1), (5, 8, 1)]),
 'C2H4O': ([h(0, 1), c0(1, 1), h(1, 0), h(1, 2), c0(2, 1), ('O', 2, 0, [140, 40]), h(3, 1)], [(0, 1, 1), (1, 2, 1), (1, 3, 1), (1, 4, 1), (4, 5, 2), (4, 6, 1)])})
# Contrôle : règle du duet ou de l'octet autour de chaque atome, total des électrons de valence, formule
import re
for k in ('NH3', 'HCl', 'F2', 'CH4', 'H2O2', 'CH2Cl2', 'CH5N', 'O2', 'N2', 'HCN', 'C2H6', 'C2H4', 'C2H2', 'C2H6O', 'C2H6Ob', 'C2H4O'):
    at, li = f.LEWIS[k]; tour = [len(a[3]) * 2 + sum(2 * n for i, j, n in li if z in (i, j)) for z, a in enumerate(at)]
    assert all(t == (2 if a[0] == 'H' else 8) for t, a in zip(tour, at)), k
    e = sum(V[a[0]] for a in at); l = sum(n for *_, n in li); nl = sum(len(a[3]) for a in at); assert e == 2 * (l + nl), k
    fo = {}
    for s, n in re.findall(r'(Cl|[A-Z])(\d*)', k.replace('b', '')): fo[s] = fo.get(s, 0) + int(n or 1)
    assert fo == {s: sum(a[0] == s for a in at) for s in fo} and sum(fo.values()) == len(at), k
    print(f'{k:7} {e:3} e-  {e//2:2} doublets = {l} liants + {nl} non liants')
def env(s): return '\n' + (s if s.lstrip().startswith('<figure') else f'<figure class="fig">{s}</figure>') + '\n'
fig = lambda *n: env(f.lewis(list(n)))
def cadres(*noms, h=110):
    """Cadres vides pour dessiner, côte à côte."""
    n = len(noms); l = (640 - 14 * (n - 1)) / n
    s = ''.join(f'<rect x="{1 + i * (l + 14):.1f}" y="1" width="{l - 2:.1f}" height="{h}" rx="9" fill="#fff" stroke="#9AA1B5" stroke-width="1.4" stroke-dasharray="6 5"/>' + f.T(12 + i * (l + 14), 20, t, s=12, a='start', w=600) for i, t in enumerate(noms))
    return env(f'<svg viewBox="0 0 640 {h + 2}" width="640" height="{h + 2}" font-family="Inter">{s}</svg>')
c = lambda x: r'$\ce{' + x + '}$'
M = f"""---
titre: Fiche d’exercices · Construire un schéma de Lewis
niveau: 2de
matiere: physique-chimie
numero: 7
objectifs: Compter les doublets à placer | Placer les liaisons simples | Trouver une liaison double ou triple | Vérifier son schéma
---

## Le cours

### La méthode

::: methode Construire un schéma en 4 étapes
1. **Je compte** tous les électrons de valence, puis je divise par $2$ : c’est le nombre total de doublets.
2. **Je relie** les atomes avec des traits simples. Chaque trait utilise $1$ doublet.
3. **Je place** les doublets qui restent : d’abord sur les atomes du bord (jamais sur H), puis sur l’atome central, jusqu’à $4$ doublets par atome.
4. **Je vérifie** : $2$ électrons autour de H, $8$ autour des autres. S’il en manque à un atome, je transforme un doublet non liant de son voisin en liaison double, ou deux en liaison triple.
:::

| Atome | H | C | N | O | F | Cl |
|---|---|---|---|---|---|---|
| Électrons de valence | $1$ | $4$ | $5$ | $6$ | $7$ | $7$ |
| Liaisons en général | $1$ | $4$ | $3$ | $2$ | $1$ | $1$ |

## Exercices

### Niveau 1 · Je construis pas à pas

#### Exercice L’ammoniac, étape par étape {{Échauffement}}
On construit le schéma de Lewis de l’ammoniac {c('NH3')}. L’azote est au centre.
1. Compléter : électrons de valence $= 5 + 3 \\times \\ldots = \\ldots$, donc $\\ldots$ doublets.
2. Relier l’azote à chaque hydrogène. Combien de doublets sont utilisés ?
3. Combien de doublets reste-t-il ? Sur quel atome faut-il les placer ?
4. Dessiner le schéma et vérifier que chaque atome est stable.
{cadres('ammoniac')}

::: corrige
1. $5 + 3 \\times 1 = 8$ électrons, donc $8 \\div 2 = 4$ doublets.
2. $3$ doublets.
3. $4 - 3 = 1$ doublet. Il va sur l’azote, car H ne porte jamais de doublet non liant.
4. Azote : $4 \\times 2 = 8$ électrons. Chaque hydrogène : $2$ électrons. Tous les atomes sont stables.
{fig(('NH3', 'ammoniac'))}
:::

#### Exercice Trois petites molécules {{Échauffement}}
Construire le schéma de Lewis de chaque molécule.
1. Le chlorure d’hydrogène {c('HCl')}
2. Le difluor {c('F2')}
3. Le méthane {c('CH4')} (C au centre)
{cadres('chlorure d’hydrogène', 'difluor', 'méthane', h=140)}

::: corrige
1. $1 + 7 = 8$ électrons, $4$ doublets : $1$ liant et $3$ non liants sur Cl.
2. $2 \\times 7 = 14$ électrons, $7$ doublets : $1$ liant et $3$ non liants sur chaque F.
3. $4 + 4 \\times 1 = 8$ électrons, $4$ doublets : $4$ liants, aucun non liant.
{fig(('HCl', 'chlorure d’hydrogène'), ('F2', 'difluor'), ('CH4', 'méthane'))}
:::

### Niveau 2 · Des molécules plus grandes

#### Exercice Je suis l’enchaînement
L’ordre des atomes est donné. Construire chaque schéma de Lewis.
1. Le peroxyde d’hydrogène (eau oxygénée) {c('H2O2')} : les atomes se suivent dans l’ordre H, O, O, H.
2. Le dichlorométhane {c('CH2Cl2')} : C est au centre, relié aux quatre autres atomes.
3. La méthylamine {c('CH5N')} : C est relié à trois H et à N ; N est relié aux deux autres H.
{cadres('peroxyde d’hydrogène', 'dichlorométhane', 'méthylamine', h=150)}

::: corrige
1. $2 \\times 1 + 2 \\times 6 = 14$ électrons, $7$ doublets : $3$ liants et $4$ non liants ($2$ sur chaque O).
2. $4 + 2 \\times 1 + 2 \\times 7 = 20$ électrons, $10$ doublets : $4$ liants et $6$ non liants ($3$ sur chaque Cl).
3. $4 + 5 \\times 1 + 5 = 14$ électrons, $7$ doublets : $6$ liants et $1$ non liant sur N.
{fig(('H2O2', 'peroxyde d’hydrogène'), ('CH2Cl2', 'dichlorométhane'), ('CH5N', 'méthylamine'))}
:::

### Niveau 3 · Liaisons doubles et triples

#### Exercice Le dioxygène et le diazote
1. Calculer le nombre total de doublets du dioxygène {c('O2')}.
2. On relie les deux O par un seul trait, puis on place les doublets qui restent. Montrer que l’un des deux atomes n’a pas $8$ électrons.
3. Corriger le schéma avec une liaison double.
4. Faire le même travail avec le diazote {c('N2')}. Quelle liaison obtient-on ?
{cadres('dioxygène', 'diazote')}

::: corrige
1. $2 \\times 6 = 12$ électrons, donc $6$ doublets.
2. Il reste $6 - 1 = 5$ doublets : $3$ sur le premier O, qui a alors $4 \\times 2 = 8$ électrons, et $2$ sur le second, qui n’a que $3 \\times 2 = 6$ électrons.
3. Un doublet non liant du premier O devient une deuxième liaison. Chaque O a alors $2$ doublets liants et $2$ non liants : $4 \\times 2 = 8$ électrons.
4. $2 \\times 5 = 10$ électrons, donc $5$ doublets. Il faut une liaison **triple** : $3$ doublets liants et $1$ non liant sur chaque N, soit $4 \\times 2 = 8$ électrons autour de chacun.
{fig(('O2', 'dioxygène'), ('N2', 'diazote'))}
:::

#### Exercice Simple, double ou triple ?
Dans ces trois molécules, les deux atomes de carbone sont reliés entre eux et portent le même nombre d’atomes d’hydrogène.
1. Calculer le nombre total de doublets de l’éthane {c('C2H6')}, de l’éthylène {c('C2H4')} et de l’acétylène {c('C2H2')}.
2. Construire les trois schémas de Lewis.
3. Quel type de liaison unit les deux carbones dans chaque molécule ?
{cadres('éthane', 'éthylène', 'acétylène', h=150)}

::: corrige
1. Éthane : $2 \\times 4 + 6 = 14$ électrons, $7$ doublets. Éthylène : $2 \\times 4 + 4 = 12$ électrons, $6$ doublets. Acétylène : $2 \\times 4 + 2 = 10$ électrons, $5$ doublets.
2. Tous les doublets sont liants, car chaque carbone forme $4$ liaisons.
{fig(('C2H6', 'éthane'), ('C2H4', 'éthylène'), ('C2H2', 'acétylène'))}
3. Éthane : liaison simple. Éthylène : liaison double. Acétylène : liaison triple.
:::

### Niveau 4 · Comme au contrôle

#### Exercice Une formule, deux molécules {{Approfondissement}}
Deux molécules différentes ont la même formule brute {c('C2H6O')}.
1. Calculer le nombre total de doublets.
2. Dans la première, l’éthanol, les atomes s’enchaînent dans l’ordre C, C, O. Construire son schéma de Lewis.
3. Dans la seconde, le méthoxyméthane, l’ordre est C, O, C. Construire son schéma de Lewis.
4. Comparer le nombre de doublets liants et non liants des deux molécules.
{cadres('éthanol', 'méthoxyméthane', h=150)}

::: corrige
1. $2 \\times 4 + 6 \\times 1 + 6 = 20$ électrons, donc $10$ doublets.
2. Le premier C porte $3$ H, le second en porte $2$, et O porte le dernier.
3. O est entre les deux C, et chaque C porte $3$ H.
{fig(('C2H6O', 'éthanol'), ('C2H6Ob', 'méthoxyméthane'))}
4. C’est le même nombre dans les deux : $8$ doublets liants et $2$ non liants, portés par O.
:::

#### Exercice L’éthanal {{Contrôle}}
L’éthanal a pour formule {c('C2H4O')}. Les deux carbones sont reliés. Le premier porte $3$ atomes d’hydrogène. Le second est relié à l’oxygène et au dernier hydrogène.
1. Donner le nombre d’électrons de valence de H, C et O.
2. Calculer le nombre total de doublets de la molécule.
3. Relier tous les atomes par des traits simples. Combien de doublets reste-t-il à placer ?
4. On les place tous sur l’oxygène. Quel atome n’est pas stable ? Pourquoi ?
5. Construire le schéma de Lewis correct et vérifier la stabilité des deux carbones et de l’oxygène.
{cadres('éthanal', h=150)}

::: corrige
1. H : $1$ ; C : $4$ ; O : $6$.
2. $2 \\times 4 + 4 \\times 1 + 6 = 18$ électrons, donc $9$ doublets.
3. Il y a $6$ liaisons : $3$ entre C et H, $1$ entre C et C, $1$ entre C et O, $1$ entre C et H. Il reste $9 - 6 = 3$ doublets.
4. Le second carbone : il n’a que $3$ doublets, soit $3 \\times 2 = 6$ électrons au lieu de $8$.
5. Un doublet non liant de O devient une deuxième liaison entre C et O.
{fig(('C2H4O', 'éthanal'))}
Chaque carbone a $4$ doublets liants : $4 \\times 2 = 8$ électrons. L’oxygène a $2$ doublets liants et $2$ non liants : $4 \\times 2 = 8$ électrons. Ils sont stables.
:::
"""
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../physique-chimie/2de-fiches/lewis-construire.md'), 'w').write(M)
