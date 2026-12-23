---
titre: Raisonnement par récurrence
niveau: Terminale spécialité
matiere: maths
numero: 1
objectifs: Rédiger une démonstration par récurrence | Démontrer une formule explicite ou une somme | Démontrer une inégalité ou un sens de variation | Étudier une suite arithmético-géométrique
---

## Le cours

### 1. Le principe

::: histoire L’image des dominos
On aligne une infinité de dominos. Si le premier tombe, et si chaque domino qui tombe fait tomber le suivant, alors tous les dominos tombent. La démonstration par récurrence repose sur la même idée.
:::

::: thm Principe de récurrence
$P(n)$ est une propriété qui dépend d’un entier naturel $n$, et $n_0$ est un entier naturel. Si :
- **initialisation** : $P(n_0)$ est vraie ;
- **hérédité** : pour tout entier $n \geqslant n_0$, si $P(n)$ est vraie, alors $P(n+1)$ est vraie ;

alors $P(n)$ est vraie pour tout entier $n \geqslant n_0$.
:::

::: methode Rédiger une démonstration par récurrence
1. **Énoncer** clairement la propriété $P(n)$.
2. **Initialisation** : vérifier que $P(n_0)$ est vraie, souvent pour $n_0 = 0$ ou $n_0 = 1$.
3. **Hérédité** : prendre un entier $n \geqslant n_0$ quelconque et supposer que $P(n)$ est vraie. C’est l’**hypothèse de récurrence**. Démontrer alors $P(n+1)$, en utilisant cette hypothèse.
4. **Conclure** : la propriété est vraie pour tout entier $n \geqslant n_0$.
:::

::: attention
- Les deux étapes sont indispensables. Sans l’initialisation, on peut « démontrer » des propriétés fausses.
- Dans l’hérédité, on suppose $P(n)$ vraie pour **un** entier $n$ quelconque. On ne suppose pas qu’elle est vraie pour tout $n$ : c’est ce que l’on veut démontrer.
:::

### 2. Démontrer une formule explicite

::: exemple
$(u_n)$ est définie par $u_0 = 3$ et, pour tout entier naturel $n$, $u_{n+1} = 2u_n - 1$. Démontrons que, pour tout entier naturel $n$, $u_n = 2^{n+1} + 1$.

On note $P(n)$ la propriété « $u_n = 2^{n+1} + 1$ ».

**Initialisation.** $2^{0+1} + 1 = 3 = u_0$ : $P(0)$ est vraie.

**Hérédité.** Soit $n$ un entier naturel tel que $P(n)$ est vraie, c’est-à-dire $u_n = 2^{n+1} + 1$. Alors :

$u_{n+1} = 2u_n - 1 = 2(2^{n+1} + 1) - 1 = 2^{n+2} + 2 - 1 = 2^{(n+1)+1} + 1$

Donc $P(n+1)$ est vraie.

**Conclusion.** Pour tout entier naturel $n$, $u_n = 2^{n+1} + 1$.
:::

### 3. Démontrer la valeur d’une somme

::: def Notation $\displaystyle\sum$
$\displaystyle\sum_{k=1}^{n} a_k$ désigne la somme $a_1 + a_2 + \dots + a_n$. Elle se lit « somme des $a_k$, pour $k$ allant de $1$ à $n$ ».
:::

::: exemple
Démontrons que, pour tout entier $n \geqslant 1$, $\displaystyle\sum_{k=1}^{n} k^2 = \dfrac{n(n+1)(2n+1)}{6}$.

**Initialisation.** Pour $n = 1$, la somme vaut $1^2 = 1$ et la formule donne $\dfrac{1 \times 2 \times 3}{6} = 1$.

**Hérédité.** On suppose la formule vraie pour un entier $n \geqslant 1$. On ajoute $(n+1)^2$ :

$\displaystyle\sum_{k=1}^{n+1} k^2 = \dfrac{n(n+1)(2n+1)}{6} + (n+1)^2 = \dfrac{(n+1)\left[n(2n+1) + 6(n+1)\right]}{6} = \dfrac{(n+1)(2n^2 + 7n + 6)}{6}$

Or $(n+2)(2n+3) = 2n^2 + 7n + 6$. On obtient $\dfrac{(n+1)(n+2)(2n+3)}{6}$ : c’est la formule au rang $n+1$.

**Conclusion.** La formule est vraie pour tout entier $n \geqslant 1$.
:::

### 4. Démontrer une inégalité ou un sens de variation

::: thm Inégalité de Bernoulli
$a$ est un réel strictement positif. Pour tout entier naturel $n$ :
$$(1 + a)^n \geqslant 1 + na$$
:::

::: exemple Démonstration
**Initialisation.** $(1 + a)^0 = 1$ et $1 + 0 \times a = 1$ : l’inégalité est vraie pour $n = 0$.

**Hérédité.** On suppose que $(1 + a)^n \geqslant 1 + na$ pour un entier naturel $n$. On multiplie par $1 + a$, qui est strictement positif :

