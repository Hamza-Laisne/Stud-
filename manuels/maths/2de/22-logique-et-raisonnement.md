---
titre: Logique et raisonnement
niveau: 2de
matiere: maths
numero: 22
objectifs: Utiliser le vocabulaire des ensembles | Écrire la négation d’une proposition | Distinguer implication, réciproque et équivalence | Choisir un type de raisonnement
---

## Le cours

### 1. Ensembles

::: def
$E$ est un ensemble. $A$ et $B$ sont des parties de $E$.
- $x \in A$ : $x$ est un **élément** de $A$. $x \notin A$ : $x$ n’est pas un élément de $A$.
- $A \subset B$ : $A$ est **inclus** dans $B$, tous les éléments de $A$ sont dans $B$.
- $A \cap B$ : l’**intersection**, les éléments qui sont dans $A$ **et** dans $B$.
- $A \cup B$ : la **réunion**, les éléments qui sont dans $A$ **ou** dans $B$.
- $\overline{A}$ : le **complémentaire** de $A$, les éléments de $E$ qui ne sont pas dans $A$.
- $\varnothing$ : l’**ensemble vide**, il ne contient aucun élément.
- $\text{Card}(A)$ : le **cardinal** de $A$, son nombre d’éléments (si $A$ est fini).
:::

::: def Couples et produit cartésien
Un **couple** $(x \,;\, y)$ est formé de deux éléments dans un ordre précis : $(1 \,;\, 2) \neq (2 \,;\, 1)$. Le **produit cartésien** $A \times B$ est l’ensemble des couples $(x \,;\, y)$ avec $x \in A$ et $y \in B$.
:::

::: exemple
$A = \{1 \,;\, 2 \,;\, 3\}$ et $B = \{2 \,;\, 5\}$.
- $A \cap B = \{2\}$ et $A \cup B = \{1 \,;\, 2 \,;\, 3 \,;\, 5\}$.
- $A \times B = \{(1 \,;\, 2) \,;\, (1 \,;\, 5) \,;\, (2 \,;\, 2) \,;\, (2 \,;\, 5) \,;\, (3 \,;\, 2) \,;\, (3 \,;\, 5)\}$. Il contient $3 \times 2 = 6$ couples.
:::

### 2. Propositions, « et », « ou », négation

::: def
Une **proposition** est une phrase mathématique qui est soit vraie, soit fausse.
- « $P$ **et** $Q$ » est vraie quand les deux propositions sont vraies.
- « $P$ **ou** $Q$ » est vraie quand **au moins une** des deux est vraie. Les deux peuvent l’être.
- La **négation** « non $P$ » est vraie quand $P$ est fausse, et fausse quand $P$ est vraie.
:::

::: formule Écrire une négation
| Proposition | Négation |
|:-:|:-:|
| $x = 3$ | $x \neq 3$ |
| $x > 3$ | $x \leqslant 3$ |
| $P$ et $Q$ | non $P$ ou non $Q$ |
| $P$ ou $Q$ | non $P$ et non $Q$ |
| Pour tout $x$, … | Il existe un $x$ tel que non … |
| Il existe un $x$ tel que … | Pour tout $x$, non … |
:::

::: exemple
La négation de « tous les élèves ont un vélo » est « **au moins un** élève n’a pas de vélo », et non « aucun élève n’a de vélo ».
:::

### 3. Implication, réciproque, équivalence

::: def
- L’**implication** « si $P$, alors $Q$ » se note $P \Rightarrow Q$.
- Sa **réciproque** est « si $Q$, alors $P$ ». Elle peut être fausse même si l’implication est vraie.
- Sa **contraposée** est « si non $Q$, alors non $P$ ». Elle est vraie exactement quand l’implication est vraie.
- $P$ et $Q$ sont **équivalentes** si l’implication et sa réciproque sont vraies. On note $P \Leftrightarrow Q$ et on dit « $P$ si, et seulement si, $Q$ ».
:::

::: exemple
Implication : « Si $x = 3$, alors $x^2 = 9$. » Elle est vraie.
- Réciproque : « Si $x^2 = 9$, alors $x = 3$. » Elle est **fausse** : $x$ peut être égal à $-3$.
- Contraposée : « Si $x^2 \neq 9$, alors $x \neq 3$. » Elle est vraie.
:::

### 4. Types de raisonnement

