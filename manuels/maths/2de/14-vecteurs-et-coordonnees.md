---
titre: Vecteurs et coordonnées
niveau: 2de
matiere: maths
numero: 14
objectifs: Calculer les coordonnées d’un vecteur | Calculer une distance et les coordonnées d’un milieu | Utiliser le déterminant | Démontrer une propriété géométrique dans un repère
---

## Le cours

### 1. Base orthonormée et coordonnées

::: def
Une **base orthonormée** $\left(\vec{i} \,,\, \vec{j}\right)$ est formée de deux vecteurs de directions perpendiculaires et de norme $1$. Tout vecteur $\vec{u}$ s’écrit d’une seule façon $\vec{u} = x\vec{i} + y\vec{j}$. Ses **coordonnées** sont $\dbinom{x}{y}$.

Dans tout le chapitre, le repère $\left(O \,;\, \vec{i} \,,\, \vec{j}\right)$ est orthonormé.
:::

::: exemple Lire des coordonnées
<figure class="fig"><svg viewBox="0 0 284 204" width="284" height="204" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="42.0" y1="12.0" x2="42.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="70.0" y1="12.0" x2="70.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="98.0" y1="12.0" x2="98.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="126.0" y1="12.0" x2="126.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="154.0" y1="12.0" x2="154.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="12.0" x2="182.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="210.0" y1="12.0" x2="210.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="238.0" y1="12.0" x2="238.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="266.0" y1="12.0" x2="266.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="180.0" x2="266.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="152.0" x2="266.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="124.0" x2="266.0" y2="124.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="96.0" x2="266.0" y2="96.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="68.0" x2="266.0" y2="68.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="40.0" x2="266.0" y2="40.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="266.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="124.0" x2="275.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="98.0" y1="180.0" x2="98.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M270.0 120.0L276.0 124.0L270.0 128.0M94.0 8.0L98.0 2.0L102.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="98.0" y1="124.0" x2="123.0" y2="124.0" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="126.0,124.0 117.8,120.3 117.8,127.7" fill="#FF5A4E"/><line x1="98.0" y1="124.0" x2="98.0" y2="99.0" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="98.0,96.0 94.3,104.2 101.7,104.2" fill="#FF5A4E"/><line x1="154.0" y1="110.0" x2="235.5" y2="55.7" stroke="#2F5BFF" stroke-width="2.2"/><polygon points="238.0,54.0 229.1,55.5 233.2,61.6" fill="#2F5BFF"/><line x1="70.0" y1="40.0" x2="43.3" y2="93.3" stroke="#17A884" stroke-width="2.2"/><polygon points="42.0,96.0 49.0,90.3 42.4,87.0" fill="#17A884"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="42.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="70.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="126.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="154.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="210.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="238.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="266.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="100.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="44.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="138.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="115.0" y="146.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">i</text><path d="M109.4 132.5H120.6M116.6 129.5L120.6 132.5L116.6 135.5" fill="none" stroke="#FF5A4E" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="112.0" y="110.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">j</text><path d="M106.4 96.5H117.6M113.6 93.5L117.6 96.5L113.6 99.5" fill="none" stroke="#FF5A4E" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="192.0" y="73.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">u</text><path d="M186.4 59.5H197.6M193.6 56.5L197.6 59.5L193.6 62.5" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="43.0" y="69.0" fill="#17A884" font-size="13" text-anchor="middle" font-weight="700">v</text><path d="M37.4 55.5H48.6M44.6 52.5L48.6 55.5L44.6 58.5" fill="none" stroke="#17A884" stroke-width="1.2"/></svg></figure>


- Pour $\vec{u}$ : on avance de $3$ et on monte de $2$, donc $\vec{u}\dbinom{3}{2}$.
- Pour $\vec{v}$ : on recule de $1$ et on descend de $2$, donc $\vec{v}\dbinom{-1}{-2}$.
:::

### 2. Calculer avec des coordonnées

::: prop
Pour deux points $A(x_A \,;\, y_A)$ et $B(x_B \,;\, y_B)$ :
$$\overrightarrow{AB}\dbinom{x_B - x_A}{y_B - y_A}$$
Pour deux vecteurs $\vec{u}\dbinom{x}{y}$ et $\vec{v}\dbinom{x'}{y'}$ et un réel $k$ :
- $\vec{u} = \vec{v}$ équivaut à $x = x'$ et $y = y'$ ;
- $\vec{u} + \vec{v}$ a pour coordonnées $\dbinom{x + x'}{y + y'}$ et $k\vec{u}$ a pour coordonnées $\dbinom{kx}{ky}$.
:::

