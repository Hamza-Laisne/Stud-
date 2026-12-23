---
titre: Bilan de la Terre et refroidissement d’un corps
niveau: Terminale spécialité
matiere: physique-chimie
numero: 20
objectifs: Estimer la température moyenne de la Terre | Discuter l’effet de l’albédo et de l’effet de serre | Utiliser la loi de Newton | Établir et exploiter la température en fonction du temps
---

## Le cours

### 1. Le bilan radiatif de la Terre

::: def
- La **puissance surfacique** (ou flux surfacique) $\varphi$ d’un rayonnement est la puissance reçue ou émise par mètre carré, en W·m⁻².
- L’**albédo** $A$ est la proportion du rayonnement solaire reçu qui est **réfléchie** vers l’espace. Pour la Terre, $A \approx 0{,}30$.
:::

::: formule Loi de Stefan-Boltzmann (fournie dans les énoncés)
Un corps noir à la température $T$ (en kelvins) émet un rayonnement de puissance surfacique :

$$\varphi = \sigma \times T^4 \qquad \sigma = 5{,}67 \times 10^{-8} \text{ W/(m}^2\text{.K}^4)$$
:::

::: prop La puissance solaire moyenne
Hors de l’atmosphère, un disque face au Soleil reçoit $\varphi_S = 1\,361$ W·m⁻². La Terre intercepte ce rayonnement sur un disque ($\pi R^2$), mais sa surface est quatre fois plus grande ($4\pi R^2$) : en moyenne, chaque mètre carré reçoit $\dfrac{\varphi_S}{4} \approx 340$ W·m⁻².
:::

::: methode Estimer la température moyenne, sans atmosphère
1. Puissance absorbée par m² : $(1 - A) \times \dfrac{\varphi_S}{4}$.
2. Puissance émise par m² : $\sigma T^4$.
3. À l’équilibre, la température est constante : l’énergie reçue compense l’énergie émise.

$$(1 - A) \times \dfrac{\varphi_S}{4} = \sigma T^4$$

Avec $A = 0{,}30$ : $T = \left(\dfrac{0{,}70 \times 340}{5{,}67 \times 10^{-8}}\right)^{1/4} \approx 255$ K, soit $-18$ °C.
:::

### 2. L’effet de serre

La température moyenne réelle est d’environ $+15$ °C. L’écart vient de l’atmosphère.

<figure class="fig"><svg viewBox="0 0 462 192" width="462" height="192" font-family="Inter"><rect x="20.0" y="160.0" width="380.0" height="26.0" fill="#CDE6C9" stroke="#0A0F1F" stroke-width="1.7"/><text x="60.0" y="178.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">sol</text><rect x="20" y="78" width="380" height="26" fill="#DCEBFF"/><text x="70.0" y="96.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">atmosphère</text><line x1="140.0" y1="24.0" x2="140.0" y2="155.0" stroke="#F28C28" stroke-width="6"/><polygon points="140.0,158.0 145.7,145.2 134.3,145.2" fill="#F28C28"/><text x="100.0" y="14.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">rayonnement solaire</text><line x1="164.0" y1="158.0" x2="199.2" y2="32.9" stroke="#F28C28" stroke-width="3"/><polygon points="200.0,30.0 193.0,38.5 201.6,40.9" fill="#F28C28"/><text x="210.0" y="30.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">réfléchi (albédo)</text><line x1="276.0" y1="158.0" x2="276.0" y2="109.0" stroke="#FF5A4E" stroke-width="5"/><polygon points="276.0,106.0 270.7,117.9 281.3,117.9" fill="#FF5A4E"/><text x="276.0" y="128.0" fill="#0A0F1F" font-size="1" text-anchor="middle" font-weight="400"></text><line x1="330.0" y1="106.0" x2="330.0" y2="155.0" stroke="#FF5A4E" stroke-width="4"/><polygon points="330.0,158.0 334.9,147.0 325.1,147.0" fill="#FF5A4E"/><text x="268.0" y="146.0" fill="#0A0F1F" font-size="11.5" text-anchor="end" font-weight="600">émis par le sol</text><text x="342.0" y="134.0" fill="#0A0F1F" font-size="11.5" text-anchor="start" font-weight="600">renvoyé vers le sol</text><line x1="330.0" y1="76.0" x2="330.0" y2="45.0" stroke="#FF5A4E" stroke-width="3"/><polygon points="330.0,42.0 325.5,52.0 334.5,52.0" fill="#FF5A4E"/><text x="342.0" y="60.0" fill="#0A0F1F" font-size="11.5" text-anchor="start" font-weight="600">émis vers l’espace</text></svg></figure>


