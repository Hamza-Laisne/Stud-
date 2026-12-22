---
titre: Puissances d’un nombre
niveau: 4e
matiere: maths
numero: 5
objectifs: Connaître la notation puissance | Calculer une puissance d’un nombre relatif | Simplifier l’écriture d’un produit | Respecter les priorités avec des puissances
---

## Le cours

### 1. Définition

::: def
$a$ est un nombre relatif et $n$ un nombre entier supérieur ou égal à $2$. Le produit de $n$ facteurs égaux à $a$ se note $a^n$ :
$$a^n = \underbrace{a \times a \times \ldots \times a}_{n \text{ facteurs}}$$
On lit « $a$ puissance $n$ » ou « $a$ exposant $n$ ». Le nombre $n$ est l’**exposant**.

Par convention, $a^1 = a$ et, pour $a \neq 0$, $a^0 = 1$.
:::

::: exemple
- $2^5 = 2 \times 2 \times 2 \times 2 \times 2 = 32$
- $7^1 = 7$ et $7^0 = 1$
- $0{,}1^3 = 0{,}1 \times 0{,}1 \times 0{,}1 = 0{,}001$
- $\left(\dfrac{2}{3}\right)^2 = \dfrac{2}{3} \times \dfrac{2}{3} = \dfrac{4}{9}$
:::

::: rappel
$a^2$ se lit « $a$ au carré » et $a^3$ se lit « $a$ au cube ».
:::

::: attention
$2^5$ n’est pas égal à $2 \times 5$ : $2^5 = 32$, alors que $2 \times 5 = 10$.
:::

### 2. Puissances d’un nombre négatif

::: prop
Si $a$ est un nombre négatif :
- $a^n$ est **positif** quand l’exposant $n$ est **pair** ;
- $a^n$ est **négatif** quand l’exposant $n$ est **impair**.
:::

::: exemple
- $(-3)^4 = (-3) \times (-3) \times (-3) \times (-3) = 81$
- $(-2)^3 = (-2) \times (-2) \times (-2) = -8$
:::

::: attention Le rôle des parenthèses
$(-3)^2 = (-3) \times (-3) = 9$, mais $-3^2 = -(3 \times 3) = -9$.
Sans parenthèses, l’exposant ne porte que sur $3$.
:::

### 3. Simplifier un produit

::: exemple
- $7 \times 7 \times 7 \times 7 \times 7 = 7^5$
- $2 \times 5 \times 2 \times 5 \times 2 = 2^3 \times 5^2$
- $3^2 \times 3^4 = (3 \times 3) \times (3 \times 3 \times 3 \times 3) = 3^6$
:::

::: astuce
Pour calculer avec des puissances d’un même nombre, il suffit de revenir à la définition et de **compter les facteurs**.
:::

### 4. Priorités opératoires

::: prop
Dans un calcul sans parenthèses, on effectue d’abord les **puissances**, puis les multiplications et les divisions, puis les additions et les soustractions.
:::

::: exemple
$A = 5 + 2 \times 3^2$
$A = 5 + 2 \times 9$
$A = 5 + 18$
$A = 23$
:::

::: histoire
Une légende raconte que l’inventeur du jeu d’échecs demanda comme récompense $1$ grain de blé sur la première case, $2$ sur la deuxième, $4$ sur la troisième, et ainsi de suite en doublant à chaque fois. Sur la $64$e case, il faudrait $2^{63}$ grains, soit plus de $9$ milliards de milliards !
:::

## Exercices

### Niveau 1 · Comprendre la notation

#### Exercice {Échauffement}
Écrire chaque produit sous la forme d’une puissance.
1. $5 \times 5 \times 5 \times 5$
2. $10 \times 10 \times 10 \times 10 \times 10 \times 10$
3. $(-4) \times (-4) \times (-4)$
4. $\dfrac{1}{2} \times \dfrac{1}{2} \times \dfrac{1}{2}$

::: corrige
1. $5^4$
2. $10^6$
3. $(-4)^3$
4. $\left(\dfrac{1}{2}\right)^3$
:::

