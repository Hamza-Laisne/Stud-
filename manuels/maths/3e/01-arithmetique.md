---
titre: Arithmétique
niveau: 3e
matiere: maths
numero: 1
objectifs: Décomposer un nombre entier en produit de facteurs premiers | Rendre une fraction irréductible | Résoudre des problèmes de partage et de coïncidence
---

## Le cours

### 1. Multiples, diviseurs et division euclidienne

::: def
$a$ et $b$ sont deux nombres entiers positifs, $b$ non nul. Effectuer la **division euclidienne** de $a$ par $b$, c’est trouver les entiers $q$ (quotient) et $r$ (reste) tels que :
$$a = b \times q + r \quad \text{avec} \quad r < b$$
Quand le reste est nul, $b$ est un **diviseur** de $a$, et $a$ est un **multiple** de $b$.
:::

::: exemple
- $157 = 12 \times 13 + 1$ : le quotient de $157$ par $12$ est $13$, le reste est $1$.
- $156 = 12 \times 13$ : $12$ et $13$ sont des diviseurs de $156$.
:::

::: rappel Critères de divisibilité
Un nombre entier est divisible :
- par $2$ si son chiffre des unités est $0$, $2$, $4$, $6$ ou $8$ ;
- par $5$ si son chiffre des unités est $0$ ou $5$ ;
- par $3$ si la somme de ses chiffres est divisible par $3$ ;
- par $9$ si la somme de ses chiffres est divisible par $9$.
:::

### 2. Nombres premiers et décomposition

::: def
Un **nombre premier** est un nombre entier positif qui a exactement deux diviseurs : $1$ et lui-même.
Les nombres premiers inférieurs à $50$ sont : $2$ ; $3$ ; $5$ ; $7$ ; $11$ ; $13$ ; $17$ ; $19$ ; $23$ ; $29$ ; $31$ ; $37$ ; $41$ ; $43$ ; $47$.
:::

::: prop
Tout nombre entier supérieur ou égal à $2$ se décompose en un **produit de facteurs premiers**. Cette décomposition est unique, à l’ordre des facteurs près.
:::

::: methode Décomposer un nombre
On divise par le plus petit nombre premier possible, et on recommence avec le quotient jusqu’à obtenir $1$.
:::

::: exemple Décomposer $306$ et $2\,220$
$306 = 2 \times 153 = 2 \times 3 \times 51 = 2 \times 3 \times 3 \times 17$, donc $306 = 2 \times 3^2 \times 17$.
$2\,220 = 2 \times 1\,110 = 2 \times 2 \times 555 = 2 \times 2 \times 3 \times 185 = 2 \times 2 \times 3 \times 5 \times 37$, donc $2\,220 = 2^2 \times 3 \times 5 \times 37$.
:::

::: astuce Est-il premier ?
Pour savoir si un nombre est premier, on essaie de le diviser par $2$, $3$, $5$, $7$, $11$… On s’arrête dès que le carré du nombre premier essayé dépasse le nombre.
Pour $97$ : ni $2$, ni $3$, ni $5$, ni $7$ ne le divisent, et $11^2 = 121 > 97$. Donc $97$ est premier.
:::

### 3. Fractions irréductibles

::: def
Une fraction est **irréductible** quand son numérateur et son dénominateur n’ont pas d’autre diviseur commun que $1$.
:::

::: methode Rendre une fraction irréductible
On décompose le numérateur et le dénominateur en produits de facteurs premiers, puis on simplifie par tous les facteurs communs.
:::

::: exemple
$$\dfrac{126}{90} = \dfrac{2 \times 3 \times 3 \times 7}{2 \times 3 \times 3 \times 5} = \dfrac{7}{5}$$
:::

### 4. Résoudre des problèmes

::: methode Reconnaître le type de problème
- **Partager en parts identiques sans reste** : on cherche un **diviseur commun**. Pour avoir le plus de parts possible, on prend le plus grand.
- **Retrouver deux événements en même temps** : on cherche un **multiple commun**. Pour la première fois, on prend le plus petit.
:::

