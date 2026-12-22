---
titre: Limites de fonctions
niveau: Terminale spécialité
matiere: maths
numero: 3
objectifs: Déterminer une limite en l’infini ou en un point | Interpréter une limite par une asymptote | Lever une forme indéterminée | Utiliser les croissances comparées
---

## Le cours

### 1. Limites en l’infini

::: def
- $\displaystyle\lim_{x \to +\infty} f(x) = +\infty$ : $f(x)$ est aussi grand que l’on veut, dès que $x$ est assez grand.
- $\displaystyle\lim_{x \to +\infty} f(x) = \ell$ : $f(x)$ est aussi proche que l’on veut du réel $\ell$, dès que $x$ est assez grand.

On définit de la même façon les limites en $-\infty$ et la limite $-\infty$.
:::

::: def Asymptote horizontale
Si $\displaystyle\lim_{x \to +\infty} f(x) = \ell$ ou $\displaystyle\lim_{x \to -\infty} f(x) = \ell$, on dit que la droite d’équation $y = \ell$ est **asymptote horizontale** à la courbe de $f$ en $+\infty$ ou en $-\infty$.
:::

### 2. Limite infinie en un point

::: def Asymptote verticale
$a$ est un réel. Si $f(x)$ est aussi grand que l’on veut dès que $x$ est assez proche de $a$, on note $\displaystyle\lim_{x \to a} f(x) = +\infty$. La droite d’équation $x = a$ est alors **asymptote verticale** à la courbe de $f$.

On distingue parfois la limite à gauche, notée $\displaystyle\lim_{x \to a^-} f(x)$, avec $x < a$, et la limite à droite, notée $\displaystyle\lim_{x \to a^+} f(x)$, avec $x > a$.
:::

::: exemple
Voici la courbe de la fonction $f$ définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = 2 + \dfrac{1}{x - 1}$.

<figure class="fig"><svg viewBox="0 0 292 296" width="292" height="296" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="272.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="40.0" y1="12.0" x2="40.0" y2="272.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="66.0" y1="12.0" x2="66.0" y2="272.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="92.0" y1="12.0" x2="92.0" y2="272.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="118.0" y1="12.0" x2="118.0" y2="272.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="144.0" y1="12.0" x2="144.0" y2="272.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="12.0" x2="170.0" y2="272.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="196.0" y1="12.0" x2="196.0" y2="272.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="222.0" y1="12.0" x2="222.0" y2="272.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="248.0" y1="12.0" x2="248.0" y2="272.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="274.0" y1="12.0" x2="274.0" y2="272.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="272.0" x2="274.0" y2="272.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="246.0" x2="274.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="220.0" x2="274.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="194.0" x2="274.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="168.0" x2="274.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="142.0" x2="274.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="274.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="90.0" x2="274.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="64.0" x2="274.0" y2="64.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="38.0" x2="274.0" y2="38.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="274.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="194.0" x2="283.0" y2="194.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="118.0" y1="272.0" x2="118.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M278.0 190.0L284.0 194.0L278.0 198.0M114.0 8.0L118.0 2.0L122.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,147.2 14.5,147.2 15.1,147.2 15.6,147.3 16.2,147.3 16.7,147.3 17.2,147.3 17.8,147.4 18.3,147.4 18.9,147.4 19.4,147.4 20.0,147.4 20.5,147.5 21.0,147.5 21.6,147.5 22.1,147.5 22.7,147.6 23.2,147.6 23.7,147.6 24.3,147.6 24.8,147.7 25.4,147.7 25.9,147.7 26.5,147.8 27.0,147.8 27.5,147.8 28.1,147.8 28.6,147.9 29.2,147.9 29.7,147.9 30.2,147.9 30.8,148.0 31.3,148.0 31.9,148.0 32.4,148.1 33.0,148.1 33.5,148.1 34.0,148.1 34.6,148.2 35.1,148.2 35.7,148.2 36.2,148.3 36.7,148.3 37.3,148.3 37.8,148.4 38.4,148.4 38.9,148.4 39.5,148.5 40.0,148.5 40.5,148.5 41.1,148.6 41.6,148.6 42.2,148.6 42.7,148.7 43.2,148.7 43.8,148.7 44.3,148.8 44.9,148.8 45.4,148.9 46.0,148.9 46.5,148.9 47.0,149.0 47.6,149.0 48.1,149.1 48.7,149.1 49.2,149.1 49.7,149.2 50.3,149.2 50.8,149.3 51.4,149.3 51.9,149.3 52.5,149.4 53.0,149.4 53.5,149.5 54.1,149.5 54.6,149.6 55.2,149.6 55.7,149.7 56.2,149.7 56.8,149.8 57.3,149.8 57.9,149.8 58.4,149.9 58.9,149.9 59.5,150.0 60.0,150.1 60.6,150.1 61.1,150.2 61.7,150.2 62.2,150.3 62.7,150.3 63.3,150.4 63.8,150.4 64.4,150.5 64.9,150.5 65.4,150.6 66.0,150.7 66.5,150.7 67.1,150.8 67.6,150.8 68.2,150.9 68.7,151.0 69.2,151.0 69.8,151.1 70.3,151.2 70.9,151.2 71.4,151.3 71.9,151.4 72.5,151.5 73.0,151.5 73.6,151.6 74.1,151.7 74.7,151.7 75.2,151.8 75.7,151.9 76.3,152.0 76.8,152.1 77.4,152.1 77.9,152.2 78.4,152.3 79.0,152.4 79.5,152.5 80.1,152.6 80.6,152.7 81.2,152.8 81.7,152.8 82.2,152.9 82.8,153.0 83.3,153.1 83.9,153.2 84.4,153.3 84.9,153.4 85.5,153.6 86.0,153.7 86.6,153.8 87.1,153.9 87.7,154.0 88.2,154.1 88.7,154.2 89.3,154.4 89.8,154.5 90.4,154.6 90.9,154.7 91.4,154.9 92.0,155.0 92.5,155.1 93.1,155.3 93.6,155.4 94.2,155.6 94.7,155.7 95.2,155.9 95.8,156.0 96.3,156.2 96.9,156.3 97.4,156.5 97.9,156.7 98.5,156.9 99.0,157.0 99.6,157.2 100.1,157.4 100.6,157.6 101.2,157.8 101.7,158.0 102.3,158.2 102.8,158.4 103.4,158.6 103.9,158.9 104.4,159.1 105.0,159.3 105.5,159.6 106.1,159.8 106.6,160.1 107.1,160.3 107.7,160.6 108.2,160.9 108.8,161.2 109.3,161.5 109.9,161.8 110.4,162.1 110.9,162.4 111.5,162.8 112.0,163.1 112.6,163.5 113.1,163.9 113.6,164.3 114.2,164.7 114.7,165.1 115.3,165.5 115.8,166.0 116.4,166.5 116.9,166.9 117.4,167.4 118.0,168.0 118.5,168.5 119.1,169.1 119.6,169.7 120.1,170.3 120.7,171.0 121.2,171.7 121.8,172.4 122.3,173.2 122.9,174.0 123.4,174.8 123.9,175.7 124.5,176.6 125.0,177.6 125.6,178.7 126.1,179.8 126.6,180.9 127.2,182.2 127.7,183.5 128.3,185.0 128.8,186.5 129.4,188.1 129.9,189.9 130.4,191.8 131.0,193.9 131.5,196.2 132.1,198.6 132.6,201.3 133.1,204.3 133.7,207.5 134.2,211.2 134.8,215.2 135.3,219.8 135.9,225.0 136.4,230.9 136.9,237.7 137.5,245.6 138.0,255.0 138.6,266.2 138.8,272.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="149.2,12.0 149.4,17.8 150.0,29.0 150.5,38.4 151.1,46.3 151.6,53.1 152.1,59.0 152.7,64.2 153.2,68.8 153.8,72.8 154.3,76.5 154.9,79.7 155.4,82.7 155.9,85.4 156.5,87.8 157.0,90.1 157.6,92.2 158.1,94.1 158.6,95.9 159.2,97.5 159.7,99.0 160.3,100.5 160.8,101.8 161.4,103.1 161.9,104.2 162.4,105.3 163.0,106.4 163.5,107.4 164.1,108.3 164.6,109.2 165.1,110.0 165.7,110.8 166.2,111.6 166.8,112.3 167.3,113.0 167.9,113.7 168.4,114.3 168.9,114.9 169.5,115.5 170.0,116.0 170.6,116.6 171.1,117.1 171.6,117.5 172.2,118.0 172.7,118.5 173.3,118.9 173.8,119.3 174.4,119.7 174.9,120.1 175.4,120.5 176.0,120.9 176.5,121.2 177.1,121.6 177.6,121.9 178.1,122.2 178.7,122.5 179.2,122.8 179.8,123.1 180.3,123.4 180.9,123.7 181.4,123.9 181.9,124.2 182.5,124.4 183.0,124.7 183.6,124.9 184.1,125.1 184.6,125.4 185.2,125.6 185.7,125.8 186.3,126.0 186.8,126.2 187.4,126.4 187.9,126.6 188.4,126.8 189.0,127.0 189.5,127.1 190.1,127.3 190.6,127.5 191.1,127.7 191.7,127.8 192.2,128.0 192.8,128.1 193.3,128.3 193.8,128.4 194.4,128.6 194.9,128.7 195.5,128.9 196.0,129.0 196.6,129.1 197.1,129.3 197.6,129.4 198.2,129.5 198.7,129.6 199.3,129.8 199.8,129.9 200.3,130.0 200.9,130.1 201.4,130.2 202.0,130.3 202.5,130.4 203.1,130.6 203.6,130.7 204.1,130.8 204.7,130.9 205.2,131.0 205.8,131.1 206.3,131.2 206.8,131.2 207.4,131.3 207.9,131.4 208.5,131.5 209.0,131.6 209.6,131.7 210.1,131.8 210.6,131.9 211.2,131.9 211.7,132.0 212.3,132.1 212.8,132.2 213.3,132.3 213.9,132.3 214.4,132.4 215.0,132.5 215.5,132.5 216.1,132.6 216.6,132.7 217.1,132.8 217.7,132.8 218.2,132.9 218.8,133.0 219.3,133.0 219.8,133.1 220.4,133.2 220.9,133.2 221.5,133.3 222.0,133.3 222.6,133.4 223.1,133.5 223.6,133.5 224.2,133.6 224.7,133.6 225.3,133.7 225.8,133.7 226.3,133.8 226.9,133.8 227.4,133.9 228.0,133.9 228.5,134.0 229.1,134.1 229.6,134.1 230.1,134.2 230.7,134.2 231.2,134.2 231.8,134.3 232.3,134.3 232.8,134.4 233.4,134.4 233.9,134.5 234.5,134.5 235.0,134.6 235.5,134.6 236.1,134.7 236.6,134.7 237.2,134.7 237.7,134.8 238.3,134.8 238.8,134.9 239.3,134.9 239.9,134.9 240.4,135.0 241.0,135.0 241.5,135.1 242.0,135.1 242.6,135.1 243.1,135.2 243.7,135.2 244.2,135.3 244.8,135.3 245.3,135.3 245.8,135.4 246.4,135.4 246.9,135.4 247.5,135.5 248.0,135.5 248.5,135.5 249.1,135.6 249.6,135.6 250.2,135.6 250.7,135.7 251.3,135.7 251.8,135.7 252.3,135.8 252.9,135.8 253.4,135.8 254.0,135.9 254.5,135.9 255.0,135.9 255.6,135.9 256.1,136.0 256.7,136.0 257.2,136.0 257.8,136.1 258.3,136.1 258.8,136.1 259.4,136.1 259.9,136.2 260.5,136.2 261.0,136.2 261.5,136.2 262.1,136.3 262.6,136.3 263.2,136.3 263.7,136.4 264.3,136.4 264.8,136.4 265.3,136.4 265.9,136.5 266.4,136.5 267.0,136.5 267.5,136.5 268.0,136.6 268.6,136.6 269.1,136.6 269.7,136.6 270.2,136.6 270.8,136.7 271.3,136.7 271.8,136.7 272.4,136.7 272.9,136.8 273.5,136.8 274.0,136.8" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="14.0" y1="142.0" x2="274.0" y2="142.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="144.0" y1="272.0" x2="144.0" y2="12.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="40.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="66.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="151.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="196.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="222.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="248.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="274.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="276.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="250.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="224.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="124.0" y="139.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="120.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="68.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="42.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="113.0" y="189.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="40.0" y="130.4" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">y = 2</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="172.6" y="257.8" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">x = 1</text></svg></figure>


