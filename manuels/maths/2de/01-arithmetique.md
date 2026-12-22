---
titre: Arithmétique
niveau: 2de
matiere: maths
numero: 1
objectifs: Utiliser les notions de multiple et de diviseur | Démontrer avec des nombres pairs et impairs | Utiliser les nombres premiers | Rendre une fraction irréductible
---

## Le cours

### 1. Multiples et diviseurs

::: def Entiers naturels et entiers relatifs
- $\mathbb{N}$ est l’ensemble des **entiers naturels** : $0$ ; $1$ ; $2$ ; $3$ ; …
- $\mathbb{Z}$ est l’ensemble des **entiers relatifs** : … ; $-2$ ; $-1$ ; $0$ ; $1$ ; $2$ ; …

Le symbole $\in$ se lit « appartient à » : $-3 \in \mathbb{Z}$, mais $-3 \notin \mathbb{N}$.
:::

::: def
$a$ et $b$ sont deux entiers relatifs. $a$ est un **multiple** de $b$ s’il existe un entier relatif $k$ tel que :
$$a = k \times b$$
Si $b$ n’est pas nul, on dit aussi que $b$ est un **diviseur** de $a$, ou que $a$ est divisible par $b$.
:::

::: exemple
- $91 = 7 \times 13$, donc $91$ est un multiple de $7$ et $13$ est un diviseur de $91$.
- $-36 = -9 \times 4$, donc $-36$ est un multiple de $4$.
- $0 = 0 \times 5$, donc $0$ est un multiple de $5$. C’est même un multiple de tous les entiers.
- $50 = 6 \times 8 + 2$ : le reste n’est pas nul, donc $50$ n’est pas un multiple de $8$.
:::

::: prop
La somme de deux multiples d’un entier $a$ est un multiple de $a$.
:::

::: methode Démonstration
Soit $m$ et $n$ deux multiples de $a$. Il existe deux entiers $k$ et $k'$ tels que $m = ka$ et $n = k'a$.

Alors $m + n = ka + k'a = (k + k')a$.

$k + k'$ est un entier, donc $m + n$ est un multiple de $a$.
:::

### 2. Nombres pairs et impairs

::: def
- Un entier $n$ est **pair** s’il est multiple de $2$ : il s’écrit $n = 2k$, avec $k$ entier.
- Un entier $n$ est **impair** s’il n’est pas pair : il s’écrit $n = 2k + 1$, avec $k$ entier.
:::

::: prop
Le carré d’un nombre impair est impair.
:::

::: methode Démonstration
Soit $n$ un nombre impair. Il existe un entier $k$ tel que $n = 2k + 1$.

$n^2 = (2k + 1)^2 = (2k + 1)(2k + 1) = 4k^2 + 2k + 2k + 1 = 4k^2 + 4k + 1$

$n^2 = 2(2k^2 + 2k) + 1$

$2k^2 + 2k$ est un entier, donc $n^2$ est impair.
:::

::: attention
Des exemples ne suffisent pas pour démontrer une propriété vraie pour tous les entiers. Il faut un calcul avec des lettres. Par contre, **un seul contre-exemple** suffit pour montrer qu’une affirmation est fausse.
:::

### 3. Nombres premiers

::: def
Un **nombre premier** est un entier naturel qui a exactement deux diviseurs positifs : $1$ et lui-même.
Les nombres premiers inférieurs à $30$ sont : $2$ ; $3$ ; $5$ ; $7$ ; $11$ ; $13$ ; $17$ ; $19$ ; $23$ ; $29$.
:::

::: prop
Tout entier supérieur ou égal à $2$ est premier ou s’écrit comme un produit de nombres premiers. Cette décomposition est unique, à l’ordre des facteurs près.
:::

::: methode Tester si un nombre est premier
On le divise par les nombres premiers $2$, $3$, $5$, $7$… dans l’ordre. On s’arrête dès que le carré du nombre premier dépasse le nombre testé.

