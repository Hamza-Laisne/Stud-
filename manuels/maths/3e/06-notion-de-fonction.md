---
titre: Notion de fonction
niveau: 3e
matiere: maths
numero: 6
objectifs: Utiliser le vocabulaire et les notations des fonctions | Calculer une image et un antécédent | Lire une image et des antécédents sur un graphique | Résoudre un problème avec une fonction
---

## Le cours

### 1. Qu’est-ce qu’une fonction ?

::: def
Une **fonction** est un procédé qui, à un nombre $x$, associe **un seul** nombre, noté $f(x)$. On écrit :
$$f : x \longmapsto f(x)$$
- $f(x)$ se lit « $f$ de $x$ ». C’est l’**image** de $x$ par la fonction $f$.
- Si $f(a) = b$, alors $b$ est l’image de $a$, et $a$ est un **antécédent** de $b$.
:::

::: exemple
La fonction $f$ associe à un nombre $x$ son carré diminué de $3$ : $f : x \longmapsto x^2 - 3$, ou $f(x) = x^2 - 3$.
- $f(4) = 4^2 - 3 = 13$ : l’image de $4$ est $13$.
- $f(-4) = (-4)^2 - 3 = 13$ : $-4$ est un autre antécédent de $13$.
:::

::: attention
Un nombre a **une seule** image, mais il peut avoir zéro, un ou plusieurs antécédents.
:::

### 2. Plusieurs façons de définir une fonction

::: exemple Un programme de calcul
« Choisir un nombre, le multiplier par $2$, ajouter $5$ » définit la fonction $g : x \longmapsto 2x + 5$.
:::

::: exemple Un tableau de valeurs
Tableau de la fonction $g$ :

| $x$ | $-3$ | $-1$ | $0$ | $2$ | $4{,}5$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| $g(x)$ | $-1$ | $3$ | $5$ | $9$ | $14$ |

Les images se lisent sur la seconde ligne : $g(2) = 9$. L’antécédent de $3$ est $-1$.
:::

::: def La représentation graphique
Dans un repère, la **représentation graphique** (ou courbe) d’une fonction $f$ est formée de tous les points de coordonnées $(x \,;\, f(x))$.
- Sur l’axe des abscisses (horizontal), on lit les nombres $x$.
- Sur l’axe des ordonnées (vertical), on lit leurs images.
:::

### 3. Lire un graphique

::: methode
- **Image de $a$** : on part de $a$ sur l’axe des abscisses, on rejoint la courbe, puis on lit l’ordonnée du point.
- **Antécédents de $b$** : on part de $b$ sur l’axe des ordonnées, on trace la droite horizontale, puis on lit l’abscisse de **tous** les points où elle coupe la courbe.
:::

::: exemple Courbe de $f : x \longmapsto x^2 - 3$
L’image de $2$ est $1$. Les antécédents de $1$ sont $-2$ et $2$.
:::

<figure class="fig"><svg viewBox="0 0 188 270" width="188" height="270" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="40.0" y1="12.0" x2="40.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="66.0" y1="12.0" x2="66.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="92.0" y1="12.0" x2="92.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="118.0" y1="12.0" x2="118.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="144.0" y1="12.0" x2="144.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="12.0" x2="170.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="246.0" x2="170.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="220.0" x2="170.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="194.0" x2="170.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="168.0" x2="170.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="142.0" x2="170.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="170.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="90.0" x2="170.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="64.0" x2="170.0" y2="64.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="38.0" x2="170.0" y2="38.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="170.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="142.0" x2="179.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="92.0" y1="246.0" x2="92.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M174.0 138.0L180.0 142.0L174.0 146.0M88.0 8.0L92.0 2.0L96.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="40.0" y1="116.0" x2="144.0" y2="116.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="144.0" y1="116.0" x2="144.0" y2="142.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="40.0" y1="116.0" x2="40.0" y2="142.0" stroke="#FF5A4E" stroke-width="1.8"/><polyline points="19.2,16.2 21.6,29.5 24.1,42.4 26.5,54.9 28.9,66.9 31.3,78.4 33.8,89.5 36.2,100.2 38.6,110.4 41.0,120.1 43.5,129.4 45.9,138.2 48.3,146.6 50.7,154.5 53.2,162.0 55.6,169.0 58.0,175.6 60.5,181.7 62.9,187.4 65.3,192.6 67.7,197.4 70.2,201.7 72.6,205.5 75.0,208.9 77.4,211.8 79.9,214.3 82.3,216.4 84.7,218.0 87.1,219.1 89.6,219.8 92.0,220.0 94.4,219.8 96.9,219.1 99.3,218.0 101.7,216.4 104.1,214.3 106.6,211.8 109.0,208.9 111.4,205.5 113.8,201.7 116.3,197.4 118.7,192.6 121.1,187.4 123.5,181.7 126.0,175.6 128.4,169.0 130.8,162.0 133.3,154.5 135.7,146.6 138.1,138.2 140.5,129.4 143.0,120.1 145.4,110.4 147.8,100.2 150.2,89.5 152.7,78.4 155.1,66.9 157.5,54.9 159.9,42.4 162.4,29.5 164.8,16.2" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="40.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="66.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="118.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="144.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="250.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="98.0" y="231.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="198.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="172.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="98.0" y="113.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="68.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="42.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="156.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="144.0" cy="116.0" r="3.8" fill="#2F5BFF"/><text x="151.0" y="110.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700"></text></svg></figure>