#### Exercice Calculer
Calculer.
1. $3^4$
2. $4^3$
3. $2^7$
4. $1^{15}$
5. $0{,}5^2$
6. $12^2$
7. $9^0$
8. $5^3$

::: corrige
1. $81$
2. $64$
3. $128$
4. $1$
5. $0{,}25$
6. $144$
7. $1$
8. $125$
:::

#### Exercice Puissance, produit, somme
Recopier et compléter avec $5^3$, $5 \times 3$ ou $5 + 3$.
1. $5 + 5 + 5 = \ldots$
2. $5 \times 5 \times 5 = \ldots$
3. « La somme de $5$ et de $3$ » s’écrit $\ldots$
4. « $5$ puissance $3$ » s’écrit $\ldots$

::: corrige
1. $5 \times 3$
2. $5^3$
3. $5 + 3$
4. $5^3$
:::

### Niveau 2 · Avec des nombres négatifs

#### Exercice {Échauffement}
Sans calculer, donner le signe de chaque nombre.
1. $(-7)^6$
2. $(-5)^9$
3. $-2^4$
4. $(-1)^{100}$

::: corrige
1. **Positif** : l’exposant $6$ est pair.
2. **Négatif** : l’exposant $9$ est impair.
3. **Négatif** : c’est l’opposé de $2^4$.
4. **Positif** : l’exposant $100$ est pair.
:::

#### Exercice Calculer
Calculer.
1. $(-2)^4$
2. $-2^4$
3. $(-5)^3$
4. $(-1)^7$
5. $(-10)^2$
6. $-10^2$

::: corrige
1. $16$
2. $-16$
3. $-125$
4. $-1$
5. $100$
6. $-100$
:::

#### Exercice Fractions et puissances
Calculer.
1. $\left(\dfrac{3}{5}\right)^2$
2. $\dfrac{3^2}{5}$
3. $\left(-\dfrac{1}{2}\right)^3$
4. $\left(-\dfrac{2}{3}\right)^4$

::: corrige
1. $\dfrac{9}{25}$
2. $\dfrac{9}{5}$
3. $-\dfrac{1}{8}$
4. $\dfrac{16}{81}$
:::

### Niveau 3 · Simplifier et calculer

#### Exercice {Échauffement}
Écrire avec des puissances.
1. $2 \times 2 \times 7 \times 7 \times 7$
2. $3 \times 5 \times 3 \times 3 \times 5$
3. $a \times a \times a \times b \times b$
4. $4 \times x \times x \times x$

::: corrige
1. $2^2 \times 7^3$
2. $3^3 \times 5^2$
3. $a^3 b^2$
4. $4x^3$
:::

#### Exercice Compter les facteurs
En revenant à la définition, écrire sous la forme d’une seule puissance.
1. $2^3 \times 2^4$
2. $5^2 \times 5$
3. $\dfrac{3^5}{3^2}$
4. $(4^2)^3$

::: corrige
1. $3$ facteurs, puis $4$ facteurs : $2^7$
2. $2$ facteurs, puis $1$ facteur : $5^3$
3. $\dfrac{3 \times 3 \times 3 \times 3 \times 3}{3 \times 3} = 3 \times 3 \times 3 = 3^3$
4. $4^2 \times 4^2 \times 4^2 = 4^6$
:::

#### Exercice Priorités
Calculer.
1. $A = 3 \times 2^4$
2. $B = 20 - 4^2$
3. $C = (7 - 10)^3$
4. $D = 5^2 - 2 \times 3^2$
5. $E = -3^2 + (-3)^2$
6. $F = \dfrac{2^3 + 1}{3^2}$

::: corrige
1. $A = 3 \times 16 = 48$
2. $B = 20 - 16 = 4$
3. $C = (-3)^3 = -27$
4. $D = 25 - 2 \times 9 = 25 - 18 = 7$
5. $E = -9 + 9 = 0$
6. $F = \dfrac{8 + 1}{9} = \dfrac{9}{9} = 1$
:::