$97$ n’est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$. Comme $11^2 = 121$ et $121 > 97$, on s’arrête : $97$ est premier.
:::

### 4. Fractions irréductibles

::: def
Une fraction est **irréductible** si son numérateur et son dénominateur n’ont pas d’autre diviseur positif commun que $1$.
:::

::: exemple
$360 = 2^3 \times 3^2 \times 5$ et $84 = 2^2 \times 3 \times 7$, donc :

$\dfrac{84}{360} = \dfrac{2^2 \times 3 \times 7}{2^3 \times 3^2 \times 5} = \dfrac{7}{2 \times 3 \times 5} = \dfrac{7}{30}$
:::

### 5. Un algorithme

::: exemple Tester la divisibilité en Python
`a % b` donne le reste de la division euclidienne de `a` par `b`. `a` est un multiple de `b` quand ce reste est égal à $0$.

```
def est_multiple(a, b):
    if a % b == 0:
        return True
    else:
        return False
```

`est_multiple(91, 7)` renvoie `True`. `est_multiple(50, 8)` renvoie `False`.
:::

## Exercices

### Niveau 1 · Multiples, diviseurs, nombres premiers

#### Exercice {Échauffement}
Vrai ou faux ? Justifier.
1. $117$ est un multiple de $9$.
2. $7$ est un diviseur de $100$.
3. $-42$ est un multiple de $6$.
4. $1$ est un nombre premier.
5. $0$ est un multiple de $12$.
6. $15$ est un multiple de $30$.

::: corrige
1. Vrai : $117 = 13 \times 9$.
2. Faux : $100 = 7 \times 14 + 2$, le reste n’est pas nul.
3. Vrai : $-42 = -7 \times 6$.
4. Faux : $1$ n’a qu’un seul diviseur positif.
5. Vrai : $0 = 0 \times 12$.
6. Faux : c’est $30$ qui est un multiple de $15$.
:::

#### Exercice Listes de diviseurs
1. Écrire la liste des diviseurs positifs de $48$.
2. Écrire la liste des diviseurs positifs de $60$.
3. Quel est le plus grand diviseur commun à $48$ et $60$ ?

::: corrige
1. $1$ ; $2$ ; $3$ ; $4$ ; $6$ ; $8$ ; $12$ ; $16$ ; $24$ ; $48$
2. $1$ ; $2$ ; $3$ ; $4$ ; $5$ ; $6$ ; $10$ ; $12$ ; $15$ ; $20$ ; $30$ ; $60$
3. C’est $12$.
:::

#### Exercice Premier ou pas ?
Dire si chaque nombre est premier. Justifier.
1. $51$
2. $53$
3. $91$
4. $127$
5. $143$

::: corrige
1. Non : $51 = 3 \times 17$.
2. Oui : $53$ n’est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$, et $11^2 = 121 > 53$.
3. Non : $91 = 7 \times 13$.
4. Oui : $127$ n’est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$, ni par $11$, et $13^2 = 169 > 127$.
5. Non : $143 = 11 \times 13$.
:::

#### Exercice Décomposer
Décomposer chaque nombre en produit de facteurs premiers.
1. $72$
2. $150$
3. $308$
4. $1\,001$
5. $2\,025$

::: corrige
1. $72 = 2^3 \times 3^2$
2. $150 = 2 \times 3 \times 5^2$
3. $308 = 2^2 \times 7 \times 11$
4. $1\,001 = 7 \times 11 \times 13$
5. $2\,025 = 3^4 \times 5^2$
:::

### Niveau 2 · Fractions irréductibles

#### Exercice {Échauffement}
Écrire chaque fraction sous forme irréductible.
1. $\dfrac{42}{56}$
2. $\dfrac{90}{126}$
3. $\dfrac{65}{143}$
4. $\dfrac{180}{75}$
5. $\dfrac{231}{308}$

