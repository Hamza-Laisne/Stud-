---
titre: Algorithmique : les listes en Python
niveau: 1re spécialité
matiere: maths
numero: 16
objectifs: Créer une liste de trois façons | Utiliser les indices | Parcourir une liste | Utiliser les listes dans un problème de maths
---

## Le cours

### 1. Rappels : fonctions, tests et boucles

::: rappel
```
def f(x):              # une fonction : elle renvoie un résultat
    if x >= 0:         # un test
        return x
    else:
        return -x

for k in range(5):     # boucle bornée : k vaut 0, 1, 2, 3, 4
    print(k)

n = 0
while 2 ** n < 1000:   # boucle non bornée : tant que la condition est vraie
    n = n + 1
```
`range(a, b)` donne les entiers de `a` à `b - 1` : le dernier nombre n’est jamais pris.
:::

### 2. Créer une liste

::: def
Une **liste** est une suite ordonnée d’éléments, écrits entre crochets et séparés par des virgules.
:::

::: methode Trois façons de créer une liste
**En extension** : on écrit tous les éléments.
```
L = [3, 7, 1, 7]
```
**Par ajouts successifs** : on part d’une liste vide et on ajoute les éléments à la fin avec `append`.
```
L = []
for k in range(5):
    L.append(k ** 2)
```
**En compréhension** : on décrit les éléments, comme pour un ensemble.
```
L = [k ** 2 for k in range(5)]
```
Les deux derniers programmes donnent la même liste : `[0, 1, 4, 9, 16]`.
:::

On peut ajouter une condition dans une liste en compréhension :
```
pairs = [k for k in range(10) if k % 2 == 0]     # [0, 2, 4, 6, 8]
```
`k % 2` est le reste de la division euclidienne de `k` par $2$.

### 3. Indices et modifications

::: prop
Les éléments d’une liste sont numérotés **à partir de $0$**. Pour `L = [3, 7, 1, 7]` :

| Élément | $3$ | $7$ | $1$ | $7$ |
|---|---|---|---|---|
| Indice | $0$ | $1$ | $2$ | $3$ |

- `L[0]` est le premier élément et `L[2]` est le troisième.
- `len(L)` est le nombre d’éléments, ici $4$. Le dernier élément est `L[len(L) - 1]`, que l’on peut aussi écrire `L[-1]`.
:::

| Instruction | Effet |
|---|---|
| `L[1] = 5` | remplace l’élément d’indice $1$ par $5$ |
| `L.append(8)` | ajoute $8$ à la fin |
| `L.remove(7)` | supprime le premier élément égal à $7$ |
| `del L[0]` | supprime l’élément d’indice $0$ |
| `7 in L` | vaut `True` si $7$ est dans la liste, `False` sinon |

::: attention
Une liste de $4$ éléments a pour indices $0$, $1$, $2$ et $3$. Avec `L[4]`, le programme s’arrête avec le message `IndexError`.
:::

### 4. Parcourir une liste

::: methode Deux façons de parcourir une liste
**Sur les éléments**, quand la position ne sert pas :
```
def somme(L):
    s = 0
    for x in L:
        s = s + x
    return s
```
**Sur les indices**, quand on a besoin de la position :
```
def croissante(L):
    for i in range(len(L) - 1):
        if L[i + 1] < L[i]:
            return False
    return True
```
:::

::: astuce
`sum(L)`, `max(L)` et `min(L)` donnent directement la somme, le plus grand et le plus petit élément. Il faut aussi savoir écrire ces fonctions soi-même.
:::

### 5. Exemple : les termes d’une suite

::: exemple
$u_0 = 5$ et $u_{n+1} = 0{,}8u_n + 3$. La fonction suivante renvoie la liste des termes de $u_0$ à $u_n$.
```
def termes(n):
    u = 5
    L = [u]
    for k in range(n):
        u = 0.8 * u + 3
        L.append(u)
    return L
```
La liste contient $n + 1$ termes, et `termes(n)[k]` est $u_k$.
:::

## Exercices

### Niveau 1 · Créer et lire une liste

#### Exercice {Échauffement}
`L = [4, 9, 2, 9, 6]`. Donner la valeur de :
1. `L[0]`
2. `L[3]`
3. `len(L)`
4. `L[-1]`
5. `L[1] + L[2]`
6. `5 in L`

::: corrige
1. $4$
2. $9$
3. $5$
4. $6$
5. $9 + 2 = 11$
6. `False`
:::

#### Exercice En compréhension {Échauffement}
Écrire la liste obtenue.
1. `[2 * k for k in range(6)]`
2. `[k + 1 for k in range(4)]`
3. `[k ** 2 for k in range(1, 6)]`
4. `[k for k in range(20) if k % 6 == 0]`

