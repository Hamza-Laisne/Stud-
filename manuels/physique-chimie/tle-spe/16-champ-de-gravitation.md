---
titre: Mouvement dans un champ de gravitation
niveau: Terminale spécialité
matiere: physique-chimie
numero: 16
objectifs: Énoncer les lois de Kepler | Déterminer la vitesse d’un satellite en orbite circulaire | Établir la troisième loi de Kepler | Étudier un satellite géostationnaire
---

## Le cours

### 1. Les lois de Kepler

::: formule Première loi : loi des orbites
Dans le référentiel héliocentrique, l’orbite d’une planète est une **ellipse** dont le centre du Soleil est l’un des **foyers**.
:::

::: formule Deuxième loi : loi des aires
Le segment qui relie le Soleil à la planète balaie des **aires égales** pendant des **durées égales**.
:::

<figure class="fig"><svg viewBox="0 0 320 270" width="320" height="270" font-family="Inter"><ellipse cx="160" cy="126" rx="130" ry="104.0" fill="none" stroke="#0A0F1F" stroke-width="1.7"/><path d="M82.0 126L49.7 181.0L47.2 177.7L44.9 174.3L42.7 170.9L40.7 167.3L38.9 163.8L37.2 160.1L35.7 156.5L34.4 152.7L33.2 149.0L32.2 145.2L31.4 141.4L30.8 137.6L30.4 133.7L30.1 129.9L30.0 126.0L30.1 122.1L30.4 118.3L30.8 114.4L31.4 110.6L32.2 106.8L33.2 103.0L34.4 99.3L35.7 95.5L37.2 91.9L38.9 88.2L40.7 84.7L42.7 81.1L44.9 77.7L47.2 74.3L49.7 71.0Z" fill="#FFD3C4" stroke="#0A0F1F" stroke-width="1.2"/><path d="M82.0 126L288.5 110.4L288.7 111.5L288.9 112.5L289.1 113.5L289.2 114.6L289.3 115.6L289.5 116.6L289.6 117.7L289.7 118.7L289.8 119.8L289.8 120.8L289.9 121.8L289.9 122.9L290.0 123.9L290.0 125.0L290.0 126.0L290.0 127.0L290.0 128.1L289.9 129.1L289.9 130.2L289.8 131.2L289.8 132.2L289.7 133.3L289.6 134.3L289.5 135.4L289.3 136.4L289.2 137.4L289.1 138.5L288.9 139.5L288.7 140.5L288.5 141.6Z" fill="#CFE0FF" stroke="#0A0F1F" stroke-width="1.2"/><text x="52.0" y="131.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">A<tspan dy="4" font-size="74%">1</tspan><tspan dy="-4">​</tspan></text><text x="230.0" y="131.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">A<tspan dy="4" font-size="74%">2</tspan><tspan dy="-4">​</tspan></text><line x1="30.0" y1="244.0" x2="290.0" y2="244.0" stroke="#C9CFDF" stroke-width="1.4"/><line x1="160.0" y1="244.0" x2="33.0" y2="244.0" stroke="#0A0F1F" stroke-width="1.2"/><polygon points="30.0,244.0 36.4,246.9 36.4,241.1" fill="#0A0F1F"/><line x1="160.0" y1="244.0" x2="287.0" y2="244.0" stroke="#0A0F1F" stroke-width="1.2"/><polygon points="290.0,244.0 283.6,241.1 283.6,246.9" fill="#0A0F1F"/><text x="160.0" y="261.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">grand axe 2a</text><circle cx="82.0" cy="126.0" r="8.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><text x="86.0" y="158.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">Soleil</text><circle cx="202.0" cy="27.6" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.7"/><text x="202.0" y="15.6" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">planète</text></svg><figcaption>Les aires A₁ et A₂ sont balayées pendant la même durée : elles sont égales.</figcaption></figure>


::: prop
La planète va donc **plus vite** quand elle est proche du Soleil, et plus lentement quand elle en est loin.
:::

::: formule Troisième loi : loi des périodes
Le rapport du carré de la **période de révolution** $T$ par le cube du **demi-grand axe** $a$ est le même pour toutes les planètes :

