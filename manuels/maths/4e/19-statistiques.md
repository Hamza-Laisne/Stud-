---
titre: Statistiques
niveau: 4e
matiere: maths
numero: 19
objectifs: Lire et construire un diagramme circulaire | Calculer une moyenne | Déterminer et interpréter une médiane | Comparer des séries
---

## Le cours

### 1. Effectifs et fréquences

::: rappel
- L’**effectif** d’une valeur est le nombre de fois où elle apparaît.
- La **fréquence** d’une valeur est le quotient $\dfrac{\text{effectif de la valeur}}{\text{effectif total}}$. On l’exprime sous forme de fraction, de nombre décimal ou de pourcentage.
:::

### 2. Diagramme circulaire

::: prop
Dans un diagramme circulaire, l’angle de chaque secteur est **proportionnel à l’effectif**. L’effectif total correspond à $360°$.
:::

::: methode
$$\text{angle} = \dfrac{\text{effectif}}{\text{effectif total}} \times 360°$$
On trace un cercle, puis on reporte les angles les uns à la suite des autres avec un rapporteur.
:::

::: exemple
On demande à $60$ élèves comment ils viennent au collège.

| Transport | À pied | Bus | Voiture | Vélo | Total |
|---|:-:|:-:|:-:|:-:|:-:|
| Effectif | $15$ | $24$ | $12$ | $9$ | $60$ |
| Fréquence | $25\,\%$ | $40\,\%$ | $20\,\%$ | $15\,\%$ | $100\,\%$ |
| Angle | $90°$ | $144°$ | $72°$ | $54°$ | $360°$ |

<figure class="fig"><svg viewBox="0 0 232 136" width="232" height="136" font-family="Inter"><path d="M68 68L68.00 6.00A62 62 0 0 1 130.00 68.00Z" fill="#2F5BFF" stroke="#fff" stroke-width="2"/><rect x="150" y="25" width="13" height="13" rx="3" fill="#2F5BFF"/><text x="170.0" y="36.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="400">À pied</text><path d="M68 68L130.00 68.00A62 62 0 0 1 17.84 104.44Z" fill="#FFC531" stroke="#fff" stroke-width="2"/><rect x="150" y="47" width="13" height="13" rx="3" fill="#FFC531"/><text x="170.0" y="58.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="400">Bus</text><path d="M68 68L17.84 104.44A62 62 0 0 1 17.84 31.56Z" fill="#FF5A4E" stroke="#fff" stroke-width="2"/><rect x="150" y="69" width="13" height="13" rx="3" fill="#FF5A4E"/><text x="170.0" y="80.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="400">Voiture</text><path d="M68 68L17.84 31.56A62 62 0 0 1 68.00 6.00Z" fill="#17C39A" stroke="#fff" stroke-width="2"/><rect x="150" y="91" width="13" height="13" rx="3" fill="#17C39A"/><text x="170.0" y="102.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="400">Vélo</text></svg></figure>

:::

### 3. Moyenne

::: rappel
La **moyenne** d’une série est la somme de toutes les valeurs, divisée par l’effectif total. Avec un tableau d’effectifs, on multiplie chaque valeur par son effectif.
:::

::: exemple
Voici les notes d’une classe.

| Note | $8$ | $11$ | $14$ | $17$ |
|---|:-:|:-:|:-:|:-:|
| Effectif | $4$ | $6$ | $8$ | $2$ |

$\dfrac{8 \times 4 + 11 \times 6 + 14 \times 8 + 17 \times 2}{4 + 6 + 8 + 2} = \dfrac{244}{20} = 12{,}2$. La moyenne est $12{,}2$.
:::

### 4. Médiane

::: def
Une **médiane** d’une série est une valeur telle que :
- **au moins la moitié** des valeurs lui sont inférieures ou égales ;
- **au moins la moitié** des valeurs lui sont supérieures ou égales.
:::