$(1 + a)^{n+1} \geqslant (1 + na)(1 + a) = 1 + (n+1)a + na^2 \geqslant 1 + (n+1)a$, car $na^2 \geqslant 0$.

**Conclusion.** L’inégalité est vraie pour tout entier naturel $n$.
:::

::: methode Suite définie par $u_{n+1} = f(u_n)$, avec $f$ croissante
Exemple : $u_0 = 1$ et $u_{n+1} = \sqrt{u_n + 6}$. Démontrons que, pour tout entier naturel $n$, $0 \leqslant u_n \leqslant u_{n+1} \leqslant 3$.

**Initialisation.** $u_1 = \sqrt{7} \approx 2{,}65$. On a bien $0 \leqslant 1 \leqslant \sqrt{7} \leqslant 3$.

**Hérédité.** On suppose $0 \leqslant u_n \leqslant u_{n+1} \leqslant 3$. La fonction $f : x \mapsto \sqrt{x + 6}$ est **croissante** sur $[0 \,;\, 3]$, donc elle conserve l’ordre : $f(0) \leqslant f(u_n) \leqslant f(u_{n+1}) \leqslant f(3)$, c’est-à-dire $\sqrt{6} \leqslant u_{n+1} \leqslant u_{n+2} \leqslant 3$. Comme $\sqrt{6} \geqslant 0$, la propriété est vraie au rang $n+1$.

**Conclusion.** La suite est croissante, et tous ses termes sont compris entre $0$ et $3$.
:::

### 5. Suites arithmético-géométriques

::: methode Étudier $u_{n+1} = au_n + b$, avec $a \neq 1$
1. On cherche le réel $\ell$ tel que $\ell = a\ell + b$.
2. On pose $v_n = u_n - \ell$ et on démontre que $(v_n)$ est géométrique de raison $a$.
3. On exprime $v_n$, puis $u_n = v_n + \ell$, en fonction de $n$.
:::

::: exemple
$u_0 = 10$ et $u_{n+1} = 0{,}8u_n + 3$. L’équation $\ell = 0{,}8\ell + 3$ donne $\ell = 15$. On pose $v_n = u_n - 15$ :

$v_{n+1} = 0{,}8u_n + 3 - 15 = 0{,}8u_n - 12 = 0{,}8(u_n - 15) = 0{,}8v_n$

$(v_n)$ est géométrique de raison $0{,}8$ et de premier terme $v_0 = -5$. Donc $u_n = 15 - 5 \times 0{,}8^n$.
:::

## Exercices

### Niveau 1 · Comprendre le raisonnement

#### Exercice Passer au rang suivant {Échauffement}
Pour chaque propriété $P(n)$, écrire $P(n+1)$.
1. $u_n = 5 \times 2^n - 3$
2. $u_n \geqslant n^2$
3. $1 + 3 + 5 + \dots + (2n - 1) = n^2$
4. $7^n - 1$ est un multiple de $6$

::: corrige
1. $u_{n+1} = 5 \times 2^{n+1} - 3$
2. $u_{n+1} \geqslant (n+1)^2$
3. $1 + 3 + 5 + \dots + (2n - 1) + (2n + 1) = (n+1)^2$
4. $7^{n+1} - 1$ est un multiple de $6$.
:::

#### Exercice Une première récurrence {Échauffement}
$(u_n)$ est définie par $u_0 = 2$ et, pour tout entier naturel $n$, $u_{n+1} = 3u_n - 2$. On veut démontrer que, pour tout entier naturel $n$, $u_n = 3^n + 1$.
1. Vérifier la formule pour $n = 0$, $n = 1$ et $n = 2$. Est-ce une démonstration ?
2. On suppose que $u_n = 3^n + 1$ pour un entier naturel $n$. Démontrer que $u_{n+1} = 3^{n+1} + 1$.
3. Rédiger la démonstration complète.

::: corrige
1. $u_0 = 2 = 3^0 + 1$ ; $u_1 = 3 \times 2 - 2 = 4 = 3^1 + 1$ ; $u_2 = 3 \times 4 - 2 = 10 = 3^2 + 1$. Ce n’est pas une démonstration : trois cas ne prouvent rien pour tous les autres.
2. $u_{n+1} = 3u_n - 2 = 3(3^n + 1) - 2 = 3^{n+1} + 3 - 2 = 3^{n+1} + 1$
3. **Initialisation** : $u_0 = 2 = 3^0 + 1$, donc la propriété est vraie au rang $0$. **Hérédité** : si elle est vraie à un rang $n$, le calcul de la question 2 montre qu’elle est vraie au rang $n+1$. **Conclusion** : pour tout entier naturel $n$, $u_n = 3^n + 1$.
:::

#### Exercice Une propriété fausse, mais héréditaire
On note $P(n)$ la propriété « $10^n + 1$ est un multiple de $9$ ».
1. Démontrer que, si $P(n)$ est vraie, alors $P(n+1)$ est vraie.
2. $P(0)$, $P(1)$ et $P(2)$ sont-elles vraies ?
3. Peut-on conclure que $P(n)$ est vraie pour tout entier naturel $n$ ? Quelle étape manque ?