::: exemple Partager
On veut faire des bouquets identiques avec $126$ roses et $90$ tulipes, en utilisant toutes les fleurs.
$126 = 2 \times 3^2 \times 7$ et $90 = 2 \times 3^2 \times 5$.
Les facteurs communs sont $2$, $3$ et $3$. Le plus grand diviseur commun est $2 \times 3 \times 3 = 18$.
On peut faire au maximum $18$ bouquets, avec $126 \div 18 = 7$ roses et $90 \div 18 = 5$ tulipes dans chacun.
:::

::: exemple Se retrouver
Deux phares s’allument ensemble. L’un s’allume toutes les $12$ s, l’autre toutes les $18$ s.
$12 = 2^2 \times 3$ et $18 = 2 \times 3^2$.
Le plus petit multiple commun contient chaque facteur premier, avec le plus grand exposant : $2^2 \times 3^2 = 36$.
Ils s’allument de nouveau ensemble au bout de $36$ s.
:::

::: histoire
Euclide, un mathématicien grec, a démontré vers 300 avant J.-C. qu’il existe une infinité de nombres premiers. Aujourd’hui, de très grands nombres premiers servent à protéger les paiements sur Internet.
:::

## Exercices

### Niveau 1 · Diviseurs et nombres premiers

#### Exercice {Échauffement}
Pour chaque nombre, dire s’il est divisible par $2$, par $3$, par $5$, par $9$.
1. $135$
2. $264$
3. $1\,170$
4. $2\,027$

::: corrige
1. $135$ est divisible par $3$, $5$ et $9$ (somme des chiffres : $9$).
2. $264$ est divisible par $2$ et $3$ (somme des chiffres : $12$).
3. $1\,170$ est divisible par $2$, $3$, $5$ et $9$ (somme des chiffres : $9$).
4. $2\,027$ n’est divisible par aucun de ces nombres (somme des chiffres : $11$).
:::

#### Exercice Division euclidienne
Écrire l’égalité de la division euclidienne de :
1. $275$ par $12$
2. $1\,000$ par $37$
3. $864$ par $24$
4. $58$ par $65$

::: corrige
1. $275 = 12 \times 22 + 11$
2. $1\,000 = 37 \times 27 + 1$
3. $864 = 24 \times 36$ (le reste est $0$)
4. $58 = 65 \times 0 + 58$
:::

#### Exercice Liste des diviseurs
Écrire la liste des diviseurs de :
1. $36$
2. $50$
3. $47$
4. $84$

::: corrige
1. $1$ ; $2$ ; $3$ ; $4$ ; $6$ ; $9$ ; $12$ ; $18$ ; $36$
2. $1$ ; $2$ ; $5$ ; $10$ ; $25$ ; $50$
3. $1$ ; $47$
4. $1$ ; $2$ ; $3$ ; $4$ ; $6$ ; $7$ ; $12$ ; $14$ ; $21$ ; $28$ ; $42$ ; $84$
:::

#### Exercice Premier ou non ?
Dire si chaque nombre est premier. Justifier.
1. $51$
2. $89$
3. $91$
4. $143$
5. $127$

::: corrige
1. $51 = 3 \times 17$ : non.
2. $89$ n’est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$, et $11^2 = 121 > 89$ : oui.
3. $91 = 7 \times 13$ : non.
4. $143 = 11 \times 13$ : non.
5. $127$ n’est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$, ni par $11$, et $13^2 = 169 > 127$ : oui.
:::

### Niveau 2 · Décomposer et simplifier

#### Exercice Produits de facteurs premiers {Échauffement}
Décomposer en produit de facteurs premiers.
1. $60$
2. $84$
3. $124$
4. $225$
5. $1\,001$
6. $1\,600$

::: corrige
1. $60 = 2^2 \times 3 \times 5$
2. $84 = 2^2 \times 3 \times 7$
3. $124 = 2^2 \times 31$
4. $225 = 3^2 \times 5^2$
5. $1\,001 = 7 \times 11 \times 13$
6. $1\,600 = 2^6 \times 5^2$
:::