::: corrige
1. $\dfrac{42}{56} = \dfrac{14 \times 3}{14 \times 4} = \dfrac{3}{4}$
2. $\dfrac{90}{126} = \dfrac{18 \times 5}{18 \times 7} = \dfrac{5}{7}$
3. $\dfrac{65}{143} = \dfrac{13 \times 5}{13 \times 11} = \dfrac{5}{11}$
4. $\dfrac{180}{75} = \dfrac{15 \times 12}{15 \times 5} = \dfrac{12}{5}$
5. $\dfrac{231}{308} = \dfrac{77 \times 3}{77 \times 4} = \dfrac{3}{4}$
:::

#### Exercice Avec les décompositions
On donne $a = 2^3 \times 3 \times 5^2$ et $b = 2^2 \times 3^2 \times 5 \times 7$.
1. Calculer $a$ et $b$.
2. Écrire $\dfrac{a}{b}$ sous forme irréductible.
3. Écrire $a \times b$ sous la forme d’un produit de puissances de nombres premiers.

::: corrige
1. $a = 8 \times 3 \times 25 = 600$ et $b = 4 \times 9 \times 5 \times 7 = 1\,260$.
2. $\dfrac{a}{b} = \dfrac{2^3 \times 3 \times 5^2}{2^2 \times 3^2 \times 5 \times 7} = \dfrac{2 \times 5}{3 \times 7} = \dfrac{10}{21}$
3. $a \times b = 2^5 \times 3^3 \times 5^3 \times 7$
:::

#### Exercice Calculer et simplifier
Calculer. Donner le résultat sous forme irréductible.
1. $\dfrac{5}{12} + \dfrac{7}{18}$
2. $\dfrac{11}{15} - \dfrac{9}{20}$
3. $\dfrac{14}{25} \times \dfrac{15}{49}$
4. $\dfrac{16}{27} \div \dfrac{8}{45}$

::: corrige
1. $\dfrac{15}{36} + \dfrac{14}{36} = \dfrac{29}{36}$
2. $\dfrac{44}{60} - \dfrac{27}{60} = \dfrac{17}{60}$
3. $\dfrac{2 \times 7 \times 3 \times 5}{5 \times 5 \times 7 \times 7} = \dfrac{6}{35}$
4. $\dfrac{16}{27} \times \dfrac{45}{8} = \dfrac{2 \times 8 \times 9 \times 5}{3 \times 9 \times 8} = \dfrac{10}{3}$
:::

### Niveau 3 · Démontrer

#### Exercice Somme et produit {Échauffement}
$n$ est un entier. Dire si chaque nombre est pair, impair, ou si on ne peut pas savoir. Justifier.
1. $2n + 6$
2. $4n + 3$
3. $n + 1$
4. $10n - 1$

::: corrige
1. Pair : $2n + 6 = 2(n + 3)$ et $n + 3$ est un entier.
2. Impair : $4n + 3 = 2(2n + 1) + 1$ et $2n + 1$ est un entier.
3. On ne peut pas savoir : si $n = 1$, $n + 1 = 2$ est pair. Si $n = 2$, $n + 1 = 3$ est impair.
4. Impair : $10n - 1 = 2(5n - 1) + 1$ et $5n - 1$ est un entier.
:::

#### Exercice Pairs et impairs
Démontrer chaque propriété.
1. La somme de deux nombres impairs est paire.
2. Le produit d’un nombre pair par un entier quelconque est pair.
3. Le carré d’un nombre pair est un multiple de $4$.

::: corrige
1. Soit $a = 2k + 1$ et $b = 2k' + 1$, avec $k$ et $k'$ entiers. $a + b = 2k + 2k' + 2 = 2(k + k' + 1)$. $k + k' + 1$ est un entier, donc $a + b$ est pair.
2. Soit $a = 2k$, avec $k$ entier, et $n$ un entier. $a \times n = 2kn = 2(kn)$. $kn$ est un entier, donc $an$ est pair.
3. Soit $n = 2k$, avec $k$ entier. $n^2 = 4k^2 = 4 \times k^2$. $k^2$ est un entier, donc $n^2$ est un multiple de $4$.
:::

