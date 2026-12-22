---
titre: Variations et extremums
niveau: 2de
matiere: maths
numero: 10
objectifs: Décrire les variations d’une fonction | Dresser et utiliser un tableau de variations | Déterminer un maximum ou un minimum | Résoudre un problème d’optimisation
---

## Le cours

### 1. Fonction croissante, fonction décroissante

::: def
$f$ est une fonction définie sur un intervalle $I$.
- $f$ est **croissante** sur $I$ si, pour tous réels $u$ et $v$ de $I$ tels que $u \leqslant v$, on a $f(u) \leqslant f(v)$.
- $f$ est **décroissante** sur $I$ si, pour tous réels $u$ et $v$ de $I$ tels que $u \leqslant v$, on a $f(u) \geqslant f(v)$.
- $f$ est **monotone** sur $I$ si elle est croissante sur $I$ ou décroissante sur $I$.

Avec des inégalités strictes, on dit « strictement croissante » ou « strictement décroissante ».
:::

::: astuce Retenir
Une fonction croissante **conserve** l’ordre. Une fonction décroissante **change** l’ordre.
:::

### 2. Tableau de variations

::: exemple
Voici la courbe d’une fonction $f$ définie sur $[-4 \,;\, 5]$ et son tableau de variations.

<figure class="fig"><svg viewBox="0 0 296 252" width="296" height="252" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="38.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="12.0" x2="62.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="86.0" y1="12.0" x2="86.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="110.0" y1="12.0" x2="110.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="12.0" x2="134.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="12.0" x2="182.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="12.0" x2="206.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="230.0" y1="12.0" x2="230.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="254.0" y1="12.0" x2="254.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="278.0" y1="12.0" x2="278.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="228.0" x2="278.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="204.0" x2="278.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="180.0" x2="278.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="156.0" x2="278.0" y2="156.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="278.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="108.0" x2="278.0" y2="108.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="84.0" x2="278.0" y2="84.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="60.0" x2="278.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="36.0" x2="278.0" y2="36.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="278.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="287.0" y2="132.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="134.0" y1="228.0" x2="134.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M282.0 128.0L288.0 132.0L282.0 136.0M130.0 8.0L134.0 2.0L138.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,108.0 39.2,108.0 40.4,107.8 41.6,107.6 42.8,107.2 44.0,106.8 45.2,106.2 46.4,105.6 47.6,104.9 48.8,104.1 50.0,103.2 51.2,102.2 52.4,101.1 53.6,100.0 54.8,98.8 56.0,97.5 57.2,96.1 58.4,94.7 59.6,93.2 60.8,91.6 62.0,90.0 63.2,88.3 64.4,86.6 65.6,84.9 66.8,83.1 68.0,81.3 69.2,79.5 70.4,77.6 71.6,75.8 72.8,73.9 74.0,72.0 75.2,70.1 76.4,68.2 77.6,66.4 78.8,64.5 80.0,62.7 81.2,60.9 82.4,59.1 83.6,57.4 84.8,55.7 86.0,54.0 87.2,52.4 88.4,50.8 89.6,49.3 90.8,47.9 92.0,46.5 93.2,45.2 94.4,44.0 95.6,42.9 96.8,41.8 98.0,40.8 99.2,39.9 100.4,39.1 101.6,38.4 102.8,37.8 104.0,37.2 105.2,36.8 106.4,36.4 107.6,36.2 108.8,36.0 110.0,36.0 110.0,36.0 111.2,36.1 112.4,36.5 113.6,37.0 114.8,37.8 116.0,38.9 117.2,40.1 118.4,41.6 119.6,43.3 120.8,45.2 122.0,47.3 123.2,49.6 124.4,52.0 125.6,54.7 126.8,57.6 128.0,60.6 129.2,63.8 130.4,67.1 131.6,70.6 132.8,74.3 134.0,78.0 135.2,81.9 136.4,85.8 137.6,89.9 138.8,94.0 140.0,98.3 141.2,102.5 142.4,106.9 143.6,111.2 144.8,115.6 146.0,120.0 147.2,124.4 148.4,128.8 149.6,133.1 150.8,137.5 152.0,141.7 153.2,146.0 154.4,150.1 155.6,154.2 156.8,158.1 158.0,162.0 159.2,165.7 160.4,169.4 161.6,172.9 162.8,176.2 164.0,179.4 165.2,182.4 166.4,185.3 167.6,188.0 168.8,190.4 170.0,192.7 171.2,194.8 172.4,196.7 173.6,198.4 174.8,199.9 176.0,201.1 177.2,202.2 178.4,203.0 179.6,203.5 180.8,203.9 182.0,204.0 182.0,204.0 183.2,203.9 184.4,203.7 185.6,203.3 186.8,202.7 188.0,202.0 189.2,201.1 190.4,200.0 191.6,198.8 192.8,197.5 194.0,196.0 195.2,194.3 196.4,192.5 197.6,190.6 198.8,188.6 200.0,186.4 201.2,184.1 202.4,181.8 203.6,179.3 204.8,176.7 206.0,174.0 207.2,171.2 208.4,168.4 209.6,165.5 210.8,162.5 212.0,159.5 213.2,156.5 214.4,153.4 215.6,150.3 216.8,147.1 218.0,144.0 219.2,140.9 220.4,137.7 221.6,134.6 222.8,131.5 224.0,128.5 225.2,125.5 226.4,122.5 227.6,119.6 228.8,116.8 230.0,114.0 231.2,111.3 232.4,108.7 233.6,106.2 234.8,103.9 236.0,101.6 237.2,99.4 238.4,97.4 239.6,95.5 240.8,93.7 242.0,92.0 243.2,90.5 244.4,89.2 245.6,88.0 246.8,86.9 248.0,86.0 249.2,85.3 250.4,84.7 251.6,84.3 252.8,84.1 254.0,84.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="62.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="162.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="206.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="230.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="254.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="278.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="232.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="160.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="112.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="88.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="64.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="40.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="146.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="38.0" cy="108.0" r="3.4" fill="#0A0F1F"/><circle cx="110.0" cy="36.0" r="3.4" fill="#0A0F1F"/><circle cx="182.0" cy="204.0" r="3.4" fill="#0A0F1F"/><circle cx="254.0" cy="84.0" r="3.4" fill="#0A0F1F"/></svg></figure>


<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−4</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">5</text><text x="92.0" y="87.7" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><text x="176.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">4</text><text x="260.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−3</text><text x="344.0" y="79.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">2</text><line x1="106.9" y1="77.9" x2="158.3" y2="61.6" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="161.1,60.7 154.2,59.9 155.9,65.4" fill="#2F5BFF"/><line x1="188.6" y1="65.3" x2="242.1" y2="104.8" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="244.6,106.6 241.1,100.5 237.7,105.1" fill="#2F5BFF"/><line x1="277.0" y1="109.1" x2="327.5" y2="82.6" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="330.2,81.2 323.2,81.7 325.8,86.7" fill="#2F5BFF"/></svg></figure>


- $f$ est croissante sur $[-4 \,;\, -1]$ et sur $[2 \,;\, 5]$. Elle est décroissante sur $[-1 \,;\, 2]$.
- Au bout des flèches, on écrit les images : $f(-4) = 1$, $f(-1) = 4$, $f(2) = -3$ et $f(5) = 2$.
:::

