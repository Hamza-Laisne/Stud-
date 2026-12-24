---
titre: Circuit RC et capteurs capacitifs
niveau: Terminale spécialité
matiere: physique-chimie
numero: 25
objectifs: Relier intensité et débit de charges | Décrire un condensateur | Établir et résoudre l’équation de la charge et de la décharge | Expliquer un capteur capacitif
---

## Le cours

### 1. Intensité en régime variable

::: formule
L’**intensité** du courant est le **débit de charges** électriques. En régime variable, elle est la dérivée de la charge par rapport au temps :

$$i(t) = \dfrac{\mathrm{d}q}{\mathrm{d}t}$$

$i$ en ampères (A), $q$ en coulombs (C), $t$ en secondes (s).
:::

::: rappel
En régime permanent (courant continu), l’intensité est constante : $I = \dfrac{Q}{\Delta t}$.
:::

### 2. Le condensateur

::: def
- Il y a **comportement capacitif** quand des charges de **signes opposés** s’accumulent sur deux surfaces conductrices en regard, séparées par un isolant.
- Un **condensateur** est formé de deux **armatures** conductrices séparées par un **isolant**. L’une porte la charge $+q$, l’autre $-q$.
:::

::: formule Charge et tension
$$q = C \times u_C$$

$C$ est la **capacité** du condensateur, en **farads** (F). Dans la convention récepteur : $i = \dfrac{\mathrm{d}q}{\mathrm{d}t} = C \times \dfrac{\mathrm{d}u_C}{\mathrm{d}t}$.
:::

::: prop Ordres de grandeur
Condensateurs courants en électronique : du **picofarad** ($1$ pF $= 10^{-12}$ F) au **millifarad** (mF). Un **supercondensateur** peut atteindre des milliers de farads.
:::

::: prop Effet de la géométrie
La capacité **augmente** quand la surface des armatures en regard augmente et quand la distance entre elles **diminue**. Elle dépend aussi de l’isolant.
:::

::: exemple Des situations variées
Une membrane de cellule vivante, un nuage d’orage et le sol, deux pistes voisines d’un circuit imprimé ont un comportement capacitif.
:::

### 3. La charge du condensateur

<figure class="fig"><svg viewBox="0 0 356 172" width="356" height="172" font-family="Inter"><line x1="40.0" y1="60.0" x2="40.0" y2="88.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="40.0" y1="118.0" x2="40.0" y2="160.0" stroke="#0A0F1F" stroke-width="1.8"/><circle cx="40.0" cy="103.0" r="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="40.0" y1="88.0" x2="40.0" y2="118.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="16.0" y1="122.0" x2="16.0" y2="87.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="16.0,84.0 12.7,91.3 19.3,91.3" fill="#FF5A4E"/><text x="10.0" y="76.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">E</text><line x1="40.0" y1="60.0" x2="40.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="40.0" y1="36.0" x2="96.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.8"/><circle cx="98.0" cy="36.0" r="3.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="98.0" y="26.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">1</text><circle cx="98.0" cy="84.0" r="3.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="88.0" y="89.0" fill="#0A0F1F" font-size="12.5" text-anchor="end" font-weight="700">2</text><line x1="98.0" y1="84.0" x2="98.0" y2="160.0" stroke="#0A0F1F" stroke-width="1.8"/><circle cx="130.0" cy="60.0" r="3.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="130.0" y1="60.0" x2="100.0" y2="38.0" stroke="#0A0F1F" stroke-width="2.2"/><line x1="130.0" y1="60.0" x2="176.0" y2="60.0" stroke="#0A0F1F" stroke-width="1.8"/><rect x="176.0" y="51.0" width="46.0" height="18.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="199.0" y="42.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">R</text><line x1="222.0" y1="60.0" x2="280.0" y2="60.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="280.0" y1="60.0" x2="280.0" y2="104.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="264.0" y1="105.0" x2="296.0" y2="105.0" stroke="#0A0F1F" stroke-width="3"/><line x1="264.0" y1="115.0" x2="296.0" y2="115.0" stroke="#0A0F1F" stroke-width="3"/><line x1="280.0" y1="116.0" x2="280.0" y2="160.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="40.0" y1="160.0" x2="280.0" y2="160.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="250.0" y="115.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><line x1="314.0" y1="138.0" x2="314.0" y2="85.0" stroke="#0E8F70" stroke-width="2"/><polygon points="314.0,82.0 310.7,89.3 317.3,89.3" fill="#0E8F70"/><text x="324.0" y="114.0" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">u<tspan dy="4" font-size="74%">C</tspan><tspan dy="-4">​</tspan></text><line x1="146.0" y1="60.0" x2="155.0" y2="60.0" stroke="#2F5BFF" stroke-width="2"/><polygon points="158.0,60.0 149.8,56.3 149.8,63.7" fill="#2F5BFF"/><text x="152.0" y="50.0" fill="#2F5BFF" font-size="15" text-anchor="middle" font-weight="700">i</text></svg></figure>


Le condensateur est déchargé. À $t = 0$, on place le commutateur en position 1. $E$ est la tension constante de la source idéale.

::: methode Établir l’équation différentielle de la charge
1. Loi des mailles : $E = u_R + u_C$.
2. Loi d’Ohm : $u_R = R \times i$, avec $i = C \times \dfrac{\mathrm{d}u_C}{\mathrm{d}t}$.
3. On obtient $R C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t} + u_C = E$, c’est-à-dire :