::: corrige
1. $10^{n+1} + 1 = 10 \times 10^n + 1 = 10(10^n + 1) - 9$. Si $10^n + 1$ est un multiple de $9$, alors $10(10^n + 1)$ et $9$ sont des multiples de $9$, donc leur différence aussi.
2. Non : $10^0 + 1 = 2$, $10^1 + 1 = 11$ et $10^2 + 1 = 101$ ne sont pas des multiples de $9$.
3. Non : la propriété est héréditaire, mais il manque l’initialisation. (En fait, $P(n)$ est toujours fausse : la somme des chiffres de $10^n + 1$ est $2$.)
:::

#### Exercice Où est l’erreur ?
Un élève veut démontrer que, pour tout entier naturel $n$, $2^n \geqslant n + 2$. Il écrit : « Hérédité : si $2^n \geqslant n + 2$, alors $2^{n+1} \geqslant 2n + 4 \geqslant n + 3$. Donc la propriété est vraie pour tout entier naturel $n$. »
1. Le calcul de l’hérédité est-il correct ?
2. La propriété est-elle vraie pour $n = 0$ ? Pour $n = 1$ ? Pour $n = 2$ ?
3. Corriger l’énoncé pour qu’il devienne vrai, et compléter la démonstration.

::: corrige
1. Oui : on multiplie par $2$, qui est positif, et $2n + 4 \geqslant n + 3$ car $n + 1 \geqslant 0$.
2. $n = 0$ : $1 \geqslant 2$ est faux. $n = 1$ : $2 \geqslant 3$ est faux. $n = 2$ : $4 \geqslant 4$ est vrai.
3. La propriété est vraie pour tout entier $n \geqslant 2$. **Initialisation** : au rang $2$, $4 \geqslant 4$. **Hérédité** : le calcul de l’élève. **Conclusion** : pour tout entier $n \geqslant 2$, $2^n \geqslant n + 2$.
:::

### Niveau 2 · Formules et sommes

#### Exercice Formules explicites
Dans chaque cas, démontrer la formule par récurrence, pour tout entier naturel $n$.
1. $u_0 = 5$ et $u_{n+1} = 2u_n - 3$ : $u_n = 2^{n+1} + 3$
2. $u_0 = 0$ et $u_{n+1} = u_n + 2n + 1$ : $u_n = n^2$
3. $u_0 = 1$ et $u_{n+1} = \dfrac{u_n}{1 + u_n}$ : $u_n = \dfrac{1}{n+1}$

::: corrige
1. **Initialisation** : $2^1 + 3 = 5 = u_0$. **Hérédité** : si $u_n = 2^{n+1} + 3$, alors $u_{n+1} = 2(2^{n+1} + 3) - 3 = 2^{n+2} + 3$. La formule est vraie pour tout $n$.
2. **Initialisation** : $0^2 = 0 = u_0$. **Hérédité** : si $u_n = n^2$, alors $u_{n+1} = n^2 + 2n + 1 = (n+1)^2$. La formule est vraie pour tout $n$.
3. **Initialisation** : $\dfrac{1}{0+1} = 1 = u_0$. **Hérédité** : si $u_n = \dfrac{1}{n+1}$, alors $1 + u_n = \dfrac{n+2}{n+1}$ et $u_{n+1} = \dfrac{1}{n+1} \times \dfrac{n+1}{n+2} = \dfrac{1}{n+2}$. La formule est vraie pour tout $n$.
:::

#### Exercice Conjecturer, puis démontrer
$(u_n)$ est définie par $u_0 = 0$ et, pour tout entier naturel $n$, $u_{n+1} = \dfrac{1}{2 - u_n}$.
1. Calculer $u_1$, $u_2$, $u_3$ et $u_4$.
2. Conjecturer une expression de $u_n$ en fonction de $n$.
3. Démontrer cette conjecture par récurrence.

::: corrige
1. $u_1 = \dfrac{1}{2}$ ; $u_2 = \dfrac{1}{2 - \frac{1}{2}} = \dfrac{2}{3}$ ; $u_3 = \dfrac{1}{2 - \frac{2}{3}} = \dfrac{3}{4}$ ; $u_4 = \dfrac{1}{2 - \frac{3}{4}} = \dfrac{4}{5}$
2. $u_n = \dfrac{n}{n+1}$
3. **Initialisation** : $\dfrac{0}{1} = 0 = u_0$. **Hérédité** : si $u_n = \dfrac{n}{n+1}$, alors $2 - u_n = \dfrac{2n + 2 - n}{n+1} = \dfrac{n+2}{n+1}$, donc $u_{n+1} = \dfrac{n+1}{n+2}$. **Conclusion** : la formule est vraie pour tout entier naturel $n$.
:::

