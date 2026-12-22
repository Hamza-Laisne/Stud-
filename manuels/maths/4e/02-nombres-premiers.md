---
titre: Nombres premiers
niveau: 4e
matiere: maths
numero: 2
objectifs: Reconnaître un nombre premier et connaître ceux inférieurs à 100 | Décomposer un nombre en produit de facteurs premiers | Simplifier une fraction | Résoudre des problèmes de partage et d’engrenages
---

## Le cours

### 1. Multiples et diviseurs

::: rappel
$a$ et $b$ sont deux nombres entiers positifs, avec $b \neq 0$. Si le reste de la division euclidienne de $a$ par $b$ est $0$, alors :
- $b$ est un **diviseur** de $a$ ;
- $a$ est un **multiple** de $b$ ;
- $a$ est **divisible** par $b$.
:::

::: exemple
$91 = 7 \times 13$ : $7$ et $13$ sont des diviseurs de $91$, et $91$ est un multiple de $7$ et de $13$.
:::

::: rappel Critères de divisibilité
Un nombre entier est divisible :
- par $2$ si son chiffre des unités est $0$, $2$, $4$, $6$ ou $8$ ;
- par $5$ si son chiffre des unités est $0$ ou $5$ ;
- par $3$ si la somme de ses chiffres est divisible par $3$ ;
- par $9$ si la somme de ses chiffres est divisible par $9$.
:::

### 2. Nombres premiers

::: def
Un **nombre premier** est un nombre entier positif qui a exactement **deux diviseurs** : $1$ et lui-même.
:::

::: attention
- $1$ n’est pas premier : il n’a qu’un seul diviseur.
- $2$ est le seul nombre premier pair.
:::

::: formule Les nombres premiers inférieurs à 100
$2$ ; $3$ ; $5$ ; $7$ ; $11$ ; $13$ ; $17$ ; $19$ ; $23$ ; $29$ ; $31$ ; $37$ ; $41$
$43$ ; $47$ ; $53$ ; $59$ ; $61$ ; $67$ ; $71$ ; $73$ ; $79$ ; $83$ ; $89$ ; $97$
:::

::: methode Savoir si un nombre est premier
On teste la divisibilité par les nombres premiers $2$, $3$, $5$, $7$, $11$… dans l’ordre.
- Si l’un d’eux divise le nombre, il n’est pas premier.
- On s’arrête quand le carré du nombre testé dépasse le nombre étudié. Si aucun ne le divise, il est premier.
:::

::: exemple
$113$ est-il premier ?
- $113$ n’est divisible ni par $2$, ni par $3$ (car $1 + 1 + 3 = 5$), ni par $5$.
- $113 = 7 \times 16 + 1$ : il n’est pas divisible par $7$.
- $11^2 = 121$ dépasse $113$ : on s’arrête.

Donc $113$ est premier.
:::

### 3. Décomposition en produit de facteurs premiers

::: prop
Tout nombre entier supérieur ou égal à $2$ peut s’écrire sous la forme d’un **produit de facteurs premiers**. Cette décomposition est unique, à l’ordre des facteurs près.
:::

::: methode
On divise le nombre par son plus petit diviseur premier, puis on recommence avec le quotient, jusqu’à obtenir $1$.
:::

::: exemple
Décomposer $780$.

| Nombre | Plus petit diviseur premier |
|:-:|:-:|
| $780$ | $2$ |
| $390$ | $2$ |
| $195$ | $3$ |
| $65$ | $5$ |
| $13$ | $13$ |
| $1$ | |

Donc $780 = 2 \times 2 \times 3 \times 5 \times 13 = 2^2 \times 3 \times 5 \times 13$.
:::

### 4. Rendre une fraction irréductible

::: def
Une fraction est **irréductible** si son numérateur et son dénominateur n’ont que $1$ comme diviseur commun.
:::

::: methode
On décompose le numérateur et le dénominateur en produits de facteurs premiers, puis on simplifie par les facteurs communs.
:::

::: exemple
$\dfrac{140}{135} = \dfrac{2 \times 2 \times 5 \times 7}{3 \times 3 \times 3 \times 5} = \dfrac{2 \times 2 \times 7}{3 \times 3 \times 3} = \dfrac{28}{27}$
:::

## Exercices

