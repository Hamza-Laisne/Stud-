---
titre: Statistiques
niveau: 2de
matiere: maths
numero: 17
objectifs: Calculer une moyenne et utiliser sa linéarité | Déterminer médiane, quartiles et écart interquartile | Interpréter un écart type | Étudier une série regroupée en classes
---

## Le cours

### 1. Moyenne

::: def
La **moyenne pondérée** des valeurs $x_1$, $x_2$, …, $x_p$ d’effectifs $n_1$, $n_2$, …, $n_p$ est :
$$\overline{x} = \dfrac{n_1x_1 + n_2x_2 + \ldots + n_px_p}{n_1 + n_2 + \ldots + n_p}$$
:::

::: prop Linéarité de la moyenne
Si on multiplie toutes les valeurs par $a$, puis qu’on leur ajoute $b$, la moyenne $\overline{x}$ devient $a\overline{x} + b$.
:::

::: exemple
La moyenne d’un devoir est $9{,}5$. Le professeur ajoute $1$ point à tout le monde : la nouvelle moyenne est $10{,}5$. S’il multiplie plutôt chaque note par $1{,}2$, la moyenne devient $9{,}5 \times 1{,}2 = 11{,}4$.
:::

### 2. Médiane, quartiles et boîte à moustaches

::: def
La série est rangée dans l’ordre croissant.
- La **médiane** $Me$ partage la série en deux groupes de même effectif.
- Le **premier quartile** $Q_1$ est la plus petite valeur de la série telle qu’au moins $25$ % des valeurs lui soient inférieures ou égales.
- Le **troisième quartile** $Q_3$ est la plus petite valeur de la série telle qu’au moins $75$ % des valeurs lui soient inférieures ou égales.
- L’**écart interquartile** est $Q_3 - Q_1$. Il mesure la **dispersion** de la moitié centrale de la série.
:::

::: exemple
Voici $12$ temps de trajet, en minutes : $5$ ; $8$ ; $10$ ; $12$ ; $15$ ; $15$ ; $20$ ; $22$ ; $25$ ; $30$ ; $35$ ; $45$.
- Médiane : $12 \div 2 = 6$. C’est la moyenne des 6e et 7e valeurs : $\dfrac{15 + 20}{2} = 17{,}5$.
- $Q_1$ : $12 \times 0{,}25 = 3$. C’est la 3e valeur : $Q_1 = 10$.
- $Q_3$ : $12 \times 0{,}75 = 9$. C’est la 9e valeur : $Q_3 = 25$.
- Écart interquartile : $25 - 10 = 15$.

On résume la série avec une **boîte à moustaches** :

<figure class="fig"><svg viewBox="0 0 432 82" width="432" height="82" font-family="Inter"><line x1="90.0" y1="10.0" x2="90.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="90.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">0</text><line x1="122.0" y1="10.0" x2="122.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="122.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">5</text><line x1="154.0" y1="10.0" x2="154.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="154.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">10</text><line x1="186.0" y1="10.0" x2="186.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="186.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">15</text><line x1="218.0" y1="10.0" x2="218.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="218.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">20</text><line x1="250.0" y1="10.0" x2="250.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="250.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">25</text><line x1="282.0" y1="10.0" x2="282.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="282.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">30</text><line x1="314.0" y1="10.0" x2="314.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="314.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">35</text><line x1="346.0" y1="10.0" x2="346.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="346.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">40</text><line x1="378.0" y1="10.0" x2="378.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="378.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">45</text><line x1="410.0" y1="10.0" x2="410.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="410.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">50</text><text x="76.0" y="39.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">Trajets</text><line x1="122.0" y1="34.0" x2="154.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="250.0" y1="34.0" x2="378.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="122.0" y1="26.0" x2="122.0" y2="42.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="378.0" y1="26.0" x2="378.0" y2="42.0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="154.0" y="21" width="96.0" height="26" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.7"/><line x1="202.0" y1="21.0" x2="202.0" y2="47.0" stroke="#FF5A4E" stroke-width="2.6"/><line x1="90.0" y1="60.0" x2="410.0" y2="60.0" stroke="#0A0F1F" stroke-width="1.6"/></svg></figure>

:::

::: attention
Si $N \times 0{,}25$ n’est pas entier, on prend le rang entier juste **au-dessus**. Pour $N = 30$ : $30 \times 0{,}25 = 7{,}5$, donc $Q_1$ est la 8e valeur.
:::

### 3. Écart type

::: def
L’**écart type** d’une série, noté $s$, mesure la dispersion des valeurs autour de la moyenne :
$$s = \sqrt{\dfrac{n_1(x_1 - \overline{x})^2 + \ldots + n_p(x_p - \overline{x})^2}{N}}$$
où $N$ est l’effectif total. En pratique, on le lit sur la calculatrice (il est souvent noté $\sigma$). Il a la même unité que les valeurs.
:::

::: astuce Interpréter
Plus l’écart type est **petit**, plus les valeurs sont **regroupées** autour de la moyenne. Plus il est grand, plus elles sont dispersées.
:::

::: methode Comparer deux séries
On utilise un indicateur de position **et** un indicateur de dispersion : le couple (moyenne ; écart type) ou le couple (médiane ; écart interquartile).

La médiane et l’écart interquartile sont peu sensibles aux valeurs extrêmes. La moyenne et l’écart type y sont sensibles.
:::

### 4. Séries regroupées en classes

::: methode
Quand les valeurs sont regroupées en **classes** de même amplitude :
- on représente la série par un **histogramme** ;
- on calcule une valeur approchée de la moyenne en prenant le **centre** de chaque classe ;
- la **classe médiane** est la classe où l’on atteint $50$ % des valeurs. On estime la médiane avec le **polygone des fréquences cumulées croissantes**.
:::

::: exemple
Durée quotidienne d’écran de $50$ élèves, en minutes :

