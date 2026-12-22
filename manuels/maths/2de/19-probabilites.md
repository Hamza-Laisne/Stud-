---
titre: Probabilités
niveau: 2de
matiere: maths
numero: 19
objectifs: Modéliser une expérience aléatoire | Calculer une probabilité | Utiliser la réunion, l’intersection et l’évènement contraire | Comparer une fréquence observée et une probabilité
---

## Le cours

### 1. Univers et évènements

::: def
- Une **expérience aléatoire** est une expérience dont on ne peut pas prévoir le résultat. Chaque résultat possible est une **issue**.
- L’**univers**, noté $\Omega$, est l’ensemble de toutes les issues.
- Un **évènement** est une partie de l’univers. Il est réalisé quand l’issue obtenue est dans cette partie.
:::

::: exemple
On lance un dé à six faces. $\Omega = \{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 5 \,;\, 6\}$. L’évènement $A$ « obtenir un nombre pair » est $A = \{2 \,;\, 4 \,;\, 6\}$.
:::

### 2. Loi de probabilité

::: def
Définir une **loi de probabilité**, c’est associer à chaque issue un nombre compris entre $0$ et $1$, de sorte que la somme de tous ces nombres soit égale à $1$.

La probabilité d’un évènement est la somme des probabilités des issues qui le composent.
:::

::: prop Équiprobabilité
Quand toutes les issues ont la même probabilité, on dit qu’il y a **équiprobabilité**. Alors :
$$P(A) = \dfrac{\text{nombre d’issues de } A}{\text{nombre total d’issues}}$$
:::

::: prop Loi des grands nombres
Quand on répète un grand nombre de fois une expérience aléatoire, de façon indépendante, la **fréquence observée** d’un évènement se rapproche, en général, de sa **probabilité**.
:::

::: astuce Deux façons de choisir un modèle
- Avec une hypothèse : le dé est équilibré, les cartes sont bien mélangées… On choisit l’équiprobabilité.
- Avec des observations : on répète l’expérience un grand nombre de fois et on prend les fréquences observées comme probabilités.
:::

### 3. Opérations sur les évènements

::: def
$A$ et $B$ sont deux évènements.
- $\overline{A}$ est l’**évènement contraire** de $A$ : il est réalisé quand $A$ ne l’est pas.
- $A \cap B$ est réalisé quand $A$ **et** $B$ sont réalisés tous les deux.
- $A \cup B$ est réalisé quand $A$ **ou** $B$ est réalisé (au moins l’un des deux).
- $A$ et $B$ sont **incompatibles** si $A \cap B = \varnothing$ : ils ne peuvent pas être réalisés en même temps.
:::

::: prop
$$P\left(\overline{A}\right) = 1 - P(A)$$
$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$
Si $A$ et $B$ sont incompatibles, $P(A \cup B) = P(A) + P(B)$.
:::

::: exemple
On tire une carte au hasard dans un jeu de $32$ cartes. $A$ : « la carte est un cœur » ; $B$ : « la carte est un roi ».

$P(A) = \dfrac{8}{32}$, $P(B) = \dfrac{4}{32}$ et $P(A \cap B) = \dfrac{1}{32}$ (le roi de cœur).

$P(A \cup B) = \dfrac{8}{32} + \dfrac{4}{32} - \dfrac{1}{32} = \dfrac{11}{32}$
:::

### 4. Dénombrer

::: methode Choisir la bonne représentation
Pour trouver toutes les issues, on utilise un **tableau à double entrée** (deux épreuves), un **arbre** (plusieurs épreuves), un **tableau croisé** ou un **diagramme** (deux caractères).
:::

::: exemple Somme de deux dés
On lance deux dés équilibrés et on ajoute les deux nombres. Le tableau donne les $36$ cas équiprobables.

| + | 1 | 2 | 3 | 4 | 5 | 6 |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **1** | 2 | 3 | 4 | 5 | 6 | 7 |
| **2** | 3 | 4 | 5 | 6 | 7 | 8 |
| **3** | 4 | 5 | 6 | 7 | 8 | 9 |
| **4** | 5 | 6 | 7 | 8 | 9 | 10 |
| **5** | 6 | 7 | 8 | 9 | 10 | 11 |
| **6** | 7 | 8 | 9 | 10 | 11 | 12 |

