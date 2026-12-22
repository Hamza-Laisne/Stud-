---
titre: Probabilités
niveau: 3e
matiere: maths
numero: 18
objectifs: Calculer une probabilité | Utiliser l’évènement contraire | Étudier une expérience à deux épreuves | Faire le lien entre fréquence et probabilité
---

## Le cours

### 1. Calculer une probabilité

::: rappel Vocabulaire
- Une **expérience aléatoire** a un résultat qu’on ne peut pas prévoir. Ses résultats possibles sont les **issues**.
- Un **évènement** est une condition réalisée par certaines issues.
- Une probabilité est un nombre compris entre $0$ (évènement impossible) et $1$ (évènement certain).
:::

::: formule Quand toutes les issues ont la même probabilité
$$P(A) = \dfrac{\text{nombre d'issues favorables à } A}{\text{nombre total d'issues}}$$
:::

::: exemple
Un sac contient $4$ boules rouges, $5$ bleues et $3$ vertes, indiscernables au toucher. On tire une boule au hasard.

La probabilité de tirer une boule rouge est $\dfrac{4}{12} = \dfrac{1}{3}$.
:::

### 2. Évènement contraire

::: prop
L’évènement contraire de $A$, noté $\overline{A}$, se réalise quand $A$ ne se réalise pas.
$$P(\overline{A}) = 1 - P(A)$$
:::

::: astuce Au moins un
Le contraire de « au moins un » est « aucun ». Il est souvent plus rapide de calculer la probabilité du contraire.
:::

### 3. Expériences à deux épreuves

::: methode
On fait la liste de toutes les issues avec un **tableau à double entrée** ou un **arbre**. Puis on compte les issues favorables.
:::

::: exemple Avec un tableau
Une urne contient une boule bleue (B) et deux boules violettes ($V_1$ et $V_2$). On tire une boule, on la **remet**, puis on tire une deuxième boule.

| 1ᵉʳ tirage \ 2ᵉ tirage | $B$ | $V_1$ | $V_2$ |
|:-:|:-:|:-:|:-:|
| $B$ | $B\,;B$ | $B\,;V_1$ | $B\,;V_2$ |
| $V_1$ | $V_1\,;B$ | $V_1\,;V_1$ | $V_1\,;V_2$ |
| $V_2$ | $V_2\,;B$ | $V_2\,;V_1$ | $V_2\,;V_2$ |

Il y a $9$ issues, toutes de même probabilité. $4$ issues donnent deux boules violettes : la probabilité est $\dfrac{4}{9}$.
:::

::: attention
On distingue les deux boules violettes $V_1$ et $V_2$. Sans cela, les issues n’ont pas toutes la même probabilité et la formule ne s’applique plus.
:::

::: exemple Avec un arbre
Un couple a deux enfants. On suppose qu’à chaque naissance, la probabilité d’avoir une fille (F) ou un garçon (G) est la même.

<figure class="fig"><svg viewBox="0 0 278 116" width="278" height="116" font-family="Inter"><line x1="14.0" y1="58.0" x2="94.0" y2="32.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="106.0" y="36.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">F</text><line x1="118.0" y1="32.0" x2="186.0" y2="19.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="198.0" y="23.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">F</text><text x="242.0" y="23.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">FF</text><line x1="118.0" y1="32.0" x2="186.0" y2="45.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="198.0" y="49.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">G</text><text x="242.0" y="49.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">FG</text><line x1="14.0" y1="58.0" x2="94.0" y2="84.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="106.0" y="88.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">G</text><line x1="118.0" y1="84.0" x2="186.0" y2="71.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="198.0" y="75.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">F</text><text x="242.0" y="75.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">GF</text><line x1="118.0" y1="84.0" x2="186.0" y2="97.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="198.0" y="101.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">G</text><text x="242.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">GG</text></svg></figure>


- Probabilité d’avoir deux garçons : $\dfrac{1}{4}$.
- Probabilité d’avoir au moins une fille : c’est l’évènement contraire, donc $1 - \dfrac{1}{4} = \dfrac{3}{4}$.
:::

### 4. Fréquences et probabilités

::: prop
Quand on répète une expérience un très grand nombre de fois, la fréquence d’un évènement **se stabilise** autour de sa probabilité.
:::

