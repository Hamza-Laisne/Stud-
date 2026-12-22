---
titre: Probabilités
niveau: 5e
matiere: maths
numero: 18
objectifs: Utiliser le vocabulaire : expérience aléatoire, issue, évènement | Calculer une probabilité en situation d’équiprobabilité | Répéter une expérience et calculer des fréquences | Comparer fréquence observée et probabilité
---

## Le cours

### 1. Le vocabulaire

::: def
- Une **expérience aléatoire** est une expérience dont on connaît tous les résultats possibles, mais dont on ne peut pas prévoir le résultat.
- Chaque résultat possible est une **issue**.
- Un **évènement** est un ensemble d’issues. Il est **réalisé** si l’issue obtenue en fait partie.
:::

::: exemple
On lance un dé équilibré à six faces et on lit le nombre obtenu.
- Il y a six issues : $1$ ; $2$ ; $3$ ; $4$ ; $5$ ; $6$.
- L’évènement « obtenir un multiple de $3$ » est formé des issues $3$ et $6$.
- Si l’on obtient $6$, cet évènement est réalisé ; si l’on obtient $4$, il ne l’est pas.
:::

### 2. Probabilité d’un évènement

::: def
La **probabilité** d’un évènement est un nombre compris entre $0$ et $1$ qui mesure la chance qu’il a de se réaliser.
- Un évènement **impossible** a une probabilité de $0$.
- Un évènement **certain** a une probabilité de $1$.
:::

::: def Équiprobabilité
Il y a **équiprobabilité** quand toutes les issues ont la même probabilité. C’est le cas avec un dé équilibré, une pièce équilibrée, ou un tirage au hasard parmi des objets identiques au toucher.
:::

::: formule
En situation d’équiprobabilité :
$$\text{probabilité d’un évènement} = \frac{\text{nombre d’issues favorables}}{\text{nombre total d’issues}}.$$
:::

::: exemple
Dans un sac, il y a $5$ jetons rouges, $3$ verts et $2$ jaunes. On tire un jeton au hasard.
- Il y a $10$ jetons, chacun a la même chance d’être tiré.
- La probabilité de tirer un jeton vert est $\dfrac{3}{10} = 0{,}3 = 30\,\%$.
- La probabilité de tirer un jeton **qui n’est pas** vert est $\dfrac{7}{10} = 0{,}7$.
:::

::: attention
Il y a trois couleurs, mais la probabilité de tirer un vert n’est **pas** $\dfrac{1}{3}$ : les couleurs n’ont pas toutes la même chance. Il faut compter les **jetons**, pas les couleurs.
:::

### 3. Répéter une expérience

::: exemple
On a lancé $50$ fois une pièce équilibrée et noté les résultats.

| Issue | Pile | Face | Total |
|---|---|---|---|
| Effectif | $28$ | $22$ | $50$ |
| Fréquence | $0{,}56$ | $0{,}44$ | $1$ |

La **fréquence observée** de pile est $28 \div 50 = 0{,}56$, alors que la **probabilité** d’obtenir pile est $0{,}5$.
:::

::: prop
Quand on répète une expérience un **très grand** nombre de fois, la fréquence observée d’un évènement se rapproche, en général, de sa probabilité.
:::

::: attention Le hasard n’a pas de mémoire
Si une pièce équilibrée est tombée cinq fois de suite sur pile, la probabilité d’obtenir pile au lancer suivant est **toujours** $\dfrac{1}{2}$.
:::

## Exercices

### Niveau 1 · Le vocabulaire

#### Exercice {Échauffement}
Pour chaque expérience aléatoire, donner la liste des issues.
1. On lance une pièce et on regarde la face visible.
2. On tire au hasard une lettre du mot MATHS.
3. On tire une boule dans une urne contenant des boules bleues et des boules blanches, et on regarde sa couleur.

::: corrige
1. Pile ; face.
2. M ; A ; T ; H ; S.
3. Bleu ; blanc.
:::

#### Exercice Issues d’un évènement
On fait tourner une roue partagée en $12$ secteurs égaux, numérotés de $1$ à $12$. Donner les issues qui réalisent chaque évènement.
1. « Obtenir un nombre pair »
2. « Obtenir un multiple de $5$ »
3. « Obtenir un diviseur de $12$ »
4. « Obtenir un nombre strictement plus grand que $12$ »

::: corrige
1. $2$ ; $4$ ; $6$ ; $8$ ; $10$ ; $12$.
2. $5$ ; $10$.
3. $1$ ; $2$ ; $3$ ; $4$ ; $6$ ; $12$.
4. Aucune : cet évènement est impossible.
:::

