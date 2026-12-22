---
titre: Fonction exponentielle
niveau: 1re spécialité
matiere: maths
numero: 9
objectifs: Utiliser les propriétés algébriques | Résoudre des équations et des inéquations | Étudier une fonction avec exponentielle | Modéliser une croissance ou une décroissance
---

## Le cours

### 1. Définition

::: thm
Il existe une unique fonction $f$ dérivable sur $\mathbb{R}$ telle que $f' = f$ et $f(0) = 1$. On l’appelle la **fonction exponentielle** et on la note $\exp$.
:::

L’existence de cette fonction est admise. On a donc $\exp(0) = 1$ et, pour tout réel $x$, $\exp'(x) = \exp(x)$.

### 2. Propriétés algébriques

::: prop
Pour tous réels $x$ et $y$ :
$$\exp(x + y) = \exp(x) \times \exp(y) \qquad \exp(x) \times \exp(-x) = 1$$
En particulier, $\exp(x)$ n’est jamais nul.
:::

::: def Le nombre e
On note $\mathrm{e} = \exp(1)$. Ce nombre vaut environ $2{,}718$. Pour tout réel $x$, on écrit $\exp(x) = \mathrm{e}^x$.
:::

::: prop Avec la notation $\mathrm{e}^x$
Pour tous réels $x$ et $y$ et tout entier relatif $n$ :
$$\mathrm{e}^0 = 1 \qquad \mathrm{e}^{x+y} = \mathrm{e}^x \times \mathrm{e}^y \qquad \mathrm{e}^{-x} = \frac{1}{\mathrm{e}^x} \qquad \mathrm{e}^{x-y} = \frac{\mathrm{e}^x}{\mathrm{e}^y} \qquad (\mathrm{e}^x)^n = \mathrm{e}^{nx}$$
:::

Ce sont les mêmes règles que pour les puissances.

::: exemple
- $\mathrm{e}^3 \times \mathrm{e}^{-5} = \mathrm{e}^{3-5} = \mathrm{e}^{-2} = \dfrac{1}{\mathrm{e}^2}$
- $\dfrac{\mathrm{e}^{4x}}{\mathrm{e}^{x+1}} = \mathrm{e}^{4x - (x+1)} = \mathrm{e}^{3x-1}$
- $(\mathrm{e}^x + 1)^2 = (\mathrm{e}^x)^2 + 2\mathrm{e}^x + 1 = \mathrm{e}^{2x} + 2\mathrm{e}^x + 1$
:::

::: attention
- $\mathrm{e}^x + \mathrm{e}^y$ ne se simplifie pas : ce n’est pas $\mathrm{e}^{x+y}$.
- $(\mathrm{e}^x)^2 = \mathrm{e}^{2x}$, et non $\mathrm{e}^{x^2}$.
:::

### 3. Signe, variations et courbe

::: prop
Pour tout réel $x$, $\mathrm{e}^x > 0$. La fonction exponentielle est **strictement croissante** sur $\mathbb{R}$.
:::

::: exemple Démonstration
$\mathrm{e}^x = \mathrm{e}^{\frac{x}{2} + \frac{x}{2}} = \left(\mathrm{e}^{\frac{x}{2}}\right)^2 \geqslant 0$, et $\mathrm{e}^x$ n’est jamais nul, donc $\mathrm{e}^x > 0$. De plus, la dérivée de l’exponentielle est l’exponentielle elle-même, qui est strictement positive : la fonction est strictement croissante.
:::

