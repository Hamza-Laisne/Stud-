---
titre: Ensembles, logique et raisonnement
niveau: 1re spécialité
matiere: maths
numero: 15
objectifs: Utiliser le vocabulaire des ensembles | Écrire une réciproque, une contraposée, une négation | Reconnaître une condition nécessaire ou suffisante | Choisir un type de raisonnement
---

## Le cours

### 1. Ensembles

::: def
- $x \in E$ signifie que $x$ est un **élément** de l’ensemble $E$ ; $x \notin E$ signifie le contraire.
- $\varnothing$ est l’**ensemble vide** : il n’a aucun élément.
- $A \subset E$ ($A$ est **inclus** dans $E$, ou $A$ est un **sous-ensemble** de $E$) signifie que tous les éléments de $A$ sont dans $E$.
- $A \cap B$ est l’**intersection** : les éléments qui sont dans $A$ **et** dans $B$.
- $A \cup B$ est la **réunion** : les éléments qui sont dans $A$ **ou** dans $B$, donc dans au moins un des deux.
- Si $A \subset E$, le **complémentaire** de $A$ dans $E$, noté $\overline{A}$ ou $E \setminus A$, est l’ensemble des éléments de $E$ qui ne sont pas dans $A$.
- Le **cardinal** d’un ensemble fini $A$, noté $\mathrm{Card}(A)$, est son nombre d’éléments.
:::

::: attention
Ne pas confondre $\in$ et $\subset$ : on écrit $3 \in \{1 \,;\, 3 \,;\, 5\}$, mais $\{3\} \subset \{1 \,;\, 3 \,;\, 5\}$.
:::

::: prop Cardinal d’une réunion
Si $A$ et $B$ sont deux ensembles finis : $\mathrm{Card}(A \cup B) = \mathrm{Card}(A) + \mathrm{Card}(B) - \mathrm{Card}(A \cap B)$.
:::

<figure class="fig"><svg viewBox="0 0 280 158" width="280" height="158" font-family="Inter"><rect x="4" y="4" width="272" height="150" rx="10" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><text x="20.0" y="24.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">E</text><circle cx="112" cy="84" r="52" fill="#2F5BFF" fill-opacity=".13" stroke="#2F5BFF" stroke-width="1.8"/><text x="68.0" y="38.0" fill="#2F5BFF" font-size="15" text-anchor="middle" font-weight="700">A</text><circle cx="168" cy="84" r="52" fill="#FF5A4E" fill-opacity=".13" stroke="#FF5A4E" stroke-width="1.8"/><text x="212.0" y="38.0" fill="#FF5A4E" font-size="15" text-anchor="middle" font-weight="700">B</text><text x="86.0" y="89.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">7</text><text x="140.0" y="89.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">5</text><text x="194.0" y="89.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">9</text><text x="252.0" y="142.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">4</text></svg></figure>


Sur ce schéma, chaque nombre indique combien d’éléments contient la zone. $\mathrm{Card}(A) = 12$, $\mathrm{Card}(B) = 14$, $\mathrm{Card}(A \cap B) = 5$, $\mathrm{Card}(A \cup B) = 21$ et $\mathrm{Card}(E) = 25$.

### 2. Couples et produit cartésien

::: def
Un **couple** $(x \,;\, y)$ est formé de deux éléments donnés dans un **ordre** précis : $(2 \,;\, 5)$ et $(5 \,;\, 2)$ sont deux couples différents.

Le **produit cartésien** $A \times B$ est l’ensemble de tous les couples $(x \,;\, y)$ avec $x \in A$ et $y \in B$.
:::

::: exemple
$A = \{1 \,;\, 2\}$ et $B = \{a \,;\, b \,;\, c\}$ : $A \times B = \{(1 \,;\, a) \,;\, (1 \,;\, b) \,;\, (1 \,;\, c) \,;\, (2 \,;\, a) \,;\, (2 \,;\, b) \,;\, (2 \,;\, c)\}$.