#### Exercice Trouver l’erreur
Hugo a écrit : « $2 \times 5^2 = 10^2 = 100$ ». Expliquer son erreur, puis corriger le calcul.

::: corrige
Hugo a multiplié avant de calculer la puissance, alors que la puissance est prioritaire.
$2 \times 5^2 = 2 \times 25 = 50$
:::

### Niveau 4 · Comme au contrôle

#### Exercice Les bactéries {Contrôle}
Dans une culture, le nombre de bactéries double toutes les heures. Au départ, il y a $1$ bactérie.
1. Combien y a-t-il de bactéries après $1$ h ? $2$ h ? $3$ h ?
2. Écrire sous la forme d’une puissance de $2$ le nombre de bactéries après $10$ h, puis le calculer.
3. Au bout de combien d’heures entières le nombre de bactéries dépasse-t-il $4\,000$ pour la première fois ?

::: corrige
1. $2$ après $1$ h, $4$ après $2$ h et $8$ après $3$ h.
2. $2^{10} = 1\,024$
3. $2^{11} = 2\,048$ et $2^{12} = 4\,096$. C’est au bout de $12$ heures.
:::

#### Exercice Pliage {Contrôle}
Une feuille de papier a une épaisseur de $0{,}1$ mm. À chaque pliage en deux, l’épaisseur double.
1. Quelle est l’épaisseur après $3$ pliages ?
2. Exprimer avec une puissance de $2$ l’épaisseur, en millimètres, après $7$ pliages, puis la calculer.
3. En imaginant que l’on puisse continuer, l’épaisseur dépasserait-elle $1$ m après $14$ pliages ? Justifier.

::: corrige
1. $0{,}1 \times 2 \times 2 \times 2 = 0{,}8$. L’épaisseur est $0{,}8$ mm.
2. $0{,}1 \times 2^7 = 0{,}1 \times 128 = 12{,}8$. L’épaisseur est $12{,}8$ mm.
3. $0{,}1 \times 2^{14} = 0{,}1 \times 16\,384 = 1\,638{,}4$. L’épaisseur serait $1\,638{,}4$ mm, soit environ $1{,}64$ m. Oui, elle dépasserait $1$ m.
:::

#### Exercice Vrai ou faux {Contrôle}
Dire si chaque affirmation est vraie ou fausse. Justifier.
1. $3^2 + 3^2 = 3^4$
2. Le carré d’un nombre relatif est toujours positif ou nul.
3. $2^3 \times 5^3 = 10^3$
4. $(-1)^{2026} = -1$

::: corrige
1. **Faux** : $3^2 + 3^2 = 9 + 9 = 18$ et $3^4 = 81$.
2. **Vrai** : c’est le produit de deux nombres égaux, donc de même signe.
3. **Vrai** : $2^3 \times 5^3 = 8 \times 125 = 1\,000$ et $10^3 = 1\,000$.
4. **Faux** : $2026$ est pair, donc $(-1)^{2026} = 1$.
:::

#### Exercice Défi
1. Calculer $3^1$, $3^2$, $3^3$, $3^4$, $3^5$ et $3^6$, puis observer le chiffre des unités.
2. En déduire le chiffre des unités de $3^{40}$.

::: corrige
1. $3$ ; $9$ ; $27$ ; $81$ ; $243$ ; $729$. Les chiffres des unités sont $3$, $9$, $7$, $1$, puis de nouveau $3$, $9$…
2. Le chiffre des unités se répète tous les $4$ exposants. $40$ est un multiple de $4$ : le chiffre des unités est le même que celui de $3^4$, c’est $1$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Puissances de nombres positifs
Calculer.
1. $7^{2}$
2. $2^{5}$
3. $3^{3}$
4. $10^{4}$
5. $11^{2}$
6. $6^{3}$
7. $8^{1}$
8. $4^{4}$