::: prop
Le sol émet un rayonnement **infrarouge**. Certains gaz (vapeur d’eau, $\ce{CO2}$, méthane…) en **absorbent** une grande partie et en renvoient vers le sol. Le sol reçoit donc plus d’énergie : il est plus chaud. C’est l’**effet de serre**.
:::

::: prop Deux influences
- Si l’**albédo diminue** (fonte des glaces, par exemple), la Terre absorbe plus de rayonnement : la température **augmente**.
- Si la quantité de **gaz à effet de serre augmente**, la température moyenne du sol **augmente**.
:::

### 3. La loi de Newton

::: formule Loi phénoménologique de Newton (fournie dans les énoncés)
Un système de température $T$ et de surface $S$, en contact avec un fluide de température constante $T_{\text{ext}}$ (un **thermostat**), reçoit le flux thermique :

$$\Phi = h \times S \times (T_{\text{ext}} - T)$$

$h$ : coefficient d’échange convectif, en W·m⁻²·K⁻¹.
:::

::: methode Établir l’équation différentielle
Système incompressible, de masse $m$ et de capacité thermique massique $c$, sans travail reçu. Pendant une petite durée $\Delta t$ :
1. Premier principe : $\Delta U = Q$.
2. $m c\,\Delta T = h S (T_{\text{ext}} - T)\,\Delta t$.
3. On divise par $\Delta t$, que l’on fait tendre vers $0$ :

$$\dfrac{\mathrm{d}T}{\mathrm{d}t} + \dfrac{1}{\tau}\,T = \dfrac{1}{\tau}\,T_{\text{ext}} \qquad \text{avec} \qquad \tau = \dfrac{m c}{h S}$$
:::

::: formule Solution
Avec la température initiale $T_0$ :

$$T(t) = T_{\text{ext}} + (T_0 - T_{\text{ext}})\,e^{-t/\tau}$$

$\tau$ est le **temps caractéristique**, en secondes. À $t = \tau$, l’écart avec l’extérieur a été réduit de $63$ % ; à $t = 5\tau$, il est presque nul.
:::