Il y a $2 \times 3 = 6$ couples. En général, si $A$ et $B$ sont finis, $\mathrm{Card}(A \times B) = \mathrm{Card}(A) \times \mathrm{Card}(B)$.
:::

### 3. Implication, réciproque, contraposée, équivalence

::: def
$P$ et $Q$ sont deux propositions.
- **Implication** : « si $P$, alors $Q$ », notée $P \Rightarrow Q$.
- **Réciproque** : « si $Q$, alors $P$ ». Elle peut être fausse même si l’implication est vraie.
- **Contraposée** : « si non $Q$, alors non $P$ ». Elle a **toujours** la même valeur de vérité que l’implication.
- **Équivalence** : $P \Leftrightarrow Q$ signifie que $P \Rightarrow Q$ et $Q \Rightarrow P$ sont vraies.
:::

::: exemple
Implication : « si $x = 3$, alors $x^2 = 9$ ». Elle est vraie.
- Réciproque : « si $x^2 = 9$, alors $x = 3$ ». Elle est fausse : $-3$ est un contre-exemple.
- Contraposée : « si $x^2 \neq 9$, alors $x \neq 3$ ». Elle est vraie.
:::

::: def Condition nécessaire, condition suffisante
Si $P \Rightarrow Q$ est vraie :
- $P$ est une **condition suffisante** pour $Q$ : il suffit que $P$ soit vraie pour que $Q$ le soit ;
- $Q$ est une **condition nécessaire** pour $P$ : $P$ ne peut pas être vraie si $Q$ est fausse.
:::

### 4. Quantificateurs et négation

::: def
« Pour tout $x$ de $E$ » et « il existe un $x$ dans $E$ » sont des **quantificateurs**. On les note parfois $\forall$ (pour tout) et $\exists$ (il existe).
:::

::: prop Négation
| Proposition | Négation |
|---|---|
| $P$ et $Q$ | (non $P$) ou (non $Q$) |
| $P$ ou $Q$ | (non $P$) et (non $Q$) |
| Pour tout $x$, $P(x)$ | Il existe $x$ tel que non $P(x)$ |
| Il existe $x$ tel que $P(x)$ | Pour tout $x$, non $P(x)$ |
| Si $P$, alors $Q$ | $P$ et (non $Q$) |
:::

::: exemple
- La négation de $x \leqslant 4$ est $x > 4$.
- La négation de « pour tout réel $x$, $x^2 > 0$ » est « il existe un réel $x$ tel que $x^2 \leqslant 0$ ». Cette négation est vraie, avec $x = 0$ : la première proposition est donc fausse.
:::

### 5. Les types de raisonnement

::: methode Choisir un raisonnement
- **Contre-exemple** : pour montrer qu’une proposition « pour tout… » est fausse, un seul exemple qui ne marche pas suffit.
- **Raisonnement direct** : on part de $P$ et on arrive à $Q$.
- **Contraposée** : pour montrer $P \Rightarrow Q$, on montre (non $Q$) $\Rightarrow$ (non $P$).
- **Disjonction de cas** : on traite séparément tous les cas possibles.
- **Absurde** : on suppose que la proposition est fausse et on arrive à une contradiction.
:::

::: exemple Contraposée
« Si $n^2$ est pair, alors $n$ est pair », pour $n$ entier. On montre la contraposée : si $n$ est impair, alors $n^2$ est impair. En effet, $n = 2k + 1$ avec $k$ entier donne $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, qui est impair.
:::

::: exemple Disjonction de cas
« Pour tout entier $n$, $n(n + 1)$ est pair. » Si $n$ est pair, le produit est pair. Si $n$ est impair, alors $n + 1$ est pair, donc le produit est pair. Tous les cas sont traités.
:::

::: exemple Absurde
« $\sqrt{2}$ est irrationnel. » On suppose le contraire : $\sqrt{2} = \dfrac{p}{q}$, où la fraction est irréductible. Alors $p^2 = 2q^2$ est pair, donc $p$ est pair : $p = 2k$. On obtient $4k^2 = 2q^2$, donc $q^2 = 2k^2$ est pair et $q$ est pair. La fraction n’est pas irréductible : c’est une contradiction.
:::