La somme $7$ apparaît $6$ fois : sa probabilité est $\dfrac{6}{36} = \dfrac{1}{6}$. La somme $12$ apparaît une fois : sa probabilité est $\dfrac{1}{36}$.
:::

## Exercices

### Niveau 1 · Calculer une probabilité

#### Exercice {Échauffement}
Une urne contient $5$ boules rouges, $3$ boules bleues et $2$ boules vertes, indiscernables au toucher. On tire une boule au hasard.
1. Quelle est la probabilité de tirer une boule bleue ?
2. Quelle est la probabilité de ne pas tirer une boule rouge ?
3. Quelle est la probabilité de tirer une boule rouge ou verte ?

::: corrige
Il y a $10$ boules et les tirages sont équiprobables.
1. $\dfrac{3}{10}$
2. $1 - \dfrac{5}{10} = \dfrac{1}{2}$
3. $\dfrac{5 + 2}{10} = \dfrac{7}{10}$
:::

#### Exercice Un dé truqué
Un dé est truqué. Voici sa loi de probabilité.

| Issue | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Probabilité | $0{,}1$ | $0{,}15$ | $0{,}1$ | $0{,}15$ | $0{,}2$ | $p$ |

1. Calculer $p$.
2. Calculer la probabilité d’obtenir un nombre pair.
3. Calculer la probabilité d’obtenir au moins $3$.

::: corrige
1. La somme des probabilités est $1$ : $p = 1 - 0{,}7 = 0{,}3$.
2. $0{,}15 + 0{,}15 + 0{,}3 = 0{,}6$
3. $0{,}1 + 0{,}15 + 0{,}2 + 0{,}3 = 0{,}75$
:::

#### Exercice Les jetons
On choisit au hasard un jeton parmi $20$ jetons numérotés de $1$ à $20$. On considère les évènements $A$ : « le numéro est un multiple de $3$ » et $B$ : « le numéro est supérieur ou égal à $15$ ».
1. Écrire la liste des issues de $A$, de $B$, de $A \cap B$ et de $A \cup B$.
2. Calculer $P(A)$, $P(B)$, $P(A \cap B)$ et $P(A \cup B)$.
3. Vérifier la formule du cours.

::: corrige
1. $A = \{3 \,;\, 6 \,;\, 9 \,;\, 12 \,;\, 15 \,;\, 18\}$ ; $B = \{15 \,;\, 16 \,;\, 17 \,;\, 18 \,;\, 19 \,;\, 20\}$ ; $A \cap B = \{15 \,;\, 18\}$ ; $A \cup B = \{3 \,;\, 6 \,;\, 9 \,;\, 12 \,;\, 15 \,;\, 16 \,;\, 17 \,;\, 18 \,;\, 19 \,;\, 20\}$.
2. $P(A) = \dfrac{6}{20}$ ; $P(B) = \dfrac{6}{20}$ ; $P(A \cap B) = \dfrac{2}{20}$ ; $P(A \cup B) = \dfrac{10}{20}$.
3. $\dfrac{6}{20} + \dfrac{6}{20} - \dfrac{2}{20} = \dfrac{10}{20}$ : la formule est vérifiée.
:::

### Niveau 2 · Contraire, réunion, intersection

#### Exercice Avec la formule {Échauffement}
1. $P(A) = 0{,}35$. Calculer $P\left(\overline{A}\right)$.
2. $P(A) = 0{,}5$, $P(B) = 0{,}4$ et $P(A \cap B) = 0{,}2$. Calculer $P(A \cup B)$.
3. $P(A) = 0{,}6$, $P(B) = 0{,}3$ et $P(A \cup B) = 0{,}8$. Calculer $P(A \cap B)$.
4. $A$ et $B$ sont incompatibles, $P(A) = 0{,}25$ et $P(A \cup B) = 0{,}7$. Calculer $P(B)$.

::: corrige
1. $1 - 0{,}35 = 0{,}65$
2. $0{,}5 + 0{,}4 - 0{,}2 = 0{,}7$
3. $P(A \cap B) = 0{,}6 + 0{,}3 - 0{,}8 = 0{,}1$
4. $P(B) = 0{,}7 - 0{,}25 = 0{,}45$
:::

