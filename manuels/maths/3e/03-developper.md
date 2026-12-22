---
titre: Calcul littéral : développer
niveau: 3e
matiere: maths
numero: 3
objectifs: Donner l’opposé d’une expression | Développer avec la simple et la double distributivité | Utiliser l’identité remarquable (a + b)(a − b) | Démontrer avec le calcul littéral
---

## Le cours

### 1. Opposé d’une expression

::: prop
L’**opposé** d’une somme est la somme des opposés de chaque terme :
$$-(a + b) = -a - b \qquad -(a - b) = -a + b$$
:::

::: exemple
- $-(3x - 7) = -3x + 7$
- $5x - (2x^2 - x + 4) = 5x - 2x^2 + x - 4 = -2x^2 + 6x - 4$
:::

### 2. La simple distributivité

::: rappel
$$k(a + b) = ka + kb \qquad k(a - b) = ka - kb$$
**Développer**, c’est transformer un produit en somme ou en différence. **Réduire**, c’est regrouper les termes de même nature.
:::

::: exemple
$A = 3(2x + 1) - (6 - x)$
$A = 6x + 3 - 6 + x$
$A = 7x - 3$
:::

### 3. La double distributivité

::: prop
Pour tous nombres $a$, $b$, $c$ et $d$ :
$$(a + b)(c + d) = ac + ad + bc + bd$$
:::

<figure class="fig"><svg viewBox="0 0 330 170" width="330" height="170" font-family="Inter"><rect x="50.0" y="24.0" width="160.0" height="66.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.7"/><rect x="210.0" y="24.0" width="90.0" height="66.0" fill="#FFF3D0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="50.0" y="90.0" width="160.0" height="46.0" fill="#DCE5FF" stroke="#0A0F1F" stroke-width="1.7"/><rect x="210.0" y="90.0" width="90.0" height="46.0" fill="#E3F8F0" stroke="#0A0F1F" stroke-width="1.7"/><text x="130.0" y="61.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">ac</text><text x="255.0" y="61.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">ad</text><text x="130.0" y="117.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">bc</text><text x="255.0" y="117.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">bd</text><text x="36.0" y="61.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">a</text><text x="36.0" y="117.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">b</text><text x="130.0" y="16.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">c</text><text x="255.0" y="16.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">d</text></svg></figure>


L’aire du grand rectangle est la somme des aires des quatre petits rectangles.

::: methode Développer un produit de deux parenthèses
1. On multiplie **chaque** terme de la première parenthèse par **chaque** terme de la seconde, avec son signe.
2. On réduit l’expression obtenue.
:::

::: exemple
$B = (2x - 3)(5x + 7)$
$B = 2x \times 5x + 2x \times 7 - 3 \times 5x - 3 \times 7$
$B = 10x^2 + 14x - 15x - 21$
$B = 10x^2 - x - 21$
:::

::: attention Le carré d’une somme
$(x + 5)^2$ signifie $(x + 5)(x + 5)$.
$(x + 5)^2 = x^2 + 5x + 5x + 25 = x^2 + 10x + 25$. Ce n’est pas $x^2 + 25$.
:::

### 4. Une identité remarquable

::: prop
Pour tous nombres $a$ et $b$ :
$$(a + b)(a - b) = a^2 - b^2$$
:::

::: exemple Démonstration
$(a + b)(a - b) = a^2 - ab + ba - b^2 = a^2 - b^2$, car $ab = ba$.
:::

::: exemple
- $(x + 6)(x - 6) = x^2 - 6^2 = x^2 - 36$
- $(2x - 5)(2x + 5) = (2x)^2 - 5^2 = 4x^2 - 25$
- $103 \times 97 = (100 + 3)(100 - 3) = 100^2 - 3^2 = 10\,000 - 9 = 9\,991$
:::

::: attention
$(2x)^2 = 2x \times 2x = 4x^2$. Il ne faut pas oublier le carré du $2$.
:::

### 5. Démontrer avec une lettre

