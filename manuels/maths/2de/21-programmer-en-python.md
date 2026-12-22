---
titre: Programmer en Python
niveau: 2de
matiere: maths
numero: 21
objectifs: Utiliser des variables et des fonctions | Écrire une instruction conditionnelle | Utiliser les boucles for et while | Comprendre et modifier un programme
---

## Le cours

### 1. Variables et types

::: def
Une **variable** est une étiquette qui désigne une valeur. L’instruction `x = 5` **affecte** la valeur $5$ à la variable `x`. Les principaux types sont :
- `int` : un entier, comme `7` ;
- `float` : un nombre à virgule, comme `2.5` (on écrit un **point**, pas une virgule) ;
- `str` : un texte, comme `"bonjour"` ;
- `bool` : un booléen, `True` (vrai) ou `False` (faux).
:::

::: formule Opérations
| Python | Signification | Exemple |
|:-:|:-:|:-:|
| `+`, `-`, `*`, `/` | les quatre opérations | `7 / 2` donne `3.5` |
| `**` | puissance | `2 ** 3` donne `8` |
| `//` | quotient de la division euclidienne | `17 // 5` donne `3` |
| `%` | reste de la division euclidienne | `17 % 5` donne `2` |
| `==`, `!=` | égal à, différent de | `3 == 4` donne `False` |
| `<=`, `>=` | inférieur ou égal, supérieur ou égal | `2 <= 2` donne `True` |
:::

::: attention
`x = 3` affecte une valeur. `x == 3` pose une question : la réponse est `True` ou `False`.

L’instruction `x = x + 1` n’est pas une équation : elle ajoute $1$ à la valeur de `x`.
:::

### 2. Fonctions

::: def
Une **fonction** regroupe des instructions. Elle reçoit des **arguments** et renvoie un résultat avec `return`.
:::

::: exemple
La fonction suivante calcule l’image de $x$ par $f(x) = x^2 - 3x$.

```
def f(x):
    return x ** 2 - 3 * x
```

`f(5)` renvoie $25 - 15 = 10$.
:::

::: attention
Les instructions de la fonction sont décalées vers la droite : c’est l’**indentation**. Elle est obligatoire, et la ligne qui la précède se termine par deux points.
:::

### 3. Instruction conditionnelle

::: methode Si… alors… sinon
```
def tarif(age):
    if age < 12:
        return 5
    elif age < 18:
        return 8
    else:
        return 11
```

`tarif(10)` renvoie $5$, `tarif(12)` renvoie $8$ et `tarif(40)` renvoie $11$. `elif` signifie « sinon, si ».
:::

### 4. Boucles

::: methode Boucle bornée : for
On l’utilise quand on connaît le nombre de répétitions. `range(n)` donne les entiers de $0$ à $n - 1$. `range(a, b)` donne les entiers de $a$ à $b - 1$.

```
def somme(n):
    s = 0
    for i in range(1, n + 1):
        s = s + i
    return s
```

`somme(4)` renvoie $1 + 2 + 3 + 4 = 10$.
:::

::: methode Boucle non bornée : while
On l’utilise quand on ne connaît pas le nombre de répétitions. La boucle recommence **tant que** la condition est vraie.

```
def seuil(a):
    n = 0
    while 2 ** n < a:
        n = n + 1
    return n
```

`seuil(100)` renvoie le plus petit entier $n$ tel que $2^n \geqslant 100$, c’est-à-dire $7$, car $2^6 = 64$ et $2^7 = 128$.
:::

::: astuce Suivre un programme pas à pas
On note dans un tableau la valeur de chaque variable à chaque étape. C’est la meilleure façon de comprendre un programme ou de trouver une erreur. Pour `somme(4)` :

| `i` | | $1$ | $2$ | $3$ | $4$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| `s` | $0$ | $1$ | $3$ | $6$ | $10$ |
:::

### 5. Hasard

