---
titre: Variations, parité et optimisation
niveau: 1re spécialité
matiere: maths
numero: 8
objectifs: Étudier les variations avec la dérivée | Trouver un extremum | Reconnaître une fonction paire ou impaire | Résoudre un problème d’optimisation
---

## Le cours

### 1. Signe de la dérivée et variations

::: thm
$f$ est une fonction dérivable sur un intervalle $I$.
- Si $f'(x) \geqslant 0$ pour tout $x$ de $I$, alors $f$ est **croissante** sur $I$.
- Si $f'(x) \leqslant 0$ pour tout $x$ de $I$, alors $f$ est **décroissante** sur $I$.
- $f'(x) = 0$ pour tout $x$ de $I$ si, et seulement si, $f$ est **constante** sur $I$.

Les réciproques des deux premiers points sont vraies aussi.
:::

::: prop
Si $f'(x) > 0$ pour tout $x$ de $I$, sauf peut-être en quelques valeurs isolées où $f'$ s’annule, alors $f$ est **strictement croissante** sur $I$. De même, si $f'(x) < 0$, alors $f$ est **strictement décroissante** sur $I$.
:::

::: methode Étudier les variations d’une fonction
Exemple : $f(x) = x^3 - 3x^2 - 9x + 4$ sur $\mathbb{R}$.
1. **Dériver** : $f'(x) = 3x^2 - 6x - 9$.
2. **Étudier le signe de $f'(x)$.** $f'(x) = 3(x^2 - 2x - 3) = 3(x + 1)(x - 3)$. Les racines sont $-1$ et $3$, et $a = 3 > 0$ : $f'(x)$ est positif à l’extérieur des racines.
3. **Dresser le tableau** et calculer les valeurs : $f(-1) = 9$ et $f(3) = -23$.

<figure class="fig"><svg viewBox="0 0 366 72" width="366" height="72" font-family="Inter"><rect x="4" y="4" width="358" height="64" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="68.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="362.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="90.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="174.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="258.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">3</text><text x="342.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="37.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="400">f′(x)</text><text x="132.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">+</text><line x1="174.0" y1="36.0" x2="174.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="174.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="216.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">−</text><line x1="258.0" y1="36.0" x2="258.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="258.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="300.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">+</text></svg></figure>

<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">3</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="176.0" y="76.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">9</text><text x="260.0" y="116.8" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−23</text><line x1="99.0" y1="114.1" x2="159.7" y2="80.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="162.4,79.1 155.4,79.7 158.1,84.6" fill="#2F5BFF"/><line x1="190.1" y1="78.2" x2="236.7" y2="100.6" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="239.4,101.9 234.9,96.6 232.4,101.7" fill="#2F5BFF"/><line x1="279.0" y1="99.2" x2="334.8" y2="62.1" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="337.3,60.4 330.4,61.6 333.6,66.3" fill="#2F5BFF"/></svg></figure>

:::

::: attention
Pour les variations de $f$, c’est le signe de $f'(x)$ qui compte, pas le signe de $f(x)$.
:::

### 2. Extremum

::: def
$f$ admet un **maximum local** en $c$ si $f(x) \leqslant f(c)$ pour tout $x$ assez proche de $c$. Elle admet un **minimum local** en $c$ si $f(x) \geqslant f(c)$ pour tout $x$ assez proche de $c$. Un **extremum local** est un maximum ou un minimum local.
:::

::: prop
$f$ est dérivable sur un intervalle ouvert $I$ et $c$ est un réel de $I$.
- Si $f$ a un extremum local en $c$, alors $f'(c) = 0$.
- Si $f'$ s’annule en $c$ **en changeant de signe**, alors $f$ a un extremum local en $c$.
:::

::: attention
$f'(c) = 0$ ne suffit pas. Pour $f(x) = x^3$, $f'(0) = 0$ mais $f'(x) = 3x^2$ ne change pas de signe : la fonction cube est strictement croissante, elle n’a pas d’extremum en $0$.
:::

::: exemple Fonction du second degré
$f(x) = ax^2 + bx + c$ a pour dérivée $f'(x) = 2ax + b$, qui s’annule en changeant de signe en $-\dfrac{b}{2a}$. On retrouve que l’extremum est atteint en $-\dfrac{b}{2a}$.
:::

### 3. Applications

::: methode Démontrer une inégalité
Pour démontrer que $f(x) \geqslant g(x)$ sur $I$ :
1. On pose $d(x) = f(x) - g(x)$.
2. On étudie les variations de $d$ avec sa dérivée.
3. On montre que le minimum de $d$ est positif ou nul.

Cette méthode donne aussi la **position relative** des courbes de $f$ et de $g$.
:::

::: methode Résoudre un problème d’optimisation
1. On choisit la variable $x$ et on précise l’intervalle dans lequel elle varie.
2. On exprime la quantité à optimiser en fonction de $x$.
3. On dérive, on étudie le signe de la dérivée, on dresse le tableau de variations.
4. On répond par une phrase, avec les unités.
:::

### 4. Fonctions paires et fonctions impaires

::: def
$f$ est définie sur un ensemble $D$ symétrique par rapport à $0$ : si $x \in D$, alors $-x \in D$.
- $f$ est **paire** si, pour tout $x$ de $D$, $f(-x) = f(x)$.
- $f$ est **impaire** si, pour tout $x$ de $D$, $f(-x) = -f(x)$.
:::

