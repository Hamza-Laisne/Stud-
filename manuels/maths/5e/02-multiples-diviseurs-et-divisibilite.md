---
titre: Multiples, diviseurs et divisibilité
niveau: 5e
matiere: maths
numero: 2
objectifs: Reconnaître un multiple et un diviseur | Trouver tous les diviseurs d’un nombre | Utiliser les critères de divisibilité par 2, 3, 5, 9 et 10 | Résoudre des problèmes de partage
---

## Le cours

### 1. Multiples et diviseurs

::: def
Quand le **reste** de la division euclidienne d’un nombre entier par un autre est **nul**, on dit que :
- le premier nombre est un **multiple** du second ;
- le second est un **diviseur** du premier ;
- le premier est **divisible** par le second.
:::

::: exemple
$56 = 8 \times 7$ (le reste de la division de $56$ par $8$ est nul). On peut dire :
- $56$ est un multiple de $8$ (et de $7$) ;
- $8$ est un diviseur de $56$ (et $7$ aussi) ;
- $56$ est divisible par $8$ (et par $7$).

En revanche, $58 = 8 \times 7 + 2$ : le reste vaut $2$, donc $58$ n’est pas divisible par $8$.
:::

::: attention
- Tout nombre entier est un multiple de $1$ et de lui-même.
- $0$ est un multiple de tous les nombres ($0 = 5 \times 0$), mais on ne divise jamais par $0$.
- Un nombre non nul a une **infinité** de multiples, mais un nombre **limité** de diviseurs.
:::

### 2. Trouver tous les diviseurs d’un nombre

::: methode
On cherche les diviseurs **par paires** : chaque fois qu’on trouve un diviseur, le quotient en est un autre. On teste $1$, $2$, $3$… et on s’arrête quand les paires se rejoignent.
:::

::: exemple Les diviseurs de 36
$36 = 1 \times 36 = 2 \times 18 = 3 \times 12 = 4 \times 9 = 6 \times 6$. ($5$ ne divise pas $36$, et après $6$ on retrouverait les mêmes paires.)
Les diviseurs de $36$ sont : $1$ ; $2$ ; $3$ ; $4$ ; $6$ ; $9$ ; $12$ ; $18$ ; $36$.
:::

### 3. Les critères de divisibilité

::: prop Un nombre entier est divisible…
- **par $2$** si son chiffre des unités est $0$, $2$, $4$, $6$ ou $8$ (c’est un nombre **pair**) ;
- **par $5$** si son chiffre des unités est $0$ ou $5$ ;
- **par $10$** si son chiffre des unités est $0$ ;
- **par $3$** si la **somme de ses chiffres** est divisible par $3$ ;
- **par $9$** si la **somme de ses chiffres** est divisible par $9$.
:::

::: exemple
- $4\,725$ : la somme des chiffres est $4 + 7 + 2 + 5 = 18$. $18$ est divisible par $3$ et par $9$, donc $4\,725$ aussi. Il se termine par $5$ : il est aussi divisible par $5$, mais pas par $2$ ni par $10$.
- $1\,042$ : $1 + 0 + 4 + 2 = 7$, qui n’est pas divisible par $3$ : $1\,042$ n’est divisible ni par $3$, ni par $9$.
:::

::: attention
Un nombre divisible par $9$ est toujours divisible par $3$ (car $9 = 3 \times 3$). Mais l’inverse est faux : $12$ est divisible par $3$, pas par $9$.
:::

### 4. Les nombres premiers

::: def
Un **nombre premier** est un nombre entier qui a **exactement deux diviseurs** : $1$ et lui-même.
:::

::: exemple
- $7$ est premier : ses seuls diviseurs sont $1$ et $7$.
- $15$ n’est pas premier : il est divisible par $3$ et par $5$.
- $1$ n’est **pas** premier : il n’a qu’un seul diviseur.

Les nombres premiers inférieurs à $30$ sont : $2$ ; $3$ ; $5$ ; $7$ ; $11$ ; $13$ ; $17$ ; $19$ ; $23$ ; $29$.
:::

