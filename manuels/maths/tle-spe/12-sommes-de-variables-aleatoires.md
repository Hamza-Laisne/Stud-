---
titre: Sommes de variables aléatoires
niveau: Terminale spécialité
matiere: maths
numero: 12
objectifs: Calculer l’espérance d’une somme | Calculer la variance d’une somme de variables indépendantes | Décomposer une variable aléatoire en somme | Étudier la somme et la moyenne d’un échantillon
---

## Le cours

### 1. Somme de deux variables aléatoires

::: rappel
$X$ prend les valeurs $x_1$, $x_2$, …, $x_r$. En notant $p_i = P(X = x_i)$ :
- **espérance** : $E(X) = p_1x_1 + p_2x_2 + \dots + p_rx_r$
- **variance** : $V(X) = p_1(x_1 - E(X))^2 + \dots + p_r(x_r - E(X))^2 = E(X^2) - E(X)^2$
- **écart type** : $\sigma(X) = \sqrt{V(X)}$
:::

::: def
$X$ et $Y$ sont deux variables aléatoires définies sur le même univers, et $a$ est un réel.
- $X + Y$ prend, pour chaque issue, la somme des valeurs prises par $X$ et par $Y$.
- $aX$ prend, pour chaque issue, $a$ fois la valeur prise par $X$.
:::

::: exemple
On lance deux dés équilibrés à $4$ faces, numérotées de $1$ à $4$. $X$ et $Y$ sont les numéros obtenus et $S = X + Y$. L’évènement $\{S = 3\}$ réunit $(1 \,;\, 2)$ et $(2 \,;\, 1)$ : $P(S = 3) = \dfrac{2}{16}$.
:::

### 2. Espérance d’une somme

::: thm Linéarité de l’espérance
$X$ et $Y$ sont deux variables aléatoires, $a$ et $b$ sont des réels.
$$E(X + Y) = E(X) + E(Y) \qquad E(aX) = aE(X) \qquad E(aX + b) = aE(X) + b$$
:::

::: attention
Ces formules sont **toujours** vraies, même si $X$ et $Y$ dépendent l’une de l’autre.
:::

::: exemple
La somme de deux dés à $6$ faces a pour espérance $3{,}5 + 3{,}5 = 7$. Pas besoin de déterminer sa loi.
:::

### 3. Variance d’une somme

::: def
Deux variables aléatoires $X$ et $Y$ sont **indépendantes** si, pour toutes les valeurs $x$ de $X$ et $y$ de $Y$, les évènements $\{X = x\}$ et $\{Y = y\}$ sont indépendants :
$$P(\{X = x\} \cap \{Y = y\}) = P(X = x) \times P(Y = y)$$
:::

::: thm
$X$ et $Y$ sont deux variables aléatoires, $a$ et $b$ sont des réels.
- $V(aX) = a^2V(X)$ et $V(aX + b) = a^2V(X)$
- Si $X$ et $Y$ sont **indépendantes**, alors $V(X + Y) = V(X) + V(Y)$.
:::

::: attention
- La formule $V(X + Y) = V(X) + V(Y)$ demande l’indépendance.
- Si $X$ et $Y$ sont indépendantes, $V(X - Y) = V(X) + V(-Y) = V(X) + V(Y)$ : on additionne aussi.
- On n’additionne jamais les écarts types.
:::

::: methode Calculer l’espérance et la variance d’une combinaison
Exemple : $X$ et $Y$ sont indépendantes, $E(X) = 5$, $V(X) = 2$, $E(Y) = 3$ et $V(Y) = 4$. On pose $Z = 3X - 2Y$.
1. **Espérance**, par linéarité : $E(Z) = 3 \times 5 - 2 \times 3 = 9$.
2. **Variance** : $3X$ et $-2Y$ sont indépendantes, donc $V(Z) = V(3X) + V(-2Y) = 9 \times 2 + 4 \times 4 = 34$.
3. **Écart type** : $\sigma(Z) = \sqrt{34} \approx 5{,}83$.
:::

### 4. Application à la loi binomiale

::: thm
Si $X$ suit la loi $\mathcal{B}(n \,;\, p)$, alors $E(X) = np$, $V(X) = np(1 - p)$ et $\sigma(X) = \sqrt{np(1 - p)}$.
:::