<figure class="fig"><svg viewBox="0 0 312 288" width="312" height="288" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="264.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="54.0" y1="12.0" x2="54.0" y2="264.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="94.0" y1="12.0" x2="94.0" y2="264.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="12.0" x2="134.0" y2="264.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="174.0" y1="12.0" x2="174.0" y2="264.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="214.0" y1="12.0" x2="214.0" y2="264.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="254.0" y1="12.0" x2="254.0" y2="264.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="294.0" y1="12.0" x2="294.0" y2="264.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="264.0" x2="294.0" y2="264.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="236.0" x2="294.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="208.0" x2="294.0" y2="208.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="180.0" x2="294.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="152.0" x2="294.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="124.0" x2="294.0" y2="124.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="96.0" x2="294.0" y2="96.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="68.0" x2="294.0" y2="68.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="40.0" x2="294.0" y2="40.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="294.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="236.0" x2="303.0" y2="236.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="174.0" y1="264.0" x2="174.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M298.0 232.0L304.0 236.0L298.0 240.0M170.0 8.0L174.0 2.0L178.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,235.5 15.0,235.5 16.0,235.5 17.0,235.4 18.0,235.4 19.1,235.4 20.1,235.4 21.1,235.4 22.1,235.4 23.1,235.4 24.1,235.3 25.1,235.3 26.1,235.3 27.2,235.3 28.2,235.3 29.2,235.3 30.2,235.2 31.2,235.2 32.2,235.2 33.2,235.2 34.2,235.1 35.2,235.1 36.3,235.1 37.3,235.1 38.3,235.1 39.3,235.0 40.3,235.0 41.3,235.0 42.3,235.0 43.3,234.9 44.4,234.9 45.4,234.9 46.4,234.8 47.4,234.8 48.4,234.8 49.4,234.8 50.4,234.7 51.4,234.7 52.4,234.7 53.5,234.6 54.5,234.6 55.5,234.6 56.5,234.5 57.5,234.5 58.5,234.4 59.5,234.4 60.5,234.4 61.5,234.3 62.6,234.3 63.6,234.2 64.6,234.2 65.6,234.1 66.6,234.1 67.6,234.0 68.6,234.0 69.6,233.9 70.7,233.9 71.7,233.8 72.7,233.8 73.7,233.7 74.7,233.7 75.7,233.6 76.7,233.5 77.7,233.5 78.7,233.4 79.8,233.3 80.8,233.3 81.8,233.2 82.8,233.1 83.8,233.1 84.8,233.0 85.8,232.9 86.8,232.8 87.9,232.8 88.9,232.7 89.9,232.6 90.9,232.5 91.9,232.4 92.9,232.3 93.9,232.2 94.9,232.1 95.9,232.0 97.0,231.9 98.0,231.8 99.0,231.7 100.0,231.6 101.0,231.5 102.0,231.4 103.0,231.3 104.0,231.1 105.1,231.0 106.1,230.9 107.1,230.7 108.1,230.6 109.1,230.5 110.1,230.3 111.1,230.2 112.1,230.0 113.1,229.9 114.2,229.7 115.2,229.6 116.2,229.4 117.2,229.2 118.2,229.1 119.2,228.9 120.2,228.7 121.2,228.5 122.2,228.3 123.3,228.1 124.3,227.9 125.3,227.7 126.3,227.5 127.3,227.3 128.3,227.1 129.3,226.8 130.3,226.6 131.4,226.4 132.4,226.1 133.4,225.9 134.4,225.6 135.4,225.3 136.4,225.1 137.4,224.8 138.4,224.5 139.4,224.2 140.5,223.9 141.5,223.6 142.5,223.3 143.5,222.9 144.5,222.6 145.5,222.3 146.5,221.9 147.5,221.5 148.6,221.2 149.6,220.8 150.6,220.4 151.6,220.0 152.6,219.6 153.6,219.2 154.6,218.8 155.6,218.3 156.6,217.9 157.7,217.4 158.7,216.9 159.7,216.4 160.7,215.9 161.7,215.4 162.7,214.9 163.7,214.3 164.7,213.8 165.8,213.2 166.8,212.6 167.8,212.0 168.8,211.4 169.8,210.8 170.8,210.1 171.8,209.5 172.8,208.8 173.8,208.1 174.9,207.4 175.9,206.7 176.9,205.9 177.9,205.1 178.9,204.3 179.9,203.5 180.9,202.7 181.9,201.9 182.9,201.0 184.0,200.1 185.0,199.2 186.0,198.2 187.0,197.3 188.0,196.3 189.0,195.2 190.0,194.2 191.0,193.1 192.1,192.0 193.1,190.9 194.1,189.7 195.1,188.6 196.1,187.3 197.1,186.1 198.1,184.8 199.1,183.5 200.1,182.2 201.2,180.8 202.2,179.4 203.2,177.9 204.2,176.4 205.2,174.9 206.2,173.3 207.2,171.7 208.2,170.1 209.3,168.4 210.3,166.7 211.3,164.9 212.3,163.1 213.3,161.2 214.3,159.3 215.3,157.3 216.3,155.3 217.3,153.2 218.4,151.1 219.4,149.0 220.4,146.7 221.4,144.4 222.4,142.1 223.4,139.7 224.4,137.2 225.4,134.7 226.5,132.1 227.5,129.4 228.5,126.7 229.5,123.9 230.5,121.0 231.5,118.1 232.5,115.1 233.5,112.0 234.5,108.8 235.6,105.5 236.6,102.2 237.6,98.8 238.6,95.3 239.6,91.6 240.6,88.0 241.6,84.2 242.6,80.3 243.6,76.3 244.7,72.2 245.7,68.0 246.7,63.7 247.7,59.3 248.7,54.8 249.7,50.1 250.7,45.3 251.7,40.5 252.8,35.5 253.8,30.3 254.8,25.0 255.8,19.6 256.8,14.1" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="94.0,264.0 94.8,263.4 95.7,262.8 96.5,262.2 97.3,261.7 98.2,261.1 99.0,260.5 99.8,259.9 100.7,259.3 101.5,258.8 102.3,258.2 103.2,257.6 104.0,257.0 104.8,256.4 105.7,255.8 106.5,255.2 107.3,254.7 108.2,254.1 109.0,253.5 109.8,252.9 110.7,252.3 111.5,251.8 112.3,251.2 113.2,250.6 114.0,250.0 114.8,249.4 115.7,248.8 116.5,248.2 117.3,247.7 118.2,247.1 119.0,246.5 119.8,245.9 120.7,245.3 121.5,244.8 122.3,244.2 123.2,243.6 124.0,243.0 124.8,242.4 125.7,241.8 126.5,241.2 127.3,240.7 128.2,240.1 129.0,239.5 129.8,238.9 130.7,238.3 131.5,237.8 132.3,237.2 133.2,236.6 134.0,236.0 134.8,235.4 135.7,234.8 136.5,234.2 137.3,233.7 138.2,233.1 139.0,232.5 139.8,231.9 140.7,231.3 141.5,230.8 142.3,230.2 143.2,229.6 144.0,229.0 144.8,228.4 145.7,227.8 146.5,227.2 147.3,226.7 148.2,226.1 149.0,225.5 149.8,224.9 150.7,224.3 151.5,223.8 152.3,223.2 153.2,222.6 154.0,222.0 154.8,221.4 155.7,220.8 156.5,220.2 157.3,219.7 158.2,219.1 159.0,218.5 159.8,217.9 160.7,217.3 161.5,216.8 162.3,216.2 163.2,215.6 164.0,215.0 164.8,214.4 165.7,213.8 166.5,213.2 167.3,212.7 168.2,212.1 169.0,211.5 169.8,210.9 170.7,210.3 171.5,209.8 172.3,209.2 173.2,208.6 174.0,208.0 174.8,207.4 175.7,206.8 176.5,206.2 177.3,205.7 178.2,205.1 179.0,204.5 179.8,203.9 180.7,203.3 181.5,202.8 182.3,202.2 183.2,201.6 184.0,201.0 184.8,200.4 185.7,199.8 186.5,199.2 187.3,198.7 188.2,198.1 189.0,197.5 189.8,196.9 190.7,196.3 191.5,195.8 192.3,195.2 193.2,194.6 194.0,194.0 194.8,193.4 195.7,192.8 196.5,192.2 197.3,191.7 198.2,191.1 199.0,190.5 199.8,189.9 200.7,189.3 201.5,188.8 202.3,188.2 203.2,187.6 204.0,187.0 204.8,186.4 205.7,185.8 206.5,185.2 207.3,184.7 208.2,184.1 209.0,183.5 209.8,182.9 210.7,182.3 211.5,181.8 212.3,181.2 213.2,180.6 214.0,180.0 214.8,179.4 215.7,178.8 216.5,178.2 217.3,177.7 218.2,177.1 219.0,176.5 219.8,175.9 220.7,175.3 221.5,174.8 222.3,174.2 223.2,173.6 224.0,173.0 224.8,172.4 225.7,171.8 226.5,171.2 227.3,170.7 228.2,170.1 229.0,169.5 229.8,168.9 230.7,168.3 231.5,167.8 232.3,167.2 233.2,166.6 234.0,166.0 234.8,165.4 235.7,164.8 236.5,164.2 237.3,163.7 238.2,163.1 239.0,162.5 239.8,161.9 240.7,161.3 241.5,160.8 242.3,160.2 243.2,159.6 244.0,159.0 244.8,158.4 245.7,157.8 246.5,157.2 247.3,156.7 248.2,156.1 249.0,155.5 249.8,154.9 250.7,154.3 251.5,153.8 252.3,153.2 253.2,152.6 254.0,152.0 254.8,151.4 255.7,150.8 256.5,150.2 257.3,149.7 258.2,149.1 259.0,148.5 259.8,147.9 260.7,147.3 261.5,146.8 262.3,146.2 263.2,145.6 264.0,145.0 264.8,144.4 265.7,143.8 266.5,143.2 267.3,142.7 268.2,142.1 269.0,141.5 269.8,140.9 270.7,140.3 271.5,139.8 272.3,139.2 273.2,138.6 274.0,138.0 274.8,137.4 275.7,136.8 276.5,136.2 277.3,135.7 278.2,135.1 279.0,134.5 279.8,133.9 280.7,133.3 281.5,132.8 282.3,132.2 283.2,131.6 284.0,131.0 284.8,130.4 285.7,129.8 286.5,129.2 287.3,128.7 288.2,128.1 289.0,127.5 289.8,126.9 290.7,126.3 291.5,125.8 292.3,125.2 293.2,124.6 294.0,124.0" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><line x1="214.0" y1="236.0" x2="214.0" y2="159.9" stroke="#0A0F1F" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="174.0" y1="159.9" x2="214.0" y2="159.9" stroke="#0A0F1F" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="250.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="54.0" y="250.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="94.0" y="250.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="138.0" y="250.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="214.0" y="250.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="254.0" y="250.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="294.0" y="250.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="268.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="152.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="128.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="100.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="44.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="250.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="174.0" cy="208.0" r="3.4" fill="#0A0F1F"/><circle cx="214.0" cy="159.9" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="160.0" y="163.8" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">e</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="276.0" y="178.4" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">y = x + 1</text></svg></figure>


La tangente à la courbe au point d’abscisse $0$ a pour équation $y = x + 1$.

::: prop Équations et inéquations
Pour tous réels $a$ et $b$ :
- $\mathrm{e}^a = \mathrm{e}^b$ équivaut à $a = b$ ;
- $\mathrm{e}^a < \mathrm{e}^b$ équivaut à $a < b$.
:::