## Exercices

### Niveau 1 · Ensembles

#### Exercice {Échauffement}
$E = \{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 5 \,;\, 6 \,;\, 7 \,;\, 8\}$, $A = \{1 \,;\, 2 \,;\, 3 \,;\, 6\}$ et $B = \{2 \,;\, 4 \,;\, 6 \,;\, 8\}$. Écrire en extension, c’est-à-dire en donnant la liste des éléments :
1. $A \cap B$
2. $A \cup B$
3. $\overline{A}$
4. $\overline{A} \cap B$
5. $\overline{A \cup B}$

::: corrige
1. $\{2 \,;\, 6\}$
2. $\{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 6 \,;\, 8\}$
3. $\{4 \,;\, 5 \,;\, 7 \,;\, 8\}$
4. $\{4 \,;\, 8\}$
5. $\{5 \,;\, 7\}$
:::

#### Exercice Le bon symbole {Échauffement}
Recopier et compléter avec $\in$, $\notin$, $\subset$ ou $\not\subset$.
1. $-4 \dots \mathbb{N}$
2. $\mathbb{N} \dots \mathbb{Z}$
3. $\{0 \,;\, 1\} \dots [0 \,;\, 1]$
4. $\dfrac{1}{3} \dots \mathbb{Q}$
5. $[0 \,;\, 3] \dots [1 \,;\, 5]$
6. $\varnothing \dots \{2\}$

::: corrige
1. $-4 \notin \mathbb{N}$
2. $\mathbb{N} \subset \mathbb{Z}$
3. $\{0 \,;\, 1\} \subset [0 \,;\, 1]$
4. $\dfrac{1}{3} \in \mathbb{Q}$
5. $[0 \,;\, 3] \not\subset [1 \,;\, 5]$ : par exemple, $0$ n’est pas dans $[1 \,;\, 5]$.
6. $\varnothing \subset \{2\}$ : l’ensemble vide est inclus dans tous les ensembles.
:::

#### Exercice Compter avec un schéma
Dans une classe de $32$ élèves, $18$ font du sport en club, $12$ font de la musique et $7$ font les deux.
1. Combien d’élèves font du sport ou de la musique ?
2. Combien ne font ni l’un ni l’autre ?
3. Combien font de la musique, mais pas de sport en club ?

::: corrige
On note $S$ l’ensemble des élèves qui font du sport en club et $M$ l’ensemble de ceux qui font de la musique.
1. $\mathrm{Card}(S \cup M) = 18 + 12 - 7 = 23$
2. $32 - 23 = 9$
3. $12 - 7 = 5$
:::

#### Exercice Couples
$A = \{0 \,;\, 1 \,;\, 2\}$ et $B = \{1 \,;\, 3\}$.
1. Écrire tous les éléments de $A \times B$, puis tous ceux de $B \times A$.
2. A-t-on $A \times B = B \times A$ ?
3. Combien d’éléments $A \times B$ et $B \times A$ ont-ils en commun ?
4. On lance un dé à six faces, puis une pièce. Écrire l’univers comme un produit cartésien et donner son cardinal.

::: corrige
1. $A \times B = \{(0 \,;\, 1) \,;\, (0 \,;\, 3) \,;\, (1 \,;\, 1) \,;\, (1 \,;\, 3) \,;\, (2 \,;\, 1) \,;\, (2 \,;\, 3)\}$ et $B \times A = \{(1 \,;\, 0) \,;\, (1 \,;\, 1) \,;\, (1 \,;\, 2) \,;\, (3 \,;\, 0) \,;\, (3 \,;\, 1) \,;\, (3 \,;\, 2)\}$.
2. Non : par exemple, $(0 \,;\, 1)$ est dans $A \times B$, mais pas dans $B \times A$.
3. Un seul : $(1 \,;\, 1)$.
4. $\Omega = \{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 5 \,;\, 6\} \times \{\text{pile} \,;\, \text{face}\}$ et $\mathrm{Card}(\Omega) = 6 \times 2 = 12$.
:::