::: exemple
On a simulé $1\,000$ lancers d’une pièce équilibrée. Au début, la fréquence de « pile » varie beaucoup. Ensuite, elle se rapproche de $0{,}5$ (en rouge).

<figure class="fig"><svg viewBox="0 0 430 236" width="430" height="236" font-family="Inter"><line x1="44.0" y1="196.0" x2="404.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0</text><line x1="44.0" y1="153.5" x2="404.0" y2="153.5" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="157.5" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0,25</text><line x1="44.0" y1="111.0" x2="404.0" y2="111.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="115.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0,5</text><line x1="44.0" y1="68.5" x2="404.0" y2="68.5" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="72.5" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0,75</text><line x1="44.0" y1="26.0" x2="404.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">1</text><text x="44.0" y="211.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">0</text><text x="116.0" y="211.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">200</text><text x="188.0" y="211.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">400</text><text x="260.0" y="211.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">600</text><text x="332.0" y="211.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">800</text><text x="404.0" y="211.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">1 000</text><line x1="44.0" y1="196.0" x2="404.0" y2="196.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="44.0" y1="196.0" x2="44.0" y2="8.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="44.0" y1="111.0" x2="404.0" y2="111.0" stroke="#E5484D" stroke-width="1.4" stroke-dasharray="6 4"/><polyline points="45.8,60.0 46.2,54.3 46.5,50.3 46.9,47.2 47.2,44.9 47.6,43.0 48.0,56.9 48.3,54.3 48.7,65.2 49.0,74.6 49.4,82.7 49.8,89.8 50.1,86.0 50.5,82.7 50.8,88.6 51.2,94.0 51.6,90.8 51.9,95.5 52.3,99.9 52.6,103.9 53.0,100.8 53.4,97.9 53.7,95.3 54.1,98.9 54.4,96.3 54.8,99.7 55.2,102.8 55.5,105.7 55.9,108.4 56.2,111.0 56.6,113.4 57.0,111.0 57.3,108.7 57.7,106.5 58.0,108.8 58.4,106.8 58.8,108.9 59.1,111.0 59.5,109.0 59.8,107.1 60.2,109.1 60.6,107.3 60.9,105.6 61.3,103.9 61.6,102.3 62.0,104.2 62.4,106.0 62.7,107.7 63.1,106.2 63.4,107.9 63.8,109.5 64.2,111.0 64.5,109.5 64.9,108.1 65.2,106.7 65.6,105.3 67.4,109.7 69.2,115.9 71.0,116.7 72.8,113.1 74.6,110.0 76.4,111.0 78.2,111.9 80.0,112.7 81.8,110.2 83.6,111.0 85.4,111.7 87.2,115.2 89.0,115.8 90.8,114.9 92.6,115.4 94.4,115.9 96.2,115.1 98.0,113.3 99.8,113.7 101.6,115.2 103.4,115.6 105.2,117.0 107.0,117.3 108.8,117.6 110.6,117.9 112.4,116.4 114.2,115.8 116.0,114.4 117.8,114.7 119.6,115.0 121.4,115.3 123.2,114.9 125.0,115.2 126.8,114.7 128.6,113.5 130.4,114.5 132.2,114.1 134.0,113.7 135.8,114.0 137.6,113.0 139.4,112.0 141.2,112.9 143.0,113.2 144.8,113.4 146.6,112.5 148.4,112.2 150.2,111.3 152.0,111.0 153.8,111.3 155.6,111.5 157.4,111.8 159.2,112.6 161.0,113.4 162.8,114.1 164.6,114.3 166.4,114.5 168.2,114.7 170.0,113.9 171.8,114.1 173.6,114.8 175.4,114.0 177.2,113.8 179.0,113.9 180.8,113.7 182.6,114.8 184.4,114.5 186.2,113.8 188.0,113.5 189.8,113.7 191.6,113.9 193.4,113.3 195.2,113.0 197.0,113.2 198.8,113.4 200.6,113.9 202.4,114.1 204.2,113.1 206.0,113.3 207.8,113.4 209.6,112.5 211.4,111.5 213.2,111.7 215.0,111.5 216.8,111.7 218.6,111.2 220.4,111.3 222.2,111.9 224.0,112.4 225.8,112.5 227.6,111.7 229.4,112.2 231.2,112.3 233.0,112.5 234.8,112.6 236.6,113.4 238.4,113.8 240.2,114.0 242.0,113.8 243.8,114.2 245.6,114.3 247.4,114.5 249.2,114.9 251.0,115.0 252.8,114.8 254.6,114.9 256.4,115.0 258.2,114.9 260.0,114.7 261.8,114.5 263.6,114.9 265.4,114.7 267.2,114.6 269.0,114.7 270.8,114.8 272.6,114.3 274.4,114.2 276.2,114.0 278.0,113.9 279.8,114.0 281.6,113.8 283.4,113.9 285.2,113.5 287.0,113.4 288.8,114.0 290.6,113.9 292.4,114.0 294.2,113.8 296.0,113.9 297.8,113.5 299.6,113.4 301.4,113.3 303.2,113.6 305.0,113.2 306.8,113.3 308.6,113.4 310.4,113.8 312.2,113.6 314.0,113.7 315.8,113.8 317.6,113.7 319.4,114.2 321.2,114.5 323.0,114.2 324.8,114.7 326.6,114.4 328.4,114.2 330.2,114.1 332.0,114.4 333.8,114.7 335.6,114.8 337.4,115.3 339.2,115.1 341.0,115.0 342.8,115.1 344.6,115.2 346.4,115.2 348.2,114.9 350.0,115.0 351.8,114.9 353.6,114.8 355.4,114.6 357.2,114.1 359.0,114.2 360.8,114.5 362.6,114.4 364.4,114.6 366.2,114.3 368.0,114.4 369.8,114.3 371.6,114.4 373.4,114.1 375.2,114.0 377.0,113.7 378.8,113.6 380.6,113.5 382.4,113.2 384.2,112.9 386.0,112.8 387.8,112.9 389.6,113.1 391.4,113.0 393.2,112.8 395.0,112.7 396.8,113.1 398.6,113.0 400.4,112.9 402.2,113.1 404.0,113.0" fill="none" stroke="#2F5BFF" stroke-width="1.8"/><text x="404.0" y="227.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="600">Nombre de lancers</text><text x="60.0" y="12.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">Fréquence de « pile »</text></svg></figure>