### Niveau 1 · Reconnaître un nombre premier

#### Exercice {Échauffement}
Parmi ces nombres, lesquels sont premiers ? Pour les autres, donner un diviseur différent de $1$ et du nombre lui-même.
1. $17$
2. $21$
3. $51$
4. $29$
5. $87$
6. $1$

::: corrige
1. $17$ est **premier**.
2. $21$ n’est pas premier : il est divisible par $3$.
3. $51$ n’est pas premier : il est divisible par $3$, car $5 + 1 = 6$.
4. $29$ est **premier**.
5. $87$ n’est pas premier : il est divisible par $3$, car $8 + 7 = 15$.
6. $1$ n’est pas premier : il n’a qu’un seul diviseur, lui-même.
:::

#### Exercice Entre 50 et 70
Écrire tous les nombres premiers compris entre $50$ et $70$.

::: corrige
$53$ ; $59$ ; $61$ ; $67$
:::

#### Exercice Liste des diviseurs
Écrire tous les diviseurs de chaque nombre.
1. $18$
2. $23$
3. $60$
4. $49$

::: corrige
1. $1$ ; $2$ ; $3$ ; $6$ ; $9$ ; $18$
2. $1$ ; $23$. Le nombre $23$ est premier.
3. $1$ ; $2$ ; $3$ ; $4$ ; $5$ ; $6$ ; $10$ ; $12$ ; $15$ ; $20$ ; $30$ ; $60$
4. $1$ ; $7$ ; $49$
:::

#### Exercice Justifier
Les nombres suivants sont-ils premiers ? Justifier.
1. $4\,735$
2. $127$
3. $143$
4. $2\,022$

::: corrige
1. **Non** : son chiffre des unités est $5$, donc il est divisible par $5$.
2. **Oui** : $127$ n’est divisible ni par $2$, ni par $3$, ni par $5$. $127 = 7 \times 18 + 1$ et $127 = 11 \times 11 + 6$. On s’arrête, car $13^2 = 169$ dépasse $127$.
3. **Non** : $143 = 11 \times 13$.
4. **Non** : il est pair et différent de $2$.
:::

### Niveau 2 · Décomposer

#### Exercice {Échauffement}
Ces égalités sont-elles des décompositions en produits de facteurs premiers ? Si non, donner la bonne décomposition.
1. $30 = 2 \times 3 \times 5$
2. $36 = 4 \times 9$
3. $45 = 3^2 \times 5$
4. $84 = 2 \times 6 \times 7$

::: corrige
1. **Oui**
2. **Non** : $4$ et $9$ ne sont pas premiers. $36 = 2^2 \times 3^2$
3. **Oui**
4. **Non** : $6$ n’est pas premier. $84 = 2^2 \times 3 \times 7$
:::

#### Exercice Décomposer
Décomposer chaque nombre en produit de facteurs premiers.
1. $24$
2. $75$
3. $98$
4. $132$
5. $225$
6. $1\,000$

::: corrige
1. $24 = 2^3 \times 3$
2. $75 = 3 \times 5^2$
3. $98 = 2 \times 7^2$
4. $132 = 2^2 \times 3 \times 11$
5. $225 = 3^2 \times 5^2$
6. $1\,000 = 2^3 \times 5^3$
:::

#### Exercice Utiliser une décomposition
On donne $A = 2^2 \times 3 \times 7$. Sans calculer $A$, répondre par vrai ou faux.
1. $A$ est divisible par $6$.
2. $A$ est divisible par $9$.
3. $A$ est un multiple de $14$.
4. $A$ est divisible par $5$.

::: corrige
1. **Vrai** : $A = (2 \times 3) \times 2 \times 7 = 6 \times 14$.
2. **Faux** : $9 = 3^2$, et le facteur $3$ n’apparaît qu’une fois.
3. **Vrai** : $A = (2 \times 7) \times 2 \times 3 = 14 \times 6$.
4. **Faux** : $5$ n’est pas un facteur de la décomposition.
:::

#### Exercice Fractions irréductibles
Rendre chaque fraction irréductible en utilisant des décompositions en produits de facteurs premiers.
1. $\dfrac{42}{70}$
2. $\dfrac{90}{126}$
3. $\dfrac{66}{165}$
4. $\dfrac{84}{180}$