#### Exercice Sans tout recalculer
On donne $A = 2^3 \times 3 \times 7$ et $B = 2 \times 3^2 \times 5$.
1. Sans calculer $A$, expliquer pourquoi $A$ est divisible par $21$ et par $8$.
2. $A$ est-il divisible par $9$ ? par $5$ ?
3. Donner la décomposition en produit de facteurs premiers de $A \times B$.
4. Quel est le plus grand diviseur commun à $A$ et $B$ ?

::: corrige
1. $A = (3 \times 7) \times 2^3 = 21 \times 8$ : $A$ est divisible par $21$ et par $8$.
2. $9 = 3^2$, et la décomposition de $A$ ne contient qu’un seul facteur $3$ : non. Elle ne contient pas le facteur $5$ : non.
3. $A \times B = 2^4 \times 3^3 \times 5 \times 7$
4. Les facteurs communs sont $2$ et $3$ : le plus grand diviseur commun est $2 \times 3 = 6$.
:::

#### Exercice Fractions irréductibles
Rendre chaque fraction irréductible.
1. $\dfrac{66}{30}$
2. $\dfrac{12}{51}$
3. $\dfrac{140}{340}$
4. $\dfrac{84}{126}$
5. $\dfrac{198}{154}$
6. $\dfrac{7 \times 140}{2\,310}$

::: corrige
1. $\dfrac{66}{30} = \dfrac{2 \times 3 \times 11}{2 \times 3 \times 5} = \dfrac{11}{5}$
2. $\dfrac{12}{51} = \dfrac{2 \times 2 \times 3}{3 \times 17} = \dfrac{4}{17}$
3. $\dfrac{140}{340} = \dfrac{2 \times 2 \times 5 \times 7}{2 \times 2 \times 5 \times 17} = \dfrac{7}{17}$
4. $\dfrac{84}{126} = \dfrac{2 \times 2 \times 3 \times 7}{2 \times 3 \times 3 \times 7} = \dfrac{2}{3}$
5. $\dfrac{198}{154} = \dfrac{2 \times 3 \times 3 \times 11}{2 \times 7 \times 11} = \dfrac{9}{7}$
6. $\dfrac{7 \times 140}{2\,310} = \dfrac{7 \times 2 \times 2 \times 5 \times 7}{2 \times 3 \times 5 \times 7 \times 11} = \dfrac{14}{33}$
:::

#### Exercice Déjà irréductible ?
Pour chaque fraction, dire si elle est irréductible. Justifier.
1. $\dfrac{35}{54}$
2. $\dfrac{39}{65}$
3. $\dfrac{121}{144}$
4. $\dfrac{57}{95}$

::: corrige
1. $35 = 5 \times 7$ et $54 = 2 \times 3^3$ : aucun facteur commun. Elle est irréductible.
2. $39 = 3 \times 13$ et $65 = 5 \times 13$ : non, $\dfrac{39}{65} = \dfrac{3}{5}$.
3. $121 = 11^2$ et $144 = 2^4 \times 3^2$ : aucun facteur commun. Elle est irréductible.
4. $57 = 3 \times 19$ et $95 = 5 \times 19$ : non, $\dfrac{57}{95} = \dfrac{3}{5}$.
:::

### Niveau 3 · Problèmes

#### Exercice Les sachets {Échauffement}
Un confiseur a $84$ caramels et $147$ sucettes. Il veut faire des sachets identiques en utilisant tous les bonbons.
1. Peut-il faire $12$ sachets ? $3$ sachets ?
2. Décomposer $84$ et $147$ en produits de facteurs premiers.
3. Quel est le plus grand nombre de sachets possible ? Donner la composition de chaque sachet.