### Niveau 2 · Logique

#### Exercice Réciproque et contraposée {Échauffement}
Pour chaque implication, dire si elle est vraie, puis écrire sa réciproque et dire si cette réciproque est vraie.
1. Si $x > 5$, alors $x > 2$. ($x$ est un réel.)
2. Si un quadrilatère est un losange, alors ses diagonales sont perpendiculaires.
3. Si un entier est divisible par $6$, alors il est divisible par $2$ et par $3$.
4. Si $ab = 0$, alors $a = 0$ ou $b = 0$. ($a$ et $b$ sont des réels.)

::: corrige
1. Vraie. Réciproque : « si $x > 2$, alors $x > 5$ ». Fausse : $x = 3$.
2. Vraie. Réciproque : « si les diagonales d’un quadrilatère sont perpendiculaires, alors c’est un losange ». Fausse : un cerf-volant non losange.
3. Vraie. Réciproque : « si un entier est divisible par $2$ et par $3$, alors il est divisible par $6$ ». Vraie.
4. Vraie. Réciproque : « si $a = 0$ ou $b = 0$, alors $ab = 0$ ». Vraie.
:::

#### Exercice Écrire une contraposée
Écrire la contraposée de chaque implication.
1. Si $f'(x) > 0$ pour tout $x$ de $I$, alors $f$ est strictement croissante sur $I$.
2. Si $x \geqslant 1$, alors $x^2 \geqslant 1$. ($x$ est un réel.)
3. Si $\vec{u}$ et $\vec{v}$ sont orthogonaux, alors $\vec{u} \cdot \vec{v} = 0$.

::: corrige
1. Si $f$ n’est pas strictement croissante sur $I$, alors il existe un réel $x$ de $I$ tel que $f'(x) \leqslant 0$.
2. Si $x^2 < 1$, alors $x < 1$.
3. Si $\vec{u} \cdot \vec{v} \neq 0$, alors $\vec{u}$ et $\vec{v}$ ne sont pas orthogonaux.
:::

#### Exercice Écrire une négation
Écrire la négation de chaque proposition.
1. $x \geqslant 3$
2. $x > 1$ et $x \leqslant 6$
3. Tous les élèves de la classe ont un ordinateur.
4. Il existe un entier $n$ tel que $n^2 = 7$.
5. Pour tout réel $x$, $f(x) \leqslant 10$.

::: corrige
1. $x < 3$
2. $x \leqslant 1$ ou $x > 6$
3. Au moins un élève de la classe n’a pas d’ordinateur.
4. Pour tout entier $n$, $n^2 \neq 7$.
5. Il existe un réel $x$ tel que $f(x) > 10$.
:::

#### Exercice Nécessaire ou suffisante ?
Compléter avec « nécessaire », « suffisante » ou « nécessaire et suffisante ». ($x$ est un réel.)
1. $x = 2$ est une condition … pour que $x^2 = 4$.
2. $x > 0$ est une condition … pour que $x > 10$.
3. $\overrightarrow{AB} \cdot \overrightarrow{AC} = 0$ est une condition … pour que le triangle non aplati $ABC$ soit rectangle en $A$.
4. $f'(a) = 0$ est une condition … pour que $f$, dérivable sur un intervalle ouvert contenant $a$, admette un extremum local en $a$.

::: corrige
1. Suffisante : si $x = 2$, alors $x^2 = 4$, mais $x = -2$ convient aussi.
2. Nécessaire : si $x > 10$, alors $x > 0$, mais $x = 5$ montre qu’elle ne suffit pas.
3. Nécessaire et suffisante.
4. Nécessaire : elle ne suffit pas, par exemple pour $f(x) = x^3$ en $0$.
:::

### Niveau 3 · Raisonner

