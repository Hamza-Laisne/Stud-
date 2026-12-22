---
titre: Tableaux croisés et fréquences
niveau: 2de
matiere: maths
numero: 18
objectifs: Lire et compléter un tableau croisé d’effectifs | Calculer des fréquences marginales | Calculer des fréquences conditionnelles | Interpréter et comparer des fréquences
---

## Le cours

### 1. Tableau croisé d’effectifs

::: def
Un **tableau croisé d’effectifs** permet d’étudier deux caractères en même temps sur une même population. Les totaux des lignes et des colonnes s’appellent les **marges**.
:::

::: exemple
On a interrogé les $200$ élèves de 2de d’un lycée sur leur moyen de transport.

| | À pied ou à vélo | Transports | Voiture | Total |
|:-:|:-:|:-:|:-:|:-:|
| Demi-pensionnaire | $30$ | $90$ | $20$ | $140$ |
| Externe | $40$ | $14$ | $6$ | $60$ |
| Total | $70$ | $104$ | $26$ | $200$ |

$90$ élèves sont demi-pensionnaires **et** viennent en transports.
:::

### 2. Fréquences

::: def
- Une **fréquence marginale** se calcule avec un total de ligne ou de colonne, par rapport à l’**effectif total**.
- Une **fréquence conditionnelle** se calcule par rapport à **une seule ligne** ou **une seule colonne**.
:::

::: exemple Avec le tableau précédent
- Fréquence marginale des externes : $\dfrac{60}{200} = 0{,}3 = 30$ %.
- Fréquence conditionnelle des élèves qui viennent à pied ou à vélo **parmi les externes** : $\dfrac{40}{60} \approx 0{,}667$, soit environ $66{,}7$ %.
- Fréquence conditionnelle des externes **parmi ceux qui viennent à pied ou à vélo** : $\dfrac{40}{70} \approx 0{,}571$, soit environ $57{,}1$ %.
:::

::: attention
« Parmi les externes » et « parmi ceux qui viennent à pied » ne donnent pas le même dénominateur. Le mot **parmi** indique la population de référence.
:::

::: astuce Vérifier
Dans une même ligne, ou une même colonne, la somme des fréquences conditionnelles est égale à $1$ (ou $100$ %), aux arrondis près.
:::

### 3. Filtrer avec ET, OU, NON

::: methode
Dans un tableur, on peut filtrer les données avec plusieurs critères.
- **ET** : les deux critères sont vérifiés. C’est l’intersection.
- **OU** : au moins un des deux critères est vérifié. C’est la réunion.
- **NON** : le critère n’est pas vérifié. C’est le complémentaire.
:::

::: exemple
- Externe **ET** voiture : $6$ élèves.
- Externe **OU** voiture : $60 + 26 - 6 = 80$ élèves. On retire $6$, car ces élèves sont comptés deux fois.
- **NON** voiture : $200 - 26 = 174$ élèves.
:::

### 4. Comparer

::: methode Les deux caractères semblent-ils liés ?
On compare les fréquences conditionnelles des différentes lignes. Si elles sont très différentes, les deux caractères semblent liés dans cette population.

Parmi les externes, environ $67$ % viennent à pied ou à vélo. Parmi les demi-pensionnaires, c’est $\dfrac{30}{140} \approx 21$ % seulement. Les externes viennent beaucoup plus souvent à pied ou à vélo.
:::

::: attention
Un lien entre deux caractères ne prouve pas que l’un est la **cause** de l’autre. Ici, les externes habitent peut-être simplement plus près du lycée.
:::

## Exercices

### Niveau 1 · Lire et compléter

#### Exercice {Échauffement}
Un club de sport compte $150$ adhérents.

| | Judo | Natation | Tennis | Total |
|:-:|:-:|:-:|:-:|:-:|
| Moins de $18$ ans | $32$ | | $18$ | $85$ |
| $18$ ans ou plus | | $25$ | | |
| Total | $45$ | | | $150$ |

1. Recopier et compléter le tableau.
2. Combien d’adhérents de moins de $18$ ans font du judo ?
3. Combien d’adhérents ne font pas de tennis ?

