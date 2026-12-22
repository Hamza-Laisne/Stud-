---
titre: Probabilités
niveau: 4e
matiere: maths
numero: 20
objectifs: Utiliser le vocabulaire des probabilités | Calculer la probabilité d’un évènement | Utiliser l’évènement contraire | Dénombrer avec un tableau ou un arbre
---

## Le cours

### 1. Vocabulaire

::: rappel
- Une **expérience aléatoire** est une expérience dont on ne peut pas prévoir le résultat. Ses résultats possibles s’appellent les **issues**.
- Un **évènement** est une condition réalisée par certaines issues.
- La **probabilité** d’un évènement est un nombre compris entre $0$ et $1$. Elle vaut $0$ si l’évènement est **impossible** et $1$ s’il est **certain**.
:::

### 2. Calculer une probabilité

::: def
Il y a **équiprobabilité** quand toutes les issues ont la même probabilité.
:::

::: formule
En cas d’équiprobabilité :
$$\text{probabilité d’un évènement} = \dfrac{\text{nombre d’issues favorables}}{\text{nombre total d’issues}}$$
:::

::: exemple
On lance un dé équilibré à six faces. On note $A$ l’évènement « obtenir un multiple de $3$ ».
Les issues favorables sont $3$ et $6$ : $P(A) = \dfrac{2}{6} = \dfrac{1}{3}$.
:::

::: prop
La somme des probabilités de **toutes les issues** d’une expérience aléatoire est égale à $1$.
:::

### 3. Évènement contraire

::: def
L’**évènement contraire** de $A$ est l’évènement qui se réalise quand $A$ ne se réalise pas. On le note $\overline{A}$ et on lit « $A$ barre ».
:::

::: prop
$$P(A) + P(\overline{A}) = 1 \qquad \text{donc} \qquad P(\overline{A}) = 1 - P(A)$$
:::

::: exemple
Si la probabilité de gagner à un jeu est $0{,}35$, alors la probabilité de ne pas gagner est $1 - 0{,}35 = 0{,}65$.
:::

### 4. Dénombrer les issues

::: methode
Pour ne pas oublier d’issues, on peut les présenter dans un **tableau** à double entrée ou dans un **arbre**.
:::

::: exemple
On lance deux pièces équilibrées. Les issues sont PP, PF, FP et FF. Elles sont équiprobables.
La probabilité d’obtenir exactement un « pile » est $\dfrac{2}{4} = \dfrac{1}{2}$.

<figure class="fig"><svg viewBox="0 0 300 140" width="300" height="140" font-family="Inter"><line x1="30.0" y1="70.0" x2="120.0" y2="35.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="30.0" y1="70.0" x2="120.0" y2="105.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="140.0" y1="35.0" x2="220.0" y2="15.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="140.0" y1="35.0" x2="220.0" y2="52.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="140.0" y1="105.0" x2="220.0" y2="88.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="140.0" y1="105.0" x2="220.0" y2="125.0" stroke="#0A0F1F" stroke-width="1.6"/><text x="130.0" y="40.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">P</text><text x="130.0" y="110.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">F</text><text x="230.0" y="20.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">P</text><text x="230.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">F</text><text x="230.0" y="93.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">P</text><text x="230.0" y="130.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">F</text><text x="268.0" y="20.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="600">PP</text><text x="268.0" y="57.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="600">PF</text><text x="268.0" y="93.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="600">FP</text><text x="268.0" y="130.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="600">FF</text></svg></figure>

:::

### 5. Fréquence et probabilité

::: prop
Quand on répète une expérience aléatoire **un très grand nombre de fois**, la fréquence d’un évènement se rapproche de sa probabilité.
:::

::: attention
Le hasard n’a pas de mémoire : après cinq « pile » de suite, la probabilité d’obtenir « pile » au lancer suivant est toujours $\dfrac{1}{2}$.
:::

## Exercices

### Niveau 1 · Le vocabulaire

#### Exercice {Échauffement}
On tire une carte au hasard dans un jeu de $32$ cartes. Chaque évènement est-il impossible, certain, ou ni l’un ni l’autre ?
1. Tirer une carte rouge ou noire
2. Tirer un $4$
3. Tirer un roi

(Un jeu de $32$ cartes contient, dans chaque couleur : as, roi, dame, valet, $10$, $9$, $8$, $7$.)

::: corrige
1. **Certain**
2. **Impossible** : le jeu ne contient pas de $4$.
3. **Ni l’un ni l’autre** : le jeu contient quatre rois.
:::

#### Exercice Une probabilité ?
Parmi ces nombres, lesquels ne peuvent pas être une probabilité ? Justifier.
$0{,}7$ ; $\dfrac{5}{4}$ ; $0$ ; $-0{,}2$ ; $45\,\%$ ; $\dfrac{3}{8}$

