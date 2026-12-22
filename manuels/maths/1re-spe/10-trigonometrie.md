---
titre: Trigonométrie
niveau: 1re spécialité
matiere: maths
numero: 10
objectifs: Utiliser le radian | Placer un réel sur le cercle trigonométrique | Connaître les valeurs remarquables | Utiliser les symétries du cercle
---

## Le cours

### 1. Le cercle trigonométrique

::: def
Dans un repère orthonormé d’origine $O$, le **cercle trigonométrique** est le cercle de centre $O$ et de rayon $1$, sur lequel on a choisi un sens de parcours : le sens **inverse** des aiguilles d’une montre, appelé **sens direct**.
:::

Sa longueur est $2\pi \times 1 = 2\pi$.

::: prop Enrouler la droite des réels
On imagine que l’on enroule la droite graduée des réels autour du cercle trigonométrique, en plaçant son zéro au point $I(1 \,;\, 0)$. À chaque réel $x$ correspond ainsi un point $M$ du cercle, appelé **image** de $x$ :
- si $x$ est positif, on parcourt une distance $x$ sur le cercle dans le sens direct, à partir de $I$ ;
- si $x$ est négatif, on tourne dans l’autre sens.

Un tour complet mesure $2\pi$ : les réels $x$, $x + 2\pi$, $x - 2\pi$, $x + 4\pi$… ont la même image.
:::

<figure class="fig"><svg viewBox="0 0 284 286" width="284" height="286" font-family="Inter"><line x1="20.2" y1="146.0" x2="260.1" y2="146.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="263.1,146.0 256.7,143.1 256.7,148.9" fill="#0A0F1F"/><line x1="138.0" y1="263.8" x2="138.0" y2="23.9" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="138.0,20.9 135.1,27.3 140.9,27.3" fill="#0A0F1F"/><circle cx="138.0" cy="146.0" r="92" fill="none" stroke="#0A0F1F" stroke-width="1.7"/><path d="M230.0 146.0A92 92 0 0 0 203.1 80.9" fill="none" stroke="#FF5A4E" stroke-width="3.6"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="128.0" y="161.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="240.0" y="161.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">I</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="128.0" y="48.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">J</text><circle cx="230.0" cy="146.0" r="3.6" fill="#0A0F1F"/><circle cx="138.0" cy="54.0" r="3.6" fill="#0A0F1F"/><circle cx="46.0" cy="146.0" r="3.6" fill="#0A0F1F"/><circle cx="138.0" cy="238.0" r="3.6" fill="#0A0F1F"/><circle cx="203.1" cy="80.9" r="3.6" fill="#2F5BFF"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="216.7" y="65.3" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">π</text><line x1="211.5" y1="68.3" x2="221.9" y2="68.3" stroke="#2F5BFF" stroke-width="1.1"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="216.7" y="80.8" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">4</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="242.0" y="134.4" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">0</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="153.6" y="30.8" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">π</text><line x1="148.4" y1="33.8" x2="158.8" y2="33.8" stroke="#0A0F1F" stroke-width="1.1"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="153.6" y="46.3" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">2</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="32.2" y="134.4" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">π</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="158.2" y="255.2" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">3π</text><line x1="149.3" y1="258.2" x2="167.1" y2="258.2" stroke="#0A0F1F" stroke-width="1.1"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="158.2" y="270.7" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">2</text></svg></figure>



### 2. Le radian

::: def
Un angle au centre du cercle trigonométrique mesure **$1$ radian** s’il découpe un arc de longueur $1$. La mesure en radians d’un angle au centre est la longueur de l’arc qu’il découpe sur ce cercle.
:::

::: prop
$180^\circ$ correspondent à $\pi$ radians. Les mesures en degrés et en radians sont proportionnelles.

| Degrés | $0$ | $30$ | $45$ | $60$ | $90$ | $180$ | $360$ |
|---|---|---|---|---|---|---|---|
| Radians | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ | $2\pi$ |

Sur un cercle de rayon $R$, un angle au centre de $\alpha$ radians découpe un arc de longueur $R\alpha$.
:::

::: exemple
- $150^\circ$ : $150 \times \dfrac{\pi}{180} = \dfrac{5\pi}{6}$ radians.
- $\dfrac{2\pi}{5}$ radians : $\dfrac{2}{5} \times 180 = 72^\circ$.
- Sur un cercle de rayon $6$ cm, un angle de $\dfrac{\pi}{3}$ découpe un arc de longueur $6 \times \dfrac{\pi}{3} = 2\pi$ cm.
:::

### 3. Cosinus et sinus d’un réel

::: def
$x$ est un réel et $M$ est son image sur le cercle trigonométrique. Le **cosinus** de $x$ est l’**abscisse** de $M$, et le **sinus** de $x$ est l’**ordonnée** de $M$ : $M(\cos x \,;\, \sin x)$.
:::