::: corrige
1. Le tableau :

| | Judo | Natation | Tennis | Total |
|:-:|:-:|:-:|:-:|:-:|
| Moins de $18$ ans | $32$ | $35$ | $18$ | $85$ |
| $18$ ans ou plus | $13$ | $25$ | $27$ | $65$ |
| Total | $45$ | $60$ | $45$ | $150$ |

2. $32$
3. $150 - 45 = 105$
:::

#### Exercice Construire un tableau
Une boulangerie a vendu $80$ gâteaux dans la journée. $50$ sont au chocolat, les autres aux fruits. $36$ sont des grands gâteaux, et parmi eux $24$ sont au chocolat.
1. Construire un tableau croisé d’effectifs.
2. Combien de petits gâteaux aux fruits ont été vendus ?

::: corrige
1. Le tableau :

| | Chocolat | Fruits | Total |
|:-:|:-:|:-:|:-:|
| Grand | $24$ | $12$ | $36$ |
| Petit | $26$ | $18$ | $44$ |
| Total | $50$ | $30$ | $80$ |

2. $18$
:::

#### Exercice Des filles et des garçons internes
Un lycée compte $240$ élèves de 2de. $55$ % sont des filles. Un quart des filles et un tiers des garçons sont internes. Les autres élèves sont externes.
1. Construire un tableau croisé d’effectifs.
2. Calculer la fréquence des internes parmi tous les élèves de 2de.
3. Y a-t-il plus de filles ou plus de garçons parmi les internes ?

::: corrige
1. Filles : $0{,}55 \times 240 = 132$. Garçons : $240 - 132 = 108$. Filles internes : $132 \div 4 = 33$. Garçons internes : $108 \div 3 = 36$.

| | Interne | Externe | Total |
|:-:|:-:|:-:|:-:|
| Fille | $33$ | $99$ | $132$ |
| Garçon | $36$ | $72$ | $108$ |
| Total | $69$ | $171$ | $240$ |

2. $\dfrac{69}{240} = 28{,}75$ %
3. Il y a plus de garçons ($36$) que de filles ($33$), alors que les garçons sont moins nombreux en 2de.
:::

### Niveau 2 · Fréquences

#### Exercice {Échauffement}
On utilise le tableau du club de sport de l’exercice 1, une fois complété. Calculer chaque fréquence en pourcentage, arrondie à $0{,}1$ %.
1. La fréquence des adhérents qui font de la natation
2. La fréquence du judo parmi les moins de $18$ ans
3. La fréquence des moins de $18$ ans parmi ceux qui font du judo
4. La fréquence des adhérents qui ont $18$ ans ou plus et font du tennis

::: corrige
1. $\dfrac{60}{150} = 40$ %
2. $\dfrac{32}{85} \approx 37{,}6$ %
3. $\dfrac{32}{45} \approx 71{,}1$ %
4. $\dfrac{27}{150} = 18$ %
:::

#### Exercice Marginale ou conditionnelle ?
Une enquête porte sur $500$ personnes. Dire si chaque phrase donne une fréquence marginale, une fréquence conditionnelle ou une autre fréquence.
1. « $62$ % des personnes interrogées ont un vélo. »
2. « Parmi les personnes qui ont un vélo, $30$ % l’utilisent tous les jours. »
3. « $18$ % des personnes interrogées ont un vélo et moins de $25$ ans. »
4. « Un quart des moins de $25$ ans n’a pas de vélo. »

::: corrige
1. Marginale : on compare un total à l’effectif total.
2. Conditionnelle : la population de référence est celle des personnes qui ont un vélo.
3. Ni l’une ni l’autre : c’est la fréquence d’une case du tableau par rapport à l’effectif total.
4. Conditionnelle : la population de référence est celle des moins de $25$ ans.
:::

#### Exercice Tableau des fréquences en ligne
On a demandé à $400$ personnes si elles lisent le journal sur papier ou sur écran.

