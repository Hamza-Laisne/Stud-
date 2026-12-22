---
titre: Fonctions sinus et cosinus
niveau: Terminale spécialité
matiere: maths
numero: 7
objectifs: Connaître les courbes de sinus et de cosinus | Résoudre des équations et des inéquations | Dériver des fonctions avec sinus et cosinus | Étudier une fonction trigonométrique
---

## Le cours

### 1. Rappels

$x$ est un réel et $M$ est son image sur le cercle trigonométrique : $M(\cos x \,;\, \sin x)$.

| $x$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ |
|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| $\cos x$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ | $-1$ |
| $\sin x$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ | $0$ |

::: prop
Pour tout réel $x$ :
- **Périodicité** : $\cos(x + 2\pi) = \cos x$ et $\sin(x + 2\pi) = \sin x$. Les fonctions cosinus et sinus sont périodiques de période $2\pi$.
- **Parité** : $\cos(-x) = \cos x$ et $\sin(-x) = -\sin x$. La fonction cosinus est paire et la fonction sinus est impaire.
- $\cos^2 x + \sin^2 x = 1$, avec $-1 \leqslant \cos x \leqslant 1$ et $-1 \leqslant \sin x \leqslant 1$.
:::

### 2. Dérivées et variations

::: thm
Les fonctions sinus et cosinus sont dérivables sur $\mathbb{R}$. Pour tout réel $x$ :
$$\sin'(x) = \cos x \qquad\qquad \cos'(x) = -\sin x$$
Si $u$ est dérivable, $(\sin(u))' = u'\cos(u)$ et $(\cos(u))' = -u'\sin(u)$.
:::

::: attention
Le signe « moins » apparaît quand on dérive le **cosinus**, pas quand on dérive le sinus.
:::

Sur $[-\pi \,;\, \pi]$, on étudie le signe de chaque dérivée avec le cercle trigonométrique.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 284 132" width="274" height="127" font-family="Inter"><rect x="4" y="4" width="276" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="52.0" y1="4.0" x2="52.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="280.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="28.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="28.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">cos</text><text x="74.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−π</text><text x="166.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="258.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">π</text><text x="74.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1</text><text x="166.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><text x="258.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1</text><line x1="89.5" y1="107.5" x2="151.7" y2="65.7" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="154.2,64.0 147.3,65.2 150.4,69.9" fill="#2F5BFF"/><line x1="177.8" y1="64.0" x2="240.0" y2="105.8" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="242.5,107.5 238.7,101.6 235.6,106.3" fill="#2F5BFF"/></svg></figure><figure class="fig"><svg viewBox="0 0 322 132" width="310" height="127" font-family="Inter"><rect x="4" y="4" width="314" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="52.0" y1="4.0" x2="52.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="318.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="28.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="28.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">sin</text><text x="74.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−π</text><text x="142.3" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−</text><text x="152.5" y="18.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">π</text><line x1="147.3" y1="21.0" x2="157.7" y2="21.0" stroke="#0A0F1F" stroke-width="1.1"/><text x="152.5" y="33.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">2</text><text x="222.0" y="18.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">π</text><line x1="216.8" y1="21.0" x2="227.2" y2="21.0" stroke="#0A0F1F" stroke-width="1.1"/><text x="222.0" y="33.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">2</text><text x="296.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">π</text><text x="74.0" y="92.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="148.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1</text><text x="222.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><text x="296.0" y="92.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><line x1="86.3" y1="92.2" x2="129.2" y2="110.1" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="132.0,111.3 127.2,106.2 125.0,111.5" fill="#2F5BFF"/><line x1="162.6" y1="105.8" x2="208.2" y2="67.6" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="210.5,65.7 203.7,67.6 207.4,72.0" fill="#2F5BFF"/><line x1="234.3" y1="61.2" x2="280.9" y2="80.7" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="283.7,81.8 278.9,76.7 276.7,82.0" fill="#2F5BFF"/></svg></figure></div>


On obtient les courbes entières par périodicité.