<figure class="fig"><svg viewBox="0 0 420 234" width="420" height="234" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="70.0" y1="34.0" x2="70.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="70.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="106.0" y1="34.0" x2="106.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="142.0" y1="34.0" x2="142.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="142.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">30</text><line x1="178.0" y1="34.0" x2="178.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="214.0" y1="34.0" x2="214.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">50</text><line x1="250.0" y1="34.0" x2="250.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">60</text><line x1="286.0" y1="34.0" x2="286.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="286.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">70</text><line x1="322.0" y1="34.0" x2="322.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">80</text><line x1="358.0" y1="34.0" x2="358.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="358.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">90</text><line x1="394.0" y1="34.0" x2="394.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">100</text><line x1="34.0" y1="194.0" x2="394.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="198.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="154.0" x2="394.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="158.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">20</text><line x1="34.0" y1="114.0" x2="394.0" y2="114.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="118.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">40</text><line x1="34.0" y1="74.0" x2="394.0" y2="74.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="78.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">60</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">80</text><line x1="34.0" y1="194.0" x2="405.0" y2="194.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,194.0 401.6,191.1 401.6,196.9" fill="#0A0F1F"/><line x1="34.0" y1="194.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">T (°C)</text><text x="404.0" y="227.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">t (min)</text><path d="M34.0 34.0L37.0 38.9L40.0 43.6L43.0 48.1L46.0 52.4L49.0 56.6L52.0 60.5L55.0 64.4L58.0 68.0L61.0 71.5L64.0 74.9L67.0 78.1L70.0 81.2L73.0 84.2L76.0 87.0L79.0 89.8L82.0 92.4L85.0 94.9L88.0 97.3L91.0 99.6L94.0 101.8L97.0 104.0L100.0 106.0L103.0 108.0L106.0 109.9L109.0 111.7L112.0 113.4L115.0 115.0L118.0 116.6L121.0 118.2L124.0 119.6L127.0 121.0L130.0 122.4L133.0 123.7L136.0 124.9L139.0 126.1L142.0 127.2L145.0 128.3L148.0 129.4L151.0 130.4L154.0 131.3L157.0 132.3L160.0 133.1L163.0 134.0L166.0 134.8L169.0 135.6L172.0 136.3L175.0 137.1L178.0 137.8L181.0 138.4L184.0 139.1L187.0 139.7L190.0 140.3L193.0 140.8L196.0 141.4L199.0 141.9L202.0 142.4L205.0 142.8L208.0 143.3L211.0 143.7L214.0 144.1L217.0 144.6L220.0 144.9L223.0 145.3L226.0 145.7L229.0 146.0L232.0 146.3L235.0 146.6L238.0 146.9L241.0 147.2L244.0 147.5L247.0 147.8L250.0 148.0L253.0 148.3L256.0 148.5L259.0 148.7L262.0 148.9L265.0 149.1L268.0 149.3L271.0 149.5L274.0 149.7L277.0 149.9L280.0 150.1L283.0 150.2L286.0 150.4L289.0 150.5L292.0 150.7L295.0 150.8L298.0 150.9L301.0 151.1L304.0 151.2L307.0 151.3L310.0 151.4L313.0 151.5L316.0 151.6L319.0 151.7L322.0 151.8L325.0 151.9L328.0 152.0L331.0 152.1L334.0 152.1L337.0 152.2L340.0 152.3L343.0 152.4L346.0 152.4L349.0 152.5L352.0 152.6L355.0 152.6L358.0 152.7L361.0 152.7L364.0 152.8L367.0 152.8L370.0 152.9L373.0 152.9L376.0 153.0L379.0 153.0L382.0 153.0L385.0 153.1L388.0 153.1L391.0 153.2L394.0 153.2" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 154.0L394.0 154.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="6 4"/><path d="M34.0 34.0L106.0 154.0" fill="none" stroke="#0E8F70" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 3"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="350.8" y="174.0" fill="#2F5BFF" font-size="12.5" text-anchor="end" font-weight="700">température extérieure</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="113.2" y="140.0" fill="#0E8F70" font-size="12.5" text-anchor="start" font-weight="700">τ</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="156.4" y="114.0" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">T(t)</text></svg><figcaption>La tangente à l’origine coupe l’asymptote à t = τ.</figcaption></figure>


::: exemple Vérifier la solution
Si $T(t) = K e^{-t/\tau} + T_{\text{ext}}$, alors $\dfrac{\mathrm{d}T}{\mathrm{d}t} = -\dfrac{K}{\tau}e^{-t/\tau}$ et $\dfrac{\mathrm{d}T}{\mathrm{d}t} + \dfrac{T}{\tau} = \dfrac{T_{\text{ext}}}{\tau}$ : l’équation est vérifiée. La condition $T(0) = T_0$ donne $K = T_0 - T_{\text{ext}}$.
:::

## Exercices

*$\sigma = 5{,}67 \times 10^{-8}$ W·m⁻²·K⁻⁴ ; loi de Stefan-Boltzmann : $\varphi = \sigma T^4$. Loi de Newton : $\Phi = h S (T_{\text{ext}} - T)$. $T(\text{K}) = \theta(^\circ\text{C}) + 273$. $c_{\text{eau}} = 4{,}18 \times 10^3$ J·kg⁻¹·K⁻¹.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. La proportion du rayonnement solaire réfléchie par la Terre s’appelle l’…
2. Dans la loi de Stefan-Boltzmann, la température est en …
3. Les gaz à effet de serre absorbent le rayonnement … émis par le sol.
4. À $t = 5\tau$, la température du système est presque égale à la température …

::: corrige
1. albédo
2. kelvins
3. infrarouge
4. extérieure
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Si l’albédo de la Terre augmente, sa température moyenne augmente.
2. Sans effet de serre, la température moyenne de la Terre serait négative (en °C).
3. Un café refroidit de plus en plus vite.
4. Le temps caractéristique $\tau$ s’exprime en secondes.

::: corrige
1. **Faux.** Elle **diminue** : la Terre absorbe moins de rayonnement.
2. **Vrai** : environ $-18$ °C.
3. **Faux.** De plus en plus **lentement** : l’écart avec l’air diminue.
4. **Vrai.**
:::