| | Papier | Écran | Ne lit pas | Total |
|:-:|:-:|:-:|:-:|:-:|
| Moins de $40$ ans | $18$ | $96$ | $66$ | $180$ |
| $40$ ans ou plus | $88$ | $77$ | $55$ | $220$ |

1. Calculer les fréquences conditionnelles de chaque ligne, arrondies à $0{,}1$ %.
2. Vérifier que la somme de chaque ligne est $100$ %, aux arrondis près.
3. Comparer les deux tranches d’âge.

::: corrige
1. Moins de $40$ ans : $\dfrac{18}{180} = 10$ % ; $\dfrac{96}{180} \approx 53{,}3$ % ; $\dfrac{66}{180} \approx 36{,}7$ %. $40$ ans ou plus : $\dfrac{88}{220} = 40$ % ; $\dfrac{77}{220} = 35$ % ; $\dfrac{55}{220} = 25$ %.
2. $10 + 53{,}3 + 36{,}7 = 100$ et $40 + 35 + 25 = 100$.
3. Les moins de $40$ ans lisent surtout sur écran et très peu sur papier. Les $40$ ans ou plus lisent plus souvent le journal, et d’abord sur papier.
:::

#### Exercice Des effectifs aux fréquences
On a demandé à $200$ personnes leur moyen de transport principal.

| | Bus | Voiture | Vélo | Total |
|:-:|:-:|:-:|:-:|:-:|
| Moins de $30$ ans | $46$ | $24$ | $10$ | $80$ |
| $30$ ans ou plus | $34$ | $70$ | $16$ | $120$ |
| Total | $80$ | $94$ | $26$ | $200$ |

1. Construire le tableau des fréquences par rapport à l’effectif total, en pourcentage.
2. Que signifie le nombre écrit dans la case « Moins de $30$ ans – Voiture » du nouveau tableau ?
3. Lire la fréquence marginale des personnes qui utilisent la voiture.
4. « $46$ des $80$ personnes de moins de $30$ ans prennent le bus. » Calculer la fréquence correspondante. Est-elle dans le tableau construit à la question 1 ? Expliquer.

::: corrige
1. On divise chaque effectif par $200$.

| | Bus | Voiture | Vélo | Total |
|:-:|:-:|:-:|:-:|:-:|
| Moins de $30$ ans | $23$ % | $12$ % | $5$ % | $40$ % |
| $30$ ans ou plus | $17$ % | $35$ % | $8$ % | $60$ % |
| Total | $40$ % | $47$ % | $13$ % | $100$ % |

2. $12$ % des personnes interrogées ont moins de $30$ ans et utilisent la voiture.
3. $47$ %
4. $\dfrac{46}{80} = 57{,}5$ %. Elle n’est pas dans le tableau : c’est une fréquence conditionnelle, calculée parmi les moins de $30$ ans et non parmi les $200$ personnes.
:::

#### Exercice Attention à la conclusion
Dans un lycée, on demande à $200$ élèves s’ils font du sport en club.

| | Sport en club | Pas de sport en club | Total |
|:-:|:-:|:-:|:-:|
| Filles | $54$ | $36$ | $90$ |
| Garçons | $66$ | $44$ | $110$ |
| Total | $120$ | $80$ | $200$ |

1. Un élève affirme : « $66$ est plus grand que $54$, donc les garçons font plus souvent du sport en club que les filles. » Calculer deux fréquences conditionnelles pour vérifier.
2. Que faut-il penser de cette affirmation ?
3. Calculer la fréquence des filles parmi les élèves qui font du sport en club, puis parmi tous les élèves. Que remarque-t-on ?

::: corrige
1. Filles : $\dfrac{54}{90} = 60$ %. Garçons : $\dfrac{66}{110} = 60$ %.
2. Elle est fausse : les filles et les garçons font du sport en club avec la même fréquence. Il y a plus de garçons sportifs seulement parce qu’il y a plus de garçons interrogés.
3. $\dfrac{54}{120} = 45$ % et $\dfrac{90}{200} = 45$ %. Les deux fréquences sont égales : la part des filles est la même parmi les sportifs que dans l’ensemble du groupe.
:::

### Niveau 3 · Filtres