#### Exercice Contre-exemples {Échauffement}
Démontrer que chaque proposition est fausse.
1. Pour tout réel $x$, $x^2 \geqslant x$.
2. Pour tous réels $a$ et $b$, $(a + b)^2 = a^2 + b^2$.
3. Toute suite croissante tend vers $+\infty$.
4. Pour tout entier naturel $n$, $n^2 + n + 11$ est un nombre premier.

::: corrige
1. $x = 0{,}5$ : $x^2 = 0{,}25 < 0{,}5$.
2. $a = b = 1$ : $(1 + 1)^2 = 4$ et $1^2 + 1^2 = 2$.
3. La suite définie par $u_n = 1 - \dfrac{1}{n + 1}$ est croissante, mais tous ses termes sont inférieurs à $1$.
4. $n = 11$ : $11^2 + 11 + 11 = 11 \times 13$ n’est pas premier. ($n = 10$ convient aussi : $10^2 + 10 + 11 = 121 = 11^2$.)
:::

#### Exercice Disjonction de cas
1. Démontrer que, pour tout entier $n$, $n^2 + 3n$ est pair.
2. Résoudre dans $\mathbb{R}$ l’équation $|x - 2| = 3x$ en distinguant les cas $x \geqslant 2$ et $x < 2$.

::: corrige
1. $n^2 + 3n = n(n + 3)$. Si $n$ est pair, le produit est pair. Si $n$ est impair, $n + 3$ est pair, donc le produit est pair.
2. Si $x \geqslant 2$ : $x - 2 = 3x$ donne $x = -1$, qui ne vérifie pas $x \geqslant 2$ : il n’y a pas de solution dans ce cas. Si $x < 2$ : $2 - x = 3x$ donne $x = \dfrac{1}{2}$, qui vérifie $x < 2$. $S = \left\{\dfrac{1}{2}\right\}$.
:::

#### Exercice Par contraposée
1. $n$ est un entier. Démontrer que si $n^2 + 2n$ est impair, alors $n$ est impair.
2. $x$ et $y$ sont deux réels. Démontrer que si $x + y > 10$, alors $x > 5$ ou $y > 5$.

::: corrige
1. Contraposée : si $n$ est pair, alors $n^2 + 2n$ est pair. En effet, $n^2 + 2n = n(n + 2)$ est un multiple de $n$, donc il est pair.
2. Contraposée : si $x \leqslant 5$ et $y \leqslant 5$, alors $x + y \leqslant 10$. C’est vrai : on additionne les deux inégalités.
:::

#### Exercice Par l’absurde
1. Démontrer qu’il n’existe pas de plus grand entier naturel.
2. $x$ est un nombre irrationnel. Démontrer que $x + 1$ est irrationnel.
3. Démontrer que $0$ n’a pas d’inverse, c’est-à-dire qu’il n’existe pas de réel $a$ tel que $0 \times a = 1$.

::: corrige
1. On suppose qu’il existe un plus grand entier naturel $N$. Alors $N + 1$ est un entier naturel plus grand que $N$ : c’est une contradiction.
2. On suppose que $x + 1$ est rationnel : $x + 1 = \dfrac{p}{q}$ avec $p$ et $q$ entiers. Alors $x = \dfrac{p}{q} - 1 = \dfrac{p - q}{q}$ est rationnel : c’est une contradiction.
3. On suppose qu’un tel réel $a$ existe. Pour tout réel $a$, $0 \times a = 0$, mais on devrait aussi avoir $0 \times a = 1$ : c’est une contradiction, car $0 \neq 1$.
:::

### Niveau 4 · Problèmes

#### Exercice Quel raisonnement ?
Démontrer chaque proposition en choisissant un raisonnement adapté, et préciser lequel.
1. $n$ est un entier. Si $n^2$ est un multiple de $3$, alors $n$ est un multiple de $3$.
2. La proposition « pour tout réel $x$, $\mathrm{e}^{2x} = 2\mathrm{e}^x$ » est fausse.
3. L’équation $x^2 + x + 3 = 0$ n’a pas de solution réelle.