::: corrige
1. $84 = 12 \times 7$, mais $147 = 12 \times 12 + 3$ : il ne peut pas faire $12$ sachets. $84 = 3 \times 28$ et $147 = 3 \times 49$ : il peut en faire $3$.
2. $84 = 2^2 \times 3 \times 7$ et $147 = 3 \times 7^2$.
3. Le plus grand diviseur commun est $3 \times 7 = 21$ : il peut faire $21$ sachets, avec $84 \div 21 = 4$ caramels et $147 \div 21 = 7$ sucettes dans chacun.
:::

#### Exercice Les ampoules
Deux ampoules clignotent. L’une s’allume toutes les $140$ secondes, l’autre toutes les $168$ secondes. À $20$ h, elles s’allument ensemble.
1. Décomposer $140$ et $168$ en produits de facteurs premiers.
2. À quelle heure s’allumeront-elles de nouveau ensemble pour la première fois ?

::: corrige
1. $140 = 2^2 \times 5 \times 7$ et $168 = 2^3 \times 3 \times 7$.
2. Le plus petit multiple commun est $2^3 \times 3 \times 5 \times 7 = 840$. $840$ s $= 14$ min : elles s’allumeront ensemble à $20$ h $14$ min.
:::

#### Exercice L’engrenage
Une roue A de $24$ dents entraîne une roue B de $18$ dents. On marque d’un point rouge les deux dents en contact au départ.

<figure class="fig"><svg viewBox="0 0 286 184" width="286" height="184" font-family="Inter"><circle cx="92.0" cy="92.0" r="68.0" fill="none" stroke="#2F5BFF" stroke-width="1.6"/><circle cx="211.0" cy="92.0" r="51.0" fill="none" stroke="#2F5BFF" stroke-width="1.6"/><circle cx="92.0" cy="92.0" r="3" fill="#0A0F1F"/><circle cx="211.0" cy="92.0" r="3" fill="#0A0F1F"/><text x="92.0" y="81.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="211.0" y="81.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="92.0" y="119.8" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">24 dents</text><text x="211.0" y="119.8" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">18 dents</text><circle cx="160.0" cy="92.0" r="5" fill="#FF5A4E"/></svg></figure>


1. Quand la roue A a fait un tour complet, combien de tours la roue B a-t-elle faits ?
2. Au bout de combien de tours de chaque roue les deux points rouges seront-ils de nouveau en contact, pour la première fois ?

::: corrige
1. $24 \div 18 = \dfrac{4}{3}$ : la roue B a fait $\dfrac{4}{3}$ de tour, soit un tour et un tiers.
2. $24 = 2^3 \times 3$ et $18 = 2 \times 3^2$ : le plus petit multiple commun est $2^3 \times 3^2 = 72$. Il faut que $72$ dents passent : $72 \div 24 = 3$ tours de la roue A et $72 \div 18 = 4$ tours de la roue B.
:::

#### Exercice Le carrelage
Une pièce rectangulaire mesure $4{,}20$ m sur $3{,}30$ m. On veut recouvrir le sol avec des carreaux carrés identiques, sans découpe. Le côté d’un carreau est un nombre entier de centimètres.
1. Peut-on utiliser des carreaux de $20$ cm de côté ?
2. Quelle est la plus grande taille possible pour les carreaux ?
3. Combien faut-il alors de carreaux ?

::: corrige
On convertit : $420$ cm et $330$ cm.
1. $330 = 20 \times 16 + 10$ : $20$ ne divise pas $330$, donc non.
2. $420 = 2^2 \times 3 \times 5 \times 7$ et $330 = 2 \times 3 \times 5 \times 11$. Le plus grand diviseur commun est $2 \times 3 \times 5 = 30$ : des carreaux de $30$ cm de côté.
3. $420 \div 30 = 14$ et $330 \div 30 = 11$. Il faut $14 \times 11 = 154$ carreaux.
:::

### Niveau 4 · Comme au brevet

#### Exercice Vrai ou faux {Contrôle}
Dire si chaque affirmation est vraie ou fausse. Justifier.
1. $2\,027$ est divisible par $3$.
2. La décomposition en produit de facteurs premiers de $180$ est $4 \times 9 \times 5$.
3. La somme de deux nombres premiers est toujours un nombre premier.
4. Tout nombre divisible par $4$ et par $6$ est divisible par $24$.
5. $\dfrac{15}{28}$ est une fraction irréductible.