::: corrige
1. `[0, 2, 4, 6, 8, 10]`
2. `[1, 2, 3, 4]`
3. `[1, 4, 9, 16, 25]`
4. `[0, 6, 12, 18]`
:::

#### Exercice Dans l’autre sens
Écrire une liste en compréhension qui donne :
1. les entiers de $1$ à $50$ ;
2. les dix premiers multiples de $7$, en commençant par $0$ ;
3. les nombres impairs compris entre $0$ et $30$ ;
4. les cubes des entiers de $0$ à $8$.

::: corrige
D’autres réponses sont possibles.
1. `[k for k in range(1, 51)]`
2. `[7 * k for k in range(10)]`
3. `[2 * k + 1 for k in range(15)]`
4. `[k ** 3 for k in range(9)]`
:::

#### Exercice Pas à pas
Quelle est la liste `L` à la fin de ce programme ? Donner son contenu après chaque instruction.
```
L = [1, 5, 8]
L.append(5)
L[0] = 3
L.remove(5)
del L[1]
```

::: corrige
- Après `L.append(5)` : `[1, 5, 8, 5]`
- Après `L[0] = 3` : `[3, 5, 8, 5]`
- Après `L.remove(5)` : `[3, 8, 5]` (seul le premier $5$ est supprimé)
- Après `del L[1]` : `[3, 5]`
:::

### Niveau 2 · Parcourir une liste

#### Exercice Que fait cette fonction ? {Échauffement}
```
def mystere(L):
    c = 0
    for x in L:
        if x > 10:
            c = c + 1
    return c
```
1. Que renvoie `mystere([12, 7, 10, 25, 11])` ?
2. Que fait cette fonction en général ?

::: corrige
1. $3$ : les nombres $12$, $25$ et $11$ sont strictement supérieurs à $10$.
2. Elle renvoie le nombre d’éléments de la liste strictement supérieurs à $10$.
:::

#### Exercice La moyenne
1. Écrire une fonction `moyenne(L)` qui renvoie la moyenne des nombres d’une liste non vide, sans utiliser `sum`.
2. Écrire une fonction `au_dessus(L)` qui renvoie la liste des éléments strictement supérieurs à la moyenne.
3. Que renvoie `au_dessus([8, 12, 15, 9])` ?

::: corrige
1. Par exemple :
```
def moyenne(L):
    s = 0
    for x in L:
        s = s + x
    return s / len(L)
```
2. Par exemple :
```
def au_dessus(L):
    m = moyenne(L)
    return [x for x in L if x > m]
```
3. La moyenne est $\dfrac{44}{4} = 11$ : la fonction renvoie `[12, 15]`.
:::

#### Exercice Le maximum
Voici une fonction incomplète qui renvoie le plus grand élément d’une liste non vide.
```
def maximum(L):
    m = L[0]
    for x in L:
        if ...:
            m = ...
    return m
```
1. Compléter la fonction.
2. Pourquoi commence-t-on avec `m = L[0]` et non avec `m = 0` ?
3. Modifier la fonction pour qu’elle renvoie l’indice du plus grand élément. S’il y en a plusieurs, elle renverra le premier indice.

::: corrige
1. `if x > m:` puis `m = x`.
2. Si tous les nombres de la liste étaient négatifs, on renverrait $0$, qui n’est pas dans la liste.
3. On parcourt les indices :
```
def indice_max(L):
    i = 0
    for k in range(len(L)):
        if L[k] > L[i]:
            i = k
    return i
```
:::

#### Exercice Trouver les erreurs
Chaque fonction devrait renvoyer la somme des éléments d’une liste. Trouver l’erreur et la corriger.

**Fonction 1**
```
def somme1(L):
    s = 0
    for i in range(1, len(L)):
        s = s + L[i]
    return s
```

**Fonction 2**
```
def somme2(L):
    s = 0
    for x in L:
        s = s + x
        return s
```

::: corrige
- Fonction 1 : la boucle commence à l’indice $1$, donc le premier élément est oublié. Il faut écrire `range(len(L))`.
- Fonction 2 : `return` est dans la boucle, donc la fonction s’arrête au premier élément. Il faut aligner `return s` avec `for`.
:::

### Niveau 3 · Listes et mathématiques

#### Exercice Tableau de valeurs {Échauffement}
1. Écrire une fonction `f(x)` qui renvoie $x^2 - 3x + 1$.
2. Écrire en compréhension la liste des images par $f$ des entiers de $-2$ à $4$.
3. Donner le contenu de cette liste.

::: corrige
1. Par exemple :
```
def f(x):
    return x ** 2 - 3 * x + 1
```
2. `[f(x) for x in range(-2, 5)]`
3. `[11, 5, 1, -1, -1, 1, 5]`
:::