<figure class="fig"><svg viewBox="0 0 300 302" width="300" height="302" font-family="Inter"><line x1="18.0" y1="154.0" x2="279.0" y2="154.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="282.0,154.0 275.6,151.1 275.6,156.9" fill="#0A0F1F"/><line x1="146.0" y1="282.0" x2="146.0" y2="21.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="146.0,18.0 143.1,24.4 148.9,24.4" fill="#0A0F1F"/><circle cx="146.0" cy="154.0" r="100" fill="none" stroke="#0A0F1F" stroke-width="1.7"/><path d="M246.0 154.0A100 100 0 0 0 203.4 72.1" fill="none" stroke="#FF5A4E" stroke-width="3.6"/><line x1="203.4" y1="72.1" x2="203.4" y2="154.0" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="203.4" y1="72.1" x2="146.0" y2="72.1" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="146.0" y1="154.0" x2="203.4" y2="72.1" stroke="#0A0F1F" stroke-width="1.4"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="136.0" y="169.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><circle cx="203.4" cy="72.1" r="3.6" fill="#2F5BFF"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="215.4" y="59.9" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">M</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="176.0" y="171.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">cos x</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="122.0" y="76.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">sin x</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="248.0" y="105.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">x</text></svg></figure>


::: prop
Pour tout réel $x$ :
- $-1 \leqslant \cos x \leqslant 1$ et $-1 \leqslant \sin x \leqslant 1$ ;
- $\cos^2 x + \sin^2 x = 1$ ;
- $\cos(x + 2\pi) = \cos x$ et $\sin(x + 2\pi) = \sin x$.
:::

::: exemple Démonstration de $\cos^2 x + \sin^2 x = 1$
$M(\cos x \,;\, \sin x)$ est sur le cercle de centre $O$ et de rayon $1$, donc $OM = 1$. Or $OM^2 = \cos^2 x + \sin^2 x$.
:::

::: astuce Lien avec le triangle rectangle
Si $x$ est compris entre $0$ et $\dfrac{\pi}{2}$, on retrouve le cosinus et le sinus de l’angle aigu vus au collège : l’hypoténuse $[OM]$ mesure $1$.
:::

### 4. Valeurs remarquables

| $x$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ |
|---|---|---|---|---|---|---|
| $\cos x$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ | $-1$ |
| $\sin x$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ | $0$ |

::: exemple Démonstration pour $\pi/4$
Le point $M$ image de $\dfrac{\pi}{4}$ est sur la bissectrice de l’angle droit formé par les axes, donc ses deux coordonnées sont égales : $\cos\dfrac{\pi}{4} = \sin\dfrac{\pi}{4}$. Alors $2\cos^2\dfrac{\pi}{4} = 1$, donc $\cos^2\dfrac{\pi}{4} = \dfrac{1}{2}$. Comme $\cos\dfrac{\pi}{4} > 0$, on obtient $\cos\dfrac{\pi}{4} = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$.
:::

::: exemple Démonstration pour $\pi/3$
On note $I(1 \,;\, 0)$ et $M$ l’image de $\dfrac{\pi}{3}$. Dans le triangle $OIM$, $OI = OM = 1$ et l’angle en $O$ mesure $60^\circ$ : ce triangle est équilatéral. La hauteur issue de $M$ coupe $[OI]$ en son milieu, donc l’abscisse de $M$ est $\dfrac{1}{2}$ : $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$.

Puis $\sin^2\dfrac{\pi}{3} = 1 - \dfrac{1}{4} = \dfrac{3}{4}$ et $\sin\dfrac{\pi}{3} > 0$, donc $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$.
:::

### 5. Lire les angles associés sur le cercle

On place l’image de $x$, puis on utilise les symétries du cercle.

<figure class="fig"><svg viewBox="0 0 284 286" width="284" height="286" font-family="Inter"><line x1="20.2" y1="146.0" x2="260.1" y2="146.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="263.1,146.0 256.7,143.1 256.7,148.9" fill="#0A0F1F"/><line x1="138.0" y1="263.8" x2="138.0" y2="23.9" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="138.0,20.9 135.1,27.3 140.9,27.3" fill="#0A0F1F"/><circle cx="138.0" cy="146.0" r="92" fill="none" stroke="#0A0F1F" stroke-width="1.7"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="128.0" y="161.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><circle cx="213.4" cy="93.2" r="3.6" fill="#2F5BFF"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="229.2" y="87.1" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">x</text><circle cx="62.6" cy="93.2" r="3.6" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="40.0" y="82.4" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">π − x</text><circle cx="62.6" cy="198.8" r="3.6" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="40.0" y="219.6" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">π + x</text><circle cx="213.4" cy="198.8" r="3.6" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="229.2" y="214.9" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">−x</text></svg></figure>


::: prop
Pour tout réel $x$ :
- $\cos(-x) = \cos x$ et $\sin(-x) = -\sin x$ (symétrie par rapport à l’axe des abscisses) ;
- $\cos(\pi - x) = -\cos x$ et $\sin(\pi - x) = \sin x$ (symétrie par rapport à l’axe des ordonnées) ;
- $\cos(\pi + x) = -\cos x$ et $\sin(\pi + x) = -\sin x$ (symétrie par rapport à $O$).
:::

