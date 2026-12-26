"""Fiche d'exercices « schémas de Lewis » (2de) : python3 manuels/outils/fiche-lewis.py, puis node manuels/outils/construire.js 2de-fiches"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import figpc as f
nu = lambda k: ([(s, x, y, []) for s, x, y, _ in f.LEWIS[k][0]], f.LEWIS[k][1])
V = {'H': 1, 'C': 4, 'N': 5, 'O': 6, 'F': 7, 'S': 6, 'Cl': 7}
f.LEWIS.update({'CH2O2': ([('H', 0, 1, []), ('C', 1, 1, []), ('O', 1, 0, [140, 40]), ('O', 2, 1, [90, -90]), ('H', 3, 1, [])], [(0, 1, 1), (1, 2, 2), (1, 3, 1), (3, 4, 1)]),
 'xH2': ([('H', 0, 0, []), ('H', 1, 0, [])], [(0, 1, 2)]), 'xH2O': ([('H', 0, 0, []), ('O', 1, 0, [90]), ('H', 2, 0, [])], [(0, 1, 1), (1, 2, 1)]),
 'xN2': ([('N', 0, 0, [180]), ('N', 1, 0, [0])], [(0, 1, 2)])})
# Contrôle : autour de chaque atome 2 ou 8 électrons, et le bon nombre total d'électrons de valence
for k in ('HCl', 'H2O', 'N2', 'NH3', 'CO2', 'HF', 'CH2O', 'CH3Cl', 'HCN', 'C2H6O', 'H2S', 'CCl4', 'CH2O2'):
    at, li = f.LEWIS[k]; tour = [len(a[3]) * 2 + sum(2 * n for i, j, n in li if z in (i, j)) for z, a in enumerate(at)]
    assert all(t == (2 if a[0] == 'H' else 8) for t, a in zip(tour, at)), k
    assert sum(V[a[0]] for a in at) == 2 * (sum(n for *_, n in li) + sum(len(a[3]) for a in at)), k
    print(k, 'liants', sum(n for *_, n in li), 'non liants', sum(len(a[3]) for a in at))
def fig(*n, vide=False):
    if vide:
        for k, _ in n: f.LEWIS['_' + k] = nu(k)
        n = [('_' + k, t) for k, t in n]
    s = f.lewis(list(n)); return '\n' + (s if s.lstrip().startswith('<figure') else f'<figure class="fig">{s}</figure>') + '\n'
c = lambda x: r'$\ce{' + x + '}$'
M = f"""---
titre: Fiche d’exercices · Les schémas de Lewis
niveau: 2de
matiere: physique-chimie
numero: 7
objectifs: Compter les doublets liants et non liants | Vérifier qu’un atome est stable | Compléter un schéma | Construire un schéma simple
---

## Le cours

### L’essentiel

::: methode Lire un schéma de Lewis
- Un trait $=$ un **doublet** $=$ **$2$ électrons**. Entre deux atomes, il est **liant**. Sur un seul atome, il est **non liant**.
- **Stabilité** : on compte $2$ électrons par trait qui touche l’atome. Il faut $2$ électrons autour de H, et $8$ autour de C, N, O, F, S et Cl.
- **Contrôle** : le nombre total de doublets est égal au total des électrons de valence divisé par $2$.
:::

## Exercices

*Numéros atomiques : H $1$ ; C $6$ ; N $7$ ; O $8$ ; F $9$ ; S $16$ ; Cl $17$.*

### Niveau 1 · Je lis un schéma

#### Exercice Les électrons de valence {{Échauffement}}
Recopier et compléter le tableau.

| Atome | H | C | N | O | F | Cl |
|---|---|---|---|---|---|---|
| Électrons de valence | | | | | | |
| Électrons qui manquent pour être stable | | | | | | |

::: corrige
| Atome | H | C | N | O | F | Cl |
|---|---|---|---|---|---|---|
| Électrons de valence | $1$ | $4$ | $5$ | $6$ | $7$ | $7$ |
| Électrons qui manquent | $1$ | $4$ | $3$ | $2$ | $1$ | $1$ |