#### Exercice Trois entiers qui se suivent
1. Calculer $4 + 5 + 6$, puis $10 + 11 + 12$ et $31 + 32 + 33$. Que remarque-t-on ?
2. Démontrer que la somme de trois entiers consécutifs est toujours un multiple de $3$.
3. La somme de quatre entiers consécutifs est-elle toujours un multiple de $4$ ?

::: corrige
1. On obtient $15$, $33$ et $96$ : ce sont des multiples de $3$.
2. On note $n$ le plus petit des trois entiers. La somme est $n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$. $n + 1$ est un entier, donc la somme est un multiple de $3$.
3. Non. Contre-exemple : $1 + 2 + 3 + 4 = 10$, et $10$ n’est pas un multiple de $4$.
:::

#### Exercice Vrai ou faux ?
Dire si chaque affirmation est vraie ou fausse. Démontrer celles qui sont vraies, donner un contre-exemple pour les autres.
1. La somme de deux nombres premiers est un nombre pair.
2. Si un entier est multiple de $4$ et de $6$, alors il est multiple de $24$.
3. La différence de deux multiples de $7$ est un multiple de $7$.
4. Si $n$ est un entier, alors $n^2 + n$ est pair.

::: corrige
1. Faux : $2 + 3 = 5$, qui est impair.
2. Faux : $12$ est multiple de $4$ et de $6$, mais pas de $24$.
3. Vrai : $7k - 7k' = 7(k - k')$ et $k - k'$ est un entier.
4. Vrai : $n^2 + n = n(n + 1)$. Parmi deux entiers consécutifs $n$ et $n + 1$, l’un est pair. Le produit d’un nombre pair par un entier est pair.
:::

### Niveau 4 · Problèmes

#### Exercice Le carrelage
Une pièce rectangulaire mesure $4{,}20$ m sur $3{,}60$ m. On veut la recouvrir de carreaux carrés identiques, sans découpe. Le côté des carreaux est un nombre entier de centimètres.
1. Peut-on prendre des carreaux de $20$ cm de côté ? de $35$ cm de côté ?
2. Quel est le plus grand côté possible ?
3. Combien de carreaux faut-il alors ?

::: corrige
On convertit : la pièce mesure $420$ cm sur $360$ cm.
1. $420 = 21 \times 20$ et $360 = 18 \times 20$ : oui pour $20$ cm. $360$ n’est pas un multiple de $35$ : non pour $35$ cm.
2. Le côté est un diviseur commun de $420$ et $360$. $420 = 2^2 \times 3 \times 5 \times 7$ et $360 = 2^3 \times 3^2 \times 5$. Le plus grand diviseur commun est $2^2 \times 3 \times 5 = 60$. Le plus grand côté possible est $60$ cm.
3. $420 \div 60 = 7$ et $360 \div 60 = 6$ : il faut $7 \times 6 = 42$ carreaux.
:::

#### Exercice Les deux phares
Un phare émet un signal toutes les $36$ secondes, un autre toutes les $48$ secondes. À $22$ h, ils émettent un signal en même temps.
1. Au bout de combien de temps émettront-ils de nouveau un signal en même temps ?
2. Combien de fois cela se produira-t-il entre $22$ h et $23$ h, sans compter le signal de $22$ h ?

::: corrige
1. On cherche le plus petit multiple commun non nul de $36$ et $48$. Multiples de $48$ : $48$ ; $96$ ; $144$. Or $144 = 4 \times 36$. Ils émettent ensemble au bout de $144$ s, soit $2$ min $24$ s.
2. $1$ h $= 3\,600$ s et $3\,600 \div 144 = 25$ : cela se produit $25$ fois, la dernière fois à $23$ h exactement.
:::

#### Exercice Lire un programme {Algorithmique}
On considère la fonction Python suivante.