::: exemple Démonstration
$X$ compte les succès dans un schéma de Bernoulli. Pour $i$ de $1$ à $n$, on note $X_i$ la variable aléatoire qui vaut $1$ si l’épreuve $i$ est un succès, et $0$ sinon. Alors $X = X_1 + X_2 + \dots + X_n$, et les variables $X_i$ sont indépendantes, de loi de Bernoulli de paramètre $p$.
$E(X_i) = p \times 1 + (1 - p) \times 0 = p$. Comme $X_i^2 = X_i$, $V(X_i) = E(X_i^2) - E(X_i)^2 = p - p^2 = p(1 - p)$.
Par linéarité, $E(X) = p + p + \dots + p = np$. Par indépendance, $V(X) = n \times p(1 - p)$.
:::

### 5. Échantillon d’une loi

::: def
Un **échantillon** de taille $n$ d’une loi de probabilité est une liste $(X_1 \,;\, X_2 \,;\, \dots \,;\, X_n)$ de $n$ variables aléatoires **indépendantes** qui suivent toutes cette loi. On note :
- $S_n = X_1 + X_2 + \dots + X_n$ la **somme** ;
- $M_n = \dfrac{S_n}{n}$ la **moyenne** de l’échantillon.
:::

::: thm
Si la loi a pour espérance $\mu$, pour variance $V$ et pour écart type $\sigma$ :

| | Espérance | Variance | Écart type |
|:--|:--:|:--:|:--:|
| Somme $S_n$ | $n\mu$ | $nV$ | $\sqrt{n} \, \sigma$ |
| Moyenne $M_n$ | $\mu$ | $\dfrac{V}{n}$ | $\dfrac{\sigma}{\sqrt{n}}$ |
:::

::: exemple Démonstration
$E(S_n) = \mu + \dots + \mu = n\mu$ et, par indépendance, $V(S_n) = V + \dots + V = nV$. Comme $M_n = \dfrac{1}{n}S_n$ : $E(M_n) = \dfrac{1}{n} \times n\mu = \mu$ et $V(M_n) = \dfrac{1}{n^2} \times nV = \dfrac{V}{n}$.
:::

::: astuce
Quand la taille de l’échantillon augmente, la moyenne $M_n$ se resserre autour de $\mu$ : son écart type est divisé par $\sqrt{n}$. Pour diviser l’écart type par $10$, il faut un échantillon $100$ fois plus grand.
:::

## Exercices

### Niveau 1 · Appliquer les formules

#### Exercice À partir d’une loi {Échauffement}
$X$ a pour loi :

| $x_i$ | $-1$ | $0$ | $2$ |
|:--:|:--:|:--:|:--:|
| $P(X = x_i)$ | $0{,}3$ | $0{,}5$ | $0{,}2$ |

1. Calculer $E(X)$ et $V(X)$.
2. En déduire $E(3X - 2)$ et $V(3X - 2)$.

::: corrige
1. $E(X) = -1 \times 0{,}3 + 0 + 2 \times 0{,}2 = 0{,}1$. $E(X^2) = 1 \times 0{,}3 + 0 + 4 \times 0{,}2 = 1{,}1$, donc $V(X) = 1{,}1 - 0{,}1^2 = 1{,}09$.
2. $E(3X - 2) = 3 \times 0{,}1 - 2 = -1{,}7$ et $V(3X - 2) = 9 \times 1{,}09 = 9{,}81$.
:::

#### Exercice Combiner deux variables {Échauffement}
$X$ et $Y$ sont indépendantes. $E(X) = 4$, $V(X) = 3$, $E(Y) = -1$ et $V(Y) = 2$. Calculer :
1. $E(X + Y)$ et $V(X + Y)$
2. $E(2X - Y)$ et $V(2X - Y)$
3. $V(-X)$
4. $\sigma(X + Y)$, au centième

::: corrige
1. $E(X + Y) = 4 - 1 = 3$ et $V(X + Y) = 3 + 2 = 5$
2. $E(2X - Y) = 8 + 1 = 9$ et $V(2X - Y) = 4 \times 3 + 2 = 14$
3. $V(-X) = (-1)^2 \times 3 = 3$
4. $\sigma(X + Y) = \sqrt{5} \approx 2{,}24$
:::

#### Exercice Lois binomiales {Échauffement}
Calculer l’espérance, la variance et l’écart type (au centième) de chaque variable aléatoire.
1. $X$ suit la loi $\mathcal{B}(50 \,;\, 0{,}3)$.
2. $Y$ suit la loi $\mathcal{B}(200 \,;\, 0{,}05)$.
3. $Z$ est le nombre de piles obtenus en lançant $64$ fois une pièce équilibrée.

::: corrige
1. $E(X) = 15$, $V(X) = 15 \times 0{,}7 = 10{,}5$ et $\sigma(X) \approx 3{,}24$
2. $E(Y) = 10$, $V(Y) = 10 \times 0{,}95 = 9{,}5$ et $\sigma(Y) \approx 3{,}08$
3. $Z$ suit la loi $\mathcal{B}(64 \,;\, 0{,}5)$ : $E(Z) = 32$, $V(Z) = 16$ et $\sigma(Z) = 4$.
:::

