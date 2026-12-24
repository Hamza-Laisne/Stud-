---
titre: Décrire un mouvement
niveau: Terminale spécialité
matiere: physique-chimie
numero: 13
objectifs: Définir les vecteurs vitesse et accélération | Dériver des coordonnées | Utiliser le repère de Frenet | Caractériser l’accélération de mouvements usuels
---

## Le cours

### 1. Position, vitesse, accélération

::: def
Dans un référentiel donné, un point mobile M est repéré par son **vecteur position** $\overrightarrow{OM}$. Dans un repère cartésien $(O\,;\,\vec{i},\,\vec{j})$, ses coordonnées $x(t)$ et $y(t)$ sont les **équations horaires**.
:::

::: formule Vecteur vitesse
Le vecteur vitesse est la **dérivée du vecteur position** par rapport au temps :

$$\vec{v} = \dfrac{\mathrm{d}\overrightarrow{OM}}{\mathrm{d}t} \qquad v_x = \dfrac{\mathrm{d}x}{\mathrm{d}t} \qquad v_y = \dfrac{\mathrm{d}y}{\mathrm{d}t}$$

Il est **tangent** à la trajectoire, dans le sens du mouvement. Sa norme est $v = \sqrt{v_x^2 + v_y^2}$, en m·s⁻¹.
:::

::: formule Vecteur accélération
Le vecteur accélération est la **dérivée du vecteur vitesse** par rapport au temps :

$$\vec{a} = \dfrac{\mathrm{d}\vec{v}}{\mathrm{d}t} \qquad a_x = \dfrac{\mathrm{d}v_x}{\mathrm{d}t} \qquad a_y = \dfrac{\mathrm{d}v_y}{\mathrm{d}t}$$

Sa norme est $a = \sqrt{a_x^2 + a_y^2}$, en m·s⁻².
:::

::: attention
En physique, « accélérer » veut dire que le **vecteur** vitesse change : une voiture qui freine ou qui tourne à vitesse constante a aussi une accélération.
:::

::: exemple
$x(t) = 3t$ et $y(t) = 2t^2 + 1$ (en mètres, $t$ en secondes).

Alors $v_x = 3$ et $v_y = 4t$, puis $a_x = 0$ et $a_y = 4$. À $t = 1$ s : $v = \sqrt{3^2 + 4^2} = 5$ m·s⁻¹ et $a = 4$ m·s⁻².
:::

### 2. Exploiter une chronophotographie

::: methode Vecteurs approchés au point $M_i$
Les positions sont séparées par la durée $\tau$.
1. Vitesse : $\vec{v}_i \approx \dfrac{\overrightarrow{M_{i-1}M_{i+1}}}{2\tau}$.
2. Accélération : $\vec{a}_i \approx \dfrac{\vec{v}_{i+1} - \vec{v}_{i-1}}{2\tau}$.
3. Pour tracer $\vec{a}_i$, on construit $\Delta\vec{v} = \vec{v}_{i+1} - \vec{v}_{i-1}$ au point $M_i$, puis on divise par $2\tau$.
:::

