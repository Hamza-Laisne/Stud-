---
titre: Suites numériques
niveau: 1re spécialité
matiere: maths
numero: 1
objectifs: Calculer les termes d’une suite | Modéliser une situation par une suite | Étudier le sens de variation d’une suite | Conjecturer une limite et chercher un seuil
---

## Le cours

### 1. Qu’est-ce qu’une suite ?

::: def
Une **suite numérique** $u$ est une fonction définie sur l’ensemble $\mathbb{N}$ des entiers naturels, ou sur les entiers à partir d’un certain rang.
- L’image de l’entier $n$ se note $u_n$ ou $u(n)$. C’est le **terme de rang** $n$.
- La suite se note $(u_n)$, avec des parenthèses.
:::

::: exemple
La suite des nombres impairs : $1$, $3$, $5$, $7$, $9$… Si on commence au rang $0$, alors $u_0 = 1$, $u_1 = 3$, $u_2 = 5$, $u_3 = 7$.
:::

::: attention
- $(u_n)$ est la suite, $u_n$ est un seul nombre.
- Quand la suite commence à $u_0$, le premier terme est $u_0$, le deuxième est $u_1$, et le dixième est $u_9$.
:::

### 2. Définir une suite

::: def Formule explicite
Une suite est définie de façon **explicite** quand $u_n$ s’exprime directement en fonction de $n$ : $u_n = f(n)$.
:::

::: exemple
$u_n = n^2 - 3$. On peut calculer n’importe quel terme tout de suite : $u_{10} = 10^2 - 3 = 97$.
:::

::: def Relation de récurrence
Une suite est définie **par récurrence** quand on donne son premier terme et une relation qui permet de calculer chaque terme à partir du précédent : $u_{n+1} = f(u_n)$.
:::

::: exemple
$u_0 = 3$ et, pour tout entier naturel $n$, $u_{n+1} = 2u_n - 1$.

$u_1 = 2 \times 3 - 1 = 5$, puis $u_2 = 2 \times 5 - 1 = 9$, puis $u_3 = 2 \times 9 - 1 = 17$. Pour calculer $u_{10}$, il faut d’abord calculer tous les termes précédents.
:::

::: attention
$u_{n+1}$ est le terme **suivant**, de rang $n + 1$. $u_n + 1$ est le terme $u_n$ auquel on ajoute $1$. Ce n’est pas la même chose.
:::

Une suite peut aussi être définie par un **algorithme**, ou par un **motif** qui grandit d’étape en étape.

::: exemple Un algorithme
Cette fonction Python renvoie le terme $u_n$ de la suite de l’exemple précédent.
```
def u(n):
    terme = 3
    for k in range(n):
        terme = 2 * terme - 1
    return terme
```
:::

### 3. Représenter une suite

::: prop
Dans un repère, la suite $(u_n)$ est représentée par les points de coordonnées $(n \,;\, u_n)$. On obtient un **nuage de points** : on ne relie pas les points, car $n$ est un entier.
:::

::: exemple
Représentation graphique de la suite définie par $u_n = 0{,}5n^2 - 2n + 3$, pour $n$ allant de $0$ à $6$.

<figure class="fig"><svg viewBox="0 0 238 216" width="238" height="216" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="64.0" y1="12.0" x2="64.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="90.0" y1="12.0" x2="90.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="116.0" y1="12.0" x2="116.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="142.0" y1="12.0" x2="142.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="168.0" y1="12.0" x2="168.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="194.0" y1="12.0" x2="194.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="220.0" y1="12.0" x2="220.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="192.0" x2="220.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="172.0" x2="220.0" y2="172.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="152.0" x2="220.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="132.0" x2="220.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="112.0" x2="220.0" y2="112.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="92.0" x2="220.0" y2="92.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="72.0" x2="220.0" y2="72.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="52.0" x2="220.0" y2="52.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="32.0" x2="220.0" y2="32.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="220.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="192.0" x2="229.0" y2="192.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="192.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M224.0 188.0L230.0 192.0L224.0 196.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="64.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="90.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="116.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="142.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="194.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="220.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="116.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="96.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="76.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="56.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="36.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">9</text><circle cx="38.0" cy="132.0" r="3.4" fill="#0A0F1F"/><circle cx="64.0" cy="162.0" r="3.4" fill="#0A0F1F"/><circle cx="90.0" cy="172.0" r="3.4" fill="#0A0F1F"/><circle cx="116.0" cy="162.0" r="3.4" fill="#0A0F1F"/><circle cx="142.0" cy="132.0" r="3.4" fill="#0A0F1F"/><circle cx="168.0" cy="82.0" r="3.4" fill="#0A0F1F"/><circle cx="194.0" cy="12.0" r="3.4" fill="#0A0F1F"/></svg></figure>

:::

### 4. Sens de variation

::: def
- $(u_n)$ est **croissante** si, pour tout entier naturel $n$, $u_{n+1} \geqslant u_n$.
- $(u_n)$ est **décroissante** si, pour tout entier naturel $n$, $u_{n+1} \leqslant u_n$.
- $(u_n)$ est **constante** si, pour tout entier naturel $n$, $u_{n+1} = u_n$.

Une suite croissante ou décroissante est dite **monotone**. Certaines suites ne sont ni croissantes ni décroissantes.
:::

::: methode Étudier le signe de la différence
On calcule $u_{n+1} - u_n$, puis on étudie son signe.
- Si $u_{n+1} - u_n \geqslant 0$ pour tout $n$, la suite est croissante.
- Si $u_{n+1} - u_n \leqslant 0$ pour tout $n$, la suite est décroissante.