#### Exercice Traduire un évènement
On choisit un élève au hasard. $S$ : « il fait du sport » ; $M$ : « il fait de la musique ». Écrire chaque évènement avec les symboles $\cap$, $\cup$ et la barre.
1. L’élève fait du sport et de la musique.
2. L’élève ne fait pas de musique.
3. L’élève fait du sport, mais pas de musique.
4. L’élève fait au moins une des deux activités.
5. L’élève ne fait ni sport ni musique.

::: corrige
1. $S \cap M$
2. $\overline{M}$
3. $S \cap \overline{M}$
4. $S \cup M$
5. $\overline{S} \cap \overline{M}$, ou $\overline{S \cup M}$
:::

#### Exercice Un diagramme
Parmi $50$ élèves, $28$ étudient l’espagnol ($E$), $19$ suivent l’option théâtre ($T$) et $8$ font les deux.
1. Représenter la situation par un diagramme (deux ensembles qui se coupent) et indiquer l’effectif de chaque zone.
2. On choisit un élève au hasard. Calculer $P(E \cap T)$, $P(E \cup T)$ et $P\left(\overline{E} \cap \overline{T}\right)$.

::: corrige
1. Espagnol seulement : $28 - 8 = 20$. Théâtre seulement : $19 - 8 = 11$. Ni l’un ni l’autre : $50 - 20 - 8 - 11 = 11$.

<figure class="fig"><svg viewBox="0 0 280 158" width="280" height="158" font-family="Inter"><rect x="4" y="4" width="272" height="150" rx="10" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><text x="20.0" y="24.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">Ω</text><circle cx="112" cy="84" r="52" fill="#2F5BFF" fill-opacity=".13" stroke="#2F5BFF" stroke-width="1.8"/><text x="68.0" y="38.0" fill="#2F5BFF" font-size="15" text-anchor="middle" font-weight="700">E</text><circle cx="168" cy="84" r="52" fill="#FF5A4E" fill-opacity=".13" stroke="#FF5A4E" stroke-width="1.8"/><text x="212.0" y="38.0" fill="#FF5A4E" font-size="15" text-anchor="middle" font-weight="700">T</text><text x="86.0" y="89.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">20</text><text x="140.0" y="89.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">8</text><text x="194.0" y="89.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">11</text><text x="252.0" y="142.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">11</text></svg></figure>


2. $P(E \cap T) = \dfrac{8}{50} = 0{,}16$ ; $P(E \cup T) = \dfrac{39}{50} = 0{,}78$ ; $P\left(\overline{E} \cap \overline{T}\right) = \dfrac{11}{50} = 0{,}22$.
:::

### Niveau 3 · Dénombrer

#### Exercice Trois pièces {Échauffement}
On lance trois fois de suite une pièce équilibrée. On note P pour pile et F pour face.
1. Avec un arbre, écrire la liste de toutes les issues.
2. Calculer la probabilité d’obtenir exactement deux fois pile.
3. Calculer la probabilité d’obtenir au moins une fois face.

::: corrige
1. L’arbre donne $8$ issues équiprobables : PPP, PPF, PFP, PFF, FPP, FPF, FFP, FFF.

<figure class="fig"><svg viewBox="0 0 316 198" width="316" height="198" font-family="Inter"><text x="281.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">P</text><text x="281.0" y="49.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><text x="185.0" y="38.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">P</text><text x="281.0" y="71.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">P</text><text x="281.0" y="93.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><text x="185.0" y="82.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><text x="89.0" y="60.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">P</text><text x="281.0" y="115.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">P</text><text x="281.0" y="137.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><text x="185.0" y="126.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">P</text><text x="281.0" y="159.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">P</text><text x="281.0" y="181.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><text x="185.0" y="170.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><text x="89.0" y="148.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><line x1="14.0" y1="99.0" x2="83.0" y2="55.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="14.0" y1="99.0" x2="83.0" y2="143.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="206.0" y1="33.0" x2="275.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="206.0" y1="33.0" x2="275.0" y2="44.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="206.0" y1="77.0" x2="275.0" y2="66.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="206.0" y1="77.0" x2="275.0" y2="88.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="110.0" y1="55.0" x2="179.0" y2="33.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="110.0" y1="55.0" x2="179.0" y2="77.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="206.0" y1="121.0" x2="275.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="206.0" y1="121.0" x2="275.0" y2="132.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="206.0" y1="165.0" x2="275.0" y2="154.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="206.0" y1="165.0" x2="275.0" y2="176.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="110.0" y1="143.0" x2="179.0" y2="121.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="110.0" y1="143.0" x2="179.0" y2="165.0" stroke="#0A0F1F" stroke-width="1.5"/></svg></figure>