<figure class="fig"><svg viewBox="0 0 444 276" width="444" height="276" font-family="Inter"><line x1="12.0" y1="264.0" x2="12.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="40.0" y1="264.0" x2="40.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="68.0" y1="264.0" x2="68.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="96.0" y1="264.0" x2="96.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="124.0" y1="264.0" x2="124.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="152.0" y1="264.0" x2="152.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="180.0" y1="264.0" x2="180.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="208.0" y1="264.0" x2="208.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="236.0" y1="264.0" x2="236.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="264.0" y1="264.0" x2="264.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="292.0" y1="264.0" x2="292.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="320.0" y1="264.0" x2="320.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="348.0" y1="264.0" x2="348.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="376.0" y1="264.0" x2="376.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="404.0" y1="264.0" x2="404.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="432.0" y1="264.0" x2="432.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="264.0" x2="432.0" y2="264.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="236.0" x2="432.0" y2="236.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="208.0" x2="432.0" y2="208.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="180.0" x2="432.0" y2="180.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="152.0" x2="432.0" y2="152.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="124.0" x2="432.0" y2="124.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="96.0" x2="432.0" y2="96.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="68.0" x2="432.0" y2="68.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="40.0" x2="432.0" y2="40.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="12.0" x2="432.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><circle cx="40.0" cy="236.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="96.0" cy="152.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="152.0" cy="96.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="208.0" cy="68.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="264.0" cy="68.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="320.0" cy="96.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="376.0" cy="152.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="152.0" y1="96.0" x2="183.2" y2="72.6" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="185.6,70.8 175.8,73.0 180.7,79.5" fill="#2F5BFF"/><text x="159.6" y="68.8" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">3</tspan></text><path d="M158.6 55.8H170.6M167.1 52.8L170.6 55.8L167.1 58.8" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="264.0" y1="68.0" x2="294.7" y2="75.7" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="297.6,76.4 289.7,70.2 287.8,78.1" fill="#2F5BFF"/><text x="287.6" y="98.4" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">5</tspan></text><path d="M286.6 85.4H298.6M295.1 82.4L298.6 85.4L295.1 88.4" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="208.0" y1="68.0" x2="208.0" y2="109.8" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="208.0,112.8 212.1,103.7 203.9,103.7" fill="#FF5A4E"/><text x="216.0" y="112.8" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">a<tspan dy="4" font-size="74%">4</tspan></text><path d="M215.0 99.8H227.0M223.5 96.8L227.0 99.8L223.5 102.8" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="58.0" y="242.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₁</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="114.0" y="160.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₂</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="164.0" y="112.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₃</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="208.0" y="58.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₄</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="264.0" y="58.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₅</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="334.0" y="88.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₆</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="390.0" y="144.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₇</text></svg><figcaption>L’accélération au point M₄ a la direction et le sens de la variation de vitesse entre M₃ et M₅.</figcaption></figure>


::: exemple Avec Python : représenter des vecteurs accélération
```
import matplotlib.pyplot as plt
tau = 0.1                              # durée entre deux points (s)
x = [0, 0.2, 0.4, 0.6, 0.8, 1.0, 1.2]  # positions (m)
y = [0, 0.25, 0.4, 0.45, 0.4, 0.25, 0]
n = len(x)
vx = [(x[i+1] - x[i-1])/(2*tau) for i in range(1, n-1)]
vy = [(y[i+1] - y[i-1])/(2*tau) for i in range(1, n-1)]
plt.plot(x, y, "o")
for i in range(1, len(vx)-1):
    ax = (vx[i+1] - vx[i-1])/(2*tau)
    ay = (vy[i+1] - vy[i-1])/(2*tau)
    plt.quiver(x[i+1], y[i+1], ax, ay, color="red")
    print(round(ax, 1), round(ay, 1))
plt.show()
```

La liste `vx` commence au point d’indice $1$ : c’est pourquoi on trace la flèche au point `x[i+1]`. Le programme affiche $a_x \approx 0$ et $a_y = -10$ m·s⁻² pour chaque point.
:::

### 3. Mouvements rectilignes

::: prop
- **Rectiligne** : $\vec{a}$ est nul ou a la direction de la trajectoire.
- **Rectiligne uniforme** : $\vec{v}$ est constant, donc $\vec{a} = \vec{0}$.
- **Rectiligne uniformément accéléré** : $\vec{a}$ est **constant**, non nul et porté par la droite. S’il a le même sens que $\vec{v}$, la vitesse augmente ; s’il est de sens opposé, elle diminue.
:::

::: formule Mouvement rectiligne uniformément accéléré
Avec $a_x$ constante : $v_x(t) = a_x\,t + v_0 \qquad x(t) = \dfrac{1}{2}a_x\,t^2 + v_0\,t + x_0$
:::

### 4. Mouvement circulaire et repère de Frenet