::: corrige
1. Faux : $2 + 0 + 2 + 7 = 11$, et $11$ n’est pas divisible par $3$.
2. Faux : $4$ et $9$ ne sont pas premiers. $180 = 2^2 \times 3^2 \times 5$.
3. Faux : $3$ et $5$ sont premiers, mais $3 + 5 = 8$ n’est pas premier.
4. Faux : $12$ est divisible par $4$ et par $6$, mais pas par $24$.
5. Vrai : $15 = 3 \times 5$ et $28 = 2^2 \times 7$ n’ont aucun facteur premier commun.
:::

#### Exercice La fête du collège {Brevet}
Pour la fête du collège, les élèves de 3e ont préparé $240$ cookies et $150$ muffins. Ils veulent les répartir dans des boîtes identiques, en utilisant tous les gâteaux.
1. Décomposer $240$ et $150$ en produits de facteurs premiers.
2. a. Quel est le plus grand nombre de boîtes possible ?
   b. Donner la composition de chaque boîte.
3. Une boîte vide coûte $0{,}35$ €. Les élèves vendent chaque boîte $6$ €. Les ingrédients ont coûté $58$ €. Toutes les boîtes sont vendues. Quel bénéfice font-ils ?

::: corrige
1. $240 = 2^4 \times 3 \times 5$ et $150 = 2 \times 3 \times 5^2$.
2. a. Le plus grand diviseur commun est $2 \times 3 \times 5 = 30$ : ils peuvent faire $30$ boîtes.
   b. $240 \div 30 = 8$ et $150 \div 30 = 5$ : chaque boîte contient $8$ cookies et $5$ muffins.
3. Recettes : $30 \times 6 = 180$ €.
   Dépenses : $30 \times 0{,}35 + 58 = 10{,}50 + 58 = 68{,}50$ €.
   Bénéfice : $180 - 68{,}50 = 111{,}50$ €.
:::

#### Exercice Les deux lignes de bus {Brevet}
À la gare, un bus de la ligne A part toutes les $18$ minutes et un bus de la ligne B part toutes les $24$ minutes. À $7$ h, les deux bus partent en même temps.
1. À $8$ h $30$, un bus de la ligne A part-il de la gare ? Et un bus de la ligne B ?
2. À quelle heure les deux bus partiront-ils de nouveau ensemble pour la première fois ?
3. Combien de fois partiront-ils ensemble entre $7$ h et $19$ h, en comptant ces deux horaires ?

::: corrige
1. De $7$ h à $8$ h $30$, il s’écoule $90$ min. $90 = 18 \times 5$ : oui pour la ligne A. $90 = 24 \times 3 + 18$ : non pour la ligne B.
2. $18 = 2 \times 3^2$ et $24 = 2^3 \times 3$ : le plus petit multiple commun est $2^3 \times 3^2 = 72$. $72$ min $= 1$ h $12$ min : ils partiront ensemble à $8$ h $12$.
3. De $7$ h à $19$ h, il y a $12$ h, soit $720$ min. $720 \div 72 = 10$ : ils partent ensemble $10$ fois après $7$ h. En comptant $7$ h, cela fait $11$ fois.
:::

#### Exercice Tableur {Brevet}
On cherche les diviseurs de $276$ avec un tableur. Dans la colonne B, la fonction MOD donne le reste de la division euclidienne de $276$ par le nombre de la colonne A.

| | A | B |
|:-:|:-:|:-:|
| **1** | Diviseur testé | Reste |
| **2** | $1$ | $0$ |
| **3** | $2$ | $0$ |
| **4** | $3$ | $0$ |
| **5** | $4$ | $0$ |
| **6** | $5$ | $1$ |

