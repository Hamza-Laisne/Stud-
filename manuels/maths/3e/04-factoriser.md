---
titre: Calcul littéral : factoriser
niveau: 3e
matiere: maths
numero: 4
objectifs: Factoriser avec un facteur commun | Factoriser une différence de deux carrés | Choisir la forme adaptée d’une expression
---

## Le cours

### 1. Factoriser avec un facteur commun

::: def
**Factoriser**, c’est transformer une somme ou une différence en produit.
$$ka + kb = k(a + b) \qquad ka - kb = k(a - b)$$
$k$ est le **facteur commun**.
:::

::: exemple
- $12x - 18 = 6 \times 2x - 6 \times 3 = 6(2x - 3)$
- $5x^2 + x = x \times 5x + x \times 1 = x(5x + 1)$
:::

::: attention
Quand on met en facteur le terme tout entier, il reste $1$ : $x(5x + 1)$, et non $x(5x)$.
:::

::: methode Le facteur commun est une parenthèse
1. On repère la parenthèse qui apparaît dans les deux produits.
2. On l’écrit devant, puis on écrit le reste entre crochets.
3. On supprime les parenthèses à l’intérieur des crochets et on réduit.
:::

::: exemple
$A = (x + 3)(2x - 5) - (x + 3)(x - 4)$
$A = (x + 3)[(2x - 5) - (x - 4)]$
$A = (x + 3)[2x - 5 - x + 4]$
$A = (x + 3)(x - 1)$
:::

### 2. Factoriser une différence de deux carrés

::: prop
Pour tous nombres $a$ et $b$ :
$$a^2 - b^2 = (a + b)(a - b)$$
:::

::: methode
1. On écrit l’expression sous la forme $a^2 - b^2$, en cherchant les deux carrés.
2. On remplace $a$ et $b$ dans $(a + b)(a - b)$.
:::

::: exemple
- $x^2 - 49 = x^2 - 7^2 = (x + 7)(x - 7)$
- $9x^2 - 25 = (3x)^2 - 5^2 = (3x + 5)(3x - 5)$
- $(x + 1)^2 - 16 = (x + 1)^2 - 4^2 = (x + 1 + 4)(x + 1 - 4) = (x + 5)(x - 3)$
:::

::: attention
$x^2 + 49$ est une **somme** de deux carrés : cette formule ne s’applique pas.
:::

### 3. Choisir la bonne forme

::: astuce
Une même expression peut s’écrire de plusieurs façons.
- La forme **développée** est pratique pour calculer l’image de $0$ ou pour comparer deux expressions.
- La forme **factorisée** est pratique pour savoir quand l’expression est égale à $0$ (voir le chapitre 5).

On peut toujours vérifier une factorisation en développant le résultat.
:::

## Exercices

### Niveau 1 · Facteur commun

#### Exercice {Échauffement}
Compléter chaque égalité.
1. $15x + 20 = 5(\dots + \dots)$
2. $8x - 24 = 8(\dots - \dots)$
3. $7x^2 + 3x = x(\dots + \dots)$
4. $6x^2 - 6x = 6x(\dots - \dots)$

::: corrige
1. $5(3x + 4)$
2. $8(x - 3)$
3. $x(7x + 3)$
4. $6x(x - 1)$
:::

#### Exercice Factoriser au maximum
Factoriser chaque expression.
1. $14x - 21$
2. $10x^2 + 25x$
3. $9x + 9$
4. $4x - 12x^2$
5. $-3x^2 - 6x$

::: corrige
1. $7(2x - 3)$
2. $5x(2x + 5)$
3. $9(x + 1)$
4. $4x(1 - 3x)$
5. $-3x(x + 2)$
:::

#### Exercice Produit ou somme ?
Dire si chaque expression est une somme, une différence ou un produit.
1. $3x(x - 2)$
2. $3x \times x - 2$
3. $(x + 1)(x - 4) + 5$
4. $(x + 1)^2$

::: corrige
1. Un produit.
2. Une différence : la dernière opération est la soustraction.
3. Une somme.
4. Un produit : $(x + 1)(x + 1)$.
:::

#### Exercice Une parenthèse en commun
Factoriser et réduire.
1. $x(x + 2) + 5(x + 2)$
2. $(x - 1)(x + 6) + (x - 1)(2x - 3)$
3. $(2x + 1)(x + 4) - (2x + 1)(3x - 5)$
4. $(x + 7)^2 + 3(x + 7)$