::: def
Le **repère de Frenet** accompagne le point M. Il est formé de deux vecteurs unitaires : $\vec{u}_t$, **tangent** à la trajectoire dans le sens du mouvement, et $\vec{u}_n$, **normal**, dirigé vers le **centre** du cercle.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 260 212" width="260" height="212" font-family="Inter"><path d="M32 126a78 78 0 1 0 156 0a78 78 0 1 0 -156 0" fill="none" stroke="#C9CFDF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="110.0" cy="126.0" r="3.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="100.0" y="142.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><line x1="110.0" y1="126.0" x2="173.9" y2="81.3" stroke="#C9CFDF" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="173.9" y1="81.3" x2="152.7" y2="51.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="151.0,48.5 152.8,58.3 159.5,53.6" fill="#2F5BFF"/><circle cx="173.9" cy="81.3" r="3.0" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><text x="127.0" y="48.5" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">u<tspan dy="4" font-size="74%">t</tspan></text><path d="M126.0 35.5H138.0M134.5 32.5L138.0 35.5L134.5 38.5" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="173.9" y1="81.3" x2="143.6" y2="102.5" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="141.1,104.2 150.9,102.3 146.3,95.6" fill="#2F5BFF"/><circle cx="173.9" cy="81.3" r="3.0" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><text x="127.1" y="122.2" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">u<tspan dy="4" font-size="74%">n</tspan></text><path d="M126.1 109.2H138.1M134.6 106.2L138.1 109.2L134.6 112.2" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="183.9" y="95.3" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">M</text></svg></figure><figure class="fig"><svg viewBox="0 0 260 212" width="260" height="212" font-family="Inter"><path d="M32 126a78 78 0 1 0 156 0a78 78 0 1 0 -156 0" fill="none" stroke="#C9CFDF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="110.0" cy="126.0" r="3.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="100.0" y="142.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><line x1="110.0" y1="126.0" x2="173.9" y2="81.3" stroke="#C9CFDF" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="173.9" y1="81.3" x2="137.8" y2="29.7" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="136.0,27.2 137.9,37.0 144.6,32.3" fill="#FF5A4E"/><circle cx="173.9" cy="81.3" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="142.0" y="27.2" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">v</text><path d="M141.0 14.2H153.0M149.5 11.2L153.0 14.2L149.5 17.2" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="173.9" y1="81.3" x2="146.9" y2="100.2" stroke="#0E8F70" stroke-width="2.6"/><polygon points="144.4,101.9 154.2,100.0 149.5,93.3" fill="#0E8F70"/><circle cx="173.9" cy="81.3" r="3.0" fill="#0E8F70" stroke="#0E8F70" stroke-width="1.7"/><text x="126.4" y="111.9" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">a</text><path d="M125.4 98.9H137.4M133.9 95.9L137.4 98.9L133.9 101.9" fill="none" stroke="#0E8F70" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="183.9" y="95.3" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">M</text></svg></figure></div>


::: formule
Pour un mouvement circulaire de rayon $R$ :

$$\vec{v} = v\,\vec{u}_t \qquad\qquad \vec{a} = \dfrac{\mathrm{d}v}{\mathrm{d}t}\,\vec{u}_t + \dfrac{v^2}{R}\,\vec{u}_n$$
:::

::: prop
- **Circulaire uniforme** : $v$ est constante, donc $\dfrac{\mathrm{d}v}{\mathrm{d}t} = 0$. L’accélération est **centripète** (dirigée vers le centre), de norme $a = \dfrac{v^2}{R}$.
- **Circulaire non uniforme** : l’accélération a aussi une composante tangentielle.
:::

::: rappel
Pour un mouvement circulaire uniforme de période $T$ : $v = \dfrac{2\pi R}{T}$.
:::

## Exercices

*Sauf indication contraire, les distances sont en mètres et les durées en secondes.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Le vecteur vitesse est la … du vecteur position par rapport au temps.
2. L’accélération s’exprime en …
3. Pour un mouvement rectiligne uniforme, le vecteur accélération est …
4. Pour un mouvement circulaire uniforme, le vecteur accélération est dirigé vers le … du cercle.

::: corrige
1. dérivée
2. m·s⁻²
3. nul
4. centre
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Un objet qui se déplace à vitesse de valeur constante a toujours une accélération nulle.
2. Le vecteur vitesse est tangent à la trajectoire.
3. Une voiture qui freine en ligne droite a un vecteur accélération de sens opposé à sa vitesse.
4. Dans le repère de Frenet, $\vec{u}_n$ est dirigé vers l’extérieur du cercle.

::: corrige
1. **Faux.** Si la trajectoire est **courbe**, le vecteur vitesse change de direction : l’accélération n’est pas nulle.
2. **Vrai.**
3. **Vrai.**
4. **Faux.** Il est dirigé vers le **centre**.
:::

#### Exercice Dériver {Échauffement}
Donner les coordonnées des vecteurs vitesse et accélération.
1. $x(t) = 5t + 2$ et $y(t) = 0$
2. $x(t) = 2t$ et $y(t) = 3t^2$
3. $x(t) = t^2 - 4t$ et $y(t) = 1$