::: methode
- **Contre-exemple** : un seul exemple suffit pour prouver qu’une proposition « pour tout… » est **fausse**. Mais des exemples ne suffisent pas à prouver qu’elle est vraie.
- **Disjonction de cas** : on étudie séparément tous les cas possibles.
- **Contraposée** : pour prouver « si $P$, alors $Q$ », on prouve « si non $Q$, alors non $P$ ».
- **Par l’absurde** : on suppose que la proposition est fausse et on aboutit à une contradiction.
:::

::: exemple Par disjonction de cas : $n(n + 1)$ est pair pour tout entier $n$
- Si $n$ est pair, alors $n(n + 1)$ est un multiple de $n$, donc il est pair.
- Si $n$ est impair, alors $n + 1$ est pair, et $n(n + 1)$ est pair.

Dans tous les cas, $n(n + 1)$ est pair.
:::

::: exemple Par contraposée : si $n^2$ est pair, alors $n$ est pair
On démontre : « si $n$ est impair, alors $n^2$ est impair ». Si $n$ est impair, $n = 2k + 1$ avec $k$ entier, et $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$. Donc $n^2$ est impair.
:::

::: exemple Par l’absurde : il n’existe pas de plus grand entier
Supposons qu’il existe un plus grand entier $N$. Alors $N + 1$ est un entier plus grand que $N$ : c’est une contradiction. Donc il n’existe pas de plus grand entier.
:::

## Exercices

### Niveau 1 · Ensembles

#### Exercice {Échauffement}
$E$ est l’ensemble des entiers de $1$ à $10$. $A = \{2 \,;\, 4 \,;\, 6 \,;\, 8 \,;\, 10\}$ et $B = \{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 5\}$. Écrire chaque ensemble et donner son cardinal.
1. $A \cap B$
2. $A \cup B$
3. $\overline{A}$
4. $A \cap \overline{B}$

::: corrige
1. $\{2 \,;\, 4\}$, cardinal $2$
2. $\{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 5 \,;\, 6 \,;\, 8 \,;\, 10\}$, cardinal $8$
3. $\{1 \,;\, 3 \,;\, 5 \,;\, 7 \,;\, 9\}$, cardinal $5$
4. $\{6 \,;\, 8 \,;\, 10\}$, cardinal $3$
:::

#### Exercice Vrai ou faux ?
$A = \{0 \,;\, 3 \,;\, 6 \,;\, 9\}$ et $B$ est l’ensemble des multiples positifs ou nuls de $3$.
1. $6 \in A$
2. $A \subset B$
3. $B \subset A$
4. $12 \in A \cup B$
5. $A \cap B = A$

::: corrige
1. Vrai.
2. Vrai : $0$, $3$, $6$ et $9$ sont des multiples de $3$.
3. Faux : $12 \in B$, mais $12 \notin A$.
4. Vrai : $12 \in B$.
5. Vrai : tous les éléments de $A$ sont dans $B$.
:::

#### Exercice Produit cartésien
Un menu propose $3$ plats : poisson ($p$), viande ($v$), légumes ($\ell$), et $2$ desserts : fruit ($f$), gâteau ($g$). On note $P = \{p \,;\, v \,;\, \ell\}$ et $D = \{f \,;\, g\}$.
1. Écrire la liste des éléments de $P \times D$.
2. Combien de menus différents peut-on composer ?
3. Combien y en aurait-il avec $5$ plats et $4$ desserts ?

::: corrige
1. $(p \,;\, f)$ ; $(p \,;\, g)$ ; $(v \,;\, f)$ ; $(v \,;\, g)$ ; $(\ell \,;\, f)$ ; $(\ell \,;\, g)$
2. $3 \times 2 = 6$ menus
3. $5 \times 4 = 20$ menus
:::

### Niveau 2 · Négation, implication, réciproque

#### Exercice Négations {Échauffement}
Écrire la négation de chaque proposition.
1. $x \leqslant 5$
2. $x > 0$ et $y > 0$
3. $x = 1$ ou $x = 2$
4. Tous les lycéens aiment les maths.
5. Il existe un réel $x$ tel que $x^2 = -1$.

::: corrige
1. $x > 5$
2. $x \leqslant 0$ ou $y \leqslant 0$
3. $x \neq 1$ et $x \neq 2$
4. Au moins un lycéen n’aime pas les maths.
5. Pour tout réel $x$, $x^2 \neq -1$.
:::

#### Exercice Réciproques
Pour chaque implication vraie, écrire la réciproque et dire si elle est vraie ou fausse.
1. Si un quadrilatère est un carré, alors c’est un rectangle.
2. Si un entier est divisible par $10$, alors il est divisible par $5$.
3. Si $x = 0$ ou $y = 0$, alors $xy = 0$.
4. Si $x > 4$, alors $x > 1$.

