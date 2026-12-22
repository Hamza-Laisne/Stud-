---
titre: Droites du plan
niveau: 2de
matiere: maths
numero: 15
objectifs: Trouver un vecteur directeur | Déterminer une équation cartésienne ou réduite | Reconnaître des droites parallèles ou sécantes | Calculer un point d’intersection
---

## Le cours

### 1. Vecteur directeur

::: def
Un **vecteur directeur** d’une droite est un vecteur non nul qui a la même direction que cette droite. Si $A$ et $B$ sont deux points distincts de la droite, $\overrightarrow{AB}$ est un vecteur directeur.
:::

::: attention
Une droite a une infinité de vecteurs directeurs : tous les vecteurs non nuls colinéaires à l’un d’eux.
:::

### 2. Équation cartésienne

::: prop
- Toute droite a une équation de la forme $ax + by + c = 0$, avec $a$ et $b$ qui ne sont pas tous les deux nuls. C’est une **équation cartésienne** de la droite.
- Le vecteur $\vec{u}\dbinom{-b}{a}$ est un vecteur directeur de cette droite.
:::

::: methode Trouver une équation cartésienne
$d$ passe par $A(2 \,;\, 1)$ et a pour vecteur directeur $\vec{u}\dbinom{3}{4}$. Un point $M(x \,;\, y)$ est sur $d$ si, et seulement si, $\overrightarrow{AM}\dbinom{x - 2}{y - 1}$ et $\vec{u}$ sont colinéaires :

$(x - 2) \times 4 - 3 \times (y - 1) = 0$

$4x - 8 - 3y + 3 = 0$

$4x - 3y - 5 = 0$ est une équation cartésienne de $d$. On vérifie avec $A$ : $8 - 3 - 5 = 0$.
:::

### 3. Équation réduite

::: prop
- Une droite **non parallèle à l’axe des ordonnées** a une unique équation de la forme $y = mx + p$ : c’est son **équation réduite**. $m$ est la **pente** (ou coefficient directeur) et $p$ l’ordonnée à l’origine. $\dbinom{1}{m}$ est un vecteur directeur.
- Une droite **parallèle à l’axe des ordonnées** a une équation de la forme $x = k$. Elle n’a pas de pente.
:::

::: prop Pente
Si $A$ et $B$ sont deux points d’une droite avec $x_A \neq x_B$ :
$$m = \dfrac{y_B - y_A}{x_B - x_A}$$
:::

::: exemple Équation réduite de $(AB)$ avec $A(1 \,;\, 5)$ et $B(4 \,;\, -1)$
$m = \dfrac{-1 - 5}{4 - 1} = \dfrac{-6}{3} = -2$, donc $y = -2x + p$.

$A$ est sur la droite : $5 = -2 \times 1 + p$, donc $p = 7$. L’équation réduite est $y = -2x + 7$.
:::

::: exemple Passer de l’une à l’autre
$2x - 5y + 10 = 0$ donne $5y = 2x + 10$, donc $y = \dfrac{2}{5}x + 2$.
:::

### 4. Positions relatives

::: prop
- Deux droites sont **parallèles** si, et seulement si, leurs vecteurs directeurs sont colinéaires.
- Deux droites d’équations $y = mx + p$ et $y = m'x + p'$ sont parallèles si, et seulement si, $m = m'$. Sinon, elles sont **sécantes**.
:::

::: methode Trouver le point d’intersection
Les droites d’équations $y = 2x - 1$ et $y = -x + 5$ ont des pentes différentes : elles sont sécantes. Les coordonnées du point d’intersection vérifient les deux équations :

$2x - 1 = -x + 5$, donc $3x = 6$ et $x = 2$. Alors $y = 2 \times 2 - 1 = 3$.

Le point d’intersection est $(2 \,;\, 3)$. On vérifie : $-2 + 5 = 3$.

<figure class="fig"><svg viewBox="0 0 208 234" width="208" height="234" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="210.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="12.0" x2="36.0" y2="210.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="58.0" y1="12.0" x2="58.0" y2="210.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="80.0" y1="12.0" x2="80.0" y2="210.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="102.0" y1="12.0" x2="102.0" y2="210.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="124.0" y1="12.0" x2="124.0" y2="210.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="146.0" y1="12.0" x2="146.0" y2="210.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="168.0" y1="12.0" x2="168.0" y2="210.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="190.0" y1="12.0" x2="190.0" y2="210.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="210.0" x2="190.0" y2="210.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="188.0" x2="190.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="166.0" x2="190.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="144.0" x2="190.0" y2="144.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="122.0" x2="190.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="100.0" x2="190.0" y2="100.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="78.0" x2="190.0" y2="78.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="56.0" x2="190.0" y2="56.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="34.0" x2="190.0" y2="34.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="190.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="144.0" x2="199.0" y2="144.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="58.0" y1="210.0" x2="58.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M194.0 140.0L200.0 144.0L194.0 148.0M54.0 8.0L58.0 2.0L62.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="36.0,210.0 36.0,210.0 36.7,208.5 37.5,207.1 38.2,205.6 38.9,204.1 39.7,202.7 40.4,201.2 41.1,199.7 41.9,198.3 42.6,196.8 43.3,195.3 44.1,193.9 44.8,192.4 45.5,190.9 46.3,189.5 47.0,188.0 47.7,186.5 48.5,185.1 49.2,183.6 49.9,182.1 50.7,180.7 51.4,179.2 52.1,177.7 52.9,176.3 53.6,174.8 54.3,173.3 55.1,171.9 55.8,170.4 56.5,168.9 57.3,167.5 58.0,166.0 58.7,164.5 59.5,163.1 60.2,161.6 60.9,160.1 61.7,158.7 62.4,157.2 63.1,155.7 63.9,154.3 64.6,152.8 65.3,151.3 66.1,149.9 66.8,148.4 67.5,146.9 68.3,145.5 69.0,144.0 69.7,142.5 70.5,141.1 71.2,139.6 71.9,138.1 72.7,136.7 73.4,135.2 74.1,133.7 74.9,132.3 75.6,130.8 76.3,129.3 77.1,127.9 77.8,126.4 78.5,124.9 79.3,123.5 80.0,122.0 80.7,120.5 81.5,119.1 82.2,117.6 82.9,116.1 83.7,114.7 84.4,113.2 85.1,111.7 85.9,110.3 86.6,108.8 87.3,107.3 88.1,105.9 88.8,104.4 89.5,102.9 90.3,101.5 91.0,100.0 91.7,98.5 92.5,97.1 93.2,95.6 93.9,94.1 94.7,92.7 95.4,91.2 96.1,89.7 96.9,88.3 97.6,86.8 98.3,85.3 99.1,83.9 99.8,82.4 100.5,80.9 101.3,79.5 102.0,78.0 102.7,76.5 103.5,75.1 104.2,73.6 104.9,72.1 105.7,70.7 106.4,69.2 107.1,67.7 107.9,66.3 108.6,64.8 109.3,63.3 110.1,61.9 110.8,60.4 111.5,58.9 112.3,57.5 113.0,56.0 113.7,54.5 114.5,53.1 115.2,51.6 115.9,50.1 116.7,48.7 117.4,47.2 118.1,45.7 118.9,44.3 119.6,42.8 120.3,41.3 121.1,39.9 121.8,38.4 122.5,36.9 123.3,35.5 124.0,34.0 124.7,32.5 125.5,31.1 126.2,29.6 126.9,28.1 127.7,26.7 128.4,25.2 129.1,23.7 129.9,22.3 130.6,20.8 131.3,19.3 132.1,17.9 132.8,16.4 133.5,14.9 134.3,13.5 135.0,12.0 135.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="36.0,12.0 36.0,12.0 36.7,12.7 37.5,13.5 38.2,14.2 38.9,14.9 39.7,15.7 40.4,16.4 41.1,17.1 41.9,17.9 42.6,18.6 43.3,19.3 44.1,20.1 44.8,20.8 45.5,21.5 46.3,22.3 47.0,23.0 47.7,23.7 48.5,24.5 49.2,25.2 49.9,25.9 50.7,26.7 51.4,27.4 52.1,28.1 52.9,28.9 53.6,29.6 54.3,30.3 55.1,31.1 55.8,31.8 56.5,32.5 57.3,33.3 58.0,34.0 58.7,34.7 59.5,35.5 60.2,36.2 60.9,36.9 61.7,37.7 62.4,38.4 63.1,39.1 63.9,39.9 64.6,40.6 65.3,41.3 66.1,42.1 66.8,42.8 67.5,43.5 68.3,44.3 69.0,45.0 69.7,45.7 70.5,46.5 71.2,47.2 71.9,47.9 72.7,48.7 73.4,49.4 74.1,50.1 74.9,50.9 75.6,51.6 76.3,52.3 77.1,53.1 77.8,53.8 78.5,54.5 79.3,55.3 80.0,56.0 80.7,56.7 81.5,57.5 82.2,58.2 82.9,58.9 83.7,59.7 84.4,60.4 85.1,61.1 85.9,61.9 86.6,62.6 87.3,63.3 88.1,64.1 88.8,64.8 89.5,65.5 90.3,66.3 91.0,67.0 91.7,67.7 92.5,68.5 93.2,69.2 93.9,69.9 94.7,70.7 95.4,71.4 96.1,72.1 96.9,72.9 97.6,73.6 98.3,74.3 99.1,75.1 99.8,75.8 100.5,76.5 101.3,77.3 102.0,78.0 102.7,78.7 103.5,79.5 104.2,80.2 104.9,80.9 105.7,81.7 106.4,82.4 107.1,83.1 107.9,83.9 108.6,84.6 109.3,85.3 110.1,86.1 110.8,86.8 111.5,87.5 112.3,88.3 113.0,89.0 113.7,89.7 114.5,90.5 115.2,91.2 115.9,91.9 116.7,92.7 117.4,93.4 118.1,94.1 118.9,94.9 119.6,95.6 120.3,96.3 121.1,97.1 121.8,97.8 122.5,98.5 123.3,99.3 124.0,100.0 124.7,100.7 125.5,101.5 126.2,102.2 126.9,102.9 127.7,103.7 128.4,104.4 129.1,105.1 129.9,105.9 130.6,106.6 131.3,107.3 132.1,108.1 132.8,108.8 133.5,109.5 134.3,110.3 135.0,111.0 135.7,111.7 136.5,112.5 137.2,113.2 137.9,113.9 138.7,114.7 139.4,115.4 140.1,116.1 140.9,116.9 141.6,117.6 142.3,118.3 143.1,119.1 143.8,119.8 144.5,120.5 145.3,121.3 146.0,122.0 146.7,122.7 147.5,123.5 148.2,124.2 148.9,124.9 149.7,125.7 150.4,126.4 151.1,127.1 151.9,127.9 152.6,128.6 153.3,129.3 154.1,130.1 154.8,130.8 155.5,131.5 156.3,132.3 157.0,133.0 157.7,133.7 158.5,134.5 159.2,135.2 159.9,135.9 160.7,136.7 161.4,137.4 162.1,138.1 162.9,138.9 163.6,139.6 164.3,140.3 165.1,141.1 165.8,141.8 166.5,142.5 167.3,143.3 168.0,144.0 168.7,144.7 169.5,145.5 170.2,146.2 170.9,146.9 171.7,147.7 172.4,148.4 173.1,149.1 173.9,149.9 174.6,150.6 175.3,151.3 176.1,152.1 176.8,152.8 177.5,153.5 178.3,154.3 179.0,155.0 179.7,155.7 180.5,156.5 181.2,157.2 181.9,157.9 182.7,158.7 183.4,159.4 184.1,160.1 184.9,160.9 185.6,161.6 186.3,162.3 187.1,163.1 187.8,163.8 188.5,164.5 189.3,165.3 190.0,166.0" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="36.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="80.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="102.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="124.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="146.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="190.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="52.0" y="218.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="64.0" y="192.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="52.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="52.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="52.0" y="104.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="52.0" y="82.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="52.0" y="60.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="52.0" y="42.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="52.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="52.0" y="158.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="102.0" cy="78.0" r="3.4" fill="#0A0F1F"/></svg></figure>

