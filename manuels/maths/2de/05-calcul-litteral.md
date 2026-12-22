---
titre: Calcul littéral et identités remarquables
niveau: 2de
matiere: maths
numero: 5
objectifs: Développer et réduire | Utiliser les identités remarquables | Factoriser | Calculer avec des expressions fractionnaires
---

## Le cours

### 1. Développer

::: rappel
Pour tous réels $a$, $b$, $c$, $d$ et $k$ :
- $k(a + b) = ka + kb$
- $(a + b)(c + d) = ac + ad + bc + bd$
- $-(a + b) = -a - b$ et $-(a - b) = -a + b$
:::

::: exemple
$(2x - 3)(x + 5) = 2x^2 + 10x - 3x - 15 = 2x^2 + 7x - 15$
:::

### 2. Les identités remarquables

::: prop
Pour tous réels $a$ et $b$ :
$$(a + b)^2 = a^2 + 2ab + b^2$$
$$(a - b)^2 = a^2 - 2ab + b^2$$
$$(a + b)(a - b) = a^2 - b^2$$
:::

::: methode Démonstration de la première identité
$(a + b)^2 = (a + b)(a + b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$

Quand $a$ et $b$ sont positifs, on peut le voir avec des aires. Le grand carré a pour côté $a + b$. Il est formé de deux carrés, d’aires $a^2$ et $b^2$, et de deux rectangles d’aire $ab$.

<figure class="fig"><svg viewBox="0 0 190 176" width="190" height="176" font-family="Inter"><rect x="30.0" y="8.0" width="100.0" height="100.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.7"/><rect x="130.0" y="8.0" width="46.0" height="100.0" fill="#FFF3D0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="30.0" y="108.0" width="100.0" height="46.0" fill="#FFF3D0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="130.0" y="108.0" width="46.0" height="46.0" fill="#FFE0DD" stroke="#0A0F1F" stroke-width="1.7"/><text x="80.0" y="63.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600">a²</text><text x="153.0" y="63.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600">ab</text><text x="80.0" y="136.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600">ab</text><text x="153.0" y="136.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="600">b²</text><text x="16.0" y="63.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="400" font-style="italic">a</text><text x="16.0" y="136.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="400" font-style="italic">b</text><text x="80.0" y="171.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="400" font-style="italic">a</text><text x="153.0" y="171.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="400" font-style="italic">b</text></svg></figure>

:::

::: exemple
- $(x + 6)^2 = x^2 + 2 \times x \times 6 + 6^2 = x^2 + 12x + 36$
- $(3x - 2)^2 = (3x)^2 - 2 \times 3x \times 2 + 2^2 = 9x^2 - 12x + 4$
- $(2x + 5)(2x - 5) = (2x)^2 - 5^2 = 4x^2 - 25$
:::

::: attention
- $(x + 3)^2$ n’est pas égal à $x^2 + 9$ : il manque le double produit $6x$.
- $(3x)^2 = 9x^2$, et non $3x^2$.
:::

### 3. Factoriser

::: methode
1. On cherche d’abord un **facteur commun**.
2. Sinon, on cherche une **identité remarquable**.
:::

::: exemple Avec un facteur commun
- $6x^2 - 9x = 3x(2x - 3)$
- $(x + 1)(2x - 5) + (x + 1)(x + 2) = (x + 1)\left[(2x - 5) + (x + 2)\right] = (x + 1)(3x - 3) = 3(x + 1)(x - 1)$
:::

::: exemple Avec une identité remarquable
- $x^2 + 10x + 25 = x^2 + 2 \times x \times 5 + 5^2 = (x + 5)^2$
- $16x^2 - 49 = (4x)^2 - 7^2 = (4x - 7)(4x + 7)$
- $(x + 2)^2 - 9 = (x + 2 - 3)(x + 2 + 3) = (x - 1)(x + 5)$
:::

::: astuce Vérifier
Pour contrôler un développement ou une factorisation, on remplace $x$ par un nombre simple dans les deux expressions. On doit trouver le même résultat. Si les résultats sont différents, il y a une erreur.
:::

### 4. Expressions fractionnaires

::: methode
Une expression comme $\dfrac{3}{x - 2}$ n’a de sens que si son dénominateur n’est pas nul, donc si $x \neq 2$ : $2$ est une **valeur interdite**.

Pour ajouter deux expressions fractionnaires, on les met au même dénominateur.
:::

::: exemple
Pour $x \neq 0$ et $x \neq -1$ :

$\dfrac{2}{x} + \dfrac{3}{x + 1} = \dfrac{2(x + 1)}{x(x + 1)} + \dfrac{3x}{x(x + 1)} = \dfrac{2x + 2 + 3x}{x(x + 1)} = \dfrac{5x + 2}{x(x + 1)}$
:::

## Exercices

### Niveau 1 · Développer

#### Exercice {Échauffement}
Développer et réduire.
1. $4(2x - 5)$
2. $-3x(x + 2)$
3. $(x + 4)(x + 3)$
4. $(2x - 1)(3x + 5)$
5. $(x - 6)(4 - x)$

::: corrige
1. $8x - 20$
2. $-3x^2 - 6x$
3. $x^2 + 3x + 4x + 12 = x^2 + 7x + 12$
4. $6x^2 + 10x - 3x - 5 = 6x^2 + 7x - 5$
5. $4x - x^2 - 24 + 6x = -x^2 + 10x - 24$
:::

#### Exercice Identités remarquables
Développer avec une identité remarquable.
1. $(x + 7)^2$
2. $(x - 4)^2$
3. $(x + 9)(x - 9)$
4. $(5x + 1)^2$
5. $(2x - 7)^2$
6. $(3x - 8)(3x + 8)$

::: corrige
1. $x^2 + 14x + 49$
2. $x^2 - 8x + 16$
3. $x^2 - 81$
4. $25x^2 + 10x + 1$
5. $4x^2 - 28x + 49$
6. $9x^2 - 64$
:::

#### Exercice Trouver l’erreur
Chaque développement est faux. Écrire le bon résultat.
1. $(x + 5)^2 = x^2 + 25$
2. $(4x - 1)^2 = 4x^2 - 8x + 1$
3. $(x - 3)^2 = x^2 - 6x - 9$
4. $5 - (2x - 3) = 2 - 2x$

::: corrige
1. $x^2 + 10x + 25$ : il manquait le double produit.
2. $16x^2 - 8x + 1$ : $(4x)^2 = 16x^2$.
3. $x^2 - 6x + 9$ : $(-3)^2 = 9$.
4. $5 - 2x + 3 = 8 - 2x$ : le signe $-$ change tous les signes de la parenthèse.
:::

#### Exercice Des calculs plus longs
Développer et réduire.
1. $(x + 3)^2 + (x - 3)^2$
2. $(2x + 1)^2 - 4x(x + 1)$
3. $3(x - 2)^2$
4. $(x + 5)(x - 5) - (x - 1)^2$

::: corrige
1. $x^2 + 6x + 9 + x^2 - 6x + 9 = 2x^2 + 18$
2. $4x^2 + 4x + 1 - 4x^2 - 4x = 1$
3. $3(x^2 - 4x + 4) = 3x^2 - 12x + 12$
4. $x^2 - 25 - (x^2 - 2x + 1) = x^2 - 25 - x^2 + 2x - 1 = 2x - 26$
:::

### Niveau 2 · Factoriser

#### Exercice Facteur commun {Échauffement}
Factoriser le plus possible.
1. $8x + 12$
2. $x^2 - 5x$
3. $6x^2 + 15x$
4. $x(x + 3) + 7(x + 3)$
5. $(2x - 1)(x + 4) - (2x - 1)(3x - 2)$

::: corrige
1. $4(2x + 3)$
2. $x(x - 5)$
3. $3x(2x + 5)$
4. $(x + 3)(x + 7)$
5. $(2x - 1)\left[(x + 4) - (3x - 2)\right] = (2x - 1)(-2x + 6) = -2(2x - 1)(x - 3)$
:::

#### Exercice Identité remarquable
Factoriser.
1. $x^2 + 8x + 16$
2. $x^2 - 12x + 36$
3. $x^2 - 100$
4. $9x^2 + 6x + 1$
5. $25 - 4x^2$
6. $4x^2 - 20x + 25$

::: corrige
1. $(x + 4)^2$
2. $(x - 6)^2$
3. $(x - 10)(x + 10)$
4. $(3x + 1)^2$
5. $(5 - 2x)(5 + 2x)$
6. $(2x - 5)^2$
:::

#### Exercice Compléter
Recopier et compléter pour obtenir une égalité vraie pour tout $x$.
1. $x^2 + \ldots + 49 = (x + \ldots)^2$
2. $x^2 - 18x + \ldots = (x - \ldots)^2$
3. $\ldots - 25 = (6x - \ldots)(6x + \ldots)$
4. $4x^2 + \ldots + 9 = (\ldots + 3)^2$

::: corrige
1. $x^2 + 14x + 49 = (x + 7)^2$
2. $x^2 - 18x + 81 = (x - 9)^2$
3. $36x^2 - 25 = (6x - 5)(6x + 5)$
4. $4x^2 + 12x + 9 = (2x + 3)^2$. On peut aussi écrire $4x^2 - 12x + 9 = (-2x + 3)^2$.
:::

#### Exercice Choisir la méthode
Factoriser le plus possible.
1. $(x + 1)^2 - 16$
2. $(3x - 2)^2 - x^2$
3. $x^2 - 9 + (x - 3)(2x + 1)$
4. $5x^2 - 20$

::: corrige
1. $(x + 1 - 4)(x + 1 + 4) = (x - 3)(x + 5)$
2. $(3x - 2 - x)(3x - 2 + x) = (2x - 2)(4x - 2) = 4(x - 1)(2x - 1)$
3. $(x - 3)(x + 3) + (x - 3)(2x + 1) = (x - 3)(x + 3 + 2x + 1) = (x - 3)(3x + 4)$
4. $5(x^2 - 4) = 5(x - 2)(x + 2)$
:::

### Niveau 3 · Expressions fractionnaires

#### Exercice Valeurs interdites {Échauffement}
Trouver la ou les valeurs interdites de chaque expression.
1. $\dfrac{5}{x - 7}$
2. $\dfrac{x + 1}{2x + 6}$
3. $\dfrac{3}{x} - \dfrac{1}{x + 4}$
4. $\dfrac{x}{(x - 1)(3x - 2)}$

::: corrige
1. $x - 7 = 0$ donne $x = 7$ : la valeur interdite est $7$.
2. $2x + 6 = 0$ donne $x = -3$ : la valeur interdite est $-3$.
3. Les valeurs interdites sont $0$ et $-4$.
4. $x - 1 = 0$ ou $3x - 2 = 0$ : les valeurs interdites sont $1$ et $\dfrac{2}{3}$.
:::

#### Exercice Une seule fraction
Écrire sous la forme d’une seule fraction. Préciser les valeurs interdites.
1. $2 + \dfrac{3}{x}$
2. $\dfrac{1}{x} + \dfrac{1}{x + 2}$
3. $\dfrac{5}{x - 1} - 3$
4. $\dfrac{x}{x + 1} - \dfrac{2}{x - 1}$

::: corrige
1. Valeur interdite : $0$. $\dfrac{2x}{x} + \dfrac{3}{x} = \dfrac{2x + 3}{x}$
2. Valeurs interdites : $0$ et $-2$. $\dfrac{x + 2 + x}{x(x + 2)} = \dfrac{2x + 2}{x(x + 2)}$
3. Valeur interdite : $1$. $\dfrac{5 - 3(x - 1)}{x - 1} = \dfrac{8 - 3x}{x - 1}$
4. Valeurs interdites : $-1$ et $1$. $\dfrac{x(x - 1) - 2(x + 1)}{(x + 1)(x - 1)} = \dfrac{x^2 - 3x - 2}{(x + 1)(x - 1)}$
:::

### Niveau 4 · Problèmes

#### Exercice La bonne forme
On considère $A(x) = (x - 3)^2 - 25$.
1. Développer et réduire $A(x)$.
2. Factoriser $A(x)$.
3. Choisir la forme la plus adaptée pour calculer $A(0)$, $A(3)$ et $A(8)$. Donner ces trois valeurs.

::: corrige
1. $A(x) = x^2 - 6x + 9 - 25 = x^2 - 6x - 16$
2. $A(x) = (x - 3 - 5)(x - 3 + 5) = (x - 8)(x + 2)$
3. Avec la forme développée, $A(0) = -16$. Avec la forme de départ, $A(3) = 0 - 25 = -25$. Avec la forme factorisée, $A(8) = 0 \times 10 = 0$.
:::

#### Exercice Calcul mental
Utiliser une identité remarquable pour calculer sans calculatrice.
1. $101^2$
2. $99^2$
3. $52 \times 48$
4. $2\,026^2 - 2\,025^2$

::: corrige
1. $(100 + 1)^2 = 10\,000 + 200 + 1 = 10\,201$
2. $(100 - 1)^2 = 10\,000 - 200 + 1 = 9\,801$
3. $(50 + 2)(50 - 2) = 2\,500 - 4 = 2\,496$
4. $(2\,026 - 2\,025)(2\,026 + 2\,025) = 1 \times 4\,051 = 4\,051$
:::

#### Exercice Le jardin
Un jardin carré a pour côté $x$ mètres, avec $x > 4$. On agrandit un côté de $4$ m et on diminue l’autre de $4$ m : le jardin devient rectangulaire.
1. Exprimer l’aire du nouveau jardin en fonction de $x$, sous forme développée.
2. L’aire a-t-elle augmenté ou diminué ? De combien ?

::: corrige
1. $(x + 4)(x - 4) = x^2 - 16$
2. L’aire de départ était $x^2$. L’aire a diminué de $16$ m², quelle que soit la valeur de $x$.
:::

#### Exercice Un programme de calcul
Choisir un nombre, lui ajouter $3$, élever le résultat au carré, puis soustraire le carré du nombre de départ.
1. Quel résultat obtient-on avec $2$ ? avec $-5$ ?
2. On note $x$ le nombre choisi. Démontrer que le résultat est $6x + 9$.
3. Quel nombre faut-il choisir pour obtenir $0$ ?

::: corrige
1. Avec $2$ : $5^2 - 2^2 = 25 - 4 = 21$. Avec $-5$ : $(-2)^2 - (-5)^2 = 4 - 25 = -21$.
2. $(x + 3)^2 - x^2 = x^2 + 6x + 9 - x^2 = 6x + 9$
3. $6x + 9 = 0$ donne $x = -\dfrac{9}{6} = -\dfrac{3}{2}$.
:::

#### Exercice Démontrer {Approfondissement}
1. Démontrer que le produit de deux entiers pairs consécutifs, augmenté de $1$, est toujours le carré d’un entier.
2. $a$ et $b$ sont deux réels. Développer $(a + b)^2 - (a - b)^2$.

::: corrige
1. On note $2n$ et $2n + 2$ les deux nombres, avec $n$ entier. $2n(2n + 2) + 1 = 4n^2 + 4n + 1 = (2n + 1)^2$, et $2n + 1$ est un entier.
2. $a^2 + 2ab + b^2 - (a^2 - 2ab + b^2) = 4ab$
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Développer et réduire $B = (3x + 4)^2$ et $C = (x - 2)(5 - 3x)$.
2. Factoriser $D = 49x^2 - 1$, $E = x^2 - 14x + 49$ et $F = (x + 2)(4x - 1) - (x + 2)^2$.
3. Écrire $\dfrac{4}{x + 3} + \dfrac{1}{x}$ sous la forme d’une seule fraction. Préciser les valeurs interdites.

::: corrige
1. $B = 9x^2 + 24x + 16$ et $C = 5x - 3x^2 - 10 + 6x = -3x^2 + 11x - 10$.
2. $D = (7x - 1)(7x + 1)$ et $E = (x - 7)^2$.
   $F = (x + 2)\left[(4x - 1) - (x + 2)\right] = (x + 2)(3x - 3) = 3(x + 2)(x - 1)$
3. Valeurs interdites : $-3$ et $0$. $\dfrac{4x + (x + 3)}{x(x + 3)} = \dfrac{5x + 3}{x(x + 3)}$
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Développer et réduire $A = (5x - 2)^2$ et $B = (2x + 3)(4 - x)$.
2. Factoriser $C = 64 - x^2$, $D = 9x^2 + 30x + 25$ et $E = (x - 3)(2x + 5) + (x - 3)^2$.
3. Écrire $\dfrac{3}{x - 2} - \dfrac{1}{x}$ sous la forme d’une seule fraction. Préciser les valeurs interdites.
4. Démontrer que, pour tout réel $x$, $(x + 4)^2 - (x - 4)^2 = 16x$. En déduire, sans calculatrice, $104^2 - 96^2$.

::: corrige
1. $A = 25x^2 - 20x + 4$ et $B = 8x - 2x^2 + 12 - 3x = -2x^2 + 5x + 12$.
2. $C = (8 - x)(8 + x)$ et $D = (3x + 5)^2$.
   $E = (x - 3)\left[(2x + 5) + (x - 3)\right] = (x - 3)(3x + 2)$
3. Valeurs interdites : $0$ et $2$. $\dfrac{3x - (x - 2)}{x(x - 2)} = \dfrac{2x + 2}{x(x - 2)}$
4. $(x + 4)^2 - (x - 4)^2 = (x^2 + 8x + 16) - (x^2 - 8x + 16) = 16x$. Avec $x = 100$ : $104^2 - 96^2 = 16 \times 100 = 1\,600$.
:::

#### Exercice Défi {Approfondissement}
1. Développer $(a + b)^3$, en écrivant $(a + b)^3 = (a + b)(a + b)^2$.
2. Vérifier la formule avec $a = 2$ et $b = 1$.

::: corrige
1. $(a + b)(a^2 + 2ab + b^2) = a^3 + 2a^2b + ab^2 + a^2b + 2ab^2 + b^3 = a^3 + 3a^2b + 3ab^2 + b^3$
2. $(2 + 1)^3 = 27$ et $8 + 3 \times 4 \times 1 + 3 \times 2 \times 1 + 1 = 8 + 12 + 6 + 1 = 27$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Double distributivité
Développer et réduire.
1. $(x - 3)(x + 1)$
2. $(3x - 2)(x + 4)$
3. $(3x - 5)(x - 5)$
4. $(x + 7)(-x + 7)$
5. $(x + 7)(-2x + 1)$
6. $(x + 6)(2x - 3)$
7. $(2x - 1)(-2x - 5)$
8. $(x - 1)(3x - 1)$
9. $(4x - 7)(2x - 4)$
10. $(4x - 1)(x + 3)$

::: corrige
1. $x^2 - 2x - 3$
2. $3x^2 + 10x - 8$
3. $3x^2 - 20x + 25$
4. $-x^2 + 49$
5. $-2x^2 - 13x + 7$
6. $2x^2 + 9x - 18$
7. $-4x^2 - 8x + 5$
8. $3x^2 - 4x + 1$
9. $8x^2 - 30x + 28$
10. $4x^2 + 11x - 3$
:::

#### Exercice Développer une identité remarquable
Développer et réduire.
1. $(4x + 9)^2$
2. $(x + 2)^2$
3. $(3x + 10)^2$
4. $(4x - 5)^2$
5. $(4x + 6)(4x - 6)$
6. $(x + 1)^2$
7. $(4x + 5)(4x - 5)$
8. $(5x + 9)(5x - 9)$
9. $(x - 9)^2$
10. $(x + 1)(x - 1)$

::: corrige
1. $16x^2 + 72x + 81$
2. $x^2 + 4x + 4$
3. $9x^2 + 60x + 100$
4. $16x^2 - 40x + 25$
5. $16x^2 - 36$
6. $x^2 + 2x + 1$
7. $16x^2 - 25$
8. $25x^2 - 81$
9. $x^2 - 18x + 81$
10. $x^2 - 1$
:::

#### Exercice Factoriser avec une identité remarquable
Factoriser.
1. $25x^2 - 70x + 49$
2. $25x^2 + 80x + 64$
3. $x^2 - 4$
4. $x^2 - 12x + 36$
5. $25x^2 - 36$
6. $25x^2 + 30x + 9$
7. $x^2 + 14x + 49$
8. $x^2 + 12x + 36$
9. $4x^2 - 28x + 49$
10. $x^2 + 8x + 16$

::: corrige
1. $(5x - 7)^2$
2. $(5x + 8)^2$
3. $(x + 2)(x - 2)$
4. $(x - 6)^2$
5. $(5x + 6)(5x - 6)$
6. $(5x + 3)^2$
7. $(x + 7)^2$
8. $(x + 6)^2$
9. $(2x - 7)^2$
10. $(x + 4)^2$
:::
