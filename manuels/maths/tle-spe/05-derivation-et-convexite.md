---
titre: Dérivation et convexité
niveau: Terminale spécialité
matiere: maths
numero: 5
objectifs: Dériver une fonction composée | Calculer une dérivée seconde | Étudier la convexité d’une fonction | Démontrer une inégalité par convexité
---

## Le cours

### 1. Dériver une fonction composée

::: def
$u$ est une fonction définie sur $I$, à valeurs dans $J$, et $v$ est une fonction définie sur $J$. La **composée** de $u$ suivie de $v$, notée $v \circ u$, est définie sur $I$ par $(v \circ u)(x) = v(u(x))$.
:::

::: exemple
$u(x) = x^2 + 1$ et $v(x) = \sqrt{x}$. Alors $(v \circ u)(x) = \sqrt{x^2 + 1}$, alors que $(u \circ v)(x) = (\sqrt{x})^2 + 1 = x + 1$ pour $x \geqslant 0$. L’ordre compte.
:::

::: thm Dérivée d’une composée
Si $u$ est dérivable sur $I$ et $v$ est dérivable sur $J$, alors $v \circ u$ est dérivable sur $I$ et $(v \circ u)' = (v' \circ u) \times u'$.
:::

On en déduit les formules à connaître. $n$ est un entier relatif non nul.