::: methode Résoudre une équation ou une inéquation
On écrit les deux membres sous la forme $\mathrm{e}^{\dots}$, en utilisant $1 = \mathrm{e}^0$ et $\mathrm{e} = \mathrm{e}^1$.
- $\mathrm{e}^{2x-1} = 1$ équivaut à $\mathrm{e}^{2x-1} = \mathrm{e}^0$, donc à $2x - 1 = 0$. $S = \left\{\dfrac{1}{2}\right\}$.
- $\mathrm{e}^{3x} \geqslant \mathrm{e}^{x+4}$ équivaut à $3x \geqslant x + 4$, donc à $x \geqslant 2$. $S = [2 \,;\, +\infty[$.
- $\mathrm{e}^x = -3$ n’a pas de solution, car $\mathrm{e}^x > 0$.
:::

### 4. Dérivées avec l’exponentielle

::: prop
$a$ est un réel. La fonction $f$ définie sur $\mathbb{R}$ par $f(t) = \mathrm{e}^{at}$ est dérivable sur $\mathbb{R}$ et $f'(t) = a\mathrm{e}^{at}$.
:::

::: exemple
- $f(t) = \mathrm{e}^{5t}$ : $f'(t) = 5\mathrm{e}^{5t}$.
- $g(t) = 3\mathrm{e}^{-2t}$ : $g'(t) = 3 \times (-2)\mathrm{e}^{-2t} = -6\mathrm{e}^{-2t}$.
- $k(x) = (x + 2)\mathrm{e}^x$ : avec la formule du produit, $k'(x) = 1 \times \mathrm{e}^x + (x + 2)\mathrm{e}^x = (x + 3)\mathrm{e}^x$.
:::

::: astuce
Pour étudier le signe d’une dérivée, on **factorise par l’exponentielle** : comme elle est toujours strictement positive, il suffit d’étudier le signe de l’autre facteur.
:::

### 5. Croissance et décroissance exponentielles

::: prop
$k$ est un réel strictement positif.
- La fonction $t \mapsto \mathrm{e}^{kt}$ est strictement croissante sur $\mathbb{R}$.
- La fonction $t \mapsto \mathrm{e}^{-kt}$ est strictement décroissante sur $\mathbb{R}$.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 194 171" width="194" height="171" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="41.0" y1="12.0" x2="41.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="68.0" y1="12.0" x2="68.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="95.0" y1="12.0" x2="95.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="122.0" y1="12.0" x2="122.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="149.0" y1="12.0" x2="149.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="176.0" y1="12.0" x2="176.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="147.0" x2="176.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="120.0" x2="176.0" y2="120.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="93.0" x2="176.0" y2="93.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="66.0" x2="176.0" y2="66.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="39.0" x2="176.0" y2="39.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="176.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="147.0" x2="185.0" y2="147.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="95.0" y1="147.0" x2="95.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M180.0 143.0L186.0 147.0L180.0 151.0M91.0 8.0L95.0 2.0L99.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,143.7 14.6,143.6 15.2,143.6 15.8,143.5 16.4,143.5 17.0,143.4 17.6,143.4 18.2,143.3 18.8,143.3 19.4,143.2 20.0,143.1 20.5,143.1 21.1,143.0 21.7,143.0 22.3,142.9 22.9,142.8 23.5,142.8 24.1,142.7 24.7,142.6 25.3,142.6 25.9,142.5 26.5,142.4 27.1,142.4 27.7,142.3 28.3,142.2 28.9,142.1 29.5,142.1 30.1,142.0 30.7,141.9 31.3,141.8 31.9,141.7 32.4,141.7 33.0,141.6 33.6,141.5 34.2,141.4 34.8,141.3 35.4,141.2 36.0,141.1 36.6,141.1 37.2,141.0 37.8,140.9 38.4,140.8 39.0,140.7 39.6,140.6 40.2,140.5 40.8,140.4 41.4,140.3 42.0,140.2 42.6,140.1 43.2,140.0 43.8,139.8 44.4,139.7 44.9,139.6 45.5,139.5 46.1,139.4 46.7,139.3 47.3,139.2 47.9,139.0 48.5,138.9 49.1,138.8 49.7,138.7 50.3,138.5 50.9,138.4 51.5,138.3 52.1,138.1 52.7,138.0 53.3,137.8 53.9,137.7 54.5,137.6 55.1,137.4 55.7,137.3 56.3,137.1 56.8,137.0 57.4,136.8 58.0,136.6 58.6,136.5 59.2,136.3 59.8,136.2 60.4,136.0 61.0,135.8 61.6,135.6 62.2,135.5 62.8,135.3 63.4,135.1 64.0,134.9 64.6,134.7 65.2,134.5 65.8,134.3 66.4,134.1 67.0,133.9 67.6,133.7 68.2,133.5 68.8,133.3 69.3,133.1 69.9,132.9 70.5,132.7 71.1,132.5 71.7,132.2 72.3,132.0 72.9,131.8 73.5,131.5 74.1,131.3 74.7,131.0 75.3,130.8 75.9,130.5 76.5,130.3 77.1,130.0 77.7,129.8 78.3,129.5 78.9,129.2 79.5,129.0 80.1,128.7 80.7,128.4 81.2,128.1 81.8,127.8 82.4,127.5 83.0,127.2 83.6,126.9 84.2,126.6 84.8,126.3 85.4,125.9 86.0,125.6 86.6,125.3 87.2,124.9 87.8,124.6 88.4,124.3 89.0,123.9 89.6,123.5 90.2,123.2 90.8,122.8 91.4,122.4 92.0,122.0 92.6,121.7 93.2,121.3 93.7,120.9 94.3,120.5 94.9,120.0 95.5,119.6 96.1,119.2 96.7,118.8 97.3,118.3 97.9,117.9 98.5,117.4 99.1,117.0 99.7,116.5 100.3,116.0 100.9,115.5 101.5,115.1 102.1,114.6 102.7,114.1 103.3,113.5 103.9,113.0 104.5,112.5 105.1,112.0 105.6,111.4 106.2,110.9 106.8,110.3 107.4,109.7 108.0,109.1 108.6,108.6 109.2,108.0 109.8,107.4 110.4,106.7 111.0,106.1 111.6,105.5 112.2,104.8 112.8,104.2 113.4,103.5 114.0,102.8 114.6,102.1 115.2,101.5 115.8,100.7 116.4,100.0 117.0,99.3 117.6,98.6 118.1,97.8 118.7,97.0 119.3,96.3 119.9,95.5 120.5,94.7 121.1,93.9 121.7,93.0 122.3,92.2 122.9,91.3 123.5,90.5 124.1,89.6 124.7,88.7 125.3,87.8 125.9,86.9 126.5,85.9 127.1,85.0 127.7,84.0 128.3,83.0 128.9,82.0 129.5,81.0 130.0,80.0 130.6,79.0 131.2,77.9 131.8,76.8 132.4,75.7 133.0,74.6 133.6,73.5 134.2,72.4 134.8,71.2 135.4,70.0 136.0,68.8 136.6,67.6 137.2,66.4 137.8,65.1 138.4,63.9 139.0,62.6 139.6,61.3 140.2,59.9 140.8,58.6 141.4,57.2 142.0,55.8 142.5,54.4 143.1,52.9 143.7,51.5 144.3,50.0 144.9,48.5 145.5,46.9 146.1,45.4 146.7,43.8 147.3,42.2 147.9,40.6 148.5,38.9 149.1,37.2 149.7,35.5 150.3,33.8 150.9,32.0 151.5,30.3 152.1,28.4 152.7,26.6 153.3,24.7 153.9,22.8 154.4,20.9 155.0,18.9 155.6,16.9 156.2,14.9 156.8,12.9" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="41.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="149.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="176.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="120.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="97.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="70.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="43.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="161.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text></svg><figcaption>Courbe de t ↦ exp(kt), avec k > 0</figcaption></figure><figure class="fig"><svg viewBox="0 0 194 171" width="194" height="171" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="41.0" y1="12.0" x2="41.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="68.0" y1="12.0" x2="68.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="95.0" y1="12.0" x2="95.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="122.0" y1="12.0" x2="122.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="149.0" y1="12.0" x2="149.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="176.0" y1="12.0" x2="176.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="147.0" x2="176.0" y2="147.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="120.0" x2="176.0" y2="120.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="93.0" x2="176.0" y2="93.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="66.0" x2="176.0" y2="66.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="39.0" x2="176.0" y2="39.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="176.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="147.0" x2="185.0" y2="147.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="95.0" y1="147.0" x2="95.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M180.0 143.0L186.0 147.0L180.0 151.0M91.0 8.0L95.0 2.0L99.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="33.2,12.9 33.8,14.9 34.4,16.9 35.0,18.9 35.6,20.9 36.1,22.8 36.7,24.7 37.3,26.6 37.9,28.4 38.5,30.3 39.1,32.0 39.7,33.8 40.3,35.5 40.9,37.2 41.5,38.9 42.1,40.6 42.7,42.2 43.3,43.8 43.9,45.4 44.5,46.9 45.1,48.5 45.7,50.0 46.3,51.5 46.9,52.9 47.5,54.4 48.0,55.8 48.6,57.2 49.2,58.6 49.8,59.9 50.4,61.3 51.0,62.6 51.6,63.9 52.2,65.1 52.8,66.4 53.4,67.6 54.0,68.8 54.6,70.0 55.2,71.2 55.8,72.4 56.4,73.5 57.0,74.6 57.6,75.7 58.2,76.8 58.8,77.9 59.4,79.0 60.0,80.0 60.5,81.0 61.1,82.0 61.7,83.0 62.3,84.0 62.9,85.0 63.5,85.9 64.1,86.9 64.7,87.8 65.3,88.7 65.9,89.6 66.5,90.5 67.1,91.3 67.7,92.2 68.3,93.0 68.9,93.9 69.5,94.7 70.1,95.5 70.7,96.3 71.3,97.0 71.9,97.8 72.4,98.6 73.0,99.3 73.6,100.0 74.2,100.7 74.8,101.5 75.4,102.1 76.0,102.8 76.6,103.5 77.2,104.2 77.8,104.8 78.4,105.5 79.0,106.1 79.6,106.7 80.2,107.4 80.8,108.0 81.4,108.6 82.0,109.1 82.6,109.7 83.2,110.3 83.8,110.9 84.4,111.4 84.9,112.0 85.5,112.5 86.1,113.0 86.7,113.5 87.3,114.1 87.9,114.6 88.5,115.1 89.1,115.5 89.7,116.0 90.3,116.5 90.9,117.0 91.5,117.4 92.1,117.9 92.7,118.3 93.3,118.8 93.9,119.2 94.5,119.6 95.1,120.0 95.7,120.5 96.3,120.9 96.8,121.3 97.4,121.7 98.0,122.0 98.6,122.4 99.2,122.8 99.8,123.2 100.4,123.5 101.0,123.9 101.6,124.3 102.2,124.6 102.8,124.9 103.4,125.3 104.0,125.6 104.6,125.9 105.2,126.3 105.8,126.6 106.4,126.9 107.0,127.2 107.6,127.5 108.2,127.8 108.8,128.1 109.3,128.4 109.9,128.7 110.5,129.0 111.1,129.2 111.7,129.5 112.3,129.8 112.9,130.0 113.5,130.3 114.1,130.5 114.7,130.8 115.3,131.0 115.9,131.3 116.5,131.5 117.1,131.8 117.7,132.0 118.3,132.2 118.9,132.5 119.5,132.7 120.1,132.9 120.7,133.1 121.2,133.3 121.8,133.5 122.4,133.7 123.0,133.9 123.6,134.1 124.2,134.3 124.8,134.5 125.4,134.7 126.0,134.9 126.6,135.1 127.2,135.3 127.8,135.5 128.4,135.6 129.0,135.8 129.6,136.0 130.2,136.2 130.8,136.3 131.4,136.5 132.0,136.6 132.6,136.8 133.2,137.0 133.7,137.1 134.3,137.3 134.9,137.4 135.5,137.6 136.1,137.7 136.7,137.8 137.3,138.0 137.9,138.1 138.5,138.3 139.1,138.4 139.7,138.5 140.3,138.7 140.9,138.8 141.5,138.9 142.1,139.0 142.7,139.2 143.3,139.3 143.9,139.4 144.5,139.5 145.1,139.6 145.6,139.7 146.2,139.8 146.8,140.0 147.4,140.1 148.0,140.2 148.6,140.3 149.2,140.4 149.8,140.5 150.4,140.6 151.0,140.7 151.6,140.8 152.2,140.9 152.8,141.0 153.4,141.1 154.0,141.1 154.6,141.2 155.2,141.3 155.8,141.4 156.4,141.5 157.0,141.6 157.6,141.7 158.1,141.7 158.7,141.8 159.3,141.9 159.9,142.0 160.5,142.1 161.1,142.1 161.7,142.2 162.3,142.3 162.9,142.4 163.5,142.4 164.1,142.5 164.7,142.6 165.3,142.6 165.9,142.7 166.5,142.8 167.1,142.8 167.7,142.9 168.3,143.0 168.9,143.0 169.5,143.1 170.0,143.1 170.6,143.2 171.2,143.3 171.8,143.3 172.4,143.4 173.0,143.4 173.6,143.5 174.2,143.5 174.8,143.6 175.4,143.6 176.0,143.7" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="41.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="149.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="176.0" y="161.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="128.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="97.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="70.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="43.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="161.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text></svg><figcaption>Courbe de t ↦ exp(−kt), avec k > 0</figcaption></figure></div>


::: prop Lien avec les suites géométriques
$a$ est un réel. La suite définie par $u_n = \mathrm{e}^{na}$ est **géométrique** de raison $\mathrm{e}^a$ et de premier terme $1$.
:::

::: exemple Démonstration
$u_{n+1} = \mathrm{e}^{(n+1)a} = \mathrm{e}^{na + a} = \mathrm{e}^{na} \times \mathrm{e}^a = u_n \times \mathrm{e}^a$, et $u_0 = \mathrm{e}^0 = 1$.
:::

::: astuce
Une suite géométrique décrit une évolution étape par étape (chaque jour, chaque année). Une fonction $t \mapsto C\mathrm{e}^{kt}$ décrit le même type d’évolution de façon **continue**, à n’importe quel instant $t$.
:::

## Exercices

### Niveau 1 · Calculer avec l’exponentielle

#### Exercice {Échauffement}
Écrire sous la forme $\mathrm{e}^a$.
1. $\mathrm{e}^2 \times \mathrm{e}^5$
2. $\dfrac{\mathrm{e}^7}{\mathrm{e}^3}$
3. $(\mathrm{e}^3)^4$
4. $\dfrac{1}{\mathrm{e}^6}$
5. $\mathrm{e} \times \mathrm{e}^{-4}$
6. $\dfrac{\mathrm{e}^2 \times \mathrm{e}^{-1}}{\mathrm{e}^5}$

::: corrige
1. $\mathrm{e}^7$
2. $\mathrm{e}^4$
3. $\mathrm{e}^{12}$
4. $\mathrm{e}^{-6}$
5. $\mathrm{e}^{1-4} = \mathrm{e}^{-3}$
6. $\mathrm{e}^{2-1-5} = \mathrm{e}^{-4}$
:::

#### Exercice Avec des variables {Échauffement}
Simplifier.
1. $\mathrm{e}^x \times \mathrm{e}^{2x}$
2. $\dfrac{\mathrm{e}^{3x+1}}{\mathrm{e}^{x-2}}$
3. $(\mathrm{e}^{-x})^3$
4. $\mathrm{e}^{2x} \times (\mathrm{e}^{-x})^2$

::: corrige
1. $\mathrm{e}^{3x}$
2. $\mathrm{e}^{3x+1-(x-2)} = \mathrm{e}^{2x+3}$
3. $\mathrm{e}^{-3x}$
4. $\mathrm{e}^{2x} \times \mathrm{e}^{-2x} = \mathrm{e}^0 = 1$
:::

#### Exercice Développer et factoriser
1. Développer $\mathrm{e}^x(\mathrm{e}^x - 3)$.
2. Développer $(\mathrm{e}^x - 2)^2$.
3. Développer $(\mathrm{e}^x + 5)(\mathrm{e}^x - 5)$.
4. Factoriser $x\mathrm{e}^x + 4\mathrm{e}^x$.
5. Factoriser $\mathrm{e}^{2x} - \mathrm{e}^x$.

::: corrige
1. $\mathrm{e}^{2x} - 3\mathrm{e}^x$
2. $\mathrm{e}^{2x} - 4\mathrm{e}^x + 4$
3. $\mathrm{e}^{2x} - 25$
4. $(x + 4)\mathrm{e}^x$
5. $\mathrm{e}^x \times \mathrm{e}^x - \mathrm{e}^x = \mathrm{e}^x(\mathrm{e}^x - 1)$
:::

#### Exercice Démontrer une égalité
Démontrer que, pour tout réel $x$ :
1. $(\mathrm{e}^x + \mathrm{e}^{-x})^2 - (\mathrm{e}^x - \mathrm{e}^{-x})^2 = 4$
2. $\dfrac{1}{1 + \mathrm{e}^{-x}} = \dfrac{\mathrm{e}^x}{\mathrm{e}^x + 1}$

::: corrige
1. $(\mathrm{e}^x + \mathrm{e}^{-x})^2 = \mathrm{e}^{2x} + 2 + \mathrm{e}^{-2x}$, car $\mathrm{e}^x \times \mathrm{e}^{-x} = 1$. De même, $(\mathrm{e}^x - \mathrm{e}^{-x})^2 = \mathrm{e}^{2x} - 2 + \mathrm{e}^{-2x}$. La différence est $2 - (-2) = 4$.
2. On multiplie le numérateur et le dénominateur par $\mathrm{e}^x$ : $\dfrac{\mathrm{e}^x}{\mathrm{e}^x(1 + \mathrm{e}^{-x})} = \dfrac{\mathrm{e}^x}{\mathrm{e}^x + 1}$.
:::

### Niveau 2 · Équations et inéquations

#### Exercice Équations {Échauffement}
Résoudre dans $\mathbb{R}$.
1. $\mathrm{e}^{x+3} = \mathrm{e}^{5}$
2. $\mathrm{e}^{4x-8} = 1$
3. $\mathrm{e}^{2x+1} = \mathrm{e}$
4. $\mathrm{e}^x + 2 = 0$
5. $\mathrm{e}^{x^2} = \mathrm{e}^{9}$

::: corrige
1. $x + 3 = 5$. $S = \{2\}$.
2. $4x - 8 = 0$. $S = \{2\}$.
3. $2x + 1 = 1$. $S = \{0\}$.
4. $\mathrm{e}^x = -2$ est impossible, car $\mathrm{e}^x > 0$. $S = \varnothing$.
5. $x^2 = 9$. $S = \{-3 \,;\, 3\}$.
:::

#### Exercice Inéquations
Résoudre dans $\mathbb{R}$.
1. $\mathrm{e}^{x-1} < \mathrm{e}^{4}$
2. $\mathrm{e}^{-2x} \geqslant 1$
3. $\mathrm{e}^{x} > -5$
4. $\mathrm{e}^{x^2} \leqslant \mathrm{e}^{x+6}$

::: corrige
1. $x - 1 < 4$. $S = ]-\infty \,;\, 5[$.
2. $-2x \geqslant 0$, donc $x \leqslant 0$. $S = ]-\infty \,;\, 0]$.
3. C’est toujours vrai, car $\mathrm{e}^x > 0$. $S = \mathbb{R}$.
4. $x^2 - x - 6 \leqslant 0$. Les racines sont $-2$ et $3$, et $a > 0$ : le trinôme est négatif entre les racines. $S = [-2 \,;\, 3]$.
:::