#### Exercice Sommes
Démontrer par récurrence, pour tout entier $n \geqslant 1$ :
1. $\displaystyle\sum_{k=1}^{n} k = \dfrac{n(n+1)}{2}$
2. $\displaystyle\sum_{k=1}^{n} k^3 = \left(\dfrac{n(n+1)}{2}\right)^2$
3. $\displaystyle\sum_{k=1}^{n} \dfrac{1}{k(k+1)} = \dfrac{n}{n+1}$

::: corrige
1. **Initialisation** : $\dfrac{1 \times 2}{2} = 1$. **Hérédité** : $\dfrac{n(n+1)}{2} + (n+1) = \dfrac{(n+1)(n+2)}{2}$. La formule est vraie pour tout $n \geqslant 1$.
2. **Initialisation** : $1^3 = 1$ et $\left(\dfrac{1 \times 2}{2}\right)^2 = 1$. **Hérédité** : $\dfrac{n^2(n+1)^2}{4} + (n+1)^3 = \dfrac{(n+1)^2\left[n^2 + 4(n+1)\right]}{4} = \dfrac{(n+1)^2(n+2)^2}{4}$. La formule est vraie pour tout $n \geqslant 1$.
3. **Initialisation** : $\dfrac{1}{1 \times 2} = \dfrac{1}{2}$. **Hérédité** : $\dfrac{n}{n+1} + \dfrac{1}{(n+1)(n+2)} = \dfrac{n(n+2) + 1}{(n+1)(n+2)} = \dfrac{(n+1)^2}{(n+1)(n+2)} = \dfrac{n+1}{n+2}$. La formule est vraie pour tout $n \geqslant 1$.
:::

#### Exercice Un multiple à tous les coups
Démontrer par récurrence que, pour tout entier naturel $n$ :
1. $4^n - 1$ est un multiple de $3$ ;
2. $7^n - 2^n$ est un multiple de $5$ ;
3. $n^3 - n$ est un multiple de $3$.

::: corrige
1. **Initialisation** : $4^0 - 1 = 0$, multiple de $3$. **Hérédité** : si $4^n - 1 = 3k$, avec $k$ entier, alors $4^{n+1} - 1 = 4(3k + 1) - 1 = 12k + 3 = 3(4k + 1)$.
2. **Initialisation** : $7^0 - 2^0 = 0$, multiple de $5$. **Hérédité** : si $7^n - 2^n = 5k$, alors $7^{n+1} - 2^{n+1} = 7(5k + 2^n) - 2 \times 2^n = 35k + 5 \times 2^n = 5(7k + 2^n)$.
3. **Initialisation** : $0^3 - 0 = 0$, multiple de $3$. **Hérédité** : si $n^3 - n = 3k$, alors $(n+1)^3 - (n+1) = n^3 + 3n^2 + 3n + 1 - n - 1 = (n^3 - n) + 3n^2 + 3n = 3(k + n^2 + n)$.

Dans les trois cas, la propriété est initialisée et héréditaire : elle est vraie pour tout entier naturel $n$.
:::

### Niveau 3 · Inégalités et variations

#### Exercice Encadrer et ranger {Échauffement}
$(u_n)$ est définie par $u_0 = 2$ et, pour tout entier naturel $n$, $u_{n+1} = 0{,}5u_n + 3$.
1. Calculer $u_1$ et $u_2$.
2. Démontrer par récurrence que, pour tout entier naturel $n$, $2 \leqslant u_n \leqslant u_{n+1} \leqslant 6$.
3. Que peut-on en déduire pour la suite $(u_n)$ ?

::: corrige
1. $u_1 = 1 + 3 = 4$ et $u_2 = 2 + 3 = 5$.
2. **Initialisation** : $2 \leqslant 2 \leqslant 4 \leqslant 6$ est vrai. **Hérédité** : on suppose $2 \leqslant u_n \leqslant u_{n+1} \leqslant 6$. On multiplie par $0{,}5$, puis on ajoute $3$ : $4 \leqslant u_{n+1} \leqslant u_{n+2} \leqslant 6$. Comme $2 \leqslant 4$, la propriété est vraie au rang $n+1$. **Conclusion** : elle est vraie pour tout entier naturel $n$.
3. La suite est croissante, et tous ses termes sont compris entre $2$ et $6$.
:::

#### Exercice Avec une racine carrée
$(u_n)$ est définie par $u_0 = 1$ et, pour tout entier naturel $n$, $u_{n+1} = \sqrt{2 + u_n}$.
1. Étudier le sens de variation de $f(x) = \sqrt{2 + x}$ sur $[0 \,;\, 2]$.
2. Démontrer par récurrence que, pour tout entier naturel $n$, $0 \leqslant u_n \leqslant u_{n+1} \leqslant 2$.

::: corrige
1. $x \mapsto 2 + x$ est croissante et positive sur $[0 \,;\, 2]$, et la fonction racine carrée est croissante : $f$ est croissante sur $[0 \,;\, 2]$.
2. **Initialisation** : $u_1 = \sqrt{3} \approx 1{,}73$, et $0 \leqslant 1 \leqslant \sqrt{3} \leqslant 2$. **Hérédité** : on suppose $0 \leqslant u_n \leqslant u_{n+1} \leqslant 2$. $f$ est croissante, donc $f(0) \leqslant f(u_n) \leqslant f(u_{n+1}) \leqslant f(2)$, soit $\sqrt{2} \leqslant u_{n+1} \leqslant u_{n+2} \leqslant 2$. Comme $0 \leqslant \sqrt{2}$, la propriété est vraie au rang $n+1$. **Conclusion** : elle est vraie pour tout entier naturel $n$.
:::

