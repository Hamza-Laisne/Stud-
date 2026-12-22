---
titre: Fonction dérivée
niveau: 1re spécialité
matiere: maths
numero: 7
objectifs: Connaître les dérivées usuelles | Dériver une somme, un produit, un quotient | Choisir la bonne formule | Déterminer une tangente
---

## Le cours

### 1. Fonction dérivée

::: def
Une fonction $f$ est **dérivable sur un intervalle** $I$ si elle est dérivable en tout réel de $I$. La **fonction dérivée** de $f$, notée $f'$, est la fonction qui à tout réel $x$ de $I$ associe le nombre dérivé $f'(x)$.
:::

::: astuce
En physique, on note parfois la dérivée $\dfrac{\mathrm{d}y}{\mathrm{d}x}$. Par exemple, la vitesse est $v = \dfrac{\mathrm{d}x}{\mathrm{d}t}$, où $x$ est la position et $t$ le temps.
:::

### 2. Dérivées usuelles

| Fonction $f$ | Dérivée $f'$ | Dérivable sur |
|---|---|---|
| $f(x) = k$ (constante) | $f'(x) = 0$ | $\mathbb{R}$ |
| $f(x) = x$ | $f'(x) = 1$ | $\mathbb{R}$ |
| $f(x) = mx + p$ | $f'(x) = m$ | $\mathbb{R}$ |
| $f(x) = x^2$ | $f'(x) = 2x$ | $\mathbb{R}$ |
| $f(x) = x^3$ | $f'(x) = 3x^2$ | $\mathbb{R}$ |
| $f(x) = x^n$, $n$ entier, $n \geqslant 1$ | $f'(x) = nx^{n-1}$ | $\mathbb{R}$ |
| $f(x) = \dfrac{1}{x}$ | $f'(x) = -\dfrac{1}{x^2}$ | $]-\infty \,;\, 0[$ et $]0 \,;\, +\infty[$ |
| $f(x) = \dfrac{1}{x^n} = x^{-n}$, $n \geqslant 1$ | $f'(x) = -\dfrac{n}{x^{n+1}}$ | $]-\infty \,;\, 0[$ et $]0 \,;\, +\infty[$ |
| $f(x) = \sqrt{x}$ | $f'(x) = \dfrac{1}{2\sqrt{x}}$ | $]0 \,;\, +\infty[$ |

::: exemple Démonstration pour la fonction carré
Soit $a$ un réel et $h \neq 0$. $\dfrac{(a+h)^2 - a^2}{h} = \dfrac{2ah + h^2}{h} = 2a + h$. Quand $h$ tend vers $0$, ce taux tend vers $2a$. Donc $f'(a) = 2a$ pour tout réel $a$.
:::

::: exemple Démonstration pour la fonction inverse
Soit $a \neq 0$ et $h \neq 0$ avec $a + h$ du même signe que $a$.

$\dfrac{1}{h}\left(\dfrac{1}{a+h} - \dfrac{1}{a}\right) = \dfrac{1}{h} \times \dfrac{a - (a+h)}{a(a+h)} = \dfrac{-1}{a(a+h)}$

Quand $h$ tend vers $0$, ce taux tend vers $-\dfrac{1}{a^2}$.
:::

::: attention
La racine carrée est définie en $0$, mais elle n’est pas dérivable en $0$.
:::

### 3. Somme et produit par un réel

::: prop
$u$ et $v$ sont deux fonctions dérivables sur $I$ et $k$ est un réel. Alors $u + v$ et $ku$ sont dérivables sur $I$ et :
$$(u + v)' = u' + v' \qquad (ku)' = ku'$$
:::

::: exemple
$f(x) = 4x^3 - 5x^2 + 2x - 9$. On dérive chaque terme : $f'(x) = 4 \times 3x^2 - 5 \times 2x + 2 - 0 = 12x^2 - 10x + 2$.
:::

::: prop
Toute fonction polynôme est dérivable sur $\mathbb{R}$. En particulier, si $f(x) = ax^2 + bx + c$, alors $f'(x) = 2ax + b$.
:::

### 4. Produit

::: prop
$u$ et $v$ sont dérivables sur $I$. Alors $uv$ est dérivable sur $I$ et :
$$(uv)' = u'v + uv'$$
:::

::: exemple Démonstration
Soit $a$ un réel de $I$ et $h \neq 0$. On fait apparaître les taux de variation de $u$ et de $v$ en ajoutant et en retranchant $u(a)v(a+h)$ :

$\dfrac{u(a+h)v(a+h) - u(a)v(a)}{h} = \dfrac{u(a+h) - u(a)}{h} \times v(a+h) + u(a) \times \dfrac{v(a+h) - v(a)}{h}$

Quand $h$ tend vers $0$, les deux quotients tendent vers $u'(a)$ et $v'(a)$, et $v(a+h)$ tend vers $v(a)$. On obtient $u'(a)v(a) + u(a)v'(a)$.
:::

::: exemple
$f(x) = (2x + 1)\sqrt{x}$ sur $]0 \,;\, +\infty[$. On pose $u(x) = 2x + 1$ et $v(x) = \sqrt{x}$. Alors $u'(x) = 2$ et $v'(x) = \dfrac{1}{2\sqrt{x}}$.

$f'(x) = 2\sqrt{x} + (2x + 1) \times \dfrac{1}{2\sqrt{x}} = \dfrac{4x + 2x + 1}{2\sqrt{x}} = \dfrac{6x + 1}{2\sqrt{x}}$
:::

### 5. Inverse et quotient

::: prop
$u$ et $v$ sont dérivables sur $I$, et $v$ ne s’annule pas sur $I$. Alors :
$$\left(\frac{1}{v}\right)' = -\frac{v'}{v^2} \qquad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$$
:::