#### Exercice Produit nul et changement d’inconnue
Résoudre dans $\mathbb{R}$.
1. $(x - 4)\mathrm{e}^x = 0$
2. $(\mathrm{e}^x - 1)(\mathrm{e}^x + 3) = 0$
3. $\mathrm{e}^{2x} - (1 + \mathrm{e})\mathrm{e}^x + \mathrm{e} = 0$. On pourra poser $X = \mathrm{e}^x$ et vérifier que $1$ est une solution de l’équation d’inconnue $X$.

::: corrige
1. $\mathrm{e}^x$ n’est jamais nul, donc $x - 4 = 0$. $S = \{4\}$.
2. $\mathrm{e}^x = 1$ donne $x = 0$, et $\mathrm{e}^x = -3$ est impossible. $S = \{0\}$.
3. $X^2 - (1 + \mathrm{e})X + \mathrm{e} = 0$. $1 - 1 - \mathrm{e} + \mathrm{e} = 0$, donc $1$ est une racine. Le produit des racines est $\mathrm{e}$, donc l’autre est $\mathrm{e}$. $\mathrm{e}^x = 1$ donne $x = 0$ et $\mathrm{e}^x = \mathrm{e}$ donne $x = 1$. $S = \{0 \,;\, 1\}$.
:::