### 4. Calculer une image, calculer un antécédent

::: methode
- Pour calculer l’**image** de $a$, on remplace $x$ par $a$.
- Pour calculer les **antécédents** de $b$, on résout l’équation $f(x) = b$.
:::

::: exemple
On considère $h : x \longmapsto 4x - 7$.
- Image de $-2$ : $h(-2) = 4 \times (-2) - 7 = -15$.
- Antécédent de $5$ : on résout $4x - 7 = 5$, donc $4x = 12$ et $x = 3$. L’antécédent de $5$ est $3$.
:::

## Exercices

### Niveau 1 · Vocabulaire et images

#### Exercice {Échauffement}
Traduire chaque égalité par une phrase avec le mot « image », puis avec le mot « antécédent ».
1. $f(3) = 8$
2. $g(-1) = 0$
3. $h(0) = -5$

::: corrige
1. L’image de $3$ par $f$ est $8$. $3$ est un antécédent de $8$ par $f$.
2. L’image de $-1$ par $g$ est $0$. $-1$ est un antécédent de $0$ par $g$.
3. L’image de $0$ par $h$ est $-5$. $0$ est un antécédent de $-5$ par $h$.
:::

#### Exercice Traduire par une égalité
Traduire chaque phrase par une ou plusieurs égalités.
1. L’image de $5$ par $f$ est $-2$.
2. $7$ est un antécédent de $1$ par $f$.
3. $-4$ a pour image $9$ par $g$.
4. Les antécédents de $6$ par $g$ sont $-1$ et $2$.

::: corrige
1. $f(5) = -2$
2. $f(7) = 1$
3. $g(-4) = 9$
4. $g(-1) = 6$ et $g(2) = 6$
:::

#### Exercice Calculer des images
On considère $f : x \longmapsto 3x^2 - 2x + 1$. Calculer :
1. $f(0)$
2. $f(2)$
3. $f(-1)$
4. $f\left(\dfrac{1}{3}\right)$

::: corrige
1. $f(0) = 3 \times 0^2 - 2 \times 0 + 1 = 1$
2. $f(2) = 3 \times 4 - 2 \times 2 + 1 = 12 - 4 + 1 = 9$
3. $f(-1) = 3 \times 1 - 2 \times (-1) + 1 = 3 + 2 + 1 = 6$
4. $f\left(\dfrac{1}{3}\right) = 3 \times \dfrac{1}{9} - \dfrac{2}{3} + 1 = \dfrac{1}{3} - \dfrac{2}{3} + \dfrac{3}{3} = \dfrac{2}{3}$
:::

#### Exercice Tableau de valeurs
Voici un tableau de valeurs d’une fonction $f$.

| $x$ | $-3$ | $-2$ | $0$ | $1$ | $4$ | $6$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| $f(x)$ | $5$ | $1$ | $-3$ | $-2$ | $1$ | $5$ |

1. Quelle est l’image de $0$ ?
2. Donner $f(-3)$.
3. Donner deux antécédents de $1$.
4. Peut-on affirmer que $-2$ a un seul antécédent ? Expliquer.

::: corrige
1. L’image de $0$ est $-3$.
2. $f(-3) = 5$
3. $-2$ et $4$ sont deux antécédents de $1$.
4. Non : le tableau ne donne que quelques valeurs. $1$ est un antécédent de $-2$, mais il peut y en avoir d’autres.
:::

### Niveau 2 · Lire un graphique

#### Exercice Lecture directe {Échauffement}
Voici la courbe d’une fonction $f$ définie pour $x$ compris entre $-4$ et $5$.