$\displaystyle\lim_{x \to +\infty} f(x) = 2$ et $\displaystyle\lim_{x \to -\infty} f(x) = 2$ : la droite d’équation $y = 2$ est asymptote horizontale.

$\displaystyle\lim_{x \to 1^-} f(x) = -\infty$ et $\displaystyle\lim_{x \to 1^+} f(x) = +\infty$ : la droite d’équation $x = 1$ est asymptote verticale.
:::

### 3. Limites de référence

::: prop
$n$ est un entier naturel non nul.

| | en $-\infty$ | en $+\infty$ | en $0$ |
|---|---|---|---|
| $x^n$, $n$ pair | $+\infty$ | $+\infty$ | $0$ |
| $x^n$, $n$ impair | $-\infty$ | $+\infty$ | $0$ |
| $\dfrac{1}{x^n}$, $n$ pair | $0$ | $0$ | $+\infty$ |
| $\dfrac{1}{x^n}$, $n$ impair | $0$ | $0$ | $-\infty$ à gauche, $+\infty$ à droite |
| $\sqrt{x}$ | | $+\infty$ | $0$ |
| $\mathrm{e}^x$ | $0$ | $+\infty$ | $1$ |
:::

::: exemple Démonstration des limites de l’exponentielle
**En $+\infty$.** Pour tout réel $x$, $\mathrm{e}^x \geqslant x + 1$ : la fonction $x \mapsto \mathrm{e}^x - x - 1$ a pour dérivée $\mathrm{e}^x - 1$, elle atteint donc son minimum en $0$, et ce minimum est $0$. Or $\displaystyle\lim_{x \to +\infty} (x + 1) = +\infty$. Par comparaison, $\displaystyle\lim_{x \to +\infty} \mathrm{e}^x = +\infty$.

**En $-\infty$.** $\mathrm{e}^x = \dfrac{1}{\mathrm{e}^{-x}}$. Quand $x$ tend vers $-\infty$, $-x$ tend vers $+\infty$, donc $\mathrm{e}^{-x}$ tend vers $+\infty$ et son inverse tend vers $0$.
:::

### 4. Calculer une limite

::: prop Opérations et composée
- Les règles sur la somme, le produit et le quotient sont les mêmes que pour les suites, avec les mêmes formes indéterminées : « $\infty - \infty$ », « $0 \times \infty$ », « $\dfrac{\infty}{\infty}$ » et « $\dfrac{0}{0}$ ».
- **Composée** : si $\displaystyle\lim_{x \to a} u(x) = b$ et $\displaystyle\lim_{X \to b} v(X) = c$, alors $\displaystyle\lim_{x \to a} v(u(x)) = c$. Ici, $a$, $b$ et $c$ sont des réels, $+\infty$ ou $-\infty$.
:::

::: methode Lever une forme indéterminée en l’infini
On factorise par le terme prépondérant.

$\dfrac{2x^2 - x}{x^2 + 3} = \dfrac{x^2\left(2 - \frac{1}{x}\right)}{x^2\left(1 + \frac{3}{x^2}\right)} = \dfrac{2 - \frac{1}{x}}{1 + \frac{3}{x^2}}$, donc $\displaystyle\lim_{x \to +\infty} \frac{2x^2 - x}{x^2 + 3} = 2$.
:::