$$\dfrac{\mathrm{d}u_C}{\mathrm{d}t} + \dfrac{1}{R C}\,u_C = \dfrac{E}{R C}$$
:::

::: formule Solution pour la charge
Avec $u_C(0) = 0$ :

$$u_C(t) = E\left(1 - e^{-t/\tau}\right) \qquad \tau = R \times C$$

$\tau$ est le **temps caractéristique** du circuit, en secondes ($R$ en ohms, $C$ en farads).
:::

::: exemple Résoudre l’équation
Les solutions de $y' = a y + b$ sont $y = K e^{a t} - \dfrac{b}{a}$. Ici $a = -\dfrac{1}{\tau}$ et $b = \dfrac{E}{\tau}$, donc $u_C = K e^{-t/\tau} + E$. La condition $u_C(0) = 0$ donne $K = -E$.
:::

<figure class="fig"><svg viewBox="0 0 420 244" width="420" height="244" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="94.0" y1="34.0" x2="94.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="94.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1</text><line x1="154.0" y1="34.0" x2="154.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="154.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="214.0" y1="34.0" x2="214.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">3</text><line x1="274.0" y1="34.0" x2="274.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="274.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="334.0" y1="34.0" x2="334.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="334.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">5</text><line x1="394.0" y1="34.0" x2="394.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="34.0" y1="204.0" x2="394.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="208.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="175.7" x2="394.0" y2="175.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="179.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="147.3" x2="394.0" y2="147.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="151.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="119.0" x2="394.0" y2="119.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="123.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="90.7" x2="394.0" y2="90.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="94.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="62.3" x2="394.0" y2="62.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="66.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">5</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="204.0" x2="405.0" y2="204.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,204.0 401.6,201.1 401.6,206.9" fill="#0A0F1F"/><line x1="34.0" y1="204.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">u<tspan dy="4" font-size="74%">C</tspan><tspan dy="-4">​</tspan> (V)</text><text x="404.0" y="237.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">t (ms)</text><path d="M34.0 204.0L37.0 195.7L40.0 187.8L43.0 180.3L46.0 173.2L49.0 166.4L52.0 159.9L55.0 153.8L58.0 148.0L61.0 142.4L64.0 137.1L67.0 132.1L70.0 127.3L73.0 122.7L76.0 118.4L79.0 114.3L82.0 110.4L85.0 106.7L88.0 103.1L91.0 99.7L94.0 96.5L97.0 93.5L100.0 90.6L103.0 87.8L106.0 85.2L109.0 82.7L112.0 80.3L115.0 78.1L118.0 75.9L121.0 73.9L124.0 71.9L127.0 70.1L130.0 68.3L133.0 66.6L136.0 65.1L139.0 63.5L142.0 62.1L145.0 60.7L148.0 59.4L151.0 58.2L154.0 57.0L157.0 55.9L160.0 54.8L163.0 53.8L166.0 52.8L169.0 51.9L172.0 51.0L175.0 50.2L178.0 49.4L181.0 48.7L184.0 48.0L187.0 47.3L190.0 46.6L193.0 46.0L196.0 45.4L199.0 44.9L202.0 44.3L205.0 43.8L208.0 43.4L211.0 42.9L214.0 42.5L217.0 42.1L220.0 41.7L223.0 41.3L226.0 40.9L229.0 40.6L232.0 40.3L235.0 40.0L238.0 39.7L241.0 39.4L244.0 39.1L247.0 38.9L250.0 38.6L253.0 38.4L256.0 38.2L259.0 38.0L262.0 37.8L265.0 37.6L268.0 37.4L271.0 37.3L274.0 37.1L277.0 37.0L280.0 36.8L283.0 36.7L286.0 36.5L289.0 36.4L292.0 36.3L295.0 36.2L298.0 36.1L301.0 36.0L304.0 35.9L307.0 35.8L310.0 35.7L313.0 35.6L316.0 35.5L319.0 35.5L322.0 35.4L325.0 35.3L328.0 35.3L331.0 35.2L334.0 35.1L337.0 35.1L340.0 35.0L343.0 35.0L346.0 34.9L349.0 34.9L352.0 34.8L355.0 34.8L358.0 34.8L361.0 34.7L364.0 34.7L367.0 34.7L370.0 34.6L373.0 34.6L376.0 34.6L379.0 34.5L382.0 34.5L385.0 34.5L388.0 34.5L391.0 34.4L394.0 34.4" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 204.0L94.0 34.0" fill="none" stroke="#0E8F70" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 3"/><path d="M94.0 204.0L94.0 96.6L34.0 96.6" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 3"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="214.0" y="76.5" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">63 % de E à t = τ</text></svg><figcaption>Charge avec E = 6 V et τ = 1 ms.</figcaption></figure>


::: prop Trois repères
- À $t = \tau$ : $u_C = 0{,}63\,E$.
- La **tangente à l’origine** coupe la droite $u_C = E$ à $t = \tau$.
- À $t = 5\tau$, la charge est presque terminée ($99$ %) : c’est la fin du **régime transitoire** et le début du **régime permanent** (ou stationnaire).
:::

### 4. La décharge du condensateur

Le condensateur est chargé ($u_C = E$). À $t = 0$, le commutateur passe en position 2.