:::

::: astuce Simuler avec un tableur
- `=ALEA.ENTRE.BORNES(1;6)` simule le lancer d’un dé.
- `=NB.SI(A1:A1000;6)` compte les $6$ dans les cellules A1 à A1000.
- `=NB.SI(A1:A1000;6)/1000` donne la fréquence du $6$.
:::

## Exercices

### Niveau 1 · Une épreuve

#### Exercice {Échauffement}
Un dé équilibré a $8$ faces numérotées de $1$ à $8$. On le lance une fois. Calculer la probabilité d’obtenir :
1. le $5$
2. un nombre pair
3. un nombre strictement supérieur à $6$
4. un nombre premier

::: corrige
1. $\dfrac{1}{8}$
2. $2$, $4$, $6$ et $8$ : $\dfrac{4}{8} = \dfrac{1}{2}$
3. $7$ et $8$ : $\dfrac{2}{8} = \dfrac{1}{4}$
4. $2$, $3$, $5$ et $7$ : $\dfrac{4}{8} = \dfrac{1}{2}$
:::

#### Exercice Le jeu de cartes
Un jeu de $32$ cartes contient quatre couleurs (cœur, carreau, trèfle, pique). Dans chaque couleur, il y a un as, un roi, une dame, un valet, un $10$, un $9$, un $8$ et un $7$. On tire une carte au hasard. Calculer la probabilité de tirer :
1. un roi
2. un cœur
3. une figure (roi, dame ou valet)
4. une carte qui n’est ni un cœur ni un roi

::: corrige
1. $\dfrac{4}{32} = \dfrac{1}{8}$
2. $\dfrac{8}{32} = \dfrac{1}{4}$
3. $\dfrac{12}{32} = \dfrac{3}{8}$
4. Il y a $8$ cœurs et $3$ autres rois, soit $11$ cartes à enlever. Il en reste $21$ : $\dfrac{21}{32}$.
:::