::: methode Limite en un point où le dénominateur s’annule
On étudie le **signe du dénominateur**. Pour $f(x) = \dfrac{x + 1}{3 - x}$ en $3$ : le numérateur tend vers $4$ et le dénominateur vers $0$.
- Si $x < 3$, alors $3 - x > 0$ : $\displaystyle\lim_{x \to 3^-} f(x) = +\infty$.
- Si $x > 3$, alors $3 - x < 0$ : $\displaystyle\lim_{x \to 3^+} f(x) = -\infty$.
:::

::: exemple Limite d’une composée
$\displaystyle\lim_{x \to +\infty} \mathrm{e}^{-x^2 + 1}$ : quand $x$ tend vers $+\infty$, $-x^2 + 1$ tend vers $-\infty$. Or $\displaystyle\lim_{X \to -\infty} \mathrm{e}^X = 0$. Donc la limite est $0$.
:::

::: thm Comparaison et gendarmes
Les théorèmes de comparaison et des gendarmes, vus pour les suites, restent vrais pour les fonctions, en $+\infty$, en $-\infty$ et en un point.
:::

### 5. Croissances comparées

::: thm
Pour tout entier naturel $n$ non nul :
$$\lim_{x \to +\infty} \frac{\mathrm{e}^x}{x^n} = +\infty \qquad\qquad \lim_{x \to -\infty} x^n\mathrm{e}^x = 0$$
:::

On retient : « en l’infini, l’exponentielle l’emporte sur les puissances de $x$ ».

::: exemple Démonstration en $+\infty$
**Cas $n = 1$.** Pour tout réel $x$, $\mathrm{e}^{\frac{x}{2}} \geqslant \dfrac{x}{2} + 1 > \dfrac{x}{2}$. Pour $x > 0$, on élève au carré : $\mathrm{e}^x > \dfrac{x^2}{4}$, donc $\dfrac{\mathrm{e}^x}{x} > \dfrac{x}{4}$. Par comparaison, $\displaystyle\lim_{x \to +\infty} \frac{\mathrm{e}^x}{x} = +\infty$.

**Cas général.** Pour $x > 0$, $\dfrac{\mathrm{e}^x}{x^n} = \left(\dfrac{\mathrm{e}^{\frac{x}{n}}}{x}\right)^n = \left(\dfrac{1}{n} \times \dfrac{\mathrm{e}^{\frac{x}{n}}}{\frac{x}{n}}\right)^n$. Quand $x$ tend vers $+\infty$, $X = \dfrac{x}{n}$ tend vers $+\infty$, donc $\dfrac{\mathrm{e}^X}{X}$ tend vers $+\infty$. Le résultat tend vers $+\infty$.
:::

::: exemple
- $\displaystyle\lim_{x \to +\infty} (\mathrm{e}^x - x^2)$ : $\mathrm{e}^x - x^2 = x^2\left(\dfrac{\mathrm{e}^x}{x^2} - 1\right)$, donc la limite est $+\infty$.
- $\displaystyle\lim_{x \to +\infty} x\mathrm{e}^{-x} = \lim_{x \to +\infty} \frac{x}{\mathrm{e}^x} = 0$, car c’est l’inverse de $\dfrac{\mathrm{e}^x}{x}$, qui tend vers $+\infty$.
:::

## Exercices

### Niveau 1 · Lire et calculer

#### Exercice Lecture graphique {Échauffement}
Voici la courbe d’une fonction $f$ définie sur $\mathbb{R} \setminus \{-1\}$, avec ses asymptotes en pointillés.