::: corrige
1. $7 \times 7 = 49$
2. $2 \times 2 \times 2 \times 2 \times 2 = 32$
3. $3 \times 3 \times 3 = 27$
4. $10 \times 10 \times 10 \times 10 = 10\,000$
5. $11 \times 11 = 121$
6. $6 \times 6 \times 6 = 216$
7. $8$
8. $4 \times 4 \times 4 \times 4 = 256$
:::

#### Exercice Puissances de nombres négatifs
Calculer.
1. $(-6)^{2}$
2. $-6^{2}$
3. $(-4)^{3}$
4. $(-2)^{5}$
5. $-5^{2}$
6. $(-10)^{3}$
7. $-2^{5}$
8. $(-1)^{12}$

::: corrige
1. $(-6) \times (-6) = 36$
2. $-(6 \times 6) = -36$
3. $(-4) \times (-4) \times (-4) = -64$
4. $(-2) \times (-2) \times (-2) \times (-2) \times (-2) = -32$
5. $-(5 \times 5) = -25$
6. $(-10) \times (-10) \times (-10) = -1\,000$
7. $-(2 \times 2 \times 2 \times 2 \times 2) = -32$
8. $1$, car l’exposant $12$ est pair.
:::

#### Exercice Puissances de décimaux et de fractions
Calculer.
1. $0{,}1^{2}$
2. $0{,}3^{2}$
3. $1{,}2^{2}$
4. $0{,}2^{3}$
5. $\left(\dfrac{3}{7}\right)^2$
6. $\left(\dfrac{1}{4}\right)^3$
7. $\left(\dfrac{3}{2}\right)^3$
8. $\left(-\dfrac{3}{4}\right)^2$

::: corrige
1. $0{,}1 \times 0{,}1 = 0{,}01$
2. $0{,}3 \times 0{,}3 = 0{,}09$
3. $1{,}2 \times 1{,}2 = 1{,}44$
4. $0{,}2 \times 0{,}2 \times 0{,}2 = 0{,}008$
5. $\dfrac{3}{7} \times \dfrac{3}{7} = \dfrac{9}{49}$
6. $\dfrac{1}{4} \times \dfrac{1}{4} \times \dfrac{1}{4} = \dfrac{1}{64}$
7. $\dfrac{3}{2} \times \dfrac{3}{2} \times \dfrac{3}{2} = \dfrac{27}{8}$
8. $\left(-\dfrac{3}{4}\right) \times \left(-\dfrac{3}{4}\right) = \dfrac{9}{16}$
:::

#### Exercice Une seule puissance
Écrire sous la forme d’une seule puissance.
1. $2^4 \times 2^2$
2. $7^3 \times 7$
3. $3^5 \times 3^2$
4. $\dfrac{5^6}{5^2}$
5. $\dfrac{6^4}{6}$
6. $(2^3)^2$
7. $(3^2)^4$
8. $(-2)^3 \times (-2)^2$

::: corrige
1. $4$ facteurs, puis $2$ facteurs : $2^6$
2. $3$ facteurs, puis $1$ facteur : $7^4$
3. $5$ facteurs, puis $2$ facteurs : $3^7$
4. $\dfrac{5 \times 5 \times 5 \times 5 \times 5 \times 5}{5 \times 5} = 5^4$
5. $\dfrac{6 \times 6 \times 6 \times 6}{6} = 6^3$
6. $2^3 \times 2^3 = 2^6$
7. $3^2 \times 3^2 \times 3^2 \times 3^2 = 3^8$
8. $3$ facteurs, puis $2$ facteurs : $(-2)^5$
:::

#### Exercice Puissances et priorités
Calculer.
1. $5 \times 2^3$
2. $10 + 3^2$
3. $(1 + 4)^2$
4. $4^2 - 3^2$
5. $-2 \times 3^2$
6. $50 - 7^2$
7. $(-2)^3 + 10$
8. $2^5 \div 4^2$

::: corrige
1. $5 \times 8 = 40$
2. $10 + 9 = 19$
3. $5^2 = 25$
4. $16 - 9 = 7$
5. $-2 \times 9 = -18$
6. $50 - 49 = 1$
7. $-8 + 10 = 2$
8. $32 \div 16 = 2$
:::