<figure class="fig"><svg viewBox="0 0 307 211" width="307" height="211" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="39.0" y1="12.0" x2="39.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="64.0" y1="12.0" x2="64.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="89.0" y1="12.0" x2="89.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="114.0" y1="12.0" x2="114.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="139.0" y1="12.0" x2="139.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="164.0" y1="12.0" x2="164.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="189.0" y1="12.0" x2="189.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="214.0" y1="12.0" x2="214.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="239.0" y1="12.0" x2="239.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="264.0" y1="12.0" x2="264.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="289.0" y1="12.0" x2="289.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="187.0" x2="289.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="162.0" x2="289.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="137.0" x2="289.0" y2="137.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="112.0" x2="289.0" y2="112.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="87.0" x2="289.0" y2="87.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="62.0" x2="289.0" y2="62.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="37.0" x2="289.0" y2="37.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="289.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="112.0" x2="298.0" y2="112.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="139.0" y1="187.0" x2="139.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M293.0 108.0L299.0 112.0L293.0 116.0M135.0 8.0L139.0 2.0L143.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="39.0,137.0 40.8,133.4 42.6,129.9 44.4,126.3 46.1,122.7 47.9,119.1 49.7,115.6 51.5,112.0 53.3,108.4 55.1,104.9 56.9,101.3 58.6,97.7 60.4,94.1 62.2,90.6 64.0,87.0 65.8,83.2 67.6,79.0 69.4,74.5 71.1,69.8 72.9,65.0 74.7,60.3 76.5,55.8 78.3,51.4 80.1,47.5 81.9,44.0 83.6,41.1 85.4,38.9 87.2,37.5 89.0,37.0 92.6,37.4 96.1,38.6 99.7,40.4 103.3,42.9 106.9,45.9 110.4,49.4 114.0,53.3 117.6,57.6 121.1,62.2 124.7,67.0 128.3,71.9 131.9,77.0 135.4,82.0 139.0,87.0 140.8,89.7 142.6,92.8 144.4,96.3 146.1,100.0 147.9,104.0 149.7,108.0 151.5,112.2 153.3,116.3 155.1,120.3 156.9,124.2 158.6,127.9 160.4,131.3 162.2,134.4 164.0,137.0 165.8,139.4 167.6,141.9 169.4,144.4 171.1,146.8 172.9,149.2 174.7,151.5 176.5,153.7 178.3,155.7 180.1,157.4 181.9,159.0 183.6,160.3 185.4,161.2 187.2,161.8 189.0,162.0 190.8,161.8 192.6,161.2 194.4,160.3 196.1,159.0 197.9,157.4 199.7,155.7 201.5,153.7 203.3,151.5 205.1,149.2 206.9,146.8 208.6,144.4 210.4,141.9 212.2,139.4 214.0,137.0 215.8,134.5 217.6,131.6 219.4,128.5 221.1,125.1 222.9,121.6 224.7,117.9 226.5,114.1 228.3,110.2 230.1,106.2 231.9,102.3 233.6,98.3 235.4,94.4 237.2,90.7 239.0,87.0 240.8,83.4 242.6,79.9 244.4,76.3 246.1,72.7 247.9,69.1 249.7,65.6 251.5,62.0 253.3,58.4 255.1,54.9 256.9,51.3 258.6,47.7 260.4,44.1 262.2,40.6 264.0,37.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="35.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="64.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="114.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="164.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="189.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="214.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="239.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="264.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="289.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="191.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="141.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="91.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="62.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="41.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="126.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text></svg></figure>


1. Lire l’image de $0$, puis $f(2)$ et $f(-2)$.
2. Lire les antécédents de $1$.
3. Lire les antécédents de $-1$.
4. Combien $-2$ a-t-il d’antécédents ? Et $4$ ?

::: corrige
1. L’image de $0$ est $1$. $f(2) = -2$ et $f(-2) = 3$.
2. Les antécédents de $1$ sont $-3$, $0$ et $4$.
3. Les antécédents de $-1$ sont $-4$, $1$ et $3$.
4. $-2$ a un seul antécédent : $2$. $4$ n’en a aucun, car la courbe ne monte pas au-dessus de $3$.
:::

#### Exercice La température
On a relevé la température extérieure pendant une journée. Le graphique donne la température $T(t)$, en °C, en fonction de l’heure $t$.

<figure class="fig"><svg viewBox="0 0 380 210" width="380" height="210" font-family="Inter"><line x1="38.0" y1="26.0" x2="38.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="65.0" y1="26.0" x2="65.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="92.0" y1="26.0" x2="92.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="119.0" y1="26.0" x2="119.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="146.0" y1="26.0" x2="146.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="173.0" y1="26.0" x2="173.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="200.0" y1="26.0" x2="200.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="227.0" y1="26.0" x2="227.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="254.0" y1="26.0" x2="254.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="281.0" y1="26.0" x2="281.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="308.0" y1="26.0" x2="308.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="335.0" y1="26.0" x2="335.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="362.0" y1="26.0" x2="362.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="186.0" x2="362.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="166.0" x2="362.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="146.0" x2="362.0" y2="146.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="126.0" x2="362.0" y2="126.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="106.0" x2="362.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="86.0" x2="362.0" y2="86.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="66.0" x2="362.0" y2="66.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="46.0" x2="362.0" y2="46.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="26.0" x2="362.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="186.0" x2="371.0" y2="186.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="186.0" x2="38.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M366.0 182.0L372.0 186.0L366.0 190.0M34.0 22.0L38.0 16.0L42.0 22.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,146.0 41.9,147.5 45.7,149.2 49.6,151.0 53.4,152.9 57.3,154.8 61.1,156.7 65.0,158.5 68.9,160.2 72.7,161.8 76.6,163.2 80.4,164.4 84.3,165.2 88.1,165.8 92.0,166.0 95.9,165.6 99.7,164.5 103.6,162.7 107.4,160.4 111.3,157.6 115.1,154.5 119.0,151.0 122.9,147.3 126.7,143.6 130.6,139.8 134.4,136.0 138.3,132.4 142.1,129.0 146.0,126.0 149.9,123.1 153.7,120.3 157.6,117.4 161.4,114.6 165.3,111.7 169.1,108.9 173.0,106.0 176.9,103.1 180.7,100.3 184.6,97.4 188.4,94.6 192.3,91.7 196.1,88.9 200.0,86.0 203.9,83.0 207.7,79.6 211.6,76.0 215.4,72.2 219.3,68.4 223.1,64.7 227.0,61.0 230.9,57.5 234.7,54.4 238.6,51.6 242.4,49.3 246.3,47.5 250.1,46.4 254.0,46.0 257.9,46.4 261.7,47.5 265.6,49.3 269.4,51.6 273.3,54.4 277.1,57.5 281.0,61.0 284.9,64.7 288.7,68.4 292.6,72.2 296.4,76.0 300.3,79.6 304.1,83.0 308.0,86.0 311.9,88.9 315.7,91.7 319.6,94.6 323.4,97.4 327.3,100.3 331.1,103.1 335.0,106.0 338.9,108.9 342.7,111.7 346.6,114.6 350.4,117.4 354.3,120.3 358.1,123.1 362.0,126.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="65.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="119.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="146.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="173.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="200.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">12</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="227.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">14</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="254.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">16</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="281.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">18</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="308.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">20</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="335.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">22</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="362.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">24</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="150.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="110.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="90.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="70.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">12</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="50.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">14</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">16</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="378.0" y="179.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="600">Heure</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="12.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">Température (°C)</text></svg></figure>