#### Exercice Utiliser la loi de Stefan-Boltzmann {Échauffement}
1. Calculer la puissance surfacique émise par un corps noir à $15$ °C.
2. Quelle est la température d’un corps noir qui émet $240$ W·m⁻² ?
3. Par combien la puissance émise est-elle multipliée si la température en kelvins double ?

::: corrige
1. $\varphi = 5{,}67 \times 10^{-8} \times 288^4 \approx 3{,}90 \times 10^2$ W·m⁻².
2. $T = \left(\dfrac{240}{5{,}67 \times 10^{-8}}\right)^{1/4} \approx 255$ K, soit $-18$ °C.
3. Par $2^4 = 16$.
:::

#### Exercice Lire une courbe de refroidissement
On sort une tarte du four et on relève sa température au cours du temps.

<figure class="fig"><svg viewBox="0 0 420 264" width="420" height="264" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="64.0" y1="34.0" x2="64.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="64.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="94.0" y1="34.0" x2="94.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="94.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="124.0" y1="34.0" x2="124.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="124.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">30</text><line x1="154.0" y1="34.0" x2="154.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="154.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="184.0" y1="34.0" x2="184.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="184.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">50</text><line x1="214.0" y1="34.0" x2="214.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">60</text><line x1="244.0" y1="34.0" x2="244.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="244.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">70</text><line x1="274.0" y1="34.0" x2="274.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="274.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">80</text><line x1="304.0" y1="34.0" x2="304.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="304.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">90</text><line x1="334.0" y1="34.0" x2="334.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="334.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">100</text><line x1="364.0" y1="34.0" x2="364.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="364.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">110</text><line x1="394.0" y1="34.0" x2="394.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">120</text><line x1="34.0" y1="224.0" x2="394.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="228.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="202.9" x2="394.0" y2="202.9" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="206.9" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">20</text><line x1="34.0" y1="181.8" x2="394.0" y2="181.8" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="185.8" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">40</text><line x1="34.0" y1="160.7" x2="394.0" y2="160.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="164.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">60</text><line x1="34.0" y1="139.6" x2="394.0" y2="139.6" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="143.6" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">80</text><line x1="34.0" y1="118.4" x2="394.0" y2="118.4" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="122.4" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">100</text><line x1="34.0" y1="97.3" x2="394.0" y2="97.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="101.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">120</text><line x1="34.0" y1="76.2" x2="394.0" y2="76.2" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="80.2" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">140</text><line x1="34.0" y1="55.1" x2="394.0" y2="55.1" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="59.1" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">160</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">180</text><line x1="34.0" y1="224.0" x2="405.0" y2="224.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,224.0 401.6,221.1 401.6,226.9" fill="#0A0F1F"/><line x1="34.0" y1="224.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">T (°C)</text><text x="404.0" y="257.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">t (min)</text><path d="M34.0 34.0L37.0 39.5L40.0 44.9L43.0 50.1L46.0 55.1L49.0 59.9L52.0 64.6L55.0 69.1L58.0 73.5L61.0 77.8L64.0 81.9L67.0 85.8L70.0 89.7L73.0 93.4L76.0 97.0L79.0 100.5L82.0 103.8L85.0 107.1L88.0 110.2L91.0 113.2L94.0 116.2L97.0 119.0L100.0 121.8L103.0 124.4L106.0 127.0L109.0 129.5L112.0 131.9L115.0 134.2L118.0 136.5L121.0 138.7L124.0 140.8L127.0 142.8L130.0 144.8L133.0 146.7L136.0 148.5L139.0 150.3L142.0 152.0L145.0 153.7L148.0 155.3L151.0 156.9L154.0 158.4L157.0 159.8L160.0 161.2L163.0 162.6L166.0 163.9L169.0 165.2L172.0 166.4L175.0 167.6L178.0 168.8L181.0 169.9L184.0 171.0L187.0 172.0L190.0 173.0L193.0 174.0L196.0 175.0L199.0 175.9L202.0 176.8L205.0 177.6L208.0 178.5L211.0 179.3L214.0 180.0L217.0 180.8L220.0 181.5L223.0 182.2L226.0 182.9L229.0 183.5L232.0 184.2L235.0 184.8L238.0 185.4L241.0 186.0L244.0 186.5L247.0 187.0L250.0 187.6L253.0 188.1L256.0 188.6L259.0 189.0L262.0 189.5L265.0 189.9L268.0 190.3L271.0 190.8L274.0 191.2L277.0 191.5L280.0 191.9L283.0 192.3L286.0 192.6L289.0 193.0L292.0 193.3L295.0 193.6L298.0 193.9L301.0 194.2L304.0 194.5L307.0 194.8L310.0 195.0L313.0 195.3L316.0 195.5L319.0 195.8L322.0 196.0L325.0 196.2L328.0 196.4L331.0 196.7L334.0 196.9L337.0 197.1L340.0 197.3L343.0 197.4L346.0 197.6L349.0 197.8L352.0 198.0L355.0 198.1L358.0 198.3L361.0 198.4L364.0 198.6L367.0 198.7L370.0 198.9L373.0 199.0L376.0 199.1L379.0 199.2L382.0 199.4L385.0 199.5L388.0 199.6L391.0 199.7L394.0 199.8" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 34.0L124.0 202.9" fill="none" stroke="#0E8F70" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 3"/></svg></figure>