#### Exercice Comparer $2^n$ et $n^2$
1. Pour quels entiers $n$ compris entre $0$ et $5$ a-t-on $2^n \geqslant n^2$ ?
2. Démontrer que, pour tout entier $n \geqslant 3$, $2n^2 \geqslant (n+1)^2$.
3. Démontrer par récurrence que, pour tout entier $n \geqslant 4$, $2^n \geqslant n^2$.

::: corrige
1. $1 \geqslant 0$, $2 \geqslant 1$ et $4 \geqslant 4$ sont vrais ; $8 \geqslant 9$ est faux ; $16 \geqslant 16$ et $32 \geqslant 25$ sont vrais. C’est vrai pour $0$, $1$, $2$, $4$ et $5$.
2. $2n^2 - (n+1)^2 = n^2 - 2n - 1 = (n-1)^2 - 2$. Pour $n \geqslant 3$, $(n-1)^2 \geqslant 4$, donc la différence est positive.
3. **Initialisation** : $2^4 = 16 = 4^2$. **Hérédité** : si $2^n \geqslant n^2$ avec $n \geqslant 4$, alors $2^{n+1} \geqslant 2n^2 \geqslant (n+1)^2$ d’après la question 2. **Conclusion** : l’inégalité est vraie pour tout entier $n \geqslant 4$.
:::

#### Exercice Une fonction homographique
$f(x) = \dfrac{4x - 1}{x + 2}$ sur $[1 \,;\, 5]$. $(u_n)$ est définie par $u_0 = 5$ et, pour tout entier naturel $n$, $u_{n+1} = f(u_n)$.
1. Calculer $f'(x)$ et en déduire le sens de variation de $f$.
2. Démontrer par récurrence que, pour tout entier naturel $n$, $1 \leqslant u_{n+1} \leqslant u_n \leqslant 5$.
3. Que peut-on en déduire pour la suite $(u_n)$ ?

::: corrige
1. $f'(x) = \dfrac{4(x+2) - (4x - 1)}{(x+2)^2} = \dfrac{9}{(x+2)^2} > 0$ : $f$ est strictement croissante sur $[1 \,;\, 5]$.
2. **Initialisation** : $u_1 = \dfrac{19}{7} \approx 2{,}71$, et $1 \leqslant \dfrac{19}{7} \leqslant 5 \leqslant 5$. **Hérédité** : on suppose $1 \leqslant u_{n+1} \leqslant u_n \leqslant 5$. $f$ est croissante, donc $f(1) \leqslant u_{n+2} \leqslant u_{n+1} \leqslant f(5)$. Or $f(1) = 1$ et $f(5) = \dfrac{19}{7} \leqslant 5$, donc $1 \leqslant u_{n+2} \leqslant u_{n+1} \leqslant 5$. **Conclusion** : la propriété est vraie pour tout entier naturel $n$.
3. La suite est décroissante, et tous ses termes sont compris entre $1$ et $5$.
:::

### Niveau 4 · Problèmes

#### Exercice Les diagonales d’un polygone
On note $d_n$ le nombre de diagonales d’un polygone convexe à $n$ côtés, avec $n \geqslant 3$.
1. Donner $d_3$, $d_4$ et $d_5$.
2. On ajoute un sommet à un polygone à $n$ côtés. Expliquer pourquoi $d_{n+1} = d_n + n - 1$.
3. Démontrer par récurrence que, pour tout entier $n \geqslant 3$, $d_n = \dfrac{n(n-3)}{2}$.

::: corrige
1. $d_3 = 0$, $d_4 = 2$ et $d_5 = 5$.
2. Le nouveau sommet est relié par une diagonale à tous les anciens sommets sauf ses deux voisins : cela fait $n - 2$ diagonales. De plus, le côté qui joignait ces deux voisins devient une diagonale. En tout, on ajoute $n - 2 + 1 = n - 1$ diagonales.
3. **Initialisation** : $\dfrac{3 \times 0}{2} = 0 = d_3$. **Hérédité** : si $d_n = \dfrac{n(n-3)}{2}$, alors $d_{n+1} = \dfrac{n^2 - 3n + 2n - 2}{2} = \dfrac{n^2 - n - 2}{2} = \dfrac{(n+1)(n-2)}{2}$. C’est la formule au rang $n+1$. **Conclusion** : elle est vraie pour tout entier $n \geqslant 3$.
:::