```
def mystere(a, b):
    m = 0
    while m + a <= b:
        m = m + a
    return m
```

1. Que renvoie `mystere(7, 30)` ? Écrire les valeurs successives de `m`.
2. Que renvoie `mystere(12, 60)` ?
3. Pour deux entiers strictement positifs $a$ et $b$, que calcule cette fonction ?

::: corrige
1. `m` prend les valeurs $0$ ; $7$ ; $14$ ; $21$ ; $28$. Ensuite $28 + 7 = 35 > 30$, donc la boucle s’arrête. La fonction renvoie $28$.
2. `m` prend les valeurs $0$ ; $12$ ; $24$ ; $36$ ; $48$ ; $60$. La fonction renvoie $60$.
3. Elle calcule le plus grand multiple de $a$ inférieur ou égal à $b$.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Décomposer $252$ et $198$ en produits de facteurs premiers.
2. En déduire la forme irréductible de $\dfrac{198}{252}$.
3. $n$ est un nombre impair. Démontrer que $n^2 - 1$ est un multiple de $4$.
4. Un fleuriste a $252$ roses et $198$ tulipes. Il veut faire des bouquets tous identiques en utilisant toutes les fleurs. Quel est le plus grand nombre de bouquets possible ? Donner la composition d’un bouquet.

::: corrige
1. $252 = 2^2 \times 3^2 \times 7$ et $198 = 2 \times 3^2 \times 11$.
2. $\dfrac{198}{252} = \dfrac{2 \times 3^2 \times 11}{2^2 \times 3^2 \times 7} = \dfrac{11}{14}$
3. $n = 2k + 1$, avec $k$ entier. $n^2 - 1 = 4k^2 + 4k + 1 - 1 = 4(k^2 + k)$. $k^2 + k$ est un entier, donc $n^2 - 1$ est un multiple de $4$.
4. Le plus grand diviseur commun de $252$ et $198$ est $2 \times 3^2 = 18$ : il peut faire $18$ bouquets. $252 \div 18 = 14$ et $198 \div 18 = 11$ : chaque bouquet contient $14$ roses et $11$ tulipes.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Décomposer $540$ et $504$ en produits de facteurs premiers.
2. En déduire la forme irréductible de $\dfrac{540}{504}$.
3. Le nombre $221$ est-il premier ? Justifier.
4. $n$ est un entier. Démontrer que $(n + 3)^2 - n^2$ est un multiple de $3$.
5. Vrai ou faux ? « Si un entier est multiple de $6$ et de $9$, alors il est multiple de $54$. » Justifier.

::: corrige
1. $540 = 2^2 \times 3^3 \times 5$ et $504 = 2^3 \times 3^2 \times 7$.
2. $\dfrac{540}{504} = \dfrac{2^2 \times 3^3 \times 5}{2^3 \times 3^2 \times 7} = \dfrac{3 \times 5}{2 \times 7} = \dfrac{15}{14}$
3. Non : $221 = 13 \times 17$.
4. $(n + 3)^2 - n^2 = n^2 + 6n + 9 - n^2 = 6n + 9 = 3(2n + 3)$. $2n + 3$ est un entier, donc $(n + 3)^2 - n^2$ est un multiple de $3$.
5. Faux : $18$ est multiple de $6$ et de $9$, mais pas de $54$.
:::

#### Exercice Défi {Approfondissement}
1. $n$ est un entier dont le carré est pair. Expliquer pourquoi $n$ ne peut pas être impair. Que peut-on en déduire pour $n$ ?
2. On choisit un nombre de deux chiffres, puis on échange ses deux chiffres. Démontrer que la somme des deux nombres est toujours un multiple de $11$.