$$\dfrac{T^2}{a^3} = \text{constante}$$
:::

::: prop
Ces lois sont aussi valables pour les **satellites** d’une planète. La constante dépend de l’**astre attracteur**.
:::

### 2. Satellite en orbite circulaire

On étudie un satellite de masse $m$ en orbite circulaire de rayon $r$ autour d’un astre de masse $M$, dans le référentiel lié au centre de cet astre, supposé galiléen.

<figure class="fig"><svg viewBox="0 0 280 214" width="280" height="214" font-family="Inter"><path d="M38 122a82 82 0 1 0 164 0a82 82 0 1 0 -164 0" fill="none" stroke="#C9CFDF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 4"/><circle cx="120.0" cy="122.0" r="36.0" fill="#8FC7F2" stroke="#0A0F1F" stroke-width="1.7"/><text x="120.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="700">Terre</text><circle cx="120.0" cy="122.0" r="2.5" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="191.0" y1="81.0" x2="161.5" y2="29.9" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="160.0,27.3 161.0,37.3 168.1,33.2" fill="#FF5A4E"/><circle cx="191.0" cy="81.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="166.0" y="27.3" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">v</text><path d="M165.0 14.3H177.0M173.5 11.3L177.0 14.3L173.5 17.3" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="191.0" y1="81.0" x2="160.7" y2="98.5" stroke="#0E8F70" stroke-width="2.6"/><polygon points="158.1,100.0 168.1,99.0 164.0,91.9" fill="#0E8F70"/><circle cx="191.0" cy="81.0" r="3.0" fill="#0E8F70" stroke="#0E8F70" stroke-width="1.7"/><text x="148.1" y="88.0" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">F</text><path d="M147.1 75.0H159.1M155.6 72.0L159.1 75.0L155.6 78.0" fill="none" stroke="#0E8F70" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="120.0" y1="122.0" x2="143.1" y2="149.6" stroke="#0A0F1F" stroke-width="1.3"/><text x="140.0" y="132.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">R</text><line x1="143.1" y1="149.6" x2="172.7" y2="184.8" stroke="#0A0F1F" stroke-width="1.3" stroke-dasharray="3 3"/><text x="170.6" y="172.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">h</text><circle cx="191.0" cy="81.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><text x="202.0" y="87.0" fill="#0A0F1F" font-size="13.5" text-anchor="start" font-weight="700">S</text></svg><figcaption>Rayon de l’orbite : r = R + h.</figcaption></figure>


::: formule Accélération et vitesse
Seule la force de gravitation agit : $\vec{F} = \dfrac{G\,m\,M}{r^2}\,\vec{u}_n$. La deuxième loi de Newton donne :

$$\vec{a} = \dfrac{G\,M}{r^2}\,\vec{u}_n$$

Dans le repère de Frenet, $\vec{a} = \dfrac{\mathrm{d}v}{\mathrm{d}t}\,\vec{u}_t + \dfrac{v^2}{r}\,\vec{u}_n$. On en déduit :
- $\dfrac{\mathrm{d}v}{\mathrm{d}t} = 0$ : le mouvement est **uniforme** ;
- $\dfrac{v^2}{r} = \dfrac{G M}{r^2}$, donc

$$v = \sqrt{\dfrac{G\,M}{r}}$$
:::

::: prop
La vitesse ne dépend **pas de la masse du satellite**. Elle est d’autant plus petite que l’orbite est haute.
:::

::: formule Période et troisième loi de Kepler
$T = \dfrac{2\pi r}{v} = 2\pi\sqrt{\dfrac{r^3}{G M}}$. En élevant au carré :

$$\dfrac{T^2}{r^3} = \dfrac{4\pi^2}{G\,M}$$
:::

### 3. Le satellite géostationnaire

::: def
Un satellite **géostationnaire** reste **immobile par rapport à la surface de la Terre** : on le voit toujours au même point du ciel.
:::

::: prop Conditions
- Son orbite est circulaire, dans le **plan de l’équateur**.
- Il tourne dans le **même sens** que la Terre.
- Sa période est celle de la rotation de la Terre : $T = 23$ h $56$ min $4$ s $= 86\,164$ s.