::: exemple
- $f(x) = \dfrac{1}{x^2 + 1}$ : $v(x) = x^2 + 1$ et $v'(x) = 2x$, donc $f'(x) = -\dfrac{2x}{(x^2 + 1)^2}$.
- $g(x) = \dfrac{3x - 1}{x + 2}$ sur $]-2 \,;\, +\infty[$ : $u(x) = 3x - 1$, $u'(x) = 3$, $v(x) = x + 2$, $v'(x) = 1$.

  $g'(x) = \dfrac{3(x + 2) - (3x - 1) \times 1}{(x + 2)^2} = \dfrac{7}{(x + 2)^2}$.
:::

::: attention
- $(uv)'$ n’est **pas** égal à $u'v'$, et $\left(\dfrac{u}{v}\right)'$ n’est **pas** égal à $\dfrac{u'}{v'}$.
- Dans le quotient, l’ordre compte : $u'v$ d’abord, puis on **soustrait** $uv'$.
- On ne développe pas le dénominateur $v^2$ : c’est un carré, donc il est positif. Ce sera utile pour étudier le signe de $f'$.
:::

::: methode Choisir la formule
1. On repère la **dernière opération** effectuée pour calculer $f(x)$ : somme, produit ou quotient.
2. On écrit $u$, $v$, $u'$ et $v'$.
3. On applique la formule, puis on simplifie (développer le numérateur, réduire, factoriser si possible).

Un quotient dont le dénominateur est un nombre n’a pas besoin de la formule.

Par exemple, $\dfrac{x^2 + 3x}{5} = \dfrac{1}{5}(x^2 + 3x)$ a pour dérivée $\dfrac{2x + 3}{5}$.
:::

## Exercices

### Niveau 1 · Dérivées usuelles et sommes

#### Exercice {Échauffement}
Donner $f'(x)$.
1. $f(x) = 7$
2. $f(x) = -4x + 3$
3. $f(x) = x^5$
4. $f(x) = \dfrac{1}{x^3}$
5. $f(x) = \sqrt{x}$
6. $f(x) = x^{10}$

::: corrige
1. $f'(x) = 0$
2. $f'(x) = -4$
3. $f'(x) = 5x^4$
4. $f'(x) = -\dfrac{3}{x^4}$
5. $f'(x) = \dfrac{1}{2\sqrt{x}}$
6. $f'(x) = 10x^9$
:::

#### Exercice Polynômes {Échauffement}
Calculer $f'(x)$ pour tout réel $x$.
1. $f(x) = 3x^2 - 8x + 5$
2. $f(x) = x^3 - 6x^2 + 2$
3. $f(x) = -2x^4 + x^3 - 7x$
4. $f(x) = \dfrac{x^2}{2} - \dfrac{x}{3} + 1$

::: corrige
1. $f'(x) = 6x - 8$
2. $f'(x) = 3x^2 - 12x$
3. $f'(x) = -8x^3 + 3x^2 - 7$
4. $f'(x) = x - \dfrac{1}{3}$
:::

#### Exercice Avec l’inverse et la racine
Calculer $f'(x)$ pour tout réel $x > 0$.
1. $f(x) = \dfrac{5}{x}$
2. $f(x) = 6\sqrt{x} - x$
3. $f(x) = x^2 + \dfrac{1}{x}$
4. $f(x) = \dfrac{2}{x^2} - 3x$

::: corrige
1. $f'(x) = -\dfrac{5}{x^2}$
2. $f'(x) = \dfrac{6}{2\sqrt{x}} - 1 = \dfrac{3}{\sqrt{x}} - 1$
3. $f'(x) = 2x - \dfrac{1}{x^2}$
4. $f'(x) = 2 \times \left(-\dfrac{2}{x^3}\right) - 3 = -\dfrac{4}{x^3} - 3$
:::

#### Exercice Retrouver la fonction
Trouver une fonction $f$ dont on connaît la dérivée.
1. $f'(x) = 2x$
2. $f'(x) = 5$
3. $f'(x) = 3x^2 + 4x$
4. $f'(x) = -\dfrac{1}{x^2}$ sur $]0 \,;\, +\infty[$

::: corrige
Il y a plusieurs réponses : on peut toujours ajouter une constante.
1. $f(x) = x^2$
2. $f(x) = 5x$
3. $f(x) = x^3 + 2x^2$
4. $f(x) = \dfrac{1}{x}$
:::

### Niveau 2 · Produits et quotients

#### Exercice Produits {Échauffement}
Calculer $f'(x)$ avec la formule du produit, puis réduire.
1. $f(x) = (3x + 1)(x - 4)$
2. $f(x) = x^2(5x - 2)$
3. $f(x) = (x^2 + 1)(2x - 3)$
4. $f(x) = x\sqrt{x}$ sur $]0 \,;\, +\infty[$

::: corrige
1. $f'(x) = 3(x - 4) + (3x + 1) \times 1 = 6x - 11$
2. $f'(x) = 2x(5x - 2) + x^2 \times 5 = 15x^2 - 4x$
3. $f'(x) = 2x(2x - 3) + (x^2 + 1) \times 2 = 6x^2 - 6x + 2$
4. $f'(x) = \sqrt{x} + x \times \dfrac{1}{2\sqrt{x}} = \sqrt{x} + \dfrac{\sqrt{x}}{2} = \dfrac{3\sqrt{x}}{2}$
:::

#### Exercice Inverses
Calculer $f'(x)$ sur un intervalle où $f$ est dérivable.
1. $f(x) = \dfrac{1}{2x + 5}$
2. $f(x) = \dfrac{1}{x^2 + 3}$
3. $f(x) = \dfrac{4}{1 - x}$

::: corrige
1. $f'(x) = -\dfrac{2}{(2x + 5)^2}$
2. $f'(x) = -\dfrac{2x}{(x^2 + 3)^2}$
3. $v(x) = 1 - x$ et $v'(x) = -1$ : $f'(x) = 4 \times \left(-\dfrac{-1}{(1 - x)^2}\right) = \dfrac{4}{(1 - x)^2}$
:::

#### Exercice Quotients
Calculer $f'(x)$ sur un intervalle où $f$ est dérivable.
1. $f(x) = \dfrac{x}{x + 1}$
2. $f(x) = \dfrac{2x - 5}{3x + 1}$
3. $f(x) = \dfrac{x^2}{x - 2}$
4. $f(x) = \dfrac{x + 1}{x^2 + 1}$

::: corrige
1. $f'(x) = \dfrac{1(x + 1) - x \times 1}{(x + 1)^2} = \dfrac{1}{(x + 1)^2}$
2. $f'(x) = \dfrac{2(3x + 1) - (2x - 5) \times 3}{(3x + 1)^2} = \dfrac{17}{(3x + 1)^2}$
3. $f'(x) = \dfrac{2x(x - 2) - x^2 \times 1}{(x - 2)^2} = \dfrac{x^2 - 4x}{(x - 2)^2}$
4. $f'(x) = \dfrac{1(x^2 + 1) - (x + 1) \times 2x}{(x^2 + 1)^2} = \dfrac{-x^2 - 2x + 1}{(x^2 + 1)^2}$
:::

#### Exercice Quelle formule ?
Pour chaque fonction, dire s’il faut utiliser la formule de la somme, du produit, de l’inverse ou du quotient. Puis dériver sur un intervalle où la fonction est dérivable.
1. $f(x) = \dfrac{3x^2 - x}{4}$
2. $f(x) = \dfrac{3}{x^2 + x + 1}$
3. $f(x) = (x^3 + 2)(x - 1)$
4. $f(x) = \dfrac{1 - 2x}{x}$

::: corrige
1. Somme (le dénominateur est un nombre) : $f'(x) = \dfrac{6x - 1}{4}$.
2. Inverse : $f'(x) = -\dfrac{3(2x + 1)}{(x^2 + x + 1)^2}$.
3. Produit : $f'(x) = 3x^2(x - 1) + (x^3 + 2) = 4x^3 - 3x^2 + 2$.
4. On peut simplifier : $f(x) = \dfrac{1}{x} - 2$, puis utiliser la somme : $f'(x) = -\dfrac{1}{x^2}$. 

   La formule du quotient donne le même résultat : $\dfrac{-2x - (1 - 2x)}{x^2} = -\dfrac{1}{x^2}$.
:::

#### Exercice Trouver l’erreur
Un élève a écrit les calculs suivants. Trouver l’erreur et corriger.
1. $f(x) = x^2 \times x^3$ donc $f'(x) = 2x \times 3x^2 = 6x^3$
2. $f(x) = \dfrac{x + 3}{x - 1}$ donc $f'(x) = \dfrac{(x + 3) - (x - 1)}{(x - 1)^2} = \dfrac{4}{(x - 1)^2}$
3. $f(x) = 5 + 2\sqrt{x}$ donc $f'(x) = 5 + \dfrac{1}{\sqrt{x}}$

::: corrige
1. La dérivée d’un produit n’est pas le produit des dérivées. $f(x) = x^5$, donc $f'(x) = 5x^4$.
2. L’ordre est inversé : il faut calculer $u'v - uv'$. $f'(x) = \dfrac{(x - 1) - (x + 3)}{(x - 1)^2} = -\dfrac{4}{(x - 1)^2}$.
3. La dérivée de la constante $5$ est $0$. $f'(x) = \dfrac{1}{\sqrt{x}}$.
:::

### Niveau 3 · Tangentes

#### Exercice {Échauffement}
Déterminer l’équation de la tangente à la courbe de $f$ au point d’abscisse $a$.
1. $f(x) = x^2 - 5x + 2$ et $a = 3$
2. $f(x) = x^3 + 1$ et $a = -1$
3. $f(x) = \dfrac{1}{x}$ et $a = 2$
4. $f(x) = \sqrt{x}$ et $a = 4$

::: corrige
1. $f'(x) = 2x - 5$, $f'(3) = 1$ et $f(3) = -4$ : $y = (x - 3) - 4 = x - 7$.
2. $f'(x) = 3x^2$, $f'(-1) = 3$ et $f(-1) = 0$ : $y = 3(x + 1) = 3x + 3$.
3. $f'(2) = -\dfrac{1}{4}$ et $f(2) = \dfrac{1}{2}$ : $y = -\dfrac{1}{4}(x - 2) + \dfrac{1}{2} = -\dfrac{1}{4}x + 1$.
4. $f'(4) = \dfrac{1}{4}$ et $f(4) = 2$ : $y = \dfrac{1}{4}(x - 4) + 2 = \dfrac{1}{4}x + 1$.
:::

#### Exercice Tangentes horizontales, tangentes parallèles
$f(x) = x^3 - 3x^2 - 9x + 5$.
1. Calculer $f'(x)$.
2. En quels points la courbe a-t-elle une tangente horizontale ?
3. En quels points la tangente est-elle parallèle à la droite d’équation $y = -9x + 2$ ?

::: corrige
1. $f'(x) = 3x^2 - 6x - 9$
2. $f'(x) = 0$ équivaut à $x^2 - 2x - 3 = 0$. $\Delta = 16$ : $x = -1$ ou $x = 3$. $f(-1) = 10$ et $f(3) = -22$. Les points sont $(-1 \,;\, 10)$ et $(3 \,;\, -22)$.
3. $f'(x) = -9$ équivaut à $3x^2 - 6x = 0$, donc à $3x(x - 2) = 0$ : $x = 0$ ou $x = 2$. $f(0) = 5$ et $f(2) = 8 - 12 - 18 + 5 = -17$. Les points sont $(0 \,;\, 5)$ et $(2 \,;\, -17)$.
:::

#### Exercice Retrouver les coefficients
$f(x) = ax^2 + bx + c$. La courbe de $f$ passe par $A(0 \,;\, 3)$, et sa tangente au point $B(1 \,;\, 2)$ a pour coefficient directeur $1$. Déterminer $a$, $b$ et $c$.

::: corrige
$f(0) = 3$ donne $c = 3$. $f(1) = 2$ donne $a + b + 3 = 2$, soit $a + b = -1$. $f'(x) = 2ax + b$ et $f'(1) = 1$ donnent $2a + b = 1$. On soustrait : $a = 2$, puis $b = -3$. Donc $f(x) = 2x^2 - 3x + 3$.
:::

#### Exercice La tangente traverse la courbe
$f(x) = x^3 - 3x$. On note $T$ la tangente à la courbe de $f$ au point d’abscisse $1$.
1. Déterminer l’équation de $T$.
2. Vérifier que, pour tout réel $x$, $f(x) + 2 = (x - 1)^2(x + 2)$.
3. Étudier la position de la courbe par rapport à $T$. Pour quelles abscisses la courbe et $T$ ont-elles un point commun ?

::: corrige
1. $f'(x) = 3x^2 - 3$, $f'(1) = 0$ et $f(1) = -2$. $T$ : $y = -2$.
2. $(x - 1)^2(x + 2) = (x^2 - 2x + 1)(x + 2) = x^3 + 2x^2 - 2x^2 - 4x + x + 2 = x^3 - 3x + 2$
3. $f(x) - (-2) = (x - 1)^2(x + 2)$ a le signe de $x + 2$, sauf en $1$ où il s’annule. La courbe est en dessous de $T$ sur $]-\infty \,;\, -2[$, et au-dessus sur $]-2 \,;\, 1[$ et sur $]1 \,;\, +\infty[$. Les points communs ont pour abscisses $-2$ et $1$.
:::

### Niveau 4 · Problèmes

#### Exercice Vitesse d’un ballon
On lance un ballon vers le haut. Sa hauteur, en mètres, à l’instant $t$, en secondes, est $h(t) = -5t^2 + 12t + 1{,}8$, jusqu’à ce qu’il touche le sol.
1. Calculer la vitesse $v(t) = h'(t)$.
2. Quelle est la vitesse au départ ?
3. À quel instant la vitesse est-elle nulle ? Quelle est alors la hauteur du ballon ?

::: corrige
1. $v(t) = -10t + 12$
2. $v(0) = 12$ m/s
3. $-10t + 12 = 0$ pour $t = 1{,}2$ s. $h(1{,}2) = -7{,}2 + 14{,}4 + 1{,}8 = 9$ : le ballon est à $9$ m, sa hauteur maximale.
:::

#### Exercice Coût moyen et coût marginal {Bac}
Une entreprise fabrique $x$ centaines d’objets, avec $1 \leqslant x \leqslant 20$. Le coût total, en milliers d’euros, est $C(x) = x^2 + 4x + 16$. Le coût moyen d’une centaine d’objets est $M(x) = \dfrac{C(x)}{x}$.
1. Calculer $C'(x)$ : c’est le coût marginal.
2. Montrer que $M(x) = x + 4 + \dfrac{16}{x}$, puis que $M'(x) = \dfrac{x^2 - 16}{x^2}$.
3. Pour quelle valeur de $x$ a-t-on $M'(x) = 0$ ?
4. Vérifier que, pour cette valeur, le coût moyen est égal au coût marginal.

::: corrige
1. $C'(x) = 2x + 4$
2. $M(x) = \dfrac{x^2 + 4x + 16}{x} = x + 4 + \dfrac{16}{x}$ et $M'(x) = 1 - \dfrac{16}{x^2} = \dfrac{x^2 - 16}{x^2}$.
3. $x^2 = 16$ et $x \geqslant 1$, donc $x = 4$.
4. $M(4) = 4 + 4 + 4 = 12$ et $C'(4) = 8 + 4 = 12$ : ils sont égaux.
:::

#### Exercice Raccorder deux courbes
On veut relier deux routes par un virage. Dans un repère, la première route arrive au point $O(0 \,;\, 0)$ avec une tangente horizontale, et la seconde part du point $A(2 \,;\, 2)$ avec une tangente horizontale. On cherche une fonction $f(x) = ax^3 + bx^2 + cx + d$ dont la courbe relie $O$ à $A$ sans cassure.
1. Traduire les quatre conditions sur $f$ et $f'$.
2. En déduire $c$ et $d$, puis $a$ et $b$.

::: corrige
1. $f(0) = 0$, $f'(0) = 0$, $f(2) = 2$ et $f'(2) = 0$.
2. $f'(x) = 3ax^2 + 2bx + c$. $f(0) = 0$ donne $d = 0$ et $f'(0) = 0$ donne $c = 0$. Puis $8a + 4b = 2$ et $12a + 4b = 0$. On soustrait : $4a = -2$, donc $a = -\dfrac{1}{2}$, puis $4b = 6$ et $b = \dfrac{3}{2}$. $f(x) = -\dfrac{1}{2}x^3 + \dfrac{3}{2}x^2$.

<figure class="fig"><svg viewBox="0 0 222 188" width="222" height="188" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="164.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="52.0" y1="12.0" x2="52.0" y2="164.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="90.0" y1="12.0" x2="90.0" y2="164.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="128.0" y1="12.0" x2="128.0" y2="164.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="166.0" y1="12.0" x2="166.0" y2="164.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="204.0" y1="12.0" x2="204.0" y2="164.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="164.0" x2="204.0" y2="164.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="126.0" x2="204.0" y2="126.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="88.0" x2="204.0" y2="88.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="50.0" x2="204.0" y2="50.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="204.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="126.0" x2="213.0" y2="126.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="52.0" y1="164.0" x2="52.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M208.0 122.0L214.0 126.0L208.0 130.0M48.0 8.0L52.0 2.0L56.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="52.0,126.0 52.3,126.0 52.6,126.0 52.9,126.0 53.3,125.9 53.6,125.9 53.9,125.9 54.2,125.8 54.5,125.8 54.9,125.7 55.2,125.6 55.5,125.5 55.8,125.4 56.1,125.4 56.4,125.3 56.8,125.1 57.1,125.0 57.4,124.9 57.7,124.8 58.0,124.6 58.3,124.5 58.6,124.4 59.0,124.2 59.3,124.0 59.6,123.9 59.9,123.7 60.2,123.5 60.6,123.3 60.9,123.1 61.2,122.9 61.5,122.7 61.8,122.5 62.1,122.3 62.4,122.1 62.8,121.9 63.1,121.6 63.4,121.4 63.7,121.1 64.0,120.9 64.3,120.6 64.7,120.4 65.0,120.1 65.3,119.8 65.6,119.6 65.9,119.3 66.2,119.0 66.6,118.7 66.9,118.4 67.2,118.1 67.5,117.8 67.8,117.5 68.2,117.2 68.5,116.8 68.8,116.5 69.1,116.2 69.4,115.9 69.7,115.5 70.1,115.2 70.4,114.8 70.7,114.5 71.0,114.1 71.3,113.8 71.6,113.4 71.9,113.0 72.3,112.7 72.6,112.3 72.9,111.9 73.2,111.5 73.5,111.2 73.8,110.8 74.2,110.4 74.5,110.0 74.8,109.6 75.1,109.2 75.4,108.8 75.8,108.4 76.1,108.0 76.4,107.6 76.7,107.1 77.0,106.7 77.3,106.3 77.7,105.9 78.0,105.4 78.3,105.0 78.6,104.6 78.9,104.2 79.2,103.7 79.5,103.3 79.9,102.8 80.2,102.4 80.5,102.0 80.8,101.5 81.1,101.1 81.5,100.6 81.8,100.2 82.1,99.7 82.4,99.2 82.7,98.8 83.0,98.3 83.3,97.9 83.7,97.4 84.0,96.9 84.3,96.5 84.6,96.0 84.9,95.6 85.2,95.1 85.6,94.6 85.9,94.2 86.2,93.7 86.5,93.2 86.8,92.7 87.2,92.3 87.5,91.8 87.8,91.3 88.1,90.8 88.4,90.4 88.7,89.9 89.0,89.4 89.4,88.9 89.7,88.5 90.0,88.0 90.3,87.5 90.6,87.1 91.0,86.6 91.3,86.1 91.6,85.6 91.9,85.2 92.2,84.7 92.5,84.2 92.9,83.7 93.2,83.3 93.5,82.8 93.8,82.3 94.1,81.8 94.4,81.4 94.8,80.9 95.1,80.4 95.4,80.0 95.7,79.5 96.0,79.1 96.3,78.6 96.6,78.1 97.0,77.7 97.3,77.2 97.6,76.8 97.9,76.3 98.2,75.8 98.5,75.4 98.9,74.9 99.2,74.5 99.5,74.0 99.8,73.6 100.1,73.2 100.5,72.7 100.8,72.3 101.1,71.8 101.4,71.4 101.7,71.0 102.0,70.6 102.4,70.1 102.7,69.7 103.0,69.3 103.3,68.9 103.6,68.4 103.9,68.0 104.2,67.6 104.6,67.2 104.9,66.8 105.2,66.4 105.5,66.0 105.8,65.6 106.1,65.2 106.5,64.8 106.8,64.5 107.1,64.1 107.4,63.7 107.7,63.3 108.0,63.0 108.4,62.6 108.7,62.2 109.0,61.9 109.3,61.5 109.6,61.2 110.0,60.8 110.3,60.5 110.6,60.1 110.9,59.8 111.2,59.5 111.5,59.2 111.9,58.8 112.2,58.5 112.5,58.2 112.8,57.9 113.1,57.6 113.4,57.3 113.8,57.0 114.1,56.7 114.4,56.4 114.7,56.2 115.0,55.9 115.3,55.6 115.6,55.4 116.0,55.1 116.3,54.9 116.6,54.6 116.9,54.4 117.2,54.1 117.5,53.9 117.9,53.7 118.2,53.5 118.5,53.3 118.8,53.1 119.1,52.9 119.5,52.7 119.8,52.5 120.1,52.3 120.4,52.1 120.7,52.0 121.0,51.8 121.4,51.6 121.7,51.5 122.0,51.4 122.3,51.2 122.6,51.1 122.9,51.0 123.2,50.9 123.6,50.7 123.9,50.6 124.2,50.6 124.5,50.5 124.8,50.4 125.1,50.3 125.5,50.2 125.8,50.2 126.1,50.1 126.4,50.1 126.7,50.1 127.0,50.0 127.4,50.0 127.7,50.0 128.0,50.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="14.0,126.0 14.2,126.0 14.3,126.0 14.5,126.0 14.6,126.0 14.8,126.0 15.0,126.0 15.1,126.0 15.3,126.0 15.4,126.0 15.6,126.0 15.7,126.0 15.9,126.0 16.1,126.0 16.2,126.0 16.4,126.0 16.5,126.0 16.7,126.0 16.8,126.0 17.0,126.0 17.2,126.0 17.3,126.0 17.5,126.0 17.6,126.0 17.8,126.0 18.0,126.0 18.1,126.0 18.3,126.0 18.4,126.0 18.6,126.0 18.8,126.0 18.9,126.0 19.1,126.0 19.2,126.0 19.4,126.0 19.5,126.0 19.7,126.0 19.9,126.0 20.0,126.0 20.2,126.0 20.3,126.0 20.5,126.0 20.7,126.0 20.8,126.0 21.0,126.0 21.1,126.0 21.3,126.0 21.4,126.0 21.6,126.0 21.8,126.0 21.9,126.0 22.1,126.0 22.2,126.0 22.4,126.0 22.5,126.0 22.7,126.0 22.9,126.0 23.0,126.0 23.2,126.0 23.3,126.0 23.5,126.0 23.7,126.0 23.8,126.0 24.0,126.0 24.1,126.0 24.3,126.0 24.5,126.0 24.6,126.0 24.8,126.0 24.9,126.0 25.1,126.0 25.2,126.0 25.4,126.0 25.6,126.0 25.7,126.0 25.9,126.0 26.0,126.0 26.2,126.0 26.3,126.0 26.5,126.0 26.7,126.0 26.8,126.0 27.0,126.0 27.1,126.0 27.3,126.0 27.5,126.0 27.6,126.0 27.8,126.0 27.9,126.0 28.1,126.0 28.2,126.0 28.4,126.0 28.6,126.0 28.7,126.0 28.9,126.0 29.0,126.0 29.2,126.0 29.4,126.0 29.5,126.0 29.7,126.0 29.8,126.0 30.0,126.0 30.2,126.0 30.3,126.0 30.5,126.0 30.6,126.0 30.8,126.0 30.9,126.0 31.1,126.0 31.3,126.0 31.4,126.0 31.6,126.0 31.7,126.0 31.9,126.0 32.0,126.0 32.2,126.0 32.4,126.0 32.5,126.0 32.7,126.0 32.8,126.0 33.0,126.0 33.2,126.0 33.3,126.0 33.5,126.0 33.6,126.0 33.8,126.0 34.0,126.0 34.1,126.0 34.3,126.0 34.4,126.0 34.6,126.0 34.7,126.0 34.9,126.0 35.1,126.0 35.2,126.0 35.4,126.0 35.5,126.0 35.7,126.0 35.8,126.0 36.0,126.0 36.2,126.0 36.3,126.0 36.5,126.0 36.6,126.0 36.8,126.0 37.0,126.0 37.1,126.0 37.3,126.0 37.4,126.0 37.6,126.0 37.8,126.0 37.9,126.0 38.1,126.0 38.2,126.0 38.4,126.0 38.5,126.0 38.7,126.0 38.9,126.0 39.0,126.0 39.2,126.0 39.3,126.0 39.5,126.0 39.7,126.0 39.8,126.0 40.0,126.0 40.1,126.0 40.3,126.0 40.4,126.0 40.6,126.0 40.8,126.0 40.9,126.0 41.1,126.0 41.2,126.0 41.4,126.0 41.5,126.0 41.7,126.0 41.9,126.0 42.0,126.0 42.2,126.0 42.3,126.0 42.5,126.0 42.7,126.0 42.8,126.0 43.0,126.0 43.1,126.0 43.3,126.0 43.5,126.0 43.6,126.0 43.8,126.0 43.9,126.0 44.1,126.0 44.2,126.0 44.4,126.0 44.6,126.0 44.7,126.0 44.9,126.0 45.0,126.0 45.2,126.0 45.3,126.0 45.5,126.0 45.7,126.0 45.8,126.0 46.0,126.0 46.1,126.0 46.3,126.0 46.5,126.0 46.6,126.0 46.8,126.0 46.9,126.0 47.1,126.0 47.2,126.0 47.4,126.0 47.6,126.0 47.7,126.0 47.9,126.0 48.0,126.0 48.2,126.0 48.4,126.0 48.5,126.0 48.7,126.0 48.8,126.0 49.0,126.0 49.1,126.0 49.3,126.0 49.5,126.0 49.6,126.0 49.8,126.0 49.9,126.0 50.1,126.0 50.3,126.0 50.4,126.0 50.6,126.0 50.7,126.0 50.9,126.0 51.0,126.0 51.2,126.0 51.4,126.0 51.5,126.0 51.7,126.0 51.8,126.0 52.0,126.0" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><polyline points="128.0,50.0 128.3,50.0 128.6,50.0 128.9,50.0 129.3,50.0 129.6,50.0 129.9,50.0 130.2,50.0 130.5,50.0 130.9,50.0 131.2,50.0 131.5,50.0 131.8,50.0 132.1,50.0 132.4,50.0 132.8,50.0 133.1,50.0 133.4,50.0 133.7,50.0 134.0,50.0 134.3,50.0 134.6,50.0 135.0,50.0 135.3,50.0 135.6,50.0 135.9,50.0 136.2,50.0 136.6,50.0 136.9,50.0 137.2,50.0 137.5,50.0 137.8,50.0 138.1,50.0 138.4,50.0 138.8,50.0 139.1,50.0 139.4,50.0 139.7,50.0 140.0,50.0 140.4,50.0 140.7,50.0 141.0,50.0 141.3,50.0 141.6,50.0 141.9,50.0 142.2,50.0 142.6,50.0 142.9,50.0 143.2,50.0 143.5,50.0 143.8,50.0 144.2,50.0 144.5,50.0 144.8,50.0 145.1,50.0 145.4,50.0 145.7,50.0 146.1,50.0 146.4,50.0 146.7,50.0 147.0,50.0 147.3,50.0 147.6,50.0 147.9,50.0 148.3,50.0 148.6,50.0 148.9,50.0 149.2,50.0 149.5,50.0 149.8,50.0 150.2,50.0 150.5,50.0 150.8,50.0 151.1,50.0 151.4,50.0 151.8,50.0 152.1,50.0 152.4,50.0 152.7,50.0 153.0,50.0 153.3,50.0 153.7,50.0 154.0,50.0 154.3,50.0 154.6,50.0 154.9,50.0 155.2,50.0 155.6,50.0 155.9,50.0 156.2,50.0 156.5,50.0 156.8,50.0 157.1,50.0 157.4,50.0 157.8,50.0 158.1,50.0 158.4,50.0 158.7,50.0 159.0,50.0 159.3,50.0 159.7,50.0 160.0,50.0 160.3,50.0 160.6,50.0 160.9,50.0 161.2,50.0 161.6,50.0 161.9,50.0 162.2,50.0 162.5,50.0 162.8,50.0 163.2,50.0 163.5,50.0 163.8,50.0 164.1,50.0 164.4,50.0 164.7,50.0 165.1,50.0 165.4,50.0 165.7,50.0 166.0,50.0 166.3,50.0 166.6,50.0 167.0,50.0 167.3,50.0 167.6,50.0 167.9,50.0 168.2,50.0 168.5,50.0 168.8,50.0 169.2,50.0 169.5,50.0 169.8,50.0 170.1,50.0 170.4,50.0 170.8,50.0 171.1,50.0 171.4,50.0 171.7,50.0 172.0,50.0 172.3,50.0 172.7,50.0 173.0,50.0 173.3,50.0 173.6,50.0 173.9,50.0 174.2,50.0 174.5,50.0 174.9,50.0 175.2,50.0 175.5,50.0 175.8,50.0 176.1,50.0 176.5,50.0 176.8,50.0 177.1,50.0 177.4,50.0 177.7,50.0 178.0,50.0 178.3,50.0 178.7,50.0 179.0,50.0 179.3,50.0 179.6,50.0 179.9,50.0 180.2,50.0 180.6,50.0 180.9,50.0 181.2,50.0 181.5,50.0 181.8,50.0 182.2,50.0 182.5,50.0 182.8,50.0 183.1,50.0 183.4,50.0 183.7,50.0 184.0,50.0 184.4,50.0 184.7,50.0 185.0,50.0 185.3,50.0 185.6,50.0 186.0,50.0 186.3,50.0 186.6,50.0 186.9,50.0 187.2,50.0 187.5,50.0 187.8,50.0 188.2,50.0 188.5,50.0 188.8,50.0 189.1,50.0 189.4,50.0 189.8,50.0 190.1,50.0 190.4,50.0 190.7,50.0 191.0,50.0 191.3,50.0 191.7,50.0 192.0,50.0 192.3,50.0 192.6,50.0 192.9,50.0 193.2,50.0 193.5,50.0 193.9,50.0 194.2,50.0 194.5,50.0 194.8,50.0 195.1,50.0 195.5,50.0 195.8,50.0 196.1,50.0 196.4,50.0 196.7,50.0 197.0,50.0 197.3,50.0 197.7,50.0 198.0,50.0 198.3,50.0 198.6,50.0 198.9,50.0 199.2,50.0 199.6,50.0 199.9,50.0 200.2,50.0 200.5,50.0 200.8,50.0 201.2,50.0 201.5,50.0 201.8,50.0 202.1,50.0 202.4,50.0 202.7,50.0 203.0,50.0 203.4,50.0 203.7,50.0 204.0,50.0" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="90.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="166.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="204.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="168.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="92.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="54.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="140.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="52.0" cy="126.0" r="3.4" fill="#0A0F1F"/><circle cx="128.0" cy="50.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="136.0" y="43.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text></svg></figure>

:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. Si $f'(x) = g'(x)$ pour tout réel $x$, alors $f = g$.
2. La dérivée d’une fonction polynôme du second degré est une fonction affine.
3. La courbe de la fonction inverse a une tangente de coefficient directeur positif.
4. Il existe une tangente à la courbe de la fonction cube qui a pour coefficient directeur $12$.

::: corrige
1. Faux : $f(x) = x^2$ et $g(x) = x^2 + 1$ ont la même dérivée.
2. Vrai : si $f(x) = ax^2 + bx + c$, alors $f'(x) = 2ax + b$.
3. Faux : $-\dfrac{1}{x^2} < 0$ pour tout $x \neq 0$.
4. Vrai : $3x^2 = 12$ pour $x = 2$ ou $x = -2$. Il y en a même deux.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Calculer la dérivée de chaque fonction sur un intervalle où elle est dérivable.
   a. $f(x) = 2x^3 - 7x^2 + 4x - 1$
   b. $g(x) = (x^2 - 3)(4x + 1)$
   c. $k(x) = \dfrac{5x - 2}{x + 3}$
   d. $m(x) = 8\sqrt{x} - \dfrac{3}{x}$
2. Déterminer l’équation de la tangente à la courbe de $f$ au point d’abscisse $1$.
3. En quels points la courbe de $f$ a-t-elle une tangente horizontale ? On donnera seulement les abscisses.
4. Démontrer que la dérivée de la fonction carré est la fonction $x \mapsto 2x$.

::: corrige
1. a. $f'(x) = 6x^2 - 14x + 4$
   b. $g'(x) = 2x(4x + 1) + (x^2 - 3) \times 4 = 12x^2 + 2x - 12$
   c. $k'(x) = \dfrac{5(x + 3) - (5x - 2)}{(x + 3)^2} = \dfrac{17}{(x + 3)^2}$
   d. $m'(x) = \dfrac{4}{\sqrt{x}} + \dfrac{3}{x^2}$
2. $f(1) = -2$ et $f'(1) = -4$ : $y = -4(x - 1) - 2$, soit $y = -4x + 2$.
3. $6x^2 - 14x + 4 = 0$ équivaut à $3x^2 - 7x + 2 = 0$. $\Delta = 25$ : $x = \dfrac{1}{3}$ ou $x = 2$.
4. Voir le cours : pour tout réel $a$ et tout $h \neq 0$, le taux de variation est $2a + h$, qui tend vers $2a$ quand $h$ tend vers $0$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Dériver : $f(x) = \dfrac{1}{x^2 + 4}$ sur $\mathbb{R}$ ; $g(x) = (3 - x)\sqrt{x}$ sur $]0 \,;\, +\infty[$ ; $k(x) = \dfrac{x^2 + 1}{x}$ sur $]0 \,;\, +\infty[$.
2. $f(x) = \dfrac{4x}{x^2 + 1}$ est définie sur $\mathbb{R}$.
   a. Montrer que $f'(x) = \dfrac{4(1 - x^2)}{(x^2 + 1)^2}$.
   b. Déterminer l’équation de la tangente $T$ à la courbe de $f$ au point d’abscisse $0$.
   c. Montrer que $f(x) - 4x = \dfrac{-4x^3}{x^2 + 1}$. En déduire la position de la courbe par rapport à $T$.

::: corrige
1. $f'(x) = -\dfrac{2x}{(x^2 + 4)^2}$.

   $g'(x) = -\sqrt{x} + \dfrac{3 - x}{2\sqrt{x}} = \dfrac{-2x + 3 - x}{2\sqrt{x}} = \dfrac{3 - 3x}{2\sqrt{x}}$.

   $k(x) = x + \dfrac{1}{x}$, donc $k'(x) = 1 - \dfrac{1}{x^2}$.
2. a. $f'(x) = \dfrac{4(x^2 + 1) - 4x \times 2x}{(x^2 + 1)^2} = \dfrac{4 - 4x^2}{(x^2 + 1)^2} = \dfrac{4(1 - x^2)}{(x^2 + 1)^2}$
   b. $f(0) = 0$ et $f'(0) = 4$ : $y = 4x$.
   c. $f(x) - 4x = \dfrac{4x - 4x(x^2 + 1)}{x^2 + 1} = \dfrac{-4x^3}{x^2 + 1}$. Le dénominateur est positif, donc la différence a le signe de $-x^3$. La courbe est au-dessus de $T$ sur $]-\infty \,;\, 0[$ et en dessous sur $]0 \,;\, +\infty[$.
:::

#### Exercice Défi : dériver $x^n$ {Approfondissement}
1. On connaît la dérivée de $x \mapsto x^3$. En écrivant $x^4 = x \times x^3$, retrouver la dérivée de $x \mapsto x^4$.
2. $n$ est un entier, $n \geqslant 1$. On suppose que la dérivée de $x \mapsto x^n$ est $x \mapsto nx^{n-1}$. Démontrer que la dérivée de $x \mapsto x^{n+1}$ est $x \mapsto (n+1)x^n$.
3. Avec la formule de l’inverse, démontrer que la dérivée de $x \mapsto \dfrac{1}{x^n}$ est $x \mapsto -\dfrac{n}{x^{n+1}}$.

::: corrige
1. Formule du produit : $1 \times x^3 + x \times 3x^2 = 4x^3$.
2. $x^{n+1} = x \times x^n$ a pour dérivée $1 \times x^n + x \times nx^{n-1} = x^n + nx^n = (n+1)x^n$. La formule se transmet donc d’un rang au suivant.
3. $v(x) = x^n$ et $v'(x) = nx^{n-1}$ : la dérivée est $-\dfrac{nx^{n-1}}{x^{2n}} = -\dfrac{n}{x^{2n-(n-1)}} = -\dfrac{n}{x^{n+1}}$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Polynômes
Calculer $f'(x)$.
1. $f(x) = 3x^3 - 9x^2 - x - 5$
2. $f(x) = -x^3 - 7x^2 - 3x + 7$
3. $f(x) = 4x^2 - 3x + 7$
4. $f(x) = 6x^2 + 7x + 2$
5. $f(x) = -3x^4 + 2x^3 - 4x^2 - 8x + 2$
6. $f(x) = x^2 + 9x - 3$
7. $f(x) = x^3 + 5x^2 - 6x - 9$
8. $f(x) = 4x^3 - 5x^2 - 5x - 2$
9. $f(x) = -x^3 + 9x^2 - 9x - 1$
10. $f(x) = -2x^3 + 3x^2 - 9x - 7$

::: corrige
1. $f'(x) = 9x^2 - 18x - 1$
2. $f'(x) = -3x^2 - 14x - 3$
3. $f'(x) = 8x - 3$
4. $f'(x) = 12x + 7$
5. $f'(x) = -12x^3 + 6x^2 - 8x - 8$
6. $f'(x) = 2x + 9$
7. $f'(x) = 3x^2 + 10x - 6$
8. $f'(x) = 12x^2 - 10x - 5$
9. $f'(x) = -3x^2 + 18x - 9$
10. $f'(x) = -6x^2 + 6x - 9$
:::

#### Exercice Produits
Calculer $f'(x)$ et donner le résultat développé.
1. $f(x) = (-3x + 5)(x^2 + 5)$
2. $f(x) = (5x - 5)(3x^2 - 5x)$
3. $f(x) = (-x + 5)(2x^2 - 4x)$
4. $f(x) = (x + 4)(x^2 - 2)$
5. $f(x) = (3x + 3)(x^2 + 3)$
6. $f(x) = (2x + 7)(3x - 5)$
7. $f(x) = (x - 1)(x - 1)$
8. $f(x) = (3x - 7)(x^2 + 2x)$

::: corrige
1. $f'(x) = -9x^2 + 10x - 15$
2. $f'(x) = 45x^2 - 80x + 25$
3. $f'(x) = -6x^2 + 28x - 20$
4. $f'(x) = 3x^2 + 8x - 2$
5. $f'(x) = 9x^2 + 6x + 9$
6. $f'(x) = 12x + 11$
7. $f'(x) = 2x - 2$
8. $f'(x) = 9x^2 - 2x - 14$
:::

#### Exercice Quotients
Calculer $f'(x)$ sur un intervalle où $f$ est dérivable.
1. $f(x) = \dfrac{x^2 + 3}{2x - 3}$
2. $f(x) = \dfrac{x^2 + 2}{2x - 6}$
3. $f(x) = \dfrac{-5x - 3}{4x - 2}$
4. $f(x) = \dfrac{x^2 + 2}{2x + 6}$
5. $f(x) = \dfrac{-5x + 7}{x + 4}$
6. $f(x) = \dfrac{7x - 2}{2x - 7}$
7. $f(x) = \dfrac{x^2 - 1}{x + 7}$
8. $f(x) = \dfrac{7x + 6}{4x - 6}$

::: corrige
1. $f'(x) = \dfrac{2x^2 - 6x - 6}{(2x - 3)^2}$
2. $f'(x) = \dfrac{2x^2 - 12x - 4}{(2x - 6)^2}$
3. $f'(x) = \dfrac{22}{(4x - 2)^2}$
4. $f'(x) = \dfrac{2x^2 + 12x - 4}{(2x + 6)^2}$
5. $f'(x) = -\dfrac{27}{(x + 4)^2}$
6. $f'(x) = -\dfrac{45}{(2x - 7)^2}$
7. $f'(x) = \dfrac{x^2 + 14x + 1}{(x + 7)^2}$
8. $f'(x) = -\dfrac{66}{(4x - 6)^2}$
:::

#### Exercice Tangentes
Déterminer l’équation de la tangente à la courbe de $f$ au point d’abscisse $a$.
1. $f(x) = x^2 + 3x + 3$ et $a = -1$
2. $f(x) = x^2 - x - 4$ et $a = 0$
3. $f(x) = x^2 - 2x + 3$ et $a = 1$
4. $f(x) = x^2 - 4x + 4$ et $a = 2$
5. $f(x) = x^3 - 6x - 1$ et $a = 0$
6. $f(x) = x^3 + 3$ et $a = 1$
7. $f(x) = -2x^2 + 3x - 3$ et $a = 1$
8. $f(x) = -3x^2 - 3x - 3$ et $a = -1$

::: corrige
1. $f(-1) = 1$ et $f'(-1) = 1$ : $y = x + 2$
2. $f(0) = -4$ et $f'(0) = -1$ : $y = -x - 4$
3. $f(1) = 2$ et $f'(1) = 0$ : $y = 2$
4. $f(2) = 0$ et $f'(2) = 0$ : $y = 0$
5. $f(0) = -1$ et $f'(0) = -6$ : $y = -6x - 1$
6. $f(1) = 4$ et $f'(1) = 3$ : $y = 3x + 1$
7. $f(1) = -2$ et $f'(1) = -1$ : $y = -x - 1$
8. $f(-1) = -3$ et $f'(-1) = 3$ : $y = 3x$
:::