::: histoire Le crible d’Ératosthène
Il y a plus de $2\,000$ ans, le savant grec Ératosthène trouvait les nombres premiers ainsi : il écrivait les nombres de $2$ à $100$, barrait tous les multiples de $2$ (sauf $2$), puis tous ceux de $3$ (sauf $3$), puis de $5$, puis de $7$. Les nombres restants sont premiers. On sait aussi depuis Euclide qu’il existe une **infinité** de nombres premiers.
:::

## Exercices

### Niveau 1 · Le vocabulaire

#### Exercice {Échauffement}
On sait que $84 = 7 \times 12$. Compléter avec « multiple », « diviseur » ou « divisible ».
1. $84$ est un … de $7$.
2. $12$ est un … de $84$.
3. $84$ est … par $12$.
4. $7$ est un … de $84$.

::: corrige
1. multiple
2. diviseur
3. divisible
4. diviseur
:::

#### Exercice Vrai ou faux
Justifier chaque réponse.
1. $45$ est un multiple de $9$.
2. $6$ est un diviseur de $40$.
3. $91$ est divisible par $7$.
4. $1$ est un diviseur de tous les nombres entiers.
5. $100$ est un multiple de $8$.

::: corrige
1. **Vrai** : $45 = 9 \times 5$.
2. **Faux** : $40 = 6 \times 6 + 4$, le reste n’est pas nul.
3. **Vrai** : $91 = 7 \times 13$.
4. **Vrai** : tout nombre est égal à $1 \times$ lui-même.
5. **Faux** : $100 = 8 \times 12 + 4$.
:::

#### Exercice Les listes
1. Écrire les dix premiers multiples de $7$ (en commençant par $0$).
2. Écrire tous les multiples de $12$ compris entre $50$ et $100$.
3. Écrire tous les diviseurs de $30$.

::: corrige
1. $0$ ; $7$ ; $14$ ; $21$ ; $28$ ; $35$ ; $42$ ; $49$ ; $56$ ; $63$.
2. $60$ ; $72$ ; $84$ ; $96$.
3. $30 = 1 \times 30 = 2 \times 15 = 3 \times 10 = 5 \times 6$ : les diviseurs sont $1$ ; $2$ ; $3$ ; $5$ ; $6$ ; $10$ ; $15$ ; $30$.
:::

### Niveau 2 · Trouver les diviseurs

#### Exercice {Échauffement}
Trouver tous les diviseurs de chaque nombre, en les cherchant par paires.
1. $18$
2. $28$
3. $45$
4. $64$

::: corrige
1. $1 \times 18 = 2 \times 9 = 3 \times 6$ : $1$ ; $2$ ; $3$ ; $6$ ; $9$ ; $18$.
2. $1 \times 28 = 2 \times 14 = 4 \times 7$ : $1$ ; $2$ ; $4$ ; $7$ ; $14$ ; $28$.
3. $1 \times 45 = 3 \times 15 = 5 \times 9$ : $1$ ; $3$ ; $5$ ; $9$ ; $15$ ; $45$.
4. $1 \times 64 = 2 \times 32 = 4 \times 16 = 8 \times 8$ : $1$ ; $2$ ; $4$ ; $8$ ; $16$ ; $32$ ; $64$.
:::

#### Exercice Le nombre de diviseurs
1. Trouver tous les diviseurs de $60$. Combien y en a-t-il ?
2. Trouver un nombre entre $10$ et $20$ qui a exactement $6$ diviseurs.
3. Pourquoi $49$ a-t-il un nombre **impair** de diviseurs ?

::: corrige
1. $1 \times 60 = 2 \times 30 = 3 \times 20 = 4 \times 15 = 5 \times 12 = 6 \times 10$ : $1$ ; $2$ ; $3$ ; $4$ ; $5$ ; $6$ ; $10$ ; $12$ ; $15$ ; $20$ ; $30$ ; $60$, soit $12$ diviseurs.
2. $12$ ($1$ ; $2$ ; $3$ ; $4$ ; $6$ ; $12$) ou $18$ ($1$ ; $2$ ; $3$ ; $6$ ; $9$ ; $18$).
3. Les diviseurs vont par paires ($1 \times 49$, $7 \times 7$), mais la paire $7 \times 7$ ne donne qu’**un seul** diviseur : $7$. On obtient $1$ ; $7$ ; $49$, soit $3$ diviseurs.
:::