1. Quelle est la température à la sortie du four ?
2. Vers quelle température tend la courbe ? Que représente-t-elle ?
3. La droite en pointillés est la tangente à l’origine. Déterminer le temps caractéristique.
4. Au bout de combien de temps environ la tarte est-elle à $60$ °C ?

::: corrige
1. $180$ °C.
2. $20$ °C : la température de la pièce.
3. La tangente coupe l’asymptote $T = 20$ °C à $\tau = 30$ min.
4. Environ $42$ min.
:::

### Niveau 2 · Appliquer

#### Exercice La Terre sans atmosphère
La puissance solaire reçue hors de l’atmosphère est $1\,361$ W·m⁻² sur un disque face au Soleil. L’albédo est $0{,}30$.
1. Expliquer pourquoi la puissance moyenne reçue par m² de surface terrestre est quatre fois plus petite. La calculer.
2. Calculer la puissance absorbée par m².
3. Écrire le bilan à l’équilibre et calculer la température moyenne.
4. Comparer à la température réelle, $15$ °C. Expliquer.

::: corrige
1. La Terre intercepte le rayonnement sur un disque d’aire $\pi R^2$, mais il se répartit sur la surface d’une sphère, $4\pi R^2$. $\dfrac{1\,361}{4} \approx 340$ W·m⁻².
2. $0{,}70 \times 340 = 238$ W·m⁻².
3. $\sigma T^4 = 238$, donc $T = \left(\dfrac{238}{5{,}67 \times 10^{-8}}\right)^{1/4} \approx 255$ K, soit $-18$ °C.
4. L’écart, environ $33$ °C, est dû à l’effet de serre de l’atmosphère.
:::

#### Exercice Changer l’albédo
On utilise le modèle sans atmosphère, avec une puissance moyenne reçue de $340$ W·m⁻².
1. Calculer la température moyenne pour un albédo de $0{,}35$, puis de $0{,}25$.
2. Une banquise réfléchit beaucoup plus la lumière que l’océan. Que devient l’albédo quand elle fond ?
3. Expliquer pourquoi la fonte de la banquise amplifie le réchauffement.

::: corrige
1. $A = 0{,}35$ : $T = \left(\dfrac{0{,}65 \times 340}{5{,}67 \times 10^{-8}}\right)^{1/4} \approx 250$ K. $A = 0{,}25$ : $T = \left(\dfrac{0{,}75 \times 340}{5{,}67 \times 10^{-8}}\right)^{1/4} \approx 259$ K.
2. Il diminue.
3. Avec un albédo plus faible, la Terre absorbe plus d’énergie et se réchauffe : la banquise fond encore plus.
:::

#### Exercice Le café qui refroidit
Un café à $80$ °C est posé dans une pièce à $20$ °C. Sa température suit $T(t) = 20 + 60\,e^{-t/20}$, avec $t$ en minutes et $T$ en °C.
1. Vérifier la température initiale et la température finale.
2. Quel est le temps caractéristique ?
3. Calculer la température après $10$ min.
4. Au bout de combien de temps le café est-il à $40$ °C ?