<figure class="fig"><svg viewBox="0 0 560 128" width="560" height="128" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="80.0" y1="12.0" x2="80.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="146.0" y1="12.0" x2="146.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="212.0" y1="12.0" x2="212.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="278.0" y1="12.0" x2="278.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="344.0" y1="12.0" x2="344.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="410.0" y1="12.0" x2="410.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="476.0" y1="12.0" x2="476.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="542.0" y1="12.0" x2="542.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="104.0" x2="542.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="58.0" x2="542.0" y2="58.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="542.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="58.0" x2="551.0" y2="58.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="278.0" y1="104.0" x2="278.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M546.0 54.0L552.0 58.0L546.0 62.0M274.0 8.0L278.0 2.0L282.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,12.0 16.2,12.1 18.4,12.3 20.6,12.6 22.8,13.0 25.0,13.6 27.2,14.3 29.4,15.1 31.6,16.0 33.8,17.0 36.0,18.2 38.2,19.4 40.4,20.8 42.6,22.3 44.8,23.8 47.0,25.5 49.2,27.2 51.4,29.1 53.6,31.0 55.8,32.9 58.0,35.0 60.2,37.1 62.4,39.3 64.6,41.5 66.8,43.8 69.0,46.1 71.2,48.4 73.4,50.8 75.6,53.2 77.8,55.6 80.0,58.0 82.2,60.4 84.4,62.8 86.6,65.2 88.8,67.6 91.0,69.9 93.2,72.2 95.4,74.5 97.6,76.7 99.8,78.9 102.0,81.0 104.2,83.1 106.4,85.0 108.6,86.9 110.8,88.8 113.0,90.5 115.2,92.2 117.4,93.7 119.6,95.2 121.8,96.6 124.0,97.8 126.2,99.0 128.4,100.0 130.6,100.9 132.8,101.7 135.0,102.4 137.2,103.0 139.4,103.4 141.6,103.7 143.8,103.9 146.0,104.0 148.2,103.9 150.4,103.7 152.6,103.4 154.8,103.0 157.0,102.4 159.2,101.7 161.4,100.9 163.6,100.0 165.8,99.0 168.0,97.8 170.2,96.6 172.4,95.2 174.6,93.7 176.8,92.2 179.0,90.5 181.2,88.8 183.4,86.9 185.6,85.0 187.8,83.1 190.0,81.0 192.2,78.9 194.4,76.7 196.6,74.5 198.8,72.2 201.0,69.9 203.2,67.6 205.4,65.2 207.6,62.8 209.8,60.4 212.0,58.0 214.2,55.6 216.4,53.2 218.6,50.8 220.8,48.4 223.0,46.1 225.2,43.8 227.4,41.5 229.6,39.3 231.8,37.1 234.0,35.0 236.2,32.9 238.4,31.0 240.6,29.1 242.8,27.2 245.0,25.5 247.2,23.8 249.4,22.3 251.6,20.8 253.8,19.4 256.0,18.2 258.2,17.0 260.4,16.0 262.6,15.1 264.8,14.3 267.0,13.6 269.2,13.0 271.4,12.6 273.6,12.3 275.8,12.1 278.0,12.0 280.2,12.1 282.4,12.3 284.6,12.6 286.8,13.0 289.0,13.6 291.2,14.3 293.4,15.1 295.6,16.0 297.8,17.0 300.0,18.2 302.2,19.4 304.4,20.8 306.6,22.3 308.8,23.8 311.0,25.5 313.2,27.2 315.4,29.1 317.6,31.0 319.8,32.9 322.0,35.0 324.2,37.1 326.4,39.3 328.6,41.5 330.8,43.8 333.0,46.1 335.2,48.4 337.4,50.8 339.6,53.2 341.8,55.6 344.0,58.0 346.2,60.4 348.4,62.8 350.6,65.2 352.8,67.6 355.0,69.9 357.2,72.2 359.4,74.5 361.6,76.7 363.8,78.9 366.0,81.0 368.2,83.1 370.4,85.0 372.6,86.9 374.8,88.8 377.0,90.5 379.2,92.2 381.4,93.7 383.6,95.2 385.8,96.6 388.0,97.8 390.2,99.0 392.4,100.0 394.6,100.9 396.8,101.7 399.0,102.4 401.2,103.0 403.4,103.4 405.6,103.7 407.8,103.9 410.0,104.0 412.2,103.9 414.4,103.7 416.6,103.4 418.8,103.0 421.0,102.4 423.2,101.7 425.4,100.9 427.6,100.0 429.8,99.0 432.0,97.8 434.2,96.6 436.4,95.2 438.6,93.7 440.8,92.2 443.0,90.5 445.2,88.8 447.4,86.9 449.6,85.0 451.8,83.1 454.0,81.0 456.2,78.9 458.4,76.7 460.6,74.5 462.8,72.2 465.0,69.9 467.2,67.6 469.4,65.2 471.6,62.8 473.8,60.4 476.0,58.0 478.2,55.6 480.4,53.2 482.6,50.8 484.8,48.4 487.0,46.1 489.2,43.8 491.4,41.5 493.6,39.3 495.8,37.1 498.0,35.0 500.2,32.9 502.4,31.0 504.6,29.1 506.8,27.2 509.0,25.5 511.2,23.8 513.4,22.3 515.6,20.8 517.8,19.4 520.0,18.2 522.2,17.0 524.4,16.0 526.6,15.1 528.8,14.3 531.0,13.6 533.2,13.0 535.4,12.6 537.6,12.3 539.8,12.1 542.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="14.0,58.0 16.2,55.6 18.4,53.2 20.6,50.8 22.8,48.4 25.0,46.1 27.2,43.8 29.4,41.5 31.6,39.3 33.8,37.1 36.0,35.0 38.2,32.9 40.4,31.0 42.6,29.1 44.8,27.2 47.0,25.5 49.2,23.8 51.4,22.3 53.6,20.8 55.8,19.4 58.0,18.2 60.2,17.0 62.4,16.0 64.6,15.1 66.8,14.3 69.0,13.6 71.2,13.0 73.4,12.6 75.6,12.3 77.8,12.1 80.0,12.0 82.2,12.1 84.4,12.3 86.6,12.6 88.8,13.0 91.0,13.6 93.2,14.3 95.4,15.1 97.6,16.0 99.8,17.0 102.0,18.2 104.2,19.4 106.4,20.8 108.6,22.3 110.8,23.8 113.0,25.5 115.2,27.2 117.4,29.1 119.6,31.0 121.8,32.9 124.0,35.0 126.2,37.1 128.4,39.3 130.6,41.5 132.8,43.8 135.0,46.1 137.2,48.4 139.4,50.8 141.6,53.2 143.8,55.6 146.0,58.0 148.2,60.4 150.4,62.8 152.6,65.2 154.8,67.6 157.0,69.9 159.2,72.2 161.4,74.5 163.6,76.7 165.8,78.9 168.0,81.0 170.2,83.1 172.4,85.0 174.6,86.9 176.8,88.8 179.0,90.5 181.2,92.2 183.4,93.7 185.6,95.2 187.8,96.6 190.0,97.8 192.2,99.0 194.4,100.0 196.6,100.9 198.8,101.7 201.0,102.4 203.2,103.0 205.4,103.4 207.6,103.7 209.8,103.9 212.0,104.0 214.2,103.9 216.4,103.7 218.6,103.4 220.8,103.0 223.0,102.4 225.2,101.7 227.4,100.9 229.6,100.0 231.8,99.0 234.0,97.8 236.2,96.6 238.4,95.2 240.6,93.7 242.8,92.2 245.0,90.5 247.2,88.8 249.4,86.9 251.6,85.0 253.8,83.1 256.0,81.0 258.2,78.9 260.4,76.7 262.6,74.5 264.8,72.2 267.0,69.9 269.2,67.6 271.4,65.2 273.6,62.8 275.8,60.4 278.0,58.0 280.2,55.6 282.4,53.2 284.6,50.8 286.8,48.4 289.0,46.1 291.2,43.8 293.4,41.5 295.6,39.3 297.8,37.1 300.0,35.0 302.2,32.9 304.4,31.0 306.6,29.1 308.8,27.2 311.0,25.5 313.2,23.8 315.4,22.3 317.6,20.8 319.8,19.4 322.0,18.2 324.2,17.0 326.4,16.0 328.6,15.1 330.8,14.3 333.0,13.6 335.2,13.0 337.4,12.6 339.6,12.3 341.8,12.1 344.0,12.0 346.2,12.1 348.4,12.3 350.6,12.6 352.8,13.0 355.0,13.6 357.2,14.3 359.4,15.1 361.6,16.0 363.8,17.0 366.0,18.2 368.2,19.4 370.4,20.8 372.6,22.3 374.8,23.8 377.0,25.5 379.2,27.2 381.4,29.1 383.6,31.0 385.8,32.9 388.0,35.0 390.2,37.1 392.4,39.3 394.6,41.5 396.8,43.8 399.0,46.1 401.2,48.4 403.4,50.8 405.6,53.2 407.8,55.6 410.0,58.0 412.2,60.4 414.4,62.8 416.6,65.2 418.8,67.6 421.0,69.9 423.2,72.2 425.4,74.5 427.6,76.7 429.8,78.9 432.0,81.0 434.2,83.1 436.4,85.0 438.6,86.9 440.8,88.8 443.0,90.5 445.2,92.2 447.4,93.7 449.6,95.2 451.8,96.6 454.0,97.8 456.2,99.0 458.4,100.0 460.6,100.9 462.8,101.7 465.0,102.4 467.2,103.0 469.4,103.4 471.6,103.7 473.8,103.9 476.0,104.0 478.2,103.9 480.4,103.7 482.6,103.4 484.8,103.0 487.0,102.4 489.2,101.7 491.4,100.9 493.6,100.0 495.8,99.0 498.0,97.8 500.2,96.6 502.4,95.2 504.6,93.7 506.8,92.2 509.0,90.5 511.2,88.8 513.4,86.9 515.6,85.0 517.8,83.1 520.0,81.0 522.2,78.9 524.4,76.7 526.6,74.5 528.8,72.2 531.0,69.9 533.2,67.6 535.4,65.2 537.6,62.8 539.8,60.4 542.0,58.0" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2π</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="64.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3π/2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="142.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−π</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="225.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−π/2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="337.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">π/2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="406.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">π</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="489.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3π/2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="546.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2π</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="272.0" y="108.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="284.0" y="9.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="284.0" y="72.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="221.3" y="24.3" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">cos</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="393.5" y="25.2" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">sin</text></svg><figcaption>Les courbes des fonctions cosinus et sinus, appelées sinusoïdes</figcaption></figure>


- La courbe du cosinus est symétrique par rapport à l’axe des ordonnées (fonction paire).
- La courbe du sinus est symétrique par rapport à l’origine (fonction impaire).

::: exemple
$f(x) = \cos(3x - 1)$ et $g(x) = x\sin x$.
- $f$ est de la forme $\cos(u)$, avec $u(x) = 3x - 1$ : $f'(x) = -3\sin(3x - 1)$.
- $g$ est un produit : $g'(x) = 1 \times \sin x + x \times \cos x = \sin x + x\cos x$.
:::

### 3. Une limite importante

::: prop
$$\lim_{x \to 0} \frac{\sin x}{x} = 1$$
:::

::: exemple Démonstration
$\dfrac{\sin x}{x} = \dfrac{\sin x - \sin 0}{x - 0}$ est le taux de variation du sinus entre $0$ et $x$. Il tend vers $\sin'(0) = \cos 0 = 1$.
:::

::: attention
En $+\infty$ et en $-\infty$, les fonctions sinus et cosinus n’ont pas de limite : elles oscillent sans fin entre $-1$ et $1$.
:::

### 4. Équations et inéquations

::: methode Résoudre $\cos x = a$ sur $[-\pi \,;\, \pi]$
Exemple : $\cos x = \dfrac{1}{2}$.
1. Sur le cercle, on place les points d’**abscisse** $\dfrac{1}{2}$ : il y en a deux, symétriques par rapport à l’axe des abscisses.
2. On connaît une solution : $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$. L’autre est $-\dfrac{\pi}{3}$.
3. $S = \left\{-\dfrac{\pi}{3} \,;\, \dfrac{\pi}{3}\right\}$.