### Niveau 3 · Les critères de divisibilité

#### Exercice {Échauffement}
Recopier et compléter le tableau par « oui » ou « non ».

| Nombre | par $2$ | par $3$ | par $5$ | par $9$ | par $10$ |
|---|---|---|---|---|---|
| $234$ | | | | | |
| $1\,035$ | | | | | |
| $7\,290$ | | | | | |
| $4\,001$ | | | | | |

::: corrige
| Nombre | par $2$ | par $3$ | par $5$ | par $9$ | par $10$ |
|---|---|---|---|---|---|
| $234$ (somme $9$) | oui | oui | non | oui | non |
| $1\,035$ (somme $9$) | non | oui | oui | oui | non |
| $7\,290$ (somme $18$) | oui | oui | oui | oui | oui |
| $4\,001$ (somme $5$) | non | non | non | non | non |
:::

#### Exercice Le chiffre manquant
Dans chaque cas, trouver toutes les valeurs possibles du chiffre manquant ■.
1. $5■2$ est divisible par $3$.
2. $■47$ est divisible par $9$.
3. $83■$ est divisible par $5$ et par $3$.
4. $1■4$ est divisible par $2$ et par $9$.

::: corrige
1. $5 + ■ + 2 = 7 + ■$ doit être un multiple de $3$ : $■ = 2$, $5$ ou $8$ ($522$, $552$, $582$).
2. $■ + 4 + 7 = 11 + ■$ doit valoir $18$ : $■ = 7$ ($747$).
3. Divisible par $5$ : $■ = 0$ ou $5$. Somme : $8 + 3 + 0 = 11$ (non) ; $8 + 3 + 5 = 16$ (non). **Aucune** valeur ne convient.
4. Il se termine par $4$, donc il est pair. Somme $1 + ■ + 4 = 5 + ■$ doit valoir $9$ : $■ = 4$ ($144$).
:::

#### Exercice Le plus petit et le plus grand
1. Quel est le plus petit nombre de trois chiffres divisible par $9$ ?
2. Quel est le plus grand nombre de quatre chiffres divisible par $3$ et par $5$ ?

::: corrige
1. $108$ (car $1 + 0 + 8 = 9$, et $100$ à $107$ ne conviennent pas).
2. Il doit se terminer par $0$ ou $5$. On part de $9\,995$ : $9 + 9 + 9 + 5 = 32$, non. $9\,990$ : $9 + 9 + 9 + 0 = 27$, oui. Réponse : $9\,990$.
:::

#### Exercice Vrai ou faux
1. Un nombre divisible par $9$ est divisible par $3$.
2. Un nombre divisible par $3$ est divisible par $9$.
3. Un nombre divisible par $10$ est divisible par $2$ et par $5$.
4. Un nombre qui se termine par $3$ est divisible par $3$.

::: corrige
1. **Vrai** : $9 = 3 \times 3$.
2. **Faux** : $6$ est divisible par $3$ mais pas par $9$ (contre-exemple).
3. **Vrai** : il se termine par $0$.
4. **Faux** : $13$ se termine par $3$ mais n’est pas divisible par $3$.
:::

### Niveau 4 · Les nombres premiers

#### Exercice {Échauffement}
Les nombres suivants sont-ils premiers ? Justifier.
1. $19$
2. $21$
3. $27$
4. $31$
5. $51$
6. $2$

::: corrige
1. Oui : seuls $1$ et $19$ le divisent.
2. Non : $21 = 3 \times 7$.
3. Non : $27 = 3 \times 9$.
4. Oui : ni $2$, ni $3$, ni $5$ ne le divisent (et $7 \times 7 = 49 > 31$).
5. Non : $5 + 1 = 6$, divisible par $3$ ; $51 = 3 \times 17$.
6. Oui : c’est le seul nombre premier pair.
:::

