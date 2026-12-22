---
titre: Fonction logarithme népérien
niveau: Terminale spécialité
matiere: maths
numero: 6
objectifs: Utiliser les propriétés du logarithme | Résoudre une équation ou une inéquation | Dériver et étudier une fonction avec ln | Utiliser les croissances comparées
---

## Le cours

### 1. Définition

L’exponentielle est continue et strictement croissante sur $\mathbb{R}$. Elle tend vers $0$ en $-\infty$ et vers $+\infty$ en $+\infty$. D’après le théorème des valeurs intermédiaires, pour tout réel $x > 0$, l’équation $\mathrm{e}^y = x$ a donc une unique solution.

::: def
Le **logarithme népérien** d’un réel $x > 0$ est l’unique réel $y$ tel que $\mathrm{e}^y = x$. On le note $\ln(x)$, ou $\ln x$. La fonction $\ln$ est définie sur $]0 \,;\, +\infty[$. C’est la **fonction réciproque** de l’exponentielle.
:::

::: prop
- Pour tout $x > 0$ et tout réel $y$ : $\ln(x) = y$ équivaut à $x = \mathrm{e}^y$.
- Pour tout $x > 0$, $\mathrm{e}^{\ln x} = x$. Pour tout réel $x$, $\ln(\mathrm{e}^x) = x$.
- $\ln 1 = 0$ et $\ln \mathrm{e} = 1$.
:::

<figure class="fig"><svg viewBox="0 0 302 306" width="302" height="306" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="44.0" y1="12.0" x2="44.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="74.0" y1="12.0" x2="74.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="104.0" y1="12.0" x2="104.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="12.0" x2="134.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="164.0" y1="12.0" x2="164.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="194.0" y1="12.0" x2="194.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="224.0" y1="12.0" x2="224.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="254.0" y1="12.0" x2="254.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="284.0" y1="12.0" x2="284.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="282.0" x2="284.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="252.0" x2="284.0" y2="252.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="222.0" x2="284.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="192.0" x2="284.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="162.0" x2="284.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="284.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="102.0" x2="284.0" y2="102.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="72.0" x2="284.0" y2="72.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="42.0" x2="284.0" y2="42.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="284.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="162.0" x2="293.0" y2="162.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="134.0" y1="282.0" x2="134.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M288.0 158.0L294.0 162.0L288.0 166.0M130.0 8.0L134.0 2.0L138.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,161.5 14.7,161.4 15.4,161.4 16.1,161.4 16.8,161.4 17.5,161.4 18.2,161.4 18.9,161.4 19.6,161.3 20.3,161.3 21.0,161.3 21.7,161.3 22.4,161.3 23.1,161.3 23.8,161.2 24.5,161.2 25.2,161.2 25.9,161.2 26.6,161.2 27.3,161.1 28.0,161.1 28.7,161.1 29.4,161.1 30.1,161.1 30.8,161.0 31.5,161.0 32.2,161.0 32.9,161.0 33.6,160.9 34.3,160.9 35.0,160.9 35.7,160.9 36.4,160.8 37.1,160.8 37.8,160.8 38.5,160.8 39.2,160.7 39.9,160.7 40.6,160.7 41.3,160.6 42.0,160.6 42.7,160.6 43.4,160.5 44.2,160.5 44.9,160.5 45.6,160.4 46.3,160.4 47.0,160.4 47.7,160.3 48.4,160.3 49.1,160.2 49.8,160.2 50.5,160.1 51.2,160.1 51.9,160.1 52.6,160.0 53.3,160.0 54.0,159.9 54.7,159.9 55.4,159.8 56.1,159.8 56.8,159.7 57.5,159.7 58.2,159.6 58.9,159.5 59.6,159.5 60.3,159.4 61.0,159.4 61.7,159.3 62.4,159.2 63.1,159.2 63.8,159.1 64.5,159.0 65.2,159.0 65.9,158.9 66.6,158.8 67.3,158.8 68.0,158.7 68.7,158.6 69.4,158.5 70.1,158.4 70.8,158.4 71.5,158.3 72.2,158.2 72.9,158.1 73.6,158.0 74.3,157.9 75.0,157.8 75.7,157.7 76.4,157.6 77.1,157.5 77.8,157.4 78.5,157.3 79.2,157.2 79.9,157.1 80.6,156.9 81.3,156.8 82.0,156.7 82.7,156.6 83.4,156.4 84.1,156.3 84.8,156.2 85.5,156.0 86.2,155.9 86.9,155.8 87.6,155.6 88.3,155.5 89.0,155.3 89.7,155.1 90.4,155.0 91.1,154.8 91.8,154.6 92.5,154.5 93.2,154.3 93.9,154.1 94.6,153.9 95.3,153.7 96.0,153.5 96.7,153.3 97.4,153.1 98.1,152.9 98.8,152.7 99.5,152.5 100.2,152.3 100.9,152.0 101.6,151.8 102.3,151.6 103.0,151.3 103.8,151.1 104.5,150.8 105.2,150.5 105.9,150.3 106.6,150.0 107.3,149.7 108.0,149.4 108.7,149.1 109.4,148.8 110.1,148.5 110.8,148.2 111.5,147.8 112.2,147.5 112.9,147.2 113.6,146.8 114.3,146.5 115.0,146.1 115.7,145.7 116.4,145.3 117.1,144.9 117.8,144.5 118.5,144.1 119.2,143.7 119.9,143.3 120.6,142.8 121.3,142.4 122.0,141.9 122.7,141.4 123.4,140.9 124.1,140.4 124.8,139.9 125.5,139.4 126.2,138.9 126.9,138.3 127.6,137.8 128.3,137.2 129.0,136.6 129.7,136.0 130.4,135.4 131.1,134.8 131.8,134.1 132.5,133.5 133.2,132.8 133.9,132.1 134.6,131.4 135.3,130.7 136.0,129.9 136.7,129.2 137.4,128.4 138.1,127.6 138.8,126.8 139.5,126.0 140.2,125.1 140.9,124.2 141.6,123.3 142.3,122.4 143.0,121.5 143.7,120.5 144.4,119.5 145.1,118.5 145.8,117.5 146.5,116.5 147.2,115.4 147.9,114.3 148.6,113.2 149.3,112.0 150.0,110.8 150.7,109.6 151.4,108.4 152.1,107.1 152.8,105.8 153.5,104.5 154.2,103.1 154.9,101.7 155.6,100.3 156.3,98.8 157.0,97.3 157.7,95.8 158.4,94.2 159.1,92.6 159.8,91.0 160.5,89.3 161.2,87.6 161.9,85.8 162.6,84.0 163.4,82.2 164.1,80.3 164.8,78.4 165.5,76.4 166.2,74.4 166.9,72.3 167.6,70.2 168.3,68.0 169.0,65.8 169.7,63.5 170.4,61.2 171.1,58.8 171.8,56.4 172.5,53.9 173.2,51.3 173.9,48.7 174.6,46.0 175.3,43.3 176.0,40.5 176.7,37.6 177.4,34.6 178.1,31.6 178.8,28.5 179.5,25.4 180.2,22.2 180.9,18.9 181.6,15.5 182.3,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="134.6,281.9 135.2,259.2 135.8,246.4 136.4,237.5 137.0,230.7 137.7,225.1 138.3,220.4 138.9,216.3 139.5,212.7 140.2,209.5 140.8,206.6 141.4,204.0 142.0,201.6 142.6,199.3 143.3,197.2 143.9,195.3 144.5,193.5 145.1,191.7 145.8,190.1 146.4,188.5 147.0,187.1 147.6,185.7 148.3,184.3 148.9,183.0 149.5,181.8 150.1,180.6 150.7,179.5 151.4,178.4 152.0,177.3 152.6,176.3 153.2,175.3 153.9,174.4 154.5,173.5 155.1,172.6 155.7,171.7 156.3,170.8 157.0,170.0 157.6,169.2 158.2,168.4 158.8,167.7 159.5,166.9 160.1,166.2 160.7,165.5 161.3,164.8 162.0,164.1 162.6,163.5 163.2,162.8 163.8,162.2 164.4,161.6 165.1,161.0 165.7,160.4 166.3,159.8 166.9,159.2 167.6,158.6 168.2,158.1 168.8,157.5 169.4,157.0 170.0,156.5 170.7,156.0 171.3,155.5 171.9,155.0 172.5,154.5 173.2,154.0 173.8,153.5 174.4,153.1 175.0,152.6 175.7,152.2 176.3,151.7 176.9,151.3 177.5,150.8 178.1,150.4 178.8,150.0 179.4,149.6 180.0,149.2 180.6,148.8 181.3,148.4 181.9,148.0 182.5,147.6 183.1,147.2 183.7,146.8 184.4,146.5 185.0,146.1 185.6,145.7 186.2,145.4 186.9,145.0 187.5,144.7 188.1,144.3 188.7,144.0 189.3,143.6 190.0,143.3 190.6,143.0 191.2,142.6 191.8,142.3 192.5,142.0 193.1,141.7 193.7,141.4 194.3,141.0 195.0,140.7 195.6,140.4 196.2,140.1 196.8,139.8 197.4,139.5 198.1,139.2 198.7,138.9 199.3,138.7 199.9,138.4 200.6,138.1 201.2,137.8 201.8,137.5 202.4,137.3 203.0,137.0 203.7,136.7 204.3,136.5 204.9,136.2 205.5,135.9 206.2,135.7 206.8,135.4 207.4,135.2 208.0,134.9 208.7,134.7 209.3,134.4 209.9,134.2 210.5,133.9 211.1,133.7 211.8,133.4 212.4,133.2 213.0,132.9 213.6,132.7 214.3,132.5 214.9,132.2 215.5,132.0 216.1,131.8 216.7,131.6 217.4,131.3 218.0,131.1 218.6,130.9 219.2,130.7 219.9,130.5 220.5,130.2 221.1,130.0 221.7,129.8 222.4,129.6 223.0,129.4 223.6,129.2 224.2,129.0 224.8,128.8 225.5,128.6 226.1,128.4 226.7,128.2 227.3,128.0 228.0,127.8 228.6,127.6 229.2,127.4 229.8,127.2 230.4,127.0 231.1,126.8 231.7,126.6 232.3,126.4 232.9,126.2 233.6,126.0 234.2,125.8 234.8,125.6 235.4,125.5 236.1,125.3 236.7,125.1 237.3,124.9 237.9,124.7 238.5,124.5 239.2,124.4 239.8,124.2 240.4,124.0 241.0,123.8 241.7,123.7 242.3,123.5 242.9,123.3 243.5,123.2 244.1,123.0 244.8,122.8 245.4,122.6 246.0,122.5 246.6,122.3 247.3,122.1 247.9,122.0 248.5,121.8 249.1,121.7 249.8,121.5 250.4,121.3 251.0,121.2 251.6,121.0 252.2,120.9 252.9,120.7 253.5,120.5 254.1,120.4 254.7,120.2 255.4,120.1 256.0,119.9 256.6,119.8 257.2,119.6 257.8,119.5 258.5,119.3 259.1,119.2 259.7,119.0 260.3,118.9 261.0,118.7 261.6,118.6 262.2,118.4 262.8,118.3 263.5,118.1 264.1,118.0 264.7,117.8 265.3,117.7 265.9,117.6 266.6,117.4 267.2,117.3 267.8,117.1 268.4,117.0 269.1,116.9 269.7,116.7 270.3,116.6 270.9,116.5 271.5,116.3 272.2,116.2 272.8,116.0 273.4,115.9 274.0,115.8 274.7,115.6 275.3,115.5 275.9,115.4 276.5,115.2 277.2,115.1 277.8,115.0 278.4,114.9 279.0,114.7 279.6,114.6 280.3,114.5 280.9,114.3 281.5,114.2 282.1,114.1 282.8,114.0 283.4,113.8 284.0,113.7" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><line x1="14.0" y1="282.0" x2="284.0" y2="12.0" stroke="#0A0F1F" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="44.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="74.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="104.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="194.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="224.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="254.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="284.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="286.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="256.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="132.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="106.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="76.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="46.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="176.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="83.0" y="127.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">y = eˣ</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="251.0" y="146.5" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">y = ln x</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="227.0" y="37.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">y = x</text></svg><figcaption>Les courbes de l’exponentielle et du logarithme sont symétriques par rapport à la droite d’équation y = x</figcaption></figure>


::: histoire
John Neper, un mathématicien écossais, publie les premiers logarithmes en 1614. Ils transforment les multiplications en additions : pendant plus de trois siècles, les astronomes, les marins et les ingénieurs s’en servent pour calculer à la main.
:::

### 2. Propriétés algébriques

::: thm
Pour tous réels $a > 0$ et $b > 0$, et pour tout entier relatif $n$ :
- $\ln(ab) = \ln a + \ln b$
- $\ln\left(\dfrac{1}{b}\right) = -\ln b$
- $\ln\left(\dfrac{a}{b}\right) = \ln a - \ln b$
- $\ln(a^n) = n\ln a$
- $\ln(\sqrt{a}) = \dfrac{1}{2}\ln a$
:::

::: exemple Démonstration de la première formule
$\mathrm{e}^{\ln a + \ln b} = \mathrm{e}^{\ln a} \times \mathrm{e}^{\ln b} = ab$. Donc $\ln a + \ln b = \ln(ab)$.
:::

::: attention
$\ln(a + b)$ n’est pas égal à $\ln a + \ln b$. Il n’existe pas de formule pour le logarithme d’une somme.
:::

### 3. Équations et inéquations

::: prop
La fonction $\ln$ est strictement croissante sur $]0 \,;\, +\infty[$. Pour tous réels $a > 0$ et $b > 0$ :
- $\ln a = \ln b$ équivaut à $a = b$ ;
- $\ln a < \ln b$ équivaut à $a < b$ ;
- $\ln a > 0$ si $a > 1$, et $\ln a < 0$ si $0 < a < 1$.
:::

::: methode Résoudre une équation avec des logarithmes
Exemple : résoudre $\ln(x) + \ln(x - 3) = \ln 10$.
1. **Conditions** : il faut $x > 0$ et $x - 3 > 0$. On résout donc sur $]3 \,;\, +\infty[$.
2. On regroupe : $\ln(x(x - 3)) = \ln 10$, soit $x^2 - 3x - 10 = 0$.
3. Les racines sont $-2$ et $5$. Seul $5$ est dans $]3 \,;\, +\infty[$ : $S = \{5\}$.
:::

::: methode Chercher un exposant
Exemple : trouver le plus petit entier $n$ tel que $0{,}9^n \leqslant 0{,}05$.
1. $\ln$ est croissante : l’inéquation équivaut à $\ln(0{,}9^n) \leqslant \ln(0{,}05)$, soit $n\ln(0{,}9) \leqslant \ln(0{,}05)$.
2. On divise par $\ln(0{,}9)$, qui est **négatif** : l’inégalité change de sens, et $n \geqslant \dfrac{\ln(0{,}05)}{\ln(0{,}9)} \approx 28{,}4$.
3. Le plus petit entier est $n = 29$.
:::

### 4. Dérivée et variations

::: thm Dérivée
La fonction $\ln$ est dérivable sur $]0 \,;\, +\infty[$ et $\ln'(x) = \dfrac{1}{x}$.
Si $u$ est dérivable et strictement positive sur $I$, alors $\ln(u)$ est dérivable sur $I$ et $(\ln(u))' = \dfrac{u'}{u}$.
:::

