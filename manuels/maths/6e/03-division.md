---
titre: La division
niveau: 6e
matiere: maths
numero: 3
objectifs: Effectuer une division euclidienne | Interpréter le quotient et le reste | Diviser un décimal par un entier | Résoudre des problèmes de partage
---

## Le cours

### 1. La division euclidienne

::: def Division euclidienne
Faire la **division euclidienne** de $47$ par $5$, c’est chercher combien de fois on peut mettre $5$ dans $47$, et ce qui reste :
$$47 = 5 \times 9 + 2.$$
- $47$ est le **dividende** (le nombre qu’on partage) ;
- $5$ est le **diviseur** (le nombre de parts, ou la taille d’un groupe) ;
- $9$ est le **quotient** (le résultat) ;
- $2$ est le **reste** (ce qui reste à la fin).

Le reste est **toujours plus petit que le diviseur** ($2 < 5$).
:::

::: exemple
On partage $47$ bonbons entre $5$ enfants : chacun en reçoit $9$ et il en reste $2$.
$$47 = 5 \times 9 + 2 \quad \text{et} \quad 2 < 5.$$
Le quotient est $9$, le reste est $2$.
:::

::: attention
Le reste doit toujours être **plus petit que le diviseur**. Si on trouve un reste plus grand, c’est qu’on peut encore donner une part de plus à chacun.
:::

::: methode Poser une division euclidienne
Exemple : $1\,573 \div 12$.
1. On prend le plus petit nombre formé par les premiers chiffres du dividende qui soit supérieur ou égal au diviseur : $15$.
2. En $15$, combien de fois $12$ ? $1$ fois. $15 - 12 = 3$.
3. On abaisse le chiffre suivant : $37$. En $37$, combien de fois $12$ ? $3$ fois ($36$). $37 - 36 = 1$.
4. On abaisse le dernier chiffre : $13$. En $13$, combien de fois $12$ ? $1$ fois. $13 - 12 = 1$.

Résultat : quotient $131$, reste $1$. Vérification : $12 \times 131 + 1 = 1\,572 + 1 = 1\,573$.
:::

::: def Divisible
Quand le reste est **nul**, la division « tombe juste ». Par exemple, $45 = 9 \times 5 + 0$ : on dit que $45$ est **divisible** par $9$, que $9$ est un **diviseur** de $45$, et que $45$ est un **multiple** de $9$.
:::

### 2. Diviser un nombre décimal par un nombre entier

::: methode
On pose la division comme pour les entiers. **Quand on abaisse le premier chiffre après la virgule, on place la virgule au quotient.** Si besoin, on ajoute des zéros après la virgule du dividende pour continuer.
:::

::: exemple
$27{,}6 \div 4$ : en $27$, $6$ fois $4$ ($24$), reste $3$. On abaisse le $6$ des dixièmes, donc on met la virgule au quotient : $36 \div 4 = 9$. Résultat : $27{,}6 \div 4 = 6{,}9$.

$9 \div 4$ : $9 = 9{,}00$. En $9$, $2$ fois, reste $1$ ; virgule ; $10 \div 4 = 2$ reste $2$ ; $20 \div 4 = 5$. Résultat : $9 \div 4 = 2{,}25$.
:::

::: attention Division qui ne s’arrête pas
Parfois, la division ne tombe jamais juste : $10 \div 3 = 3{,}333\ldots$ On donne alors une **valeur approchée** : $10 \div 3 \approx 3{,}33$ au centième.
:::

### 3. Choisir la bonne division

::: methode
- On cherche un nombre de parts **entières**, avec ce qui reste (des personnes, des objets qu’on ne coupe pas) : **division euclidienne**.
- On partage une quantité qu’on peut découper (une longueur, un prix, une masse) : **division décimale**.
:::

::: exemple
- $50$ élèves dans des minibus de $8$ places : $50 = 8 \times 6 + 2$. Il faut $7$ minibus (le 7ᵉ pour les $2$ élèves qui restent).
- $50$ € partagés entre $8$ amis : $50 \div 8 = 6{,}25$ €. Chacun reçoit $6{,}25$ €.
:::

## Exercices

