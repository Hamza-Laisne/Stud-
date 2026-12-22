---
titre: Géométrie repérée
niveau: 1re spécialité
matiere: maths
numero: 12
objectifs: Utiliser un vecteur normal | Trouver le projeté orthogonal d’un point sur une droite | Reconnaître une équation de cercle | Étudier une intersection
---

## Le cours

Dans tout le chapitre, le plan est muni d’un repère **orthonormé** $(O \,;\, \vec{\imath}, \vec{\jmath})$.

### 1. Rappel : équation cartésienne et vecteur directeur

::: rappel
Une droite a une équation de la forme $ax + by + c = 0$, avec $a$ et $b$ non tous les deux nuls. Le vecteur $\vec{u}(-b \,;\, a)$ est un **vecteur directeur** de cette droite.
:::

### 2. Vecteur normal à une droite

::: def
Un vecteur non nul $\vec{n}$ est **normal** à une droite $d$ s’il est orthogonal à un vecteur directeur de $d$.
:::

::: prop
- La droite d’équation $ax + by + c = 0$ a pour vecteur normal $\vec{n}(a \,;\, b)$.
- Réciproquement, si $\vec{n}(a \,;\, b)$ est normal à une droite, alors cette droite a une équation de la forme $ax + by + c = 0$.
:::

::: exemple Démonstration
Pour le premier point : $\vec{u}(-b \,;\, a)$ dirige la droite et $\vec{n} \cdot \vec{u} = a \times (-b) + b \times a = 0$.

Pour le second : soit $A(x_A \,;\, y_A)$ un point de la droite $d$. Un point $M(x \,;\, y)$ appartient à $d$ si, et seulement si, $\overrightarrow{AM} \cdot \vec{n} = 0$, c’est-à-dire $a(x - x_A) + b(y - y_A) = 0$. En développant, on obtient $ax + by + c = 0$ avec $c = -ax_A - by_A$.
:::

<figure class="fig"><svg viewBox="0 0 284 252" width="284" height="252" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="50.0" y1="12.0" x2="50.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="86.0" y1="12.0" x2="86.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="122.0" y1="12.0" x2="122.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="194.0" y1="12.0" x2="194.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="230.0" y1="12.0" x2="230.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="266.0" y1="12.0" x2="266.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="228.0" x2="266.0" y2="228.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="192.0" x2="266.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="156.0" x2="266.0" y2="156.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="120.0" x2="266.0" y2="120.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="84.0" x2="266.0" y2="84.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="48.0" x2="266.0" y2="48.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="266.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="156.0" x2="275.0" y2="156.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="86.0" y1="228.0" x2="86.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M270.0 152.0L276.0 156.0L270.0 160.0M82.0 8.0L86.0 2.0L90.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,12.0 15.0,12.5 16.1,13.1 17.1,13.6 18.2,14.1 19.2,14.6 20.3,15.1 21.3,15.7 22.4,16.2 23.4,16.7 24.5,17.3 25.5,17.8 26.6,18.3 27.6,18.8 28.7,19.3 29.8,19.9 30.8,20.4 31.9,20.9 32.9,21.5 34.0,22.0 35.0,22.5 36.0,23.0 37.1,23.5 38.2,24.1 39.2,24.6 40.2,25.1 41.3,25.6 42.4,26.2 43.4,26.7 44.4,27.2 45.5,27.8 46.6,28.3 47.6,28.8 48.6,29.3 49.7,29.9 50.8,30.4 51.8,30.9 52.8,31.4 53.9,32.0 54.9,32.5 56.0,33.0 57.0,33.5 58.1,34.0 59.1,34.6 60.2,35.1 61.2,35.6 62.3,36.2 63.4,36.7 64.4,37.2 65.5,37.7 66.5,38.2 67.6,38.8 68.6,39.3 69.7,39.8 70.7,40.4 71.8,40.9 72.8,41.4 73.8,41.9 74.9,42.4 76.0,43.0 77.0,43.5 78.0,44.0 79.1,44.6 80.1,45.1 81.2,45.6 82.2,46.1 83.3,46.6 84.3,47.2 85.4,47.7 86.5,48.2 87.5,48.7 88.5,49.3 89.6,49.8 90.7,50.3 91.7,50.8 92.8,51.4 93.8,51.9 94.8,52.4 95.9,53.0 97.0,53.5 98.0,54.0 99.0,54.5 100.1,55.0 101.2,55.6 102.2,56.1 103.2,56.6 104.3,57.1 105.4,57.7 106.4,58.2 107.4,58.7 108.5,59.2 109.6,59.8 110.6,60.3 111.6,60.8 112.7,61.4 113.8,61.9 114.8,62.4 115.8,62.9 116.9,63.5 118.0,64.0 119.0,64.5 120.0,65.0 121.1,65.5 122.2,66.1 123.2,66.6 124.2,67.1 125.3,67.7 126.3,68.2 127.4,68.7 128.4,69.2 129.5,69.8 130.6,70.3 131.6,70.8 132.7,71.3 133.7,71.8 134.8,72.4 135.8,72.9 136.9,73.4 137.9,73.9 138.9,74.5 140.0,75.0 141.1,75.5 142.1,76.1 143.2,76.6 144.2,77.1 145.2,77.6 146.3,78.1 147.3,78.7 148.4,79.2 149.5,79.7 150.5,80.2 151.6,80.8 152.6,81.3 153.7,81.8 154.7,82.3 155.8,82.9 156.8,83.4 157.8,83.9 158.9,84.5 159.9,85.0 161.0,85.5 162.0,86.0 163.1,86.5 164.2,87.1 165.2,87.6 166.2,88.1 167.3,88.7 168.3,89.2 169.4,89.7 170.4,90.2 171.5,90.8 172.6,91.3 173.6,91.8 174.7,92.3 175.7,92.8 176.8,93.4 177.8,93.9 178.8,94.4 179.9,95.0 181.0,95.5 182.0,96.0 183.1,96.5 184.1,97.0 185.1,97.6 186.2,98.1 187.2,98.6 188.3,99.2 189.4,99.7 190.4,100.2 191.4,100.7 192.5,101.2 193.5,101.8 194.6,102.3 195.7,102.8 196.7,103.4 197.8,103.9 198.8,104.4 199.8,104.9 200.9,105.4 201.9,106.0 203.0,106.5 204.1,107.0 205.1,107.6 206.2,108.1 207.2,108.6 208.2,109.1 209.3,109.6 210.3,110.2 211.4,110.7 212.5,111.2 213.5,111.8 214.6,112.3 215.6,112.8 216.6,113.3 217.7,113.8 218.8,114.4 219.8,114.9 220.9,115.4 221.9,116.0 222.9,116.5 224.0,117.0 225.0,117.5 226.1,118.0 227.2,118.6 228.2,119.1 229.2,119.6 230.3,120.2 231.3,120.7 232.4,121.2 233.4,121.7 234.5,122.2 235.6,122.8 236.6,123.3 237.7,123.8 238.7,124.3 239.8,124.9 240.8,125.4 241.8,125.9 242.9,126.5 244.0,127.0 245.0,127.5 246.1,128.0 247.1,128.6 248.1,129.1 249.2,129.6 250.2,130.1 251.3,130.7 252.4,131.2 253.4,131.7 254.4,132.2 255.5,132.8 256.5,133.3 257.6,133.8 258.6,134.3 259.7,134.9 260.8,135.4 261.8,135.9 262.9,136.4 263.9,136.9 264.9,137.5 266.0,138.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="158.0" y1="84.0" x2="192.7" y2="14.7" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="194.0,12.0 187.0,17.7 193.6,21.0" fill="#FF5A4E"/><line x1="158.0" y1="84.0" x2="227.3" y2="118.7" stroke="#12A37F" stroke-width="2.2"/><polygon points="230.0,120.0 224.3,113.0 221.0,119.6" fill="#12A37F"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="50.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="158.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="194.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="230.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="266.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="80.0" y="232.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="80.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="80.0" y="124.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="80.0" y="88.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="80.0" y="56.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="80.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="80.0" y="170.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="190.0" y="59.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">n</text><path d="M184.4 45.5H195.6M191.6 42.5L195.6 45.5L191.6 48.5" fill="none" stroke="#FF5A4E" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="198.0" y="124.0" fill="#12A37F" font-size="13" text-anchor="middle" font-weight="700">u</text><path d="M192.4 110.5H203.6M199.6 107.5L203.6 110.5L199.6 113.5" fill="none" stroke="#12A37F" stroke-width="1.2"/><circle cx="158.0" cy="84.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="152.0" y="105.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="42.8" y="48.4" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">d</text></svg></figure>