#### Exercice L’échelle des probabilités
Classer ces évènements du moins probable au plus probable.
- A : « obtenir pile avec une pièce équilibrée »
- B : « obtenir $6$ avec un dé équilibré à six faces »
- C : « obtenir un nombre inférieur à $10$ avec un dé à six faces »
- D : « obtenir dix fois de suite $1$ avec un dé à six faces »
- E : « ne pas obtenir $6$ avec un dé équilibré à six faces »

::: corrige
D (presque impossible), B $\left(\dfrac{1}{6}\right)$, A $\left(\dfrac{1}{2}\right)$, E $\left(\dfrac{5}{6}\right)$, C (certain, probabilité $1$).
:::

### Niveau 2 · Calculer une probabilité

#### Exercice {Échauffement}
On lance un dé équilibré à six faces. Quelle est la probabilité d’obtenir :
1. le nombre $4$ ?
2. un nombre impair ?
3. un nombre strictement plus petit que $3$ ?
4. un nombre premier ?

::: corrige
1. $\dfrac{1}{6}$
2. Trois issues ($1$ ; $3$ ; $5$) : $\dfrac{3}{6} = \dfrac{1}{2}$.
3. Deux issues ($1$ ; $2$) : $\dfrac{2}{6} = \dfrac{1}{3}$.
4. Trois issues ($2$ ; $3$ ; $5$) : $\dfrac{3}{6} = \dfrac{1}{2}$.
:::

#### Exercice Le jeu de cartes
On tire au hasard une carte dans un jeu de $32$ cartes : $8$ cartes ($7$, $8$, $9$, $10$, valet, dame, roi, as) dans chacune des quatre couleurs (cœur, carreau, trèfle, pique). Quelle est la probabilité de tirer :
1. un roi ?
2. un cœur ?
3. le roi de cœur ?
4. une carte rouge (cœur ou carreau) ?

::: corrige
1. $\dfrac{4}{32} = \dfrac{1}{8}$
2. $\dfrac{8}{32} = \dfrac{1}{4}$
3. $\dfrac{1}{32}$
4. $\dfrac{16}{32} = \dfrac{1}{2}$
:::

#### Exercice Un mot au hasard
On choisit au hasard une lettre du mot PROBABILITE (en majuscules, sans accent).
1. Combien y a-t-il de lettres ?
2. Quelle est la probabilité d’obtenir un B ? un I ?
3. Quelle est la probabilité d’obtenir une voyelle ?

::: corrige
1. $11$ lettres.
2. Il y a deux B : $\dfrac{2}{11}$. Il y a deux I : $\dfrac{2}{11}$.
3. Les voyelles sont O, A, I, I, E : $\dfrac{5}{11}$.
:::

#### Exercice Trouver l’erreur
Une urne contient $1$ boule noire et $9$ boules blanches. Théo dit : « Il y a deux issues, noire ou blanche, donc la probabilité de tirer la noire est $\dfrac{1}{2}$. » Expliquer son erreur.

::: corrige
Les deux couleurs ne sont pas équiprobables : il y a beaucoup plus de boules blanches. Il faut raisonner sur les $10$ **boules**, qui ont toutes la même chance d’être tirées. La probabilité de tirer la noire est $\dfrac{1}{10}$.
:::

#### Exercice Deux sacs
Le sac A contient $3$ billes gagnantes sur $8$. Le sac B contient $5$ billes gagnantes sur $12$. Dans quel sac a-t-on le plus de chances de tirer une bille gagnante ?

::: corrige
$\dfrac{3}{8} = \dfrac{9}{24}$ et $\dfrac{5}{12} = \dfrac{10}{24}$. On a un peu plus de chances avec le sac B.
:::

### Niveau 3 · Expérimenter

#### Exercice Lancer un dé {Échauffement}
1. Lancer $30$ fois un dé et noter les résultats dans un tableau d’effectifs et de fréquences.
2. Comparer la fréquence de chaque issue avec sa probabilité.
3. Mettre en commun les résultats avec d’autres élèves et recommencer. Que constate-t-on ?

::: corrige
1. Les résultats dépendent des lancers. La somme des effectifs doit être $30$ et celle des fréquences $1$.
2. La probabilité de chaque issue est $\dfrac{1}{6} \approx 0{,}17$. Avec $30$ lancers, les fréquences peuvent en être assez éloignées.
3. Avec beaucoup plus de lancers, les fréquences se rapprochent en général de $0{,}17$.
:::

#### Exercice Une urne mystère
Une urne contient $10$ boules, rouges ou bleues. On tire une boule, on note sa couleur et on la **remet** dans l’urne. Voici les résultats.

| Nombre de tirages | $10$ | $100$ | $1\,000$ |
|---|---|---|---|
| Nombre de boules rouges obtenues | $5$ | $33$ | $296$ |