::: corrige
1. $v_x = 5$, $v_y = 0$ ; $a_x = 0$, $a_y = 0$.
2. $v_x = 2$, $v_y = 6t$ ; $a_x = 0$, $a_y = 6$.
3. $v_x = 2t - 4$, $v_y = 0$ ; $a_x = 2$, $a_y = 0$.
:::

#### Exercice Reconnaître le mouvement {Échauffement}
Nommer le mouvement décrit.
1. La trajectoire est une droite et $\vec{a} = \vec{0}$.
2. La trajectoire est une droite et $\vec{a}$ est constant, non nul.
3. La trajectoire est un cercle et $\vec{a} = \dfrac{v^2}{R}\,\vec{u}_n$.

::: corrige
1. Rectiligne uniforme.
2. Rectiligne uniformément accéléré.
3. Circulaire uniforme.
:::

### Niveau 2 · Appliquer

#### Exercice Calculer des normes
Un drone a pour équations horaires $x(t) = 4{,}0\,t$ et $y(t) = 1{,}5\,t^2 + 2{,}0$.
1. Donner sa position à $t = 0$ et à $t = 2{,}0$ s.
2. Établir les coordonnées du vecteur vitesse.
3. Calculer la norme de la vitesse à $t = 1{,}0$ s.
4. Montrer que l’accélération est constante. Donner sa direction, son sens et sa norme.

::: corrige
1. À $t = 0$ : $(0\,;\,2{,}0)$. À $t = 2{,}0$ s : $(8{,}0\,;\,8{,}0)$.
2. $v_x = 4{,}0$ et $v_y = 3{,}0\,t$.
3. $v = \sqrt{4{,}0^2 + 3{,}0^2} = 5{,}0$ m·s⁻¹.
4. $a_x = 0$ et $a_y = 3{,}0$ : elle ne dépend pas du temps. Elle est parallèle à l’axe des $y$, dans le sens des $y$ croissants, de norme $3{,}0$ m·s⁻².
:::

#### Exercice Démarrage d’une voiture
Une voiture démarre en ligne droite avec une accélération constante. Elle passe de $0$ à $100$ km·h⁻¹ en $8{,}0$ s.
1. Convertir $100$ km·h⁻¹ en m·s⁻¹.
2. Calculer l’accélération.
3. Écrire $v_x(t)$ et $x(t)$, la voiture partant de $x = 0$.
4. Calculer la distance parcourue en $8{,}0$ s.

::: corrige
1. $\dfrac{100}{3{,}6} \approx 27{,}8$ m·s⁻¹.
2. $a = \dfrac{27{,}8}{8{,}0} \approx 3{,}5$ m·s⁻².
3. $v_x(t) = 3{,}47\,t$ et $x(t) = 1{,}74\,t^2$ (en gardant un chiffre de plus pour l’accélération).
4. $\dfrac{1}{2} \times 3{,}47 \times 8{,}0^2 \approx 1{,}1 \times 10^2$ m.
:::

#### Exercice Une chronophotographie
Un point se déplace en ligne droite. On relève sa position toutes les $\tau = 0{,}50$ s.

| $t$ (s) | 0 | 0,50 | 1,00 | 1,50 | 2,00 |
|---|---|---|---|---|---|
| $x$ (m) | 0 | 0,25 | 1,00 | 2,25 | 4,00 |

1. Calculer les vitesses approchées à $t = 0{,}50$ s, à $1{,}00$ s et à $1{,}50$ s.
2. En déduire l’accélération approchée à $t = 1{,}00$ s.
3. Vérifier que ces données sont en accord avec $x(t) = t^2$.
4. Quel est ce mouvement ?

::: corrige
1. $\dfrac{1{,}00 - 0}{1{,}00} = 1{,}00$ m·s⁻¹ ; $\dfrac{2{,}25 - 0{,}25}{1{,}00} = 2{,}00$ m·s⁻¹ ; $\dfrac{4{,}00 - 1{,}00}{1{,}00} = 3{,}00$ m·s⁻¹.
2. $\dfrac{3{,}00 - 1{,}00}{1{,}00} = 2{,}00$ m·s⁻².
3. $0{,}50^2 = 0{,}25$ ; $1{,}50^2 = 2{,}25$ ; $2{,}00^2 = 4{,}00$ : oui. La dérivée seconde vaut $2$, comme l’accélération trouvée.
4. Rectiligne uniformément accéléré.
:::