::: exemple
$A(-1 \,;\, 4)$ et $B(3 \,;\, 1)$ : $\overrightarrow{AB}\dbinom{3 - (-1)}{1 - 4}$, donc $\overrightarrow{AB}\dbinom{4}{-3}$.
:::

### 3. Distance et milieu

::: prop
- La norme de $\vec{u}\dbinom{x}{y}$ est $\left\lVert \vec{u}\right\rVert  = \sqrt{x^2 + y^2}$.
- La distance entre $A$ et $B$ est $AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.
- Le milieu de $[AB]$ a pour coordonnées $\left(\dfrac{x_A + x_B}{2} \,;\, \dfrac{y_A + y_B}{2}\right)$.
:::

::: exemple
Avec $A(-1 \,;\, 4)$ et $B(3 \,;\, 1)$ : $AB = \sqrt{4^2 + (-3)^2} = \sqrt{25} = 5$.

Le milieu $I$ a pour coordonnées $\left(\dfrac{-1 + 3}{2} \,;\, \dfrac{4 + 1}{2}\right)$, soit $I\left(1 \,;\, \dfrac{5}{2}\right)$.
:::

### 4. Déterminant et colinéarité

::: def
Le **déterminant** de $\vec{u}\dbinom{x}{y}$ et $\vec{v}\dbinom{x'}{y'}$ est le nombre :
$$\det\left(\vec{u} \,,\, \vec{v}\right) = xy' - x'y$$
:::

::: prop
$\vec{u}$ et $\vec{v}$ sont colinéaires si, et seulement si, $\det\left(\vec{u} \,,\, \vec{v}\right) = 0$.
:::

::: methode Démonstration
Si l’un des vecteurs est nul, il est colinéaire à l’autre et le déterminant est nul. On suppose maintenant que les deux vecteurs ne sont pas nuls.

- Si $\vec{v} = k\vec{u}$, alors $x' = kx$ et $y' = ky$. Donc $xy' - x'y = kxy - kxy = 0$.
- Réciproquement, supposons $xy' - x'y = 0$. $\vec{u}$ n’est pas nul, donc $x \neq 0$ ou $y \neq 0$. Si $x \neq 0$, on pose $k = \dfrac{x'}{x}$. Alors $x' = kx$, et $xy' = x'y = kxy$ donne $y' = ky$ en divisant par $x$. Donc $\vec{v} = k\vec{u}$. Si $x = 0$, alors $y \neq 0$ et on raisonne de même avec $k = \dfrac{y'}{y}$.
:::

::: exemple
$\vec{u}\dbinom{6}{-4}$ et $\vec{v}\dbinom{-9}{6}$ : $\det\left(\vec{u} \,,\, \vec{v}\right) = 6 \times 6 - (-9) \times (-4) = 36 - 36 = 0$. Ils sont colinéaires.
:::

::: methode Choisir le bon outil
- Démontrer qu’un quadrilatère est un **parallélogramme** : deux vecteurs égaux, ou deux diagonales de même milieu.
- Démontrer que trois points sont **alignés**, ou que deux droites sont **parallèles** : un déterminant nul.
- Étudier la nature d’un **triangle** : calculer les trois longueurs, puis utiliser la réciproque du théorème de Pythagore.
:::

## Exercices

Dans tous les exercices, le repère est orthonormé.

### Niveau 1 · Coordonnées de vecteurs

#### Exercice {Échauffement}
Lire les coordonnées de chaque vecteur.