::: methode Équation d’une droite avec un vecteur normal
Exemple : la droite qui passe par $A(2 \,;\, 2)$ et qui a pour vecteur normal $\vec{n}(1 \,;\, 2)$.
1. L’équation est de la forme $x + 2y + c = 0$.
2. $A$ est sur la droite : $2 + 4 + c = 0$, donc $c = -6$.
3. Une équation est $x + 2y - 6 = 0$.
:::

::: prop Droites perpendiculaires
Deux droites sont perpendiculaires si, et seulement si, un vecteur normal de l’une est orthogonal à un vecteur normal de l’autre. Un vecteur normal de l’une est alors un vecteur directeur de l’autre.
:::

### 3. Projeté orthogonal d’un point sur une droite

::: methode Calculer les coordonnées du projeté orthogonal
Exemple : $d$ a pour équation $x + 2y - 6 = 0$ et $C(5 \,;\, 3)$. On cherche le projeté orthogonal $H$ de $C$ sur $d$.
1. La droite $(CH)$ est perpendiculaire à $d$ : elle est dirigée par le vecteur $\vec{n}(1 \,;\, 2)$, normal à $d$. Un vecteur normal à $(CH)$ est donc $(2 \,;\, -1)$.
2. Une équation de $(CH)$ est $2x - y + c = 0$, et $C$ donne $10 - 3 + c = 0$, donc $c = -7$.
3. $H$ est l’intersection des deux droites : $x + 2y = 6$ et $2x - y = 7$. On multiplie la seconde équation par $2$ et on additionne : $5x = 20$, donc $x = 4$, puis $y = 1$.

Le projeté orthogonal est $H(4 \,;\, 1)$. La distance de $C$ à la droite $d$ est $CH = \sqrt{(4 - 5)^2 + (1 - 3)^2} = \sqrt{5}$.
:::