::: corrige
Une probabilité est comprise entre $0$ et $1$. $\dfrac{5}{4} = 1{,}25$ est supérieur à $1$ et $-0{,}2$ est inférieur à $0$ : ces deux nombres ne peuvent pas être des probabilités.
:::

#### Exercice Le contraire
Donner l’évènement contraire de chaque évènement.
1. « Obtenir un nombre pair » avec un dé
2. « Obtenir un nombre strictement supérieur à $4$ » avec un dé
3. « Tirer au moins une boule rouge » dans un tirage de deux boules

::: corrige
1. « Obtenir un nombre impair »
2. « Obtenir un nombre inférieur ou égal à $4$ »
3. « Ne tirer aucune boule rouge »
:::

### Niveau 2 · Calculer

#### Exercice {Échauffement}
On lance un dé équilibré à six faces. Calculer la probabilité d’obtenir :
1. un $5$
2. un nombre pair
3. un nombre premier
4. un nombre inférieur à $7$

::: corrige
1. $\dfrac{1}{6}$
2. $\dfrac{3}{6} = \dfrac{1}{2}$
3. Les nombres premiers sont $2$, $3$ et $5$ : $\dfrac{3}{6} = \dfrac{1}{2}$.
4. $\dfrac{6}{6} = 1$ : l’évènement est certain.
:::

#### Exercice L’urne
Une urne contient $5$ boules rouges, $8$ boules bleues et $7$ boules vertes, indiscernables au toucher. On tire une boule au hasard.
1. Calculer la probabilité de tirer une boule bleue.
2. Calculer la probabilité de tirer une boule qui n’est pas verte.
3. Vérifier que la somme des probabilités des trois couleurs est égale à $1$.

::: corrige
1. Il y a $5 + 8 + 7 = 20$ boules. $\dfrac{8}{20} = \dfrac{2}{5}$
2. $1 - \dfrac{7}{20} = \dfrac{13}{20}$
3. $\dfrac{5}{20} + \dfrac{8}{20} + \dfrac{7}{20} = \dfrac{20}{20} = 1$
:::

#### Exercice La roue
Une roue est partagée en secteurs de tailles différentes. La probabilité de tomber sur « jaune » est $0{,}4$, sur « bleu » $0{,}25$ et sur « rouge » $0{,}15$. Le dernier secteur est vert.
1. Calculer la probabilité de tomber sur « vert ».
2. Calculer la probabilité de ne pas tomber sur « jaune ».
3. Quel est l’angle du secteur jaune ?

::: corrige
1. $1 - 0{,}4 - 0{,}25 - 0{,}15 = 0{,}2$
2. $1 - 0{,}4 = 0{,}6$
3. $0{,}4 \times 360 = 144$, soit $144°$.
:::

### Niveau 3 · Dénombrer

#### Exercice Le menu {Échauffement}
Une cantine propose deux entrées (salade, soupe) et trois plats (poisson, poulet, pâtes). Léo choisit une entrée et un plat au hasard.
1. Combien y a-t-il de repas possibles ?
2. Calculer la probabilité qu’il choisisse la soupe et les pâtes.
3. Calculer la probabilité qu’il choisisse le poisson.

::: corrige
1. $2 \times 3 = 6$ repas : salade-poisson, salade-poulet, salade-pâtes, soupe-poisson, soupe-poulet, soupe-pâtes.
2. $\dfrac{1}{6}$
3. Deux repas contiennent du poisson : $\dfrac{2}{6} = \dfrac{1}{3}$.
:::

#### Exercice Deux dés
On lance deux dés équilibrés à six faces et on calcule la somme obtenue. Recopier et compléter ce tableau, puis répondre aux questions.

| $+$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| $1$ | $2$ | $3$ | | | | |
| $2$ | $3$ | | | | | |
| $3$ | | | | | | |
| $4$ | | | | | | |
| $5$ | | | | | | |
| $6$ | | | | | | |

1. Combien y a-t-il d’issues ?
2. Quelle somme est la plus probable ? Quelle est sa probabilité ?
3. Calculer la probabilité d’obtenir une somme égale à $11$.
4. Calculer la probabilité d’obtenir une somme différente de $12$.

::: corrige
| $+$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
| $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
| $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
| $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
| $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ |
| $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |

1. $6 \times 6 = 36$ issues
2. La somme $7$ apparaît $6$ fois : sa probabilité est $\dfrac{6}{36} = \dfrac{1}{6}$.
3. La somme $11$ apparaît $2$ fois : $\dfrac{2}{36} = \dfrac{1}{18}$.
4. La somme $12$ apparaît une seule fois : $1 - \dfrac{1}{36} = \dfrac{35}{36}$.
:::