::: methode Déterminer une médiane
1. On **range** les valeurs dans l’ordre croissant.
2. On regarde l’effectif total $N$.
   - Si $N$ est **impair**, la médiane est la valeur centrale.
   - Si $N$ est **pair**, on prend la moyenne des deux valeurs centrales.
:::

::: exemple
- $5$ ; $7$ ; $8$ ; $12$ ; $19$ : l’effectif est $5$. La médiane est la $3$e valeur, $8$.
- $4$ ; $6$ ; $9$ ; $11$ ; $15$ ; $16$ : l’effectif est $6$. $\dfrac{9 + 11}{2} = 10$ : une médiane est $10$.
:::

::: attention
La moyenne est sensible aux valeurs extrêmes, la médiane non. Dans la série $5$ ; $7$ ; $8$ ; $12$ ; $19$, si on remplace $19$ par $68$, la moyenne passe de $10{,}2$ à $20$, mais la médiane reste $8$.
:::

## Exercices

### Niveau 1 · Diagrammes circulaires

#### Exercice {Échauffement}
Calculer l’angle du secteur correspondant à chaque fréquence.
1. $50\,\%$
2. $10\,\%$
3. $35\,\%$
4. $\dfrac{1}{3}$

::: corrige
1. $\dfrac{50}{100} \times 360 = 180$, soit $180°$.
2. $\dfrac{10}{100} \times 360 = 36$, soit $36°$.
3. $\dfrac{35}{100} \times 360 = 126$, soit $126°$.
4. $\dfrac{1}{3} \times 360 = 120$, soit $120°$.
:::

#### Exercice Construire
On a demandé à $40$ élèves leur sport préféré : football, $16$ ; danse, $10$ ; basket, $8$ ; natation, $6$.
1. Calculer l’angle de chaque secteur.
2. Construire le diagramme circulaire.

::: corrige
1. $360 \div 40 = 9$ : chaque élève correspond à $9°$.
   - Football : $16 \times 9 = 144$, soit $144°$.
   - Danse : $10 \times 9 = 90$, soit $90°$.
   - Basket : $8 \times 9 = 72$, soit $72°$.
   - Natation : $6 \times 9 = 54$, soit $54°$.

   On vérifie : $144 + 90 + 72 + 54 = 360$.
2. On obtient :

<figure class="fig"><svg viewBox="0 0 240 136" width="240" height="136" font-family="Inter"><path d="M68 68L68.00 6.00A62 62 0 0 1 104.44 118.16Z" fill="#2F5BFF" stroke="#fff" stroke-width="2"/><rect x="150" y="25" width="13" height="13" rx="3" fill="#2F5BFF"/><text x="170.0" y="36.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="400">Football</text><path d="M68 68L104.44 118.16A62 62 0 0 1 17.84 104.44Z" fill="#FFC531" stroke="#fff" stroke-width="2"/><rect x="150" y="47" width="13" height="13" rx="3" fill="#FFC531"/><text x="170.0" y="58.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="400">Danse</text><path d="M68 68L17.84 104.44A62 62 0 0 1 17.84 31.56Z" fill="#FF5A4E" stroke="#fff" stroke-width="2"/><rect x="150" y="69" width="13" height="13" rx="3" fill="#FF5A4E"/><text x="170.0" y="80.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="400">Basket</text><path d="M68 68L17.84 31.56A62 62 0 0 1 68.00 6.00Z" fill="#17C39A" stroke="#fff" stroke-width="2"/><rect x="150" y="91" width="13" height="13" rx="3" fill="#17C39A"/><text x="170.0" y="102.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="400">Natation</text></svg></figure>

:::

#### Exercice Lire
Un diagramme circulaire présente les dépenses mensuelles d’une famille. Le secteur « logement » a un angle de $108°$ et le secteur « alimentation » un angle de $90°$. Le total des dépenses est de $2\,400$ €.
1. Quel pourcentage des dépenses le logement représente-t-il ?
2. Quelle somme la famille dépense-t-elle pour l’alimentation ?