#### Exercice Deux dés à quatre faces
On lance deux dés équilibrés à $4$ faces, numérotées de $1$ à $4$. $X$ et $Y$ sont les numéros obtenus et $S = X + Y$.
1. Dresser le tableau de la loi de $S$.
2. Calculer $E(S)$ à partir de cette loi.
3. Calculer $E(X)$ et $V(X)$, puis retrouver $E(S)$ et calculer $V(S)$.

::: corrige
1. Il y a $16$ issues, de même probabilité.

| $s$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| $P(S = s)$ | $\dfrac{1}{16}$ | $\dfrac{2}{16}$ | $\dfrac{3}{16}$ | $\dfrac{4}{16}$ | $\dfrac{3}{16}$ | $\dfrac{2}{16}$ | $\dfrac{1}{16}$ |

2. $E(S) = \dfrac{2 + 6 + 12 + 20 + 18 + 14 + 8}{16} = \dfrac{80}{16} = 5$
3. $E(X) = \dfrac{1 + 2 + 3 + 4}{4} = 2{,}5$ et $V(X) = \dfrac{1 + 4 + 9 + 16}{4} - 2{,}5^2 = 7{,}5 - 6{,}25 = 1{,}25$. $E(S) = 2{,}5 + 2{,}5 = 5$ et, comme les dés sont indépendants, $V(S) = 1{,}25 + 1{,}25 = 2{,}5$.
:::

### Niveau 2 · Sommes et échantillons

#### Exercice Des variables qui dépendent l’une de l’autre
On lance un dé équilibré à $6$ faces. $X$ est le numéro obtenu et $Y = 7 - X$. (Sur un dé, $Y$ est le numéro de la face opposée.)
1. Calculer $E(X)$ et $V(X)$. En déduire $E(Y)$ et $V(Y)$.
2. Que vaut $X + Y$ ? En déduire $E(X + Y)$ et $V(X + Y)$.
3. A-t-on $E(X + Y) = E(X) + E(Y)$ ? A-t-on $V(X + Y) = V(X) + V(Y)$ ? Expliquer.

::: corrige
1. $E(X) = \dfrac{21}{6} = 3{,}5$ et $V(X) = \dfrac{91}{6} - 3{,}5^2 = \dfrac{35}{12}$. $E(Y) = 7 - 3{,}5 = 3{,}5$ et $V(Y) = (-1)^2V(X) = \dfrac{35}{12}$.
2. $X + Y = 7$ toujours : $E(X + Y) = 7$ et $V(X + Y) = 0$.
3. Oui pour l’espérance : $3{,}5 + 3{,}5 = 7$. Non pour la variance : $\dfrac{35}{12} + \dfrac{35}{12} = \dfrac{35}{6} \neq 0$. $X$ et $Y$ ne sont pas indépendantes : si l’on connaît $X$, on connaît $Y$.
:::

#### Exercice Dix dés
On lance $10$ dés équilibrés à $6$ faces. On rappelle que le numéro obtenu avec un dé a pour espérance $\dfrac{7}{2}$ et pour variance $\dfrac{35}{12}$. $S$ est la somme des dix numéros et $M$ est leur moyenne.
1. Calculer $E(S)$, $V(S)$ et $\sigma(S)$ (au dixième).
2. Calculer $E(M)$, $V(M)$ et $\sigma(M)$ (au centième).

::: corrige
1. $E(S) = 10 \times \dfrac{7}{2} = 35$. Les dés sont indépendants : $V(S) = 10 \times \dfrac{35}{12} = \dfrac{175}{6}$ et $\sigma(S) \approx 5{,}4$.
2. $E(M) = \dfrac{7}{2}$, $V(M) = \dfrac{1}{10} \times \dfrac{35}{12} = \dfrac{7}{24}$ et $\sigma(M) \approx 0{,}54$.
:::

#### Exercice Une boîte d’œufs
La masse d’un œuf, en grammes, est une variable aléatoire d’espérance $60$ et d’écart type $5$. Une boîte contient $12$ œufs, dont les masses sont indépendantes. On néglige la masse de la boîte vide.
1. Calculer l’espérance, la variance et l’écart type (au dixième) de la masse totale des $12$ œufs.
2. Calculer l’espérance et l’écart type (au centième) de la masse moyenne d’un œuf de la boîte.