2. PPF, PFP et FPP : $\dfrac{3}{8}$.
3. C’est le contraire de « obtenir trois fois pile » : $1 - \dfrac{1}{8} = \dfrac{7}{8}$.
:::

#### Exercice Deux dés
On lance deux dés équilibrés et on ajoute les deux nombres. Utiliser le tableau du cours.
1. Calculer la probabilité d’obtenir une somme égale à $5$.
2. Calculer la probabilité d’obtenir une somme supérieure ou égale à $10$.
3. Quelle somme a la plus grande probabilité ?
4. Calculer la probabilité d’obtenir un double.

::: corrige
1. La somme $5$ apparaît $4$ fois : $\dfrac{4}{36} = \dfrac{1}{9}$.
2. $10$ apparaît $3$ fois, $11$ deux fois et $12$ une fois : $\dfrac{6}{36} = \dfrac{1}{6}$.
3. La somme $7$, avec une probabilité de $\dfrac{1}{6}$.
4. Il y a $6$ doubles : $\dfrac{6}{36} = \dfrac{1}{6}$.
:::

#### Exercice Un code
Un cadenas a un code formé d’une lettre choisie parmi A, B, C, D, suivie d’un chiffre de $1$ à $5$. On choisit un code au hasard.
1. Combien y a-t-il de codes possibles ?
2. Calculer la probabilité que le code contienne la lettre A.
3. Calculer la probabilité que le code contienne la lettre A ou le chiffre $5$.

::: corrige
1. $4 \times 5 = 20$ codes
2. $5$ codes contiennent A : $\dfrac{5}{20} = \dfrac{1}{4}$.
3. $5$ codes contiennent A, $4$ contiennent $5$ et un seul (A5) contient les deux : $\dfrac{5 + 4 - 1}{20} = \dfrac{8}{20} = \dfrac{2}{5}$.
:::

### Niveau 4 · Problèmes

#### Exercice Fréquences observées {Algorithmique}
Le programme simule `n` lancers d’un dé équilibré et compte les $6$.

```
from random import randint

def frequence(n):
    c = 0
    for i in range(n):
        d = randint(1, 6)
        if d == 6:
            c = c + 1
    return c / n
```

`randint(1, 6)` donne un entier au hasard entre $1$ et $6$ compris.
1. À quoi sert la variable `c` ?
2. On exécute `frequence(10)` et on obtient $0{,}3$. Combien de $6$ sont sortis ?
3. On exécute `frequence(100000)` plusieurs fois. De quelle valeur les résultats sont-ils proches ? Pourquoi ?
4. Deux exécutions de `frequence(100000)` donnent-elles forcément le même résultat ?

::: corrige
1. Elle compte le nombre de $6$ obtenus.
2. $0{,}3 \times 10 = 3$ : trois $6$ sont sortis.
3. De $\dfrac{1}{6} \approx 0{,}167$. D’après la loi des grands nombres, la fréquence se rapproche de la probabilité quand le nombre de lancers est grand.
4. Non : les lancers sont aléatoires. Les résultats sont proches, mais en général différents.
:::

#### Exercice Une punaise
On lance une punaise. Elle peut tomber la pointe en l’air ou la pointe sur le côté. Des élèves ont noté leurs résultats.

| Nombre de lancers | $10$ | $100$ | $1\,000$ | $5\,000$ |
|:-:|:-:|:-:|:-:|:-:|
| Pointe en l’air | $8$ | $57$ | $618$ | $3\,060$ |

1. Calculer la fréquence de « pointe en l’air » pour chaque nombre de lancers.
2. Peut-on utiliser l’équiprobabilité ?
3. Quelle valeur, arrondie au centième, peut-on proposer pour la probabilité de « pointe en l’air » ?