Son altitude est alors d’environ $36\,000$ km. Usages : télévision, télécommunications, météorologie.
:::

### 4. Tester les lois de Kepler avec Python

::: exemple Troisième loi
```
from math import pi
G = 6.67e-11
T = [1.77, 3.55, 7.15, 16.69]            # jours : Io, Europe, Ganymède, Callisto
r = [4.22e8, 6.71e8, 1.070e9, 1.883e9]   # rayons des orbites (m)
for i in range(4):
    k = (T[i]*86400)**2 / r[i]**3
    M = 4*pi**2 / (G*k)
    print(k, M)
```

Le rapport est presque le même pour les quatre lunes de Jupiter : la loi est vérifiée. On en déduit la masse de Jupiter, environ $1{,}9 \times 10^{27}$ kg.
:::

::: exemple Deuxième loi
Avec les positions $(x\,;\,y)$ d’une planète relevées à intervalles de temps réguliers, le Soleil étant à l’origine, l’aire du triangle formé par le Soleil et deux positions voisines est presque l’aire balayée :
```
def aires(x, y):
    A = []
    for i in range(len(x) - 1):
        A.append(abs(x[i]*y[i+1] - x[i+1]*y[i]) / 2)
    return A
```

La loi est vérifiée si les aires obtenues sont égales.
:::

## Exercices

*$G = 6{,}67 \times 10^{-11}$ N·m²·kg⁻². Terre : masse $5{,}97 \times 10^{24}$ kg, rayon $6{,}37 \times 10^6$ m. Masse du Soleil : $1{,}99 \times 10^{30}$ kg. $1$ jour $= 86\,400$ s.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. L’orbite d’une planète est une … dont le Soleil occupe un foyer.
2. Pendant des durées égales, le segment Soleil-planète balaie des … égales.
3. $\dfrac{T^2}{a^3}$ est … pour toutes les planètes du système solaire.
4. Un satellite géostationnaire a une orbite située dans le plan de l’…

::: corrige
1. ellipse
2. aires
3. constant (le même)
4. équateur
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Une planète va plus vite quand elle est loin du Soleil.
2. La vitesse d’un satellite dépend de sa masse.
3. Un satellite en orbite circulaire a un mouvement uniforme.
4. Plus un satellite est haut, plus sa période est grande.

::: corrige
1. **Faux.** Elle va plus vite quand elle est **proche** du Soleil.
2. **Faux.** Elle dépend de la masse de l’**astre** et du rayon de l’orbite.
3. **Vrai.**
4. **Vrai.**
:::

#### Exercice Lire une orbite {Échauffement}
Une comète tourne autour du Soleil. Les deux aires coloriées sont balayées pendant la même durée.