::: corrige
1. La variance pour un œuf est $5^2 = 25$. $E(S) = 12 \times 60 = 720$, $V(S) = 12 \times 25 = 300$ et $\sigma(S) = \sqrt{300} \approx 17{,}3$ g.
2. $E(M) = 60$ g et $\sigma(M) = \dfrac{5}{\sqrt{12}} \approx 1{,}44$ g.
:::

#### Exercice Changer d’échelle
1. Les notes d’un contrôle ont pour espérance $9$ et pour écart type $4$. Le professeur remplace chaque note $X$ par $Y = aX + b$, avec $a > 0$. Il veut une espérance de $12$ et un écart type de $2$. Déterminer $a$ et $b$.
2. $X$ est une variable aléatoire d’espérance $\mu$ et d’écart type $\sigma > 0$. On pose $Z = \dfrac{X - \mu}{\sigma}$. Montrer que $E(Z) = 0$ et $V(Z) = 1$.

::: corrige
1. $\sigma(Y) = a\sigma(X)$ : $4a = 2$, donc $a = 0{,}5$. $E(Y) = 0{,}5 \times 9 + b = 12$, donc $b = 7{,}5$.
2. $Z = \dfrac{1}{\sigma}X - \dfrac{\mu}{\sigma}$. $E(Z) = \dfrac{\mu}{\sigma} - \dfrac{\mu}{\sigma} = 0$ et $V(Z) = \dfrac{1}{\sigma^2} \times V(X) = \dfrac{\sigma^2}{\sigma^2} = 1$.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. $E(X + Y) = E(X) + E(Y)$, même si $X$ et $Y$ ne sont pas indépendantes.
2. $V(2X) = 2V(X)$ pour toute variable aléatoire $X$.
3. Si $X$ et $Y$ sont indépendantes, alors $V(X - Y) = V(X) - V(Y)$.
4. Si $X$ et $Y$ sont indépendantes, de lois $\mathcal{B}(10 \,;\, 0{,}2)$ et $\mathcal{B}(15 \,;\, 0{,}2)$, alors $X + Y$ suit la loi $\mathcal{B}(25 \,;\, 0{,}2)$.
5. Si $X$ et $Y$ sont indépendantes, $\sigma(X) = 3$ et $\sigma(Y) = 4$, alors $\sigma(X + Y) = 7$.

::: corrige
1. Vrai : la linéarité de l’espérance ne demande pas l’indépendance.
2. Faux : $V(2X) = 4V(X)$. Par exemple, si $V(X) = 1$, $V(2X) = 4$.
3. Faux : $V(X - Y) = V(X) + V(Y)$. Une variance ne peut pas être négative.
4. Vrai : $X + Y$ compte les succès dans $25$ épreuves de Bernoulli indépendantes, de même paramètre $0{,}2$.
5. Faux : $V(X + Y) = 9 + 16 = 25$, donc $\sigma(X + Y) = 5$.
:::

### Niveau 3 · Modéliser

#### Exercice Une roue de loterie
Pour jouer, on paie $5$ €, puis on fait tourner une roue. On reçoit $20$ € avec la probabilité $0{,}1$, $5$ € avec la probabilité $0{,}3$ et rien sinon. $G$ est le gain algébrique d’une partie, en euros (ce que l’on reçoit, moins la mise).
1. Déterminer la loi de $G$.
2. Calculer $E(G)$ et $V(G)$. Le jeu est-il favorable au joueur ?
3. On joue $50$ parties indépendantes. $S$ est le gain total. Calculer $E(S)$, $V(S)$ et $\sigma(S)$, au dixième.

::: corrige
1. $20 - 5 = 15$, $5 - 5 = 0$ et $0 - 5 = -5$. La dernière probabilité est $1 - 0{,}1 - 0{,}3 = 0{,}6$.

| $g$ | $-5$ | $0$ | $15$ |
|:--:|:--:|:--:|:--:|
| $P(G = g)$ | $0{,}6$ | $0{,}3$ | $0{,}1$ |

2. $E(G) = -5 \times 0{,}6 + 15 \times 0{,}1 = -1{,}5$. Le jeu est défavorable : on perd en moyenne $1{,}50$ € par partie. $V(G) = 25 \times 0{,}6 + 225 \times 0{,}1 - (-1{,}5)^2 = 37{,}5 - 2{,}25 = 35{,}25$.
3. $E(S) = 50 \times (-1{,}5) = -75$, $V(S) = 50 \times 35{,}25 = 1\,762{,}5$ et $\sigma(S) \approx 42{,}0$ €.
:::