::: corrige
1. $\dfrac{108}{360} \times 100 = 30$, soit $30\,\%$.
2. $\dfrac{90}{360} \times 2\,400 = 600$, soit $600$ €.
:::

### Niveau 2 · Moyenne

#### Exercice {Échauffement}
Calculer la moyenne de chaque série.
1. $12$ ; $15$ ; $9$ ; $14$
2. $3{,}5$ ; $4$ ; $4{,}5$ ; $6$ ; $7$

::: corrige
1. $\dfrac{12 + 15 + 9 + 14}{4} = \dfrac{50}{4} = 12{,}5$
2. $\dfrac{3{,}5 + 4 + 4{,}5 + 6 + 7}{5} = \dfrac{25}{5} = 5$
:::

#### Exercice Avec des effectifs
Le tableau donne le nombre d’enfants par famille dans un immeuble. Calculer le nombre moyen d’enfants par famille.

| Nombre d’enfants | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|:-:|:-:|:-:|:-:|:-:|
| Nombre de familles | $5$ | $6$ | $9$ | $4$ | $1$ |

::: corrige
$\dfrac{0 \times 5 + 1 \times 6 + 2 \times 9 + 3 \times 4 + 4 \times 1}{5 + 6 + 9 + 4 + 1} = \dfrac{40}{25} = 1{,}6$. La moyenne est $1{,}6$ enfant par famille.
:::

#### Exercice La note manquante
Après quatre contrôles, Rayan a $13$ de moyenne. Quelle note doit-il obtenir au cinquième pour avoir $14$ de moyenne ?

::: corrige
Somme des quatre notes : $4 \times 13 = 52$. Somme nécessaire pour cinq notes : $5 \times 14 = 70$. $70 - 52 = 18$ : il doit obtenir $18$.
:::

### Niveau 3 · Médiane

#### Exercice {Échauffement}
Déterminer une médiane de chaque série.
1. $4$ ; $9$ ; $12$ ; $13$ ; $20$ ; $21$ ; $25$
2. $15$ ; $8$ ; $11$ ; $3$ ; $9$
3. $7$ ; $2$ ; $10$ ; $5$ ; $14$ ; $6$

::: corrige
1. La série est rangée et a $7$ valeurs. La médiane est la $4$e valeur : $13$.
2. On range : $3$ ; $8$ ; $9$ ; $11$ ; $15$. La médiane est la $3$e valeur : $9$.
3. On range : $2$ ; $5$ ; $6$ ; $7$ ; $10$ ; $14$. $\dfrac{6 + 7}{2} = 6{,}5$ : une médiane est $6{,}5$.
:::

#### Exercice Trouver l’erreur
Pour la série $12$ ; $5$ ; $18$ ; $7$ ; $10$, Léna affirme : « La médiane est $18$, car c’est la valeur du milieu. » Corriger son erreur.

::: corrige
Il faut d’abord **ranger** les valeurs : $5$ ; $7$ ; $10$ ; $12$ ; $18$. La médiane est la $3$e valeur : $10$.
:::

#### Exercice Dans un tableau
Le tableau donne les pointures des élèves d’une classe.

| Pointure | $37$ | $38$ | $39$ | $40$ | $41$ | $42$ |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Effectif | $3$ | $5$ | $6$ | $4$ | $5$ | $2$ |

1. Quel est l’effectif total ?
2. Déterminer la pointure médiane.
3. Interpréter ce résultat.

::: corrige
1. $3 + 5 + 6 + 4 + 5 + 2 = 25$ élèves
2. La médiane est la $13$e valeur. Les $8$ premières valeurs sont $37$ ou $38$, et les valeurs de la $9$e à la $14$e sont $39$. La pointure médiane est $39$.
3. Au moins la moitié des élèves chaussent du $39$ ou moins, et au moins la moitié chaussent du $39$ ou plus.
:::