#### Exercice Le contraire
1. La probabilité qu’il pleuve demain est $0{,}35$. Quelle est la probabilité qu’il ne pleuve pas ?
2. La probabilité de gagner à une loterie est $\dfrac{3}{20}$. Quelle est la probabilité de perdre ?
3. On lance trois pièces. Quel est le contraire de « obtenir au moins un pile » ?

::: corrige
1. $1 - 0{,}35 = 0{,}65$
2. $1 - \dfrac{3}{20} = \dfrac{17}{20}$
3. « N’obtenir aucun pile », c’est-à-dire « obtenir trois faces ».
:::

### Niveau 2 · Deux épreuves

#### Exercice Une pièce et un dé {Échauffement}
On lance une pièce équilibrée, puis un dé équilibré à six faces.
1. Combien y a-t-il d’issues ?
2. Calculer la probabilité d’obtenir « pile » et $6$.
3. Calculer la probabilité d’obtenir « face » et un nombre pair.

::: corrige
1. $2 \times 6 = 12$ issues
2. $\dfrac{1}{12}$
3. Les issues favorables sont F2, F4 et F6 : $\dfrac{3}{12} = \dfrac{1}{4}$.
:::

#### Exercice L’urne avec remise
Une urne contient trois boules rouges ($R_1$, $R_2$, $R_3$) et une boule noire ($N$). On tire une boule, on la remet dans l’urne, puis on tire une deuxième boule.
1. Construire un tableau à double entrée qui donne toutes les issues.
2. Calculer la probabilité de tirer deux boules rouges.
3. Calculer la probabilité de tirer deux boules de la même couleur.
4. Calculer la probabilité de tirer au moins une boule noire.

::: corrige
1. On obtient $16$ issues :

| | $R_1$ | $R_2$ | $R_3$ | $N$ |
|:-:|:-:|:-:|:-:|:-:|
| $R_1$ | $R_1\,;R_1$ | $R_1\,;R_2$ | $R_1\,;R_3$ | $R_1\,;N$ |
| $R_2$ | $R_2\,;R_1$ | $R_2\,;R_2$ | $R_2\,;R_3$ | $R_2\,;N$ |
| $R_3$ | $R_3\,;R_1$ | $R_3\,;R_2$ | $R_3\,;R_3$ | $R_3\,;N$ |
| $N$ | $N\,;R_1$ | $N\,;R_2$ | $N\,;R_3$ | $N\,;N$ |

2. $\dfrac{9}{16}$
3. $9$ issues avec deux rouges et $1$ issue avec deux noires : $\dfrac{10}{16} = \dfrac{5}{8}$.
4. C’est le contraire de « tirer deux boules rouges » : $1 - \dfrac{9}{16} = \dfrac{7}{16}$.
:::

#### Exercice Trois enfants
Un couple a trois enfants. À chaque naissance, la probabilité d’avoir une fille ou un garçon est la même.
1. Construire un arbre qui donne toutes les issues.
2. Calculer la probabilité d’avoir trois filles.
3. Calculer la probabilité d’avoir au moins un garçon.
4. Calculer la probabilité d’avoir exactement deux filles.

::: corrige
1. On obtient $8$ issues :

<figure class="fig"><svg viewBox="0 0 370 204" width="370" height="204" font-family="Inter"><line x1="14.0" y1="102.0" x2="94.0" y2="54.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="106.0" y="58.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">F</text><line x1="118.0" y1="54.0" x2="186.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="198.0" y="34.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">F</text><line x1="210.0" y1="30.0" x2="278.0" y2="18.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="290.0" y="22.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">F</text><text x="334.0" y="22.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">FFF</text><line x1="210.0" y1="30.0" x2="278.0" y2="42.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="290.0" y="46.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">G</text><text x="334.0" y="46.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">FFG</text><line x1="118.0" y1="54.0" x2="186.0" y2="78.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="198.0" y="82.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">G</text><line x1="210.0" y1="78.0" x2="278.0" y2="66.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="290.0" y="70.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">F</text><text x="334.0" y="70.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">FGF</text><line x1="210.0" y1="78.0" x2="278.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="290.0" y="94.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">G</text><text x="334.0" y="94.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">FGG</text><line x1="14.0" y1="102.0" x2="94.0" y2="150.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="106.0" y="154.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">G</text><line x1="118.0" y1="150.0" x2="186.0" y2="126.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="198.0" y="130.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">F</text><line x1="210.0" y1="126.0" x2="278.0" y2="114.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="290.0" y="118.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">F</text><text x="334.0" y="118.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">GFF</text><line x1="210.0" y1="126.0" x2="278.0" y2="138.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="290.0" y="142.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">G</text><text x="334.0" y="142.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">GFG</text><line x1="118.0" y1="150.0" x2="186.0" y2="174.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="198.0" y="178.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">G</text><line x1="210.0" y1="174.0" x2="278.0" y2="162.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="290.0" y="166.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">F</text><text x="334.0" y="166.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">GGF</text><line x1="210.0" y1="174.0" x2="278.0" y2="186.0" stroke="#0A0F1F" stroke-width="1.5"/><text x="290.0" y="190.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">G</text><text x="334.0" y="190.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">GGG</text></svg></figure>


