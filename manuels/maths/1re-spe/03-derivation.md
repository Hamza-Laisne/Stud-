---
titre: Dérivation
niveau: 1re spécialité
matiere: maths
numero: 3
objectifs: Calculer un taux de variation | Trouver un nombre dérivé | Écrire l’équation d’une tangente | Dériver toutes les fonctions du programme
---

## Le cours

### 1. Taux de variation

Soit $f$ une fonction définie sur un intervalle $I$, et $a$, $b$ deux réels distincts de $I$.

::: def Taux de variation
Le **taux de variation** de $f$ entre $a$ et $b$ est le nombre
$$\frac{f(b)-f(a)}{b-a}.$$
C’est le **coefficient directeur** de la droite qui passe par les points $A(a\,;f(a))$ et $B(b\,;f(b))$ de la courbe. Cette droite s’appelle une **sécante**.
:::

En posant $b = a + h$ avec $h \neq 0$, le taux de variation s’écrit :
$$\tau(h) = \frac{f(a+h)-f(a)}{h}.$$

::: exemple
Pour $f(x) = x^2$ entre $1$ et $3$ : $\dfrac{f(3)-f(1)}{3-1} = \dfrac{9-1}{2} = 4$.
:::

### 2. Nombre dérivé

::: def Nombre dérivé
On dit que $f$ est **dérivable en $a$** si le taux de variation $\dfrac{f(a+h)-f(a)}{h}$ se rapproche d’un nombre réel $\ell$ quand $h$ se rapproche de $0$. On note
$$f'(a) = \lim_{h \to 0} \frac{f(a+h)-f(a)}{h}.$$
Ce nombre $f'(a)$ est le **nombre dérivé** de $f$ en $a$.
:::

::: methode Calculer un nombre dérivé avec la définition
1. Calculer $f(a+h)$ et $f(a)$.
2. Simplifier $\dfrac{f(a+h)-f(a)}{h}$ jusqu’à ce que le $h$ du dénominateur disparaisse.
3. Remplacer $h$ par $0$ dans l’expression simplifiée.
:::

::: exemple Avec $f(x)=x^2$ en $a=3$
$f(3+h) - f(3) = 9 + 6h + h^2 - 9 = 6h + h^2$, donc $\dfrac{f(3+h)-f(3)}{h} = 6 + h$.
Quand $h$ tend vers $0$, $6+h$ tend vers $6$ : donc $f'(3) = 6$.
:::

::: attention
Une fonction n’est pas toujours dérivable. Par exemple $x \mapsto |x|$ n’est pas dérivable en $0$, et $x \mapsto \sqrt{x}$ n’est pas dérivable en $0$.
:::

### 3. Tangente à une courbe

Quand $h$ se rapproche de $0$, le point $B$ se rapproche de $A$ et la sécante $(AB)$ « se colle » à la courbe : elle devient la **tangente** en $A$.

::: def Tangente
Si $f$ est dérivable en $a$, la **tangente** à la courbe de $f$ au point $A(a\,;f(a))$ est la droite qui passe par $A$ et dont le coefficient directeur est $f'(a)$.
:::

::: prop Équation de la tangente
La tangente à la courbe de $f$ au point d’abscisse $a$ a pour équation
$$y = f'(a)(x-a) + f(a).$$
:::

::: methode Écrire l’équation d’une tangente
1. Calculer $f(a)$.
2. Calculer $f'(x)$ puis $f'(a)$.
3. Remplacer dans $y = f'(a)(x-a)+f(a)$, puis développer pour obtenir la forme $y = mx + p$.
:::

::: attention Lecture graphique
- $f(a)$ se lit sur l’axe des **ordonnées** : c’est la hauteur du point de la courbe.
- $f'(a)$ est la **pente de la tangente** : on la lit avec deux points de la tangente, $\dfrac{\Delta y}{\Delta x}$.
- Une tangente **horizontale** signifie $f'(a) = 0$.
:::

### 4. Fonction dérivée

::: def Fonction dérivée
Si $f$ est dérivable en tout réel $x$ d’un intervalle $I$, on dit que $f$ est **dérivable sur $I$**. La fonction qui à $x$ associe $f'(x)$ est la **fonction dérivée** de $f$, notée $f'$.
:::

::: formule Dérivées des fonctions usuelles