1. Quelle température faisait-il à $8$ h ?
2. À quelles heures faisait-il $10$ °C ?
3. Quelle a été la température maximale ? À quelle heure ?
4. Donner $T(4)$ et traduire ce résultat par une phrase.
5. Pendant combien de temps la température a-t-elle été supérieure à $10$ °C ?

::: corrige
1. À $8$ h, il faisait $6$ °C.
2. Il faisait $10$ °C à $12$ h et à $20$ h.
3. La température maximale a été $14$ °C, à $16$ h.
4. $T(4) = 2$ : à $4$ h, il faisait $2$ °C.
5. De $12$ h à $20$ h, donc pendant $8$ h.
:::

#### Exercice Courbe ou pas ?

<figure class="fig"><svg viewBox="0 0 343 244" width="343" height="244" font-family="Inter"><g transform="translate(0.0 23.0)"><line x1="14.0" y1="12.0" x2="14.0" y2="173.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="37.0" y1="12.0" x2="37.0" y2="173.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="60.0" y1="12.0" x2="60.0" y2="173.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="83.0" y1="12.0" x2="83.0" y2="173.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="106.0" y1="12.0" x2="106.0" y2="173.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="129.0" y1="12.0" x2="129.0" y2="173.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="152.0" y1="12.0" x2="152.0" y2="173.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="173.0" x2="152.0" y2="173.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="150.0" x2="152.0" y2="150.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="127.0" x2="152.0" y2="127.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="104.0" x2="152.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="81.0" x2="152.0" y2="81.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="58.0" x2="152.0" y2="58.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="35.0" x2="152.0" y2="35.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="152.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="58.0" x2="161.0" y2="58.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="83.0" y1="173.0" x2="83.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M156.0 54.0L162.0 58.0L156.0 62.0M79.0 8.0L83.0 2.0L87.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="27.8,17.5 29.6,26.2 31.5,34.6 33.3,42.7 35.2,50.5 37.0,58.0 38.8,65.2 40.7,72.1 42.5,78.8 44.4,85.1 46.2,91.1 48.0,96.9 49.9,102.3 51.7,107.5 53.6,112.3 55.4,116.9 57.2,121.1 59.1,125.1 60.9,128.8 62.8,132.2 64.6,135.3 66.4,138.1 68.3,140.6 70.1,142.8 72.0,144.7 73.8,146.3 75.6,147.6 77.5,148.7 79.3,149.4 81.2,149.9 83.0,150.0 84.8,149.9 86.7,149.4 88.5,148.7 90.4,147.6 92.2,146.3 94.0,144.7 95.9,142.8 97.7,140.6 99.6,138.1 101.4,135.3 103.2,132.2 105.1,128.8 106.9,125.1 108.8,121.1 110.6,116.9 112.4,112.3 114.3,107.5 116.1,102.3 118.0,96.9 119.8,91.1 121.6,85.1 123.5,78.8 125.3,72.1 127.2,65.2 129.0,58.0 130.8,50.5 132.7,42.7 134.5,34.6 136.4,26.2 138.2,17.5" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="30.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="106.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="77.0" y="177.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="77.0" y="127.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="77.0" y="108.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="77.0" y="85.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="77.0" y="39.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="77.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="77.0" y="72.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text></g><text x="85.0" y="236.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">Tracé 1</text><g transform="translate(196.0 0.0)"><line x1="14.0" y1="12.0" x2="14.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="37.0" y1="12.0" x2="37.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="60.0" y1="12.0" x2="60.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="83.0" y1="12.0" x2="83.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="106.0" y1="12.0" x2="106.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="129.0" y1="12.0" x2="129.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="196.0" x2="129.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="173.0" x2="129.0" y2="173.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="150.0" x2="129.0" y2="150.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="127.0" x2="129.0" y2="127.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="104.0" x2="129.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="81.0" x2="129.0" y2="81.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="58.0" x2="129.0" y2="58.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="35.0" x2="129.0" y2="35.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="129.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="104.0" x2="138.0" y2="104.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="37.0" y1="196.0" x2="37.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M133.0 100.0L139.0 104.0L133.0 108.0M33.0 8.0L37.0 2.0L41.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="129.0,196.0 124.5,193.7 120.0,191.4 115.7,189.1 111.5,186.8 107.4,184.5 103.5,182.2 99.6,179.9 95.9,177.6 92.3,175.3 88.8,173.0 85.4,170.7 82.1,168.4 78.9,166.1 75.9,163.8 72.9,161.5 70.1,159.2 67.4,156.9 64.8,154.6 62.4,152.3 60.0,150.0 57.8,147.7 55.6,145.4 53.6,143.1 51.7,140.8 49.9,138.5 48.3,136.2 46.7,133.9 45.3,131.6 44.0,129.3 42.8,127.0 41.7,124.7 40.7,122.4 39.8,120.1 39.1,117.8 38.4,115.5 37.9,113.2 37.5,110.9 37.2,108.6 37.1,106.3 37.0,104.0 37.1,101.7 37.2,99.4 37.5,97.1 37.9,94.8 38.4,92.5 39.1,90.2 39.8,87.9 40.7,85.6 41.7,83.3 42.8,81.0 44.0,78.7 45.3,76.4 46.7,74.1 48.3,71.8 49.9,69.5 51.7,67.2 53.6,64.9 55.6,62.6 57.8,60.3 60.0,58.0 62.4,55.7 64.8,53.4 67.4,51.1 70.1,48.8 72.9,46.5 75.9,44.2 78.9,41.9 82.1,39.6 85.4,37.3 88.8,35.0 92.3,32.7 95.9,30.4 99.6,28.1 103.5,25.8 107.4,23.5 111.5,21.2 115.7,18.9 120.0,16.6 124.5,14.3 129.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="83.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="106.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="129.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="31.0" y="200.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="31.0" y="177.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="31.0" y="154.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="31.0" y="131.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="31.0" y="85.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="31.0" y="62.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="31.0" y="39.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="31.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="31.0" y="118.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text></g><text x="269.5" y="236.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">Tracé 2</text></svg></figure>