#### Exercice Un ascenseur
La masse d’un adulte, en kg, est une variable aléatoire d’espérance $75$ et d’écart type $12$. La masse de son bagage a pour espérance $6$ et pour écart type $3$. Toutes ces masses sont supposées indépendantes. $8$ adultes montent dans un ascenseur, chacun avec un bagage. $T$ est la masse totale.
1. Calculer l’espérance et la variance de la masse d’un adulte avec son bagage.
2. En déduire $E(T)$, $V(T)$ et $\sigma(T)$ (au dixième).
3. L’ascenseur supporte $720$ kg. De combien d’écarts types cette masse dépasse-t-elle $E(T)$ ? Arrondir au dixième.

::: corrige
1. $E = 75 + 6 = 81$ et $V = 12^2 + 3^2 = 153$.
2. $E(T) = 8 \times 81 = 648$, $V(T) = 8 \times 153 = 1\,224$ et $\sigma(T) \approx 35{,}0$ kg.
3. $\dfrac{720 - 648}{\sqrt{1\,224}} \approx 2{,}1$ écarts types.
:::

#### Exercice Combien de mesures ?
Un appareil mesure une longueur. Chaque mesure, en mm, est une variable aléatoire dont l’espérance $\mu$ est la vraie longueur, et dont l’écart type est $4$. On fait $n$ mesures indépendantes et on prend leur moyenne $M_n$.
1. Exprimer $E(M_n)$ et $\sigma(M_n)$ en fonction de $\mu$ et de $n$.
2. Combien de mesures faut-il pour que $\sigma(M_n) \leqslant 0{,}5$ ?
3. On fait déjà $25$ mesures. Combien en faut-il en tout pour diviser l’écart type de la moyenne par $3$ ?

::: corrige
1. $E(M_n) = \mu$ et $\sigma(M_n) = \dfrac{4}{\sqrt{n}}$.
2. $\dfrac{4}{\sqrt{n}} \leqslant 0{,}5$ équivaut à $\sqrt{n} \geqslant 8$, soit $n \geqslant 64$. Il faut au moins $64$ mesures.
3. Pour multiplier $\sqrt{n}$ par $3$, on multiplie $n$ par $9$ : il faut $225$ mesures.
:::

#### Exercice Démontrer
1. $X$ est une variable aléatoire et $a$ est un réel. En utilisant $V(X) = E(X^2) - E(X)^2$ et la linéarité de l’espérance, démontrer que $V(aX) = a^2V(X)$.
2. $X$ suit la loi de Bernoulli de paramètre $p$. Démontrer que $V(X) = p(1 - p)$.
3. Pour quelle valeur de $p$ cette variance est-elle maximale ? Interpréter.

::: corrige
1. $V(aX) = E(a^2X^2) - E(aX)^2 = a^2E(X^2) - (aE(X))^2 = a^2\left(E(X^2) - E(X)^2\right) = a^2V(X)$
2. $E(X) = p$. $X$ vaut $0$ ou $1$, donc $X^2 = X$ et $E(X^2) = p$. $V(X) = p - p^2 = p(1 - p)$.
3. $p \mapsto p - p^2$ est une fonction du second degré, de maximum atteint en $p = 0{,}5$. La variance vaut alors $0{,}25$. Le résultat est le plus incertain quand le succès et l’échec ont la même probabilité.
:::

### Niveau 4 · Problèmes

#### Exercice Deux ateliers {Bac}
Dans une entreprise, l’atelier A fabrique $40$ montres par jour et l’atelier B en fabrique $60$. Chaque montre a un défaut avec la probabilité $0{,}1$, indépendamment des autres. $X$ et $Y$ sont les nombres de montres défectueuses fabriquées en un jour par A et par B.
1. Quelles lois $X$ et $Y$ suivent-elles ? Calculer leurs espérances et leurs variances.
2. On pose $Z = X + Y$. Calculer $E(Z)$ et $V(Z)$ de deux façons : avec $X$ et $Y$, puis en déterminant la loi de $Z$.
3. Calculer $P(Z \leqslant 15)$ et $P(Z = 10)$, au millième.
4. Chaque montre défectueuse coûte $12$ € de réparation, et l’équipe de réparation coûte $50$ € par jour. $C$ est le coût total d’un jour, en euros. Exprimer $C$ en fonction de $Z$, puis calculer $E(C)$ et $\sigma(C)$.