1. Calculer la fréquence des boules rouges dans chaque cas.
2. Combien de boules rouges l’urne contient-elle probablement ? En est-on certain ?

::: corrige
1. $5 \div 10 = 0{,}5$ ; $33 \div 100 = 0{,}33$ ; $296 \div 1\,000 = 0{,}296$.
2. Après $1\,000$ tirages, la fréquence est proche de $0{,}3$ : l’urne contient probablement $3$ boules rouges sur $10$. On ne peut pas en être absolument certain.
:::

#### Exercice Vrai ou faux
Justifier chaque réponse.
1. Si la probabilité de gagner est $\dfrac{1}{4}$, on gagne forcément une fois en quatre parties.
2. Une probabilité peut être égale à $1{,}2$.
3. Un dé équilibré a donné $6$ trois fois de suite : au lancer suivant, $6$ a moins de chances de sortir.

::: corrige
1. **Faux** : on peut perdre quatre fois, ou gagner plusieurs fois. La probabilité indique une tendance sur un très grand nombre de parties.
2. **Faux** : une probabilité est toujours comprise entre $0$ et $1$.
3. **Faux** : le dé n’a pas de mémoire, la probabilité est toujours $\dfrac{1}{6}$.
:::

### Niveau 4 · Comme au contrôle

#### Exercice La tombola {Contrôle}
Une tombola compte $200$ billets : $1$ gagne un vélo, $9$ gagnent un livre, $30$ gagnent un stylo et les autres ne gagnent rien. On achète un billet au hasard.
1. Quelle est la probabilité de gagner le vélo ?
2. Quelle est la probabilité de gagner un lot ?
3. Quelle est la probabilité de ne rien gagner ? La donner en pourcentage.

::: corrige
1. $\dfrac{1}{200} = 0{,}005$.
2. $1 + 9 + 30 = 40$ billets gagnants : $\dfrac{40}{200} = \dfrac{1}{5} = 0{,}2$.
3. $200 - 40 = 160$ billets perdants : $\dfrac{160}{200} = 0{,}8 = 80\,\%$.
:::

#### Exercice La roue {Contrôle}
Une roue équilibrée est partagée en $8$ secteurs égaux : $4$ bleus, $3$ jaunes et $1$ rouge. On l’a fait tourner $80$ fois et on a obtenu $37$ fois bleu, $32$ fois jaune et $11$ fois rouge.
1. Calculer la probabilité de chaque couleur, en écriture décimale.
2. Calculer la fréquence observée de chaque couleur.
3. Ces résultats permettent-ils d’affirmer que la roue est truquée ?

::: corrige
1. Bleu : $\dfrac{4}{8} = 0{,}5$ ; jaune : $\dfrac{3}{8} = 0{,}375$ ; rouge : $\dfrac{1}{8} = 0{,}125$.
2. Bleu : $37 \div 80 = 0{,}4625$ ; jaune : $32 \div 80 = 0{,}4$ ; rouge : $11 \div 80 = 0{,}1375$.
3. Non : les fréquences sont proches des probabilités, et de petits écarts sont normaux, surtout avec seulement $80$ essais.
:::

#### Exercice Défi
Un sac contient $6$ boules rouges et $4$ boules vertes. Combien de boules rouges faut-il **ajouter** pour que la probabilité de tirer une boule verte soit $\dfrac{1}{4}$ ?

::: corrige
Le nombre de boules vertes reste $4$. Pour que $\dfrac{4}{\text{total}} = \dfrac{1}{4}$, le total doit être $16$. Il y a $10$ boules : il faut en ajouter $6$ rouges. Vérification : $12$ rouges et $4$ vertes, $\dfrac{4}{16} = \dfrac{1}{4}$ ✓.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Tirages dans un sac 1
Calculer la probabilité demandée :
1. Sac : 8 boules jaunes, 7 vertes, 1 rouge. Probabilité de tirer une boule verte ?
2. Sac : 9 boules vertes, 3 rouges, 3 jaunes. Probabilité de tirer une boule jaune ?
3. Sac : 4 boules bleues, 5 vertes, 1 jaune. Probabilité de tirer une boule jaune ?
4. Sac : 7 boules jaunes, 3 noires, 2 vertes. Probabilité de tirer une boule jaune ?
5. Sac : 9 boules rouges, 5 noires, 4 bleues. Probabilité de tirer une boule bleue ?
6. Sac : 2 boules bleues, 2 rouges, 1 verte. Probabilité de tirer une boule bleue ?
7. Sac : 7 boules vertes, 4 noires, 3 jaunes. Probabilité de tirer une boule noire ?
8. Sac : 1 boule verte, 4 noires, 2 rouges. Probabilité de tirer une boule verte ?