::: corrige
1. $T(0) = 20 + 60 = 80$ °C ; quand $t$ devient très grand, l’exponentielle tend vers $0$ et $T$ vers $20$ °C.
2. $20$ min.
3. $20 + 60\,e^{-0{,}5} \approx 56$ °C.
4. $60\,e^{-t/20} = 20$, donc $t = 20 \times \ln(3) \approx 22$ min.
:::

#### Exercice Calculer un temps caractéristique
Une canette contient $0{,}33$ kg de boisson, assimilée à de l’eau. Sa surface est $2{,}9 \times 10^{-2}$ m². On note $\tau = \dfrac{m c}{h S}$.
1. Dans l’air, $h = 10$ W·m⁻²·K⁻¹. Calculer $\tau$ en heures.
2. Dans l’eau glacée, $h = 5{,}0 \times 10^2$ W·m⁻²·K⁻¹. Calculer $\tau$ en minutes.
3. Quelle méthode choisir pour refroidir vite la boisson ?

::: corrige
1. $\tau = \dfrac{0{,}33 \times 4{,}18 \times 10^3}{10 \times 2{,}9 \times 10^{-2}} \approx 4{,}8 \times 10^3$ s, soit $1{,}3$ h.
2. $\tau = \dfrac{0{,}33 \times 4{,}18 \times 10^3}{5{,}0 \times 10^2 \times 2{,}9 \times 10^{-2}} \approx 95$ s, soit $1{,}6$ min.
3. L’eau glacée : le temps caractéristique est $50$ fois plus petit.
:::

### Niveau 3 · Approfondir

#### Exercice Établir l’équation différentielle
Une bille de métal de masse $m$, de capacité thermique massique $c$ et de surface $S$, à la température $T_0$, est plongée dans un grand bain à la température constante $T_{\text{ext}}$.
1. Définir le système et écrire le premier principe pendant une petite durée $\Delta t$.
2. Avec la loi de Newton, montrer que $\dfrac{\mathrm{d}T}{\mathrm{d}t} = \dfrac{h S}{m c}(T_{\text{ext}} - T)$.
3. Montrer que $T(t) = K e^{-t/\tau} + T_{\text{ext}}$ est solution si $\tau = \dfrac{m c}{h S}$.
4. Déterminer $K$.
5. Vérifier que $\tau$ s’exprime en secondes.

::: corrige
1. Système : la bille, incompressible, qui ne reçoit pas de travail : $\Delta U = Q$.
2. $m c\,\Delta T = h S (T_{\text{ext}} - T)\,\Delta t$ ; on divise par $m c\,\Delta t$ et on fait tendre $\Delta t$ vers $0$.
3. $\dfrac{\mathrm{d}T}{\mathrm{d}t} = -\dfrac{K}{\tau}e^{-t/\tau}$ et $\dfrac{1}{\tau}(T_{\text{ext}} - T) = -\dfrac{K}{\tau}e^{-t/\tau}$ : les deux membres sont égaux.
4. $T(0) = K + T_{\text{ext}} = T_0$, donc $K = T_0 - T_{\text{ext}}$.
5. $m c$ est en J·K⁻¹ et $h S$ en W·K⁻¹ : le quotient est en J·W⁻¹, c’est-à-dire en secondes.
:::

#### Exercice Un modèle simple d’effet de serre
On modélise l’atmosphère par une couche qui laisse passer tout le rayonnement solaire et absorbe tout le rayonnement infrarouge du sol. Elle émet la même puissance surfacique $\varphi_a$ vers l’espace et vers le sol. La Terre absorbe $238$ W·m⁻² de rayonnement solaire.
1. À l’équilibre, la Terre avec son atmosphère émet vers l’espace autant qu’elle absorbe. En déduire $\varphi_a$.
2. Calculer la puissance surfacique totale reçue par le sol.
3. En déduire la température du sol dans ce modèle.
4. La température réelle est $15$ °C. Quelle hypothèse du modèle est trop simple ?

::: corrige
1. $\varphi_a = 238$ W·m⁻².
2. $238 + 238 = 476$ W·m⁻².
3. $T = \left(\dfrac{476}{5{,}67 \times 10^{-8}}\right)^{1/4} \approx 303$ K, soit $30$ °C.
4. L’atmosphère n’absorbe pas tout le rayonnement infrarouge du sol : une partie s’échappe directement vers l’espace.
:::

#### Exercice Suivi expérimental
On suit le refroidissement d’un bécher d’eau dans une pièce à $20{,}0$ °C.