#### Exercice Dans un virage
Une moto roule à $72$ km·h⁻¹ dans un virage circulaire de rayon $80$ m. La valeur de sa vitesse est constante.
1. Quel est ce mouvement ?
2. Donner l’expression du vecteur accélération dans le repère de Frenet.
3. Calculer sa norme.
4. Par combien est-elle multipliée si la vitesse double ?

::: corrige
1. Circulaire uniforme.
2. $\vec{a} = \dfrac{v^2}{R}\,\vec{u}_n$
3. $v = \dfrac{72}{3{,}6} = 20$ m·s⁻¹ ; $a = \dfrac{20^2}{80} = 5{,}0$ m·s⁻².
4. Par $4$, car $v$ est au carré.
:::

### Niveau 3 · Approfondir

#### Exercice Tracer un vecteur accélération
On a relevé les positions d’une balle toutes les $\tau = 0{,}10$ s. Un carreau représente $10$ cm.

<figure class="fig"><svg viewBox="0 0 310 244" width="310" height="244" font-family="Inter"><line x1="12.0" y1="232.0" x2="12.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="34.0" y1="232.0" x2="34.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="56.0" y1="232.0" x2="56.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="78.0" y1="232.0" x2="78.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="100.0" y1="232.0" x2="100.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="122.0" y1="232.0" x2="122.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="144.0" y1="232.0" x2="144.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="166.0" y1="232.0" x2="166.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="188.0" y1="232.0" x2="188.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="210.0" y1="232.0" x2="210.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="232.0" y1="232.0" x2="232.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="254.0" y1="232.0" x2="254.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="276.0" y1="232.0" x2="276.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="298.0" y1="232.0" x2="298.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="232.0" x2="298.0" y2="232.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="210.0" x2="298.0" y2="210.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="188.0" x2="298.0" y2="188.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="166.0" x2="298.0" y2="166.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="144.0" x2="298.0" y2="144.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="122.0" x2="298.0" y2="122.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="100.0" x2="298.0" y2="100.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="78.0" x2="298.0" y2="78.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="56.0" x2="298.0" y2="56.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="34.0" x2="298.0" y2="34.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="12.0" x2="298.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><circle cx="34.0" cy="56.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="78.0" cy="34.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="122.0" cy="34.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="166.0" cy="56.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="210.0" cy="100.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="254.0" cy="166.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="30.0" y="46.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₁</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="80.0" y="24.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₂</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="130.0" y="24.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₃</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="178.0" y="48.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₄</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="224.0" y="94.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₅</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="268.0" y="162.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₆</text></svg></figure>


1. Donner les coordonnées, en mètres, des points $M_2$, $M_4$ et $M_6$, l’origine étant le coin en bas à gauche.
2. Calculer les coordonnées des vecteurs $\vec{v}_3$ et $\vec{v}_5$.
3. En déduire les coordonnées de $\vec{a}_4$.
4. Décrire ce vecteur. À quoi peut-on le comparer ?

::: corrige
1. $M_2(0{,}30\,;\,0{,}90)$, $M_4(0{,}70\,;\,0{,}80)$, $M_6(1{,}10\,;\,0{,}30)$.
2. $\vec{v}_3$ : $\dfrac{0{,}70 - 0{,}30}{0{,}20} = 2{,}0$ et $\dfrac{0{,}80 - 0{,}90}{0{,}20} = -0{,}50$ (en m·s⁻¹). $\vec{v}_5$ : $\dfrac{1{,}10 - 0{,}70}{0{,}20} = 2{,}0$ et $\dfrac{0{,}30 - 0{,}80}{0{,}20} = -2{,}5$.
3. $a_x = \dfrac{2{,}0 - 2{,}0}{0{,}20} = 0$ ; $a_y = \dfrac{-2{,}5 - (-0{,}50)}{0{,}20} = -10$ m·s⁻².
4. Il est vertical, vers le bas, de norme $10$ m·s⁻² : c’est proche du champ de pesanteur $\vec{g}$.
:::