#### Exercice Le crible
1. Écrire les nombres de $2$ à $50$. Barrer les multiples de $2$ (sauf $2$), puis de $3$ (sauf $3$), puis de $5$ (sauf $5$), puis de $7$ (sauf $7$).
2. Écrire la liste des nombres premiers inférieurs à $50$.

::: corrige
2. $2$ ; $3$ ; $5$ ; $7$ ; $11$ ; $13$ ; $17$ ; $19$ ; $23$ ; $29$ ; $31$ ; $37$ ; $41$ ; $43$ ; $47$ (soit $15$ nombres).
:::

#### Exercice Décomposer
Écrire chaque nombre comme un produit de nombres premiers.
1. $30$
2. $36$
3. $84$

::: corrige
1. $30 = 2 \times 3 \times 5$
2. $36 = 2 \times 2 \times 3 \times 3$
3. $84 = 2 \times 2 \times 3 \times 7$
:::

### Niveau 5 · Problèmes

#### Exercice {Échauffement}
Un fleuriste a $48$ roses. Il veut faire des bouquets ayant tous le même nombre de roses, sans qu’il en reste.
1. Peut-il faire des bouquets de $5$ roses ? De $6$ roses ?
2. Donner toutes les tailles de bouquets possibles (avec au moins $2$ roses par bouquet et au moins $2$ bouquets).

::: corrige
1. $5$ : non ($48$ ne se termine ni par $0$ ni par $5$). $6$ : oui, $48 = 6 \times 8$, soit $8$ bouquets.
2. Ce sont les diviseurs de $48$ autres que $1$ et $48$ : $2$ ; $3$ ; $4$ ; $6$ ; $8$ ; $12$ ; $16$ ; $24$ roses par bouquet.
:::

#### Exercice Les rangées
Le professeur d’EPS veut placer les $24$ élèves de la classe en rangées égales (au moins $2$ rangées et au moins $2$ élèves par rangée). Donner toutes les dispositions possibles.

::: corrige
$24 = 2 \times 12 = 3 \times 8 = 4 \times 6$. Les dispositions sont : $2$ rangées de $12$ ; $3$ de $8$ ; $4$ de $6$ ; $6$ de $4$ ; $8$ de $3$ ; $12$ de $2$.
:::

#### Exercice Les sachets de bonbons
Lina a $60$ bonbons à la fraise et $36$ bonbons au citron. Elle veut faire des sachets **identiques** (même nombre de bonbons à la fraise dans chacun, même nombre au citron), en utilisant tous les bonbons.
1. Peut-elle faire $6$ sachets ? Que contiendrait chaque sachet ?
2. Peut-elle faire $8$ sachets ?
3. Quel est le plus grand nombre de sachets possible ?

::: corrige
1. Oui : $60 \div 6 = 10$ et $36 \div 6 = 6$. Chaque sachet contient $10$ bonbons à la fraise et $6$ au citron.
2. Non : $8$ ne divise pas $60$ ($60 = 8 \times 7 + 4$).
3. Il faut un nombre qui divise à la fois $60$ et $36$. Diviseurs de $60$ : $1$ ; $2$ ; $3$ ; $4$ ; $5$ ; $6$ ; $10$ ; $12$ ; $15$ ; $20$ ; $30$ ; $60$. Diviseurs de $36$ : $1$ ; $2$ ; $3$ ; $4$ ; $6$ ; $9$ ; $12$ ; $18$ ; $36$. Le plus grand diviseur commun est $12$ : $12$ sachets de $5$ bonbons à la fraise et $3$ au citron.
:::

#### Exercice Les deux phares
Un phare s’allume toutes les $6$ secondes, un autre toutes les $8$ secondes. Ils s’allument ensemble à minuit pile. Au bout de combien de secondes s’allumeront-ils de nouveau en même temps ?

::: corrige
Multiples de $6$ : $6$ ; $12$ ; $18$ ; $24$ ; $30$… Multiples de $8$ : $8$ ; $16$ ; $24$ ; $32$… Le premier multiple commun est $24$ : ils s’allumeront ensemble au bout de $24$ secondes.
:::