::: formule Équation et solution pour la décharge
Loi des mailles : $u_R + u_C = 0$, donc $\dfrac{\mathrm{d}u_C}{\mathrm{d}t} + \dfrac{1}{R C}\,u_C = 0$. Avec $u_C(0) = E$ :

$$u_C(t) = E\,e^{-t/\tau} \qquad \tau = R \times C$$

À $t = \tau$ : $u_C = 0{,}37\,E$.
:::

::: methode Mesurer $\tau$ sur une courbe
1. **Méthode des 63 %** : lire l’abscisse du point où $u_C = 0{,}63\,E$ (charge) ou $u_C = 0{,}37\,E$ (décharge).
2. **Méthode de la tangente** : lire l’abscisse du point où la tangente à l’origine coupe l’asymptote.
:::

### 5. Les capteurs capacitifs

::: prop
Un **capteur capacitif** est un condensateur dont la capacité **change** avec la grandeur à mesurer (distance, niveau de liquide, humidité, accélération, contact du doigt). On mesure cette capacité, par exemple avec le temps caractéristique $\tau = R C$ d’un circuit.
:::

::: exemple
- **Écran tactile** : le doigt, conducteur, modifie la capacité à l’endroit du contact.
- **Accéléromètre** d’un téléphone : une petite masse mobile se déplace et change la distance entre deux armatures.
- **Capteur de niveau** : le liquide remplace l’air entre les armatures, la capacité augmente.
:::

## Exercices

*$1$ mF $= 10^{-3}$ F ; $1$ µF $= 10^{-6}$ F ; $1$ nF $= 10^{-9}$ F ; $1$ pF $= 10^{-12}$ F. Charge élémentaire : $e = 1{,}60 \times 10^{-19}$ C. Schéma de référence : le circuit du cours. Garder les valeurs non arrondies dans les calculs.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. La capacité d’un condensateur s’exprime en …
2. La relation entre la charge et la tension est $q = $ …
3. Le temps caractéristique d’un circuit RC est $\tau = $ …
4. Pendant la charge, à $t = \tau$, la tension atteint … % de sa valeur finale.

::: corrige
1. farads
2. $C \times u_C$
3. $R \times C$
4. $63$
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Les deux armatures d’un condensateur chargé portent des charges de même signe.
2. Quand on rapproche les armatures, la capacité augmente.
3. Si on double la résistance, la charge du condensateur est deux fois plus rapide.
4. Une fois la charge terminée, l’intensité dans le circuit est nulle.

::: corrige
1. **Faux.** De signes **opposés**.
2. **Vrai.**
3. **Faux.** Elle est deux fois plus **lente** : $\tau$ double.
4. **Vrai.**
:::

#### Exercice Premiers calculs {Échauffement}
1. Un condensateur de $470$ µF est soumis à une tension de $12$ V. Calculer sa charge.
2. Un condensateur porte une charge de $6{,}0 \times 10^{-8}$ C sous $5{,}0$ V. Calculer sa capacité en nF.
3. Calculer le temps caractéristique d’un circuit avec $R = 10$ kΩ et $C = 2{,}2$ µF.
4. Un courant constant de $3{,}0$ mA charge un condensateur pendant $2{,}0$ s. Quelle charge a-t-il reçue ?

::: corrige
1. $q = 470 \times 10^{-6} \times 12 = 5{,}6 \times 10^{-3}$ C. (On trouve $5{,}64 \times 10^{-3}$ avant d’arrondir.)
2. $C = \dfrac{6{,}0 \times 10^{-8}}{5{,}0} = 1{,}2 \times 10^{-8}$ F, soit $12$ nF.
3. $\tau = 10 \times 10^3 \times 2{,}2 \times 10^{-6} = 2{,}2 \times 10^{-2}$ s, soit $22$ ms.
4. $q = 3{,}0 \times 10^{-3} \times 2{,}0 = 6{,}0 \times 10^{-3}$ C.
:::