#### Exercice Termes d’une suite
$u_0 = 2$ et, pour tout entier naturel $n$, $u_{n+1} = 3u_n - 1$.
1. Écrire une fonction `suite(n)` qui renvoie la liste $[u_0, u_1, \dots, u_n]$.
2. Que renvoie `suite(4)` ?
3. Quelle instruction permet d’obtenir la somme $u_0 + u_1 + \dots + u_{10}$ ?

::: corrige
1. Par exemple :
```
def suite(n):
    u = 2
    L = [u]
    for k in range(n):
        u = 3 * u - 1
        L.append(u)
    return L
```
2. `[2, 5, 14, 41, 122]`
3. `sum(suite(10))`
:::

#### Exercice La suite de Fibonacci
La suite de Fibonacci est définie par $F_0 = 0$, $F_1 = 1$ et, pour tout entier naturel $n$, $F_{n+2} = F_{n+1} + F_n$.
1. Compléter la fonction, qui renvoie la liste des termes de $F_0$ à $F_n$, pour $n \geqslant 1$.
```
def fibonacci(n):
    F = [0, 1]
    for k in range(2, n + 1):
        F.append(...)
    return F
```
2. Que renvoie `fibonacci(10)` ?

::: corrige
1. `F.append(F[k - 1] + F[k - 2])`
2. `[0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55]`
:::

#### Exercice Simuler des lancers de dé
1. Écrire, en compréhension, une liste qui simule $100$ lancers d’un dé équilibré. On a déjà écrit `from random import randint`.
2. Écrire une fonction `frequence(L, a)` qui renvoie la fréquence de la valeur `a` dans la liste `L`.
3. De quelle valeur `frequence(L, 6)` se rapproche-t-elle quand on simule un très grand nombre de lancers ?

::: corrige
1. `[randint(1, 6) for k in range(100)]`
2. Par exemple :
```
def frequence(L, a):
    c = 0
    for x in L:
        if x == a:
            c = c + 1
    return c / len(L)
```
3. De $\dfrac{1}{6} \approx 0{,}167$, la probabilité d’obtenir $6$.
:::

### Niveau 4 · Problèmes

#### Exercice Le crible d’Ératosthène
On cherche les nombres premiers inférieurs ou égaux à $n$.
1. Écrire une fonction `diviseurs(n)` qui renvoie la liste des diviseurs positifs d’un entier $n \geqslant 1$.
2. Que renvoie `diviseurs(12)` ?
3. Comment reconnaître un nombre premier avec cette liste ? En déduire une fonction `premiers(n)` qui renvoie la liste des nombres premiers inférieurs ou égaux à $n$.
4. Le crible d’Ératosthène est plus rapide : on écrit les entiers de $2$ à $n$, puis on barre les multiples de $2$ sauf $2$, puis les multiples de $3$ sauf $3$, et ainsi de suite. Dans la fonction suivante, à quoi sert la liste `P` ?
```
def crible(n):
    P = [True] * (n + 1)
    P[0] = False
    P[1] = False
    for k in range(2, n + 1):
        if P[k]:
            for m in range(2 * k, n + 1, k):
                P[m] = False
    return [k for k in range(n + 1) if P[k]]
```

::: corrige
1. Par exemple :
```
def diviseurs(n):
    return [d for d in range(1, n + 1) if n % d == 0]
```
2. `[1, 2, 3, 4, 6, 12]`
3. Un nombre est premier s’il a exactement deux diviseurs :
```
def premiers(n):
    return [k for k in range(1, n + 1) if len(diviseurs(k)) == 2]
```
4. `P[k]` indique si l’entier `k` n’est pas barré : `True` s’il ne l’est pas, `False` s’il l’est. À la fin, les entiers non barrés sont les nombres premiers. (`[True] * (n + 1)` crée une liste de $n + 1$ éléments égaux à `True`, et `range(2 * k, n + 1, k)` avance de `k` en `k`.)
:::

#### Exercice Espérance et variance
`X` est la liste des valeurs d’une variable aléatoire et `P` est la liste des probabilités correspondantes, dans le même ordre.
1. Écrire une fonction `esperance(X, P)`.
2. Écrire une fonction `variance(X, P)` qui utilise la première.
3. Calculer à la main ce que renvoie `esperance([-1, 0, 4], [0.5, 0.25, 0.25])`, puis la variance.

::: corrige
1. Par exemple :
```
def esperance(X, P):
    e = 0
    for i in range(len(X)):
        e = e + P[i] * X[i]
    return e
```
2. Par exemple :
```
def variance(X, P):
    m = esperance(X, P)
    v = 0
    for i in range(len(X)):
        v = v + P[i] * (X[i] - m) ** 2
    return v
```
3. $E(X) = -0{,}5 + 0 + 1 = 0{,}5$. $V(X) = 0{,}5 \times 1 + 0{,}25 \times 16 - 0{,}5^2 = 4{,}5 - 0{,}25 = 4{,}25$.
:::