<figure class="fig"><svg viewBox="0 0 320 216" width="320" height="216" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="50.0" y1="12.0" x2="50.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="86.0" y1="12.0" x2="86.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="122.0" y1="12.0" x2="122.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="194.0" y1="12.0" x2="194.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="230.0" y1="12.0" x2="230.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="266.0" y1="12.0" x2="266.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="302.0" y1="12.0" x2="302.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="192.0" x2="302.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="156.0" x2="302.0" y2="156.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="120.0" x2="302.0" y2="120.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="84.0" x2="302.0" y2="84.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="48.0" x2="302.0" y2="48.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="302.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="156.0" x2="311.0" y2="156.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="50.0" y1="192.0" x2="50.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M306.0 152.0L312.0 156.0L306.0 160.0M46.0 8.0L50.0 2.0L54.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,30.0 15.2,30.6 16.4,31.2 17.6,31.8 18.8,32.4 20.0,33.0 21.2,33.6 22.4,34.2 23.6,34.8 24.8,35.4 26.0,36.0 27.2,36.6 28.4,37.2 29.6,37.8 30.8,38.4 32.0,39.0 33.2,39.6 34.4,40.2 35.6,40.8 36.8,41.4 38.0,42.0 39.2,42.6 40.4,43.2 41.6,43.8 42.8,44.4 44.0,45.0 45.2,45.6 46.4,46.2 47.6,46.8 48.8,47.4 50.0,48.0 51.2,48.6 52.4,49.2 53.6,49.8 54.8,50.4 56.0,51.0 57.2,51.6 58.4,52.2 59.6,52.8 60.8,53.4 62.0,54.0 63.2,54.6 64.4,55.2 65.6,55.8 66.8,56.4 68.0,57.0 69.2,57.6 70.4,58.2 71.6,58.8 72.8,59.4 74.0,60.0 75.2,60.6 76.4,61.2 77.6,61.8 78.8,62.4 80.0,63.0 81.2,63.6 82.4,64.2 83.6,64.8 84.8,65.4 86.0,66.0 87.2,66.6 88.4,67.2 89.6,67.8 90.8,68.4 92.0,69.0 93.2,69.6 94.4,70.2 95.6,70.8 96.8,71.4 98.0,72.0 99.2,72.6 100.4,73.2 101.6,73.8 102.8,74.4 104.0,75.0 105.2,75.6 106.4,76.2 107.6,76.8 108.8,77.4 110.0,78.0 111.2,78.6 112.4,79.2 113.6,79.8 114.8,80.4 116.0,81.0 117.2,81.6 118.4,82.2 119.6,82.8 120.8,83.4 122.0,84.0 123.2,84.6 124.4,85.2 125.6,85.8 126.8,86.4 128.0,87.0 129.2,87.6 130.4,88.2 131.6,88.8 132.8,89.4 134.0,90.0 135.2,90.6 136.4,91.2 137.6,91.8 138.8,92.4 140.0,93.0 141.2,93.6 142.4,94.2 143.6,94.8 144.8,95.4 146.0,96.0 147.2,96.6 148.4,97.2 149.6,97.8 150.8,98.4 152.0,99.0 153.2,99.6 154.4,100.2 155.6,100.8 156.8,101.4 158.0,102.0 159.2,102.6 160.4,103.2 161.6,103.8 162.8,104.4 164.0,105.0 165.2,105.6 166.4,106.2 167.6,106.8 168.8,107.4 170.0,108.0 171.2,108.6 172.4,109.2 173.6,109.8 174.8,110.4 176.0,111.0 177.2,111.6 178.4,112.2 179.6,112.8 180.8,113.4 182.0,114.0 183.2,114.6 184.4,115.2 185.6,115.8 186.8,116.4 188.0,117.0 189.2,117.6 190.4,118.2 191.6,118.8 192.8,119.4 194.0,120.0 195.2,120.6 196.4,121.2 197.6,121.8 198.8,122.4 200.0,123.0 201.2,123.6 202.4,124.2 203.6,124.8 204.8,125.4 206.0,126.0 207.2,126.6 208.4,127.2 209.6,127.8 210.8,128.4 212.0,129.0 213.2,129.6 214.4,130.2 215.6,130.8 216.8,131.4 218.0,132.0 219.2,132.6 220.4,133.2 221.6,133.8 222.8,134.4 224.0,135.0 225.2,135.6 226.4,136.2 227.6,136.8 228.8,137.4 230.0,138.0 231.2,138.6 232.4,139.2 233.6,139.8 234.8,140.4 236.0,141.0 237.2,141.6 238.4,142.2 239.6,142.8 240.8,143.4 242.0,144.0 243.2,144.6 244.4,145.2 245.6,145.8 246.8,146.4 248.0,147.0 249.2,147.6 250.4,148.2 251.6,148.8 252.8,149.4 254.0,150.0 255.2,150.6 256.4,151.2 257.6,151.8 258.8,152.4 260.0,153.0 261.2,153.6 262.4,154.2 263.6,154.8 264.8,155.4 266.0,156.0 267.2,156.6 268.4,157.2 269.6,157.8 270.8,158.4 272.0,159.0 273.2,159.6 274.4,160.2 275.6,160.8 276.8,161.4 278.0,162.0 279.2,162.6 280.4,163.2 281.6,163.8 282.8,164.4 284.0,165.0 285.2,165.6 286.4,166.2 287.6,166.8 288.8,167.4 290.0,168.0 291.2,168.6 292.4,169.2 293.6,169.8 294.8,170.4 296.0,171.0 297.2,171.6 298.4,172.2 299.6,172.8 300.8,173.4 302.0,174.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="230.0" y1="48.0" x2="194.0" y2="120.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="158.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="194.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="230.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="266.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="306.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="44.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="44.0" y="124.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="44.0" y="88.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="44.0" y="56.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="44.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="44.0" y="170.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="230.0" cy="48.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="242.0" y="44.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">C</text><circle cx="194.0" cy="120.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="188.0" y="141.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">H</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="71.6" y="44.8" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">d</text></svg></figure>


### 4. Équation d’un cercle

::: prop
Le cercle de centre $\Omega(a \,;\, b)$ et de rayon $R$ a pour équation :
$$(x - a)^2 + (y - b)^2 = R^2$$
:::

::: exemple Démonstration
$M(x \,;\, y)$ appartient au cercle si, et seulement si, $\Omega M = R$, c’est-à-dire $\Omega M^2 = R^2$, car $R > 0$. Or $\Omega M^2 = (x - a)^2 + (y - b)^2$.
:::