::: corrige
1. $0{,}8$ ; $0{,}57$ ; $0{,}618$ ; $0{,}612$
2. Non : après $5\,000$ lancers, la fréquence est encore loin de $0{,}5$.
3. On prend la fréquence obtenue avec le plus grand nombre de lancers : environ $0{,}61$.
:::

#### Exercice Le jeu
Pour participer à un jeu, on mise $2$ €. On lance ensuite deux dés équilibrés. Si on obtient un double $6$, on reçoit $20$ €. Si on obtient un autre double, on reçoit $5$ €. Sinon, on ne reçoit rien.
1. Calculer la probabilité de recevoir $20$ €, puis celle de recevoir $5$ €.
2. On joue $360$ fois. En moyenne, combien d’argent peut-on s’attendre à recevoir au total ? Combien a-t-on misé ?
3. Le jeu est-il favorable au joueur ?

::: corrige
1. Double $6$ : $\dfrac{1}{36}$. Autre double : $\dfrac{5}{36}$.
2. Sur $360$ parties, on peut s’attendre à environ $10$ doubles $6$ et $50$ autres doubles : $10 \times 20 + 50 \times 5 = 450$ €. On a misé $360 \times 2 = 720$ €.
3. Non : en moyenne, on perd de l’argent.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
Un sac contient $24$ jetons. Chaque jeton a une couleur et une forme.

| | Rond | Carré | Total |
|:-:|:-:|:-:|:-:|
| Jaune | $6$ | $4$ | $10$ |
| Noir | $5$ | $9$ | $14$ |
| Total | $11$ | $13$ | $24$ |

On tire un jeton au hasard. $J$ : « le jeton est jaune » ; $R$ : « le jeton est rond ».
1. Calculer $P(J)$ et $P(R)$.
2. Décrire par une phrase l’évènement $J \cap R$ et calculer sa probabilité.
3. Calculer $P(J \cup R)$ de deux façons.
4. Décrire par une phrase l’évènement $\overline{J \cup R}$ et calculer sa probabilité.

::: corrige
1. $P(J) = \dfrac{10}{24} = \dfrac{5}{12}$ et $P(R) = \dfrac{11}{24}$.
2. « Le jeton est jaune et rond » : $P(J \cap R) = \dfrac{6}{24} = \dfrac{1}{4}$.
3. Avec la formule : $\dfrac{10}{24} + \dfrac{11}{24} - \dfrac{6}{24} = \dfrac{15}{24} = \dfrac{5}{8}$. En comptant : $6 + 4 + 5 = 15$ jetons, soit $\dfrac{15}{24}$.
4. « Le jeton n’est ni jaune ni rond », c’est-à-dire « le jeton est noir et carré » : $\dfrac{9}{24} = \dfrac{3}{8}$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Un dé à quatre faces, numérotées de $1$ à $4$, est équilibré. On le lance deux fois et on note la somme des deux numéros. Construire un tableau à double entrée des sommes.
2. Calculer la probabilité d’obtenir une somme égale à $5$, puis une somme supérieure ou égale à $7$.
3. $A$ et $B$ sont deux évènements tels que $P(A) = 0{,}4$, $P(B) = 0{,}5$ et $P(A \cap B) = 0{,}15$. Calculer $P(A \cup B)$, puis $P\left(\overline{A \cup B}\right)$.
4. Un dé truqué à six faces donne les probabilités suivantes. Calculer $P(6)$, puis la probabilité d’obtenir un nombre pair.

| Issue | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Probabilité | $0{,}1$ | $0{,}15$ | $0{,}2$ | $0{,}15$ | $0{,}1$ | |

::: corrige
1. Le tableau :

| $+$ | $1$ | $2$ | $3$ | $4$ |
|:-:|:-:|:-:|:-:|:-:|
| $1$ | $2$ | $3$ | $4$ | $5$ |
| $2$ | $3$ | $4$ | $5$ | $6$ |
| $3$ | $4$ | $5$ | $6$ | $7$ |
| $4$ | $5$ | $6$ | $7$ | $8$ |