#### Exercice Fréquences
On lance $500$ fois un dé. On obtient $158$ fois le nombre $6$.
1. Calculer la fréquence du $6$.
2. Ce dé semble-t-il équilibré ?

::: corrige
1. $\dfrac{158}{500} = 0{,}316$
2. Avec un dé équilibré, la fréquence devrait être proche de $\dfrac{1}{6} \approx 0{,}167$ pour un grand nombre de lancers. L’écart est important : le dé **ne semble pas équilibré**.
:::

### Niveau 4 · Comme au contrôle

#### Exercice Le collège {Contrôle}
On interroge $200$ élèves d’un collège sur leur langue vivante 2.

| | Espagnol | Allemand | Italien | Total |
|---|:-:|:-:|:-:|:-:|
| Filles | $62$ | $20$ | $28$ | |
| Garçons | $58$ | $18$ | $14$ | |
| Total | | | | $200$ |

1. Recopier et compléter le tableau.
2. On choisit un élève au hasard. Calculer la probabilité que ce soit une fille qui étudie l’allemand.
3. Calculer la probabilité que cet élève n’étudie pas l’espagnol.
4. On choisit au hasard un élève qui étudie l’italien. Calculer la probabilité que ce soit un garçon.

::: corrige
1. On obtient :

| | Espagnol | Allemand | Italien | Total |
|---|:-:|:-:|:-:|:-:|
| Filles | $62$ | $20$ | $28$ | $110$ |
| Garçons | $58$ | $18$ | $14$ | $90$ |
| Total | $120$ | $38$ | $42$ | $200$ |

2. $\dfrac{20}{200} = \dfrac{1}{10}$
3. $1 - \dfrac{120}{200} = \dfrac{80}{200} = \dfrac{2}{5}$
4. $42$ élèves étudient l’italien, dont $14$ garçons : $\dfrac{14}{42} = \dfrac{1}{3}$.
:::

#### Exercice Quelle urne ? {Contrôle}
L’urne A contient $3$ boules gagnantes et $5$ boules perdantes. L’urne B contient $7$ boules gagnantes et $13$ boules perdantes. Dans quelle urne a-t-on le plus de chances de gagner ?

::: corrige
Urne A : $\dfrac{3}{8} = 0{,}375$. Urne B : $\dfrac{7}{20} = 0{,}35$.
$0{,}375 > 0{,}35$ : on a plus de chances de gagner avec l’**urne A**.
:::

#### Exercice Les billes {Contrôle}
Un sac contient des billes rouges et $12$ billes bleues. On tire une bille au hasard. La probabilité de tirer une bille rouge est $\dfrac{2}{5}$.
1. Calculer la probabilité de tirer une bille bleue.
2. Combien y a-t-il de billes dans le sac ? Combien de rouges ?

::: corrige
1. $1 - \dfrac{2}{5} = \dfrac{3}{5}$
2. Les $12$ billes bleues représentent les $\dfrac{3}{5}$ du sac : un cinquième du sac contient $12 \div 3 = 4$ billes.

   Il y a $4 \times 5 = 20$ billes, dont $20 - 12 = 8$ rouges.
:::

#### Exercice Défi
Un code est formé de deux chiffres, chacun compris entre $0$ et $9$. On choisit un code au hasard. Quelle est la probabilité qu’il contienne au moins un $7$ ?

::: corrige
Il y a $10 \times 10 = 100$ codes. L’évènement contraire est « le code ne contient aucun $7$ » : il y a $9 \times 9 = 81$ codes de ce type.
$1 - \dfrac{81}{100} = \dfrac{19}{100}$. La probabilité est $0{,}19$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Évènement contraire 1
On donne la probabilité $p$ d’un évènement. Calculer celle de l’évènement contraire.
1. $p = 0{,}39$
2. $p = 9\,\%$
3. $p = 19\,\%$
4. $p = 30\,\%$
5. $p = 0{,}24$
6. $p = 59\,\%$
7. $p = \dfrac{3}{8}$
8. $p = 35\,\%$

::: corrige
1. $1 - 0{,}39 = 0{,}61$
2. $100\,\% - 9\,\% = 91\,\%$
3. $100\,\% - 19\,\% = 81\,\%$
4. $100\,\% - 30\,\% = 70\,\%$
5. $1 - 0{,}24 = 0{,}76$
6. $100\,\% - 59\,\% = 41\,\%$
7. $1 - \dfrac{3}{8} = \dfrac{5}{8}$
8. $100\,\% - 35\,\% = 65\,\%$
:::