Pour $\sin x = a$, on place les points d’**ordonnée** $a$. Ils sont symétriques par rapport à l’axe des ordonnées : si $\alpha$ est une solution, l’autre est $\pi - \alpha$ (à $2\pi$ près).
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 260 262" width="260" height="262" font-family="Inter"><line x1="23.6" y1="134.0" x2="231.8" y2="134.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="234.8,134.0 228.4,131.1 228.4,136.9" fill="#0A0F1F"/><line x1="126.0" y1="236.4" x2="126.0" y2="28.2" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="126.0,25.2 123.1,31.6 128.9,31.6" fill="#0A0F1F"/><circle cx="126.0" cy="134.0" r="80" fill="none" stroke="#0A0F1F" stroke-width="1.7"/><path d="M166.0 64.7A80 80 0 1 0 166.0 203.3" fill="none" stroke="#FF5A4E" stroke-width="3.6"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="116.0" y="149.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="216.0" y="149.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">I</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="116.0" y="48.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">J</text><circle cx="166.0" cy="64.7" r="3.6" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="178.0" y="41.9" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">π</text><line x1="172.8" y1="44.9" x2="183.2" y2="44.9" stroke="#0A0F1F" stroke-width="1.1"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="178.0" y="57.4" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">3</text><circle cx="166.0" cy="203.3" r="3.6" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="174.7" y="233.2" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">−</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="184.9" y="226.2" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">π</text><line x1="179.7" y1="229.2" x2="190.1" y2="229.2" stroke="#0A0F1F" stroke-width="1.1"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="184.9" y="241.7" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">3</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="180.4" y="150.2" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="700">1</text><line x1="175.2" y1="153.2" x2="185.6" y2="153.2" stroke="#FF5A4E" stroke-width="1.1"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="180.4" y="165.7" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="700">2</text><line x1="168.0" y1="47.0" x2="168.0" y2="193.0" stroke="#FF5A4E" stroke-width="1.5" stroke-dasharray="5 4"/></svg><figcaption>En rouge : cos x ⩽ 1/2</figcaption></figure><figure class="fig"><svg viewBox="0 0 260 262" width="260" height="262" font-family="Inter"><line x1="23.6" y1="134.0" x2="231.8" y2="134.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="234.8,134.0 228.4,131.1 228.4,136.9" fill="#0A0F1F"/><line x1="126.0" y1="236.4" x2="126.0" y2="28.2" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="126.0,25.2 123.1,31.6 128.9,31.6" fill="#0A0F1F"/><circle cx="126.0" cy="134.0" r="80" fill="none" stroke="#0A0F1F" stroke-width="1.7"/><path d="M195.3 94.0A80 80 0 0 0 56.7 94.0" fill="none" stroke="#FF5A4E" stroke-width="3.6"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="116.0" y="149.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="216.0" y="149.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">I</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="116.0" y="48.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">J</text><circle cx="195.3" cy="94.0" r="3.6" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="216.1" y="80.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">π</text><line x1="210.9" y1="83.0" x2="221.3" y2="83.0" stroke="#0A0F1F" stroke-width="1.1"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="216.1" y="95.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">6</text><circle cx="56.7" cy="94.0" r="3.6" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="30.4" y="76.8" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">5π</text><line x1="21.5" y1="79.8" x2="39.3" y2="79.8" stroke="#0A0F1F" stroke-width="1.1"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="30.4" y="92.3" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">6</text><line x1="50.0" y1="94.0" x2="202.0" y2="94.0" stroke="#FF5A4E" stroke-width="1.5" stroke-dasharray="5 4"/></svg><figcaption>En rouge : sin x ⩾ 1/2</figcaption></figure></div>


::: methode Résoudre $\cos x \leqslant a$ sur $[-\pi \,;\, \pi]$
Exemple : $\cos x \leqslant \dfrac{1}{2}$.
1. On résout l’équation $\cos x = \dfrac{1}{2}$ : les solutions sont $-\dfrac{\pi}{3}$ et $\dfrac{\pi}{3}$.
2. Sur le cercle, on repasse les points d’abscisse inférieure ou égale à $\dfrac{1}{2}$ : c’est l’arc de gauche.
3. On lit les réels de $[-\pi \,;\, \pi]$ correspondants : $S = \left[-\pi \,;\, -\dfrac{\pi}{3}\right] \cup \left[\dfrac{\pi}{3} \,;\, \pi\right]$.
:::

### 5. Étudier une fonction trigonométrique

::: methode Réduire l’intervalle d’étude
1. **Période** : si $f(x + T) = f(x)$ pour tout réel $x$, il suffit d’étudier $f$ sur un intervalle de longueur $T$.
2. **Parité** : si $f$ est paire ou impaire, il suffit de l’étudier sur la partie positive, puis de compléter par symétrie.
3. On calcule $f'(x)$, on la **factorise**, et on étudie son signe avec le cercle.
:::

::: exemple
$f(x) = \cos(2x)$. Pour tout réel $x$, $f(x + \pi) = \cos(2x + 2\pi) = \cos(2x) = f(x)$ : $f$ est périodique de période $\pi$. $f(-x) = \cos(-2x) = \cos(2x) = f(x)$ : $f$ est paire. Il suffit donc de l’étudier sur $\left[0 \,;\, \dfrac{\pi}{2}\right]$.
:::

## Exercices

### Niveau 1 · Valeurs, dérivées, équations

#### Exercice Valeurs exactes {Échauffement}
Donner la valeur exacte de chaque nombre.
1. $\cos\left(\dfrac{2\pi}{3}\right)$
2. $\sin\left(-\dfrac{\pi}{4}\right)$
3. $\cos\left(\dfrac{5\pi}{6}\right)$
4. $\sin\left(\dfrac{3\pi}{2}\right)$
5. $\cos\left(\dfrac{7\pi}{3}\right)$
6. $\sin\left(\dfrac{11\pi}{6}\right)$

::: corrige
1. $-\dfrac{1}{2}$
2. $-\dfrac{\sqrt{2}}{2}$
3. $-\dfrac{\sqrt{3}}{2}$
4. $-1$
5. $\dfrac{7\pi}{3} = \dfrac{\pi}{3} + 2\pi$ : la valeur est $\dfrac{1}{2}$.
6. $\dfrac{11\pi}{6} = -\dfrac{\pi}{6} + 2\pi$ : la valeur est $-\dfrac{1}{2}$.
:::

#### Exercice Dériver {Échauffement}
Calculer la dérivée de chaque fonction sur $\mathbb{R}$.
1. $f(x) = 3\sin x - 2\cos x$
2. $f(x) = x\cos x$
3. $f(x) = \cos(2x)$
4. $f(x) = \sin(5x - 1)$
5. $f(x) = \cos^2 x$
6. $f(x) = \mathrm{e}^{\sin x}$

::: corrige
1. $f'(x) = 3\cos x + 2\sin x$
2. $f'(x) = \cos x - x\sin x$
3. $f'(x) = -2\sin(2x)$
4. $f'(x) = 5\cos(5x - 1)$
5. $f'(x) = 2 \times (-\sin x) \times \cos x = -2\sin x\cos x$
6. $f'(x) = \cos x \times \mathrm{e}^{\sin x}$
:::

#### Exercice Équations {Échauffement}
Résoudre chaque équation sur $[-\pi \,;\, \pi]$.
1. $\cos x = \dfrac{\sqrt{2}}{2}$
2. $\sin x = \dfrac{\sqrt{2}}{2}$
3. $\cos x = -\dfrac{\sqrt{3}}{2}$
4. $\sin x = -\dfrac{1}{2}$
5. $\cos x = 1$
6. $\sin x = 0$

::: corrige
1. $S = \left\{-\dfrac{\pi}{4} \,;\, \dfrac{\pi}{4}\right\}$
2. $S = \left\{\dfrac{\pi}{4} \,;\, \dfrac{3\pi}{4}\right\}$
3. $S = \left\{-\dfrac{5\pi}{6} \,;\, \dfrac{5\pi}{6}\right\}$
4. $S = \left\{-\dfrac{5\pi}{6} \,;\, -\dfrac{\pi}{6}\right\}$
5. $S = \{0\}$
6. $S = \{-\pi \,;\, 0 \,;\, \pi\}$
:::

#### Exercice Parité et période
1. Étudier la parité de $f(x) = x\sin x$ et de $g(x) = x + \sin x$, définies sur $\mathbb{R}$.
2. Montrer que $h(x) = \cos(3x)$ est périodique de période $\dfrac{2\pi}{3}$.
3. Montrer que $k(x) = \sin(\pi x)$ est périodique de période $2$.
4. La fonction $g$ est-elle périodique ? Comparer $g(0)$ et $g(2\pi)$, puis $g(4\pi)$.