#### Exercice La forêt {Bac}
En 2026, une forêt compte $800$ arbres. Chaque année, on coupe $10$ % des arbres et on en plante $120$. On note $u_n$ le nombre d’arbres en $2026 + n$.
1. Justifier que $u_0 = 800$ et que, pour tout entier naturel $n$, $u_{n+1} = 0{,}9u_n + 120$.
2. Démontrer par récurrence que, pour tout entier naturel $n$, $u_n \leqslant u_{n+1} \leqslant 1\,200$.
3. On pose $v_n = u_n - 1\,200$. Démontrer que $(v_n)$ est géométrique. Donner sa raison et son premier terme.
4. Exprimer $u_n$ en fonction de $n$.
5. Écrire une fonction Python `seuil()` qui renvoie le plus petit entier $n$ tel que $u_n > 1\,100$. Donner l’année correspondante, à la calculatrice.

::: corrige
1. Il reste $90$ % des arbres, puis on en ajoute $120$ : $u_{n+1} = 0{,}9u_n + 120$.
2. **Initialisation** : $u_1 = 720 + 120 = 840$ et $800 \leqslant 840 \leqslant 1\,200$. **Hérédité** : si $u_n \leqslant u_{n+1} \leqslant 1\,200$, on multiplie par $0{,}9$ et on ajoute $120$ : $u_{n+1} \leqslant u_{n+2} \leqslant 1\,080 + 120 = 1\,200$. **Conclusion** : la propriété est vraie pour tout entier naturel $n$.
3. $v_{n+1} = 0{,}9u_n + 120 - 1\,200 = 0{,}9u_n - 1\,080 = 0{,}9(u_n - 1\,200) = 0{,}9v_n$. $(v_n)$ est géométrique de raison $0{,}9$ et de premier terme $v_0 = -400$.
4. $u_n = 1\,200 - 400 \times 0{,}9^n$
5. Par exemple :

```
def seuil():
    n = 0
    u = 800
    while u <= 1100:
        u = 0.9 * u + 120
        n = n + 1
    return n
```

$u_{13} \approx 1\,098$ et $u_{14} \approx 1\,108$ : la fonction renvoie $14$. C’est en $2040$.
:::

#### Exercice Une suite auxiliaire {Bac}
$(u_n)$ est la suite définie par $u_0 = 5$ et, pour tout entier naturel $n$, $u_{n+1} = \dfrac{4u_n - 1}{u_n + 2}$. On admet que, pour tout entier naturel $n$, $u_n > 1$. On pose $v_n = \dfrac{1}{u_n - 1}$.
1. Démontrer que $u_{n+1} - 1 = \dfrac{3(u_n - 1)}{u_n + 2}$.
2. En déduire que $(v_n)$ est arithmétique de raison $\dfrac{1}{3}$.
3. Exprimer $v_n$ en fonction de $n$, puis montrer que $u_n = \dfrac{4n + 15}{4n + 3}$.

::: corrige
1. $u_{n+1} - 1 = \dfrac{4u_n - 1 - u_n - 2}{u_n + 2} = \dfrac{3u_n - 3}{u_n + 2} = \dfrac{3(u_n - 1)}{u_n + 2}$
2. $v_{n+1} = \dfrac{u_n + 2}{3(u_n - 1)} = \dfrac{(u_n - 1) + 3}{3(u_n - 1)} = \dfrac{1}{3} + \dfrac{1}{u_n - 1} = v_n + \dfrac{1}{3}$
3. $v_0 = \dfrac{1}{4}$, donc $v_n = \dfrac{1}{4} + \dfrac{n}{3} = \dfrac{4n + 3}{12}$. Alors $u_n = 1 + \dfrac{1}{v_n} = 1 + \dfrac{12}{4n + 3} = \dfrac{4n + 15}{4n + 3}$.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. Si une propriété est héréditaire, alors elle est vraie pour tout entier naturel $n$.
2. Si $P(3)$ est vraie et si $P$ est héréditaire à partir du rang $3$, alors $P(100)$ est vraie.
3. Si $u_0 = 1$ et $u_{n+1} = u_n^2$, alors $u_n = 1$ pour tout entier naturel $n$.
4. Si $P(0)$, $P(1)$, …, $P(1\,000)$ sont vraies, alors $P(n)$ est vraie pour tout entier naturel $n$.

::: corrige
1. Faux : il manque l’initialisation.
2. Vrai : d’après le principe de récurrence, $P(n)$ est vraie pour tout entier $n \geqslant 3$, et $100 \geqslant 3$.
3. Vrai, par récurrence : $u_0 = 1$, et si $u_n = 1$, alors $u_{n+1} = 1^2 = 1$.
4. Faux : par exemple, « $n \leqslant 1\,000$ » est vraie jusqu’au rang $1\,000$, puis fausse.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. $(u_n)$ est définie par $u_0 = 4$ et, pour tout entier naturel $n$, $u_{n+1} = 5u_n - 8$. Démontrer par récurrence que, pour tout entier naturel $n$, $u_n = 2 \times 5^n + 2$.
2. Démontrer par récurrence que, pour tout entier $n \geqslant 1$, $\displaystyle\sum_{k=1}^{n} (2k - 1) = n^2$.
3. $(w_n)$ est définie par $w_0 = 0$ et, pour tout entier naturel $n$, $w_{n+1} = \dfrac{1}{4}w_n + 3$.
   a. Démontrer par récurrence que, pour tout entier naturel $n$, $0 \leqslant w_n \leqslant w_{n+1} \leqslant 4$.
   b. On pose $t_n = w_n - 4$. Montrer que $(t_n)$ est géométrique, puis exprimer $w_n$ en fonction de $n$.