| Fonction $f(x)$ | Dérivée $f'(x)$ | Valable sur |
|---|---|---|
| $k$ (constante) | $0$ | $\mathbb{R}$ |
| $x$ | $1$ | $\mathbb{R}$ |
| $mx+p$ | $m$ | $\mathbb{R}$ |
| $x^2$ | $2x$ | $\mathbb{R}$ |
| $x^3$ | $3x^2$ | $\mathbb{R}$ |
| $x^n$ ($n \geq 1$ entier) | $nx^{n-1}$ | $\mathbb{R}$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ | $]-\infty\,;0[$ et $]0\,;+\infty[$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $]0\,;+\infty[$ |

:::

### 5. Opérations sur les fonctions dérivables

Dans tout ce paragraphe, $u$ et $v$ sont deux fonctions dérivables sur un intervalle $I$, et $k$ est un réel.

::: formule Règles de dérivation

| Fonction | Dérivée | Condition |
|---|---|---|
| $u + v$ | $u' + v'$ | |
| $ku$ | $ku'$ | |
| $uv$ | $u'v + uv'$ | |
| $\dfrac{1}{v}$ | $-\dfrac{v'}{v^2}$ | $v$ ne s’annule pas sur $I$ |
| $\dfrac{u}{v}$ | $\dfrac{u'v - uv'}{v^2}$ | $v$ ne s’annule pas sur $I$ |
| $g(ax+b)$ | $a\,g'(ax+b)$ | |

:::

::: exemple Dériver un produit
$f(x) = (2x+1)(x-3)$. On pose $u(x) = 2x+1$ et $v(x) = x-3$, donc $u'(x) = 2$ et $v'(x) = 1$.
$$f'(x) = 2(x-3) + (2x+1)\times 1 = 2x - 6 + 2x + 1 = 4x - 5.$$
:::

::: exemple Dériver un quotient
$f(x) = \dfrac{2x+1}{x-1}$ sur $]1\,;+\infty[$. On pose $u(x) = 2x+1$, $v(x) = x-1$, donc $u' = 2$ et $v' = 1$.
$$f'(x) = \dfrac{2(x-1) - (2x+1)\times 1}{(x-1)^2} = \dfrac{-3}{(x-1)^2}.$$
:::

::: exemple Dériver $g(ax+b)$
$f(x) = \sqrt{2x+5}$ sur $\left]-\tfrac{5}{2}\,;+\infty\right[$. Ici $g(X) = \sqrt{X}$, $a = 2$, $b = 5$, donc
$$f'(x) = 2 \times \dfrac{1}{2\sqrt{2x+5}} = \dfrac{1}{\sqrt{2x+5}}.$$
:::

::: attention Les erreurs les plus fréquentes
- La dérivée d’un produit **n’est pas** le produit des dérivées : $(uv)' \neq u'v'$.
- La dérivée d’un quotient **n’est pas** le quotient des dérivées : $\left(\dfrac{u}{v}\right)' \neq \dfrac{u'}{v'}$.
- Dans $(u'v - uv')$, l’ordre compte : on commence par $u'v$.
- Pour $g(ax+b)$, ne pas oublier le facteur $a$ devant.
:::

::: astuce
Quand c’est possible, **développer avant de dériver** évite la formule du produit : $(2x+1)(x-3) = 2x^2 - 5x - 3$, dont la dérivée est directement $4x - 5$.
:::

## Exercices

### Niveau 1 · Taux de variation et nombre dérivé

#### Exercice {Échauffement}
Calculer le taux de variation de $f(x) = x^2$ entre $1$ et $3$, puis entre $-2$ et $0$.

::: corrige
Entre $1$ et $3$ : $\dfrac{f(3)-f(1)}{3-1} = \dfrac{9-1}{2} = 4$.

Entre $-2$ et $0$ : $\dfrac{f(0)-f(-2)}{0-(-2)} = \dfrac{0-4}{2} = -2$.
:::

#### Exercice {Échauffement}
Soit $f(x) = 3x - 5$. Montrer que le taux de variation de $f$ entre deux réels distincts $a$ et $b$ vaut toujours $3$. Interpréter graphiquement.

::: corrige
$\dfrac{f(b)-f(a)}{b-a} = \dfrac{(3b-5)-(3a-5)}{b-a} = \dfrac{3(b-a)}{b-a} = 3$.

La courbe de $f$ est une droite de coefficient directeur $3$ : toutes ses sécantes sont cette droite elle-même.
:::

#### Exercice {Échauffement}
Soit $f(x) = x^2 + 1$.
1. Montrer que pour tout $h \neq 0$ : $\dfrac{f(2+h)-f(2)}{h} = 4 + h$.
2. En déduire $f'(2)$.

::: corrige
1. $f(2+h) = (2+h)^2 + 1 = 4 + 4h + h^2 + 1 = 5 + 4h + h^2$ et $f(2) = 5$. Donc $\dfrac{f(2+h)-f(2)}{h} = \dfrac{4h + h^2}{h} = 4 + h$.
2. Quand $h$ tend vers $0$, $4 + h$ tend vers $4$ : $f'(2) = 4$.
:::

#### Exercice
Avec la définition, calculer le nombre dérivé de $f(x) = x^3$ en $a = 1$.

::: corrige
$(1+h)^3 = 1 + 3h + 3h^2 + h^3$, donc $\dfrac{f(1+h)-f(1)}{h} = \dfrac{3h+3h^2+h^3}{h} = 3 + 3h + h^2$.

Quand $h$ tend vers $0$, cette expression tend vers $3$ : $f'(1) = 3$.
:::

#### Exercice
Avec la définition, calculer le nombre dérivé de $f(x) = 2x^2 - 3x$ en $a = -1$.

::: corrige
$f(-1) = 2 + 3 = 5$.
$f(-1+h) = 2(1 - 2h + h^2) - 3(-1+h) = 2 - 4h + 2h^2 + 3 - 3h = 5 - 7h + 2h^2$.

$\dfrac{f(-1+h)-f(-1)}{h} = \dfrac{-7h + 2h^2}{h} = -7 + 2h$, qui tend vers $-7$. Donc $f'(-1) = -7$.
:::

#### Exercice
Soit $f(x) = \dfrac{1}{x}$ sur $]0\,;+\infty[$.
1. Montrer que $\dfrac{f(2+h)-f(2)}{h} = \dfrac{-1}{2(2+h)}$.
2. En déduire $f'(2)$.

::: corrige
1. $\dfrac{1}{2+h} - \dfrac{1}{2} = \dfrac{2 - (2+h)}{2(2+h)} = \dfrac{-h}{2(2+h)}$. En divisant par $h$ : $\dfrac{-1}{2(2+h)}$.
2. Quand $h$ tend vers $0$, on obtient $\dfrac{-1}{2 \times 2} = -\dfrac{1}{4}$. Donc $f'(2) = -\dfrac{1}{4}$.
:::

#### Exercice
Soit $f(x) = \sqrt{x}$.
1. Montrer que $\dfrac{f(4+h)-f(4)}{h} = \dfrac{1}{\sqrt{4+h}+2}$ (multiplier par la quantité conjuguée).
2. En déduire $f'(4)$.

::: corrige
1. $\dfrac{\sqrt{4+h}-2}{h} = \dfrac{(\sqrt{4+h}-2)(\sqrt{4+h}+2)}{h(\sqrt{4+h}+2)} = \dfrac{(4+h)-4}{h(\sqrt{4+h}+2)} = \dfrac{1}{\sqrt{4+h}+2}$.
2. Quand $h$ tend vers $0$ : $\dfrac{1}{\sqrt{4}+2} = \dfrac{1}{4}$. Donc $f'(4) = \dfrac{1}{4}$.
:::

#### Exercice Vitesse instantanée
Une bille lâchée sans vitesse parcourt, en $t$ secondes, la distance $d(t) = 5t^2$ (en mètres).
1. Calculer sa vitesse moyenne entre $t = 2$ et $t = 3$.
2. Montrer que sa vitesse moyenne entre $2$ et $2 + h$ vaut $20 + 5h$.
3. En déduire sa vitesse à l’instant $t = 2$.

::: corrige
1. $\dfrac{d(3)-d(2)}{3-2} = \dfrac{45 - 20}{1} = 25$ m/s.
2. $d(2+h) - d(2) = 5(4 + 4h + h^2) - 20 = 20h + 5h^2$. En divisant par $h$ : $20 + 5h$.
3. Quand $h$ tend vers $0$ : la vitesse à $t = 2$ s est $d'(2) = 20$ m/s.
:::

#### Exercice Une fonction non dérivable {Approfondissement}
Soit $f(x) = |x|$.
1. Calculer $\dfrac{f(0+h)-f(0)}{h}$ pour $h > 0$, puis pour $h < 0$.
2. La fonction $f$ est-elle dérivable en $0$ ? Que voit-on sur sa courbe ?

::: corrige
1. $\dfrac{|h|}{h}$ vaut $1$ si $h > 0$ et $-1$ si $h < 0$.
2. Le taux ne se rapproche pas d’un nombre unique quand $h$ tend vers $0$ (il vaut $1$ d’un côté et $-1$ de l’autre) : $f$ n’est **pas** dérivable en $0$. Sa courbe forme un « angle » en l’origine : il n’y a pas de tangente.
:::

### Niveau 2 · Tangentes

#### Exercice {Échauffement}
La courbe d’une fonction $f$ passe par $A(1\,;2)$. Sa tangente en $A$ passe aussi par $B(3\,;6)$. Donner $f(1)$ et $f'(1)$.

::: corrige
$f(1) = 2$ (ordonnée de $A$). La tangente passe par $A$ et $B$, donc son coefficient directeur est $\dfrac{6-2}{3-1} = 2$ : $f'(1) = 2$.
:::

#### Exercice {Échauffement}
On sait que $f(2) = 3$ et $f'(2) = -1$.
1. Donner l’équation de la tangente à la courbe de $f$ au point d’abscisse $2$.
2. Où cette tangente coupe-t-elle les axes ?

::: corrige
1. $y = -1(x-2) + 3 = -x + 5$.
2. Avec l’axe des ordonnées ($x = 0$) : $(0\,;5)$. Avec l’axe des abscisses ($y = 0$) : $x = 5$, donc $(5\,;0)$.
:::

#### Exercice
Déterminer l’équation de la tangente à la courbe de $f$ au point d’abscisse $a$.
1. $f(x) = x^2$, $a = 3$.
2. $f(x) = \dfrac{1}{x}$, $a = 1$.
3. $f(x) = \sqrt{x}$, $a = 4$.
4. $f(x) = x^3 - 2x$, $a = 1$.

::: corrige
1. $f(3) = 9$, $f'(x) = 2x$, $f'(3) = 6$ : $y = 6(x-3) + 9 = 6x - 9$.
2. $f(1) = 1$, $f'(x) = -\dfrac{1}{x^2}$, $f'(1) = -1$ : $y = -(x-1) + 1 = -x + 2$.
3. $f(4) = 2$, $f'(x) = \dfrac{1}{2\sqrt{x}}$, $f'(4) = \dfrac{1}{4}$ : $y = \dfrac{1}{4}(x-4) + 2 = \dfrac{x}{4} + 1$.
4. $f(1) = -1$, $f'(x) = 3x^2 - 2$, $f'(1) = 1$ : $y = (x-1) - 1 = x - 2$.
:::

#### Exercice
Déterminer l’équation de la tangente à la courbe de $f(x) = x^2 - 4x + 1$ au point d’abscisse $0$, puis au point d’abscisse $2$. Que remarque-t-on pour la seconde ?

::: corrige
$f'(x) = 2x - 4$.

En $0$ : $f(0) = 1$, $f'(0) = -4$ : $y = -4x + 1$.

En $2$ : $f(2) = 4 - 8 + 1 = -3$, $f'(2) = 0$ : $y = -3$. La tangente est **horizontale** : le point $(2\,;-3)$ est le sommet de la parabole.
:::

#### Exercice
Soit $f(x) = x^3 - 3x$. Déterminer les points de la courbe où la tangente est horizontale.

::: corrige
$f'(x) = 3x^2 - 3$. La tangente est horizontale quand $f'(x) = 0$ : $3x^2 = 3$, soit $x = 1$ ou $x = -1$.

$f(1) = 1 - 3 = -2$ et $f(-1) = -1 + 3 = 2$. Les points sont $(1\,;-2)$ et $(-1\,;2)$.
:::

#### Exercice
Soit $f(x) = x^2$. En quel point de la courbe la tangente est-elle parallèle à la droite d’équation $y = 4x + 1$ ? Donner l’équation de cette tangente.

::: corrige
Deux droites parallèles ont le même coefficient directeur. On cherche $a$ tel que $f'(a) = 4$ : $2a = 4$, donc $a = 2$.

Le point est $(2\,;4)$ et la tangente a pour équation $y = 4(x-2) + 4 = 4x - 4$.
:::

#### Exercice
Soit $f(x) = \dfrac{1}{x}$. Existe-t-il un point de la courbe où la tangente a pour coefficient directeur $-4$ ? Si oui, donner son équation.

::: corrige
On résout $-\dfrac{1}{a^2} = -4$, soit $a^2 = \dfrac{1}{4}$, donc $a = \dfrac{1}{2}$ ou $a = -\dfrac{1}{2}$. Il y a deux points.

En $a = \dfrac{1}{2}$ : $f\left(\dfrac{1}{2}\right) = 2$, tangente $y = -4\left(x - \dfrac{1}{2}\right) + 2 = -4x + 4$.

En $a = -\dfrac{1}{2}$ : $f\left(-\dfrac{1}{2}\right) = -2$, tangente $y = -4\left(x + \dfrac{1}{2}\right) - 2 = -4x - 4$.
:::

#### Exercice Tangentes passant par un point {Approfondissement}
Soit $f(x) = x^2$.
1. Montrer que la tangente au point d’abscisse $a$ a pour équation $y = 2ax - a^2$.
2. Déterminer les tangentes à la courbe qui passent par le point $P(0\,;-1)$.

::: corrige
1. $y = 2a(x-a) + a^2 = 2ax - 2a^2 + a^2 = 2ax - a^2$.
2. La tangente passe par $P$ si $-1 = 2a \times 0 - a^2$, soit $a^2 = 1$ : $a = 1$ ou $a = -1$.
Les tangentes sont $y = 2x - 1$ et $y = -2x - 1$.
:::

#### Exercice Encore un point extérieur {Approfondissement}
Soit $f(x) = \sqrt{x}$. Déterminer la tangente à la courbe de $f$ qui passe par le point $Q(-4\,;0)$.

::: corrige
La tangente en $a > 0$ : $y = \dfrac{1}{2\sqrt{a}}(x - a) + \sqrt{a}$.

Elle passe par $Q$ si $0 = \dfrac{-4-a}{2\sqrt{a}} + \sqrt{a}$. En multipliant par $2\sqrt{a}$ : $0 = -4 - a + 2a$, soit $a = 4$.

La tangente est $y = \dfrac{1}{4}(x - 4) + 2 = \dfrac{x}{4} + 1$. Vérification : pour $x = -4$, $y = -1 + 1 = 0$.
:::

#### Exercice Position de la courbe et de sa tangente {Approfondissement}
Soit $f(x) = x^3$ et $T$ sa tangente au point d’abscisse $1$.
1. Montrer que $T$ a pour équation $y = 3x - 2$.
2. Vérifier que $x^3 - 3x + 2 = (x-1)^2(x+2)$.
3. En déduire la position de la courbe par rapport à $T$.

::: corrige
1. $f(1) = 1$, $f'(x) = 3x^2$, $f'(1) = 3$ : $y = 3(x-1) + 1 = 3x - 2$.
2. $(x-1)^2(x+2) = (x^2 - 2x + 1)(x+2) = x^3 + 2x^2 - 2x^2 - 4x + x + 2 = x^3 - 3x + 2$.
3. $f(x) - (3x-2) = (x-1)^2(x+2)$. Comme $(x-1)^2 \geq 0$, le signe est celui de $x + 2$ :
- pour $x > -2$ (et $x \neq 1$), la courbe est **au-dessus** de $T$ ;
- pour $x < -2$, elle est **en dessous** ;
- elles se coupent en $x = -2$ et se touchent en $x = 1$.
:::

#### Exercice Un triangle d’aire constante {Approfondissement}
Soit $f(x) = \dfrac{1}{x}$ sur $]0\,;+\infty[$ et $a > 0$.
1. Montrer que la tangente au point d’abscisse $a$ a pour équation $y = -\dfrac{x}{a^2} + \dfrac{2}{a}$.
2. Elle coupe les axes en $M$ et $N$. Calculer leurs coordonnées.
3. Montrer que l’aire du triangle $OMN$ ne dépend pas de $a$.

::: corrige
1. $y = -\dfrac{1}{a^2}(x - a) + \dfrac{1}{a} = -\dfrac{x}{a^2} + \dfrac{1}{a} + \dfrac{1}{a} = -\dfrac{x}{a^2} + \dfrac{2}{a}$.
2. Pour $y = 0$ : $x = 2a$, donc $M(2a\,;0)$. Pour $x = 0$ : $y = \dfrac{2}{a}$, donc $N\left(0\,;\dfrac{2}{a}\right)$.
3. Le triangle est rectangle en $O$ : aire $= \dfrac{1}{2} \times 2a \times \dfrac{2}{a} = 2$. Elle vaut toujours $2$, quel que soit $a$.
:::

#### Exercice La tangente passe par l’origine {Approfondissement}
Soit $f(x) = x^2 - 4x + 3$. En quels points de la courbe la tangente passe-t-elle par l’origine du repère ?

::: corrige
Tangente en $a$ : $y = (2a - 4)(x - a) + a^2 - 4a + 3$.

Elle passe par $O(0\,;0)$ si $0 = -(2a-4)a + a^2 - 4a + 3 = -2a^2 + 4a + a^2 - 4a + 3 = -a^2 + 3$.

Donc $a^2 = 3$ : $a = \sqrt{3}$ ou $a = -\sqrt{3}$.
:::

### Niveau 3 · Calculer des dérivées

#### Exercice Dérivées usuelles {Échauffement}
Donner la dérivée de chaque fonction.
1. $f(x) = 7$
2. $f(x) = 5x - 2$
3. $f(x) = x^4$
4. $f(x) = x^7$
5. $f(x) = \dfrac{1}{x}$
6. $f(x) = \sqrt{x}$

::: corrige
1. $f'(x) = 0$
2. $f'(x) = 5$
3. $f'(x) = 4x^3$
4. $f'(x) = 7x^6$
5. $f'(x) = -\dfrac{1}{x^2}$
6. $f'(x) = \dfrac{1}{2\sqrt{x}}$
:::

#### Exercice Sommes et multiples {Échauffement}
Dériver :
1. $f(x) = 3x^2 - 5x + 1$
2. $f(x) = \dfrac{x^3}{3} - x^2 + 4$
3. $f(x) = 2x^5 - 4x^3 + x$
4. $f(x) = \dfrac{4}{x}$
5. $f(x) = 3\sqrt{x}$
6. $f(x) = -\dfrac{x^6}{2} + 7x$

::: corrige
1. $f'(x) = 6x - 5$
2. $f'(x) = x^2 - 2x$
3. $f'(x) = 10x^4 - 12x^2 + 1$
4. $f'(x) = -\dfrac{4}{x^2}$
5. $f'(x) = \dfrac{3}{2\sqrt{x}}$
6. $f'(x) = -3x^5 + 7$
:::

#### Exercice Encore des polynômes {Échauffement}
Dériver :
1. $f(x) = x^2 + x + 1$
2. $f(x) = -2x^3 + 6x$
3. $f(x) = \dfrac{1}{2}x^4 - \dfrac{2}{3}x^3$
4. $f(x) = (x^2 - 1) \times 5$
5. $f(x) = 0{,}1x^{10}$
6. $f(x) = \dfrac{3x^2 - x}{2}$

::: corrige
1. $f'(x) = 2x + 1$
2. $f'(x) = -6x^2 + 6$
3. $f'(x) = 2x^3 - 2x^2$
4. $f'(x) = 10x$
5. $f'(x) = x^9$
6. $f'(x) = \dfrac{6x - 1}{2} = 3x - \dfrac{1}{2}$
:::

#### Exercice Produits
Dériver en utilisant la formule $(uv)' = u'v + uv'$.
1. $f(x) = (2x+1)(x-3)$
2. $f(x) = (x^2+1)(3x-2)$
3. $f(x) = x\sqrt{x}$ sur $]0\,;+\infty[$
4. $f(x) = (1-x)\sqrt{x}$ sur $]0\,;+\infty[$
5. $f(x) = x^3(2x-1)$

::: corrige
1. $f'(x) = 2(x-3) + (2x+1) = 4x - 5$.
2. $f'(x) = 2x(3x-2) + 3(x^2+1) = 6x^2 - 4x + 3x^2 + 3 = 9x^2 - 4x + 3$.
3. $f'(x) = \sqrt{x} + x \times \dfrac{1}{2\sqrt{x}} = \sqrt{x} + \dfrac{\sqrt{x}}{2} = \dfrac{3\sqrt{x}}{2}$.
4. $f'(x) = -\sqrt{x} + \dfrac{1-x}{2\sqrt{x}} = \dfrac{-2x + 1 - x}{2\sqrt{x}} = \dfrac{1 - 3x}{2\sqrt{x}}$.
5. $f'(x) = 3x^2(2x-1) + 2x^3 = 8x^3 - 3x^2$.
:::

#### Exercice Inverses
Dériver en utilisant $\left(\dfrac{1}{v}\right)' = -\dfrac{v'}{v^2}$.
1. $f(x) = \dfrac{1}{x^2+1}$ sur $\mathbb{R}$
2. $f(x) = \dfrac{1}{3x-6}$ sur $]2\,;+\infty[$
3. $f(x) = \dfrac{1}{x^3+x}$ sur $]0\,;+\infty[$
4. $f(x) = \dfrac{5}{2x+1}$ sur $\left]-\tfrac{1}{2}\,;+\infty\right[$

::: corrige
1. $v = x^2+1$, $v' = 2x$ : $f'(x) = -\dfrac{2x}{(x^2+1)^2}$.
2. $v = 3x - 6$, $v' = 3$ : $f'(x) = -\dfrac{3}{(3x-6)^2}$.
3. $v = x^3 + x$, $v' = 3x^2 + 1$ : $f'(x) = -\dfrac{3x^2+1}{(x^3+x)^2}$.
4. $f = 5 \times \dfrac{1}{v}$ avec $v = 2x+1$ : $f'(x) = -\dfrac{5 \times 2}{(2x+1)^2} = -\dfrac{10}{(2x+1)^2}$.
:::

#### Exercice Quotients
Dériver sur un intervalle où le dénominateur ne s’annule pas.
1. $f(x) = \dfrac{2x+1}{x-1}$
2. $f(x) = \dfrac{x^2}{x+2}$
3. $f(x) = \dfrac{3x-1}{x^2+1}$
4. $f(x) = \dfrac{\sqrt{x}}{x+1}$ sur $]0\,;+\infty[$
5. $f(x) = \dfrac{x+1}{x^2+3}$

::: corrige
1. $f'(x) = \dfrac{2(x-1) - (2x+1)}{(x-1)^2} = \dfrac{-3}{(x-1)^2}$.
2. $f'(x) = \dfrac{2x(x+2) - x^2}{(x+2)^2} = \dfrac{x^2 + 4x}{(x+2)^2}$.
3. $f'(x) = \dfrac{3(x^2+1) - (3x-1) \times 2x}{(x^2+1)^2} = \dfrac{-3x^2 + 2x + 3}{(x^2+1)^2}$.
4. $$f'(x) = \dfrac{\frac{1}{2\sqrt{x}}(x+1) - \sqrt{x}}{(x+1)^2}.$$ On multiplie en haut et en bas par $2\sqrt{x}$ : $$f'(x) = \dfrac{(x+1) - 2x}{2\sqrt{x}(x+1)^2} = \dfrac{1 - x}{2\sqrt{x}(x+1)^2}.$$
5. $f'(x) = \dfrac{(x^2+3) - (x+1) \times 2x}{(x^2+3)^2} = \dfrac{-x^2 - 2x + 3}{(x^2+3)^2}$.
:::

#### Exercice La forme $g(ax+b)$
Dériver :
1. $f(x) = (3x-1)^4$
2. $f(x) = \sqrt{2x+5}$ sur $\left]-\tfrac{5}{2}\,;+\infty\right[$
3. $f(x) = \dfrac{1}{4-x}$ sur $]-\infty\,;4[$
4. $f(x) = (1-2x)^5$
5. $f(x) = \sqrt{1-x}$ sur $]-\infty\,;1[$

::: corrige
1. $g(X) = X^4$, $a = 3$ : $f'(x) = 3 \times 4(3x-1)^3 = 12(3x-1)^3$.
2. $g(X) = \sqrt{X}$, $a = 2$ : $f'(x) = 2 \times \dfrac{1}{2\sqrt{2x+5}} = \dfrac{1}{\sqrt{2x+5}}$.
3. $g(X) = \dfrac{1}{X}$, $a = -1$ : $f'(x) = -1 \times \left(-\dfrac{1}{(4-x)^2}\right) = \dfrac{1}{(4-x)^2}$.
4. $g(X) = X^5$, $a = -2$ : $f'(x) = -2 \times 5(1-2x)^4 = -10(1-2x)^4$.
5. $g(X) = \sqrt{X}$, $a = -1$ : $f'(x) = -\dfrac{1}{2\sqrt{1-x}}$.
:::

#### Exercice Toutes les formules
Dériver, en précisant la formule utilisée.
1. $f(x) = x^2 - 3\sqrt{x}$ sur $]0\,;+\infty[$
2. $f(x) = (x^2 - 3x)(x + 4)$
3. $f(x) = \dfrac{x^2 - 1}{x + 2}$ sur $]-2\,;+\infty[$
4. $f(x) = \dfrac{-2}{x^2+4}$
5. $f(x) = (5x+2)^3$

::: corrige
1. Somme : $f'(x) = 2x - \dfrac{3}{2\sqrt{x}}$.
2. Produit : $f'(x) = (2x - 3)(x + 4) + (x^2 - 3x) = 2x^2 + 5x - 12 + x^2 - 3x = 3x^2 + 2x - 12$.
3. Quotient : $f'(x) = \dfrac{2x(x+2) - (x^2-1)}{(x+2)^2} = \dfrac{x^2 + 4x + 1}{(x+2)^2}$.
4. Inverse : $f'(x) = -2 \times \left(-\dfrac{2x}{(x^2+4)^2}\right) = \dfrac{4x}{(x^2+4)^2}$.
5. Forme $g(ax+b)$ : $f'(x) = 5 \times 3(5x+2)^2 = 15(5x+2)^2$.
:::

#### Exercice Trouver l’erreur
Un élève écrit : « la dérivée de $\dfrac{u}{v}$ est $\dfrac{u'}{v'}$ ».
1. Tester sa règle avec $u(x) = x^3$ et $v(x) = x$ sur $]0\,;+\infty[$.
2. Conclure.

::: corrige
1. $\dfrac{u(x)}{v(x)} = \dfrac{x^3}{x} = x^2$, dont la dérivée est $2x$. Avec la règle de l’élève : $\dfrac{u'}{v'} = \dfrac{3x^2}{1} = 3x^2$.
2. $3x^2 \neq 2x$ (par exemple en $x = 1$ : $3 \neq 2$). La règle est fausse : il faut utiliser $\dfrac{u'v - uv'}{v^2}$.
:::

#### Exercice Deux méthodes
Soit $f(x) = (x+1)^2$.
1. Dériver $f$ avec la formule du produit.
2. Dériver $f$ après avoir développé.
3. Dériver $f$ avec la formule $g(ax+b)$.
4. Vérifier que les trois résultats sont égaux.

::: corrige
1. $f = (x+1)(x+1)$ : $f'(x) = 1 \times (x+1) + (x+1) \times 1 = 2x + 2$.
2. $f(x) = x^2 + 2x + 1$ : $f'(x) = 2x + 2$.
3. $g(X) = X^2$, $a = 1$ : $f'(x) = 2(x+1) = 2x + 2$.
4. Les trois donnent $2x + 2$.
:::

### Niveau 4 · Problèmes et situations concrètes

#### Exercice Coût marginal
Une entreprise fabrique $q$ objets par jour pour un coût total $C(q) = 0{,}5q^2 + 10q + 200$ euros.
1. Calculer $C'(q)$.
2. Calculer $C'(40)$. En économie, ce nombre s’appelle le **coût marginal** : il estime le coût de fabrication du 41ᵉ objet.
3. Comparer avec $C(41) - C(40)$.

::: corrige
1. $C'(q) = q + 10$.
2. $C'(40) = 50$ : fabriquer un objet de plus coûte environ $50$ €.
3. $C(41) = 840{,}5 + 410 + 200 = 1\,450{,}5$ et $C(40) = 800 + 400 + 200 = 1\,400$. Différence : $50{,}5$ €, très proche de $50$ €.
:::

#### Exercice Lancer vertical
La hauteur d’un ballon lancé vers le haut est $h(t) = -5t^2 + 20t + 1$ (en mètres, $t$ en secondes). Sa vitesse est $v(t) = h'(t)$.
1. Calculer $v(t)$ et la vitesse au départ.
2. À quel instant le ballon atteint-il son point le plus haut ? À quelle hauteur ?

::: corrige
1. $v(t) = -10t + 20$. Au départ : $v(0) = 20$ m/s.
2. Au point le plus haut, la vitesse est nulle : $-10t + 20 = 0$, soit $t = 2$ s. Hauteur : $h(2) = -20 + 40 + 1 = 21$ m.
:::

#### Exercice Recette maximale
Un club vend $q$ places à un prix qui baisse quand il en vend plus : sa recette est $R(q) = q(100 - q)$ euros, pour $0 \leq q \leq 100$.
1. Calculer $R'(q)$.
2. Pour quelle valeur de $q$ a-t-on $R'(q) = 0$ ? Quelle est alors la recette ?

::: corrige
1. $R(q) = 100q - q^2$, donc $R'(q) = 100 - 2q$.
2. $R'(q) = 0$ pour $q = 50$. Recette : $R(50) = 50 \times 50 = 2\,500$ €. (Dans le chapitre suivant, on montrera que c’est le maximum.)
:::

#### Exercice Retrouver les coefficients
Soit $f(x) = ax^2 + bx$ où $a$ et $b$ sont des réels. On sait que $f(1) = 3$ et $f'(1) = 4$. Trouver $a$ et $b$.

::: corrige
$f(1) = a + b = 3$ et $f'(x) = 2ax + b$, donc $f'(1) = 2a + b = 4$.

En soustrayant : $a = 1$, puis $b = 2$. Donc $f(x) = x^2 + 2x$.
:::

#### Exercice Imposer une tangente
Soit $f(x) = x^3 + ax + b$. Trouver $a$ et $b$ pour que la tangente à la courbe en $0$ soit la droite $y = 2x - 1$.

::: corrige
La tangente en $0$ est $y = f'(0)x + f(0)$. Or $f(0) = b$ et $f'(x) = 3x^2 + a$, donc $f'(0) = a$.

On veut $a = 2$ et $b = -1$.
:::

#### Exercice Approximation affine
Pour $h$ proche de $0$, on a $f(a+h) \approx f(a) + f'(a)h$ : on remplace la courbe par sa tangente.
1. Avec $f(x) = \sqrt{x}$ et $a = 4$, donner une valeur approchée de $\sqrt{4{,}02}$.
2. Avec $f(x) = x^3$ et $a = 1$, donner une valeur approchée de $1{,}01^3$.
3. Comparer avec la calculatrice.

::: corrige
1. $f(4) = 2$, $f'(4) = \dfrac{1}{4}$ : $\sqrt{4{,}02} \approx 2 + \dfrac{1}{4} \times 0{,}02 = 2{,}005$.
2. $f(1) = 1$, $f'(1) = 3$ : $1{,}01^3 \approx 1 + 3 \times 0{,}01 = 1{,}03$.
3. Calculatrice : $\sqrt{4{,}02} \approx 2{,}004\,99$ et $1{,}01^3 = 1{,}030\,301$. Les approximations sont excellentes.
:::

#### Exercice Fonction définie par morceaux {Approfondissement}
Soit $f$ définie par $f(x) = x^2$ si $x \leq 1$ et $f(x) = 2x - 1$ si $x > 1$.
1. Calculer le taux de variation $\dfrac{f(1+h)-f(1)}{h}$ pour $h < 0$, puis pour $h > 0$.
2. La fonction $f$ est-elle dérivable en $1$ ?

::: corrige
1. $f(1) = 1$. Pour $h < 0$ : $\dfrac{(1+h)^2 - 1}{h} = 2 + h$. Pour $h > 0$ : $\dfrac{2(1+h) - 1 - 1}{h} = 2$.
2. Des deux côtés, le taux tend vers $2$ : $f$ est dérivable en $1$ et $f'(1) = 2$. La droite $y = 2x - 1$ prolonge exactement la parabole avec la même tangente.
:::

### Niveau 5 · Démonstrations

#### Exercice La dérivée de $x^3$
Soit $f(x) = x^3$ et $a$ un réel.
1. Développer $(a+h)^3$.
2. Montrer que $\dfrac{f(a+h)-f(a)}{h} = 3a^2 + 3ah + h^2$.
3. En déduire que $f'(a) = 3a^2$.

::: corrige
1. $(a+h)^3 = a^3 + 3a^2h + 3ah^2 + h^3$.
2. $f(a+h) - f(a) = 3a^2h + 3ah^2 + h^3$ ; en divisant par $h$ : $3a^2 + 3ah + h^2$.
3. Quand $h$ tend vers $0$, $3ah$ et $h^2$ tendent vers $0$ : $f'(a) = 3a^2$.
:::

#### Exercice La dérivée de $\frac{1}{x}$
Soit $f(x) = \dfrac{1}{x}$ et $a \neq 0$. Démontrer que $f'(a) = -\dfrac{1}{a^2}$.

::: corrige
Pour $h \neq 0$ assez petit pour que $a + h \neq 0$ :
$\dfrac{1}{a+h} - \dfrac{1}{a} = \dfrac{a - (a+h)}{a(a+h)} = \dfrac{-h}{a(a+h)}$, donc $\dfrac{f(a+h)-f(a)}{h} = \dfrac{-1}{a(a+h)}$.

Quand $h$ tend vers $0$, on obtient $-\dfrac{1}{a^2}$.
:::

#### Exercice La racine carrée n’est pas dérivable en 0 {Approfondissement}
Soit $f(x) = \sqrt{x}$.
1. Montrer que pour $h > 0$ : $\dfrac{f(h) - f(0)}{h} = \dfrac{1}{\sqrt{h}}$.
2. Que devient ce nombre quand $h$ se rapproche de $0$ ? Conclure, puis interpréter sur la courbe.

::: corrige
1. $\dfrac{\sqrt{h} - 0}{h} = \dfrac{\sqrt{h}}{h} = \dfrac{1}{\sqrt{h}}$.
2. Quand $h$ se rapproche de $0$, $\sqrt{h}$ se rapproche de $0$ et $\dfrac{1}{\sqrt{h}}$ devient aussi grand qu’on veut. Le taux ne tend pas vers un nombre réel : $\sqrt{\phantom{x}}$ n’est pas dérivable en $0$. Graphiquement, la tangente en l’origine est **verticale** (elle n’a pas de coefficient directeur).
:::

#### Exercice Formule du produit {Approfondissement}
On admet la formule $(uv)' = u'v + uv'$.
1. En prenant $u = v$, montrer que $(u^2)' = 2u'u$.
2. Retrouver ainsi la dérivée de $(3x+1)^2$ et vérifier en développant.

::: corrige
1. $(u \times u)' = u'u + uu' = 2u'u$.
2. $u = 3x+1$, $u' = 3$ : $((3x+1)^2)' = 2 \times 3 \times (3x+1) = 18x + 6$.
En développant : $(3x+1)^2 = 9x^2 + 6x + 1$, dont la dérivée est $18x + 6$. Les résultats sont égaux.
:::

### Niveau 6 · Comme au contrôle

#### Exercice Vrai ou faux {Contrôle}
Justifier chaque réponse.
1. Si $f'(a) = 0$, la tangente au point d’abscisse $a$ est horizontale.
2. La fonction racine carrée est dérivable en $0$.
3. La dérivée de $x^2 + 1$ est $2x + 1$.
4. Si deux fonctions ont la même dérivée, elles sont égales.
5. La fonction $x \mapsto |x - 3|$ est dérivable en $3$.

::: corrige
1. **Vrai** : la tangente a pour coefficient directeur $f'(a) = 0$.
2. **Faux** : le taux $\dfrac{1}{\sqrt{h}}$ ne tend pas vers un réel (voir exercice précédent).
3. **Faux** : la dérivée d’une constante est nulle, donc $(x^2 + 1)' = 2x$.
4. **Faux** : $x^2$ et $x^2 + 1$ ont la même dérivée $2x$ mais ne sont pas égales.
5. **Faux** : en posant $x = 3 + h$, le taux vaut $\dfrac{|h|}{h}$, qui vaut $1$ ou $-1$ selon le signe de $h$.
:::

#### Exercice QCM {Contrôle}
Une seule réponse est correcte.
1. La tangente à la courbe de $x \mapsto x^2$ au point d’abscisse $-1$ a pour équation :
**a.** $y = -2x + 1$  **b.** $y = -2x - 1$  **c.** $y = 2x + 3$  **d.** $y = -x$
2. La dérivée de $f(x) = (2x - 1)^3$ est :
**a.** $3(2x-1)^2$  **b.** $6(2x-1)^2$  **c.** $6x^2$  **d.** $2(2x-1)^3$
3. La dérivée de $f(x) = \dfrac{1}{x^2}$ sur $]0\,;+\infty[$ est :
**a.** $\dfrac{1}{2x}$  **b.** $-\dfrac{1}{2x}$  **c.** $-\dfrac{2}{x^3}$  **d.** $-\dfrac{1}{x^4}$

::: corrige
1. **b.** $f(-1) = 1$, $f'(-1) = -2$ : $y = -2(x+1) + 1 = -2x - 1$.
2. **b.** $a = 2$, $g(X) = X^3$ : $2 \times 3(2x-1)^2 = 6(2x-1)^2$.
3. **c.** Avec $v = x^2$ : $-\dfrac{2x}{x^4} = -\dfrac{2}{x^3}$.
:::

#### Exercice Sujet complet 1 {Contrôle}
Soit $f$ définie sur $]-2\,;+\infty[$ par $f(x) = \dfrac{x^2 - 1}{x + 2}$.
1. Montrer que $f'(x) = \dfrac{x^2 + 4x + 1}{(x+2)^2}$.
2. Déterminer l’équation de la tangente $T$ au point d’abscisse $0$.
3. Déterminer les abscisses des points où la tangente est horizontale.

::: corrige
1. $f'(x) = \dfrac{2x(x+2) - (x^2 - 1)}{(x+2)^2} = \dfrac{2x^2 + 4x - x^2 + 1}{(x+2)^2} = \dfrac{x^2 + 4x + 1}{(x+2)^2}$.
2. $f(0) = -\dfrac{1}{2}$ et $f'(0) = \dfrac{1}{4}$ : $T : y = \dfrac{x}{4} - \dfrac{1}{2}$.
3. On résout $x^2 + 4x + 1 = 0$ : $\Delta = 16 - 4 = 12$, $x = \dfrac{-4 \pm 2\sqrt{3}}{2} = -2 \pm \sqrt{3}$.
Seul $-2 + \sqrt{3} \approx -0{,}27$ est dans $]-2\,;+\infty[$. La tangente est horizontale au point d’abscisse $-2 + \sqrt{3}$.
:::

#### Exercice Sujet complet 2 {Contrôle}
Soit $f(x) = x^3 - 6x^2 + 9x + 1$ sur $\mathbb{R}$, et $\mathcal{C}$ sa courbe.
1. Calculer $f'(x)$ et le factoriser.
2. En quels points $\mathcal{C}$ admet-elle une tangente horizontale ?
3. Déterminer l’équation de la tangente en $0$.
4. Existe-t-il des points où la tangente est parallèle à la droite $y = 9x$ ?

::: corrige
1. $f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x-1)(x-3)$.
2. $f'(x) = 0$ pour $x = 1$ ou $x = 3$. $f(1) = 1 - 6 + 9 + 1 = 5$ et $f(3) = 27 - 54 + 27 + 1 = 1$. Points : $(1\,;5)$ et $(3\,;1)$.
3. $f(0) = 1$, $f'(0) = 9$ : $y = 9x + 1$.
4. On résout $f'(x) = 9$ : $3x^2 - 12x + 9 = 9$, soit $3x(x - 4) = 0$, donc $x = 0$ ou $x = 4$. Il y a deux points : $(0\,;1)$ et $(4\,;5)$ (car $f(4) = 64 - 96 + 36 + 1 = 5$).
:::