2. $\dfrac{1}{8}$
3. C’est le contraire de « avoir trois filles » : $1 - \dfrac{1}{8} = \dfrac{7}{8}$.
4. Les issues favorables sont FFG, FGF et GFF : $\dfrac{3}{8}$.
:::

### Niveau 3 · Fréquences et simulations

#### Exercice Dix mille lancers {Échauffement}
Un ordinateur a simulé $10\,000$ lancers d’un dé.

| Face | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Effectif | $1\,642$ | $1\,689$ | $1\,671$ | $1\,655$ | $1\,684$ | $1\,659$ |

1. Calculer la fréquence d’apparition du $1$ et celle du $2$.
2. Comparer ces fréquences à la probabilité théorique, arrondie au millième.
3. Le dé simulé semble-t-il équilibré ?

::: corrige
1. $\dfrac{1\,642}{10\,000} = 0{,}1642$ et $\dfrac{1\,689}{10\,000} = 0{,}1689$
2. La probabilité théorique est $\dfrac{1}{6} \approx 0{,}167$. Les deux fréquences en sont très proches.
3. Oui : après un grand nombre de lancers, toutes les fréquences sont comprises entre $0{,}164$ et $0{,}169$, donc proches de $\dfrac{1}{6}$.
:::

#### Exercice La pièce suspecte
Lina et Tom lancent chacun une pièce.
- Lina la lance $10$ fois et obtient $7$ fois « pile ».
- Tom la lance $2\,000$ fois et obtient $1\,402$ fois « pile ».

1. Calculer les deux fréquences de « pile ».
2. Peut-on affirmer que la pièce de Lina est truquée ?
3. Que penser de la pièce de Tom ?

::: corrige
1. Lina : $\dfrac{7}{10} = 0{,}7$. Tom : $\dfrac{1\,402}{2\,000} = 0{,}701$.
2. Non : avec seulement $10$ lancers, la fréquence peut être éloignée de $0{,}5$ même si la pièce est équilibrée.
3. Après $2\,000$ lancers, la fréquence devrait être proche de $0{,}5$. Comme elle vaut $0{,}701$, la pièce est très probablement truquée.
:::

#### Exercice La simulation au tableur
Dans un tableur, on simule $500$ lancers de deux dés à six faces. Les résultats sont dans les colonnes A et B, et la somme est dans la colonne C.
1. Quelle formule écrire en A1 pour simuler un lancer de dé ?
2. Quelle formule écrire en C1 ?
3. La formule `=NB.SI(C1:C500;7)` affiche $88$. Calculer la fréquence de la somme $7$.
4. Calculer la probabilité d’obtenir la somme $7$. Comparer.

::: corrige
1. `=ALEA.ENTRE.BORNES(1;6)`
2. `=A1+B1`
3. $\dfrac{88}{500} = 0{,}176$
4. Il y a $36$ issues. Six donnent la somme $7$ : $(1\,;6)$, $(2\,;5)$, $(3\,;4)$, $(4\,;3)$, $(5\,;2)$ et $(6\,;1)$. La probabilité est $\dfrac{6}{36} = \dfrac{1}{6} \approx 0{,}167$. La fréquence en est proche.
:::

### Niveau 4 · Comme au brevet