<figure class="fig"><svg viewBox="0 0 357 286" width="357" height="286" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="39.0" y1="12.0" x2="39.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="64.0" y1="12.0" x2="64.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="89.0" y1="12.0" x2="89.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="114.0" y1="12.0" x2="114.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="139.0" y1="12.0" x2="139.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="164.0" y1="12.0" x2="164.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="189.0" y1="12.0" x2="189.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="214.0" y1="12.0" x2="214.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="239.0" y1="12.0" x2="239.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="264.0" y1="12.0" x2="264.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="289.0" y1="12.0" x2="289.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="314.0" y1="12.0" x2="314.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="339.0" y1="12.0" x2="339.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="262.0" x2="339.0" y2="262.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="237.0" x2="339.0" y2="237.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="212.0" x2="339.0" y2="212.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="187.0" x2="339.0" y2="187.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="162.0" x2="339.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="137.0" x2="339.0" y2="137.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="112.0" x2="339.0" y2="112.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="87.0" x2="339.0" y2="87.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="62.0" x2="339.0" y2="62.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="37.0" x2="339.0" y2="37.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="339.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="162.0" x2="348.0" y2="162.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="189.0" y1="262.0" x2="189.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M343.0 158.0L349.0 162.0L343.0 166.0M185.0 8.0L189.0 2.0L193.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,128.7 14.6,128.6 15.2,128.6 15.9,128.6 16.5,128.5 17.1,128.5 17.7,128.5 18.4,128.4 19.0,128.4 19.6,128.3 20.2,128.3 20.9,128.3 21.5,128.2 22.1,128.2 22.7,128.2 23.4,128.1 24.0,128.1 24.6,128.0 25.2,128.0 25.9,128.0 26.5,127.9 27.1,127.9 27.7,127.8 28.4,127.8 29.0,127.7 29.6,127.7 30.2,127.7 30.9,127.6 31.5,127.6 32.1,127.5 32.7,127.5 33.4,127.4 34.0,127.4 34.6,127.3 35.2,127.3 35.9,127.2 36.5,127.2 37.1,127.1 37.7,127.1 38.4,127.1 39.0,127.0 39.6,127.0 40.2,126.9 40.9,126.8 41.5,126.8 42.1,126.7 42.7,126.7 43.4,126.6 44.0,126.6 44.6,126.5 45.2,126.5 45.9,126.4 46.5,126.4 47.1,126.3 47.7,126.2 48.4,126.2 49.0,126.1 49.6,126.1 50.2,126.0 50.9,126.0 51.5,125.9 52.1,125.8 52.7,125.8 53.4,125.7 54.0,125.6 54.6,125.6 55.2,125.5 55.9,125.4 56.5,125.4 57.1,125.3 57.7,125.2 58.4,125.2 59.0,125.1 59.6,125.0 60.2,125.0 60.9,124.9 61.5,124.8 62.1,124.7 62.7,124.7 63.4,124.6 64.0,124.5 64.6,124.4 65.2,124.3 65.9,124.3 66.5,124.2 67.1,124.1 67.7,124.0 68.4,123.9 69.0,123.8 69.6,123.8 70.2,123.7 70.9,123.6 71.5,123.5 72.1,123.4 72.7,123.3 73.4,123.2 74.0,123.1 74.6,123.0 75.2,122.9 75.9,122.8 76.5,122.7 77.1,122.6 77.7,122.5 78.4,122.4 79.0,122.3 79.6,122.2 80.2,122.1 80.9,122.0 81.5,121.9 82.1,121.7 82.7,121.6 83.4,121.5 84.0,121.4 84.6,121.3 85.2,121.1 85.9,121.0 86.5,120.9 87.1,120.7 87.7,120.6 88.4,120.5 89.0,120.3 89.6,120.2 90.2,120.1 90.9,119.9 91.5,119.8 92.1,119.6 92.7,119.5 93.4,119.3 94.0,119.1 94.6,119.0 95.2,118.8 95.9,118.7 96.5,118.5 97.1,118.3 97.7,118.1 98.4,118.0 99.0,117.8 99.6,117.6 100.2,117.4 100.9,117.2 101.5,117.0 102.1,116.8 102.7,116.6 103.4,116.4 104.0,116.2 104.6,116.0 105.2,115.7 105.9,115.5 106.5,115.3 107.1,115.0 107.7,114.8 108.4,114.5 109.0,114.3 109.6,114.0 110.2,113.8 110.9,113.5 111.5,113.2 112.1,112.9 112.7,112.6 113.4,112.3 114.0,112.0 114.6,111.7 115.2,111.4 115.9,111.0 116.5,110.7 117.1,110.3 117.7,110.0 118.4,109.6 119.0,109.2 119.6,108.8 120.2,108.4 120.9,108.0 121.5,107.6 122.1,107.2 122.7,106.7 123.4,106.2 124.0,105.8 124.6,105.3 125.2,104.8 125.9,104.2 126.5,103.7 127.1,103.1 127.7,102.5 128.4,101.9 129.0,101.3 129.6,100.7 130.2,100.0 130.9,99.3 131.5,98.6 132.1,97.8 132.7,97.0 133.4,96.2 134.0,95.4 134.6,94.5 135.2,93.6 135.9,92.6 136.5,91.6 137.1,90.5 137.7,89.4 138.4,88.3 139.0,87.0 139.6,85.8 140.2,84.4 140.9,83.0 141.5,81.5 142.1,79.9 142.7,78.2 143.4,76.5 144.0,74.6 144.6,72.6 145.2,70.4 145.9,68.1 146.5,65.7 147.1,63.0 147.7,60.2 148.4,57.1 149.0,53.8 149.6,50.2 150.2,46.2 150.9,41.9 151.5,37.2 152.1,31.9 152.7,26.1 153.4,19.6 154.0,12.3 154.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="174.0,262.0 174.2,259.2 175.0,251.0 175.7,243.9 176.4,237.7 177.1,232.1 177.9,227.1 178.6,222.6 179.3,218.5 180.1,214.8 180.8,211.4 181.5,208.3 182.3,205.5 183.0,202.9 183.7,200.4 184.4,198.2 185.2,196.1 185.9,194.1 186.6,192.2 187.4,190.5 188.1,188.9 188.8,187.4 189.5,185.9 190.3,184.6 191.0,183.3 191.7,182.1 192.5,180.9 193.2,179.8 193.9,178.8 194.6,177.8 195.4,176.8 196.1,175.9 196.8,175.1 197.6,174.2 198.3,173.5 199.0,172.7 199.7,172.0 200.5,171.3 201.2,170.6 201.9,170.0 202.7,169.3 203.4,168.7 204.1,168.2 204.9,167.6 205.6,167.1 206.3,166.5 207.0,166.0 207.8,165.6 208.5,165.1 209.2,164.6 210.0,164.2 210.7,163.8 211.4,163.4 212.1,163.0 212.9,162.6 213.6,162.2 214.3,161.8 215.1,161.5 215.8,161.1 216.5,160.8 217.2,160.5 218.0,160.2 218.7,159.8 219.4,159.5 220.2,159.3 220.9,159.0 221.6,158.7 222.3,158.4 223.1,158.2 223.8,157.9 224.5,157.6 225.3,157.4 226.0,157.2 226.7,156.9 227.5,156.7 228.2,156.5 228.9,156.3 229.6,156.0 230.4,155.8 231.1,155.6 231.8,155.4 232.6,155.2 233.3,155.0 234.0,154.9 234.7,154.7 235.5,154.5 236.2,154.3 236.9,154.1 237.7,154.0 238.4,153.8 239.1,153.6 239.8,153.5 240.6,153.3 241.3,153.2 242.0,153.0 242.8,152.9 243.5,152.7 244.2,152.6 245.0,152.4 245.7,152.3 246.4,152.2 247.1,152.0 247.9,151.9 248.6,151.8 249.3,151.6 250.1,151.5 250.8,151.4 251.5,151.3 252.2,151.2 253.0,151.0 253.7,150.9 254.4,150.8 255.2,150.7 255.9,150.6 256.6,150.5 257.3,150.4 258.1,150.3 258.8,150.2 259.5,150.1 260.3,150.0 261.0,149.9 261.7,149.8 262.4,149.7 263.2,149.6 263.9,149.5 264.6,149.4 265.4,149.3 266.1,149.2 266.8,149.2 267.6,149.1 268.3,149.0 269.0,148.9 269.7,148.8 270.5,148.7 271.2,148.7 271.9,148.6 272.7,148.5 273.4,148.4 274.1,148.4 274.8,148.3 275.6,148.2 276.3,148.1 277.0,148.1 277.8,148.0 278.5,147.9 279.2,147.8 279.9,147.8 280.7,147.7 281.4,147.6 282.1,147.6 282.9,147.5 283.6,147.5 284.3,147.4 285.0,147.3 285.8,147.3 286.5,147.2 287.2,147.1 288.0,147.1 288.7,147.0 289.4,147.0 290.2,146.9 290.9,146.9 291.6,146.8 292.3,146.7 293.1,146.7 293.8,146.6 294.5,146.6 295.3,146.5 296.0,146.5 296.7,146.4 297.4,146.4 298.2,146.3 298.9,146.3 299.6,146.2 300.4,146.2 301.1,146.1 301.8,146.1 302.5,146.0 303.3,146.0 304.0,145.9 304.7,145.9 305.5,145.8 306.2,145.8 306.9,145.7 307.7,145.7 308.4,145.7 309.1,145.6 309.8,145.6 310.6,145.5 311.3,145.5 312.0,145.4 312.8,145.4 313.5,145.4 314.2,145.3 314.9,145.3 315.7,145.2 316.4,145.2 317.1,145.2 317.9,145.1 318.6,145.1 319.3,145.0 320.0,145.0 320.8,145.0 321.5,144.9 322.2,144.9 323.0,144.9 323.7,144.8 324.4,144.8 325.1,144.8 325.9,144.7 326.6,144.7 327.3,144.7 328.1,144.6 328.8,144.6 329.5,144.6 330.3,144.5 331.0,144.5 331.7,144.5 332.4,144.4 333.2,144.4 333.9,144.4 334.6,144.3 335.4,144.3 336.1,144.3 336.8,144.2 337.5,144.2 338.3,144.2 339.0,144.1" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="14.0" y1="137.0" x2="339.0" y2="137.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="164.0" y1="262.0" x2="164.0" y2="12.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="39.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="64.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="89.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="114.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="139.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="214.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="239.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="264.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="289.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="314.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="339.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="195.0" y="266.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="195.0" y="241.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="195.0" y="216.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="183.0" y="191.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="195.0" y="134.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="183.0" y="116.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="183.0" y="91.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="183.0" y="66.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="183.0" y="41.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="183.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="184.0" y="157.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text></svg></figure>


1. Lire les limites de $f$ en $-\infty$ et en $+\infty$.
2. Lire les limites de $f$ à gauche et à droite de $-1$.
3. Donner une équation de chaque asymptote.

::: corrige
1. $\displaystyle\lim_{x \to -\infty} f(x) = 1$ et $\displaystyle\lim_{x \to +\infty} f(x) = 1$
2. $\displaystyle\lim_{x \to -1^-} f(x) = +\infty$ et $\displaystyle\lim_{x \to -1^+} f(x) = -\infty$
3. L’asymptote horizontale a pour équation $y = 1$ et l’asymptote verticale a pour équation $x = -1$.
:::

#### Exercice Opérations {Échauffement}
Déterminer chaque limite.
1. $\displaystyle\lim_{x \to +\infty} (x^2 + 5x)$
2. $\displaystyle\lim_{x \to -\infty} (x^3 + 2x - 1)$
3. $\displaystyle\lim_{x \to -\infty} \left(4 - \frac{1}{x}\right)$
4. $\displaystyle\lim_{x \to +\infty} (2 - \sqrt{x})$
5. $\displaystyle\lim_{x \to -\infty} (\mathrm{e}^x - 6)$
6. $\displaystyle\lim_{x \to +\infty} \frac{3}{\mathrm{e}^x + 1}$

::: corrige
1. $+\infty$
2. $-\infty$
3. $4$
4. $-\infty$
5. $-6$
6. $0$, car le dénominateur tend vers $+\infty$.
:::