::: methode Comparer avec un tableau de variations
Avec la fonction ci-dessus, comparons $f(0)$ et $f(1)$. $0$ et $1$ sont dans $[-1 \,;\, 2]$, où $f$ est strictement décroissante. $0 < 1$, donc $f(0) > f(1)$.
:::

### 3. Maximum et minimum

::: def
$f$ est une fonction définie sur un intervalle $I$, et $a$ est un réel de $I$.
- $f(a)$ est le **maximum** de $f$ sur $I$ si, pour tout réel $x$ de $I$, $f(x) \leqslant f(a)$.
- $f(a)$ est le **minimum** de $f$ sur $I$ si, pour tout réel $x$ de $I$, $f(x) \geqslant f(a)$.

Un **extremum** est un maximum ou un minimum.
:::

::: exemple
Pour la fonction du tableau : le maximum sur $[-4 \,;\, 5]$ est $4$, atteint pour $x = -1$. Le minimum est $-3$, atteint pour $x = 2$. Donc, pour tout $x$ de $[-4 \,;\, 5]$, $-3 \leqslant f(x) \leqslant 4$.
:::

::: attention
Le maximum est une **image** (il se lit sur l’axe des ordonnées). La valeur de $x$ où il est atteint se lit sur l’axe des abscisses. Il ne faut pas confondre les deux.
:::

### 4. Démontrer et chercher un extremum

::: methode Démontrer un extremum par le calcul
Démontrons que le minimum de $f(x) = x^2 - 6x + 11$ sur $\mathbb{R}$ est $2$, atteint en $3$.

$f(3) = 9 - 18 + 11 = 2$

$f(x) - 2 = x^2 - 6x + 9 = (x - 3)^2$

Un carré est positif ou nul, donc $f(x) - 2 \geqslant 0$, c’est-à-dire $f(x) \geqslant 2$ pour tout réel $x$.
:::

::: methode Résoudre un problème d’optimisation
1. On choisit la variable $x$ et on précise les valeurs qu’elle peut prendre.
2. On exprime la quantité cherchée en fonction de $x$ : on obtient une fonction $f$.
3. On cherche le maximum ou le minimum de $f$ : avec la courbe à la calculatrice, un tableau de valeurs, un programme, ou par le calcul.
4. On répond à la question posée, avec l’unité.
:::

## Exercices

### Niveau 1 · Lire les variations

#### Exercice {Échauffement}
Voici la courbe d’une fonction $f$ définie sur $[-3 \,;\, 6]$.

<figure class="fig"><svg viewBox="0 0 296 228" width="296" height="228" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="38.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="12.0" x2="62.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="86.0" y1="12.0" x2="86.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="110.0" y1="12.0" x2="110.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="12.0" x2="134.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="12.0" x2="182.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="12.0" x2="206.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="230.0" y1="12.0" x2="230.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="254.0" y1="12.0" x2="254.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="278.0" y1="12.0" x2="278.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="204.0" x2="278.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="180.0" x2="278.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="156.0" x2="278.0" y2="156.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="278.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="108.0" x2="278.0" y2="108.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="84.0" x2="278.0" y2="84.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="60.0" x2="278.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="36.0" x2="278.0" y2="36.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="278.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="287.0" y2="132.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="110.0" y1="204.0" x2="110.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M282.0 128.0L288.0 132.0L282.0 136.0M106.0 8.0L110.0 2.0L114.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,36.0 39.2,36.1 40.4,36.4 41.6,36.9 42.8,37.6 44.0,38.5 45.2,39.5 46.4,40.8 47.6,42.2 48.8,43.8 50.0,45.6 51.2,47.6 52.4,49.8 53.6,52.0 54.8,54.5 56.0,57.1 57.2,59.8 58.4,62.7 59.6,65.7 60.8,68.8 62.0,72.0 63.2,75.3 64.4,78.7 65.6,82.2 66.8,85.8 68.0,89.4 69.2,93.0 70.4,96.7 71.6,100.5 72.8,104.2 74.0,108.0 75.2,111.8 76.4,115.5 77.6,119.3 78.8,123.0 80.0,126.6 81.2,130.2 82.4,133.8 83.6,137.3 84.8,140.7 86.0,144.0 87.2,147.2 88.4,150.3 89.6,153.3 90.8,156.2 92.0,158.9 93.2,161.5 94.4,164.0 95.6,166.2 96.8,168.4 98.0,170.4 99.2,172.2 100.4,173.8 101.6,175.2 102.8,176.5 104.0,177.5 105.2,178.4 106.4,179.1 107.6,179.6 108.8,179.9 110.0,180.0 110.0,180.0 111.6,179.9 113.2,179.7 114.8,179.3 116.4,178.7 118.0,178.0 119.6,177.1 121.2,176.0 122.8,174.8 124.4,173.5 126.0,172.0 127.6,170.3 129.2,168.5 130.8,166.6 132.4,164.6 134.0,162.4 135.6,160.1 137.2,157.8 138.8,155.3 140.4,152.7 142.0,150.0 143.6,147.2 145.2,144.4 146.8,141.5 148.4,138.5 150.0,135.5 151.6,132.5 153.2,129.4 154.8,126.3 156.4,123.1 158.0,120.0 159.6,116.9 161.2,113.7 162.8,110.6 164.4,107.5 166.0,104.5 167.6,101.5 169.2,98.5 170.8,95.6 172.4,92.8 174.0,90.0 175.6,87.3 177.2,84.7 178.8,82.2 180.4,79.9 182.0,77.6 183.6,75.4 185.2,73.4 186.8,71.5 188.4,69.7 190.0,68.0 191.6,66.5 193.2,65.2 194.8,64.0 196.4,62.9 198.0,62.0 199.6,61.3 201.2,60.7 202.8,60.3 204.4,60.1 206.0,60.0 206.0,60.0 206.8,60.0 207.6,60.1 208.4,60.3 209.2,60.5 210.0,60.8 210.8,61.2 211.6,61.6 212.4,62.1 213.2,62.6 214.0,63.2 214.8,63.9 215.6,64.6 216.4,65.3 217.2,66.2 218.0,67.0 218.8,67.9 219.6,68.9 220.4,69.9 221.2,70.9 222.0,72.0 222.8,73.1 223.6,74.2 224.4,75.4 225.2,76.6 226.0,77.8 226.8,79.0 227.6,80.2 228.4,81.5 229.2,82.7 230.0,84.0 230.8,85.3 231.6,86.5 232.4,87.8 233.2,89.0 234.0,90.2 234.8,91.4 235.6,92.6 236.4,93.8 237.2,94.9 238.0,96.0 238.8,97.1 239.6,98.1 240.4,99.1 241.2,100.1 242.0,101.0 242.8,101.8 243.6,102.7 244.4,103.4 245.2,104.1 246.0,104.8 246.8,105.4 247.6,105.9 248.4,106.4 249.2,106.8 250.0,107.2 250.8,107.5 251.6,107.7 252.4,107.9 253.2,108.0 254.0,108.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="62.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="91.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="158.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="206.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="230.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="254.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="278.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="188.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="116.0" y="160.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="112.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="88.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="64.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="40.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="146.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="38.0" cy="36.0" r="3.4" fill="#0A0F1F"/><circle cx="110.0" cy="180.0" r="3.4" fill="#0A0F1F"/><circle cx="206.0" cy="60.0" r="3.4" fill="#0A0F1F"/><circle cx="254.0" cy="108.0" r="3.4" fill="#0A0F1F"/></svg></figure>


