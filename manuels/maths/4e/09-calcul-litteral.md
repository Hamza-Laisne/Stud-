---
titre: Calcul littéral
niveau: 4e
matiere: maths
numero: 9
objectifs: Reconnaître une somme ou un produit | Réduire une expression | Développer et factoriser avec la distributivité simple | Démontrer une propriété avec des lettres
---

## Le cours

### 1. Vocabulaire et conventions

::: rappel
- On supprime le signe $\times$ devant une lettre ou une parenthèse : $5 \times x = 5x$ et $3 \times (x + 2) = 3(x + 2)$.
- $1 \times x = x$, $-1 \times x = -x$ et $x \times x = x^2$.
:::

::: def Somme ou produit ?
La nature d’une expression est donnée par la **dernière opération** effectuée.
:::

::: exemple
- $3x + 12$ est une **somme** : la dernière opération est l’addition.
- $3(x + 4)$ est un **produit** : la dernière opération est la multiplication.
:::

### 2. Réduire une expression

::: def
**Réduire** une expression, c’est l’écrire avec le moins de termes possible, en regroupant les termes de même nature : les termes en $x^2$, les termes en $x$ et les nombres.
:::

::: exemple
$A = 5x^2 - 3x + 7 + 2x^2 - 6x - 10$
$A = 5x^2 + 2x^2 - 3x - 6x + 7 - 10$
$A = 7x^2 - 9x - 3$
:::

::: attention
- $5x + 3$ ne se réduit pas : ce n’est pas $8x$.
- $x + x = 2x$, mais $x \times x = x^2$.
:::

### 3. Supprimer des parenthèses

::: prop
- Des parenthèses précédées du signe $+$ se suppriment **sans rien changer** : $a + (b - c) = a + b - c$.
- Des parenthèses précédées du signe $-$ se suppriment en **changeant tous les signes** à l’intérieur : $a - (b - c) = a - b + c$.
:::

::: exemple
$B = 8x - (3x - 5) = 8x - 3x + 5 = 5x + 5$
:::

### 4. Développer

::: prop Distributivité simple
Pour tous nombres relatifs $k$, $a$ et $b$ :
$$k(a + b) = ka + kb \qquad \text{et} \qquad k(a - b) = ka - kb$$
**Développer**, c’est transformer un produit en somme ou en différence.
:::

<figure class="fig"><svg viewBox="0 0 330 118" width="330" height="118" font-family="Inter"><rect x="40.0" y="14.0" width="170.0" height="66.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.7"/><rect x="210.0" y="14.0" width="90.0" height="66.0" fill="#FFF3D0" stroke="#0A0F1F" stroke-width="1.7"/><text x="26.0" y="52.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">k</text><text x="125.0" y="100.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">a</text><text x="255.0" y="100.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">b</text><text x="125.0" y="52.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">ka</text><text x="255.0" y="52.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">kb</text></svg></figure>


::: exemple
- $3(4x - 2) = 3 \times 4x - 3 \times 2 = 12x - 6$
- $-5(2x - 7) = -5 \times 2x - (-5) \times 7 = -10x + 35$
- $3x(4 + 8x) = 3x \times 4 + 3x \times 8x = 12x + 24x^2$
:::

::: exemple Développer et réduire
$C = 17x + 4x(5 - x)$
$C = 17x + 20x - 4x^2$
$C = 37x - 4x^2$
:::

### 5. Factoriser

::: prop
**Factoriser**, c’est transformer une somme ou une différence en produit :
$$ka + kb = k(a + b) \qquad \text{et} \qquad ka - kb = k(a - b)$$
:::

::: methode
1. On cherche le **facteur commun** à tous les termes, le plus grand possible.
2. On écrit chaque terme avec ce facteur.
3. On met le facteur commun devant la parenthèse.
:::

::: exemple
- $12x - 30 = 6 \times 2x - 6 \times 5 = 6(2x - 5)$
- $15x^2 + 18x = 3x \times 5x + 3x \times 6 = 3x(5x + 6)$
- $27x + 3 = 3 \times 9x + 3 \times 1 = 3(9x + 1)$
:::