<figure class="fig"><svg viewBox="0 0 320 270" width="320" height="270" font-family="Inter"><ellipse cx="160" cy="126" rx="130" ry="104.0" fill="none" stroke="#0A0F1F" stroke-width="1.7"/><path d="M82.0 126L49.7 181.0L47.2 177.7L44.9 174.3L42.7 170.9L40.7 167.3L38.9 163.8L37.2 160.1L35.7 156.5L34.4 152.7L33.2 149.0L32.2 145.2L31.4 141.4L30.8 137.6L30.4 133.7L30.1 129.9L30.0 126.0L30.1 122.1L30.4 118.3L30.8 114.4L31.4 110.6L32.2 106.8L33.2 103.0L34.4 99.3L35.7 95.5L37.2 91.9L38.9 88.2L40.7 84.7L42.7 81.1L44.9 77.7L47.2 74.3L49.7 71.0Z" fill="#FFD3C4" stroke="#0A0F1F" stroke-width="1.2"/><path d="M82.0 126L288.5 110.4L288.7 111.5L288.9 112.5L289.1 113.5L289.2 114.6L289.3 115.6L289.5 116.6L289.6 117.7L289.7 118.7L289.8 119.8L289.8 120.8L289.9 121.8L289.9 122.9L290.0 123.9L290.0 125.0L290.0 126.0L290.0 127.0L290.0 128.1L289.9 129.1L289.9 130.2L289.8 131.2L289.8 132.2L289.7 133.3L289.6 134.3L289.5 135.4L289.3 136.4L289.2 137.4L289.1 138.5L288.9 139.5L288.7 140.5L288.5 141.6Z" fill="#CFE0FF" stroke="#0A0F1F" stroke-width="1.2"/><text x="52.0" y="131.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">A<tspan dy="4" font-size="74%">1</tspan><tspan dy="-4">​</tspan></text><text x="230.0" y="131.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">A<tspan dy="4" font-size="74%">2</tspan><tspan dy="-4">​</tspan></text><line x1="30.0" y1="244.0" x2="290.0" y2="244.0" stroke="#C9CFDF" stroke-width="1.4"/><line x1="160.0" y1="244.0" x2="33.0" y2="244.0" stroke="#0A0F1F" stroke-width="1.2"/><polygon points="30.0,244.0 36.4,246.9 36.4,241.1" fill="#0A0F1F"/><line x1="160.0" y1="244.0" x2="287.0" y2="244.0" stroke="#0A0F1F" stroke-width="1.2"/><polygon points="290.0,244.0 283.6,241.1 283.6,246.9" fill="#0A0F1F"/><text x="160.0" y="261.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">grand axe 2a</text><circle cx="82.0" cy="126.0" r="8.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><text x="86.0" y="158.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">Soleil</text><circle cx="202.0" cy="27.6" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.7"/><text x="202.0" y="15.6" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">comète</text></svg></figure>


1. Quelle loi de Kepler le schéma illustre-t-il ? Que peut-on dire des deux aires ?
2. Du côté de quelle aire la comète va-t-elle le plus vite ? Justifier.
3. Quelle longueur intervient dans la troisième loi ?

::: corrige
1. La deuxième, la loi des aires : elles sont égales.
2. Du côté de $A_1$ : pendant la même durée, elle parcourt un arc plus long, car elle est plus proche du Soleil.
3. Le demi-grand axe, c’est-à-dire la moitié de la longueur $2a$.
:::

#### Exercice Appliquer la troisième loi {Échauffement}
Pour la Terre, $a = 1{,}00$ ua et $T = 1{,}00$ an.
1. Que vaut $\dfrac{T^2}{a^3}$ dans ces unités ?
2. Mars est à $1{,}52$ ua du Soleil. Calculer sa période de révolution en années.
3. Une planète naine a une période de $248$ ans. Calculer son demi-grand axe en ua.

::: corrige
1. $1{,}00$ an²·ua⁻³.
2. $T = \sqrt{1{,}52^3} \approx 1{,}87$ an.
3. $a = \sqrt[3]{248^2} \approx 39{,}5$ ua.
:::

### Niveau 2 · Appliquer

#### Exercice La station spatiale internationale
La station spatiale internationale (ISS) est en orbite circulaire à $410$ km d’altitude.
1. Calculer le rayon de l’orbite.
2. Calculer la vitesse de la station.
3. Calculer sa période en minutes.
4. Combien de tours fait-elle en un jour ?

::: corrige
1. $r = 6{,}37 \times 10^6 + 4{,}10 \times 10^5 = 6{,}78 \times 10^6$ m.
2. $v = \sqrt{\dfrac{6{,}67 \times 10^{-11} \times 5{,}97 \times 10^{24}}{6{,}78 \times 10^6}} \approx 7{,}66 \times 10^3$ m·s⁻¹.
3. $T = \dfrac{2\pi \times 6{,}78 \times 10^6}{7{,}66 \times 10^3} \approx 5{,}56 \times 10^3$ s, soit environ $93$ min.
4. $\dfrac{86\,400}{5\,560} \approx 15{,}5$ tours.
:::

#### Exercice Vecteurs vitesse et accélération
Un satellite S est en orbite circulaire autour de la Terre.