1. Que signifie le nombre écrit dans la cellule B6 ?
2. Quel nombre doit s’afficher dans la cellule B7, en face de $6$ ? et dans la cellule B8, en face de $7$ ?
3. Décomposer $276$ en produit de facteurs premiers.
4. $276$ élèves participent à une course. On veut former des équipes de même effectif, avec plus de $10$ et moins de $20$ élèves par équipe. Combien y aura-t-il d’équipes, et de combien d’élèves ?

::: corrige
1. Le reste de la division euclidienne de $276$ par $5$ est $1$ : $5$ n’est pas un diviseur de $276$.
2. $276 = 6 \times 46$ : B7 affiche $0$. $276 = 7 \times 39 + 3$ : B8 affiche $3$.
3. $276 = 2^2 \times 3 \times 23$
4. Les diviseurs de $276$ sont $1$ ; $2$ ; $3$ ; $4$ ; $6$ ; $12$ ; $23$ ; $46$ ; $69$ ; $92$ ; $138$ ; $276$. Le seul qui convient est $12$ : on forme $276 \div 12 = 23$ équipes de $12$ élèves.
:::

#### Exercice Défi
Un professeur a entre $100$ et $200$ copies. S’il les range par paquets de $4$, de $5$ ou de $6$, il lui en reste toujours une. Combien peut-il avoir de copies ? Donner toutes les possibilités.

::: corrige
S’il enlève une copie, le nombre obtenu est un multiple de $4 = 2^2$, de $5$ et de $6 = 2 \times 3$.
Le plus petit multiple commun est $2^2 \times 3 \times 5 = 60$. Les multiples de $60$ sont $60$ ; $120$ ; $180$ ; $240$…
Il peut donc avoir $120 + 1 = 121$ copies ou $180 + 1 = 181$ copies : il y a **deux** réponses possibles.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Décomposer 1
Décomposer en produit de facteurs premiers.
1. $450$
2. $1\,100$
3. $220$
4. $1\,274$
5. $110$
6. $484$
7. $315$
8. $66$

::: corrige
1. $450 = 2 \times 3^2 \times 5^2$
2. $1\,100 = 2^2 \times 5^2 \times 11$
3. $220 = 2^2 \times 5 \times 11$
4. $1\,274 = 2 \times 7^2 \times 13$
5. $110 = 2 \times 5 \times 11$
6. $484 = 2^2 \times 11^2$
7. $315 = 3^2 \times 5 \times 7$
8. $66 = 2 \times 3 \times 11$
:::

#### Exercice Décomposer 2
Décomposer en produit de facteurs premiers.
1. $495$
2. $750$
3. $1\,650$
4. $2\,156$
5. $363$
6. $308$
7. $210$
8. $260$

::: corrige
1. $495 = 3^2 \times 5 \times 11$
2. $750 = 2 \times 3 \times 5^3$
3. $1\,650 = 2 \times 3 \times 5^2 \times 11$
4. $2\,156 = 2^2 \times 7^2 \times 11$
5. $363 = 3 \times 11^2$
6. $308 = 2^2 \times 7 \times 11$
7. $210 = 2 \times 3 \times 5 \times 7$
8. $260 = 2^2 \times 5 \times 13$
:::

#### Exercice Simplifier 1
Rendre chaque fraction irréductible.
1. $\dfrac{280}{315}$
2. $\dfrac{30}{75}$
3. $\dfrac{260}{182}$
4. $\dfrac{60}{225}$
5. $\dfrac{60}{50}$
6. $\dfrac{90}{75}$
7. $\dfrac{429}{495}$
8. $\dfrac{196}{336}$