::: astuce Vérifier
Pour vérifier une factorisation, on développe le résultat : on doit retrouver l’expression de départ. On peut aussi tester avec une valeur de $x$.
:::

### 6. Démontrer avec une lettre

::: methode
Pour démontrer qu’une propriété est vraie pour **tous** les nombres, on appelle $x$ (ou $n$) un nombre quelconque et on calcule avec cette lettre. Des exemples ne suffisent pas. En revanche, **un seul contre-exemple** suffit pour montrer qu’une propriété est fausse.
:::

::: exemple
Démontrer que la somme de trois nombres entiers consécutifs est un multiple de $3$.
On note $n$ le premier nombre. Les suivants sont $n + 1$ et $n + 2$.
$n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$
$n + 1$ est un entier, donc la somme est un multiple de $3$.
:::

## Exercices

### Niveau 1 · Réduire

#### Exercice {Échauffement}
Chaque expression est-elle une somme, une différence ou un produit ?
1. $7x + 2$
2. $5(x - 3)$
3. $x^2 - 9$
4. $x(x + 1)$
5. $4x \times 3$
6. $2(x + 1) + 5$

::: corrige
1. **Somme**
2. **Produit**
3. **Différence**
4. **Produit**
5. **Produit**
6. **Somme** : la dernière opération est l’addition de $5$.
:::

#### Exercice Réduire si possible
Réduire chaque expression quand c’est possible.
1. $8x - 3x$
2. $4x + 7$
3. $x + x + x$
4. $6x \times 2$
5. $3x \times 5x$
6. $2x^2 + x$
7. $-x + 9x$
8. $-4x \times (-2x)$

::: corrige
1. $5x$
2. On ne peut pas réduire.
3. $3x$
4. $12x$
5. $15x^2$
6. On ne peut pas réduire.
7. $8x$
8. $8x^2$
:::

#### Exercice Plusieurs termes
Réduire chaque expression.
1. $A = 9x + 4 - 5x + 3$
2. $B = 2x^2 - 7x + 6x^2 + x$
3. $C = 3 - 4x - 8 + 10x$
4. $D = x^2 + 5 - 3x^2 + 2x - 12$

::: corrige
1. $A = 4x + 7$
2. $B = 8x^2 - 6x$
3. $C = 6x - 5$
4. $D = -2x^2 + 2x - 7$
:::

#### Exercice Supprimer les parenthèses
Supprimer les parenthèses, puis réduire.
1. $5x + (2x - 9)$
2. $5x - (2x - 9)$
3. $12 - (3x + 4)$
4. $(4x - 1) - (6x - 7)$

::: corrige
1. $5x + 2x - 9 = 7x - 9$
2. $5x - 2x + 9 = 3x + 9$
3. $12 - 3x - 4 = 8 - 3x$
4. $4x - 1 - 6x + 7 = -2x + 6$
:::

### Niveau 2 · Développer

#### Exercice {Échauffement}
Développer.
1. $4(x + 6)$
2. $7(2x - 3)$
3. $x(x + 5)$
4. $-2(x + 8)$
5. $-3(5 - x)$
6. $2x(3x - 4)$

::: corrige
1. $4x + 24$
2. $14x - 21$
3. $x^2 + 5x$
4. $-2x - 16$
5. $-15 + 3x$
6. $6x^2 - 8x$
:::

#### Exercice Développer et réduire
Développer, puis réduire chaque expression.
1. $A = 3(x + 4) + 5x$
2. $B = 6(3 - 1{,}5x) - 9x$
3. $C = 2(4x - 1) + 3(x + 5)$
4. $D = x(x - 7) + 2x$
5. $E = 10 - 4(2x - 3)$

::: corrige
1. $A = 3x + 12 + 5x = 8x + 12$
2. $B = 18 - 9x - 9x = 18 - 18x$
3. $C = 8x - 2 + 3x + 15 = 11x + 13$
4. $D = x^2 - 7x + 2x = x^2 - 5x$
5. $E = 10 - 8x + 12 = 22 - 8x$
:::