### Niveau 4 · Comme au contrôle

#### Exercice Les salaires {Contrôle}
Voici les salaires mensuels, en euros, des neuf employés d’une entreprise :
$1\,500$ ; $1\,500$ ; $1\,600$ ; $1\,600$ ; $1\,700$ ; $1\,800$ ; $1\,900$ ; $2\,000$ ; $6\,200$
1. Calculer le salaire moyen.
2. Déterminer le salaire médian.
3. Pourquoi ces deux valeurs sont-elles si différentes ? Laquelle décrit le mieux un salaire courant dans cette entreprise ?

::: corrige
1. La somme est $19\,800$ et $19\,800 \div 9 = 2\,200$. Le salaire moyen est $2\,200$ €.
2. Il y a $9$ valeurs rangées. La médiane est la $5$e : $1\,700$ €.
3. Le salaire de $6\,200$ € augmente fortement la moyenne, mais ne change pas la médiane. Huit employés sur neuf gagnent moins que la moyenne : la **médiane** décrit mieux un salaire courant.
:::

#### Exercice Les deux sauteurs {Contrôle}
Voici les longueurs, en mètres, des sauts de deux élèves.
- **Adam** : $3{,}80$ ; $4{,}10$ ; $3{,}90$ ; $4{,}00$ ; $4{,}20$
- **Hugo** : $3{,}20$ ; $4{,}60$ ; $3{,}50$ ; $4{,}50$ ; $4{,}20$

1. Calculer la moyenne de chaque élève.
2. Déterminer la médiane de chaque série.
3. Calculer l’écart entre le meilleur saut et le moins bon pour chacun. Quel élève est le plus régulier ?

::: corrige
1. Adam : $\dfrac{20}{5} = 4$ m. Hugo : $\dfrac{20}{5} = 4$ m.
2. Adam : $3{,}80$ ; $3{,}90$ ; $4{,}00$ ; $4{,}10$ ; $4{,}20$. La médiane est $4{,}00$ m. Hugo : $3{,}20$ ; $3{,}50$ ; $4{,}20$ ; $4{,}50$ ; $4{,}60$. La médiane est $4{,}20$ m.
3. Adam : $4{,}20 - 3{,}80 = 0{,}40$ m. Hugo : $4{,}60 - 3{,}20 = 1{,}40$ m. **Adam** est le plus régulier.
:::

#### Exercice Avec un tableur {Contrôle}
Un professeur a saisi les notes de la classe dans les cellules `B2` à `B26` d’un tableur.
1. Combien y a-t-il de notes ?
2. Quelle formule permet de calculer la moyenne ? La médiane ?
3. La moyenne affichée est $11{,}4$ et la médiane est $12$. Peut-on affirmer qu’au moins $13$ élèves ont eu $12$ ou plus ?

::: corrige
1. $26 - 2 + 1 = 25$ notes
2. `=MOYENNE(B2:B26)` et `=MEDIANE(B2:B26)`
3. **Oui.** Il y a $25$ notes : la médiane est la $13$e valeur. De la $13$e à la $25$e, les $13$ notes sont supérieures ou égales à $12$.
:::

#### Exercice Défi
Trouver cinq nombres entiers positifs dont la moyenne est $10$, la médiane $8$, et dont le plus grand est $20$. On donnera un exemple.