#### Exercice Charge ou décharge ?
Voici deux courbes de la tension aux bornes d’un condensateur.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 290 204" width="290" height="204" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="80.0" y1="34.0" x2="80.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="80.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="126.0" y1="34.0" x2="126.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="126.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="172.0" y1="34.0" x2="172.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="172.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">30</text><line x1="218.0" y1="34.0" x2="218.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="218.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="264.0" y1="34.0" x2="264.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="264.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">50</text><line x1="34.0" y1="164.0" x2="264.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="168.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="138.0" x2="264.0" y2="138.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="142.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="112.0" x2="264.0" y2="112.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="116.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="86.0" x2="264.0" y2="86.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="90.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="60.0" x2="264.0" y2="60.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="64.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="34.0" x2="264.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">5</text><line x1="34.0" y1="164.0" x2="275.0" y2="164.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="278.0,164.0 271.6,161.1 271.6,166.9" fill="#0A0F1F"/><line x1="34.0" y1="164.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">u<tspan dy="4" font-size="74%">C</tspan><tspan dy="-4">​</tspan> (V)</text><text x="274.0" y="197.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">t (ms)</text><path d="M34.0 164.0L35.9 158.7L37.8 153.6L39.8 148.7L41.7 144.0L43.6 139.6L45.5 135.2L47.4 131.1L49.3 127.1L51.2 123.3L53.2 119.7L55.1 116.2L57.0 112.8L58.9 109.6L60.8 106.5L62.8 103.6L64.7 100.7L66.6 98.0L68.5 95.4L70.4 92.9L72.3 90.5L74.2 88.2L76.2 86.0L78.1 83.9L80.0 81.8L81.9 79.9L83.8 78.0L85.8 76.2L87.7 74.5L89.6 72.8L91.5 71.2L93.4 69.7L95.3 68.3L97.2 66.9L99.2 65.5L101.1 64.2L103.0 63.0L104.9 61.8L106.8 60.7L108.8 59.6L110.7 58.6L112.6 57.6L114.5 56.6L116.4 55.7L118.3 54.8L120.2 53.9L122.2 53.1L124.1 52.3L126.0 51.6L127.9 50.9L129.8 50.2L131.8 49.5L133.7 48.9L135.6 48.3L137.5 47.7L139.4 47.1L141.3 46.6L143.2 46.1L145.2 45.6L147.1 45.1L149.0 44.7L150.9 44.2L152.8 43.8L154.8 43.4L156.7 43.0L158.6 42.7L160.5 42.3L162.4 42.0L164.3 41.6L166.2 41.3L168.2 41.0L170.1 40.7L172.0 40.5L173.9 40.2L175.8 40.0L177.8 39.7L179.7 39.5L181.6 39.3L183.5 39.0L185.4 38.8L187.3 38.6L189.2 38.4L191.2 38.3L193.1 38.1L195.0 37.9L196.9 37.8L198.8 37.6L200.8 37.5L202.7 37.3L204.6 37.2L206.5 37.1L208.4 36.9L210.3 36.8L212.2 36.7L214.2 36.6L216.1 36.5L218.0 36.4L219.9 36.3L221.8 36.2L223.8 36.1L225.7 36.0L227.6 35.9L229.5 35.9L231.4 35.8L233.3 35.7L235.2 35.6L237.2 35.6L239.1 35.5L241.0 35.4L242.9 35.4L244.8 35.3L246.8 35.3L248.7 35.2L250.6 35.2L252.5 35.1L254.4 35.1L256.3 35.0L258.2 35.0L260.2 35.0L262.1 34.9L264.0 34.9" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg><figcaption>Courbe A</figcaption></figure><figure class="fig"><svg viewBox="0 0 290 204" width="290" height="204" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="80.0" y1="34.0" x2="80.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="80.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="126.0" y1="34.0" x2="126.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="126.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="172.0" y1="34.0" x2="172.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="172.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">30</text><line x1="218.0" y1="34.0" x2="218.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="218.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="264.0" y1="34.0" x2="264.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="264.0" y="180.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">50</text><line x1="34.0" y1="164.0" x2="264.0" y2="164.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="168.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="138.0" x2="264.0" y2="138.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="142.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="112.0" x2="264.0" y2="112.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="116.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="86.0" x2="264.0" y2="86.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="90.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="60.0" x2="264.0" y2="60.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="64.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="34.0" x2="264.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">5</text><line x1="34.0" y1="164.0" x2="275.0" y2="164.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="278.0,164.0 271.6,161.1 271.6,166.9" fill="#0A0F1F"/><line x1="34.0" y1="164.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">u<tspan dy="4" font-size="74%">C</tspan><tspan dy="-4">​</tspan> (V)</text><text x="274.0" y="197.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">t (ms)</text><path d="M34.0 34.0L35.9 39.3L37.8 44.4L39.8 49.3L41.7 54.0L43.6 58.4L45.5 62.8L47.4 66.9L49.3 70.9L51.2 74.7L53.2 78.3L55.1 81.8L57.0 85.2L58.9 88.4L60.8 91.5L62.8 94.4L64.7 97.3L66.6 100.0L68.5 102.6L70.4 105.1L72.3 107.5L74.2 109.8L76.2 112.0L78.1 114.1L80.0 116.2L81.9 118.1L83.8 120.0L85.8 121.8L87.7 123.5L89.6 125.2L91.5 126.8L93.4 128.3L95.3 129.7L97.2 131.1L99.2 132.5L101.1 133.8L103.0 135.0L104.9 136.2L106.8 137.3L108.8 138.4L110.7 139.4L112.6 140.4L114.5 141.4L116.4 142.3L118.3 143.2L120.2 144.1L122.2 144.9L124.1 145.7L126.0 146.4L127.9 147.1L129.8 147.8L131.8 148.5L133.7 149.1L135.6 149.7L137.5 150.3L139.4 150.9L141.3 151.4L143.2 151.9L145.2 152.4L147.1 152.9L149.0 153.3L150.9 153.8L152.8 154.2L154.8 154.6L156.7 155.0L158.6 155.3L160.5 155.7L162.4 156.0L164.3 156.4L166.2 156.7L168.2 157.0L170.1 157.3L172.0 157.5L173.9 157.8L175.8 158.0L177.8 158.3L179.7 158.5L181.6 158.7L183.5 159.0L185.4 159.2L187.3 159.4L189.2 159.6L191.2 159.7L193.1 159.9L195.0 160.1L196.9 160.2L198.8 160.4L200.8 160.5L202.7 160.7L204.6 160.8L206.5 160.9L208.4 161.1L210.3 161.2L212.2 161.3L214.2 161.4L216.1 161.5L218.0 161.6L219.9 161.7L221.8 161.8L223.8 161.9L225.7 162.0L227.6 162.1L229.5 162.1L231.4 162.2L233.3 162.3L235.2 162.4L237.2 162.4L239.1 162.5L241.0 162.6L242.9 162.6L244.8 162.7L246.8 162.7L248.7 162.8L250.6 162.8L252.5 162.9L254.4 162.9L256.3 163.0L258.2 163.0L260.2 163.0L262.1 163.1L264.0 163.1" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg><figcaption>Courbe B</figcaption></figure></div>