1. L’un des deux tracés ne représente pas une fonction. Lequel ? Justifier.
2. Pour l’autre tracé, lire l’image de $-1$ et les antécédents de $0$.

::: corrige
1. Le tracé 2 : le nombre $1$, par exemple, aurait deux images, $2$ et $-2$. Une fonction associe une seule image à chaque nombre.
2. L’image de $-1$ est $-3$. Les antécédents de $0$ sont $-2$ et $2$.
:::

### Niveau 3 · Calculs et problèmes

#### Exercice Antécédents {Échauffement}
Calculer le ou les antécédents demandés.
1. $f : x \longmapsto 5x - 8$ ; antécédent de $12$.
2. $g : x \longmapsto 3 - 2x$ ; antécédent de $0$.
3. $h : x \longmapsto x^2$ ; antécédents de $36$, puis de $-1$.
4. $k : x \longmapsto (x - 4)(2x + 1)$ ; antécédents de $0$.

::: corrige
1. $5x - 8 = 12$, donc $5x = 20$ et $x = 4$.
2. $3 - 2x = 0$, donc $2x = 3$ et $x = \dfrac{3}{2}$.
3. $x^2 = 36$ : les antécédents de $36$ sont $-6$ et $6$. $x^2 = -1$ n’a pas de solution : $-1$ n’a pas d’antécédent.
4. $x - 4 = 0$ ou $2x + 1 = 0$ : les antécédents de $0$ sont $4$ et $-\dfrac{1}{2}$.
:::

#### Exercice Du programme à la fonction
Programme : « Choisir un nombre. Soustraire $1$. Élever le résultat au carré. Ajouter $2$. »
1. Quel nombre obtient-on avec $4$ ? avec $-1$ ?
2. On note $p$ la fonction qui, au nombre de départ $x$, associe le résultat. Donner l’expression de $p(x)$ et la développer.
3. Quels sont les antécédents de $11$ par $p$ ?

::: corrige
1. Avec $4$ : $3^2 + 2 = 11$. Avec $-1$ : $(-2)^2 + 2 = 6$.
2. $p(x) = (x - 1)^2 + 2 = x^2 - 2x + 1 + 2 = x^2 - 2x + 3$
3. $(x - 1)^2 + 2 = 11$ donne $(x - 1)^2 = 9$, donc $x - 1 = 3$ ou $x - 1 = -3$. Les antécédents de $11$ sont $4$ et $-2$.
:::

#### Exercice Le point est-il sur la courbe ?
On considère $f : x \longmapsto 2x^2 - 5$.
1. Le point $A(3 \,;\, 13)$ appartient-il à la courbe de $f$ ?
2. Le point $B(-1 \,;\, -7)$ appartient-il à la courbe de $f$ ?
3. Le point $C$ de la courbe a pour abscisse $-2$. Quelle est son ordonnée ?
4. Quels points de la courbe ont pour ordonnée $45$ ?

::: corrige
1. $f(3) = 2 \times 9 - 5 = 13$ : oui.
2. $f(-1) = 2 \times 1 - 5 = -3$, et $-3 \neq -7$ : non.
3. $f(-2) = 2 \times 4 - 5 = 3$ : son ordonnée est $3$.
4. $2x^2 - 5 = 45$, donc $x^2 = 25$, et $x = -5$ ou $x = 5$. Ce sont les points $(-5 \,;\, 45)$ et $(5 \,;\, 45)$.
:::

### Niveau 4 · Comme au brevet

#### Exercice Le jet d’eau {Brevet}
Un jet d’eau sort du sol d’une fontaine et retombe un peu plus loin. Sa hauteur, en mètres, à la distance $x$ mètres du départ, est donnée par $f(x) = -0{,}5x^2 + 3x$.