::: corrige
1. $\dfrac{2 \times 3 \times 7}{2 \times 5 \times 7} = \dfrac{3}{5}$
2. $\dfrac{2 \times 3^2 \times 5}{2 \times 3^2 \times 7} = \dfrac{5}{7}$
3. $\dfrac{2 \times 3 \times 11}{3 \times 5 \times 11} = \dfrac{2}{5}$
4. $\dfrac{2^2 \times 3 \times 7}{2^2 \times 3^2 \times 5} = \dfrac{7}{15}$
:::

### Niveau 3 · Diviseurs et multiples communs

::: methode Diviseurs communs et multiples communs
- Pour faire le **plus grand nombre** de lots identiques, on cherche le **plus grand diviseur commun** : on garde les facteurs premiers communs aux deux décompositions.
- Pour savoir quand deux événements réguliers se reproduisent **en même temps**, on cherche le **plus petit multiple commun**.
:::

#### Exercice {Échauffement}
1. Décomposer $72$ et $120$ en produits de facteurs premiers.
2. En déduire le plus grand diviseur commun à $72$ et $120$.
3. Écrire tous les diviseurs communs à $72$ et $120$.

::: corrige
1. $72 = 2^3 \times 3^2$ et $120 = 2^3 \times 3 \times 5$
2. Les facteurs communs sont $2^3 \times 3 = 24$. Le plus grand diviseur commun est $24$.
3. Ce sont les diviseurs de $24$ : $1$ ; $2$ ; $3$ ; $4$ ; $6$ ; $8$ ; $12$ ; $24$.
:::

#### Exercice Les sachets
Une association prépare des sachets identiques avec $126$ biscuits et $210$ bonbons. Tout doit être utilisé.
1. Peut-elle faire $18$ sachets ? Justifier.
2. Quel est le plus grand nombre de sachets possible ?
3. Quelle est alors la composition d’un sachet ?

::: corrige
1. $126 = 18 \times 7$, mais $210 = 18 \times 11 + 12$. $210$ n’est pas divisible par $18$ : elle ne peut pas faire $18$ sachets.
2. $126 = 2 \times 3^2 \times 7$ et $210 = 2 \times 3 \times 5 \times 7$. Le plus grand diviseur commun est $2 \times 3 \times 7 = 42$. Elle peut faire au plus $42$ sachets.
3. $126 \div 42 = 3$ et $210 \div 42 = 5$. Chaque sachet contient $3$ biscuits et $5$ bonbons.
:::

#### Exercice Les deux phares
Un phare émet un signal toutes les $18$ secondes, un autre toutes les $24$ secondes. Ils viennent d’émettre un signal en même temps.
1. Écrire les premiers multiples de $18$ et de $24$.
2. Dans combien de temps émettront-ils de nouveau un signal en même temps ?

::: corrige
1. Multiples de $18$ : $18$ ; $36$ ; $54$ ; $72$ ; $90$… Multiples de $24$ : $24$ ; $48$ ; $72$ ; $96$…
2. Le plus petit multiple commun est $72$. Ils émettront ensemble dans $72$ secondes, soit $1$ min $12$ s.
:::

### Niveau 4 · Comme au contrôle

#### Exercice Les bouquets {Contrôle}
Une fleuriste a $168$ roses et $252$ tulipes. Elle veut faire des bouquets tous identiques en utilisant toutes les fleurs.
1. Décomposer $168$ et $252$ en produits de facteurs premiers.
2. Quel est le plus grand nombre de bouquets qu’elle peut réaliser ?
3. Donner la composition de chaque bouquet.
4. Elle vend chaque bouquet $6{,}50$ €. Quelle somme reçoit-elle si elle les vend tous ?

::: corrige
1. $168 = 2^3 \times 3 \times 7$ et $252 = 2^2 \times 3^2 \times 7$
2. Les facteurs communs sont $2^2 \times 3 \times 7 = 84$. Elle peut réaliser au plus $84$ bouquets.
3. $168 \div 84 = 2$ et $252 \div 84 = 3$. Chaque bouquet contient $2$ roses et $3$ tulipes.
4. $84 \times 6{,}5 = 546$. Elle reçoit $546$ €.
:::