1. Quelle courbe correspond à une charge ? à une décharge ?
2. Lire la tension $E$ de la source.
3. Déterminer le temps caractéristique avec la courbe A.
4. Au bout de combien de temps environ le régime permanent est-il atteint ?

::: corrige
1. A : charge. B : décharge.
2. $E = 5$ V.
3. $0{,}63 \times 5 \approx 3{,}2$ V : on lit $\tau \approx 10$ ms.
4. Environ $5\tau = 50$ ms.
:::

### Niveau 2 · Appliquer

#### Exercice Suivre une charge
Un condensateur de $100$ µF, déchargé, est relié à $t = 0$ à une source de tension $E = 9{,}0$ V à travers une résistance de $20$ kΩ. On donne $u_C(t) = E(1 - e^{-t/\tau})$.
1. Calculer $\tau$.
2. Calculer la tension à $t = 1{,}0$ s et à $t = \tau$.
3. À quelle date la tension vaut-elle $6{,}0$ V ?
4. Quelle est la charge du condensateur en fin de charge ?

::: corrige
1. $\tau = 20 \times 10^3 \times 100 \times 10^{-6} = 2{,}0$ s.
2. $u_C(1{,}0) = 9{,}0 \times (1 - e^{-0{,}50}) \approx 3{,}5$ V ; $u_C(\tau) = 9{,}0 \times (1 - e^{-1}) \approx 5{,}7$ V.
3. $1 - e^{-t/\tau} = \dfrac{6{,}0}{9{,}0}$, donc $e^{-t/\tau} = \dfrac{1}{3}$ et $t = \tau\ln(3) = 2{,}0 \times \ln(3) \approx 2{,}2$ s.
4. $q = 100 \times 10^{-6} \times 9{,}0 = 9{,}0 \times 10^{-4}$ C.
:::

#### Exercice Le flash
Le condensateur d’un flash a une capacité de $150$ µF. Il est chargé sous $300$ V, puis se décharge dans une lampe, assimilée à une résistance de $5{,}0$ Ω.
1. Calculer la charge initiale du condensateur.
2. Calculer le temps caractéristique de la décharge.
3. Écrire l’expression de $u_C(t)$.
4. Calculer la tension à $t = 1{,}5$ ms.
5. Au bout de combien de temps environ la décharge est-elle terminée ?

::: corrige
1. $q = 150 \times 10^{-6} \times 300 = 4{,}5 \times 10^{-2}$ C.
2. $\tau = 5{,}0 \times 150 \times 10^{-6} = 7{,}5 \times 10^{-4}$ s, soit $0{,}75$ ms.
3. $u_C(t) = 300\,e^{-t/\tau}$ (en volts).
4. $u_C = 300 \times e^{-2} \approx 41$ V.
5. $5\tau \approx 3{,}8$ ms.
:::

#### Exercice Déterminer une capacité
On charge un condensateur de capacité inconnue à travers une résistance de $4{,}7$ kΩ, avec une source de $6{,}0$ V.

<figure class="fig"><svg viewBox="0 0 420 244" width="420" height="244" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="70.0" y1="34.0" x2="70.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="70.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1</text><line x1="106.0" y1="34.0" x2="106.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="142.0" y1="34.0" x2="142.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="142.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">3</text><line x1="178.0" y1="34.0" x2="178.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="214.0" y1="34.0" x2="214.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">5</text><line x1="250.0" y1="34.0" x2="250.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="286.0" y1="34.0" x2="286.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="286.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">7</text><line x1="322.0" y1="34.0" x2="322.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="358.0" y1="34.0" x2="358.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="358.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">9</text><line x1="394.0" y1="34.0" x2="394.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="34.0" y1="204.0" x2="394.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="208.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="175.7" x2="394.0" y2="175.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="179.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="147.3" x2="394.0" y2="147.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="151.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="119.0" x2="394.0" y2="119.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="123.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="90.7" x2="394.0" y2="90.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="94.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="62.3" x2="394.0" y2="62.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="66.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">5</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="204.0" x2="405.0" y2="204.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,204.0 401.6,201.1 401.6,206.9" fill="#0A0F1F"/><line x1="34.0" y1="204.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">u<tspan dy="4" font-size="74%">C</tspan><tspan dy="-4">​</tspan> (V)</text><text x="404.0" y="237.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">t (ms)</text><path d="M34.0 204.0L37.0 197.1L40.0 190.4L43.0 184.0L46.0 177.9L49.0 172.0L52.0 166.4L55.0 161.0L58.0 155.8L61.0 150.8L64.0 146.1L67.0 141.5L70.0 137.1L73.0 132.9L76.0 128.9L79.0 125.0L82.0 121.3L85.0 117.7L88.0 114.3L91.0 111.0L94.0 107.9L97.0 104.9L100.0 102.0L103.0 99.2L106.0 96.5L109.0 94.0L112.0 91.5L115.0 89.2L118.0 86.9L121.0 84.8L124.0 82.7L127.0 80.7L130.0 78.8L133.0 77.0L136.0 75.2L139.0 73.5L142.0 71.9L145.0 70.4L148.0 68.9L151.0 67.5L154.0 66.1L157.0 64.8L160.0 63.5L163.0 62.3L166.0 61.2L169.0 60.1L172.0 59.0L175.0 58.0L178.0 57.0L181.0 56.1L184.0 55.2L187.0 54.3L190.0 53.5L193.0 52.7L196.0 51.9L199.0 51.2L202.0 50.5L205.0 49.8L208.0 49.2L211.0 48.5L214.0 48.0L217.0 47.4L220.0 46.8L223.0 46.3L226.0 45.8L229.0 45.3L232.0 44.9L235.0 44.4L238.0 44.0L241.0 43.6L244.0 43.2L247.0 42.8L250.0 42.5L253.0 42.1L256.0 41.8L259.0 41.5L262.0 41.2L265.0 40.9L268.0 40.6L271.0 40.3L274.0 40.1L277.0 39.8L280.0 39.6L283.0 39.4L286.0 39.1L289.0 38.9L292.0 38.7L295.0 38.5L298.0 38.3L301.0 38.2L304.0 38.0L307.0 37.8L310.0 37.7L313.0 37.5L316.0 37.4L319.0 37.2L322.0 37.1L325.0 37.0L328.0 36.9L331.0 36.7L334.0 36.6L337.0 36.5L340.0 36.4L343.0 36.3L346.0 36.2L349.0 36.1L352.0 36.1L355.0 36.0L358.0 35.9L361.0 35.8L364.0 35.7L367.0 35.7L370.0 35.6L373.0 35.5L376.0 35.5L379.0 35.4L382.0 35.4L385.0 35.3L388.0 35.2L391.0 35.2L394.0 35.1" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. Quelle tension correspond à $63$ % de la valeur finale ?
2. En déduire le temps caractéristique.
3. Calculer la capacité.
4. Quelle résistance faudrait-il choisir pour que le temps caractéristique soit de $10$ ms ?