<figure class="fig"><svg viewBox="0 0 280 214" width="280" height="214" font-family="Inter"><path d="M38 122a82 82 0 1 0 164 0a82 82 0 1 0 -164 0" fill="none" stroke="#C9CFDF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 4"/><circle cx="120.0" cy="122.0" r="36.0" fill="#8FC7F2" stroke="#0A0F1F" stroke-width="1.7"/><text x="120.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="700">Terre</text><circle cx="120.0" cy="122.0" r="2.5" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="191.0" cy="81.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><text x="202.0" y="87.0" fill="#0A0F1F" font-size="13.5" text-anchor="start" font-weight="700">S</text></svg></figure>


1. Reproduire le schéma. Tracer sans échelle le vecteur vitesse et le vecteur accélération en S, si le satellite tourne dans le sens inverse des aiguilles d’une montre.
2. Donner la direction et le sens de chacun.
3. Écrire l’accélération en fonction de $G$, $M$ et $r$.
4. Calculer sa valeur pour $r = 1{,}00 \times 10^7$ m.

::: corrige
1. On obtient :

<figure class="fig"><svg viewBox="0 0 280 214" width="280" height="214" font-family="Inter"><path d="M38 122a82 82 0 1 0 164 0a82 82 0 1 0 -164 0" fill="none" stroke="#C9CFDF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 4"/><circle cx="120.0" cy="122.0" r="36.0" fill="#8FC7F2" stroke="#0A0F1F" stroke-width="1.7"/><text x="120.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="700">Terre</text><circle cx="120.0" cy="122.0" r="2.5" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="191.0" y1="81.0" x2="161.5" y2="29.9" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="160.0,27.3 161.0,37.3 168.1,33.2" fill="#FF5A4E"/><circle cx="191.0" cy="81.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="166.0" y="27.3" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">v</text><path d="M165.0 14.3H177.0M173.5 11.3L177.0 14.3L173.5 17.3" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="191.0" y1="81.0" x2="160.7" y2="98.5" stroke="#0E8F70" stroke-width="2.6"/><polygon points="158.1,100.0 168.1,99.0 164.0,91.9" fill="#0E8F70"/><circle cx="191.0" cy="81.0" r="3.0" fill="#0E8F70" stroke="#0E8F70" stroke-width="1.7"/><text x="148.1" y="88.0" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">F</text><path d="M147.1 75.0H159.1M155.6 72.0L159.1 75.0L155.6 78.0" fill="none" stroke="#0E8F70" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="191.0" cy="81.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><text x="202.0" y="87.0" fill="#0A0F1F" font-size="13.5" text-anchor="start" font-weight="700">S</text></svg></figure>


La force $\vec{F}$ et l’accélération ont la même direction et le même sens.

2. $\vec{v}$ est tangent au cercle, dans le sens du mouvement. $\vec{a}$ est dirigé de S vers le centre de la Terre.
3. $\vec{a} = \dfrac{G M}{r^2}\,\vec{u}_n$
4. $\dfrac{6{,}67 \times 10^{-11} \times 5{,}97 \times 10^{24}}{(1{,}00 \times 10^7)^2} \approx 3{,}98$ m·s⁻².
:::

#### Exercice Peser la Terre avec la Lune
La Lune tourne autour de la Terre en $27{,}3$ jours, à la distance moyenne de $3{,}84 \times 10^8$ m.
1. Écrire la troisième loi de Kepler pour un satellite de la Terre.
2. En déduire l’expression de la masse de la Terre.
3. Calculer cette masse. Comparer à la valeur donnée.

::: corrige
1. $\dfrac{T^2}{r^3} = \dfrac{4\pi^2}{G M}$
2. $M = \dfrac{4\pi^2 r^3}{G\,T^2}$
3. $T = 27{,}3 \times 86\,400 \approx 2{,}36 \times 10^6$ s ; $M = \dfrac{4\pi^2 \times (3{,}84 \times 10^8)^3}{6{,}67 \times 10^{-11} \times (2{,}359 \times 10^6)^2} \approx 6{,}02 \times 10^{24}$ kg : l’écart est de moins de $1$ %.
:::