| $t$ (min) | 0 | 10 | 20 | 30 | 40 |
|---|---|---|---|---|---|
| $T$ (°C) | 70,0 | 59,4 | 51,0 | 44,4 | 39,2 |

1. Calculer $\ln(T - 20{,}0)$ pour chaque mesure.
2. Montrer que, si le modèle de Newton convient, $\ln(T - T_{\text{ext}})$ est une fonction affine du temps.
3. Est-ce le cas ? Calculer le coefficient directeur avec la première et la dernière mesure.
4. En déduire $\tau$.

::: corrige
1. $3{,}91$ ; $3{,}67$ ; $3{,}43$ ; $3{,}19$ ; $2{,}95$.
2. $T - T_{\text{ext}} = (T_0 - T_{\text{ext}})e^{-t/\tau}$ donne $\ln(T - T_{\text{ext}}) = -\dfrac{t}{\tau} + \ln(T_0 - T_{\text{ext}})$.
3. Oui : la valeur diminue de $0{,}24$ toutes les $10$ min. $\dfrac{2{,}955 - 3{,}912}{40} \approx -0{,}0239$ min⁻¹.
4. $\tau = \dfrac{1}{0{,}0239} \approx 42$ min.
:::

### Niveau 4 · Problèmes

#### Exercice Une planète plus proche du Soleil
Vénus reçoit une puissance de $2\,600$ W·m⁻² sur un disque face au Soleil. Son albédo est $0{,}77$.
1. Calculer la puissance surfacique moyenne absorbée par Vénus.
2. Calculer sa température moyenne sans effet de serre, en °C.
3. La température réelle de sa surface est de $460$ °C. Conclure : que peut-on dire de son atmosphère ?
4. Comparer la température calculée à celle de la Terre sans atmosphère ($-18$ °C). Pourquoi ce résultat peut-il surprendre ?

::: corrige
1. $(1 - 0{,}77) \times \dfrac{2\,600}{4} \approx 1{,}5 \times 10^2$ W·m⁻².
2. $T = \left(\dfrac{149{,}5}{5{,}67 \times 10^{-8}}\right)^{1/4} \approx 227$ K, soit environ $-46$ °C.
3. L’effet de serre y est énorme : son atmosphère est très épaisse et formée surtout de $\ce{CO2}$.
4. Vénus est plus proche du Soleil, mais son albédo est très grand : elle absorbe moins de rayonnement que la Terre.
:::

#### Exercice Une panne de chauffage
Le chauffage d’une maison tombe en panne à $20$ h. L’intérieur est à $19$ °C, l’extérieur reste à $3$ °C. La capacité thermique de la maison est $C = 2{,}0 \times 10^7$ J·K⁻¹ et la résistance thermique de ses parois est $R_{th} = 5{,}0 \times 10^{-3}$ K·W⁻¹. Le flux reçu par la maison est $\Phi = \dfrac{T_{\text{ext}} - T}{R_{th}}$.
1. Établir l’équation différentielle vérifiée par la température intérieure $T(t)$.
2. Montrer que le temps caractéristique est $\tau = R_{th}\,C$. Le calculer en heures.
3. Donner l’expression de $T(t)$.
4. Quelle est la température à $7$ h du matin ?
5. Quel est l’effet d’une meilleure isolation sur $\tau$ ?

::: corrige
1. $C\,\Delta T = \dfrac{T_{\text{ext}} - T}{R_{th}}\,\Delta t$, donc $\dfrac{\mathrm{d}T}{\mathrm{d}t} + \dfrac{T}{R_{th} C} = \dfrac{T_{\text{ext}}}{R_{th} C}$.
2. Par identification, $\tau = R_{th}\,C = 5{,}0 \times 10^{-3} \times 2{,}0 \times 10^7 = 1{,}0 \times 10^5$ s, soit environ $28$ h.
3. $T(t) = 3 + 16\,e^{-t/\tau}$ (en °C).
4. $t = 11$ h $= 39\,600$ s : $T = 3 + 16\,e^{-0{,}396} \approx 14$ °C.
5. $R_{th}$ augmente, donc $\tau$ aussi : la maison refroidit plus lentement.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Un biberon de $0{,}21$ kg de lait est sorti du réfrigérateur à $4{,}0$ °C et plongé dans un bain-marie maintenu à $60$ °C. On donne : $c = 3{,}9 \times 10^3$ J·kg⁻¹·K⁻¹ ; $S = 1{,}8 \times 10^{-2}$ m² ; $h = 1{,}0 \times 10^2$ W·m⁻²·K⁻¹.
1. Dans quel sens se fait le transfert thermique ?
2. Avec le premier principe et la loi de Newton, établir l’équation différentielle vérifiée par la température $T(t)$ du lait.
3. Calculer le temps caractéristique $\tau = \dfrac{m c}{h S}$.
4. Vérifier que $T(t) = 60 - 56\,e^{-t/\tau}$ (en °C) convient : équation et condition initiale.
5. Au bout de combien de temps le lait est-il à $37$ °C ?