::: corrige
1. $X$ suit la loi $\mathcal{B}(40 \,;\, 0{,}1)$ : $E(X) = 4$ et $V(X) = 3{,}6$. $Y$ suit la loi $\mathcal{B}(60 \,;\, 0{,}1)$ : $E(Y) = 6$ et $V(Y) = 5{,}4$.
2. $E(Z) = 4 + 6 = 10$ et, par indépendance, $V(Z) = 3{,}6 + 5{,}4 = 9$. $Z$ compte les défauts sur $100$ montres : elle suit la loi $\mathcal{B}(100 \,;\, 0{,}1)$. On retrouve $E(Z) = 10$ et $V(Z) = 10 \times 0{,}9 = 9$.
3. $P(Z \leqslant 15) \approx 0{,}960$ et $P(Z = 10) \approx 0{,}132$
4. $C = 12Z + 50$. $E(C) = 12 \times 10 + 50 = 170$ € et $\sigma(C) = 12\sigma(Z) = 12 \times 3 = 36$ €.
:::

#### Exercice Un trajet en trois étapes {Bac}
Chaque matin, Inès prend le bus, puis le métro, puis marche $5$ minutes. La durée du trajet en bus, en minutes, est une variable aléatoire $B$ d’espérance $12$ et d’écart type $3$. Celle du trajet en métro est une variable aléatoire $R$ d’espérance $20$ et d’écart type $4$. $B$ et $R$ sont indépendantes. $T$ est la durée totale.
1. Exprimer $T$ en fonction de $B$ et de $R$. Calculer $E(T)$, $V(T)$ et $\sigma(T)$.
2. Un mois compte $20$ trajets, dont les durées $T_1$, …, $T_{20}$ sont indépendantes et suivent la même loi que $T$. $S$ est la durée totale du mois et $M$ la durée moyenne. Calculer l’espérance et l’écart type (au dixième) de $S$ et de $M$.
3. Pourquoi l’écart type de $M$ est-il plus petit que celui de $T$ ?

::: corrige
1. $T = B + R + 5$. $E(T) = 12 + 20 + 5 = 37$ min. $V(T) = 3^2 + 4^2 = 25$ (la constante $5$ ne change pas la variance) et $\sigma(T) = 5$ min.
2. $E(S) = 20 \times 37 = 740$ min et $\sigma(S) = \sqrt{20 \times 25} = \sqrt{500} \approx 22{,}4$ min. Pour la moyenne, $E(M) = 37$ min et l’écart type est $\dfrac{5}{\sqrt{20}} \approx 1{,}1$ min.
3. Dans une moyenne, les trajets plus longs que prévu et les trajets plus courts se compensent en partie : la moyenne varie moins qu’un seul trajet.
:::

#### Exercice Répartir le risque
Un placement de $1\,000$ € rapporte un gain aléatoire, d’espérance $50$ € et d’écart type $30$ €. Élise place $2\,000$ €.
1. Première idée : elle place les $2\,000$ € sur le même placement. Son gain est $2X$, où $X$ est le gain pour $1\,000$ €. Calculer l’espérance et l’écart type de son gain.
2. Seconde idée : elle partage la somme entre deux placements de ce type, dont les gains $X$ et $Y$ sont indépendants. Calculer l’espérance et l’écart type (au dixième) de son gain.
3. Comparer les deux idées.
4. Elle partage maintenant une somme de $1\,000n$ € entre $n$ placements indépendants de ce type. Exprimer l’espérance et l’écart type du gain total. Vers quoi tend le quotient de l’écart type par l’espérance quand $n$ tend vers $+\infty$ ?

::: corrige
1. $E(2X) = 100$ € et $\sigma(2X) = 2 \times 30 = 60$ €.
2. $E(X + Y) = 100$ €. $V(X + Y) = 900 + 900 = 1\,800$ et $\sigma(X + Y) \approx 42{,}4$ €.
3. Le gain espéré est le même, mais l’écart type est plus petit quand elle partage la somme : son gain est moins incertain.
4. L’espérance est $50n$ et l’écart type est $30\sqrt{n}$. Le quotient est $\dfrac{30\sqrt{n}}{50n} = \dfrac{0{,}6}{\sqrt{n}}$ : il tend vers $0$.
:::

#### Exercice Simuler un échantillon {Algorithmique}
On rappelle que `randint(1, 6)` renvoie un entier au hasard entre $1$ et $6$.
1. Compléter la fonction `moyenne`, qui simule $n$ lancers d’un dé et renvoie la moyenne des numéros obtenus.

```
from random import randint
from math import sqrt

def moyenne(n):
    s = 0
    for i in range(n):
        s = s + ...
    return ...
```

2. La fonction `ecart_type` calcule l’écart type d’une liste de nombres. Que représente `ecart_type([moyenne(100) for i in range(1000)])` ?

```
def ecart_type(L):
    m = sum(L) / len(L)
    v = sum([(x - m) ** 2 for x in L]) / len(L)
    return sqrt(v)
```