::: corrige
1. $(x + 2)(x + 5)$
2. $(x - 1)[(x + 6) + (2x - 3)] = (x - 1)(3x + 3)$, ou encore $3(x - 1)(x + 1)$.
3. $(2x + 1)[(x + 4) - (3x - 5)] = (2x + 1)(x + 4 - 3x + 5) = (2x + 1)(-2x + 9)$
4. $(x + 7)[(x + 7) + 3] = (x + 7)(x + 10)$
:::

### Niveau 2 · Différence de deux carrés

#### Exercice Carrés cachés {Échauffement}
Écrire chaque terme sous la forme d’un carré.
1. $36$
2. $16x^2$
3. $100x^2$
4. $\dfrac{1}{9}$
5. $0{,}25$

::: corrige
1. $6^2$
2. $(4x)^2$
3. $(10x)^2$
4. $\left(\dfrac{1}{3}\right)^2$
5. $0{,}5^2$
:::

#### Exercice Factoriser
Factoriser avec $a^2 - b^2 = (a + b)(a - b)$.
1. $x^2 - 81$
2. $4x^2 - 9$
3. $1 - 25x^2$
4. $x^2 - \dfrac{1}{16}$
5. $x^2 - 7$

::: corrige
1. $(x + 9)(x - 9)$
2. $(2x)^2 - 3^2 = (2x + 3)(2x - 3)$
3. $1^2 - (5x)^2 = (1 + 5x)(1 - 5x)$
4. $\left(x + \dfrac{1}{4}\right)\left(x - \dfrac{1}{4}\right)$
5. $x^2 - \left(\sqrt{7}\right)^2 = \left(x + \sqrt{7}\right)\left(x - \sqrt{7}\right)$
:::

#### Exercice Possible ou pas ?
Parmi ces expressions, lesquelles peut-on factoriser avec $a^2 - b^2$ ? Les factoriser.
1. $x^2 + 9$
2. $64 - x^2$
3. $x^2 - 6x$
4. $49x^2 - 1$

::: corrige
1. Non : c’est une somme de deux carrés.
2. Oui : $8^2 - x^2 = (8 + x)(8 - x)$.
3. Non : $6x$ n’est pas le carré d’une expression simple. On peut factoriser par $x$ : $x(x - 6)$.
4. Oui : $(7x)^2 - 1^2 = (7x + 1)(7x - 1)$.
:::

#### Exercice Avec une parenthèse au carré
Factoriser et réduire.
1. $(x + 5)^2 - 9$
2. $(2x - 1)^2 - 36$
3. $16 - (x - 3)^2$

::: corrige
1. $(x + 5)^2 - 3^2 = (x + 5 + 3)(x + 5 - 3) = (x + 8)(x + 2)$
2. $(2x - 1)^2 - 6^2 = (2x - 1 + 6)(2x - 1 - 6) = (2x + 5)(2x - 7)$
3. $4^2 - (x - 3)^2 = [4 + (x - 3)][4 - (x - 3)] = (1 + x)(7 - x)$
:::

### Niveau 3 · Utiliser une factorisation

#### Exercice Calcul malin {Échauffement}
Calculer sans calculatrice, en factorisant.
1. $17 \times 8 + 17 \times 2$
2. $45 \times 103 - 45 \times 3$
3. $75^2 - 25^2$
4. $51^2 - 49^2$

::: corrige
1. $17 \times (8 + 2) = 170$
2. $45 \times (103 - 3) = 4\,500$
3. $(75 + 25)(75 - 25) = 100 \times 50 = 5\,000$
4. $(51 + 49)(51 - 49) = 100 \times 2 = 200$
:::

#### Exercice Le carré découpé
Dans une plaque carrée de $12$ cm de côté, on découpe un carré de côté $x$ cm, avec $x < 12$.

<figure class="fig"><svg viewBox="0 0 220 200" width="220" height="200" font-family="Inter"><rect x="30.0" y="14.0" width="144.0" height="144.0" fill="#FFF3D0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="30.0" y="62.0" width="96.0" height="96.0" fill="#ffffff" stroke="#0A0F1F" stroke-width="1.7"/><text x="78.0" y="115.0" fill="#2F5BFF" font-size="15" text-anchor="middle" font-weight="600" font-style="italic">x</text><text x="102.0" y="182.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">12 cm</text></svg></figure>


1. Exprimer l’aire restante en fonction de $x$.
2. Factoriser cette expression.
3. Calculer l’aire restante pour $x = 8$, avec les deux formes.

::: corrige
1. $12^2 - x^2 = 144 - x^2$
2. $(12 + x)(12 - x)$
3. $144 - 8^2 = 144 - 64 = 80$ et $(12 + 8)(12 - 8) = 20 \times 4 = 80$ : l’aire restante est $80$ cm².
:::