::: corrige
1. $0{,}63 \times 6{,}0 \approx 3{,}8$ V.
2. On lit $\tau \approx 2{,}0$ ms.
3. $C = \dfrac{\tau}{R} = \dfrac{2{,}0 \times 10^{-3}}{4{,}7 \times 10^3} \approx 4{,}3 \times 10^{-7}$ F, soit $0{,}43$ µF.
4. $R = \dfrac{10 \times 10^{-3}}{4{,}26 \times 10^{-7}} \approx 2{,}35 \times 10^4$ Ω : une résistance $5$ fois plus grande, environ $24$ kΩ.
:::

#### Exercice Établir l’équation de la décharge
Un condensateur chargé sous la tension $E$ se décharge dans une résistance $R$. On utilise le schéma du cours, commutateur en position 2.
1. Écrire la loi des mailles.
2. Exprimer $u_R$ en fonction de $R$, $C$ et $\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$.
3. En déduire l’équation différentielle vérifiée par $u_C$.
4. Vérifier que $u_C(t) = E\,e^{-t/(RC)}$ est solution et respecte la condition initiale.
5. Exprimer l’intensité $i(t)$. Que signifie son signe ?

::: corrige
1. $u_R + u_C = 0$.
2. $u_R = R i = R C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$.
3. $\dfrac{\mathrm{d}u_C}{\mathrm{d}t} + \dfrac{1}{R C}\,u_C = 0$.
4. $\dfrac{\mathrm{d}u_C}{\mathrm{d}t} = -\dfrac{E}{R C}\,e^{-t/(RC)} = -\dfrac{1}{R C}\,u_C$ : l’équation est vérifiée. $u_C(0) = E$.
5. $i = C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t} = -\dfrac{E}{R}\,e^{-t/(RC)}$ : le courant réel circule dans le sens contraire de la flèche.
:::

### Niveau 3 · Approfondir

#### Exercice L’intensité pendant la charge
Un condensateur, déchargé à $t = 0$, est chargé à travers une résistance $R = 1{,}0$ kΩ par une source de $5{,}0$ V. $C = 47$ µF. On donne $u_C(t) = E(1 - e^{-t/\tau})$.
1. Avec $i = C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$, montrer que $i(t) = \dfrac{E}{R}\,e^{-t/\tau}$.
2. Calculer l’intensité à $t = 0$ et l’intensité finale.
3. Au bout de combien de temps l’intensité vaut-elle $1{,}0$ mA ?
4. Calculer le nombre d’électrons accumulés sur l’armature négative en fin de charge.

::: corrige
1. $\dfrac{\mathrm{d}u_C}{\mathrm{d}t} = \dfrac{E}{\tau}\,e^{-t/\tau}$, donc $i = \dfrac{C E}{R C}\,e^{-t/\tau} = \dfrac{E}{R}\,e^{-t/\tau}$.
2. $i(0) = \dfrac{5{,}0}{1{,}0 \times 10^3} = 5{,}0$ mA ; l’intensité tend vers $0$.
3. $e^{-t/\tau} = \dfrac{1{,}0}{5{,}0}$, donc $t = \tau\ln(5) = 0{,}047 \times \ln(5) \approx 7{,}6 \times 10^{-2}$ s, soit $76$ ms.
4. $q = 47 \times 10^{-6} \times 5{,}0 = 2{,}35 \times 10^{-4}$ C ; $\dfrac{2{,}35 \times 10^{-4}}{1{,}60 \times 10^{-19}} \approx 1{,}5 \times 10^{15}$ électrons.
:::