::: corrige
1. **Initialisation** : $2 \times 5^0 + 2 = 4 = u_0$. **Hérédité** : si $u_n = 2 \times 5^n + 2$, alors $u_{n+1} = 10 \times 5^n + 10 - 8 = 2 \times 5^{n+1} + 2$. **Conclusion** : la formule est vraie pour tout entier naturel $n$.
2. **Initialisation** : pour $n = 1$, la somme vaut $1 = 1^2$. **Hérédité** : si la somme jusqu’au rang $n$ vaut $n^2$, on ajoute $2(n+1) - 1 = 2n + 1$, et $n^2 + 2n + 1 = (n+1)^2$. **Conclusion** : la formule est vraie pour tout $n \geqslant 1$.
3. a. **Initialisation** : $w_1 = 3$ et $0 \leqslant 0 \leqslant 3 \leqslant 4$. **Hérédité** : si $0 \leqslant w_n \leqslant w_{n+1} \leqslant 4$, on multiplie par $\dfrac{1}{4}$ et on ajoute $3$ : $3 \leqslant w_{n+1} \leqslant w_{n+2} \leqslant 4$, et $0 \leqslant 3$. **Conclusion** : la propriété est vraie pour tout entier naturel $n$.
   b. $t_{n+1} = \dfrac{1}{4}w_n + 3 - 4 = \dfrac{1}{4}(w_n - 4) = \dfrac{1}{4}t_n$. $(t_n)$ est géométrique de raison $\dfrac{1}{4}$ et de premier terme $-4$. Donc $w_n = 4 - 4 \times \left(\dfrac{1}{4}\right)^n$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Démontrer l’inégalité de Bernoulli : si $a > 0$, alors, pour tout entier naturel $n$, $(1 + a)^n \geqslant 1 + na$.
2. $(u_n)$ est définie par $u_0 = 8$ et, pour tout entier naturel $n$, $u_{n+1} = \sqrt{3u_n + 4}$.
   a. Calculer $u_1$ et donner une valeur approchée de $u_2$ au centième.
   b. Démontrer par récurrence que, pour tout entier naturel $n$, $4 \leqslant u_{n+1} \leqslant u_n$.
3. Démontrer par récurrence que, pour tout entier naturel $n$, $6^n - 1$ est un multiple de $5$.