::: methode Retrouver le centre et le rayon
Exemple : $x^2 + y^2 - 4x + 6y - 3 = 0$.
1. On regroupe : $(x^2 - 4x) + (y^2 + 6y) - 3 = 0$.
2. On complète les carrés : $(x - 2)^2 - 4 + (y + 3)^2 - 9 - 3 = 0$.
3. On obtient $(x - 2)^2 + (y + 3)^2 = 16$ : c’est le cercle de centre $\Omega(2 \,;\, -3)$ et de rayon $\sqrt{16} = 4$.
:::

::: attention
Une équation comme $x^2 + y^2 + 2x + 5 = 0$ devient $(x + 1)^2 + y^2 = -4$ : aucun point ne convient. Le nombre obtenu à droite doit être strictement positif pour avoir un cercle.
:::

::: prop Cercle de diamètre $[AB]$
Le cercle de diamètre $[AB]$ est l’ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$. On en déduit directement une équation avec les coordonnées de $A$ et de $B$.
:::

### 5. Intersections

::: methode Intersection avec une droite parallèle à un axe
On remplace $x$ ou $y$ par sa valeur dans l’équation de la courbe, puis on résout.

Exemple : le cercle d’équation $(x - 2)^2 + (y + 3)^2 = 16$ et la droite d’équation $y = 1$. On obtient $(x - 2)^2 + 16 = 16$, donc $x = 2$. Il y a un seul point commun, $(2 \,;\, 1)$ : la droite est tangente au cercle.
:::

## Exercices

### Niveau 1 · Vecteurs normaux

#### Exercice {Échauffement}
Donner un vecteur normal et un vecteur directeur de chaque droite.
1. $3x + 2y - 5 = 0$
2. $x - 4y + 1 = 0$
3. $y = 2x + 7$
4. $x = 5$

::: corrige
Tout vecteur non nul colinéaire à ceux-ci convient aussi.
1. $\vec{n}(3 \,;\, 2)$ et $\vec{u}(-2 \,;\, 3)$
2. $\vec{n}(1 \,;\, -4)$ et $\vec{u}(4 \,;\, 1)$
3. L’équation s’écrit $2x - y + 7 = 0$ : $\vec{n}(2 \,;\, -1)$ et $\vec{u}(1 \,;\, 2)$.
4. $\vec{n}(1 \,;\, 0)$ et $\vec{u}(0 \,;\, 1)$
:::

#### Exercice Écrire une équation {Échauffement}
Déterminer une équation cartésienne de la droite qui passe par $A$ et qui a pour vecteur normal $\vec{n}$.
1. $A(1 \,;\, 3)$ et $\vec{n}(2 \,;\, 5)$
2. $A(-2 \,;\, 4)$ et $\vec{n}(3 \,;\, -1)$
3. $A(0 \,;\, -6)$ et $\vec{n}(1 \,;\, 1)$

::: corrige
1. $2x + 5y + c = 0$ et $2 + 15 + c = 0$ : $2x + 5y - 17 = 0$.
2. $3x - y + c = 0$ et $-6 - 4 + c = 0$ : $3x - y + 10 = 0$.
3. $x + y + c = 0$ et $-6 + c = 0$ : $x + y + 6 = 0$.
:::

#### Exercice Perpendiculaires, parallèles ou sécantes ?
Dans chaque cas, dire si les droites sont parallèles, perpendiculaires, ou sécantes sans être perpendiculaires.
1. $2x + 3y - 1 = 0$ et $3x - 2y + 4 = 0$
2. $x - 2y + 5 = 0$ et $-3x + 6y + 1 = 0$
3. $4x + y = 0$ et $x + 4y - 2 = 0$

::: corrige
1. $\vec{n}(2 \,;\, 3)$ et $\vec{n}'(3 \,;\, -2)$ : $\vec{n} \cdot \vec{n}' = 6 - 6 = 0$. Les droites sont perpendiculaires.
2. $\vec{n}(1 \,;\, -2)$ et $\vec{n}'(-3 \,;\, 6)$ : $\vec{n}' = -3\vec{n}$. Les droites sont parallèles.
3. $\vec{n}(4 \,;\, 1)$ et $\vec{n}'(1 \,;\, 4)$ : le produit scalaire vaut $8 \neq 0$ et le déterminant vaut $16 - 1 = 15 \neq 0$. Les droites sont sécantes sans être perpendiculaires.
:::

#### Exercice Hauteur et médiatrice
$A(1 \,;\, 1)$, $B(7 \,;\, 3)$ et $C(3 \,;\, 6)$.
1. Déterminer une équation de la hauteur issue de $C$ dans le triangle $ABC$.
2. Déterminer une équation de la médiatrice du segment $[AB]$.
3. Que peut-on dire de ces deux droites ?

::: corrige
1. $\overrightarrow{AB}(6 \,;\, 2)$ est normal à la hauteur. $6x + 2y + c = 0$ et $18 + 12 + c = 0$, donc $c = -30$. On divise par $2$ : $3x + y - 15 = 0$.
2. $\overrightarrow{AB}$ est aussi normal à la médiatrice, qui passe par le milieu $(4 \,;\, 2)$ de $[AB]$. $3x + y + c = 0$ et $12 + 2 + c = 0$ : $3x + y - 14 = 0$.
3. Elles ont le même vecteur normal : elles sont parallèles.
:::

### Niveau 2 · Projeté orthogonal

#### Exercice Un premier projeté {Échauffement}
$d$ est la droite d’équation $x + y - 4 = 0$ et $C(5 \,;\, 3)$.
1. Déterminer une équation de la droite perpendiculaire à $d$ passant par $C$.
2. En déduire les coordonnées du projeté orthogonal $H$ de $C$ sur $d$.
3. Calculer la distance de $C$ à $d$.