| Durée | $[0 \,;\, 60[$ | $[60 \,;\, 120[$ | $[120 \,;\, 180[$ | $[180 \,;\, 240[$ |
|:-:|:-:|:-:|:-:|:-:|
| Effectif | $5$ | $15$ | $20$ | $10$ |
| Fréquence | $10$ % | $30$ % | $40$ % | $20$ % |
| Fréquence cumulée | $10$ % | $40$ % | $80$ % | $100$ % |

<figure class="fig"><svg viewBox="0 0 286 168" width="286" height="168" font-family="Inter"><line x1="44.0" y1="130.0" x2="268.0" y2="130.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="134.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0</text><line x1="44.0" y1="104.0" x2="268.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="108.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">5</text><line x1="44.0" y1="78.0" x2="268.0" y2="78.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="82.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">10</text><line x1="44.0" y1="52.0" x2="268.0" y2="52.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="56.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">15</text><line x1="44.0" y1="26.0" x2="268.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">20</text><rect x="44" y="104.0" width="54" height="26.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="98" y="52.0" width="54" height="78.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="152" y="26.0" width="54" height="104.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="206" y="78.0" width="54" height="52.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><text x="44.0" y="145.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">0</text><text x="98.0" y="145.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">60</text><text x="152.0" y="145.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">120</text><text x="206.0" y="145.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">180</text><text x="260.0" y="145.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">240</text><line x1="44.0" y1="130.0" x2="272.0" y2="130.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="44.0" y1="130.0" x2="44.0" y2="18.0" stroke="#0A0F1F" stroke-width="1.7"/><text x="6.0" y="11.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">Effectif</text><text x="152.0" y="161.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="600">Durée (min)</text></svg></figure>


Moyenne : $\dfrac{5 \times 30 + 15 \times 90 + 20 \times 150 + 10 \times 210}{50} = \dfrac{6\,600}{50} = 132$ min environ.

<figure class="fig"><svg viewBox="0 0 367 230" width="367" height="230" font-family="Inter"><line x1="38.0" y1="26.0" x2="38.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="72.0" y1="26.0" x2="72.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="106.0" y1="26.0" x2="106.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="140.0" y1="26.0" x2="140.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="174.0" y1="26.0" x2="174.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="208.0" y1="26.0" x2="208.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="242.0" y1="26.0" x2="242.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="276.0" y1="26.0" x2="276.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="310.0" y1="26.0" x2="310.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="206.0" x2="310.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="188.0" x2="310.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="170.0" x2="310.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="152.0" x2="310.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="134.0" x2="310.0" y2="134.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="116.0" x2="310.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="98.0" x2="310.0" y2="98.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="80.0" x2="310.0" y2="80.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="62.0" x2="310.0" y2="62.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="44.0" x2="310.0" y2="44.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="26.0" x2="310.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="206.0" x2="319.0" y2="206.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="206.0" x2="38.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M314.0 202.0L320.0 206.0L314.0 210.0M34.0 22.0L38.0 16.0L42.0 22.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,206.0 106.0,188.0 174.0,134.0 242.0,62.0 310.0,26.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="38.0" y1="116.0" x2="191.0" y2="116.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="191.0" y1="116.0" x2="191.0" y2="206.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="72.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">30</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="106.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">60</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">90</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="174.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">120</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="208.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">150</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="242.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">180</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="276.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">210</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="310.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">240</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="192.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="174.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">20</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">30</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">40</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="120.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">50</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="102.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">60</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="84.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">70</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="66.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">80</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="48.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">90</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">100</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="365.0" y="199.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="600">Durée (min)</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="12.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">Fréquence cumulée (%)</text><circle cx="38.0" cy="206.0" r="3.4" fill="#0A0F1F"/><circle cx="106.0" cy="188.0" r="3.4" fill="#0A0F1F"/><circle cx="174.0" cy="134.0" r="3.4" fill="#0A0F1F"/><circle cx="242.0" cy="62.0" r="3.4" fill="#0A0F1F"/><circle cx="310.0" cy="26.0" r="3.4" fill="#0A0F1F"/></svg></figure>


La classe médiane est $[120 \,;\, 180[$. On lit une médiane d’environ $135$ min.
:::

## Exercices

### Niveau 1 · Moyenne

#### Exercice {Échauffement}
Voici le nombre de buts marqués par une équipe pendant une saison.

| Buts par match | $0$ | $1$ | $2$ | $3$ | $4$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| Nombre de matchs | $6$ | $9$ | $8$ | $5$ | $2$ |

1. Combien de matchs l’équipe a-t-elle joués ?
2. Calculer le nombre moyen de buts par match.
3. Déterminer la médiane.

::: corrige
1. $6 + 9 + 8 + 5 + 2 = 30$ matchs
2. $\dfrac{0 \times 6 + 1 \times 9 + 2 \times 8 + 3 \times 5 + 4 \times 2}{30} = \dfrac{48}{30} = 1{,}6$ but par match
3. $30 \div 2 = 15$ : c’est la moyenne des 15e et 16e valeurs. Les $15$ premières valeurs sont $0$ ou $1$ ($6 + 9 = 15$). La 15e est $1$, la 16e est $2$. La médiane est $1{,}5$.
:::

#### Exercice Linéarité
La température moyenne d’une ville en juillet est de $22$ °C.
1. Toutes les températures augmentent de $1{,}5$ °C. Quelle est la nouvelle moyenne ?
2. La température en degrés Fahrenheit s’obtient par $F = 1{,}8C + 32$. Quelle est la moyenne de départ en degrés Fahrenheit ?

::: corrige
1. $22 + 1{,}5 = 23{,}5$ °C
2. $1{,}8 \times 22 + 32 = 71{,}6$ °F
:::

#### Exercice Une note de plus
Lina a $12$ de moyenne après $4$ contrôles de même coefficient.
1. Elle obtient $17$ au cinquième. Quelle est sa nouvelle moyenne ?
2. Quelle note aurait-elle dû avoir pour atteindre $14$ de moyenne ? Est-ce possible, sur $20$ ?

::: corrige
1. Le total des quatre premières notes est $4 \times 12 = 48$. $\dfrac{48 + 17}{5} = 13$.
2. $\dfrac{48 + x}{5} = 14$ donne $x = 22$ : ce n’est pas possible.
:::

#### Exercice La moyenne de deux groupes
Dans un lycée, deux classes ont fait le même devoir. Les $24$ élèves de la 2de A ont $11$ de moyenne. Les $26$ élèves de la 2de B ont $13$ de moyenne.
1. Calculer la moyenne de l’ensemble des $50$ élèves.
2. Pourquoi cette moyenne n’est-elle pas égale à $12$ ?
3. Un élève absent de la 2de A rattrape le devoir et obtient $16$. Quelle est la nouvelle moyenne de la 2de A ?

::: corrige
1. $\dfrac{24 \times 11 + 26 \times 13}{50} = \dfrac{602}{50} = 12{,}04$
2. Les deux classes n’ont pas le même effectif. La 2de B, plus nombreuse, compte un peu plus dans la moyenne.
3. $\dfrac{24 \times 11 + 16}{25} = \dfrac{280}{25} = 11{,}2$
:::

### Niveau 2 · Quartiles et boîtes à moustaches

#### Exercice {Échauffement}
Voici les tailles, en cm, de $15$ joueuses, rangées dans l’ordre croissant :
$158$ ; $160$ ; $161$ ; $163$ ; $164$ ; $166$ ; $167$ ; $168$ ; $170$ ; $171$ ; $173$ ; $174$ ; $176$ ; $180$ ; $185$
1. Déterminer la médiane.
2. Déterminer $Q_1$ et $Q_3$, puis l’écart interquartile.
3. Construire la boîte à moustaches.

::: corrige
1. Il y a $15$ valeurs : la médiane est la 8e, soit $168$ cm.
2. $15 \times 0{,}25 = 3{,}75$ : $Q_1$ est la 4e valeur, $163$ cm. $15 \times 0{,}75 = 11{,}25$ : $Q_3$ est la 12e valeur, $174$ cm. Écart interquartile : $174 - 163 = 11$ cm.
3. La boîte :

<figure class="fig"><svg viewBox="0 0 420 82" width="420" height="82" font-family="Inter"><line x1="90.0" y1="10.0" x2="90.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="90.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">155</text><line x1="134.0" y1="10.0" x2="134.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="134.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">160</text><line x1="178.0" y1="10.0" x2="178.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="178.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">165</text><line x1="222.0" y1="10.0" x2="222.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="222.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">170</text><line x1="266.0" y1="10.0" x2="266.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="266.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">175</text><line x1="310.0" y1="10.0" x2="310.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="310.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">180</text><line x1="354.0" y1="10.0" x2="354.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="354.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">185</text><line x1="398.0" y1="10.0" x2="398.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="398.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">190</text><text x="76.0" y="39.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">Tailles</text><line x1="116.4" y1="34.0" x2="160.4" y2="34.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="257.2" y1="34.0" x2="354.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="116.4" y1="26.0" x2="116.4" y2="42.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="354.0" y1="26.0" x2="354.0" y2="42.0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="160.4" y="21" width="96.8" height="26" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.7"/><line x1="204.4" y1="21.0" x2="204.4" y2="47.0" stroke="#FF5A4E" stroke-width="2.6"/><line x1="90.0" y1="60.0" x2="398.0" y2="60.0" stroke="#0A0F1F" stroke-width="1.6"/></svg></figure>

:::

#### Exercice Comparer deux classes
Les boîtes à moustaches résument les notes de deux classes à un même devoir.

<figure class="fig"><svg viewBox="0 0 432 128" width="432" height="128" font-family="Inter"><line x1="90.0" y1="10.0" x2="90.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="90.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">0</text><line x1="122.0" y1="10.0" x2="122.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="122.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">2</text><line x1="154.0" y1="10.0" x2="154.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="154.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">4</text><line x1="186.0" y1="10.0" x2="186.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="186.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">6</text><line x1="218.0" y1="10.0" x2="218.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="218.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">8</text><line x1="250.0" y1="10.0" x2="250.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="250.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">10</text><line x1="282.0" y1="10.0" x2="282.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="282.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">12</text><line x1="314.0" y1="10.0" x2="314.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="314.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">14</text><line x1="346.0" y1="10.0" x2="346.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="346.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">16</text><line x1="378.0" y1="10.0" x2="378.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="378.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">18</text><line x1="410.0" y1="10.0" x2="410.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="410.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">20</text><text x="76.0" y="39.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">Classe A</text><line x1="138.0" y1="34.0" x2="218.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="314.0" y1="34.0" x2="394.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="138.0" y1="26.0" x2="138.0" y2="42.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="394.0" y1="26.0" x2="394.0" y2="42.0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="218.0" y="21" width="96.0" height="26" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.7"/><line x1="266.0" y1="21.0" x2="266.0" y2="47.0" stroke="#FF5A4E" stroke-width="2.6"/><text x="76.0" y="85.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">Classe B</text><line x1="186.0" y1="80.0" x2="250.0" y2="80.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="282.0" y1="80.0" x2="346.0" y2="80.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="186.0" y1="72.0" x2="186.0" y2="88.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="346.0" y1="72.0" x2="346.0" y2="88.0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="250.0" y="67" width="32.0" height="26" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.7"/><line x1="266.0" y1="67.0" x2="266.0" y2="93.0" stroke="#FF5A4E" stroke-width="2.6"/><line x1="90.0" y1="106.0" x2="410.0" y2="106.0" stroke="#0A0F1F" stroke-width="1.6"/></svg></figure>


1. Lire la médiane et l’écart interquartile de chaque classe.
2. Dans quelle classe les notes sont-elles les plus regroupées ? Justifier.
3. Vrai ou faux ? « Dans la classe A, au moins un quart des élèves a $14$ ou plus. »
4. Vrai ou faux ? « Dans la classe B, au moins la moitié des élèves a entre $10$ et $12$. »

::: corrige
1. Classe A : médiane $11$, écart interquartile $14 - 8 = 6$. Classe B : médiane $11$, écart interquartile $12 - 10 = 2$.
2. Dans la classe B : l’écart interquartile est plus petit.
3. Vrai : $Q_3 = 14$, donc au moins $25$ % des valeurs sont supérieures ou égales à $14$.
4. Vrai : au moins $50$ % des valeurs sont comprises entre $Q_1 = 10$ et $Q_3 = 12$.
:::

#### Exercice Les livres lus
On a demandé à $40$ élèves combien de livres ils ont lus pendant l’année.

| Livres lus | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Nombre d’élèves | $4$ | $7$ | $9$ | $8$ | $6$ | $4$ | $2$ |

1. Calculer les effectifs cumulés croissants.
2. Déterminer la médiane.
3. Déterminer $Q_1$, $Q_3$ et l’écart interquartile.
4. Calculer la moyenne, arrondie au dixième.
5. Recopier et compléter : « Au moins $75$ % des élèves ont lu … livres ou moins. »

::: corrige
1. $4$ ; $11$ ; $20$ ; $28$ ; $34$ ; $38$ ; $40$
2. La médiane est la moyenne des 20e et 21e valeurs. La 20e est $2$ et la 21e est $3$ : $Me = 2{,}5$.
3. $40 \times 0{,}25 = 10$ : $Q_1$ est la 10e valeur, $1$. $40 \times 0{,}75 = 30$ : $Q_3$ est la 30e valeur, $4$. Écart interquartile : $4 - 1 = 3$.
4. $\dfrac{0 \times 4 + 1 \times 7 + 2 \times 9 + 3 \times 8 + 4 \times 6 + 5 \times 4 + 6 \times 2}{40} = \dfrac{105}{40} \approx 2{,}6$ livres
5. $Q_3 = 4$ : au moins $75$ % des élèves ont lu $4$ livres ou moins.
:::

#### Exercice Quel bus choisir ?
Nadia peut prendre deux lignes de bus pour aller au lycée. Elle a relevé les durées de trajet, en minutes.

| | Minimum | $Q_1$ | Médiane | $Q_3$ | Maximum |
|:-:|:-:|:-:|:-:|:-:|:-:|
| Ligne A | $12$ | $18$ | $22$ | $26$ | $40$ |
| Ligne B | $15$ | $20$ | $21$ | $23$ | $28$ |

1. Construire les deux boîtes à moustaches sur le même axe gradué.
2. Comparer les deux lignes avec la médiane et l’écart interquartile.
3. Nadia arrive en retard si le trajet dure plus de $25$ min. Quelle ligne lui conseiller ? Justifier avec les quartiles.

::: corrige
1. Les boîtes :

<figure class="fig"><svg viewBox="0 0 464 128" width="464" height="128" font-family="Inter"><line x1="90.0" y1="10.0" x2="90.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="90.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">10</text><line x1="112.0" y1="10.0" x2="112.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="112.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">12</text><line x1="134.0" y1="10.0" x2="134.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="134.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">14</text><line x1="156.0" y1="10.0" x2="156.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="156.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">16</text><line x1="178.0" y1="10.0" x2="178.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="178.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">18</text><line x1="200.0" y1="10.0" x2="200.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="200.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">20</text><line x1="222.0" y1="10.0" x2="222.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="222.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">22</text><line x1="244.0" y1="10.0" x2="244.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="244.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">24</text><line x1="266.0" y1="10.0" x2="266.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="266.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">26</text><line x1="288.0" y1="10.0" x2="288.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="288.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">28</text><line x1="310.0" y1="10.0" x2="310.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="310.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">30</text><line x1="332.0" y1="10.0" x2="332.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="332.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">32</text><line x1="354.0" y1="10.0" x2="354.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="354.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">34</text><line x1="376.0" y1="10.0" x2="376.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="376.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">36</text><line x1="398.0" y1="10.0" x2="398.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="398.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">38</text><line x1="420.0" y1="10.0" x2="420.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="420.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">40</text><line x1="442.0" y1="10.0" x2="442.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="442.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">42</text><text x="76.0" y="39.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">Ligne A</text><line x1="112.0" y1="34.0" x2="178.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="266.0" y1="34.0" x2="420.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="112.0" y1="26.0" x2="112.0" y2="42.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="420.0" y1="26.0" x2="420.0" y2="42.0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="178.0" y="21" width="88.0" height="26" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.7"/><line x1="222.0" y1="21.0" x2="222.0" y2="47.0" stroke="#FF5A4E" stroke-width="2.6"/><text x="76.0" y="85.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">Ligne B</text><line x1="145.0" y1="80.0" x2="200.0" y2="80.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="233.0" y1="80.0" x2="288.0" y2="80.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="145.0" y1="72.0" x2="145.0" y2="88.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="288.0" y1="72.0" x2="288.0" y2="88.0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="200.0" y="67" width="33.0" height="26" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.7"/><line x1="211.0" y1="67.0" x2="211.0" y2="93.0" stroke="#FF5A4E" stroke-width="2.6"/><line x1="90.0" y1="106.0" x2="442.0" y2="106.0" stroke="#0A0F1F" stroke-width="1.6"/></svg></figure>


2. Les médianes sont proches : $22$ min et $21$ min. L’écart interquartile est de $26 - 18 = 8$ min pour la ligne A et de $23 - 20 = 3$ min pour la ligne B. Les durées de la ligne B sont beaucoup plus régulières.
3. La ligne B : $Q_3 = 23$, donc au moins $75$ % des trajets durent $23$ min ou moins. Avec la ligne A, $Q_3 = 26$, donc au moins un quart des trajets durent $26$ min ou plus : Nadia serait en retard au moins une fois sur quatre.
:::

### Niveau 3 · Écart type et classes

#### Exercice Sans calculatrice {Échauffement}
Voici trois séries de $5$ valeurs.
- Série A : $10$ ; $10$ ; $10$ ; $10$ ; $10$
- Série B : $8$ ; $9$ ; $10$ ; $11$ ; $12$
- Série C : $0$ ; $5$ ; $10$ ; $15$ ; $20$

1. Calculer la moyenne de chaque série.
2. Sans calculer les écarts types, ranger les séries de la moins dispersée à la plus dispersée. Quel est l’écart type de la série A ?
3. Calculer l’écart type de la série B.

::: corrige
1. Les trois moyennes sont égales à $10$.
2. A, puis B, puis C. L’écart type de la série A est $0$ : toutes les valeurs sont égales à la moyenne.
3. $s = \sqrt{\dfrac{(-2)^2 + (-1)^2 + 0^2 + 1^2 + 2^2}{5}} = \sqrt{\dfrac{10}{5}} = \sqrt{2} \approx 1{,}41$
:::

#### Exercice Le saut en longueur
Voici les cinq sauts de deux athlètes, en mètres.
- Kenza : $6{,}1$ ; $6{,}3$ ; $6{,}4$ ; $6{,}5$ ; $6{,}7$
- Maël : $5{,}8$ ; $6{,}2$ ; $6{,}4$ ; $6{,}6$ ; $7{,}0$

1. Calculer la moyenne de chaque série.
2. Calculer l’écart type de chaque série.
3. Qui est le plus régulier des deux ?
4. Dans un concours, seul le meilleur saut compte. Qui aurait gagné avec ces sauts ?

::: corrige
1. Kenza : $\dfrac{32}{5} = 6{,}4$ m. Maël : $\dfrac{32}{5} = 6{,}4$ m. Les moyennes sont égales.
2. Kenza : $s = \sqrt{\dfrac{(-0{,}3)^2 + (-0{,}1)^2 + 0^2 + 0{,}1^2 + 0{,}3^2}{5}} = \sqrt{\dfrac{0{,}2}{5}} = \sqrt{0{,}04} = 0{,}2$ m.

   Maël : $s = \sqrt{\dfrac{(-0{,}6)^2 + (-0{,}2)^2 + 0^2 + 0{,}2^2 + 0{,}6^2}{5}} = \sqrt{\dfrac{0{,}8}{5}} = \sqrt{0{,}16} = 0{,}4$ m.
3. Kenza : son écart type est deux fois plus petit.
4. Maël, avec un saut de $7{,}0$ m contre $6{,}7$ m.
:::

#### Exercice Deux machines
Deux machines remplissent des bouteilles de $500$ mL. On mesure le volume de $100$ bouteilles par machine.

| | Moyenne | Écart type |
|:-:|:-:|:-:|
| Machine 1 | $500{,}2$ mL | $4{,}5$ mL |
| Machine 2 | $501{,}0$ mL | $1{,}2$ mL |

1. En moyenne, quelle machine est la plus proche de $500$ mL ?
2. Quelle machine est la plus régulière ?
3. Un client refuse les bouteilles qui s’écartent beaucoup de $500$ mL. Quelle machine lui conseiller ?

::: corrige
1. La machine 1 : sa moyenne est plus proche de $500$ mL.
2. La machine 2 : son écart type est plus petit.
3. La machine 2 : sa moyenne est un peu élevée, mais ses volumes restent tous proches de $501$ mL. Ceux de la machine 1 varient beaucoup plus.
:::

#### Exercice Une valeur extrême
Les salaires mensuels nets de $6$ employés sont, en euros : $1\,600$ ; $1\,650$ ; $1\,700$ ; $1\,750$ ; $1\,800$ ; $1\,900$.
1. Calculer la moyenne, arrondie à l’unité, et la médiane.
2. On ajoute le salaire du directeur : $8\,000$ €. Calculer la nouvelle moyenne et la nouvelle médiane.
3. Quel indicateur décrit le mieux le salaire d’un employé dans la seconde série ?

::: corrige
1. Moyenne : $\dfrac{10\,400}{6} \approx 1\,733$ €. Médiane : $\dfrac{1\,700 + 1\,750}{2} = 1\,725$ €.
2. Moyenne : $\dfrac{18\,400}{7} \approx 2\,629$ €. Médiane : la 4e valeur, $1\,750$ €.
3. La médiane : elle change très peu. La moyenne est tirée vers le haut par une seule valeur extrême.
:::

#### Exercice Lire un histogramme
L’histogramme donne la durée de $40$ appels reçus par un service client.

<figure class="fig"><svg viewBox="0 0 310 204" width="310" height="204" font-family="Inter"><line x1="44.0" y1="166.0" x2="292.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0</text><line x1="44.0" y1="146.0" x2="292.0" y2="146.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="150.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">2</text><line x1="44.0" y1="126.0" x2="292.0" y2="126.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><line x1="44.0" y1="106.0" x2="292.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="110.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">6</text><line x1="44.0" y1="86.0" x2="292.0" y2="86.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="90.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">8</text><line x1="44.0" y1="66.0" x2="292.0" y2="66.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="70.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">10</text><line x1="44.0" y1="46.0" x2="292.0" y2="46.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="50.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">12</text><line x1="44.0" y1="26.0" x2="292.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">14</text><rect x="44" y="106.0" width="48" height="60.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="92" y="26.0" width="48" height="140.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="140" y="66.0" width="48" height="100.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="188" y="86.0" width="48" height="80.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="236" y="146.0" width="48" height="20.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><text x="44.0" y="181.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">0</text><text x="92.0" y="181.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">4</text><text x="140.0" y="181.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">8</text><text x="188.0" y="181.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">12</text><text x="236.0" y="181.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">16</text><text x="284.0" y="181.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">20</text><line x1="44.0" y1="166.0" x2="296.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="44.0" y1="166.0" x2="44.0" y2="18.0" stroke="#0A0F1F" stroke-width="1.7"/><text x="6.0" y="11.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">Nombre d’appels</text><text x="164.0" y="197.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="600">Durée (min)</text></svg></figure>


1. Combien d’appels ont duré au moins $8$ min et moins de $12$ min ?
2. Quel est le pourcentage d’appels de moins de $8$ min ?
3. Calculer une valeur approchée de la durée moyenne d’un appel.
4. Déterminer la classe médiane.

::: corrige
1. $10$ appels
2. $\dfrac{6 + 14}{40} = 0{,}5$, soit $50$ %.
3. Les centres sont $2$ ; $6$ ; $10$ ; $14$ ; $18$. $\dfrac{6 \times 2 + 14 \times 6 + 10 \times 10 + 8 \times 14 + 2 \times 18}{40} = \dfrac{344}{40} = 8{,}6$ min.
4. Les $20$ premiers appels durent moins de $8$ min et les $20$ autres au moins $8$ min : on atteint exactement $50$ % à la fin de la classe $[4 \,;\, 8[$. C’est la classe médiane, et la médiane est d’environ $8$ min.
:::

### Niveau 4 · Problèmes

#### Exercice Polygone des fréquences cumulées
On a mesuré la masse de $200$ pommes, en grammes.

| Masse | $[100 \,;\, 120[$ | $[120 \,;\, 140[$ | $[140 \,;\, 160[$ | $[160 \,;\, 180[$ | $[180 \,;\, 200[$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| Effectif | $20$ | $50$ | $80$ | $40$ | $10$ |

1. Calculer les fréquences cumulées croissantes, en pourcentage.
2. Tracer le polygone des fréquences cumulées croissantes.
3. En déduire une estimation de la médiane.
4. Calculer une valeur approchée de la masse moyenne.

::: corrige
1. Fréquences : $10$ % ; $25$ % ; $40$ % ; $20$ % ; $5$ %. Fréquences cumulées : $10$ % ; $35$ % ; $75$ % ; $95$ % ; $100$ %.
2. On place $(100 \,;\, 0)$, $(120 \,;\, 10)$, $(140 \,;\, 35)$, $(160 \,;\, 75)$, $(180 \,;\, 95)$ et $(200 \,;\, 100)$.

<figure class="fig"><svg viewBox="0 0 401 230" width="401" height="230" font-family="Inter"><line x1="38.0" y1="26.0" x2="38.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="70.0" y1="26.0" x2="70.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="102.0" y1="26.0" x2="102.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="26.0" x2="134.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="166.0" y1="26.0" x2="166.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="198.0" y1="26.0" x2="198.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="230.0" y1="26.0" x2="230.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="262.0" y1="26.0" x2="262.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="294.0" y1="26.0" x2="294.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="326.0" y1="26.0" x2="326.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="358.0" y1="26.0" x2="358.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="206.0" x2="358.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="188.0" x2="358.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="170.0" x2="358.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="152.0" x2="358.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="134.0" x2="358.0" y2="134.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="116.0" x2="358.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="98.0" x2="358.0" y2="98.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="80.0" x2="358.0" y2="80.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="62.0" x2="358.0" y2="62.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="44.0" x2="358.0" y2="44.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="26.0" x2="358.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="206.0" x2="367.0" y2="206.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="206.0" x2="38.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M362.0 202.0L368.0 206.0L362.0 210.0M34.0 22.0L38.0 16.0L42.0 22.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,206.0 102.0,188.0 166.0,143.0 230.0,71.0 294.0,35.0 358.0,26.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="38.0" y1="116.0" x2="190.0" y2="116.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="190.0" y1="116.0" x2="190.0" y2="206.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">100</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="70.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">110</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="102.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">120</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">130</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="166.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">140</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="198.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">150</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="230.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">160</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="262.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">170</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="294.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">180</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="326.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">190</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="358.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">200</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="192.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="174.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">20</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">30</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">40</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="120.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">50</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="102.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">60</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="84.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">70</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="66.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">80</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="48.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">90</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">100</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="399.0" y="199.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="600">Masse (g)</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="12.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">Fréquence cumulée (%)</text><circle cx="38.0" cy="206.0" r="3.4" fill="#0A0F1F"/><circle cx="102.0" cy="188.0" r="3.4" fill="#0A0F1F"/><circle cx="166.0" cy="143.0" r="3.4" fill="#0A0F1F"/><circle cx="230.0" cy="71.0" r="3.4" fill="#0A0F1F"/><circle cx="294.0" cy="35.0" r="3.4" fill="#0A0F1F"/><circle cx="358.0" cy="26.0" r="3.4" fill="#0A0F1F"/></svg></figure>


3. La droite d’équation $y = 50$ coupe le polygone pour une masse comprise entre $147$ g et $148$ g : la médiane est d’environ $147{,}5$ g.
4. $\dfrac{20 \times 110 + 50 \times 130 + 80 \times 150 + 40 \times 170 + 10 \times 190}{200} = \dfrac{29\,400}{200} = 147$ g
:::

#### Exercice Le contrôle de vitesse
Un radar mesure la vitesse de $50$ véhicules sur une route limitée à $50$ km/h.

| Vitesse (km/h) | $[30 \,;\, 40[$ | $[40 \,;\, 50[$ | $[50 \,;\, 60[$ | $[60 \,;\, 70[$ |
|:-:|:-:|:-:|:-:|:-:|
| Effectif | $8$ | $22$ | $14$ | $6$ |

1. Représenter cette série par un histogramme.
2. Quel est le pourcentage de véhicules dont la vitesse est de $50$ km/h ou plus ?
3. Calculer une valeur approchée de la vitesse moyenne.
4. Quelle est la classe médiane ?
5. Un journaliste écrit : « La vitesse moyenne est inférieure à $50$ km/h, donc tout le monde respecte la limite. » Que faut-il en penser ?

::: corrige
1. L’histogramme :

<figure class="fig"><svg viewBox="0 0 286 196" width="286" height="196" font-family="Inter"><line x1="44.0" y1="158.0" x2="268.0" y2="158.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0</text><line x1="44.0" y1="136.0" x2="268.0" y2="136.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><line x1="44.0" y1="114.0" x2="268.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">8</text><line x1="44.0" y1="92.0" x2="268.0" y2="92.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="96.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">12</text><line x1="44.0" y1="70.0" x2="268.0" y2="70.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="74.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">16</text><line x1="44.0" y1="48.0" x2="268.0" y2="48.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="52.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">20</text><line x1="44.0" y1="26.0" x2="268.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">24</text><rect x="44" y="114.0" width="54" height="44.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="98" y="37.0" width="54" height="121.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="152" y="81.0" width="54" height="77.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="206" y="125.0" width="54" height="33.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><text x="44.0" y="173.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">30</text><text x="98.0" y="173.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">40</text><text x="152.0" y="173.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">50</text><text x="206.0" y="173.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">60</text><text x="260.0" y="173.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">70</text><line x1="44.0" y1="158.0" x2="272.0" y2="158.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="44.0" y1="158.0" x2="44.0" y2="18.0" stroke="#0A0F1F" stroke-width="1.7"/><text x="6.0" y="11.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">Effectif</text><text x="152.0" y="189.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="600">Vitesse (km/h)</text></svg></figure>


2. $\dfrac{14 + 6}{50} = 0{,}4$, soit $40$ %.
3. Les centres sont $35$ ; $45$ ; $55$ ; $65$. $\dfrac{8 \times 35 + 22 \times 45 + 14 \times 55 + 6 \times 65}{50} = \dfrac{2\,430}{50} = 48{,}6$ km/h.
4. Fréquences cumulées : $16$ % ; $60$ % ; $88$ % ; $100$ %. On atteint $50$ % dans la classe $[40 \,;\, 50[$.
5. C’est faux : la moyenne est bien inférieure à $50$ km/h, mais $20$ véhicules sur $50$ roulent à $50$ km/h ou plus, dont $6$ à au moins $60$ km/h. La moyenne ne dit rien de chaque véhicule.
:::

#### Exercice Une fonction Python {Algorithmique}
La fonction suivante reçoit une liste de nombres.

```
def mystere(liste):
    s = 0
    for x in liste:
        s = s + x
    return s / len(liste)
```

`len(liste)` donne le nombre de valeurs de la liste.
1. Quelles sont les valeurs successives de `s` pour `mystere([4, 7, 10])` ? Que renvoie la fonction ?
2. Quel indicateur calcule-t-elle ?

::: corrige
1. `s` vaut $0$ ; $4$ ; $11$ ; $21$. La fonction renvoie $21 \div 3 = 7$ (affiché `7.0`).
2. Elle calcule la moyenne de la liste.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
Voici les températures maximales relevées pendant $20$ jours, en °C.

| Température | $14$ | $15$ | $16$ | $17$ | $18$ | $20$ | $24$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Nombre de jours | $2$ | $3$ | $5$ | $4$ | $3$ | $2$ | $1$ |

1. Calculer la température moyenne.
2. Déterminer la médiane, $Q_1$, $Q_3$ et l’écart interquartile.
3. Avec la calculatrice, donner l’écart type arrondi au dixième.
4. La valeur $24$ est une erreur : il fallait lire $14$. Sans calcul, dire comment évolue la moyenne.

::: corrige
1. $\dfrac{2 \times 14 + 3 \times 15 + 5 \times 16 + 4 \times 17 + 3 \times 18 + 2 \times 20 + 1 \times 24}{20} = \dfrac{339}{20} = 16{,}95$ °C
2. Médiane : moyenne des 10e et 11e valeurs. Effectifs cumulés : $2$ ; $5$ ; $10$ ; $14$ ; $17$ ; $19$ ; $20$. La 10e est $16$ et la 11e est $17$ : $Me = 16{,}5$ °C. $20 \times 0{,}25 = 5$ : $Q_1$ est la 5e valeur, $15$ °C. $20 \times 0{,}75 = 15$ : $Q_3$ est la 15e valeur, $18$ °C. Écart interquartile : $3$ °C.
3. $s \approx 2{,}3$ °C
4. On remplace une valeur par une valeur plus petite : la somme diminue, donc la moyenne diminue.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Voici les notes des $25$ élèves d’une classe à un devoir.

| Note | $6$ | $8$ | $10$ | $12$ | $14$ | $15$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Effectif | $2$ | $4$ | $6$ | $5$ | $4$ | $4$ |

1. Calculer la moyenne de la classe.
2. Déterminer la médiane, $Q_1$, $Q_3$ et l’écart interquartile.
3. Construire la boîte à moustaches de cette série.
4. Avec la calculatrice, donner l’écart type.
5. Le professeur ajoute $1$ point à toutes les notes. Quelle est la nouvelle moyenne ?
6. Dans une autre classe, la moyenne de départ est aussi $11{,}2$, mais l’écart type est $4{,}1$. Comparer les deux classes.

::: corrige
1. $\dfrac{2 \times 6 + 4 \times 8 + 6 \times 10 + 5 \times 12 + 4 \times 14 + 4 \times 15}{25} = \dfrac{280}{25} = 11{,}2$
2. Effectifs cumulés : $2$ ; $6$ ; $12$ ; $17$ ; $21$ ; $25$. La médiane est la 13e valeur : $Me = 12$. $25 \times 0{,}25 = 6{,}25$ : $Q_1$ est la 7e valeur, $10$. $25 \times 0{,}75 = 18{,}75$ : $Q_3$ est la 19e valeur, $14$. Écart interquartile : $14 - 10 = 4$.
3. La boîte :

<figure class="fig"><svg viewBox="0 0 448 82" width="448" height="82" font-family="Inter"><line x1="90.0" y1="10.0" x2="90.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="90.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">4</text><line x1="114.0" y1="10.0" x2="114.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="114.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">5</text><line x1="138.0" y1="10.0" x2="138.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="138.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">6</text><line x1="162.0" y1="10.0" x2="162.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="162.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">7</text><line x1="186.0" y1="10.0" x2="186.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="186.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">8</text><line x1="210.0" y1="10.0" x2="210.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="210.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">9</text><line x1="234.0" y1="10.0" x2="234.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="234.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">10</text><line x1="258.0" y1="10.0" x2="258.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="258.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">11</text><line x1="282.0" y1="10.0" x2="282.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="282.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">12</text><line x1="306.0" y1="10.0" x2="306.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="306.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">13</text><line x1="330.0" y1="10.0" x2="330.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="330.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">14</text><line x1="354.0" y1="10.0" x2="354.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="354.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">15</text><line x1="378.0" y1="10.0" x2="378.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="378.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">16</text><line x1="402.0" y1="10.0" x2="402.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="402.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">17</text><line x1="426.0" y1="10.0" x2="426.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="426.0" y="75.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">18</text><text x="76.0" y="39.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">Notes</text><line x1="138.0" y1="34.0" x2="234.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="330.0" y1="34.0" x2="354.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="138.0" y1="26.0" x2="138.0" y2="42.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="354.0" y1="26.0" x2="354.0" y2="42.0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="234.0" y="21" width="96.0" height="26" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.7"/><line x1="282.0" y1="21.0" x2="282.0" y2="47.0" stroke="#FF5A4E" stroke-width="2.6"/><line x1="90.0" y1="60.0" x2="426.0" y2="60.0" stroke="#0A0F1F" stroke-width="1.6"/></svg></figure>


4. $s = 2{,}8$
5. $11{,}2 + 1 = 12{,}2$
6. Les moyennes sont égales, mais l’écart type est plus petit dans la première classe : ses notes sont plus regroupées autour de la moyenne.
:::

#### Exercice Défi {Approfondissement}
Une série de $5$ nombres entiers positifs a pour moyenne $8$, pour médiane $9$ et pour maximum $11$. La valeur $11$ apparaît une seule fois et les autres valeurs sont toutes différentes. Trouver toutes les séries possibles.

::: corrige
On range : $a < b < 9 < c < 11$, donc $c = 10$. La somme est $5 \times 8 = 40$. $a + b + 9 + 10 + 11 = 40$ donne $a + b = 10$, avec $a < b \leqslant 8$ et $a \geqslant 0$. Les couples possibles sont $(2 \,;\, 8)$, $(3 \,;\, 7)$ et $(4 \,;\, 6)$.

Il y a $3$ séries : $2$ ; $8$ ; $9$ ; $10$ ; $11$, puis $3$ ; $7$ ; $9$ ; $10$ ; $11$, et $4$ ; $6$ ; $9$ ; $10$ ; $11$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Moyenne, médiane, quartiles
Pour chaque série, déterminer la moyenne, la médiane et les quartiles.
1. $5$ ; $5$ ; $7$ ; $9$ ; $10$ ; $12$ ; $18$ ; $19$ ; $20$ ; $20$
2. $2$ ; $4$ ; $5$ ; $6$ ; $7$ ; $10$ ; $12$ ; $15$ ; $17$ ; $18$
3. $3$ ; $3$ ; $4$ ; $9$ ; $13$ ; $15$ ; $16$ ; $17$ ; $19$
4. $3$ ; $5$ ; $6$ ; $6$ ; $7$ ; $12$ ; $14$ ; $15$ ; $15$ ; $16$
5. $2$ ; $5$ ; $6$ ; $7$ ; $7$ ; $9$ ; $9$ ; $10$ ; $12$ ; $15$ ; $18$ ; $20$
6. $4$ ; $6$ ; $9$ ; $10$ ; $13$ ; $16$ ; $18$ ; $20$
7. $2$ ; $3$ ; $9$ ; $10$ ; $10$ ; $13$ ; $16$ ; $17$
8. $4$ ; $5$ ; $8$ ; $10$ ; $10$ ; $16$ ; $17$ ; $19$ ; $19$ ; $20$

::: corrige
1. Moyenne $12{,}5$ ; $Me = 11$ ; $Q_1 = 7$ ; $Q_3 = 19$
2. Moyenne $9{,}6$ ; $Me = 8{,}5$ ; $Q_1 = 5$ ; $Q_3 = 15$
3. Moyenne $11$ ; $Me = 13$ ; $Q_1 = 4$ ; $Q_3 = 16$
4. Moyenne $9{,}9$ ; $Me = 9{,}5$ ; $Q_1 = 6$ ; $Q_3 = 15$
5. Moyenne $10$ ; $Me = 9$ ; $Q_1 = 6$ ; $Q_3 = 12$
6. Moyenne $12$ ; $Me = 11{,}5$ ; $Q_1 = 6$ ; $Q_3 = 16$
7. Moyenne $10$ ; $Me = 10$ ; $Q_1 = 3$ ; $Q_3 = 13$
8. Moyenne $12{,}8$ ; $Me = 13$ ; $Q_1 = 8$ ; $Q_3 = 19$
:::