#### Exercice Simplifier une fraction
1. Les nombres $54$ et $72$ sont-ils divisibles par $2$ ? par $3$ ? par $9$ ?
2. En déduire une écriture simplifiée de $\dfrac{54}{72}$.

::: corrige
1. Tous les deux sont pairs ; $5 + 4 = 9$ et $7 + 2 = 9$, donc ils sont divisibles par $3$ et par $9$.
2. $\dfrac{54}{72} = \dfrac{54 \div 9}{72 \div 9} = \dfrac{6}{8} = \dfrac{6 \div 2}{8 \div 2} = \dfrac{3}{4}$.
:::

### Niveau 6 · Comme au contrôle

#### Exercice Bilan {Contrôle}
1. $1\,170$ est-il divisible par $2$ ? par $3$ ? par $5$ ? par $9$ ? par $10$ ? Justifier.
2. Donner tous les diviseurs de $42$.
3. $43$ est-il un nombre premier ? Justifier.
4. Justifier que $91$ n’est pas premier.

::: corrige
1. Il se termine par $0$ : divisible par $2$, $5$ et $10$. Somme des chiffres : $1 + 1 + 7 + 0 = 9$ : divisible par $3$ et par $9$.
2. $1 \times 42 = 2 \times 21 = 3 \times 14 = 6 \times 7$ : $1$ ; $2$ ; $3$ ; $6$ ; $7$ ; $14$ ; $21$ ; $42$.
3. Oui : $43$ n’est divisible ni par $2$, ni par $3$ ($4 + 3 = 7$), ni par $5$, ni par $7$ ($43 = 7 \times 6 + 1$). Comme $7 \times 7 = 49 > 43$, il n’y a pas d’autre diviseur à tester.
4. $91 = 7 \times 13$ : il a d’autres diviseurs que $1$ et $91$.
:::

#### Exercice Le carrelage {Contrôle}
Une pièce rectangulaire mesure $360$ cm sur $270$ cm. On veut la carreler avec des carreaux **carrés** tous identiques, sans les couper. La longueur du côté d’un carreau est un nombre entier de centimètres.
1. Peut-on utiliser des carreaux de $30$ cm de côté ? Combien en faudrait-il ?
2. Peut-on utiliser des carreaux de $20$ cm de côté ?
3. Quelle est la plus grande taille de carreau possible ?

::: corrige
1. Oui : $360 \div 30 = 12$ et $270 \div 30 = 9$. Il faut $12 \times 9 = 108$ carreaux.
2. Non : $270 \div 20 = 13{,}5$ n’est pas un entier.
3. Il faut un diviseur commun de $360$ et $270$, le plus grand possible. $360 = 90 \times 4$ et $270 = 90 \times 3$ ; et aucun nombre plus grand ne divise les deux (le diviseur suivant de $270$ est $135$, qui ne divise pas $360$). Les plus grands carreaux mesurent $90$ cm de côté : il en faut $4 \times 3 = 12$.
:::

#### Exercice Défi
1. Choisir trois nombres entiers qui se suivent, par exemple $14$, $15$, $16$, et calculer leur somme. Recommencer avec d’autres. Que remarque-t-on ?
2. Expliquer pourquoi c’est toujours vrai. (Indice : comparer chaque nombre à celui du milieu.)

::: corrige
1. $14 + 15 + 16 = 45$, $7 + 8 + 9 = 24$, $100 + 101 + 102 = 303$ : la somme est toujours un **multiple de $3$**.
2. Le premier nombre vaut « celui du milieu moins $1$ » et le troisième « celui du milieu plus $1$ ». Le $-1$ et le $+1$ s’annulent : la somme vaut **trois fois** le nombre du milieu ($14 + 15 + 16 = 3 \times 15$). C’est donc un multiple de $3$.
:::

### Niveau 7 · Entraînement intensif