::: corrige
1. $\vec{n}(1 \,;\, 1)$ est normal à $d$, donc il dirige la perpendiculaire. Un vecteur normal à celle-ci est $(1 \,;\, -1)$ : $x - y + c = 0$ et $5 - 3 + c = 0$, donc $x - y - 2 = 0$.
2. $x + y = 4$ et $x - y = 2$ : on additionne, $2x = 6$, donc $x = 3$ et $y = 1$. $H(3 \,;\, 1)$.
3. $CH = \sqrt{(3 - 5)^2 + (1 - 3)^2} = \sqrt{8} = 2\sqrt{2}$
:::

#### Exercice Projeter sur une droite donnée par deux points
$A(-1 \,;\, 2)$, $B(3 \,;\, 4)$ et $C(4 \,;\, -3)$.
1. Montrer que la droite $(AB)$ a pour équation $x - 2y + 5 = 0$.
2. Déterminer les coordonnées du projeté orthogonal $H$ de $C$ sur $(AB)$.
3. Calculer l’aire du triangle $ABC$.

::: corrige
1. $-1 - 4 + 5 = 0$ et $3 - 8 + 5 = 0$ : les coordonnées de $A$ et de $B$ vérifient l’équation.
2. $(CH)$ est dirigée par $(1 \,;\, -2)$, donc elle a pour vecteur normal $(2 \,;\, 1)$ : $2x + y + c = 0$ et $8 - 3 + c = 0$, donc $2x + y - 5 = 0$. On remplace $y = 5 - 2x$ dans $x - 2y + 5 = 0$ : $x - 10 + 4x + 5 = 0$, donc $x = 1$ et $y = 3$. $H(1 \,;\, 3)$.
3. $AB = \sqrt{16 + 4} = \sqrt{20}$ et $CH = \sqrt{(1 - 4)^2 + (3 + 3)^2} = \sqrt{45}$. L’aire est $\dfrac{\sqrt{20} \times \sqrt{45}}{2} = \dfrac{\sqrt{900}}{2} = 15$.
:::

#### Exercice Le symétrique d’un point
$d$ est la droite d’équation $2x - y - 1 = 0$ et $A(4 \,;\, 2)$.
1. Calculer les coordonnées du projeté orthogonal $H$ de $A$ sur $d$.
2. En déduire les coordonnées du symétrique $A'$ de $A$ par rapport à $d$.