#### Exercice Freinage
Un train roule à $40$ m·s⁻¹. À $t = 0$, il freine avec une accélération constante de norme $0{,}80$ m·s⁻². L’axe $(Ox)$ est orienté dans le sens du mouvement et $x(0) = 0$.
1. Quel est le signe de $a_x$ ? Écrire $v_x(t)$ et $x(t)$.
2. Au bout de combien de temps le train s’arrête-t-il ?
3. Calculer la distance de freinage.
4. Où est le train à $t = 25$ s, la moitié de la durée du freinage ? A-t-il parcouru la moitié de la distance ?

::: corrige
1. $a_x = -0{,}80$ m·s⁻² : négatif. $v_x(t) = -0{,}80\,t + 40$ et $x(t) = -0{,}40\,t^2 + 40\,t$.
2. $v_x = 0$ pour $t = \dfrac{40}{0{,}80} = 50$ s.
3. $x(50) = -0{,}40 \times 50^2 + 40 \times 50 = 1\,000$ m.
4. $x(25) = -0{,}40 \times 25^2 + 40 \times 25 = 750$ m : non, il en a parcouru les trois quarts, car il va plus vite au début.
:::

#### Exercice Mouvement circulaire non uniforme
Un wagon de manège décrit un cercle de rayon $5{,}0$ m. La valeur de sa vitesse est $v(t) = 0{,}60\,t$.
1. Donner l’expression du vecteur accélération dans le repère de Frenet.
2. Calculer ses deux composantes à $t = 5{,}0$ s.
3. En déduire la norme de l’accélération à cet instant.
4. Le vecteur accélération est-il dirigé vers le centre ? Justifier.

::: corrige
1. $\vec{a} = \dfrac{\mathrm{d}v}{\mathrm{d}t}\,\vec{u}_t + \dfrac{v^2}{R}\,\vec{u}_n = 0{,}60\,\vec{u}_t + \dfrac{(0{,}60\,t)^2}{5{,}0}\,\vec{u}_n$
2. $v = 3{,}0$ m·s⁻¹ : $a_t = 0{,}60$ m·s⁻² et $a_n = \dfrac{3{,}0^2}{5{,}0} = 1{,}8$ m·s⁻².
3. $a = \sqrt{0{,}60^2 + 1{,}8^2} \approx 1{,}9$ m·s⁻².
4. Non : la composante tangentielle n’est pas nulle, car la valeur de la vitesse augmente.
:::

### Niveau 4 · Problèmes

#### Exercice Deux voitures
À $t = 0$, une voiture A démarre d’un feu avec une accélération constante de $2{,}0$ m·s⁻². Au même instant, une voiture B la dépasse à la vitesse constante de $14$ m·s⁻¹. L’origine est le feu.
1. Écrire les équations horaires $x_A(t)$ et $x_B(t)$.
2. À quelle date A rattrape-t-elle B ?
3. À quelle distance du feu ?
4. Quelle est alors la vitesse de A ? Est-elle autorisée en ville (limite $50$ km·h⁻¹) ?

::: corrige
1. $x_A(t) = 1{,}0\,t^2$ et $x_B(t) = 14\,t$.
2. $t^2 = 14\,t$ avec $t \neq 0$ : $t = 14$ s.
3. $14 \times 14 = 196$ m, soit environ $2{,}0 \times 10^2$ m.
4. $v = 2{,}0 \times 14 = 28$ m·s⁻¹, soit $101$ km·h⁻¹ : non. B roule à $50{,}4$ km·h⁻¹.
:::

#### Exercice La centrifugeuse des astronautes
Pour s’entraîner, un astronaute est assis au bout d’un bras de $8{,}0$ m qui tourne à vitesse constante. On note $g = 9{,}81$ m·s⁻².
1. Exprimer l’accélération en fonction de $R$ et de la période $T$.
2. Le bras fait un tour en $3{,}0$ s. Calculer l’accélération, puis la comparer à $g$.
3. Quelle période faut-il pour atteindre une accélération de $6\,g$ ?