3. Le numéro obtenu avec un dé a pour variance $\dfrac{35}{12}$. De quelle valeur le résultat devrait-il être proche ? Arrondir au centième.

::: corrige
1. Fonction complétée :

```
from random import randint
from math import sqrt

def moyenne(n):
    s = 0
    for i in range(n):
        s = s + randint(1, 6)
    return s / n
```

2. On simule $1\,000$ échantillons de taille $100$. On calcule la moyenne de chacun, puis l’écart type de ces $1\,000$ moyennes.
3. L’écart type de $M_{100}$ est $\sqrt{\dfrac{1}{100} \times \dfrac{35}{12}} \approx 0{,}17$.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. $X$ et $Y$ sont indépendantes, $E(X) = 10$, $\sigma(X) = 2$, $E(Y) = 7$ et $\sigma(Y) = 1$. Calculer l’espérance et l’écart type (au centième) de $X + Y$, puis de $X - 3Y$.
2. $X$ suit la loi $\mathcal{B}(n \,;\, p)$. Démontrer que $E(X) = np$ et $V(X) = np(1 - p)$.
3. Une machine remplit des sachets de thé. La masse d’un sachet, en grammes, a pour espérance $2$ et pour écart type $0{,}1$. Une boîte contient $25$ sachets, dont les masses sont indépendantes. Calculer l’espérance et l’écart type de la masse totale de thé, puis de la masse moyenne d’un sachet de la boîte.

::: corrige
1. $E(X + Y) = 17$ et $\sigma(X + Y) = \sqrt{4 + 1} = \sqrt{5} \approx 2{,}24$. $E(X - 3Y) = 10 - 21 = -11$ et $\sigma(X - 3Y) = \sqrt{4 + 9 \times 1} = \sqrt{13} \approx 3{,}61$.
2. Voir la démonstration du cours, partie 4.
3. Masse totale : $E = 25 \times 2 = 50$ g et $\sigma = \sqrt{25} \times 0{,}1 = 0{,}5$ g. Masse moyenne : $E = 2$ g et l’écart type est $\dfrac{0{,}1}{\sqrt{25}} = 0{,}02$ g.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. $X$ a pour loi $P(X = 0) = 0{,}2$, $P(X = 1) = 0{,}5$ et $P(X = 3) = 0{,}3$.
   a. Calculer $E(X)$ et $V(X)$.
   b. $(X_1 \,;\, \dots \,;\, X_{100})$ est un échantillon de taille $100$ de la loi de $X$, et $S$ est la somme de ses variables. Calculer $E(S)$ et $V(S)$.
2. $(X_1 \,;\, \dots \,;\, X_n)$ est un échantillon d’une loi d’espérance $\mu$ et de variance $V$. Démontrer que sa moyenne $M_n$ vérifie $E(M_n) = \mu$ et $V(M_n) = \dfrac{V}{n}$.
3. Un joueur lance $30$ fois un dé équilibré à $6$ faces, puis $20$ fois une pièce équilibrée. $N$ est le nombre de six, plus le nombre de piles. Calculer $E(N)$ et $V(N)$. $N$ suit-elle une loi binomiale ?

::: corrige
1. a. $E(X) = 0{,}5 + 0{,}9 = 1{,}4$. $E(X^2) = 0{,}5 + 9 \times 0{,}3 = 3{,}2$ et $V(X) = 3{,}2 - 1{,}4^2 = 1{,}24$.
   b. $E(S) = 100 \times 1{,}4 = 140$ et $V(S) = 100 \times 1{,}24 = 124$.
2. Voir la démonstration du cours, partie 5.
3. Le nombre de six suit la loi $\mathcal{B}\left(30 \,;\, \dfrac{1}{6}\right)$ et le nombre de piles la loi $\mathcal{B}(20 \,;\, 0{,}5)$. $E(N) = 5 + 10 = 15$. Par indépendance, $V(N) = 30 \times \dfrac{1}{6} \times \dfrac{5}{6} + 20 \times 0{,}25 = \dfrac{25}{6} + 5 = \dfrac{55}{6}$. $N$ ne suit pas une loi binomiale : avec $n = 50$ épreuves et $E(N) = 15$, il faudrait $p = 0{,}3$ et une variance de $50 \times 0{,}3 \times 0{,}7 = 10{,}5 \neq \dfrac{55}{6}$.
:::

