---
titre: Puissances de 10 et notation scientifique
niveau: 4e
matiere: maths
numero: 6
objectifs: Utiliser les puissances de 10 d’exposant positif ou négatif | Connaître les préfixes de nano à giga | Écrire un nombre en notation scientifique | Comparer et trouver des ordres de grandeur
---

## Le cours

### 1. Puissances de 10

::: def
$n$ est un nombre entier positif non nul.
- $10^n = \underbrace{10 \times 10 \times \ldots \times 10}_{n \text{ facteurs}} = 1\underbrace{0 \ldots 0}_{n \text{ zéros}}$
- $10^{-n} = \dfrac{1}{10^n} = \underbrace{0{,}0 \ldots 0}_{n \text{ zéros}}1$

Par convention, $10^0 = 1$.
:::

::: exemple
- $10^4 = 10\,000$
- $10^{-3} = \dfrac{1}{1\,000} = 0{,}001$
:::

::: attention
$10^{-3}$ n’est pas un nombre négatif : c’est un nombre positif, très petit.
:::

::: prop Multiplier par une puissance de 10
- Multiplier par $10^n$, c’est multiplier $n$ fois par $10$ : un nombre positif devient plus grand.
- Multiplier par $10^{-n}$, c’est diviser $n$ fois par $10$ : un nombre positif devient plus petit.
:::

::: exemple
- $3{,}25 \times 10^4 = 32\,500$
- $71 \times 10^{-3} = 0{,}071$
:::

### 2. Calculer avec les puissances de 10

::: prop
Pour tous nombres entiers relatifs $m$ et $n$ :
$$10^m \times 10^n = 10^{m + n} \qquad \dfrac{10^m}{10^n} = 10^{m - n} \qquad \left(10^m\right)^n = 10^{m \times n}$$
:::

::: exemple
- $10^5 \times 10^{-2} = 10^{5 + (-2)} = 10^3$
- $\dfrac{10^4}{10^{-3}} = 10^{4 - (-3)} = 10^7$
- $\left(10^{-2}\right)^3 = 10^{-2 \times 3} = 10^{-6}$
:::

### 3. Les préfixes

| Préfixe | giga | méga | kilo | unité | milli | micro | nano |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Symbole | G | M | k | | m | µ | n |
| Valeur | $10^9$ | $10^6$ | $10^3$ | $1$ | $10^{-3}$ | $10^{-6}$ | $10^{-9}$ |

::: exemple
- Une clé USB de $64$ gigaoctets (Go) peut contenir $64 \times 10^9$ octets.
- $3$ microlitres (µL) valent $3 \times 10^{-6}$ L.
:::

### 4. Notation scientifique

::: def
La **notation scientifique** d’un nombre décimal positif est son écriture sous la forme $a \times 10^n$, où :
- $a$ est un nombre décimal supérieur ou égal à $1$ et strictement inférieur à $10$ ;
- $n$ est un nombre entier relatif.
:::

::: exemple
- $3\,900\,000\,000 = 3{,}9 \times 10^9$
- $0{,}000\,783 = 7{,}83 \times 10^{-4}$
- $25 \times 10^3$ n’est pas une notation scientifique, car $25$ est supérieur à $10$. On écrit $25 \times 10^3 = 2{,}5 \times 10^4$.
:::

::: methode Comparer deux nombres en notation scientifique
1. On compare d’abord les **exposants** : le plus grand exposant donne le plus grand nombre.
2. Si les exposants sont égaux, on compare les nombres décimaux placés devant.
:::

::: exemple
- $2{,}1 \times 10^7 > 9{,}8 \times 10^6$, car $7 > 6$.
- $4{,}3 \times 10^{-5} < 4{,}7 \times 10^{-5}$, car $4{,}3 < 4{,}7$.
:::

::: astuce Ordre de grandeur
Pour estimer un résultat, on arrondit le nombre décimal de la notation scientifique à l’unité. Par exemple, $6\,370 = 6{,}37 \times 10^3$ a pour ordre de grandeur $6 \times 10^3$.
:::

## Exercices

### Niveau 1 · Puissances de 10

#### Exercice {Échauffement}
Donner l’écriture décimale.
1. $10^5$
2. $10^{-2}$
3. $10^0$
4. $10^{-4}$
5. $10^1$
6. $10^9$

::: corrige
1. $100\,000$
2. $0{,}01$
3. $1$
4. $0{,}000\,1$
5. $10$
6. $1\,000\,000\,000$
:::

#### Exercice Écrire avec une puissance de 10
Écrire sous la forme $10^n$.
1. $1\,000\,000$
2. $0{,}001$
3. $\dfrac{1}{100\,000}$
4. cent millions
5. un millionième
6. $0{,}1$

::: corrige
1. $10^6$
2. $10^{-3}$
3. $10^{-5}$
4. $10^8$
5. $10^{-6}$
6. $10^{-1}$
:::