::: corrige
1. Contraposée et disjonction de cas. Si $n$ n’est pas un multiple de $3$, alors $n = 3k + 1$ ou $n = 3k + 2$. Dans le premier cas, $n^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$. Dans le second, $n^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$. Dans les deux cas, $n^2$ n’est pas un multiple de $3$.
2. Contre-exemple : pour $x = 0$, $\mathrm{e}^0 = 1$ et $2\mathrm{e}^0 = 2$.
3. Raisonnement direct : $\Delta = 1 - 12 = -11 < 0$, donc il n’y a pas de solution réelle.
:::

#### Exercice $\sqrt{3}$ est irrationnel
On suppose que $\sqrt{3} = \dfrac{p}{q}$, où $p$ et $q$ sont des entiers naturels non nuls et la fraction est irréductible.
1. Montrer que $p^2 = 3q^2$.
2. On admet que si le carré d’un entier est un multiple de $3$, alors cet entier est un multiple de $3$. En déduire que $p$ est un multiple de $3$, puis que $q$ est un multiple de $3$.
3. Conclure. Quel raisonnement a-t-on utilisé ?

::: corrige
1. On élève au carré : $3 = \dfrac{p^2}{q^2}$, donc $p^2 = 3q^2$.
2. $p^2$ est un multiple de $3$, donc $p$ aussi : $p = 3k$. Alors $9k^2 = 3q^2$, donc $q^2 = 3k^2$ est un multiple de $3$, et $q$ aussi.
3. $p$ et $q$ sont tous les deux divisibles par $3$ : la fraction n’est pas irréductible, c’est une contradiction. Donc $\sqrt{3}$ est irrationnel. C’est un raisonnement par l’absurde.
:::

#### Exercice Identité ou équation ?
Pour chaque égalité, dire si elle est vraie pour tout réel $x$ (identité), pour certains réels seulement (les donner), ou pour aucun réel.
1. $(x + 2)^2 = x^2 + 4x + 4$
2. $x^2 = 5x$
3. $(x - 1)(x + 1) = x^2$
4. $\cos^2 x + \sin^2 x = 1$

::: corrige
1. Identité : c’est une identité remarquable.
2. $x(x - 5) = 0$ : vraie seulement pour $x = 0$ et $x = 5$.
3. $x^2 - 1 = x^2$ reviendrait à dire que $-1$ est égal à $0$, ce qui est faux : elle n’est vraie pour aucun réel.
4. Identité.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. $E$ est l’ensemble des entiers naturels inférieurs ou égaux à $12$. $A$ est l’ensemble des multiples de $3$ de $E$ et $B$ est l’ensemble des entiers pairs de $E$. Écrire en extension $A$, $B$, $A \cap B$ et $\overline{A \cup B}$.
2. Vérifier l’égalité $\mathrm{Card}(A \cup B) = \mathrm{Card}(A) + \mathrm{Card}(B) - \mathrm{Card}(A \cap B)$.
3. On considère l’implication : « si $x < -2$, alors $x^2 > 4$ ». ($x$ est un réel.)
   a. Est-elle vraie ?
   b. Écrire sa réciproque. Est-elle vraie ?
   c. Écrire sa contraposée. Est-elle vraie ?
4. Écrire la négation de : « pour tout réel $x$, $f(x) > 0$ ».
5. Démontrer par l’absurde que si $x$ est irrationnel, alors $2x$ est irrationnel.

::: corrige
1. $A = \{0 \,;\, 3 \,;\, 6 \,;\, 9 \,;\, 12\}$, $B = \{0 \,;\, 2 \,;\, 4 \,;\, 6 \,;\, 8 \,;\, 10 \,;\, 12\}$, $A \cap B = \{0 \,;\, 6 \,;\, 12\}$ et $\overline{A \cup B} = \{1 \,;\, 5 \,;\, 7 \,;\, 11\}$.
2. $E$ a $13$ éléments, donc $\mathrm{Card}(A \cup B) = 13 - 4 = 9$. Et $5 + 7 - 3 = 9$.
3. a. Oui : la fonction carré est strictement décroissante sur $]-\infty \,;\, 0]$, donc $x < -2$ donne $x^2 > 4$.
   b. « Si $x^2 > 4$, alors $x < -2$. » Fausse : $x = 3$.
   c. « Si $x^2 \leqslant 4$, alors $x \geqslant -2$. » Vraie, comme l’implication.