1. Dresser le tableau de variations de $f$.
2. Donner le maximum et le minimum de $f$ sur $[-3 \,;\, 6]$, et les valeurs de $x$ où ils sont atteints.
3. Quel est le maximum de $f$ sur $[0 \,;\, 6]$ ?

::: corrige
1. Le tableau :

<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−3</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">4</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">6</text><text x="92.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">4</text><text x="176.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−2</text><text x="260.0" y="71.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">3</text><text x="344.0" y="92.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><line x1="104.6" y1="65.3" x2="158.1" y2="104.8" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="160.6,106.6 157.1,100.5 153.7,105.1" fill="#2F5BFF"/><line x1="192.4" y1="108.0" x2="244.1" y2="76.3" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="246.7,74.7 239.8,75.6 242.7,80.5" fill="#2F5BFF"/><line x1="275.2" y1="70.2" x2="325.9" y2="82.6" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="328.8,83.3 323.3,79.0 322.0,84.6" fill="#2F5BFF"/></svg></figure>


2. Le maximum est $4$, atteint pour $x = -3$. Le minimum est $-2$, atteint pour $x = 0$.
3. Sur $[0 \,;\, 6]$, le maximum est $3$, atteint pour $x = 4$.
:::

#### Exercice Lire un tableau
Voici le tableau de variations d’une fonction $g$.

<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">g</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−6</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−2</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">1</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">8</text><text x="92.0" y="92.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1</text><text x="176.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−5</text><text x="260.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">3</text><text x="344.0" y="84.6" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><line x1="110.0" y1="93.6" x2="155.2" y2="110.3" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="158.0,111.4 153.0,106.5 151.0,111.8" fill="#2F5BFF"/><line x1="191.4" y1="106.6" x2="245.0" y2="67.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="247.4,65.3 240.6,66.8 244.0,71.4" fill="#2F5BFF"/><line x1="275.0" y1="60.2" x2="326.1" y2="74.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="329.0,75.3 323.6,70.9 322.1,76.4" fill="#2F5BFF"/></svg></figure>


1. Quel est l’ensemble de définition de $g$ ?
2. Donner $g(-6)$, $g(1)$ et $g(8)$.
3. Sur quel intervalle $g$ est-elle croissante ?
4. Recopier et compléter : « Pour tout $x$ de $[-6 \,;\, 8]$, $\ldots \leqslant g(x) \leqslant \ldots$ »

::: corrige
1. $[-6 \,;\, 8]$
2. $g(-6) = -1$ ; $g(1) = 3$ ; $g(8) = 0$.
3. $g$ est croissante sur $[-2 \,;\, 1]$.
4. $-5 \leqslant g(x) \leqslant 3$
:::

#### Exercice Tracer une courbe possible
Tracer une courbe qui peut représenter la fonction $h$ dont voici le tableau de variations.

<figure class="fig"><svg viewBox="0 0 286 132" width="286" height="132" font-family="Inter"><rect x="4" y="4" width="278" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="282.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">h</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−3</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">1</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">4</text><text x="92.0" y="85.8" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">2</text><text x="176.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1</text><text x="260.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">4</text><line x1="106.3" y1="87.1" x2="155.7" y2="109.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="158.4,110.2 153.8,105.0 151.4,110.2" fill="#2F5BFF"/><line x1="191.4" y1="106.6" x2="245.0" y2="67.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="247.4,65.3 240.6,66.8 244.0,71.4" fill="#2F5BFF"/></svg></figure>


::: corrige
La courbe passe par $(-3 \,;\, 2)$, $(1 \,;\, -1)$ et $(4 \,;\, 4)$. Elle descend de $-3$ à $1$, puis elle monte de $1$ à $4$. Il y a plusieurs réponses possibles. En voici une :

<figure class="fig"><svg viewBox="0 0 248 204" width="248" height="204" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="38.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="12.0" x2="62.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="86.0" y1="12.0" x2="86.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="110.0" y1="12.0" x2="110.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="12.0" x2="134.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="12.0" x2="182.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="12.0" x2="206.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="230.0" y1="12.0" x2="230.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="180.0" x2="230.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="156.0" x2="230.0" y2="156.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="230.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="108.0" x2="230.0" y2="108.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="84.0" x2="230.0" y2="84.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="60.0" x2="230.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="36.0" x2="230.0" y2="36.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="230.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="239.0" y2="132.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="110.0" y1="180.0" x2="110.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M234.0 128.0L240.0 132.0L234.0 136.0M106.0 8.0L110.0 2.0L114.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,84.0 39.6,84.0 41.2,84.2 42.8,84.4 44.4,84.8 46.0,85.2 47.6,85.8 49.2,86.4 50.8,87.1 52.4,87.9 54.0,88.8 55.6,89.8 57.2,90.9 58.8,92.0 60.4,93.2 62.0,94.5 63.6,95.9 65.2,97.3 66.8,98.8 68.4,100.4 70.0,102.0 71.6,103.7 73.2,105.4 74.8,107.1 76.4,108.9 78.0,110.7 79.6,112.5 81.2,114.4 82.8,116.2 84.4,118.1 86.0,120.0 87.6,121.9 89.2,123.8 90.8,125.6 92.4,127.5 94.0,129.3 95.6,131.1 97.2,132.9 98.8,134.6 100.4,136.3 102.0,138.0 103.6,139.6 105.2,141.2 106.8,142.7 108.4,144.1 110.0,145.5 111.6,146.8 113.2,148.0 114.8,149.1 116.4,150.2 118.0,151.2 119.6,152.1 121.2,152.9 122.8,153.6 124.4,154.2 126.0,154.8 127.6,155.2 129.2,155.6 130.8,155.8 132.4,156.0 134.0,156.0 134.0,156.0 135.2,155.9 136.4,155.7 137.6,155.3 138.8,154.7 140.0,154.0 141.2,153.1 142.4,152.0 143.6,150.8 144.8,149.5 146.0,148.0 147.2,146.3 148.4,144.5 149.6,142.6 150.8,140.6 152.0,138.4 153.2,136.1 154.4,133.8 155.6,131.3 156.8,128.7 158.0,126.0 159.2,123.2 160.4,120.4 161.6,117.5 162.8,114.5 164.0,111.5 165.2,108.5 166.4,105.4 167.6,102.3 168.8,99.1 170.0,96.0 171.2,92.9 172.4,89.7 173.6,86.6 174.8,83.5 176.0,80.5 177.2,77.5 178.4,74.5 179.6,71.6 180.8,68.8 182.0,66.0 183.2,63.3 184.4,60.7 185.6,58.2 186.8,55.9 188.0,53.6 189.2,51.4 190.4,49.4 191.6,47.5 192.8,45.7 194.0,44.0 195.2,42.5 196.4,41.2 197.6,40.0 198.8,38.9 200.0,38.0 201.2,37.3 202.4,36.7 203.6,36.3 204.8,36.1 206.0,36.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="62.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="158.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="206.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="230.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="160.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="112.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="88.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="64.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="40.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="116.0" y="146.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="700">O</text><circle cx="38.0" cy="84.0" r="3.4" fill="#0A0F1F"/><circle cx="134.0" cy="156.0" r="3.4" fill="#0A0F1F"/><circle cx="206.0" cy="36.0" r="3.4" fill="#0A0F1F"/></svg></figure>

:::