::: attention
Ces formules ne s’apprennent pas par cœur : on refait le dessin et on lit les coordonnées.
:::

::: methode Calculer un cosinus ou un sinus
Exemple : $\cos\dfrac{5\pi}{6}$ et $\sin\dfrac{5\pi}{6}$.
1. On écrit le réel avec une valeur remarquable : $\dfrac{5\pi}{6} = \pi - \dfrac{\pi}{6}$.
2. On place le point : il est dans le quart de cercle en haut à gauche. L’abscisse est négative et l’ordonnée est positive.
3. On conclut : $\cos\dfrac{5\pi}{6} = -\cos\dfrac{\pi}{6} = -\dfrac{\sqrt{3}}{2}$ et $\sin\dfrac{5\pi}{6} = \sin\dfrac{\pi}{6} = \dfrac{1}{2}$.
:::

## Exercices

### Niveau 1 · Radians et cercle

#### Exercice {Échauffement}
Convertir en radians.
1. $60^\circ$
2. $120^\circ$
3. $225^\circ$
4. $10^\circ$

::: corrige
On multiplie par $\dfrac{\pi}{180}$.
1. $\dfrac{\pi}{3}$
2. $\dfrac{2\pi}{3}$
3. $\dfrac{225\pi}{180} = \dfrac{5\pi}{4}$
4. $\dfrac{\pi}{18}$
:::

#### Exercice {Échauffement}
Convertir en degrés.
1. $\dfrac{\pi}{5}$
2. $\dfrac{7\pi}{6}$
3. $\dfrac{3\pi}{4}$
4. $\dfrac{\pi}{12}$

::: corrige
On remplace $\pi$ par $180^\circ$.
1. $36^\circ$
2. $210^\circ$
3. $135^\circ$
4. $15^\circ$
:::

#### Exercice Longueurs d’arc
1. Sur un cercle de rayon $10$ cm, calculer la longueur de l’arc découpé par un angle au centre de $\dfrac{2\pi}{5}$ radians.
2. Une roue de rayon $35$ cm tourne d’un angle de $90^\circ$. De quelle distance un point du pneu se déplace-t-il sur le cercle ? Donner la valeur exacte, puis une valeur approchée au centimètre.
3. Sur un cercle de rayon $4$ cm, un arc mesure $6$ cm. Quelle est la mesure, en radians, de l’angle au centre ?

::: corrige
1. $10 \times \dfrac{2\pi}{5} = 4\pi$ cm, soit environ $12{,}6$ cm.
2. $90^\circ = \dfrac{\pi}{2}$ radians. $35 \times \dfrac{\pi}{2} = \dfrac{35\pi}{2} \approx 55$ cm.
3. $R\alpha = 6$, donc $\alpha = \dfrac{6}{4} = 1{,}5$ radian.
:::