::: corrige
1. « Si un quadrilatère est un rectangle, alors c’est un carré. » Fausse : un rectangle de côtés $2$ cm et $3$ cm n’est pas un carré.
2. « Si un entier est divisible par $5$, alors il est divisible par $10$. » Fausse : $15$ est un contre-exemple.
3. « Si $xy = 0$, alors $x = 0$ ou $y = 0$. » Vraie.
4. « Si $x > 1$, alors $x > 4$. » Fausse : $2$ est un contre-exemple.
:::

#### Exercice Implication ou équivalence ?
$x$ est un réel. Recopier et compléter avec $\Rightarrow$, $\Leftarrow$ ou $\Leftrightarrow$. Choisir $\Leftrightarrow$ quand c’est possible.
1. $x = -5 \;\ldots\; x^2 = 25$
2. $2x + 1 = 7 \;\ldots\; x = 3$
3. $x \geqslant 2 \;\ldots\; x \geqslant 6$
4. $|x| = 4 \;\ldots\; x = 4 \text{ ou } x = -4$

::: corrige
1. $\Rightarrow$ : la réciproque est fausse, car $x$ peut être égal à $5$.
2. $\Leftrightarrow$
3. $\Leftarrow$ : si $x \geqslant 6$, alors $x \geqslant 2$. L’implication dans l’autre sens est fausse.
4. $\Leftrightarrow$
:::

#### Exercice Contraposées
Écrire la contraposée de chaque implication.
1. Si $n$ est un multiple de $6$, alors $n$ est un multiple de $3$.
2. Si $x > 2$, alors $x^2 > 4$.
3. S’il pleut, je prends mon parapluie.

::: corrige
1. Si $n$ n’est pas un multiple de $3$, alors $n$ n’est pas un multiple de $6$.
2. Si $x^2 \leqslant 4$, alors $x \leqslant 2$.
3. Si je ne prends pas mon parapluie, alors il ne pleut pas.
:::

### Niveau 3 · Raisonner

#### Exercice Contre-exemples {Échauffement}
Démontrer que chaque proposition est fausse à l’aide d’un contre-exemple.
1. Pour tout réel $x$, $x^2 \geqslant x$.
2. Pour tous réels $a$ et $b$, $(a + b)^2 = a^2 + b^2$.
3. Tout nombre impair est un nombre premier.
4. Si $a < b$, alors $a^2 < b^2$.

::: corrige
D’autres contre-exemples sont possibles.
1. $x = 0{,}5$ : $0{,}25 < 0{,}5$.
2. $a = 1$ et $b = 1$ : $(1 + 1)^2 = 4$, mais $1^2 + 1^2 = 2$.
3. $9$ est impair, mais $9 = 3 \times 3$ n’est pas premier.
4. $a = -3$ et $b = 1$ : $-3 < 1$, mais $a^2 = 9$ et $b^2 = 1$.
:::

#### Exercice Quel raisonnement ?
Vrai ou faux ? Démontrer la réponse.
1. La somme de deux nombres impairs est paire.
2. La somme de deux nombres premiers est un nombre pair.
3. Si un triangle a deux angles de $60$°, alors il est équilatéral.

::: corrige
1. Vrai. Deux nombres impairs s’écrivent $2a + 1$ et $2b + 1$, avec $a$ et $b$ entiers. Leur somme est $2a + 2b + 2 = 2(a + b + 1)$ : elle est paire.
2. Faux : $2 + 3 = 5$ est un contre-exemple.
3. Vrai. La somme des angles est $180$°. Le troisième angle mesure $180 - 2 \times 60 = 60$°. Les trois angles sont égaux : le triangle est équilatéral.
:::

#### Exercice Disjonction de cas
Démontrer que, pour tout entier naturel $n$, le nombre $n^2 + 3n$ est pair.

::: corrige
$n^2 + 3n = n(n + 3)$.
- Si $n$ est pair, le produit $n(n + 3)$ est pair.
- Si $n$ est impair, $n + 3$ est la somme de deux nombres impairs : il est pair. Donc $n(n + 3)$ est pair.

Dans tous les cas, $n^2 + 3n$ est pair.
:::

### Niveau 4 · Problèmes