#### Exercice Des phrases au tableau
On connaît les informations suivantes sur une fonction $f$ définie sur $[-5 \,;\, 7]$.
- $f$ est croissante sur $[-5 \,;\, -1]$, décroissante sur $[-1 \,;\, 4]$ et croissante sur $[4 \,;\, 7]$.
- $f(-5) = -2$ et $f(7) = 3$.
- Le maximum de $f$ sur $[-5 \,;\, 7]$ est $6$ et son minimum est $-4$.

1. Pour quelle valeur de $x$ le maximum est-il atteint ? et le minimum ?
2. Dresser le tableau de variations de $f$.
3. Quel est le maximum de $f$ sur $[4 \,;\, 7]$ ?

::: corrige
1. Le maximum est l’une des valeurs $f(-1)$ et $f(7)$, qui sont au bout des flèches qui montent. $f(7) = 3$, donc il est atteint pour $x = -1$ : $f(-1) = 6$. Le minimum est l’une des valeurs $f(-5)$ et $f(4)$. $f(-5) = -2$, donc il est atteint pour $x = 4$ : $f(4) = -4$.
2. Le tableau :

<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−5</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">4</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">7</text><text x="92.0" y="110.6" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−2</text><text x="176.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">6</text><text x="260.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−4</text><text x="344.0" y="79.6" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">3</text><line x1="108.5" y1="95.8" x2="160.0" y2="65.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="162.6,63.9 155.6,64.7 158.5,69.6" fill="#2F5BFF"/><line x1="188.6" y1="65.3" x2="242.1" y2="104.8" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="244.6,106.6 241.1,100.5 237.7,105.1" fill="#2F5BFF"/><line x1="277.1" y1="109.2" x2="327.5" y2="83.1" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="330.1,81.8 323.2,82.2 325.8,87.2" fill="#2F5BFF"/></svg></figure>


3. Sur $[4 \,;\, 7]$, $f$ est croissante : le maximum est $f(7) = 3$.
:::

#### Exercice Une journée de mars
La courbe donne la température, en °C, relevée dans un jardin pendant $24$ heures. $t$ est l’heure de la journée.

<figure class="fig"><svg viewBox="0 0 328 218" width="328" height="218" font-family="Inter"><line x1="38.0" y1="26.0" x2="38.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="72.0" y1="26.0" x2="72.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="106.0" y1="26.0" x2="106.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="140.0" y1="26.0" x2="140.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="174.0" y1="26.0" x2="174.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="208.0" y1="26.0" x2="208.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="242.0" y1="26.0" x2="242.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="276.0" y1="26.0" x2="276.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="310.0" y1="26.0" x2="310.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="194.0" x2="310.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="170.0" x2="310.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="146.0" x2="310.0" y2="146.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="122.0" x2="310.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="98.0" x2="310.0" y2="98.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="74.0" x2="310.0" y2="74.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="50.0" x2="310.0" y2="50.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="26.0" x2="310.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="194.0" x2="319.0" y2="194.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="194.0" x2="38.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M314.0 190.0L320.0 194.0L314.0 198.0M34.0 22.0L38.0 16.0L42.0 22.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,134.0 39.1,134.0 40.3,134.1 41.4,134.2 42.5,134.4 43.7,134.6 44.8,134.9 45.9,135.2 47.1,135.6 48.2,136.0 49.3,136.4 50.5,136.9 51.6,137.4 52.7,138.0 53.9,138.6 55.0,139.3 56.1,140.0 57.3,140.7 58.4,141.4 59.5,142.2 60.7,143.0 61.8,143.8 62.9,144.7 64.1,145.5 65.2,146.4 66.3,147.3 67.5,148.3 68.6,149.2 69.7,150.1 70.9,151.1 72.0,152.0 73.1,152.9 74.3,153.9 75.4,154.8 76.5,155.7 77.7,156.7 78.8,157.6 79.9,158.5 81.1,159.3 82.2,160.2 83.3,161.0 84.5,161.8 85.6,162.6 86.7,163.3 87.9,164.0 89.0,164.7 90.1,165.4 91.3,166.0 92.4,166.6 93.5,167.1 94.7,167.6 95.8,168.0 96.9,168.4 98.1,168.8 99.2,169.1 100.3,169.4 101.5,169.6 102.6,169.8 103.7,169.9 104.9,170.0 106.0,170.0 106.0,170.0 107.7,169.9 109.4,169.7 111.1,169.3 112.8,168.7 114.5,168.0 116.2,167.1 117.9,166.0 119.6,164.8 121.3,163.5 123.0,162.0 124.7,160.3 126.4,158.5 128.1,156.6 129.8,154.6 131.5,152.4 133.2,150.1 134.9,147.8 136.6,145.3 138.3,142.7 140.0,140.0 141.7,137.2 143.4,134.4 145.1,131.5 146.8,128.5 148.5,125.5 150.2,122.5 151.9,119.4 153.6,116.3 155.3,113.1 157.0,110.0 158.7,106.9 160.4,103.7 162.1,100.6 163.8,97.5 165.5,94.5 167.2,91.5 168.9,88.5 170.6,85.6 172.3,82.8 174.0,80.0 175.7,77.3 177.4,74.7 179.1,72.2 180.8,69.9 182.5,67.6 184.2,65.4 185.9,63.4 187.6,61.5 189.3,59.7 191.0,58.0 192.7,56.5 194.4,55.2 196.1,54.0 197.8,52.9 199.5,52.0 201.2,51.3 202.9,50.7 204.6,50.3 206.3,50.1 208.0,50.0 208.0,50.0 209.7,50.0 211.4,50.2 213.1,50.4 214.8,50.8 216.5,51.2 218.2,51.8 219.9,52.4 221.6,53.1 223.3,53.9 225.0,54.8 226.7,55.8 228.4,56.9 230.1,58.0 231.8,59.2 233.5,60.5 235.2,61.9 236.9,63.3 238.6,64.8 240.3,66.4 242.0,68.0 243.7,69.7 245.4,71.4 247.1,73.1 248.8,74.9 250.5,76.7 252.2,78.5 253.9,80.4 255.6,82.2 257.3,84.1 259.0,86.0 260.7,87.9 262.4,89.8 264.1,91.6 265.8,93.5 267.5,95.3 269.2,97.1 270.9,98.9 272.6,100.6 274.3,102.3 276.0,104.0 277.7,105.6 279.4,107.2 281.1,108.7 282.8,110.1 284.5,111.5 286.2,112.8 287.9,114.0 289.6,115.1 291.3,116.2 293.0,117.2 294.7,118.1 296.4,118.9 298.1,119.6 299.8,120.2 301.5,120.8 303.2,121.2 304.9,121.6 306.6,121.8 308.3,122.0 310.0,122.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="72.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="106.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">9</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="174.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">12</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="208.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">15</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="242.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">18</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="276.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">21</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="310.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">24</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="174.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="150.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="102.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="78.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="54.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">12</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">14</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="326.0" y="187.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="600">t (h)</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="12.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">T (°C)</text><circle cx="38.0" cy="134.0" r="3.4" fill="#0A0F1F"/><circle cx="106.0" cy="170.0" r="3.4" fill="#0A0F1F"/><circle cx="208.0" cy="50.0" r="3.4" fill="#0A0F1F"/><circle cx="310.0" cy="122.0" r="3.4" fill="#0A0F1F"/></svg></figure>