| Fonction | Dérivée | Condition |
|:--:|:--:|:--:|
| $u^n$ | $n\,u'\,u^{n-1}$ | $u$ ne s’annule pas si $n < 0$ |
| $\mathrm{e}^u$ | $u'\,\mathrm{e}^u$ | |
| $\sqrt{u}$ | $\dfrac{u'}{2\sqrt{u}}$ | $u > 0$ |
| $\dfrac{1}{u}$ | $-\dfrac{u'}{u^2}$ | $u$ ne s’annule pas |

::: methode Dériver une composée
Exemple : $f(x) = \mathrm{e}^{x^2 - 3x}$ et $g(x) = (5x + 2)^4$.
1. On repère $u$ et on calcule $u'$ : pour $f$, $u(x) = x^2 - 3x$ et $u'(x) = 2x - 3$.
2. On applique la formule : $f'(x) = (2x - 3)\mathrm{e}^{x^2 - 3x}$.
3. De même, $g'(x) = 4 \times 5 \times (5x + 2)^3 = 20(5x + 2)^3$.
:::

### 2. Dérivée seconde

::: def
Si $f$ est dérivable et si $f'$ est elle-même dérivable, la dérivée de $f'$ est la **dérivée seconde** de $f$. On la note $f''$. On dit que $f$ est deux fois dérivable.
:::

::: exemple
$f(x) = x^3 - 6x^2 + 1$. $f'(x) = 3x^2 - 12x$ et $f''(x) = 6x - 12$.
:::

### 3. Fonctions convexes, fonctions concaves

::: def
Une **sécante** est une droite qui passe par deux points de la courbe. $f$ est une fonction définie sur un intervalle $I$.
- $f$ est **convexe** sur $I$ si, entre deux points quelconques de sa courbe, la courbe est **en dessous** de la sécante.
- $f$ est **concave** sur $I$ si, entre deux points quelconques de sa courbe, la courbe est **au-dessus** de la sécante.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 207 186" width="207" height="186" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="39.0" y1="12.0" x2="39.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="64.0" y1="12.0" x2="64.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="89.0" y1="12.0" x2="89.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="114.0" y1="12.0" x2="114.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="139.0" y1="12.0" x2="139.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="164.0" y1="12.0" x2="164.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="189.0" y1="12.0" x2="189.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="162.0" x2="189.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="137.0" x2="189.0" y2="137.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="112.0" x2="189.0" y2="112.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="87.0" x2="189.0" y2="87.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="62.0" x2="189.0" y2="62.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="37.0" x2="189.0" y2="37.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="189.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="137.0" x2="198.0" y2="137.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="39.0" y1="162.0" x2="39.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M193.0 133.0L199.0 137.0L193.0 141.0M35.0 8.0L39.0 2.0L43.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="24.0,25.9 24.6,27.5 25.3,29.1 25.9,30.6 26.6,32.2 27.2,33.7 27.9,35.3 28.5,36.8 29.2,38.3 29.8,39.8 30.5,41.2 31.1,42.7 31.8,44.2 32.4,45.6 33.0,47.0 33.7,48.4 34.3,49.8 35.0,51.2 35.6,52.6 36.3,53.9 36.9,55.3 37.6,56.6 38.2,57.9 38.9,59.2 39.5,60.5 40.1,61.8 40.8,63.0 41.4,64.3 42.1,65.5 42.7,66.7 43.4,67.9 44.0,69.1 44.7,70.3 45.3,71.5 46.0,72.6 46.6,73.8 47.2,74.9 47.9,76.0 48.5,77.1 49.2,78.2 49.8,79.3 50.5,80.3 51.1,81.4 51.8,82.4 52.4,83.5 53.1,84.5 53.7,85.5 54.4,86.4 55.0,87.4 55.6,88.4 56.3,89.3 56.9,90.2 57.6,91.1 58.2,92.0 58.9,92.9 59.5,93.8 60.2,94.7 60.8,95.5 61.5,96.3 62.1,97.2 62.7,98.0 63.4,98.8 64.0,99.5 64.7,100.3 65.3,101.1 66.0,101.8 66.6,102.5 67.3,103.3 67.9,104.0 68.6,104.6 69.2,105.3 69.9,106.0 70.5,106.6 71.1,107.3 71.8,107.9 72.4,108.5 73.1,109.1 73.7,109.7 74.4,110.2 75.0,110.8 75.7,111.3 76.3,111.8 77.0,112.4 77.6,112.9 78.2,113.4 78.9,113.8 79.5,114.3 80.2,114.7 80.8,115.2 81.5,115.6 82.1,116.0 82.8,116.4 83.4,116.8 84.1,117.1 84.7,117.5 85.4,117.8 86.0,118.2 86.6,118.5 87.3,118.8 87.9,119.1 88.6,119.3 89.2,119.6 89.9,119.8 90.5,120.1 91.2,120.3 91.8,120.5 92.5,120.7 93.1,120.9 93.7,121.0 94.4,121.2 95.0,121.3 95.7,121.5 96.3,121.6 97.0,121.7 97.6,121.8 98.3,121.8 98.9,121.9 99.6,121.9 100.2,122.0 100.9,122.0 101.5,122.0 102.1,122.0 102.8,122.0 103.4,121.9 104.1,121.9 104.7,121.8 105.4,121.8 106.0,121.7 106.7,121.6 107.3,121.5 108.0,121.3 108.6,121.2 109.2,121.0 109.9,120.9 110.5,120.7 111.2,120.5 111.8,120.3 112.5,120.1 113.1,119.8 113.8,119.6 114.4,119.3 115.1,119.1 115.7,118.8 116.4,118.5 117.0,118.2 117.6,117.8 118.3,117.5 118.9,117.1 119.6,116.8 120.2,116.4 120.9,116.0 121.5,115.6 122.2,115.2 122.8,114.7 123.5,114.3 124.1,113.8 124.8,113.4 125.4,112.9 126.0,112.4 126.7,111.8 127.3,111.3 128.0,110.8 128.6,110.2 129.3,109.7 129.9,109.1 130.6,108.5 131.2,107.9 131.9,107.3 132.5,106.6 133.1,106.0 133.8,105.3 134.4,104.6 135.1,104.0 135.7,103.3 136.4,102.5 137.0,101.8 137.7,101.1 138.3,100.3 139.0,99.5 139.6,98.8 140.2,98.0 140.9,97.2 141.5,96.3 142.2,95.5 142.8,94.7 143.5,93.8 144.1,92.9 144.8,92.0 145.4,91.1 146.1,90.2 146.7,89.3 147.4,88.4 148.0,87.4 148.6,86.4 149.3,85.5 149.9,84.5 150.6,83.5 151.2,82.4 151.9,81.4 152.5,80.3 153.2,79.3 153.8,78.2 154.5,77.1 155.1,76.0 155.8,74.9 156.4,73.8 157.0,72.6 157.7,71.5 158.3,70.3 159.0,69.1 159.6,67.9 160.3,66.7 160.9,65.5 161.6,64.3 162.2,63.0 162.9,61.8 163.5,60.5 164.1,59.2 164.8,57.9 165.4,56.6 166.1,55.3 166.7,53.9 167.4,52.6 168.0,51.2 168.7,49.8 169.3,48.4 170.0,47.0 170.6,45.6 171.2,44.2 171.9,42.7 172.5,41.2 173.2,39.8 173.8,38.3 174.5,36.8 175.1,35.3 175.8,33.7 176.4,32.2 177.1,30.6 177.7,29.1 178.4,27.5 179.0,25.9" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="64.0" y1="99.5" x2="164.0" y2="59.5" stroke="#FF5A4E" stroke-width="1.9"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="64.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="114.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="139.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="164.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="189.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="33.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="33.0" y="116.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="33.0" y="91.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="33.0" y="66.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="45.0" y="41.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="33.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="34.0" y="132.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="64.0" cy="99.5" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="67.0" y="89.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><circle cx="164.0" cy="59.5" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="176.0" y="69.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">B</text></svg><figcaption>Convexe : courbe sous ses sécantes</figcaption></figure><figure class="fig"><svg viewBox="0 0 207 186" width="207" height="186" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="39.0" y1="12.0" x2="39.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="64.0" y1="12.0" x2="64.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="89.0" y1="12.0" x2="89.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="114.0" y1="12.0" x2="114.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="139.0" y1="12.0" x2="139.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="164.0" y1="12.0" x2="164.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="189.0" y1="12.0" x2="189.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="162.0" x2="189.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="137.0" x2="189.0" y2="137.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="112.0" x2="189.0" y2="112.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="87.0" x2="189.0" y2="87.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="62.0" x2="189.0" y2="62.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="37.0" x2="189.0" y2="37.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="189.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="137.0" x2="198.0" y2="137.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="39.0" y1="162.0" x2="39.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M193.0 133.0L199.0 137.0L193.0 141.0M35.0 8.0L39.0 2.0L43.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,154.5 14.7,152.5 15.5,150.5 16.2,148.5 16.9,146.5 17.6,144.5 18.4,142.6 19.1,140.6 19.8,138.7 20.6,136.8 21.3,134.9 22.0,133.1 22.8,131.2 23.5,129.4 24.2,127.6 24.9,125.8 25.7,124.0 26.4,122.3 27.1,120.5 27.9,118.8 28.6,117.1 29.3,115.4 30.0,113.7 30.8,112.0 31.5,110.4 32.2,108.8 33.0,107.2 33.7,105.6 34.4,104.0 35.1,102.4 35.9,100.9 36.6,99.4 37.3,97.9 38.1,96.4 38.8,94.9 39.5,93.5 40.2,92.0 41.0,90.6 41.7,89.2 42.4,87.8 43.2,86.4 43.9,85.1 44.6,83.8 45.4,82.4 46.1,81.1 46.8,79.9 47.5,78.6 48.3,77.3 49.0,76.1 49.7,74.9 50.5,73.7 51.2,72.5 51.9,71.3 52.6,70.2 53.4,69.1 54.1,67.9 54.8,66.8 55.6,65.8 56.3,64.7 57.0,63.7 57.8,62.6 58.5,61.6 59.2,60.6 59.9,59.6 60.7,58.7 61.4,57.7 62.1,56.8 62.9,55.9 63.6,55.0 64.3,54.1 65.0,53.3 65.8,52.4 66.5,51.6 67.2,50.8 68.0,50.0 68.7,49.2 69.4,48.5 70.1,47.7 70.9,47.0 71.6,46.3 72.3,45.6 73.1,44.9 73.8,44.3 74.5,43.6 75.2,43.0 76.0,42.4 76.7,41.8 77.4,41.3 78.2,40.7 78.9,40.2 79.6,39.7 80.4,39.2 81.1,38.7 81.8,38.2 82.5,37.8 83.3,37.3 84.0,36.9 84.7,36.5 85.5,36.1 86.2,35.8 86.9,35.4 87.6,35.1 88.4,34.8 89.1,34.5 89.8,34.2 90.6,33.9 91.3,33.7 92.0,33.4 92.8,33.2 93.5,33.0 94.2,32.9 94.9,32.7 95.7,32.5 96.4,32.4 97.1,32.3 97.9,32.2 98.6,32.1 99.3,32.1 100.0,32.0 100.8,32.0 101.5,32.0 102.2,32.0 103.0,32.0 103.7,32.1 104.4,32.1 105.1,32.2 105.9,32.3 106.6,32.4 107.3,32.5 108.1,32.7 108.8,32.9 109.5,33.0 110.2,33.2 111.0,33.4 111.7,33.7 112.4,33.9 113.2,34.2 113.9,34.5 114.6,34.8 115.4,35.1 116.1,35.4 116.8,35.8 117.5,36.1 118.3,36.5 119.0,36.9 119.7,37.3 120.5,37.8 121.2,38.2 121.9,38.7 122.6,39.2 123.4,39.7 124.1,40.2 124.8,40.7 125.6,41.3 126.3,41.8 127.0,42.4 127.8,43.0 128.5,43.6 129.2,44.3 129.9,44.9 130.7,45.6 131.4,46.3 132.1,47.0 132.9,47.7 133.6,48.5 134.3,49.2 135.0,50.0 135.8,50.8 136.5,51.6 137.2,52.4 138.0,53.3 138.7,54.1 139.4,55.0 140.1,55.9 140.9,56.8 141.6,57.7 142.3,58.7 143.1,59.6 143.8,60.6 144.5,61.6 145.2,62.6 146.0,63.7 146.7,64.7 147.4,65.8 148.2,66.8 148.9,67.9 149.6,69.1 150.4,70.2 151.1,71.3 151.8,72.5 152.5,73.7 153.3,74.9 154.0,76.1 154.7,77.3 155.5,78.6 156.2,79.9 156.9,81.1 157.6,82.4 158.4,83.8 159.1,85.1 159.8,86.4 160.6,87.8 161.3,89.2 162.0,90.6 162.8,92.0 163.5,93.5 164.2,94.9 164.9,96.4 165.7,97.9 166.4,99.4 167.1,100.9 167.9,102.4 168.6,104.0 169.3,105.6 170.0,107.2 170.8,108.8 171.5,110.4 172.2,112.0 173.0,113.7 173.7,115.4 174.4,117.1 175.1,118.8 175.9,120.5 176.6,122.3 177.3,124.0 178.1,125.8 178.8,127.6 179.5,129.4 180.2,131.2 181.0,133.1 181.7,134.9 182.4,136.8 183.2,138.7 183.9,140.6 184.6,142.6 185.4,144.5 186.1,146.5 186.8,148.5 187.5,150.5 188.3,152.5 189.0,154.5" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="64.0" y1="54.5" x2="164.0" y2="94.5" stroke="#FF5A4E" stroke-width="1.9"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="131.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="64.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="114.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="139.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="164.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="196.0" y="151.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="33.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="45.0" y="116.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="33.0" y="91.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="33.0" y="66.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="33.0" y="41.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="33.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="44.0" y="132.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="700">O</text><circle cx="64.0" cy="54.5" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="55.0" y="48.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><circle cx="164.0" cy="94.5" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="177.0" y="90.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">B</text></svg><figcaption>Concave : courbe au-dessus de ses sécantes</figcaption></figure></div>


::: astuce
Une courbe convexe est « creusée », comme un sourire. Une courbe concave est « bombée ».
:::

::: thm Caractérisations (admis)
$f$ est deux fois dérivable sur $I$. Les propriétés suivantes sont équivalentes :
- $f$ est **convexe** sur $I$ ;
- la courbe de $f$ est **au-dessus** de toutes ses tangentes ;
- $f'$ est **croissante** sur $I$ ;
- $f''(x) \geqslant 0$ pour tout $x$ de $I$.

De même, $f$ est **concave** si sa courbe est en dessous de ses tangentes, si $f'$ est décroissante, ou si $f'' \leqslant 0$.
:::

::: exemple Démonstration : si $f'' \geqslant 0$, la courbe est au-dessus de ses tangentes
$a$ est un réel de $I$. La tangente en $a$ a pour équation $y = f'(a)(x - a) + f(a)$. On pose $g(x) = f(x) - f'(a)(x - a) - f(a)$.
$g'(x) = f'(x) - f'(a)$. Comme $f'' \geqslant 0$, $f'$ est croissante. Donc $g'(x) \leqslant 0$ si $x \leqslant a$, et $g'(x) \geqslant 0$ si $x \geqslant a$.
$g$ est décroissante avant $a$, puis croissante : son minimum est $g(a) = 0$. Donc $g(x) \geqslant 0$ pour tout $x$ de $I$ : la courbe est au-dessus de la tangente.
:::

::: rappel Fonctions de référence
- La fonction carré et la fonction exponentielle sont convexes sur $\mathbb{R}$.
- La fonction inverse est concave sur $]-\infty \,;\, 0[$ et convexe sur $]0 \,;\, +\infty[$.
- La fonction racine carrée est concave sur $[0 \,;\, +\infty[$.
- La fonction cube est concave sur $]-\infty \,;\, 0]$ et convexe sur $[0 \,;\, +\infty[$.
:::

### 4. Point d’inflexion

::: def
Un **point d’inflexion** est un point où la courbe **traverse sa tangente**.
:::

::: prop
$f$ est deux fois dérivable. La courbe de $f$ a un point d’inflexion d’abscisse $a$ si $f''$ **s’annule en changeant de signe** en $a$. La fonction change alors de convexité.
:::

::: methode Étudier la convexité d’une fonction
Exemple : $f(x) = x^3 - 6x^2 + 1$ sur $\mathbb{R}$.
1. On calcule la dérivée seconde : $f''(x) = 6x - 12 = 6(x - 2)$.
2. On étudie son signe : $f''(x) \leqslant 0$ si $x \leqslant 2$, et $f''(x) \geqslant 0$ si $x \geqslant 2$.
3. On conclut : $f$ est concave sur $]-\infty \,;\, 2]$ et convexe sur $[2 \,;\, +\infty[$.
4. $f''$ s’annule en changeant de signe en $2$, et $f(2) = -15$ : le point de coordonnées $(2 \,;\, -15)$ est un point d’inflexion.
:::

::: attention
$f''(a) = 0$ ne suffit pas. Pour $f(x) = x^4$, $f''(x) = 12x^2$ s’annule en $0$ sans changer de signe : il n’y a pas de point d’inflexion.
:::

### 5. Démontrer une inégalité

::: methode Utiliser une tangente
Exemple : démontrer que, pour tout réel $x$, $\mathrm{e}^x \geqslant x + 1$.
1. L’exponentielle est convexe sur $\mathbb{R}$, car $(\mathrm{e}^x)'' = \mathrm{e}^x > 0$. Sa courbe est donc au-dessus de ses tangentes.
2. La tangente en $0$ a pour équation $y = \mathrm{e}^0(x - 0) + \mathrm{e}^0$, soit $y = x + 1$.
3. Donc, pour tout réel $x$, $\mathrm{e}^x \geqslant x + 1$.
:::

## Exercices

### Niveau 1 · Dériver, lire

#### Exercice Dérivées de composées {Échauffement}
Calculer la dérivée de chaque fonction.
1. $f(x) = (3x - 1)^4$ sur $\mathbb{R}$
2. $f(x) = \mathrm{e}^{x^2 - 5x}$ sur $\mathbb{R}$
3. $f(x) = \sqrt{x^2 + 1}$ sur $\mathbb{R}$
4. $f(x) = \dfrac{1}{x^2 + 3}$ sur $\mathbb{R}$
5. $f(x) = \mathrm{e}^{-\frac{1}{x}}$ sur $]0 \,;\, +\infty[$
6. $f(x) = (x^2 + x)^3$ sur $\mathbb{R}$

::: corrige
1. $f'(x) = 4 \times 3 \times (3x - 1)^3 = 12(3x - 1)^3$
2. $f'(x) = (2x - 5)\mathrm{e}^{x^2 - 5x}$
3. $f'(x) = \dfrac{2x}{2\sqrt{x^2 + 1}} = \dfrac{x}{\sqrt{x^2 + 1}}$
4. $f'(x) = -\dfrac{2x}{(x^2 + 3)^2}$
5. $f'(x) = \dfrac{1}{x^2}\mathrm{e}^{-\frac{1}{x}}$
6. $f'(x) = 3(2x + 1)(x^2 + x)^2$
:::

#### Exercice Composer deux fonctions {Échauffement}
1. $u(x) = x + 3$ et $v(x) = x^2$. Calculer $(v \circ u)(x)$ et $(u \circ v)(x)$. Ces deux fonctions sont-elles égales ?
2. Écrire chaque fonction sous la forme $v \circ u$, en précisant $u$ et $v$.
   a. $f(x) = \mathrm{e}^{2x + 1}$
   b. $g(x) = (1 - x)^5$
   c. $h(x) = \sqrt{x^2 + 4}$

::: corrige
1. $(v \circ u)(x) = (x + 3)^2$ et $(u \circ v)(x) = x^2 + 3$. Elles ne sont pas égales : pour $x = 1$, on trouve $16$ et $4$.
2. Par exemple :
   a. $u(x) = 2x + 1$ et $v(x) = \mathrm{e}^x$
   b. $u(x) = 1 - x$ et $v(x) = x^5$
   c. $u(x) = x^2 + 4$ et $v(x) = \sqrt{x}$
:::

#### Exercice Dérivées secondes {Échauffement}
Calculer $f'(x)$, puis $f''(x)$.
1. $f(x) = x^3 - 4x^2 + 2x - 7$ sur $\mathbb{R}$
2. $f(x) = x\mathrm{e}^x$ sur $\mathbb{R}$
3. $f(x) = \mathrm{e}^{-2x}$ sur $\mathbb{R}$
4. $f(x) = \dfrac{1}{x}$ sur $]0 \,;\, +\infty[$

::: corrige
1. $f'(x) = 3x^2 - 8x + 2$ et $f''(x) = 6x - 8$
2. $f'(x) = \mathrm{e}^x + x\mathrm{e}^x = (x + 1)\mathrm{e}^x$ et $f''(x) = \mathrm{e}^x + (x + 1)\mathrm{e}^x = (x + 2)\mathrm{e}^x$
3. $f'(x) = -2\mathrm{e}^{-2x}$ et $f''(x) = 4\mathrm{e}^{-2x}$
4. $f'(x) = -\dfrac{1}{x^2}$ et $f''(x) = \dfrac{2}{x^3}$
:::

#### Exercice Lecture sur la courbe de f
Voici la courbe d’une fonction $f$ deux fois dérivable sur $[-2 \,;\, 4]$. La droite tracée est la tangente à la courbe au point $A(1 \,;\, 1)$. Elle passe par $B(3 \,;\, -2)$. La courbe a un seul point d’inflexion : $A$.

<figure class="fig"><svg viewBox="0 0 212 246" width="212" height="246" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="44.0" y1="12.0" x2="44.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="74.0" y1="12.0" x2="74.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="104.0" y1="12.0" x2="104.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="12.0" x2="134.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="164.0" y1="12.0" x2="164.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="194.0" y1="12.0" x2="194.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="222.0" x2="194.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="192.0" x2="194.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="162.0" x2="194.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="194.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="102.0" x2="194.0" y2="102.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="72.0" x2="194.0" y2="72.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="42.0" x2="194.0" y2="42.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="194.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="203.0" y2="132.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="74.0" y1="222.0" x2="74.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M198.0 128.0L204.0 132.0L198.0 136.0M70.0 8.0L74.0 2.0L78.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,169.5 14.7,165.6 15.5,161.8 16.2,158.1 17.0,154.4 17.8,150.9 18.5,147.4 19.2,144.0 20.0,140.6 20.8,137.4 21.5,134.2 22.2,131.1 23.0,128.1 23.8,125.2 24.5,122.3 25.2,119.5 26.0,116.8 26.8,114.2 27.5,111.6 28.3,109.1 29.0,106.7 29.7,104.3 30.5,102.0 31.2,99.8 32.0,97.7 32.8,95.6 33.5,93.6 34.2,91.6 35.0,89.8 35.8,87.9 36.5,86.2 37.2,84.5 38.0,82.9 38.8,81.3 39.5,79.8 40.2,78.3 41.0,77.0 41.8,75.6 42.5,74.4 43.2,73.2 44.0,72.0 44.8,70.9 45.5,69.9 46.2,68.9 47.0,67.9 47.8,67.1 48.5,66.2 49.2,65.5 50.0,64.7 50.8,64.1 51.5,63.4 52.2,62.9 53.0,62.3 53.8,61.9 54.5,61.4 55.2,61.1 56.0,60.7 56.8,60.4 57.5,60.2 58.2,60.0 59.0,59.8 59.8,59.7 60.5,59.6 61.2,59.6 62.0,59.6 62.8,59.6 63.5,59.7 64.2,59.8 65.0,60.0 65.8,60.2 66.5,60.4 67.2,60.7 68.0,61.0 68.8,61.3 69.5,61.7 70.2,62.1 71.0,62.5 71.8,62.9 72.5,63.4 73.2,64.0 74.0,64.5 74.8,65.1 75.5,65.7 76.2,66.3 77.0,67.0 77.8,67.6 78.5,68.4 79.2,69.1 80.0,69.8 80.8,70.6 81.5,71.4 82.2,72.2 83.0,73.1 83.8,73.9 84.5,74.8 85.2,75.7 86.0,76.6 86.8,77.6 87.5,78.5 88.2,79.5 89.0,80.4 89.8,81.4 90.5,82.4 91.2,83.5 92.0,84.5 92.8,85.5 93.5,86.6 94.2,87.6 95.0,88.7 95.8,89.8 96.5,90.9 97.2,92.0 98.0,93.1 98.8,94.2 99.5,95.3 100.2,96.4 101.0,97.5 101.8,98.6 102.5,99.8 103.2,100.9 104.0,102.0 104.8,103.1 105.5,104.2 106.2,105.4 107.0,106.5 107.8,107.6 108.5,108.7 109.2,109.8 110.0,110.9 110.8,112.0 111.5,113.1 112.2,114.2 113.0,115.3 113.8,116.4 114.5,117.4 115.2,118.5 116.0,119.5 116.8,120.5 117.5,121.6 118.2,122.6 119.0,123.6 119.8,124.5 120.5,125.5 121.2,126.4 122.0,127.4 122.8,128.3 123.5,129.2 124.2,130.1 125.0,130.9 125.8,131.8 126.5,132.6 127.2,133.4 128.0,134.2 128.8,134.9 129.5,135.6 130.2,136.4 131.0,137.0 131.8,137.7 132.5,138.3 133.2,138.9 134.0,139.5 134.8,140.0 135.5,140.6 136.2,141.1 137.0,141.5 137.8,141.9 138.5,142.3 139.2,142.7 140.0,143.0 140.8,143.3 141.5,143.6 142.2,143.8 143.0,144.0 143.8,144.2 144.5,144.3 145.2,144.4 146.0,144.4 146.8,144.4 147.5,144.4 148.2,144.3 149.0,144.2 149.8,144.0 150.5,143.8 151.2,143.6 152.0,143.3 152.8,142.9 153.5,142.6 154.2,142.1 155.0,141.7 155.8,141.1 156.5,140.6 157.2,139.9 158.0,139.3 158.8,138.5 159.5,137.8 160.2,136.9 161.0,136.1 161.8,135.1 162.5,134.1 163.2,133.1 164.0,132.0 164.8,130.8 165.5,129.6 166.2,128.4 167.0,127.0 167.8,125.7 168.5,124.2 169.2,122.7 170.0,121.1 170.8,119.5 171.5,117.8 172.2,116.1 173.0,114.2 173.8,112.4 174.5,110.4 175.2,108.4 176.0,106.3 176.8,104.2 177.5,102.0 178.2,99.7 179.0,97.3 179.8,94.9 180.5,92.4 181.2,89.8 182.0,87.2 182.8,84.5 183.5,81.7 184.2,78.8 185.0,75.9 185.8,72.9 186.5,69.8 187.2,66.6 188.0,63.4 188.8,60.0 189.5,56.6 190.2,53.1 191.0,49.6 191.8,45.9 192.5,42.2 193.2,38.4 194.0,34.5" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="44.0" y1="12.0" x2="182.0" y2="219.0" stroke="#FF5A4E" stroke-width="1.9"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="10.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="44.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="194.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="106.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="76.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="80.0" y="46.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="146.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="104.0" cy="102.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="116.0" y="97.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><circle cx="164.0" cy="192.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="177.0" y="188.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">B</text></svg></figure>


1. Lire $f(1)$ et calculer $f'(1)$.
2. Sur quel intervalle $f$ est-elle concave ? convexe ?
3. Donner la valeur de $f''(1)$ et le signe de $f''(3)$.

::: corrige
1. $f(1) = 1$. $f'(1)$ est la pente de la droite $(AB)$ : $f'(1) = \dfrac{-2 - 1}{3 - 1} = -\dfrac{3}{2}$.
2. $f$ est concave sur $[-2 \,;\, 1]$ et convexe sur $[1 \,;\, 4]$.
3. $A$ est un point d’inflexion, donc $f''(1) = 0$. $f$ est convexe sur $[1 \,;\, 4]$, donc $f''(3) \geqslant 0$.
:::

### Niveau 2 · Étudier la convexité

#### Exercice Des polynômes, une fonction rationnelle
Étudier la convexité de chaque fonction et donner les coordonnées des points d’inflexion éventuels.
1. $f(x) = x^3 - 6x^2 + 5x + 1$ sur $\mathbb{R}$
2. $f(x) = x^4 - 6x^2 + 3$ sur $\mathbb{R}$
3. $f(x) = x^2 + \dfrac{1}{x}$ sur $]0 \,;\, +\infty[$
4. $f(x) = x^4 + x$ sur $\mathbb{R}$

::: corrige
1. $f'(x) = 3x^2 - 12x + 5$ et $f''(x) = 6x - 12$. $f$ est concave sur $]-\infty \,;\, 2]$ et convexe sur $[2 \,;\, +\infty[$. $f(2) = 8 - 24 + 10 + 1 = -5$ : le point d’inflexion est $(2 \,;\, -5)$.
2. $f'(x) = 4x^3 - 12x$ et $f''(x) = 12x^2 - 12 = 12(x - 1)(x + 1)$. $f$ est convexe sur $]-\infty \,;\, -1]$ et sur $[1 \,;\, +\infty[$, et concave sur $[-1 \,;\, 1]$. Les points d’inflexion sont $(-1 \,;\, -2)$ et $(1 \,;\, -2)$.
3. $f'(x) = 2x - \dfrac{1}{x^2}$ et $f''(x) = 2 + \dfrac{2}{x^3} > 0$. $f$ est convexe et sa courbe n’a pas de point d’inflexion.
4. $f'(x) = 4x^3 + 1$ et $f''(x) = 12x^2 \geqslant 0$. $f$ est convexe sur $\mathbb{R}$. $f''$ s’annule en $0$ sans changer de signe : il n’y a pas de point d’inflexion.
:::

#### Exercice Avec l’exponentielle
Étudier la convexité de chaque fonction sur $\mathbb{R}$ et donner les coordonnées des points d’inflexion éventuels.
1. $f(x) = x\mathrm{e}^{-x}$
2. $g(x) = (x^2 - 4x + 6)\mathrm{e}^x$
3. $h(x) = \mathrm{e}^{2x} - 4\mathrm{e}^x$

::: corrige
1. $f'(x) = (1 - x)\mathrm{e}^{-x}$ et $f''(x) = -\mathrm{e}^{-x} - (1 - x)\mathrm{e}^{-x} = (x - 2)\mathrm{e}^{-x}$. $f$ est concave sur $]-\infty \,;\, 2]$ et convexe sur $[2 \,;\, +\infty[$. Le point d’inflexion est $(2 \,;\, 2\mathrm{e}^{-2})$.
2. $g'(x) = (2x - 4 + x^2 - 4x + 6)\mathrm{e}^x = (x^2 - 2x + 2)\mathrm{e}^x$ et $g''(x) = (2x - 2 + x^2 - 2x + 2)\mathrm{e}^x = x^2\mathrm{e}^x \geqslant 0$. $g$ est convexe sur $\mathbb{R}$. $g''$ ne change pas de signe : il n’y a pas de point d’inflexion.
3. $h'(x) = 2\mathrm{e}^{2x} - 4\mathrm{e}^x$ et $h''(x) = 4\mathrm{e}^{2x} - 4\mathrm{e}^x = 4\mathrm{e}^x(\mathrm{e}^x - 1)$, qui a le signe de $x$. $h$ est concave sur $]-\infty \,;\, 0]$ et convexe sur $[0 \,;\, +\infty[$. $h(0) = 1 - 4 = -3$ : le point d’inflexion est $(0 \,;\, -3)$.
:::

#### Exercice Lecture sur la courbe de la dérivée
$f$ est une fonction deux fois dérivable sur $[-2 \,;\, 4]$. Voici la courbe de sa **dérivée** $f'$.

<figure class="fig"><svg viewBox="0 0 212 216" width="212" height="216" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="44.0" y1="12.0" x2="44.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="74.0" y1="12.0" x2="74.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="104.0" y1="12.0" x2="104.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="12.0" x2="134.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="164.0" y1="12.0" x2="164.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="194.0" y1="12.0" x2="194.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="192.0" x2="194.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="162.0" x2="194.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="194.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="102.0" x2="194.0" y2="102.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="72.0" x2="194.0" y2="72.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="42.0" x2="194.0" y2="42.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="194.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="102.0" x2="203.0" y2="102.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="74.0" y1="192.0" x2="74.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M198.0 98.0L204.0 102.0L198.0 106.0M70.0 8.0L74.0 2.0L78.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,27.0 14.7,29.2 15.5,31.5 16.2,33.7 17.0,35.8 17.8,38.0 18.5,40.2 19.2,42.3 20.0,44.4 20.8,46.5 21.5,48.6 22.2,50.6 23.0,52.6 23.8,54.7 24.5,56.7 25.2,58.6 26.0,60.6 26.8,62.5 27.5,64.5 28.3,66.4 29.0,68.2 29.7,70.1 30.5,72.0 31.2,73.8 32.0,75.6 32.8,77.4 33.5,79.2 34.2,80.9 35.0,82.7 35.8,84.4 36.5,86.1 37.2,87.7 38.0,89.4 38.8,91.0 39.5,92.7 40.2,94.3 41.0,95.8 41.8,97.4 42.5,99.0 43.2,100.5 44.0,102.0 44.8,103.5 45.5,105.0 46.2,106.4 47.0,107.9 47.8,109.3 48.5,110.7 49.2,112.0 50.0,113.4 50.8,114.7 51.5,116.1 52.2,117.4 53.0,118.7 53.8,119.9 54.5,121.2 55.2,122.4 56.0,123.6 56.8,124.8 57.5,126.0 58.2,127.1 59.0,128.2 59.8,129.4 60.5,130.5 61.2,131.5 62.0,132.6 62.8,133.6 63.5,134.7 64.2,135.7 65.0,136.6 65.8,137.6 66.5,138.6 67.2,139.5 68.0,140.4 68.8,141.3 69.5,142.2 70.2,143.0 71.0,143.8 71.8,144.7 72.5,145.5 73.2,146.2 74.0,147.0 74.8,147.7 75.5,148.5 76.2,149.2 77.0,149.9 77.8,150.5 78.5,151.2 79.2,151.8 80.0,152.4 80.8,153.0 81.5,153.6 82.2,154.1 83.0,154.7 83.8,155.2 84.5,155.7 85.2,156.1 86.0,156.6 86.8,157.0 87.5,157.5 88.2,157.9 89.0,158.2 89.8,158.6 90.5,159.0 91.2,159.3 92.0,159.6 92.8,159.9 93.5,160.2 94.2,160.4 95.0,160.7 95.8,160.9 96.5,161.1 97.2,161.2 98.0,161.4 98.8,161.5 99.5,161.7 100.2,161.8 101.0,161.8 101.8,161.9 102.5,162.0 103.2,162.0 104.0,162.0 104.8,162.0 105.5,162.0 106.2,161.9 107.0,161.8 107.8,161.8 108.5,161.7 109.2,161.5 110.0,161.4 110.8,161.2 111.5,161.1 112.2,160.9 113.0,160.7 113.8,160.4 114.5,160.2 115.2,159.9 116.0,159.6 116.8,159.3 117.5,159.0 118.2,158.6 119.0,158.2 119.8,157.9 120.5,157.5 121.2,157.0 122.0,156.6 122.8,156.1 123.5,155.7 124.2,155.2 125.0,154.7 125.8,154.1 126.5,153.6 127.2,153.0 128.0,152.4 128.8,151.8 129.5,151.2 130.2,150.5 131.0,149.9 131.8,149.2 132.5,148.5 133.2,147.7 134.0,147.0 134.8,146.2 135.5,145.5 136.2,144.7 137.0,143.9 137.8,143.0 138.5,142.2 139.2,141.3 140.0,140.4 140.8,139.5 141.5,138.6 142.2,137.6 143.0,136.7 143.8,135.7 144.5,134.7 145.2,133.6 146.0,132.6 146.8,131.5 147.5,130.5 148.2,129.4 149.0,128.2 149.8,127.1 150.5,126.0 151.2,124.8 152.0,123.6 152.8,122.4 153.5,121.2 154.2,119.9 155.0,118.6 155.8,117.4 156.5,116.1 157.2,114.7 158.0,113.4 158.8,112.0 159.5,110.7 160.2,109.3 161.0,107.8 161.8,106.4 162.5,105.0 163.2,103.5 164.0,102.0 164.8,100.5 165.5,99.0 166.2,97.4 167.0,95.9 167.8,94.3 168.5,92.7 169.2,91.0 170.0,89.4 170.8,87.7 171.5,86.1 172.2,84.4 173.0,82.7 173.8,80.9 174.5,79.2 175.2,77.4 176.0,75.6 176.8,73.8 177.5,72.0 178.2,70.1 179.0,68.2 179.8,66.4 180.5,64.5 181.2,62.5 182.0,60.6 182.8,58.6 183.5,56.7 184.2,54.7 185.0,52.6 185.8,50.6 186.5,48.6 187.2,46.5 188.0,44.4 188.8,42.3 189.5,40.2 190.2,38.0 191.0,35.8 191.8,33.7 192.5,31.5 193.2,29.2 194.0,27.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="116.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="37.0" y="116.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="116.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="116.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="116.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="194.0" y="116.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="80.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="76.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="46.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="116.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="113.0" y="61.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">y = f ′(x)</text></svg></figure>


1. Dresser le tableau de variations de $f$, sans les images.
2. Étudier la convexité de $f$.
3. La courbe de $f$ a-t-elle un point d’inflexion ? Si oui, donner son abscisse.

::: corrige
1. $f'(x) \geqslant 0$ sur $[-2 \,;\, -1]$ et sur $[3 \,;\, 4]$, et $f'(x) \leqslant 0$ sur $[-1 \,;\, 3]$.

<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−2</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">3</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">4</text><line x1="98.9" y1="101.5" x2="166.5" y2="61.6" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="169.1,60.1 162.2,60.9 165.1,65.8" fill="#2F5BFF"/><line x1="182.4" y1="60.8" x2="251.1" y2="111.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="253.6,113.2 250.1,107.2 246.7,111.8" fill="#2F5BFF"/><line x1="267.3" y1="114.8" x2="333.9" y2="85.3" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="336.7,84.0 329.7,84.0 332.0,89.2" fill="#2F5BFF"/></svg></figure>


2. $f'$ est décroissante sur $[-2 \,;\, 1]$, donc $f$ est concave sur $[-2 \,;\, 1]$. $f'$ est croissante sur $[1 \,;\, 4]$, donc $f$ est convexe sur $[1 \,;\, 4]$.
3. Oui : $f$ change de convexité en $1$. Le point d’inflexion a pour abscisse $1$.
:::

#### Exercice Vrai ou faux ?
$f$ et $g$ sont deux fois dérivables sur $\mathbb{R}$. Justifier chaque réponse.
1. Si $f''(3) = 0$, alors la courbe de $f$ a un point d’inflexion d’abscisse $3$.
2. Si $f$ est convexe, alors $f$ est croissante.
3. Si $f$ et $g$ sont convexes, alors $f + g$ est convexe.
4. Si $f$ est convexe, alors $-f$ est concave.
5. La courbe d’une fonction concave est au-dessus de ses tangentes.

::: corrige
1. Faux : pour $f(x) = (x - 3)^4$, $f''(x) = 12(x - 3)^2$ s’annule en $3$ sans changer de signe.
2. Faux : la fonction carré est convexe, mais elle est décroissante sur $]-\infty \,;\, 0]$. C’est $f'$ qui est croissante.
3. Vrai : $(f + g)'' = f'' + g'' \geqslant 0$.
4. Vrai : $(-f)'' = -f'' \leqslant 0$.
5. Faux : elle est en dessous de ses tangentes.
:::

#### Exercice Position par rapport à une tangente
$f(x) = x^3 - 3x^2 + 4$ sur $\mathbb{R}$.
1. Déterminer une équation de la tangente $T$ à la courbe au point d’abscisse $1$.
2. Étudier la convexité de $f$.
3. En déduire la position de la courbe par rapport à $T$ sur $[1 \,;\, +\infty[$, puis sur $]-\infty \,;\, 1]$.
4. Retrouver ce résultat en développant $(x - 1)^3$.

::: corrige
1. $f'(x) = 3x^2 - 6x$. $f(1) = 2$ et $f'(1) = -3$. $T$ : $y = -3(x - 1) + 2 = -3x + 5$.
2. $f''(x) = 6x - 6$. $f$ est concave sur $]-\infty \,;\, 1]$ et convexe sur $[1 \,;\, +\infty[$.
3. Sur $[1 \,;\, +\infty[$, $f$ est convexe : la courbe est au-dessus de $T$. Sur $]-\infty \,;\, 1]$, $f$ est concave : la courbe est en dessous de $T$.
4. $(x - 1)^3 = x^3 - 3x^2 + 3x - 1$ et $f(x) - (-3x + 5) = x^3 - 3x^2 + 3x - 1$. Donc $f(x) - (-3x + 5) = (x - 1)^3$, qui a le signe de $x - 1$.
:::

### Niveau 3 · Inégalités et études complètes

#### Exercice Démontrer par convexité
1. À l’aide de la tangente à la courbe de l’exponentielle au point d’abscisse $1$, démontrer que, pour tout réel $x$, $\mathrm{e}^x \geqslant \mathrm{e}x$.
2. $f(x) = \sqrt{x}$ sur $]0 \,;\, +\infty[$. Montrer que $f$ est concave, puis que, pour tout $x > 0$, $\sqrt{x} \leqslant \dfrac{x + 1}{2}$.
3. $A(0 \,;\, 1)$ et $B(1 \,;\, \mathrm{e})$ sont deux points de la courbe de l’exponentielle. Démontrer que, pour tout $x$ de $[0 \,;\, 1]$, $\mathrm{e}^x \leqslant (\mathrm{e} - 1)x + 1$.

::: corrige
1. L’exponentielle est convexe : sa courbe est au-dessus de ses tangentes. En $1$, la tangente a pour équation $y = \mathrm{e}(x - 1) + \mathrm{e} = \mathrm{e}x$. Donc $\mathrm{e}^x \geqslant \mathrm{e}x$.
2. $f'(x) = \dfrac{1}{2\sqrt{x}}$, qui est décroissante sur $]0 \,;\, +\infty[$. Donc $f$ est concave et sa courbe est en dessous de ses tangentes. En $1$, la tangente a pour équation $y = \dfrac{1}{2}(x - 1) + 1 = \dfrac{x + 1}{2}$. Donc $\sqrt{x} \leqslant \dfrac{x + 1}{2}$.
3. L’exponentielle est convexe : entre $A$ et $B$, sa courbe est en dessous de la sécante $(AB)$. La pente de $(AB)$ est $\mathrm{e} - 1$ et son ordonnée à l’origine est $1$. Donc, sur $[0 \,;\, 1]$, $\mathrm{e}^x \leqslant (\mathrm{e} - 1)x + 1$.
:::

#### Exercice Une étude complète
$f(x) = (x^2 - 3)\mathrm{e}^x$ sur $\mathbb{R}$.
1. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.
2. Montrer que $f'(x) = (x - 1)(x + 3)\mathrm{e}^x$ et dresser le tableau de variations de $f$.
3. Déterminer le nombre de solutions de l’équation $f(x) = -1$.
4. Montrer que $f''(x) = (x^2 + 4x - 1)\mathrm{e}^x$ et étudier la convexité de $f$.

::: corrige
1. $f(x) = x^2\mathrm{e}^x - 3\mathrm{e}^x$ : la limite est $0$ en $-\infty$, par croissances comparées, et $+\infty$ en $+\infty$.
2. $f'(x) = 2x\mathrm{e}^x + (x^2 - 3)\mathrm{e}^x = (x^2 + 2x - 3)\mathrm{e}^x$, et $(x - 1)(x + 3) = x^2 + 2x - 3$. $f'(x)$ a le signe de $(x - 1)(x + 3)$. $f(-3) = 6\mathrm{e}^{-3}$ et $f(1) = -2\mathrm{e}$.

<figure class="fig"><svg viewBox="0 0 418 132" width="418" height="132" font-family="Inter"><rect x="4" y="4" width="410" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="414.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="192.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−3</text><text x="292.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">1</text><text x="392.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="92.0" y="98.2" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="192.0" y="76.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">6e⁻³</text><text x="292.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−2e</text><text x="392.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><line x1="104.6" y1="90.5" x2="165.4" y2="77.3" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="168.3,76.6 161.5,75.2 162.7,80.8" fill="#2F5BFF"/><line x1="215.3" y1="82.4" x2="269.6" y2="107.6" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="272.4,108.9 267.8,103.6 265.4,108.8" fill="#2F5BFF"/><line x1="310.8" y1="106.4" x2="373.8" y2="67.3" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="376.4,65.7 369.4,66.6 372.4,71.5" fill="#2F5BFF"/></svg></figure>


3. Sur $]-\infty \,;\, -3]$, $f(x) > 0$ : aucune solution. Sur $[-3 \,;\, 1]$, $f$ est continue et strictement décroissante de $6\mathrm{e}^{-3} > 0$ à $-2\mathrm{e} < -1$ : une solution. Sur $[1 \,;\, +\infty[$, $f$ est continue et strictement croissante de $-2\mathrm{e}$ à $+\infty$ : une solution. En tout, il y a deux solutions.
4. $f''(x) = (2x + 2)\mathrm{e}^x + (x^2 + 2x - 3)\mathrm{e}^x = (x^2 + 4x - 1)\mathrm{e}^x$. $\Delta = 16 + 4 = 20$ : les racines sont $-2 - \sqrt{5}$ et $-2 + \sqrt{5}$. $f$ est convexe sur $]-\infty \,;\, -2 - \sqrt{5}]$ et sur $[-2 + \sqrt{5} \,;\, +\infty[$, et concave sur $[-2 - \sqrt{5} \,;\, -2 + \sqrt{5}]$.
:::

#### Exercice Esquisser une courbe
$f$ est deux fois dérivable sur $[-3 \,;\, 5]$. On donne son tableau de variations et le signe de $f''$. De plus, $f(1) = 1$ et $f'(1) = -1{,}5$.

<figure class="fig"><svg viewBox="0 0 370 132" width="370" height="132" font-family="Inter"><rect x="4" y="4" width="362" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="366.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−3</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">3</text><text x="344.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">5</text><text x="92.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1</text><text x="176.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">3</text><text x="260.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1</text><text x="344.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">3</text><line x1="107.4" y1="106.6" x2="161.9" y2="66.4" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="164.3,64.7 157.4,66.2 160.8,70.7" fill="#2F5BFF"/><line x1="187.7" y1="64.7" x2="242.2" y2="104.8" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="244.6,106.6 241.1,100.5 237.7,105.1" fill="#2F5BFF"/><line x1="275.4" y1="106.6" x2="329.9" y2="66.4" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="332.3,64.7 325.4,66.2 328.8,70.7" fill="#2F5BFF"/></svg></figure>


<figure class="fig"><svg viewBox="0 0 366 72" width="366" height="72" font-family="Inter"><rect x="4" y="4" width="358" height="64" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="68.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="362.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="90.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−3</text><text x="216.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">1</text><text x="342.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">5</text><text x="37.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="400">f ″(x)</text><text x="153.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">−</text><line x1="216.0" y1="36.0" x2="216.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="216.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="279.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">+</text></svg></figure>


1. Quelles sont les tangentes à la courbe aux points d’abscisses $-1$ et $3$ ?
2. Déterminer une équation de la tangente au point d’abscisse $1$. Que se passe-t-il en ce point ?
3. Tracer une courbe possible pour $f$, avec ces trois tangentes.

::: corrige
1. $f'(-1) = 0$ et $f'(3) = 0$, car $f$ y atteint un extremum local à l’intérieur de l’intervalle. Les tangentes sont horizontales, d’équations $y = 3$ et $y = -1$.
2. $y = -1{,}5(x - 1) + 1 = -1{,}5x + 2{,}5$. $f''$ s’annule en changeant de signe en $1$ : c’est un point d’inflexion, où la courbe traverse sa tangente.
3. Par exemple :

<figure class="fig"><svg viewBox="0 0 256 204" width="256" height="204" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="42.0" y1="12.0" x2="42.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="70.0" y1="12.0" x2="70.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="98.0" y1="12.0" x2="98.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="126.0" y1="12.0" x2="126.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="154.0" y1="12.0" x2="154.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="12.0" x2="182.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="210.0" y1="12.0" x2="210.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="238.0" y1="12.0" x2="238.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="180.0" x2="238.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="152.0" x2="238.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="124.0" x2="238.0" y2="124.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="96.0" x2="238.0" y2="96.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="68.0" x2="238.0" y2="68.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="40.0" x2="238.0" y2="40.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="238.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="124.0" x2="247.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="98.0" y1="180.0" x2="98.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M242.0 120.0L248.0 124.0L242.0 128.0M94.0 8.0L98.0 2.0L102.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,152.0 14.9,147.8 15.9,143.8 16.8,139.8 17.7,135.9 18.7,132.2 19.6,128.5 20.5,124.8 21.5,121.3 22.4,117.9 23.3,114.5 24.3,111.3 25.2,108.1 26.1,105.0 27.1,102.0 28.0,99.1 28.9,96.2 29.9,93.4 30.8,90.8 31.7,88.2 32.7,85.6 33.6,83.2 34.5,80.8 35.5,78.5 36.4,76.3 37.3,74.1 38.3,72.1 39.2,70.1 40.1,68.1 41.1,66.3 42.0,64.5 42.9,62.8 43.9,61.1 44.8,59.6 45.7,58.1 46.7,56.6 47.6,55.2 48.5,53.9 49.5,52.7 50.4,51.5 51.3,50.4 52.3,49.3 53.2,48.3 54.1,47.4 55.1,46.5 56.0,45.7 56.9,44.9 57.9,44.2 58.8,43.6 59.7,43.0 60.7,42.5 61.6,42.0 62.5,41.6 63.5,41.2 64.4,40.9 65.3,40.6 66.3,40.4 67.2,40.2 68.1,40.1 69.1,40.0 70.0,40.0 70.9,40.0 71.9,40.1 72.8,40.2 73.7,40.4 74.7,40.6 75.6,40.8 76.5,41.1 77.5,41.4 78.4,41.8 79.3,42.2 80.3,42.7 81.2,43.1 82.1,43.7 83.1,44.2 84.0,44.8 84.9,45.4 85.9,46.1 86.8,46.8 87.7,47.5 88.7,48.3 89.6,49.1 90.5,49.9 91.5,50.8 92.4,51.6 93.3,52.6 94.3,53.5 95.2,54.5 96.1,55.4 97.1,56.5 98.0,57.5 98.9,58.6 99.9,59.6 100.8,60.8 101.7,61.9 102.7,63.0 103.6,64.2 104.5,65.4 105.5,66.6 106.4,67.8 107.3,69.0 108.3,70.3 109.2,71.6 110.1,72.8 111.1,74.1 112.0,75.4 112.9,76.8 113.9,78.1 114.8,79.4 115.7,80.8 116.7,82.1 117.6,83.5 118.5,84.9 119.5,86.2 120.4,87.6 121.3,89.0 122.3,90.4 123.2,91.8 124.1,93.2 125.1,94.6 126.0,96.0 126.9,97.4 127.9,98.8 128.8,100.2 129.7,101.6 130.7,103.0 131.6,104.4 132.5,105.8 133.5,107.1 134.4,108.5 135.3,109.9 136.3,111.2 137.2,112.6 138.1,113.9 139.1,115.2 140.0,116.6 140.9,117.9 141.9,119.2 142.8,120.4 143.7,121.7 144.7,123.0 145.6,124.2 146.5,125.4 147.5,126.6 148.4,127.8 149.3,129.0 150.3,130.1 151.2,131.2 152.1,132.4 153.1,133.4 154.0,134.5 154.9,135.5 155.9,136.6 156.8,137.5 157.7,138.5 158.7,139.4 159.6,140.4 160.5,141.2 161.5,142.1 162.4,142.9 163.3,143.7 164.3,144.5 165.2,145.2 166.1,145.9 167.1,146.6 168.0,147.2 168.9,147.8 169.9,148.3 170.8,148.9 171.7,149.3 172.7,149.8 173.6,150.2 174.5,150.6 175.5,150.9 176.4,151.2 177.3,151.4 178.3,151.6 179.2,151.8 180.1,151.9 181.1,152.0 182.0,152.0 182.9,152.0 183.9,151.9 184.8,151.8 185.7,151.6 186.7,151.4 187.6,151.1 188.5,150.8 189.5,150.4 190.4,150.0 191.3,149.5 192.3,149.0 193.2,148.4 194.1,147.8 195.1,147.1 196.0,146.3 196.9,145.5 197.9,144.6 198.8,143.7 199.7,142.7 200.7,141.6 201.6,140.5 202.5,139.3 203.5,138.1 204.4,136.8 205.3,135.4 206.3,133.9 207.2,132.4 208.1,130.9 209.1,129.2 210.0,127.5 210.9,125.7 211.9,123.9 212.8,121.9 213.7,119.9 214.7,117.9 215.6,115.7 216.5,113.5 217.5,111.2 218.4,108.8 219.3,106.4 220.3,103.8 221.2,101.2 222.1,98.6 223.1,95.8 224.0,92.9 224.9,90.0 225.9,87.0 226.8,83.9 227.7,80.7 228.7,77.5 229.6,74.1 230.5,70.7 231.5,67.2 232.4,63.5 233.3,59.8 234.3,56.1 235.2,52.2 236.1,48.2 237.1,44.2 238.0,40.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="42.0" y1="40.0" x2="98.0" y2="40.0" stroke="#FF5A4E" stroke-width="1.9"/><line x1="154.0" y1="152.0" x2="210.0" y2="152.0" stroke="#FF5A4E" stroke-width="1.9"/><line x1="98.0" y1="54.0" x2="154.0" y2="138.0" stroke="#FF5A4E" stroke-width="1.9"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="7.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="42.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="70.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="126.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="154.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="214.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="238.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="100.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="44.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="138.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="126.0" cy="96.0" r="3.4" fill="#0A0F1F"/></svg></figure>

:::

#### Exercice Une racine carrée
$f(x) = \sqrt{x^2 + 4}$ sur $\mathbb{R}$.
1. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.
2. Calculer $f'(x)$ et étudier les variations de $f$.
3. Montrer que $f''(x) = \dfrac{4}{(x^2 + 4)\sqrt{x^2 + 4}}$. Que peut-on en déduire ?
4. Montrer que, pour $x > 0$, $f(x) - x = \dfrac{4}{\sqrt{x^2 + 4} + x}$. En déduire la limite de $f(x) - x$ en $+\infty$.

::: corrige
1. $x^2 + 4$ tend vers $+\infty$ : les deux limites sont $+\infty$.
2. $f'(x) = \dfrac{2x}{2\sqrt{x^2 + 4}} = \dfrac{x}{\sqrt{x^2 + 4}}$, qui a le signe de $x$. $f$ est décroissante sur $]-\infty \,;\, 0]$ et croissante sur $[0 \,;\, +\infty[$. Son minimum est $f(0) = 2$.
3. On dérive un quotient :
$$f''(x) = \dfrac{\sqrt{x^2 + 4} - x \times \frac{x}{\sqrt{x^2 + 4}}}{x^2 + 4} = \dfrac{(x^2 + 4) - x^2}{(x^2 + 4)\sqrt{x^2 + 4}} = \dfrac{4}{(x^2 + 4)\sqrt{x^2 + 4}}$$
$f''(x) > 0$ : $f$ est convexe sur $\mathbb{R}$.
4. On multiplie par la quantité conjuguée : $\left(\sqrt{x^2 + 4} - x\right)\left(\sqrt{x^2 + 4} + x\right) = x^2 + 4 - x^2 = 4$, d’où le résultat. Le dénominateur tend vers $+\infty$, donc $f(x) - x$ tend vers $0$.
:::

### Niveau 4 · Problèmes

#### Exercice Étude d’une fonction {Bac}
$f(x) = (2x + 1)\mathrm{e}^{-x}$ sur $\mathbb{R}$. On note $\mathcal{C}$ sa courbe.
1. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$. Interpréter graphiquement la seconde.
2. Montrer que $f'(x) = (1 - 2x)\mathrm{e}^{-x}$ et dresser le tableau de variations de $f$.
3. Démontrer que l’équation $f(x) = 1$ a exactement deux solutions, dont l’une est $0$. Donner un encadrement au centième de l’autre solution, notée $\alpha$.
4. Étudier la convexité de $f$ et montrer que $\mathcal{C}$ a un unique point d’inflexion, noté $I$.
5. Montrer que la tangente à $\mathcal{C}$ en $I$ a pour équation $y = (7 - 2x)\mathrm{e}^{-1{,}5}$. En déduire que, pour tout $x \geqslant 1{,}5$, $2x + 1 \geqslant (7 - 2x)\mathrm{e}^{x - 1{,}5}$.

::: corrige
1. En $-\infty$, $2x + 1$ tend vers $-\infty$ et $\mathrm{e}^{-x}$ vers $+\infty$ : la limite est $-\infty$. En $+\infty$, $f(x) = \dfrac{2x}{\mathrm{e}^x} + \dfrac{1}{\mathrm{e}^x}$ tend vers $0$, par croissances comparées : l’axe des abscisses est asymptote à $\mathcal{C}$ en $+\infty$.
2. $f'(x) = 2\mathrm{e}^{-x} - (2x + 1)\mathrm{e}^{-x} = (1 - 2x)\mathrm{e}^{-x}$, qui a le signe de $1 - 2x$. $f(0{,}5) = 2\mathrm{e}^{-0{,}5} = \dfrac{2}{\sqrt{\mathrm{e}}} \approx 1{,}21$.

<figure class="fig"><svg viewBox="0 0 338 132" width="338" height="132" font-family="Inter"><rect x="4" y="4" width="330" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="334.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="202.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0,5</text><text x="312.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="92.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−∞</text><text x="202.0" y="54.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">2</text><line x1="193.1" y1="57.0" x2="210.9" y2="57.0" stroke="#0A0F1F" stroke-width="1.1"/><text x="202.0" y="69.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">√e</text><text x="312.0" y="104.4" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><line x1="107.8" y1="109.1" x2="183.6" y2="66.4" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="186.2,64.9 179.3,65.5 182.1,70.5" fill="#2F5BFF"/><line x1="218.1" y1="62.3" x2="296.9" y2="93.4" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="299.6,94.5 294.8,89.5 292.7,94.8" fill="#2F5BFF"/></svg></figure>


3. Sur $]-\infty \,;\, 0{,}5]$, $f$ est continue et strictement croissante de $-\infty$ à $f(0{,}5) > 1$ : il y a une unique solution. Comme $f(0) = 1$, c’est $0$. Sur $[0{,}5 \,;\, +\infty[$, $f$ est continue et strictement décroissante de $f(0{,}5) > 1$ à $0$ : il y a une unique solution $\alpha$. $f(1{,}25) \approx 1{,}003$ et $f(1{,}26) \approx 0{,}998$ : $1{,}25 < \alpha < 1{,}26$.
4. $f''(x) = -2\mathrm{e}^{-x} - (1 - 2x)\mathrm{e}^{-x} = (2x - 3)\mathrm{e}^{-x}$, qui a le signe de $2x - 3$. $f$ est concave sur $]-\infty \,;\, 1{,}5]$ et convexe sur $[1{,}5 \,;\, +\infty[$. $f''$ s’annule en changeant de signe seulement en $1{,}5$ : l’unique point d’inflexion est $I(1{,}5 \,;\, 4\mathrm{e}^{-1{,}5})$.
5. $f'(1{,}5) = -2\mathrm{e}^{-1{,}5}$. La tangente a pour équation $y = -2\mathrm{e}^{-1{,}5}(x - 1{,}5) + 4\mathrm{e}^{-1{,}5} = (7 - 2x)\mathrm{e}^{-1{,}5}$. Sur $[1{,}5 \,;\, +\infty[$, $f$ est convexe, donc $(2x + 1)\mathrm{e}^{-x} \geqslant (7 - 2x)\mathrm{e}^{-1{,}5}$. On multiplie par $\mathrm{e}^x > 0$ : $2x + 1 \geqslant (7 - 2x)\mathrm{e}^{x - 1{,}5}$.
:::

#### Exercice Une croissance qui ralentit {Bac}
On modélise le nombre de bactéries d’une culture, en milliers, par $P(t) = \dfrac{20}{1 + 4\mathrm{e}^{-0{,}5t}}$, où $t \geqslant 0$ est le temps en heures.
1. Calculer $P(0)$ et déterminer la limite de $P$ en $+\infty$. Interpréter.
2. Montrer que $P'(t) = \dfrac{40\mathrm{e}^{-0{,}5t}}{(1 + 4\mathrm{e}^{-0{,}5t})^2}$ et en déduire les variations de $P$.
3. On admet que $P''(t) = \dfrac{20\mathrm{e}^{-0{,}5t}(4\mathrm{e}^{-0{,}5t} - 1)}{(1 + 4\mathrm{e}^{-0{,}5t})^3}$.
   a. Montrer que l’équation $4\mathrm{e}^{-0{,}5t} = 1$ a une unique solution $t_0$ dans $[0 \,;\, +\infty[$ et donner sa valeur approchée au dixième, à la calculatrice.
   b. Étudier la convexité de $P$ et calculer $P(t_0)$.
   c. Que se passe-t-il pour la vitesse de croissance de la population à l’instant $t_0$ ?

::: corrige
1. $P(0) = \dfrac{20}{5} = 4$ : au départ, il y a $4\,000$ bactéries. $\mathrm{e}^{-0{,}5t}$ tend vers $0$, donc $P(t)$ tend vers $20$ : à long terme, il y a presque $20\,000$ bactéries.
2. Si $u(t) = 1 + 4\mathrm{e}^{-0{,}5t}$, alors $u'(t) = -2\mathrm{e}^{-0{,}5t}$ et $P'(t) = -20 \times \dfrac{u'(t)}{u(t)^2} = \dfrac{40\mathrm{e}^{-0{,}5t}}{(1 + 4\mathrm{e}^{-0{,}5t})^2} > 0$. $P$ est strictement croissante.
3. a. $t \mapsto 4\mathrm{e}^{-0{,}5t}$ est continue et strictement décroissante sur $[0 \,;\, +\infty[$, de $4$ à $0$. $1$ est compris entre $0$ et $4$ : il y a une unique solution. $t_0 \approx 2{,}8$.
   b. $P''(t)$ a le signe de $4\mathrm{e}^{-0{,}5t} - 1$ : positif avant $t_0$, négatif après. $P$ est convexe sur $[0 \,;\, t_0]$ et concave sur $[t_0 \,;\, +\infty[$. $P(t_0) = \dfrac{20}{1 + 1} = 10$.
   c. La vitesse $P'$ est croissante avant $t_0$, puis décroissante : elle est maximale à l’instant $t_0$. La croissance accélère, puis ralentit.
:::

#### Exercice Partager des richesses {Approfondissement}
Une **courbe de Lorenz** représente la répartition des richesses. Pour $x$ dans $[0 \,;\, 1]$, $L(x)$ est la part des richesses que possèdent, ensemble, les $100x$ % les moins riches de la population. Dans un pays, $L(x) = 0{,}7x^2 + 0{,}3x$.

<figure class="fig"><svg viewBox="0 0 226 206" width="226" height="206" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="72.0" y1="12.0" x2="72.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="106.0" y1="12.0" x2="106.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="140.0" y1="12.0" x2="140.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="174.0" y1="12.0" x2="174.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="208.0" y1="12.0" x2="208.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="182.0" x2="208.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="148.0" x2="208.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="114.0" x2="208.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="80.0" x2="208.0" y2="80.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="46.0" x2="208.0" y2="46.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="208.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="182.0" x2="217.0" y2="182.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="182.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M212.0 178.0L218.0 182.0L212.0 186.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,182.0 38.7,181.8 39.4,181.6 40.1,181.3 40.8,181.1 41.5,180.9 42.2,180.7 43.0,180.4 43.7,180.2 44.4,179.9 45.1,179.7 45.8,179.4 46.5,179.2 47.2,178.9 47.9,178.6 48.6,178.3 49.3,178.1 50.0,177.8 50.8,177.5 51.5,177.2 52.2,176.9 52.9,176.6 53.6,176.3 54.3,176.0 55.0,175.7 55.7,175.4 56.4,175.1 57.1,174.8 57.8,174.4 58.5,174.1 59.2,173.8 60.0,173.4 60.7,173.1 61.4,172.7 62.1,172.4 62.8,172.0 63.5,171.7 64.2,171.3 64.9,170.9 65.6,170.6 66.3,170.2 67.0,169.8 67.8,169.4 68.5,169.0 69.2,168.7 69.9,168.3 70.6,167.9 71.3,167.4 72.0,167.0 72.7,166.6 73.4,166.2 74.1,165.8 74.8,165.4 75.5,164.9 76.2,164.5 77.0,164.1 77.7,163.6 78.4,163.2 79.1,162.7 79.8,162.3 80.5,161.8 81.2,161.4 81.9,160.9 82.6,160.4 83.3,159.9 84.0,159.5 84.8,159.0 85.5,158.5 86.2,158.0 86.9,157.5 87.6,157.0 88.3,156.5 89.0,156.0 89.7,155.5 90.4,155.0 91.1,154.4 91.8,153.9 92.5,153.4 93.2,152.9 94.0,152.3 94.7,151.8 95.4,151.2 96.1,150.7 96.8,150.1 97.5,149.6 98.2,149.0 98.9,148.4 99.6,147.9 100.3,147.3 101.0,146.7 101.8,146.1 102.5,145.6 103.2,145.0 103.9,144.4 104.6,143.8 105.3,143.2 106.0,142.6 106.7,141.9 107.4,141.3 108.1,140.7 108.8,140.1 109.5,139.5 110.2,138.8 111.0,138.2 111.7,137.6 112.4,136.9 113.1,136.3 113.8,135.6 114.5,135.0 115.2,134.3 115.9,133.6 116.6,133.0 117.3,132.3 118.0,131.6 118.7,130.9 119.5,130.2 120.2,129.6 120.9,128.9 121.6,128.2 122.3,127.5 123.0,126.8 123.7,126.0 124.4,125.3 125.1,124.6 125.8,123.9 126.5,123.2 127.2,122.4 128.0,121.7 128.7,121.0 129.4,120.2 130.1,119.5 130.8,118.7 131.5,118.0 132.2,117.2 132.9,116.4 133.6,115.7 134.3,114.9 135.0,114.1 135.8,113.3 136.5,112.5 137.2,111.8 137.9,111.0 138.6,110.2 139.3,109.4 140.0,108.6 140.7,107.8 141.4,106.9 142.1,106.1 142.8,105.3 143.5,104.5 144.2,103.6 145.0,102.8 145.7,102.0 146.4,101.1 147.1,100.3 147.8,99.4 148.5,98.6 149.2,97.7 149.9,96.9 150.6,96.0 151.3,95.1 152.0,94.2 152.8,93.4 153.5,92.5 154.2,91.6 154.9,90.7 155.6,89.8 156.3,88.9 157.0,88.0 157.7,87.1 158.4,86.2 159.1,85.3 159.8,84.3 160.5,83.4 161.2,82.5 162.0,81.5 162.7,80.6 163.4,79.7 164.1,78.7 164.8,77.8 165.5,76.8 166.2,75.9 166.9,74.9 167.6,73.9 168.3,73.0 169.0,72.0 169.8,71.0 170.5,70.0 171.2,69.0 171.9,68.0 172.6,67.0 173.3,66.0 174.0,65.0 174.7,64.0 175.4,63.0 176.1,62.0 176.8,61.0 177.5,60.0 178.2,58.9 179.0,57.9 179.7,56.9 180.4,55.8 181.1,54.8 181.8,53.7 182.5,52.7 183.2,51.6 183.9,50.6 184.6,49.5 185.3,48.4 186.0,47.3 186.8,46.3 187.5,45.2 188.2,44.1 188.9,43.0 189.6,41.9 190.3,40.8 191.0,39.7 191.7,38.6 192.4,37.5 193.1,36.4 193.8,35.3 194.5,34.1 195.2,33.0 196.0,31.9 196.7,30.7 197.4,29.6 198.1,28.5 198.8,27.3 199.5,26.2 200.2,25.0 200.9,23.8 201.6,22.7 202.3,21.5 203.0,20.3 203.8,19.2 204.5,18.0 205.2,16.8 205.9,15.6 206.6,14.4 207.3,13.2 208.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="38.0" y1="182.0" x2="208.0" y2="12.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="72.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0,2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="106.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0,4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0,6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="174.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0,8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="208.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="152.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="84.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="50.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="160.4" y="114.6" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">L</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="99.2" y="80.6" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">y = x</text></svg></figure>


1. Calculer $L(0)$ et $L(1)$. Interpréter.
2. Montrer que $L$ est croissante et convexe sur $[0 \,;\, 1]$.
3. Montrer que $L(x) \leqslant x$ pour tout $x$ de $[0 \,;\, 1]$. Que représente la droite d’équation $y = x$ ?
4. Quelle part des richesses possède la moitié la moins riche ? les $10$ % les plus riches ?

::: corrige
1. $L(0) = 0$ et $L(1) = 1$ : $0$ % de la population possède $0$ % des richesses, et $100$ % en possède $100$ %.
2. $L'(x) = 1{,}4x + 0{,}3 > 0$ sur $[0 \,;\, 1]$ : $L$ est croissante. $L''(x) = 1{,}4 > 0$ : $L$ est convexe.
3. $L$ est convexe et sa courbe passe par $(0 \,;\, 0)$ et $(1 \,;\, 1)$ : entre ces points, elle est en dessous de la sécante, d’équation $y = x$. Cette droite représente un partage parfaitement égal.
4. $L(0{,}5) = 0{,}7 \times 0{,}25 + 0{,}3 \times 0{,}5 = 0{,}325$ : la moitié la moins riche possède $32{,}5$ % des richesses. $1 - L(0{,}9) = 1 - 0{,}837 = 0{,}163$ : les $10$ % les plus riches en possèdent $16{,}3$ %.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Calculer la dérivée de chaque fonction.
   a. $f(x) = (x^2 + 1)^3$ sur $\mathbb{R}$
   b. $g(x) = \mathrm{e}^{\sqrt{x}}$ sur $]0 \,;\, +\infty[$
2. $h(x) = x^3 + 3x^2 - x + 2$ sur $\mathbb{R}$. Étudier la convexité de $h$, donner les coordonnées du point d’inflexion et une équation de la tangente en ce point.
3. $f$ est deux fois dérivable sur un intervalle $I$ et $f'' \geqslant 0$ sur $I$. Démontrer que la courbe de $f$ est au-dessus de ses tangentes.
4. $k(x) = \mathrm{e}^x + x^2$ sur $\mathbb{R}$. Montrer que $k$ est convexe et en déduire que, pour tout réel $x$, $\mathrm{e}^x + x^2 \geqslant x + 1$.

::: corrige
1. a. $f'(x) = 3 \times 2x \times (x^2 + 1)^2 = 6x(x^2 + 1)^2$
   b. $g'(x) = \dfrac{1}{2\sqrt{x}}\mathrm{e}^{\sqrt{x}}$
2. $h'(x) = 3x^2 + 6x - 1$ et $h''(x) = 6x + 6$. $h$ est concave sur $]-\infty \,;\, -1]$ et convexe sur $[-1 \,;\, +\infty[$. $h(-1) = -1 + 3 + 1 + 2 = 5$ : le point d’inflexion est $(-1 \,;\, 5)$. $h'(-1) = -4$ : la tangente a pour équation $y = -4(x + 1) + 5 = -4x + 1$.
3. Voir la démonstration du cours, partie 3.
4. $k'(x) = \mathrm{e}^x + 2x$ et $k''(x) = \mathrm{e}^x + 2 > 0$ : $k$ est convexe, donc sa courbe est au-dessus de ses tangentes. $k(0) = 1$ et $k'(0) = 1$ : la tangente en $0$ a pour équation $y = x + 1$. D’où l’inégalité.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Voici la courbe de la **dérivée seconde** $f''$ d’une fonction $f$ définie sur $[-3 \,;\, 4]$. Étudier la convexité de $f$ et donner les abscisses des points d’inflexion de sa courbe.

<figure class="fig"><svg viewBox="0 0 221 225" width="221" height="225" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="201.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="41.0" y1="12.0" x2="41.0" y2="201.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="68.0" y1="12.0" x2="68.0" y2="201.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="95.0" y1="12.0" x2="95.0" y2="201.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="122.0" y1="12.0" x2="122.0" y2="201.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="149.0" y1="12.0" x2="149.0" y2="201.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="176.0" y1="12.0" x2="176.0" y2="201.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="203.0" y1="12.0" x2="203.0" y2="201.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="201.0" x2="203.0" y2="201.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="174.0" x2="203.0" y2="174.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="147.0" x2="203.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="120.0" x2="203.0" y2="120.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="93.0" x2="203.0" y2="93.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="66.0" x2="203.0" y2="66.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="39.0" x2="203.0" y2="39.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="203.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="147.0" x2="212.0" y2="147.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="95.0" y1="201.0" x2="95.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M207.0 143.0L213.0 147.0L207.0 151.0M91.0 8.0L95.0 2.0L99.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,12.0 14.8,14.7 15.6,17.5 16.4,20.2 17.2,22.8 17.9,25.5 18.7,28.1 19.5,30.7 20.3,33.3 21.1,35.9 21.9,38.4 22.7,40.9 23.5,43.4 24.2,45.9 25.0,48.3 25.8,50.8 26.6,53.2 27.4,55.5 28.2,57.9 29.0,60.2 29.8,62.5 30.5,64.8 31.3,67.1 32.1,69.3 32.9,71.5 33.7,73.7 34.5,75.9 35.3,78.0 36.0,80.2 36.8,82.3 37.6,84.4 38.4,86.4 39.2,88.4 40.0,90.4 40.8,92.4 41.6,94.4 42.4,96.3 43.1,98.3 43.9,100.2 44.7,102.0 45.5,103.9 46.3,105.7 47.1,107.5 47.9,109.3 48.7,111.0 49.4,112.8 50.2,114.5 51.0,116.2 51.8,117.8 52.6,119.5 53.4,121.1 54.2,122.7 54.9,124.3 55.7,125.8 56.5,127.3 57.3,128.9 58.1,130.3 58.9,131.8 59.7,133.2 60.5,134.6 61.2,136.0 62.0,137.4 62.8,138.7 63.6,140.1 64.4,141.4 65.2,142.6 66.0,143.9 66.8,145.1 67.6,146.3 68.3,147.5 69.1,148.7 69.9,149.8 70.7,150.9 71.5,152.0 72.3,153.1 73.1,154.1 73.8,155.1 74.6,156.1 75.4,157.1 76.2,158.1 77.0,159.0 77.8,159.9 78.6,160.8 79.4,161.7 80.2,162.5 80.9,163.3 81.7,164.1 82.5,164.9 83.3,165.6 84.1,166.3 84.9,167.0 85.7,167.7 86.4,168.4 87.2,169.0 88.0,169.6 88.8,170.2 89.6,170.8 90.4,171.3 91.2,171.8 92.0,172.3 92.8,172.8 93.5,173.2 94.3,173.7 95.1,174.1 95.9,174.4 96.7,174.8 97.5,175.1 98.3,175.4 99.0,175.7 99.8,176.0 100.6,176.2 101.4,176.4 102.2,176.6 103.0,176.8 103.8,177.0 104.6,177.1 105.3,177.2 106.1,177.3 106.9,177.3 107.7,177.4 108.5,177.4 109.3,177.4 110.1,177.3 110.9,177.3 111.7,177.2 112.4,177.1 113.2,177.0 114.0,176.8 114.8,176.6 115.6,176.4 116.4,176.2 117.2,176.0 118.0,175.7 118.7,175.4 119.5,175.1 120.3,174.8 121.1,174.4 121.9,174.1 122.7,173.7 123.5,173.2 124.2,172.8 125.0,172.3 125.8,171.8 126.6,171.3 127.4,170.8 128.2,170.2 129.0,169.6 129.8,169.0 130.6,168.4 131.3,167.7 132.1,167.0 132.9,166.3 133.7,165.6 134.5,164.9 135.3,164.1 136.1,163.3 136.8,162.5 137.6,161.7 138.4,160.8 139.2,159.9 140.0,159.0 140.8,158.1 141.6,157.1 142.4,156.1 143.2,155.1 143.9,154.1 144.7,153.1 145.5,152.0 146.3,150.9 147.1,149.8 147.9,148.7 148.7,147.5 149.4,146.3 150.2,145.1 151.0,143.9 151.8,142.6 152.6,141.4 153.4,140.1 154.2,138.7 155.0,137.4 155.8,136.0 156.5,134.6 157.3,133.2 158.1,131.8 158.9,130.3 159.7,128.9 160.5,127.3 161.3,125.8 162.1,124.3 162.8,122.7 163.6,121.1 164.4,119.5 165.2,117.8 166.0,116.2 166.8,114.5 167.6,112.8 168.3,111.0 169.1,109.3 169.9,107.5 170.7,105.7 171.5,103.9 172.3,102.0 173.1,100.2 173.9,98.3 174.7,96.3 175.4,94.4 176.2,92.4 177.0,90.4 177.8,88.4 178.6,86.4 179.4,84.4 180.2,82.3 181.0,80.2 181.7,78.0 182.5,75.9 183.3,73.7 184.1,71.5 184.9,69.3 185.7,67.1 186.5,64.8 187.2,62.5 188.0,60.2 188.8,57.9 189.6,55.5 190.4,53.2 191.2,50.8 192.0,48.3 192.8,45.9 193.6,43.4 194.3,40.9 195.1,38.4 195.9,35.9 196.7,33.3 197.5,30.7 198.3,28.1 199.1,25.5 199.9,22.8 200.6,20.2 201.4,17.5 202.2,14.7 203.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="41.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="61.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="153.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="176.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="203.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="205.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="182.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="124.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="97.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="70.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="43.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="101.0" y="161.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="138.2" y="83.5" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">y = f ″(x)</text></svg></figure>


2. Calculer la dérivée de $k(x) = \sqrt{3x^2 + 1}$ sur $\mathbb{R}$.
3. $h(x) = (x - 3)\mathrm{e}^x$ sur $\mathbb{R}$.
   a. Déterminer les limites de $h$ en $-\infty$ et en $+\infty$.
   b. Montrer que $h'(x) = (x - 2)\mathrm{e}^x$ et dresser le tableau de variations de $h$.
   c. Étudier la convexité de $h$ et déterminer une équation de la tangente au point d’inflexion.

::: corrige
1. $f''(x) \geqslant 0$ sur $[-3 \,;\, -1]$ et sur $[2 \,;\, 4]$ : $f$ y est convexe. $f''(x) \leqslant 0$ sur $[-1 \,;\, 2]$ : $f$ y est concave. $f''$ s’annule en changeant de signe en $-1$ et en $2$ : ce sont les abscisses des points d’inflexion.
2. $k'(x) = \dfrac{6x}{2\sqrt{3x^2 + 1}} = \dfrac{3x}{\sqrt{3x^2 + 1}}$
3. a. $h(x) = x\mathrm{e}^x - 3\mathrm{e}^x$ tend vers $0$ en $-\infty$, par croissances comparées, et vers $+\infty$ en $+\infty$.
   b. $h'(x) = \mathrm{e}^x + (x - 3)\mathrm{e}^x = (x - 2)\mathrm{e}^x$, qui a le signe de $x - 2$. $h$ est décroissante sur $]-\infty \,;\, 2]$ et croissante sur $[2 \,;\, +\infty[$, avec $h(2) = -\mathrm{e}^2$ (tableau ci-dessous).
   c. $h''(x) = \mathrm{e}^x + (x - 2)\mathrm{e}^x = (x - 1)\mathrm{e}^x$. $h$ est concave sur $]-\infty \,;\, 1]$ et convexe sur $[1 \,;\, +\infty[$. $h(1) = -2\mathrm{e}$ et $h'(1) = -\mathrm{e}$ : la tangente au point d’inflexion a pour équation $y = -\mathrm{e}(x - 1) - 2\mathrm{e} = -\mathrm{e}x - \mathrm{e}$.

<figure class="fig"><svg viewBox="0 0 338 132" width="338" height="132" font-family="Inter"><rect x="4" y="4" width="330" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="334.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">h</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="202.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="312.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="92.0" y="88.9" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="202.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−e²</text><text x="312.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><line x1="104.5" y1="87.8" x2="179.3" y2="111.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="182.1,111.8 176.9,107.2 175.2,112.7" fill="#2F5BFF"/><line x1="221.5" y1="107.0" x2="293.6" y2="66.4" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="296.2,64.9 289.3,65.5 292.1,70.5" fill="#2F5BFF"/></svg></figure>

:::

#### Exercice Défi : deux moyennes {Approfondissement}
1. $a$ et $b$ sont deux réels. À l’aide du milieu du segment qui joint les points d’abscisses $a$ et $b$ de la courbe de l’exponentielle, démontrer que $\mathrm{e}^{\frac{a + b}{2}} \leqslant \dfrac{\mathrm{e}^a + \mathrm{e}^b}{2}$.
2. $p$ et $q$ sont deux réels strictement positifs. Justifier qu’il existe deux réels $a$ et $b$ tels que $\mathrm{e}^a = p$ et $\mathrm{e}^b = q$. En déduire que $\sqrt{pq} \leqslant \dfrac{p + q}{2}$.
3. Retrouver cette inégalité en développant $\left(\sqrt{p} - \sqrt{q}\right)^2$.
4. On dispose de $40$ m de clôture pour entourer un terrain rectangulaire. Quelle est l’aire maximale du terrain ?

::: corrige
1. Le milieu du segment a pour coordonnées $\left(\dfrac{a + b}{2} \,;\, \dfrac{\mathrm{e}^a + \mathrm{e}^b}{2}\right)$. L’exponentielle est convexe : sa courbe est en dessous de la sécante. Au point d’abscisse $\dfrac{a + b}{2}$, on obtient l’inégalité. (Si $a = b$, il y a égalité.)
2. L’exponentielle est continue et strictement croissante sur $\mathbb{R}$, de $0$ à $+\infty$ : elle prend une fois chaque valeur strictement positive. De plus, $\left(\mathrm{e}^{\frac{a + b}{2}}\right)^2 = \mathrm{e}^{a + b} = pq$, donc $\mathrm{e}^{\frac{a + b}{2}} = \sqrt{pq}$. On remplace dans l’inégalité de la question 1.
3. $\left(\sqrt{p} - \sqrt{q}\right)^2 = p + q - 2\sqrt{pq} \geqslant 0$, donc $\sqrt{pq} \leqslant \dfrac{p + q}{2}$.
4. Si $p$ et $q$ sont les côtés, $p + q = 20$. Alors $\sqrt{pq} \leqslant 10$, donc $pq \leqslant 100$, avec égalité si $p = q = 10$. L’aire maximale est $100$ m², pour un carré de côté $10$ m.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Dériver des composées
Calculer la dérivée de la fonction, sur un intervalle où elle est dérivable.
1. $f(x) = \sqrt{3x^2 + 6}$
2. $f(x) = (x + 1)\mathrm{e}^{-3x}$
3. $f(x) = \dfrac{3}{4x^2 + 1}$
4. $f(x) = \mathrm{e}^{-3x^2 + 5x}$
5. $f(x) = \dfrac{1}{3x^2 + 6}$
6. $f(x) = (5x - 6)^4$
7. $f(x) = (x - 5)\mathrm{e}^{-4x}$
8. $f(x) = \sqrt{2x^2 + 1}$
9. $f(x) = \sqrt{4x^2 + 7}$
10. $f(x) = (4x + 6)^6$

::: corrige
1. $f'(x) = \dfrac{3x}{\sqrt{3x^2 + 6}}$
2. $f'(x) = (-3x - 2)\mathrm{e}^{-3x}$
3. $f'(x) = -\dfrac{24x}{(4x^2 + 1)^2}$
4. $f'(x) = (-6x + 5)\mathrm{e}^{-3x^2 + 5x}$
5. $f'(x) = -\dfrac{6x}{(3x^2 + 6)^2}$
6. $f'(x) = 20(5x - 6)^3$
7. $f'(x) = (-4x + 21)\mathrm{e}^{-4x}$
8. $f'(x) = \dfrac{2x}{\sqrt{2x^2 + 1}}$
9. $f'(x) = \dfrac{4x}{\sqrt{4x^2 + 7}}$
10. $f'(x) = 24(4x + 6)^5$
:::

#### Exercice Convexité et point d’inflexion
Étudier la convexité de la fonction sur $\mathbb{R}$ et donner les coordonnées de son point d’inflexion.
1. $f(x) = 2x^3 + 6x^2 - 4x + 5$
2. $f(x) = -x^3 + 9x^2 + 5x - 5$
3. $f(x) = x^3 - 3x^2 - 5x - 2$
4. $f(x) = -x^3 + 6x^2 + 6x - 4$
5. $f(x) = 2x^3 + 12x^2 + 5x + 8$
6. $f(x) = -x^3 + 3x^2 - 5x + 5$

::: corrige
1. $f''(x) = 12x + 12$ ; concave sur $]-\infty \,;\, -1]$, convexe sur $[-1 \,;\, +\infty[$ ; $(-1 \,;\, 13)$
2. $f''(x) = -6x + 18$ ; concave sur $[3 \,;\, +\infty[$, convexe sur $]-\infty \,;\, 3]$ ; $(3 \,;\, 64)$
3. $f''(x) = 6x - 6$ ; concave sur $]-\infty \,;\, 1]$, convexe sur $[1 \,;\, +\infty[$ ; $(1 \,;\, -9)$
4. $f''(x) = -6x + 12$ ; concave sur $[2 \,;\, +\infty[$, convexe sur $]-\infty \,;\, 2]$ ; $(2 \,;\, 24)$
5. $f''(x) = 12x + 24$ ; concave sur $]-\infty \,;\, -2]$, convexe sur $[-2 \,;\, +\infty[$ ; $(-2 \,;\, 30)$
6. $f''(x) = -6x + 6$ ; concave sur $[1 \,;\, +\infty[$, convexe sur $]-\infty \,;\, 1]$ ; $(1 \,;\, 2)$
:::
