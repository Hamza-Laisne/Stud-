---
titre: Fonctions du second degré
niveau: 1re spécialité
matiere: maths
numero: 4
objectifs: Passer d’une forme à une autre | Dresser le tableau de variations | Utiliser les racines, leur somme et leur produit | Choisir la forme adaptée à un problème
---

## Le cours

### 1. Fonction polynôme du second degré

::: def
Une **fonction polynôme du second degré** est une fonction $f$ définie sur $\mathbb{R}$ par $f(x) = ax^2 + bx + c$, où $a$, $b$ et $c$ sont des réels et $a \neq 0$.

Cette écriture est la **forme développée réduite**. L’expression $ax^2 + bx + c$ s’appelle aussi un **trinôme**.
:::

::: exemple
- $f(x) = 3x^2 - 5x + 1$ : $a = 3$, $b = -5$ et $c = 1$.
- $g(x) = 4 - x^2$ : $a = -1$, $b = 0$ et $c = 4$.
- $h(x) = (x+1)^2 - x^2$ n’est pas du second degré, car $h(x) = 2x + 1$.
:::

### 2. Forme canonique

::: prop
Toute fonction polynôme du second degré $f$ peut s’écrire $f(x) = a(x - \alpha)^2 + \beta$, où $\alpha$ et $\beta$ sont des réels. C’est la **forme canonique** de $f$.

On a $\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$.
:::

::: methode Compléter le carré
On utilise l’égalité $x^2 + 2mx = (x + m)^2 - m^2$ : on prend **la moitié** du coefficient de $x$.

**Quand le coefficient de $x^2$ est $1$.** Pour $f(x) = x^2 - 6x + 11$ :

$x^2 - 6x = (x - 3)^2 - 9$, donc $f(x) = (x - 3)^2 - 9 + 11 = (x - 3)^2 + 2$.

**Sinon, on met d’abord $a$ en facteur** dans les termes en $x^2$ et en $x$. Pour $g(x) = 2x^2 + 8x + 3$ :

$g(x) = 2(x^2 + 4x) + 3 = 2\left[(x + 2)^2 - 4\right] + 3 = 2(x + 2)^2 - 8 + 3 = 2(x + 2)^2 - 5$
:::

::: attention
Dans $a(x - \alpha)^2 + \beta$, il y a un signe $-$ devant $\alpha$. Pour $2(x + 2)^2 - 5$, on a donc $\alpha = -2$ et $\beta = -5$.
:::

### 3. Parabole et variations

::: prop
La courbe d’une fonction polynôme du second degré est une **parabole**. Son **sommet** est $S(\alpha \,;\, \beta)$ et son **axe de symétrie** est la droite d’équation $x = \alpha$.
- Si $a > 0$, la parabole est tournée vers le haut : $\beta$ est le **minimum** de $f$.
- Si $a < 0$, la parabole est tournée vers le bas : $\beta$ est le **maximum** de $f$.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 286 132" width="286" height="132" font-family="Inter"><rect x="4" y="4" width="278" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="282.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">α</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="176.0" y="119.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">β</text><line x1="98.4" y1="60.8" x2="161.0" y2="107.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="163.4,108.7 160.0,102.6 156.6,107.2" fill="#2F5BFF"/><line x1="188.6" y1="108.7" x2="251.1" y2="62.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="253.6,60.8 246.7,62.2 250.1,66.8" fill="#2F5BFF"/></svg><figcaption>Cas a > 0</figcaption></figure><figure class="fig"><svg viewBox="0 0 286 132" width="286" height="132" font-family="Inter"><rect x="4" y="4" width="278" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="282.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">α</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="176.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">β</text><line x1="98.4" y1="113.2" x2="161.0" y2="67.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="163.4,65.3 156.6,66.8 160.0,71.4" fill="#2F5BFF"/><line x1="188.6" y1="65.3" x2="251.1" y2="111.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="253.6,113.2 250.1,107.2 246.7,111.8" fill="#2F5BFF"/></svg><figcaption>Cas a < 0</figcaption></figure></div>



::: exemple Démonstration dans le cas où $a > 0$
Pour tout réel $x$, $f(x) - \beta = a(x - \alpha)^2 \geqslant 0$, donc $f(x) \geqslant \beta$. De plus, $f(\alpha) = \beta$. Donc $\beta$ est le minimum de $f$, atteint en $\alpha$.
:::

::: prop Déplacer une courbe
La courbe de la fonction $x \mapsto f(x - m)$ s’obtient en déplaçant la courbe de $f$ de $m$ unités horizontalement : vers la droite si $m > 0$, vers la gauche si $m < 0$. La courbe de $x \mapsto f(x) + k$ s’obtient en la déplaçant de $k$ unités verticalement.
:::

::: exemple
La parabole d’équation $y = (x - 3)^2 + 1$ s’obtient à partir de la parabole d’équation $y = x^2$ : on la déplace de $3$ unités vers la droite et de $1$ unité vers le haut.