#### Exercice Les cartes
Chaque carte a une lettre d’un côté et un nombre de l’autre. On voit quatre cartes : A, K, $4$ et $7$. On veut vérifier la règle : « Si une carte a une voyelle d’un côté, alors elle a un nombre pair de l’autre. » Quelles cartes faut-il retourner ? Justifier.

::: corrige
Il faut retourner **A** et $7$.
- A est une voyelle : il faut vérifier que l’autre côté est pair.
- $7$ est impair : d’après la contraposée, l’autre côté ne doit pas être une voyelle. Il faut le vérifier.
- K n’est pas une voyelle : la règle ne dit rien.
- $4$ est pair : quelle que soit la lettre au dos, la règle est respectée.
:::

#### Exercice Une démonstration par l’absurde
On veut démontrer que l’équation $\dfrac{x + 1}{x} = 1$ n’a pas de solution.
1. Pour quelle valeur de $x$ l’expression n’est-elle pas définie ?
2. Supposer qu’il existe une solution $x$ non nulle, et trouver une contradiction.
3. Conclure.

::: corrige
1. Pour $x = 0$.
2. Si $x$ est une solution, alors $x + 1 = x$. En soustrayant $x$ de chaque côté, on obtient « un égale zéro » : c’est une contradiction.
3. L’hypothèse est fausse : l’équation n’a pas de solution.
:::

#### Exercice Deux critères
Dans un tableur, une ligne est sélectionnée si la condition suivante est vraie : « l’âge est inférieur à $26$ **et** la ville est Paris ».
1. Trois personnes : Nour ($24$ ans, Lyon), Paul ($30$ ans, Paris) et Inès ($19$ ans, Paris). Lesquelles sont sélectionnées ?
2. Écrire la condition pour qu’une ligne ne soit **pas** sélectionnée.
3. On remplace « et » par « ou ». Lesquelles des trois personnes sont sélectionnées ?

::: corrige
1. Inès seulement.
2. « L’âge est supérieur ou égal à $26$ **ou** la ville n’est pas Paris. »
3. Les trois : Nour a moins de $26$ ans, Paul habite à Paris, et Inès vérifie les deux critères.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. $A = \{1 \,;\, 3 \,;\, 5 \,;\, 7\}$ et $B = \{3 \,;\, 4 \,;\, 5\}$. Écrire $A \cap B$ et $A \cup B$. Combien d’éléments a $A \times B$ ?
2. Écrire la négation de : « Pour tout réel $x$, $x + 1 > 0$. » Laquelle des deux propositions est vraie ?
3. Écrire la réciproque et la contraposée de : « Si $ABCD$ est un losange, alors ses diagonales sont perpendiculaires. » La réciproque est-elle vraie ?
4. Démontrer que le produit de deux nombres impairs est impair.

::: corrige
1. $A \cap B = \{3 \,;\, 5\}$ ; $A \cup B = \{1 \,;\, 3 \,;\, 4 \,;\, 5 \,;\, 7\}$. $A \times B$ a $4 \times 3 = 12$ éléments.
2. « Il existe un réel $x$ tel que $x + 1 \leqslant 0$. » C’est cette négation qui est vraie : par exemple $x = -2$.
3. Réciproque : « Si les diagonales de $ABCD$ sont perpendiculaires, alors $ABCD$ est un losange. » Contraposée : « Si les diagonales de $ABCD$ ne sont pas perpendiculaires, alors $ABCD$ n’est pas un losange. » La réciproque est fausse : un cerf-volant a des diagonales perpendiculaires sans être toujours un losange.
4. $(2a + 1)(2b + 1) = 4ab + 2a + 2b + 1 = 2(2ab + a + b) + 1$, avec $a$ et $b$ entiers : le produit est impair.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. $E$ est l’ensemble des entiers de $1$ à $12$. $A$ est l’ensemble des multiples de $3$ qui sont dans $E$, et $B$ est l’ensemble des diviseurs positifs de $12$. Écrire $A$, $B$, $A \cap B$, $A \cup B$ et $\overline{B}$.
2. Écrire la négation de : « $x < -1$ ou $x \geqslant 4$ ».
3. Écrire la négation de : « Tous les nombres premiers sont impairs. » Laquelle des deux propositions est vraie ?
4. Écrire la réciproque et la contraposée de : « Si un quadrilatère est un rectangle, alors ses diagonales ont la même longueur. » La réciproque est-elle vraie ?
5. $n$ est un entier. Démontrer par contraposée : « Si $5n + 2$ est impair, alors $n$ est impair. »