#### Exercice Automatismes {Brevet}
Répondre sans calculatrice.
1. On lance un dé équilibré à six faces. Quelle est la probabilité d’obtenir un multiple de $3$ ?
2. $P(A) = 0{,}28$. Calculer $P(\overline{A})$.
3. Un sac contient $6$ jetons blancs et $4$ jetons noirs. Quelle est la probabilité de tirer un jeton noir ? Répondre en pourcentage.
4. On lance deux pièces équilibrées. Quelle est la probabilité d’obtenir deux fois « face » ?
5. Le nombre $\dfrac{7}{5}$ peut-il être une probabilité ?

::: corrige
1. $3$ et $6$ : $\dfrac{2}{6} = \dfrac{1}{3}$
2. $1 - 0{,}28 = 0{,}72$
3. $\dfrac{4}{10} = 40$ %
4. $\dfrac{1}{4}$
5. Non : $\dfrac{7}{5}$ est supérieur à $1$.
:::

#### Exercice Les deux roues {Brevet}
Une roue A est partagée en $3$ secteurs égaux numérotés $1$, $2$ et $3$. Une roue B est partagée en $4$ secteurs égaux numérotés $1$, $2$, $3$ et $4$. On fait tourner les deux roues et on multiplie les deux nombres obtenus.
1. Recopier et compléter le tableau des produits.

| $\times$ | $1$ | $2$ | $3$ | $4$ |
|:-:|:-:|:-:|:-:|:-:|
| $1$ | | | | |
| $2$ | | | | |
| $3$ | | | | |

2. Calculer la probabilité d’obtenir un produit pair.
3. On gagne si le produit est supérieur ou égal à $6$. A-t-on plus d’une chance sur deux de gagner ?

::: corrige
1. On obtient :

| $\times$ | $1$ | $2$ | $3$ | $4$ |
|:-:|:-:|:-:|:-:|:-:|
| $1$ | $1$ | $2$ | $3$ | $4$ |
| $2$ | $2$ | $4$ | $6$ | $8$ |
| $3$ | $3$ | $6$ | $9$ | $12$ |

2. Il y a $12$ issues, et $8$ produits sont pairs : $\dfrac{8}{12} = \dfrac{2}{3}$.
3. Les produits $6$, $8$, $6$, $9$ et $12$ sont gagnants : la probabilité est $\dfrac{5}{12}$. $\dfrac{5}{12} < \dfrac{6}{12}$ : on a moins d’une chance sur deux de gagner.
:::

#### Exercice La fête du collège {Brevet}
Un stand propose deux sacs. Le sac A contient $20$ jetons, dont $3$ gagnants. Le sac B contient $5$ jetons gagnants et $20$ jetons perdants.
1. Dans quel sac a-t-on le plus de chances de gagner ?
2. On ajoute des jetons gagnants dans le sac A. Combien faut-il en ajouter pour que la probabilité de gagner soit $\dfrac{1}{2}$ ?

::: corrige
1. Sac A : $\dfrac{3}{20} = 0{,}15$. Sac B : il y a $25$ jetons et $\dfrac{5}{25} = 0{,}2$. On a plus de chances de gagner avec le sac B.
2. Le sac A contient $17$ jetons perdants. Il faut donc $17$ jetons gagnants, c’est-à-dire en ajouter $17 - 3 = 14$. On vérifie : $\dfrac{17}{34} = \dfrac{1}{2}$.
:::

#### Exercice Vrai ou faux {Contrôle}
Dire si chaque affirmation est vraie ou fausse. Justifier.
1. Quand on lance deux dés équilibrés, la probabilité d’obtenir un double est $\dfrac{1}{6}$.
2. Après quatre « pile » de suite avec une pièce équilibrée, « face » est plus probable.
3. Si on lance $600$ fois un dé équilibré, on obtient exactement $100$ fois le $6$.
4. Quand on lance deux pièces équilibrées, la probabilité d’obtenir une fois « pile » et une fois « face » est $\dfrac{1}{3}$.