<figure class="fig"><svg viewBox="0 0 318 270" width="318" height="270" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="40.0" y1="12.0" x2="40.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="66.0" y1="12.0" x2="66.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="92.0" y1="12.0" x2="92.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="118.0" y1="12.0" x2="118.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="144.0" y1="12.0" x2="144.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="12.0" x2="170.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="196.0" y1="12.0" x2="196.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="222.0" y1="12.0" x2="222.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="248.0" y1="12.0" x2="248.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="274.0" y1="12.0" x2="274.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="300.0" y1="12.0" x2="300.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="246.0" x2="300.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="220.0" x2="300.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="194.0" x2="300.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="168.0" x2="300.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="142.0" x2="300.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="300.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="90.0" x2="300.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="64.0" x2="300.0" y2="64.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="38.0" x2="300.0" y2="38.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="300.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="142.0" x2="309.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="144.0" y1="246.0" x2="144.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M304.0 138.0L310.0 142.0L304.0 146.0M140.0 8.0L144.0 2.0L148.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="170.0" y1="116.0" x2="245.5" y2="65.7" stroke="#2F5BFF" stroke-width="2.2"/><polygon points="248.0,64.0 239.1,65.5 243.2,71.6" fill="#2F5BFF"/><line x1="118.0" y1="38.0" x2="42.8" y2="63.1" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="40.0,64.0 49.0,64.9 46.6,57.9" fill="#FF5A4E"/><line x1="40.0" y1="116.0" x2="90.7" y2="217.3" stroke="#17A884" stroke-width="2.2"/><polygon points="92.0,220.0 91.6,211.0 85.0,214.3" fill="#17A884"/><line x1="170.0" y1="194.0" x2="271.0" y2="194.0" stroke="#0A0F1F" stroke-width="2.2"/><polygon points="274.0,194.0 265.8,190.3 265.8,197.7" fill="#0A0F1F"/><line x1="287.0" y1="116.0" x2="287.0" y2="41.0" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="287.0,38.0 283.3,46.2 290.7,46.2" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="40.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="70.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="118.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="196.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="222.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="248.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="274.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="300.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="138.0" y="250.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="138.0" y="224.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="138.0" y="198.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="138.0" y="172.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="138.0" y="120.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="138.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="138.0" y="68.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="138.0" y="42.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="138.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="138.0" y="156.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="205.0" y="81.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">a</text><path d="M199.4 67.5H210.6M206.6 64.5L210.6 67.5L206.6 70.5" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="76.0" y="42.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">b</text><path d="M70.4 28.5H81.6M77.6 25.5L81.6 28.5L77.6 31.5" fill="none" stroke="#FF5A4E" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="53.0" y="177.0" fill="#17A884" font-size="13" text-anchor="middle" font-weight="700">c</text><path d="M47.4 163.5H58.6M54.6 160.5L58.6 163.5L54.6 166.5" fill="none" stroke="#17A884" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="222.0" y="185.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">d</text><path d="M216.4 171.5H227.6M223.6 168.5L227.6 171.5L223.6 174.5" fill="none" stroke="#0A0F1F" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="275.0" y="82.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">e</text><path d="M269.4 68.5H280.6M276.6 65.5L280.6 68.5L276.6 71.5" fill="none" stroke="#FF5A4E" stroke-width="1.2"/></svg></figure>


::: corrige
$\vec{a}\dbinom{3}{2}$ ; $\vec{b}\dbinom{-3}{-1}$ ; $\vec{c}\dbinom{2}{-4}$ ; $\vec{d}\dbinom{4}{0}$ ; $\vec{e}\dbinom{0}{3}$
:::

#### Exercice Calculer des coordonnées
On donne $A(2 \,;\, -3)$, $B(-4 \,;\, 1)$ et $C(0 \,;\, 5)$. Calculer les coordonnées des vecteurs :
1. $\overrightarrow{AB}$
2. $\overrightarrow{BC}$
3. $\overrightarrow{CA}$
4. $\overrightarrow{AB} + \overrightarrow{BC}$
5. $2\overrightarrow{AB} - 3\overrightarrow{BC}$

::: corrige
1. $\overrightarrow{AB}\dbinom{-4 - 2}{1 - (-3)}$, soit $\dbinom{-6}{4}$
2. $\overrightarrow{BC}\dbinom{0 - (-4)}{5 - 1}$, soit $\dbinom{4}{4}$
3. $\overrightarrow{CA}\dbinom{2 - 0}{-3 - 5}$, soit $\dbinom{2}{-8}$
4. $\dbinom{-6 + 4}{4 + 4}$, soit $\dbinom{-2}{8}$. C’est bien $\overrightarrow{AC}$, l’opposé de $\overrightarrow{CA}$.
5. $\dbinom{-12 - 12}{8 - 12}$, soit $\dbinom{-24}{-4}$
:::

#### Exercice Trouver un point
On donne $A(1 \,;\, 2)$, $B(5 \,;\, 3)$ et $C(4 \,;\, -2)$. Calculer les coordonnées des points :
1. $D$ tel que $\overrightarrow{AD}\dbinom{-3}{7}$ ;
2. $E$ tel que $\overrightarrow{CE} = \overrightarrow{AB}$ ;
3. $F$ tel que $\overrightarrow{AF} = 2\overrightarrow{BC}$.