::: corrige
1. Si $n$ était impair, $n^2$ serait impair (propriété du cours). Or $n^2$ est pair. Donc $n$ n’est pas impair : $n$ est pair.
2. On note $a$ le chiffre des dizaines et $b$ celui des unités. Le nombre est $10a + b$. Après l’échange, on obtient $10b + a$. La somme est $11a + 11b = 11(a + b)$. $a + b$ est un entier, donc la somme est un multiple de $11$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Décomposer en facteurs premiers
Décomposer en produit de facteurs premiers.
1. $147$
2. $735$
3. $585$
4. $676$
5. $105$
6. $500$
7. $1\,386$
8. $858$
9. $200$
10. $250$

::: corrige
1. $147 = 3 \times 7^{2}$
2. $735 = 3 \times 5 \times 7^{2}$
3. $585 = 3^{2} \times 5 \times 13$
4. $676 = 2^{2} \times 13^{2}$
5. $105 = 3 \times 5 \times 7$
6. $500 = 2^{2} \times 5^{3}$
7. $1\,386 = 2 \times 3^{2} \times 7 \times 11$
8. $858 = 2 \times 3 \times 11 \times 13$
9. $200 = 2^{3} \times 5^{2}$
10. $250 = 2 \times 5^{3}$
:::

#### Exercice Fractions irréductibles 1
Écrire sous forme irréductible.
1. $\dfrac{126}{112}$
2. $\dfrac{105}{252}$
3. $\dfrac{140}{98}$
4. $\dfrac{175}{315}$
5. $\dfrac{84}{108}$
6. $\dfrac{280}{315}$
7. $\dfrac{90}{54}$
8. $\dfrac{140}{175}$
9. $\dfrac{70}{112}$
10. $\dfrac{75}{90}$

::: corrige
1. $\dfrac{9 \times 14}{8 \times 14} = \dfrac{9}{8}$
2. $\dfrac{5 \times 21}{12 \times 21} = \dfrac{5}{12}$
3. $\dfrac{10 \times 14}{7 \times 14} = \dfrac{10}{7}$
4. $\dfrac{5 \times 35}{9 \times 35} = \dfrac{5}{9}$
5. $\dfrac{7 \times 12}{9 \times 12} = \dfrac{7}{9}$
6. $\dfrac{8 \times 35}{9 \times 35} = \dfrac{8}{9}$
7. $\dfrac{5 \times 18}{3 \times 18} = \dfrac{5}{3}$
8. $\dfrac{4 \times 35}{5 \times 35} = \dfrac{4}{5}$
9. $\dfrac{5 \times 14}{8 \times 14} = \dfrac{5}{8}$
10. $\dfrac{5 \times 15}{6 \times 15} = \dfrac{5}{6}$
:::

#### Exercice Fractions irréductibles 2
Écrire sous forme irréductible.
1. $\dfrac{154}{330}$
2. $\dfrac{252}{90}$
3. $\dfrac{105}{294}$
4. $\dfrac{104}{130}$
5. $\dfrac{90}{198}$
6. $\dfrac{70}{105}$
7. $\dfrac{105}{45}$
8. $\dfrac{195}{60}$
9. $\dfrac{135}{195}$
10. $\dfrac{120}{108}$

::: corrige
1. $\dfrac{7 \times 22}{15 \times 22} = \dfrac{7}{15}$
2. $\dfrac{14 \times 18}{5 \times 18} = \dfrac{14}{5}$
3. $\dfrac{5 \times 21}{14 \times 21} = \dfrac{5}{14}$
4. $\dfrac{4 \times 26}{5 \times 26} = \dfrac{4}{5}$
5. $\dfrac{5 \times 18}{11 \times 18} = \dfrac{5}{11}$
6. $\dfrac{2 \times 35}{3 \times 35} = \dfrac{2}{3}$
7. $\dfrac{7 \times 15}{3 \times 15} = \dfrac{7}{3}$
8. $\dfrac{13 \times 15}{4 \times 15} = \dfrac{13}{4}$
9. $\dfrac{9 \times 15}{13 \times 15} = \dfrac{9}{13}$
10. $\dfrac{10 \times 12}{9 \times 12} = \dfrac{10}{9}$
:::