#### Exercice ET, OU, NON {Échauffement}
Une agence loue $120$ logements.

| | Studio | Deux pièces | Trois pièces | Total |
|:-:|:-:|:-:|:-:|:-:|
| Avec balcon | $10$ | $24$ | $31$ | $65$ |
| Sans balcon | $26$ | $18$ | $11$ | $55$ |
| Total | $36$ | $42$ | $42$ | $120$ |

Combien de logements obtient-on avec chaque filtre ?
1. Studio ET avec balcon
2. Studio OU avec balcon
3. NON studio
4. (Deux pièces OU trois pièces) ET sans balcon

::: corrige
1. $10$
2. $36 + 65 - 10 = 91$
3. $120 - 36 = 84$
4. $18 + 11 = 29$
:::

#### Exercice Écrire le filtre
Une médiathèque classe ses $200$ films.

| | Français | Étranger | Total |
|:-:|:-:|:-:|:-:|
| Avant $2000$ | $34$ | $46$ | $80$ |
| $2000$ ou après | $58$ | $62$ | $120$ |
| Total | $92$ | $108$ | $200$ |

Pour chaque recherche, écrire un filtre avec « Français », « Avant $2000$ » et les mots ET, OU, NON. Donner ensuite le nombre de films obtenus.
1. Les films français sortis avant $2000$
2. Les films qui sont français, ou sortis avant $2000$, ou les deux
3. Les films étrangers sortis avant $2000$
4. Les films qui ne sont ni français, ni sortis avant $2000$

::: corrige
D’autres écritures sont possibles.
1. Français ET Avant $2000$ : $34$ films.
2. Français OU Avant $2000$ : $92 + 80 - 34 = 138$ films.
3. (NON Français) ET Avant $2000$ : $46$ films.
4. (NON Français) ET (NON Avant $2000$) : $62$ films. On vérifie : $200 - 138 = 62$.
:::

#### Exercice Le tableur
Voici un extrait d’une feuille de calcul.

| | A | B | C | D |
|:-:|:-:|:-:|:-:|:-:|
| **1** | | Fille | Garçon | Total |
| **2** | Allemand | $24$ | $16$ | |
| **3** | Espagnol | $66$ | $54$ | |
| **4** | Total | | | |

1. Quelle formule écrire en D2 pour calculer le total, puis la recopier vers le bas ?
2. On veut calculer en B6 la fréquence des filles parmi les élèves qui font de l’allemand. Quelle formule écrire ? Quel résultat obtient-on ?
3. Que calcule la formule `=B2/B4`, une fois le tableau complété ? Donner le résultat arrondi à $0{,}1$ %.

::: corrige
1. `=B2+C2` ou `=SOMME(B2:C2)`
2. `=B2/D2`. On obtient $\dfrac{24}{40} = 0{,}6$, soit $60$ %.
3. La fréquence de l’allemand parmi les filles : $\dfrac{24}{90} \approx 26{,}7$ %.
:::

### Niveau 4 · Problèmes

#### Exercice Le traitement
On teste un médicament sur $300$ patients. Certains reçoivent le médicament, les autres un placebo, c’est-à-dire un faux médicament.

| | Guéri | Non guéri | Total |
|:-:|:-:|:-:|:-:|
| Médicament | $132$ | $48$ | $180$ |
| Placebo | $54$ | $66$ | $120$ |
| Total | $186$ | $114$ | $300$ |

1. Quelle est la fréquence de guérison sur l’ensemble des patients ?
2. Quelle est la fréquence de guérison parmi les patients qui ont reçu le médicament ? parmi ceux qui ont reçu le placebo ?
3. Pourquoi compare-t-on ces fréquences plutôt que les effectifs $132$ et $54$ ?
4. Le médicament semble-t-il efficace ?

::: corrige
1. $\dfrac{186}{300} = 62$ %
2. Médicament : $\dfrac{132}{180} \approx 73{,}3$ %. Placebo : $\dfrac{54}{120} = 45$ %.
3. Les deux groupes n’ont pas le même effectif ($180$ et $120$) : on ne peut pas comparer directement les nombres de guéris.
4. Oui, il semble efficace : la fréquence de guérison est nettement plus élevée avec le médicament.
:::