::: exemple Démonstration
On admet que $\ln$ est dérivable. Pour tout $x > 0$, on pose $f(x) = \mathrm{e}^{\ln x}$. D’une part, $f(x) = x$, donc $f'(x) = 1$. D’autre part, $f$ est une composée : $f'(x) = \ln'(x) \times \mathrm{e}^{\ln x} = \ln'(x) \times x$. Donc $\ln'(x) \times x = 1$, soit $\ln'(x) = \dfrac{1}{x}$.
:::

::: prop
- $\ln$ est strictement croissante sur $]0 \,;\, +\infty[$, car $\dfrac{1}{x} > 0$.
- $\ln$ est concave sur $]0 \,;\, +\infty[$, car $\ln''(x) = -\dfrac{1}{x^2} < 0$.
- $\displaystyle\lim_{x \to 0} \ln x = -\infty$ et $\displaystyle\lim_{x \to +\infty} \ln x = +\infty$.
:::

<figure class="fig"><svg viewBox="0 0 406 132" width="406" height="132" font-family="Inter"><rect x="4" y="4" width="398" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="402.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">ln</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="188.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">1</text><text x="284.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">e</text><text x="380.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><line x1="90.0" y1="36.0" x2="90.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="94.0" y1="36.0" x2="94.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><text x="112.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−∞</text><text x="188.0" y="98.2" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="284.0" y="82.7" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><text x="380.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><line x1="125.9" y1="109.2" x2="170.0" y2="97.9" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="172.9,97.1 166.0,95.9 167.4,101.5" fill="#2F5BFF"/><line x1="203.4" y1="90.7" x2="265.6" y2="80.7" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="268.6,80.2 261.8,78.4 262.7,84.0" fill="#2F5BFF"/><line x1="299.2" y1="74.3" x2="358.3" y2="60.9" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="361.3,60.2 354.4,58.9 355.7,64.4" fill="#2F5BFF"/></svg></figure>


L’axe des ordonnées est asymptote verticale à la courbe de $\ln$.

### 5. Croissances comparées

::: thm
Pour tout entier naturel $n$ non nul :
$$\lim_{x \to +\infty} \frac{\ln x}{x^n} = 0 \qquad\qquad \lim_{x \to 0} x^n\ln x = 0$$
:::

On retient : « les puissances de $x$ l’emportent sur le logarithme ».

::: exemple Démonstration de $\displaystyle\lim_{x \to 0} x\ln x = 0$
Pour $x > 0$, on pose $X = \ln x$, donc $x = \mathrm{e}^X$ et $x\ln x = X\mathrm{e}^X$. Quand $x$ tend vers $0$, $X$ tend vers $-\infty$. Or $\displaystyle\lim_{X \to -\infty} X\mathrm{e}^X = 0$, par croissances comparées. Donc $\displaystyle\lim_{x \to 0} x\ln x = 0$.
:::

::: methode Lever une forme indéterminée
Exemple : limite de $f(x) = x - 3\ln x$ en $+\infty$. C’est une forme « $\infty - \infty$ ». On factorise par $x$ : $f(x) = x\left(1 - 3 \times \dfrac{\ln x}{x}\right)$. La parenthèse tend vers $1$, donc $\displaystyle\lim_{x \to +\infty} f(x) = +\infty$.
:::

## Exercices

### Niveau 1 · Calculer avec le logarithme

#### Exercice Valeurs exactes {Échauffement}
Simplifier chaque nombre, sans calculatrice.
1. $\ln(\mathrm{e}^5)$
2. $\mathrm{e}^{\ln 7}$
3. $\ln\left(\dfrac{1}{\mathrm{e}}\right)$
4. $\mathrm{e}^{2\ln 3}$
5. $\ln(\sqrt{\mathrm{e}})$
6. $\mathrm{e}^{-\ln 4}$

::: corrige
1. $5$
2. $7$
3. $-\ln \mathrm{e} = -1$
4. $(\mathrm{e}^{\ln 3})^2 = 3^2 = 9$
5. $\dfrac{1}{2}\ln \mathrm{e} = \dfrac{1}{2}$
6. $\dfrac{1}{\mathrm{e}^{\ln 4}} = \dfrac{1}{4}$
:::

#### Exercice Avec ln 2 et ln 3 {Échauffement}
Exprimer chaque nombre en fonction de $\ln 2$ et de $\ln 3$.
1. $\ln 12$
2. $\ln\left(\dfrac{2}{9}\right)$
3. $\ln(\sqrt{6})$
4. $\ln 72$
5. $\ln(0{,}75)$

::: corrige
1. $12 = 2^2 \times 3$ : $\ln 12 = 2\ln 2 + \ln 3$
2. $\ln 2 - \ln(3^2) = \ln 2 - 2\ln 3$
3. $\dfrac{1}{2}\ln(2 \times 3) = \dfrac{1}{2}(\ln 2 + \ln 3)$
4. $72 = 2^3 \times 3^2$ : $\ln 72 = 3\ln 2 + 2\ln 3$
5. $0{,}75 = \dfrac{3}{4}$ : $\ln(0{,}75) = \ln 3 - 2\ln 2$
:::

#### Exercice Un seul logarithme
Écrire chaque nombre sous la forme $\ln a$, avec $a > 0$.
1. $\ln 5 + \ln 4$
2. $2\ln 3 - \ln 6$
3. $3\ln 2 + \ln 5$
4. $\dfrac{1}{2}\ln 49 - \ln 7$
5. $1 + \ln 2$

::: corrige
1. $\ln 20$
2. $\ln\left(\dfrac{9}{6}\right) = \ln\left(\dfrac{3}{2}\right)$
3. $\ln(8 \times 5) = \ln 40$
4. $\ln 7 - \ln 7 = 0 = \ln 1$
5. $\ln \mathrm{e} + \ln 2 = \ln(2\mathrm{e})$
:::

#### Exercice Équations simples {Échauffement}
Résoudre chaque équation, en précisant les conditions sur $x$ s’il y en a.
1. $\ln x = 3$
2. $\mathrm{e}^x = 5$
3. $\ln(2x - 1) = 0$
4. $\mathrm{e}^{3x} = 2$
5. $\ln x = -2$
6. $\mathrm{e}^x + 1 = 0$

::: corrige
1. Pour $x > 0$ : $x = \mathrm{e}^3$. $S = \{\mathrm{e}^3\}$
2. $S = \{\ln 5\}$
3. Pour $x > \dfrac{1}{2}$ : $2x - 1 = 1$, soit $x = 1$. $S = \{1\}$
4. $3x = \ln 2$. $S = \left\{\dfrac{\ln 2}{3}\right\}$
5. Pour $x > 0$ : $S = \{\mathrm{e}^{-2}\}$
6. $\mathrm{e}^x = -1$ est impossible, car $\mathrm{e}^x > 0$. $S = \varnothing$
:::

### Niveau 2 · Équations, dérivées, limites

#### Exercice Équations
Résoudre chaque équation sur l’intervalle donné.
1. $\ln(x + 2) + \ln x = \ln 8$ sur $]0 \,;\, +\infty[$
2. $\ln(x^2) = \ln(3x + 4)$ sur $]0 \,;\, +\infty[$
3. $(\ln x)^2 - \ln x - 6 = 0$ sur $]0 \,;\, +\infty[$
4. $\mathrm{e}^{2x} - 5\mathrm{e}^x + 6 = 0$ sur $\mathbb{R}$

::: corrige
1. $x(x + 2) = 8$, soit $x^2 + 2x - 8 = 0$. Les racines sont $-4$ et $2$. $S = \{2\}$
2. $x^2 - 3x - 4 = 0$. Les racines sont $-1$ et $4$. $S = \{4\}$
3. On pose $X = \ln x$ : $X^2 - X - 6 = 0$. Les racines sont $-2$ et $3$. $S = \{\mathrm{e}^{-2} \,;\, \mathrm{e}^3\}$
4. On pose $X = \mathrm{e}^x$ : $X^2 - 5X + 6 = 0$. Les racines sont $2$ et $3$. $S = \{\ln 2 \,;\, \ln 3\}$
:::

#### Exercice Inéquations
Résoudre chaque inéquation, en commençant par les conditions sur $x$.
1. $\ln x \leqslant 2$
2. $\ln(3 - x) > 0$
3. $\mathrm{e}^{2x} \geqslant 7$
4. $\ln(2x + 1) < \ln(x + 4)$

::: corrige
1. Il faut $x > 0$. $x \leqslant \mathrm{e}^2$ : $S = \, ]0 \,;\, \mathrm{e}^2]$
2. Il faut $x < 3$. $3 - x > 1$, soit $x < 2$ : $S = \, ]-\infty \,;\, 2[$
3. $2x \geqslant \ln 7$ : $S = \left[\dfrac{\ln 7}{2} \,;\, +\infty\right[$
4. Il faut $x > -\dfrac{1}{2}$ et $x > -4$, donc $x > -\dfrac{1}{2}$. $2x + 1 < x + 4$, soit $x < 3$ : $S = \left]-\dfrac{1}{2} \,;\, 3\right[$
:::

#### Exercice Trouver un exposant
Déterminer le plus petit entier naturel $n$ qui convient.
1. $0{,}8^n \leqslant 0{,}01$
2. $1{,}03^n \geqslant 2$
3. $1 - 0{,}6^n > 0{,}99$

::: corrige
1. $n\ln(0{,}8) \leqslant \ln(0{,}01)$ et $\ln(0{,}8) < 0$ : $n \geqslant \dfrac{\ln(0{,}01)}{\ln(0{,}8)} \approx 20{,}6$. Donc $n = 21$.
2. $\ln(1{,}03) > 0$ : $n \geqslant \dfrac{\ln 2}{\ln(1{,}03)} \approx 23{,}4$. Donc $n = 24$.
3. $0{,}6^n < 0{,}01$ et $\ln(0{,}6) < 0$ : $n > \dfrac{\ln(0{,}01)}{\ln(0{,}6)} \approx 9{,}02$. Donc $n = 10$.
:::

#### Exercice Dériver
Calculer la dérivée de chaque fonction.
1. $f(x) = x\ln x$ sur $]0 \,;\, +\infty[$
2. $f(x) = \ln(x^2 + 1)$ sur $\mathbb{R}$
3. $f(x) = \dfrac{\ln x}{x}$ sur $]0 \,;\, +\infty[$
4. $f(x) = (\ln x)^2$ sur $]0 \,;\, +\infty[$
5. $f(x) = \ln(3x - 2)$ sur $\left]\dfrac{2}{3} \,;\, +\infty\right[$
6. $f(x) = x^2\ln x - x^2$ sur $]0 \,;\, +\infty[$

::: corrige
1. $f'(x) = \ln x + x \times \dfrac{1}{x} = \ln x + 1$
2. $f'(x) = \dfrac{2x}{x^2 + 1}$
3. $f'(x) = \dfrac{\frac{1}{x} \times x - \ln x}{x^2} = \dfrac{1 - \ln x}{x^2}$
4. $f'(x) = 2 \times \dfrac{1}{x} \times \ln x = \dfrac{2\ln x}{x}$
5. $f'(x) = \dfrac{3}{3x - 2}$
6. $f'(x) = 2x\ln x + x^2 \times \dfrac{1}{x} - 2x = 2x\ln x - x$
:::

#### Exercice Limites
Déterminer chaque limite.
1. $\displaystyle\lim_{x \to +\infty} (x - \ln x)$
2. $\displaystyle\lim_{x \to +\infty} \frac{\ln x}{x^2}$
3. $\displaystyle\lim_{x \to 0} x^2\ln x$
4. $\displaystyle\lim_{x \to 0} \frac{\ln x}{x}$
5. $\displaystyle\lim_{x \to +\infty} \ln\left(1 + \frac{1}{x}\right)$
6. $\displaystyle\lim_{x \to +\infty} (\ln(2x) - \ln(x + 1))$

::: corrige
1. $x\left(1 - \dfrac{\ln x}{x}\right)$ : la limite est $+\infty$.
2. $0$, par croissances comparées.
3. $0$, par croissances comparées.
4. $\ln x$ tend vers $-\infty$ et $\dfrac{1}{x}$ vers $+\infty$ : la limite est $-\infty$. (Ce n’est pas une forme indéterminée.)
5. $1 + \dfrac{1}{x}$ tend vers $1$ : la limite est $\ln 1 = 0$.
6. $\ln\left(\dfrac{2x}{x + 1}\right)$, et $\dfrac{2x}{x + 1}$ tend vers $2$ : la limite est $\ln 2$.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. Pour tous réels $a > 0$ et $b > 0$, $\ln(a + b) = \ln a + \ln b$.
2. Si $0 < x < 1$, alors $\ln x < 0$.
3. Pour tout réel $x$ non nul, $\ln(x^2) = 2\ln x$.
4. $\dfrac{\ln 8}{\ln 2} = 3$
5. La courbe de $\ln$ est en dessous de ses tangentes.

::: corrige
1. Faux : pour $a = b = 1$, $\ln 2 \neq 0$.
2. Vrai : $\ln$ est strictement croissante et $\ln 1 = 0$.
3. Faux : pour $x < 0$, $\ln x$ n’existe pas. C’est vrai seulement pour $x > 0$.
4. Vrai : $\ln 8 = \ln(2^3) = 3\ln 2$.
5. Vrai : $\ln$ est concave sur $]0 \,;\, +\infty[$.
:::

### Niveau 3 · Étudier des fonctions

#### Exercice Comparer ln x et x
$f(x) = x - \ln x$ sur $]0 \,;\, +\infty[$.
1. Déterminer les limites de $f$ en $0$ et en $+\infty$.
2. Montrer que $f'(x) = \dfrac{x - 1}{x}$ et dresser le tableau de variations de $f$.
3. En déduire que, pour tout $x > 0$, $\ln x \leqslant x - 1$.
4. Retrouver cette inégalité en utilisant une tangente à la courbe de $\ln$.

::: corrige
1. En $0$, $-\ln x$ tend vers $+\infty$ : la limite est $+\infty$. En $+\infty$, $f(x) = x\left(1 - \dfrac{\ln x}{x}\right)$ : la limite est $+\infty$.
2. $f'(x) = 1 - \dfrac{1}{x} = \dfrac{x - 1}{x}$, qui a le signe de $x - 1$. $f(1) = 1$.

<figure class="fig"><svg viewBox="0 0 358 132" width="358" height="132" font-family="Inter"><rect x="4" y="4" width="350" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="354.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="212.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">1</text><text x="332.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><line x1="90.0" y1="36.0" x2="90.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="94.0" y1="36.0" x2="94.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><text x="112.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><text x="212.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><text x="332.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><line x1="123.1" y1="72.1" x2="195.5" y2="109.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="198.1,110.8 193.8,105.4 191.2,110.4" fill="#2F5BFF"/><line x1="225.9" y1="110.8" x2="312.3" y2="66.2" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="314.9,64.8 308.0,65.2 310.6,70.3" fill="#2F5BFF"/></svg></figure>


3. Le minimum de $f$ est $1$ : $x - \ln x \geqslant 1$, soit $\ln x \leqslant x - 1$.
4. $\ln$ est concave : sa courbe est en dessous de sa tangente en $1$, d’équation $y = 1 \times (x - 1) + 0 = x - 1$.
:::

#### Exercice Le quotient ln x sur x
$f(x) = \dfrac{\ln x}{x}$ sur $]0 \,;\, +\infty[$.
1. Déterminer les limites de $f$ en $0$ et en $+\infty$. Donner les équations des asymptotes.
2. Étudier les variations de $f$ et dresser son tableau de variations.
3. Déterminer le nombre de solutions de l’équation $\ln x = \dfrac{x}{4}$.
4. Sans calculatrice, comparer $\dfrac{\ln \pi}{\pi}$ et $\dfrac{1}{\mathrm{e}}$, puis en déduire le plus grand des nombres $\mathrm{e}^{\pi}$ et $\pi^{\mathrm{e}}$. On admet que $\pi^{\mathrm{e}} = \mathrm{e}^{\mathrm{e}\ln \pi}$.

::: corrige
1. En $0$, la limite est $-\infty$ ; en $+\infty$, c’est $0$. Les asymptotes ont pour équations $x = 0$ et $y = 0$.
2. $f'(x) = \dfrac{1 - \ln x}{x^2}$, positif si $\ln x \leqslant 1$, soit $x \leqslant \mathrm{e}$. $f(\mathrm{e}) = \dfrac{1}{\mathrm{e}}$.

<figure class="fig"><svg viewBox="0 0 358 132" width="358" height="132" font-family="Inter"><rect x="4" y="4" width="350" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="354.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="212.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">e</text><text x="332.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><line x1="90.0" y1="36.0" x2="90.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="94.0" y1="36.0" x2="94.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><text x="112.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−∞</text><text x="212.0" y="54.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">1</text><line x1="206.8" y1="57.0" x2="217.2" y2="57.0" stroke="#0A0F1F" stroke-width="1.1"/><text x="212.0" y="69.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">e</text><text x="332.0" y="104.4" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><line x1="123.1" y1="101.9" x2="195.5" y2="64.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="198.1,63.2 191.2,63.6 193.8,68.6" fill="#2F5BFF"/><line x1="226.7" y1="61.3" x2="314.5" y2="93.1" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="317.3,94.1 312.3,89.2 310.3,94.6" fill="#2F5BFF"/></svg></figure>


3. L’équation équivaut à $f(x) = \dfrac{1}{4}$. $\dfrac{1}{\mathrm{e}} \approx 0{,}37 > \dfrac{1}{4}$. $f$ est continue. Sur $]0 \,;\, \mathrm{e}]$, elle est strictement croissante de $-\infty$ à $\dfrac{1}{\mathrm{e}}$ : une solution. Sur $[\mathrm{e} \,;\, +\infty[$, elle est strictement décroissante de $\dfrac{1}{\mathrm{e}}$ à $0$ : une solution. En tout, il y a deux solutions.
4. Le maximum de $f$ est atteint seulement en $\mathrm{e}$, et $\pi \neq \mathrm{e}$ : $\dfrac{\ln \pi}{\pi} < \dfrac{1}{\mathrm{e}}$. Donc $\mathrm{e}\ln \pi < \pi$, puis $\mathrm{e}^{\mathrm{e}\ln \pi} < \mathrm{e}^{\pi}$ : $\pi^{\mathrm{e}} < \mathrm{e}^{\pi}$.
:::

#### Exercice Logarithme d’une fonction
$f(x) = \ln(x^2 - 2x + 5)$.
1. Montrer que $f$ est définie sur $\mathbb{R}$.
2. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.
3. Calculer $f'(x)$ et étudier les variations de $f$.
4. Montrer que $f''(x) = \dfrac{-2(x + 1)(x - 3)}{(x^2 - 2x + 5)^2}$ et étudier la convexité de $f$.

::: corrige
1. $\Delta = 4 - 20 = -16 < 0$ : $x^2 - 2x + 5$ n’a pas de racine et reste strictement positif. $f$ est définie sur $\mathbb{R}$.
2. $x^2 - 2x + 5$ tend vers $+\infty$ : les deux limites sont $+\infty$.
3. $f'(x) = \dfrac{2x - 2}{x^2 - 2x + 5}$, qui a le signe de $x - 1$. $f$ est décroissante sur $]-\infty \,;\, 1]$ et croissante sur $[1 \,;\, +\infty[$. Son minimum est $f(1) = \ln 4$.
4. Le numérateur de $f''(x)$ est $2(x^2 - 2x + 5) - (2x - 2)^2 = -2x^2 + 4x + 6$, et $-2(x + 1)(x - 3) = -2x^2 + 4x + 6$. $f''(x) \geqslant 0$ entre $-1$ et $3$ : $f$ est convexe sur $[-1 \,;\, 3]$, et concave sur $]-\infty \,;\, -1]$ et sur $[3 \,;\, +\infty[$. Les points d’inflexion sont $(-1 \,;\, \ln 8)$ et $(3 \,;\, \ln 8)$.
:::

### Niveau 4 · Problèmes

#### Exercice Avec une fonction auxiliaire {Bac}
**Partie A.** On pose $g(x) = x^2 - 1 + \ln x$ sur $]0 \,;\, +\infty[$.
1. Étudier les variations de $g$.
2. Calculer $g(1)$ et en déduire le signe de $g(x)$.

**Partie B.** On pose $f(x) = x - \dfrac{\ln x}{x}$ sur $]0 \,;\, +\infty[$. On note $\mathcal{C}$ sa courbe.

3. Déterminer les limites de $f$ en $0$ et en $+\infty$.
4. Montrer que $f'(x) = \dfrac{g(x)}{x^2}$ et dresser le tableau de variations de $f$.
5. Étudier la position de $\mathcal{C}$ par rapport à la droite $d$ d’équation $y = x$.
6. $x \geqslant 1$. On note $M$ et $N$ les points de $\mathcal{C}$ et de $d$ d’abscisse $x$. Pour quelle valeur de $x$ la distance $MN$ est-elle maximale ? Donner ce maximum.

::: corrige
1. $g'(x) = 2x + \dfrac{1}{x} > 0$ : $g$ est strictement croissante.
2. $g(1) = 0$. Donc $g(x) < 0$ sur $]0 \,;\, 1[$ et $g(x) > 0$ sur $]1 \,;\, +\infty[$.
3. En $0$, $\dfrac{\ln x}{x}$ tend vers $-\infty$ : la limite est $+\infty$. En $+\infty$, $\dfrac{\ln x}{x}$ tend vers $0$ : la limite est $+\infty$.
4. $f'(x) = 1 - \dfrac{1 - \ln x}{x^2} = \dfrac{x^2 - 1 + \ln x}{x^2} = \dfrac{g(x)}{x^2}$, qui a le signe de $g(x)$. $f(1) = 1$.

<figure class="fig"><svg viewBox="0 0 358 132" width="358" height="132" font-family="Inter"><rect x="4" y="4" width="350" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="354.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="212.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">1</text><text x="332.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><line x1="90.0" y1="36.0" x2="90.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="94.0" y1="36.0" x2="94.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><text x="112.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><text x="212.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><text x="332.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><line x1="123.1" y1="72.1" x2="195.5" y2="109.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="198.1,110.8 193.8,105.4 191.2,110.4" fill="#2F5BFF"/><line x1="225.9" y1="110.8" x2="312.3" y2="66.2" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="314.9,64.8 308.0,65.2 310.6,70.3" fill="#2F5BFF"/></svg></figure>


5. $f(x) - x = -\dfrac{\ln x}{x}$, qui a le signe contraire de $\ln x$. $\mathcal{C}$ est au-dessus de $d$ sur $]0 \,;\, 1[$ et en dessous sur $]1 \,;\, +\infty[$. Elles se coupent au point $(1 \,;\, 1)$.
6. Pour $x \geqslant 1$, $MN = \dfrac{\ln x}{x}$. Sa dérivée est $\dfrac{1 - \ln x}{x^2}$, positive si $x \leqslant \mathrm{e}$ et négative ensuite. $MN$ est maximale pour $x = \mathrm{e}$ et vaut $\dfrac{1}{\mathrm{e}}$.
:::

#### Exercice Dater un os au carbone 14 {Bac}
À la mort d’un être vivant, le carbone 14 qu’il contient se désintègre peu à peu. $t$ années après la mort, la proportion de carbone 14 restante est $p(t) = \mathrm{e}^{-0{,}000121t}$.
1. Quelle proportion, en pourcentage arrondi au dixième, reste-t-il après $1\,000$ ans ?
2. La **demi-vie** est le temps au bout duquel il reste la moitié du carbone 14. La calculer, à l’année près.
3. Dans un os, il reste $30$ % du carbone 14. Estimer l’âge de cet os, à la dizaine d’années près.
4. La datation n’est plus fiable quand il reste moins de $1$ % du carbone 14. À partir de quel âge est-ce le cas ? Arrondir au millier d’années.

::: corrige
1. $p(1\,000) = \mathrm{e}^{-0{,}121} \approx 0{,}886$ : il reste environ $88{,}6$ %.
2. $\mathrm{e}^{-0{,}000121t} = 0{,}5$ équivaut à $t = \dfrac{\ln(0{,}5)}{-0{,}000121} = \dfrac{\ln 2}{0{,}000121} \approx 5\,728$ : la demi-vie est d’environ $5\,728$ ans.
3. $t = \dfrac{\ln(0{,}3)}{-0{,}000121} \approx 9\,950$ : l’os a environ $9\,950$ ans.
4. $\mathrm{e}^{-0{,}000121t} < 0{,}01$ équivaut à $t > \dfrac{\ln(0{,}01)}{-0{,}000121} \approx 38\,059$ : à partir d’environ $38\,000$ ans.
:::

#### Exercice Un placement {Bac}
Lina place $2\,000$ € sur un livret à $4$ % par an. À la fin de chaque année, après le versement des intérêts, elle ajoute $100$ €. On note $c_n$ le capital, en euros, après $n$ années : $c_0 = 2\,000$.
1. Calculer $c_1$ et justifier que, pour tout entier naturel $n$, $c_{n+1} = 1{,}04c_n + 100$.
2. On pose $v_n = c_n + 2\,500$. Démontrer que $(v_n)$ est géométrique et exprimer $v_n$ en fonction de $n$.
3. En déduire que, pour tout entier naturel $n$, $c_n = 4\,500 \times 1{,}04^n - 2\,500$.
4. Résoudre l’inéquation $c_n \geqslant 5\,000$. Au bout de combien d’années le capital dépasse-t-il $5\,000$ € ?
5. Compléter cette fonction, qui renvoie la réponse de la question 4.

```
def annees():
    c = 2000
    n = 0
    while ... :
        c = ...
        n = ...
    return n
```

::: corrige
1. $c_1 = 2\,000 \times 1{,}04 + 100 = 2\,180$. Augmenter de $4$ %, c’est multiplier par $1{,}04$. On ajoute ensuite $100$ € : $c_{n+1} = 1{,}04c_n + 100$.
2. $v_{n+1} = 1{,}04c_n + 100 + 2\,500 = 1{,}04c_n + 2\,600 = 1{,}04(c_n + 2\,500) = 1{,}04v_n$. $(v_n)$ est géométrique de raison $1{,}04$ et de premier terme $v_0 = 4\,500$. $v_n = 4\,500 \times 1{,}04^n$.
3. $c_n = v_n - 2\,500 = 4\,500 \times 1{,}04^n - 2\,500$
4. $4\,500 \times 1{,}04^n \geqslant 7\,500$, soit $1{,}04^n \geqslant \dfrac{5}{3}$. $\ln(1{,}04) > 0$, donc $n \geqslant \dfrac{\ln\left(\frac{5}{3}\right)}{\ln(1{,}04)} \approx 13{,}02$. Au bout de $14$ ans.
5. Par exemple :

```
def annees():
    c = 2000
    n = 0
    while c < 5000:
        c = 1.04 * c + 100
        n = n + 1
    return n
```
:::

#### Exercice L’idée de Briggs {Algorithmique}
Vers 1620, Henry Briggs calcule des logarithmes à la main, avec des racines carrées. En voici le principe. $x$ est un réel, $x > 1$. On pose $r_0 = x$ et, pour tout entier naturel $n$, $r_{n+1} = \sqrt{r_n}$.
1. Démontrer par récurrence que, pour tout entier naturel $n$, $\ln x = 2^n\ln(r_n)$.
2. Quand $n$ est grand, $r_n$ est proche de $1$. Déterminer une équation de la tangente à la courbe de $\ln$ en $1$, et en déduire que $\ln(r_n)$ est proche de $r_n - 1$.
3. Compléter cette fonction, qui renvoie une valeur approchée de $\ln x$ après $n$ racines carrées.

```
from math import sqrt

def briggs(x, n):
    r = x
    for i in range(n):
        r = ...
    return ...
```

4. Calculer à la main `briggs(2, 3)`, au centième. Comparer avec $\ln 2$.
5. La valeur renvoyée est-elle supérieure ou inférieure à $\ln x$ ? Justifier par la concavité de $\ln$.

::: corrige
1. **Initialisation** : $2^0\ln(r_0) = \ln x$. **Hérédité** : si $\ln x = 2^n\ln(r_n)$, comme $\ln(r_{n+1}) = \dfrac{1}{2}\ln(r_n)$, on a $\ln(r_n) = 2\ln(r_{n+1})$. Donc $\ln x = 2^{n+1}\ln(r_{n+1})$. **Conclusion** : la formule est vraie pour tout entier naturel $n$.
2. $\ln'(1) = 1$ et $\ln 1 = 0$ : la tangente a pour équation $y = x - 1$. Près de $1$, la courbe est proche de sa tangente, donc $\ln(r_n) \approx r_n - 1$.
3. On remplace $\ln(r_n)$ par $r_n - 1$ dans la formule de la question 1 :

```
from math import sqrt

def briggs(x, n):
    r = x
    for i in range(n):
        r = sqrt(r)
    return 2 ** n * (r - 1)
```

4. $r_1 \approx 1{,}41421$, $r_2 \approx 1{,}18921$ et $r_3 \approx 1{,}09051$. $8 \times 0{,}09051 \approx 0{,}72$, alors que $\ln 2 \approx 0{,}69$.
5. $\ln$ est concave : sa courbe est en dessous de sa tangente en $1$, donc $\ln(r_n) \leqslant r_n - 1$. On multiplie par $2^n > 0$ : la valeur renvoyée est supérieure ou égale à $\ln x$.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Simplifier $A = \ln(\mathrm{e}^3) - 2\ln\left(\dfrac{1}{\mathrm{e}}\right)$ et $B = \ln 50 - 2\ln 5$.
2. Résoudre $\ln(x - 1) + \ln(x + 1) = \ln 3$ sur $]1 \,;\, +\infty[$.
3. Démontrer que $\displaystyle\lim_{x \to 0} x\ln x = 0$. On rappelle que $\displaystyle\lim_{X \to -\infty} X\mathrm{e}^X = 0$.
4. $f(x) = x^2 - 2\ln x$ sur $]0 \,;\, +\infty[$.
   a. Déterminer les limites de $f$ en $0$ et en $+\infty$.
   b. Étudier les variations de $f$ et donner son minimum.
   c. Montrer que $f$ est convexe.

::: corrige
1. $A = 3 - 2 \times (-1) = 5$ et $B = \ln\left(\dfrac{50}{25}\right) = \ln 2$
2. $(x - 1)(x + 1) = 3$, soit $x^2 = 4$. Sur $]1 \,;\, +\infty[$, $S = \{2\}$.
3. Voir la démonstration du cours, partie 5.
4. a. En $0$, $-2\ln x$ tend vers $+\infty$ : la limite est $+\infty$. En $+\infty$, $f(x) = x^2\left(1 - 2 \times \dfrac{\ln x}{x^2}\right)$ : la limite est $+\infty$.
   b. $f'(x) = 2x - \dfrac{2}{x} = \dfrac{2(x - 1)(x + 1)}{x}$, qui a le signe de $x - 1$ sur $]0 \,;\, +\infty[$. $f$ est décroissante sur $]0 \,;\, 1]$ et croissante sur $[1 \,;\, +\infty[$. Son minimum est $f(1) = 1$.
   c. $f''(x) = 2 + \dfrac{2}{x^2} > 0$ : $f$ est convexe.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Résoudre l’inéquation $\ln(2x - 4) \leqslant \ln(x + 1)$.
2. On admet que $\ln$ est dérivable sur $]0 \,;\, +\infty[$. Démontrer que $\ln'(x) = \dfrac{1}{x}$.
3. $f(x) = \dfrac{1 + \ln x}{x}$ sur $]0 \,;\, +\infty[$.
   a. Déterminer les limites de $f$ en $0$ et en $+\infty$.
   b. Montrer que $f'(x) = -\dfrac{\ln x}{x^2}$ et étudier les variations de $f$.
   c. Montrer que $f''(x) = \dfrac{2\ln x - 1}{x^3}$ et donner l’abscisse du point d’inflexion.
4. Déterminer le plus petit entier naturel $n$ tel que $1{,}05^n > 3$.

::: corrige
1. Il faut $2x - 4 > 0$ et $x + 1 > 0$, soit $x > 2$. $2x - 4 \leqslant x + 1$ équivaut à $x \leqslant 5$. $S = \, ]2 \,;\, 5]$
2. Voir la démonstration du cours, partie 4.
3. a. En $0$, $1 + \ln x$ tend vers $-\infty$ et $\dfrac{1}{x}$ vers $+\infty$ : la limite est $-\infty$. En $+\infty$, $f(x) = \dfrac{1}{x} + \dfrac{\ln x}{x}$ tend vers $0$.
   b. $f'(x) = \dfrac{\frac{1}{x} \times x - (1 + \ln x)}{x^2} = -\dfrac{\ln x}{x^2}$. $f$ est croissante sur $]0 \,;\, 1]$ et décroissante sur $[1 \,;\, +\infty[$. Son maximum est $f(1) = 1$.
   c. $f''(x) = -\dfrac{\frac{1}{x} \times x^2 - 2x\ln x}{x^4} = \dfrac{2\ln x - 1}{x^3}$. $f''$ s’annule en changeant de signe quand $\ln x = \dfrac{1}{2}$ : l’abscisse du point d’inflexion est $\sqrt{\mathrm{e}}$.
4. $n > \dfrac{\ln 3}{\ln(1{,}05)} \approx 22{,}5$ : $n = 23$.
:::

#### Exercice Défi : une limite célèbre {Approfondissement}
Pour tout entier $n \geqslant 1$, on pose $u_n = \left(1 + \dfrac{1}{n}\right)^n$.
1. Calculer $u_1$, $u_2$ et, à la calculatrice, une valeur approchée de $u_{1\,000}$ au millième.
2. En utilisant le nombre dérivé de $\ln$ en $1$, démontrer que $\displaystyle\lim_{h \to 0} \frac{\ln(1 + h)}{h} = 1$.
3. Exprimer $\ln(u_n)$, puis démontrer que $\displaystyle\lim_{n \to +\infty} u_n = \mathrm{e}$.
4. $x$ est un réel strictement positif. Démontrer de même que $\displaystyle\lim_{n \to +\infty} \left(1 + \frac{x}{n}\right)^n = \mathrm{e}^x$.

::: corrige
1. $u_1 = 2$, $u_2 = \dfrac{9}{4} = 2{,}25$ et $u_{1\,000} \approx 2{,}717$
2. $\dfrac{\ln(1 + h)}{h} = \dfrac{\ln(1 + h) - \ln 1}{h}$ est le taux de variation de $\ln$ entre $1$ et $1 + h$. Il tend vers $\ln'(1) = 1$.
3. $\ln(u_n) = n\ln\left(1 + \dfrac{1}{n}\right) = \dfrac{\ln\left(1 + \frac{1}{n}\right)}{\frac{1}{n}}$. Quand $n$ tend vers $+\infty$, $h = \dfrac{1}{n}$ tend vers $0$, donc $\ln(u_n)$ tend vers $1$. Comme $u_n = \mathrm{e}^{\ln(u_n)}$ et que l’exponentielle est continue, $u_n$ tend vers $\mathrm{e}^1 = \mathrm{e}$.
4. $\ln\left(\left(1 + \dfrac{x}{n}\right)^n\right) = n\ln\left(1 + \dfrac{x}{n}\right) = x \times \dfrac{\ln\left(1 + \frac{x}{n}\right)}{\frac{x}{n}}$. Avec $h = \dfrac{x}{n}$, qui tend vers $0$, on obtient la limite $x$. Donc la suite tend vers $\mathrm{e}^x$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Équations et inéquations
Résoudre, en commençant par les conditions sur $x$ s’il y en a.
1. $\mathrm{e}^{5x} = 7$
2. $\ln x + \ln(x - 6) = \ln 7$
3. $\ln(5x + 3) = 3$
4. $\ln(2x + 2) = 3$
5. $\ln x > 4$
6. $\mathrm{e}^{-3x} < 3$
7. $\ln(x + 1) \leqslant \ln 6$
8. $\ln(x - 2) \leqslant \ln 5$
9. $\mathrm{e}^{2x} - 9\mathrm{e}^x + 20 = 0$
10. $\ln x > -2$

::: corrige
1. $x = \dfrac{\ln 7}{5}$
2. Pour $x > 6$ : $x = 7$
3. Pour $x > -\dfrac{3}{5}$ : $x = \dfrac{\mathrm{e}^{3} - 3}{5}$
4. Pour $x > -1$ : $x = \dfrac{\mathrm{e}^{3} - 2}{2}$
5. $x > \mathrm{e}^{4}$
6. $x > -\dfrac{\ln 3}{3}$
7. Pour $x > -1$ : $S = \, ]-1 \,;\, 5]$
8. Pour $x > 2$ : $S = \, ]2 \,;\, 7]$
9. $x = \ln 4$ ou $x = \ln 5$
10. $x > \mathrm{e}^{-2}$
:::

#### Exercice Dériver avec un logarithme
Calculer la dérivée de la fonction, sur un intervalle où elle est dérivable.
1. $f(x) = x^4\ln x$
2. $f(x) = \ln(x + 6)$
3. $f(x) = 2x^2 + 9\ln x$
4. $f(x) = \ln(x + 5)$
5. $f(x) = (4x + 1)\ln x$
6. $f(x) = \dfrac{\ln x + 5}{x}$
7. $f(x) = x^2 - 2\ln x$
8. $f(x) = x^2\ln x$

::: corrige
1. $f'(x) = x^3(4\ln x + 1)$
2. $f'(x) = \dfrac{1}{x + 6}$
3. $f'(x) = 4x + \dfrac{9}{x}$
4. $f'(x) = \dfrac{1}{x + 5}$
5. $f'(x) = 4\ln x + \dfrac{4x + 1}{x}$
6. $f'(x) = \dfrac{-4 - \ln x}{x^2}$
7. $f'(x) = 2x - \dfrac{2}{x}$
8. $f'(x) = x(2\ln x + 1)$
:::