#### Exercice Défi : les chapeaux mélangés {Approfondissement}
$n$ personnes, avec $n \geqslant 2$, laissent leur chapeau à l’entrée. En sortant, chacune en reprend un au hasard : toutes les répartitions des $n$ chapeaux ont la même probabilité. $X$ est le nombre de personnes qui retrouvent leur propre chapeau. Pour $i$ de $1$ à $n$, $X_i$ vaut $1$ si la personne $i$ retrouve son chapeau, et $0$ sinon.
1. Montrer que $P(X_i = 1) = \dfrac{1}{n}$.
2. Exprimer $X$ avec les $X_i$ et en déduire $E(X)$. Que remarque-t-on ?
3. Pour $n = 2$, montrer que $X_1$ et $X_2$ ne sont pas indépendantes.
4. Pour $n = 3$, écrire les six répartitions et déterminer la loi de $X$. Vérifier $E(X)$ et calculer $V(X)$.

::: corrige
1. Il y a $n!$ répartitions. Si la personne $i$ reçoit son chapeau, il y a $(n - 1)!$ façons de répartir les autres. La probabilité est $\dfrac{(n - 1)!}{n!} = \dfrac{1}{n}$.
2. $X = X_1 + X_2 + \dots + X_n$. Par linéarité, sans avoir besoin de l’indépendance, $E(X) = n \times \dfrac{1}{n} = 1$. En moyenne, une personne retrouve son chapeau, quel que soit $n$.
3. Si la personne 1 a son chapeau, la personne 2 aussi : $P(\{X_1 = 1\} \cap \{X_2 = 1\}) = \dfrac{1}{2}$, alors que $P(X_1 = 1) \times P(X_2 = 1) = \dfrac{1}{4}$.
4. Pour chaque répartition, on écrit les numéros des chapeaux reçus par les personnes 1, 2 et 3 : 123 ($X = 3$), 132, 321 et 213 ($X = 1$), 231 et 312 ($X = 0$). $P(X = 0) = \dfrac{2}{6}$, $P(X = 1) = \dfrac{3}{6}$ et $P(X = 3) = \dfrac{1}{6}$. $E(X) = \dfrac{3 + 3}{6} = 1$ et $V(X) = \dfrac{3 + 9}{6} - 1^2 = 1$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Espérances et variances
Calculer les deux nombres.
1. $E(X) = 1$, $V(X) = 6$, $E(Y) = 8$, $V(Y) = 8$, $X$ et $Y$ indépendantes. Calculer $E(X + Y)$ et $V(X + Y)$.
2. $E(X) = -1$, $V(X) = 5$. Calculer $E(-X - 1)$ et $V(-X - 1)$.
3. $X$ suit la loi $\mathcal{B}(40 \,;\, 0{,}1)$. Calculer $E(X)$ et $V(X)$.
4. $E(X) = 6$, $V(X) = 1$, $E(Y) = 3$, $V(Y) = 4$, $X$ et $Y$ indépendantes. Calculer $E(X - Y)$ et $V(X - Y)$.
5. $E(X) = 2$, $V(X) = 5$, $E(Y) = 8$, $V(Y) = 4$, $X$ et $Y$ indépendantes. Calculer $E(X + Y)$ et $V(X + Y)$.
6. $E(X) = 9$, $V(X) = 2$. $S$ est la somme d’un échantillon de taille 18 de la loi de $X$. Calculer $E(S)$ et $V(S)$.
7. $E(X) = 6$, $V(X) = 8$. $M$ est la moyenne d’un échantillon de taille 50 de la loi de $X$. Calculer $E(M)$ et $V(M)$.
8. $E(X) = 6$, $V(X) = 3$. $M$ est la moyenne d’un échantillon de taille 20 de la loi de $X$. Calculer $E(M)$ et $V(M)$.
9. $E(X) = 4$, $V(X) = 1$, $E(Y) = -2$, $V(Y) = 5$, $X$ et $Y$ indépendantes. Calculer $E(X + Y)$ et $V(X + Y)$.
10. $E(X) = -3$, $V(X) = 2$. $S$ est la somme d’un échantillon de taille 14 de la loi de $X$. Calculer $E(S)$ et $V(S)$.
11. $E(X) = 8$, $V(X) = 9$. Calculer $E(3X - 3)$ et $V(3X - 3)$.
12. $E(X) = -4$, $V(X) = 8$. $S$ est la somme d’un échantillon de taille 16 de la loi de $X$. Calculer $E(S)$ et $V(S)$.

::: corrige
1. $9$ et $14$
2. $0$ et $5$
3. $4$ et $3{,}6$
4. $3$ et $5$
5. $10$ et $9$
6. $162$ et $36$
7. $6$ et $0{,}16$
8. $6$ et $0{,}15$
9. $2$ et $6$
10. $-42$ et $28$
11. $21$ et $81$
12. $-64$ et $128$
:::