#### Exercice Trouver l’erreur
Corriger ces développements faux et expliquer l’erreur.
1. $5(x + 3) = 5x + 3$
2. $-2(x - 4) = -2x - 8$
3. $x(x + 6) = 2x + 6x$

::: corrige
1. $5$ doit multiplier **les deux** termes : $5(x + 3) = 5x + 15$.
2. $-2 \times (-4) = 8$ : $-2(x - 4) = -2x + 8$.
3. $x \times x = x^2$ : $x(x + 6) = x^2 + 6x$.
:::

### Niveau 3 · Factoriser et démontrer

#### Exercice {Échauffement}
Recopier et compléter.
1. $7x + 21 = 7(x + \ldots)$
2. $10x - 15 = 5(\ldots - 3)$
3. $x^2 + 9x = x(\ldots + \ldots)$
4. $8x + 4 = 4(2x + \ldots)$

::: corrige
1. $7x + 21 = 7(x + 3)$
2. $10x - 15 = 5(2x - 3)$
3. $x^2 + 9x = x(x + 9)$
4. $8x + 4 = 4(2x + 1)$
:::

#### Exercice Factoriser
Factoriser chaque expression.
1. $6x + 18$
2. $20 - 12x$
3. $x^2 - 5x$
4. $14x^2 + 21x$
5. $9x - 9$
6. $16x^2 - 8x$

::: corrige
1. $6(x + 3)$
2. $4(5 - 3x)$
3. $x(x - 5)$
4. $7x(2x + 3)$
5. $9(x - 1)$
6. $8x(2x - 1)$
:::

#### Exercice Calculer astucieusement
Utiliser la distributivité pour calculer sans poser l’opération.
1. $17 \times 101$
2. $45 \times 98$
3. $23 \times 7 + 23 \times 3$
4. $6{,}4 \times 15 - 6{,}4 \times 5$

::: corrige
1. $17 \times (100 + 1) = 1\,700 + 17 = 1\,717$
2. $45 \times (100 - 2) = 4\,500 - 90 = 4\,410$
3. $23 \times (7 + 3) = 23 \times 10 = 230$
4. $6{,}4 \times (15 - 5) = 6{,}4 \times 10 = 64$
:::

#### Exercice Vrai ou faux
Démontrer les affirmations vraies et donner un contre-exemple pour les fausses.
1. La somme de deux nombres pairs est un nombre pair.
2. Pour tout nombre $x$, $(x + 3)^2 = x^2 + 9$.
3. La somme de deux entiers consécutifs est un nombre impair.

::: corrige
1. **Vrai.** Deux nombres pairs s’écrivent $2n$ et $2p$, où $n$ et $p$ sont des entiers. $2n + 2p = 2(n + p)$ : c’est un multiple de $2$.
2. **Faux.** Pour $x = 1$ : $(1 + 3)^2 = 16$ et $1^2 + 9 = 10$.
3. **Vrai.** $n + (n + 1) = 2n + 1$. $2n$ est pair, donc $2n + 1$ est impair.
:::

### Niveau 4 · Comme au contrôle

#### Exercice Deux programmes {Contrôle}
**Programme A** : choisir un nombre ; le tripler ; ajouter $15$.
**Programme B** : choisir un nombre ; lui ajouter $5$ ; multiplier le résultat par $3$.
1. Appliquer les deux programmes au nombre $4$, puis au nombre $-2$.
2. Quelle conjecture peut-on faire ?
3. Démontrer cette conjecture.

::: corrige
1. Avec $4$ : A donne $3 \times 4 + 15 = 27$ et B donne $(4 + 5) \times 3 = 27$. Avec $-2$ : A donne $-6 + 15 = 9$ et B donne $3 \times 3 = 9$.
2. Il semble que les deux programmes donnent toujours le même résultat.
3. On note $x$ le nombre choisi. A donne $3x + 15$. B donne $3(x + 5) = 3x + 15$. Les deux programmes donnent donc toujours le même résultat.
:::

#### Exercice Le jardin {Contrôle}
Un jardin rectangulaire mesure $x + 6$ mètres de long et $x$ mètres de large. Une terrasse carrée de $4$ m de côté est construite dans un coin.