::: corrige
1. $x_D - 1 = -3$ et $y_D - 2 = 7$ : $D(-2 \,;\, 9)$.
2. $\overrightarrow{AB}\dbinom{4}{1}$, donc $x_E - 4 = 4$ et $y_E + 2 = 1$ : $E(8 \,;\, -1)$.
3. $\overrightarrow{BC}\dbinom{-1}{-5}$, donc $2\overrightarrow{BC}\dbinom{-2}{-10}$. $x_F - 1 = -2$ et $y_F - 2 = -10$ : $F(-1 \,;\, -8)$.
:::

### Niveau 2 · Distances et milieux

#### Exercice {Échauffement}
Calculer la valeur exacte de la distance $AB$ et les coordonnées du milieu de $[AB]$.
1. $A(1 \,;\, 2)$ et $B(4 \,;\, 6)$
2. $A(-3 \,;\, 5)$ et $B(3 \,;\, 1)$
3. $A(0 \,;\, -2)$ et $B(-1 \,;\, -5)$

::: corrige
1. $AB = \sqrt{3^2 + 4^2} = 5$ ; milieu $\left(\dfrac{5}{2} \,;\, 4\right)$.
2. $AB = \sqrt{6^2 + (-4)^2} = \sqrt{52} = 2\sqrt{13}$ ; milieu $(0 \,;\, 3)$.
3. $AB = \sqrt{(-1)^2 + (-3)^2} = \sqrt{10}$ ; milieu $\left(-\dfrac{1}{2} \,;\, -\dfrac{7}{2}\right)$.
:::

#### Exercice Nature d’un triangle
On donne $A(-1 \,;\, 1)$, $B(3 \,;\, 3)$ et $C(1 \,;\, -3)$.
1. Calculer $AB^2$, $AC^2$ et $BC^2$.
2. En déduire la nature précise du triangle $ABC$.

::: corrige
1. $AB^2 = 4^2 + 2^2 = 20$ ; $AC^2 = 2^2 + (-4)^2 = 20$ ; $BC^2 = (-2)^2 + (-6)^2 = 40$.
2. $AB = AC$ : le triangle est isocèle en $A$. $AB^2 + AC^2 = 40 = BC^2$ : d’après la réciproque du théorème de Pythagore, il est rectangle en $A$. $ABC$ est donc isocèle rectangle en $A$.
:::

#### Exercice Symétrique d’un point
On donne $M(5 \,;\, -1)$ et $I(2 \,;\, 3)$. Calculer les coordonnées du point $N$ tel que $I$ soit le milieu de $[MN]$.

::: corrige
$\overrightarrow{MI} = \overrightarrow{IN}$. $\overrightarrow{MI}\dbinom{-3}{4}$, donc $x_N - 2 = -3$ et $y_N - 3 = 4$ : $N(-1 \,;\, 7)$.
:::

#### Exercice Sur un cercle
$\mathcal{C}$ est le cercle de centre $\Omega(1 \,;\, 2)$ et de rayon $5$. Les points suivants sont-ils sur ce cercle ?
1. $A(4 \,;\, 6)$
2. $B(-4 \,;\, 3)$
3. $C(1 \,;\, -3)$

::: corrige
On compare la distance au centre avec le rayon.
1. $\Omega A = \sqrt{3^2 + 4^2} = 5$ : oui.
2. $\Omega B = \sqrt{(-5)^2 + 1^2} = \sqrt{26} \neq 5$ : non.
3. $\Omega C = \sqrt{0^2 + (-5)^2} = 5$ : oui.
:::

### Niveau 3 · Déterminant

#### Exercice {Échauffement}
Calculer $\det\left(\vec{u} \,,\, \vec{v}\right)$ et dire si les vecteurs sont colinéaires.
1. $\vec{u}\dbinom{2}{3}$ et $\vec{v}\dbinom{4}{6}$
2. $\vec{u}\dbinom{-5}{2}$ et $\vec{v}\dbinom{10}{4}$
3. $\vec{u}\dbinom{0}{7}$ et $\vec{v}\dbinom{0}{-3}$
4. $\vec{u}\dbinom{1/2}{3}$ et $\vec{v}\dbinom{1/3}{2}$

::: corrige
1. $2 \times 6 - 4 \times 3 = 0$ : colinéaires.
2. $-5 \times 4 - 10 \times 2 = -40$ : non colinéaires.
3. $0 \times (-3) - 0 \times 7 = 0$ : colinéaires.
4. $\dfrac{1}{2} \times 2 - \dfrac{1}{3} \times 3 = 1 - 1 = 0$ : colinéaires.
:::