#### Exercice Multiple ou pas ? 1
Répondre en justifiant :
1. $14$ est-il un multiple de $4$ ?
2. $160$ est-il un multiple de $11$ ?
3. $92$ est-il un multiple de $4$ ?
4. $143$ est-il un multiple de $13$ ?
5. $145$ est-il un multiple de $6$ ?
6. $261$ est-il un multiple de $11$ ?
7. $42$ est-il un multiple de $3$ ?
8. $55$ est-il un multiple de $9$ ?

::: corrige
1. Non : $14 = 4 \times 3 + 2$, le reste n’est pas nul.
2. Non : $160 = 11 \times 14 + 6$, le reste n’est pas nul.
3. Oui : $92 = 4 \times 23$.
4. Oui : $143 = 13 \times 11$.
5. Non : $145 = 6 \times 24 + 1$, le reste n’est pas nul.
6. Non : $261 = 11 \times 23 + 8$, le reste n’est pas nul.
7. Oui : $42 = 3 \times 14$.
8. Non : $55 = 9 \times 6 + 1$, le reste n’est pas nul.
:::

#### Exercice Multiple ou pas ? 2
Répondre en justifiant :
1. $120$ est-il un multiple de $3$ ?
2. $513$ est-il un multiple de $15$ ?
3. $104$ est-il un multiple de $13$ ?
4. $399$ est-il un multiple de $13$ ?
5. $955$ est-il un multiple de $25$ ?
6. $18$ est-il un multiple de $3$ ?
7. $435$ est-il un multiple de $11$ ?
8. $357$ est-il un multiple de $13$ ?

::: corrige
1. Oui : $120 = 3 \times 40$.
2. Non : $513 = 15 \times 34 + 3$, le reste n’est pas nul.
3. Oui : $104 = 13 \times 8$.
4. Non : $399 = 13 \times 30 + 9$, le reste n’est pas nul.
5. Non : $955 = 25 \times 38 + 5$, le reste n’est pas nul.
6. Oui : $18 = 3 \times 6$.
7. Non : $435 = 11 \times 39 + 6$, le reste n’est pas nul.
8. Non : $357 = 13 \times 27 + 6$, le reste n’est pas nul.
:::

#### Exercice Multiple ou pas ? 3
Répondre en justifiant :
1. $36$ est-il un multiple de $4$ ?
2. $180$ est-il un multiple de $9$ ?
3. $605$ est-il un multiple de $15$ ?
4. $180$ est-il un multiple de $15$ ?
5. $330$ est-il un multiple de $15$ ?
6. $162$ est-il un multiple de $9$ ?
7. $234$ est-il un multiple de $8$ ?
8. $323$ est-il un multiple de $9$ ?

::: corrige
1. Oui : $36 = 4 \times 9$.
2. Oui : $180 = 9 \times 20$.
3. Non : $605 = 15 \times 40 + 5$, le reste n’est pas nul.
4. Oui : $180 = 15 \times 12$.
5. Oui : $330 = 15 \times 22$.
6. Oui : $162 = 9 \times 18$.
7. Non : $234 = 8 \times 29 + 2$, le reste n’est pas nul.
8. Non : $323 = 9 \times 35 + 8$, le reste n’est pas nul.
:::

#### Exercice Divisible par 3 ou par 9 ? 1
Répondre en justifiant :
1. $10\,143$ est-il divisible par $3$ ? par $9$ ?
2. $17\,617$ est-il divisible par $3$ ? par $9$ ?
3. $69\,772$ est-il divisible par $3$ ? par $9$ ?
4. $67\,999$ est-il divisible par $3$ ? par $9$ ?
5. $24\,698$ est-il divisible par $3$ ? par $9$ ?
6. $96\,414$ est-il divisible par $3$ ? par $9$ ?
7. $74\,965$ est-il divisible par $3$ ? par $9$ ?
8. $66\,225$ est-il divisible par $3$ ? par $9$ ?