::: corrige
La somme est $5 \times 10 = 50$. Rangés, les nombres sont $a$, $b$, $8$, $c$ et $20$, avec $a + b + c = 50 - 28 = 22$, $a$ et $b$ inférieurs ou égaux à $8$, et $c$ compris entre $8$ et $20$.
Par exemple : $5$ ; $7$ ; $8$ ; $10$ ; $20$. On vérifie : $5 + 7 + 8 + 10 + 20 = 50$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Médianes 1
Déterminer une médiane de chaque série.
1. $20$ ; $20$ ; $4$ ; $26$ ; $28$ ; $26$ ; $29$ ; $28$ ; $17$ ; $21$ ; $21$ ; $14$
2. $18$ ; $13$ ; $13$ ; $16$ ; $8$ ; $8$ ; $10$ ; $6$
3. $10$ ; $11$ ; $25$ ; $29$ ; $27$ ; $7$ ; $24$ ; $14$ ; $17$ ; $25$
4. $18$ ; $14$ ; $21$ ; $15$ ; $20$ ; $12$ ; $26$ ; $6$ ; $4$ ; $11$
5. $5$ ; $18$ ; $24$ ; $14$ ; $22$ ; $27$ ; $22$ ; $14$ ; $24$ ; $15$

::: corrige
1. $4$ ; $14$ ; $17$ ; $20$ ; $20$ ; $21$ ; $21$ ; $26$ ; $26$ ; $28$ ; $28$ ; $29$. $N = 12$ : $(21 + 21) \div 2 = 21$. Une médiane est $21$.
2. $6$ ; $8$ ; $8$ ; $10$ ; $13$ ; $13$ ; $16$ ; $18$. $N = 8$ : $(10 + 13) \div 2 = 11{,}5$. Une médiane est $11{,}5$.
3. $7$ ; $10$ ; $11$ ; $14$ ; $17$ ; $24$ ; $25$ ; $25$ ; $27$ ; $29$. $N = 10$ : $(17 + 24) \div 2 = 20{,}5$. Une médiane est $20{,}5$.
4. $4$ ; $6$ ; $11$ ; $12$ ; $14$ ; $15$ ; $18$ ; $20$ ; $21$ ; $26$. $N = 10$ : $(14 + 15) \div 2 = 14{,}5$. Une médiane est $14{,}5$.
5. $5$ ; $14$ ; $14$ ; $15$ ; $18$ ; $22$ ; $22$ ; $24$ ; $24$ ; $27$. $N = 10$ : $(18 + 22) \div 2 = 20$. Une médiane est $20$.
:::

#### Exercice Médianes 2
Déterminer une médiane de chaque série.
1. $24$ ; $29$ ; $20$ ; $7$ ; $26$ ; $21$ ; $4$ ; $6$ ; $30$ ; $22$ ; $21$
2. $20$ ; $18$ ; $17$ ; $17$ ; $12$ ; $16$ ; $4$
3. $8$ ; $13$ ; $9$ ; $4$ ; $4$ ; $15$ ; $20$ ; $24$ ; $10$ ; $18$ ; $10$ ; $9$
4. $30$ ; $14$ ; $20$ ; $13$ ; $11$ ; $6$ ; $6$ ; $26$ ; $5$
5. $8$ ; $29$ ; $10$ ; $9$ ; $5$ ; $7$ ; $6$ ; $16$ ; $6$ ; $4$

::: corrige
1. $4$ ; $6$ ; $7$ ; $20$ ; $21$ ; $21$ ; $22$ ; $24$ ; $26$ ; $29$ ; $30$. $N = 11$ : la médiane est la $6$e valeur, $21$.
2. $4$ ; $12$ ; $16$ ; $17$ ; $17$ ; $18$ ; $20$. $N = 7$ : la médiane est la $4$e valeur, $17$.
3. $4$ ; $4$ ; $8$ ; $9$ ; $9$ ; $10$ ; $10$ ; $13$ ; $15$ ; $18$ ; $20$ ; $24$. $N = 12$ : $(10 + 10) \div 2 = 10$. Une médiane est $10$.
4. $5$ ; $6$ ; $6$ ; $11$ ; $13$ ; $14$ ; $20$ ; $26$ ; $30$. $N = 9$ : la médiane est la $5$e valeur, $13$.
5. $4$ ; $5$ ; $6$ ; $6$ ; $7$ ; $8$ ; $9$ ; $10$ ; $16$ ; $29$. $N = 10$ : $(7 + 8) \div 2 = 7{,}5$. Une médiane est $7{,}5$.
:::