#### Exercice La vitesse de la Terre
La Terre décrit autour du Soleil une orbite presque circulaire de rayon $1{,}50 \times 10^{11}$ m.
1. Dans quel référentiel étudie-t-on ce mouvement ?
2. Calculer la vitesse de la Terre avec la formule du cours.
3. Vérifier ce résultat avec la durée d’une année ($365{,}25$ jours).

::: corrige
1. Le référentiel héliocentrique.
2. $v = \sqrt{\dfrac{6{,}67 \times 10^{-11} \times 1{,}99 \times 10^{30}}{1{,}50 \times 10^{11}}} \approx 2{,}97 \times 10^4$ m·s⁻¹, soit environ $30$ km·s⁻¹.
3. $v = \dfrac{2\pi \times 1{,}50 \times 10^{11}}{365{,}25 \times 86\,400} \approx 2{,}99 \times 10^4$ m·s⁻¹ : les deux résultats sont proches.
:::

### Niveau 3 · Approfondir

#### Exercice Tester la troisième loi
Voici les données de quatre planètes.

| Planète | Mercure | Vénus | Terre | Jupiter |
|---|---|---|---|---|
| $a$ (ua) | 0,387 | 0,723 | 1,00 | 5,20 |
| $T$ (ans) | 0,241 | 0,615 | 1,00 | 11,9 |

1. Calculer $\dfrac{T^2}{a^3}$ pour chaque planète. Conclure.
2. On trace $T^2$ en fonction de $a^3$. Quelle est l’allure du graphique ?
3. Compléter la ligne du programme Python qui calcule la liste des rapports : `k = [T[i]**… / a[i]**… for i in range(4)]`
4. Un astéroïde est à $2{,}77$ ua du Soleil. Calculer sa période.

::: corrige
1. $1{,}00$ ; $1{,}00$ ; $1{,}00$ ; $1{,}01$. Le rapport est constant aux erreurs d’arrondi près : la loi est vérifiée.
2. Une droite passant par l’origine.
3. `k = [T[i]**2 / a[i]**3 for i in range(4)]`
4. $T = \sqrt{2{,}77^3} \approx 4{,}61$ ans.
:::

#### Exercice Altitude d’un satellite géostationnaire
1. Quelle est la période d’un satellite géostationnaire ?
2. Exprimer le rayon de l’orbite en fonction de $G$, de la masse $M$ de la Terre et de la période $T$.
3. Calculer ce rayon, puis l’altitude du satellite.
4. Calculer sa vitesse.
5. Peut-on placer un satellite géostationnaire à la verticale de Paris ? Justifier.

::: corrige
1. $T = 86\,164$ s, la période de rotation de la Terre.
2. $r = \left(\dfrac{G M T^2}{4\pi^2}\right)^{1/3}$
3. $r = \left(\dfrac{6{,}67 \times 10^{-11} \times 5{,}97 \times 10^{24} \times 86\,164^2}{4\pi^2}\right)^{1/3} \approx 4{,}215 \times 10^7$ m, soit environ $4{,}2 \times 10^7$ m. ${h = r - R \approx 3{,}58 \times 10^7}$ m, soit environ $36\,000$ km.
4. $v = \dfrac{2\pi r}{T} \approx 3{,}07 \times 10^3$ m·s⁻¹.
5. Non : l’orbite doit être dans le plan de l’équateur et Paris n’est pas sur l’équateur.
:::

#### Exercice Deux satellites
Deux satellites A et B sont en orbite circulaire autour de la Terre. $r_B = 4\,r_A$.
1. Montrer que $v_B = \dfrac{v_A}{2}$.
2. Montrer que $T_B = 8\,T_A$.
3. Le satellite A a une période de $1$ h $40$ min. Quelle est la période de B ?
4. Le satellite A est deux fois plus lourd que B. Cela change-t-il les réponses ?

::: corrige
1. $\dfrac{v_B}{v_A} = \sqrt{\dfrac{r_A}{r_B}} = \sqrt{\dfrac{1}{4}} = \dfrac{1}{2}$.
2. $\left(\dfrac{T_B}{T_A}\right)^2 = \left(\dfrac{r_B}{r_A}\right)^3 = 4^3 = 64$, donc $\dfrac{T_B}{T_A} = 8$.
3. $8 \times 100 = 800$ min, soit $13$ h $20$ min.
4. Non : la masse du satellite n’intervient ni dans $v$ ni dans $T$.
:::