::: corrige
1. Somme des chiffres : $9$. Par $3$ : oui ; par $9$ : oui.
2. Somme des chiffres : $22$. Par $3$ : non ; par $9$ : non.
3. Somme des chiffres : $31$. Par $3$ : non ; par $9$ : non.
4. Somme des chiffres : $40$. Par $3$ : non ; par $9$ : non.
5. Somme des chiffres : $29$. Par $3$ : non ; par $9$ : non.
6. Somme des chiffres : $24$. Par $3$ : oui ; par $9$ : non.
7. Somme des chiffres : $31$. Par $3$ : non ; par $9$ : non.
8. Somme des chiffres : $21$. Par $3$ : oui ; par $9$ : non.
:::

#### Exercice Divisible par 3 ou par 9 ? 2
Répondre en justifiant :
1. $32\,217$ est-il divisible par $3$ ? par $9$ ?
2. $18\,474$ est-il divisible par $3$ ? par $9$ ?
3. $9\,743$ est-il divisible par $3$ ? par $9$ ?
4. $61\,657$ est-il divisible par $3$ ? par $9$ ?
5. $48\,858$ est-il divisible par $3$ ? par $9$ ?
6. $76\,144$ est-il divisible par $3$ ? par $9$ ?
7. $79\,665$ est-il divisible par $3$ ? par $9$ ?
8. $48\,024$ est-il divisible par $3$ ? par $9$ ?

::: corrige
1. Somme des chiffres : $15$. Par $3$ : oui ; par $9$ : non.
2. Somme des chiffres : $24$. Par $3$ : oui ; par $9$ : non.
3. Somme des chiffres : $23$. Par $3$ : non ; par $9$ : non.
4. Somme des chiffres : $25$. Par $3$ : non ; par $9$ : non.
5. Somme des chiffres : $33$. Par $3$ : oui ; par $9$ : non.
6. Somme des chiffres : $22$. Par $3$ : non ; par $9$ : non.
7. Somme des chiffres : $33$. Par $3$ : oui ; par $9$ : non.
8. Somme des chiffres : $18$. Par $3$ : oui ; par $9$ : oui.
:::

#### Exercice Divisible par 3 ou par 9 ? 3
Répondre en justifiant :
1. $3\,561$ est-il divisible par $3$ ? par $9$ ?
2. $52\,459$ est-il divisible par $3$ ? par $9$ ?
3. $38\,118$ est-il divisible par $3$ ? par $9$ ?
4. $27\,213$ est-il divisible par $3$ ? par $9$ ?
5. $68\,174$ est-il divisible par $3$ ? par $9$ ?
6. $52\,326$ est-il divisible par $3$ ? par $9$ ?
7. $59\,087$ est-il divisible par $3$ ? par $9$ ?
8. $96\,072$ est-il divisible par $3$ ? par $9$ ?

::: corrige
1. Somme des chiffres : $15$. Par $3$ : oui ; par $9$ : non.
2. Somme des chiffres : $25$. Par $3$ : non ; par $9$ : non.
3. Somme des chiffres : $21$. Par $3$ : oui ; par $9$ : non.
4. Somme des chiffres : $15$. Par $3$ : oui ; par $9$ : non.
5. Somme des chiffres : $26$. Par $3$ : non ; par $9$ : non.
6. Somme des chiffres : $18$. Par $3$ : oui ; par $9$ : oui.
7. Somme des chiffres : $29$. Par $3$ : non ; par $9$ : non.
8. Somme des chiffres : $24$. Par $3$ : oui ; par $9$ : non.
:::

#### Exercice Tous les diviseurs 1
Répondre :
1. Liste des diviseurs de $84$.
2. Liste des diviseurs de $84$.
3. Liste des diviseurs de $37$.
4. Liste des diviseurs de $42$.

::: corrige
1. $1$ ; $2$ ; $3$ ; $4$ ; $6$ ; $7$ ; $12$ ; $14$ ; $21$ ; $28$ ; $42$ ; $84$.
2. $1$ ; $2$ ; $3$ ; $4$ ; $6$ ; $7$ ; $12$ ; $14$ ; $21$ ; $28$ ; $42$ ; $84$.
3. $1$ ; $37$ ($37$ est premier).
4. $1$ ; $2$ ; $3$ ; $6$ ; $7$ ; $14$ ; $21$ ; $42$.
:::