### Niveau 1 · Division euclidienne

#### Exercice {Échauffement}
Donner le quotient et le reste, de tête :
1. $23 \div 5$
2. $40 \div 7$
3. $63 \div 9$
4. $50 \div 6$
5. $100 \div 8$
6. $35 \div 4$

::: corrige
1. $23 = 5 \times 4 + 3$ : quotient $4$, reste $3$.
2. $40 = 7 \times 5 + 5$ : quotient $5$, reste $5$.
3. $63 = 9 \times 7 + 0$ : quotient $7$, reste $0$.
4. $50 = 6 \times 8 + 2$ : quotient $8$, reste $2$.
5. $100 = 8 \times 12 + 4$ : quotient $12$, reste $4$.
6. $35 = 4 \times 8 + 3$ : quotient $8$, reste $3$.
:::

#### Exercice
Poser et effectuer les divisions euclidiennes, puis vérifier avec une égalité du type $47 = 5 \times 9 + 2$.
1. $758 \div 6$
2. $2\,345 \div 9$
3. $1\,573 \div 12$
4. $8\,040 \div 25$
5. $9\,999 \div 47$

::: corrige
1. $758 = 6 \times 126 + 2$.
2. $2\,345 = 9 \times 260 + 5$.
3. $1\,573 = 12 \times 131 + 1$.
4. $8\,040 = 25 \times 321 + 15$.
5. $9\,999 = 47 \times 212 + 35$.
:::

#### Exercice Vrai ou faux
1. L’égalité $87 = 9 \times 9 + 6$ traduit la division euclidienne de $87$ par $9$.
2. L’égalité $87 = 9 \times 8 + 15$ traduit la division euclidienne de $87$ par $8$.
3. L’égalité $87 = 8 \times 10 + 7$ traduit la division euclidienne de $87$ par $10$.

::: corrige
1. **Vrai** : le reste $6$ est plus petit que le diviseur $9$. Le quotient est $9$, le reste $6$.
2. **Faux** : le reste $15$ n’est pas plus petit que le diviseur $8$. La bonne égalité est $87 = 8 \times 10 + 7$.
3. **Vrai** : le reste $7$ est plus petit que le diviseur $10$. (Cette égalité traduit aussi la division de $87$ par $8$, car $7 < 8$.)
:::

#### Exercice Retrouver le nombre
1. Dans une division euclidienne, le diviseur est $7$, le quotient $13$ et le reste $4$. Quel est le dividende ?
2. Le diviseur est $15$, le quotient $20$ et le reste $11$. Quel est le dividende ?

::: corrige
1. $7 \times 13 + 4 = 95$.
2. $15 \times 20 + 11 = 311$.
:::

#### Exercice Divisible ou pas ?
Sans calculatrice, dire si :
1. $84$ est divisible par $7$ ;
2. $96$ est divisible par $5$ ;
3. $135$ est divisible par $9$ ;
4. $250$ est un multiple de $25$ ;
5. $13$ est un diviseur de $91$.

::: corrige
1. Oui : $84 = 7 \times 12$.
2. Non : $96 = 5 \times 19 + 1$.
3. Oui : $135 = 9 \times 15$.
4. Oui : $250 = 25 \times 10$.
5. Oui : $91 = 13 \times 7$.
:::

#### Exercice Quels restes ?
1. Quels sont tous les restes possibles dans une division euclidienne par $6$ ?
2. Pourquoi le reste ne peut-il pas valoir $6$ ?

::: corrige
1. $0$, $1$, $2$, $3$, $4$ ou $5$.
2. Avec un reste de $6$, on pourrait encore faire un groupe de $6$ : le quotient serait trop petit de $1$.
:::

### Niveau 2 · Problèmes de partage

#### Exercice {Échauffement}
On range $150$ œufs dans des boîtes de $12$.
1. Combien de boîtes pleines obtient-on ?
2. Combien reste-t-il d’œufs ?

::: corrige
$150 = 12 \times 12 + 6$.
1. $12$ boîtes pleines.
2. Il reste $6$ œufs.
:::

#### Exercice Le car
$263$ supporters doivent voyager en cars de $48$ places. Combien de cars faut-il réserver ?