::: methode
- Pour prouver qu’un résultat est **toujours vrai**, on note $x$ ou $n$ le nombre choisi et on calcule avec cette lettre.
- Pour prouver qu’un résultat est **faux**, un seul contre-exemple suffit.
:::

::: rappel Écrire des nombres entiers
$n$ est un nombre entier.
- Un nombre **pair** s’écrit $2n$, un nombre **impair** s’écrit $2n + 1$.
- Deux entiers **consécutifs** s’écrivent $n$ et $n + 1$.
:::

::: exemple
Démontrer que le produit de deux nombres impairs consécutifs, augmenté de $1$, est un multiple de $4$.
On note $2n - 1$ et $2n + 1$ ces deux nombres.
$(2n - 1)(2n + 1) + 1 = (2n)^2 - 1 + 1 = 4n^2$
$n^2$ est un entier, donc le résultat est un multiple de $4$.
:::

## Exercices

### Niveau 1 · Opposé et simple distributivité

#### Exercice {Échauffement}
Écrire sans parenthèses et réduire si possible.
1. $-(4x + 9)$
2. $-(-2x + 5)$
3. $8 - (3 - x)$
4. $7x - (x^2 - 2x + 6)$

::: corrige
1. $-4x - 9$
2. $2x - 5$
3. $8 - 3 + x = 5 + x$
4. $7x - x^2 + 2x - 6 = -x^2 + 9x - 6$
:::

#### Exercice Développer et réduire
Développer et réduire.
1. $A = -4x(6 - 3x)$
2. $B = 5(2x - 3) + 2(x + 8)$
3. $C = 3(4x + 1) - 2(5x - 7)$
4. $D = x(2x + 3) - (x^2 - 5)$

::: corrige
1. $A = -24x + 12x^2$
2. $B = 10x - 15 + 2x + 16 = 12x + 1$
3. $C = 12x + 3 - 10x + 14 = 2x + 17$
4. $D = 2x^2 + 3x - x^2 + 5 = x^2 + 3x + 5$
:::

#### Exercice Calculer une valeur
On donne $E = 3x^2 - 5x + 2$. Calculer $E$ pour :
1. $x = 2$
2. $x = 0$
3. $x = -1$
4. $x = \dfrac{2}{3}$

::: corrige
1. $3 \times 2^2 - 5 \times 2 + 2 = 12 - 10 + 2 = 4$
2. $3 \times 0^2 - 5 \times 0 + 2 = 2$
3. $3 \times (-1)^2 - 5 \times (-1) + 2 = 3 + 5 + 2 = 10$
4. $3 \times \dfrac{4}{9} - 5 \times \dfrac{2}{3} + 2 = \dfrac{4}{3} - \dfrac{10}{3} + \dfrac{6}{3} = 0$
:::

### Niveau 2 · Double distributivité

#### Exercice Premiers produits {Échauffement}
Développer et réduire.
1. $(x + 3)(x + 5)$
2. $(x - 4)(x + 7)$
3. $(2x + 1)(x + 6)$
4. $(3x - 2)(4x - 5)$

::: corrige
1. $x^2 + 5x + 3x + 15 = x^2 + 8x + 15$
2. $x^2 + 7x - 4x - 28 = x^2 + 3x - 28$
3. $2x^2 + 12x + x + 6 = 2x^2 + 13x + 6$
4. $12x^2 - 15x - 8x + 10 = 12x^2 - 23x + 10$
:::

#### Exercice Trouver l’erreur
Chaque calcul contient une erreur. L’expliquer, puis corriger.
1. $(x + 4)(x - 3) = x^2 - 12$
2. $(x + 7)^2 = x^2 + 49$
3. $(5x - 2)(5x + 2) = 5x^2 - 4$