#### Exercice Multiplier
Donner l’écriture décimale.
1. $4{,}7 \times 10^3$
2. $58 \times 10^{-2}$
3. $0{,}036 \times 10^5$
4. $920 \times 10^{-4}$

::: corrige
1. $4\,700$
2. $0{,}58$
3. $3\,600$
4. $0{,}092$
:::

#### Exercice Une seule puissance
Écrire sous la forme d’une seule puissance de $10$.
1. $10^3 \times 10^6$
2. $10^{-4} \times 10^7$
3. $\dfrac{10^8}{10^5}$
4. $\dfrac{10^2}{10^{-6}}$
5. $\left(10^4\right)^2$
6. $\dfrac{10^{-3} \times 10^5}{10^4}$

::: corrige
1. $10^{3 + 6} = 10^9$
2. $10^{-4 + 7} = 10^3$
3. $10^{8 - 5} = 10^3$
4. $10^{2 - (-6)} = 10^8$
5. $10^{4 \times 2} = 10^8$
6. $\dfrac{10^2}{10^4} = 10^{2 - 4} = 10^{-2}$
:::

### Niveau 2 · Préfixes et unités

#### Exercice {Échauffement}
Compléter avec une puissance de $10$.
1. $1$ km $= \ldots$ m
2. $1$ mg $= \ldots$ g
3. $1$ GW $= \ldots$ W
4. $1$ nm $= \ldots$ m

::: corrige
1. $1$ km $= 10^3$ m
2. $1$ mg $= 10^{-3}$ g
3. $1$ GW $= 10^9$ W
4. $1$ nm $= 10^{-9}$ m
:::

#### Exercice Conversions
Convertir dans l’unité indiquée, en notation scientifique.
1. $7{,}2$ mégawatts en watts
2. $45$ µm en mètres
3. $380$ Mo en octets
4. $0{,}6$ ms en secondes

::: corrige
1. $7{,}2 \times 10^6$ W
2. $45 \times 10^{-6} = 4{,}5 \times 10^{-5}$, soit $4{,}5 \times 10^{-5}$ m.
3. $380 \times 10^6 = 3{,}8 \times 10^8$, soit $3{,}8 \times 10^8$ octets.
4. $0{,}6 \times 10^{-3} = 6 \times 10^{-4}$, soit $6 \times 10^{-4}$ s.
:::

### Niveau 3 · Notation scientifique

#### Exercice {Échauffement}
Ces nombres sont-ils en notation scientifique ? Si non, donner leur notation scientifique.
1. $6{,}02 \times 10^{23}$
2. $12{,}5 \times 10^4$
3. $0{,}8 \times 10^{-3}$
4. $7 \times 10^{-5}$

::: corrige
1. **Oui**
2. **Non** : $12{,}5 \times 10^4 = 1{,}25 \times 10^5$
3. **Non** : $0{,}8 \times 10^{-3} = 8 \times 10^{-4}$
4. **Oui**
:::

#### Exercice Écrire en notation scientifique
Écrire chaque nombre en notation scientifique.
1. $45\,000$
2. $0{,}007\,2$
3. $608\,000\,000$
4. $0{,}000\,009$
5. $312 \times 10^5$
6. $0{,}047 \times 10^{-2}$

::: corrige
1. $4{,}5 \times 10^4$
2. $7{,}2 \times 10^{-3}$
3. $6{,}08 \times 10^8$
4. $9 \times 10^{-6}$
5. $3{,}12 \times 10^7$
6. $4{,}7 \times 10^{-4}$
:::

#### Exercice Comparer
Ranger dans l’ordre croissant : $3{,}2 \times 10^4$ ; $9{,}9 \times 10^3$ ; $5 \times 10^{-2}$ ; $3{,}18 \times 10^4$ ; $7 \times 10^{-3}$.

::: corrige
$7 \times 10^{-3} < 5 \times 10^{-2} < 9{,}9 \times 10^3 < 3{,}18 \times 10^4 < 3{,}2 \times 10^4$
:::

#### Exercice Calculer
Calculer et donner le résultat en notation scientifique.
1. $A = 3 \times 10^5 \times 2 \times 10^{-2}$
2. $B = 5 \times 10^4 \times 7 \times 10^3$
3. $C = \dfrac{9 \times 10^6}{4{,}5 \times 10^2}$
4. $D = \dfrac{6 \times 10^{-3} \times 5 \times 10^8}{2 \times 10^2}$

::: corrige
1. $A = 6 \times 10^3$
2. $B = 35 \times 10^7 = 3{,}5 \times 10^8$
3. $C = 2 \times 10^4$
4. $D = \dfrac{30 \times 10^5}{2 \times 10^2} = 15 \times 10^3 = 1{,}5 \times 10^4$
:::