Le nombre d’électrons qui manquent est aussi le nombre de liaisons que l’atome forme en général.
:::

#### Exercice Liant ou non liant ? {{Échauffement}}
Pour chaque molécule, donner le nombre de doublets liants et de doublets non liants.
{fig(('H2O','eau'),('NH3','ammoniac'),('HF','fluorure d’hydrogène'),('CO2','dioxyde de carbone'))}

::: corrige
- Eau : $2$ doublets liants, $2$ non liants.
- Ammoniac : $3$ doublets liants, $1$ non liant.
- Fluorure d’hydrogène : $1$ doublet liant, $3$ non liants.
- Dioxyde de carbone : $4$ doublets liants (deux liaisons doubles), $4$ non liants.
:::

#### Exercice Stable ou pas ?
On utilise les schémas de l’exercice précédent.
1. Combien d’électrons entourent l’atome d’azote dans l’ammoniac ? Est-il stable ?
2. Combien d’électrons entourent chaque atome d’hydrogène ? Est-ce suffisant ?
3. Dans le dioxyde de carbone, montrer que l’atome de carbone et les deux atomes d’oxygène sont stables.

::: corrige
1. $3$ doublets liants et $1$ doublet non liant : $4 \\times 2 = 8$ électrons. Il est stable.
2. $1$ doublet liant : $2$ électrons. C’est suffisant, comme l’hélium.
3. Carbone : $4$ doublets liants, $4 \\times 2 = 8$. Chaque oxygène : $2$ doublets liants et $2$ non liants, $4 \\times 2 = 8$. Ils sont tous stables.
:::

#### Exercice De la figure à la formule
{fig(('HCN','molécule A'),('C2H6O','molécule B'))}

1. Écrire la formule brute de chaque molécule.
2. Combien de doublets liants et de doublets non liants chaque molécule contient-elle ?
3. Quel type de liaison unit les atomes de carbone et d’azote dans la molécule A : simple, double ou triple ?

::: corrige
1. A : {c('CHN')} (on écrit souvent {c('HCN')}). B : {c('C2H6O')}.
2. A : $4$ doublets liants et $1$ non liant. B : $8$ doublets liants et $2$ non liants.
3. Une liaison triple.
:::

### Niveau 2 · Je complète un schéma

#### Exercice Les doublets oubliés
Les doublets non liants ont été oubliés. Recopier chaque schéma et les ajouter.
{fig(('HCl','chlorure d’hydrogène'),('H2O','eau'),('N2','diazote'),('CH2O','méthanal'),vide=True)}

::: corrige
Chaque atome autre que H doit être entouré de $4$ doublets. Il manque $3$ doublets sur Cl, $2$ sur O dans l’eau, $1$ sur chaque N et $2$ sur O dans le méthanal. Le carbone a déjà $4$ doublets liants.
{fig(('HCl','chlorure d’hydrogène'),('H2O','eau'),('N2','diazote'),('CH2O','méthanal'))}
:::

#### Exercice Trouver les erreurs
Un seul de ces quatre schémas est correct. Lequel ? Expliquer l’erreur dans les trois autres.
{fig(('xH2','schéma 1'),('xH2O','schéma 2'),('HF','schéma 3'),('xN2','schéma 4'))}

::: corrige
- Schéma 1, faux : chaque H est entouré de $4$ électrons au lieu de $2$. Il faut une liaison simple.
- Schéma 2, faux : l’oxygène est entouré de $3 \\times 2 = 6$ électrons. Il manque un doublet non liant.
- **Schéma 3, correct** : H a $2$ électrons, F en a $4 \\times 2 = 8$.
- Schéma 4, faux : chaque azote est entouré de $3 \\times 2 = 6$ électrons. Il faut une liaison triple.
:::

#### Exercice Compter tous les électrons
On étudie le chlorométhane {c('CH3Cl')}. Les doublets non liants ne sont pas dessinés.
{fig(('CH3Cl','chlorométhane'),vide=True)}