4. Il existe un réel $x$ tel que $f(x) \leqslant 0$.
5. On suppose que $2x$ est rationnel : $2x = \dfrac{p}{q}$ avec $p$ et $q$ entiers. Alors $x = \dfrac{p}{2q}$ est rationnel : c’est une contradiction.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. $A = \{a \,;\, b\}$ et $B = \{1 \,;\, 2 \,;\, 3 \,;\, 4\}$. Donner le cardinal de $A \times B$ et trois de ses éléments.
2. Dans un groupe de $50$ personnes, $30$ parlent anglais, $22$ parlent espagnol et $8$ ne parlent aucune de ces deux langues. Combien parlent les deux langues ?
3. Vrai ou faux ? Justifier.
   a. Pour qu’un quadrilatère soit un rectangle, il est nécessaire que ses diagonales aient la même longueur.
   b. Pour qu’un quadrilatère soit un rectangle, il est suffisant que ses diagonales aient la même longueur.
   c. Il existe un réel $x$ tel que $x^2 < x$.
4. Démontrer que, pour tout entier $n$, $n^2 - n + 1$ est impair.
5. Démontrer par contraposée que, pour tout entier $n$, si $3n + 1$ est impair, alors $n$ est pair.

::: corrige
1. $2 \times 4 = 8$. Par exemple : $(a \,;\, 1)$, $(a \,;\, 2)$ et $(b \,;\, 4)$.
2. $50 - 8 = 42$ personnes parlent au moins une des deux langues. $30 + 22 - 42 = 10$ : $10$ personnes parlent les deux.
3. a. Vrai : les diagonales d’un rectangle ont la même longueur.
   b. Faux : un trapèze isocèle non rectangle a des diagonales de même longueur.
   c. Vrai : $x = 0{,}5$ donne $0{,}25 < 0{,}5$.
4. $n^2 - n = n(n - 1)$ est le produit de deux entiers consécutifs : l’un des deux est pair, donc le produit est pair. En ajoutant $1$, on obtient un nombre impair.
5. Contraposée : si $n$ est impair, alors $3n + 1$ est pair. On écrit $n = 2k + 1$ avec $k$ entier : $3n + 1 = 6k + 4 = 2(3k + 2)$, qui est pair.
:::

#### Exercice Défi : une infinité de nombres premiers {Approfondissement}
On veut démontrer, comme Euclide, qu’il existe une infinité de nombres premiers. On suppose qu’il n’y en a qu’un nombre fini : $p_1$, $p_2$, …, $p_n$. On pose $N = p_1 \times p_2 \times \dots \times p_n + 1$.
1. Expliquer pourquoi $N$ n’est divisible par aucun des nombres $p_1$, $p_2$, …, $p_n$.
2. On admet que tout entier supérieur ou égal à $2$ a au moins un diviseur premier. En déduire une contradiction et conclure.
3. $N$ est-il toujours un nombre premier ? On pourra calculer $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1$ et vérifier qu’il est divisible par $59$.

::: corrige
1. Le produit $p_1 \times p_2 \times \dots \times p_n$ est un multiple de chaque $p_i$. Dans la division de $N$ par $p_i$, le reste est donc $1$ : $N$ n’est pas divisible par $p_i$.
2. $N \geqslant 2$, donc $N$ a un diviseur premier. D’après la question 1, ce nombre premier n’est pas dans la liste, qui devait pourtant contenir tous les nombres premiers : c’est une contradiction. Il existe donc une infinité de nombres premiers.
3. Non : $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30\,031 = 59 \times 509$.
:::