#### Exercice Un capteur de niveau
Un capteur de niveau est formé de deux plaques verticales plongées dans une cuve. Sa capacité dépend de la hauteur $h$ de liquide : $C = 80 + 12\,h$, avec $C$ en pF et $h$ en cm. Il est placé dans un circuit RC avec $R = 1{,}0$ MΩ.
1. Pourquoi la capacité dépend-elle de la hauteur de liquide ?
2. Calculer la capacité et le temps caractéristique quand la cuve est vide.
3. On mesure $\tau = 0{,}26$ ms. Calculer la capacité, puis la hauteur de liquide.
4. Quel est l’intérêt d’une grande résistance ?

::: corrige
1. L’isolant entre les plaques change : le liquide remplace l’air.
2. $C = 80$ pF ; $\tau = 1{,}0 \times 10^6 \times 80 \times 10^{-12} = 8{,}0 \times 10^{-5}$ s, soit $80$ µs.
3. $C = \dfrac{0{,}26 \times 10^{-3}}{1{,}0 \times 10^6} = 2{,}6 \times 10^{-10}$ F, soit $260$ pF ; $h = \dfrac{260 - 80}{12} = 15$ cm.
4. Les capacités sont très petites : une grande résistance donne un temps caractéristique assez long pour être mesuré.
:::

#### Exercice Exploiter des mesures
On enregistre la décharge d’un condensateur dans une résistance de $100$ kΩ.

| $t$ (s) | 0 | 5,0 | 10,0 | 15,0 | 20,0 |
|---|---|---|---|---|---|
| $u_C$ (V) | 10,0 | 6,07 | 3,68 | 2,23 | 1,35 |

1. Montrer que, pour une décharge, $\ln(u_C) = \ln(E) - \dfrac{t}{\tau}$.
2. Calculer $\ln(u_C)$ pour chaque mesure. Les valeurs sont-elles en accord avec une décharge exponentielle ?
3. En déduire $\tau$.
4. Calculer la capacité.

::: corrige
1. $u_C = E\,e^{-t/\tau}$ ; on prend le logarithme des deux membres.
2. $2{,}303$ ; $1{,}803$ ; $1{,}303$ ; $0{,}802$ ; $0{,}300$. Oui : la valeur diminue de $0{,}50$ toutes les $5{,}0$ s, c’est une fonction affine du temps.
3. Le coefficient directeur vaut $\dfrac{0{,}300 - 2{,}303}{20{,}0} \approx -0{,}100$ s⁻¹, donc $\tau \approx 10{,}0$ s.
4. $C = \dfrac{10{,}0}{100 \times 10^3} = 1{,}00 \times 10^{-4}$ F, soit $100$ µF.
:::

### Niveau 4 · Problèmes

#### Exercice La minuterie d’un couloir
La lampe d’un couloir reste allumée tant que la tension aux bornes d’un condensateur est supérieure à $4{,}0$ V. Quand on appuie sur le bouton, le condensateur se charge presque instantanément sous $12$ V. Il se décharge ensuite dans une résistance $R = 200$ kΩ. $C = 500$ µF.
1. Calculer le temps caractéristique de la décharge.
2. Écrire l’expression de $u_C(t)$ pendant la décharge.
3. Calculer la durée d’éclairage.
4. On veut une durée de $3{,}0$ min avec le même condensateur. Quelle résistance choisir ?
5. Que se passe-t-il si on appuie de nouveau sur le bouton pendant l’éclairage ?

::: corrige
1. $\tau = 200 \times 10^3 \times 500 \times 10^{-6} = 100$ s.
2. $u_C(t) = 12\,e^{-t/100}$, avec $t$ en secondes et $u_C$ en volts.
3. $12\,e^{-t/\tau} = 4{,}0$, donc $t = \tau\ln(3) = 100 \times \ln(3) \approx 1{,}1 \times 10^2$ s.
4. $\tau = \dfrac{180}{\ln(3)} \approx 164$ s ; $R = \dfrac{164}{500 \times 10^{-6}} \approx 3{,}3 \times 10^5$ Ω, soit $330$ kΩ environ.
5. Le condensateur se recharge à $12$ V : la durée d’éclairage repart de zéro.
:::

#### Exercice Mesurer avec un microcontrôleur {Algorithmique}
Un microcontrôleur charge un condensateur sous $E = 5{,}0$ V à travers une résistance de $10$ kΩ et mesure la durée nécessaire pour atteindre $63$ % de $E$. Il convertit la tension en un nombre entier entre $0$ (pour $0$ V) et $1\,023$ (pour $5{,}0$ V).

```
R = 10e3                       # résistance (ohm)
seuil = int(0.63 * 1023)       # 63 % de la valeur maximale
mesures = [(0.0, 0), (0.5, 226), (1.0, 402), (1.5, 540), (2.0, 647), (2.5, 730)]

for t, n in mesures:           # t en ms, n : valeur lue
    if n >= seuil:
        tau = t * 1e-3
        break

C = tau / R
print(seuil, C)
```

1. Quelle est la valeur de la variable `seuil` ? À quelle tension correspond-elle ?
2. Que fait l’instruction `break` ?
3. Quelle valeur de `tau` le programme trouve-t-il ?
4. Calculer la capacité affichée.
5. Comment améliorer la précision de la mesure ?