<figure class="fig"><svg viewBox="0 0 406 218" width="406" height="218" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="48.0" y1="12.0" x2="48.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="82.0" y1="12.0" x2="82.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="116.0" y1="12.0" x2="116.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="150.0" y1="12.0" x2="150.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="184.0" y1="12.0" x2="184.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="12.0" x2="218.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="252.0" y1="12.0" x2="252.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="286.0" y1="12.0" x2="286.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="320.0" y1="12.0" x2="320.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="354.0" y1="12.0" x2="354.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="388.0" y1="12.0" x2="388.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="194.0" x2="388.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="168.0" x2="388.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="142.0" x2="388.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="388.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="90.0" x2="388.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="64.0" x2="388.0" y2="64.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="38.0" x2="388.0" y2="38.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="388.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="194.0" x2="397.0" y2="194.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="116.0" y1="194.0" x2="116.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M392.0 190.0L398.0 194.0L392.0 198.0M112.0 8.0L116.0 2.0L120.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="26.0,12.0 26.5,13.7 28.0,19.9 29.6,26.0 31.1,32.0 32.7,37.9 34.3,43.7 35.8,49.4 37.4,55.0 38.9,60.4 40.5,65.8 42.1,71.0 43.6,76.1 45.2,81.2 46.7,86.1 48.3,90.9 49.8,95.6 51.4,100.1 53.0,104.6 54.5,109.0 56.1,113.2 57.6,117.4 59.2,121.4 60.8,125.3 62.3,129.2 63.9,132.9 65.4,136.5 67.0,140.0 68.5,143.3 70.1,146.6 71.7,149.8 73.2,152.8 74.8,155.8 76.3,158.6 77.9,161.3 79.5,164.0 81.0,166.5 82.6,168.9 84.1,171.1 85.7,173.3 87.2,175.4 88.8,177.4 90.4,179.2 91.9,181.0 93.5,182.6 95.0,184.1 96.6,185.5 98.2,186.8 99.7,188.0 101.3,189.1 102.8,190.1 104.4,191.0 105.9,191.7 107.5,192.4 109.1,192.9 110.6,193.3 112.2,193.7 113.7,193.9 115.3,194.0 116.8,194.0 118.4,193.9 120.0,193.6 121.5,193.3 123.1,192.9 124.6,192.3 126.2,191.7 127.8,190.9 129.3,190.0 130.9,189.0 132.4,187.9 134.0,186.7 135.6,185.4 137.1,184.0 138.7,182.4 140.2,180.8 141.8,179.0 143.3,177.2 144.9,175.2 146.5,173.1 148.0,170.9 149.6,168.6 151.1,166.2 152.7,163.7 154.2,161.1 155.8,158.4 157.4,155.5 158.9,152.6 160.5,149.5 162.0,146.3 163.6,143.0 165.2,139.6 166.7,136.1 168.3,132.5 169.8,128.8 171.4,125.0 172.9,121.1 174.5,117.0 176.1,112.9 177.6,108.6 179.2,104.2 180.7,99.7 182.3,95.1 183.9,90.4 185.4,85.6 187.0,80.7 188.5,75.7 190.1,70.5 191.6,65.3 193.2,59.9 194.8,54.5 196.3,48.9 197.9,43.2 199.4,37.4 201.0,31.5 202.6,25.5 204.1,19.4 205.7,13.1 206.0,12.0" fill="none" stroke="#8A93AD" stroke-width="2.3" stroke-linejoin="round"/><polyline points="134.7,12.0 135.6,15.1 137.1,20.8 138.7,26.4 140.2,32.0 141.8,37.3 143.3,42.6 144.9,47.8 146.5,52.9 148.0,57.8 149.6,62.7 151.1,67.4 152.7,72.1 154.2,76.6 155.8,81.0 157.4,85.3 158.9,89.5 160.5,93.6 162.0,97.6 163.6,101.4 165.2,105.2 166.7,108.8 168.3,112.4 169.8,115.8 171.4,119.1 172.9,122.4 174.5,125.5 176.1,128.5 177.6,131.3 179.2,134.1 180.7,136.8 182.3,139.3 183.9,141.8 185.4,144.1 187.0,146.4 188.5,148.5 190.1,150.5 191.6,152.4 193.2,154.2 194.8,155.9 196.3,157.4 197.9,158.9 199.4,160.3 201.0,161.5 202.6,162.6 204.1,163.7 205.7,164.6 207.2,165.4 208.8,166.1 210.4,166.7 211.9,167.2 213.5,167.5 215.0,167.8 216.6,168.0 218.1,168.0 219.7,167.9 221.3,167.8 222.8,167.5 224.4,167.1 225.9,166.6 227.5,166.0 229.1,165.3 230.6,164.4 232.2,163.5 233.7,162.4 235.3,161.3 236.8,160.0 238.4,158.6 240.0,157.2 241.5,155.6 243.1,153.9 244.6,152.0 246.2,150.1 247.8,148.1 249.3,146.0 250.9,143.7 252.4,141.3 254.0,138.9 255.5,136.3 257.1,133.6 258.7,130.8 260.2,127.9 261.8,124.9 263.3,121.8 264.9,118.5 266.4,115.2 268.0,111.8 269.6,108.2 271.1,104.5 272.7,100.7 274.2,96.9 275.8,92.9 277.4,88.8 278.9,84.5 280.5,80.2 282.0,75.8 283.6,71.2 285.1,66.6 286.7,61.8 288.3,57.0 289.8,52.0 291.4,46.9 292.9,41.7 294.5,36.4 296.1,31.0 297.6,25.4 299.2,19.8 300.7,14.1 301.3,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="218.0" y1="194.0" x2="218.0" y2="12.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="48.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="82.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="150.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="184.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="218.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="252.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="286.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="320.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="354.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="388.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="172.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="120.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="68.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="42.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="208.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="218.0" cy="168.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="218.0" y="187.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">S</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="78.6" y="57.6" fill="#5B6480" font-size="13" text-anchor="middle" font-weight="700">y = x²</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="335.3" y="108.3" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">y = (x − 3)² + 1</text></svg></figure>


:::

### 4. Forme factorisée, racines et signe

::: def
Une **racine** de $f$ est un réel $x$ tel que $f(x) = 0$. C’est l’abscisse d’un point où la parabole coupe l’axe des abscisses.
:::

::: prop
Les fonctions polynômes du second degré qui s’annulent en deux réels distincts $x_1$ et $x_2$ sont les fonctions $f(x) = a(x - x_1)(x - x_2)$, avec $a \neq 0$. C’est la **forme factorisée** de $f$.

L’axe de symétrie passe au milieu des racines : $\alpha = \dfrac{x_1 + x_2}{2}$.
:::

::: prop Signe
Si $f(x) = a(x - x_1)(x - x_2)$ avec $x_1 < x_2$, alors $f(x)$ est **du signe de $a$ à l’extérieur des racines**, et du signe contraire entre les racines.
:::

::: exemple
Étudions le signe de $f(x) = -2(x + 1)(x - 4)$. Les racines sont $-1$ et $4$, et $a = -2$ est négatif.

<figure class="fig"><svg viewBox="0 0 366 72" width="366" height="72" font-family="Inter"><rect x="4" y="4" width="358" height="64" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="100.0" y1="4.0" x2="100.0" y2="68.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="362.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="52.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="120.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="194.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="268.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">4</text><text x="342.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="52.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="400">f(x)</text><text x="157.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">−</text><line x1="194.0" y1="36.0" x2="194.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="194.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="231.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">+</text><line x1="268.0" y1="36.0" x2="268.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="268.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="305.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">−</text></svg></figure>