::: corrige
1. Du bain-marie, plus chaud, vers le lait.
2. $m c\,\Delta T = h S (T_{\text{ext}} - T)\,\Delta t$, donc $\dfrac{\mathrm{d}T}{\mathrm{d}t} + \dfrac{h S}{m c}\,T = \dfrac{h S}{m c}\,T_{\text{ext}}$.
3. $\tau = \dfrac{0{,}21 \times 3{,}9 \times 10^3}{1{,}0 \times 10^2 \times 1{,}8 \times 10^{-2}} = 455$ s.
4. $\dfrac{\mathrm{d}T}{\mathrm{d}t} = \dfrac{56}{\tau}e^{-t/\tau}$ et $\dfrac{T_{\text{ext}} - T}{\tau} = \dfrac{56}{\tau}e^{-t/\tau}$ : c’est égal. $T(0) = 60 - 56 = 4$ °C.
5. $56\,e^{-t/\tau} = 23$, donc $t = 455 \times \ln\left(\dfrac{56}{23}\right) \approx 4{,}0 \times 10^2$ s, soit un peu moins de $7$ min.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Mars reçoit $590$ W·m⁻² sur un disque face au Soleil. Son albédo est $0{,}25$. Son atmosphère est très fine.
1. Définir l’albédo.
2. Montrer que la puissance surfacique moyenne absorbée par le sol de Mars est environ $111$ W·m⁻².
3. En déduire la température moyenne de Mars, en °C.
4. La valeur mesurée est d’environ $-63$ °C. Que peut-on dire de l’effet de serre sur Mars ?
5. Sur Terre, expliquer le rôle des gaz à effet de serre. Que se passe-t-il quand leur quantité augmente ?

::: corrige
1. C’est la proportion du rayonnement solaire reçu qui est réfléchie vers l’espace.
2. $(1 - 0{,}25) \times \dfrac{590}{4} \approx 111$ W·m⁻².
3. $T = \left(\dfrac{110{,}6}{5{,}67 \times 10^{-8}}\right)^{1/4} \approx 210$ K, soit $-63$ °C.
4. Il est très faible : la température mesurée est presque celle du modèle sans atmosphère.
5. Ils absorbent une partie du rayonnement infrarouge émis par le sol et en renvoient vers lui. Quand leur quantité augmente, le sol reçoit plus d’énergie et la température moyenne augmente.
:::

#### Exercice Défi : dater avec la température {Approfondissement}
Une théière est abandonnée dans une pièce à $18$ °C. À $16$ h, le thé est à $48$ °C. À $16$ h $20$ min, il est à $38$ °C. On suppose que la température suit la loi de Newton et que le thé a été servi à $90$ °C.
1. Écrire l’écart $T - 18$ en fonction du temps, l’origine des temps étant $16$ h.
2. Montrer que $\tau = \dfrac{20}{\ln(1{,}5)}$ minutes. Le calculer.
3. Combien de temps avant $16$ h le thé a-t-il été servi ? En déduire l’heure.

::: corrige
1. $T - 18 = 30\,e^{-t/\tau}$.
2. À $t = 20$ min : $20 = 30\,e^{-20/\tau}$, donc $e^{20/\tau} = 1{,}5$ et $\tau = \dfrac{20}{\ln(1{,}5)} \approx 49$ min.
3. $72 = 30\,e^{-t/\tau}$ donne $t = -\tau\ln\left(\dfrac{72}{30}\right) = -49{,}3 \times \ln(2{,}4) \approx -43$ min : vers $15$ h $17$ min.
:::