::: prop
Dans un repère orthogonal :
- la courbe d’une fonction paire est symétrique par rapport à l’**axe des ordonnées** ;
- la courbe d’une fonction impaire est symétrique par rapport à l’**origine** du repère.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 194 198" width="194" height="198" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="41.0" y1="12.0" x2="41.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="68.0" y1="12.0" x2="68.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="95.0" y1="12.0" x2="95.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="122.0" y1="12.0" x2="122.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="149.0" y1="12.0" x2="149.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="176.0" y1="12.0" x2="176.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="174.0" x2="176.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="147.0" x2="176.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="120.0" x2="176.0" y2="120.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="93.0" x2="176.0" y2="93.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="66.0" x2="176.0" y2="66.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="39.0" x2="176.0" y2="39.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="176.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="120.0" x2="185.0" y2="120.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="95.0" y1="174.0" x2="95.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M180.0 116.0L186.0 120.0L180.0 124.0M91.0 8.0L95.0 2.0L99.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="34.6,12.0 34.9,13.3 35.6,16.3 36.3,19.3 37.0,22.2 37.6,25.1 38.3,27.9 39.0,30.7 39.7,33.5 40.3,36.3 41.0,39.0 41.7,41.7 42.4,44.3 43.0,46.9 43.7,49.5 44.4,52.1 45.0,54.6 45.7,57.1 46.4,59.5 47.1,61.9 47.8,64.3 48.4,66.7 49.1,69.0 49.8,71.2 50.5,73.5 51.1,75.7 51.8,77.9 52.5,80.0 53.1,82.1 53.8,84.2 54.5,86.2 55.2,88.3 55.9,90.2 56.5,92.2 57.2,94.1 57.9,96.0 58.5,97.8 59.2,99.6 59.9,101.4 60.6,103.1 61.2,104.8 61.9,106.5 62.6,108.1 63.3,109.7 64.0,111.3 64.6,112.8 65.3,114.3 66.0,115.8 66.7,117.2 67.3,118.6 68.0,120.0 68.7,121.3 69.3,122.6 70.0,123.9 70.7,125.1 71.4,126.3 72.0,127.5 72.7,128.6 73.4,129.7 74.1,130.8 74.8,131.8 75.4,132.8 76.1,133.8 76.8,134.7 77.5,135.6 78.1,136.5 78.8,137.3 79.5,138.1 80.2,138.8 80.8,139.6 81.5,140.2 82.2,140.9 82.8,141.5 83.5,142.1 84.2,142.7 84.9,143.2 85.5,143.7 86.2,144.1 86.9,144.6 87.6,145.0 88.2,145.3 88.9,145.6 89.6,145.9 90.3,146.2 91.0,146.4 91.6,146.6 92.3,146.7 93.0,146.8 93.7,146.9 94.3,147.0 95.0,147.0 95.7,147.0 96.3,146.9 97.0,146.8 97.7,146.7 98.4,146.6 99.0,146.4 99.7,146.2 100.4,145.9 101.1,145.6 101.8,145.3 102.4,145.0 103.1,144.6 103.8,144.1 104.5,143.7 105.1,143.2 105.8,142.7 106.5,142.1 107.2,141.5 107.8,140.9 108.5,140.2 109.2,139.6 109.8,138.8 110.5,138.1 111.2,137.3 111.9,136.5 112.5,135.6 113.2,134.7 113.9,133.8 114.6,132.8 115.2,131.8 115.9,130.8 116.6,129.7 117.3,128.6 118.0,127.5 118.6,126.3 119.3,125.1 120.0,123.9 120.7,122.6 121.3,121.3 122.0,120.0 122.7,118.6 123.3,117.2 124.0,115.8 124.7,114.3 125.4,112.8 126.1,111.3 126.7,109.7 127.4,108.1 128.1,106.5 128.8,104.8 129.4,103.1 130.1,101.4 130.8,99.6 131.4,97.8 132.1,96.0 132.8,94.1 133.5,92.2 134.2,90.2 134.8,88.3 135.5,86.2 136.2,84.2 136.8,82.1 137.5,80.0 138.2,77.9 138.9,75.7 139.6,73.5 140.2,71.2 140.9,69.0 141.6,66.7 142.2,64.3 142.9,61.9 143.6,59.5 144.3,57.1 144.9,54.6 145.6,52.1 146.3,49.5 147.0,46.9 147.7,44.3 148.3,41.7 149.0,39.0 149.7,36.3 150.3,33.5 151.0,30.7 151.7,27.9 152.4,25.1 153.1,22.2 153.7,19.3 154.4,16.3 155.1,13.3 155.4,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="54.5" y1="86.2" x2="135.5" y2="86.2" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="134.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="41.0" y="134.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="61.0" y="134.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="126.0" y="134.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="149.0" y="134.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="176.0" y="134.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="178.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="101.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="97.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="70.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="43.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="134.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="135.5" cy="86.2" r="3.4" fill="#0A0F1F"/><circle cx="54.5" cy="86.2" r="3.4" fill="#0A0F1F"/></svg><figcaption>Fonction paire</figcaption></figure><figure class="fig"><svg viewBox="0 0 194 198" width="194" height="198" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="41.0" y1="12.0" x2="41.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="68.0" y1="12.0" x2="68.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="95.0" y1="12.0" x2="95.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="122.0" y1="12.0" x2="122.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="149.0" y1="12.0" x2="149.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="176.0" y1="12.0" x2="176.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="174.0" x2="176.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="147.0" x2="176.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="120.0" x2="176.0" y2="120.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="93.0" x2="176.0" y2="93.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="66.0" x2="176.0" y2="66.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="39.0" x2="176.0" y2="39.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="176.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="93.0" x2="185.0" y2="93.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="95.0" y1="174.0" x2="95.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M180.0 89.0L186.0 93.0L180.0 97.0M91.0 8.0L95.0 2.0L99.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="31.4,174.0 31.5,173.0 32.2,168.5 32.9,164.1 33.6,159.8 34.2,155.6 34.9,151.6 35.6,147.6 36.3,143.8 37.0,140.1 37.6,136.5 38.3,133.0 39.0,129.6 39.7,126.3 40.3,123.1 41.0,120.0 41.7,117.0 42.4,114.1 43.0,111.3 43.7,108.6 44.4,106.1 45.0,103.6 45.7,101.1 46.4,98.8 47.1,96.6 47.8,94.5 48.4,92.4 49.1,90.5 49.8,88.6 50.5,86.8 51.1,85.1 51.8,83.5 52.5,82.0 53.1,80.5 53.8,79.1 54.5,77.8 55.2,76.6 55.9,75.4 56.5,74.4 57.2,73.3 57.9,72.4 58.5,71.5 59.2,70.7 59.9,70.0 60.6,69.3 61.2,68.7 61.9,68.2 62.6,67.7 63.3,67.3 64.0,67.0 64.6,66.7 65.3,66.4 66.0,66.2 66.7,66.1 67.3,66.0 68.0,66.0 68.7,66.0 69.3,66.1 70.0,66.2 70.7,66.4 71.4,66.6 72.0,66.9 72.7,67.2 73.4,67.5 74.1,67.9 74.8,68.3 75.4,68.8 76.1,69.3 76.8,69.8 77.5,70.4 78.1,71.0 78.8,71.6 79.5,72.3 80.2,73.0 80.8,73.7 81.5,74.4 82.2,75.2 82.8,76.0 83.5,76.8 84.2,77.7 84.9,78.5 85.5,79.4 86.2,80.3 86.9,81.2 87.6,82.1 88.2,83.1 88.9,84.0 89.6,85.0 90.3,86.0 91.0,87.0 91.6,88.0 92.3,89.0 93.0,90.0 93.7,91.0 94.3,92.0 95.0,93.0 95.7,94.0 96.3,95.0 97.0,96.0 97.7,97.0 98.4,98.0 99.0,99.0 99.7,100.0 100.4,101.0 101.1,102.0 101.8,102.9 102.4,103.9 103.1,104.8 103.8,105.7 104.5,106.6 105.1,107.5 105.8,108.3 106.5,109.2 107.2,110.0 107.8,110.8 108.5,111.6 109.2,112.3 109.8,113.0 110.5,113.7 111.2,114.4 111.9,115.0 112.5,115.6 113.2,116.2 113.9,116.7 114.6,117.2 115.2,117.7 115.9,118.1 116.6,118.5 117.3,118.8 118.0,119.1 118.6,119.4 119.3,119.6 120.0,119.8 120.7,119.9 121.3,120.0 122.0,120.0 122.7,120.0 123.3,119.9 124.0,119.8 124.7,119.6 125.4,119.3 126.1,119.0 126.7,118.7 127.4,118.3 128.1,117.8 128.8,117.3 129.4,116.7 130.1,116.0 130.8,115.3 131.4,114.5 132.1,113.6 132.8,112.7 133.5,111.6 134.2,110.6 134.8,109.4 135.5,108.2 136.2,106.9 136.8,105.5 137.5,104.0 138.2,102.5 138.9,100.9 139.6,99.2 140.2,97.4 140.9,95.5 141.6,93.6 142.2,91.5 142.9,89.4 143.6,87.2 144.3,84.9 144.9,82.4 145.6,79.9 146.3,77.4 147.0,74.7 147.7,71.9 148.3,69.0 149.0,66.0 149.7,62.9 150.3,59.7 151.0,56.4 151.7,53.0 152.4,49.5 153.1,45.9 153.7,42.2 154.4,38.4 155.1,34.4 155.8,30.4 156.4,26.2 157.1,21.9 157.8,17.5 158.4,13.0 158.6,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="41.0" y1="120.0" x2="149.0" y2="66.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="107.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="34.0" y="107.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="87.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="107.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="149.0" y="107.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="176.0" y="107.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="178.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="124.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="70.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="43.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="90.0" y="113.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="149.0" cy="66.0" r="3.4" fill="#0A0F1F"/><circle cx="41.0" cy="120.0" r="3.4" fill="#0A0F1F"/></svg><figcaption>Fonction impaire</figcaption></figure></div>


::: exemple
- Paires : $x \mapsto x^2$, $x \mapsto |x|$, $x \mapsto 3x^4 - x^2 + 5$.
- Impaires : $x \mapsto x^3$, $x \mapsto \dfrac{1}{x}$, $x \mapsto 2x^3 - x$.
- Ni paire ni impaire : $f(x) = x^2 + x$. En effet, $f(1) = 2$ et $f(-1) = 0$ : $f(-1)$ n’est égal ni à $f(1)$, ni à $-f(1)$.
:::

::: astuce
Si $f$ est paire ou impaire, on peut l’étudier seulement pour $x \geqslant 0$, puis compléter par symétrie.
:::

## Exercices

### Niveau 1 · Du signe aux variations

#### Exercice Lire un tableau {Échauffement}
Voici le signe de la dérivée d’une fonction $f$ définie sur $[-5 \,;\, 6]$.

<figure class="fig"><svg viewBox="0 0 366 72" width="366" height="72" font-family="Inter"><rect x="4" y="4" width="358" height="64" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="100.0" y1="4.0" x2="100.0" y2="68.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="362.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="52.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="120.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−5</text><text x="194.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−2</text><text x="268.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">3</text><text x="342.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">6</text><text x="52.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="400">f′(x)</text><text x="157.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">−</text><line x1="194.0" y1="36.0" x2="194.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="194.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="231.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">+</text><line x1="268.0" y1="36.0" x2="268.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="268.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="305.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">−</text></svg></figure>