#### Exercice Alignés ou parallèles
1. Les points $A(-2 \,;\, 1)$, $B(1 \,;\, 3)$ et $C(7 \,;\, 7)$ sont-ils alignés ?
2. Les points $D(0 \,;\, 4)$, $E(3 \,;\, 2)$ et $F(8 \,;\, -1)$ sont-ils alignés ?
3. On donne $G(1 \,;\, 0)$, $H(5 \,;\, 2)$, $K(0 \,;\, 3)$ et $L(-6 \,;\, 0)$. Les droites $(GH)$ et $(KL)$ sont-elles parallèles ?

::: corrige
1. $\overrightarrow{AB}\dbinom{3}{2}$ et $\overrightarrow{AC}\dbinom{9}{6}$. $\det = 3 \times 6 - 9 \times 2 = 0$ : ils sont alignés.
2. $\overrightarrow{DE}\dbinom{3}{-2}$ et $\overrightarrow{DF}\dbinom{8}{-5}$. $\det = 3 \times (-5) - 8 \times (-2) = -15 + 16 = 1 \neq 0$ : ils ne sont pas alignés.
3. $\overrightarrow{GH}\dbinom{4}{2}$ et $\overrightarrow{KL}\dbinom{-6}{-3}$. $\det = 4 \times (-3) - (-6) \times 2 = -12 + 12 = 0$ : les droites sont parallèles.
:::

#### Exercice Trouver $m$
Déterminer le réel $m$ pour que les vecteurs soient colinéaires.
1. $\vec{u}\dbinom{3}{m}$ et $\vec{v}\dbinom{6}{10}$
2. $\vec{u}\dbinom{m}{4}$ et $\vec{v}\dbinom{-1}{8}$

::: corrige
1. $3 \times 10 - 6m = 0$ donne $m = 5$.
2. $8m - (-1) \times 4 = 0$ donne $8m = -4$, donc $m = -\dfrac{1}{2}$.
:::

### Niveau 4 · Problèmes

#### Exercice Un parallélogramme particulier
On donne $A(-2 \,;\, -1)$, $B(2 \,;\, 1)$, $C(1 \,;\, 3)$ et $D(-3 \,;\, 1)$.
1. Placer les points dans un repère.
2. Démontrer que $ABCD$ est un parallélogramme.
3. Calculer les longueurs $AC$ et $BD$. En déduire la nature précise de $ABCD$.
4. Calculer son aire.

::: corrige
1. La figure :

<figure class="fig"><svg viewBox="0 0 240 192" width="240" height="192" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="40.0" y1="12.0" x2="40.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="66.0" y1="12.0" x2="66.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="92.0" y1="12.0" x2="92.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="118.0" y1="12.0" x2="118.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="144.0" y1="12.0" x2="144.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="12.0" x2="170.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="196.0" y1="12.0" x2="196.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="222.0" y1="12.0" x2="222.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="168.0" x2="222.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="142.0" x2="222.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="222.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="90.0" x2="222.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="64.0" x2="222.0" y2="64.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="38.0" x2="222.0" y2="38.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="222.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="231.0" y2="116.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="118.0" y1="168.0" x2="118.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M226.0 112.0L232.0 116.0L226.0 120.0M114.0 8.0L118.0 2.0L122.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="66.0" y1="142.0" x2="170.0" y2="90.0" stroke="#2F5BFF" stroke-width="1.9"/><line x1="170.0" y1="90.0" x2="144.0" y2="38.0" stroke="#2F5BFF" stroke-width="1.9"/><line x1="144.0" y1="38.0" x2="40.0" y2="90.0" stroke="#2F5BFF" stroke-width="1.9"/><line x1="40.0" y1="90.0" x2="66.0" y2="142.0" stroke="#2F5BFF" stroke-width="1.9"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="40.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="70.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="110.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="144.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="196.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="222.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="172.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="68.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="42.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="124.0" y="130.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="700">O</text><circle cx="66.0" cy="142.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="57.0" y="153.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><circle cx="170.0" cy="90.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="181.0" y="99.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">B</text><circle cx="144.0" cy="38.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="153.0" y="32.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">C</text><circle cx="40.0" cy="90.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="30.0" y="85.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">D</text></svg></figure>