::: corrige
1. Vrai : il y a $6$ doubles sur $36$ issues, et $\dfrac{6}{36} = \dfrac{1}{6}$.
2. Faux : la pièce n’a pas de mémoire. La probabilité est toujours $\dfrac{1}{2}$.
3. Faux : on en obtient environ $100$, mais rarement exactement $100$.
4. Faux : les issues sont PP, PF, FP et FF. Deux conviennent : $\dfrac{2}{4} = \dfrac{1}{2}$.
:::

#### Exercice Défi : sans remise
Un tiroir contient $2$ chaussettes rouges et $3$ chaussettes bleues. On en prend une au hasard, puis une deuxième **sans remettre** la première.
1. Combien y a-t-il d’issues ? On pourra numéroter les chaussettes $R_1$, $R_2$, $B_1$, $B_2$, $B_3$ et faire un tableau.
2. Calculer la probabilité d’obtenir deux chaussettes de la même couleur.

::: corrige
1. Il y a $5$ choix pour la première, puis $4$ pour la deuxième : $5 \times 4 = 20$ issues. Dans le tableau, les cases de la diagonale sont impossibles.
2. Deux rouges : $2$ issues ($R_1\,;R_2$ et $R_2\,;R_1$). Deux bleues : $3 \times 2 = 6$ issues. La probabilité est $\dfrac{8}{20} = \dfrac{2}{5}$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Tirer une boule
On donne le contenu d’une urne. On tire une boule au hasard. Calculer la probabilité demandée.
1. $3$ rouges, $2$ bleues, $7$ vertes ; une boule bleue
2. $5$ rouges, $6$ bleues, $7$ vertes ; une boule rouge
3. $9$ rouges, $9$ bleues, $5$ vertes ; une boule rouge
4. $5$ rouges, $2$ bleues, $2$ vertes ; une boule bleue
5. $7$ rouges, $6$ bleues, $6$ vertes ; une boule bleue
6. $8$ rouges, $7$ bleues, $8$ vertes ; une boule qui n’est pas verte
7. $6$ rouges, $5$ bleues, $2$ vertes ; une boule bleue
8. $8$ rouges, $3$ bleues, $8$ vertes ; une boule rouge

::: corrige
1. $\dfrac{2}{12} = \dfrac{1}{6}$
2. $\dfrac{5}{18}$
3. $\dfrac{9}{23}$
4. $\dfrac{2}{9}$
5. $\dfrac{6}{19}$
6. $\dfrac{15}{23}$
7. $\dfrac{5}{13}$
8. $\dfrac{8}{19}$
:::

#### Exercice Évènement contraire
Calculer $P(\overline{A})$.
1. $P(A) = 0{,}62$
2. $P(A) = \dfrac{3}{8}$
3. $P(A) = 0{,}14$
4. $P(A) = \dfrac{1}{7}$
5. $P(A) = 0{,}85$
6. $P(A) = \dfrac{8}{11}$
7. $P(A) = 0{,}93$
8. $P(A) = 0{,}16$

::: corrige
1. $1 - 0{,}62 = 0{,}38$
2. $1 - \dfrac{3}{8} = \dfrac{5}{8}$
3. $1 - 0{,}14 = 0{,}86$
4. $1 - \dfrac{1}{7} = \dfrac{6}{7}$
5. $1 - 0{,}85 = 0{,}15$
6. $1 - \dfrac{8}{11} = \dfrac{3}{11}$
7. $1 - 0{,}93 = 0{,}07$
8. $1 - 0{,}16 = 0{,}84$
:::

#### Exercice Deux dés
On lance deux dés équilibrés à six faces. Calculer la probabilité de chaque évènement.
1. La somme est $6$
2. La somme est $5$
3. La somme est $3$
4. Aucun $6$
5. Les deux nombres sont pairs
6. La somme est $11$
7. La somme est $4$
8. Le produit est $12$

::: corrige
1. $\dfrac{5}{36}$
2. $\dfrac{4}{36} = \dfrac{1}{9}$
3. $\dfrac{2}{36} = \dfrac{1}{18}$
4. $\dfrac{25}{36}$
5. $\dfrac{9}{36} = \dfrac{1}{4}$
6. $\dfrac{2}{36} = \dfrac{1}{18}$
7. $\dfrac{3}{36} = \dfrac{1}{12}$
8. $\dfrac{4}{36} = \dfrac{1}{9}$
:::