#### Exercice Retrouver les effectifs
Un cinéma a accueilli $600$ spectateurs un samedi. $35$ % ont vu une comédie, les autres un film d’action. Parmi ceux qui ont vu une comédie, $40$ % avaient moins de $20$ ans. Parmi ceux qui ont vu un film d’action, $60$ % avaient moins de $20$ ans.
1. Construire le tableau croisé d’effectifs.
2. Quelle est la fréquence des moins de $20$ ans parmi tous les spectateurs ?
3. Parmi les moins de $20$ ans, quelle est la fréquence de ceux qui ont vu une comédie ? Arrondir à $0{,}1$ %.

::: corrige
1. Comédie : $0{,}35 \times 600 = 210$ spectateurs, dont $0{,}4 \times 210 = 84$ de moins de $20$ ans. Action : $390$ spectateurs, dont $0{,}6 \times 390 = 234$ de moins de $20$ ans.

| | Comédie | Action | Total |
|:-:|:-:|:-:|:-:|
| Moins de $20$ ans | $84$ | $234$ | $318$ |
| $20$ ans ou plus | $126$ | $156$ | $282$ |
| Total | $210$ | $390$ | $600$ |

2. $\dfrac{318}{600} = 53$ %
3. $\dfrac{84}{318} \approx 26{,}4$ %
:::

#### Exercice L’enquête de satisfaction
Une marque interroge $320$ clients. $200$ ont acheté en magasin, les autres sur Internet. $85$ % des clients du magasin et $90$ % des clients d’Internet sont satisfaits.
1. Construire le tableau croisé d’effectifs.
2. Calculer la fréquence des clients satisfaits parmi tous les clients. Arrondir à $0{,}1$ %.
3. Le directeur calcule $\dfrac{85 + 90}{2} = 87{,}5$ et annonce « $87{,}5$ % de clients satisfaits ». Quelle est son erreur ?
4. Parmi les clients non satisfaits, quelle est la fréquence de ceux qui ont acheté en magasin ? Arrondir à $0{,}1$ %.

::: corrige
1. Magasin : $0{,}85 \times 200 = 170$ satisfaits. Internet : $320 - 200 = 120$ clients, dont $0{,}9 \times 120 = 108$ satisfaits.

| | Satisfait | Non satisfait | Total |
|:-:|:-:|:-:|:-:|
| Magasin | $170$ | $30$ | $200$ |
| Internet | $108$ | $12$ | $120$ |
| Total | $278$ | $42$ | $320$ |

2. $\dfrac{278}{320} \approx 86{,}9$ %
3. Les deux groupes n’ont pas le même effectif : on ne peut pas faire la moyenne simple des deux pourcentages. Les clients du magasin, plus nombreux, comptent davantage.
4. $\dfrac{30}{42} \approx 71{,}4$ %
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
Une entreprise de $250$ salariés propose le télétravail.

| | Télétravail | Pas de télétravail | Total |
|:-:|:-:|:-:|:-:|
| Cadres | $56$ | | $70$ |
| Non-cadres | | $108$ | |
| Total | | | $250$ |

1. Recopier et compléter le tableau.
2. Calculer la fréquence marginale des salariés en télétravail.
3. Calculer la fréquence du télétravail parmi les cadres, puis parmi les non-cadres. Interpréter.
4. Combien de salariés sont cadres ou en télétravail ?

::: corrige
1. Le tableau :

| | Télétravail | Pas de télétravail | Total |
|:-:|:-:|:-:|:-:|
| Cadres | $56$ | $14$ | $70$ |
| Non-cadres | $72$ | $108$ | $180$ |
| Total | $128$ | $122$ | $250$ |

2. $\dfrac{128}{250} = 51{,}2$ %
3. Cadres : $\dfrac{56}{70} = 80$ %. Non-cadres : $\dfrac{72}{180} = 40$ %. Le télétravail est deux fois plus fréquent chez les cadres.
4. $70 + 128 - 56 = 142$ salariés
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Un théâtre étudie le public d’une soirée.