::: corrige
1. $A = \{3 \,;\, 6 \,;\, 9 \,;\, 12\}$ ; $B = \{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 6 \,;\, 12\}$ ; $A \cap B = \{3 \,;\, 6 \,;\, 12\}$ ; $A \cup B = \{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 6 \,;\, 9 \,;\, 12\}$ ; $\overline{B} = \{5 \,;\, 7 \,;\, 8 \,;\, 9 \,;\, 10 \,;\, 11\}$.
2. « $x \geqslant -1$ et $x < 4$ », c’est-à-dire $x \in [-1 \,;\, 4[$.
3. « Au moins un nombre premier n’est pas impair. » C’est cette négation qui est vraie : $2$ est premier et pair.
4. Réciproque : « Si les diagonales d’un quadrilatère ont la même longueur, alors c’est un rectangle. » Contraposée : « Si les diagonales d’un quadrilatère n’ont pas la même longueur, alors ce n’est pas un rectangle. » La réciproque est fausse : un trapèze isocèle a des diagonales de même longueur sans être toujours un rectangle.
5. On démontre : « si $n$ est pair, alors $5n + 2$ est pair ». Si $n$ est pair, $n = 2k$ avec $k$ entier, et $5n + 2 = 10k + 2 = 2(5k + 1)$. Donc $5n + 2$ est pair.
:::

#### Exercice Défi {Approfondissement}
Sur une île, chaque habitant est soit un chevalier, qui dit toujours la vérité, soit un menteur, qui ment toujours. On rencontre Alix et Béa. Alix dit : « Au moins l’une de nous deux est une menteuse. » Que sont Alix et Béa ?

::: corrige
On raisonne par disjonction de cas.
- Si Alix mentait, sa phrase serait fausse. Sa négation, « aucune des deux n’est une menteuse », serait vraie. Alix ne serait donc pas une menteuse : c’est une contradiction.
- Donc Alix dit la vérité. Sa phrase est vraie : au moins l’une des deux est une menteuse. Ce n’est pas Alix, donc c’est Béa.

Alix dit toujours la vérité, et Béa est une menteuse.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Intersection et réunion
Écrire $A \cap B$ et $A \cup B$.
1. $A = \{1 \,;\, 8 \,;\, 9 \,;\, 10\}$ et $B = \{3 \,;\, 4 \,;\, 5 \,;\, 6\}$
2. $A = \{1 \,;\, 2 \,;\, 5 \,;\, 10\}$ et $B = \{1 \,;\, 3 \,;\, 4 \,;\, 5 \,;\, 9\}$
3. $A = \{2 \,;\, 4 \,;\, 8 \,;\, 10\}$ et $B = \{2 \,;\, 3 \,;\, 7 \,;\, 8 \,;\, 9\}$
4. $A = \{1 \,;\, 3 \,;\, 4 \,;\, 7 \,;\, 8\}$ et $B = \{1 \,;\, 2 \,;\, 4 \,;\, 9 \,;\, 10\}$
5. $A = \{1 \,;\, 4 \,;\, 7 \,;\, 8 \,;\, 9\}$ et $B = \{2 \,;\, 4 \,;\, 5 \,;\, 6 \,;\, 9\}$
6. $A = \{2 \,;\, 3 \,;\, 4 \,;\, 8\}$ et $B = \{1 \,;\, 2 \,;\, 4 \,;\, 6 \,;\, 8\}$

::: corrige
1. $A \cap B = \varnothing$ et $A \cup B = \{1 \,;\, 3 \,;\, 4 \,;\, 5 \,;\, 6 \,;\, 8 \,;\, 9 \,;\, 10\}$
2. $A \cap B = \{1 \,;\, 5\}$ et $A \cup B = \{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 5 \,;\, 9 \,;\, 10\}$
3. $A \cap B = \{2 \,;\, 8\}$ et $A \cup B = \{2 \,;\, 3 \,;\, 4 \,;\, 7 \,;\, 8 \,;\, 9 \,;\, 10\}$
4. $A \cap B = \{1 \,;\, 4\}$ et $A \cup B = \{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 7 \,;\, 8 \,;\, 9 \,;\, 10\}$
5. $A \cap B = \{4 \,;\, 9\}$ et $A \cup B = \{1 \,;\, 2 \,;\, 4 \,;\, 5 \,;\, 6 \,;\, 7 \,;\, 8 \,;\, 9\}$
6. $A \cap B = \{2 \,;\, 4 \,;\, 8\}$ et $A \cup B = \{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 6 \,;\, 8\}$
:::