#### Exercice Médianes 3
Déterminer une médiane de chaque série.
1. $25$ ; $27$ ; $26$ ; $24$ ; $5$ ; $30$ ; $21$ ; $18$ ; $24$ ; $11$ ; $9$
2. $23$ ; $20$ ; $12$ ; $5$ ; $30$ ; $10$ ; $5$ ; $6$ ; $20$
3. $18$ ; $11$ ; $6$ ; $5$ ; $5$ ; $25$ ; $16$ ; $24$ ; $30$ ; $12$ ; $19$ ; $17$
4. $26$ ; $13$ ; $5$ ; $25$ ; $27$ ; $27$ ; $5$
5. $13$ ; $7$ ; $23$ ; $20$ ; $4$ ; $19$ ; $28$ ; $4$ ; $22$ ; $27$ ; $9$

::: corrige
1. $5$ ; $9$ ; $11$ ; $18$ ; $21$ ; $24$ ; $24$ ; $25$ ; $26$ ; $27$ ; $30$. $N = 11$ : la médiane est la $6$e valeur, $24$.
2. $5$ ; $5$ ; $6$ ; $10$ ; $12$ ; $20$ ; $20$ ; $23$ ; $30$. $N = 9$ : la médiane est la $5$e valeur, $12$.
3. $5$ ; $5$ ; $6$ ; $11$ ; $12$ ; $16$ ; $17$ ; $18$ ; $19$ ; $24$ ; $25$ ; $30$. $N = 12$ : $(16 + 17) \div 2 = 16{,}5$. Une médiane est $16{,}5$.
4. $5$ ; $5$ ; $13$ ; $25$ ; $26$ ; $27$ ; $27$. $N = 7$ : la médiane est la $4$e valeur, $25$.
5. $4$ ; $4$ ; $7$ ; $9$ ; $13$ ; $19$ ; $20$ ; $22$ ; $23$ ; $27$ ; $28$. $N = 11$ : la médiane est la $6$e valeur, $19$.
:::

#### Exercice Moyennes 1
Calculer la moyenne de chaque série.
1. $6$ ; $11$ ; $19$ ; $16$ ; $14$
2. $13$ ; $14$ ; $6$ ; $12$ ; $8$
3. $11$ ; $16$ ; $19$ ; $7$
4. $19$ ; $16$ ; $8$ ; $4$
5. $4$ ; $6$ ; $19$ ; $16$ ; $5$
6. $17$ ; $14$ ; $10$ ; $13$ ; $9$

::: corrige
1. $66 \div 5 = 13{,}2$
2. $53 \div 5 = 10{,}6$
3. $53 \div 4 = 13{,}25$
4. $47 \div 4 = 11{,}75$
5. $50 \div 5 = 10$
6. $63 \div 5 = 12{,}6$
:::

#### Exercice Moyennes 2
Calculer la moyenne de chaque série.
1. $12$ ; $3$ ; $7$ ; $16$ ; $4$
2. $9$ ; $13$ ; $14$ ; $3$ ; $4$ ; $12$ ; $8$ ; $7$
3. $14$ ; $20$ ; $9$ ; $19$ ; $14$
4. $4$ ; $6$ ; $15$ ; $3$ ; $15$
5. $3$ ; $4$ ; $3$ ; $15$ ; $20$
6. $9$ ; $5$ ; $17$ ; $7$ ; $14$ ; $20$ ; $18$ ; $4$

::: corrige
1. $42 \div 5 = 8{,}4$
2. $70 \div 8 = 8{,}75$
3. $76 \div 5 = 15{,}2$
4. $43 \div 5 = 8{,}6$
5. $45 \div 5 = 9$
6. $94 \div 8 = 11{,}75$
:::