1. Donner les variations de $f$.
2. En quelles valeurs $f$ a-t-elle un extremum local ? Préciser si c’est un minimum ou un maximum.
3. Peut-on comparer $f(0)$ et $f(2)$ ? Et $f(-4)$ et $f(5)$ ?

::: corrige
1. $f$ est décroissante sur $[-5 \,;\, -2]$, croissante sur $[-2 \,;\, 3]$ et décroissante sur $[3 \,;\, 6]$.
2. Un minimum local en $-2$ et un maximum local en $3$.
3. $0$ et $2$ sont dans $[-2 \,;\, 3]$, où $f$ est strictement croissante : $f(0) < f(2)$. On ne peut pas comparer $f(-4)$ et $f(5)$ : ces nombres sont dans des intervalles différents.
:::

#### Exercice De la dérivée au tableau {Échauffement}
Étudier les variations de $f$ sur $\mathbb{R}$.
1. $f(x) = x^2 - 8x + 3$
2. $f(x) = -3x^2 + 6x + 1$

::: corrige
1. $f'(x) = 2x - 8$. $f'(x) > 0$ équivaut à $x > 4$. $f$ est décroissante sur $]-\infty \,;\, 4]$, puis croissante sur $[4 \,;\, +\infty[$. Son minimum est $f(4) = -13$.
2. $f'(x) = -6x + 6$. $f'(x) > 0$ équivaut à $x < 1$. $f$ est croissante sur $]-\infty \,;\, 1]$, puis décroissante sur $[1 \,;\, +\infty[$. Son maximum est $f(1) = 4$.
:::

#### Exercice Fonctions du troisième degré
Étudier les variations de $f$ sur $\mathbb{R}$ et dresser son tableau de variations.
1. $f(x) = x^3 - 12x + 2$
2. $f(x) = -x^3 + 6x^2$
3. $f(x) = x^3 + 3x + 1$

::: corrige
1. $f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2)$, positif à l’extérieur des racines. $f(-2) = 18$ et $f(2) = -14$.

<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−2</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="176.0" y="73.4" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">18</text><text x="260.0" y="116.8" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−14</text><line x1="98.9" y1="113.9" x2="156.9" y2="79.7" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="159.5,78.2 152.5,79.0 155.4,83.9" fill="#2F5BFF"/><line x1="193.1" y1="77.2" x2="237.1" y2="100.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="239.7,101.3 235.4,95.9 232.8,100.9" fill="#2F5BFF"/><line x1="279.0" y1="99.2" x2="334.8" y2="62.1" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="337.3,60.4 330.4,61.6 333.6,66.3" fill="#2F5BFF"/></svg></figure>


2. $f'(x) = -3x^2 + 12x = -3x(x - 4)$, positif entre $0$ et $4$. $f(0) = 0$ et $f(4) = 32$.

<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">4</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="176.0" y="116.8" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="260.0" y="73.4" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">32</text><line x1="98.7" y1="60.4" x2="160.5" y2="101.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="163.0,103.2 159.3,97.3 156.1,102.0" fill="#2F5BFF"/><line x1="189.9" y1="104.6" x2="240.3" y2="78.6" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="242.9,77.2 236.0,77.6 238.6,82.7" fill="#2F5BFF"/><line x1="276.5" y1="78.2" x2="334.5" y2="112.4" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="337.1,113.9 333.1,108.2 330.2,113.1" fill="#2F5BFF"/></svg></figure>


3. $f'(x) = 3x^2 + 3 > 0$ pour tout réel $x$ : $f$ est strictement croissante sur $\mathbb{R}$.

<figure class="fig"><svg viewBox="0 0 278 132" width="278" height="132" font-family="Inter"><rect x="4" y="4" width="270" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="274.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="252.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><line x1="99.5" y1="115.1" x2="241.7" y2="60.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="244.5,58.9 237.5,58.5 239.6,63.9" fill="#2F5BFF"/></svg></figure>

:::

#### Exercice Associer courbe et dérivée
La courbe d’une fonction $f$ est tracée ci-dessous.

<figure class="fig"><svg viewBox="0 0 256 260" width="256" height="260" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="46.0" y1="12.0" x2="46.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="78.0" y1="12.0" x2="78.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="110.0" y1="12.0" x2="110.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="142.0" y1="12.0" x2="142.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="174.0" y1="12.0" x2="174.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="12.0" x2="206.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="238.0" y1="12.0" x2="238.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="236.0" x2="238.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="204.0" x2="238.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="172.0" x2="238.0" y2="172.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="140.0" x2="238.0" y2="140.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="108.0" x2="238.0" y2="108.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="76.0" x2="238.0" y2="76.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="44.0" x2="238.0" y2="44.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="238.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="140.0" x2="247.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="110.0" y1="236.0" x2="110.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M242.0 136.0L248.0 140.0L242.0 144.0M106.0 8.0L110.0 2.0L114.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,204.0 14.9,199.8 15.9,195.8 16.8,191.8 17.7,187.8 18.7,184.0 19.6,180.2 20.5,176.6 21.5,173.0 22.4,169.4 23.3,166.0 24.3,162.6 25.2,159.3 26.1,156.1 27.1,152.9 28.0,149.9 28.9,146.8 29.9,143.9 30.8,141.1 31.7,138.3 32.7,135.5 33.6,132.9 34.5,130.3 35.5,127.8 36.4,125.3 37.3,123.0 38.3,120.7 39.2,118.4 40.1,116.2 41.1,114.1 42.0,112.1 42.9,110.1 43.9,108.2 44.8,106.3 45.7,104.5 46.7,102.8 47.6,101.1 48.5,99.5 49.5,97.9 50.4,96.4 51.3,95.0 52.3,93.6 53.2,92.3 54.1,91.0 55.1,89.8 56.0,88.6 56.9,87.5 57.9,86.5 58.8,85.5 59.7,84.6 60.7,83.7 61.6,82.8 62.5,82.1 63.5,81.3 64.4,80.6 65.3,80.0 66.3,79.4 67.2,78.9 68.1,78.4 69.1,78.0 70.0,77.6 70.9,77.2 71.9,76.9 72.8,76.7 73.7,76.4 74.7,76.3 75.6,76.1 76.5,76.1 77.5,76.0 78.4,76.0 79.3,76.0 80.3,76.1 81.2,76.2 82.1,76.4 83.1,76.6 84.0,76.8 84.9,77.1 85.9,77.4 86.8,77.7 87.7,78.1 88.7,78.5 89.6,79.0 90.5,79.4 91.5,80.0 92.4,80.5 93.3,81.1 94.3,81.7 95.2,82.3 96.1,83.0 97.1,83.7 98.0,84.4 98.9,85.2 99.9,85.9 100.8,86.7 101.7,87.6 102.7,88.4 103.6,89.3 104.5,90.2 105.5,91.2 106.4,92.1 107.3,93.1 108.3,94.1 109.2,95.1 110.1,96.2 111.1,97.2 112.0,98.3 112.9,99.4 113.9,100.5 114.8,101.7 115.7,102.8 116.7,104.0 117.6,105.2 118.5,106.4 119.5,107.6 120.4,108.8 121.3,110.1 122.3,111.3 123.2,112.6 124.1,113.9 125.1,115.2 126.0,116.5 126.9,117.8 127.9,119.1 128.8,120.5 129.7,121.8 130.7,123.2 131.6,124.5 132.5,125.9 133.5,127.3 134.4,128.7 135.3,130.0 136.3,131.4 137.2,132.8 138.1,134.2 139.1,135.6 140.0,137.0 140.9,138.4 141.9,139.8 142.8,141.2 143.7,142.6 144.7,144.0 145.6,145.4 146.5,146.8 147.5,148.2 148.4,149.6 149.3,151.0 150.3,152.3 151.2,153.7 152.1,155.1 153.1,156.4 154.0,157.8 154.9,159.1 155.9,160.5 156.8,161.8 157.7,163.1 158.7,164.4 159.6,165.7 160.5,167.0 161.5,168.3 162.4,169.6 163.3,170.8 164.3,172.1 165.2,173.3 166.1,174.5 167.1,175.7 168.0,176.9 168.9,178.0 169.9,179.2 170.8,180.3 171.7,181.4 172.7,182.5 173.6,183.5 174.5,184.6 175.5,185.6 176.4,186.6 177.3,187.6 178.3,188.6 179.2,189.5 180.1,190.4 181.1,191.3 182.0,192.2 182.9,193.0 183.9,193.8 184.8,194.6 185.7,195.4 186.7,196.1 187.6,196.8 188.5,197.5 189.5,198.1 190.4,198.8 191.3,199.3 192.3,199.9 193.2,200.4 194.1,200.9 195.1,201.4 196.0,201.8 196.9,202.2 197.9,202.5 198.8,202.8 199.7,203.1 200.7,203.4 201.6,203.6 202.5,203.7 203.5,203.9 204.4,203.9 205.3,204.0 206.3,204.0 207.2,204.0 208.1,203.9 209.1,203.8 210.0,203.6 210.9,203.4 211.9,203.2 212.8,202.9 213.7,202.5 214.7,202.2 215.6,201.7 216.5,201.3 217.5,200.7 218.4,200.2 219.3,199.5 220.3,198.9 221.2,198.2 222.1,197.4 223.1,196.6 224.0,195.7 224.9,194.8 225.9,193.8 226.8,192.8 227.7,191.7 228.7,190.5 229.6,189.3 230.5,188.1 231.5,186.8 232.4,185.4 233.3,184.0 234.3,182.5 235.2,181.0 236.1,179.4 237.1,177.7 238.0,176.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="154.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="154.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="78.0" y="154.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="138.0" y="154.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="174.0" y="154.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="206.0" y="154.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="238.0" y="154.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="112.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="80.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="48.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="154.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="78.0" cy="76.0" r="3.4" fill="#0A0F1F"/><circle cx="206.0" cy="204.0" r="3.4" fill="#0A0F1F"/></svg></figure>


1. Résoudre graphiquement $f'(x) = 0$.
2. Dresser le tableau de signes de $f'(x)$ sur $[-3 \,;\, 4]$.
3. L’une de ces trois fonctions est la dérivée de $f$. Laquelle ? Justifier.
   a. $x \mapsto \dfrac{3}{8}(x + 1)(x - 3)$
   b. $x \mapsto -\dfrac{3}{8}(x + 1)(x - 3)$
   c. $x \mapsto \dfrac{3}{8}(x - 1)(x + 3)$

::: corrige
1. Les tangentes sont horizontales aux points d’abscisses $-1$ et $3$ : $S = \{-1 \,;\, 3\}$.
2. $f$ est croissante, puis décroissante, puis croissante :

<figure class="fig"><svg viewBox="0 0 366 72" width="366" height="72" font-family="Inter"><rect x="4" y="4" width="358" height="64" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="100.0" y1="4.0" x2="100.0" y2="68.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="362.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="52.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="120.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−3</text><text x="194.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="268.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">3</text><text x="342.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">4</text><text x="52.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="400">f′(x)</text><text x="157.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">+</text><line x1="194.0" y1="36.0" x2="194.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="194.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="231.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">−</text><line x1="268.0" y1="36.0" x2="268.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="268.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="305.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">+</text></svg></figure>


3. C’est la fonction a. Les fonctions a. et b. s’annulent en $-1$ et en $3$, mais $f'(x)$ doit être positif à l’extérieur des racines, donc le coefficient de $x^2$ est positif. La fonction c. s’annule en $1$ et en $-3$ : elle ne convient pas.
:::

### Niveau 2 · Quotients, extremums, inégalités

#### Exercice Fonctions avec un quotient {Échauffement}
Étudier les variations de $f$ sur l’intervalle donné.
1. $f(x) = \dfrac{2x - 1}{x + 3}$ sur $]-3 \,;\, +\infty[$
2. $f(x) = x + \dfrac{9}{x}$ sur $]0 \,;\, +\infty[$
3. $f(x) = \dfrac{x}{x^2 + 4}$ sur $\mathbb{R}$

::: corrige
1. $f'(x) = \dfrac{2(x + 3) - (2x - 1)}{(x + 3)^2} = \dfrac{7}{(x + 3)^2} > 0$ : $f$ est strictement croissante sur $]-3 \,;\, +\infty[$.
2. $f'(x) = 1 - \dfrac{9}{x^2} = \dfrac{(x - 3)(x + 3)}{x^2}$. Pour $x > 0$, elle a le signe de $x - 3$ : $f$ est décroissante sur $]0 \,;\, 3]$, puis croissante sur $[3 \,;\, +\infty[$. Son minimum est $f(3) = 6$.
3. $f'(x) = \dfrac{x^2 + 4 - 2x^2}{(x^2 + 4)^2} = \dfrac{4 - x^2}{(x^2 + 4)^2}$, du signe de $4 - x^2$ : positif entre $-2$ et $2$. $f$ est décroissante sur $]-\infty \,;\, -2]$, croissante sur $[-2 \,;\, 2]$ et décroissante sur $[2 \,;\, +\infty[$. $f(-2) = -\dfrac{1}{4}$ et $f(2) = \dfrac{1}{4}$.
:::

#### Exercice Sur un intervalle fermé
$f(x) = 2x^3 - 3x^2 - 12x + 5$ sur $[-2 \,;\, 4]$.
1. Dresser le tableau de variations de $f$ sur $[-2 \,;\, 4]$.
2. Donner le maximum et le minimum de $f$ sur cet intervalle.
3. Combien l’équation $f(x) = 0$ semble-t-elle avoir de solutions dans $[-2 \,;\, 4]$ ? Expliquer avec le tableau.

::: corrige
1. $f'(x) = 6x^2 - 6x - 12 = 6(x + 1)(x - 2)$. $f(-2) = 1$, $f(-1) = 12$, $f(2) = -15$ et $f(4) = 37$.

<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−2</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">4</text><text x="92.0" y="104.4" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><text x="176.0" y="82.7" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">12</text><text x="260.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−15</text><text x="344.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">37</text><line x1="107.1" y1="95.5" x2="154.5" y2="83.3" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="157.4,82.5 150.5,81.3 151.9,86.9" fill="#2F5BFF"/><line x1="193.3" y1="86.0" x2="236.7" y2="106.8" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="239.4,108.1 234.9,102.8 232.4,107.9" fill="#2F5BFF"/><line x1="278.3" y1="104.5" x2="326.1" y2="69.2" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="328.6,67.4 321.7,68.9 325.1,73.5" fill="#2F5BFF"/></svg></figure>


2. Le maximum est $37$, atteint en $4$. Le minimum est $-15$, atteint en $2$.
3. Sur $[-2 \,;\, -1]$, $f(x) \geqslant 1$ : pas de solution. Sur $[-1 \,;\, 2]$, $f$ décroît de $12$ à $-15$ : la courbe coupe l’axe une fois. Sur $[2 \,;\, 4]$, $f$ croît de $-15$ à $37$ : elle le coupe encore une fois. Il semble y avoir $2$ solutions.
:::

#### Exercice Démontrer une inégalité
1. Étudier les variations de $d(x) = x^3 - 3x + 2$ sur $[0 \,;\, +\infty[$.
2. En déduire que, pour tout $x \geqslant 0$, $x^3 \geqslant 3x - 2$.
3. Que peut-on dire de la position de la courbe de la fonction cube et de la droite d’équation $y = 3x - 2$ sur $[0 \,;\, +\infty[$ ?

::: corrige
1. $d'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$, du signe de $x - 1$ pour $x \geqslant 0$. $d$ est décroissante sur $[0 \,;\, 1]$, puis croissante sur $[1 \,;\, +\infty[$. Son minimum est $d(1) = 0$.
2. $d(x) \geqslant 0$ pour tout $x \geqslant 0$, donc $x^3 - (3x - 2) \geqslant 0$.
3. La courbe est au-dessus de la droite, et elle la touche au point d’abscisse $1$. (C’est la tangente en ce point.)
:::

#### Exercice Reconnaître une fonction constante
$f(x) = (x + 1)^2 - (x - 1)^2 - 4x$.
1. Calculer $f'(x)$ après avoir développé les carrés, sans réduire. Que peut-on en déduire pour $f$ ?
2. Calculer $f(0)$ et conclure.

::: corrige
1. $f(x) = x^2 + 2x + 1 - (x^2 - 2x + 1) - 4x$, donc $f'(x) = 2x + 2 - (2x - 2) - 4 = 0$. La fonction $f$ est constante sur $\mathbb{R}$.
2. $f(0) = 1 - 1 - 0 = 0$, donc $f(x) = 0$ pour tout réel $x$. On a démontré que $(x+1)^2 - (x-1)^2 = 4x$.
:::

### Niveau 3 · Parité

#### Exercice Paire, impaire ou ni l’une ni l’autre ? {Échauffement}
Étudier la parité de $f$.
1. $f(x) = x^4 - 3x^2$ sur $\mathbb{R}$
2. $f(x) = x^3 + 5x$ sur $\mathbb{R}$
3. $f(x) = x^3 + 1$ sur $\mathbb{R}$
4. $f(x) = \dfrac{x}{x^2 + 1}$ sur $\mathbb{R}$
5. $f(x) = \dfrac{1}{x^2}$ sur $\mathbb{R}$ privé de $0$

::: corrige
1. $f(-x) = (-x)^4 - 3(-x)^2 = x^4 - 3x^2 = f(x)$ : $f$ est paire.
2. $f(-x) = -x^3 - 5x = -f(x)$ : $f$ est impaire.
3. $f(1) = 2$ et $f(-1) = 0$ : $f$ n’est ni paire, ni impaire.
4. $f(-x) = \dfrac{-x}{x^2 + 1} = -f(x)$ : $f$ est impaire.
5. $f(-x) = \dfrac{1}{(-x)^2} = \dfrac{1}{x^2} = f(x)$ : $f$ est paire.
:::

#### Exercice Compléter par symétrie
On connaît une fonction $f$ définie sur $[-4 \,;\, 4]$ seulement pour $x \geqslant 0$ : elle est croissante sur $[0 \,;\, 2]$, décroissante sur $[2 \,;\, 4]$, $f(0) = 0$, $f(2) = 3$ et $f(4) = 1$.
1. Dresser le tableau de variations de $f$ sur $[-4 \,;\, 4]$ si $f$ est paire.
2. Même question si $f$ est impaire.

::: corrige
1. La courbe est symétrique par rapport à l’axe des ordonnées :

<figure class="fig"><svg viewBox="0 0 382 132" width="382" height="132" font-family="Inter"><rect x="4" y="4" width="374" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="378.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−4</text><text x="158.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−2</text><text x="224.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="290.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="356.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">4</text><text x="92.0" y="98.2" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><text x="158.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">3</text><text x="224.0" y="119.9" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="290.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">3</text><text x="356.0" y="98.2" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><line x1="105.6" y1="85.5" x2="141.8" y2="65.1" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="144.4,63.7 137.4,64.3 140.2,69.3" fill="#2F5BFF"/><line x1="169.6" y1="66.4" x2="210.1" y2="102.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="212.4,104.5 209.5,98.1 205.7,102.4" fill="#2F5BFF"/><line x1="235.6" y1="104.5" x2="276.1" y2="68.4" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="278.4,66.4 271.7,68.5 275.5,72.8" fill="#2F5BFF"/><line x1="303.6" y1="63.7" x2="339.8" y2="84.1" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="342.4,85.5 338.2,79.9 335.4,84.9" fill="#2F5BFF"/></svg></figure>


2. La courbe est symétrique par rapport à l’origine :

<figure class="fig"><svg viewBox="0 0 382 132" width="382" height="132" font-family="Inter"><rect x="4" y="4" width="374" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="378.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−4</text><text x="158.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−2</text><text x="224.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="290.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="356.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">4</text><text x="92.0" y="101.3" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1</text><text x="158.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−3</text><text x="224.0" y="92.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="290.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">3</text><text x="356.0" y="82.7" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><line x1="110.2" y1="102.3" x2="136.9" y2="111.1" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="139.8,112.0 134.6,107.3 132.8,112.7" fill="#2F5BFF"/><line x1="175.4" y1="109.8" x2="207.2" y2="94.9" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="209.9,93.6 202.9,93.8 205.3,98.9" fill="#2F5BFF"/><line x1="238.1" y1="80.4" x2="273.2" y2="63.9" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="275.9,62.6 268.9,62.8 271.3,67.9" fill="#2F5BFF"/><line x1="304.8" y1="60.9" x2="338.3" y2="71.9" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="341.2,72.8 336.0,68.1 334.2,73.5" fill="#2F5BFF"/></svg></figure>

:::

#### Exercice Une étude complète
$f(x) = x^4 - 8x^2 + 3$ sur $\mathbb{R}$.
1. Montrer que $f$ est paire.
2. Montrer que $f'(x) = 4x(x - 2)(x + 2)$.
3. Étudier les variations de $f$ sur $[0 \,;\, +\infty[$, puis dresser son tableau de variations sur $\mathbb{R}$.
4. Quel est le minimum de $f$ sur $\mathbb{R}$ ? Pour quelles valeurs est-il atteint ?

::: corrige
1. $f(-x) = (-x)^4 - 8(-x)^2 + 3 = x^4 - 8x^2 + 3 = f(x)$
2. $f'(x) = 4x^3 - 16x = 4x(x^2 - 4) = 4x(x - 2)(x + 2)$
3. Pour $x \geqslant 0$, $4x \geqslant 0$ et $x + 2 > 0$ : $f'(x)$ a le signe de $x - 2$ pour $x > 0$. $f$ est décroissante sur $[0 \,;\, 2]$, puis croissante sur $[2 \,;\, +\infty[$. $f(0) = 3$ et $f(2) = 16 - 32 + 3 = -13$. On complète par symétrie :

<figure class="fig"><svg viewBox="0 0 382 132" width="382" height="132" font-family="Inter"><rect x="4" y="4" width="374" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="378.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="158.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−2</text><text x="224.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="290.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="356.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="158.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−13</text><text x="224.0" y="85.8" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">3</text><text x="290.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−13</text><line x1="97.8" y1="61.5" x2="139.2" y2="100.3" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="141.4,102.4 138.7,95.9 134.8,100.1" fill="#2F5BFF"/><line x1="177.9" y1="106.8" x2="207.8" y2="89.9" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="210.4,88.5 203.4,89.1 206.2,94.1" fill="#2F5BFF"/><line x1="237.6" y1="88.5" x2="267.5" y2="105.3" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="270.1,106.8 266.0,101.2 263.2,106.2" fill="#2F5BFF"/><line x1="306.6" y1="102.4" x2="348.0" y2="63.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="350.2,61.5 343.6,63.8 347.5,67.9" fill="#2F5BFF"/></svg></figure>


4. Le minimum est $-13$, atteint en $-2$ et en $2$.
:::

### Niveau 4 · Optimisation et problèmes

#### Exercice La boîte sans couvercle
Dans une feuille carrée de $18$ cm de côté, on découpe un carré de côté $x$ dans chaque coin, puis on plie pour obtenir une boîte sans couvercle.

<figure class="fig"><svg viewBox="0 0 230 200" width="230" height="200" font-family="Inter"><rect x="20.0" y="14.0" width="170.0" height="170.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><rect x="20.0" y="14.0" width="38.0" height="38.0" fill="#FFE3DE" stroke="#0A0F1F" stroke-width="1.7"/><rect x="152.0" y="14.0" width="38.0" height="38.0" fill="#FFE3DE" stroke="#0A0F1F" stroke-width="1.7"/><rect x="20.0" y="146.0" width="38.0" height="38.0" fill="#FFE3DE" stroke="#0A0F1F" stroke-width="1.7"/><rect x="152.0" y="146.0" width="38.0" height="38.0" fill="#FFE3DE" stroke="#0A0F1F" stroke-width="1.7"/><line x1="58.0" y1="52.0" x2="152.0" y2="52.0" stroke="#2F5BFF" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="152.0" y1="52.0" x2="152.0" y2="146.0" stroke="#2F5BFF" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="152.0" y1="146.0" x2="58.0" y2="146.0" stroke="#2F5BFF" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="58.0" y1="146.0" x2="58.0" y2="52.0" stroke="#2F5BFF" stroke-width="1.6" stroke-dasharray="5 4"/><text x="39.0" y="10.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="105.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="400">fond</text><text x="213" y="104.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">18 cm</text></svg></figure>


1. Dans quel intervalle varie $x$ ?
2. Montrer que le volume de la boîte, en cm³, est $V(x) = 4x^3 - 72x^2 + 324x$.
3. Étudier les variations de $V$ sur cet intervalle.
4. Pour quelle valeur de $x$ le volume est-il maximal ? Quel est ce volume ?

::: corrige
1. On enlève deux carrés sur chaque côté : $2x \leqslant 18$, donc $x \in [0 \,;\, 9]$.
2. Le fond est un carré de côté $18 - 2x$ et la hauteur est $x$ : $V(x) = x(18 - 2x)^2 = x(324 - 72x + 4x^2) = 4x^3 - 72x^2 + 324x$.
3. $V'(x) = 12x^2 - 144x + 324 = 12(x^2 - 12x + 27) = 12(x - 3)(x - 9)$. Sur $[0 \,;\, 9]$, $V'(x)$ est positif avant $3$ et négatif après. $V$ est croissante sur $[0 \,;\, 3]$, puis décroissante sur $[3 \,;\, 9]$.
4. Le volume est maximal pour $x = 3$ cm : $V(3) = 3 \times 12^2 = 432$ cm³.
:::

#### Exercice La clôture la moins longue
On veut entourer d’une clôture un terrain rectangulaire de $400$ m². On note $x$ la longueur d’un côté, en mètres, avec $x > 0$.
1. Montrer que la longueur de la clôture est $L(x) = 2x + \dfrac{800}{x}$.
2. Étudier les variations de $L$ sur $]0 \,;\, +\infty[$.
3. Quelles dimensions donnent la clôture la plus courte ? Quelle est cette longueur ?

::: corrige
1. L’autre côté mesure $\dfrac{400}{x}$. Le périmètre est $2x + 2 \times \dfrac{400}{x} = 2x + \dfrac{800}{x}$.
2. $L'(x) = 2 - \dfrac{800}{x^2} = \dfrac{2(x^2 - 400)}{x^2} = \dfrac{2(x - 20)(x + 20)}{x^2}$, du signe de $x - 20$. $L$ est décroissante sur $]0 \,;\, 20]$, puis croissante sur $[20 \,;\, +\infty[$.
3. Le minimum est atteint pour $x = 20$. L’autre côté mesure aussi $\dfrac{400}{20} = 20$ m : le terrain est un carré. La clôture mesure $80$ m.
:::

#### Exercice Bénéfice maximal {Bac}
Une entreprise produit chaque jour $x$ kg de miel, avec $x \in [0 \,;\, 30]$. Son bénéfice, en euros, est modélisé par $B(x) = -x^3 + 30x^2 - 108x - 500$.
1. Calculer $B'(x)$ et montrer que $B'(x) = -3(x - 2)(x - 18)$.
2. Dresser le tableau de variations de $B$ sur $[0 \,;\, 30]$.
3. Quelle production donne le bénéfice maximal ? Quel est ce bénéfice ?
4. L’entreprise peut-elle réaliser un bénéfice de $1\,500$ € en un jour ?

::: corrige
1. $B'(x) = -3x^2 + 60x - 108$ et $-3(x - 2)(x - 18) = -3(x^2 - 20x + 36) = -3x^2 + 60x - 108$.
2. $B'(x)$ est positif entre $2$ et $18$. $B(0) = -500$, $B(2) = -604$, $B(18) = 1\,444$ et $B(30) = -3\,740$.

<figure class="fig"><svg viewBox="0 0 383 132" width="383" height="132" font-family="Inter"><rect x="4" y="4" width="375.0" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="379.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">B</text><text x="94.6" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="178.6" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="262.6" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">18</text><text x="346.6" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">30</text><text x="94.6" y="88.9" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−500</text><text x="178.6" y="101.3" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−604</text><text x="262.6" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1 444</text><text x="346.6" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−3 740</text><line x1="120.7" y1="87.8" x2="149.5" y2="92.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="152.5,92.4 146.6,88.7 145.7,94.3" fill="#2F5BFF"/><line x1="202.4" y1="84.9" x2="232.8" y2="70.3" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="235.6,69.0 228.6,69.2 231.0,74.3" fill="#2F5BFF"/><line x1="286.7" y1="73.8" x2="317.2" y2="96.3" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="319.6,98.0 316.1,92.0 312.7,96.5" fill="#2F5BFF"/></svg></figure>




3. $B(18) = -5\,832 + 9\,720 - 1\,944 - 500 = 1\,444$. Le bénéfice maximal est de $1\,444$ €, pour $18$ kg de miel.
4. Non : le maximum de $B$ est $1\,444$, qui est inférieur à $1\,500$.
:::

#### Exercice La méthode de Newton {Algorithmique}
On cherche une valeur approchée de la solution positive de $x^2 - 2 = 0$. On pose $f(x) = x^2 - 2$. On part de $x_0 = 2$. À chaque étape, on remplace la courbe de $f$ par sa tangente au point d’abscisse $x_n$ : $x_{n+1}$ est l’abscisse du point où cette tangente coupe l’axe des abscisses.

<figure class="fig"><svg viewBox="0 0 296 218" width="296" height="218" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="118.0" y1="12.0" x2="118.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="198.0" y1="12.0" x2="198.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="278.0" y1="12.0" x2="278.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="194.0" x2="278.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="168.0" x2="278.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="142.0" x2="278.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="116.0" x2="278.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="90.0" x2="278.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="64.0" x2="278.0" y2="64.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="38.0" x2="278.0" y2="38.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="278.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="142.0" x2="287.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="194.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M282.0 138.0L288.0 142.0L282.0 146.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,194.0 38.9,194.0 39.7,194.0 40.6,194.0 41.5,194.0 42.3,193.9 43.2,193.9 44.1,193.9 44.9,193.8 45.8,193.8 46.7,193.7 47.5,193.6 48.4,193.6 49.3,193.5 50.1,193.4 51.0,193.3 51.9,193.2 52.7,193.1 53.6,193.0 54.5,192.9 55.3,192.8 56.2,192.7 57.1,192.5 57.9,192.4 58.8,192.2 59.7,192.1 60.5,191.9 61.4,191.8 62.3,191.6 63.1,191.4 64.0,191.3 64.9,191.1 65.7,190.9 66.6,190.7 67.5,190.5 68.3,190.3 69.2,190.0 70.1,189.8 70.9,189.6 71.8,189.4 72.7,189.1 73.5,188.9 74.4,188.6 75.3,188.4 76.1,188.1 77.0,187.8 77.9,187.5 78.7,187.3 79.6,187.0 80.5,186.7 81.3,186.4 82.2,186.1 83.1,185.7 83.9,185.4 84.8,185.1 85.7,184.8 86.5,184.4 87.4,184.1 88.3,183.7 89.1,183.4 90.0,183.0 90.9,182.6 91.7,182.3 92.6,181.9 93.5,181.5 94.3,181.1 95.2,180.7 96.1,180.3 96.9,179.9 97.8,179.5 98.7,179.0 99.5,178.6 100.4,178.2 101.3,177.7 102.1,177.3 103.0,176.8 103.9,176.4 104.7,175.9 105.6,175.4 106.5,175.0 107.3,174.5 108.2,174.0 109.1,173.5 109.9,173.0 110.8,172.5 111.7,172.0 112.5,171.4 113.4,170.9 114.3,170.4 115.1,169.8 116.0,169.3 116.9,168.7 117.7,168.2 118.6,167.6 119.5,167.0 120.3,166.5 121.2,165.9 122.1,165.3 122.9,164.7 123.8,164.1 124.7,163.5 125.5,162.9 126.4,162.3 127.3,161.6 128.1,161.0 129.0,160.4 129.9,159.7 130.7,159.1 131.6,158.4 132.5,157.7 133.3,157.1 134.2,156.4 135.1,155.7 135.9,155.0 136.8,154.3 137.7,153.6 138.5,152.9 139.4,152.2 140.3,151.5 141.1,150.8 142.0,150.1 142.9,149.3 143.7,148.6 144.6,147.8 145.5,147.1 146.3,146.3 147.2,145.6 148.1,144.8 148.9,144.0 149.8,143.2 150.7,142.4 151.5,141.6 152.4,140.8 153.3,140.0 154.1,139.2 155.0,138.4 155.9,137.6 156.7,136.7 157.6,135.9 158.5,135.0 159.3,134.2 160.2,133.3 161.1,132.5 161.9,131.6 162.8,130.7 163.7,129.8 164.5,129.0 165.4,128.1 166.3,127.2 167.1,126.3 168.0,125.3 168.9,124.4 169.7,123.5 170.6,122.6 171.5,121.6 172.3,120.7 173.2,119.7 174.1,118.8 174.9,117.8 175.8,116.9 176.7,115.9 177.5,114.9 178.4,113.9 179.3,112.9 180.1,111.9 181.0,110.9 181.9,109.9 182.7,108.9 183.6,107.9 184.5,106.8 185.3,105.8 186.2,104.8 187.1,103.7 187.9,102.7 188.8,101.6 189.7,100.6 190.5,99.5 191.4,98.4 192.3,97.3 193.1,96.2 194.0,95.1 194.9,94.0 195.7,92.9 196.6,91.8 197.5,90.7 198.3,89.6 199.2,88.4 200.1,87.3 200.9,86.2 201.8,85.0 202.7,83.8 203.5,82.7 204.4,81.5 205.3,80.3 206.1,79.2 207.0,78.0 207.9,76.8 208.7,75.6 209.6,74.4 210.5,73.2 211.3,71.9 212.2,70.7 213.1,69.5 213.9,68.3 214.8,67.0 215.7,65.8 216.5,64.5 217.4,63.3 218.3,62.0 219.1,60.7 220.0,59.4 220.9,58.1 221.7,56.9 222.6,55.6 223.5,54.3 224.3,52.9 225.2,51.6 226.1,50.3 226.9,49.0 227.8,47.7 228.7,46.3 229.5,45.0 230.4,43.6 231.3,42.3 232.1,40.9 233.0,39.5 233.9,38.1 234.7,36.8 235.6,35.4 236.5,34.0 237.3,32.6 238.2,31.2 239.1,29.8 239.9,28.3 240.8,26.9 241.7,25.5 242.5,24.0 243.4,22.6 244.3,21.2 245.1,19.7 246.0,18.2" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="126.0,183.6 126.5,182.9 127.1,182.2 127.6,181.5 128.1,180.8 128.7,180.1 129.2,179.4 129.7,178.7 130.3,178.1 130.8,177.4 131.3,176.7 131.9,176.0 132.4,175.3 132.9,174.6 133.5,173.9 134.0,173.2 134.5,172.5 135.1,171.8 135.6,171.1 136.1,170.4 136.7,169.7 137.2,169.0 137.7,168.3 138.3,167.7 138.8,167.0 139.3,166.3 139.9,165.6 140.4,164.9 140.9,164.2 141.5,163.5 142.0,162.8 142.5,162.1 143.1,161.4 143.6,160.7 144.1,160.0 144.7,159.3 145.2,158.6 145.7,157.9 146.3,157.3 146.8,156.6 147.3,155.9 147.9,155.2 148.4,154.5 148.9,153.8 149.5,153.1 150.0,152.4 150.5,151.7 151.1,151.0 151.6,150.3 152.1,149.6 152.7,148.9 153.2,148.2 153.7,147.5 154.3,146.9 154.8,146.2 155.3,145.5 155.9,144.8 156.4,144.1 156.9,143.4 157.5,142.7 158.0,142.0 158.5,141.3 159.1,140.6 159.6,139.9 160.1,139.2 160.7,138.5 161.2,137.8 161.7,137.1 162.3,136.5 162.8,135.8 163.3,135.1 163.9,134.4 164.4,133.7 164.9,133.0 165.5,132.3 166.0,131.6 166.5,130.9 167.1,130.2 167.6,129.5 168.1,128.8 168.7,128.1 169.2,127.4 169.7,126.7 170.3,126.1 170.8,125.4 171.3,124.7 171.9,124.0 172.4,123.3 172.9,122.6 173.5,121.9 174.0,121.2 174.5,120.5 175.1,119.8 175.6,119.1 176.1,118.4 176.7,117.7 177.2,117.0 177.7,116.3 178.3,115.7 178.8,115.0 179.3,114.3 179.9,113.6 180.4,112.9 180.9,112.2 181.5,111.5 182.0,110.8 182.5,110.1 183.1,109.4 183.6,108.7 184.1,108.0 184.7,107.3 185.2,106.6 185.7,105.9 186.3,105.3 186.8,104.6 187.3,103.9 187.9,103.2 188.4,102.5 188.9,101.8 189.5,101.1 190.0,100.4 190.5,99.7 191.1,99.0 191.6,98.3 192.1,97.6 192.7,96.9 193.2,96.2 193.7,95.5 194.3,94.9 194.8,94.2 195.3,93.5 195.9,92.8 196.4,92.1 196.9,91.4 197.5,90.7 198.0,90.0 198.5,89.3 199.1,88.6 199.6,87.9 200.1,87.2 200.7,86.5 201.2,85.8 201.7,85.1 202.3,84.5 202.8,83.8 203.3,83.1 203.9,82.4 204.4,81.7 204.9,81.0 205.5,80.3 206.0,79.6 206.5,78.9 207.1,78.2 207.6,77.5 208.1,76.8 208.7,76.1 209.2,75.4 209.7,74.7 210.3,74.1 210.8,73.4 211.3,72.7 211.9,72.0 212.4,71.3 212.9,70.6 213.5,69.9 214.0,69.2 214.5,68.5 215.1,67.8 215.6,67.1 216.1,66.4 216.7,65.7 217.2,65.0 217.7,64.3 218.3,63.7 218.8,63.0 219.3,62.3 219.9,61.6 220.4,60.9 220.9,60.2 221.5,59.5 222.0,58.8 222.5,58.1 223.1,57.4 223.6,56.7 224.1,56.0 224.7,55.3 225.2,54.6 225.7,53.9 226.3,53.3 226.8,52.6 227.3,51.9 227.9,51.2 228.4,50.5 228.9,49.8 229.5,49.1 230.0,48.4 230.5,47.7 231.1,47.0 231.6,46.3 232.1,45.6 232.7,44.9 233.2,44.2 233.7,43.5 234.3,42.9 234.8,42.2 235.3,41.5 235.9,40.8 236.4,40.1 236.9,39.4 237.5,38.7 238.0,38.0 238.5,37.3 239.1,36.6 239.6,35.9 240.1,35.2 240.7,34.5 241.2,33.8 241.7,33.1 242.3,32.5 242.8,31.8 243.3,31.1 243.9,30.4 244.4,29.7 244.9,29.0 245.5,28.3 246.0,27.6 246.5,26.9 247.1,26.2 247.6,25.5 248.1,24.8 248.7,24.1 249.2,23.4 249.7,22.7 250.3,22.1 250.8,21.4 251.3,20.7 251.9,20.0 252.4,19.3 252.9,18.6 253.5,17.9 254.0,17.2" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><line x1="198.0" y1="142.0" x2="198.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="118.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="198.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="278.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="198.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="172.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="120.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="68.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="42.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><circle cx="198.0" cy="90.0" r="3.4" fill="#0A0F1F"/><circle cx="158.0" cy="142.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="143.6" y="135.1" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">x₁</text></svg></figure>



1. Montrer que la tangente au point d’abscisse $x_n$ coupe l’axe des abscisses au point d’abscisse $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$, si $f'(x_n) \neq 0$.
2. Calculer $x_1$ et $x_2$ sous forme de fractions.
3. Compléter la fonction Python, qui renvoie $x_n$ :
```
def newton(n):
    x = 2
    for k in range(n):
        x = ...
    return x
```

::: corrige
1. La tangente a pour équation $y = f'(x_n)(x - x_n) + f(x_n)$. $y = 0$ équivaut à $x - x_n = -\dfrac{f(x_n)}{f'(x_n)}$, d’où le résultat.
2. $f'(x) = 2x$. $x_1 = 2 - \dfrac{2}{4} = \dfrac{3}{2}$. $f\left(\dfrac{3}{2}\right) = \dfrac{1}{4}$ et $f'\left(\dfrac{3}{2}\right) = 3$, donc $x_2 = \dfrac{3}{2} - \dfrac{1}{12} = \dfrac{17}{12}$. 

   (On a $\dfrac{17}{12} \approx 1{,}4167$ et $\sqrt{2} \approx 1{,}4142$.)
3. `x = x - (x ** 2 - 2) / (2 * x)`
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. $f(x) = x^3 - 6x^2 + 9x - 2$ sur $\mathbb{R}$.
   a. Calculer $f'(x)$ et étudier son signe.
   b. Dresser le tableau de variations de $f$.
   c. Donner les extremums locaux de $f$.
2. Étudier la parité de $g(x) = 5x^3 - \dfrac{1}{x}$ sur $\mathbb{R}$ privé de $0$. Que peut-on en déduire pour sa courbe ?
3. On fabrique une boîte fermée à base carrée, de côté $x$ cm, dont le volume est de $1\,000$ cm³. Montrer que son aire totale est $A(x) = 2x^2 + \dfrac{4\,000}{x}$, puis trouver la valeur de $x$ qui donne l’aire la plus petite.

::: corrige
1. a. $f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$ : positif sur $]-\infty \,;\, 1[$ et sur $]3 \,;\, +\infty[$, négatif sur $]1 \,;\, 3[$.
   b. $f(1) = 2$ et $f(3) = -2$. $f$ est croissante sur $]-\infty \,;\, 1]$, décroissante sur $[1 \,;\, 3]$ et croissante sur $[3 \,;\, +\infty[$.
   c. Un maximum local $2$, atteint en $1$, et un minimum local $-2$, atteint en $3$.
2. $g(-x) = -5x^3 + \dfrac{1}{x} = -g(x)$ : $g$ est impaire. Sa courbe est symétrique par rapport à l’origine du repère.
3. La hauteur est $\dfrac{1\,000}{x^2}$. L’aire est $2x^2 + 4x \times \dfrac{1\,000}{x^2} = 2x^2 + \dfrac{4\,000}{x}$.

   $A'(x) = 4x - \dfrac{4\,000}{x^2} = \dfrac{4(x^3 - 1\,000)}{x^2}$, du signe de $x^3 - 1\,000$. $A$ est décroissante sur $]0 \,;\, 10]$, puis croissante : l’aire est minimale pour $x = 10$. La boîte est alors un cube.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
$f(x) = \dfrac{x^2 + 3}{x + 1}$ sur $]-1 \,;\, +\infty[$. On note $\mathscr{C}$ sa courbe.
1. Montrer que $f'(x) = \dfrac{(x - 1)(x + 3)}{(x + 1)^2}$.
2. Dresser le tableau de variations de $f$. Quel est son minimum ?
3. Déterminer l’équation de la tangente à $\mathscr{C}$ au point d’abscisse $0$.
4. Démontrer que $f(x) - (x - 1) = \dfrac{4}{x + 1}$. En déduire la position de $\mathscr{C}$ par rapport à la droite d’équation $y = x - 1$.
5. L’équation $f(x) = 1$ a-t-elle des solutions dans $]-1 \,;\, +\infty[$ ?

::: corrige
1. $f'(x) = \dfrac{2x(x + 1) - (x^2 + 3)}{(x + 1)^2} = \dfrac{x^2 + 2x - 3}{(x + 1)^2}$ et $(x - 1)(x + 3) = x^2 + 2x - 3$.
2. Pour $x > -1$, $x + 3 > 0$, donc $f'(x)$ a le signe de $x - 1$. $f$ est décroissante sur $]-1 \,;\, 1]$, puis croissante sur $[1 \,;\, +\infty[$. Son minimum est $f(1) = 2$.
3. $f(0) = 3$ et $f'(0) = -3$ : $y = -3x + 3$.
4. $\dfrac{x^2 + 3 - (x - 1)(x + 1)}{x + 1} = \dfrac{x^2 + 3 - x^2 + 1}{x + 1} = \dfrac{4}{x + 1} > 0$ : la courbe $\mathscr{C}$ est au-dessus de la droite sur $]-1 \,;\, +\infty[$.
5. Non : le minimum de $f$ est $2$, donc $f(x) \geqslant 2 > 1$.
:::

#### Exercice Défi : la canette idéale {Approfondissement}
Une canette est un cylindre fermé de rayon $r$ et de hauteur $h$, en centimètres. Son volume $V$ est fixé. On veut utiliser le moins de métal possible.
1. Exprimer $h$ en fonction de $V$ et de $r$, puis montrer que l’aire totale est $A(r) = 2\pi r^2 + \dfrac{2V}{r}$.
2. Calculer $A'(r)$ et montrer que l’aire est minimale quand $2\pi r^3 = V$.
3. En déduire que, pour la canette idéale, la hauteur est égale au diamètre.

::: corrige
1. $V = \pi r^2h$, donc $h = \dfrac{V}{\pi r^2}$. L’aire est $2\pi r^2 + 2\pi rh = 2\pi r^2 + 2\pi r \times \dfrac{V}{\pi r^2} = 2\pi r^2 + \dfrac{2V}{r}$.
2. $A'(r) = 4\pi r - \dfrac{2V}{r^2} = \dfrac{2(2\pi r^3 - V)}{r^2}$. Cette dérivée a le signe de $2\pi r^3 - V$ : négative, puis positive. L’aire est donc minimale quand $2\pi r^3 = V$.
3. On remplace $V$ par $2\pi r^3$ : $h = \dfrac{2\pi r^3}{\pi r^2} = 2r$. La hauteur est égale au diamètre.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Variations, fonctions du troisième degré
Étudier les variations de $f$ sur $\mathbb{R}$ et donner ses extremums locaux.
1. $f(x) = x^3 + 3x^2 + 2$
2. $f(x) = x^3 - 48x$
3. $f(x) = x^3 - 3x^2 + 8$
4. $f(x) = x^3 - 6x^2 - 15x - 4$
5. $f(x) = -x^3 + 6x^2 + 8$
6. $f(x) = x^3 - 48x + 3$
7. $f(x) = x^3 - 9x^2 + 15x + 1$
8. $f(x) = -x^3 + 48x + 8$

::: corrige
1. $f'(x) = 3x(x + 2)$. $f$ est croissante sur $]-\infty \,;\, -2]$, décroissante sur $[-2 \,;\, 0]$ et croissante sur $[0 \,;\, +\infty[$. Maximum local : $f(-2) = 6$ ; minimum local : $f(0) = 2$.
2. $f'(x) = 3(x + 4)(x - 4)$. $f$ est croissante sur $]-\infty \,;\, -4]$, décroissante sur $[-4 \,;\, 4]$ et croissante sur $[4 \,;\, +\infty[$. Maximum local : $f(-4) = 128$ ; minimum local : $f(4) = -128$.
3. $f'(x) = 3x(x - 2)$. $f$ est croissante sur $]-\infty \,;\, 0]$, décroissante sur $[0 \,;\, 2]$ et croissante sur $[2 \,;\, +\infty[$. Maximum local : $f(0) = 8$ ; minimum local : $f(2) = 4$.
4. $f'(x) = 3(x + 1)(x - 5)$. $f$ est croissante sur $]-\infty \,;\, -1]$, décroissante sur $[-1 \,;\, 5]$ et croissante sur $[5 \,;\, +\infty[$. Maximum local : $f(-1) = 4$ ; minimum local : $f(5) = -104$.
5. $f'(x) = -3x(x - 4)$. $f$ est décroissante sur $]-\infty \,;\, 0]$, croissante sur $[0 \,;\, 4]$ et décroissante sur $[4 \,;\, +\infty[$. Minimum local : $f(0) = 8$ ; maximum local : $f(4) = 40$.
6. $f'(x) = 3(x + 4)(x - 4)$. $f$ est croissante sur $]-\infty \,;\, -4]$, décroissante sur $[-4 \,;\, 4]$ et croissante sur $[4 \,;\, +\infty[$. Maximum local : $f(-4) = 131$ ; minimum local : $f(4) = -125$.
7. $f'(x) = 3(x - 1)(x - 5)$. $f$ est croissante sur $]-\infty \,;\, 1]$, décroissante sur $[1 \,;\, 5]$ et croissante sur $[5 \,;\, +\infty[$. Maximum local : $f(1) = 8$ ; minimum local : $f(5) = -24$.
8. $f'(x) = -3(x + 4)(x - 4)$. $f$ est décroissante sur $]-\infty \,;\, -4]$, croissante sur $[-4 \,;\, 4]$ et décroissante sur $[4 \,;\, +\infty[$. Minimum local : $f(-4) = -120$ ; maximum local : $f(4) = 136$.
:::

#### Exercice Parité
La fonction $f$ est-elle paire, impaire, ou ni l’une ni l’autre ?
1. $f(x) = 2x^3 + x$
2. $f(x) = -3x^3 - 1$
3. $f(x) = -5x^3 - x$
4. $f(x) = \dfrac{4}{x^2 + 4}$
5. $f(x) = -3x^3 + 6$
6. $f(x) = 5x^4 - 2x^2 + 2$
7. $f(x) = 2x^3 + 6$
8. $f(x) = -5x^3 - 4x$
9. $f(x) = -x^2 - 7x$
10. $f(x) = 3x^2 + 5$

::: corrige
1. Impaire.
2. Ni l’une ni l’autre : $f(1) = -4$ et $f(-1) = 2$.
3. Impaire.
4. Paire.
5. Ni l’une ni l’autre : $f(1) = 3$ et $f(-1) = 9$.
6. Paire.
7. Ni l’une ni l’autre : $f(1) = 8$ et $f(-1) = 4$.
8. Impaire.
9. Ni l’une ni l’autre : $f(1) = -8$ et $f(-1) = 6$.
10. Paire.
:::