::: corrige
1. $0{,}63 \times 1\,023 \approx 644{,}5$ : `seuil` vaut $644$, ce qui correspond à $\dfrac{644}{1\,023} \times 5{,}0 \approx 3{,}1$ V.
2. Elle arrête la boucle dès que le seuil est atteint.
3. $647 \geqslant 644$ : le programme trouve $\tau = 2{,}0 \times 10^{-3}$ s, soit $2{,}0$ ms.
4. $C = \dfrac{2{,}0 \times 10^{-3}}{10 \times 10^3} = 2{,}0 \times 10^{-7}$ F, soit $0{,}20$ µF.
5. En rapprochant les mesures dans le temps (ou en augmentant la résistance pour ralentir la charge).
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Un défibrillateur contient un condensateur de $100$ µF. On le charge d’abord avec une source idéale de tension $E = 1{,}5$ kV à travers une résistance de $1{,}5$ kΩ. Il se décharge ensuite dans le thorax du patient, assimilé à une résistance de $50$ Ω.
1. Faire le schéma du circuit de charge. Indiquer $u_C$, $u_R$ et $i$.
2. Établir l’équation différentielle vérifiée par $u_C$ pendant la charge.
3. Vérifier que $u_C(t) = E(1 - e^{-t/\tau})$ est solution, avec $\tau = R C$. Calculer $\tau$.
4. Au bout de combien de temps peut-on considérer que la charge est terminée ?
5. Calculer le temps caractéristique de la décharge. Au bout de combien de temps la tension est-elle divisée par $10$ ?

::: corrige
1. Même schéma que dans le cours, commutateur en position 1.
2. $E = u_R + u_C$ avec $u_R = R C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$, donc $\dfrac{\mathrm{d}u_C}{\mathrm{d}t} + \dfrac{1}{R C}\,u_C = \dfrac{E}{R C}$.
3. $\dfrac{\mathrm{d}u_C}{\mathrm{d}t} = \dfrac{E}{\tau}\,e^{-t/\tau}$ ; la somme $\dfrac{E}{\tau}\,e^{-t/\tau} + \dfrac{E}{\tau}(1 - e^{-t/\tau})$ vaut $\dfrac{E}{\tau}$. $\tau = 1{,}5 \times 10^3 \times 100 \times 10^{-6} = 0{,}15$ s.
4. $5\tau = 0{,}75$ s.
5. $\tau' = 50 \times 100 \times 10^{-6} = 5{,}0 \times 10^{-3}$ s ; $e^{-t/\tau'} = 0{,}10$, donc $t = \tau'\ln(10) \approx 1{,}2 \times 10^{-2}$ s, soit $12$ ms.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
L’accéléromètre d’un téléphone contient un condensateur dont une armature est mobile. Sa capacité est $C = \dfrac{k}{d}$, où $d$ est la distance entre les armatures et $k = 2{,}0 \times 10^{-18}$ F·m. Au repos, $d = 2{,}0$ µm.
1. Qu’est-ce qu’un condensateur ? Quelle est l’unité de la capacité ?
2. Calculer la capacité au repos, en pF.
3. Lors d’une accélération, la distance devient $1{,}6$ µm. Calculer la nouvelle capacité. A-t-elle augmenté ou diminué ?
4. Le condensateur est placé dans un circuit avec $R = 5{,}0$ MΩ. Calculer le temps caractéristique dans les deux cas.
5. Expliquer le principe de ce capteur.

::: corrige
1. Deux armatures conductrices séparées par un isolant ; le farad (F).
2. $C = \dfrac{2{,}0 \times 10^{-18}}{2{,}0 \times 10^{-6}} = 1{,}0 \times 10^{-12}$ F, soit $1{,}0$ pF.
3. $C' = \dfrac{2{,}0 \times 10^{-18}}{1{,}6 \times 10^{-6}} \approx 1{,}3 \times 10^{-12}$ F, soit $1{,}3$ pF : elle a augmenté.
4. $\tau = 5{,}0 \times 10^6 \times 1{,}0 \times 10^{-12} = 5{,}0$ µs ; $\tau' = 5{,}0 \times 10^6 \times 1{,}25 \times 10^{-12} \approx 6{,}3$ µs.
5. L’accélération déplace l’armature mobile : la distance change, donc la capacité aussi. En mesurant la capacité (par exemple avec $\tau$), on en déduit l’accélération.
:::

#### Exercice Défi : charge puis décharge {Approfondissement}
Un condensateur déchargé est relié à $t = 0$ à une source de $10$ V à travers une résistance ; le temps caractéristique est $\tau$. À $t_1 = \tau$, on bascule le commutateur : le condensateur se décharge dans la même résistance.
1. Quelle est la tension à $t_1$ ?
2. Écrire l’expression de $u_C(t)$ pour $t \geqslant t_1$.
3. Quelle est la tension à $t = 2\tau$ ?
4. À quel instant, en fonction de $\tau$, la tension repasse-t-elle par $5{,}0$ V ?

::: corrige
1. $u_C(\tau) = 10 \times (1 - e^{-1}) \approx 6{,}3$ V.
2. $u_C(t) = 6{,}3\,e^{-(t - \tau)/\tau}$ (en volts).
3. $6{,}32 \times e^{-1} \approx 2{,}3$ V.
4. $6{,}32\,e^{-(t-\tau)/\tau} = 5{,}0$, donc $t = \tau + \tau\ln\left(\dfrac{6{,}32}{5{,}0}\right) \approx 1{,}23\,\tau$.
:::