#### Exercice L’engrenage {Contrôle}
Une roue A de $30$ dents entraîne une roue B de $42$ dents.
1. Décomposer $30$ et $42$ en produits de facteurs premiers.
2. Trouver le plus petit multiple commun à $30$ et $42$.
3. Au bout de combien de tours de chaque roue l’engrenage revient-il pour la première fois à sa position de départ ?

::: corrige
1. $30 = 2 \times 3 \times 5$ et $42 = 2 \times 3 \times 7$
2. Multiples de $42$ : $42$ ; $84$ ; $126$ ; $168$ ; $210$. Le premier qui est divisible par $30$ est $210 = 30 \times 7$. Le plus petit multiple commun est $210$.
3. $210 \div 30 = 7$ et $210 \div 42 = 5$. La roue A a fait $7$ tours et la roue B a fait $5$ tours.
:::

#### Exercice Vrai ou faux {Contrôle}
Dire si chaque affirmation est vraie ou fausse. Justifier.
1. Tous les nombres impairs sont premiers.
2. Tous les nombres premiers sont impairs.
3. La somme de deux nombres premiers peut être un nombre premier.
4. Le produit de deux nombres premiers est un nombre premier.

::: corrige
1. **Faux** : $9$ est impair et divisible par $3$.
2. **Faux** : $2$ est premier et pair.
3. **Vrai** : $2 + 3 = 5$.
4. **Faux** : $3 \times 5 = 15$ est divisible par $3$ et par $5$.
:::

#### Exercice Le carrelage
Le sol d’une pièce rectangulaire mesure $540$ cm sur $360$ cm. On veut le recouvrir avec des dalles carrées entières, toutes identiques, les plus grandes possible.
1. Quelle est la mesure du côté d’une dalle ?
2. Combien faut-il de dalles ?

::: corrige
1. $540 = 2^2 \times 3^3 \times 5$ et $360 = 2^3 \times 3^2 \times 5$. Le plus grand diviseur commun est $2^2 \times 3^2 \times 5 = 180$. Une dalle mesure $180$ cm de côté.
2. $540 \div 180 = 3$ et $360 \div 180 = 2$. Il faut $3 \times 2 = 6$ dalles.
:::

#### Exercice Défi
Deux nombres premiers sont dits **jumeaux** si leur différence est $2$, comme $3$ et $5$.
1. Trouver tous les couples de nombres premiers jumeaux inférieurs à $50$.
2. Vérifier sur trois exemples, à partir de $5$ et $7$, que le nombre situé entre deux nombres premiers jumeaux est divisible par $6$.

::: corrige
1. $3$ et $5$ ; $5$ et $7$ ; $11$ et $13$ ; $17$ et $19$ ; $29$ et $31$ ; $41$ et $43$
2. Entre $5$ et $7$, il y a $6 = 6 \times 1$. Entre $11$ et $13$, il y a $12 = 6 \times 2$. Entre $17$ et $19$, il y a $18 = 6 \times 3$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Décompositions 1
Décomposer chaque nombre en produit de facteurs premiers.
1. $308$
2. $441$
3. $1\,170$
4. $110$
5. $154$
6. $40$
7. $120$
8. $165$

::: corrige
1. $308 = 2^{2} \times 7 \times 11$
2. $441 = 3^{2} \times 7^{2}$
3. $1\,170 = 2 \times 3^{2} \times 5 \times 13$
4. $110 = 2 \times 5 \times 11$
5. $154 = 2 \times 7 \times 11$
6. $40 = 2^{3} \times 5$
7. $120 = 2^{3} \times 3 \times 5$
8. $165 = 3 \times 5 \times 11$
:::

#### Exercice Décompositions 2
Décomposer chaque nombre en produit de facteurs premiers.
1. $126$
2. $84$
3. $117$
4. $770$
5. $60$
6. $264$
7. $660$
8. $150$

::: corrige
1. $126 = 2 \times 3^{2} \times 7$
2. $84 = 2^{2} \times 3 \times 7$
3. $117 = 3^{2} \times 13$
4. $770 = 2 \times 5 \times 7 \times 11$
5. $60 = 2^{2} \times 3 \times 5$
6. $264 = 2^{3} \times 3 \times 11$
7. $660 = 2^{2} \times 3 \times 5 \times 11$
8. $150 = 2 \times 3 \times 5^{2}$
:::