:::

::: exemple Un système d’équations
Résoudre $\left\{\begin{array}{l} 3x + y = 9 \\ x - y = -1 \end{array}\right.$, c’est chercher le point commun à deux droites. La seconde équation donne $y = x + 1$. On remplace dans la première : $3x + x + 1 = 9$, donc $x = 2$ et $y = 3$. La solution est le couple $(2 \,;\, 3)$.
:::

## Exercices

### Niveau 1 · Vecteurs directeurs et équations

#### Exercice {Échauffement}
Donner un vecteur directeur de chaque droite.
1. La droite $(AB)$, avec $A(1 \,;\, -2)$ et $B(4 \,;\, 3)$
2. La droite d’équation $5x + 2y - 1 = 0$
3. La droite d’équation $y = -3x + 8$
4. La droite d’équation $x = 6$
5. La droite d’équation $y = 4$

::: corrige
D’autres réponses sont possibles : tout vecteur non nul colinéaire convient.
1. $\overrightarrow{AB}\dbinom{3}{5}$
2. $\dbinom{-b}{a}$, soit $\dbinom{-2}{5}$
3. $\dbinom{1}{-3}$
4. $\dbinom{0}{1}$ : la droite est parallèle à l’axe des ordonnées.
5. $\dbinom{1}{0}$ : la droite est parallèle à l’axe des abscisses.
:::

#### Exercice Appartenir à une droite
$d$ est la droite d’équation $2x - 3y + 6 = 0$.
1. Les points $A(3 \,;\, 4)$, $B(-1 \,;\, 1)$ et $C(0 \,;\, 2)$ sont-ils sur $d$ ?
2. Quel est le point de $d$ d’abscisse $-6$ ?
3. Quel est le point d’intersection de $d$ avec l’axe des abscisses ?

::: corrige
1. $A$ : $6 - 12 + 6 = 0$, oui. $B$ : $-2 - 3 + 6 = 1$, non. $C$ : $0 - 6 + 6 = 0$, oui.
2. $-12 - 3y + 6 = 0$ donne $y = -2$ : le point $(-6 \,;\, -2)$.
3. $y = 0$ donne $2x + 6 = 0$, donc $x = -3$ : le point $(-3 \,;\, 0)$.
:::

#### Exercice Équation cartésienne
Déterminer une équation cartésienne de la droite qui passe par $A$ et a pour vecteur directeur $\vec{u}$.
1. $A(1 \,;\, 3)$ et $\vec{u}\dbinom{2}{5}$
2. $A(-2 \,;\, 0)$ et $\vec{u}\dbinom{4}{-1}$
3. $A(5 \,;\, -1)$ et $\vec{u}\dbinom{0}{3}$

::: corrige
1. $5(x - 1) - 2(y - 3) = 0$, soit $5x - 2y + 1 = 0$.
2. $-1(x + 2) - 4(y - 0) = 0$, soit $-x - 4y - 2 = 0$, ou encore $x + 4y + 2 = 0$.
3. $3(x - 5) - 0 \times (y + 1) = 0$, soit $3x - 15 = 0$, ou encore $x = 5$.
:::

### Niveau 2 · Équation réduite et tracé

#### Exercice Lire {Échauffement}
Lire l’équation réduite, ou l’équation de la forme $x = k$, de chaque droite.

<figure class="fig"><svg viewBox="0 0 282 261" width="282" height="261" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="237.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="39.0" y1="12.0" x2="39.0" y2="237.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="64.0" y1="12.0" x2="64.0" y2="237.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="89.0" y1="12.0" x2="89.0" y2="237.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="114.0" y1="12.0" x2="114.0" y2="237.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="139.0" y1="12.0" x2="139.0" y2="237.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="164.0" y1="12.0" x2="164.0" y2="237.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="189.0" y1="12.0" x2="189.0" y2="237.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="214.0" y1="12.0" x2="214.0" y2="237.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="239.0" y1="12.0" x2="239.0" y2="237.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="264.0" y1="12.0" x2="264.0" y2="237.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="237.0" x2="264.0" y2="237.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="212.0" x2="264.0" y2="212.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="187.0" x2="264.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="162.0" x2="264.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="137.0" x2="264.0" y2="137.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="112.0" x2="264.0" y2="112.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="87.0" x2="264.0" y2="87.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="62.0" x2="264.0" y2="62.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="37.0" x2="264.0" y2="37.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="264.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="137.0" x2="273.0" y2="137.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="139.0" y1="237.0" x2="139.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M268.0 133.0L274.0 137.0L268.0 141.0M135.0 8.0L139.0 2.0L143.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,212.0 15.0,211.0 16.1,209.9 17.1,208.9 18.2,207.8 19.2,206.8 20.2,205.8 21.3,204.7 22.3,203.7 23.4,202.6 24.4,201.6 25.5,200.5 26.5,199.5 27.5,198.5 28.6,197.4 29.6,196.4 30.7,195.3 31.7,194.3 32.8,193.2 33.8,192.2 34.8,191.2 35.9,190.1 36.9,189.1 38.0,188.0 39.0,187.0 40.0,186.0 41.1,184.9 42.1,183.9 43.2,182.8 44.2,181.8 45.2,180.8 46.3,179.7 47.3,178.7 48.4,177.6 49.4,176.6 50.5,175.5 51.5,174.5 52.5,173.5 53.6,172.4 54.6,171.4 55.7,170.3 56.7,169.3 57.8,168.2 58.8,167.2 59.8,166.2 60.9,165.1 61.9,164.1 63.0,163.0 64.0,162.0 65.0,161.0 66.1,159.9 67.1,158.9 68.2,157.8 69.2,156.8 70.2,155.8 71.3,154.7 72.3,153.7 73.4,152.6 74.4,151.6 75.5,150.5 76.5,149.5 77.5,148.5 78.6,147.4 79.6,146.4 80.7,145.3 81.7,144.3 82.8,143.2 83.8,142.2 84.8,141.2 85.9,140.1 86.9,139.1 88.0,138.0 89.0,137.0 90.0,136.0 91.1,134.9 92.1,133.9 93.2,132.8 94.2,131.8 95.2,130.8 96.3,129.7 97.3,128.7 98.4,127.6 99.4,126.6 100.5,125.5 101.5,124.5 102.5,123.5 103.6,122.4 104.6,121.4 105.7,120.3 106.7,119.3 107.8,118.2 108.8,117.2 109.8,116.2 110.9,115.1 111.9,114.1 113.0,113.0 114.0,112.0 115.0,111.0 116.1,109.9 117.1,108.9 118.2,107.8 119.2,106.8 120.2,105.8 121.3,104.7 122.3,103.7 123.4,102.6 124.4,101.6 125.5,100.5 126.5,99.5 127.5,98.5 128.6,97.4 129.6,96.4 130.7,95.3 131.7,94.3 132.8,93.2 133.8,92.2 134.8,91.2 135.9,90.1 136.9,89.1 138.0,88.0 139.0,87.0 140.0,86.0 141.1,84.9 142.1,83.9 143.2,82.8 144.2,81.8 145.2,80.8 146.3,79.7 147.3,78.7 148.4,77.6 149.4,76.6 150.5,75.5 151.5,74.5 152.5,73.5 153.6,72.4 154.6,71.4 155.7,70.3 156.7,69.3 157.8,68.2 158.8,67.2 159.8,66.2 160.9,65.1 161.9,64.1 163.0,63.0 164.0,62.0 165.0,61.0 166.1,59.9 167.1,58.9 168.2,57.8 169.2,56.8 170.2,55.8 171.3,54.7 172.3,53.7 173.4,52.6 174.4,51.6 175.5,50.5 176.5,49.5 177.5,48.5 178.6,47.4 179.6,46.4 180.7,45.3 181.7,44.3 182.8,43.2 183.8,42.2 184.8,41.2 185.9,40.1 186.9,39.1 188.0,38.0 189.0,37.0 190.0,36.0 191.1,34.9 192.1,33.9 193.2,32.8 194.2,31.8 195.2,30.8 196.3,29.7 197.3,28.7 198.4,27.6 199.4,26.6 200.5,25.5 201.5,24.5 202.5,23.5 203.6,22.4 204.6,21.4 205.7,20.3 206.7,19.3 207.8,18.2 208.8,17.2 209.8,16.2 210.9,15.1 211.9,14.1 213.0,13.0 214.0,12.0 214.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="64.0,12.0 64.0,12.0 65.0,14.1 66.1,16.2 67.1,18.2 68.2,20.3 69.2,22.4 70.2,24.5 71.3,26.6 72.3,28.7 73.4,30.8 74.4,32.8 75.5,34.9 76.5,37.0 77.5,39.1 78.6,41.2 79.6,43.2 80.7,45.3 81.7,47.4 82.8,49.5 83.8,51.6 84.8,53.7 85.9,55.8 86.9,57.8 88.0,59.9 89.0,62.0 90.0,64.1 91.1,66.2 92.1,68.2 93.2,70.3 94.2,72.4 95.2,74.5 96.3,76.6 97.3,78.7 98.4,80.8 99.4,82.8 100.5,84.9 101.5,87.0 102.5,89.1 103.6,91.2 104.6,93.2 105.7,95.3 106.7,97.4 107.8,99.5 108.8,101.6 109.8,103.7 110.9,105.8 111.9,107.8 113.0,109.9 114.0,112.0 115.0,114.1 116.1,116.2 117.1,118.2 118.2,120.3 119.2,122.4 120.2,124.5 121.3,126.6 122.3,128.7 123.4,130.8 124.4,132.8 125.5,134.9 126.5,137.0 127.5,139.1 128.6,141.2 129.6,143.2 130.7,145.3 131.7,147.4 132.8,149.5 133.8,151.6 134.8,153.7 135.9,155.8 136.9,157.8 138.0,159.9 139.0,162.0 140.0,164.1 141.1,166.2 142.1,168.2 143.2,170.3 144.2,172.4 145.2,174.5 146.3,176.6 147.3,178.7 148.4,180.8 149.4,182.8 150.5,184.9 151.5,187.0 152.5,189.1 153.6,191.2 154.6,193.2 155.7,195.3 156.7,197.4 157.8,199.5 158.8,201.6 159.8,203.7 160.9,205.8 161.9,207.8 163.0,209.9 164.0,212.0 165.0,214.1 166.1,216.2 167.1,218.2 168.2,220.3 169.2,222.4 170.2,224.5 171.3,226.6 172.3,228.7 173.4,230.8 174.4,232.8 175.5,234.9 176.5,237.0 176.5,237.0" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><polyline points="14.0,212.0 15.0,212.0 16.1,212.0 17.1,212.0 18.2,212.0 19.2,212.0 20.2,212.0 21.3,212.0 22.3,212.0 23.4,212.0 24.4,212.0 25.5,212.0 26.5,212.0 27.5,212.0 28.6,212.0 29.6,212.0 30.7,212.0 31.7,212.0 32.8,212.0 33.8,212.0 34.8,212.0 35.9,212.0 36.9,212.0 38.0,212.0 39.0,212.0 40.0,212.0 41.1,212.0 42.1,212.0 43.2,212.0 44.2,212.0 45.2,212.0 46.3,212.0 47.3,212.0 48.4,212.0 49.4,212.0 50.5,212.0 51.5,212.0 52.5,212.0 53.6,212.0 54.6,212.0 55.7,212.0 56.7,212.0 57.8,212.0 58.8,212.0 59.8,212.0 60.9,212.0 61.9,212.0 63.0,212.0 64.0,212.0 65.0,212.0 66.1,212.0 67.1,212.0 68.2,212.0 69.2,212.0 70.2,212.0 71.3,212.0 72.3,212.0 73.4,212.0 74.4,212.0 75.5,212.0 76.5,212.0 77.5,212.0 78.6,212.0 79.6,212.0 80.7,212.0 81.7,212.0 82.8,212.0 83.8,212.0 84.8,212.0 85.9,212.0 86.9,212.0 88.0,212.0 89.0,212.0 90.0,212.0 91.1,212.0 92.1,212.0 93.2,212.0 94.2,212.0 95.2,212.0 96.3,212.0 97.3,212.0 98.4,212.0 99.4,212.0 100.5,212.0 101.5,212.0 102.5,212.0 103.6,212.0 104.6,212.0 105.7,212.0 106.7,212.0 107.8,212.0 108.8,212.0 109.8,212.0 110.9,212.0 111.9,212.0 113.0,212.0 114.0,212.0 115.0,212.0 116.1,212.0 117.1,212.0 118.2,212.0 119.2,212.0 120.2,212.0 121.3,212.0 122.3,212.0 123.4,212.0 124.4,212.0 125.5,212.0 126.5,212.0 127.5,212.0 128.6,212.0 129.6,212.0 130.7,212.0 131.7,212.0 132.8,212.0 133.8,212.0 134.8,212.0 135.9,212.0 136.9,212.0 138.0,212.0 139.0,212.0 140.0,212.0 141.1,212.0 142.1,212.0 143.2,212.0 144.2,212.0 145.2,212.0 146.3,212.0 147.3,212.0 148.4,212.0 149.4,212.0 150.5,212.0 151.5,212.0 152.5,212.0 153.6,212.0 154.6,212.0 155.7,212.0 156.7,212.0 157.8,212.0 158.8,212.0 159.8,212.0 160.9,212.0 161.9,212.0 163.0,212.0 164.0,212.0 165.0,212.0 166.1,212.0 167.1,212.0 168.2,212.0 169.2,212.0 170.2,212.0 171.3,212.0 172.3,212.0 173.4,212.0 174.4,212.0 175.5,212.0 176.5,212.0 177.5,212.0 178.6,212.0 179.6,212.0 180.7,212.0 181.7,212.0 182.8,212.0 183.8,212.0 184.8,212.0 185.9,212.0 186.9,212.0 188.0,212.0 189.0,212.0 190.0,212.0 191.1,212.0 192.1,212.0 193.2,212.0 194.2,212.0 195.2,212.0 196.3,212.0 197.3,212.0 198.4,212.0 199.4,212.0 200.5,212.0 201.5,212.0 202.5,212.0 203.6,212.0 204.6,212.0 205.7,212.0 206.7,212.0 207.8,212.0 208.8,212.0 209.8,212.0 210.9,212.0 211.9,212.0 213.0,212.0 214.0,212.0 215.0,212.0 216.1,212.0 217.1,212.0 218.2,212.0 219.2,212.0 220.2,212.0 221.3,212.0 222.3,212.0 223.4,212.0 224.4,212.0 225.5,212.0 226.5,212.0 227.5,212.0 228.6,212.0 229.6,212.0 230.7,212.0 231.7,212.0 232.8,212.0 233.8,212.0 234.8,212.0 235.9,212.0 236.9,212.0 238.0,212.0 239.0,212.0 240.0,212.0 241.1,212.0 242.1,212.0 243.2,212.0 244.2,212.0 245.2,212.0 246.3,212.0 247.3,212.0 248.4,212.0 249.4,212.0 250.5,212.0 251.5,212.0 252.5,212.0 253.6,212.0 254.6,212.0 255.7,212.0 256.7,212.0 257.8,212.0 258.8,212.0 259.8,212.0 260.9,212.0 261.9,212.0 263.0,212.0 264.0,212.0" fill="none" stroke="#17A884" stroke-width="2.3" stroke-linejoin="round"/><line x1="239.0" y1="237.0" x2="239.0" y2="12.0" stroke="#0A0F1F" stroke-width="1.9"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="39.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="64.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="93.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="114.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="164.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="189.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="214.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="246.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="264.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="241.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="145.0" y="223.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="191.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="116.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="87.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="66.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="41.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="145.0" y="151.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="191.5" y="21.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">d1</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="86.5" y="31.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">d2</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="201.5" y="203.5" fill="#17A884" font-size="13" text-anchor="middle" font-weight="700">d3</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="251.5" y="78.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">d4</text></svg></figure>


::: corrige
- d1 : ordonnée à l’origine $2$, pente $1$ : $y = x + 2$.
- d2 : ordonnée à l’origine $-1$, pente $-2$ : $y = -2x - 1$.
- d3 : parallèle à l’axe des abscisses : $y = -3$.
- d4 : parallèle à l’axe des ordonnées : $x = 4$.
:::

#### Exercice Par deux points
Déterminer l’équation réduite de la droite $(AB)$, ou une équation de la forme $x = k$.
1. $A(0 \,;\, 3)$ et $B(2 \,;\, 11)$
2. $A(-1 \,;\, 4)$ et $B(5 \,;\, 1)$
3. $A(7 \,;\, 2)$ et $B(7 \,;\, -6)$
4. $A(-4 \,;\, -5)$ et $B(8 \,;\, -5)$

::: corrige
1. $m = \dfrac{11 - 3}{2} = 4$ et $p = 3$ : $y = 4x + 3$.
2. $m = \dfrac{1 - 4}{6} = -\dfrac{1}{2}$. $4 = \dfrac{1}{2} + p$ donne $p = \dfrac{7}{2}$ : $y = -\dfrac{1}{2}x + \dfrac{7}{2}$.
3. Les deux points ont la même abscisse : $x = 7$.
4. $m = \dfrac{0}{12} = 0$ : $y = -5$.
:::

#### Exercice Tracer
Tracer dans un même repère les droites d’équations :
1. $y = \dfrac{2}{3}x - 1$
2. $x + 2y - 4 = 0$
3. $x = -2$

::: corrige
1. Deux points : $(0 \,;\, -1)$ et $(3 \,;\, 1)$. En bleu.
2. Deux points : $(0 \,;\, 2)$ et $(4 \,;\, 0)$. En rouge.
3. Parallèle à l’axe des ordonnées, par $(-2 \,;\, 0)$. En vert.

<figure class="fig"><svg viewBox="0 0 248 228" width="248" height="228" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="38.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="12.0" x2="62.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="86.0" y1="12.0" x2="86.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="110.0" y1="12.0" x2="110.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="12.0" x2="134.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="12.0" x2="182.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="12.0" x2="206.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="230.0" y1="12.0" x2="230.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="204.0" x2="230.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="180.0" x2="230.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="156.0" x2="230.0" y2="156.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="230.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="108.0" x2="230.0" y2="108.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="84.0" x2="230.0" y2="84.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="60.0" x2="230.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="36.0" x2="230.0" y2="36.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="230.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="108.0" x2="239.0" y2="108.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="110.0" y1="204.0" x2="110.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M234.0 104.0L240.0 108.0L234.0 112.0M106.0 8.0L110.0 2.0L114.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,196.0 14.9,195.4 15.8,194.8 16.7,194.2 17.6,193.6 18.5,193.0 19.4,192.4 20.3,191.8 21.2,191.2 22.1,190.6 23.0,190.0 23.9,189.4 24.8,188.8 25.7,188.2 26.6,187.6 27.5,187.0 28.4,186.4 29.3,185.8 30.2,185.2 31.1,184.6 32.0,184.0 32.9,183.4 33.8,182.8 34.7,182.2 35.6,181.6 36.5,181.0 37.4,180.4 38.3,179.8 39.2,179.2 40.1,178.6 41.0,178.0 41.9,177.4 42.8,176.8 43.7,176.2 44.6,175.6 45.5,175.0 46.4,174.4 47.3,173.8 48.2,173.2 49.1,172.6 50.0,172.0 50.9,171.4 51.8,170.8 52.7,170.2 53.6,169.6 54.5,169.0 55.4,168.4 56.3,167.8 57.2,167.2 58.1,166.6 59.0,166.0 59.9,165.4 60.8,164.8 61.7,164.2 62.6,163.6 63.5,163.0 64.4,162.4 65.3,161.8 66.2,161.2 67.1,160.6 68.0,160.0 68.9,159.4 69.8,158.8 70.7,158.2 71.6,157.6 72.5,157.0 73.4,156.4 74.3,155.8 75.2,155.2 76.1,154.6 77.0,154.0 77.9,153.4 78.8,152.8 79.7,152.2 80.6,151.6 81.5,151.0 82.4,150.4 83.3,149.8 84.2,149.2 85.1,148.6 86.0,148.0 86.9,147.4 87.8,146.8 88.7,146.2 89.6,145.6 90.5,145.0 91.4,144.4 92.3,143.8 93.2,143.2 94.1,142.6 95.0,142.0 95.9,141.4 96.8,140.8 97.7,140.2 98.6,139.6 99.5,139.0 100.4,138.4 101.3,137.8 102.2,137.2 103.1,136.6 104.0,136.0 104.9,135.4 105.8,134.8 106.7,134.2 107.6,133.6 108.5,133.0 109.4,132.4 110.3,131.8 111.2,131.2 112.1,130.6 113.0,130.0 113.9,129.4 114.8,128.8 115.7,128.2 116.6,127.6 117.5,127.0 118.4,126.4 119.3,125.8 120.2,125.2 121.1,124.6 122.0,124.0 122.9,123.4 123.8,122.8 124.7,122.2 125.6,121.6 126.5,121.0 127.4,120.4 128.3,119.8 129.2,119.2 130.1,118.6 131.0,118.0 131.9,117.4 132.8,116.8 133.7,116.2 134.6,115.6 135.5,115.0 136.4,114.4 137.3,113.8 138.2,113.2 139.1,112.6 140.0,112.0 140.9,111.4 141.8,110.8 142.7,110.2 143.6,109.6 144.5,109.0 145.4,108.4 146.3,107.8 147.2,107.2 148.1,106.6 149.0,106.0 149.9,105.4 150.8,104.8 151.7,104.2 152.6,103.6 153.5,103.0 154.4,102.4 155.3,101.8 156.2,101.2 157.1,100.6 158.0,100.0 158.9,99.4 159.8,98.8 160.7,98.2 161.6,97.6 162.5,97.0 163.4,96.4 164.3,95.8 165.2,95.2 166.1,94.6 167.0,94.0 167.9,93.4 168.8,92.8 169.7,92.2 170.6,91.6 171.5,91.0 172.4,90.4 173.3,89.8 174.2,89.2 175.1,88.6 176.0,88.0 176.9,87.4 177.8,86.8 178.7,86.2 179.6,85.6 180.5,85.0 181.4,84.4 182.3,83.8 183.2,83.2 184.1,82.6 185.0,82.0 185.9,81.4 186.8,80.8 187.7,80.2 188.6,79.6 189.5,79.0 190.4,78.4 191.3,77.8 192.2,77.2 193.1,76.6 194.0,76.0 194.9,75.4 195.8,74.8 196.7,74.2 197.6,73.6 198.5,73.0 199.4,72.4 200.3,71.8 201.2,71.2 202.1,70.6 203.0,70.0 203.9,69.4 204.8,68.8 205.7,68.2 206.6,67.6 207.5,67.0 208.4,66.4 209.3,65.8 210.2,65.2 211.1,64.6 212.0,64.0 212.9,63.4 213.8,62.8 214.7,62.2 215.6,61.6 216.5,61.0 217.4,60.4 218.3,59.8 219.2,59.2 220.1,58.6 221.0,58.0 221.9,57.4 222.8,56.8 223.7,56.2 224.6,55.6 225.5,55.0 226.4,54.4 227.3,53.8 228.2,53.2 229.1,52.6 230.0,52.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="14.0,12.0 14.9,12.4 15.8,12.9 16.7,13.3 17.6,13.8 18.5,14.2 19.4,14.7 20.3,15.2 21.2,15.6 22.1,16.1 23.0,16.5 23.9,16.9 24.8,17.4 25.7,17.8 26.6,18.3 27.5,18.8 28.4,19.2 29.3,19.7 30.2,20.1 31.1,20.6 32.0,21.0 32.9,21.4 33.8,21.9 34.7,22.3 35.6,22.8 36.5,23.2 37.4,23.7 38.3,24.2 39.2,24.6 40.1,25.1 41.0,25.5 41.9,25.9 42.8,26.4 43.7,26.8 44.6,27.3 45.5,27.8 46.4,28.2 47.3,28.7 48.2,29.1 49.1,29.6 50.0,30.0 50.9,30.4 51.8,30.9 52.7,31.3 53.6,31.8 54.5,32.2 55.4,32.7 56.3,33.2 57.2,33.6 58.1,34.1 59.0,34.5 59.9,34.9 60.8,35.4 61.7,35.8 62.6,36.3 63.5,36.8 64.4,37.2 65.3,37.7 66.2,38.1 67.1,38.6 68.0,39.0 68.9,39.4 69.8,39.9 70.7,40.3 71.6,40.8 72.5,41.2 73.4,41.7 74.3,42.2 75.2,42.6 76.1,43.1 77.0,43.5 77.9,43.9 78.8,44.4 79.7,44.8 80.6,45.3 81.5,45.8 82.4,46.2 83.3,46.7 84.2,47.1 85.1,47.6 86.0,48.0 86.9,48.4 87.8,48.9 88.7,49.3 89.6,49.8 90.5,50.2 91.4,50.7 92.3,51.2 93.2,51.6 94.1,52.1 95.0,52.5 95.9,52.9 96.8,53.4 97.7,53.8 98.6,54.3 99.5,54.8 100.4,55.2 101.3,55.7 102.2,56.1 103.1,56.6 104.0,57.0 104.9,57.4 105.8,57.9 106.7,58.3 107.6,58.8 108.5,59.2 109.4,59.7 110.3,60.2 111.2,60.6 112.1,61.1 113.0,61.5 113.9,61.9 114.8,62.4 115.7,62.8 116.6,63.3 117.5,63.8 118.4,64.2 119.3,64.7 120.2,65.1 121.1,65.6 122.0,66.0 122.9,66.4 123.8,66.9 124.7,67.3 125.6,67.8 126.5,68.2 127.4,68.7 128.3,69.2 129.2,69.6 130.1,70.1 131.0,70.5 131.9,70.9 132.8,71.4 133.7,71.8 134.6,72.3 135.5,72.8 136.4,73.2 137.3,73.7 138.2,74.1 139.1,74.6 140.0,75.0 140.9,75.4 141.8,75.9 142.7,76.3 143.6,76.8 144.5,77.2 145.4,77.7 146.3,78.2 147.2,78.6 148.1,79.1 149.0,79.5 149.9,79.9 150.8,80.4 151.7,80.8 152.6,81.3 153.5,81.8 154.4,82.2 155.3,82.7 156.2,83.1 157.1,83.6 158.0,84.0 158.9,84.4 159.8,84.9 160.7,85.3 161.6,85.8 162.5,86.2 163.4,86.7 164.3,87.2 165.2,87.6 166.1,88.1 167.0,88.5 167.9,88.9 168.8,89.4 169.7,89.8 170.6,90.3 171.5,90.8 172.4,91.2 173.3,91.7 174.2,92.1 175.1,92.6 176.0,93.0 176.9,93.4 177.8,93.9 178.7,94.3 179.6,94.8 180.5,95.2 181.4,95.7 182.3,96.2 183.2,96.6 184.1,97.1 185.0,97.5 185.9,97.9 186.8,98.4 187.7,98.8 188.6,99.3 189.5,99.8 190.4,100.2 191.3,100.7 192.2,101.1 193.1,101.6 194.0,102.0 194.9,102.4 195.8,102.9 196.7,103.3 197.6,103.8 198.5,104.2 199.4,104.7 200.3,105.2 201.2,105.6 202.1,106.1 203.0,106.5 203.9,106.9 204.8,107.4 205.7,107.8 206.6,108.3 207.5,108.8 208.4,109.2 209.3,109.6 210.2,110.1 211.1,110.6 212.0,111.0 212.9,111.4 213.8,111.9 214.7,112.4 215.6,112.8 216.5,113.2 217.4,113.7 218.3,114.1 219.2,114.6 220.1,115.1 221.0,115.5 221.9,115.9 222.8,116.4 223.7,116.9 224.6,117.3 225.5,117.8 226.4,118.2 227.3,118.6 228.2,119.1 229.1,119.6 230.0,120.0" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><line x1="62.0" y1="204.0" x2="62.0" y2="12.0" stroke="#17A884" stroke-width="1.9"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="102.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="158.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="206.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="237.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="160.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="132.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="88.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="68.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="40.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="122.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="110.0" cy="132.0" r="3.4" fill="#0A0F1F"/><circle cx="182.0" cy="84.0" r="3.4" fill="#0A0F1F"/><circle cx="110.0" cy="60.0" r="3.4" fill="#0A0F1F"/><circle cx="206.0" cy="108.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="35.6" y="145.6" fill="#17A884" font-size="13" text-anchor="middle" font-weight="700">x = −2</text></svg></figure>

:::

#### Exercice Changer de forme
1. Donner l’équation réduite de la droite d’équation $6x + 2y - 8 = 0$.
2. Donner l’équation réduite de la droite d’équation $x - 4y + 1 = 0$.
3. Donner une équation cartésienne à coefficients entiers de la droite d’équation $y = \dfrac{3}{5}x - 2$.

::: corrige
1. $2y = -6x + 8$, donc $y = -3x + 4$.
2. $4y = x + 1$, donc $y = \dfrac{1}{4}x + \dfrac{1}{4}$.
3. En multipliant par $5$ : $5y = 3x - 10$, donc $3x - 5y - 10 = 0$.
:::

### Niveau 3 · Parallèles et sécantes

#### Exercice {Échauffement}
Les droites sont-elles parallèles ou sécantes ?
1. $y = 3x - 1$ et $y = 3x + 7$
2. $y = -2x + 5$ et $y = 2x + 5$
3. $2x + 3y - 1 = 0$ et $4x + 6y + 5 = 0$
4. $x = 3$ et $y = 3$

::: corrige
1. Même pente $3$ : parallèles.
2. Pentes $-2$ et $2$ : sécantes (elles se coupent en $(0 \,;\, 5)$).
3. Vecteurs directeurs $\dbinom{-3}{2}$ et $\dbinom{-6}{4}$. $\det = -3 \times 4 - (-6) \times 2 = 0$ : parallèles.
4. La première est parallèle à l’axe des ordonnées, la seconde à l’axe des abscisses : sécantes, au point $(3 \,;\, 3)$.
:::

#### Exercice Points d’intersection
Calculer les coordonnées du point d’intersection des deux droites.
1. $y = 4x - 3$ et $y = x + 6$
2. $y = -\dfrac{1}{2}x + 1$ et $y = 2x - 9$
3. $x = -1$ et $y = 5x + 2$

::: corrige
1. $4x - 3 = x + 6$ donne $x = 3$, puis $y = 9$ : $(3 \,;\, 9)$.
2. $-\dfrac{1}{2}x + 1 = 2x - 9$ donne $\dfrac{5}{2}x = 10$, donc $x = 4$ et $y = -1$ : $(4 \,;\, -1)$.
3. $y = -5 + 2 = -3$ : $(-1 \,;\, -3)$.
:::

#### Exercice Une parallèle
$d$ est la droite d’équation $y = -3x + 2$. Déterminer l’équation réduite de la droite $d'$, parallèle à $d$, qui passe par $A(2 \,;\, 1)$.

::: corrige
$d'$ a la même pente : $y = -3x + p$. $A$ est sur $d'$ : $1 = -6 + p$, donc $p = 7$. $d'$ a pour équation $y = -3x + 7$.
:::

#### Exercice Systèmes
Résoudre chaque système.
1. $\left\{\begin{array}{l} y = 2x - 5 \\ 3x + y = 10 \end{array}\right.$
2. $\left\{\begin{array}{l} x + 2y = 7 \\ 3x - 2y = 5 \end{array}\right.$

::: corrige
1. On remplace $y$ : $3x + 2x - 5 = 10$, donc $x = 3$ et $y = 1$. Solution : $(3 \,;\, 1)$.
2. En ajoutant les deux équations : $4x = 12$, donc $x = 3$. Puis $3 + 2y = 7$, donc $y = 2$. Solution : $(3 \,;\, 2)$.
:::

### Niveau 4 · Problèmes

#### Exercice Le cinéma
Un groupe de $4$ adultes et $3$ enfants paie $57$ € au cinéma. Un groupe de $2$ adultes et $5$ enfants paie $46$ €. Calculer le prix d’une place adulte et celui d’une place enfant.

::: corrige
On note $x$ le prix adulte et $y$ le prix enfant, en euros. $4x + 3y = 57$ et $2x + 5y = 46$.

En multipliant la seconde équation par $2$ : $4x + 10y = 92$. On soustrait la première : $7y = 35$, donc $y = 5$. Puis $2x + 25 = 46$, donc $x = 10{,}5$.

Une place adulte coûte $10{,}50$ € et une place enfant $5$ €. Vérification : $4 \times 10{,}5 + 3 \times 5 = 57$.
:::

#### Exercice Les médianes
On donne $A(0 \,;\, 6)$, $B(-3 \,;\, 0)$ et $C(9 \,;\, 0)$.
1. Calculer les coordonnées du milieu $I$ de $[BC]$ et du milieu $J$ de $[AC]$.
2. Déterminer l’équation réduite de $(AI)$ et celle de $(BJ)$.
3. Calculer les coordonnées de leur point d’intersection $G$.
4. $K$ est le milieu de $[AB]$. Démontrer que $C$, $G$ et $K$ sont alignés.

::: corrige
1. $I(3 \,;\, 0)$ et $J\left(\dfrac{9}{2} \,;\, 3\right)$.
2. $(AI)$ : $m = \dfrac{0 - 6}{3 - 0} = -2$ et $p = 6$, donc $y = -2x + 6$.

   $(BJ)$ : $m = \dfrac{3 - 0}{4{,}5 + 3} = \dfrac{3}{7{,}5} = \dfrac{2}{5}$. $0 = -\dfrac{6}{5} + p$, donc $y = \dfrac{2}{5}x + \dfrac{6}{5}$.
3. $-2x + 6 = \dfrac{2}{5}x + \dfrac{6}{5}$. On multiplie par $5$ : $-10x + 30 = 2x + 6$, donc $x = 2$ et $y = 2$ : $G(2 \,;\, 2)$.
4. $K\left(-\dfrac{3}{2} \,;\, 3\right)$. $\overrightarrow{CG}\dbinom{-7}{2}$ et $\overrightarrow{CK}\dbinom{-21/2}{3}$. $\det = -7 \times 3 - \left(-\dfrac{21}{2}\right) \times 2 = -21 + 21 = 0$ : $C$, $G$ et $K$ sont alignés.
:::

#### Exercice La pente d’une route
Un panneau indique une pente de $8$ % : la route monte de $8$ m quand on avance de $100$ m horizontalement. On modélise la route par une droite, dans un repère où les unités sont en mètres. L’origine est le bas de la côte.
1. Quelle est l’équation réduite de cette droite ?
2. De combien monte-t-on quand on avance de $350$ m horizontalement ?
3. Quelle distance parcourt-on réellement sur la route dans ce cas ? Arrondir au dixième.

::: corrige
1. La pente est $\dfrac{8}{100} = 0{,}08$ et la droite passe par l’origine : $y = 0{,}08x$.
2. $0{,}08 \times 350 = 28$ m
3. D’après le théorème de Pythagore : $\sqrt{350^2 + 28^2} = \sqrt{123\,284} \approx 351{,}1$ m.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
On donne $A(-2 \,;\, 3)$, $B(4 \,;\, 0)$ et la droite $d$ d’équation $x - y - 1 = 0$.
1. Déterminer une équation cartésienne de $(AB)$.
2. Donner l’équation réduite de $(AB)$ et celle de $d$.
3. Démontrer que $(AB)$ et $d$ sont sécantes, puis calculer les coordonnées de leur point d’intersection.
4. Déterminer l’équation réduite de la parallèle à $d$ qui passe par $A$.

::: corrige
1. $\overrightarrow{AB}\dbinom{6}{-3}$. $-3(x + 2) - 6(y - 3) = 0$, soit $-3x - 6y + 12 = 0$, ou encore $x + 2y - 4 = 0$.
2. $(AB)$ : $y = -\dfrac{1}{2}x + 2$. $d$ : $y = x - 1$.
3. Les pentes $-\dfrac{1}{2}$ et $1$ sont différentes : les droites sont sécantes. $-\dfrac{1}{2}x + 2 = x - 1$ donne $\dfrac{3}{2}x = 3$, donc $x = 2$ et $y = 1$ : $(2 \,;\, 1)$.
4. $y = x + p$ et $3 = -2 + p$, donc $p = 5$ : $y = x + 5$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
On donne $A(1 \,;\, 5)$, $B(3 \,;\, -1)$ et la droite $d$ d’équation $2x - y - 2 = 0$.
1. Déterminer l’équation réduite de $(AB)$.
2. Le point $C(-1 \,;\, -4)$ est-il sur $d$ ? Donner un vecteur directeur et la pente de $d$.
3. Calculer les coordonnées du point d’intersection de $(AB)$ et de $d$.
4. Déterminer l’équation réduite de la parallèle à $(AB)$ qui passe par $E(2 \,;\, -4)$.

::: corrige
1. $m = \dfrac{-1 - 5}{3 - 1} = -3$. $5 = -3 \times 1 + p$, donc $p = 8$ : $y = -3x + 8$.
2. $2 \times (-1) - (-4) - 2 = -2 + 4 - 2 = 0$ : oui, $C$ est sur $d$. Un vecteur directeur de $d$ est $\vec{u}\dbinom{1}{2}$, et la pente est $2$ (équation réduite : $y = 2x - 2$).
3. $-3x + 8 = 2x - 2$ donne $-5x = -10$, donc $x = 2$ et $y = 2$ : $(2 \,;\, 2)$.
4. $y = -3x + p$ et $-4 = -6 + p$, donc $p = 2$ : $y = -3x + 2$.
:::

#### Exercice Défi {Approfondissement}
Pour chaque réel $m$, $d_m$ est la droite d’équation $y = mx + 3 - 2m$.
1. Tracer $d_0$, $d_1$ et $d_{-1}$.
2. Démontrer que toutes les droites $d_m$ passent par un même point.
3. Pour quelle valeur de $m$ la droite $d_m$ passe-t-elle par l’origine ?

::: corrige
1. $d_0$ : $y = 3$ (en bleu). $d_1$ : $y = x + 1$ (en rouge). $d_{-1}$ : $y = -x + 5$ (en vert).

<figure class="fig"><svg viewBox="0 0 224 204" width="224" height="204" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="38.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="12.0" x2="62.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="86.0" y1="12.0" x2="86.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="110.0" y1="12.0" x2="110.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="12.0" x2="134.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="12.0" x2="182.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="12.0" x2="206.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="180.0" x2="206.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="156.0" x2="206.0" y2="156.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="206.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="108.0" x2="206.0" y2="108.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="84.0" x2="206.0" y2="84.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="60.0" x2="206.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="36.0" x2="206.0" y2="36.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="206.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="156.0" x2="215.0" y2="156.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="62.0" y1="180.0" x2="62.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M210.0 152.0L216.0 156.0L210.0 160.0M58.0 8.0L62.0 2.0L66.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,84.0 14.8,84.0 15.6,84.0 16.4,84.0 17.2,84.0 18.0,84.0 18.8,84.0 19.6,84.0 20.4,84.0 21.2,84.0 22.0,84.0 22.8,84.0 23.6,84.0 24.4,84.0 25.2,84.0 26.0,84.0 26.8,84.0 27.6,84.0 28.4,84.0 29.2,84.0 30.0,84.0 30.8,84.0 31.6,84.0 32.4,84.0 33.2,84.0 34.0,84.0 34.8,84.0 35.6,84.0 36.4,84.0 37.2,84.0 38.0,84.0 38.8,84.0 39.6,84.0 40.4,84.0 41.2,84.0 42.0,84.0 42.8,84.0 43.6,84.0 44.4,84.0 45.2,84.0 46.0,84.0 46.8,84.0 47.6,84.0 48.4,84.0 49.2,84.0 50.0,84.0 50.8,84.0 51.6,84.0 52.4,84.0 53.2,84.0 54.0,84.0 54.8,84.0 55.6,84.0 56.4,84.0 57.2,84.0 58.0,84.0 58.8,84.0 59.6,84.0 60.4,84.0 61.2,84.0 62.0,84.0 62.8,84.0 63.6,84.0 64.4,84.0 65.2,84.0 66.0,84.0 66.8,84.0 67.6,84.0 68.4,84.0 69.2,84.0 70.0,84.0 70.8,84.0 71.6,84.0 72.4,84.0 73.2,84.0 74.0,84.0 74.8,84.0 75.6,84.0 76.4,84.0 77.2,84.0 78.0,84.0 78.8,84.0 79.6,84.0 80.4,84.0 81.2,84.0 82.0,84.0 82.8,84.0 83.6,84.0 84.4,84.0 85.2,84.0 86.0,84.0 86.8,84.0 87.6,84.0 88.4,84.0 89.2,84.0 90.0,84.0 90.8,84.0 91.6,84.0 92.4,84.0 93.2,84.0 94.0,84.0 94.8,84.0 95.6,84.0 96.4,84.0 97.2,84.0 98.0,84.0 98.8,84.0 99.6,84.0 100.4,84.0 101.2,84.0 102.0,84.0 102.8,84.0 103.6,84.0 104.4,84.0 105.2,84.0 106.0,84.0 106.8,84.0 107.6,84.0 108.4,84.0 109.2,84.0 110.0,84.0 110.8,84.0 111.6,84.0 112.4,84.0 113.2,84.0 114.0,84.0 114.8,84.0 115.6,84.0 116.4,84.0 117.2,84.0 118.0,84.0 118.8,84.0 119.6,84.0 120.4,84.0 121.2,84.0 122.0,84.0 122.8,84.0 123.6,84.0 124.4,84.0 125.2,84.0 126.0,84.0 126.8,84.0 127.6,84.0 128.4,84.0 129.2,84.0 130.0,84.0 130.8,84.0 131.6,84.0 132.4,84.0 133.2,84.0 134.0,84.0 134.8,84.0 135.6,84.0 136.4,84.0 137.2,84.0 138.0,84.0 138.8,84.0 139.6,84.0 140.4,84.0 141.2,84.0 142.0,84.0 142.8,84.0 143.6,84.0 144.4,84.0 145.2,84.0 146.0,84.0 146.8,84.0 147.6,84.0 148.4,84.0 149.2,84.0 150.0,84.0 150.8,84.0 151.6,84.0 152.4,84.0 153.2,84.0 154.0,84.0 154.8,84.0 155.6,84.0 156.4,84.0 157.2,84.0 158.0,84.0 158.8,84.0 159.6,84.0 160.4,84.0 161.2,84.0 162.0,84.0 162.8,84.0 163.6,84.0 164.4,84.0 165.2,84.0 166.0,84.0 166.8,84.0 167.6,84.0 168.4,84.0 169.2,84.0 170.0,84.0 170.8,84.0 171.6,84.0 172.4,84.0 173.2,84.0 174.0,84.0 174.8,84.0 175.6,84.0 176.4,84.0 177.2,84.0 178.0,84.0 178.8,84.0 179.6,84.0 180.4,84.0 181.2,84.0 182.0,84.0 182.8,84.0 183.6,84.0 184.4,84.0 185.2,84.0 186.0,84.0 186.8,84.0 187.6,84.0 188.4,84.0 189.2,84.0 190.0,84.0 190.8,84.0 191.6,84.0 192.4,84.0 193.2,84.0 194.0,84.0 194.8,84.0 195.6,84.0 196.4,84.0 197.2,84.0 198.0,84.0 198.8,84.0 199.6,84.0 200.4,84.0 201.2,84.0 202.0,84.0 202.8,84.0 203.6,84.0 204.4,84.0 205.2,84.0 206.0,84.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="14.0,180.0 14.8,179.2 15.6,178.4 16.4,177.6 17.2,176.8 18.0,176.0 18.8,175.2 19.6,174.4 20.4,173.6 21.2,172.8 22.0,172.0 22.8,171.2 23.6,170.4 24.4,169.6 25.2,168.8 26.0,168.0 26.8,167.2 27.6,166.4 28.4,165.6 29.2,164.8 30.0,164.0 30.8,163.2 31.6,162.4 32.4,161.6 33.2,160.8 34.0,160.0 34.8,159.2 35.6,158.4 36.4,157.6 37.2,156.8 38.0,156.0 38.8,155.2 39.6,154.4 40.4,153.6 41.2,152.8 42.0,152.0 42.8,151.2 43.6,150.4 44.4,149.6 45.2,148.8 46.0,148.0 46.8,147.2 47.6,146.4 48.4,145.6 49.2,144.8 50.0,144.0 50.8,143.2 51.6,142.4 52.4,141.6 53.2,140.8 54.0,140.0 54.8,139.2 55.6,138.4 56.4,137.6 57.2,136.8 58.0,136.0 58.8,135.2 59.6,134.4 60.4,133.6 61.2,132.8 62.0,132.0 62.8,131.2 63.6,130.4 64.4,129.6 65.2,128.8 66.0,128.0 66.8,127.2 67.6,126.4 68.4,125.6 69.2,124.8 70.0,124.0 70.8,123.2 71.6,122.4 72.4,121.6 73.2,120.8 74.0,120.0 74.8,119.2 75.6,118.4 76.4,117.6 77.2,116.8 78.0,116.0 78.8,115.2 79.6,114.4 80.4,113.6 81.2,112.8 82.0,112.0 82.8,111.2 83.6,110.4 84.4,109.6 85.2,108.8 86.0,108.0 86.8,107.2 87.6,106.4 88.4,105.6 89.2,104.8 90.0,104.0 90.8,103.2 91.6,102.4 92.4,101.6 93.2,100.8 94.0,100.0 94.8,99.2 95.6,98.4 96.4,97.6 97.2,96.8 98.0,96.0 98.8,95.2 99.6,94.4 100.4,93.6 101.2,92.8 102.0,92.0 102.8,91.2 103.6,90.4 104.4,89.6 105.2,88.8 106.0,88.0 106.8,87.2 107.6,86.4 108.4,85.6 109.2,84.8 110.0,84.0 110.8,83.2 111.6,82.4 112.4,81.6 113.2,80.8 114.0,80.0 114.8,79.2 115.6,78.4 116.4,77.6 117.2,76.8 118.0,76.0 118.8,75.2 119.6,74.4 120.4,73.6 121.2,72.8 122.0,72.0 122.8,71.2 123.6,70.4 124.4,69.6 125.2,68.8 126.0,68.0 126.8,67.2 127.6,66.4 128.4,65.6 129.2,64.8 130.0,64.0 130.8,63.2 131.6,62.4 132.4,61.6 133.2,60.8 134.0,60.0 134.8,59.2 135.6,58.4 136.4,57.6 137.2,56.8 138.0,56.0 138.8,55.2 139.6,54.4 140.4,53.6 141.2,52.8 142.0,52.0 142.8,51.2 143.6,50.4 144.4,49.6 145.2,48.8 146.0,48.0 146.8,47.2 147.6,46.4 148.4,45.6 149.2,44.8 150.0,44.0 150.8,43.2 151.6,42.4 152.4,41.6 153.2,40.8 154.0,40.0 154.8,39.2 155.6,38.4 156.4,37.6 157.2,36.8 158.0,36.0 158.8,35.2 159.6,34.4 160.4,33.6 161.2,32.8 162.0,32.0 162.8,31.2 163.6,30.4 164.4,29.6 165.2,28.8 166.0,28.0 166.8,27.2 167.6,26.4 168.4,25.6 169.2,24.8 170.0,24.0 170.8,23.2 171.6,22.4 172.4,21.6 173.2,20.8 174.0,20.0 174.8,19.2 175.6,18.4 176.4,17.6 177.2,16.8 178.0,16.0 178.8,15.2 179.6,14.4 180.4,13.6 181.2,12.8 182.0,12.0 182.0,12.0" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><polyline points="38.0,12.0 38.0,12.0 38.8,12.8 39.6,13.6 40.4,14.4 41.2,15.2 42.0,16.0 42.8,16.8 43.6,17.6 44.4,18.4 45.2,19.2 46.0,20.0 46.8,20.8 47.6,21.6 48.4,22.4 49.2,23.2 50.0,24.0 50.8,24.8 51.6,25.6 52.4,26.4 53.2,27.2 54.0,28.0 54.8,28.8 55.6,29.6 56.4,30.4 57.2,31.2 58.0,32.0 58.8,32.8 59.6,33.6 60.4,34.4 61.2,35.2 62.0,36.0 62.8,36.8 63.6,37.6 64.4,38.4 65.2,39.2 66.0,40.0 66.8,40.8 67.6,41.6 68.4,42.4 69.2,43.2 70.0,44.0 70.8,44.8 71.6,45.6 72.4,46.4 73.2,47.2 74.0,48.0 74.8,48.8 75.6,49.6 76.4,50.4 77.2,51.2 78.0,52.0 78.8,52.8 79.6,53.6 80.4,54.4 81.2,55.2 82.0,56.0 82.8,56.8 83.6,57.6 84.4,58.4 85.2,59.2 86.0,60.0 86.8,60.8 87.6,61.6 88.4,62.4 89.2,63.2 90.0,64.0 90.8,64.8 91.6,65.6 92.4,66.4 93.2,67.2 94.0,68.0 94.8,68.8 95.6,69.6 96.4,70.4 97.2,71.2 98.0,72.0 98.8,72.8 99.6,73.6 100.4,74.4 101.2,75.2 102.0,76.0 102.8,76.8 103.6,77.6 104.4,78.4 105.2,79.2 106.0,80.0 106.8,80.8 107.6,81.6 108.4,82.4 109.2,83.2 110.0,84.0 110.8,84.8 111.6,85.6 112.4,86.4 113.2,87.2 114.0,88.0 114.8,88.8 115.6,89.6 116.4,90.4 117.2,91.2 118.0,92.0 118.8,92.8 119.6,93.6 120.4,94.4 121.2,95.2 122.0,96.0 122.8,96.8 123.6,97.6 124.4,98.4 125.2,99.2 126.0,100.0 126.8,100.8 127.6,101.6 128.4,102.4 129.2,103.2 130.0,104.0 130.8,104.8 131.6,105.6 132.4,106.4 133.2,107.2 134.0,108.0 134.8,108.8 135.6,109.6 136.4,110.4 137.2,111.2 138.0,112.0 138.8,112.8 139.6,113.6 140.4,114.4 141.2,115.2 142.0,116.0 142.8,116.8 143.6,117.6 144.4,118.4 145.2,119.2 146.0,120.0 146.8,120.8 147.6,121.6 148.4,122.4 149.2,123.2 150.0,124.0 150.8,124.8 151.6,125.6 152.4,126.4 153.2,127.2 154.0,128.0 154.8,128.8 155.6,129.6 156.4,130.4 157.2,131.2 158.0,132.0 158.8,132.8 159.6,133.6 160.4,134.4 161.2,135.2 162.0,136.0 162.8,136.8 163.6,137.6 164.4,138.4 165.2,139.2 166.0,140.0 166.8,140.8 167.6,141.6 168.4,142.4 169.2,143.2 170.0,144.0 170.8,144.8 171.6,145.6 172.4,146.4 173.2,147.2 174.0,148.0 174.8,148.8 175.6,149.6 176.4,150.4 177.2,151.2 178.0,152.0 178.8,152.8 179.6,153.6 180.4,154.4 181.2,155.2 182.0,156.0 182.8,156.8 183.6,157.6 184.4,158.4 185.2,159.2 186.0,160.0 186.8,160.8 187.6,161.6 188.4,162.4 189.2,163.2 190.0,164.0 190.8,164.8 191.6,165.6 192.4,166.4 193.2,167.2 194.0,168.0 194.8,168.8 195.6,169.6 196.4,170.4 197.2,171.2 198.0,172.0 198.8,172.8 199.6,173.6 200.4,174.4 201.2,175.2 202.0,176.0 202.8,176.8 203.6,177.6 204.4,178.4 205.2,179.2 206.0,180.0" fill="none" stroke="#17A884" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="42.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="158.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="206.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="56.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="56.0" y="132.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="56.0" y="112.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="81.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="56.0" y="64.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="56.0" y="44.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="56.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="56.0" y="170.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="110.0" cy="84.0" r="3.4" fill="#0A0F1F"/></svg></figure>


2. Le graphique suggère le point $(2 \,;\, 3)$. Pour $x = 2$ : $y = 2m + 3 - 2m = 3$, quelle que soit la valeur de $m$. Toutes les droites passent par $(2 \,;\, 3)$.
3. $0 = 3 - 2m$ donne $m = \dfrac{3}{2}$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Équation réduite de $(AB)$
Déterminer l’équation réduite de la droite $(AB)$.
1. $A(-5 \,;\, -7)$ et $B(4 \,;\, 20)$
2. $A(-5 \,;\, -13)$ et $B(0 \,;\, 2)$
3. $A(2 \,;\, -8)$ et $B(5 \,;\, -11)$
4. $A(-4 \,;\, 15)$ et $B(1 \,;\, 5)$
5. $A(-3 \,;\, -10)$ et $B(1 \,;\, 2)$
6. $A(5 \,;\, -18)$ et $B(6 \,;\, -23)$
7. $A(-2 \,;\, 4)$ et $B(2 \,;\, -8)$
8. $A(-5 \,;\, 11)$ et $B(0 \,;\, -4)$
9. $A(4 \,;\, 26)$ et $B(6 \,;\, 36)$
10. $A(1 \,;\, 7)$ et $B(2 \,;\, 10)$

::: corrige
1. $y = 3x + 8$
2. $y = 3x + 2$
3. $y = -x - 6$
4. $y = -2x + 7$
5. $y = 3x - 1$
6. $y = -5x + 7$
7. $y = -3x - 2$
8. $y = -3x - 4$
9. $y = 5x + 6$
10. $y = 3x + 4$
:::

#### Exercice Point d’intersection
Calculer les coordonnées du point d’intersection des deux droites.
1. $y = -x - 1$ et $y = 2x + 8$
2. $y = 4x - 2$ et $y = 3x - 2$
3. $y = 5x - 1$ et $y = 3x + 1$
4. $y = -x - 2$ et $y = 2x + 13$
5. $y = 5x + 3$ et $y = 3x - 1$
6. $y = -2x + 4$ et $y = 5x + 4$
7. $y = 4x + 15$ et $y = x + 3$
8. $y = -4x - 3$ et $y = x + 7$

::: corrige
1. $(-3 \,;\, 2)$
2. $(0 \,;\, -2)$
3. $(1 \,;\, 4)$
4. $(-5 \,;\, 3)$
5. $(-2 \,;\, -7)$
6. $(0 \,;\, 4)$
7. $(-4 \,;\, -1)$
8. $(-2 \,;\, 5)$
:::