### Niveau 4 · Problèmes

#### Exercice Les satellites Galileo
Les satellites du système européen de positionnement Galileo sont en orbite circulaire à $2{,}32 \times 10^4$ km d’altitude.
1. Calculer le rayon de l’orbite.
2. Établir l’expression de la vitesse à partir de la deuxième loi de Newton.
3. Calculer la vitesse, puis la période en heures.
4. Ces satellites sont-ils géostationnaires ?
5. Un signal est envoyé d’un satellite vers un récepteur situé juste en dessous. Calculer la durée de son trajet. ($c = 3{,}00 \times 10^8$ m·s⁻¹)

::: corrige
1. $r = 6{,}37 \times 10^6 + 2{,}32 \times 10^7 \approx 2{,}96 \times 10^7$ m.
2. $\dfrac{G m M}{r^2}\,\vec{u}_n = m\,\vec{a}$ avec $\vec{a} = \dfrac{\mathrm{d}v}{\mathrm{d}t}\,\vec{u}_t + \dfrac{v^2}{r}\,\vec{u}_n$ ; donc $\dfrac{v^2}{r} = \dfrac{G M}{r^2}$ et $v = \sqrt{\dfrac{G M}{r}}$.
3. $v = \sqrt{\dfrac{6{,}67 \times 10^{-11} \times 5{,}97 \times 10^{24}}{2{,}957 \times 10^7}} \approx 3{,}67 \times 10^3$ m·s⁻¹ ; $T = \dfrac{2\pi r}{v} \approx 5{,}06 \times 10^4$ s, soit $14{,}1$ h.
4. Non : leur période n’est pas de $23$ h $56$ min.
5. $\dfrac{2{,}32 \times 10^7}{3{,}00 \times 10^8} \approx 7{,}73 \times 10^{-2}$ s, soit $77$ ms.
:::

#### Exercice Les lunes de Mars
Phobos tourne autour de Mars en $7{,}65$ h, sur une orbite presque circulaire de rayon $9{,}38 \times 10^6$ m. Mars tourne sur elle-même en $24{,}6$ h.
1. Calculer la vitesse de Phobos.
2. En déduire la masse de Mars.
3. Déimos, l’autre lune, est à $2{,}35 \times 10^7$ m du centre de Mars. Calculer sa période avec la troisième loi de Kepler.
4. Quel devrait être le rayon de l’orbite d’un satellite « aréostationnaire », immobile au-dessus d’un point de l’équateur de Mars ?

::: corrige
1. $v = \dfrac{2\pi \times 9{,}38 \times 10^6}{7{,}65 \times 3\,600} \approx 2{,}14 \times 10^3$ m·s⁻¹.
2. $M = \dfrac{v^2 r}{G} = \dfrac{(2{,}14 \times 10^3)^2 \times 9{,}38 \times 10^6}{6{,}67 \times 10^{-11}} \approx 6{,}44 \times 10^{23}$ kg.
3. $T_D = T_P \times \left(\dfrac{r_D}{r_P}\right)^{3/2} = 7{,}65 \times \left(\dfrac{2{,}35 \times 10^7}{9{,}38 \times 10^6}\right)^{3/2} \approx 30{,}3$ h.
4. $r = r_P \times \left(\dfrac{24{,}6}{7{,}65}\right)^{2/3} \approx 2{,}04 \times 10^7$ m.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Un satellite d’observation de $1{,}2 \times 10^3$ kg est en orbite circulaire à $700$ km d’altitude.
1. Énoncer les trois lois de Kepler.
2. Dans quel référentiel étudie-t-on son mouvement ?
3. Calculer la force de gravitation exercée par la Terre sur le satellite.
4. En déduire la valeur de son accélération.
5. Montrer que son mouvement est uniforme, puis établir l’expression de sa vitesse. La calculer.
6. Calculer sa période en minutes.