### Niveau 4 · Comme au contrôle

#### Exercice La lumière {Contrôle}
La lumière parcourt environ $3 \times 10^5$ km par seconde. La distance entre le Soleil et la Terre est d’environ $150$ millions de kilomètres.
1. Écrire cette distance en notation scientifique.
2. Combien de secondes la lumière du Soleil met-elle pour arriver sur la Terre ?
3. Convertir ce résultat en minutes et secondes.

::: corrige
1. $1{,}5 \times 10^8$ km
2. $\dfrac{1{,}5 \times 10^8}{3 \times 10^5} = 0{,}5 \times 10^3 = 500$. Elle met environ $500$ s.
3. $500 = 8 \times 60 + 20$. Elle met environ $8$ min $20$ s.
:::

#### Exercice Le stockage {Contrôle}
Un téléphone a $128$ Go de mémoire. Une photo occupe $4$ Mo.
1. Écrire ces deux quantités en octets, avec des puissances de $10$.
2. Les applications occupent $48$ Go. Combien de photos peut-on enregistrer dans la mémoire restante ?

::: corrige
1. $128$ Go $= 128 \times 10^9$ octets et $4$ Mo $= 4 \times 10^6$ octets.
2. Il reste $128 - 48 = 80$ Go, soit $80 \times 10^9$ octets. $\dfrac{80 \times 10^9}{4 \times 10^6} = 20 \times 10^3 = 20\,000$. On peut enregistrer $20\,000$ photos.
:::

#### Exercice Les cheveux {Contrôle}
Un cheveu a un diamètre d’environ $80$ µm. Un atome a un diamètre d’environ $10^{-10}$ m.
1. Écrire le diamètre du cheveu en mètres, en notation scientifique.
2. Combien d’atomes faudrait-il aligner pour obtenir le diamètre d’un cheveu ?

::: corrige
1. $80 \times 10^{-6} = 8 \times 10^{-5}$. Le diamètre est $8 \times 10^{-5}$ m.
2. $\dfrac{8 \times 10^{-5}}{10^{-10}} = 8 \times 10^{-5 - (-10)} = 8 \times 10^5$. Il faudrait aligner environ $800\,000$ atomes.
:::

#### Exercice Trouver l’erreur
Zoé a écrit : « $10^3 + 10^2 = 10^5$ ». Corriger son erreur.

::: corrige
On peut ajouter les exposants dans un **produit**, pas dans une somme. $10^3 \times 10^2 = 10^5$, mais $10^3 + 10^2 = 1\,000 + 100 = 1\,100$.
:::

#### Exercice Défi
Le cœur d’un adulte bat en moyenne $70$ fois par minute. Estimer, en notation scientifique, le nombre de battements en $80$ ans. On prendra $365$ jours par an.

::: corrige
$70 \times 60 \times 24 \times 365 \times 80 = 2\,943\,360\,000$, soit environ $3 \times 10^9$ battements.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Produits et quotients 1
Écrire sous la forme d’une seule puissance de $10$.
1. $10^{2} \times 10^{7}$
2. $10^{-2} \times 10^{-3}$
3. $10^{-6} \times 10^{9}$
4. $10^{4} \times 10^{-10}$
5. $\dfrac{10^{9}}{10^{4}}$
6. $\dfrac{10^{3}}{10^{8}}$
7. $\dfrac{10^{5}}{10^{-3}}$
8. $\dfrac{10^{-6}}{10^{-2}}$

::: corrige
1. $10^{2 + 7} = 10^{9}$
2. $10^{-2 + (-3)} = 10^{-5}$
3. $10^{-6 + 9} = 10^{3}$
4. $10^{4 + (-10)} = 10^{-6}$
5. $10^{9 - 4} = 10^{5}$
6. $10^{3 - 8} = 10^{-5}$
7. $10^{5 - (-3)} = 10^{8}$
8. $10^{-6 - (-2)} = 10^{-4}$
:::

#### Exercice Produits et quotients 2
Écrire sous la forme d’une seule puissance de $10$.
1. $10^{5} \times 10^{5}$
2. $10^{-1} \times 10^{-7}$
3. $\left(10^{3}\right)^2$
4. $\left(10^{-2}\right)^4$
5. $\dfrac{10^{-4}}{10^{3}}$
6. $\dfrac{10^{6}}{10^{6}}$
7. $10^{1} \times 10^{-5}$
8. $\dfrac{10^{-1}}{10^{-9}}$

::: corrige
1. $10^{5 + 5} = 10^{10}$
2. $10^{-1 + (-7)} = 10^{-8}$
3. $10^{3 \times 2} = 10^{6}$
4. $10^{-2 \times 4} = 10^{-8}$
5. $10^{-4 - 3} = 10^{-7}$
6. $10^{6 - 6} = 10^{0}$ $= 1$
7. $10^{1 + (-5)} = 10^{-4}$
8. $10^{-1 - (-9)} = 10^{8}$
:::