### Niveau 3 · Dérivées et variations

#### Exercice Dériver {Échauffement}
Calculer $f'(x)$ pour tout réel $x$.
1. $f(x) = \mathrm{e}^x - 3x$
2. $f(x) = \mathrm{e}^{4x}$
3. $f(x) = 6\mathrm{e}^{-0{,}5x}$
4. $f(x) = x\mathrm{e}^x$
5. $f(x) = (2x - 5)\mathrm{e}^x$
6. $f(x) = \dfrac{\mathrm{e}^x}{x^2 + 1}$

::: corrige
1. $f'(x) = \mathrm{e}^x - 3$
2. $f'(x) = 4\mathrm{e}^{4x}$
3. $f'(x) = -3\mathrm{e}^{-0{,}5x}$
4. $f'(x) = \mathrm{e}^x + x\mathrm{e}^x = (x + 1)\mathrm{e}^x$
5. $f'(x) = 2\mathrm{e}^x + (2x - 5)\mathrm{e}^x = (2x - 3)\mathrm{e}^x$
6. $f'(x) = \dfrac{\mathrm{e}^x(x^2 + 1) - \mathrm{e}^x \times 2x}{(x^2 + 1)^2} = \dfrac{(x - 1)^2\mathrm{e}^x}{(x^2 + 1)^2}$
:::

#### Exercice Une étude de fonction
$f(x) = (x - 2)\mathrm{e}^x$ sur $\mathbb{R}$.
1. Montrer que $f'(x) = (x - 1)\mathrm{e}^x$.
2. Dresser le tableau de variations de $f$.
3. Quel est le signe de $f(x)$ ?
4. Déterminer l’équation de la tangente à la courbe de $f$ au point d’abscisse $0$.

::: corrige
1. $f'(x) = 1 \times \mathrm{e}^x + (x - 2)\mathrm{e}^x = (x - 1)\mathrm{e}^x$
2. $\mathrm{e}^x > 0$, donc $f'(x)$ a le signe de $x - 1$. $f(1) = -\mathrm{e}$.

<figure class="fig"><svg viewBox="0 0 286 132" width="286" height="132" font-family="Inter"><rect x="4" y="4" width="278" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="282.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">1</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="176.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−e</text><line x1="99.0" y1="75.4" x2="156.6" y2="107.2" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="159.2,108.7 155.0,103.1 152.2,108.1" fill="#2F5BFF"/><line x1="191.4" y1="106.6" x2="251.1" y2="62.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="253.6,60.8 246.7,62.2 250.1,66.8" fill="#2F5BFF"/></svg></figure>