::: corrige
1. $\dfrac{7}{16}$
2. $\dfrac{3}{15} = \dfrac{1}{5}$
3. $\dfrac{1}{10}$
4. $\dfrac{7}{12}$
5. $\dfrac{4}{18} = \dfrac{2}{9}$
6. $\dfrac{2}{5}$
7. $\dfrac{4}{14} = \dfrac{2}{7}$
8. $\dfrac{1}{7}$
:::

#### Exercice Tirages dans un sac 2
Calculer la probabilité demandée :
1. Sac : 5 boules noires, 9 jaunes, 8 vertes. Probabilité de tirer une boule noire ou verte ?
2. Sac : 7 boules noires, 7 rouges, 2 vertes. Probabilité de tirer une boule verte ?
3. Sac : 1 boule bleue, 7 jaunes, 6 rouges. Probabilité de tirer une boule qui n’est pas jaune ?
4. Sac : 5 boules bleues, 9 rouges, 6 noires. Probabilité de tirer une boule noire ?
5. Sac : 5 boules noires, 9 bleues, 1 rouge. Probabilité de tirer une boule qui n’est pas bleue ?
6. Sac : 8 boules noires, 4 rouges, 3 vertes. Probabilité de tirer une boule verte ?
7. Sac : 7 boules noires, 4 jaunes, 1 bleue. Probabilité de tirer une boule jaune ou bleue ?
8. Sac : 3 boules bleues, 1 verte, 9 rouges. Probabilité de tirer une boule verte ?

::: corrige
1. $\dfrac{13}{22}$
2. $\dfrac{2}{16} = \dfrac{1}{8}$
3. $\dfrac{7}{14} = \dfrac{1}{2}$
4. $\dfrac{6}{20} = \dfrac{3}{10}$
5. $\dfrac{6}{15} = \dfrac{2}{5}$
6. $\dfrac{3}{15} = \dfrac{1}{5}$
7. $\dfrac{5}{12}$
8. $\dfrac{1}{13}$
:::

#### Exercice Dés et urnes 1
Calculer la probabilité demandée, et simplifier si possible :
1. Dé équilibré à $8$ faces numérotées de $1$ à $8$. Probabilité d’obtenir un multiple de $3$ ?
2. Dé équilibré à $6$ faces numérotées de $1$ à $6$. Probabilité d’obtenir un multiple de $5$ ?
3. Dé équilibré à $20$ faces numérotées de $1$ à $20$. Probabilité d’obtenir un multiple de $5$ ?
4. Dé équilibré à $10$ faces numérotées de $1$ à $10$. Probabilité d’obtenir un nombre strictement plus grand que $5$ ?
5. Urne : $7$ boules rouges, $3$ bleues, $5$ vertes. Probabilité de tirer une boule qui n’est pas rouge ?
6. Dé équilibré à $6$ faces numérotées de $1$ à $6$. Probabilité d’obtenir un multiple de $2$ ?

::: corrige
1. $\dfrac{2}{8} = \dfrac{1}{4}$
2. $\dfrac{1}{6}$
3. $\dfrac{4}{20} = \dfrac{1}{5}$
4. $\dfrac{5}{10} = \dfrac{1}{2}$
5. $\dfrac{8}{15}$
6. $\dfrac{3}{6} = \dfrac{1}{2}$
:::

#### Exercice Dés et urnes 2
Calculer la probabilité demandée, et simplifier si possible :
1. Dé équilibré à $6$ faces numérotées de $1$ à $6$. Probabilité d’obtenir un nombre strictement plus grand que $2$ ?
2. Urne : $5$ boules rouges, $1$ bleue, $7$ vertes. Probabilité de tirer une boule qui n’est pas rouge ?
3. Dé équilibré à $20$ faces numérotées de $1$ à $20$. Probabilité d’obtenir un multiple de $4$ ?
4. Dé équilibré à $20$ faces numérotées de $1$ à $20$. Probabilité d’obtenir un nombre strictement plus grand que $16$ ?
5. Dé équilibré à $10$ faces numérotées de $1$ à $10$. Probabilité d’obtenir un nombre strictement plus grand que $6$ ?
6. Dé équilibré à $8$ faces numérotées de $1$ à $8$. Probabilité d’obtenir un multiple de $5$ ?

::: corrige
1. $\dfrac{4}{6} = \dfrac{2}{3}$
2. $\dfrac{8}{13}$
3. $\dfrac{5}{20} = \dfrac{1}{4}$
4. $\dfrac{4}{20} = \dfrac{1}{5}$
5. $\dfrac{4}{10} = \dfrac{2}{5}$
6. $\dfrac{1}{8}$
:::