#### Exercice Sujet complet 3 {Contrôle}
Soit $g$ définie sur $]0\,;+\infty[$ par $g(x) = x - 4\sqrt{x}$.
1. Montrer que $g'(x) = \dfrac{\sqrt{x} - 2}{\sqrt{x}}$.
2. Résoudre $g'(x) = 0$. Que peut-on dire de la tangente en ce point ?
3. Donner l’équation de la tangente au point d’abscisse $1$.

::: corrige
1. $g'(x) = 1 - 4 \times \dfrac{1}{2\sqrt{x}} = 1 - \dfrac{2}{\sqrt{x}} = \dfrac{\sqrt{x} - 2}{\sqrt{x}}$.
2. $g'(x) = 0 \iff \sqrt{x} = 2 \iff x = 4$. En ce point, $g(4) = 4 - 8 = -4$ : la tangente est horizontale, d’équation $y = -4$.
3. $g(1) = 1 - 4 = -3$ et $g'(1) = \dfrac{1 - 2}{1} = -1$ : $y = -(x - 1) - 3 = -x - 2$.
:::

#### Exercice Programmer le nombre dérivé {Algorithmique}
On considère la fonction Python suivante :

```
def taux(f, a, h):
    return (f(a + h) - f(a)) / h
```

1. Avec `f = lambda x: x**2` et `a = 3`, calculer à la main `taux(f, 3, 0.1)`, `taux(f, 3, 0.01)` et `taux(f, 3, 0.001)`.
2. Vers quel nombre ces résultats semblent-ils se rapprocher ? Le démontrer.

::: corrige
1. On a montré que $\dfrac{f(3+h) - f(3)}{h} = 6 + h$. Donc `taux(f, 3, 0.1)` $= 6{,}1$, `taux(f, 3, 0.01)` $= 6{,}01$ et `taux(f, 3, 0.001)` $= 6{,}001$.
2. Les résultats se rapprochent de $6$. En effet, $6 + h$ tend vers $6$ quand $h$ tend vers $0$, donc $f'(3) = 6$.
:::