::: methode
La ligne `from random import random, randint` donne accès à deux fonctions :
- `randint(a, b)` donne un entier au hasard entre $a$ et $b$ compris ;
- `random()` donne un nombre au hasard dans $[0 \,;\, 1[$.
:::

## Exercices

### Niveau 1 · Variables et fonctions

#### Exercice {Échauffement}
Quelle est la valeur de `a` et celle de `b` à la fin de chaque programme ?
1. Programme 1

```
a = 5
b = 2 * a
a = a + 3
```

2. Programme 2

```
a = 4
b = 7
a = b
b = a
```

3. Programme 3

```
a = 17 // 3
b = 17 % 3
```

::: corrige
1. `a` vaut $8$ et `b` vaut $10$. La valeur de `b` ne change pas quand `a` change.
2. `a` vaut $7$ et `b` vaut $7$. La valeur $4$ est perdue dès la troisième ligne.
3. $17 = 3 \times 5 + 2$ : `a` vaut $5$ et `b` vaut $2$.
:::

#### Exercice Les types
Donner le type (`int`, `float`, `str` ou `bool`) de chaque valeur.
1. `12`
2. `"12"`
3. `3.0`
4. `5 > 8`
5. `9 / 2`

::: corrige
1. `int`
2. `str` : les guillemets indiquent un texte.
3. `float`
4. `bool` : la valeur est `False`.
5. `float` : la valeur est `4.5`.
:::

#### Exercice Écrire une fonction
Écrire en Python :
1. une fonction `perimetre(L, l)` qui renvoie le périmètre d’un rectangle ;
2. une fonction `g(x)` qui renvoie l’image de $x$ par $g(x) = 2x^2 + 5x - 1$ ;
3. une fonction `prix_final(p, t)` qui renvoie le prix final quand un prix `p` baisse de `t` pour cent.

::: corrige
1. La fonction `perimetre` :

```
def perimetre(L, l):
    return 2 * (L + l)
```

2. La fonction `g` :

```
def g(x):
    return 2 * x ** 2 + 5 * x - 1
```

3. La fonction `prix_final` :

```
def prix_final(p, t):
    return p * (1 - t / 100)
```
:::

### Niveau 2 · Conditions

#### Exercice Lire {Échauffement}
On donne la fonction suivante.

```
def mystere(x):
    if x >= 0:
        return x
    else:
        return -x
```

1. Que renvoient `mystere(4)`, `mystere(-7)` et `mystere(0)` ?
2. Quelle fonction mathématique reconnaît-on ?

::: corrige
1. $4$ ; $7$ ; $0$
2. La fonction valeur absolue.
:::

#### Exercice Divisible ou non
1. Compléter la fonction pour qu’elle renvoie `True` si `a` est un multiple de `b`, et `False` sinon.

```
def multiple(a, b):
    if a % b == ...:
        return ...
    else:
        return ...
```

2. Que renvoie `multiple(91, 7)` ?

::: corrige
1. `a` est un multiple de `b` quand le reste de la division euclidienne est nul.

```
def multiple(a, b):
    if a % b == 0:
        return True
    else:
        return False
```

2. $91 = 7 \times 13$ : la fonction renvoie `True`.
:::

#### Exercice Le parking
Un parking est gratuit pendant la première heure. Ensuite, le prix est de $2$ € par heure entamée au-delà de la première, avec un maximum de $14$ €. `h` est un nombre entier d’heures, supérieur ou égal à $1$.
1. Quel est le prix pour $1$ h ? $4$ h ? $10$ h ?
2. Écrire une fonction `parking(h)` qui renvoie le prix en euros.

::: corrige
1. $1$ h : $0$ €. $4$ h : $2 \times 3 = 6$ €. $10$ h : $2 \times 9 = 18$, donc on paie le maximum, $14$ €.
2. Une solution :

```
def parking(h):
    p = 2 * (h - 1)
    if p > 14:
        return 14
    else:
        return p
```
:::

### Niveau 3 · Boucles

#### Exercice Pas à pas {Échauffement}
Pour chaque fonction, faire un tableau des valeurs des variables, puis donner la valeur renvoyée.
1. `f1(4)`

```
def f1(n):
    p = 1
    for i in range(1, n + 1):
        p = p * i
    return p
```

2. `f2(50)`

```
def f2(a):
    n = 0
    while n ** 2 < a:
        n = n + 1
    return n
```

::: corrige
1. `p` prend les valeurs suivantes.

| `i` | | $1$ | $2$ | $3$ | $4$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| `p` | $1$ | $1$ | $2$ | $6$ | $24$ |

   `f1(4)` renvoie $24$.

2. `n` augmente de $1$ tant que $n^2 < 50$. $7^2 = 49 < 50$, donc on continue ; $8^2 = 64 \geqslant 50$, donc on s’arrête. `f2(50)` renvoie $8$.
:::

#### Exercice Combien de tours ?
Combien de fois l’instruction `print("Bonjour")` est-elle exécutée ?
1. Programme 1

```
for i in range(10):
    print("Bonjour")
```

2. Programme 2

```
for i in range(3, 8):
    print("Bonjour")
```

3. Programme 3

```
x = 20
while x > 5:
    print("Bonjour")
    x = x - 4
```

::: corrige
1. $10$ fois : `i` va de $0$ à $9$.
2. $5$ fois : `i` prend les valeurs $3$, $4$, $5$, $6$ et $7$.
3. `x` vaut $20$, $16$, $12$, $8$, puis $4$. La boucle s’exécute pour $20$, $16$, $12$ et $8$ : $4$ fois.
:::

#### Exercice Trouver l’erreur
On veut calculer la somme des carrés des entiers de $1$ à $n$. Chaque programme contient une erreur. La trouver et la corriger.
1. Version 1

```
def carres(n):
    s = 0
    for i in range(1, n):
        s = s + i ** 2
    return s
```

2. Version 2

```
def carres(n):
    for i in range(1, n + 1):
        s = 0
        s = s + i ** 2
    return s
```

3. Version 3

```
def carres(n):
    s = 0
    for i in range(1, n + 1):
        s = s + i ** 2
        return s
```

::: corrige
1. `range(1, n)` s’arrête à $n - 1$. Il faut écrire `range(1, n + 1)`.
2. `s` est remise à $0$ à chaque tour. Il faut écrire `s = 0` avant la boucle.
3. `return` est dans la boucle : la fonction s’arrête dès le premier tour. Il faut décaler `return s` vers la gauche, au niveau de `for`.
:::

### Niveau 4 · Problèmes

#### Exercice Le nénuphar
Un nénuphar couvre $1{,}5$ m² d’un étang de $200$ m². Sa surface double chaque semaine.
1. Écrire une fonction `semaines()` qui renvoie le nombre de semaines nécessaires pour que le nénuphar couvre tout l’étang.
2. Quelle valeur renvoie-t-elle ?

::: corrige
1. Une solution :

```
def semaines():
    s = 1.5
    n = 0
    while s < 200:
        s = 2 * s
        n = n + 1
    return n
```

2. `s` prend les valeurs $1{,}5$ ; $3$ ; $6$ ; $12$ ; $24$ ; $48$ ; $96$ ; $192$ ; $384$. Il faut $8$ semaines : la fonction renvoie $8$.
:::

#### Exercice Encadrer un nombre par balayage {Algorithmique}
La fonction `balayage` cherche une valeur approchée du nombre positif dont le carré est `a`.

```
def balayage(a, pas):
    x = 0
    while x ** 2 < a:
        x = x + pas
    return x
```

1. Que renvoie `balayage(10, 1)` ?
2. En déduire un encadrement de $\sqrt{10}$ par deux entiers consécutifs.
3. `balayage(10, 0.1)` affiche une valeur très proche de $3{,}2$. Quel encadrement de $\sqrt{10}$ obtient-on ?
4. Pourquoi l’affichage n’est-il pas toujours exactement $3{,}2$ ?

::: corrige
1. `x` prend les valeurs $0$, $1$, $2$, $3$, $4$. $3^2 = 9 < 10$ et $4^2 = 16 \geqslant 10$ : la fonction renvoie $4$.
2. $3 < \sqrt{10} < 4$
3. $3{,}1 < \sqrt{10} < 3{,}2$. On vérifie : $3{,}1^2 = 9{,}61$ et $3{,}2^2 = 10{,}24$.
4. L’ordinateur calcule avec des valeurs approchées des nombres à virgule : de petites erreurs s’ajoutent à chaque tour.
:::

#### Exercice La dichotomie {Algorithmique}
On cherche une valeur approchée de $\sqrt{2}$ en coupant à chaque étape un intervalle en deux.

```
def dichotomie(n):
    a = 1
    b = 2
    for i in range(n):
        m = (a + b) / 2
        if m ** 2 < 2:
            a = m
        else:
            b = m
    return a, b
```

1. Pourquoi $\sqrt{2}$ est-il dans l’intervalle $[1 \,;\, 2]$ ?
2. Recopier et compléter le tableau pour `n = 3`.

| Étape | `m` | $m^2 < 2$ ? | `a` | `b` |
|:-:|:-:|:-:|:-:|:-:|
| Départ | | | $1$ | $2$ |
| $1$ | $1{,}5$ | non | $1$ | $1{,}5$ |
| $2$ | | | | |
| $3$ | | | | |

3. Quelle est l’amplitude de l’intervalle après $3$ étapes ? après $10$ étapes ?

::: corrige
1. $1^2 = 1$ et $2^2 = 4$. Comme $1 < 2 < 4$, on a $1 < \sqrt{2} < 2$.
2. Le tableau :

| Étape | `m` | $m^2 < 2$ ? | `a` | `b` |
|:-:|:-:|:-:|:-:|:-:|
| Départ | | | $1$ | $2$ |
| $1$ | $1{,}5$ | non | $1$ | $1{,}5$ |
| $2$ | $1{,}25$ | oui | $1{,}25$ | $1{,}5$ |
| $3$ | $1{,}375$ | oui | $1{,}375$ | $1{,}5$ |

3. L’amplitude est divisée par $2$ à chaque étape. Après $3$ étapes : $\dfrac{1}{2^3} = 0{,}125$. Après $10$ étapes : $\dfrac{1}{2^{10}} = \dfrac{1}{1\,024} \approx 0{,}001$.
:::

#### Exercice Longueur d’une courbe {Algorithmique}
On veut une valeur approchée de la longueur de la parabole d’équation $y = x^2$ entre $x = 0$ et $x = 1$. On la remplace par $n$ segments.

```
from math import sqrt

def f(x):
    return x ** 2

def longueur(n):
    L = 0
    for i in range(n):
        x1 = i / n
        x2 = (i + 1) / n
        L = L + sqrt((x2 - x1) ** 2 + (f(x2) - f(x1)) ** 2)
    return L
```

1. Que calcule l’expression `sqrt((x2 - x1) ** 2 + (f(x2) - f(x1)) ** 2)` ?
2. Calculer à la main `longueur(1)`. Donner la valeur exacte.
3. Calculer `longueur(2)`, arrondi au millième.
4. Comment obtenir une meilleure valeur approchée ?

<figure class="fig"><svg viewBox="0 0 216 196" width="216" height="196" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="172.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="118.0" y1="12.0" x2="118.0" y2="172.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="198.0" y1="12.0" x2="198.0" y2="172.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="172.0" x2="198.0" y2="172.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="92.0" x2="198.0" y2="92.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="198.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="172.0" x2="207.0" y2="172.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="172.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M202.0 168.0L208.0 172.0L202.0 176.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,172.0 38.7,172.0 39.3,172.0 40.0,172.0 40.7,172.0 41.3,171.9 42.0,171.9 42.7,171.9 43.3,171.8 44.0,171.8 44.7,171.7 45.3,171.7 46.0,171.6 46.7,171.5 47.3,171.5 48.0,171.4 48.7,171.3 49.3,171.2 50.0,171.1 50.7,171.0 51.3,170.9 52.0,170.8 52.7,170.7 53.3,170.5 54.0,170.4 54.7,170.3 55.3,170.1 56.0,170.0 56.7,169.8 57.3,169.7 58.0,169.5 58.7,169.3 59.3,169.2 60.0,169.0 60.7,168.8 61.3,168.6 62.0,168.4 62.7,168.2 63.3,168.0 64.0,167.8 64.7,167.6 65.3,167.3 66.0,167.1 66.7,166.9 67.3,166.6 68.0,166.4 68.7,166.1 69.3,165.9 70.0,165.6 70.7,165.3 71.3,165.1 72.0,164.8 72.7,164.5 73.3,164.2 74.0,163.9 74.7,163.6 75.3,163.3 76.0,163.0 76.7,162.7 77.3,162.3 78.0,162.0 78.7,161.7 79.3,161.3 80.0,161.0 80.7,160.6 81.3,160.3 82.0,159.9 82.7,159.5 83.3,159.2 84.0,158.8 84.7,158.4 85.3,158.0 86.0,157.6 86.7,157.2 87.3,156.8 88.0,156.4 88.7,156.0 89.3,155.5 90.0,155.1 90.7,154.7 91.3,154.2 92.0,153.8 92.7,153.3 93.3,152.9 94.0,152.4 94.7,151.9 95.3,151.5 96.0,151.0 96.7,150.5 97.3,150.0 98.0,149.5 98.7,149.0 99.3,148.5 100.0,148.0 100.7,147.5 101.3,146.9 102.0,146.4 102.7,145.9 103.3,145.3 104.0,144.8 104.7,144.2 105.3,143.7 106.0,143.1 106.7,142.5 107.3,142.0 108.0,141.4 108.7,140.8 109.3,140.2 110.0,139.6 110.7,139.0 111.3,138.4 112.0,137.8 112.7,137.2 113.3,136.5 114.0,135.9 114.7,135.3 115.3,134.6 116.0,134.0 116.7,133.3 117.3,132.7 118.0,132.0 118.7,131.3 119.3,130.7 120.0,130.0 120.7,129.3 121.3,128.6 122.0,127.9 122.7,127.2 123.3,126.5 124.0,125.8 124.7,125.1 125.3,124.3 126.0,123.6 126.7,122.9 127.3,122.1 128.0,121.4 128.7,120.6 129.3,119.9 130.0,119.1 130.7,118.3 131.3,117.6 132.0,116.8 132.7,116.0 133.3,115.2 134.0,114.4 134.7,113.6 135.3,112.8 136.0,112.0 136.7,111.2 137.3,110.3 138.0,109.5 138.7,108.7 139.3,107.8 140.0,107.0 140.7,106.1 141.3,105.3 142.0,104.4 142.7,103.5 143.3,102.7 144.0,101.8 144.7,100.9 145.3,100.0 146.0,99.1 146.7,98.2 147.3,97.3 148.0,96.4 148.7,95.5 149.3,94.5 150.0,93.6 150.7,92.7 151.3,91.7 152.0,90.8 152.7,89.8 153.3,88.9 154.0,87.9 154.7,86.9 155.3,86.0 156.0,85.0 156.7,84.0 157.3,83.0 158.0,82.0 158.7,81.0 159.3,80.0 160.0,79.0 160.7,78.0 161.3,76.9 162.0,75.9 162.7,74.9 163.3,73.8 164.0,72.8 164.7,71.7 165.3,70.7 166.0,69.6 166.7,68.5 167.3,67.5 168.0,66.4 168.7,65.3 169.3,64.2 170.0,63.1 170.7,62.0 171.3,60.9 172.0,59.8 172.7,58.7 173.3,57.5 174.0,56.4 174.7,55.3 175.3,54.1 176.0,53.0 176.7,51.8 177.3,50.7 178.0,49.5 178.7,48.3 179.3,47.2 180.0,46.0 180.7,44.8 181.3,43.6 182.0,42.4 182.7,41.2 183.3,40.0 184.0,38.8 184.7,37.6 185.3,36.3 186.0,35.1 186.7,33.9 187.3,32.6 188.0,31.4 188.7,30.1 189.3,28.9 190.0,27.6 190.7,26.3 191.3,25.1 192.0,23.8 192.7,22.5 193.3,21.2 194.0,19.9 194.7,18.6 195.3,17.3 196.0,16.0 196.7,14.7 197.3,13.3 198.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="38.0,172.0 118.0,132.0 198.0,12.0" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="186.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="118.0" y="186.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="198.0" y="186.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="96.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><circle cx="38.0" cy="172.0" r="3.4" fill="#0A0F1F"/><circle cx="118.0" cy="132.0" r="3.4" fill="#0A0F1F"/><circle cx="198.0" cy="12.0" r="3.4" fill="#0A0F1F"/></svg></figure>


::: corrige
1. La distance entre les points de la courbe d’abscisses `x1` et `x2`, c’est-à-dire la longueur d’un segment.
2. Un seul segment, de $(0 \,;\, 0)$ à $(1 \,;\, 1)$ : $\sqrt{1^2 + 1^2} = \sqrt{2}$.
3. Deux segments : de $(0 \,;\, 0)$ à $(0{,}5 \,;\, 0{,}25)$, puis à $(1 \,;\, 1)$. $\sqrt{0{,}5^2 + 0{,}25^2} + \sqrt{0{,}5^2 + 0{,}75^2} = \sqrt{0{,}312\,5} + \sqrt{0{,}812\,5} \approx 1{,}460$.
4. On prend une valeur de $n$ plus grande : les segments sont plus proches de la courbe.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Que renvoie `h(3)`, puis `h(-2)` ?

```
def h(x):
    if x > 0:
        return 10 / x
    else:
        return x ** 2 + 1
```

2. Que renvoie `s(5)` ?

```
def s(n):
    t = 0
    for i in range(n):
        t = t + 2 * i
    return t
```

3. On place $500$ € à $3$ % par an : chaque année, la somme augmente de $3$ %. Écrire une fonction `duree(objectif)` qui renvoie le nombre d’années nécessaires pour que la somme atteigne ou dépasse `objectif`.

::: corrige
1. `h(3)` renvoie $\dfrac{10}{3}$, soit environ $3{,}33$. `h(-2)` renvoie $(-2)^2 + 1 = 5$.
2. `i` prend les valeurs $0$, $1$, $2$, $3$ et $4$ : $0 + 2 + 4 + 6 + 8 = 20$. La fonction renvoie $20$.
3. Une solution :

```
def duree(objectif):
    s = 500
    n = 0
    while s < objectif:
        s = s * 1.03
        n = n + 1
    return n
```
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Que renvoient `prix(8)`, `prix(10)` et `prix(12)` ?

```
def prix(n):
    if n < 10:
        return 5 * n
    else:
        return 4 * n
```

2. Que renvoie `mystere(23, 5)` ? Que calcule cette fonction pour deux entiers strictement positifs ?

```
def mystere(a, b):
    q = 0
    while a >= b:
        a = a - b
        q = q + 1
    return q, a
```

3. Écrire une fonction `somme3(n)` qui renvoie la somme $3 + 6 + 9 + \ldots + 3n$. Que renvoie `somme3(4)` ?

::: corrige
1. `prix(8)` renvoie $40$ ; `prix(10)` renvoie $40$, car $10$ n’est pas strictement inférieur à $10$ ; `prix(12)` renvoie $48$.
2. `a` prend les valeurs $23$, $18$, $13$, $8$, $3$, et `q` prend les valeurs $0$, $1$, $2$, $3$, $4$. La fonction renvoie `(4, 3)`. Elle calcule le quotient et le reste de la division euclidienne de `a` par `b`.
3. Une solution :

```
def somme3(n):
    s = 0
    for i in range(1, n + 1):
        s = s + 3 * i
    return s
```

   `somme3(4)` renvoie $3 + 6 + 9 + 12 = 30$.
:::

#### Exercice Défi : la suite de Syracuse {Approfondissement}
On part d’un entier strictement positif. S’il est pair, on le divise par $2$. S’il est impair, on le multiplie par $3$ et on ajoute $1$. On recommence jusqu’à obtenir $1$.
1. Écrire la liste des nombres obtenus en partant de $6$.
2. Écrire une fonction `etapes(n)` qui renvoie le nombre d’étapes nécessaires pour arriver à $1$. Vérifier avec $6$.

::: corrige
1. $6$ ; $3$ ; $10$ ; $5$ ; $16$ ; $8$ ; $4$ ; $2$ ; $1$
2. Une solution :

```
def etapes(n):
    c = 0
    while n != 1:
        if n % 2 == 0:
            n = n // 2
        else:
            n = 3 * n + 1
        c = c + 1
    return c
```

   `etapes(6)` renvoie $8$. Personne n’a encore réussi à démontrer que l’on arrive toujours à $1$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Valeur finale
Donner la valeur de `x` après l’exécution des instructions, écrites les unes à la suite des autres.
1. `x = 4` puis `x = x ** 2 + 7`
2. `x = 3` puis `x = x ** 2 + 4`
3. `x = 10` puis `y = x + 4` puis `x = x * y`
4. `x = 31 // 5` puis `x = x ** 2`
5. `x = 3` puis `x = x ** 2 + 9`
6. `a = 4` puis `x = a + 7` puis `a = 3` puis `x = x + a`
7. `a = 4` puis `x = a + 2` puis `a = 3` puis `x = x + a`
8. `x = 2` puis `x = x ** 2 + 1`
9. `a = 7` puis `x = a + 1` puis `a = 4` puis `x = x + a`
10. `x = 26 % 3` puis `x = x + 8`

::: corrige
1. `x` vaut $23$
2. `x` vaut $13$
3. `x` vaut $140$
4. `x` vaut $36$
5. `x` vaut $18$
6. `x` vaut $14$
7. `x` vaut $9$
8. `x` vaut $5$
9. `x` vaut $12$
10. `x` vaut $10$
:::