2. $\overrightarrow{AB}\dbinom{4}{2}$ et $\overrightarrow{DC}\dbinom{4}{2}$, donc $\overrightarrow{AB} = \overrightarrow{DC}$ : $ABCD$ est un parallélogramme.
3. $AC = \sqrt{3^2 + 4^2} = 5$ et $BD = \sqrt{(-5)^2 + 0^2} = 5$. Les diagonales ont la même longueur : le parallélogramme $ABCD$ est un rectangle. $AB = \sqrt{20}$ et $BC = \sqrt{(-1)^2 + 2^2} = \sqrt{5}$ : ce n’est pas un carré.
4. L’aire est $AB \times BC = \sqrt{20} \times \sqrt{5} = \sqrt{100} = 10$ unités d’aire.
:::

#### Exercice Le quatrième sommet
On donne $R(-1 \,;\, 4)$, $S(3 \,;\, 5)$ et $T(6 \,;\, 1)$.
1. Calculer les coordonnées du point $U$ tel que $RSTU$ soit un parallélogramme.
2. Calculer les coordonnées du centre de ce parallélogramme.

::: corrige
1. Il faut $\overrightarrow{RS} = \overrightarrow{UT}$. $\overrightarrow{RS}\dbinom{4}{1}$ et $\overrightarrow{UT}\dbinom{6 - x_U}{1 - y_U}$. $6 - x_U = 4$ donne $x_U = 2$, et $1 - y_U = 1$ donne $y_U = 0$ : $U(2 \,;\, 0)$.
2. Le centre est le milieu de $[RT]$ : $\left(\dfrac{5}{2} \,;\, \dfrac{5}{2}\right)$. On vérifie avec $[SU]$ : $\left(\dfrac{3 + 2}{2} \,;\, \dfrac{5 + 0}{2}\right)$, c’est le même point.
:::

#### Exercice Dans un carré
$ABCD$ est un carré de côté $1$. $E$ est le point tel que $\overrightarrow{BE} = \dfrac{1}{2}\overrightarrow{AB}$. $F$ est le point de $[BC]$ tel que $\overrightarrow{BF} = \dfrac{1}{3}\overrightarrow{BC}$. On se place dans le repère $\left(A \,;\, \overrightarrow{AB} \,,\, \overrightarrow{AD}\right)$.

<figure class="fig"><svg viewBox="0 0 250 176" width="250" height="176" font-family="Inter"><rect x="30.0" y="20.0" width="130.0" height="130.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.7"/><line x1="160.0" y1="150.0" x2="225.0" y2="150.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="30.0" y1="20.0" x2="225.0" y2="150.0" stroke="#FF5A4E" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="30" cy="150" r="3.2" fill="#0A0F1F"/><circle cx="160" cy="150" r="3.2" fill="#0A0F1F"/><circle cx="160" cy="20" r="3.2" fill="#0A0F1F"/><circle cx="30" cy="20" r="3.2" fill="#0A0F1F"/><circle cx="225" cy="150" r="3.2" fill="#0A0F1F"/><circle cx="160" cy="106.7" r="3.2" fill="#0A0F1F"/><text x="20.0" y="166.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="160.0" y="169.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="172.0" y="18.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="20.0" y="18.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="236.0" y="166.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text x="174.0" y="102.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text></svg></figure>


1. Donner les coordonnées de $A$, $B$, $C$ et $D$ dans ce repère.
2. Calculer les coordonnées de $E$ et de $F$.
3. Démontrer que $D$, $F$ et $E$ sont alignés.

::: corrige
1. $A(0 \,;\, 0)$, $B(1 \,;\, 0)$, $C(1 \,;\, 1)$ et $D(0 \,;\, 1)$.
2. $\overrightarrow{AB}\dbinom{1}{0}$, donc $x_E - 1 = \dfrac{1}{2}$ et $y_E = 0$ : $E\left(\dfrac{3}{2} \,;\, 0\right)$. $\overrightarrow{BC}\dbinom{0}{1}$, donc $F\left(1 \,;\, \dfrac{1}{3}\right)$.
3. $\overrightarrow{DE}\dbinom{3/2}{-1}$ et $\overrightarrow{DF}\dbinom{1}{-2/3}$. $\det = \dfrac{3}{2} \times \left(-\dfrac{2}{3}\right) - 1 \times (-1) = -1 + 1 = 0$. Les vecteurs sont colinéaires : $D$, $F$ et $E$ sont alignés.
:::