<figure class="fig"><svg viewBox="0 0 382 220" width="382" height="220" font-family="Inter"><line x1="38.0" y1="26.0" x2="38.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="82.0" y1="26.0" x2="82.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="126.0" y1="26.0" x2="126.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="26.0" x2="170.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="214.0" y1="26.0" x2="214.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="258.0" y1="26.0" x2="258.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="302.0" y1="26.0" x2="302.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="346.0" y1="26.0" x2="346.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="196.0" x2="346.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="162.0" x2="346.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="128.0" x2="346.0" y2="128.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="94.0" x2="346.0" y2="94.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="60.0" x2="346.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="26.0" x2="346.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="196.0" x2="355.0" y2="196.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="196.0" x2="38.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M350.0 192.0L356.0 196.0L350.0 200.0M34.0 22.0L38.0 16.0L42.0 22.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,196.0 42.4,186.0 46.8,176.3 51.2,166.9 55.6,157.9 60.0,149.2 64.4,140.9 68.8,132.9 73.2,125.3 77.6,118.0 82.0,111.0 86.4,104.4 90.8,98.1 95.2,92.1 99.6,86.5 104.0,81.2 108.4,76.3 112.8,71.7 117.2,67.5 121.6,63.6 126.0,60.0 130.4,56.8 134.8,53.9 139.2,51.3 143.6,49.1 148.0,47.2 152.4,45.7 156.8,44.5 161.2,43.7 165.6,43.2 170.0,43.0 174.4,43.2 178.8,43.7 183.2,44.5 187.6,45.7 192.0,47.2 196.4,49.1 200.8,51.3 205.2,53.9 209.6,56.8 214.0,60.0 218.4,63.6 222.8,67.5 227.2,71.7 231.6,76.3 236.0,81.2 240.4,86.5 244.8,92.1 249.2,98.1 253.6,104.4 258.0,111.0 262.4,118.0 266.8,125.3 271.2,132.9 275.6,140.9 280.0,149.2 284.4,157.9 288.8,166.9 293.2,176.3 297.6,186.0 302.0,196.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="82.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="126.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="214.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="258.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="302.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="346.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="132.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="98.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="64.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="380.0" y="189.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="600">x (en m)</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="12.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">Hauteur (en m)</text></svg></figure>


1. Lire graphiquement la hauteur du jet à $2$ m du départ. Vérifier par un calcul.
2. Lire les antécédents de $2{,}5$. Que représentent-ils ?
3. Quelle est la hauteur maximale du jet ? À quelle distance du départ est-elle atteinte ?
4. Montrer que $f(x) = 0{,}5x(6 - x)$, puis retrouver par le calcul la distance à laquelle le jet retombe.

::: corrige
1. On lit $4$ m. $f(2) = -0{,}5 \times 4 + 3 \times 2 = -2 + 6 = 4$.
2. On lit $1$ et $5$ : le jet est à $2{,}5$ m de hauteur à $1$ m et à $5$ m du départ.
3. Le jet monte à $4{,}5$ m, à $3$ m du départ.
4. $0{,}5x(6 - x) = 3x - 0{,}5x^2 = f(x)$.
   $f(x) = 0$ donne $0{,}5x = 0$ ou $6 - x = 0$, donc $x = 0$ ou $x = 6$. Le jet retombe à $6$ m du départ.
:::

#### Exercice La boîte sans couvercle {Brevet}
Dans une feuille carrée de $12$ cm de côté, on découpe quatre carrés identiques de côté $x$ cm dans les coins. On plie pour obtenir une boîte sans couvercle.

<figure class="fig"><svg viewBox="0 0 200 190" width="200" height="190" font-family="Inter"><rect x="20.0" y="10.0" width="150.0" height="150.0" fill="#FFF3D0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="20" y="10" width="30" height="30" fill="#fff" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><rect x="20" y="130" width="30" height="30" fill="#fff" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><rect x="140" y="10" width="30" height="30" fill="#fff" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><rect x="140" y="130" width="30" height="30" fill="#fff" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><rect x="50.0" y="40.0" width="90.0" height="90.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.7"/><text x="35.0" y="29.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600" font-style="italic">x</text><text x="95.0" y="182.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">12 cm</text></svg></figure>


Voici la courbe de la fonction $V$ qui donne le volume de la boîte en fonction de $x$.