Donc $f(x) > 0$ pour $x \in ]-1 \,;\, 4[$.
:::

### 5. Somme et produit des racines

::: prop
Si $f(x) = ax^2 + bx + c$ a deux racines $x_1$ et $x_2$, alors :
$$x_1 + x_2 = -\frac{b}{a} \qquad \text{et} \qquad x_1 \times x_2 = \frac{c}{a}$$
:::

::: exemple Démonstration
$a(x - x_1)(x - x_2) = a\left[x^2 - (x_1 + x_2)x + x_1x_2\right] = ax^2 - a(x_1 + x_2)x + ax_1x_2$

C’est aussi $ax^2 + bx + c$, donc $b = -a(x_1 + x_2)$ et $c = ax_1x_2$.
:::

::: methode Trouver des racines de tête
- **Racine évidente.** On teste $1$, $-1$, $2$, $-2$. Si une racine est connue, le produit $\dfrac{c}{a}$ donne l’autre. Pour $f(x) = 3x^2 + 2x - 5$ : $f(1) = 0$, donc $x_1 = 1$. Le produit vaut $-\dfrac{5}{3}$, donc $x_2 = -\dfrac{5}{3}$.
- **Somme et produit.** Pour $x^2 - 8x + 15$, on cherche deux nombres de somme $8$ et de produit $15$ : ce sont $3$ et $5$. Donc $x^2 - 8x + 15 = (x - 3)(x - 5)$.
:::

### 6. Choisir la bonne forme

| Forme | Écriture | Ce qu’elle donne tout de suite |
|---|---|---|
| Développée | $ax^2 + bx + c$ | $f(0) = c$, les équations du type $f(x) = c$ |
| Canonique | $a(x - \alpha)^2 + \beta$ | le sommet, les variations, l’extremum |
| Factorisée | $a(x - x_1)(x - x_2)$ | les racines, le signe |

::: attention
Toutes les fonctions du second degré ont une forme canonique. Mais certaines n’ont pas de racine : par exemple, $x^2 + 1$ ne s’annule jamais et ne peut pas se factoriser.
:::

## Exercices

### Niveau 1 · Forme développée et forme canonique

#### Exercice {Échauffement}
Dire si la fonction est du second degré. Si oui, donner $a$, $b$ et $c$.
1. $f(x) = 5x^2 - x + 2$
2. $f(x) = 7 - 3x^2$
3. $f(x) = (x - 2)(x + 6)$
4. $f(x) = (x + 3)^2 - (x - 1)^2$

::: corrige
1. Oui : $a = 5$, $b = -1$ et $c = 2$.
2. Oui : $a = -3$, $b = 0$ et $c = 7$.
3. $f(x) = x^2 + 4x - 12$. Oui : $a = 1$, $b = 4$ et $c = -12$.
4. $f(x) = x^2 + 6x + 9 - x^2 + 2x - 1 = 8x + 8$. Non : c’est une fonction affine.
:::

#### Exercice Compléter le carré {Échauffement}
Écrire sous forme canonique.
1. $x^2 + 6x$
2. $x^2 - 10x + 7$
3. $x^2 + 2x + 5$
4. $x^2 - 3x$

::: corrige
1. $(x + 3)^2 - 9$
2. $(x - 5)^2 - 25 + 7 = (x - 5)^2 - 18$
3. $(x + 1)^2 - 1 + 5 = (x + 1)^2 + 4$
4. $\left(x - \dfrac{3}{2}\right)^2 - \dfrac{9}{4}$
:::

#### Exercice Avec un facteur
Écrire sous forme canonique.
1. $f(x) = 2x^2 - 12x + 5$
2. $g(x) = -x^2 + 4x + 1$
3. $h(x) = 3x^2 + 6x$
4. $k(x) = \dfrac{1}{2}x^2 - 2x + 3$

::: corrige
1. $f(x) = 2(x^2 - 6x) + 5 = 2\left[(x - 3)^2 - 9\right] + 5 = 2(x - 3)^2 - 13$
2. $g(x) = -(x^2 - 4x) + 1 = -\left[(x - 2)^2 - 4\right] + 1 = -(x - 2)^2 + 5$
3. $h(x) = 3(x^2 + 2x) = 3\left[(x + 1)^2 - 1\right] = 3(x + 1)^2 - 3$
4. $k(x) = \dfrac{1}{2}(x^2 - 4x) + 3 = \dfrac{1}{2}\left[(x - 2)^2 - 4\right] + 3 = \dfrac{1}{2}(x - 2)^2 + 1$
:::

#### Exercice Sommet et variations
Pour chaque fonction, calculer $\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$, puis dresser le tableau de variations.
1. $f(x) = x^2 - 4x + 1$
2. $f(x) = -2x^2 - 12x - 10$

::: corrige
1. $\alpha = \dfrac{4}{2} = 2$ et $\beta = f(2) = 4 - 8 + 1 = -3$. $a = 1 > 0$ :

<figure class="fig"><svg viewBox="0 0 286 132" width="286" height="132" font-family="Inter"><rect x="4" y="4" width="278" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="282.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="176.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−3</text><line x1="98.4" y1="60.8" x2="158.1" y2="104.8" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="160.6,106.6 157.1,100.5 153.7,105.1" fill="#2F5BFF"/><line x1="191.4" y1="106.6" x2="251.1" y2="62.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="253.6,60.8 246.7,62.2 250.1,66.8" fill="#2F5BFF"/></svg></figure>


2. $\alpha = \dfrac{12}{-4} = -3$ et $\beta = f(-3) = -18 + 36 - 10 = 8$. $a = -2 < 0$ :

<figure class="fig"><svg viewBox="0 0 286 132" width="286" height="132" font-family="Inter"><rect x="4" y="4" width="278" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="282.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−3</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="176.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">8</text><line x1="98.4" y1="113.2" x2="161.0" y2="67.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="163.4,65.3 156.6,66.8 160.0,71.4" fill="#2F5BFF"/><line x1="188.6" y1="65.3" x2="251.1" y2="111.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="253.6,113.2 250.1,107.2 246.7,111.8" fill="#2F5BFF"/></svg></figure>

:::

### Niveau 2 · Racines et signe

#### Exercice {Échauffement}
Donner les racines de chaque fonction, puis son tableau de signes.
1. $f(x) = (x - 2)(x + 5)$
2. $g(x) = -3(x - 1)(x - 4)$

::: corrige
1. Racines : $2$ et $-5$. Le coefficient $a = 1$ est positif :

<figure class="fig"><svg viewBox="0 0 366 72" width="366" height="72" font-family="Inter"><rect x="4" y="4" width="358" height="64" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="100.0" y1="4.0" x2="100.0" y2="68.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="362.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="52.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="120.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="194.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−5</text><text x="268.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="342.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="52.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="400">f(x)</text><text x="157.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">+</text><line x1="194.0" y1="36.0" x2="194.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="194.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="231.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">−</text><line x1="268.0" y1="36.0" x2="268.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="268.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="305.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">+</text></svg></figure>


2. Racines : $1$ et $4$. Le coefficient $a = -3$ est négatif :

<figure class="fig"><svg viewBox="0 0 366 72" width="366" height="72" font-family="Inter"><rect x="4" y="4" width="358" height="64" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="100.0" y1="4.0" x2="100.0" y2="68.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="362.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="52.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="120.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="194.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">1</text><text x="268.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">4</text><text x="342.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="52.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="400">g(x)</text><text x="157.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">−</text><line x1="194.0" y1="36.0" x2="194.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="194.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="231.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">+</text><line x1="268.0" y1="36.0" x2="268.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="268.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="305.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">−</text></svg></figure>

:::

#### Exercice Somme et produit
Trouver deux entiers dont on connaît la somme $s$ et le produit $p$, puis factoriser le trinôme.
1. $s = 7$ et $p = 12$ ; trinôme $x^2 - 7x + 12$
2. $s = -9$ et $p = 20$ ; trinôme $x^2 + 9x + 20$
3. $s = -2$ et $p = -15$ ; trinôme $x^2 + 2x - 15$
4. $s = 1$ et $p = -6$ ; trinôme $x^2 - x - 6$

::: corrige
1. $3$ et $4$ : $x^2 - 7x + 12 = (x - 3)(x - 4)$
2. $-4$ et $-5$ : $x^2 + 9x + 20 = (x + 4)(x + 5)$
3. $3$ et $-5$ : $x^2 + 2x - 15 = (x - 3)(x + 5)$
4. $3$ et $-2$ : $x^2 - x - 6 = (x - 3)(x + 2)$
:::

#### Exercice Une racine évidente
Vérifier que le nombre donné est une racine, puis trouver l’autre racine avec le produit. En déduire la forme factorisée.
1. $f(x) = 2x^2 + 3x - 5$, racine $1$
2. $g(x) = 3x^2 + x - 2$, racine $-1$
3. $h(x) = 4x^2 - 9x + 2$, racine $2$

::: corrige
1. $f(1) = 2 + 3 - 5 = 0$. Le produit des racines est $-\dfrac{5}{2}$, donc l’autre racine est $-\dfrac{5}{2}$. $f(x) = 2(x - 1)\left(x + \dfrac{5}{2}\right) = (x - 1)(2x + 5)$.
2. $g(-1) = 3 - 1 - 2 = 0$. Le produit est $-\dfrac{2}{3}$, donc l’autre racine est $\dfrac{2}{3}$. $g(x) = 3(x + 1)\left(x - \dfrac{2}{3}\right) = (x + 1)(3x - 2)$.
3. $h(2) = 16 - 18 + 2 = 0$. Le produit est $\dfrac{2}{4} = \dfrac{1}{2}$, donc l’autre racine est $\dfrac{1}{4}$. $h(x) = 4(x - 2)\left(x - \dfrac{1}{4}\right) = (x - 2)(4x - 1)$.
:::

#### Exercice Factoriser au plus vite
Factoriser avec la méthode la plus rapide : facteur commun, identité remarquable, racine évidente, ou somme et produit.
1. $x^2 - 9x$
2. $4x^2 - 25$
3. $x^2 - 10x + 25$
4. $3x^2 - 12$
5. $x^2 + 3x - 10$
6. $2x^2 - 6x + 4$

::: corrige
1. $x(x - 9)$
2. $(2x - 5)(2x + 5)$
3. $(x - 5)^2$
4. $3(x^2 - 4) = 3(x - 2)(x + 2)$
5. Deux nombres de somme $-3$ et de produit $-10$ : $2$ et $-5$. $x^2 + 3x - 10 = (x - 2)(x + 5)$.
6. $2(x^2 - 3x + 2) = 2(x - 1)(x - 2)$
:::

### Niveau 3 · Retrouver une fonction

#### Exercice Lire une parabole {Échauffement}
Voici la courbe d’une fonction $f$ du second degré.

<figure class="fig"><svg viewBox="0 0 248 306" width="248" height="306" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="41.0" y1="12.0" x2="41.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="68.0" y1="12.0" x2="68.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="95.0" y1="12.0" x2="95.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="122.0" y1="12.0" x2="122.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="149.0" y1="12.0" x2="149.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="176.0" y1="12.0" x2="176.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="203.0" y1="12.0" x2="203.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="230.0" y1="12.0" x2="230.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="282.0" x2="230.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="255.0" x2="230.0" y2="255.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="228.0" x2="230.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="201.0" x2="230.0" y2="201.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="174.0" x2="230.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="147.0" x2="230.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="120.0" x2="230.0" y2="120.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="93.0" x2="230.0" y2="93.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="66.0" x2="230.0" y2="66.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="39.0" x2="230.0" y2="39.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="230.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="147.0" x2="239.0" y2="147.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="95.0" y1="282.0" x2="95.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M234.0 143.0L240.0 147.0L234.0 151.0M91.0 8.0L95.0 2.0L99.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="41.0,12.0 41.0,12.0 41.9,17.4 42.8,22.7 43.7,27.9 44.6,33.1 45.5,38.3 46.4,43.3 47.3,48.3 48.2,53.3 49.1,58.2 50.0,63.0 50.9,67.8 51.8,72.5 52.7,77.1 53.6,81.7 54.5,86.2 55.4,90.7 56.3,95.1 57.2,99.5 58.1,103.8 59.0,108.0 59.9,112.2 60.8,116.3 61.7,120.3 62.6,124.3 63.5,128.2 64.4,132.1 65.3,135.9 66.2,139.7 67.1,143.4 68.0,147.0 68.9,150.6 69.8,154.1 70.7,157.5 71.6,160.9 72.5,164.2 73.4,167.5 74.3,170.7 75.2,173.9 76.1,177.0 77.0,180.0 77.9,183.0 78.8,185.9 79.7,188.7 80.6,191.5 81.5,194.2 82.4,196.9 83.3,199.5 84.2,202.1 85.1,204.6 86.0,207.0 86.9,209.4 87.8,211.7 88.7,213.9 89.6,216.1 90.5,218.2 91.4,220.3 92.3,222.3 93.2,224.3 94.1,226.2 95.0,228.0 95.9,229.8 96.8,231.5 97.7,233.1 98.6,234.7 99.5,236.2 100.4,237.7 101.3,239.1 102.2,240.5 103.1,241.8 104.0,243.0 104.9,244.2 105.8,245.3 106.7,246.3 107.6,247.3 108.5,248.2 109.4,249.1 110.3,249.9 111.2,250.7 112.1,251.4 113.0,252.0 113.9,252.6 114.8,253.1 115.7,253.5 116.6,253.9 117.5,254.2 118.4,254.5 119.3,254.7 120.2,254.9 121.1,255.0 122.0,255.0 122.9,255.0 123.8,254.9 124.7,254.7 125.6,254.5 126.5,254.2 127.4,253.9 128.3,253.5 129.2,253.1 130.1,252.6 131.0,252.0 131.9,251.4 132.8,250.7 133.7,249.9 134.6,249.1 135.5,248.2 136.4,247.3 137.3,246.3 138.2,245.3 139.1,244.2 140.0,243.0 140.9,241.8 141.8,240.5 142.7,239.1 143.6,237.7 144.5,236.3 145.4,234.7 146.3,233.1 147.2,231.5 148.1,229.8 149.0,228.0 149.9,226.2 150.8,224.3 151.7,222.3 152.6,220.3 153.5,218.2 154.4,216.1 155.3,213.9 156.2,211.7 157.1,209.4 158.0,207.0 158.9,204.6 159.8,202.1 160.7,199.5 161.6,196.9 162.5,194.2 163.4,191.5 164.3,188.7 165.2,185.9 166.1,183.0 167.0,180.0 167.9,177.0 168.8,173.9 169.7,170.7 170.6,167.5 171.5,164.3 172.4,160.9 173.3,157.5 174.2,154.1 175.1,150.6 176.0,147.0 176.9,143.4 177.8,139.7 178.7,135.9 179.6,132.1 180.5,128.2 181.4,124.3 182.3,120.3 183.2,116.3 184.1,112.2 185.0,108.0 185.9,103.8 186.8,99.5 187.7,95.1 188.6,90.7 189.5,86.2 190.4,81.7 191.3,77.1 192.2,72.5 193.1,67.8 194.0,63.0 194.9,58.2 195.8,53.3 196.7,48.3 197.6,43.3 198.5,38.3 199.4,33.1 200.3,27.9 201.2,22.7 202.1,17.4 203.0,12.0 203.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="41.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="61.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="149.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="180.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="203.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="230.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="286.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="259.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="232.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="101.0" y="205.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="101.0" y="178.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="124.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="97.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="70.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="43.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="161.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="68.0" cy="147.0" r="3.4" fill="#0A0F1F"/><circle cx="176.0" cy="147.0" r="3.4" fill="#0A0F1F"/><circle cx="122.0" cy="255.0" r="3.4" fill="#0A0F1F"/><circle cx="95.0" cy="228.0" r="3.4" fill="#0A0F1F"/></svg></figure>


1. Lire les racines de $f$ et les coordonnées du sommet.
2. En déduire que $f(x) = a(x + 1)(x - 3)$, puis calculer $a$ avec $f(1)$.
3. Donner la forme canonique et la forme développée de $f$.
4. Retrouver $f(0)$ sur le graphique.

::: corrige
1. Les racines sont $-1$ et $3$. Le sommet est $(1 \,;\, -4)$.
2. $f$ s’annule en $-1$ et en $3$, d’où la forme factorisée. $f(1) = a \times 2 \times (-2) = -4a$ et $f(1) = -4$, donc $a = 1$.
3. $f(x) = (x - 1)^2 - 4 = x^2 - 2x - 3$
4. La courbe coupe l’axe des ordonnées au point d’ordonnée $-3$, et $f(0) = -3$.
:::

#### Exercice Avec les racines ou le sommet
Déterminer la fonction $f$ du second degré dans chaque cas.
1. $f(-2) = 0$, $f(5) = 0$ et $f(0) = 20$.
2. Le sommet de la parabole est $S(3 \,;\, -2)$ et la courbe passe par $A(1 \,;\, 6)$.
3. $f$ a pour maximum $9$, atteint en $1$, et $4$ est une racine de $f$.

::: corrige
1. $f(x) = a(x + 2)(x - 5)$. $f(0) = -10a = 20$, donc $a = -2$ : $f(x) = -2(x + 2)(x - 5)$.
2. $f(x) = a(x - 3)^2 - 2$. $f(1) = 4a - 2 = 6$, donc $a = 2$ : $f(x) = 2(x - 3)^2 - 2$.
3. $f(x) = a(x - 1)^2 + 9$. $f(4) = 9a + 9 = 0$, donc $a = -1$ : $f(x) = -(x - 1)^2 + 9$.
:::

#### Exercice Déplacer la parabole
$f$ est la fonction carré, définie par $f(x) = x^2$.

1. On déplace la courbe de $f$ de $4$ unités vers la droite. Donner l’expression de la fonction obtenue.
2. Même question si on déplace la courbe de $f$ de $2$ unités vers la gauche et de $5$ unités vers le bas.
3. Quel déplacement fait passer de la courbe de $f$ à la parabole d’équation $y = x^2 + 8x + 10$ ?

::: corrige
1. $x \mapsto (x - 4)^2$
2. $x \mapsto (x + 2)^2 - 5$
3. $x^2 + 8x + 10 = (x + 4)^2 - 16 + 10 = (x + 4)^2 - 6$. On déplace la courbe de $4$ unités vers la gauche et de $6$ unités vers le bas.
:::

#### Exercice La bonne forme au bon moment
$f$ est définie sur $\mathbb{R}$ par $f(x) = 2x^2 - 4x - 6$.
1. Vérifier que $f(x) = 2(x - 1)^2 - 8$ et que $f(x) = 2(x + 1)(x - 3)$.
2. Répondre à chaque question avec la forme la plus adaptée.
   a. Calculer $f(0)$ et $f(\sqrt{2})$.
   b. Résoudre $f(x) = 0$, puis $f(x) = -6$, puis $f(x) = 10$.
   c. Quel est le minimum de $f$ ?
   d. Résoudre $f(x) < 0$.

::: corrige
1. $2(x - 1)^2 - 8 = 2x^2 - 4x + 2 - 8 = 2x^2 - 4x - 6$ et $2(x + 1)(x - 3) = 2(x^2 - 2x - 3) = 2x^2 - 4x - 6$.
2. a. Forme développée : $f(0) = -6$ et $f(\sqrt{2}) = 4 - 4\sqrt{2} - 6 = -2 - 4\sqrt{2}$.
   b. Forme factorisée : $f(x) = 0$ pour $x = -1$ ou $x = 3$. Forme développée : $f(x) = -6$ équivaut à $2x^2 - 4x = 0$, donc à $2x(x - 2) = 0$ : $x = 0$ ou $x = 2$. Forme canonique : $f(x) = 10$ équivaut à $(x - 1)^2 = 9$, donc à $x - 1 = 3$ ou $x - 1 = -3$ : $x = 4$ ou $x = -2$.
   c. Forme canonique : le minimum est $-8$, atteint en $1$.
   d. Forme factorisée : $a = 2 > 0$, donc $f(x) < 0$ entre les racines. $S = ]-1 \,;\, 3[$.
:::

### Niveau 4 · Problèmes

#### Exercice L’enclos contre un mur
Un éleveur dispose de $40$ m de grillage pour construire un enclos rectangulaire le long d’un mur. Il n’a pas besoin de grillage du côté du mur. On note $x$ la largeur de l’enclos, en mètres.

<figure class="fig"><svg viewBox="0 0 300 150" width="300" height="150" font-family="Inter"><rect x="30" y="10" width="240" height="14" fill="#C9CFDF" stroke="#0A0F1F" stroke-width="1.4"/><text x="150.0" y="21.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="600">mur</text><line x1="60.0" y1="24.0" x2="60.0" y2="116.0" stroke="#2F5BFF" stroke-width="2.6"/><line x1="60.0" y1="116.0" x2="240.0" y2="116.0" stroke="#2F5BFF" stroke-width="2.6"/><line x1="240.0" y1="116.0" x2="240.0" y2="24.0" stroke="#2F5BFF" stroke-width="2.6"/><text x="48.0" y="75.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="252.0" y="75.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="150.0" y="76.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="400">enclos</text><text x="150.0" y="136.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">longueur</text></svg></figure>


1. Exprimer la longueur en fonction de $x$. Entre quelles valeurs $x$ varie-t-il ?
2. Montrer que l’aire de l’enclos, en m², est $A(x) = -2x^2 + 40x$.
3. Écrire $A(x)$ sous forme canonique.
4. Quelles dimensions donnent l’aire la plus grande ? Quelle est cette aire ?

::: corrige
1. Les trois côtés grillagés mesurent $x$, $x$ et la longueur, donc la longueur est $40 - 2x$. Elle est positive et $x$ aussi : $0 \leqslant x \leqslant 20$.
2. $A(x) = x(40 - 2x) = -2x^2 + 40x$
3. $A(x) = -2(x^2 - 20x) = -2\left[(x - 10)^2 - 100\right] = -2(x - 10)^2 + 200$
4. Le maximum est $200$, atteint en $10$. L’enclos a une largeur de $10$ m et une longueur de $20$ m. Son aire est $200$ m².
:::

#### Exercice Le prix du billet
Une salle vend $300$ billets à $12$ € chaque soir. Le directeur estime que chaque baisse de $0{,}50$ € du prix du billet attire $20$ spectateurs de plus. On note $x$ le nombre de baisses de $0{,}50$ €.
1. Exprimer le prix du billet et le nombre de spectateurs en fonction de $x$.
2. Montrer que la recette, en euros, est $R(x) = -10x^2 + 90x + 3\,600$.
3. Pour quelle valeur de $x$ la fonction $R$ atteint-elle son maximum ? Est-ce possible ici ?
4. Quels prix du billet donnent la meilleure recette ? Quelle est cette recette ?

::: corrige
1. Le prix est $12 - 0{,}5x$ euros et il y a $300 + 20x$ spectateurs.
2. $R(x) = (12 - 0{,}5x)(300 + 20x) = 3\,600 + 240x - 150x - 10x^2 = -10x^2 + 90x + 3\,600$
3. $\alpha = \dfrac{-90}{-20} = 4{,}5$. Ce n’est pas possible : le nombre de baisses est un entier.
4. La parabole est symétrique par rapport à la droite d’équation $x = 4{,}5$ et tournée vers le bas : les meilleurs entiers sont $4$ et $5$. $R(4) = -160 + 360 + 3\,600 = 3\,800$ et $R(5) = -250 + 450 + 3\,600 = 3\,800$. Le billet doit être vendu $10$ € ou $9{,}50$ €. La recette est alors de $3\,800$ €.
:::

#### Exercice L’arche du pont
L’arche d’un pont a la forme d’une parabole. Elle mesure $40$ m de large à la base et $10$ m de haut. On se place dans un repère d’unité $1$ m dont l’origine est au pied gauche de l’arche.

<figure class="fig"><svg viewBox="0 0 362 156" width="362" height="156" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="72.0" y1="12.0" x2="72.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="106.0" y1="12.0" x2="106.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="140.0" y1="12.0" x2="140.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="174.0" y1="12.0" x2="174.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="208.0" y1="12.0" x2="208.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="242.0" y1="12.0" x2="242.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="276.0" y1="12.0" x2="276.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="310.0" y1="12.0" x2="310.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="344.0" y1="12.0" x2="344.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="132.0" x2="344.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="112.0" x2="344.0" y2="112.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="92.0" x2="344.0" y2="92.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="72.0" x2="344.0" y2="72.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="52.0" x2="344.0" y2="52.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="32.0" x2="344.0" y2="32.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="344.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="132.0" x2="353.0" y2="132.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="132.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M348.0 128.0L354.0 132.0L348.0 136.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,132.0 39.1,130.3 40.3,128.7 41.4,127.1 42.5,125.4 43.7,123.8 44.8,122.2 45.9,120.7 47.1,119.1 48.2,117.6 49.3,116.0 50.5,114.5 51.6,113.0 52.7,111.5 53.9,110.0 55.0,108.6 56.1,107.1 57.3,105.7 58.4,104.2 59.5,102.8 60.7,101.4 61.8,100.1 62.9,98.7 64.1,97.3 65.2,96.0 66.3,94.7 67.5,93.4 68.6,92.1 69.7,90.8 70.9,89.5 72.0,88.2 73.1,87.0 74.3,85.8 75.4,84.6 76.5,83.4 77.7,82.2 78.8,81.0 79.9,79.8 81.1,78.7 82.2,77.6 83.3,76.4 84.5,75.3 85.6,74.2 86.7,73.2 87.9,72.1 89.0,71.1 90.1,70.0 91.3,69.0 92.4,68.0 93.5,67.0 94.7,66.0 95.8,65.1 96.9,64.1 98.1,63.2 99.2,62.2 100.3,61.3 101.5,60.4 102.6,59.6 103.7,58.7 104.9,57.8 106.0,57.0 107.1,56.2 108.3,55.4 109.4,54.6 110.5,53.8 111.7,53.0 112.8,52.2 113.9,51.5 115.1,50.8 116.2,50.1 117.3,49.4 118.5,48.7 119.6,48.0 120.7,47.3 121.9,46.7 123.0,46.1 124.1,45.4 125.3,44.8 126.4,44.2 127.5,43.7 128.7,43.1 129.8,42.6 130.9,42.0 132.1,41.5 133.2,41.0 134.3,40.5 135.5,40.0 136.6,39.6 137.7,39.1 138.9,38.7 140.0,38.2 141.1,37.8 142.3,37.4 143.4,37.1 144.5,36.7 145.7,36.3 146.8,36.0 147.9,35.7 149.1,35.4 150.2,35.1 151.3,34.8 152.5,34.5 153.6,34.2 154.7,34.0 155.9,33.8 157.0,33.6 158.1,33.4 159.3,33.2 160.4,33.0 161.5,32.8 162.7,32.7 163.8,32.6 164.9,32.4 166.1,32.3 167.2,32.2 168.3,32.2 169.5,32.1 170.6,32.1 171.7,32.0 172.9,32.0 174.0,32.0 175.1,32.0 176.3,32.0 177.4,32.1 178.5,32.1 179.7,32.2 180.8,32.2 181.9,32.3 183.1,32.4 184.2,32.6 185.3,32.7 186.5,32.8 187.6,33.0 188.7,33.2 189.9,33.4 191.0,33.6 192.1,33.8 193.3,34.0 194.4,34.2 195.5,34.5 196.7,34.8 197.8,35.1 198.9,35.4 200.1,35.7 201.2,36.0 202.3,36.3 203.5,36.7 204.6,37.1 205.7,37.4 206.9,37.8 208.0,38.2 209.1,38.7 210.3,39.1 211.4,39.6 212.5,40.0 213.7,40.5 214.8,41.0 215.9,41.5 217.1,42.0 218.2,42.6 219.3,43.1 220.5,43.7 221.6,44.2 222.7,44.8 223.9,45.4 225.0,46.1 226.1,46.7 227.3,47.3 228.4,48.0 229.5,48.7 230.7,49.4 231.8,50.1 232.9,50.8 234.1,51.5 235.2,52.2 236.3,53.0 237.5,53.8 238.6,54.6 239.7,55.4 240.9,56.2 242.0,57.0 243.1,57.8 244.3,58.7 245.4,59.6 246.5,60.4 247.7,61.3 248.8,62.2 249.9,63.2 251.1,64.1 252.2,65.1 253.3,66.0 254.5,67.0 255.6,68.0 256.7,69.0 257.9,70.0 259.0,71.1 260.1,72.1 261.3,73.2 262.4,74.2 263.5,75.3 264.7,76.4 265.8,77.6 266.9,78.7 268.1,79.8 269.2,81.0 270.3,82.2 271.5,83.4 272.6,84.6 273.7,85.8 274.9,87.0 276.0,88.2 277.1,89.5 278.3,90.8 279.4,92.1 280.5,93.4 281.7,94.7 282.8,96.0 283.9,97.3 285.1,98.7 286.2,100.1 287.3,101.4 288.5,102.8 289.6,104.2 290.7,105.7 291.9,107.1 293.0,108.6 294.1,110.0 295.3,111.5 296.4,113.0 297.5,114.5 298.7,116.0 299.8,117.6 300.9,119.1 302.1,120.7 303.2,122.2 304.3,123.8 305.5,125.4 306.6,127.1 307.7,128.7 308.9,130.3 310.0,132.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="72.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="106.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">15</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="174.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">20</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="208.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">25</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="242.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">30</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="276.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">35</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="310.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">40</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="344.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">45</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="116.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="96.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="76.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="56.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="36.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">12</text><circle cx="174.0" cy="32.0" r="3.4" fill="#0A0F1F"/><circle cx="310.0" cy="132.0" r="3.4" fill="#0A0F1F"/></svg></figure>


1. Expliquer pourquoi la hauteur de l’arche est $h(x) = ax(x - 40)$, où $a$ est un réel.
2. Calculer $a$ avec la hauteur du sommet.
3. Quelle est la hauteur de l’arche à $10$ m du pied gauche ?
4. Un bateau de $20$ m de large et de $7$ m de haut peut-il passer sous l’arche ?

::: corrige
1. L’arche touche le sol en $x = 0$ et en $x = 40$ : ce sont les racines de $h$.
2. Le sommet est au milieu des racines, en $x = 20$. $h(20) = a \times 20 \times (-20) = -400a = 10$, donc $a = -\dfrac{1}{40}$.
3. $h(10) = -\dfrac{1}{40} \times 10 \times (-30) = 7{,}5$ m.
4. Le bateau passe au milieu : il occupe les abscisses de $10$ à $30$. Sur cet intervalle, la hauteur de l’arche est minimale aux deux bords, où elle vaut $7{,}5$ m. Comme $7 < 7{,}5$, le bateau peut passer.
:::

#### Exercice Vrai ou faux ?
$f(x) = ax^2 + bx + c$ avec $a \neq 0$. Justifier chaque réponse.
1. Si $f(1) = f(5)$, alors l’axe de symétrie de la parabole a pour équation $x = 3$.
2. Si $a > 0$, alors $f(x)$ est toujours positif.
3. Si $c = 0$, alors $0$ est une racine de $f$.
4. Si $a$ et $c$ sont de signes contraires et si $f$ a deux racines, alors ces racines sont de signes contraires.

::: corrige
1. Vrai : deux points de la parabole de même ordonnée sont symétriques par rapport à l’axe. L’axe passe par le milieu de $1$ et $5$, c’est-à-dire $3$.
2. Faux : pour $f(x) = x^2 - 1$, $a = 1 > 0$ mais $f(0) = -1$.
3. Vrai : $f(0) = c = 0$.
4. Vrai : le produit des racines est $\dfrac{c}{a}$, qui est négatif.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Écrire $f(x) = x^2 + 8x + 3$ sous forme canonique. En déduire le minimum de $f$.
2. Factoriser $x^2 - 5x - 14$ en cherchant deux nombres de somme $5$ et de produit $-14$. Donner son signe sur $\mathbb{R}$.
3. Déterminer la fonction $g$ du second degré qui s’annule en $1$ et en $7$, et dont le maximum est $18$.
4. Une entreprise fabrique $x$ objets par jour, avec $0 \leqslant x \leqslant 60$. Son bénéfice, en euros, est $B(x) = -x^2 + 60x - 500$.
   a. Vérifier que $B(x) = -(x - 10)(x - 50)$.
   b. Pour quelles productions l’entreprise gagne-t-elle de l’argent ?
   c. Quel est le bénéfice maximal ?

::: corrige
1. $f(x) = (x + 4)^2 - 16 + 3 = (x + 4)^2 - 13$. Le minimum est $-13$, atteint en $-4$.
2. Ce sont $7$ et $-2$ : $x^2 - 5x - 14 = (x - 7)(x + 2)$. Le coefficient de $x^2$ est positif : le trinôme est strictement positif sur $]-\infty \,;\, -2[$ et sur $]7 \,;\, +\infty[$, nul en $-2$ et en $7$, et strictement négatif sur $]-2 \,;\, 7[$.
3. $g(x) = a(x - 1)(x - 7)$. Le maximum est atteint au milieu des racines, en $4$ : $g(4) = a \times 3 \times (-3) = -9a = 18$, donc $a = -2$. $g(x) = -2(x - 1)(x - 7)$.
4. a. $-(x - 10)(x - 50) = -(x^2 - 60x + 500) = -x^2 + 60x - 500$
   b. $a = -1 < 0$, donc $B(x) > 0$ entre les racines : l’entreprise gagne de l’argent si elle fabrique entre $11$ et $49$ objets.
   c. Le maximum est atteint en $30$ : $B(30) = -(20)(-20) = 400$ €.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. $f(x) = -3x^2 + 18x - 15$.
   a. Écrire $f(x)$ sous forme canonique.
   b. Vérifier que $1$ est une racine de $f$, puis trouver l’autre racine avec le produit des racines.
   c. Dresser le tableau de variations et le tableau de signes de $f$.
2. La parabole $\mathscr{P}$ a pour sommet $S(-1 \,;\, 4)$ et passe par le point $A(1 \,;\, 0)$. Déterminer la fonction qu’elle représente.
3. La somme de deux nombres est $30$. On note $x$ l’un de ces nombres. Quelle est la plus grande valeur possible de leur produit ?

::: corrige
1. a. $f(x) = -3(x^2 - 6x) - 15 = -3\left[(x - 3)^2 - 9\right] - 15 = -3(x - 3)^2 + 12$
   b. $f(1) = -3 + 18 - 15 = 0$. Le produit des racines est $\dfrac{-15}{-3} = 5$, donc l’autre racine est $5$.
   c. $f$ est croissante sur $]-\infty \,;\, 3]$, puis décroissante sur $[3 \,;\, +\infty[$, avec un maximum de $12$. $f(x)$ est strictement négatif sur $]-\infty \,;\, 1[$ et sur $]5 \,;\, +\infty[$, nul en $1$ et en $5$, et strictement positif sur $]1 \,;\, 5[$.
2. $f(x) = a(x + 1)^2 + 4$ et $f(1) = 4a + 4 = 0$, donc $a = -1$ : $f(x) = -(x + 1)^2 + 4$.
3. L’autre nombre est $30 - x$ et le produit est $x(30 - x) = -x^2 + 30x = -(x - 15)^2 + 225$. Le plus grand produit est $225$, obtenu quand les deux nombres valent $15$.
:::

#### Exercice Défi : le carré est le meilleur {Approfondissement}
1. $s$ est un réel fixé. $x$ et $y$ sont deux réels tels que $x + y = s$. Démontrer que $xy \leqslant \dfrac{s^2}{4}$. Quand a-t-on l’égalité ?
2. En déduire que, parmi tous les rectangles de périmètre $P$, celui qui a la plus grande aire est le carré.
3. En déduire aussi que, pour tous réels positifs $a$ et $b$, $\sqrt{ab} \leqslant \dfrac{a + b}{2}$.

::: corrige
1. $xy = x(s - x) = -x^2 + sx = -\left(x - \dfrac{s}{2}\right)^2 + \dfrac{s^2}{4} \leqslant \dfrac{s^2}{4}$. Il y a égalité pour $x = \dfrac{s}{2}$, et alors $y = \dfrac{s}{2}$ aussi.
2. La somme de la longueur et de la largeur est fixée : elle vaut $\dfrac{P}{2}$. Leur produit, qui est l’aire, est maximal quand elles sont égales : le rectangle est alors un carré.
3. On prend $s = a + b$ : $ab \leqslant \dfrac{(a+b)^2}{4}$.

   Les deux membres sont positifs et la fonction racine carrée est croissante, donc $\sqrt{ab} \leqslant \dfrac{a + b}{2}$, car $a + b \geqslant 0$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Forme canonique
Écrire sous forme canonique.
1. $3x^2 + 12x + 10$
2. $x^2 - 14x + 52$
3. $-x^2 + 2x - 2$
4. $3x^2 - 36x + 117$
5. $x^2 - 10x + 23$
6. $x^2 + 10x + 20$
7. $2x^2 + 20x + 49$
8. $x^2 + 12x + 45$
9. $x^2 + 2x + 1$
10. $x^2 + 12x + 38$

::: corrige
1. $3(x + 2)^2 - 2$
2. $(x - 7)^2 + 3$
3. $-(x - 1)^2 - 1$
4. $3(x - 6)^2 + 9$
5. $(x - 5)^2 - 2$
6. $(x + 5)^2 - 5$
7. $2(x + 5)^2 - 1$
8. $(x + 6)^2 + 9$
9. $(x + 1)^2$
10. $(x + 6)^2 + 2$
:::

#### Exercice Somme et produit
Factoriser en cherchant deux entiers dont on connaît la somme et le produit.
1. $x^2 + 15x + 54$
2. $x^2 + 3x + 2$
3. $x^2 + 7x + 10$
4. $x^2 - 2x - 48$
5. $x^2 - 2x - 63$
6. $x^2 + 4x - 32$
7. $x^2 + 16x + 63$
8. $x^2 + 5x + 6$
9. $x^2 + 2x - 63$
10. $x^2 - 5x - 24$

::: corrige
1. $(x + 6)(x + 9)$
2. $(x + 1)(x + 2)$
3. $(x + 2)(x + 5)$
4. $(x - 8)(x + 6)$
5. $(x - 9)(x + 7)$
6. $(x - 4)(x + 8)$
7. $(x + 7)(x + 9)$
8. $(x + 2)(x + 3)$
9. $(x - 7)(x + 9)$
10. $(x - 8)(x + 3)$
:::

#### Exercice Signe d’une forme factorisée
Résoudre dans $\mathbb{R}$.
1. $(x + 3)(x - 4) > 0$
2. $-(x + 2)(x - 3) < 0$
3. $-2(x + 1)(x - 2) \leqslant 0$
4. $-3(x + 6)(x + 1) > 0$
5. $(x + 5)(x - 1) \geqslant 0$
6. $-2(x + 5)(x + 1) < 0$
7. $-3(x - 3)(x - 7) \leqslant 0$
8. $2(x - 1)(x - 3) \geqslant 0$

::: corrige
1. $S = ]-\infty \,;\, -3[ \,\cup\, ]4 \,;\, +\infty[$
2. $S = ]-\infty \,;\, -2[ \,\cup\, ]3 \,;\, +\infty[$
3. $S = ]-\infty \,;\, -1] \,\cup\, [2 \,;\, +\infty[$
4. $S = ]-6 \,;\, -1[$
5. $S = ]-\infty \,;\, -5] \,\cup\, [1 \,;\, +\infty[$
6. $S = ]-\infty \,;\, -5[ \,\cup\, ]-1 \,;\, +\infty[$
7. $S = ]-\infty \,;\, 3] \,\cup\, [7 \,;\, +\infty[$
8. $S = ]-\infty \,;\, 1] \,\cup\, [3 \,;\, +\infty[$
:::