::: corrige
1. Il manque les deux produits « croisés » $-3x$ et $4x$. $(x + 4)(x - 3) = x^2 - 3x + 4x - 12 = x^2 + x - 12$.
2. $(x + 7)^2$ est le produit $(x + 7)(x + 7)$. $(x + 7)^2 = x^2 + 7x + 7x + 49 = x^2 + 14x + 49$.
3. $(5x)^2 = 25x^2$, et non $5x^2$. $(5x - 2)(5x + 2) = 25x^2 - 4$.
:::

#### Exercice Avec un signe devant
Développer et réduire.
1. $F = (x + 2)(3x - 1) + 4x$
2. $G = 5x^2 - (x + 3)(x + 4)$
3. $H = (2x - 1)^2 - 3(x - 2)$

::: corrige
1. $F = 3x^2 - x + 6x - 2 + 4x = 3x^2 + 9x - 2$
2. $G = 5x^2 - (x^2 + 4x + 3x + 12) = 5x^2 - x^2 - 7x - 12 = 4x^2 - 7x - 12$
3. $H = 4x^2 - 2x - 2x + 1 - 3x + 6 = 4x^2 - 7x + 7$
:::

#### Exercice Identité remarquable
Développer avec $(a + b)(a - b) = a^2 - b^2$.
1. $(x + 9)(x - 9)$
2. $(3x - 4)(3x + 4)$
3. $(10 + 7x)(10 - 7x)$
4. $\left(x - \dfrac{1}{2}\right)\left(x + \dfrac{1}{2}\right)$

::: corrige
1. $x^2 - 81$
2. $9x^2 - 16$
3. $100 - 49x^2$
4. $x^2 - \dfrac{1}{4}$
:::

### Niveau 3 · Utiliser le calcul littéral

#### Exercice Calcul mental {Échauffement}
Calculer sans poser l’opération, en utilisant $(a + b)(a - b)$.
1. $101 \times 99$
2. $52 \times 48$
3. $1\,003 \times 997$
4. $20{,}5 \times 19{,}5$

::: corrige
1. $(100 + 1)(100 - 1) = 10\,000 - 1 = 9\,999$
2. $(50 + 2)(50 - 2) = 2\,500 - 4 = 2\,496$
3. $(1\,000 + 3)(1\,000 - 3) = 1\,000\,000 - 9 = 999\,991$
4. $(20 + 0{,}5)(20 - 0{,}5) = 400 - 0{,}25 = 399{,}75$
:::

#### Exercice Aire d’un rectangle
Un rectangle a pour longueur $2x + 5$ et pour largeur $x + 1$, en centimètres ($x$ est positif).
1. Exprimer son périmètre en fonction de $x$, sous forme réduite.
2. Exprimer son aire en fonction de $x$, sous forme développée et réduite.
3. Calculer le périmètre et l’aire pour $x = 3$.

::: corrige
1. $2 \times (2x + 5 + x + 1) = 2(3x + 6) = 6x + 12$
2. $(2x + 5)(x + 1) = 2x^2 + 2x + 5x + 5 = 2x^2 + 7x + 5$
3. Le périmètre est $6 \times 3 + 12 = 30$ cm. L’aire est $2 \times 3^2 + 7 \times 3 + 5 = 18 + 21 + 5 = 44$ cm².
:::

#### Exercice L’allée autour du jardin
Un jardin carré de côté $x$ mètres est entouré d’une allée de $2$ m de large.

<figure class="fig"><svg viewBox="0 0 230 190" width="230" height="190" font-family="Inter"><rect x="20.0" y="10.0" width="160.0" height="160.0" fill="#FFF3D0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="46.0" y="36.0" width="108.0" height="108.0" fill="#E3F8F0" stroke="#0A0F1F" stroke-width="1.7"/><text x="100.0" y="94.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">jardin</text><text x="100.0" y="138.0" fill="#2F5BFF" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">x</text><text x="100.0" y="28.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">allée</text><line x1="154.0" y1="100.0" x2="180.0" y2="100.0" stroke="#FF5A4E" stroke-width="1.8"/><text x="186.0" y="105.0" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="600">2 m</text></svg></figure>