<figure class="fig"><svg viewBox="0 0 417 218" width="417" height="218" font-family="Inter"><line x1="38.0" y1="26.0" x2="38.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="26.0" x2="62.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="86.0" y1="26.0" x2="86.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="110.0" y1="26.0" x2="110.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="26.0" x2="134.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="26.0" x2="158.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="26.0" x2="182.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="26.0" x2="206.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="230.0" y1="26.0" x2="230.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="254.0" y1="26.0" x2="254.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="278.0" y1="26.0" x2="278.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="302.0" y1="26.0" x2="302.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="326.0" y1="26.0" x2="326.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="350.0" y1="26.0" x2="350.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="374.0" y1="26.0" x2="374.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="194.0" x2="374.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="170.0" x2="374.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="146.0" x2="374.0" y2="146.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="122.0" x2="374.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="98.0" x2="374.0" y2="98.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="74.0" x2="374.0" y2="74.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="50.0" x2="374.0" y2="50.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="26.0" x2="374.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="194.0" x2="383.0" y2="194.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="194.0" x2="38.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M378.0 190.0L384.0 194.0L378.0 198.0M34.0 22.0L38.0 16.0L42.0 22.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,194.0 42.8,177.3 47.6,161.7 52.4,147.2 57.2,133.8 62.0,121.4 66.8,110.0 71.6,99.6 76.4,90.2 81.2,81.6 86.0,74.0 90.8,67.2 95.6,61.3 100.4,56.2 105.2,51.8 110.0,48.2 114.8,45.3 119.6,43.1 124.4,41.6 129.2,40.7 134.0,40.4 138.8,40.7 143.6,41.5 148.4,42.9 153.2,44.7 158.0,47.0 162.8,49.7 167.6,52.9 172.4,56.4 177.2,60.2 182.0,64.4 186.8,68.9 191.6,73.6 196.4,78.5 201.2,83.7 206.0,89.0 210.8,94.5 215.6,100.0 220.4,105.7 225.2,111.4 230.0,117.2 234.8,123.0 239.6,128.7 244.4,134.4 249.2,139.9 254.0,145.4 258.8,150.7 263.6,155.9 268.4,160.8 273.2,165.5 278.0,170.0 282.8,174.2 287.6,178.0 292.4,181.5 297.2,184.7 302.0,187.4 306.8,189.7 311.6,191.5 316.4,192.9 321.2,193.7 326.0,194.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="230.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="278.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="326.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="374.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="174.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">20</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="150.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">40</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">60</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="102.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">80</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="78.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">100</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="54.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">120</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">140</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="415.0" y="187.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="600">x (en cm)</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="12.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">Volume (en cm³)</text></svg></figure>


1. Pour $x = 2$, montrer que le volume de la boîte est $128$ cm³.
2. Entre quelles valeurs $x$ peut-il varier ?
3. Montrer que le volume, en cm³, est $V(x) = x(12 - 2x)^2$.
4. Avec la courbe :
   a. Lire une valeur approchée des antécédents de $100$.
   b. Pour quelle valeur de $x$ le volume semble-t-il maximal ?

::: corrige
1. Le fond est un carré de côté $12 - 2 \times 2 = 8$ cm, et la hauteur est $2$ cm : $8 \times 8 \times 2 = 128$ cm³.
2. On enlève deux fois $x$ sur un côté de $12$ cm : $x$ est compris entre $0$ et $6$.
3. Le fond est un carré de côté $12 - 2x$ et la hauteur est $x$. Donc $V(x) = (12 - 2x)^2 \times x = x(12 - 2x)^2$.
4. a. On lit $1$ et environ $3{,}2$. (On peut vérifier : $V(1) = 1 \times 10^2 = 100$.)
   b. Le volume semble maximal pour $x = 2$ : il vaut $128$ cm³.
:::

#### Exercice Tableur {Brevet}
On étudie la fonction $f : x \longmapsto x^2 - 6x + 5$ avec un tableur.

| | A | B | C | D | E | F | G |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **1** | $x$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| **2** | $f(x)$ | $5$ | $0$ | $-3$ | $-4$ | $-3$ | $0$ |

1. Quelle est l’image de $3$ ?
2. Donner deux antécédents de $-3$.
3. Quelle formule a-t-on écrite en B2 avant de l’étirer vers la droite ?
4. Montrer que $f(x) = (x - 1)(x - 5)$. En déduire tous les antécédents de $0$.

::: corrige
1. L’image de $3$ est $-4$.
2. $2$ et $4$ sont deux antécédents de $-3$.
3. « = B1\*B1 − 6\*B1 + 5 »
4. $(x - 1)(x - 5) = x^2 - 5x - x + 5 = x^2 - 6x + 5 = f(x)$.
   $f(x) = 0$ donne $x - 1 = 0$ ou $x - 5 = 0$ : les antécédents de $0$ sont $1$ et $5$.
:::

#### Exercice Vrai ou faux {Contrôle}
On considère $f : x \longmapsto x^2 + 2x$. Vrai ou faux ? Justifier.
1. L’image de $-2$ est $0$.
2. $3$ est un antécédent de $15$.
3. $f(5) = 2 \times f(2{,}5)$
4. $0$ a un seul antécédent.

::: corrige
1. Vrai : $f(-2) = 4 - 4 = 0$.
2. Vrai : $f(3) = 9 + 6 = 15$.
3. Faux : $f(5) = 25 + 10 = 35$ et $2 \times f(2{,}5) = 2 \times (6{,}25 + 5) = 22{,}5$.
4. Faux : $x^2 + 2x = x(x + 2)$, donc $0$ a deux antécédents, $0$ et $-2$.
:::

#### Exercice Défi
$f$ est une fonction telle que, pour tous nombres $a$ et $b$, $f(a + b) = f(a) + f(b)$. On sait que $f(1) = 3$.
1. Calculer $f(2)$, puis $f(5)$.
2. Calculer $f(0)$.
3. Calculer $f(-1)$.