::: corrige
$263 = 48 \times 5 + 23$. Cinq cars transportent $240$ personnes ; il en reste $23$, il faut un car de plus. Il faut réserver $6$ cars.
:::

#### Exercice Le calendrier
1. Combien de semaines complètes y a-t-il dans $365$ jours ? Combien de jours restent ?
2. Le 1ᵉʳ janvier d’une année (non bissextile) est un lundi. Quel jour sera le 31 décembre ?

::: corrige
1. $365 = 7 \times 52 + 1$ : $52$ semaines complètes et $1$ jour.
2. Le 31 décembre est le $365$ᵉ jour. Après $52$ semaines complètes (le $364$ᵉ jour est un dimanche), le $365$ᵉ jour est un **lundi**.
:::

#### Exercice Les secondes
Convertir $500$ secondes en minutes et secondes.

::: corrige
$500 = 60 \times 8 + 20$ : $500$ s $= 8$ min $20$ s.
:::

#### Exercice Le collier
Inès enfile des perles en répétant le motif : rouge, bleue, bleue, verte. De quelle couleur est la $50$ᵉ perle ?

::: corrige
Le motif a $4$ perles. $50 = 4 \times 12 + 2$ : après $12$ motifs complets ($48$ perles), la $50$ᵉ perle est la $2$ᵉ du motif : **bleue**.
:::

### Niveau 3 · Diviser un décimal par un entier

#### Exercice {Échauffement}
Calculer de tête :
1. $8{,}4 \div 2$
2. $9{,}6 \div 3$
3. $1{,}5 \div 5$
4. $0{,}8 \div 4$
5. $7 \div 2$
6. $6{,}3 \div 9$

::: corrige
1. $4{,}2$
2. $3{,}2$
3. $0{,}3$
4. $0{,}2$
5. $3{,}5$
6. $0{,}7$
:::

#### Exercice
Poser et calculer :
1. $27{,}6 \div 4$
2. $45{,}5 \div 7$
3. $3{,}12 \div 6$
4. $81{,}9 \div 9$
5. $0{,}56 \div 8$

::: corrige
1. $6{,}9$
2. $6{,}5$
3. $0{,}52$
4. $9{,}1$
5. $0{,}07$
:::

#### Exercice Ajouter des zéros
Poser et calculer en ajoutant des zéros après la virgule :
1. $9 \div 4$
2. $13 \div 8$
3. $7{,}1 \div 5$
4. $3 \div 8$

::: corrige
1. $2{,}25$
2. $1{,}625$
3. $1{,}42$
4. $0{,}375$
:::

#### Exercice Des divisions qui ne s’arrêtent pas
Calculer, puis donner un arrondi au centième :
1. $10 \div 3$
2. $5 \div 6$
3. $20 \div 7$

::: corrige
1. $10 \div 3 = 3{,}333\ldots \approx 3{,}33$
2. $5 \div 6 = 0{,}833\ldots \approx 0{,}83$
3. $20 \div 7 = 2{,}857\ldots \approx 2{,}86$
:::

#### Exercice Vérifier par une multiplication
Pour vérifier une division, on multiplie le quotient par le diviseur.
1. Vérifier que $45{,}5 \div 7 = 6{,}5$.
2. Malik affirme que $18{,}4 \div 4 = 4{,}6$. A-t-il raison ?
3. Sam affirme que $2{,}4 \div 6 = 4$. A-t-il raison ?

::: corrige
1. $6{,}5 \times 7 = 45{,}5$. C’est juste.
2. $4{,}6 \times 4 = 18{,}4$. Il a raison.
3. $4 \times 6 = 24 \neq 2{,}4$. Il a tort : $2{,}4 \div 6 = 0{,}4$.
:::

### Niveau 4 · Problèmes

#### Exercice Le restaurant
Six amis paient une addition de $97{,}50$ € à parts égales. Combien paie chacun ?

::: corrige
$97{,}50 \div 6 = 16{,}25$ €.
:::

#### Exercice La corde
On coupe une corde de $13{,}5$ m en $9$ morceaux de même longueur. Quelle est la longueur d’un morceau ?