::: corrige
1. $f(-x) = -x\sin(-x) = -x \times (-\sin x) = x\sin x = f(x)$ : $f$ est paire. $g(-x) = -x - \sin x = -g(x)$ : $g$ est impaire.
2. $h\left(x + \dfrac{2\pi}{3}\right) = \cos(3x + 2\pi) = \cos(3x) = h(x)$
3. $k(x + 2) = \sin(\pi x + 2\pi) = \sin(\pi x) = k(x)$
4. $g(0) = 0$, $g(2\pi) = 2\pi$ et $g(4\pi) = 4\pi$. $g(x) \geqslant x - 1$, donc $g$ tend vers $+\infty$ en $+\infty$ : elle ne peut pas reprendre les mêmes valeurs, et elle n’est pas périodique.
:::

### Niveau 2 · Inéquations, limites

#### Exercice Inéquations
Résoudre chaque inéquation sur $[-\pi \,;\, \pi]$.
1. $\cos x > \dfrac{\sqrt{2}}{2}$
2. $\sin x \geqslant \dfrac{1}{2}$
3. $\cos x \leqslant -\dfrac{1}{2}$
4. $\sin x < 0$
5. $\sin x \leqslant \dfrac{\sqrt{3}}{2}$

::: corrige
1. $S = \left]-\dfrac{\pi}{4} \,;\, \dfrac{\pi}{4}\right[$
2. $S = \left[\dfrac{\pi}{6} \,;\, \dfrac{5\pi}{6}\right]$
3. $S = \left[-\pi \,;\, -\dfrac{2\pi}{3}\right] \cup \left[\dfrac{2\pi}{3} \,;\, \pi\right]$
4. $S = \, ]-\pi \,;\, 0[$
5. $S = \left[-\pi \,;\, \dfrac{\pi}{3}\right] \cup \left[\dfrac{2\pi}{3} \,;\, \pi\right]$
:::

#### Exercice Équations sur [0 ; 2π]
Résoudre chaque équation sur $[0 \,;\, 2\pi]$.
1. $2\cos x + 1 = 0$
2. $2\sin x - \sqrt{3} = 0$
3. $\cos(2x) = 0$
4. $\sin^2 x = 1$
5. $2\cos^2 x - \cos x - 1 = 0$

::: corrige
1. $\cos x = -\dfrac{1}{2}$ : $S = \left\{\dfrac{2\pi}{3} \,;\, \dfrac{4\pi}{3}\right\}$
2. $\sin x = \dfrac{\sqrt{3}}{2}$ : $S = \left\{\dfrac{\pi}{3} \,;\, \dfrac{2\pi}{3}\right\}$
3. $2x$ est dans $[0 \,;\, 4\pi]$, donc $2x$ vaut $\dfrac{\pi}{2}$, $\dfrac{3\pi}{2}$, $\dfrac{5\pi}{2}$ ou $\dfrac{7\pi}{2}$ : $S = \left\{\dfrac{\pi}{4} \,;\, \dfrac{3\pi}{4} \,;\, \dfrac{5\pi}{4} \,;\, \dfrac{7\pi}{4}\right\}$
4. $\sin x = 1$ ou $\sin x = -1$ : $S = \left\{\dfrac{\pi}{2} \,;\, \dfrac{3\pi}{2}\right\}$
5. On pose $X = \cos x$ : $2X^2 - X - 1 = 0$. Les racines sont $1$ et $-\dfrac{1}{2}$. $S = \left\{0 \,;\, \dfrac{2\pi}{3} \,;\, \dfrac{4\pi}{3} \,;\, 2\pi\right\}$
:::

#### Exercice Limites
Déterminer chaque limite.
1. $\displaystyle\lim_{x \to +\infty} \frac{\cos x}{x}$
2. $\displaystyle\lim_{x \to +\infty} (2x + \sin x)$
3. $\displaystyle\lim_{x \to 0} \frac{\sin(3x)}{x}$
4. $\displaystyle\lim_{x \to +\infty} \mathrm{e}^{-x}\cos x$
5. $\displaystyle\lim_{x \to 0} \frac{\cos x - 1}{x}$

::: corrige
1. Pour $x > 0$, $-\dfrac{1}{x} \leqslant \dfrac{\cos x}{x} \leqslant \dfrac{1}{x}$ : la limite est $0$, d’après le théorème des gendarmes.
2. $2x + \sin x \geqslant 2x - 1$ : par comparaison, la limite est $+\infty$.
3. $\dfrac{\sin(3x)}{x} = 3 \times \dfrac{\sin(3x)}{3x}$. Quand $x$ tend vers $0$, $3x$ aussi : la limite est $3 \times 1 = 3$.
4. $-\mathrm{e}^{-x} \leqslant \mathrm{e}^{-x}\cos x \leqslant \mathrm{e}^{-x}$ : la limite est $0$.
5. C’est la limite du taux de variation du cosinus en $0$ : elle vaut $\cos'(0) = -\sin 0 = 0$.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. La fonction sinus tend vers $1$ en $+\infty$.
2. La dérivée de $x \mapsto \cos(5x)$ est $x \mapsto -\sin(5x)$.
3. Pour tout réel $x$, $\cos(x + \pi) = -\cos x$.
4. L’équation $\sin x = 2$ a des solutions dans $\mathbb{R}$.
5. La fonction cosinus est décroissante sur $[0 \,;\, \pi]$.

::: corrige
1. Faux : elle oscille entre $-1$ et $1$ et n’a pas de limite.
2. Faux : c’est $x \mapsto -5\sin(5x)$.
3. Vrai : les images de $x$ et de $x + \pi$ sur le cercle sont symétriques par rapport au centre.
4. Faux : $-1 \leqslant \sin x \leqslant 1$.
5. Vrai : $\cos'(x) = -\sin x \leqslant 0$ sur $[0 \,;\, \pi]$.
:::

#### Exercice Un tableau de variations
$f(x) = x + 2\cos x$ sur $[0 \,;\, \pi]$.
1. Calculer $f'(x)$ et résoudre $f'(x) \geqslant 0$ sur $[0 \,;\, \pi]$.
2. Dresser le tableau de variations de $f$, avec les valeurs exactes.
3. Donner une équation de la tangente à la courbe au point d’abscisse $\dfrac{\pi}{2}$.

::: corrige
1. $f'(x) = 1 - 2\sin x$. $f'(x) \geqslant 0$ équivaut à $\sin x \leqslant \dfrac{1}{2}$, soit $x \in \left[0 \,;\, \dfrac{\pi}{6}\right] \cup \left[\dfrac{5\pi}{6} \,;\, \pi\right]$.
2. $f(0) = 2$, $f\left(\dfrac{\pi}{6}\right) = \dfrac{\pi}{6} + \sqrt{3} \approx 2{,}26$, $f\left(\dfrac{5\pi}{6}\right) = \dfrac{5\pi}{6} - \sqrt{3} \approx 0{,}89$ et $f(\pi) = \pi - 2 \approx 1{,}14$.

<figure class="fig"><svg viewBox="0 0 514 132" width="514" height="132" font-family="Inter"><rect x="4" y="4" width="506.5" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="510.5" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="222.0" y="18.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">π</text><line x1="216.8" y1="21.0" x2="227.2" y2="21.0" stroke="#0A0F1F" stroke-width="1.1"/><text x="222.0" y="33.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">6</text><text x="352.0" y="18.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">5π</text><line x1="343.1" y1="21.0" x2="360.9" y2="21.0" stroke="#0A0F1F" stroke-width="1.1"/><text x="352.0" y="33.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">6</text><text x="482.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">π</text><text x="92.0" y="76.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">2</text><text x="222.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">π/6 + √3</text><text x="352.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">5π/6 − √3</text><text x="482.0" y="101.3" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">π − 2</text><line x1="104.7" y1="70.0" x2="180.5" y2="61.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="183.4,60.6 176.8,58.5 177.4,64.2" fill="#2F5BFF"/><line x1="245.4" y1="67.2" x2="325.9" y2="105.6" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="328.6,106.8 324.1,101.5 321.6,106.7" fill="#2F5BFF"/><line x1="394.2" y1="111.0" x2="451.6" y2="101.4" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="454.6,100.9 447.8,99.1 448.7,104.7" fill="#2F5BFF"/></svg></figure>


3. $f\left(\dfrac{\pi}{2}\right) = \dfrac{\pi}{2}$ et $f'\left(\dfrac{\pi}{2}\right) = 1 - 2 = -1$. L’équation est $y = -\left(x - \dfrac{\pi}{2}\right) + \dfrac{\pi}{2} = -x + \pi$.
:::

### Niveau 3 · Études de fonctions

#### Exercice Étudier et factoriser
$f(x) = \sin x\,(1 + \cos x)$ sur $\mathbb{R}$.
1. Montrer que $f$ est impaire et périodique de période $2\pi$. Sur quel intervalle suffit-il de l’étudier ?
2. Montrer que $f'(x) = 2\cos^2 x + \cos x - 1$, puis que $f'(x) = (2\cos x - 1)(\cos x + 1)$.
3. Étudier le signe de $f'(x)$ sur $[0 \,;\, \pi]$ et dresser le tableau de variations de $f$ sur cet intervalle.
4. Quel est le maximum de $f$ sur $\mathbb{R}$ ?

::: corrige
1. $f(-x) = -\sin x\,(1 + \cos x) = -f(x)$ et $f(x + 2\pi) = f(x)$. On étudie $f$ sur $[0 \,;\, \pi]$, puis on complète par symétrie et par périodicité.
2. $f'(x) = \cos x\,(1 + \cos x) + \sin x \times (-\sin x) = \cos x + \cos^2 x - \sin^2 x$. Or $\sin^2 x = 1 - \cos^2 x$, donc $f'(x) = 2\cos^2 x + \cos x - 1$. En développant : $(2\cos x - 1)(\cos x + 1) = 2\cos^2 x + 2\cos x - \cos x - 1$, d’où l’égalité.
3. $\cos x + 1 \geqslant 0$, donc $f'(x)$ a le signe de $2\cos x - 1$ : positif sur $\left[0 \,;\, \dfrac{\pi}{3}\right]$, négatif sur $\left[\dfrac{\pi}{3} \,;\, \pi\right]$. $f\left(\dfrac{\pi}{3}\right) = \dfrac{\sqrt{3}}{2} \times \dfrac{3}{2} = \dfrac{3\sqrt{3}}{4}$.

<figure class="fig"><svg viewBox="0 0 378 132" width="378" height="132" font-family="Inter"><rect x="4" y="4" width="370" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="374.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="222.0" y="18.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">π</text><line x1="216.8" y1="21.0" x2="227.2" y2="21.0" stroke="#0A0F1F" stroke-width="1.1"/><text x="222.0" y="33.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">3</text><text x="352.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">π</text><text x="92.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="222.0" y="54.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">3√3</text><line x1="209.4" y1="57.0" x2="234.6" y2="57.0" stroke="#0A0F1F" stroke-width="1.1"/><text x="222.0" y="69.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">4</text><text x="352.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><line x1="104.2" y1="112.2" x2="199.7" y2="66.6" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="202.4,65.4 195.4,65.5 197.8,70.7" fill="#2F5BFF"/><line x1="241.6" y1="65.4" x2="337.1" y2="110.9" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="339.8,112.2 335.2,106.8 332.8,112.0" fill="#2F5BFF"/></svg></figure>


4. Sur $[-\pi \,;\, 0]$, $f(x) \leqslant 0$, car $f$ est impaire. Le maximum est donc $\dfrac{3\sqrt{3}}{4}$.
:::

#### Exercice Encadrer sinus et cosinus
1. $f(x) = x - \sin x$ sur $[0 \,;\, +\infty[$. Étudier les variations de $f$ et en déduire que, pour tout $x \geqslant 0$, $\sin x \leqslant x$.
2. $g(x) = \cos x - 1 + \dfrac{x^2}{2}$ sur $[0 \,;\, +\infty[$. Calculer $g'(x)$ et en déduire que, pour tout $x \geqslant 0$, $\cos x \geqslant 1 - \dfrac{x^2}{2}$.
3. Sans calculatrice, donner un encadrement de $\cos(0{,}1)$ d’amplitude $0{,}005$.

::: corrige
1. $f'(x) = 1 - \cos x \geqslant 0$ : $f$ est croissante. Or $f(0) = 0$, donc $f(x) \geqslant 0$ pour $x \geqslant 0$, soit $\sin x \leqslant x$.
2. $g'(x) = -\sin x + x = f(x) \geqslant 0$ : $g$ est croissante. Or $g(0) = 0$, donc $g(x) \geqslant 0$, soit $\cos x \geqslant 1 - \dfrac{x^2}{2}$.
3. $1 - \dfrac{0{,}1^2}{2} = 0{,}995$. Donc $0{,}995 \leqslant \cos(0{,}1) \leqslant 1$.
:::

#### Exercice Un ressort
Un objet est accroché à un ressort. Sa position, en cm, à l’instant $t$, en secondes, est $x(t) = 5\cos(2\pi t)$, pour $t \geqslant 0$.
1. Donner la position de l’objet à l’instant $0$, puis à l’instant $0{,}5$.
2. Montrer que $x$ est périodique de période $1$. Interpréter.
3. À quels instants de $[0 \,;\, 1]$ l’objet est-il à la position $2{,}5$ cm ?
4. La vitesse est $x'(t)$. La calculer, puis donner la vitesse à l’instant $0{,}25$, arrondie au dixième de cm/s.
5. Montrer que $x''(t) = -4\pi^2x(t)$.

::: corrige
1. $x(0) = 5\cos 0 = 5$ cm et $x(0{,}5) = 5\cos \pi = -5$ cm
2. $x(t + 1) = 5\cos(2\pi t + 2\pi) = 5\cos(2\pi t) = x(t)$. L’objet reprend la même position toutes les secondes.
3. $\cos(2\pi t) = \dfrac{1}{2}$, avec $2\pi t$ dans $[0 \,;\, 2\pi]$ : $2\pi t = \dfrac{\pi}{3}$ ou $2\pi t = \dfrac{5\pi}{3}$. Donc $t = \dfrac{1}{6}$ s ou $t = \dfrac{5}{6}$ s.
4. $x'(t) = -10\pi\sin(2\pi t)$ et $x'(0{,}25) = -10\pi\sin\left(\dfrac{\pi}{2}\right) = -10\pi \approx -31{,}4$ cm/s.
5. $x''(t) = -10\pi \times 2\pi\cos(2\pi t) = -20\pi^2\cos(2\pi t) = -4\pi^2 \times 5\cos(2\pi t) = -4\pi^2x(t)$
:::

### Niveau 4 · Problèmes

#### Exercice Une gouttière
On plie une longue plaque pour fabriquer une gouttière. Sa coupe est un trapèze $ABCD$ : $AB = BC = CD = 10$ cm. Les côtés $[AB]$ et $[CD]$ font chacun un angle $x$ avec l’horizontale, où $x$ est en radians et $0 \leqslant x \leqslant \dfrac{\pi}{2}$.

<figure class="fig"><svg viewBox="0 0 252 162" width="252" height="162" font-family="Inter"><line x1="24.0" y1="35.9" x2="75.0" y2="124.3" stroke="#0A0F1F" stroke-width="1.8"/><line x1="75.0" y1="124.3" x2="177.0" y2="124.3" stroke="#0A0F1F" stroke-width="1.8"/><line x1="177.0" y1="124.3" x2="228.0" y2="35.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="35.9" x2="228.0" y2="35.9" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="75.0" y1="124.3" x2="75.0" y2="35.9" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="177.0" y1="124.3" x2="228.0" y2="124.3" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M65.0 35.9l0.0 10.0l10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="11.9" y="36.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="64.6" y="137.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="186.0" y="138.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="239.8" y="35.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="37.6" y="94.3" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">10</text><text x="126.0" y="141.9" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">10</text><text x="194.0" y="75.6" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">10</text><text x="205.9" y="109.6" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="600">x</text><text x="75.0" y="28.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">H</text></svg></figure>


1. Exprimer $AH$ et $BH$ en fonction de $x$, où $H$ est le pied de la hauteur issue de $B$.
2. Montrer que l’aire du trapèze, en cm², est $S(x) = 100\sin x\,(1 + \cos x)$.
3. On admet que $S'(x) = 100(2\cos x - 1)(\cos x + 1)$ (voir l’exercice 10). Pour quel angle l’aire est-elle maximale ? Donner cette aire, exacte puis arrondie au dixième.

::: corrige
1. L’angle $\widehat{BAH}$ mesure aussi $x$ (angles alternes-internes, avec $(AD)$ et $(BC)$ parallèles). Dans le triangle $ABH$ rectangle en $H$ : $AH = 10\cos x$ et $BH = 10\sin x$.
2. La figure est symétrique, donc $AD = 10 + 2 \times 10\cos x$. L’aire est $\dfrac{(AD + BC) \times BH}{2} = \dfrac{(20 + 20\cos x) \times 10\sin x}{2} = 100\sin x\,(1 + \cos x)$.
3. $\cos x + 1 > 0$, donc $S'(x)$ a le signe de $2\cos x - 1$ : positif sur $\left[0 \,;\, \dfrac{\pi}{3}\right]$, négatif sur $\left[\dfrac{\pi}{3} \,;\, \dfrac{\pi}{2}\right]$. L’aire est maximale pour $x = \dfrac{\pi}{3}$ et vaut $100 \times \dfrac{3\sqrt{3}}{4} = 75\sqrt{3} \approx 129{,}9$ cm².
:::

#### Exercice Des oscillations amorties {Bac}
$f(x) = \mathrm{e}^{-x}\sin x$ sur $[0 \,;\, +\infty[$. On note $\mathcal{C}$ sa courbe.
1. Démontrer que, pour tout $x \geqslant 0$, $-\mathrm{e}^{-x} \leqslant f(x) \leqslant \mathrm{e}^{-x}$. En déduire la limite de $f$ en $+\infty$.
2. Déterminer les abscisses des points communs à $\mathcal{C}$ et à la courbe de $x \mapsto \mathrm{e}^{-x}$ sur $[0 \,;\, 4\pi]$.
3. Montrer que $f'(x) = \mathrm{e}^{-x}(\cos x - \sin x)$. À l’aide du cercle trigonométrique, étudier les variations de $f$ sur $[0 \,;\, \pi]$.
4. Montrer que $f''(x) = -2\mathrm{e}^{-x}\cos x$ et étudier la convexité de $f$ sur $[0 \,;\, \pi]$.

::: corrige
1. $-1 \leqslant \sin x \leqslant 1$ et $\mathrm{e}^{-x} > 0$, d’où l’encadrement. $\mathrm{e}^{-x}$ et $-\mathrm{e}^{-x}$ tendent vers $0$ : d’après le théorème des gendarmes, $f$ tend vers $0$.
2. $\mathrm{e}^{-x}\sin x = \mathrm{e}^{-x}$ équivaut à $\sin x = 1$. Sur $[0 \,;\, 4\pi]$ : $x = \dfrac{\pi}{2}$ ou $x = \dfrac{5\pi}{2}$.
3. $f'(x) = -\mathrm{e}^{-x}\sin x + \mathrm{e}^{-x}\cos x = \mathrm{e}^{-x}(\cos x - \sin x)$, qui a le signe de $\cos x - \sin x$. Sur le cercle, $\cos x \geqslant \sin x$ si $x \in \left[0 \,;\, \dfrac{\pi}{4}\right]$, et $\cos x \leqslant \sin x$ si $x \in \left[\dfrac{\pi}{4} \,;\, \pi\right]$. $f$ est croissante sur $\left[0 \,;\, \dfrac{\pi}{4}\right]$, puis décroissante sur $\left[\dfrac{\pi}{4} \,;\, \pi\right]$. Son maximum est $f\left(\dfrac{\pi}{4}\right) = \dfrac{\sqrt{2}}{2}\mathrm{e}^{-\frac{\pi}{4}} \approx 0{,}32$.
4. $f''(x) = -\mathrm{e}^{-x}(\cos x - \sin x) + \mathrm{e}^{-x}(-\sin x - \cos x) = -2\mathrm{e}^{-x}\cos x$, qui a le signe contraire de $\cos x$. $f$ est concave sur $\left[0 \,;\, \dfrac{\pi}{2}\right]$ et convexe sur $\left[\dfrac{\pi}{2} \,;\, \pi\right]$.
:::

#### Exercice La marée {Bac}
Dans un port, la hauteur de l’eau, en mètres, $t$ heures après minuit, est $h(t) = 5 + 3\cos\left(\dfrac{\pi t}{6}\right)$, pour $0 \leqslant t \leqslant 24$.

<figure class="fig"><svg viewBox="0 0 416 194" width="416" height="194" font-family="Inter"><line x1="38.0" y1="26.0" x2="38.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="68.0" y1="26.0" x2="68.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="98.0" y1="26.0" x2="98.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="128.0" y1="26.0" x2="128.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="26.0" x2="158.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="188.0" y1="26.0" x2="188.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="26.0" x2="218.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="248.0" y1="26.0" x2="248.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="278.0" y1="26.0" x2="278.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="308.0" y1="26.0" x2="308.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="338.0" y1="26.0" x2="338.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="368.0" y1="26.0" x2="368.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="398.0" y1="26.0" x2="398.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="170.0" x2="398.0" y2="170.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="154.0" x2="398.0" y2="154.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="138.0" x2="398.0" y2="138.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="122.0" x2="398.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="106.0" x2="398.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="90.0" x2="398.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="74.0" x2="398.0" y2="74.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="58.0" x2="398.0" y2="58.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="42.0" x2="398.0" y2="42.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="26.0" x2="398.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="170.0" x2="407.0" y2="170.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="170.0" x2="38.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M402.0 166.0L408.0 170.0L402.0 174.0M34.0 22.0L38.0 16.0L42.0 22.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,42.0 39.5,42.1 41.0,42.3 42.5,42.6 44.0,43.0 45.5,43.6 47.0,44.3 48.5,45.2 50.0,46.1 51.5,47.2 53.0,48.4 54.5,49.7 56.0,51.2 57.5,52.7 59.0,54.3 60.5,56.1 62.0,57.9 63.5,59.8 65.0,61.8 66.5,63.9 68.0,66.0 69.5,68.2 71.0,70.5 72.5,72.8 74.0,75.2 75.5,77.6 77.0,80.0 78.5,82.5 80.0,85.0 81.5,87.5 83.0,90.0 84.5,92.5 86.0,95.0 87.5,97.5 89.0,100.0 90.5,102.4 92.0,104.8 93.5,107.2 95.0,109.5 96.5,111.8 98.0,114.0 99.5,116.1 101.0,118.2 102.5,120.2 104.0,122.1 105.5,123.9 107.0,125.7 108.5,127.3 110.0,128.8 111.5,130.3 113.0,131.6 114.5,132.8 116.0,133.9 117.5,134.8 119.0,135.7 120.5,136.4 122.0,137.0 123.5,137.4 125.0,137.7 126.5,137.9 128.0,138.0 129.5,137.9 131.0,137.7 132.5,137.4 134.0,137.0 135.5,136.4 137.0,135.7 138.5,134.8 140.0,133.9 141.5,132.8 143.0,131.6 144.5,130.3 146.0,128.8 147.5,127.3 149.0,125.7 150.5,123.9 152.0,122.1 153.5,120.2 155.0,118.2 156.5,116.1 158.0,114.0 159.5,111.8 161.0,109.5 162.5,107.2 164.0,104.8 165.5,102.4 167.0,100.0 168.5,97.5 170.0,95.0 171.5,92.5 173.0,90.0 174.5,87.5 176.0,85.0 177.5,82.5 179.0,80.0 180.5,77.6 182.0,75.2 183.5,72.8 185.0,70.5 186.5,68.2 188.0,66.0 189.5,63.9 191.0,61.8 192.5,59.8 194.0,57.9 195.5,56.1 197.0,54.3 198.5,52.7 200.0,51.2 201.5,49.7 203.0,48.4 204.5,47.2 206.0,46.1 207.5,45.2 209.0,44.3 210.5,43.6 212.0,43.0 213.5,42.6 215.0,42.3 216.5,42.1 218.0,42.0 219.5,42.1 221.0,42.3 222.5,42.6 224.0,43.0 225.5,43.6 227.0,44.3 228.5,45.2 230.0,46.1 231.5,47.2 233.0,48.4 234.5,49.7 236.0,51.2 237.5,52.7 239.0,54.3 240.5,56.1 242.0,57.9 243.5,59.8 245.0,61.8 246.5,63.9 248.0,66.0 249.5,68.2 251.0,70.5 252.5,72.8 254.0,75.2 255.5,77.6 257.0,80.0 258.5,82.5 260.0,85.0 261.5,87.5 263.0,90.0 264.5,92.5 266.0,95.0 267.5,97.5 269.0,100.0 270.5,102.4 272.0,104.8 273.5,107.2 275.0,109.5 276.5,111.8 278.0,114.0 279.5,116.1 281.0,118.2 282.5,120.2 284.0,122.1 285.5,123.9 287.0,125.7 288.5,127.3 290.0,128.8 291.5,130.3 293.0,131.6 294.5,132.8 296.0,133.9 297.5,134.8 299.0,135.7 300.5,136.4 302.0,137.0 303.5,137.4 305.0,137.7 306.5,137.9 308.0,138.0 309.5,137.9 311.0,137.7 312.5,137.4 314.0,137.0 315.5,136.4 317.0,135.7 318.5,134.8 320.0,133.9 321.5,132.8 323.0,131.6 324.5,130.3 326.0,128.8 327.5,127.3 329.0,125.7 330.5,123.9 332.0,122.1 333.5,120.2 335.0,118.2 336.5,116.1 338.0,114.0 339.5,111.8 341.0,109.5 342.5,107.2 344.0,104.8 345.5,102.4 347.0,100.0 348.5,97.5 350.0,95.0 351.5,92.5 353.0,90.0 354.5,87.5 356.0,85.0 357.5,82.5 359.0,80.0 360.5,77.6 362.0,75.2 363.5,72.8 365.0,70.5 366.5,68.2 368.0,66.0 369.5,63.9 371.0,61.8 372.5,59.8 374.0,57.9 375.5,56.1 377.0,54.3 378.5,52.7 380.0,51.2 381.5,49.7 383.0,48.4 384.5,47.2 386.0,46.1 387.5,45.2 389.0,44.3 390.5,43.6 392.0,43.0 393.5,42.6 395.0,42.3 396.5,42.1 398.0,42.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="98.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="158.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="188.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="218.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">12</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="248.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">14</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="278.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">16</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="308.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">18</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="338.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">20</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="368.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">22</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="398.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">24</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="142.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="110.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="78.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="62.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="46.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">9</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="414.0" y="163.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="600">t (h)</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="12.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">h (m)</text></svg></figure>


1. Calculer $h(0)$ et $h(6)$. Donner la hauteur maximale et la hauteur minimale.
2. Montrer que $h(t + 12) = h(t)$ pour $0 \leqslant t \leqslant 12$. Interpréter.
3. Un bateau peut entrer dans le port si la hauteur de l’eau est d’au moins $6{,}5$ m. À quelles heures peut-il entrer, entre minuit et midi ?
4. Calculer $h'(t)$. À quel instant de $[0 \,;\, 6]$ l’eau descend-elle le plus vite ? À quelle vitesse, au dixième de mètre par heure près ?

::: corrige
1. $h(0) = 5 + 3 = 8$ m et $h(6) = 5 + 3\cos \pi = 2$ m. Comme un cosinus est compris entre $-1$ et $1$, la hauteur maximale est $8$ m et la hauteur minimale est $2$ m.
2. $h(t + 12) = 5 + 3\cos\left(\dfrac{\pi t}{6} + 2\pi\right) = h(t)$. La marée se répète toutes les $12$ heures.
3. $5 + 3\cos\left(\dfrac{\pi t}{6}\right) \geqslant 6{,}5$ équivaut à $\cos\left(\dfrac{\pi t}{6}\right) \geqslant \dfrac{1}{2}$, avec $\dfrac{\pi t}{6}$ dans $[0 \,;\, 2\pi]$. Donc $\dfrac{\pi t}{6} \leqslant \dfrac{\pi}{3}$ ou $\dfrac{\pi t}{6} \geqslant \dfrac{5\pi}{3}$, soit $t \leqslant 2$ ou $t \geqslant 10$. Il peut entrer de minuit à 2 h et de 10 h à midi.
4. $h'(t) = -3 \times \dfrac{\pi}{6}\sin\left(\dfrac{\pi t}{6}\right) = -\dfrac{\pi}{2}\sin\left(\dfrac{\pi t}{6}\right)$. L’eau descend le plus vite quand $\sin\left(\dfrac{\pi t}{6}\right) = 1$, soit $t = 3$. La vitesse est alors $\dfrac{\pi}{2} \approx 1{,}6$ m/h.
:::

#### Exercice Appuyer sans fin sur « cos » {Algorithmique}
On met une calculatrice en radians, on tape $1$, puis on appuie sans arrêt sur la touche « cos ». On pose donc $u_0 = 1$ et, pour tout entier naturel $n$, $u_{n+1} = \cos(u_n)$.
1. Calculer $u_1$, $u_2$ et $u_3$, arrondis au centième. La suite semble-t-elle monotone ?
2. $g(x) = x - \cos x$ sur $[0 \,;\, 1]$. Démontrer que l’équation $g(x) = 0$ a une unique solution $\alpha$ dans $[0 \,;\, 1]$ et donner un encadrement de $\alpha$ au centième.
3. On admet que $(u_n)$ converge vers un réel $\ell$ de $[0 \,;\, 1]$. Démontrer que $\ell = \alpha$.
4. Écrire une fonction `terme(n)` qui renvoie $u_n$.

::: corrige
1. $u_1 \approx 0{,}54$, $u_2 \approx 0{,}86$ et $u_3 \approx 0{,}65$. Elle n’est pas monotone : elle descend, monte, puis redescend.
2. $g'(x) = 1 + \sin x > 0$ sur $[0 \,;\, 1]$ : $g$ est continue et strictement croissante. $g(0) = -1$ et $g(1) = 1 - \cos 1 \approx 0{,}46$. $0$ est compris entre ces valeurs : l’équation a une unique solution $\alpha$. $g(0{,}73) \approx -0{,}02$ et $g(0{,}74) \approx 0{,}002$ : $0{,}73 < \alpha < 0{,}74$.
3. La fonction cosinus est continue, donc la limite vérifie $\ell = \cos \ell$, soit $g(\ell) = 0$. Comme $\alpha$ est l’unique solution dans $[0 \,;\, 1]$, $\ell = \alpha$.
4. Par exemple :

```
from math import cos

def terme(n):
    u = 1
    for i in range(n):
        u = cos(u)
    return u
```
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Calculer la dérivée de $f(x) = x^2\cos x$ et de $g(x) = \sin(4x + 1)$ sur $\mathbb{R}$.
2. Résoudre sur $[-\pi \,;\, \pi]$ :
   a. $\cos x = -\dfrac{\sqrt{2}}{2}$
   b. $\sin x \geqslant \dfrac{\sqrt{3}}{2}$
3. $h(x) = x - 2\sin x$ sur $[0 \,;\, \pi]$.
   a. Étudier les variations de $h$.
   b. Démontrer que l’équation $h(x) = 0$ a une unique solution $\alpha$ dans $\left[\dfrac{\pi}{3} \,;\, \pi\right]$ et donner un encadrement de $\alpha$ au centième.

::: corrige
1. $f'(x) = 2x\cos x - x^2\sin x$ et $g'(x) = 4\cos(4x + 1)$
2. a. $S = \left\{-\dfrac{3\pi}{4} \,;\, \dfrac{3\pi}{4}\right\}$
   b. $S = \left[\dfrac{\pi}{3} \,;\, \dfrac{2\pi}{3}\right]$
3. a. $h'(x) = 1 - 2\cos x$. $h'(x) \geqslant 0$ équivaut à $\cos x \leqslant \dfrac{1}{2}$, soit $x \geqslant \dfrac{\pi}{3}$ sur $[0 \,;\, \pi]$. $h$ est décroissante sur $\left[0 \,;\, \dfrac{\pi}{3}\right]$ et croissante sur $\left[\dfrac{\pi}{3} \,;\, \pi\right]$. Son minimum est $h\left(\dfrac{\pi}{3}\right) = \dfrac{\pi}{3} - \sqrt{3}$.
   b. Sur $\left[\dfrac{\pi}{3} \,;\, \pi\right]$, $h$ est continue et strictement croissante. $h\left(\dfrac{\pi}{3}\right) \approx -0{,}68 < 0$ et $h(\pi) = \pi > 0$ : il y a une unique solution. $h(1{,}89) \approx -0{,}009$ et $h(1{,}90) \approx 0{,}007$ : $1{,}89 < \alpha < 1{,}90$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Étudier la parité de $f(x) = x\cos x$ et de $g(x) = \sin^2 x$ sur $\mathbb{R}$.
2. Résoudre $2\cos x - \sqrt{3} = 0$ sur $[0 \,;\, 2\pi]$.
3. Déterminer $\displaystyle\lim_{x \to 0} \frac{\sin(5x)}{x}$ et $\displaystyle\lim_{x \to +\infty} \frac{\sin x}{x^2}$.
4. $h(x) = \sin x + \cos x$ sur $[0 \,;\, 2\pi]$.
   a. Calculer $h'(x)$ et étudier son signe à l’aide du cercle trigonométrique.
   b. Donner les variations de $h$, son maximum et son minimum.

::: corrige
1. $f(-x) = -x\cos x = -f(x)$ : $f$ est impaire. $g(-x) = (-\sin x)^2 = \sin^2 x = g(x)$ : $g$ est paire.
2. $\cos x = \dfrac{\sqrt{3}}{2}$ : $S = \left\{\dfrac{\pi}{6} \,;\, \dfrac{11\pi}{6}\right\}$
3. $\dfrac{\sin(5x)}{x} = 5 \times \dfrac{\sin(5x)}{5x}$ : la limite est $5$. Pour $x > 0$, $-\dfrac{1}{x^2} \leqslant \dfrac{\sin x}{x^2} \leqslant \dfrac{1}{x^2}$ : la limite est $0$.
4. a. $h'(x) = \cos x - \sin x$. Sur le cercle, $\cos x \geqslant \sin x$ sur $\left[0 \,;\, \dfrac{\pi}{4}\right]$ et sur $\left[\dfrac{5\pi}{4} \,;\, 2\pi\right]$, et $\cos x \leqslant \sin x$ sur $\left[\dfrac{\pi}{4} \,;\, \dfrac{5\pi}{4}\right]$.
   b. $h$ est croissante sur $\left[0 \,;\, \dfrac{\pi}{4}\right]$, décroissante sur $\left[\dfrac{\pi}{4} \,;\, \dfrac{5\pi}{4}\right]$, puis croissante sur $\left[\dfrac{5\pi}{4} \,;\, 2\pi\right]$. $h(0) = h(2\pi) = 1$. Le maximum est $h\left(\dfrac{\pi}{4}\right) = \sqrt{2}$ et le minimum est $h\left(\dfrac{5\pi}{4}\right) = -\sqrt{2}$.
:::

#### Exercice Défi : la fonction tangente {Approfondissement}
Pour tout $x$ de $\left]-\dfrac{\pi}{2} \,;\, \dfrac{\pi}{2}\right[$, on pose $\tan x = \dfrac{\sin x}{\cos x}$.
1. Justifier que $\tan$ est définie sur cet intervalle et étudier sa parité.
2. Montrer que $\tan'(x) = \dfrac{1}{\cos^2 x} = 1 + \tan^2 x$. En déduire les variations de $\tan$.
3. Déterminer les limites de $\tan$ en $-\dfrac{\pi}{2}$ et en $\dfrac{\pi}{2}$.
4. Démontrer que, pour tout $x$ de $\left[0 \,;\, \dfrac{\pi}{2}\right[$, $\tan x \geqslant x$.

::: corrige
1. Sur $\left]-\dfrac{\pi}{2} \,;\, \dfrac{\pi}{2}\right[$, $\cos x > 0$, donc le quotient existe. $\tan(-x) = \dfrac{-\sin x}{\cos x} = -\tan x$ : la fonction est impaire.
2. $\tan'(x) = \dfrac{\cos x \times \cos x - \sin x \times (-\sin x)}{\cos^2 x} = \dfrac{\cos^2 x + \sin^2 x}{\cos^2 x}$. On obtient $\dfrac{1}{\cos^2 x}$, ou encore $1 + \tan^2 x$ en séparant la fraction. $\tan'(x) > 0$ : la fonction est strictement croissante.
3. Quand $x$ tend vers $\dfrac{\pi}{2}$, $\sin x$ tend vers $1$ et $\cos x$ tend vers $0$ en restant positif : la limite est $+\infty$. Par imparité, la limite en $-\dfrac{\pi}{2}$ est $-\infty$.
4. On pose $d(x) = \tan x - x$. $d'(x) = 1 + \tan^2 x - 1 = \tan^2 x \geqslant 0$ : $d$ est croissante. Or $d(0) = 0$, donc $d(x) \geqslant 0$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Équations et inéquations
Résoudre sur $[-\pi \,;\, \pi]$.
1. $\cos x \geqslant -\dfrac{1}{2}$
2. $\cos x = \dfrac{\sqrt{3}}{2}$
3. $\sin x = -\dfrac{\sqrt{3}}{2}$
4. $\sin x > \dfrac{\sqrt{3}}{2}$
5. $\sin x = \dfrac{\sqrt{2}}{2}$
6. $\sin x \leqslant -\dfrac{1}{2}$
7. $\cos x \geqslant -\dfrac{\sqrt{3}}{2}$
8. $\cos x \geqslant -\dfrac{\sqrt{2}}{2}$
9. $\cos x = -\dfrac{\sqrt{2}}{2}$
10. $\sin x > \dfrac{1}{2}$

::: corrige
1. $S = \left[-\dfrac{2\pi}{3} \,;\, \dfrac{2\pi}{3}\right]$
2. $x = -\dfrac{\pi}{6}$ ou $x = \dfrac{\pi}{6}$
3. $x = -\dfrac{2\pi}{3}$ ou $x = -\dfrac{\pi}{3}$
4. $S = \, \left]\dfrac{\pi}{3} \,;\, \dfrac{2\pi}{3}\right[$
5. $x = \dfrac{\pi}{4}$ ou $x = \dfrac{3\pi}{4}$
6. $S = \left[-\dfrac{5\pi}{6} \,;\, -\dfrac{\pi}{6}\right]$
7. $S = \left[-\dfrac{5\pi}{6} \,;\, \dfrac{5\pi}{6}\right]$
8. $S = \left[-\dfrac{3\pi}{4} \,;\, \dfrac{3\pi}{4}\right]$
9. $x = -\dfrac{3\pi}{4}$ ou $x = \dfrac{3\pi}{4}$
10. $S = \, \left]\dfrac{\pi}{6} \,;\, \dfrac{5\pi}{6}\right[$
:::

#### Exercice Dériver des fonctions trigonométriques
Calculer la dérivée de la fonction sur $\mathbb{R}$.
1. $f(x) = -4\cos x - 6\sin x$
2. $f(x) = \sin(4x + 5)$
3. $f(x) = (3x - 5)\sin x$
4. $f(x) = \sin(6x + 5)$
5. $f(x) = \cos(2x - 4)$
6. $f(x) = (5x - 6)\sin x$
7. $f(x) = \mathrm{e}^{-2x}\cos x$
8. $f(x) = \cos(6x - 1)$
9. $f(x) = (-5x + 1)\sin x$
10. $f(x) = 3\cos x - 5\sin x$

::: corrige
1. $f'(x) = 4\sin x - 6\cos x$
2. $f'(x) = 4\cos(4x + 5)$
3. $f'(x) = 3\sin x + (3x - 5)\cos x$
4. $f'(x) = 6\cos(6x + 5)$
5. $f'(x) = -2\sin(2x - 4)$
6. $f'(x) = 5\sin x + (5x - 6)\cos x$
7. $f'(x) = \mathrm{e}^{-2x}(-2\cos x - \sin x)$
8. $f'(x) = -6\sin(6x - 1)$
9. $f'(x) = -5\sin x + (-5x + 1)\cos x$
10. $f'(x) = -3\sin x - 5\cos x$
:::