2. Il y a $16$ cases équiprobables. La somme $5$ apparaît $4$ fois : $\dfrac{4}{16} = \dfrac{1}{4}$. Une somme supérieure ou égale à $7$ apparaît $3$ fois : $\dfrac{3}{16}$.
3. $P(A \cup B) = 0{,}4 + 0{,}5 - 0{,}15 = 0{,}75$ et $P\left(\overline{A \cup B}\right) = 1 - 0{,}75 = 0{,}25$.
4. La somme des probabilités est $1$ : $P(6) = 1 - (0{,}1 + 0{,}15 + 0{,}2 + 0{,}15 + 0{,}1) = 0{,}3$. Nombre pair : $0{,}15 + 0{,}15 + 0{,}3 = 0{,}6$.
:::

#### Exercice Défi {Approfondissement}
On lance un dé équilibré quatre fois de suite.
1. Combien y a-t-il d’issues possibles ?
2. Combien d’entre elles ne contiennent aucun $6$ ?
3. En déduire la probabilité d’obtenir au moins un $6$. Arrondir à $0{,}001$ près. Est-elle supérieure à $\dfrac{1}{2}$ ?

::: corrige
1. $6^4 = 1\,296$ issues équiprobables.
2. $5^4 = 625$ : il y a $5$ possibilités à chaque lancer.
3. $1 - \dfrac{625}{1\,296} = \dfrac{671}{1\,296} \approx 0{,}518$. Oui, elle est un peu supérieure à $\dfrac{1}{2}$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Avec la formule de la réunion
Calculer la probabilité demandée.
1. $P(A) = 0{,}71$, $P(A \cap B) = 0{,}11$ et $P(A \cup B) = 0{,}84$. $P(B)$ ?
2. $P(A) = 0{,}62$, $P(B) = 0{,}36$ et $P(A \cup B) = 0{,}78$. $P(A \cap B)$ ?
3. $P(A) = 0{,}47$, $P(B) = 0{,}38$ et $P(A \cup B) = 0{,}59$. $P(A \cap B)$ ?
4. $P(B) = 0{,}54$, $P(A \cap B) = 0{,}39$ et $P(A \cup B) = 0{,}71$. $P(A)$ ?
5. $P(A) = 0{,}44$, $P(A \cap B) = 0{,}4$ et $P(A \cup B) = 0{,}47$. $P(B)$ ?
6. $P(A) = 0{,}29$, $P(B) = 0{,}58$ et $P(A \cap B) = 0{,}12$. $P(A \cup B)$ ?
7. $P(A) = 0{,}31$, $P(A \cap B) = 0{,}09$ et $P(A \cup B) = 0{,}48$. $P(B)$ ?
8. $P(A) = 0{,}79$, $P(A \cap B) = 0{,}26$ et $P(A \cup B) = 0{,}83$. $P(B)$ ?
9. $P(A) = 0{,}53$, $P(B) = 0{,}38$ et $P(A \cup B) = 0{,}61$. $P(A \cap B)$ ?
10. $P(B) = 0{,}37$, $P(A \cap B) = 0{,}08$ et $P(A \cup B) = 0{,}62$. $P(A)$ ?

::: corrige
1. $P(B) = 0{,}84 + 0{,}11 - 0{,}71 = 0{,}24$
2. $P(A \cap B) = 0{,}62 + 0{,}36 - 0{,}78 = 0{,}2$
3. $P(A \cap B) = 0{,}47 + 0{,}38 - 0{,}59 = 0{,}26$
4. $P(A) = 0{,}71 + 0{,}39 - 0{,}54 = 0{,}56$
5. $P(B) = 0{,}47 + 0{,}4 - 0{,}44 = 0{,}43$
6. $P(A \cup B) = 0{,}29 + 0{,}58 - 0{,}12 = 0{,}75$
7. $P(B) = 0{,}48 + 0{,}09 - 0{,}31 = 0{,}26$
8. $P(B) = 0{,}83 + 0{,}26 - 0{,}79 = 0{,}3$
9. $P(A \cap B) = 0{,}53 + 0{,}38 - 0{,}61 = 0{,}3$
10. $P(A) = 0{,}62 + 0{,}08 - 0{,}37 = 0{,}33$
:::