<figure class="fig"><svg viewBox="0 0 300 170" width="300" height="170" font-family="Inter"><rect x="50.0" y="20.0" width="200.0" height="110.0" fill="#DFF5EA" stroke="#0A0F1F" stroke-width="1.7"/><rect x="210.0" y="90.0" width="40.0" height="40.0" fill="#FFF3D0" stroke="#0A0F1F" stroke-width="1.7"/><text x="150.0" y="152.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600" font-style="italic">x + 6</text><text x="32.0" y="80.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600" font-style="italic">x</text><text x="230.0" y="115.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">4 m</text></svg></figure>


1. Exprimer l’aire totale du rectangle en fonction de $x$, puis développer.
2. En déduire l’aire du jardin restant, sans la terrasse.
3. Calculer cette aire pour $x = 10$.

::: corrige
1. L’aire du rectangle est $x(x + 6) = x^2 + 6x$.
2. L’aire de la terrasse est $4^2 = 16$ m². Il reste $x^2 + 6x - 16$.
3. $10^2 + 6 \times 10 - 16 = 100 + 60 - 16 = 144$. L’aire restante est $144$ m².
:::

#### Exercice Le tour de magie {Contrôle}
« Choisis un nombre. Multiplie-le par $4$. Ajoute $12$. Divise le résultat par $2$. Soustrais le double du nombre choisi au départ. »
1. Effectuer ce programme avec deux nombres au choix.
2. Démontrer que le résultat est toujours le même.

::: corrige
1. Avec $5$ : $20$ ; $32$ ; $16$ ; $16 - 10 = 6$. Avec $1$ : $4$ ; $16$ ; $8$ ; $8 - 2 = 6$.
2. On note $x$ le nombre choisi. $\dfrac{4x + 12}{2} - 2x = 2x + 6 - 2x = 6$. Le résultat est toujours $6$.
:::

#### Exercice Défi
On choisit un nombre à deux chiffres, puis on échange ses chiffres. Par exemple, $47$ devient $74$. Démontrer que la somme des deux nombres est toujours un multiple de $11$.

::: corrige
On note $d$ le chiffre des dizaines et $u$ le chiffre des unités. Le nombre est $10d + u$ et le nombre obtenu en échangeant les chiffres est $10u + d$.
$10d + u + 10u + d = 11d + 11u = 11(d + u)$
C’est un multiple de $11$. Pour $47$ : $47 + 74 = 121 = 11 \times 11$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Développer 1
Développer.
1. $-4(-x - 4)$
2. $2(5x - 7)$
3. $6x(3x - 9)$
4. $-2(3x - 2)$
5. $-4x(2x + 4)$
6. $7(-4x + 8)$
7. $5(8x - 3)$
8. $7(-6x - 8)$

::: corrige
1. $4x + 16$
2. $10x - 14$
3. $18x^2 - 54x$
4. $-6x + 4$
5. $-8x^2 - 16x$
6. $-28x + 56$
7. $40x - 15$
8. $-42x - 56$
:::

#### Exercice Développer 2
Développer.
1. $-5(-4x - 7)$
2. $2x(4x - 3)$
3. $-4(6x + 4)$
4. $-4x(2x - 8)$
5. $-5x(7x - 3)$
6. $-3x(4x + 8)$
7. $5x(-6x + 6)$
8. $-3x(7x - 9)$

::: corrige
1. $20x + 35$
2. $8x^2 - 6x$
3. $-24x - 16$
4. $-8x^2 + 32x$
5. $-35x^2 + 15x$
6. $-12x^2 - 24x$
7. $-30x^2 + 30x$
8. $-21x^2 + 27x$
:::

#### Exercice Développer 3
Développer.
1. $-7(-2x - 3)$
2. $3(-3x + 8)$
3. $-5(5x + 4)$
4. $5x(6x + 6)$
5. $-x(-2x + 6)$
6. $9x(2x - 7)$
7. $-2x(5x + 5)$
8. $7x(4x + 8)$