::: corrige
1. L’orbite est une ellipse dont l’astre attracteur occupe un foyer ; le segment qui relie l’astre au satellite balaie des aires égales pendant des durées égales ; $\dfrac{T^2}{a^3}$ est le même pour tous les satellites d’un même astre.
2. Le référentiel géocentrique.
3. $r = 7{,}07 \times 10^6$ m ; $F = \dfrac{6{,}67 \times 10^{-11} \times 1{,}2 \times 10^3 \times 5{,}97 \times 10^{24}}{(7{,}07 \times 10^6)^2} \approx 9{,}6 \times 10^3$ N.
4. $a = \dfrac{F}{m} \approx 8{,}0$ m·s⁻².
5. $\vec{a}$ est portée par $\vec{u}_n$ : $\dfrac{\mathrm{d}v}{\mathrm{d}t} = 0$, donc $v$ est constante. $\dfrac{v^2}{r} = \dfrac{G M}{r^2}$, d’où :

   $v = \sqrt{\dfrac{G M}{r}} \approx 7{,}50 \times 10^3$ m·s⁻¹
6. $T = \dfrac{2\pi \times 7{,}07 \times 10^6}{7{,}50 \times 10^3} \approx 5{,}92 \times 10^3$ s, soit $98{,}7$ min.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Titan, une lune de Saturne, a une orbite presque circulaire de rayon $1{,}22 \times 10^9$ m et une période de <span style="white-space:nowrap">$15{,}9$ jours</span>.
1. Établir l’expression de la période $T$ d’un satellite en fonction de $r$, $G$ et de la masse $M$ de la planète, sachant que $v = \sqrt{\dfrac{G M}{r}}$.
2. En déduire la troisième loi de Kepler.
3. Calculer la masse de Saturne.
4. Une autre lune, Rhéa, a une période de $4{,}52$ jours. Calculer le rayon de son orbite.
5. Laquelle des deux lunes va le plus vite ? Justifier sans calcul.

::: corrige
1. $T = \dfrac{2\pi r}{v} = 2\pi r\sqrt{\dfrac{r}{G M}} = 2\pi\sqrt{\dfrac{r^3}{G M}}$
2. $T^2 = \dfrac{4\pi^2 r^3}{G M}$, donc $\dfrac{T^2}{r^3} = \dfrac{4\pi^2}{G M}$ : c’est une constante pour tous les satellites de Saturne.
3. $T = 15{,}9 \times 86\,400 \approx 1{,}374 \times 10^6$ s ; $M = \dfrac{4\pi^2 \times (1{,}22 \times 10^9)^3}{6{,}67 \times 10^{-11} \times (1{,}374 \times 10^6)^2} \approx 5{,}69 \times 10^{26}$ kg.
4. $r = 1{,}22 \times 10^9 \times \left(\dfrac{4{,}52}{15{,}9}\right)^{2/3} \approx 5{,}27 \times 10^8$ m.
5. Rhéa : son orbite est plus petite et $v = \sqrt{\dfrac{G M}{r}}$ augmente quand $r$ diminue.
:::

#### Exercice Défi : la comète de Halley {Approfondissement}
La comète de Halley a une période de $76$ ans. Au plus près du Soleil (périhélie), elle passe à $0{,}59$ ua de lui.
1. Calculer le demi-grand axe de son orbite, en ua.
2. Le Soleil est un foyer de l’ellipse : la somme de la distance la plus petite et de la distance la plus grande est égale au grand axe. Calculer la distance la plus grande.
3. Avec la loi des aires, on montre qu’en ces deux points le produit de la distance au Soleil par la vitesse est le même. Calculer le rapport de la plus grande vitesse à la plus petite.

::: corrige
1. $a = \sqrt[3]{76^2} \approx 17{,}9$ ua.
2. $2 \times 17{,}94 - 0{,}59 \approx 35{,}3$ ua.
3. $\dfrac{v_{\text{max}}}{v_{\text{min}}} = \dfrac{35{,}3}{0{,}59} \approx 60$ : la comète va environ $60$ fois plus vite au plus près du Soleil.
:::