#### Exercice Lire des points sur le cercle
Le cercle trigonométrique est partagé en $12$ parts égales. Donner un réel de $[0 \,;\, 2\pi[$ qui a pour image chacun des points $A$, $B$, $C$, $D$ et $E$.

<figure class="fig"><svg viewBox="0 0 284 286" width="284" height="286" font-family="Inter"><line x1="20.2" y1="146.0" x2="260.1" y2="146.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="263.1,146.0 256.7,143.1 256.7,148.9" fill="#0A0F1F"/><line x1="138.0" y1="263.8" x2="138.0" y2="23.9" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="138.0,20.9 135.1,27.3 140.9,27.3" fill="#0A0F1F"/><circle cx="138.0" cy="146.0" r="92" fill="none" stroke="#0A0F1F" stroke-width="1.7"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="128.0" y="161.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><circle cx="230.0" cy="146.0" r="3.6" fill="#8A93AD"/><circle cx="217.7" cy="100.0" r="3.6" fill="#8A93AD"/><circle cx="184.0" cy="66.3" r="3.6" fill="#8A93AD"/><circle cx="138.0" cy="54.0" r="3.6" fill="#8A93AD"/><circle cx="92.0" cy="66.3" r="3.6" fill="#8A93AD"/><circle cx="58.3" cy="100.0" r="3.6" fill="#8A93AD"/><circle cx="46.0" cy="146.0" r="3.6" fill="#8A93AD"/><circle cx="58.3" cy="192.0" r="3.6" fill="#8A93AD"/><circle cx="92.0" cy="225.7" r="3.6" fill="#8A93AD"/><circle cx="138.0" cy="238.0" r="3.6" fill="#8A93AD"/><circle cx="184.0" cy="225.7" r="3.6" fill="#8A93AD"/><circle cx="217.7" cy="192.0" r="3.6" fill="#8A93AD"/><circle cx="184.0" cy="66.3" r="3.6" fill="#2F5BFF"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="193.7" y="54.6" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">A</text><circle cx="138.0" cy="54.0" r="3.6" fill="#2F5BFF"/><circle cx="58.3" cy="100.0" r="3.6" fill="#2F5BFF"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="41.6" y="95.3" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">C</text><circle cx="92.0" cy="225.7" r="3.6" fill="#2F5BFF"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="82.3" y="247.4" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">D</text><circle cx="217.7" cy="192.0" r="3.6" fill="#2F5BFF"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="234.4" y="206.7" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="151.8" y="44.2" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">B</text></svg></figure>



::: corrige
Chaque part mesure $\dfrac{2\pi}{12} = \dfrac{\pi}{6}$.
- $A$ : $2 \times \dfrac{\pi}{6} = \dfrac{\pi}{3}$
- $B$ : $3 \times \dfrac{\pi}{6} = \dfrac{\pi}{2}$
- $C$ : $\dfrac{5\pi}{6}$
- $D$ : $8 \times \dfrac{\pi}{6} = \dfrac{4\pi}{3}$
- $E$ : $\dfrac{11\pi}{6}$
:::

### Niveau 2 · Images et valeurs remarquables

#### Exercice Plusieurs réels, un seul point {Échauffement}
1. Les réels $\dfrac{\pi}{3}$ et $\dfrac{7\pi}{3}$ ont-ils la même image sur le cercle trigonométrique ?
2. Même question pour $\dfrac{3\pi}{4}$ et $-\dfrac{5\pi}{4}$.
3. Même question pour $\dfrac{\pi}{6}$ et $\dfrac{7\pi}{6}$.
4. Trouver le réel de $[0 \,;\, 2\pi[$ qui a la même image que $\dfrac{25\pi}{4}$.

::: corrige
Deux réels ont la même image si leur différence est un multiple entier de $2\pi$.
1. $\dfrac{7\pi}{3} - \dfrac{\pi}{3} = 2\pi$ : oui.
2. $\dfrac{3\pi}{4} + \dfrac{5\pi}{4} = 2\pi$ : oui.
3. $\dfrac{7\pi}{6} - \dfrac{\pi}{6} = \pi$ : non, les deux points sont opposés sur le cercle.
4. $\dfrac{25\pi}{4} = \dfrac{24\pi}{4} + \dfrac{\pi}{4} = 3 \times 2\pi + \dfrac{\pi}{4}$ : c’est $\dfrac{\pi}{4}$.
:::

#### Exercice Valeurs exactes {Échauffement}
Donner la valeur exacte.
1. $\cos\dfrac{\pi}{3}$
2. $\sin\dfrac{\pi}{4}$
3. $\cos\pi$
4. $\sin\left(-\dfrac{\pi}{2}\right)$
5. $\cos\dfrac{\pi}{6}$
6. $\sin 5\pi$

::: corrige
1. $\dfrac{1}{2}$
2. $\dfrac{\sqrt{2}}{2}$
3. $-1$
4. $-1$
5. $\dfrac{\sqrt{3}}{2}$
6. $5\pi = 2 \times 2\pi + \pi$, donc $\sin 5\pi = \sin\pi = 0$.
:::

#### Exercice Avec les symétries
Calculer le cosinus et le sinus de chaque réel.
1. $\dfrac{2\pi}{3}$
2. $\dfrac{5\pi}{4}$
3. $-\dfrac{\pi}{6}$
4. $\dfrac{11\pi}{6}$

::: corrige
1. $\dfrac{2\pi}{3} = \pi - \dfrac{\pi}{3}$ : $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$ et $\sin\dfrac{2\pi}{3} = \dfrac{\sqrt{3}}{2}$.
2. $\dfrac{5\pi}{4} = \pi + \dfrac{\pi}{4}$ : le cosinus et le sinus valent tous les deux $-\dfrac{\sqrt{2}}{2}$.
3. $\cos\left(-\dfrac{\pi}{6}\right) = \dfrac{\sqrt{3}}{2}$ et $\sin\left(-\dfrac{\pi}{6}\right) = -\dfrac{1}{2}$.
4. $\dfrac{11\pi}{6} = 2\pi - \dfrac{\pi}{6}$ a la même image que $-\dfrac{\pi}{6}$ : $\cos\dfrac{11\pi}{6} = \dfrac{\sqrt{3}}{2}$ et $\sin\dfrac{11\pi}{6} = -\dfrac{1}{2}$.
:::

#### Exercice Signe d’un cosinus, signe d’un sinus
Sans calculatrice, donner le signe de chaque nombre.
1. $\cos\dfrac{3\pi}{5}$
2. $\sin\dfrac{4\pi}{5}$
3. $\sin\dfrac{9\pi}{8}$
4. $\cos\left(-\dfrac{\pi}{7}\right)$

::: corrige
1. $\dfrac{\pi}{2} < \dfrac{3\pi}{5} < \pi$ : le point est à gauche de l’axe des ordonnées, donc le cosinus est négatif.
2. $0 < \dfrac{4\pi}{5} < \pi$ : le point est au-dessus de l’axe des abscisses, donc le sinus est positif.
3. $\pi < \dfrac{9\pi}{8} < 2\pi$ : le sinus est négatif.
4. $-\dfrac{\pi}{2} < -\dfrac{\pi}{7} < 0$ : le cosinus est positif.
:::

### Niveau 3 · Calculer et résoudre

#### Exercice Utiliser $\cos^2 x + \sin^2 x = 1$ {Échauffement}
1. $x \in \left[0 \,;\, \dfrac{\pi}{2}\right]$ et $\cos x = \dfrac{3}{5}$. Calculer $\sin x$.
2. $x \in \left[\dfrac{\pi}{2} \,;\, \pi\right]$ et $\sin x = \dfrac{1}{3}$. Calculer $\cos x$.

::: corrige
1. $\sin^2 x = 1 - \dfrac{9}{25} = \dfrac{16}{25}$. Sur cet intervalle, $\sin x \geqslant 0$, donc $\sin x = \dfrac{4}{5}$.
2. $\cos^2 x = 1 - \dfrac{1}{9} = \dfrac{8}{9}$. Sur cet intervalle, $\cos x \leqslant 0$, donc $\cos x = -\dfrac{\sqrt{8}}{3} = -\dfrac{2\sqrt{2}}{3}$.
:::

#### Exercice Simplifier
Simplifier, pour tout réel $x$.
1. $A = \cos(-x) + \cos(\pi + x)$
2. $B = \sin(\pi - x) + \sin(-x) + \sin(x + 2\pi)$
3. $C = (\cos x + \sin x)^2 + (\cos x - \sin x)^2$

::: corrige
1. $A = \cos x - \cos x = 0$
2. $B = \sin x - \sin x + \sin x = \sin x$
3. $C = \cos^2 x + 2\cos x\sin x + \sin^2 x + \cos^2 x - 2\cos x\sin x + \sin^2 x = 2(\cos^2 x + \sin^2 x) = 2$
:::

#### Exercice Trouver un angle
À l’aide du cercle trigonométrique, trouver tous les réels $x$ de l’intervalle $[0 \,;\, 2\pi[$ tels que :
1. $\cos x = \dfrac{1}{2}$
2. $\sin x = \dfrac{\sqrt{2}}{2}$
3. $\sin x = -1$
4. $\cos x = -\dfrac{\sqrt{3}}{2}$

::: corrige
1. Deux points du cercle ont pour abscisse $\dfrac{1}{2}$ : $x = \dfrac{\pi}{3}$ ou $x = 2\pi - \dfrac{\pi}{3} = \dfrac{5\pi}{3}$.
2. Deux points ont pour ordonnée $\dfrac{\sqrt{2}}{2}$ : $x = \dfrac{\pi}{4}$ ou $x = \pi - \dfrac{\pi}{4} = \dfrac{3\pi}{4}$.
3. Un seul point a pour ordonnée $-1$ : $x = \dfrac{3\pi}{2}$.
4. $x = \pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$ ou $x = \pi + \dfrac{\pi}{6} = \dfrac{7\pi}{6}$.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. Pour tout réel $x$, $\cos x + \sin x = 1$.
2. Il existe un réel $x$ tel que $\cos x = 1{,}2$.
3. $\sin\dfrac{\pi}{3} = 2\sin\dfrac{\pi}{6}$
4. Si $\cos x = \cos y$, alors $x = y$.

::: corrige
1. Faux : pour $x = \pi$, $\cos\pi + \sin\pi = -1$.
2. Faux : un cosinus est toujours compris entre $-1$ et $1$.
3. Faux : $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$ et $2\sin\dfrac{\pi}{6} = 1$.
4. Faux : $\cos 0 = \cos 2\pi$, mais $0 \neq 2\pi$.
:::

### Niveau 4 · Problèmes

#### Exercice La grande roue
Une grande roue a un rayon de $20$ m et son centre $O$ est à $22$ m du sol. Elle tourne dans le sens direct. On repère une cabine par l’angle $x$, en radians, à partir du point $I$ situé à droite du centre, à la même hauteur que lui.

<figure class="fig"><svg viewBox="0 0 250 232" width="250" height="232" font-family="Inter"><circle cx="125" cy="104" r="84" fill="none" stroke="#0A0F1F" stroke-width="1.8"/><line x1="20.0" y1="212.0" x2="230.0" y2="212.0" stroke="#0A0F1F" stroke-width="2"/><text x="222.0" y="227.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">sol</text><line x1="125.0" y1="104.0" x2="209.0" y2="104.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="222.0" y="108.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">I</text><text x="114.0" y="108.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><line x1="125.0" y1="104.0" x2="184.4" y2="44.6" stroke="#2F5BFF" stroke-width="1.8"/><circle cx="184.4" cy="44.6" r="5" fill="#2F5BFF"/><text x="199.0" y="40.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">M</text><path d="M153 104A28 28 0 0 0 144.8 84.2" fill="none" stroke="#FF5A4E" stroke-width="1.8"/><text x="162.0" y="93.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><line x1="125.0" y1="108.0" x2="125.0" y2="212.0" stroke="#0A0F1F" stroke-width="1.2" stroke-dasharray="4 4"/><text x="146.0" y="168.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">22 m</text><text x="146.0" y="62.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20 m</text></svg></figure>


1. Montrer que la hauteur de la cabine par rapport au sol est $H(x) = 22 + 20\sin x$, en mètres.
2. Calculer cette hauteur pour $x = 0$, $x = \dfrac{\pi}{6}$, $x = \dfrac{\pi}{2}$ et $x = \dfrac{3\pi}{2}$.
3. La roue fait un tour en $6$ minutes, à vitesse constante. De quel angle tourne-t-elle en une minute ? Quelle distance une cabine parcourt-elle en une minute, à $0{,}1$ m près ?

::: corrige
1. Dans un repère de centre $O$, l’ordonnée de $M$ est $20\sin x$, car le rayon est $20$. On ajoute la hauteur du centre, $22$ m.
2. $H(0) = 22$ m ; $H\left(\dfrac{\pi}{6}\right) = 22 + 10 = 32$ m ; $H\left(\dfrac{\pi}{2}\right) = 42$ m ; $H\left(\dfrac{3\pi}{2}\right) = 2$ m.
3. En une minute : $\dfrac{2\pi}{6} = \dfrac{\pi}{3}$ radian. La distance est $20 \times \dfrac{\pi}{3} \approx 20{,}9$ m.
:::

#### Exercice Un hexagone dans le cercle
On place sur le cercle trigonométrique les images $A_0$, $A_1$, $A_2$, $A_3$, $A_4$ et $A_5$ des réels $0$, $\dfrac{\pi}{3}$, $\dfrac{2\pi}{3}$, $\pi$, $\dfrac{4\pi}{3}$ et $\dfrac{5\pi}{3}$.
1. Donner les coordonnées exactes de ces six points.
2. Démontrer que le triangle $OA_0A_1$ est équilatéral.
3. Calculer le périmètre exact de l’hexagone $A_0A_1A_2A_3A_4A_5$. En le comparant à la longueur du cercle, montrer que $\pi > 3$.
4. Calculer l’aire de l’hexagone.

::: corrige
1. $A_0(1 \,;\, 0)$, $A_1\left(\dfrac{1}{2} \,;\, \dfrac{\sqrt{3}}{2}\right)$, $A_2\left(-\dfrac{1}{2} \,;\, \dfrac{\sqrt{3}}{2}\right)$, $A_3(-1 \,;\, 0)$, $A_4\left(-\dfrac{1}{2} \,;\, -\dfrac{\sqrt{3}}{2}\right)$ et $A_5\left(\dfrac{1}{2} \,;\, -\dfrac{\sqrt{3}}{2}\right)$.
2. $OA_0 = OA_1 = 1$ et l’angle au centre mesure $\dfrac{\pi}{3}$, soit $60^\circ$. Un triangle isocèle avec un angle de $60^\circ$ est équilatéral.
3. Les six côtés mesurent $1$ : le périmètre est $6$. Chaque côté est plus court que l’arc correspondant, donc $6 < 2\pi$, soit $\pi > 3$.
4. L’hexagone est formé de six triangles équilatéraux de côté $1$ et de hauteur $\dfrac{\sqrt{3}}{2}$ : l’aire est $6 \times \dfrac{1}{2} \times 1 \times \dfrac{\sqrt{3}}{2} = \dfrac{3\sqrt{3}}{2}$.
:::

#### Exercice Archimède et le nombre $\pi$ {Algorithmique}
On inscrit dans un cercle de rayon $1$ des polygones réguliers dont on double chaque fois le nombre de côtés, en partant de l’hexagone. On admet que, si le côté d’un polygone mesure $c$, alors le côté du polygone suivant mesure $\sqrt{2 - \sqrt{4 - c^2}}$.
1. Pour l’hexagone, $c = 1$. Calculer le côté exact du polygone à $12$ côtés, puis son demi-périmètre, arrondi au centième.
2. Expliquer pourquoi le demi-périmètre de ces polygones se rapproche de $\pi$.
3. Compléter la fonction suivante, qui renvoie le demi-périmètre obtenu après $k$ doublements.
```
from math import sqrt

def archimede(k):
    c = 1
    n = 6
    for i in range(k):
        c = ...
        n = ...
    return n * c / 2
```

::: corrige
1. $c = \sqrt{2 - \sqrt{3}}$. Le demi-périmètre est $6\sqrt{2 - \sqrt{3}} \approx 3{,}11$.
2. Quand le nombre de côtés augmente, le polygone se rapproche du cercle, dont le demi-périmètre est $\pi \times 1 = \pi$.
3. `c = sqrt(2 - sqrt(4 - c ** 2))` et `n = 2 * n`.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Convertir $210^\circ$ en radians et $\dfrac{5\pi}{9}$ radians en degrés.
2. Calculer la longueur d’un arc découpé par un angle au centre de $\dfrac{3\pi}{4}$ sur un cercle de rayon $8$ cm.
3. Donner les valeurs exactes de $\cos\dfrac{3\pi}{4}$, $\sin\dfrac{4\pi}{3}$ et $\cos\dfrac{13\pi}{6}$.
4. $x \in \left[-\dfrac{\pi}{2} \,;\, 0\right]$ et $\cos x = \dfrac{5}{13}$. Calculer $\sin x$.
5. Démontrer que $\cos\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$.

::: corrige
1. $210 \times \dfrac{\pi}{180} = \dfrac{7\pi}{6}$ et $\dfrac{5 \times 180}{9} = 100^\circ$.
2. $8 \times \dfrac{3\pi}{4} = 6\pi$ cm
3. $\dfrac{3\pi}{4} = \pi - \dfrac{\pi}{4}$ : $\cos\dfrac{3\pi}{4} = -\dfrac{\sqrt{2}}{2}$. Puis $\dfrac{4\pi}{3} = \pi + \dfrac{\pi}{3}$ : $\sin\dfrac{4\pi}{3} = -\dfrac{\sqrt{3}}{2}$. Puis $\dfrac{13\pi}{6} = 2\pi + \dfrac{\pi}{6}$ : $\cos\dfrac{13\pi}{6} = \dfrac{\sqrt{3}}{2}$.
4. $\sin^2 x = 1 - \dfrac{25}{169} = \dfrac{144}{169}$. Sur cet intervalle, $\sin x \leqslant 0$ : $\sin x = -\dfrac{12}{13}$.
5. Voir le cours : le point image a deux coordonnées égales et positives, et la somme de leurs carrés vaut $1$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Tracer un cercle trigonométrique et placer les images de $\dfrac{\pi}{6}$, $\dfrac{3\pi}{4}$, $-\dfrac{\pi}{3}$ et $\dfrac{7\pi}{2}$.
2. Donner les coordonnées exactes de ces quatre points.
3. Trouver tous les réels $x$ de $[0 \,;\, 2\pi[$ tels que $\sin x = -\dfrac{1}{2}$.
4. Simplifier $E = \cos(\pi - x) + \cos(\pi + x) + 2\cos(-x)$.
5. Démontrer que, pour tout réel $x$, $(1 - \cos x)(1 + \cos x) = \sin^2 x$.

::: corrige
1. $\dfrac{7\pi}{2} = 2\pi + \dfrac{3\pi}{2}$ a la même image que $\dfrac{3\pi}{2}$ : c’est le point le plus bas du cercle.

<figure class="fig"><svg viewBox="0 0 284 286" width="284" height="286" font-family="Inter"><line x1="20.2" y1="146.0" x2="260.1" y2="146.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="263.1,146.0 256.7,143.1 256.7,148.9" fill="#0A0F1F"/><line x1="138.0" y1="263.8" x2="138.0" y2="23.9" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="138.0,20.9 135.1,27.3 140.9,27.3" fill="#0A0F1F"/><circle cx="138.0" cy="146.0" r="92" fill="none" stroke="#0A0F1F" stroke-width="1.7"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="128.0" y="161.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><circle cx="217.7" cy="100.0" r="3.6" fill="#2F5BFF"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="234.4" y="88.3" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">π</text><line x1="229.2" y1="91.3" x2="239.6" y2="91.3" stroke="#2F5BFF" stroke-width="1.1"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="234.4" y="103.8" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">6</text><circle cx="72.9" cy="80.9" r="3.6" fill="#2F5BFF"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="54.7" y="60.7" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">3π</text><line x1="45.8" y1="63.7" x2="63.6" y2="63.7" stroke="#2F5BFF" stroke-width="1.1"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="54.7" y="76.2" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">4</text><circle cx="184.0" cy="225.7" r="3.6" fill="#2F5BFF"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="190.3" y="251.4" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="200.5" y="244.4" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">π</text><line x1="195.3" y1="247.4" x2="205.7" y2="247.4" stroke="#2F5BFF" stroke-width="1.1"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="200.5" y="259.9" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">3</text><circle cx="138.0" cy="238.0" r="3.6" fill="#2F5BFF"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="119.6" y="257.1" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">7π</text><line x1="110.7" y1="260.1" x2="128.5" y2="260.1" stroke="#2F5BFF" stroke-width="1.1"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="119.6" y="272.6" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">2</text></svg></figure>



2. $\left(\dfrac{\sqrt{3}}{2} \,;\, \dfrac{1}{2}\right)$ ; $\left(-\dfrac{\sqrt{2}}{2} \,;\, \dfrac{\sqrt{2}}{2}\right)$ ; $\left(\dfrac{1}{2} \,;\, -\dfrac{\sqrt{3}}{2}\right)$ ; $(0 \,;\, -1)$
3. $x = \pi + \dfrac{\pi}{6} = \dfrac{7\pi}{6}$ ou $x = 2\pi - \dfrac{\pi}{6} = \dfrac{11\pi}{6}$.
4. $E = -\cos x - \cos x + 2\cos x = 0$
5. $(1 - \cos x)(1 + \cos x) = 1 - \cos^2 x = \sin^2 x$, car $\cos^2 x + \sin^2 x = 1$.
:::

#### Exercice Défi : le cosinus de $\pi/8$ {Approfondissement}
Sur le cercle trigonométrique, $I(1 \,;\, 0)$, $A$ est l’image de $\dfrac{\pi}{4}$ et $I'(-1 \,;\, 0)$.
1. Calculer $I'A^2$ avec les coordonnées des points.
2. Le triangle $OI'A$ est isocèle en $O$. Montrer que l’angle $\widehat{OI'A}$ mesure $\dfrac{\pi}{8}$.
3. Le triangle $II'A$ est inscrit dans un demi-cercle. Exprimer $\cos\dfrac{\pi}{8}$ avec la longueur $I'A$.
4. En déduire que $\cos\dfrac{\pi}{8} = \dfrac{\sqrt{2 + \sqrt{2}}}{2}$.

::: corrige
1. $A\left(\dfrac{\sqrt{2}}{2} \,;\, \dfrac{\sqrt{2}}{2}\right)$. $I'A^2 = \left(\dfrac{\sqrt{2}}{2} + 1\right)^2 + \left(\dfrac{\sqrt{2}}{2}\right)^2 = \dfrac{1}{2} + \sqrt{2} + 1 + \dfrac{1}{2} = 2 + \sqrt{2}$.
2. L’angle $\widehat{I'OA}$ mesure $\pi - \dfrac{\pi}{4} = \dfrac{3\pi}{4}$. Les deux autres angles du triangle sont égaux et leur somme est $\dfrac{\pi}{4}$ : chacun mesure $\dfrac{\pi}{8}$.
3. $[II']$ est un diamètre, donc le triangle $II'A$ est rectangle en $A$ et $II' = 2$. L’angle en $I'$ mesure $\dfrac{\pi}{8}$ : $\cos\dfrac{\pi}{8} = \dfrac{I'A}{II'} = \dfrac{I'A}{2}$.
4. $I'A = \sqrt{2 + \sqrt{2}}$, d’où $\cos\dfrac{\pi}{8} = \dfrac{\sqrt{2 + \sqrt{2}}}{2}$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Conversions
Convertir en radians les mesures en degrés, et en degrés les mesures en radians.
1. $\dfrac{6\pi}{5}$ rad
2. $\dfrac{7\pi}{10}$ rad
3. $\dfrac{14\pi}{9}$ rad
4. $330^\circ$
5. $80^\circ$
6. $\dfrac{17\pi}{9}$ rad
7. $\dfrac{7\pi}{5}$ rad
8. $300^\circ$
9. $75^\circ$
10. $\dfrac{5\pi}{9}$ rad
11. $150^\circ$
12. $240^\circ$

::: corrige
1. $216^\circ$
2. $126^\circ$
3. $280^\circ$
4. $\dfrac{11\pi}{6}$ rad
5. $\dfrac{4\pi}{9}$ rad
6. $340^\circ$
7. $252^\circ$
8. $\dfrac{5\pi}{3}$ rad
9. $\dfrac{5\pi}{12}$ rad
10. $100^\circ$
11. $\dfrac{5\pi}{6}$ rad
12. $\dfrac{4\pi}{3}$ rad
:::

#### Exercice Valeurs exactes
Donner la valeur exacte.
1. $\sin\left(-\dfrac{3\pi}{4}\right)$
2. $\cos\left(-\dfrac{2\pi}{3}\right)$
3. $\sin\left(\dfrac{7\pi}{4}\right)$
4. $\sin\left(\dfrac{11\pi}{3}\right)$
5. $\cos\left(\dfrac{13\pi}{4}\right)$
6. $\cos\left(\dfrac{17\pi}{6}\right)$
7. $\cos\left(-\dfrac{\pi}{6}\right)$
8. $\cos\left(-\dfrac{5\pi}{4}\right)$
9. $\cos\left(\dfrac{17\pi}{4}\right)$
10. $\sin\left(\dfrac{7\pi}{2}\right)$
11. $\cos\left(\dfrac{11\pi}{4}\right)$
12. $\sin\left(\dfrac{8\pi}{3}\right)$

::: corrige
1. $-\dfrac{\sqrt{2}}{2}$
2. $-\dfrac{1}{2}$
3. $-\dfrac{\sqrt{2}}{2}$
4. $-\dfrac{\sqrt{3}}{2}$
5. $-\dfrac{\sqrt{2}}{2}$
6. $-\dfrac{\sqrt{3}}{2}$
7. $\dfrac{\sqrt{3}}{2}$
8. $-\dfrac{\sqrt{2}}{2}$
9. $\dfrac{\sqrt{2}}{2}$
10. $-1$
11. $-\dfrac{\sqrt{2}}{2}$
12. $\dfrac{\sqrt{3}}{2}$
:::