::: corrige
1. $\dfrac{280}{315} = \dfrac{2 \times 2 \times 2 \times 5 \times 7}{3 \times 3 \times 5 \times 7} = \dfrac{8}{9}$
2. $\dfrac{30}{75} = \dfrac{2 \times 3 \times 5}{3 \times 5 \times 5} = \dfrac{2}{5}$
3. $\dfrac{260}{182} = \dfrac{2 \times 2 \times 5 \times 13}{2 \times 7 \times 13} = \dfrac{10}{7}$
4. $\dfrac{60}{225} = \dfrac{2 \times 2 \times 3 \times 5}{3 \times 3 \times 5 \times 5} = \dfrac{4}{15}$
5. $\dfrac{60}{50} = \dfrac{2 \times 2 \times 3 \times 5}{2 \times 5 \times 5} = \dfrac{6}{5}$
6. $\dfrac{90}{75} = \dfrac{2 \times 3 \times 3 \times 5}{3 \times 5 \times 5} = \dfrac{6}{5}$
7. $\dfrac{429}{495} = \dfrac{3 \times 11 \times 13}{3 \times 3 \times 5 \times 11} = \dfrac{13}{15}$
8. $\dfrac{196}{336} = \dfrac{2 \times 2 \times 7 \times 7}{2 \times 2 \times 2 \times 2 \times 3 \times 7} = \dfrac{7}{12}$
:::

#### Exercice Simplifier 2
Rendre chaque fraction irréductible.
1. $\dfrac{60}{108}$
2. $\dfrac{165}{195}$
3. $\dfrac{168}{231}$
4. $\dfrac{120}{135}$
5. $\dfrac{60}{72}$
6. $\dfrac{30}{45}$
7. $\dfrac{297}{429}$
8. $\dfrac{42}{112}$

::: corrige
1. $\dfrac{60}{108} = \dfrac{2 \times 2 \times 3 \times 5}{2 \times 2 \times 3 \times 3 \times 3} = \dfrac{5}{9}$
2. $\dfrac{165}{195} = \dfrac{3 \times 5 \times 11}{3 \times 5 \times 13} = \dfrac{11}{13}$
3. $\dfrac{168}{231} = \dfrac{2 \times 2 \times 2 \times 3 \times 7}{3 \times 7 \times 11} = \dfrac{8}{11}$
4. $\dfrac{120}{135} = \dfrac{2 \times 2 \times 2 \times 3 \times 5}{3 \times 3 \times 3 \times 5} = \dfrac{8}{9}$
5. $\dfrac{60}{72} = \dfrac{2 \times 2 \times 3 \times 5}{2 \times 2 \times 2 \times 3 \times 3} = \dfrac{5}{6}$
6. $\dfrac{30}{45} = \dfrac{2 \times 3 \times 5}{3 \times 3 \times 5} = \dfrac{2}{3}$
7. $\dfrac{297}{429} = \dfrac{3 \times 3 \times 3 \times 11}{3 \times 11 \times 13} = \dfrac{9}{13}$
8. $\dfrac{42}{112} = \dfrac{2 \times 3 \times 7}{2 \times 2 \times 2 \times 2 \times 7} = \dfrac{3}{8}$
:::

#### Exercice Diviseur et multiple communs
Décomposer les deux nombres, puis donner leur plus grand diviseur commun et leur plus petit multiple commun non nul.
1. $12$ et $63$
2. $50$ et $70$
3. $36$ et $54$
4. $12$ et $30$
5. $24$ et $90$
6. $42$ et $45$
7. $30$ et $75$
8. $30$ et $54$

::: corrige
1. $12 = 2^2 \times 3$ et $63 = 3^2 \times 7$ : diviseur $3$, multiple $252$
2. $50 = 2 \times 5^2$ et $70 = 2 \times 5 \times 7$ : diviseur $10$, multiple $350$
3. $36 = 2^2 \times 3^2$ et $54 = 2 \times 3^3$ : diviseur $18$, multiple $108$
4. $12 = 2^2 \times 3$ et $30 = 2 \times 3 \times 5$ : diviseur $6$, multiple $60$
5. $24 = 2^3 \times 3$ et $90 = 2 \times 3^2 \times 5$ : diviseur $6$, multiple $360$
6. $42 = 2 \times 3 \times 7$ et $45 = 3^2 \times 5$ : diviseur $3$, multiple $630$
7. $30 = 2 \times 3 \times 5$ et $75 = 3 \times 5^2$ : diviseur $15$, multiple $150$
8. $30 = 2 \times 3 \times 5$ et $54 = 2 \times 3^3$ : diviseur $6$, multiple $270$
:::