::: corrige
1. $v = \dfrac{2\pi R}{T}$, donc $a = \dfrac{v^2}{R} = \dfrac{4\pi^2 R}{T^2}$.
2. $a = \dfrac{4\pi^2 \times 8{,}0}{3{,}0^2} \approx 35$ m·s⁻², soit environ $3{,}6\,g$.
3. $T = \sqrt{\dfrac{4\pi^2 R}{6g}} = \sqrt{\dfrac{4\pi^2 \times 8{,}0}{6 \times 9{,}81}} \approx 2{,}3$ s.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Une skieuse descend une piste rectiligne. Sa position sur l’axe $(Ox)$ est $x(t) = 1{,}2\,t^2 + 3{,}0\,t$.
1. Définir le vecteur vitesse et le vecteur accélération.
2. Établir $v_x(t)$ et $a_x(t)$.
3. Quel est son mouvement ? Justifier.
4. Calculer sa vitesse initiale, puis sa vitesse à $t = 5{,}0$ s.
5. Calculer la distance parcourue pendant ces $5{,}0$ s.
6. À partir de $t = 5{,}0$ s, sa vitesse reste constante. Que devient son accélération ?

::: corrige
1. Le vecteur vitesse est la dérivée du vecteur position par rapport au temps ; le vecteur accélération est la dérivée du vecteur vitesse par rapport au temps.
2. $v_x(t) = 2{,}4\,t + 3{,}0$ et $a_x(t) = 2{,}4$ m·s⁻².
3. Rectiligne uniformément accéléré : la trajectoire est une droite et l’accélération est constante.
4. $v_x(0) = 3{,}0$ m·s⁻¹ ; $v_x(5{,}0) = 2{,}4 \times 5{,}0 + 3{,}0 = 15$ m·s⁻¹.
5. $x(5{,}0) - x(0) = 1{,}2 \times 5{,}0^2 + 3{,}0 \times 5{,}0 = 45$ m.
6. Elle devient nulle : le mouvement est rectiligne uniforme.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Une nacelle de grande roue décrit un cercle de rayon $40$ m. Elle fait un tour en $20$ min, à vitesse de valeur constante.
1. Quel est le référentiel d’étude ? Quel est le mouvement de la nacelle ?
2. Calculer la valeur de sa vitesse.
3. Faire un schéma avec le repère de Frenet, le vecteur vitesse et le vecteur accélération.
4. Calculer la norme de l’accélération. La comparer à $g = 9{,}81$ m·s⁻².
5. Pendant l’arrêt de la roue, la valeur de la vitesse diminue. Le vecteur accélération est-il toujours dirigé vers le centre ?

::: corrige
1. Le référentiel terrestre. Mouvement circulaire uniforme.
2. $v = \dfrac{2\pi \times 40}{20 \times 60} \approx 0{,}21$ m·s⁻¹.
3. Schéma du cours : $\vec{v}$ est tangent au cercle, dans le sens de $\vec{u}_t$ ; $\vec{a}$ est dirigé vers le centre, comme $\vec{u}_n$.
4. $a = \dfrac{v^2}{R} = \dfrac{0{,}209^2}{40} \approx 1{,}1 \times 10^{-3}$ m·s⁻² : elle est négligeable devant $g$.
5. Non : il a aussi une composante tangentielle, de sens opposé à la vitesse.
:::

#### Exercice Défi : retrouver l’accélération centripète {Approfondissement}
Un point M décrit un cercle de centre O et de rayon $R$ : $x(t) = R\cos(\omega t)$ et $y(t) = R\sin(\omega t)$, où $\omega$ est une constante. On rappelle que la dérivée de $\cos(\omega t)$ est $-\omega\sin(\omega t)$ et que celle de $\sin(\omega t)$ est $\omega\cos(\omega t)$.
1. Établir les coordonnées de la vitesse, puis montrer que sa norme est $v = R\,\omega$.
2. Établir les coordonnées de l’accélération.
3. Montrer que $\vec{a} = -\omega^2\,\overrightarrow{OM}$. En déduire son sens.
4. Retrouver la formule $a = \dfrac{v^2}{R}$.

::: corrige
1. $v_x = -R\,\omega\sin(\omega t)$ et $v_y = R\,\omega\cos(\omega t)$. $v = \sqrt{R^2\omega^2(\sin^2(\omega t) + \cos^2(\omega t))} = R\,\omega$.
2. $a_x = -R\,\omega^2\cos(\omega t)$ et $a_y = -R\,\omega^2\sin(\omega t)$.
3. $a_x = -\omega^2 x$ et $a_y = -\omega^2 y$, donc $\vec{a} = -\omega^2\,\overrightarrow{OM}$ : l’accélération est dirigée de M vers O.
4. $a = \omega^2 R$ et $\omega = \dfrac{v}{R}$, donc $a = \dfrac{v^2}{R^2} \times R = \dfrac{v^2}{R}$.
:::