::: corrige
1. $f(2) = f(1 + 1) = f(1) + f(1) = 6$. $f(4) = f(2) + f(2) = 12$ et $f(5) = f(4) + f(1) = 15$.
2. $f(0 + 0) = f(0) + f(0)$, donc $f(0) = 2f(0)$ et $f(0) = 0$.
3. $f(1) + f(-1) = f(1 + (-1)) = f(0) = 0$, donc $f(-1) = -3$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Calculer une image 1
Calculer l’image demandée.
1. $f(x) = x^2 - 3$, image de $-4$
2. $f(x) = x^2 - 9$, image de $-2$
3. $f(x) = x^2 - 7$, image de $-1$
4. $f(x) = x^2 - 4$, image de $2$
5. $f(x) = x^2 + 8$, image de $5$
6. $f(x) = 7x^2 - 4x$, image de $-5$
7. $f(x) = x^2 - 5$, image de $-6$
8. $f(x) = -5x + 1$, image de $6$

::: corrige
1. $f(-4) = (-4)^2 - 3 = 13$
2. $f(-2) = (-2)^2 - 9 = -5$
3. $f(-1) = (-1)^2 - 7 = -6$
4. $f(2) = 2^2 - 4 = 0$
5. $f(5) = 5^2 + 8 = 33$
6. $f(-5) = 7 \times (-5)^2 - 4 \times (-5) = 195$
7. $f(-6) = (-6)^2 - 5 = 31$
8. $f(6) = -5 \times 6 + 1 = -29$
:::

#### Exercice Calculer une image 2
Calculer l’image demandée.
1. $f(x) = 5x^2 + 2x$, image de $-1$
2. $f(x) = 7x^2 - 4x$, image de $-1$
3. $f(x) = 4x^2 + 5x$, image de $4$
4. $f(x) = x^2 - 4$, image de $-3$
5. $f(x) = 4x + 7$, image de $3$
6. $f(x) = 2x^2 + x$, image de $1$
7. $f(x) = -3x - 6$, image de $1$
8. $f(x) = x^2 + 4$, image de $6$

::: corrige
1. $f(-1) = 5 \times (-1)^2 + 2 \times (-1) = 3$
2. $f(-1) = 7 \times (-1)^2 - 4 \times (-1) = 11$
3. $f(4) = 4 \times 4^2 + 5 \times 4 = 84$
4. $f(-3) = (-3)^2 - 4 = 5$
5. $f(3) = 4 \times 3 + 7 = 19$
6. $f(1) = 2 \times 1^2 + 1 = 3$
7. $f(1) = -3 \times 1 - 6 = -9$
8. $f(6) = 6^2 + 4 = 40$
:::

#### Exercice Calculer un antécédent 1
Calculer l’antécédent demandé.
1. $f(x) = -3x - 10$, antécédent de $-5$
2. $f(x) = -3x + 5$, antécédent de $-9$
3. $f(x) = -3x - 12$, antécédent de $-4$
4. $f(x) = -3x - 9$, antécédent de $-19$
5. $f(x) = 8x + 4$, antécédent de $14$
6. $f(x) = -8x - 2$, antécédent de $18$
7. $f(x) = -3x + 11$, antécédent de $-7$
8. $f(x) = 5x - 3$, antécédent de $2$

::: corrige
1. $-3x - 10 = -5$, puis $-3x = 5$, donc $x = -\dfrac{5}{3}$
2. $-3x + 5 = -9$, puis $-3x = -14$, donc $x = \dfrac{14}{3}$
3. $-3x - 12 = -4$, puis $-3x = 8$, donc $x = -\dfrac{8}{3}$
4. $-3x - 9 = -19$, puis $-3x = -10$, donc $x = \dfrac{10}{3}$
5. $8x + 4 = 14$, puis $8x = 10$, donc $x = \dfrac{5}{4}$
6. $-8x - 2 = 18$, puis $-8x = 20$, donc $x = -\dfrac{5}{2}$
7. $-3x + 11 = -7$, puis $-3x = -18$, donc $x = 6$
8. $5x - 3 = 2$, puis $5x = 5$, donc $x = 1$
:::

#### Exercice Calculer un antécédent 2
Calculer l’antécédent demandé.
1. $f(x) = 4x + 3$, antécédent de $-20$
2. $f(x) = 2x - 3$, antécédent de $19$
3. $f(x) = -8x + 7$, antécédent de $17$
4. $f(x) = -2x - 12$, antécédent de $-11$
5. $f(x) = 4x + 3$, antécédent de $12$
6. $f(x) = 2x - 6$, antécédent de $4$
7. $f(x) = -3x - 2$, antécédent de $-11$
8. $f(x) = 5x + 6$, antécédent de $5$

::: corrige
1. $4x + 3 = -20$, puis $4x = -23$, donc $x = -\dfrac{23}{4}$
2. $2x - 3 = 19$, puis $2x = 22$, donc $x = 11$
3. $-8x + 7 = 17$, puis $-8x = 10$, donc $x = -\dfrac{5}{4}$
4. $-2x - 12 = -11$, puis $-2x = 1$, donc $x = -\dfrac{1}{2}$
5. $4x + 3 = 12$, puis $4x = 9$, donc $x = \dfrac{9}{4}$
6. $2x - 6 = 4$, puis $2x = 10$, donc $x = 5$
7. $-3x - 2 = -11$, puis $-3x = -9$, donc $x = 3$
8. $5x + 6 = 5$, puis $5x = -1$, donc $x = -\dfrac{1}{5}$
:::