1. Quelle est la longueur du côté du grand carré, en fonction de $x$ ?
2. Exprimer l’aire de l’allée en fonction de $x$. Développer et réduire.
3. Calculer cette aire pour un jardin de $10$ m de côté.

::: corrige
1. $x + 2 + 2 = x + 4$
2. $(x + 4)^2 - x^2 = x^2 + 4x + 4x + 16 - x^2 = 8x + 16$
3. $8 \times 10 + 16 = 96$ : l’aire est $96$ m².
:::

#### Exercice Démontrer
$n$ est un nombre entier.
1. Développer et réduire $(n + 1)^2 - n^2$.
2. En déduire que la différence des carrés de deux entiers consécutifs est toujours un nombre impair.
3. Calculer de tête $2\,027^2 - 2\,026^2$.

::: corrige
1. $(n + 1)(n + 1) - n^2 = n^2 + n + n + 1 - n^2 = 2n + 1$
2. $n$ est un entier, donc $2n$ est pair et $2n + 1$ est impair.
3. Avec $n = 2\,026$ : $2 \times 2\,026 + 1 = 4\,053$.
:::

### Niveau 4 · Comme au brevet

#### Exercice Automatismes {Brevet}
Répondre sans calculatrice.
1. Réduire $3a - 1 - 4(2a + 3)$.
2. Développer $(4x - 3)(4x + 3)$.
3. Calculer $x^2 - 3x$ pour $x = -2$.
4. Développer et réduire $(x + 5)(x - 1)$.
5. Calculer $\left(5 + 2\sqrt{3}\right)\left(5 - 2\sqrt{3}\right)$.

::: corrige
1. $3a - 1 - 8a - 12 = -5a - 13$
2. $16x^2 - 9$
3. $(-2)^2 - 3 \times (-2) = 4 + 6 = 10$
4. $x^2 - x + 5x - 5 = x^2 + 4x - 5$
5. $5^2 - \left(2\sqrt{3}\right)^2 = 25 - 4 \times 3 = 13$
:::

#### Exercice Deux programmes de calcul {Brevet}
**Programme A**
- Choisir un nombre.
- Ajouter $3$.
- Calculer le carré du résultat.
- Soustraire $9$.

**Programme B**
- Choisir un nombre.
- Ajouter $6$.
- Multiplier par le nombre choisi au départ.

1. Montrer que, si on choisit $4$, les deux programmes donnent $40$.
2. Quel résultat obtient-on avec chaque programme si on choisit $-5$ ?
3. Démontrer que les deux programmes donnent toujours le même résultat.

::: corrige
1. Programme A : $4 + 3 = 7$ ; $7^2 = 49$ ; $49 - 9 = 40$.
   Programme B : $4 + 6 = 10$ ; $10 \times 4 = 40$.
2. Programme A : $-5 + 3 = -2$ ; $(-2)^2 = 4$ ; $4 - 9 = -5$.
   Programme B : $-5 + 6 = 1$ ; $1 \times (-5) = -5$.
3. On note $x$ le nombre choisi.
   Programme A : $(x + 3)^2 - 9 = x^2 + 3x + 3x + 9 - 9 = x^2 + 6x$.
   Programme B : $(x + 6) \times x = x^2 + 6x$.
   Les deux expressions sont égales pour tout nombre $x$ : les programmes donnent toujours le même résultat.
:::

#### Exercice L’affirmation de Yanis {Brevet}
Yanis affirme : « Si je choisis trois entiers consécutifs, le carré de celui du milieu est toujours égal au produit des deux autres, plus $1$. »
1. Vérifier avec $7$, $8$ et $9$.
2. Vérifier avec $-3$, $-2$ et $-1$.
3. L’affirmation est-elle toujours vraie ? Justifier.