#### Exercice Formes indéterminées
Déterminer chaque limite.
1. $\displaystyle\lim_{x \to +\infty} (x^3 - 4x^2)$
2. $\displaystyle\lim_{x \to -\infty} (3x^2 + 7x + 1)$
3. $\displaystyle\lim_{x \to +\infty} \frac{4x - 3}{x + 5}$
4. $\displaystyle\lim_{x \to -\infty} \frac{x^2 + 1}{2x - 1}$
5. $\displaystyle\lim_{x \to -\infty} \frac{5x + 2}{x^2 - 3}$
6. $\displaystyle\lim_{x \to +\infty} \frac{1 - 6x^2}{3x^2 + x}$

::: corrige
1. $x^3\left(1 - \dfrac{4}{x}\right)$ : la limite est $+\infty$.
2. $x^2\left(3 + \dfrac{7}{x} + \dfrac{1}{x^2}\right)$ : la limite est $+\infty$.
3. $\dfrac{4 - \frac{3}{x}}{1 + \frac{5}{x}}$ : la limite est $4$.
4. $x \times \dfrac{1 + \frac{1}{x^2}}{2 - \frac{1}{x}}$ : la limite est $-\infty$.
5. $\dfrac{1}{x} \times \dfrac{5 + \frac{2}{x}}{1 - \frac{3}{x^2}}$ : la limite est $0$.
6. $\dfrac{\frac{1}{x^2} - 6}{3 + \frac{1}{x}}$ : la limite est $-2$.
:::

#### Exercice Limites en un point
Déterminer les limites à gauche et à droite.
1. $f(x) = \dfrac{1}{x - 4}$ en $4$
2. $f(x) = \dfrac{-3}{x + 2}$ en $-2$
3. $f(x) = \dfrac{2x + 1}{1 - x}$ en $1$
4. $f(x) = \dfrac{x - 7}{(x - 5)^2}$ en $5$

::: corrige
1. $\displaystyle\lim_{x \to 4^-} f(x) = -\infty$ et $\displaystyle\lim_{x \to 4^+} f(x) = +\infty$
2. $\displaystyle\lim_{x \to -2^-} f(x) = +\infty$ et $\displaystyle\lim_{x \to -2^+} f(x) = -\infty$
3. Le numérateur tend vers $3$. $1 - x > 0$ si $x < 1$. Donc $\displaystyle\lim_{x \to 1^-} f(x) = +\infty$ et $\displaystyle\lim_{x \to 1^+} f(x) = -\infty$.
4. Le numérateur tend vers $-2$ et $(x - 5)^2 > 0$ des deux côtés : les deux limites valent $-\infty$.
:::

### Niveau 2 · Composées, comparaison, exponentielle

#### Exercice Composées {Échauffement}
Déterminer chaque limite.
1. $\displaystyle\lim_{x \to +\infty} \mathrm{e}^{-3x}$
2. $\displaystyle\lim_{x \to -\infty} \mathrm{e}^{x^2}$
3. $\displaystyle\lim_{x \to +\infty} \sqrt{x^2 + 9}$
4. $\displaystyle\lim_{x \to +\infty} \mathrm{e}^{\frac{1}{x}}$
5. $\displaystyle\lim_{x \to -\infty} (1 - \mathrm{e}^x)^4$
6. $\displaystyle\lim_{x \to 0^+} \mathrm{e}^{-\frac{1}{x}}$

::: corrige
1. $-3x$ tend vers $-\infty$ : la limite est $0$.
2. $x^2$ tend vers $+\infty$ : la limite est $+\infty$.
3. $x^2 + 9$ tend vers $+\infty$ : la limite est $+\infty$.
4. $\dfrac{1}{x}$ tend vers $0$ : la limite est $\mathrm{e}^0 = 1$.
5. $1 - \mathrm{e}^x$ tend vers $1$ : la limite est $1^4 = 1$.
6. $-\dfrac{1}{x}$ tend vers $-\infty$ : la limite est $0$.
:::

#### Exercice Croissances comparées
Déterminer chaque limite.
1. $\displaystyle\lim_{x \to +\infty} \frac{\mathrm{e}^x}{x^5}$
2. $\displaystyle\lim_{x \to -\infty} (x^2 + 3)\mathrm{e}^x$
3. $\displaystyle\lim_{x \to +\infty} (\mathrm{e}^x - 10x)$
4. $\displaystyle\lim_{x \to +\infty} (2x + 1)\mathrm{e}^{-x}$
5. $\displaystyle\lim_{x \to +\infty} \frac{\mathrm{e}^x + 1}{x^2}$
6. $\displaystyle\lim_{x \to +\infty} \frac{\mathrm{e}^{x} - 4}{\mathrm{e}^{x} + 3}$

::: corrige
1. $+\infty$, par croissances comparées.
2. $x^2\mathrm{e}^x + 3\mathrm{e}^x$ : la limite est $0 + 0 = 0$.
3. $x\left(\dfrac{\mathrm{e}^x}{x} - 10\right)$ : la limite est $+\infty$.
4. $\dfrac{2x}{\mathrm{e}^x} + \dfrac{1}{\mathrm{e}^x}$ : la limite est $0$.
5. $\dfrac{\mathrm{e}^x}{x^2} + \dfrac{1}{x^2}$ : la limite est $+\infty$.
6. On factorise par $\mathrm{e}^x$ : $\dfrac{1 - 4\mathrm{e}^{-x}}{1 + 3\mathrm{e}^{-x}}$. La limite est $1$. (Ce n’est pas une croissance comparée.)
:::

#### Exercice Comparaison et gendarmes
Déterminer chaque limite.
1. $\displaystyle\lim_{x \to +\infty} \frac{\sin(x)}{x}$
2. $\displaystyle\lim_{x \to +\infty} (x + 2\cos(x))$
3. $\displaystyle\lim_{x \to -\infty} \mathrm{e}^x\cos(x)$
4. $\displaystyle\lim_{x \to -\infty} (x^3 + \sin(x))$

::: corrige
1. Pour $x > 0$, $-\dfrac{1}{x} \leqslant \dfrac{\sin(x)}{x} \leqslant \dfrac{1}{x}$. D’après le théorème des gendarmes, la limite est $0$.
2. $x + 2\cos(x) \geqslant x - 2$ : par comparaison, la limite est $+\infty$.
3. $-\mathrm{e}^x \leqslant \mathrm{e}^x\cos(x) \leqslant \mathrm{e}^x$ : la limite est $0$.
4. $x^3 + \sin(x) \leqslant x^3 + 1$ : par comparaison, la limite est $-\infty$.
:::