#### Exercice Une fonction Python {Algorithmique}
On veut une fonction qui dit si trois points sont alignés. Recopier et compléter les lignes à trous.

```
def alignes(xA, yA, xB, yB, xC, yC):
    x1 = xB - xA
    y1 = ...
    x2 = xC - xA
    y2 = ...
    det = ...
    if det == 0:
        return True
    else:
        return False
```

::: corrige
On calcule les coordonnées de $\overrightarrow{AB}$ et de $\overrightarrow{AC}$, puis le déterminant.
- `y1 = yB - yA`
- `y2 = yC - yA`
- `det = x1 * y2 - x2 * y1`
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
On donne $A(-3 \,;\, 2)$, $B(1 \,;\, 4)$, $C(3 \,;\, 0)$ et $D(-1 \,;\, -2)$.
1. Calculer les coordonnées de $\overrightarrow{AB}$ et de $\overrightarrow{DC}$. Que peut-on en déduire pour $ABCD$ ?
2. Calculer $AB$, $BC$ et $AC$. Démontrer que $ABCD$ est un carré.
3. $E$ est le point de coordonnées $(9 \,;\, 8)$. Les points $A$, $B$ et $E$ sont-ils alignés ?

::: corrige
1. $\overrightarrow{AB}\dbinom{4}{2}$ et $\overrightarrow{DC}\dbinom{4}{2}$. Les vecteurs sont égaux : $ABCD$ est un parallélogramme.
2. $AB = \sqrt{16 + 4} = \sqrt{20}$ ; $BC = \sqrt{2^2 + (-4)^2} = \sqrt{20}$ ; $AC = \sqrt{6^2 + (-2)^2} = \sqrt{40}$. $AB = BC$ : $ABCD$ est un losange. $AB^2 + BC^2 = 40 = AC^2$ : l’angle en $B$ est droit. Un losange qui a un angle droit est un carré.
3. $\overrightarrow{AE}\dbinom{12}{6}$. $\det\left(\overrightarrow{AB} \,,\, \overrightarrow{AE}\right) = 4 \times 6 - 12 \times 2 = 0$ : oui, ils sont alignés.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
On donne $A(-2 \,;\, -1)$, $B(4 \,;\, 1)$ et $C(-4 \,;\, 5)$.
1. Calculer les coordonnées de $\overrightarrow{AB}$ et du milieu $M$ de $[AB]$.
2. Calculer les coordonnées du point $D$ tel que $ABCD$ soit un parallélogramme.
3. Calculer $AB$, $AC$ et $BC$ (valeurs exactes). Quelle est la nature du triangle $ABC$ ?
4. Les vecteurs $\vec{u}\dbinom{3}{-2}$ et $\vec{v}\dbinom{-4{,}5}{3}$ sont-ils colinéaires ?

::: corrige
1. $\overrightarrow{AB}\dbinom{6}{2}$. $M\left(\dfrac{-2 + 4}{2} \,;\, \dfrac{-1 + 1}{2}\right)$, soit $M(1 \,;\, 0)$.
2. $ABCD$ est un parallélogramme quand $\overrightarrow{AD} = \overrightarrow{BC}$. $\overrightarrow{BC}\dbinom{-8}{4}$, donc $x_D + 2 = -8$ et $y_D + 1 = 4$ : $D(-10 \,;\, 3)$.
3. $AB = \sqrt{6^2 + 2^2} = \sqrt{40}$ ; $AC = \sqrt{(-2)^2 + 6^2} = \sqrt{40}$ ; $BC = \sqrt{(-8)^2 + 4^2} = \sqrt{80}$. $AB = AC$ et $AB^2 + AC^2 = 80 = BC^2$ : d’après la réciproque du théorème de Pythagore, $ABC$ est rectangle et isocèle en $A$.
4. $\det\left(\vec{u} \,,\, \vec{v}\right) = 3 \times 3 - (-4{,}5) \times (-2) = 9 - 9 = 0$ : oui, ils sont colinéaires.
:::

#### Exercice Défi {Approfondissement}
On donne $A(1 \,;\, 1)$ et $B(7 \,;\, 3)$. Déterminer les coordonnées du point $M$ de l’axe des abscisses qui est à la même distance de $A$ et de $B$.

::: corrige
$M$ est sur l’axe des abscisses : $M(x \,;\, 0)$. $MA^2 = (1 - x)^2 + 1 = x^2 - 2x + 2$ et $MB^2 = (7 - x)^2 + 9 = x^2 - 14x + 58$.