::: corrige
1. $8^2 = 64$ et $7 \times 9 + 1 = 64$ : c’est vérifié.
2. $(-2)^2 = 4$ et $(-3) \times (-1) + 1 = 3 + 1 = 4$ : c’est vérifié.
3. On note $n$ le nombre du milieu. Les deux autres sont $n - 1$ et $n + 1$.
   $(n - 1)(n + 1) + 1 = n^2 - 1 + 1 = n^2$ : l’affirmation est toujours vraie.
:::

#### Exercice Tableur {Brevet}
On a calculé $x^2 - 4x + 3$ et $(x - 1)(x - 3)$ pour plusieurs valeurs de $x$ avec un tableur.

| | A | B | C | D | E | F |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **1** | $x$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
| **2** | $x^2 - 4x + 3$ | $8$ | $3$ | $0$ | $-1$ | $0$ |
| **3** | $(x - 1)(x - 3)$ | $8$ | $3$ | $0$ | $-1$ | $0$ |

1. Vérifier par un calcul la valeur de la cellule B2.
2. Quelle formule a-t-on écrite dans la cellule B2, puis étirée vers la droite ?
3. Les valeurs des lignes 2 et 3 sont égales. Est-ce une preuve que les deux expressions sont toujours égales ? Sinon, le démontrer.

::: corrige
1. $(-1)^2 - 4 \times (-1) + 3 = 1 + 4 + 3 = 8$
2. « = B1\*B1 − 4\*B1 + 3 »
3. Non : on n’a testé que cinq valeurs.
   $(x - 1)(x - 3) = x^2 - 3x - x + 3 = x^2 - 4x + 3$ : les deux expressions sont égales pour tout nombre $x$.
:::

#### Exercice Défi
1. Développer et réduire $(10n + 5)^2$.
2. Montrer que $(10n + 5)^2 = 100 \times n(n + 1) + 25$.
3. En déduire une méthode pour calculer de tête $35^2$ et $85^2$.

::: corrige
1. $(10n + 5)(10n + 5) = 100n^2 + 50n + 50n + 25 = 100n^2 + 100n + 25$
2. $100 \times n(n + 1) + 25 = 100(n^2 + n) + 25 = 100n^2 + 100n + 25$. C’est la même expression.
3. On multiplie le nombre de dizaines par l’entier suivant, puis on écrit $25$ derrière.
   $35^2$ : $3 \times 4 = 12$, donc $35^2 = 1\,225$.
   $85^2$ : $8 \times 9 = 72$, donc $85^2 = 7\,225$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Avec une soustraction
Développer et réduire.
1. $-4(6x + 5) - (5x + 7)$
2. $-3(8x + 8) - (3x + 8)$
3. $8(-x - 9) - (x + 3)$
4. $5(-6x - 5) - (4x - 2)$
5. $-8(6x + 5) - (8x - 8)$
6. $2(8x - 6) - (6x - 9)$
7. $-5(-6x - 6) - (x + 6)$
8. $-4(3x + 4) - (8x - 5)$

::: corrige
1. $-24x - 20 - 5x - 7 = -29x - 27$
2. $-24x - 24 - 3x - 8 = -27x - 32$
3. $-8x - 72 - x - 3 = -9x - 75$
4. $-30x - 25 - 4x + 2 = -34x - 23$
5. $-48x - 40 - 8x + 8 = -56x - 32$
6. $16x - 12 - 6x + 9 = 10x - 3$
7. $30x + 30 - x - 6 = 29x + 24$
8. $-12x - 16 - 8x + 5 = -20x - 11$
:::

#### Exercice Double distributivité 1
Développer et réduire.
1. $(-2x - 2)(x + 6)$
2. $(x + 3)(7x - 7)$
3. $(x + 2)(5x - 4)$
4. $(6x + 5)(6x - 8)$
5. $(-x - 1)(3x + 5)$
6. $(x + 8)(6x - 8)$
7. $(5x + 2)(3x - 4)$
8. $(3x + 8)(2x - 1)$