1. Quelle est la température la plus basse de la journée ? À quelle heure est-elle atteinte ?
2. Quelle est la température la plus haute ? À quelle heure est-elle atteinte ?
3. Entre quelles heures la température augmente-t-elle ?
4. Dresser le tableau de variations de la fonction $T$ sur $[0 \,;\, 24]$.

::: corrige
1. $2$ °C, à $6$ h.
2. $12$ °C, à $15$ h.
3. Entre $6$ h et $15$ h.
4. Le tableau :

<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">t</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">T</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">6</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">15</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">24</text><text x="92.0" y="104.4" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">5</text><text x="176.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">2</text><text x="260.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">12</text><text x="344.0" y="98.2" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">6</text><line x1="107.2" y1="102.8" x2="157.8" y2="114.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="160.8,114.6 155.1,110.5 153.9,116.0" fill="#2F5BFF"/><line x1="188.6" y1="108.7" x2="242.1" y2="69.2" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="244.6,67.4 237.7,68.9 241.1,73.5" fill="#2F5BFF"/><line x1="277.6" y1="63.8" x2="327.0" y2="85.7" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="329.7,86.9 325.0,81.7 322.7,86.9" fill="#2F5BFF"/></svg></figure>


:::

### Niveau 2 · Utiliser les variations

#### Exercice Comparer {Échauffement}
On utilise la fonction $g$ de l’exercice « Lire un tableau ». $g$ est strictement monotone sur chacun des trois intervalles du tableau. Quand c’est possible, comparer les deux nombres. Sinon, expliquer pourquoi le tableau ne permet pas de conclure.
1. $g(-5)$ et $g(-3)$
2. $g(-1)$ et $g(0)$
3. $g(3)$ et $g(5)$
4. $g(0)$ et $g(2)$

::: corrige
1. $g$ est strictement décroissante sur $[-6 \,;\, -2]$ et $-5 < -3$, donc $g(-5) > g(-3)$.
2. $g$ est strictement croissante sur $[-2 \,;\, 1]$ et $-1 < 0$, donc $g(-1) < g(0)$.
3. $g$ est strictement décroissante sur $[1 \,;\, 8]$ et $3 < 5$, donc $g(3) > g(5)$.
4. $0$ et $2$ ne sont pas dans un même intervalle où $g$ est monotone. $g(0)$ est compris entre $-5$ et $3$, $g(2)$ entre $0$ et $3$ : on ne peut pas conclure.
:::

#### Exercice Vrai ou faux ?
$f$ est définie sur $[-5 \,;\, 5]$ et a pour tableau de variations :

<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−5</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">3</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">5</text><text x="92.0" y="107.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−2</text><text x="176.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">6</text><text x="260.0" y="92.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><text x="344.0" y="84.6" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">2</text><line x1="108.8" y1="93.2" x2="159.7" y2="65.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="162.4,63.6 155.4,64.2 158.1,69.1" fill="#2F5BFF"/><line x1="190.6" y1="61.4" x2="242.6" y2="80.6" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="245.4,81.6 240.4,76.7 238.4,82.1" fill="#2F5BFF"/><line x1="275.5" y1="85.6" x2="325.5" y2="81.2" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="328.5,80.9 321.8,78.7 322.3,84.3" fill="#2F5BFF"/></svg></figure>


Dire si chaque affirmation est vraie, fausse, ou si on ne peut pas savoir.
1. $f(2) \geqslant 1$
2. Le minimum de $f$ est $1$.
3. $f(-1) = 5$
4. L’équation $f(x) = 0$ a une solution dans $[-5 \,;\, 0]$ (la courbe de $f$ se trace sans lever le crayon).
5. $f(4)$ est un nombre positif.

::: corrige
1. Vrai : sur $[0 \,;\, 3]$, $f$ décroît de $6$ à $1$, donc $f(2) \geqslant 1$.
2. Faux : le minimum est $-2$, atteint pour $x = -5$.
3. On ne peut pas savoir : on sait seulement que $-2 \leqslant f(-1) \leqslant 6$.
4. Vrai : sur $[-5 \,;\, 0]$, $f$ passe de $-2$ à $6$ sans saut, donc la courbe coupe l’axe des abscisses.
5. Vrai : sur $[3 \,;\, 5]$, $f$ croît de $1$ à $2$, donc $1 \leqslant f(4) \leqslant 2$.
:::

#### Exercice Nombre de solutions
$f$ est la fonction de l’exercice précédent. Elle est strictement monotone sur chaque intervalle du tableau, et sa courbe se trace sans lever le crayon. Combien l’équation $f(x) = k$ a-t-elle de solutions dans chaque cas ?
1. $k = 4$
2. $k = 1{,}5$
3. $k = -1$
4. $k = 7$

::: corrige
1. Une solution dans $[-5 \,;\, 0]$ et une dans $[0 \,;\, 3]$ : $2$ solutions.
2. Une solution dans chacun des trois intervalles : $3$ solutions.
3. Une solution dans $[-5 \,;\, 0]$ : $1$ solution.
4. Le maximum de $f$ est $6$ : aucune solution.
:::

#### Exercice Encadrer des images
Voici le tableau de variations d’une fonction $f$, strictement monotone sur chaque intervalle.

<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−2</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">1</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">4</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">6</text><text x="92.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">3</text><text x="176.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−4</text><text x="260.0" y="87.7" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="344.0" y="96.3" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1</text><line x1="104.6" y1="65.3" x2="158.1" y2="104.8" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="160.6,106.6 157.1,100.5 153.7,105.1" fill="#2F5BFF"/><line x1="193.7" y1="110.6" x2="242.9" y2="89.9" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="245.6,88.7 238.6,88.6 240.8,93.8" fill="#2F5BFF"/><line x1="275.5" y1="84.3" x2="321.9" y2="89.1" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="324.9,89.4 318.8,85.9 318.3,91.5" fill="#2F5BFF"/></svg></figure>


1. Donner le meilleur encadrement possible de $f(x)$ quand $x \in [-2 \,;\, 1]$, puis quand $x \in [1 \,;\, 6]$.
2. Que peut-on dire du signe de $f(x)$ sur $[1 \,;\, 6]$ ?
3. Comparer $f(2)$ et $f(3)$. Justifier.
4. Comparer $f(-1)$ et $f(0)$. Justifier.

::: corrige
1. Pour $x \in [-2 \,;\, 1]$ : $-4 \leqslant f(x) \leqslant 3$. Pour $x \in [1 \,;\, 6]$ : $-4 \leqslant f(x) \leqslant 0$.
2. Sur $[1 \,;\, 6]$, le maximum de $f$ est $0$, donc $f(x)$ est négatif ou nul. Il est nul seulement pour $x = 4$.
3. $f$ est strictement croissante sur $[1 \,;\, 4]$ et $2 < 3$, donc $f(2) < f(3)$.
4. $f$ est strictement décroissante sur $[-2 \,;\, 1]$ et $-1 < 0$, donc $f(-1) > f(0)$.
:::

### Niveau 3 · Par le calcul

#### Exercice Démontrer un extremum {Échauffement}
1. $f(x) = x^2 + 4x + 7$. Vérifier que $f(x) = (x + 2)^2 + 3$. En déduire le minimum de $f$ sur $\mathbb{R}$.
2. $g(x) = -x^2 + 10x - 18$. Vérifier que $g(x) = 7 - (x - 5)^2$. En déduire le maximum de $g$ sur $\mathbb{R}$.