$MA = MB$ donne $x^2 - 2x + 2 = x^2 - 14x + 58$, donc $12x = 56$ et $x = \dfrac{14}{3}$. $M\left(\dfrac{14}{3} \,;\, 0\right)$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Coordonnées, milieu, distance
Calculer les coordonnées de $\overrightarrow{AB}$, celles du milieu de $[AB]$, puis la valeur exacte de $AB$.
1. $A(-6 \,;\, -2)$ et $B(0 \,;\, -3)$
2. $A(1 \,;\, 8)$ et $B(3 \,;\, 2)$
3. $A(7 \,;\, 5)$ et $B(-2 \,;\, -3)$
4. $A(1 \,;\, -4)$ et $B(2 \,;\, -2)$
5. $A(-3 \,;\, -3)$ et $B(3 \,;\, 4)$
6. $A(7 \,;\, -6)$ et $B(1 \,;\, -7)$
7. $A(5 \,;\, -6)$ et $B(6 \,;\, 7)$
8. $A(2 \,;\, 3)$ et $B(5 \,;\, -4)$

::: corrige
1. $\overrightarrow{AB}\dbinom{6}{-1}$ ; milieu $\left(-3 \,;\, -\dfrac{5}{2}\right)$ ; $AB = \sqrt{37}$
2. $\overrightarrow{AB}\dbinom{2}{-6}$ ; milieu $\left(2 \,;\, 5\right)$ ; $AB = \sqrt{40} = 2\sqrt{10}$
3. $\overrightarrow{AB}\dbinom{-9}{-8}$ ; milieu $\left(\dfrac{5}{2} \,;\, 1\right)$ ; $AB = \sqrt{145}$
4. $\overrightarrow{AB}\dbinom{1}{2}$ ; milieu $\left(\dfrac{3}{2} \,;\, -3\right)$ ; $AB = \sqrt{5}$
5. $\overrightarrow{AB}\dbinom{6}{7}$ ; milieu $\left(0 \,;\, \dfrac{1}{2}\right)$ ; $AB = \sqrt{85}$
6. $\overrightarrow{AB}\dbinom{-6}{-1}$ ; milieu $\left(4 \,;\, -\dfrac{13}{2}\right)$ ; $AB = \sqrt{37}$
7. $\overrightarrow{AB}\dbinom{1}{13}$ ; milieu $\left(\dfrac{11}{2} \,;\, \dfrac{1}{2}\right)$ ; $AB = \sqrt{170}$
8. $\overrightarrow{AB}\dbinom{3}{-7}$ ; milieu $\left(\dfrac{7}{2} \,;\, -\dfrac{1}{2}\right)$ ; $AB = \sqrt{58}$
:::

#### Exercice Déterminant
Calculer $\det\left(\vec{u} \,,\, \vec{v}\right)$ et dire si les vecteurs sont colinéaires.
1. $\vec{u}\dbinom{3}{-4}$ et $\vec{v}\dbinom{9}{-12}$
2. $\vec{u}\dbinom{-10}{4}$ et $\vec{v}\dbinom{-10}{4}$
3. $\vec{u}\dbinom{-5}{3}$ et $\vec{v}\dbinom{6}{8}$
4. $\vec{u}\dbinom{1}{1}$ et $\vec{v}\dbinom{-3}{-3}$
5. $\vec{u}\dbinom{-1}{3}$ et $\vec{v}\dbinom{-4}{12}$
6. $\vec{u}\dbinom{-5}{-5}$ et $\vec{v}\dbinom{-15}{-15}$
7. $\vec{u}\dbinom{10}{-10}$ et $\vec{v}\dbinom{10}{-10}$
8. $\vec{u}\dbinom{-1}{-5}$ et $\vec{v}\dbinom{-2}{9}$

::: corrige
1. $3 \times (-12) - 9 \times (-4) = 0$ : colinéaires
2. $-10 \times 4 - (-10) \times 4 = 0$ : colinéaires
3. $-5 \times 8 - 6 \times 3 = -58$ : non colinéaires
4. $1 \times (-3) - (-3) \times 1 = 0$ : colinéaires
5. $-1 \times 12 - (-4) \times 3 = 0$ : colinéaires
6. $-5 \times (-15) - (-15) \times (-5) = 0$ : colinéaires
7. $10 \times (-10) - 10 \times (-10) = 0$ : colinéaires
8. $-1 \times 9 - (-2) \times (-5) = -19$ : non colinéaires
:::