#### Exercice Fréquence des lettres
Une chaîne de caractères se parcourt comme une liste. Voici une fonction :
```
def compte(texte):
    alphabet = "abcdefghijklmnopqrstuvwxyz"
    L = [0] * 26
    for c in texte:
        for i in range(26):
            if c == alphabet[i]:
                L[i] = L[i] + 1
    return L
```
1. Que contient la liste `L` au début ?
2. Dans `compte("banane")`, quelles sont les valeurs de `L[0]`, `L[1]`, `L[4]` et `L[13]` ?
3. À quoi peut servir cette fonction pour décoder un message où chaque lettre a été remplacée par une autre, si on sait que « e » est la lettre la plus fréquente en français ?

::: corrige
1. $26$ zéros, un par lettre de l’alphabet.
2. Les indices $0$, $1$, $4$ et $13$ correspondent aux lettres a, b, e et n : $2$, $1$, $1$ et $2$.
3. On cherche la lettre la plus fréquente du message codé : si le message est assez long, elle remplace probablement le « e ».
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. `L = [5, 1, 8, 3]`. Donner `L[2]`, `len(L)` et la liste après `L.append(1)` puis `L.remove(1)`.
2. Écrire la liste obtenue avec `[3 * k - 1 for k in range(5)]`.
3. Écrire en compréhension la liste des entiers de $1$ à $100$ qui sont divisibles par $4$.
4. Écrire une fonction `positifs(L)` qui renvoie le nombre d’éléments strictement positifs de la liste `L`.
5. $u_0 = 100$ et $u_{n+1} = 0{,}9u_n + 5$. Écrire une fonction qui renvoie la liste des termes de $u_0$ à $u_n$.

::: corrige
1. `L[2]` vaut $8$, `len(L)` vaut $4$. Après `append`, la liste est `[5, 1, 8, 3, 1]`. Après `remove`, elle est `[5, 8, 3, 1]`.
2. `[-1, 2, 5, 8, 11]`
3. `[k for k in range(1, 101) if k % 4 == 0]`
4. Par exemple :
```
def positifs(L):
    c = 0
    for x in L:
        if x > 0:
            c = c + 1
    return c
```
5. Par exemple :
```
def termes(n):
    u = 100
    L = [u]
    for k in range(n):
        u = 0.9 * u + 5
        L.append(u)
    return L
```
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Une liste `T` contient les températures relevées à midi pendant une semaine : `T = [12, 15, 9, 14, 18, 17, 13]`. Le premier relevé est celui du lundi.
1. Quel jour correspond à `T[4]` ? Quelle était la température ?
2. Que renvoie `[t for t in T if t >= 14]` ?
3. Écrire une fonction `ecarts(T)` qui renvoie la liste des écarts entre deux jours consécutifs (température du lendemain moins température du jour).
4. Que renvoie `ecarts(T)` pour cette semaine ?
5. On écrit `max(ecarts(T))`. Que donne cette instruction et comment l’interpréter ?

::: corrige
1. Le vendredi : `T[4]` est le cinquième élément, $18$ °C.
2. `[15, 14, 18, 17]`
3. Par exemple :
```
def ecarts(T):
    return [T[i + 1] - T[i] for i in range(len(T) - 1)]
```
4. `[3, -6, 5, 4, -1, -4]`
5. $5$ : la plus forte hausse d’un jour au lendemain a été de $5$ °C, entre le mercredi et le jeudi.
:::

#### Exercice Défi : trier une liste {Approfondissement}
Voici un algorithme de tri :
```
def tri(L):
    n = len(L)
    for i in range(n - 1):
        k = i
        for j in range(i + 1, n):
            if L[j] < L[k]:
                k = j
        L[i], L[k] = L[k], L[i]     # on échange les deux éléments
    return L
```
1. Exécuter cette fonction à la main avec `L = [7, 3, 9, 1]`. Écrire la liste après chaque passage dans la première boucle.
2. À quoi sert la seconde boucle ?
3. Combien de comparaisons `L[j] < L[k]` l’algorithme fait-il pour une liste de $n$ éléments ? Calculer ce nombre pour $n = 1\,000$.

::: corrige
1. Pour $i = 0$ : `[1, 3, 9, 7]`. Pour $i = 1$ : `[1, 3, 9, 7]`. Pour $i = 2$ : `[1, 3, 7, 9]`.
2. Elle cherche l’indice du plus petit élément parmi ceux qui ne sont pas encore triés, à partir de l’indice $i$.
3. $(n - 1) + (n - 2) + \dots + 1 = \dfrac{n(n - 1)}{2}$. Pour $n = 1\,000$ : $\dfrac{1\,000 \times 999}{2} = 499\,500$ comparaisons.
:::