::: corrige
$13{,}5 \div 9 = 1{,}5$ m.
:::

#### Exercice Le pack
Un pack de $6$ bouteilles d’eau coûte $3{,}54$ €. Une bouteille seule coûte $0{,}65$ €. Est-il plus avantageux d’acheter le pack ?

::: corrige
Prix d’une bouteille dans le pack : $3{,}54 \div 6 = 0{,}59$ €. C’est moins cher que $0{,}65$ € : le pack est plus avantageux.
:::

#### Exercice Euclidienne ou décimale ?
Pour chaque situation, dire quelle division utiliser, puis répondre.
1. $85$ € partagés entre $4$ personnes.
2. $85$ élèves par équipes de $4$ : combien d’équipes complètes ?
3. Un ruban de $85$ cm coupé en $4$ morceaux égaux.

::: corrige
1. Décimale : $85 \div 4 = 21{,}25$ €.
2. Euclidienne : $85 = 4 \times 21 + 1$ : $21$ équipes complètes, il reste $1$ élève.
3. Décimale : $85 \div 4 = 21{,}25$ cm.
:::

#### Exercice La moyenne {Contrôle}
Les notes de Nour sont $12$ ; $15{,}5$ ; $9$ ; $14$ et $17$.
1. Calculer la somme des notes.
2. Calculer la moyenne (somme divisée par le nombre de notes).

::: corrige
1. $12 + 15{,}5 + 9 + 14 + 17 = 67{,}5$.
2. $67{,}5 \div 5 = 13{,}5$.
:::

#### Exercice Les cartons {Contrôle}
Un libraire reçoit $1\,250$ livres. Il les range dans des cartons de $36$ livres.
1. Combien de cartons pleins peut-il remplir ?
2. Combien de livres restent hors des cartons ?
3. Une pile de $6$ de ces livres pèse $2{,}4$ kg. Quelle est la masse d’un livre ?

::: corrige
1. $1\,250 = 36 \times 34 + 26$ : $34$ cartons pleins.
2. $26$ livres.
3. $2{,}4 \div 6 = 0{,}4$ kg, soit $400$ g.
:::

#### Exercice Défi
Je suis un nombre entier compris entre $50$ et $70$. Divisé par $8$, je donne un reste de $3$. Divisé par $5$, je donne un reste de $4$. Qui suis-je ?

::: corrige
Nombres entre $50$ et $70$ de reste $3$ dans la division par $8$ : $51$ ($8 \times 6 + 3$), $59$ ($8 \times 7 + 3$), $67$ ($8 \times 8 + 3$).
Restes dans la division par $5$ : $51 \to 1$, $59 \to 4$, $67 \to 2$. Le nombre est $59$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Divisions euclidiennes 1
Effectuer la division euclidienne et donner le quotient et le reste :
1. $7\,705 \div 4$
2. $6\,487 \div 17$
3. $771 \div 21$
4. $1\,902 \div 20$
5. $4\,010 \div 71$
6. $2\,569 \div 94$
7. $605 \div 21$
8. $1\,254 \div 87$

::: corrige
1. $\text{quotient } 1926,\ \text{reste } 1\quad (7\,705 = 4 \times 1926 + 1)$
2. $\text{quotient } 381,\ \text{reste } 10\quad (6\,487 = 17 \times 381 + 10)$
3. $\text{quotient } 36,\ \text{reste } 15\quad (771 = 21 \times 36 + 15)$
4. $\text{quotient } 95,\ \text{reste } 2\quad (1\,902 = 20 \times 95 + 2)$
5. $\text{quotient } 56,\ \text{reste } 34\quad (4\,010 = 71 \times 56 + 34)$
6. $\text{quotient } 27,\ \text{reste } 31\quad (2\,569 = 94 \times 27 + 31)$
7. $\text{quotient } 28,\ \text{reste } 17\quad (605 = 21 \times 28 + 17)$
8. $\text{quotient } 14,\ \text{reste } 36\quad (1\,254 = 87 \times 14 + 36)$
:::