#### Exercice Toujours un multiple
$n$ est un nombre entier.
1. Développer et réduire $A = (n + 2)^2 - (n - 2)^2$, puis montrer que $A$ est un multiple de $8$.
2. Retrouver le résultat en factorisant $A$ directement.

::: corrige
1. $(n + 2)^2 = n^2 + 4n + 4$ et $(n - 2)^2 = n^2 - 4n + 4$.
   $A = n^2 + 4n + 4 - n^2 + 4n - 4 = 8n$. $n$ est un entier, donc $A$ est un multiple de $8$.
2. $A = [(n + 2) + (n - 2)][(n + 2) - (n - 2)] = 2n \times 4 = 8n$
:::

### Niveau 4 · Comme au brevet

#### Exercice Automatismes {Brevet}
Répondre sans calculatrice.
1. Factoriser $9x^2 - 25$.
2. Factoriser $6x + 18$.
3. Factoriser $x^2 - 5x$.
4. Développer $3x(x - 4)$.
5. Compléter : $x^2 - \dots = (x + 11)(x - \dots)$.

::: corrige
1. $(3x + 5)(3x - 5)$
2. $6(x + 3)$
3. $x(x - 5)$
4. $3x^2 - 12x$
5. $x^2 - 121 = (x + 11)(x - 11)$
:::

#### Exercice Deux formes {Brevet}
On considère l’expression $E = (x - 3)(2x + 5) + (x - 3)(x - 1)$.
1. Développer et réduire $E$.
2. Montrer que $E = (x - 3)(3x + 4)$.
3. Calculer $E$ pour $x = 3$, puis pour $x = 0$. Quelle forme est la plus pratique dans chaque cas ?

::: corrige
1. $E = 2x^2 + 5x - 6x - 15 + x^2 - x - 3x + 3 = 3x^2 - 5x - 12$
2. $E = (x - 3)[(2x + 5) + (x - 1)] = (x - 3)(3x + 4)$
3. Pour $x = 3$, la forme factorisée donne $(3 - 3) \times 13 = 0$.
   Pour $x = 0$, la forme développée donne $-12$.
:::

#### Exercice Programme de calcul {Brevet}
- Choisir un nombre.
- Prendre son carré.
- Multiplier par $4$.
- Soustraire $36$.

1. Quel résultat obtient-on avec $5$ ? avec $-3$ ?
2. On note $x$ le nombre choisi. Écrire le résultat en fonction de $x$.
3. Montrer que le résultat est égal à $4(x + 3)(x - 3)$.
4. Trouver un nombre qui donne un résultat négatif.

::: corrige
1. Avec $5$ : $25 \times 4 - 36 = 100 - 36 = 64$. Avec $-3$ : $9 \times 4 - 36 = 0$.
2. $4x^2 - 36$
3. $4x^2 - 36 = 4(x^2 - 9) = 4(x^2 - 3^2) = 4(x + 3)(x - 3)$
4. Par exemple $0$ : $4 \times 0 - 36 = -36$.
:::

#### Exercice L’erreur de Lina {Contrôle}
Lina écrit : « $(3x + 2)^2 - (3x + 2)(x - 6) = (3x + 2)(2x - 4)$. »
1. Tester l’égalité pour $x = 1$. Que peut-on dire ?
2. Retrouver l’erreur et donner la bonne factorisation.

::: corrige
1. À gauche : $5^2 - 5 \times (-5) = 25 + 25 = 50$. À droite : $5 \times (-2) = -10$. L’égalité est fausse.
2. Lina a oublié de changer le signe de $-6$ en supprimant les parenthèses.
   $(3x + 2)[(3x + 2) - (x - 6)] = (3x + 2)(3x + 2 - x + 6) = (3x + 2)(2x + 8)$
:::

#### Exercice Défi
Calculer sans calculatrice :
$$S = 100^2 - 99^2 + 98^2 - 97^2 + \dots + 2^2 - 1^2$$

::: corrige
On regroupe les termes deux par deux et on factorise :
$100^2 - 99^2 = (100 + 99)(100 - 99) = 100 + 99$
$98^2 - 97^2 = 98 + 97$, et ainsi de suite.

$S$ est donc la somme de tous les entiers de $1$ à $100$ : $S = \dfrac{100 \times 101}{2} = 5\,050$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Facteur commun 1
Factoriser au maximum.
1. $24x - 64$
2. $27x^2 - 6x$
3. $12x^2 - 32x$
4. $16x^2 + 36x$
5. $32x - 56$
6. $28x^2 - 21x$
7. $72x^2 - 64x$
8. $24x - 20$