#### Exercice Décompositions 3
Décomposer chaque nombre en produit de facteurs premiers.
1. $154$
2. $52$
3. $396$
4. $210$
5. $200$
6. $98$
7. $50$
8. $165$

::: corrige
1. $154 = 2 \times 7 \times 11$
2. $52 = 2^{2} \times 13$
3. $396 = 2^{2} \times 3^{2} \times 11$
4. $210 = 2 \times 3 \times 5 \times 7$
5. $200 = 2^{3} \times 5^{2}$
6. $98 = 2 \times 7^{2}$
7. $50 = 2 \times 5^{2}$
8. $165 = 3 \times 5 \times 11$
:::

#### Exercice Fractions irréductibles 1
Rendre chaque fraction irréductible.
1. $\dfrac{270}{60}$
2. $\dfrac{154}{84}$
3. $\dfrac{18}{60}$
4. $\dfrac{42}{28}$
5. $\dfrac{130}{80}$
6. $\dfrac{98}{42}$
7. $\dfrac{60}{84}$
8. $\dfrac{90}{216}$

::: corrige
1. $\dfrac{9 \times 30}{2 \times 30} = \dfrac{9}{2}$
2. $\dfrac{11 \times 14}{6 \times 14} = \dfrac{11}{6}$
3. $\dfrac{3 \times 6}{10 \times 6} = \dfrac{3}{10}$
4. $\dfrac{3 \times 14}{2 \times 14} = \dfrac{3}{2}$
5. $\dfrac{13 \times 10}{8 \times 10} = \dfrac{13}{8}$
6. $\dfrac{7 \times 14}{3 \times 14} = \dfrac{7}{3}$
7. $\dfrac{5 \times 12}{7 \times 12} = \dfrac{5}{7}$
8. $\dfrac{5 \times 18}{12 \times 18} = \dfrac{5}{12}$
:::

#### Exercice Fractions irréductibles 2
Rendre chaque fraction irréductible.
1. $\dfrac{96}{156}$
2. $\dfrac{96}{108}$
3. $\dfrac{90}{84}$
4. $\dfrac{176}{330}$
5. $\dfrac{130}{156}$
6. $\dfrac{110}{100}$
7. $\dfrac{154}{140}$
8. $\dfrac{180}{195}$

::: corrige
1. $\dfrac{8 \times 12}{13 \times 12} = \dfrac{8}{13}$
2. $\dfrac{8 \times 12}{9 \times 12} = \dfrac{8}{9}$
3. $\dfrac{15 \times 6}{14 \times 6} = \dfrac{15}{14}$
4. $\dfrac{8 \times 22}{15 \times 22} = \dfrac{8}{15}$
5. $\dfrac{5 \times 26}{6 \times 26} = \dfrac{5}{6}$
6. $\dfrac{11 \times 10}{10 \times 10} = \dfrac{11}{10}$
7. $\dfrac{11 \times 14}{10 \times 14} = \dfrac{11}{10}$
8. $\dfrac{12 \times 15}{13 \times 15} = \dfrac{12}{13}$
:::

#### Exercice Fractions irréductibles 3
Rendre chaque fraction irréductible.
1. $\dfrac{130}{182}$
2. $\dfrac{84}{182}$
3. $\dfrac{140}{30}$
4. $\dfrac{270}{126}$
5. $\dfrac{30}{40}$
6. $\dfrac{24}{42}$
7. $\dfrac{294}{189}$
8. $\dfrac{294}{63}$

::: corrige
1. $\dfrac{5 \times 26}{7 \times 26} = \dfrac{5}{7}$
2. $\dfrac{6 \times 14}{13 \times 14} = \dfrac{6}{13}$
3. $\dfrac{14 \times 10}{3 \times 10} = \dfrac{14}{3}$
4. $\dfrac{15 \times 18}{7 \times 18} = \dfrac{15}{7}$
5. $\dfrac{3 \times 10}{4 \times 10} = \dfrac{3}{4}$
6. $\dfrac{4 \times 6}{7 \times 6} = \dfrac{4}{7}$
7. $\dfrac{14 \times 21}{9 \times 21} = \dfrac{14}{9}$
8. $\dfrac{14 \times 21}{3 \times 21} = \dfrac{14}{3}$
:::