#### Exercice Asymptotes
Pour chaque fonction, déterminer les limites aux bornes de l’ensemble de définition, puis les équations des asymptotes.
1. $f(x) = \dfrac{3x + 1}{x - 2}$ sur $\mathbb{R} \setminus \{2\}$
2. $g(x) = 5 + \mathrm{e}^{-x}$ sur $\mathbb{R}$
3. $h(x) = \dfrac{1}{x^2 - 9}$ sur $]3 \,;\, +\infty[$

::: corrige
1. $f(x) = \dfrac{3 + \frac{1}{x}}{1 - \frac{2}{x}}$ : la limite est $3$ en $-\infty$ et en $+\infty$. En $2$, le numérateur tend vers $7$ : $\displaystyle\lim_{x \to 2^-} f(x) = -\infty$ et $\displaystyle\lim_{x \to 2^+} f(x) = +\infty$. Asymptotes : $y = 3$ et $x = 2$.
2. $\displaystyle\lim_{x \to -\infty} g(x) = +\infty$ et $\displaystyle\lim_{x \to +\infty} g(x) = 5$. Asymptote en $+\infty$ : $y = 5$.
3. Pour $x > 3$, $x^2 - 9 > 0$ : $\displaystyle\lim_{x \to 3^+} h(x) = +\infty$. De plus, $\displaystyle\lim_{x \to +\infty} h(x) = 0$. Asymptotes : $x = 3$ et $y = 0$.
:::

#### Exercice Vrai ou faux ?
$f$ est une fonction définie sur $]0 \,;\, +\infty[$. Justifier chaque réponse.
1. Si $\displaystyle\lim_{x \to +\infty} f(x) = 0$, alors l’axe des abscisses est asymptote à la courbe de $f$.
2. Si $\displaystyle\lim_{x \to 0} f(x) = 2$, alors la droite d’équation $x = 0$ est asymptote à la courbe de $f$.
3. Une courbe ne peut pas couper son asymptote horizontale.
4. Si $f(x) \leqslant \dfrac{1}{x}$ pour tout $x > 0$, alors $\displaystyle\lim_{x \to +\infty} f(x) = 0$.

::: corrige
1. Vrai : la droite d’équation $y = 0$ est l’axe des abscisses.
2. Faux : il y a une asymptote verticale en $0$ quand la limite en $0$ est **infinie**.
3. Faux : la courbe de $x \mapsto \dfrac{\sin(x)}{x}$ coupe une infinité de fois son asymptote d’équation $y = 0$.
4. Faux : $f(x) = -x$ vérifie l’inégalité et tend vers $-\infty$. Il manque une minoration pour appliquer le théorème des gendarmes.
:::

### Niveau 3 · Étudier des fonctions

#### Exercice Un quotient
$f(x) = \dfrac{2x - 5}{x + 1}$ sur $\mathbb{R} \setminus \{-1\}$.
1. Déterminer les limites de $f$ en $-\infty$, en $+\infty$ et en $-1$. Interpréter graphiquement.
2. Calculer $f'(x)$ et dresser le tableau de variations de $f$.
3. Montrer que $f(x) = 2 - \dfrac{7}{x + 1}$. En déduire la position de la courbe par rapport à son asymptote horizontale.

::: corrige
1. $f(x) = \dfrac{2 - \frac{5}{x}}{1 + \frac{1}{x}}$ : la limite est $2$ en $-\infty$ et en $+\infty$. En $-1$, le numérateur tend vers $-7$ : $\displaystyle\lim_{x \to -1^-} f(x) = +\infty$ et $\displaystyle\lim_{x \to -1^+} f(x) = -\infty$. Les asymptotes ont pour équations $y = 2$ et $x = -1$.
2. $f'(x) = \dfrac{2(x + 1) - (2x - 5)}{(x + 1)^2} = \dfrac{7}{(x+1)^2} > 0$. $f$ est strictement croissante sur $]-\infty \,;\, -1[$ et sur $]-1 \,;\, +\infty[$.

<figure class="fig"><svg viewBox="0 0 378 132" width="378" height="132" font-family="Inter"><rect x="4" y="4" width="370" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="374.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="222.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="352.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="92.0" y="107.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">2</text><line x1="220.0" y1="36.0" x2="220.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="224.0" y1="36.0" x2="224.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><text x="202.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><text x="242.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−∞</text><text x="352.0" y="76.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">2</text><line x1="106.7" y1="97.2" x2="186.2" y2="68.8" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="189.0,67.8 182.1,67.3 184.0,72.6" fill="#2F5BFF"/><line x1="255.0" y1="106.2" x2="334.5" y2="77.8" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="337.3,76.8 330.3,76.2 332.3,81.6" fill="#2F5BFF"/></svg></figure>


3. $2 - \dfrac{7}{x+1} = \dfrac{2x + 2 - 7}{x+1} = \dfrac{2x - 5}{x + 1}$. $f(x) - 2 = -\dfrac{7}{x+1}$ est positif si $x < -1$ et négatif si $x > -1$. La courbe est au-dessus de l’asymptote sur $]-\infty \,;\, -1[$ et en dessous sur $]-1 \,;\, +\infty[$.
:::

#### Exercice Une fonction avec exponentielle
$f(x) = (x + 2)\mathrm{e}^{-x}$ sur $\mathbb{R}$.
1. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.
2. Montrer que $f'(x) = (-x - 1)\mathrm{e}^{-x}$.
3. Dresser le tableau de variations complet de $f$.
4. Préciser l’asymptote à la courbe.

::: corrige
1. En $-\infty$, $x + 2$ tend vers $-\infty$ et $\mathrm{e}^{-x}$ vers $+\infty$ : la limite est $-\infty$. En $+\infty$, $f(x) = \dfrac{x}{\mathrm{e}^x} + \dfrac{2}{\mathrm{e}^x}$ : la limite est $0$, par croissances comparées.
2. $f'(x) = 1 \times \mathrm{e}^{-x} + (x + 2) \times (-\mathrm{e}^{-x}) = (1 - x - 2)\mathrm{e}^{-x} = (-x - 1)\mathrm{e}^{-x}$
3. $\mathrm{e}^{-x} > 0$, donc $f'(x)$ a le signe de $-x - 1$ : positif avant $-1$, négatif après. $f(-1) = \mathrm{e}$.

<figure class="fig"><svg viewBox="0 0 338 132" width="338" height="132" font-family="Inter"><rect x="4" y="4" width="330" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="334.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="202.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="312.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="92.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−∞</text><text x="202.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">e</text><text x="312.0" y="104.4" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><line x1="108.7" y1="108.6" x2="185.8" y2="65.1" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="188.4,63.7 181.4,64.3 184.2,69.3" fill="#2F5BFF"/><line x1="216.5" y1="61.7" x2="294.7" y2="92.6" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="297.5,93.7 292.6,88.7 290.5,94.0" fill="#2F5BFF"/></svg></figure>


4. $\displaystyle\lim_{x \to +\infty} f(x) = 0$ : l’axe des abscisses est asymptote à la courbe en $+\infty$.
:::

#### Exercice Associer
Associer à chaque fonction ses limites en $-\infty$ et en $+\infty$.
1. $f(x) = x\mathrm{e}^x$
2. $g(x) = \dfrac{\mathrm{e}^x}{\mathrm{e}^x + 1}$
3. $h(x) = \mathrm{e}^x + \mathrm{e}^{-x}$
4. $k(x) = \mathrm{e}^{-x^2}$

Limites proposées : A. $+\infty$ et $+\infty$ ; B. $0$ et $0$ ; C. $0$ et $+\infty$ ; D. $0$ et $1$.

::: corrige
1. $f$ : réponse C. En $-\infty$, c’est une croissance comparée.
2. $g$ : réponse D. En $+\infty$, $g(x) = \dfrac{1}{1 + \mathrm{e}^{-x}}$ tend vers $1$.
3. $h$ : réponse A.
4. $k$ : réponse B, car $-x^2$ tend vers $-\infty$ des deux côtés.
:::

#### Exercice Démontrer une croissance comparée
On veut démontrer que $\displaystyle\lim_{x \to +\infty} \frac{\mathrm{e}^x}{x^2} = +\infty$ sans utiliser le théorème du cours. On pose, pour tout réel $x \geqslant 0$, $f(x) = \mathrm{e}^x - 1 - x - \dfrac{x^2}{2}$ et $g(x) = \mathrm{e}^x - 1 - x - \dfrac{x^2}{2} - \dfrac{x^3}{6}$.
1. Calculer $f'(x)$. On rappelle que $\mathrm{e}^x \geqslant x + 1$. En déduire que $f(x) \geqslant 0$ pour tout $x \geqslant 0$.
2. Calculer $g'(x)$. En déduire que $\mathrm{e}^x \geqslant \dfrac{x^3}{6}$ pour tout $x \geqslant 0$.
3. Conclure.

::: corrige
1. $f'(x) = \mathrm{e}^x - 1 - x \geqslant 0$ : $f$ est croissante sur $[0 \,;\, +\infty[$. Comme $f(0) = 0$, $f(x) \geqslant 0$.
2. $g'(x) = \mathrm{e}^x - 1 - x - \dfrac{x^2}{2} = f(x) \geqslant 0$ : $g$ est croissante et $g(0) = 0$, donc $g(x) \geqslant 0$. Ainsi $\mathrm{e}^x \geqslant 1 + x + \dfrac{x^2}{2} + \dfrac{x^3}{6} \geqslant \dfrac{x^3}{6}$.
3. Pour $x > 0$, $\dfrac{\mathrm{e}^x}{x^2} \geqslant \dfrac{x}{6}$, qui tend vers $+\infty$. Par comparaison, $\displaystyle\lim_{x \to +\infty} \frac{\mathrm{e}^x}{x^2} = +\infty$.
:::

### Niveau 4 · Problèmes

#### Exercice La rumeur {Bac}
La proportion d’élèves d’un lycée qui connaissent une rumeur, $t$ heures après son départ, est modélisée sur $[0 \,;\, +\infty[$ par $p(t) = \dfrac{1}{1 + 9\mathrm{e}^{-0{,}5t}}$.
1. Calculer $p(0)$ et interpréter.
2. Déterminer la limite de $p$ en $+\infty$. Interpréter dans le contexte, puis graphiquement.
3. On admet que $p$ est dérivable et que $p'(t) = \dfrac{4{,}5\mathrm{e}^{-0{,}5t}}{(1 + 9\mathrm{e}^{-0{,}5t})^2}$. En déduire le sens de variation de $p$.
4. À la calculatrice, déterminer au bout de combien d’heures entières plus de $90$ % des élèves connaissent la rumeur.

::: corrige
1. $p(0) = \dfrac{1}{1 + 9} = 0{,}1$ : au départ, $10$ % des élèves connaissent la rumeur.
2. $-0{,}5t$ tend vers $-\infty$, donc $\mathrm{e}^{-0{,}5t}$ tend vers $0$ et $p(t)$ tend vers $1$. À long terme, presque tous les élèves connaissent la rumeur. La droite d’équation $y = 1$ est asymptote à la courbe en $+\infty$.
3. L’exponentielle et le carré sont strictement positifs, donc $p'(t) > 0$ : $p$ est strictement croissante.
4. $p(8) \approx 0{,}858$ et $p(9) \approx 0{,}909$ : au bout de $9$ heures.
:::

#### Exercice Une concentration
La concentration d’un médicament dans le sang, en mg/L, $t$ heures après la prise, est modélisée par $C(t) = 6t\mathrm{e}^{-t}$ sur $[0 \,;\, +\infty[$.
1. Déterminer la limite de $C$ en $+\infty$ et interpréter.
2. Étudier les variations de $C$. Quelle est la concentration maximale, au centième près ? Quand est-elle atteinte ?
3. Montrer que $C(t) \leqslant 6t$ pour tout $t \geqslant 0$.

::: corrige
1. $C(t) = \dfrac{6t}{\mathrm{e}^t}$ : par croissances comparées, la limite est $0$. À long terme, le médicament disparaît du sang.
2. $C'(t) = 6\mathrm{e}^{-t} - 6t\mathrm{e}^{-t} = 6(1 - t)\mathrm{e}^{-t}$, qui a le signe de $1 - t$. $C$ est croissante sur $[0 \,;\, 1]$, puis décroissante sur $[1 \,;\, +\infty[$. Le maximum est $C(1) = \dfrac{6}{\mathrm{e}} \approx 2{,}21$ mg/L, atteint au bout d’une heure.
3. Pour $t \geqslant 0$, $-t \leqslant 0$, donc $\mathrm{e}^{-t} \leqslant 1$. Comme $6t \geqslant 0$, $C(t) \leqslant 6t$.
:::

#### Exercice Coût moyen
Une entreprise fabrique $x$ centaines d’objets, avec $x > 0$. Le coût moyen d’un objet, en euros, est $C(x) = \dfrac{x^2 + 4x + 9}{x}$.
1. Déterminer la limite de $C$ en $0$ et en $+\infty$. Interpréter la limite en $0$ graphiquement.
2. Montrer que $C'(x) = \dfrac{(x - 3)(x + 3)}{x^2}$.
3. Dresser le tableau de variations de $C$ sur $]0 \,;\, +\infty[$. Combien d’objets faut-il fabriquer pour que le coût moyen soit minimal ?

::: corrige
1. En $0$, le numérateur tend vers $9$ et le dénominateur vers $0$ en restant positif : la limite est $+\infty$. En $+\infty$, $C(x) = x + 4 + \dfrac{9}{x}$ : la limite est $+\infty$. L’axe des ordonnées est asymptote verticale à la courbe.
2. $C(x) = x + 4 + \dfrac{9}{x}$, donc $C'(x) = 1 - \dfrac{9}{x^2} = \dfrac{x^2 - 9}{x^2} = \dfrac{(x-3)(x+3)}{x^2}$.
3. Pour $x > 0$, $C'(x)$ a le signe de $x - 3$. $C(3) = 3 + 4 + 3 = 10$.

<figure class="fig"><svg viewBox="0 0 358 132" width="358" height="132" font-family="Inter"><rect x="4" y="4" width="350" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="354.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">C</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="212.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">3</text><text x="332.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><line x1="90.0" y1="36.0" x2="90.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="94.0" y1="36.0" x2="94.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><text x="112.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><text x="212.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">10</text><text x="332.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><line x1="123.1" y1="72.1" x2="192.3" y2="107.8" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="194.9,109.2 190.6,103.7 188.0,108.8" fill="#2F5BFF"/><line x1="229.1" y1="109.2" x2="312.3" y2="66.2" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="314.9,64.8 308.0,65.2 310.6,70.3" fill="#2F5BFF"/></svg></figure>


Il faut fabriquer $300$ objets. Le coût moyen est alors de $10$ € par objet.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Déterminer chaque limite.
   a. $\displaystyle\lim_{x \to -\infty} (2x^3 - x^2 + 1)$
   b. $\displaystyle\lim_{x \to +\infty} \frac{x - 3\mathrm{e}^x}{\mathrm{e}^x}$
   c. $\displaystyle\lim_{x \to 4^+} \frac{1 - x}{x - 4}$
   d. $\displaystyle\lim_{x \to +\infty} \frac{\cos(x)}{x^2}$
2. $f(x) = \dfrac{4x}{x - 2}$ sur $]2 \,;\, +\infty[$. Déterminer les limites de $f$ aux bornes de l’intervalle, puis les équations de ses asymptotes.
3. $g(x) = x^2\mathrm{e}^x$ sur $\mathbb{R}$. Déterminer les limites de $g$, calculer $g'(x)$ et dresser le tableau de variations.

::: corrige
1. a. $x^3\left(2 - \dfrac{1}{x} + \dfrac{1}{x^3}\right)$ : la limite est $-\infty$.
   b. $\dfrac{x}{\mathrm{e}^x} - 3$ : la limite est $-3$.
   c. Le numérateur tend vers $-3$ et le dénominateur vers $0$ en restant positif : la limite est $-\infty$.
   d. Pour $x > 0$, $-\dfrac{1}{x^2} \leqslant \dfrac{\cos(x)}{x^2} \leqslant \dfrac{1}{x^2}$ : la limite est $0$.
2. En $2$, le numérateur tend vers $8$ et $x - 2 > 0$ : la limite est $+\infty$. En $+\infty$, $f(x) = \dfrac{4}{1 - \frac{2}{x}}$ : la limite est $4$. Asymptotes : $x = 2$ et $y = 4$.
3. $\displaystyle\lim_{x \to -\infty} g(x) = 0$ par croissances comparées et $\displaystyle\lim_{x \to +\infty} g(x) = +\infty$. $g'(x) = 2x\mathrm{e}^x + x^2\mathrm{e}^x = x(x + 2)\mathrm{e}^x$, qui a le signe de $x(x+2)$. $g(-2) = \dfrac{4}{\mathrm{e}^2}$ et $g(0) = 0$.

<figure class="fig"><svg viewBox="0 0 406 132" width="406" height="132" font-family="Inter"><rect x="4" y="4" width="398" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="402.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">g</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="188.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−2</text><text x="284.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="380.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="92.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="188.0" y="79.6" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">4e⁻²</text><text x="284.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="380.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><line x1="106.2" y1="111.6" x2="161.2" y2="86.7" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="163.9,85.5 156.9,85.5 159.3,90.7" fill="#2F5BFF"/><line x1="212.1" y1="85.5" x2="267.1" y2="110.3" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="269.8,111.6 265.1,106.3 262.8,111.5" fill="#2F5BFF"/><line x1="297.1" y1="109.5" x2="361.4" y2="68.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="363.9,66.4 357.0,67.5 360.1,72.3" fill="#2F5BFF"/></svg></figure>

:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Démontrer que $\displaystyle\lim_{x \to +\infty} \mathrm{e}^x = +\infty$. On admet que $\mathrm{e}^x \geqslant x + 1$ pour tout réel $x$.
2. Déterminer chaque limite.
   a. $\displaystyle\lim_{x \to +\infty} \frac{3x^2 - 2}{x^2 + 4x}$
   b. $\displaystyle\lim_{x \to -\infty} \mathrm{e}^{2x + 5}$
   c. $\displaystyle\lim_{x \to +\infty} (x^3 - \mathrm{e}^x)$
3. $f(x) = \dfrac{\mathrm{e}^x}{x}$ sur $]0 \,;\, +\infty[$.
   a. Déterminer les limites de $f$ en $0$ et en $+\infty$.
   b. Montrer que $f'(x) = \dfrac{(x - 1)\mathrm{e}^x}{x^2}$ et dresser le tableau de variations de $f$.

::: corrige
1. $\displaystyle\lim_{x \to +\infty} (x + 1) = +\infty$ et $\mathrm{e}^x \geqslant x + 1$ : par comparaison, $\displaystyle\lim_{x \to +\infty} \mathrm{e}^x = +\infty$.
2. a. $\dfrac{3 - \frac{2}{x^2}}{1 + \frac{4}{x}}$ : la limite est $3$.
   b. $2x + 5$ tend vers $-\infty$ : la limite est $0$.
   c. $\mathrm{e}^x\left(\dfrac{x^3}{\mathrm{e}^x} - 1\right)$ : la parenthèse tend vers $-1$, donc la limite est $-\infty$.
3. a. En $0$, $\mathrm{e}^x$ tend vers $1$ et $x$ vers $0$ en restant positif : la limite est $+\infty$. En $+\infty$, la limite est $+\infty$ par croissances comparées.
   b. $f'(x) = \dfrac{\mathrm{e}^x \times x - \mathrm{e}^x \times 1}{x^2} = \dfrac{(x - 1)\mathrm{e}^x}{x^2}$, qui a le signe de $x - 1$. $f(1) = \mathrm{e}$.

<figure class="fig"><svg viewBox="0 0 358 132" width="358" height="132" font-family="Inter"><rect x="4" y="4" width="350" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="354.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="212.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">1</text><text x="332.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><line x1="90.0" y1="36.0" x2="90.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="94.0" y1="36.0" x2="94.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><text x="112.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><text x="212.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">e</text><text x="332.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><line x1="123.1" y1="72.1" x2="195.5" y2="109.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="198.1,110.8 193.8,105.4 191.2,110.4" fill="#2F5BFF"/><line x1="225.9" y1="110.8" x2="312.3" y2="66.2" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="314.9,64.8 308.0,65.2 310.6,70.3" fill="#2F5BFF"/></svg></figure>

:::

#### Exercice Défi : une asymptote oblique {Approfondissement}
$f(x) = \dfrac{x^2 + 2x + 3}{x + 1}$ sur $]-1 \,;\, +\infty[$.
1. Déterminer les limites de $f$ en $-1$ et en $+\infty$.
2. Déterminer les réels $a$, $b$ et $c$ tels que, pour tout $x > -1$, $f(x) = ax + b + \dfrac{c}{x + 1}$.
3. Montrer que $\displaystyle\lim_{x \to +\infty} [f(x) - (x + 1)] = 0$. Que peut-on dire de la courbe de $f$ et de la droite d’équation $y = x + 1$ ?
4. Étudier la position de la courbe par rapport à cette droite.

::: corrige
1. En $-1$, le numérateur tend vers $2$ et $x + 1 > 0$ : la limite est $+\infty$. En $+\infty$, $f(x) = x \times \dfrac{1 + \frac{2}{x} + \frac{3}{x^2}}{1 + \frac{1}{x}}$ : la limite est $+\infty$.
2. $x^2 + 2x + 3 = (x + 1)^2 + 2$, donc $f(x) = x + 1 + \dfrac{2}{x + 1}$ : $a = 1$, $b = 1$ et $c = 2$.
3. $f(x) - (x + 1) = \dfrac{2}{x + 1}$, qui tend vers $0$. La courbe se rapproche autant que l’on veut de la droite : on dit que cette droite est une **asymptote oblique**.
4. $\dfrac{2}{x+1} > 0$ sur $]-1 \,;\, +\infty[$ : la courbe est toujours au-dessus de la droite.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Calcul de limites, série 1
Déterminer la limite.
1. $\displaystyle\lim_{x \to -4^+} \dfrac{-1}{x + 4}$
2. $\displaystyle\lim_{x \to -\infty} \dfrac{x - 8}{6x + 3}$
3. $\displaystyle\lim_{x \to -\infty} \dfrac{-4x^2 + 5x + 1}{5x + 1}$
4. $\displaystyle\lim_{x \to +\infty} \dfrac{6x - 3}{4x + 6}$
5. $\displaystyle\lim_{x \to +\infty} (7x^3 + x + 1)$
6. $\displaystyle\lim_{x \to -\infty} \dfrac{-5x - 7}{4x + 1}$
7. $\displaystyle\lim_{x \to -4^-} \dfrac{1}{x + 4}$
8. $\displaystyle\lim_{x \to -\infty} \dfrac{2x - 1}{2x + 9}$
9. $\displaystyle\lim_{x \to 1^+} \dfrac{4}{x - 1}$
10. $\displaystyle\lim_{x \to -\infty} \dfrac{5x - 6}{x + 4}$

::: corrige
1. $-\infty$
2. $\dfrac{1}{6}$
3. $+\infty$
4. $\dfrac{3}{2}$
5. $+\infty$
6. $-\dfrac{5}{4}$
7. $-\infty$
8. $1$
9. $+\infty$
10. $5$
:::

#### Exercice Calcul de limites, série 2
Déterminer la limite.
1. $\displaystyle\lim_{x \to -\infty} \dfrac{-3x - 9}{3x + 7}$
2. $\displaystyle\lim_{x \to -\infty} x^3\mathrm{e}^x$
3. $\displaystyle\lim_{x \to -\infty} (-2x^3 + x + 8)$
4. $\displaystyle\lim_{x \to -\infty} (-5x^3 - 2x + 7)$
5. $\displaystyle\lim_{x \to +\infty} (3\mathrm{e}^{-4x} - 8)$
6. $\displaystyle\lim_{x \to +\infty} x^3\mathrm{e}^x$
7. $\displaystyle\lim_{x \to 3^+} \dfrac{4}{x - 3}$
8. $\displaystyle\lim_{x \to -\infty} x^4\mathrm{e}^x$
9. $\displaystyle\lim_{x \to +\infty} \dfrac{x^2 - 8x + 4}{5x + 4}$
10. $\displaystyle\lim_{x \to +\infty} \dfrac{2x^2 + 4x + 7}{4x + 7}$

::: corrige
1. $-1$
2. $0$
3. $+\infty$
4. $+\infty$
5. $-8$
6. $+\infty$
7. $+\infty$
8. $0$
9. $+\infty$
10. $+\infty$
:::