::: corrige
1. $14x + 21$
2. $-9x + 24$
3. $-25x - 20$
4. $30x^2 + 30x$
5. $2x^2 - 6x$
6. $18x^2 - 63x$
7. $-10x^2 - 10x$
8. $28x^2 + 56x$
:::

#### Exercice Développer et réduire 1
Développer, puis réduire.
1. $-3(4x - 2) + 6(-4x - 10)$
2. $6(7x + 2) + 6(-3x - 6)$
3. $3(-3x - 8) + 3(-x - 2)$
4. $7(-x - 6) - 2x$
5. $-5(-5x - 5) + 3(9x - 7)$
6. $7(-2x + 5) + 6(8x - 6)$
7. $2(5x - 6) - x$
8. $4(5x - 1) + 2(-3x + 3)$

::: corrige
1. $-12x + 6 - 24x - 60 = -36x - 54$
2. $42x + 12 - 18x - 36 = 24x - 24$
3. $-9x - 24 - 3x - 6 = -12x - 30$
4. $-7x - 42 - 2x = -9x - 42$
5. $25x + 25 + 27x - 21 = 52x + 4$
6. $-14x + 35 + 48x - 36 = 34x - 1$
7. $10x - 12 - x = 9x - 12$
8. $20x - 4 - 6x + 6 = 14x + 2$
:::

#### Exercice Développer et réduire 2
Développer, puis réduire.
1. $-4(-3x + 1) + 9x$
2. $3(6x + 2) + 3(4x + 8)$
3. $7(-2x + 2) + 5(x - 7)$
4. $-3(-3x + 1) + 5(-4x + 6)$
5. $3(4x - 3) + 4x$
6. $3(4x - 4) - 4x$
7. $8(-3x - 7) - 3x$
8. $-3(-3x - 8) + 3(-7x - 11)$

::: corrige
1. $12x - 4 + 9x = 21x - 4$
2. $18x + 6 + 12x + 24 = 30x + 30$
3. $-14x + 14 + 5x - 35 = -9x - 21$
4. $9x - 3 - 20x + 30 = -11x + 27$
5. $12x - 9 + 4x = 16x - 9$
6. $12x - 12 - 4x = 8x - 12$
7. $-24x - 56 - 3x = -27x - 56$
8. $9x + 24 - 21x - 33 = -12x - 9$
:::

#### Exercice Factoriser 1
Factoriser.
1. $36x^2 + 8x$
2. $2x^2 - 14x$
3. $10x - 5$
4. $20x - 4$
5. $15x + 6$
6. $8x - 48$
7. $54x^2 - 12x$
8. $24x + 64$

::: corrige
1. $4x(9x + 2)$
2. $2x(x - 7)$
3. $5(2x - 1)$
4. $4(5x - 1)$
5. $3(5x + 2)$
6. $8(x - 6)$
7. $6x(9x - 2)$
8. $8(3x + 8)$
:::

#### Exercice Factoriser 2
Factoriser.
1. $24x + 32$
2. $21x + 35$
3. $63x^2 - 81x$
4. $35x + 45$
5. $27x^2 + 21x$
6. $12x^2 - 8x$
7. $10x^2 - 16x$
8. $36x^2 - 9x$

::: corrige
1. $8(3x + 4)$
2. $7(3x + 5)$
3. $9x(7x - 9)$
4. $5(7x + 9)$
5. $3x(9x + 7)$
6. $4x(3x - 2)$
7. $2x(5x - 8)$
8. $9x(4x - 1)$
:::

#### Exercice Factoriser 3
Factoriser.
1. $27x^2 - 21x$
2. $10x - 12$
3. $56x + 40$
4. $2x^2 + 16x$
5. $36x + 27$
6. $6x^2 - 27x$
7. $30x - 36$
8. $6x + 4$

::: corrige
1. $3x(9x - 7)$
2. $2(5x - 6)$
3. $8(7x + 5)$
4. $2x(x + 8)$
5. $9(4x + 3)$
6. $3x(2x - 9)$
7. $6(5x - 6)$
8. $2(3x + 2)$
:::