Exemple avec $u_n = n^2 + 2n$ :

$u_{n+1} - u_n = (n+1)^2 + 2(n+1) - (n^2 + 2n) = n^2 + 2n + 1 + 2n + 2 - n^2 - 2n = 2n + 3$

Pour tout entier naturel $n$, $2n + 3 > 0$ : la suite est strictement croissante.
:::

::: methode Comparer un quotient à 1
Si **tous les termes sont strictement positifs**, on peut calculer $\dfrac{u_{n+1}}{u_n}$ et le comparer à $1$.
- Si $\dfrac{u_{n+1}}{u_n} \geqslant 1$ pour tout $n$, la suite est croissante.
- Si $\dfrac{u_{n+1}}{u_n} \leqslant 1$ pour tout $n$, la suite est décroissante.

Cette méthode est pratique quand il y a des puissances.
:::

::: prop Avec une fonction
Si $u_n = f(n)$ et si $f$ est croissante sur $[0 \,;\, +\infty[$, alors $(u_n)$ est croissante. De même, si $f$ est décroissante sur $[0 \,;\, +\infty[$, alors $(u_n)$ est décroissante.
:::

::: attention
Cette propriété n’est valable que pour une suite définie par $u_n = f(n)$. Pour une suite définie par $u_{n+1} = f(u_n)$, le sens de variation de $f$ ne donne pas directement celui de la suite.
:::

### 5. Vers la notion de limite

Que deviennent les termes $u_n$ quand $n$ devient de plus en plus grand ? On calcule des termes de rang élevé et on **conjecture**.

::: exemple Quatre comportements possibles
- $u_n = 2 + \dfrac{1}{n}$ (pour $n \geqslant 1$) : $u_{10} = 2{,}1$, $u_{100} = 2{,}01$, $u_{1\,000} = 2{,}001$. Les termes se rapprochent de $2$. La suite semble avoir pour **limite** $2$.
- $v_n = n^2$ : les termes deviennent aussi grands que l’on veut. La suite semble avoir pour limite $+\infty$.
- $w_n = 5 - 3n$ : les termes sont négatifs à partir du rang $2$ et de plus en plus loin de $0$. La suite semble avoir pour limite $-\infty$.
- $t_n = (-1)^n$ : les termes valent tour à tour $1$ et $-1$. La suite **n’a pas de limite**.
:::

::: methode Chercher un seuil
Chercher un seuil, c’est trouver le premier rang à partir duquel les termes dépassent un nombre donné, ou passent en dessous. On ne connaît pas à l’avance le nombre d’étapes, donc on utilise une boucle `while`.

Exemple : $u_0 = 3$ et $u_{n+1} = 2u_n - 1$. Quel est le premier rang $n$ tel que $u_n > 1\,000$ ?
```
def seuil():
    n = 0
    u = 3
    while u <= 1000:
        u = 2 * u - 1
        n = n + 1
    return n
```
La boucle continue tant que le but n’est **pas** atteint. La fonction renvoie $9$, car $u_8 = 513$ et $u_9 = 1\,025$.
:::

## Exercices

### Niveau 1 · Calculer des termes

#### Exercice {Échauffement}
Calculer les quatre premiers termes de chaque suite, définie pour tout entier naturel $n$.
1. $u_n = 5n - 2$
2. $u_n = n^2 - n + 1$
3. $u_n = \dfrac{6}{n+1}$
4. $u_n = (-2)^n$

::: corrige
1. $u_0 = -2$, $u_1 = 3$, $u_2 = 8$, $u_3 = 13$
2. $u_0 = 1$, $u_1 = 1$, $u_2 = 3$, $u_3 = 7$
3. $u_0 = 6$, $u_1 = 3$, $u_2 = 2$, $u_3 = \dfrac{3}{2}$
4. $u_0 = 1$, $u_1 = -2$, $u_2 = 4$, $u_3 = -8$
:::

#### Exercice Par récurrence {Échauffement}
Calculer $u_1$, $u_2$ et $u_3$.
1. $u_0 = 2$ et $u_{n+1} = 3u_n - 1$
2. $u_0 = 20$ et $u_{n+1} = \dfrac{u_n}{2} + 4$
3. $u_0 = 1$ et $u_{n+1} = u_n + 2n + 1$
4. $u_0 = -1$ et $u_{n+1} = u_n^2 - 3$

::: corrige
1. $u_1 = 5$, $u_2 = 14$, $u_3 = 41$
2. $u_1 = 14$, $u_2 = 11$, $u_3 = 9{,}5$
3. $u_1 = 1 + 2 \times 0 + 1 = 2$, $u_2 = 2 + 2 \times 1 + 1 = 5$, $u_3 = 5 + 2 \times 2 + 1 = 10$
4. $u_1 = (-1)^2 - 3 = -2$, $u_2 = (-2)^2 - 3 = 1$, $u_3 = 1^2 - 3 = -2$
:::

#### Exercice Bien lire les indices
$(u_n)$ est la suite définie pour tout entier naturel $n$ par $u_n = n^2 - n$. Exprimer en fonction de $n$, sous forme développée :
1. $u_{n+1}$
2. $u_n + 1$
3. $u_{2n}$
4. $u_{n+1} - u_n$

::: corrige
1. $u_{n+1} = (n+1)^2 - (n+1) = n^2 + 2n + 1 - n - 1 = n^2 + n$
2. $u_n + 1 = n^2 - n + 1$
3. $u_{2n} = (2n)^2 - 2n = 4n^2 - 2n$
4. $u_{n+1} - u_n = n^2 + n - (n^2 - n) = 2n$
:::

#### Exercice Lire un graphique
Voici la représentation graphique des premiers termes d’une suite $(u_n)$.

<figure class="fig"><svg viewBox="0 0 238 244" width="238" height="244" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="64.0" y1="12.0" x2="64.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="90.0" y1="12.0" x2="90.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="116.0" y1="12.0" x2="116.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="142.0" y1="12.0" x2="142.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="168.0" y1="12.0" x2="168.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="194.0" y1="12.0" x2="194.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="220.0" y1="12.0" x2="220.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="220.0" x2="220.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="194.0" x2="220.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="168.0" x2="220.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="142.0" x2="220.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="116.0" x2="220.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="90.0" x2="220.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="64.0" x2="220.0" y2="64.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="38.0" x2="220.0" y2="38.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="220.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="142.0" x2="229.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="220.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M224.0 138.0L230.0 142.0L224.0 146.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="64.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="90.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="116.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="142.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="194.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="220.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="224.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="198.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="172.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="120.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="68.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="42.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><circle cx="38.0" cy="38.0" r="3.4" fill="#0A0F1F"/><circle cx="64.0" cy="116.0" r="3.4" fill="#0A0F1F"/><circle cx="90.0" cy="168.0" r="3.4" fill="#0A0F1F"/><circle cx="116.0" cy="194.0" r="3.4" fill="#0A0F1F"/><circle cx="142.0" cy="168.0" r="3.4" fill="#0A0F1F"/><circle cx="168.0" cy="116.0" r="3.4" fill="#0A0F1F"/><circle cx="194.0" cy="38.0" r="3.4" fill="#0A0F1F"/></svg></figure>


1. Lire $u_0$, $u_3$ et $u_6$.
2. Pour quels rangs lus sur le graphique a-t-on $u_n = 1$ ?
3. Pour quels rangs lus sur le graphique a-t-on $u_n < 0$ ?
4. La suite $(u_n)$ est-elle monotone ?

::: corrige
1. $u_0 = 4$, $u_3 = -2$ et $u_6 = 4$.
2. Pour $n = 1$ et $n = 5$.
3. Pour $n = 2$, $n = 3$ et $n = 4$.
4. Non : $u_1 < u_0$, donc elle n’est pas croissante, et $u_4 > u_3$, donc elle n’est pas décroissante.
:::

### Niveau 2 · Modéliser par une suite

#### Exercice Les allumettes {Échauffement}
On construit une rangée de carrés avec des allumettes. À l’étape $n$, la rangée contient $n$ carrés. On note $a_n$ le nombre d’allumettes utilisées à l’étape $n$.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 54 54" width="54" height="54" font-family="Inter"><line x1="15.0" y1="12.0" x2="39.0" y2="12.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="39.0" cy="12.0" r="2.6" fill="#FF5A4E"/><line x1="15.0" y1="42.0" x2="39.0" y2="42.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="39.0" cy="42.0" r="2.6" fill="#FF5A4E"/><line x1="12.0" y1="15.0" x2="12.0" y2="39.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="12.0" cy="39.0" r="2.6" fill="#FF5A4E"/><line x1="42.0" y1="15.0" x2="42.0" y2="39.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="42.0" cy="39.0" r="2.6" fill="#FF5A4E"/></svg><figcaption>Étape 1</figcaption></figure><figure class="fig"><svg viewBox="0 0 84 54" width="84" height="54" font-family="Inter"><line x1="15.0" y1="12.0" x2="39.0" y2="12.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="39.0" cy="12.0" r="2.6" fill="#FF5A4E"/><line x1="15.0" y1="42.0" x2="39.0" y2="42.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="39.0" cy="42.0" r="2.6" fill="#FF5A4E"/><line x1="45.0" y1="12.0" x2="69.0" y2="12.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="69.0" cy="12.0" r="2.6" fill="#FF5A4E"/><line x1="45.0" y1="42.0" x2="69.0" y2="42.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="69.0" cy="42.0" r="2.6" fill="#FF5A4E"/><line x1="12.0" y1="15.0" x2="12.0" y2="39.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="12.0" cy="39.0" r="2.6" fill="#FF5A4E"/><line x1="42.0" y1="15.0" x2="42.0" y2="39.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="42.0" cy="39.0" r="2.6" fill="#FF5A4E"/><line x1="72.0" y1="15.0" x2="72.0" y2="39.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="72.0" cy="39.0" r="2.6" fill="#FF5A4E"/></svg><figcaption>Étape 2</figcaption></figure><figure class="fig"><svg viewBox="0 0 114 54" width="114" height="54" font-family="Inter"><line x1="15.0" y1="12.0" x2="39.0" y2="12.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="39.0" cy="12.0" r="2.6" fill="#FF5A4E"/><line x1="15.0" y1="42.0" x2="39.0" y2="42.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="39.0" cy="42.0" r="2.6" fill="#FF5A4E"/><line x1="45.0" y1="12.0" x2="69.0" y2="12.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="69.0" cy="12.0" r="2.6" fill="#FF5A4E"/><line x1="45.0" y1="42.0" x2="69.0" y2="42.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="69.0" cy="42.0" r="2.6" fill="#FF5A4E"/><line x1="75.0" y1="12.0" x2="99.0" y2="12.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="99.0" cy="12.0" r="2.6" fill="#FF5A4E"/><line x1="75.0" y1="42.0" x2="99.0" y2="42.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="99.0" cy="42.0" r="2.6" fill="#FF5A4E"/><line x1="12.0" y1="15.0" x2="12.0" y2="39.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="12.0" cy="39.0" r="2.6" fill="#FF5A4E"/><line x1="42.0" y1="15.0" x2="42.0" y2="39.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="42.0" cy="39.0" r="2.6" fill="#FF5A4E"/><line x1="72.0" y1="15.0" x2="72.0" y2="39.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="72.0" cy="39.0" r="2.6" fill="#FF5A4E"/><line x1="102.0" y1="15.0" x2="102.0" y2="39.0" stroke="#2F5BFF" stroke-width="3"/><circle cx="102.0" cy="39.0" r="2.6" fill="#FF5A4E"/></svg><figcaption>Étape 3</figcaption></figure></div>


1. Donner $a_1$, $a_2$, $a_3$ et $a_4$.
2. Exprimer $a_{n+1}$ en fonction de $a_n$.
3. Expliquer pourquoi $a_n = 3n + 1$ pour tout entier $n \geqslant 1$.
4. Combien de carrés peut-on construire au maximum avec $100$ allumettes ?

::: corrige
1. $a_1 = 4$, $a_2 = 7$, $a_3 = 10$ et $a_4 = 13$.
2. Pour ajouter un carré, il faut $3$ allumettes de plus : $a_{n+1} = a_n + 3$.
3. On pose une première allumette verticale à gauche. Chacun des $n$ carrés demande ensuite $3$ allumettes. Il y a donc $1 + 3n$ allumettes.
4. $3n + 1 \leqslant 100$ équivaut à $n \leqslant 33$. On peut construire au maximum $33$ carrés.
:::

#### Exercice Du texte à la relation
Dans chaque cas, donner le premier terme $u_0$ et exprimer $u_{n+1}$ en fonction de $u_n$.
1. Une ville a $12\,000$ habitants en 2026. Chaque année, sa population augmente de $2$ %. $u_n$ est la population en $2026 + n$.
2. Une citerne contient $800$ litres d’eau. Chaque jour, on en prélève $35$ litres. $u_n$ est la quantité d’eau, en litres, au bout de $n$ jours.
3. Une médiathèque a $500$ abonnés. Chaque année, $20$ % des abonnés ne renouvellent pas leur abonnement et $150$ nouvelles personnes s’abonnent. $u_n$ est le nombre d’abonnés au bout de $n$ années.

::: corrige
1. $u_0 = 12\,000$ et $u_{n+1} = 1{,}02u_n$.
2. $u_0 = 800$ et $u_{n+1} = u_n - 35$.
3. $u_0 = 500$. Il reste $80$ % des abonnés, puis on en ajoute $150$ : $u_{n+1} = 0{,}8u_n + 150$.
:::

#### Exercice Les poignées de main
Dans une salle, $n$ personnes se serrent la main. Chaque personne serre une seule fois la main de chacune des autres. On note $p_n$ le nombre total de poignées de main, pour $n \geqslant 1$.
1. Donner $p_1$, $p_2$, $p_3$ et $p_4$.
2. Une personne de plus entre dans la salle, où se trouvent déjà $n$ personnes. Combien de nouvelles poignées de main y aura-t-il ? En déduire $p_{n+1}$ en fonction de $p_n$ et de $n$.
3. Vérifier que la suite définie par $q_n = \dfrac{n(n-1)}{2}$ a le même premier terme et vérifie la même relation de récurrence.
4. Combien de poignées de main échangent $30$ personnes ?

::: corrige
1. $p_1 = 0$, $p_2 = 1$, $p_3 = 3$ et $p_4 = 6$.
2. La nouvelle personne serre la main des $n$ personnes présentes : $p_{n+1} = p_n + n$.
3. $q_1 = \dfrac{1 \times 0}{2} = 0 = p_1$. De plus, $q_n + n = \dfrac{n(n-1)}{2} + \dfrac{2n}{2} = \dfrac{n^2 + n}{2} = \dfrac{(n+1)n}{2} = q_{n+1}$. Les deux suites ont donc les mêmes termes.
4. $p_{30} = \dfrac{30 \times 29}{2} = 435$ poignées de main.
:::

#### Exercice Lire un programme {Algorithmique}
On considère la fonction Python suivante.
```
def mystere(n):
    u = 5
    for k in range(n):
        u = 0.5 * u + 3
    return u
```
1. Que renvoie `mystere(0)` ? Et `mystere(2)` ?
2. Donner le premier terme et la relation de récurrence de la suite $(u_n)$ calculée par cette fonction.
3. Modifier le programme pour qu’il calcule les termes de la suite définie par $v_0 = 2$ et $v_{n+1} = v_n^2 - 1$.

::: corrige
1. `mystere(0)` renvoie $5$ : la boucle n’est pas exécutée. Avec $n = 2$, `u` vaut $5$, puis $0{,}5 \times 5 + 3 = 5{,}5$, puis $0{,}5 \times 5{,}5 + 3 = 5{,}75$. `mystere(2)` renvoie $5{,}75$.
2. $u_0 = 5$ et, pour tout entier naturel $n$, $u_{n+1} = 0{,}5u_n + 3$.
3. On change la valeur de départ et le calcul :
```
def v(n):
    terme = 2
    for k in range(n):
        terme = terme ** 2 - 1
    return terme
```
:::

### Niveau 3 · Sens de variation

#### Exercice Avec la différence {Échauffement}
Pour chaque suite, calculer $u_{n+1} - u_n$, puis donner le sens de variation de la suite.
1. $u_n = 5 - 3n$
2. $u_n = n^2 + n$
3. $u_0 = 4$ et $u_{n+1} = u_n + n^2 + 1$
4. $u_n = \dfrac{1}{n+1}$

::: corrige
1. $u_{n+1} - u_n = 5 - 3(n+1) - (5 - 3n) = -3 < 0$ : la suite est strictement décroissante.
2. $u_{n+1} - u_n = (n+1)^2 + (n+1) - n^2 - n = 2n + 2 > 0$ : la suite est strictement croissante.
3. $u_{n+1} - u_n = n^2 + 1 > 0$ : la suite est strictement croissante.
4. $u_{n+1} - u_n = \dfrac{1}{n+2} - \dfrac{1}{n+1} = \dfrac{(n+1) - (n+2)}{(n+1)(n+2)} = \dfrac{-1}{(n+1)(n+2)} < 0$ : la suite est strictement décroissante.
:::

#### Exercice À partir d’un certain rang
$(u_n)$ est définie pour tout entier naturel $n$ par $u_n = n^2 - 7n + 3$.
1. Calculer $u_0$, $u_1$ et $u_2$. Peut-on en déduire le sens de variation de la suite ?
2. Montrer que $u_{n+1} - u_n = 2n - 6$.
3. En déduire que la suite est croissante à partir d’un certain rang, que l’on précisera.

::: corrige
1. $u_0 = 3$, $u_1 = -3$ et $u_2 = -7$. Non : trois termes ne suffisent pas. On peut seulement dire que la suite n’est pas croissante.
2. $u_{n+1} - u_n = (n+1)^2 - 7(n+1) + 3 - (n^2 - 7n + 3) = 2n + 1 - 7 = 2n - 6$
3. $2n - 6 \geqslant 0$ équivaut à $n \geqslant 3$. La suite est croissante à partir du rang $3$.
:::

#### Exercice Avec le quotient
Les termes de ces suites sont strictement positifs. Calculer $\dfrac{u_{n+1}}{u_n}$, puis donner le sens de variation de la suite.
1. $u_n = \dfrac{3^n}{5}$, pour $n \geqslant 0$
2. $u_n = \dfrac{2^n}{n}$, pour $n \geqslant 1$
3. $u_n = \dfrac{n}{3^n}$, pour $n \geqslant 1$

::: corrige
1. $\dfrac{u_{n+1}}{u_n} = \dfrac{3^{n+1}}{5} \times \dfrac{5}{3^n} = 3 > 1$ : la suite est strictement croissante.
2. $\dfrac{u_{n+1}}{u_n} = \dfrac{2^{n+1}}{n+1} \times \dfrac{n}{2^n} = \dfrac{2n}{n+1}$. Pour $n \geqslant 1$, $2n - (n+1) = n - 1 \geqslant 0$, donc $2n \geqslant n + 1$ et le quotient est supérieur ou égal à $1$ : la suite est croissante.
3. $\dfrac{u_{n+1}}{u_n} = \dfrac{n+1}{3^{n+1}} \times \dfrac{3^n}{n} = \dfrac{n+1}{3n}$. Pour $n \geqslant 1$, $3n - (n+1) = 2n - 1 > 0$, donc $n + 1 < 3n$ et le quotient est strictement inférieur à $1$ : la suite est strictement décroissante.
:::

#### Exercice Choisir sa méthode
Étudier le sens de variation de chaque suite, avec la méthode la plus adaptée.
1. $u_n = \sqrt{n}$
2. $u_n = 2n - (-1)^n$
3. $u_0 = 1$ et $u_{n+1} = u_n - u_n^2$

::: corrige
1. $u_n = f(n)$ avec $f(x) = \sqrt{x}$. La fonction racine carrée est strictement croissante sur $[0 \,;\, +\infty[$, donc la suite est strictement croissante.
2. $u_{n+1} - u_n = 2(n+1) - (-1)^{n+1} - 2n + (-1)^n = 2 + 2 \times (-1)^n$, car $(-1)^{n+1} = -(-1)^n$. Cette différence vaut $4$ si $n$ est pair et $0$ si $n$ est impair. Elle est toujours positive ou nulle : la suite est croissante.
3. $u_{n+1} - u_n = -u_n^2 \leqslant 0$ : la suite est décroissante.
:::

### Niveau 4 · Limites, seuils et problèmes

#### Exercice Conjecturer une limite {Échauffement}
Calculer les termes de rang $10$, $100$ et $1\,000$ de chaque suite, puis conjecturer sa limite éventuelle.
1. $u_n = \dfrac{1}{n}$
2. $u_n = 4 - \dfrac{3}{n}$
3. $u_n = -n^2 + 5$
4. $u_n = 3 \times (-1)^n$

::: corrige
1. $u_{10} = 0{,}1$, $u_{100} = 0{,}01$ et $u_{1\,000} = 0{,}001$ : la suite semble avoir pour limite $0$.
2. $u_{10} = 3{,}7$, $u_{100} = 3{,}97$ et $u_{1\,000} = 3{,}997$ : la suite semble avoir pour limite $4$.
3. $u_{10} = -95$, $u_{100} = -9\,995$ et $u_{1\,000} = -999\,995$ : la suite semble avoir pour limite $-\infty$.
4. $u_{10} = u_{100} = u_{1\,000} = 3$, car ces rangs sont pairs. Mais les termes de rang impair valent $-3$ : la suite n’a pas de limite.
:::

#### Exercice Les abonnés {Algorithmique}
Un club de sport a $1\,000$ abonnés. Chaque mois, il perd $10$ % de ses abonnés et en gagne $50$ nouveaux. On note $u_n$ le nombre d’abonnés au bout de $n$ mois.
1. Donner $u_0$, puis exprimer $u_{n+1}$ en fonction de $u_n$.
2. Calculer $u_1$ et $u_2$.
3. Compléter la fonction suivante, qui renvoie le premier rang à partir duquel le nombre d’abonnés est inférieur à $600$.
```
def seuil():
    n = 0
    u = 1000
    while ............ :
        u = ............
        n = n + 1
    return n
```
4. À la calculatrice, on obtient $u_{15} \approx 603$ et $u_{16} \approx 593$. Que renvoie la fonction ? Interpréter le résultat.
5. La calculatrice donne aussi $u_{50} \approx 502{,}6$ et $u_{100} \approx 500{,}01$. Quelle conjecture peut-on faire ?

::: corrige
1. $u_0 = 1\,000$. Il reste $90$ % des abonnés, puis on en ajoute $50$ : $u_{n+1} = 0{,}9u_n + 50$.
2. $u_1 = 0{,}9 \times 1\,000 + 50 = 950$ et $u_2 = 0{,}9 \times 950 + 50 = 905$.
3. La boucle continue tant que `u` n’est pas inférieur à $600$ :
```
def seuil():
    n = 0
    u = 1000
    while u >= 600:
        u = 0.9 * u + 50
        n = n + 1
    return n
```
4. La fonction renvoie $16$ : le nombre d’abonnés passe sous $600$ au bout de $16$ mois.
5. La suite semble avoir pour limite $500$ : à long terme, le club aurait environ $500$ abonnés.
:::

#### Exercice Les lapins de Fibonacci
Au XIII<sup>e</sup> siècle, Fibonacci pose ce problème. Un couple de jeunes lapins est placé dans un enclos. Un couple est adulte au bout d’un mois. Ensuite, il donne naissance à un nouveau couple chaque mois. Aucun lapin ne meurt. On note $F_n$ le nombre de couples présents au mois $n$. On a $F_1 = 1$ et $F_2 = 1$.
1. Expliquer pourquoi, pour tout entier $n \geqslant 1$, $F_{n+2} = F_{n+1} + F_n$.
2. Calculer les termes jusqu’à $F_{12}$. Combien y a-t-il de couples au mois $12$ ?
3. Calculer une valeur approchée au millième de $\dfrac{F_{10}}{F_9}$, $\dfrac{F_{11}}{F_{10}}$ et $\dfrac{F_{12}}{F_{11}}$. Comparer avec le nombre d’or $\dfrac{1 + \sqrt{5}}{2}$.

::: corrige
1. Au mois $n + 2$, on retrouve les $F_{n+1}$ couples du mois précédent. Il y a en plus les nouveaux couples. Ils sont nés des couples adultes, qui sont ceux déjà présents au mois $n$ : il y en a $F_n$. Donc $F_{n+2} = F_{n+1} + F_n$.
2. $1$, $1$, $2$, $3$, $5$, $8$, $13$, $21$, $34$, $55$, $89$, $144$. Il y a $144$ couples au mois $12$.
3. $\dfrac{55}{34} \approx 1{,}618$, $\dfrac{89}{55} \approx 1{,}618$ et $\dfrac{144}{89} \approx 1{,}618$. Le nombre d’or vaut aussi environ $1{,}618$ : les quotients semblent s’en rapprocher.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. Si $u_0 < u_1 < u_2$, alors la suite $(u_n)$ est croissante.
2. Si $u_{n+1} = u_n + n$ pour tout entier naturel $n$, alors la suite $(u_n)$ est croissante.
3. Une suite croissante a toujours pour limite $+\infty$.
4. Une suite est toujours croissante ou décroissante.

::: corrige
1. Faux : par exemple, une suite peut commencer par $1$, $2$, $3$ et avoir pour terme suivant $0$. Trois termes ne suffisent pas.
2. Vrai : $u_{n+1} - u_n = n \geqslant 0$ pour tout entier naturel $n$.
3. Faux : la suite définie pour $n \geqslant 1$ par $u_n = 4 - \dfrac{3}{n}$ est croissante, et tous ses termes sont inférieurs à $4$.
4. Faux : la suite définie par $u_n = (-1)^n$ n’est ni croissante ni décroissante.
:::

#### Exercice Les nombres triangulaires {Bac}
On dispose des jetons en triangle. $T_n$ est le nombre de jetons du triangle qui a $n$ rangées, pour $n \geqslant 1$.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 70 34" width="70" height="34" font-family="Inter"><circle cx="18.0" cy="16.0" r="6.5" fill="#2F5BFF"/></svg><figcaption>T₁ = 1</figcaption></figure><figure class="fig"><svg viewBox="0 0 70 54" width="70" height="54" font-family="Inter"><circle cx="28.0" cy="16.0" r="6.5" fill="#2F5BFF"/><circle cx="18.0" cy="36.0" r="6.5" fill="#2F5BFF"/><circle cx="38.0" cy="36.0" r="6.5" fill="#2F5BFF"/></svg><figcaption>T₂ = 3</figcaption></figure><figure class="fig"><svg viewBox="0 0 76 74" width="76" height="74" font-family="Inter"><circle cx="38.0" cy="16.0" r="6.5" fill="#2F5BFF"/><circle cx="28.0" cy="36.0" r="6.5" fill="#2F5BFF"/><circle cx="48.0" cy="36.0" r="6.5" fill="#2F5BFF"/><circle cx="18.0" cy="56.0" r="6.5" fill="#2F5BFF"/><circle cx="38.0" cy="56.0" r="6.5" fill="#2F5BFF"/><circle cx="58.0" cy="56.0" r="6.5" fill="#2F5BFF"/></svg><figcaption>T₃ = 6</figcaption></figure></div>


1. Donner $T_4$ et $T_5$.
2. Exprimer $T_{n+1}$ en fonction de $T_n$ et de $n$.
3. En déduire le sens de variation de la suite $(T_n)$.
4. On admet que $T_n = \dfrac{n(n+1)}{2}$. Démontrer que $T_n + T_{n+1} = (n+1)^2$.
5. Vérifier cette égalité pour $n = 3$, puis l’expliquer avec un dessin.

::: corrige
1. $T_4 = 6 + 4 = 10$ et $T_5 = 10 + 5 = 15$.
2. On ajoute une rangée de $n + 1$ jetons : $T_{n+1} = T_n + n + 1$.
3. $T_{n+1} - T_n = n + 1 > 0$ : la suite est strictement croissante.
4. $T_n + T_{n+1} = \dfrac{n(n+1)}{2} + \dfrac{(n+1)(n+2)}{2} = \dfrac{(n+1)(2n+2)}{2} = (n+1)^2$
5. $T_3 + T_4 = 6 + 10 = 16 = 4^2$. Un carré de $4$ jetons sur $4$ se partage, le long de sa diagonale, en un triangle de $4$ rangées et un triangle de $3$ rangées.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
**Partie A.** $(u_n)$ est définie par $u_0 = 4$ et $u_{n+1} = 2u_n - 3$. $(v_n)$ est définie par $v_n = n^2 + 3n - 1$.
1. Calculer $u_1$, $u_2$ et $u_3$.
2. Calculer $v_0$ et $v_{10}$.
3. Montrer que $v_{n+1} - v_n = 2n + 4$. En déduire le sens de variation de $(v_n)$.

**Partie B.** Un lac contient $3\,000$ poissons. Chaque année, le nombre de poissons baisse de $20$ %, puis on en réintroduit $200$. On note $p_n$ le nombre de poissons au bout de $n$ années.
1. Donner $p_0$, puis exprimer $p_{n+1}$ en fonction de $p_n$.
2. Calculer $p_1$ et $p_2$.
3. Écrire une fonction Python qui renvoie le nombre d’années au bout duquel il y a moins de $1\,500$ poissons.

::: corrige
**Partie A.**
1. $u_1 = 5$, $u_2 = 7$ et $u_3 = 11$.
2. $v_0 = -1$ et $v_{10} = 100 + 30 - 1 = 129$.
3. $v_{n+1} - v_n = (n+1)^2 + 3(n+1) - 1 - (n^2 + 3n - 1) = 2n + 1 + 3 = 2n + 4$. Pour tout entier naturel $n$, $2n + 4 > 0$ : la suite $(v_n)$ est strictement croissante.

**Partie B.**
1. $p_0 = 3\,000$ et $p_{n+1} = 0{,}8p_n + 200$.
2. $p_1 = 2\,400 + 200 = 2\,600$ et $p_2 = 2\,080 + 200 = 2\,280$.
3. Par exemple :
```
def annees():
    n = 0
    p = 3000
    while p >= 1500:
        p = 0.8 * p + 200
        n = n + 1
    return n
```
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. $(u_n)$ est définie pour tout entier naturel $n$ par $u_n = \dfrac{2n+1}{n+1}$.
   a. Calculer $u_0$, $u_1$ et $u_9$.
   b. Montrer que $u_{n+1} - u_n = \dfrac{1}{(n+1)(n+2)}$.
   c. En déduire le sens de variation de $(u_n)$.
   d. On donne $u_{99} = 1{,}99$ et $u_{999} = 1{,}999$. Quelle limite peut-on conjecturer ?
2. $(w_n)$ est définie par $w_0 = 1$ et $w_{n+1} = \dfrac{w_n}{w_n + 1}$.
   a. Calculer $w_1$, $w_2$ et $w_3$.
   b. Conjecturer une formule donnant $w_n$ en fonction de $n$.
   c. Vérifier que cette formule convient pour $w_0$ et qu’elle est compatible avec la relation de récurrence.

::: corrige
1. a. $u_0 = 1$, $u_1 = \dfrac{3}{2}$ et $u_9 = \dfrac{19}{10} = 1{,}9$.
   b. $u_{n+1} - u_n = \dfrac{2n+3}{n+2} - \dfrac{2n+1}{n+1} = \dfrac{(2n+3)(n+1) - (2n+1)(n+2)}{(n+1)(n+2)}$. Le numérateur vaut $2n^2 + 5n + 3 - (2n^2 + 5n + 2) = 1$. D’où le résultat.
   c. $(n+1)(n+2) > 0$, donc $u_{n+1} - u_n > 0$ : la suite est strictement croissante.
   d. La suite semble avoir pour limite $2$.
2. a. $w_1 = \dfrac{1}{2}$, $w_2 = \dfrac{1}{2} \div \dfrac{3}{2} = \dfrac{1}{3}$ et $w_3 = \dfrac{1}{3} \div \dfrac{4}{3} = \dfrac{1}{4}$.
   b. On conjecture que $w_n = \dfrac{1}{n+1}$.
   c. Pour $n = 0$, la formule donne $1$, et $w_0 = 1$. Si $w_n = \dfrac{1}{n+1}$, alors $w_n + 1 = \dfrac{n+2}{n+1}$ et $\dfrac{w_n}{w_n+1} = \dfrac{1}{n+1} \times \dfrac{n+1}{n+2} = \dfrac{1}{n+2}$. C’est bien la formule au rang $n + 1$.
:::

#### Exercice Défi : les tours de Hanoï {Approfondissement}
Des disques de tailles différentes sont empilés sur une tige, du plus grand (en bas) au plus petit (en haut). On veut déplacer toute la pile sur une autre tige, en s’aidant d’une troisième. On déplace un seul disque à la fois, et on ne pose jamais un disque sur un disque plus petit. On note $h_n$ le nombre minimal de déplacements pour $n$ disques.
1. Donner $h_1$ et $h_2$.
2. Expliquer pourquoi $h_{n+1} = 2h_n + 1$.
3. Calculer $h_3$, $h_4$ et $h_5$, puis conjecturer une formule explicite.
4. Vérifier que cette formule est compatible avec la relation de récurrence.
5. On déplace un disque par seconde. Combien de temps faut-il pour $20$ disques ? Donner le résultat en jours, arrondi à l’unité.

::: corrige
1. $h_1 = 1$ et $h_2 = 3$.
2. Pour déplacer $n + 1$ disques, il faut libérer le plus grand. On déplace les $n$ disques du dessus sur la tige d’aide ($h_n$ déplacements), puis le plus grand disque ($1$ déplacement), puis les $n$ disques par-dessus ($h_n$ déplacements). Au total : $h_{n+1} = 2h_n + 1$.
3. $h_3 = 7$, $h_4 = 15$ et $h_5 = 31$. On conjecture que $h_n = 2^n - 1$.
4. $2^1 - 1 = 1 = h_1$. Si $h_n = 2^n - 1$, alors $2h_n + 1 = 2 \times 2^n - 2 + 1 = 2^{n+1} - 1$ : c’est la formule au rang $n + 1$.
5. $h_{20} = 2^{20} - 1 = 1\,048\,575$ secondes. Une journée compte $24 \times 3\,600 = 86\,400$ secondes, et $1\,048\,575 \div 86\,400 \approx 12{,}1$. Il faut environ $12$ jours.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Termes d’une suite définie par récurrence
Calculer $u_1$, $u_2$ et $u_3$.
1. $u_0 = 8$ et $u_{n+1} = 2u_n + 8$
2. $u_0 = 2$ et $u_{n+1} = 5u_n + 5$
3. $u_0 = -2$ et $u_{n+1} = 3u_n + 9$
4. $u_0 = 2$ et $u_{n+1} = -2u_n + 7$
5. $u_0 = -4$ et $u_{n+1} = 4u_n - 4$
6. $u_0 = -4$ et $u_{n+1} = 2u_n - 5$
7. $u_0 = 5$ et $u_{n+1} = 2u_n + 5$
8. $u_0 = 4$ et $u_{n+1} = 4u_n - 4$

::: corrige
1. $u_1 = 24$, $u_2 = 56$, $u_3 = 120$
2. $u_1 = 15$, $u_2 = 80$, $u_3 = 405$
3. $u_1 = 3$, $u_2 = 18$, $u_3 = 63$
4. $u_1 = 3$, $u_2 = 1$, $u_3 = 5$
5. $u_1 = -20$, $u_2 = -84$, $u_3 = -340$
6. $u_1 = -13$, $u_2 = -31$, $u_3 = -67$
7. $u_1 = 15$, $u_2 = 35$, $u_3 = 75$
8. $u_1 = 12$, $u_2 = 44$, $u_3 = 172$
:::

#### Exercice Sens de variation
Calculer $u_{n+1} - u_n$, puis donner le sens de variation de la suite définie pour tout entier naturel $n$.
1. $u_n = -4 + \dfrac{8}{n + 3}$
2. $u_n = 1 - \dfrac{8}{n + 3}$
3. $u_n = -2n^2 - 4n - 9$
4. $u_n = -3n^2 - n + 1$
5. $u_n = 2n^2 + 7$
6. $u_n = -n^2 - 8$
7. $u_n = 4n^2 + 3n - 6$
8. $u_n = -1 - \dfrac{4}{n + 5}$

::: corrige
1. $u_{n+1} - u_n = -\dfrac{8}{(n + 3)(n + 4)} < 0$ : suite strictement décroissante.
2. $u_{n+1} - u_n = \dfrac{8}{(n + 3)(n + 4)} > 0$ : suite strictement croissante.
3. $u_{n+1} - u_n = -4n - 6 < 0$ : suite strictement décroissante.
4. $u_{n+1} - u_n = -6n - 4 < 0$ : suite strictement décroissante.
5. $u_{n+1} - u_n = 4n + 2 > 0$ : suite strictement croissante.
6. $u_{n+1} - u_n = -2n - 1 < 0$ : suite strictement décroissante.
7. $u_{n+1} - u_n = 8n + 7 > 0$ : suite strictement croissante.
8. $u_{n+1} - u_n = \dfrac{4}{(n + 5)(n + 6)} > 0$ : suite strictement croissante.
:::