#### Exercice Divisions euclidiennes 2
Effectuer la division euclidienne et donner le quotient et le reste :
1. $3\,847 \div 20$
2. $7\,548 \div 71$
3. $6\,969 \div 70$
4. $9\,804 \div 29$
5. $1\,977 \div 14$
6. $6\,616 \div 5$
7. $3\,390 \div 46$
8. $5\,498 \div 29$

::: corrige
1. $\text{quotient } 192,\ \text{reste } 7\quad (3\,847 = 20 \times 192 + 7)$
2. $\text{quotient } 106,\ \text{reste } 22\quad (7\,548 = 71 \times 106 + 22)$
3. $\text{quotient } 99,\ \text{reste } 39\quad (6\,969 = 70 \times 99 + 39)$
4. $\text{quotient } 338,\ \text{reste } 2\quad (9\,804 = 29 \times 338 + 2)$
5. $\text{quotient } 141,\ \text{reste } 3\quad (1\,977 = 14 \times 141 + 3)$
6. $\text{quotient } 1323,\ \text{reste } 1\quad (6\,616 = 5 \times 1323 + 1)$
7. $\text{quotient } 73,\ \text{reste } 32\quad (3\,390 = 46 \times 73 + 32)$
8. $\text{quotient } 189,\ \text{reste } 17\quad (5\,498 = 29 \times 189 + 17)$
:::

#### Exercice Divisions euclidiennes 3
Effectuer la division euclidienne et donner le quotient et le reste :
1. $6\,137 \div 53$
2. $4\,276 \div 79$
3. $3\,641 \div 29$
4. $9\,751 \div 56$
5. $9\,229 \div 87$
6. $874 \div 10$
7. $5\,902 \div 26$
8. $3\,400 \div 20$

::: corrige
1. $\text{quotient } 115,\ \text{reste } 42\quad (6\,137 = 53 \times 115 + 42)$
2. $\text{quotient } 54,\ \text{reste } 10\quad (4\,276 = 79 \times 54 + 10)$
3. $\text{quotient } 125,\ \text{reste } 16\quad (3\,641 = 29 \times 125 + 16)$
4. $\text{quotient } 174,\ \text{reste } 7\quad (9\,751 = 56 \times 174 + 7)$
5. $\text{quotient } 106,\ \text{reste } 7\quad (9\,229 = 87 \times 106 + 7)$
6. $\text{quotient } 87,\ \text{reste } 4\quad (874 = 10 \times 87 + 4)$
7. $\text{quotient } 227,\ \text{reste } 0\quad (5\,902 = 26 \times 227 + 0)$
8. $\text{quotient } 170,\ \text{reste } 0\quad (3\,400 = 20 \times 170 + 0)$
:::

#### Exercice Divisions euclidiennes 4
Effectuer la division euclidienne et donner le quotient et le reste :
1. $6\,230 \div 21$
2. $1\,428 \div 6$
3. $8\,994 \div 97$
4. $3\,754 \div 59$
5. $7\,171 \div 29$
6. $6\,308 \div 96$
7. $5\,498 \div 27$
8. $3\,846 \div 85$

::: corrige
1. $\text{quotient } 296,\ \text{reste } 14\quad (6\,230 = 21 \times 296 + 14)$
2. $\text{quotient } 238,\ \text{reste } 0\quad (1\,428 = 6 \times 238 + 0)$
3. $\text{quotient } 92,\ \text{reste } 70\quad (8\,994 = 97 \times 92 + 70)$
4. $\text{quotient } 63,\ \text{reste } 37\quad (3\,754 = 59 \times 63 + 37)$
5. $\text{quotient } 247,\ \text{reste } 8\quad (7\,171 = 29 \times 247 + 8)$
6. $\text{quotient } 65,\ \text{reste } 68\quad (6\,308 = 96 \times 65 + 68)$
7. $\text{quotient } 203,\ \text{reste } 17\quad (5\,498 = 27 \times 203 + 17)$
8. $\text{quotient } 45,\ \text{reste } 21\quad (3\,846 = 85 \times 45 + 21)$
:::