3. $f(x)$ a le signe de $x - 2$ : négatif sur $]-\infty \,;\, 2[$, nul en $2$ et positif sur $]2 \,;\, +\infty[$.
4. $f(0) = -2$ et $f'(0) = -1$ : $y = -x - 2$.
:::

#### Exercice L’exponentielle au-dessus de sa tangente
1. Étudier les variations de $g(x) = \mathrm{e}^x - x - 1$ sur $\mathbb{R}$.
2. En déduire que, pour tout réel $x$, $\mathrm{e}^x \geqslant x + 1$.
3. Interpréter graphiquement.

::: corrige
1. $g'(x) = \mathrm{e}^x - 1$. $g'(x) \geqslant 0$ équivaut à $\mathrm{e}^x \geqslant \mathrm{e}^0$, donc à $x \geqslant 0$. $g$ est décroissante sur $]-\infty \,;\, 0]$, puis croissante sur $[0 \,;\, +\infty[$. Son minimum est $g(0) = 0$.
2. $g(x) \geqslant 0$ pour tout réel $x$, donc $\mathrm{e}^x \geqslant x + 1$.
3. La courbe de l’exponentielle est au-dessus de sa tangente au point d’abscisse $0$.
:::

#### Exercice Associer courbes et fonctions
Voici les courbes de trois fonctions : $f(x) = \mathrm{e}^{x}$, $g(x) = \mathrm{e}^{-x}$ et $k(x) = \mathrm{e}^{2x}$. Associer chaque courbe à sa fonction et justifier.

<figure class="fig"><svg viewBox="0 0 284 216" width="284" height="216" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="56.0" y1="12.0" x2="56.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="98.0" y1="12.0" x2="98.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="140.0" y1="12.0" x2="140.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="12.0" x2="182.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="224.0" y1="12.0" x2="224.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="266.0" y1="12.0" x2="266.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="192.0" x2="266.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="162.0" x2="266.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="266.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="102.0" x2="266.0" y2="102.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="72.0" x2="266.0" y2="72.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="42.0" x2="266.0" y2="42.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="266.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="192.0" x2="275.0" y2="192.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="140.0" y1="192.0" x2="140.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M270.0 188.0L276.0 192.0L270.0 196.0M136.0 8.0L140.0 2.0L144.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,191.9 14.7,191.9 15.4,191.9 16.0,191.9 16.7,191.9 17.4,191.9 18.1,191.9 18.8,191.9 19.4,191.9 20.1,191.9 20.8,191.9 21.5,191.9 22.2,191.9 22.8,191.9 23.5,191.9 24.2,191.9 24.9,191.9 25.6,191.9 26.3,191.9 26.9,191.9 27.6,191.9 28.3,191.9 29.0,191.8 29.7,191.8 30.3,191.8 31.0,191.8 31.7,191.8 32.4,191.8 33.1,191.8 33.7,191.8 34.4,191.8 35.1,191.8 35.8,191.8 36.5,191.8 37.1,191.8 37.8,191.8 38.5,191.8 39.2,191.8 39.9,191.7 40.5,191.7 41.2,191.7 41.9,191.7 42.6,191.7 43.3,191.7 44.0,191.7 44.6,191.7 45.3,191.7 46.0,191.7 46.7,191.6 47.4,191.6 48.0,191.6 48.7,191.6 49.4,191.6 50.1,191.6 50.8,191.6 51.4,191.6 52.1,191.5 52.8,191.5 53.5,191.5 54.2,191.5 54.8,191.5 55.5,191.5 56.2,191.4 56.9,191.4 57.6,191.4 58.2,191.4 58.9,191.4 59.6,191.3 60.3,191.3 61.0,191.3 61.7,191.3 62.3,191.3 63.0,191.2 63.7,191.2 64.4,191.2 65.1,191.2 65.7,191.1 66.4,191.1 67.1,191.1 67.8,191.0 68.5,191.0 69.1,191.0 69.8,190.9 70.5,190.9 71.2,190.9 71.9,190.8 72.5,190.8 73.2,190.8 73.9,190.7 74.6,190.7 75.3,190.6 75.9,190.6 76.6,190.5 77.3,190.5 78.0,190.4 78.7,190.4 79.4,190.3 80.0,190.3 80.7,190.2 81.4,190.2 82.1,190.1 82.8,190.0 83.4,190.0 84.1,189.9 84.8,189.8 85.5,189.8 86.2,189.7 86.8,189.6 87.5,189.5 88.2,189.5 88.9,189.4 89.6,189.3 90.2,189.2 90.9,189.1 91.6,189.0 92.3,188.9 93.0,188.8 93.6,188.7 94.3,188.6 95.0,188.5 95.7,188.4 96.4,188.2 97.1,188.1 97.7,188.0 98.4,187.9 99.1,187.7 99.8,187.6 100.5,187.4 101.1,187.3 101.8,187.1 102.5,187.0 103.2,186.8 103.9,186.6 104.5,186.5 105.2,186.3 105.9,186.1 106.6,185.9 107.3,185.7 107.9,185.5 108.6,185.3 109.3,185.0 110.0,184.8 110.7,184.6 111.3,184.3 112.0,184.1 112.7,183.8 113.4,183.6 114.1,183.3 114.8,183.0 115.4,182.7 116.1,182.4 116.8,182.1 117.5,181.7 118.2,181.4 118.8,181.0 119.5,180.7 120.2,180.3 120.9,179.9 121.6,179.5 122.2,179.1 122.9,178.7 123.6,178.3 124.3,177.8 125.0,177.3 125.6,176.9 126.3,176.4 127.0,175.8 127.7,175.3 128.4,174.8 129.0,174.2 129.7,173.6 130.4,173.0 131.1,172.4 131.8,171.7 132.5,171.1 133.1,170.4 133.8,169.7 134.5,168.9 135.2,168.2 135.9,167.4 136.5,166.6 137.2,165.7 137.9,164.9 138.6,164.0 139.3,163.0 139.9,162.1 140.6,161.1 141.3,160.1 142.0,159.0 142.7,157.9 143.3,156.8 144.0,155.7 144.7,154.5 145.4,153.2 146.1,152.0 146.7,150.6 147.4,149.3 148.1,147.9 148.8,146.4 149.5,144.9 150.2,143.4 150.8,141.8 151.5,140.1 152.2,138.4 152.9,136.6 153.6,134.8 154.2,132.9 154.9,131.0 155.6,129.0 156.3,126.9 157.0,124.7 157.6,122.5 158.3,120.2 159.0,117.9 159.7,115.4 160.4,112.9 161.0,110.3 161.7,107.6 162.4,104.8 163.1,101.9 163.8,99.0 164.4,95.9 165.1,92.7 165.8,89.5 166.5,86.1 167.2,82.6 167.8,79.0 168.5,75.3 169.2,71.4 169.9,67.5 170.6,63.4 171.3,59.1 171.9,54.7 172.6,50.2 173.3,45.5 174.0,40.7 174.7,35.7 175.3,30.6 176.0,25.3 176.7,19.8 177.4,14.1" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="14.0,190.5 14.8,190.5 15.7,190.4 16.5,190.4 17.4,190.4 18.2,190.3 19.0,190.3 19.9,190.3 20.7,190.2 21.5,190.2 22.4,190.2 23.2,190.1 24.1,190.1 24.9,190.1 25.7,190.0 26.6,190.0 27.4,189.9 28.3,189.9 29.1,189.9 29.9,189.8 30.8,189.8 31.6,189.7 32.4,189.7 33.3,189.6 34.1,189.6 35.0,189.5 35.8,189.5 36.6,189.4 37.5,189.4 38.3,189.3 39.1,189.3 40.0,189.2 40.8,189.2 41.7,189.1 42.5,189.1 43.3,189.0 44.2,188.9 45.0,188.9 45.9,188.8 46.7,188.7 47.5,188.7 48.4,188.6 49.2,188.5 50.0,188.5 50.9,188.4 51.7,188.3 52.6,188.3 53.4,188.2 54.2,188.1 55.1,188.0 55.9,187.9 56.8,187.9 57.6,187.8 58.4,187.7 59.3,187.6 60.1,187.5 60.9,187.4 61.8,187.3 62.6,187.2 63.5,187.2 64.3,187.1 65.1,187.0 66.0,186.9 66.8,186.7 67.6,186.6 68.5,186.5 69.3,186.4 70.2,186.3 71.0,186.2 71.8,186.1 72.7,186.0 73.5,185.8 74.4,185.7 75.2,185.6 76.0,185.5 76.9,185.3 77.7,185.2 78.5,185.1 79.4,184.9 80.2,184.8 81.1,184.6 81.9,184.5 82.7,184.3 83.6,184.2 84.4,184.0 85.3,183.9 86.1,183.7 86.9,183.5 87.8,183.4 88.6,183.2 89.4,183.0 90.3,182.8 91.1,182.6 92.0,182.4 92.8,182.2 93.6,182.1 94.5,181.9 95.3,181.6 96.1,181.4 97.0,181.2 97.8,181.0 98.7,180.8 99.5,180.6 100.3,180.3 101.2,180.1 102.0,179.9 102.9,179.6 103.7,179.4 104.5,179.1 105.4,178.8 106.2,178.6 107.0,178.3 107.9,178.0 108.7,177.8 109.6,177.5 110.4,177.2 111.2,176.9 112.1,176.6 112.9,176.3 113.8,175.9 114.6,175.6 115.4,175.3 116.3,175.0 117.1,174.6 117.9,174.3 118.8,173.9 119.6,173.5 120.5,173.2 121.3,172.8 122.1,172.4 123.0,172.0 123.8,171.6 124.6,171.2 125.5,170.8 126.3,170.3 127.2,169.9 128.0,169.5 128.8,169.0 129.7,168.5 130.5,168.1 131.4,167.6 132.2,167.1 133.0,166.6 133.9,166.1 134.7,165.6 135.5,165.0 136.4,164.5 137.2,163.9 138.1,163.4 138.9,162.8 139.7,162.2 140.6,161.6 141.4,161.0 142.3,160.3 143.1,159.7 143.9,159.1 144.8,158.4 145.6,157.7 146.4,157.0 147.3,156.3 148.1,155.6 149.0,154.9 149.8,154.1 150.6,153.4 151.5,152.6 152.3,151.8 153.1,151.0 154.0,150.1 154.8,149.3 155.7,148.4 156.5,147.6 157.3,146.7 158.2,145.8 159.0,144.8 159.9,143.9 160.7,142.9 161.5,141.9 162.4,140.9 163.2,139.9 164.0,138.8 164.9,137.7 165.7,136.7 166.6,135.5 167.4,134.4 168.2,133.2 169.1,132.1 169.9,130.8 170.8,129.6 171.6,128.4 172.4,127.1 173.3,125.8 174.1,124.4 174.9,123.1 175.8,121.7 176.6,120.3 177.5,118.8 178.3,117.3 179.1,115.8 180.0,114.3 180.8,112.7 181.7,111.1 182.5,109.5 183.3,107.8 184.2,106.1 185.0,104.4 185.8,102.6 186.7,100.8 187.5,99.0 188.4,97.1 189.2,95.2 190.0,93.3 190.9,91.3 191.7,89.2 192.5,87.2 193.4,85.1 194.2,82.9 195.1,80.7 195.9,78.5 196.7,76.2 197.6,73.8 198.4,71.5 199.3,69.0 200.1,66.5 200.9,64.0 201.8,61.4 202.6,58.8 203.4,56.1 204.3,53.4 205.1,50.6 206.0,47.7 206.8,44.8 207.6,41.9 208.5,38.8 209.3,35.7 210.2,32.6 211.0,29.4 211.8,26.1 212.7,22.8 213.5,19.3 214.3,15.9 215.2,12.3" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><polyline points="64.8,12.3 65.7,15.9 66.5,19.3 67.3,22.8 68.2,26.1 69.0,29.4 69.8,32.6 70.7,35.7 71.5,38.8 72.4,41.9 73.2,44.8 74.0,47.7 74.9,50.6 75.7,53.4 76.6,56.1 77.4,58.8 78.2,61.4 79.1,64.0 79.9,66.5 80.7,69.0 81.6,71.5 82.4,73.8 83.3,76.2 84.1,78.5 84.9,80.7 85.8,82.9 86.6,85.1 87.5,87.2 88.3,89.2 89.1,91.3 90.0,93.3 90.8,95.2 91.6,97.1 92.5,99.0 93.3,100.8 94.2,102.6 95.0,104.4 95.8,106.1 96.7,107.8 97.5,109.5 98.3,111.1 99.2,112.7 100.0,114.3 100.9,115.8 101.7,117.3 102.5,118.8 103.4,120.3 104.2,121.7 105.1,123.1 105.9,124.4 106.7,125.8 107.6,127.1 108.4,128.4 109.2,129.6 110.1,130.8 110.9,132.1 111.8,133.2 112.6,134.4 113.4,135.5 114.3,136.7 115.1,137.7 116.0,138.8 116.8,139.9 117.6,140.9 118.5,141.9 119.3,142.9 120.1,143.9 121.0,144.8 121.8,145.8 122.7,146.7 123.5,147.6 124.3,148.4 125.2,149.3 126.0,150.1 126.9,151.0 127.7,151.8 128.5,152.6 129.4,153.4 130.2,154.1 131.0,154.9 131.9,155.6 132.7,156.3 133.6,157.0 134.4,157.7 135.2,158.4 136.1,159.1 136.9,159.7 137.7,160.3 138.6,161.0 139.4,161.6 140.3,162.2 141.1,162.8 141.9,163.4 142.8,163.9 143.6,164.5 144.5,165.0 145.3,165.6 146.1,166.1 147.0,166.6 147.8,167.1 148.6,167.6 149.5,168.1 150.3,168.5 151.2,169.0 152.0,169.5 152.8,169.9 153.7,170.3 154.5,170.8 155.4,171.2 156.2,171.6 157.0,172.0 157.9,172.4 158.7,172.8 159.5,173.2 160.4,173.5 161.2,173.9 162.1,174.3 162.9,174.6 163.7,175.0 164.6,175.3 165.4,175.6 166.2,175.9 167.1,176.3 167.9,176.6 168.8,176.9 169.6,177.2 170.4,177.5 171.3,177.8 172.1,178.0 173.0,178.3 173.8,178.6 174.6,178.8 175.5,179.1 176.3,179.4 177.1,179.6 178.0,179.9 178.8,180.1 179.7,180.3 180.5,180.6 181.3,180.8 182.2,181.0 183.0,181.2 183.9,181.4 184.7,181.6 185.5,181.9 186.4,182.1 187.2,182.2 188.0,182.4 188.9,182.6 189.7,182.8 190.6,183.0 191.4,183.2 192.2,183.4 193.1,183.5 193.9,183.7 194.7,183.9 195.6,184.0 196.4,184.2 197.3,184.3 198.1,184.5 198.9,184.6 199.8,184.8 200.6,184.9 201.5,185.1 202.3,185.2 203.1,185.3 204.0,185.5 204.8,185.6 205.6,185.7 206.5,185.8 207.3,186.0 208.2,186.1 209.0,186.2 209.8,186.3 210.7,186.4 211.5,186.5 212.4,186.6 213.2,186.7 214.0,186.9 214.9,187.0 215.7,187.1 216.5,187.2 217.4,187.2 218.2,187.3 219.1,187.4 219.9,187.5 220.7,187.6 221.6,187.7 222.4,187.8 223.2,187.9 224.1,187.9 224.9,188.0 225.8,188.1 226.6,188.2 227.4,188.3 228.3,188.3 229.1,188.4 230.0,188.5 230.8,188.5 231.6,188.6 232.5,188.7 233.3,188.7 234.1,188.8 235.0,188.9 235.8,188.9 236.7,189.0 237.5,189.1 238.3,189.1 239.2,189.2 240.0,189.2 240.9,189.3 241.7,189.3 242.5,189.4 243.4,189.4 244.2,189.5 245.0,189.5 245.9,189.6 246.7,189.6 247.6,189.7 248.4,189.7 249.2,189.8 250.1,189.8 250.9,189.9 251.7,189.9 252.6,189.9 253.4,190.0 254.3,190.0 255.1,190.1 255.9,190.1 256.8,190.1 257.6,190.2 258.5,190.2 259.3,190.2 260.1,190.3 261.0,190.3 261.8,190.3 262.6,190.4 263.5,190.4 264.3,190.4 265.2,190.5 266.0,190.5" fill="none" stroke="#12A37F" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="56.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="98.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="224.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="266.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="106.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="76.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="46.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="206.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="166.0" y="37.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">1</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="221.9" y="37.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">2</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="58.1" y="37.0" fill="#12A37F" font-size="13" text-anchor="middle" font-weight="700">3</text></svg></figure>


::: corrige
- La courbe 3 descend : la seule fonction décroissante est $g$, donc c’est la courbe de $g$.
- Pour $x > 0$, $2x > x$, donc $\mathrm{e}^{2x} > \mathrm{e}^x$ : la courbe de $k$ est au-dessus de celle de $f$ pour $x > 0$. La courbe 1 est celle de $k$ et la courbe 2 est celle de $f$.
:::

### Niveau 4 · Modéliser

#### Exercice Un médicament dans le sang {Bac}
On injecte un médicament à un patient. La concentration dans le sang, en mg/L, $t$ heures après l’injection, est $C(t) = 8\mathrm{e}^{-0{,}25t}$.
1. Quelle est la concentration juste après l’injection ?
2. Calculer $C'(t)$ et en déduire le sens de variation de $C$ sur $[0 \,;\, +\infty[$.
3. Calculer la concentration au bout de $4$ heures, arrondie au dixième.
4. Montrer que la suite définie par $u_n = C(n)$ est géométrique. Donner sa raison. De quel pourcentage la concentration baisse-t-elle chaque heure, à $1$ % près ?
5. Le médicament n’est plus efficace en dessous de $2$ mg/L. À la calculatrice, déterminer au bout de combien d’heures entières c’est le cas.

::: corrige
1. $C(0) = 8\mathrm{e}^0 = 8$ mg/L
2. $C'(t) = 8 \times (-0{,}25)\mathrm{e}^{-0{,}25t} = -2\mathrm{e}^{-0{,}25t} < 0$ : $C$ est strictement décroissante.
3. $C(4) = 8\mathrm{e}^{-1} \approx 2{,}9$ mg/L
4. $u_{n+1} = 8\mathrm{e}^{-0{,}25(n+1)} = 8\mathrm{e}^{-0{,}25n} \times \mathrm{e}^{-0{,}25} = u_n \times \mathrm{e}^{-0{,}25}$. La raison est $\mathrm{e}^{-0{,}25} \approx 0{,}779$ : la concentration baisse d’environ $22$ % par heure.
5. $C(5) \approx 2{,}29$ et $C(6) \approx 1{,}79$ : au bout de $6$ heures.
:::

#### Exercice Une population de bactéries
Le nombre de bactéries d’une culture, en milliers, est modélisé par $N(t) = 5\mathrm{e}^{0{,}4t}$, où $t$ est le temps en heures.
1. Combien y a-t-il de bactéries au départ ?
2. Calculer $N(3)$, arrondi au dixième. Interpréter.
3. Démontrer que, pour tout $t$, $N(t + 1) = \mathrm{e}^{0{,}4} \times N(t)$. En déduire le pourcentage d’augmentation en une heure, à $1$ % près.
4. Montrer que $N'(t) = 0{,}4N(t)$. Que peut-on dire de la vitesse de croissance de la population ?

::: corrige
1. $N(0) = 5$, soit $5\,000$ bactéries.
2. $N(3) = 5\mathrm{e}^{1{,}2} \approx 16{,}6$ : il y a environ $16\,600$ bactéries au bout de $3$ heures.
3. $N(t+1) = 5\mathrm{e}^{0{,}4t + 0{,}4} = 5\mathrm{e}^{0{,}4t} \times \mathrm{e}^{0{,}4} = \mathrm{e}^{0{,}4}N(t)$. $\mathrm{e}^{0{,}4} \approx 1{,}492$ : la population augmente d’environ $49$ % par heure.
4. $N'(t) = 5 \times 0{,}4\mathrm{e}^{0{,}4t} = 0{,}4N(t)$. La vitesse de croissance est proportionnelle au nombre de bactéries : plus il y en a, plus leur nombre augmente vite.
:::

#### Exercice Une fonction qui monte puis descend
$f(x) = x\mathrm{e}^{-x}$ sur $[0 \,;\, +\infty[$.
1. Montrer que $f'(x) = (1 - x)\mathrm{e}^{-x}$.
2. Dresser le tableau de variations de $f$ et donner son maximum.
3. Combien l’équation $f(x) = 0{,}5$ a-t-elle de solutions ? On donne $\mathrm{e}^{-1} \approx 0{,}37$.

::: corrige
1. On utilise la formule du produit et la dérivée de $x \mapsto \mathrm{e}^{-x}$, qui est $x \mapsto -\mathrm{e}^{-x}$ : $f'(x) = \mathrm{e}^{-x} - x\mathrm{e}^{-x} = (1 - x)\mathrm{e}^{-x}$.
2. $f'(x)$ a le signe de $1 - x$. $f$ est croissante sur $[0 \,;\, 1]$, puis décroissante sur $[1 \,;\, +\infty[$. Son maximum est $f(1) = \mathrm{e}^{-1} = \dfrac{1}{\mathrm{e}}$.
3. Aucune : le maximum vaut environ $0{,}37$, qui est inférieur à $0{,}5$.
:::

#### Exercice La méthode d’Euler {Algorithmique}
On construit une approximation de l’exponentielle avec $f' = f$ et $f(0) = 1$. On choisit un pas $h > 0$.
1. Avec l’approximation linéaire $f(a + h) \approx f(a) + f'(a)h$, montrer que $f(a + h) \approx (1 + h)f(a)$.
2. On pose $y_0 = 1$ et $y_{n+1} = (1 + h)y_n$. Donner la nature de la suite $(y_n)$ et exprimer $y_n$ en fonction de $n$ et de $h$.
3. On prend $h = \dfrac{1}{n}$ : après $n$ étapes, on arrive à l’abscisse $1$. Quelle valeur approchée de $\mathrm{e}$ obtient-on ? Calculer cette valeur pour $n = 10$, puis pour $n = 100$, au centième.
4. Écrire une fonction Python `approx(n)` qui renvoie cette valeur en utilisant une boucle.

::: corrige
1. $f'(a) = f(a)$, donc $f(a + h) \approx f(a) + f(a)h = (1 + h)f(a)$.
2. $(y_n)$ est géométrique de raison $1 + h$ et de premier terme $1$ : $y_n = (1 + h)^n$.
3. $\mathrm{e} \approx \left(1 + \dfrac{1}{n}\right)^n$. Pour $n = 10$ : $1{,}1^{10} \approx 2{,}59$. Pour $n = 100$ : $1{,}01^{100} \approx 2{,}70$. (On a $\mathrm{e} \approx 2{,}72$.)
4. Par exemple :
```
def approx(n):
    y = 1
    for k in range(n):
        y = y * (1 + 1 / n)
    return y
```
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Simplifier : $A = \dfrac{\mathrm{e}^5 \times \mathrm{e}^{-2}}{\mathrm{e}^4}$ et $B = (\mathrm{e}^x)^3 \times \mathrm{e}^{1-x}$.
2. Résoudre dans $\mathbb{R}$ : $\mathrm{e}^{3x-6} = 1$ ; $\mathrm{e}^{x^2} = \mathrm{e}^{5x-4}$ ; $\mathrm{e}^{2-x} > \mathrm{e}^{x}$.
3. $f(x) = (3 - x)\mathrm{e}^x$ sur $\mathbb{R}$.
   a. Calculer $f'(x)$ et étudier son signe.
   b. Dresser le tableau de variations de $f$ et donner son maximum.
   c. Déterminer l’équation de la tangente au point d’abscisse $0$.
4. Démontrer que la suite définie par $u_n = 2\mathrm{e}^{-3n}$ est géométrique. Donner sa raison et son sens de variation.

::: corrige
1. $A = \mathrm{e}^{5-2-4} = \mathrm{e}^{-1} = \dfrac{1}{\mathrm{e}}$ et $B = \mathrm{e}^{3x+1-x} = \mathrm{e}^{2x+1}$.
2. $3x - 6 = 0$ : $S = \{2\}$. Puis $x^2 - 5x + 4 = 0$, $\Delta = 9$ : $S = \{1 \,;\, 4\}$. Puis $2 - x > x$, donc $x < 1$ : $S = ]-\infty \,;\, 1[$.
3. a. $f'(x) = -\mathrm{e}^x + (3 - x)\mathrm{e}^x = (2 - x)\mathrm{e}^x$, du signe de $2 - x$ : positif avant $2$, négatif après.
   b. $f$ est croissante sur $]-\infty \,;\, 2]$, puis décroissante sur $[2 \,;\, +\infty[$. Son maximum est $f(2) = \mathrm{e}^2$.
   c. $f(0) = 3$ et $f'(0) = 2$ : $y = 2x + 3$.
4. $u_{n+1} = 2\mathrm{e}^{-3n-3} = \mathrm{e}^{-3}u_n$ : elle est géométrique de raison $\mathrm{e}^{-3}$. On a $u_0 = 2 > 0$ et $0 < \mathrm{e}^{-3} < 1$, donc elle est strictement décroissante.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
On étudie la température d’un four que l’on vient d’éteindre. Au bout de $t$ heures, elle est $T(t) = 20 + 180\mathrm{e}^{-0{,}5t}$, en °C.
1. Quelle est la température au moment où on éteint le four ?
2. Calculer $T'(t)$. En déduire le sens de variation de $T$ sur $[0 \,;\, +\infty[$.
3. Expliquer pourquoi la température reste toujours supérieure à $20$ °C.
4. On donne $\mathrm{e}^{-1} \approx 0{,}368$ et $\mathrm{e}^{-1{,}5} \approx 0{,}223$. Calculer une valeur approchée de $T(2)$ et de $T(3)$, à $1$ °C près.
5. Écrire une fonction Python qui renvoie le nombre d’heures entières nécessaires pour que la température soit inférieure à $30$ °C. On commencera par `from math import exp`.

::: corrige
1. $T(0) = 20 + 180 = 200$ °C
2. $T'(t) = 180 \times (-0{,}5)\mathrm{e}^{-0{,}5t} = -90\mathrm{e}^{-0{,}5t} < 0$ : $T$ est strictement décroissante.
3. $180\mathrm{e}^{-0{,}5t} > 0$, donc $T(t) > 20$.
4. $T(2) = 20 + 180\mathrm{e}^{-1} \approx 20 + 66{,}2$, soit environ $86$ °C. $T(3) = 20 + 180\mathrm{e}^{-1{,}5} \approx 20 + 40{,}1$, soit environ $60$ °C.
5. Par exemple :
```
from math import exp

def heures():
    t = 0
    while 20 + 180 * exp(-0.5 * t) >= 30:
        t = t + 1
    return t
```
:::

#### Exercice Défi : une seule exponentielle {Approfondissement}
On veut démontrer qu’il existe une seule fonction $f$ dérivable sur $\mathbb{R}$ telle que $f' = f$ et $f(0) = 1$. On suppose qu’on a une telle fonction, notée $\exp$, et une autre fonction $g$ qui vérifie les mêmes conditions. On admet que $\exp$ ne s’annule jamais. On pose $q(x) = \dfrac{g(x)}{\exp(x)}$.
1. Calculer $q'(x)$.
2. En déduire que $q$ est constante et calculer cette constante.
3. Conclure.

::: corrige
1. $q'(x) = \dfrac{g'(x)\exp(x) - g(x)\exp'(x)}{(\exp(x))^2} = \dfrac{g(x)\exp(x) - g(x)\exp(x)}{(\exp(x))^2} = 0$
2. La dérivée de $q$ est nulle sur $\mathbb{R}$, donc $q$ est constante. $q(0) = \dfrac{g(0)}{\exp(0)} = 1$, donc $q(x) = 1$ pour tout réel $x$.
3. $g(x) = \exp(x)$ pour tout réel $x$ : les deux fonctions sont égales.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Simplifier
Écrire sous la forme $\mathrm{e}^{\dots}$.
1. $\mathrm{e}^{-2} \times \mathrm{e}^{-2}$
2. $\dfrac{1}{\mathrm{e}^{7}}$
3. $\dfrac{1}{\mathrm{e}^{2}}$
4. $\dfrac{1}{\mathrm{e}^{4}}$
5. $\dfrac{1}{\mathrm{e}^{-1}}$
6. $\mathrm{e}^{-5} \times \mathrm{e}^{7}$
7. $\dfrac{\mathrm{e}^{5x + 5}}{\mathrm{e}^{2x + 2}}$
8. $\left(\mathrm{e}^{2x}\right)^3 \times \mathrm{e}^{x - 2}$
9. $\left(\mathrm{e}^{-x}\right)^2 \times \mathrm{e}^{x - 1}$
10. $\mathrm{e}^{2x - 2} \times \mathrm{e}^{x + 2}$
11. $\dfrac{\mathrm{e}^{5x + 6}}{\mathrm{e}^{2x + 4}}$
12. $\dfrac{1}{\mathrm{e}^{-3}}$

::: corrige
1. $\mathrm{e}^{-4}$
2. $\mathrm{e}^{-7}$
3. $\mathrm{e}^{-2}$
4. $\mathrm{e}^{-4}$
5. $\mathrm{e}$, c’est-à-dire $\mathrm{e}^1$
6. $\mathrm{e}^{2}$
7. $\mathrm{e}^{3x + 3}$
8. $\mathrm{e}^{7x - 2}$
9. $\mathrm{e}^{-x - 1}$
10. $\mathrm{e}^{3x}$
11. $\mathrm{e}^{3x + 2}$
12. $\mathrm{e}^{3}$
:::

#### Exercice Équations et inéquations
Résoudre dans $\mathbb{R}$.
1. $\mathrm{e}^{-x + 4} \leqslant 1$
2. $\mathrm{e}^{2x - 8} = -9$
3. $\mathrm{e}^{3x + 12} \leqslant 1$
4. $\mathrm{e}^{2x + 10} = 1$
5. $\mathrm{e}^{-2x - 6} = -3$
6. $\mathrm{e}^{-x + 2} \geqslant \mathrm{e}^{5}$
7. $\mathrm{e}^{-2x - 6} = -2$
8. $\mathrm{e}^{3x - 6} = -2$
9. $\mathrm{e}^{4x - 4} < 1$
10. $\mathrm{e}^{3x} = \mathrm{e}^{-2x + 30}$

::: corrige
1. $S = [4 \,;\, +\infty[$
2. $S = \varnothing$ (une exponentielle est strictement positive)
3. $S = ]-\infty \,;\, -4]$
4. $S = \{-5\}$
5. $S = \varnothing$ (une exponentielle est strictement positive)
6. $S = ]-\infty \,;\, -3]$
7. $S = \varnothing$ (une exponentielle est strictement positive)
8. $S = \varnothing$ (une exponentielle est strictement positive)
9. $S = ]-\infty \,;\, 1[$
10. $S = \{6\}$
:::

#### Exercice Dérivées
Calculer $f'(x)$. Factoriser quand c’est possible.
1. $f(x) = (x^2 + 4x - 4)\mathrm{e}^x$
2. $f(x) = -3\mathrm{e}^{2x}$
3. $f(x) = 7\mathrm{e}^{4x}$
4. $f(x) = 4\mathrm{e}^{-4x}$
5. $f(x) = \mathrm{e}^{-4x} + x^2$
6. $f(x) = 7\mathrm{e}^{5x}$
7. $f(x) = (7x - 4)\mathrm{e}^x$
8. $f(x) = (x^2 + 2x - 1)\mathrm{e}^x$
9. $f(x) = \mathrm{e}^{-2x} - x^2$
10. $f(x) = (x^2 - 6x - 5)\mathrm{e}^x$

::: corrige
1. $f'(x) = (x^2 + 6x)\mathrm{e}^x$
2. $f'(x) = -6\mathrm{e}^{2x}$
3. $f'(x) = 28\mathrm{e}^{4x}$
4. $f'(x) = -16\mathrm{e}^{-4x}$
5. $f'(x) = -4\mathrm{e}^{-4x} + 2x$
6. $f'(x) = 35\mathrm{e}^{5x}$
7. $f'(x) = (7x + 3)\mathrm{e}^x$
8. $f'(x) = (x^2 + 4x + 1)\mathrm{e}^x$
9. $f'(x) = -2\mathrm{e}^{-2x} - 2x$
10. $f'(x) = (x^2 - 4x - 11)\mathrm{e}^x$
:::