#### Exercice Produits et quotients 3
Écrire sous la forme d’une seule puissance de $10$.
1. $\dfrac{10^3 \times 10^4}{10^2}$
2. $10^2 \times 10^{-5} \times 10^6$
3. $\dfrac{10^{-4}}{10^2 \times 10^3}$
4. $\left(10^2\right)^3 \times 10^{-1}$
5. $\dfrac{10^{-3} \times 10^{-2}}{10^{-7}}$
6. $100 \times 10^5$
7. $10^{-4} \times 1\,000$
8. $\dfrac{10^8}{10\,000}$

::: corrige
1. $\dfrac{10^7}{10^2} = 10^5$
2. $10^{2 + (-5) + 6} = 10^3$
3. $\dfrac{10^{-4}}{10^5} = 10^{-9}$
4. $10^6 \times 10^{-1} = 10^5$
5. $\dfrac{10^{-5}}{10^{-7}} = 10^2$
6. $10^2 \times 10^5 = 10^7$
7. $10^{-4} \times 10^3 = 10^{-1}$
8. $\dfrac{10^8}{10^4} = 10^4$
:::

#### Exercice Notation scientifique 1
Écrire en notation scientifique.
1. $13\,200$
2. $0{,}072\,8$
3. $0{,}046$
4. $0{,}003\,19$
5. $32\,900$
6. $0{,}000\,030\,8$
7. $4\,970$
8. $6\,120$

::: corrige
1. $1{,}32 \times 10^{4}$
2. $7{,}28 \times 10^{-2}$
3. $4{,}6 \times 10^{-2}$
4. $3{,}19 \times 10^{-3}$
5. $3{,}29 \times 10^{4}$
6. $3{,}08 \times 10^{-5}$
7. $4{,}97 \times 10^{3}$
8. $6{,}12 \times 10^{3}$
:::

#### Exercice Notation scientifique 2
Écrire en notation scientifique.
1. $8\,850$
2. $7\,100\,000$
3. $1\,770$
4. $0{,}063\,5$
5. $0{,}000\,088\,4$
6. $0{,}002\,94$
7. $0{,}084\,9$
8. $0{,}023\,1$

::: corrige
1. $8{,}85 \times 10^{3}$
2. $7{,}1 \times 10^{6}$
3. $1{,}77 \times 10^{3}$
4. $6{,}35 \times 10^{-2}$
5. $8{,}84 \times 10^{-5}$
6. $2{,}94 \times 10^{-3}$
7. $8{,}49 \times 10^{-2}$
8. $2{,}31 \times 10^{-2}$
:::

#### Exercice Notation scientifique 3
Écrire en notation scientifique.
1. $0{,}000\,624$
2. $325\,000$
3. $0{,}000\,049$
4. $0{,}000\,793$
5. $0{,}041\,9$
6. $9\,920\,000$
7. $0{,}000\,483$
8. $0{,}009\,39$

::: corrige
1. $6{,}24 \times 10^{-4}$
2. $3{,}25 \times 10^{5}$
3. $4{,}9 \times 10^{-5}$
4. $7{,}93 \times 10^{-4}$
5. $4{,}19 \times 10^{-2}$
6. $9{,}92 \times 10^{6}$
7. $4{,}83 \times 10^{-4}$
8. $9{,}39 \times 10^{-3}$
:::

#### Exercice Écriture décimale 1
Donner l’écriture décimale.
1. $2{,}7 \times 10^{-5}$
2. $8{,}7 \times 10^{6}$
3. $6 \times 10^{3}$
4. $4{,}4 \times 10^{-3}$
5. $1{,}3 \times 10^{5}$
6. $5{,}4 \times 10^{-5}$
7. $6{,}1 \times 10^{-2}$
8. $4{,}7 \times 10^{-4}$

::: corrige
1. $0{,}000\,027$
2. $8\,700\,000$
3. $6\,000$
4. $0{,}004\,4$
5. $130\,000$
6. $0{,}000\,054$
7. $0{,}061$
8. $0{,}000\,47$
:::

#### Exercice Écriture décimale 2
Donner l’écriture décimale.
1. $5{,}1 \times 10^{-1}$
2. $1{,}8 \times 10^{-2}$
3. $9{,}2 \times 10^{-2}$
4. $8 \times 10^{-3}$
5. $1{,}2 \times 10^{-1}$
6. $6{,}5 \times 10^{-5}$
7. $1{,}4 \times 10^{4}$
8. $2{,}3 \times 10^{5}$

::: corrige
1. $0{,}51$
2. $0{,}018$
3. $0{,}092$
4. $0{,}008$
5. $0{,}12$
6. $0{,}000\,065$
7. $14\,000$
8. $230\,000$
:::