::: corrige
1. $-2x^2 - 12x - 2x - 12 = -2x^2 - 14x - 12$
2. $7x^2 - 7x + 21x - 21 = 7x^2 + 14x - 21$
3. $5x^2 - 4x + 10x - 8 = 5x^2 + 6x - 8$
4. $36x^2 - 48x + 30x - 40 = 36x^2 - 18x - 40$
5. $-3x^2 - 5x - 3x - 5 = -3x^2 - 8x - 5$
6. $6x^2 - 8x + 48x - 64 = 6x^2 + 40x - 64$
7. $15x^2 - 20x + 6x - 8 = 15x^2 - 14x - 8$
8. $6x^2 - 3x + 16x - 8 = 6x^2 + 13x - 8$
:::

#### Exercice Double distributivité 2
Développer et réduire.
1. $(6x - 4)(4x - 8)$
2. $(x + 5)(3x + 8)$
3. $(4x + 4)(6x - 4)$
4. $(3x + 4)(5x - 9)$
5. $(5x + 9)(5x + 8)$
6. $(-6x + 8)(4x - 7)$
7. $(4x + 3)(x + 5)$
8. $(x - 3)(5x - 2)$

::: corrige
1. $24x^2 - 48x - 16x + 32 = 24x^2 - 64x + 32$
2. $3x^2 + 8x + 15x + 40 = 3x^2 + 23x + 40$
3. $24x^2 - 16x + 24x - 16 = 24x^2 + 8x - 16$
4. $15x^2 - 27x + 20x - 36 = 15x^2 - 7x - 36$
5. $25x^2 + 40x + 45x + 72 = 25x^2 + 85x + 72$
6. $-24x^2 + 42x + 32x - 56 = -24x^2 + 74x - 56$
7. $4x^2 + 20x + 3x + 15 = 4x^2 + 23x + 15$
8. $5x^2 - 2x - 15x + 6 = 5x^2 - 17x + 6$
:::

#### Exercice Double distributivité 3
Développer et réduire.
1. $(-x + 6)(2x - 4)$
2. $(4x + 3)(2x + 2)$
3. $(-6x - 3)(4x - 8)$
4. $(-2x - 3)(6x - 6)$
5. $(4x - 6)(7x - 5)$
6. $(4x - 8)(7x - 6)$
7. $(5x - 5)(5x + 1)$
8. $(6x + 7)(4x - 7)$

::: corrige
1. $-2x^2 + 4x + 12x - 24 = -2x^2 + 16x - 24$
2. $8x^2 + 8x + 6x + 6 = 8x^2 + 14x + 6$
3. $-24x^2 + 48x - 12x + 24 = -24x^2 + 36x + 24$
4. $-12x^2 + 12x - 18x + 18 = -12x^2 - 6x + 18$
5. $28x^2 - 20x - 42x + 30 = 28x^2 - 62x + 30$
6. $28x^2 - 24x - 56x + 48 = 28x^2 - 80x + 48$
7. $25x^2 + 5x - 25x - 5 = 25x^2 - 20x - 5$
8. $24x^2 - 42x + 28x - 49 = 24x^2 - 14x - 49$
:::

#### Exercice Différences de deux carrés
Développer.
1. $(5x + 2)(5x - 2)$
2. $(5x + 7)(5x - 7)$
3. $(5x + 8)(5x - 8)$
4. $(8x + 7)(8x - 7)$
5. $(11x + 12)(11x - 12)$
6. $(x - 4)(x + 4)$
7. $(8x - 3)(8x + 3)$
8. $(9x - 4)(9x + 4)$

::: corrige
1. $(5x)^2 - 2^2 = 25x^2 - 4$
2. $(5x)^2 - 7^2 = 25x^2 - 49$
3. $(5x)^2 - 8^2 = 25x^2 - 64$
4. $(8x)^2 - 7^2 = 64x^2 - 49$
5. $(11x)^2 - 12^2 = 121x^2 - 144$
6. $x^2 - 4^2 = x^2 - 16$
7. $(8x)^2 - 3^2 = 64x^2 - 9$
8. $(9x)^2 - 4^2 = 81x^2 - 16$
:::