::: corrige
1. $(x + 2)^2 + 3 = x^2 + 4x + 4 + 3 = x^2 + 4x + 7$. Comme $(x + 2)^2 \geqslant 0$, $f(x) \geqslant 3$. De plus, $f(-2) = 3$. Le minimum est $3$, atteint pour $x = -2$.
2. $7 - (x^2 - 10x + 25) = -x^2 + 10x - 18$. Comme $(x - 5)^2 \geqslant 0$, $g(x) \leqslant 7$. De plus, $g(5) = 7$. Le maximum est $7$, atteint pour $x = 5$.
:::

#### Exercice Sans développer
Chaque fonction est définie sur $\mathbb{R}$. Dire si elle a un maximum ou un minimum. Donner sa valeur et le réel où il est atteint.
1. $f(x) = 5 - (x + 1)^2$
2. $g(x) = 3(x - 4)^2 - 2$
3. $h(x) = x^2 + 9$
4. $k(x) = -2x^2 - 7$

::: corrige
On utilise le fait qu’un carré est toujours positif ou nul.
1. $(x + 1)^2 \geqslant 0$, donc $f(x) \leqslant 5$, et $f(-1) = 5$ : le maximum est $5$, atteint pour $x = -1$.
2. $3(x - 4)^2 \geqslant 0$, donc $g(x) \geqslant -2$, et $g(4) = -2$ : le minimum est $-2$, atteint pour $x = 4$.
3. $x^2 \geqslant 0$, donc $h(x) \geqslant 9$, et $h(0) = 9$ : le minimum est $9$, atteint pour $x = 0$.
4. $-2x^2 \leqslant 0$, donc $k(x) \leqslant -7$, et $k(0) = -7$ : le maximum est $-7$, atteint pour $x = 0$.
:::