::: corrige
1. La perpendiculaire à $d$ passant par $A$ est dirigée par $(2 \,;\, -1)$, donc elle a pour vecteur normal $(1 \,;\, 2)$ : $x + 2y - 8 = 0$. On remplace $y = 2x - 1$ : $x + 4x - 2 - 8 = 0$, donc $x = 2$ et $y = 3$. $H(2 \,;\, 3)$.
2. $H$ est le milieu de $[AA']$ : $x_{A'} = 2 \times 2 - 4 = 0$ et $y_{A'} = 2 \times 3 - 2 = 4$. $A'(0 \,;\, 4)$.
:::

### Niveau 3 · Cercles

#### Exercice {Échauffement}
Donner une équation du cercle de centre $\Omega$ et de rayon $R$.
1. $\Omega(3 \,;\, 1)$ et $R = 2$
2. $\Omega(-1 \,;\, 4)$ et $R = \sqrt{5}$
3. $\Omega(0 \,;\, -2)$, et le cercle passe par $A(3 \,;\, 2)$

::: corrige
1. $(x - 3)^2 + (y - 1)^2 = 4$
2. $(x + 1)^2 + (y - 4)^2 = 5$
3. $R^2 = \Omega A^2 = 9 + 16 = 25$ : $x^2 + (y + 2)^2 = 25$.
:::

#### Exercice Reconnaître un cercle
Dire si l’équation est celle d’un cercle. Si oui, donner son centre et son rayon.
1. $x^2 + y^2 - 2x - 8y + 8 = 0$
2. $x^2 + y^2 + 6x + 5 = 0$
3. $x^2 + y^2 - 4x + 2y + 9 = 0$
4. $x^2 + y^2 - x + 3y = 0$

::: corrige
1. $(x - 1)^2 - 1 + (y - 4)^2 - 16 + 8 = 0$, soit $(x - 1)^2 + (y - 4)^2 = 9$ : cercle de centre $(1 \,;\, 4)$ et de rayon $3$.
2. $(x + 3)^2 - 9 + y^2 + 5 = 0$, soit $(x + 3)^2 + y^2 = 4$ : cercle de centre $(-3 \,;\, 0)$ et de rayon $2$.
3. $(x - 2)^2 - 4 + (y + 1)^2 - 1 + 9 = 0$, soit $(x - 2)^2 + (y + 1)^2 = -4$ : ce n’est pas un cercle, aucun point ne convient.
4. $\left(x - \dfrac{1}{2}\right)^2 + \left(y + \dfrac{3}{2}\right)^2 = \dfrac{1}{4} + \dfrac{9}{4} = \dfrac{5}{2}$ : cercle de centre $\left(\dfrac{1}{2} \,;\, -\dfrac{3}{2}\right)$ et de rayon $\sqrt{\dfrac{5}{2}}$.
:::

#### Exercice Cercle de diamètre donné
$A(-2 \,;\, 1)$ et $B(4 \,;\, 3)$. On note $\mathscr{C}$ le cercle de diamètre $[AB]$.
1. Déterminer une équation de $\mathscr{C}$ avec son centre et son rayon.
2. Retrouver cette équation en écrivant $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$, avec $M(x \,;\, y)$.
3. Le point $E(0 \,;\, 5)$ appartient-il à $\mathscr{C}$ ? Que peut-on en déduire pour le triangle $ABE$ ?

::: corrige
1. Le centre est le milieu de $[AB]$ : $(1 \,;\, 2)$. $AB^2 = 36 + 4 = 40$, donc $R^2 = \dfrac{40}{4} = 10$. $(x - 1)^2 + (y - 2)^2 = 10$.
2. $(-2 - x)(4 - x) + (1 - y)(3 - y) = 0$ donne $x^2 - 2x - 8 + y^2 - 4y + 3 = 0$, soit $x^2 + y^2 - 2x - 4y - 5 = 0$. En développant la première équation, on trouve aussi $x^2 + y^2 - 2x - 4y + 5 - 10 = 0$.
3. $(0 - 1)^2 + (5 - 2)^2 = 1 + 9 = 10$ : oui. Le triangle $ABE$ est rectangle en $E$.
:::

#### Exercice Cercle et droites parallèles aux axes
$\mathscr{C}$ est le cercle d’équation $(x - 1)^2 + (y - 2)^2 = 25$.
1. Déterminer les points d’intersection de $\mathscr{C}$ avec l’axe des abscisses.
2. Déterminer les points d’intersection de $\mathscr{C}$ avec la droite d’équation $x = 4$.
3. Pour quelles valeurs de $k$ la droite d’équation $y = k$ est-elle tangente à $\mathscr{C}$ ?

::: corrige
1. $y = 0$ : $(x - 1)^2 = 21$, donc $x = 1 + \sqrt{21}$ ou $x = 1 - \sqrt{21}$. Les points sont $(1 - \sqrt{21} \,;\, 0)$ et $(1 + \sqrt{21} \,;\, 0)$.
2. $x = 4$ : $9 + (y - 2)^2 = 25$, donc $(y - 2)^2 = 16$ : $y = 6$ ou $y = -2$. Les points sont $(4 \,;\, 6)$ et $(4 \,;\, -2)$.
3. $(x - 1)^2 = 25 - (k - 2)^2$ a une seule solution si $(k - 2)^2 = 25$ : $k = 7$ ou $k = -3$.
:::

### Niveau 4 · Problèmes

#### Exercice Tangente à un cercle
$\mathscr{C}$ est le cercle de centre $\Omega(2 \,;\, 1)$ qui passe par $A(5 \,;\, 5)$. La tangente à $\mathscr{C}$ en $A$ est la droite perpendiculaire à $(\Omega A)$ en $A$.
1. Déterminer une équation de $\mathscr{C}$.
2. Déterminer une équation de la tangente $T$ à $\mathscr{C}$ en $A$.
3. En quel point $T$ coupe-t-elle l’axe des ordonnées ?

::: corrige
1. $\Omega A^2 = 9 + 16 = 25$ : $(x - 2)^2 + (y - 1)^2 = 25$.
2. $\overrightarrow{\Omega A}(3 \,;\, 4)$ est normal à $T$ : $3x + 4y + c = 0$ et $15 + 20 + c = 0$. $T$ : $3x + 4y - 35 = 0$.
3. $x = 0$ donne $y = \dfrac{35}{4}$ : le point est $\left(0 \,;\, \dfrac{35}{4}\right)$.
:::

#### Exercice Une droite coupe-t-elle le cercle ?
$\mathscr{C}$ est le cercle de centre $\Omega(1 \,;\, 1)$ et de rayon $3$, et $d$ est la droite d’équation $x + 2y - 8 = 0$.
1. Déterminer les coordonnées du projeté orthogonal $H$ de $\Omega$ sur $d$.
2. Calculer $\Omega H$ et en déduire le nombre de points communs à $d$ et à $\mathscr{C}$.

::: corrige
1. La perpendiculaire à $d$ passant par $\Omega$ a pour vecteur directeur $(1 \,;\, 2)$, donc pour vecteur normal $(2 \,;\, -1)$ : $2x - y - 1 = 0$. On remplace $y = 2x - 1$ : $x + 4x - 2 - 8 = 0$, donc $x = 2$ et $y = 3$. $H(2 \,;\, 3)$.
2. $\Omega H = \sqrt{1 + 4} = \sqrt{5} \approx 2{,}24 < 3$ : la distance du centre à la droite est inférieure au rayon, donc $d$ coupe $\mathscr{C}$ en deux points.
:::

#### Exercice Le cercle circonscrit {Bac}
$A(1 \,;\, 5)$, $B(-2 \,;\, 2)$ et $C(4 \,;\, 2)$.
1. Déterminer une équation de la médiatrice de $[BC]$ et une équation de la médiatrice de $[AB]$.
2. En déduire les coordonnées du centre $\Omega$ du cercle circonscrit au triangle $ABC$.
3. Déterminer une équation de ce cercle.
4. Le point $D(1 \,;\, -1)$ est-il sur ce cercle ? Quelle est la nature du quadrilatère $ABDC$ ?

::: corrige
1. Le milieu de $[BC]$ est $(1 \,;\, 2)$ et $\overrightarrow{BC}(6 \,;\, 0)$ : la médiatrice de $[BC]$ a pour équation $x = 1$. Le milieu de $[AB]$ est $\left(-\dfrac{1}{2} \,;\, \dfrac{7}{2}\right)$ et $\overrightarrow{AB}(-3 \,;\, -3)$, colinéaire à $(1 \,;\, 1)$ : $x + y + c = 0$ avec $c = -3$, soit $x + y - 3 = 0$.
2. $x = 1$, donc $y = 2$ : $\Omega(1 \,;\, 2)$.
3. $\Omega A = 3$ : $(x - 1)^2 + (y - 2)^2 = 9$.
4. $0 + (-3)^2 = 9$ : oui. $\Omega$ est le milieu de $[AD]$ et de $[BC]$ : les diagonales se coupent en leur milieu, donc $ABDC$ est un parallélogramme. Elles ont la même longueur, $6$, et elles sont perpendiculaires, car $(AD)$ est verticale et $(BC)$ est horizontale : $ABDC$ est un carré.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. Le vecteur $\vec{n}(-4 \,;\, 6)$ est normal à la droite d’équation $2x - 3y + 1 = 0$.
2. Le cercle d’équation $x^2 + y^2 = 7$ passe par le point $(2 \,;\, \sqrt{3})$.
3. Les droites d’équations $y = 3x$ et $y = -3x$ sont perpendiculaires.
4. L’origine est à l’intérieur du cercle de centre $(2 \,;\, 2)$ et de rayon $3$.

::: corrige
1. Vrai : $(-4 \,;\, 6) = -2(2 \,;\, -3)$, et $(2 \,;\, -3)$ est normal à la droite.
2. Vrai : $4 + 3 = 7$.
3. Faux : des vecteurs directeurs sont $(1 \,;\, 3)$ et $(1 \,;\, -3)$, et leur produit scalaire est $1 - 9 = -8$.
4. Vrai : la distance de l’origine au centre est $\sqrt{8} \approx 2{,}83$, qui est inférieure à $3$.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
$A(2 \,;\, -1)$, $B(6 \,;\, 1)$ et $C(3 \,;\, 5)$.
1. Déterminer une équation de la droite $d$ perpendiculaire à $(AB)$ et passant par $C$.
2. Vérifier que $x - 2y - 4 = 0$ est une équation de $(AB)$.
3. Calculer les coordonnées du projeté orthogonal $H$ de $C$ sur $(AB)$.
4. Déterminer le centre et le rayon du cercle d’équation $x^2 + y^2 - 6x + 4y + 4 = 0$.
5. Déterminer une équation du cercle de diamètre $[AB]$.

::: corrige
1. $\overrightarrow{AB}(4 \,;\, 2)$, colinéaire à $(2 \,;\, 1)$, est normal à $d$ : $2x + y + c = 0$ et $6 + 5 + c = 0$. $d$ : $2x + y - 11 = 0$.
2. $2 + 2 - 4 = 0$ et $6 - 2 - 4 = 0$ : les coordonnées de $A$ et de $B$ vérifient l’équation.
3. $y = 11 - 2x$ donne $x - 22 + 4x - 4 = 0$, donc $x = \dfrac{26}{5}$ et $y = \dfrac{3}{5}$. $H\left(\dfrac{26}{5} \,;\, \dfrac{3}{5}\right)$.
4. $(x - 3)^2 - 9 + (y + 2)^2 - 4 + 4 = 0$, soit $(x - 3)^2 + (y + 2)^2 = 9$ : centre $(3 \,;\, -2)$ et rayon $3$.
5. Le centre est $(4 \,;\, 0)$ et $R^2 = \dfrac{AB^2}{4} = \dfrac{20}{4} = 5$ : $(x - 4)^2 + y^2 = 5$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. $d$ est la droite qui passe par $E(1 \,;\, 4)$ et qui a pour vecteur normal $\vec{n}(3 \,;\, 1)$.
   a. Déterminer une équation de $d$.
   b. La droite $d'$ d’équation $x - 3y + 2 = 0$ est-elle perpendiculaire à $d$ ?
   c. Calculer les coordonnées du point d’intersection de $d$ et de $d'$.
2. $\mathscr{C}$ est le cercle d’équation $x^2 + y^2 + 2x - 8y - 8 = 0$.
   a. Déterminer son centre $\Omega$ et son rayon.
   b. Vérifier que $F(2 \,;\, 8)$ appartient à $\mathscr{C}$.
   c. Déterminer une équation de la tangente à $\mathscr{C}$ en $F$, c’est-à-dire de la droite perpendiculaire à $(\Omega F)$ en $F$.
   d. Déterminer les points d’intersection de $\mathscr{C}$ avec la droite d’équation $y = 4$.

::: corrige
1. a. $3x + y + c = 0$ et $3 + 4 + c = 0$ : $3x + y - 7 = 0$.
   b. $\vec{n}(3 \,;\, 1)$ et $\vec{n}'(1 \,;\, -3)$ : $3 - 3 = 0$. Oui.
   c. $y = 7 - 3x$ donne $x - 21 + 9x + 2 = 0$, donc $x = 1{,}9$ et $y = 1{,}3$. Le point est $(1{,}9 \,;\, 1{,}3)$.
2. a. $(x + 1)^2 - 1 + (y - 4)^2 - 16 - 8 = 0$, soit $(x + 1)^2 + (y - 4)^2 = 25$ : $\Omega(-1 \,;\, 4)$ et $R = 5$.
   b. $(2 + 1)^2 + (8 - 4)^2 = 9 + 16 = 25$ : oui.
   c. $\overrightarrow{\Omega F}(3 \,;\, 4)$ est normal à la tangente : $3x + 4y + c = 0$ et $6 + 32 + c = 0$. $3x + 4y - 38 = 0$.
   d. $y = 4$ : $(x + 1)^2 = 25$, donc $x = 4$ ou $x = -6$. Les points sont $(4 \,;\, 4)$ et $(-6 \,;\, 4)$.
:::

#### Exercice Défi : à égale distance {Approfondissement}
On cherche l’ensemble $\mathscr{E}$ des points $M(x \,;\, y)$ qui sont à la même distance du point $F(0 \,;\, 1)$ et de la droite $d$ d’équation $y = -1$.
1. Exprimer $MF^2$ en fonction de $x$ et de $y$.
2. Le projeté orthogonal de $M$ sur $d$ est $K(x \,;\, -1)$. Exprimer $MK^2$.
3. En déduire que $\mathscr{E}$ est la parabole d’équation $y = \dfrac{x^2}{4}$.
4. $a$ est un réel non nul et $M$ est le point de $\mathscr{E}$ d’abscisse $a$. Montrer que la tangente à $\mathscr{E}$ en $M$ est la médiatrice de $[FK]$.

::: corrige
1. $MF^2 = x^2 + (y - 1)^2$
2. $MK^2 = (y + 1)^2$
3. $MF = MK$ équivaut à $x^2 + y^2 - 2y + 1 = y^2 + 2y + 1$, donc à $x^2 = 4y$, soit $y = \dfrac{x^2}{4}$.
4. La dérivée de $x \mapsto \dfrac{x^2}{4}$ est $x \mapsto \dfrac{x}{2}$ : la tangente en $M$ a pour coefficient directeur $\dfrac{a}{2}$, donc pour vecteur directeur $(2 \,;\, a)$. Or $K(a \,;\, -1)$ et $\overrightarrow{FK}(a \,;\, -2)$, et $2a - 2a = 0$ : la tangente est perpendiculaire à $(FK)$. De plus, $MF = MK$, donc $M$ est sur la médiatrice de $[FK]$. La tangente et la médiatrice passent toutes les deux par $M$ et sont perpendiculaires à $(FK)$ : elles sont confondues.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Équations de droites
Déterminer une équation cartésienne de la droite qui passe par $A$ et qui a pour vecteur normal $\vec{n}$.
1. $A(3 \,;\, 0)$ et $\vec{n}(-5 \,;\, -3)$
2. $A(3 \,;\, 6)$ et $\vec{n}(4 \,;\, -4)$
3. $A(-1 \,;\, -2)$ et $\vec{n}(2 \,;\, -4)$
4. $A(4 \,;\, 0)$ et $\vec{n}(-4 \,;\, 7)$
5. $A(5 \,;\, 6)$ et $\vec{n}(-6 \,;\, 4)$
6. $A(0 \,;\, 6)$ et $\vec{n}(7 \,;\, 3)$
7. $A(1 \,;\, 0)$ et $\vec{n}(-4 \,;\, -6)$
8. $A(-1 \,;\, 1)$ et $\vec{n}(7 \,;\, 6)$
9. $A(-4 \,;\, -1)$ et $\vec{n}(3 \,;\, -3)$
10. $A(-5 \,;\, -1)$ et $\vec{n}(-4 \,;\, 6)$

::: corrige
1. $-5x - 3y + 15 = 0$
2. $4x - 4y + 12 = 0$
3. $2x - 4y - 6 = 0$
4. $-4x + 7y + 16 = 0$
5. $-6x + 4y + 6 = 0$
6. $7x + 3y - 18 = 0$
7. $-4x - 6y + 4 = 0$
8. $7x + 6y + 1 = 0$
9. $3x - 3y + 9 = 0$
10. $-4x + 6y - 14 = 0$
:::

#### Exercice Centre et rayon
Déterminer le centre et le rayon du cercle.
1. $x^2 + y^2 - 4x + 6y + 6 = 0$
2. $x^2 + y^2 + 4x + 10y - 7 = 0$
3. $x^2 + y^2 - 12x + 6y + 42 = 0$
4. $x^2 + y^2 - 8x - 10y + 34 = 0$
5. $x^2 + y^2 + 8x + 10y + 16 = 0$
6. $x^2 + y^2 - 2x - 10y + 10 = 0$
7. $x^2 + y^2 - 4x + 2 = 0$
8. $x^2 + y^2 - 10x - 8y + 32 = 0$
9. $x^2 + y^2 - 12x + 2y + 12 = 0$
10. $x^2 + y^2 - 12x - 12y + 69 = 0$

::: corrige
1. Centre $(2 \,;\, -3)$, rayon $\sqrt{7}$
2. Centre $(-2 \,;\, -5)$, rayon $6$
3. Centre $(6 \,;\, -3)$, rayon $\sqrt{3}$
4. Centre $(4 \,;\, 5)$, rayon $\sqrt{7}$
5. Centre $(-4 \,;\, -5)$, rayon $5$
6. Centre $(1 \,;\, 5)$, rayon $4$
7. Centre $(2 \,;\, 0)$, rayon $\sqrt{2}$
8. Centre $(5 \,;\, 4)$, rayon $3$
9. Centre $(6 \,;\, -1)$, rayon $5$
10. Centre $(6 \,;\, 6)$, rayon $\sqrt{3}$
:::

#### Exercice Projetés orthogonaux
Calculer les coordonnées du projeté orthogonal $H$ du point $C$ sur la droite $d$.
1. $d$ : $-3x - y + 2 = 0$ et $C(7 \,;\, 1)$
2. $d$ : $-2x + 3y - 7 = 0$ et $C(5 \,;\, -3)$
3. $d$ : $2x - y + 3 = 0$ et $C(-7 \,;\, -1)$
4. $d$ : $2x + y + 11 = 0$ et $C(-5 \,;\, -6)$
5. $d$ : $-2x - 3y - 23 = 0$ et $C(-6 \,;\, -8)$
6. $d$ : $x + y - 1 = 0$ et $C(0 \,;\, 3)$

::: corrige
1. $H(1 \,;\, -1)$
2. $H(1 \,;\, 3)$
3. $H(-3 \,;\, -3)$
4. $H(-3 \,;\, -5)$
5. $H(-4 \,;\, -5)$
6. $H(-1 \,;\, 2)$
:::