#### Exercice Tous les diviseurs 2
Répondre :
1. Liste des diviseurs de $13$.
2. Liste des diviseurs de $63$.
3. Liste des diviseurs de $50$.
4. Liste des diviseurs de $30$.

::: corrige
1. $1$ ; $13$ ($13$ est premier).
2. $1$ ; $3$ ; $7$ ; $9$ ; $21$ ; $63$.
3. $1$ ; $2$ ; $5$ ; $10$ ; $25$ ; $50$.
4. $1$ ; $2$ ; $3$ ; $5$ ; $6$ ; $10$ ; $15$ ; $30$.
:::

#### Exercice Tous les diviseurs 3
Répondre :
1. Liste des diviseurs de $60$.
2. Liste des diviseurs de $30$.
3. Liste des diviseurs de $64$.
4. Liste des diviseurs de $17$.

::: corrige
1. $1$ ; $2$ ; $3$ ; $4$ ; $5$ ; $6$ ; $10$ ; $12$ ; $15$ ; $20$ ; $30$ ; $60$.
2. $1$ ; $2$ ; $3$ ; $5$ ; $6$ ; $10$ ; $15$ ; $30$.
3. $1$ ; $2$ ; $4$ ; $8$ ; $16$ ; $32$ ; $64$.
4. $1$ ; $17$ ($17$ est premier).
:::

#### Exercice Divisions euclidiennes 1
Calculer le quotient et le reste :
1. $273 \div 31$
2. $4\,650 \div 76$
3. $5\,712 \div 65$
4. $5\,073 \div 13$
5. $2\,764 \div 33$
6. $9\,451 \div 14$
7. $1\,454 \div 87$
8. $4\,025 \div 20$

::: corrige
1. $\text{quotient } 8,\ \text{reste } 25\quad (273 = 31 \times 8 + 25)$
2. $\text{quotient } 61,\ \text{reste } 14\quad (4\,650 = 76 \times 61 + 14)$
3. $\text{quotient } 87,\ \text{reste } 57\quad (5\,712 = 65 \times 87 + 57)$
4. $\text{quotient } 390,\ \text{reste } 3\quad (5\,073 = 13 \times 390 + 3)$
5. $\text{quotient } 83,\ \text{reste } 25\quad (2\,764 = 33 \times 83 + 25)$
6. $\text{quotient } 675,\ \text{reste } 1\quad (9\,451 = 14 \times 675 + 1)$
7. $\text{quotient } 16,\ \text{reste } 62\quad (1\,454 = 87 \times 16 + 62)$
8. $\text{quotient } 201,\ \text{reste } 5\quad (4\,025 = 20 \times 201 + 5)$
:::

#### Exercice Divisions euclidiennes 2
Calculer le quotient et le reste :
1. $9\,456 \div 43$
2. $8\,611 \div 3$
3. $4\,534 \div 40$
4. $2\,329 \div 55$
5. $7\,214 \div 91$
6. $8\,529 \div 65$
7. $9\,569 \div 92$
8. $5\,896 \div 25$

::: corrige
1. $\text{quotient } 219,\ \text{reste } 39\quad (9\,456 = 43 \times 219 + 39)$
2. $\text{quotient } 2870,\ \text{reste } 1\quad (8\,611 = 3 \times 2870 + 1)$
3. $\text{quotient } 113,\ \text{reste } 14\quad (4\,534 = 40 \times 113 + 14)$
4. $\text{quotient } 42,\ \text{reste } 19\quad (2\,329 = 55 \times 42 + 19)$
5. $\text{quotient } 79,\ \text{reste } 25\quad (7\,214 = 91 \times 79 + 25)$
6. $\text{quotient } 131,\ \text{reste } 14\quad (8\,529 = 65 \times 131 + 14)$
7. $\text{quotient } 104,\ \text{reste } 1\quad (9\,569 = 92 \times 104 + 1)$
8. $\text{quotient } 235,\ \text{reste } 21\quad (5\,896 = 25 \times 235 + 21)$
:::