#### Exercice Étudier des variations {Approfondissement}
$f$ est la fonction définie sur $\mathbb{R}$ par $f(x) = (x - 1)^2$. Soit $u$ et $v$ deux réels tels que $1 \leqslant u < v$.
1. Factoriser $f(v) - f(u)$.
2. Quel est le signe de cette différence ? En déduire le sens de variation de $f$ sur $[1 \,;\, +\infty[$.

::: corrige
1. $(v - 1)^2 - (u - 1)^2 = (v - 1 - u + 1)(v - 1 + u - 1) = (v - u)(u + v - 2)$
2. $v - u > 0$. $u \geqslant 1$ et $v > 1$, donc $u + v > 2$ et $u + v - 2 > 0$. Le produit est positif : $f(u) < f(v)$. $f$ est strictement croissante sur $[1 \,;\, +\infty[$.
:::

### Niveau 4 · Problèmes d’optimisation

#### Exercice L’enclos
Avec $40$ m de grillage, on veut fermer un enclos rectangulaire le long d’un mur. Le mur forme un des côtés : on ne met pas de grillage de ce côté. On note $x$ la longueur, en mètres, des deux côtés perpendiculaires au mur.

<figure class="fig"><svg viewBox="0 0 250 140" width="250" height="140" font-family="Inter"><rect x="10" y="8" width="230" height="14" fill="#D9DDE8" stroke="#0A0F1F" stroke-width="1.5"/><text x="125.0" y="19.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="600">mur</text><rect x="45.0" y="22.0" width="160.0" height="80.0" fill="#E3F9F1" stroke="#0A0F1F" stroke-width="1.7"/><text x="33.0" y="66.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700" font-style="italic">x</text><text x="217.0" y="66.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700" font-style="italic">x</text><text x="125.0" y="66.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">enclos</text></svg></figure>


1. Quelles valeurs $x$ peut-il prendre ?
2. Démontrer que l’aire de l’enclos, en m², est $A(x) = 40x - 2x^2$.
3. Avec la calculatrice, faire un tableau de valeurs de $A$ pour $x$ entier, de $0$ à $20$. Quel semble être le maximum ?
4. Vérifier que $A(x) = 200 - 2(x - 10)^2$, puis conclure.

::: corrige
1. On utilise deux côtés de longueur $x$ : $2x \leqslant 40$. Donc $x \in [0 \,;\, 20]$ (l’enclos est aplati pour $x = 0$ et $x = 20$).
2. Le troisième côté mesure $40 - 2x$. $A(x) = x(40 - 2x) = 40x - 2x^2$.
3. $A(9) = 198$ ; $A(10) = 200$ ; $A(11) = 198$. Le maximum semble être $200$, pour $x = 10$.
4. $200 - 2(x^2 - 20x + 100) = 200 - 2x^2 + 40x - 200 = 40x - 2x^2$. Comme $2(x - 10)^2 \geqslant 0$, $A(x) \leqslant 200$, et $A(10) = 200$. L’aire maximale est $200$ m², avec un enclos de $10$ m sur $20$ m.
:::

#### Exercice Un carré dans un carré
$ABCD$ est un carré de côté $10$ cm. On place les points $M$, $N$, $P$ et $Q$ sur ses côtés de sorte que $AM = BN = CP = DQ = x$. On admet que $MNPQ$ est un carré.

<figure class="fig"><svg viewBox="0 0 236 226" width="236" height="226" font-family="Inter"><polygon points="28.0,198.0 208.0,198.0 208.0,18.0 28.0,18.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round"/><polygon points="82.0,198.0 208.0,144.0 154.0,18.0 28.0,72.0" fill="#DDE6FF" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round"/><text x="18.0" y="212.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><text x="219.0" y="212.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">B</text><text x="219.0" y="16.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">C</text><text x="18.0" y="16.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">D</text><text x="84.0" y="216.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">M</text><text x="222.0" y="148.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">N</text><text x="154.0" y="12.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">P</text><text x="15.0" y="77.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">Q</text><text x="55.0" y="214.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="220.0" y="176.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="181.0" y="13.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="17.0" y="48.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text></svg></figure>


1. Quelles valeurs $x$ peut-il prendre ?
2. Exprimer en fonction de $x$ l’aire du triangle $MBN$.
3. En déduire que l’aire de $MNPQ$, en cm², est $S(x) = 2x^2 - 20x + 100$.
4. Vérifier que $S(x) = 2(x - 5)^2 + 50$. Où faut-il placer $M$ pour que l’aire de $MNPQ$ soit la plus petite possible ? Quelle est cette aire ?

::: corrige
1. $M$ est sur le segment $[AB]$, de longueur $10$ cm : $x \in [0 \,;\, 10]$.
2. $MBN$ est rectangle en $B$, avec $MB = 10 - x$ et $BN = x$ : son aire est $\dfrac{x(10 - x)}{2}$ cm².
3. On enlève au grand carré quatre triangles rectangles de même aire : $S(x) = 100 - 4 \times \dfrac{x(10 - x)}{2} = 100 - 2x(10 - x) = 2x^2 - 20x + 100$.
4. $2(x - 5)^2 + 50 = 2(x^2 - 10x + 25) + 50 = 2x^2 - 20x + 100$. Comme $2(x - 5)^2 \geqslant 0$, $S(x) \geqslant 50$, et $S(5) = 50$. Il faut placer $M$ au milieu de $[AB]$. L’aire est alors $50$ cm².
:::

#### Exercice Retour sur la boîte
On reprend la boîte sans couvercle fabriquée avec une feuille carrée de $12$ cm de côté. On découpe à chaque coin un carré de côté $x$ cm, et le volume, en cm³, est $V(x) = x(12 - 2x)^2$, avec $x \in [0 \,;\, 6]$.

<figure class="fig"><svg viewBox="0 0 320 204" width="320" height="204" font-family="Inter"><line x1="38.0" y1="26.0" x2="38.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="82.0" y1="26.0" x2="82.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="126.0" y1="26.0" x2="126.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="26.0" x2="170.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="214.0" y1="26.0" x2="214.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="258.0" y1="26.0" x2="258.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="302.0" y1="26.0" x2="302.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="180.0" x2="302.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="158.0" x2="302.0" y2="158.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="136.0" x2="302.0" y2="136.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="114.0" x2="302.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="92.0" x2="302.0" y2="92.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="70.0" x2="302.0" y2="70.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="48.0" x2="302.0" y2="48.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="26.0" x2="302.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="180.0" x2="311.0" y2="180.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="180.0" x2="38.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M306.0 176.0L312.0 180.0L306.0 184.0M34.0 22.0L38.0 16.0L42.0 22.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,180.0 39.1,176.1 40.2,172.2 41.3,168.4 42.4,164.7 43.5,161.0 44.6,157.4 45.7,153.9 46.8,150.4 47.9,147.0 49.0,143.6 50.1,140.3 51.2,137.1 52.3,133.9 53.4,130.8 54.5,127.8 55.6,124.8 56.7,121.9 57.8,119.0 58.9,116.2 60.0,113.5 61.1,110.8 62.2,108.1 63.3,105.5 64.4,103.0 65.5,100.6 66.6,98.1 67.7,95.8 68.8,93.5 69.9,91.2 71.0,89.0 72.1,86.9 73.2,84.8 74.3,82.8 75.4,80.8 76.5,78.9 77.6,77.0 78.7,75.2 79.8,73.4 80.9,71.7 82.0,70.0 83.1,68.4 84.2,66.8 85.3,65.3 86.4,63.8 87.5,62.4 88.6,61.0 89.7,59.6 90.8,58.3 91.9,57.1 93.0,55.9 94.1,54.8 95.2,53.6 96.3,52.6 97.4,51.6 98.5,50.6 99.6,49.7 100.7,48.8 101.8,47.9 102.9,47.1 104.0,46.4 105.1,45.6 106.2,44.9 107.3,44.3 108.4,43.7 109.5,43.1 110.6,42.6 111.7,42.1 112.8,41.7 113.9,41.3 115.0,40.9 116.1,40.6 117.2,40.3 118.3,40.0 119.4,39.8 120.5,39.6 121.6,39.5 122.7,39.4 123.8,39.3 124.9,39.2 126.0,39.2 127.1,39.2 128.2,39.3 129.3,39.3 130.4,39.5 131.5,39.6 132.6,39.8 133.7,40.0 134.8,40.2 135.9,40.5 137.0,40.8 138.1,41.1 139.2,41.5 140.3,41.8 141.4,42.2 142.5,42.7 143.6,43.1 144.7,43.6 145.8,44.1 146.9,44.7 148.0,45.2 149.1,45.8 150.2,46.5 151.3,47.1 152.4,47.8 153.5,48.4 154.6,49.1 155.7,49.9 156.8,50.6 157.9,51.4 159.0,52.2 160.1,53.0 161.2,53.8 162.3,54.7 163.4,55.6 164.5,56.5 165.6,57.4 166.7,58.3 167.8,59.3 168.9,60.2 170.0,61.2 171.1,62.2 172.2,63.2 173.3,64.2 174.4,65.3 175.5,66.3 176.6,67.4 177.7,68.5 178.8,69.6 179.9,70.7 181.0,71.9 182.1,73.0 183.2,74.1 184.3,75.3 185.4,76.5 186.5,77.7 187.6,78.9 188.7,80.1 189.8,81.3 190.9,82.5 192.0,83.8 193.1,85.0 194.2,86.2 195.3,87.5 196.4,88.8 197.5,90.0 198.6,91.3 199.7,92.6 200.8,93.9 201.9,95.2 203.0,96.5 204.1,97.8 205.2,99.1 206.3,100.4 207.4,101.7 208.5,103.0 209.6,104.3 210.7,105.6 211.8,107.0 212.9,108.3 214.0,109.6 215.1,110.9 216.2,112.2 217.3,113.6 218.4,114.9 219.5,116.2 220.6,117.5 221.7,118.8 222.8,120.1 223.9,121.4 225.0,122.7 226.1,124.0 227.2,125.3 228.3,126.6 229.4,127.9 230.5,129.2 231.6,130.4 232.7,131.7 233.8,133.0 234.9,134.2 236.0,135.4 237.1,136.7 238.2,137.9 239.3,139.1 240.4,140.3 241.5,141.5 242.6,142.7 243.7,143.9 244.8,145.1 245.9,146.2 247.0,147.3 248.1,148.5 249.2,149.6 250.3,150.7 251.4,151.8 252.5,152.9 253.6,153.9 254.7,155.0 255.8,156.0 256.9,157.0 258.0,158.0 259.1,159.0 260.2,159.9 261.3,160.9 262.4,161.8 263.5,162.7 264.6,163.6 265.7,164.5 266.8,165.4 267.9,166.2 269.0,167.0 270.1,167.8 271.2,168.6 272.3,169.3 273.4,170.1 274.5,170.8 275.6,171.4 276.7,172.1 277.8,172.7 278.9,173.4 280.0,173.9 281.1,174.5 282.2,175.1 283.3,175.6 284.4,176.1 285.5,176.5 286.6,177.0 287.7,177.4 288.8,177.7 289.9,178.1 291.0,178.4 292.1,178.7 293.2,179.0 294.3,179.2 295.4,179.4 296.5,179.6 297.6,179.7 298.7,179.9 299.8,179.9 300.9,180.0 302.0,180.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="194.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="82.0" y="194.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="126.0" y="194.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="194.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="214.0" y="194.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="258.0" y="194.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="302.0" y="194.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">20</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">40</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">60</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="96.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">80</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="74.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">100</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="52.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">120</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">140</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="318.0" y="173.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="600">x</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="12.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">V(x)</text></svg></figure>


1. Lire sur le graphique une valeur approchée de $x$ pour laquelle le volume est maximal.
2. Dresser le tableau de variations de $V$ à partir du graphique.
3. Pour quelles valeurs de $x$ le volume dépasse-t-il $100$ cm³ ? Répondre avec la précision du graphique.

::: corrige
1. Le volume est maximal pour $x \approx 2$. $V(2) = 2 \times 64 = 128$ cm³.
2. Le tableau :

<figure class="fig"><svg viewBox="0 0 286 132" width="286" height="132" font-family="Inter"><rect x="4" y="4" width="278" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="282.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">V</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">6</text><text x="92.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="176.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">128</text><text x="260.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><line x1="104.6" y1="108.7" x2="155.2" y2="71.3" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="157.7,69.5 150.8,71.0 154.2,75.6" fill="#2F5BFF"/><line x1="194.3" y1="69.5" x2="245.0" y2="107.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="247.4,108.7 244.0,102.6 240.6,107.2" fill="#2F5BFF"/></svg></figure>


3. La courbe est au-dessus de la droite d’équation $y = 100$ pour $x$ compris entre $1$ et environ $3{,}2$.
:::

#### Exercice Le prix du billet
Une salle de spectacle vend $300$ billets quand le prix est de $20$ €. Une étude montre que, chaque fois qu’on baisse le prix de $1$ €, on vend $30$ billets de plus. On note $x$ la baisse de prix, en euros, avec $0 \leqslant x \leqslant 20$.
1. Exprimer le nombre de billets vendus, puis la recette $R(x)$, en euros, en fonction de $x$.
2. Vérifier que $R(x) = 6\,750 - 30(x - 5)^2$.
3. Quel prix faut-il fixer pour avoir la recette maximale ? Quelle est cette recette ?

::: corrige
1. On vend $300 + 30x$ billets au prix de $20 - x$ euros : $R(x) = (300 + 30x)(20 - x)$.
2. $(300 + 30x)(20 - x) = 6\,000 - 300x + 600x - 30x^2 = 6\,000 + 300x - 30x^2$. D’autre part, $6\,750 - 30(x^2 - 10x + 25) = 6\,750 - 30x^2 + 300x - 750 = 6\,000 + 300x - 30x^2$. Les deux expressions sont égales.
3. $30(x - 5)^2 \geqslant 0$, donc $R(x) \leqslant 6\,750$ et $R(5) = 6\,750$. Il faut baisser le prix de $5$ €, donc le fixer à $15$ €. La recette est alors de $6\,750$ €.
:::

#### Exercice Chercher un maximum avec Python {Algorithmique}
La fonction $f$ est définie sur $[0 \,;\, 4]$ par $f(x) = x(4 - x)^2$. Le programme parcourt l’intervalle par pas de $0{,}01$ et cherche la plus grande image.

```
def f(x):
    return x * (4 - x) ** 2

def maximum():
    m = f(0)
    xm = 0
    for i in range(1, 401):
        x = i / 100
        if f(x) > m:
            m = f(x)
            xm = x
    return xm, m
```

1. Quelle est la première valeur prise par `x` dans la boucle ? et la dernière ?
2. À quoi servent les variables `m` et `xm` ?
3. Le programme renvoie environ `(1.33, 9.4814)`. Interpréter ce résultat.
4. Peut-on affirmer que le maximum exact est atteint en $1{,}33$ ?

::: corrige
1. `range(1, 401)` va de $1$ à $400$ : `x` prend les valeurs $0{,}01$, puis $0{,}02$, … jusqu’à $4$.
2. `m` contient la plus grande image trouvée jusqu’ici, `xm` la valeur de $x$ correspondante.
3. Le maximum de $f$ sur $[0 \,;\, 4]$ est proche de $9{,}48$. Il est atteint pour $x$ proche de $1{,}33$.
4. Non : le programme ne teste que certaines valeurs. On obtient seulement une valeur approchée.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
Voici le tableau de variations d’une fonction $f$, strictement monotone sur chaque intervalle.

<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−4</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">3</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">7</text><text x="92.0" y="85.8" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">2</text><text x="176.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−3</text><text x="260.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">5</text><text x="344.0" y="107.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1</text><line x1="106.3" y1="87.1" x2="155.7" y2="109.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="158.4,110.2 153.8,105.0 151.4,110.2" fill="#2F5BFF"/><line x1="191.4" y1="106.6" x2="245.0" y2="67.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="247.4,65.3 240.6,66.8 244.0,71.4" fill="#2F5BFF"/><line x1="273.6" y1="63.6" x2="324.6" y2="91.7" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="327.2,93.2 323.0,87.6 320.2,92.6" fill="#2F5BFF"/></svg></figure>


1. Donner le maximum et le minimum de $f$ sur $[-4 \,;\, 7]$.
2. Comparer $f(0)$ et $f(2)$. Justifier.
3. Donner le meilleur encadrement possible de $f(x)$ quand $x \in [-4 \,;\, -1]$.
4. On considère $g(x) = x^2 - 2x + 6$. Vérifier que $g(x) = (x - 1)^2 + 5$ et en déduire le minimum de $g$ sur $\mathbb{R}$.

::: corrige
1. Le maximum est $5$, atteint pour $x = 3$. Le minimum est $-3$, atteint pour $x = -1$.
2. $f$ est strictement croissante sur $[-1 \,;\, 3]$ et $0 < 2$, donc $f(0) < f(2)$.
3. $-3 \leqslant f(x) \leqslant 2$
4. $(x - 1)^2 + 5 = x^2 - 2x + 1 + 5 = x^2 - 2x + 6$. $(x - 1)^2 \geqslant 0$, donc $g(x) \geqslant 5$, et $g(1) = 5$. Le minimum est $5$, atteint pour $x = 1$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Voici le tableau de variations d’une fonction $f$. Elle est strictement monotone sur chaque intervalle et sa courbe se trace sans lever le crayon.

<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−6</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−2</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">5</text><text x="92.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">4</text><text x="176.0" y="95.7" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1</text><text x="260.0" y="67.8" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">3</text><text x="344.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−5</text><line x1="106.4" y1="62.0" x2="155.5" y2="82.2" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="158.3,83.4 153.4,78.3 151.3,83.6" fill="#2F5BFF"/><line x1="194.2" y1="84.7" x2="242.3" y2="68.7" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="245.2,67.7 238.2,67.0 240.0,72.5" fill="#2F5BFF"/><line x1="273.0" y1="71.4" x2="325.4" y2="105.8" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="328.0,107.5 324.2,101.6 321.0,106.3" fill="#2F5BFF"/></svg></figure>


1. Sur quels intervalles $f$ est-elle décroissante ?
2. Donner le maximum et le minimum de $f$ sur $[-6 \,;\, 5]$, et les valeurs de $x$ où ils sont atteints.
3. Comparer $f(-5)$ et $f(-3)$. Justifier.
4. Combien l’équation $f(x) = 0$ a-t-elle de solutions ? Justifier.
5. On considère $g(x) = -x^2 + 8x - 9$. Vérifier que $g(x) = 7 - (x - 4)^2$ et en déduire le maximum de $g$ sur $\mathbb{R}$.

::: corrige
1. Sur $[-6 \,;\, -2]$ et sur $[2 \,;\, 5]$.
2. Le maximum est $4$, atteint pour $x = -6$. Le minimum est $-5$, atteint pour $x = 5$.
3. $f$ est strictement décroissante sur $[-6 \,;\, -2]$ et $-5 < -3$, donc $f(-5) > f(-3)$.
4. $f$ passe de $4$ à $-1$, puis de $-1$ à $3$, puis de $3$ à $-5$ : la valeur $0$ est prise une fois dans chaque intervalle. Il y a $3$ solutions.
5. $7 - (x^2 - 8x + 16) = -x^2 + 8x - 9$. Comme $(x - 4)^2 \geqslant 0$, $g(x) \leqslant 7$, et $g(4) = 7$. Le maximum est $7$, atteint pour $x = 4$.
:::

#### Exercice Défi {Approfondissement}
La somme de deux nombres réels est $16$. Quelle est la plus grande valeur possible de leur produit ? Démontrer la réponse.

::: corrige
On écrit les deux nombres $8 + t$ et $8 - t$, avec $t$ réel : leur somme est bien $16$. Leur produit est $(8 + t)(8 - t) = 64 - t^2$. Comme $t^2 \geqslant 0$, le produit est inférieur ou égal à $64$. Il vaut $64$ quand $t = 0$, c’est-à-dire quand les deux nombres sont égaux à $8$. La plus grande valeur possible est $64$.
:::