| | Abonné | Non abonné | Total |
|:-:|:-:|:-:|:-:|
| Moins de $26$ ans | $45$ | | $120$ |
| $26$ ans ou plus | | $145$ | |
| Total | | | $400$ |

1. Recopier et compléter le tableau.
2. Calculer la fréquence marginale des abonnés.
3. Calculer la fréquence des abonnés parmi les moins de $26$ ans, puis parmi les $26$ ans ou plus. Arrondir à $0{,}1$ % et comparer.
4. Calculer la fréquence des moins de $26$ ans parmi les abonnés.
5. Combien de spectateurs obtient-on avec le filtre « Moins de $26$ ans OU Abonné » ?

::: corrige
1. Le tableau :

| | Abonné | Non abonné | Total |
|:-:|:-:|:-:|:-:|
| Moins de $26$ ans | $45$ | $75$ | $120$ |
| $26$ ans ou plus | $135$ | $145$ | $280$ |
| Total | $180$ | $220$ | $400$ |

2. $\dfrac{180}{400} = 45$ %
3. Moins de $26$ ans : $\dfrac{45}{120} = 37{,}5$ %. $26$ ans ou plus : $\dfrac{135}{280} \approx 48{,}2$ %. Les spectateurs de $26$ ans ou plus sont plus souvent abonnés.
4. $\dfrac{45}{180} = 25$ %
5. $120 + 180 - 45 = 255$ spectateurs
:::

#### Exercice Défi : un paradoxe {Approfondissement}
Deux hôpitaux publient leurs résultats pour deux types d’opérations. Chaque case donne le nombre de réussites sur le nombre d’opérations.

| | Opérations simples | Opérations difficiles |
|:-:|:-:|:-:|
| Hôpital A | $95$ sur $100$ | $240$ sur $400$ |
| Hôpital B | $360$ sur $400$ | $50$ sur $100$ |

1. Comparer les taux de réussite des deux hôpitaux pour les opérations simples, puis pour les opérations difficiles.
2. Comparer les taux de réussite sur l’ensemble des opérations.
3. Comment expliquer ce résultat surprenant ?

::: corrige
1. Simples : A $95$ %, B $\dfrac{360}{400} = 90$ %. Difficiles : A $\dfrac{240}{400} = 60$ %, B $50$ %. L’hôpital A est meilleur dans les deux cas.
2. A : $\dfrac{95 + 240}{500} = 67$ %. B : $\dfrac{360 + 50}{500} = 82$ %. L’hôpital B semble meilleur.
3. L’hôpital A fait surtout des opérations difficiles, l’hôpital B surtout des opérations simples, qui réussissent plus souvent. La comparaison globale est trompeuse. Ce phénomène s’appelle le paradoxe de Simpson.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Des pourcentages aux effectifs
Pour chaque lycée, calculer le nombre d’internes, puis le nombre d’internes qui font du sport. En déduire le pourcentage des élèves qui sont internes et font du sport.
1. Sur $500$ élèves, $60$ % sont internes et, parmi eux, $20$ % font du sport.
2. Sur $400$ élèves, $60$ % sont internes et, parmi eux, $40$ % font du sport.
3. Sur $500$ élèves, $30$ % sont internes et, parmi eux, $70$ % font du sport.
4. Sur $500$ élèves, $30$ % sont internes et, parmi eux, $50$ % font du sport.
5. Sur $400$ élèves, $40$ % sont internes et, parmi eux, $25$ % font du sport.
6. Sur $200$ élèves, $60$ % sont internes et, parmi eux, $45$ % font du sport.

::: corrige
1. $300$ internes, dont $60$ font du sport : $12$ % des élèves
2. $240$ internes, dont $96$ font du sport : $24$ % des élèves
3. $150$ internes, dont $105$ font du sport : $21$ % des élèves
4. $150$ internes, dont $75$ font du sport : $15$ % des élèves
5. $160$ internes, dont $40$ font du sport : $10$ % des élèves
6. $120$ internes, dont $54$ font du sport : $27$ % des élèves
:::