#### Exercice Évènement contraire 2
On donne la probabilité $p$ d’un évènement. Calculer celle de l’évènement contraire.
1. $p = \dfrac{2}{3}$
2. $p = \dfrac{8}{15}$
3. $p = 0{,}68$
4. $p = \dfrac{16}{17}$
5. $p = 0{,}29$
6. $p = \dfrac{1}{3}$
7. $p = 0{,}23$
8. $p = \dfrac{2}{5}$

::: corrige
1. $1 - \dfrac{2}{3} = \dfrac{1}{3}$
2. $1 - \dfrac{8}{15} = \dfrac{7}{15}$
3. $1 - 0{,}68 = 0{,}32$
4. $1 - \dfrac{16}{17} = \dfrac{1}{17}$
5. $1 - 0{,}29 = 0{,}71$
6. $1 - \dfrac{1}{3} = \dfrac{2}{3}$
7. $1 - 0{,}23 = 0{,}77$
8. $1 - \dfrac{2}{5} = \dfrac{3}{5}$
:::

#### Exercice Calculer des probabilités 1
Calculer chaque probabilité.
1. Urne : $2$ boules rouges, $8$ bleues, $3$ vertes. Probabilité de tirer une boule qui n’est pas rouge ?
2. Urne : $5$ boules rouges, $3$ bleues, $3$ vertes. Probabilité de tirer une boule qui n’est pas rouge ?
3. Dé équilibré à $12$ faces numérotées de $1$ à $12$. Probabilité d’obtenir un nombre strictement plus grand que $3$ ?
4. Dé équilibré à $8$ faces numérotées de $1$ à $8$. Probabilité d’obtenir un multiple de $2$ ?
5. Dé équilibré à $10$ faces numérotées de $1$ à $10$. Probabilité d’obtenir un nombre strictement plus grand que $2$ ?
6. Urne : $7$ boules rouges, $2$ bleues, $3$ vertes. Probabilité de tirer une boule qui n’est pas rouge ?

::: corrige
1. $\dfrac{11}{13}$
2. $\dfrac{6}{11}$
3. $\dfrac{9}{12} = \dfrac{3}{4}$
4. $\dfrac{4}{8} = \dfrac{1}{2}$
5. $\dfrac{8}{10} = \dfrac{4}{5}$
6. $\dfrac{5}{12}$
:::

#### Exercice Calculer des probabilités 2
Calculer chaque probabilité.
1. Dé équilibré à $20$ faces numérotées de $1$ à $20$. Probabilité d’obtenir un nombre strictement plus grand que $17$ ?
2. Dé équilibré à $10$ faces numérotées de $1$ à $10$. Probabilité d’obtenir un multiple de $3$ ?
3. Dé équilibré à $10$ faces numérotées de $1$ à $10$. Probabilité d’obtenir un nombre strictement plus grand que $3$ ?
4. Urne : $6$ boules rouges, $1$ bleue, $1$ verte. Probabilité de tirer une boule qui n’est pas rouge ?
5. Urne : $3$ boules rouges, $6$ bleues, $6$ vertes. Probabilité de tirer une boule qui n’est pas rouge ?
6. Dé équilibré à $6$ faces numérotées de $1$ à $6$. Probabilité d’obtenir un nombre strictement plus grand que $4$ ?

::: corrige
1. $\dfrac{3}{20}$
2. $\dfrac{3}{10}$
3. $\dfrac{7}{10}$
4. $\dfrac{2}{8} = \dfrac{1}{4}$
5. $\dfrac{12}{15} = \dfrac{4}{5}$
6. $\dfrac{2}{6} = \dfrac{1}{3}$
:::

#### Exercice Calculer des probabilités 3
Calculer chaque probabilité.
1. Urne : $2$ boules rouges, $8$ bleues, $1$ verte. Probabilité de tirer une boule qui n’est pas rouge ?
2. Urne : $6$ boules rouges, $5$ bleues, $3$ vertes. Probabilité de tirer une boule qui n’est pas rouge ?
3. Urne : $7$ boules rouges, $4$ bleues, $6$ vertes. Probabilité de tirer une boule qui n’est pas rouge ?
4. Dé équilibré à $8$ faces numérotées de $1$ à $8$. Probabilité d’obtenir un multiple de $2$ ?
5. Dé équilibré à $20$ faces numérotées de $1$ à $20$. Probabilité d’obtenir un multiple de $3$ ?
6. Dé équilibré à $8$ faces numérotées de $1$ à $8$. Probabilité d’obtenir un nombre strictement plus grand que $2$ ?

::: corrige
1. $\dfrac{9}{11}$
2. $\dfrac{8}{14} = \dfrac{4}{7}$
3. $\dfrac{10}{17}$
4. $\dfrac{4}{8} = \dfrac{1}{2}$
5. $\dfrac{6}{20} = \dfrac{3}{10}$
6. $\dfrac{6}{8} = \dfrac{3}{4}$
:::