#### Exercice Divisions euclidiennes 5
Effectuer la division euclidienne et donner le quotient et le reste :
1. $870 \div 64$
2. $5\,613 \div 36$
3. $5\,597 \div 40$
4. $6\,718 \div 76$
5. $5\,375 \div 64$
6. $1\,651 \div 30$
7. $3\,014 \div 42$
8. $9\,164 \div 74$

::: corrige
1. $\text{quotient } 13,\ \text{reste } 38\quad (870 = 64 \times 13 + 38)$
2. $\text{quotient } 155,\ \text{reste } 33\quad (5\,613 = 36 \times 155 + 33)$
3. $\text{quotient } 139,\ \text{reste } 37\quad (5\,597 = 40 \times 139 + 37)$
4. $\text{quotient } 88,\ \text{reste } 30\quad (6\,718 = 76 \times 88 + 30)$
5. $\text{quotient } 83,\ \text{reste } 63\quad (5\,375 = 64 \times 83 + 63)$
6. $\text{quotient } 55,\ \text{reste } 1\quad (1\,651 = 30 \times 55 + 1)$
7. $\text{quotient } 71,\ \text{reste } 32\quad (3\,014 = 42 \times 71 + 32)$
8. $\text{quotient } 123,\ \text{reste } 62\quad (9\,164 = 74 \times 123 + 62)$
:::

#### Exercice Diviser un décimal par un entier 1
Poser et calculer :
1. $22{,}2 \div 3$
2. $93{,}504 \div 6$
3. $331{,}2 \div 9$
4. $33{,}2 \div 2$
5. $186{,}9 \div 7$
6. $221{,}58 \div 9$
7. $16{,}568 \div 2$
8. $59{,}84 \div 2$

::: corrige
1. $7{,}4$
2. $15{,}584$
3. $36{,}8$
4. $16{,}6$
5. $26{,}7$
6. $24{,}62$
7. $8{,}284$
8. $29{,}92$
:::

#### Exercice Diviser un décimal par un entier 2
Poser et calculer :
1. $195{,}25 \div 5$
2. $16{,}65 \div 5$
3. $12{,}6 \div 7$
4. $31{,}365 \div 3$
5. $198 \div 9$
6. $56{,}8 \div 2$
7. $58{,}1 \div 7$
8. $268{,}47 \div 9$

::: corrige
1. $39{,}05$
2. $3{,}33$
3. $1{,}8$
4. $10{,}455$
5. $22$
6. $28{,}4$
7. $8{,}3$
8. $29{,}83$
:::

#### Exercice Diviser un décimal par un entier 3
Poser et calculer :
1. $245{,}7 \div 9$
2. $226{,}476 \div 6$
3. $28{,}17 \div 3$
4. $19{,}32 \div 6$
5. $131{,}28 \div 5$
6. $171{,}18 \div 6$
7. $1{,}11 \div 3$
8. $26{,}68 \div 4$

::: corrige
1. $27{,}3$
2. $37{,}746$
3. $9{,}39$
4. $3{,}22$
5. $26{,}256$
6. $28{,}53$
7. $0{,}37$
8. $6{,}67$
:::

#### Exercice Diviser un décimal par un entier 4
Poser et calculer :
1. $20{,}1 \div 3$
2. $169{,}2 \div 6$
3. $117{,}6 \div 6$
4. $60{,}2 \div 2$
5. $0{,}54 \div 2$
6. $140{,}98 \div 7$
7. $284{,}4 \div 9$
8. $261{,}982 \div 7$

::: corrige
1. $6{,}7$
2. $28{,}2$
3. $19{,}6$
4. $30{,}1$
5. $0{,}27$
6. $20{,}14$
7. $31{,}6$
8. $37{,}426$
:::

#### Exercice Diviser un décimal par un entier 5
Poser et calculer :
1. $98 \div 5$
2. $194{,}384 \div 8$
3. $42{,}145 \div 5$
4. $169{,}96 \div 7$
5. $64{,}944 \div 4$
6. $2{,}24 \div 2$
7. $90{,}9 \div 3$
8. $127{,}4 \div 4$

::: corrige
1. $19{,}6$
2. $24{,}298$
3. $8{,}429$
4. $24{,}28$
5. $16{,}236$
6. $1{,}12$
7. $30{,}3$
8. $31{,}85$
:::