::: corrige
1. Voir le cours : l’inégalité est vraie au rang $0$, et $(1+a)^{n+1} \geqslant (1 + na)(1 + a) = 1 + (n+1)a + na^2 \geqslant 1 + (n+1)a$.
2. a. $u_1 = \sqrt{28} \approx 5{,}29$ et $u_2 = \sqrt{3\sqrt{28} + 4} \approx 4{,}46$.
   b. $f(x) = \sqrt{3x + 4}$ est croissante sur $[4 \,;\, +\infty[$. **Initialisation** : $4 \leqslant \sqrt{28} \leqslant 8$. **Hérédité** : si $4 \leqslant u_{n+1} \leqslant u_n$, alors $f(4) \leqslant f(u_{n+1}) \leqslant f(u_n)$. Or $f(4) = \sqrt{16} = 4$, donc $4 \leqslant u_{n+2} \leqslant u_{n+1}$. **Conclusion** : la propriété est vraie pour tout entier naturel $n$.
3. **Initialisation** : $6^0 - 1 = 0$, multiple de $5$. **Hérédité** : si $6^n - 1 = 5k$, avec $k$ entier, alors $6^{n+1} - 1 = 6(5k + 1) - 1 = 30k + 5 = 5(6k + 1)$. **Conclusion** : la propriété est vraie pour tout entier naturel $n$.
:::

#### Exercice Défi : dériver $n$ fois {Approfondissement}
On note $f(x) = x\mathrm{e}^x$ pour tout réel $x$. On dérive $f$, puis on dérive le résultat, et ainsi de suite. On note $f_n$ la fonction obtenue après $n$ dérivations, avec $f_0 = f$.
1. Calculer $f_1(x)$, $f_2(x)$ et $f_3(x)$.
2. Conjecturer une expression de $f_n(x)$.
3. Démontrer cette conjecture par récurrence.

::: corrige
1. $f_1(x) = \mathrm{e}^x + x\mathrm{e}^x = (x + 1)\mathrm{e}^x$ ; $f_2(x) = \mathrm{e}^x + (x + 1)\mathrm{e}^x = (x + 2)\mathrm{e}^x$ ; $f_3(x) = (x + 3)\mathrm{e}^x$
2. $f_n(x) = (x + n)\mathrm{e}^x$
3. **Initialisation** : $f_0(x) = (x + 0)\mathrm{e}^x$. **Hérédité** : si $f_n(x) = (x + n)\mathrm{e}^x$ pour tout réel $x$, alors $f_{n+1}(x) = f_n'(x) = \mathrm{e}^x + (x + n)\mathrm{e}^x = (x + n + 1)\mathrm{e}^x$. **Conclusion** : la formule est vraie pour tout entier naturel $n$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Suites arithmético-géométriques
Exprimer $u_n$ en fonction de $n$, pour tout entier naturel $n$.
1. $u_0 = 9$ et $u_{n+1} = 0{,}8u_n + 3{,}4$
2. $u_0 = -1$ et $u_{n+1} = 0{,}6u_n + 0{,}4$
3. $u_0 = 16$ et $u_{n+1} = 0{,}5u_n + 9{,}5$
4. $u_0 = 9$ et $u_{n+1} = 0{,}8u_n + 3{,}2$
5. $u_0 = 24$ et $u_{n+1} = 3u_n - 32$
6. $u_0 = 6$ et $u_{n+1} = 0{,}8u_n + 0{,}6$
7. $u_0 = -6$ et $u_{n+1} = 0{,}9u_n + 0{,}1$
8. $u_0 = 14$ et $u_{n+1} = 0{,}9u_n + 1{,}7$

::: corrige
1. $\ell = 17$ ; $u_n = 17 - 8 \times 0{,}8^n$
2. $\ell = 1$ ; $u_n = 1 - 2 \times 0{,}6^n$
3. $\ell = 19$ ; $u_n = 19 - 3 \times 0{,}5^n$
4. $\ell = 16$ ; $u_n = 16 - 7 \times 0{,}8^n$
5. $\ell = 16$ ; $u_n = 16 + 8 \times 3^n$
6. $\ell = 3$ ; $u_n = 3 + 3 \times 0{,}8^n$
7. $\ell = 1$ ; $u_n = 1 - 7 \times 0{,}9^n$
8. $\ell = 17$ ; $u_n = 17 - 3 \times 0{,}9^n$
:::

#### Exercice Démontrer une formule
Démontrer par récurrence la formule donnée, pour tout entier naturel $n$.
1. $u_0 = 33$ et $u_{n+1} = 5u_n - 124$. Formule : $u_n = 31 + 2 \times 5^n$.
2. $u_0 = 19$ et $u_{n+1} = 5u_n - 92$. Formule : $u_n = 23 - 4 \times 5^n$.
3. $u_0 = 10$ et $u_{n+1} = 0{,}9u_n + 0{,}6$. Formule : $u_n = 6 + 4 \times 0{,}9^n$.
4. $u_0 = 29$ et $u_{n+1} = 0{,}6u_n + 8{,}8$. Formule : $u_n = 22 + 7 \times 0{,}6^n$.
5. $u_0 = 38$ et $u_{n+1} = 5u_n - 140$. Formule : $u_n = 35 + 3 \times 5^n$.
6. $u_0 = 9$ et $u_{n+1} = 0{,}2u_n + 1{,}6$. Formule : $u_n = 2 + 7 \times 0{,}2^n$.

::: corrige
1. Initialisation : $31 + 2 = 33 = u_0$. Hérédité : $u_{n+1} = 5\left(31 + 2 \times 5^n\right) - 124 = 155 + 2 \times 5^{n+1} - 124 = 31 + 2 \times 5^{n+1}$.
2. Initialisation : $23 - 4 = 19 = u_0$. Hérédité : $u_{n+1} = 5\left(23 - 4 \times 5^n\right) - 92 = 115 - 4 \times 5^{n+1} - 92 = 23 - 4 \times 5^{n+1}$.
3. Initialisation : $6 + 4 = 10 = u_0$. Hérédité : $u_{n+1} = 0{,}9\left(6 + 4 \times 0{,}9^n\right) + 0{,}6 = 5{,}4 + 4 \times 0{,}9^{n+1} + 0{,}6 = 6 + 4 \times 0{,}9^{n+1}$.
4. Initialisation : $22 + 7 = 29 = u_0$. Hérédité : $u_{n+1} = 0{,}6\left(22 + 7 \times 0{,}6^n\right) + 8{,}8 = 13{,}2 + 7 \times 0{,}6^{n+1} + 8{,}8 = 22 + 7 \times 0{,}6^{n+1}$.
5. Initialisation : $35 + 3 = 38 = u_0$. Hérédité : $u_{n+1} = 5\left(35 + 3 \times 5^n\right) - 140 = 175 + 3 \times 5^{n+1} - 140 = 35 + 3 \times 5^{n+1}$.
6. Initialisation : $2 + 7 = 9 = u_0$. Hérédité : $u_{n+1} = 0{,}2\left(2 + 7 \times 0{,}2^n\right) + 1{,}6 = 0{,}4 + 7 \times 0{,}2^{n+1} + 1{,}6 = 2 + 7 \times 0{,}2^{n+1}$.
:::