1. Combien d’électrons de valence les atomes apportent-ils en tout ?
2. En déduire le nombre total de doublets de la molécule.
3. Combien de doublets liants compte-t-on sur le schéma ? Combien de doublets manque-t-il ?
4. Sur quel atome faut-il les placer ? Vérifier qu’il est alors stable.

::: corrige
1. $4 + 3 \\times 1 + 7 = 14$ électrons.
2. $14 \\div 2 = 7$ doublets.
3. $4$ doublets liants. Il en manque $7 - 4 = 3$.
4. Sur le chlore : $1$ doublet liant et $3$ non liants, $4 \\times 2 = 8$ électrons. Il est stable.
:::

### Niveau 3 · Je construis un schéma

#### Exercice Des liaisons simples {{Approfondissement}}
Pour chaque molécule, calculer le nombre total de doublets, puis dessiner le schéma de Lewis. L’atome central est S dans la première et C dans la seconde.
1. Le sulfure d’hydrogène {c('H2S')}
2. Le tétrachlorométhane {c('CCl4')}

::: corrige
1. $2 \\times 1 + 6 = 8$ électrons, donc $4$ doublets : $2$ liaisons $\\ce{{S-H}}$ et $2$ doublets non liants sur S.
2. $4 + 4 \\times 7 = 32$ électrons, donc $16$ doublets : $4$ liaisons $\\ce{{C-Cl}}$ et $3$ doublets non liants sur chaque Cl ($4 + 4 \\times 3 = 16$).
{fig(('H2S','sulfure d’hydrogène'),('CCl4','tétrachlorométhane'))}
:::

#### Exercice Pourquoi une liaison double ? {{Approfondissement}}
On veut retrouver le schéma de Lewis du dioxyde de carbone {c('CO2')}, sans regarder l’exercice 2. Le carbone est au centre.
1. Combien de doublets la molécule contient-elle en tout ?
2. On essaie avec deux liaisons simples. Combien d’électrons entourent alors le carbone ? Est-il stable ?
3. Combien de liaisons faut-il entre le carbone et chaque oxygène ?
4. Combien de doublets reste-t-il à placer ? Terminer le schéma.

::: corrige
1. $4 + 2 \\times 6 = 16$ électrons, donc $8$ doublets.
2. $2 \\times 2 = 4$ électrons. Il n’est pas stable, il en faut $8$.
3. Le carbone doit former $4$ liaisons : une liaison double avec chaque oxygène.
4. $8 - 4 = 4$ doublets, soit $2$ non liants sur chaque oxygène.
{fig(('CO2','dioxyde de carbone'))}
:::

### Niveau 4 · Comme au contrôle

#### Exercice L’acide des fourmis {{Contrôle}}
L’acide méthanoïque est présent dans le venin de certaines fourmis. Voici son schéma de Lewis.
{fig(('CH2O2','acide méthanoïque'))}

1. Écrire la formule brute de la molécule.
2. Définir un doublet liant et un doublet non liant.
3. Combien la molécule contient-elle de doublets de chaque sorte ?
4. Montrer que l’atome de carbone et les deux atomes d’oxygène sont stables.
5. Vérifier le nombre total de doublets à l’aide des électrons de valence.

::: corrige
1. {c('CH2O2')}
2. Un doublet liant est formé de deux électrons mis en commun par deux atomes. Un doublet non liant est porté par un seul atome et ne participe pas à une liaison.
3. $5$ doublets liants (la liaison double en compte $2$) et $4$ non liants.
4. Carbone : $4$ doublets liants, $4 \\times 2 = 8$ électrons. Chaque oxygène : $2$ doublets liants et $2$ non liants, $4 \\times 2 = 8$. Ils sont stables, comme le néon.
5. $4 + 2 \\times 1 + 2 \\times 6 = 18$ électrons, soit $9$ doublets : $5 + 4 = 9$.
:::
"""
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../physique-chimie/2de-fiches/lewis.md'), 'w').write(M)