::: corrige
1. $8(3x - 8)$
2. $3x(9x - 2)$
3. $4x(3x - 8)$
4. $4x(4x + 9)$
5. $8(4x - 7)$
6. $7x(4x - 3)$
7. $8x(9x - 8)$
8. $4(6x - 5)$
:::

#### Exercice Facteur commun 2
Factoriser au maximum.
1. $8x^2 - 56x$
2. $36x^2 - 27x$
3. $36x + 6$
4. $10x^2 + 5x$
5. $5x^2 + 15x$
6. $21x^2 + 3x$
7. $8x^2 + 72x$
8. $12x + 28$

::: corrige
1. $8x(x - 7)$
2. $9x(4x - 3)$
3. $6(6x + 1)$
4. $5x(2x + 1)$
5. $5x(x + 3)$
6. $3x(7x + 1)$
7. $8x(x + 9)$
8. $4(3x + 7)$
:::

#### Exercice Différence de deux carrés 1
Factoriser.
1. $9x^2 - 25$
2. $144 - x^2$
3. $36x^2 - 1$
4. $100x^2 - 1$
5. $x^2 - 64$
6. $16x^2 - 25$
7. $4x^2 - 1$
8. $64 - 9x^2$

::: corrige
1. $(3x)^2 - 5^2 = (3x - 5)(3x + 5)$
2. $12^2 - x^2 = (12 - x)(12 + x)$
3. $(6x)^2 - 1^2 = (6x - 1)(6x + 1)$
4. $(10x)^2 - 1^2 = (10x - 1)(10x + 1)$
5. $x^2 - 8^2 = (x - 8)(x + 8)$
6. $(4x)^2 - 5^2 = (4x - 5)(4x + 5)$
7. $(2x)^2 - 1^2 = (2x - 1)(2x + 1)$
8. $8^2 - (3x)^2 = (8 - 3x)(8 + 3x)$
:::

#### Exercice Différence de deux carrés 2
Factoriser.
1. $x^2 - 1$
2. $16x^2 - 9$
3. $64x^2 - 9$
4. $16x^2 - 121$
5. $25x^2 - 49$
6. $64x^2 - 1$
7. $1 - 4x^2$
8. $25x^2 - 1$

::: corrige
1. $x^2 - 1^2 = (x - 1)(x + 1)$
2. $(4x)^2 - 3^2 = (4x - 3)(4x + 3)$
3. $(8x)^2 - 3^2 = (8x - 3)(8x + 3)$
4. $(4x)^2 - 11^2 = (4x - 11)(4x + 11)$
5. $(5x)^2 - 7^2 = (5x - 7)(5x + 7)$
6. $(8x)^2 - 1^2 = (8x - 1)(8x + 1)$
7. $1^2 - (2x)^2 = (1 - 2x)(1 + 2x)$
8. $(5x)^2 - 1^2 = (5x - 1)(5x + 1)$
:::

#### Exercice Parenthèse commune
Factoriser et réduire.
1. $(3x + 4)(5x + 1) + (3x + 4)(4x - 3)$
2. $(4x - 1)(2x + 4) - (4x - 1)(x - 7)$
3. $(x - 6)(2x - 6) - (x - 6)(x + 6)$
4. $(3x + 7)(2x + 1) + (3x + 7)(5x + 1)$
5. $(3x + 1)(5x + 6) + (3x + 1)(4x - 1)$
6. $(x - 4)(4x - 6) + (x - 4)(3x + 7)$
7. $(x - 4)(2x - 4) + (x - 4)(5x - 6)$
8. $(x + 3)(4x + 2) + (x + 3)(3x - 7)$

::: corrige
1. $(3x + 4)[(5x + 1) + (4x - 3)] = (3x + 4)(9x - 2)$
2. $(4x - 1)[(2x + 4) - (x - 7)] = (4x - 1)(x + 11)$
3. $(x - 6)[(2x - 6) - (x + 6)] = (x - 6)(x - 12)$
4. $(3x + 7)[(2x + 1) + (5x + 1)] = (3x + 7)(7x + 2)$
5. $(3x + 1)[(5x + 6) + (4x - 1)] = (3x + 1)(9x + 5)$
6. $(x - 4)[(4x - 6) + (3x + 7)] = (x - 4)(7x + 1)$
7. $(x - 4)[(2x - 4) + (5x - 6)] = (x - 4)(7x - 10)$
8. $(x + 3)[(4x + 2) + (3x - 7)] = (x + 3)(7x - 5)$
:::

