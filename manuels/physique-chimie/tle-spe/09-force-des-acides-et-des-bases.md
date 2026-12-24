---
titre: Force des acides et des bases
niveau: Terminale spécialité
matiere: physique-chimie
numero: 9
objectifs: Utiliser le produit ionique de l’eau et la constante d’acidité | Distinguer un acide fort et un acide faible | Prévoir la composition d’une solution | Exploiter un diagramme de prédominance ou de distribution
---

## Le cours

### 1. Le produit ionique de l’eau

::: formule
L’eau réagit avec elle-même : $\ce{H2O + H2O <=> H3O+ + HO-}$. La constante d’équilibre est le **produit ionique de l’eau** :

$$K_e = \dfrac{[\ce{H3O+}] \times [\ce{HO-}]}{(c^\circ)^2} = 10^{-14} \text{ à } 25\ ^\circ\text{C}$$

On note $\text{p}K_e = -\log(K_e) = 14$ à $25$ °C.
:::

À $25$ °C, une solution est **neutre** si $\text{pH} = 7$, **acide** si $\text{pH} < 7$, **basique** si $\text{pH} > 7$.

### 2. La constante d’acidité

::: formule
Pour un couple $\ce{AH}/\ce{A-}$, la **constante d’acidité** $K_A$ est la constante d’équilibre de la réaction de l’acide avec l’eau, $\ce{AH + H2O <=> A- + H3O+}$ :

$$K_A = \dfrac{[\ce{A-}] \times [\ce{H3O+}]}{[\ce{AH}] \times c^\circ} \qquad \text{et} \qquad \text{p}K_A = -\log(K_A)$$

En prenant le logarithme, on obtient :

$$\text{pH} = \text{p}K_A + \log\left(\dfrac{[\ce{A-}]}{[\ce{AH}]}\right)$$
:::

::: exemple
À $25$ °C, le couple $\ce{CH3COOH}/\ce{CH3COO-}$ a pour $\text{p}K_A$ $4{,}8$, donc $K_A = 10^{-4{,}8} \approx 1{,}6 \times 10^{-5}$.
:::

### 3. Acides et bases, forts ou faibles

::: def
- Un acide est **fort** dans l’eau si sa réaction avec l’eau est **quasi totale** ($\tau \approx 1$). Sinon il est **faible**.
- Une base est **forte** dans l’eau si sa réaction avec l’eau est **quasi totale**. Sinon elle est **faible**.
:::

::: formule pH d’une solution d’acide fort ou de base forte
À $25$ °C, pour une concentration apportée $c$ comprise entre $10^{-6}$ et $5 \times 10^{-2}$ mol·L⁻¹ environ :
- **acide fort** : $[\ce{H3O+}] = c$ et $\text{pH} = -\log\left(\dfrac{c}{c^\circ}\right)$ ;
- **base forte** : $[\ce{HO-}] = c$ et $\text{pH} = 14 + \log\left(\dfrac{c}{c^\circ}\right)$.
:::

::: methode Reconnaître un acide faible
Calculer $-\log\left(\dfrac{c}{c^\circ}\right)$. Si le pH mesuré est **plus grand**, l’acide est faible. S’il est égal, l’acide est fort.
:::

::: prop Comparer les forces
Dans l’eau, à concentration égale :
- un acide est d’autant plus **fort** que son $K_A$ est **grand**, donc que son $\text{p}K_A$ est **petit** ;
- une base est d’autant plus **forte** que le $\text{p}K_A$ de son couple est **grand**.
:::

| Solution courante | Formules des espèces dissoutes | Nature |
|---|---|---|
| **acide chlorhydrique** | $\ce{H3O+}$, $\ce{Cl-}$ | acide fort |
| **acide nitrique** | $\ce{H3O+}$, $\ce{NO3-}$ | acide fort |
| **acide éthanoïque** | $\ce{CH3COOH}$ | acide faible |
| **soude (hydroxyde de sodium)** | $\ce{Na+}$, $\ce{HO-}$ | base forte |
| **ammoniac** | $\ce{NH3}$ | base faible |

### 4. Composition finale d’une solution d’acide faible

::: methode
Un acide $\ce{AH}$ a pour concentration apportée $c$. On note $h = [\ce{H3O+}]_f = [\ce{A-}]_f$, en mol·L⁻¹.
1. $[\ce{AH}]_f = c - h$, donc $K_A = \dfrac{h^2}{c - h}$.
2. On obtient une équation du second degré : $h^2 + K_A\,h - K_A\,c = 0$.
3. On garde la solution positive : $h = \dfrac{-K_A + \sqrt{K_A^2 + 4 K_A\,c}}{2}$.
4. Le taux d’avancement final est $\tau = \dfrac{h}{c}$.
:::

::: exemple Avec Python : taux d’avancement final
```
from math import sqrt, log10

def tau(c, pKA):
    KA = 10**(-pKA)
    h = (-KA + sqrt(KA**2 + 4*KA*c)) / 2
    return h / c

for c in [0.1, 0.01, 0.001]:
    t = tau(c, 4.8)
    print(c, round(t, 3), round(-log10(t*c), 2))
```

Le programme affiche $c$, $\tau$ et le pH : $\tau$ augmente quand on dilue l’acide.
:::

### 5. Diagrammes de prédominance et de distribution

::: prop
- Si $\text{pH} < \text{p}K_A$ : l’acide $\ce{AH}$ **prédomine**.
- Si $\text{pH} = \text{p}K_A$ : $[\ce{AH}] = [\ce{A-}]$.
- Si $\text{pH} > \text{p}K_A$ : la base $\ce{A-}$ **prédomine**.
:::

<figure class="fig"><svg viewBox="0 0 440 94" width="440" height="94" font-family="Inter"><line x1="20.0" y1="62.0" x2="415.0" y2="62.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="418.0,62.0 411.6,59.1 411.6,64.9" fill="#0A0F1F"/><text x="416.0" y="84.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">pH</text><rect x="20.0" y="22" width="130.3" height="40" fill="#FFE1D6"/><text x="85.1" y="47.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">CH<tspan dy="4" font-size="74%">3</tspan><tspan dy="-4">​</tspan>COOH</text><rect x="150.3" y="22" width="249.7" height="40" fill="#DCE9FF"/><text x="275.1" y="47.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">CH<tspan dy="4" font-size="74%">3</tspan><tspan dy="-4">​</tspan>COO<tspan dy="-5" font-size="74%">−</tspan><tspan dy="5">​</tspan></text><line x1="150.3" y1="14.0" x2="150.3" y2="68.0" stroke="#FF5A4E" stroke-width="2.2"/><text x="150.3" y="84.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">4,8</text><line x1="20.0" y1="58.0" x2="20.0" y2="66.0" stroke="#0A0F1F" stroke-width="1.6"/><text x="20.0" y="84.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="400.0" y1="58.0" x2="400.0" y2="66.0" stroke="#0A0F1F" stroke-width="1.6"/><text x="396.0" y="84.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">14</text></svg><figcaption>Diagramme de prédominance.</figcaption></figure>


<figure class="fig"><svg viewBox="0 0 420 224" width="420" height="224" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="59.7" y1="34.0" x2="59.7" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="59.7" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1</text><line x1="85.4" y1="34.0" x2="85.4" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="85.4" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="111.1" y1="34.0" x2="111.1" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="111.1" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">3</text><line x1="136.9" y1="34.0" x2="136.9" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="136.9" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="162.6" y1="34.0" x2="162.6" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="162.6" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">5</text><line x1="188.3" y1="34.0" x2="188.3" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="188.3" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="214.0" y1="34.0" x2="214.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">7</text><line x1="239.7" y1="34.0" x2="239.7" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="239.7" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="265.4" y1="34.0" x2="265.4" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="265.4" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">9</text><line x1="291.1" y1="34.0" x2="291.1" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="291.1" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="316.9" y1="34.0" x2="316.9" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="316.9" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">11</text><line x1="342.6" y1="34.0" x2="342.6" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="342.6" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">12</text><line x1="368.3" y1="34.0" x2="368.3" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="368.3" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">13</text><line x1="394.0" y1="34.0" x2="394.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">14</text><line x1="34.0" y1="184.0" x2="394.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="188.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="154.0" x2="394.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="158.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">20</text><line x1="34.0" y1="124.0" x2="394.0" y2="124.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="128.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">40</text><line x1="34.0" y1="94.0" x2="394.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="98.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">60</text><line x1="34.0" y1="64.0" x2="394.0" y2="64.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="68.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">80</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">100</text><line x1="34.0" y1="184.0" x2="405.0" y2="184.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,184.0 401.6,181.1 401.6,186.9" fill="#0A0F1F"/><line x1="34.0" y1="184.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">pourcentage</text><text x="404.0" y="217.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">pH</text><path d="M34.0 34.0L37.0 34.0L40.0 34.0L43.0 34.0L46.0 34.0L49.0 34.0L52.0 34.0L55.0 34.0L58.0 34.0L61.0 34.0L64.0 34.0L67.0 34.0L70.0 34.1L73.0 34.1L76.0 34.1L79.0 34.1L82.0 34.2L85.0 34.2L88.0 34.3L91.0 34.4L94.0 34.5L97.0 34.7L100.0 34.9L103.0 35.1L106.0 35.5L109.0 35.9L112.0 36.5L115.0 37.3L118.0 38.3L121.0 39.5L124.0 41.2L127.0 43.2L130.0 45.8L133.0 49.1L136.0 53.2L139.0 58.2L142.0 64.1L145.0 71.1L148.0 79.1L151.0 88.0L154.0 97.6L157.0 107.6L160.0 117.6L163.0 127.3L166.0 136.4L169.0 144.7L172.0 152.0L175.0 158.2L178.0 163.5L181.0 167.8L184.0 171.3L187.0 174.1L190.0 176.3L193.0 178.0L196.0 179.4L199.0 180.5L202.0 181.3L205.0 181.9L208.0 182.4L211.0 182.8L214.0 183.1L217.0 183.3L220.0 183.4L223.0 183.6L226.0 183.7L229.0 183.8L232.0 183.8L235.0 183.9L238.0 183.9L241.0 183.9L244.0 183.9L247.0 184.0L250.0 184.0L253.0 184.0L256.0 184.0L259.0 184.0L262.0 184.0L265.0 184.0L268.0 184.0L271.0 184.0L274.0 184.0L277.0 184.0L280.0 184.0L283.0 184.0L286.0 184.0L289.0 184.0L292.0 184.0L295.0 184.0L298.0 184.0L301.0 184.0L304.0 184.0L307.0 184.0L310.0 184.0L313.0 184.0L316.0 184.0L319.0 184.0L322.0 184.0L325.0 184.0L328.0 184.0L331.0 184.0L334.0 184.0L337.0 184.0L340.0 184.0L343.0 184.0L346.0 184.0L349.0 184.0L352.0 184.0L355.0 184.0L358.0 184.0L361.0 184.0L364.0 184.0L367.0 184.0L370.0 184.0L373.0 184.0L376.0 184.0L379.0 184.0L382.0 184.0L385.0 184.0L388.0 184.0L391.0 184.0L394.0 184.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 184.0L37.0 184.0L40.0 184.0L43.0 184.0L46.0 184.0L49.0 184.0L52.0 184.0L55.0 184.0L58.0 184.0L61.0 184.0L64.0 184.0L67.0 184.0L70.0 183.9L73.0 183.9L76.0 183.9L79.0 183.9L82.0 183.8L85.0 183.8L88.0 183.7L91.0 183.6L94.0 183.5L97.0 183.3L100.0 183.1L103.0 182.9L106.0 182.5L109.0 182.1L112.0 181.5L115.0 180.7L118.0 179.7L121.0 178.5L124.0 176.8L127.0 174.8L130.0 172.2L133.0 168.9L136.0 164.8L139.0 159.8L142.0 153.9L145.0 146.9L148.0 138.9L151.0 130.0L154.0 120.4L157.0 110.4L160.0 100.4L163.0 90.7L166.0 81.6L169.0 73.3L172.0 66.0L175.0 59.8L178.0 54.5L181.0 50.2L184.0 46.7L187.0 43.9L190.0 41.7L193.0 40.0L196.0 38.6L199.0 37.5L202.0 36.7L205.0 36.1L208.0 35.6L211.0 35.2L214.0 34.9L217.0 34.7L220.0 34.6L223.0 34.4L226.0 34.3L229.0 34.2L232.0 34.2L235.0 34.1L238.0 34.1L241.0 34.1L244.0 34.1L247.0 34.0L250.0 34.0L253.0 34.0L256.0 34.0L259.0 34.0L262.0 34.0L265.0 34.0L268.0 34.0L271.0 34.0L274.0 34.0L277.0 34.0L280.0 34.0L283.0 34.0L286.0 34.0L289.0 34.0L292.0 34.0L295.0 34.0L298.0 34.0L301.0 34.0L304.0 34.0L307.0 34.0L310.0 34.0L313.0 34.0L316.0 34.0L319.0 34.0L322.0 34.0L325.0 34.0L328.0 34.0L331.0 34.0L334.0 34.0L337.0 34.0L340.0 34.0L343.0 34.0L346.0 34.0L349.0 34.0L352.0 34.0L355.0 34.0L358.0 34.0L361.0 34.0L364.0 34.0L367.0 34.0L370.0 34.0L373.0 34.0L376.0 34.0L379.0 34.0L382.0 34.0L385.0 34.0L388.0 34.0L391.0 34.0L394.0 34.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="90.6" y="52.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">CH<tspan dy="4" font-size="74%">3</tspan><tspan dy="-4">​</tspan>COOH</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="224.3" y="52.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">CH<tspan dy="4" font-size="74%">3</tspan><tspan dy="-4">​</tspan>COO<tspan dy="-5" font-size="74%">−</tspan><tspan dy="5">​</tspan></text></svg><figcaption>Diagramme de distribution : les courbes se croisent à pH = pKᴀ.</figcaption></figure>


::: exemple Tracer un diagramme de distribution avec Python
```
import matplotlib.pyplot as plt
pKA = 4.8
pH = [0.1*i for i in range(141)]
acide = [100/(1 + 10**(x - pKA)) for x in pH]
base = [100 - a for a in acide]
plt.plot(pH, acide)
plt.plot(pH, base)
plt.xlabel("pH")
plt.show()
```
:::

::: prop Les acides $\alpha$-aminés
Un acide $\alpha$-aminé porte un groupe carboxyle et un groupe amino sur le **même** atome de carbone. Il a deux $\text{p}K_A$. Selon le pH, il existe sous forme de cation, d’**amphion** (ou zwitterion, globalement neutre) ou d’anion.
:::

<figure class="fig"><svg viewBox="0 0 440 94" width="440" height="94" font-family="Inter"><line x1="20.0" y1="62.0" x2="415.0" y2="62.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="418.0,62.0 411.6,59.1 411.6,64.9" fill="#0A0F1F"/><text x="416.0" y="84.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">pH</text><rect x="20.0" y="22" width="62.4" height="40" fill="#FFE1D6"/><text x="51.2" y="47.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">cation</text><rect x="82.4" y="22" width="198.1" height="40" fill="#DCE9FF"/><text x="181.5" y="47.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">amphion : H<tspan dy="4" font-size="74%">3</tspan><tspan dy="-4">​</tspan>N<tspan dy="-5" font-size="74%">+</tspan><tspan dy="5">​</tspan>−CH<tspan dy="4" font-size="74%">2</tspan><tspan dy="-4">​</tspan>−COO<tspan dy="-5" font-size="74%">−</tspan><tspan dy="5">​</tspan></text><rect x="280.6" y="22" width="119.4" height="40" fill="#DDF2E1"/><text x="340.3" y="47.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">anion</text><line x1="82.4" y1="14.0" x2="82.4" y2="68.0" stroke="#FF5A4E" stroke-width="2.2"/><text x="82.4" y="84.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">2,3</text><line x1="280.6" y1="14.0" x2="280.6" y2="68.0" stroke="#FF5A4E" stroke-width="2.2"/><text x="280.6" y="84.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">9,6</text><line x1="20.0" y1="58.0" x2="20.0" y2="66.0" stroke="#0A0F1F" stroke-width="1.6"/><text x="20.0" y="84.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="400.0" y1="58.0" x2="400.0" y2="66.0" stroke="#0A0F1F" stroke-width="1.6"/><text x="396.0" y="84.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">14</text></svg><figcaption>Diagramme de prédominance de la glycine.</figcaption></figure>


### 6. Indicateurs colorés et solutions tampons

::: def Indicateur coloré
C’est un couple $\ce{HIn}/\ce{In-}$ dont les deux formes ont des **couleurs différentes**. Autour de son $\text{p}K_A$, environ entre $\text{p}K_A - 1$ et $\text{p}K_A + 1$, il prend sa **teinte sensible** : c’est la **zone de virage**.
:::

::: methode Choisir un indicateur pour un titrage
La zone de virage doit contenir le **pH à l’équivalence** (ou au moins être dans le saut de pH).
:::

::: def Solution tampon
Le pH d’une **solution tampon** varie **peu** quand on ajoute une petite quantité d’acide ou de base, ou quand on la dilue modérément. On l’obtient en mélangeant un acide faible et sa base conjuguée en quantités voisines : son pH est proche du $\text{p}K_A$.
:::

## Exercices

*À $25$ °C : $K_e = 10^{-14}$. $\text{p}K_A$ : $\ce{HF}/\ce{F-}$ : 3,2 ; $\ce{HCOOH}/\ce{HCOO-}$ : 3,8 ; $\ce{CH3COOH}/\ce{CH3COO-}$ : 4,8 ; $\ce{NH4+}/\ce{NH3}$ : 9,2.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Le produit ionique de l’eau vaut … à $25$ °C.
2. Un acide dont la réaction avec l’eau est quasi totale est un acide …
3. Plus le $\text{p}K_A$ est petit, plus l’acide est …
4. Quand $\text{pH} > \text{p}K_A$, c’est la … qui prédomine.

::: corrige
1. $10^{-14}$
2. fort
3. fort
4. base
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Une solution d’acide faible a toujours un pH plus grand qu’une solution d’acide fort.
2. L’ammoniac est une base faible.
3. À $25$ °C, dans une solution de pH $9$, $[\ce{HO-}] = 10^{-5}$ mol·L⁻¹.
4. Le pH d’une solution tampon ne varie jamais.

::: corrige
1. **Faux.** C’est vrai seulement à concentration **égale**.
2. **Vrai.**
3. **Vrai** : $\dfrac{10^{-14}}{10^{-9}} = 10^{-5}$.
4. **Faux.** Il varie **peu**, pour de petits ajouts.
:::

#### Exercice Écrire et calculer {Échauffement}
1. Écrire l’équation associée à la constante d’acidité du couple $\ce{NH4+}/\ce{NH3}$ et l’expression de $K_A$.
2. Calculer cette constante d’acidité.
3. Un couple a pour constante d’acidité $6{,}3 \times 10^{-5}$. Calculer son $\text{p}K_A$.

::: corrige
1. $\ce{NH4+ + H2O <=> NH3 + H3O+}$ ; $K_A = \dfrac{[\ce{NH3}] \times [\ce{H3O+}]}{[\ce{NH4+}] \times c^\circ}$.
2. $K_A = 10^{-9{,}2} \approx 6{,}3 \times 10^{-10}$.
3. $\text{p}K_A = -\log(6{,}3 \times 10^{-5}) \approx 4{,}2$.
:::

#### Exercice Solutions courantes {Échauffement}
Donner les formules des espèces dissoutes et dire si l’espèce est un acide fort, un acide faible, une base forte ou une base faible.
1. La soude
2. L’acide nitrique
3. La solution d’acide éthanoïque
4. La solution d’ammoniac

::: corrige
1. $\ce{Na+}$ et $\ce{HO-}$ : base forte.
2. $\ce{H3O+}$ et $\ce{NO3-}$ : acide fort.
3. $\ce{CH3COOH}$ : acide faible.
4. $\ce{NH3}$ : base faible.
:::

### Niveau 2 · Appliquer

#### Exercice pH d’acides et de bases forts
Calculer le pH de chaque solution à $25$ °C.
1. Acide chlorhydrique à $2{,}0 \times 10^{-3}$ mol·L⁻¹
2. Soude à $1{,}0 \times 10^{-2}$ mol·L⁻¹
3. Soude à $5{,}0 \times 10^{-4}$ mol·L⁻¹

::: corrige
1. $-\log(2{,}0 \times 10^{-3}) \approx 2{,}7$.
2. $[\ce{H3O+}] = \dfrac{10^{-14}}{1{,}0 \times 10^{-2}} = 1{,}0 \times 10^{-12}$ mol·L⁻¹ : $\text{pH} = 12{,}0$.
3. $14 + \log(5{,}0 \times 10^{-4}) \approx 10{,}7$.
:::

#### Exercice Fort ou faible ?
On mesure le pH de quatre solutions acides, toutes à $1{,}0 \times 10^{-2}$ mol·L⁻¹.

| Acide | A | B | C | D |
|---|---|---|---|---|
| **pH** | 2,0 | 2,9 | 5,6 | 3,4 |

1. Quel est le pH attendu pour un acide fort ?
2. Quel acide est fort ?
3. Classer les quatre acides du plus fort au plus faible.
4. Calculer le taux d’avancement final de l’acide B.

::: corrige
1. $-\log(1{,}0 \times 10^{-2}) = 2{,}0$.
2. L’acide A.
3. À concentration égale, plus le pH est petit, plus l’acide est fort : A, B, D, C.
4. $\tau = \dfrac{10^{-2{,}9}}{1{,}0 \times 10^{-2}} \approx 0{,}13$.
:::

#### Exercice Estimer un $\text{p}K_A$
Une solution d’acide propanoïque $\ce{C2H5COOH}$ de concentration $5{,}0 \times 10^{-2}$ mol·L⁻¹ a un pH de $3{,}1$.
1. Écrire l’équation de la réaction avec l’eau.
2. Calculer les concentrations de $\ce{H3O+}$, $\ce{C2H5COO-}$ et $\ce{C2H5COOH}$ à l’équilibre.
3. Calculer $K_A$, puis $\text{p}K_A$.

::: corrige
1. $\ce{C2H5COOH + H2O <=> C2H5COO- + H3O+}$
2. $[\ce{H3O+}] = [\ce{C2H5COO-}] = 10^{-3{,}1} \approx 7{,}9 \times 10^{-4}$ mol·L⁻¹ ; $[\ce{C2H5COOH}] = 5{,}0 \times 10^{-2} - 7{,}9 \times 10^{-4} \approx 4{,}9 \times 10^{-2}$ mol·L⁻¹.
3. $K_A = \dfrac{(7{,}9 \times 10^{-4})^2}{4{,}9 \times 10^{-2}} \approx 1{,}3 \times 10^{-5}$ ; $\text{p}K_A \approx 4{,}9$.
:::

#### Exercice Utiliser la prédominance
Le couple $\ce{NH4+}/\ce{NH3}$ a pour $\text{p}K_A$ $9{,}2$.
1. Tracer le diagramme de prédominance.
2. Quelle espèce prédomine dans une eau de pH $7{,}5$ ? Dans une lessive de pH $11$ ?
3. Calculer $\dfrac{[\ce{NH3}]}{[\ce{NH4+}]}$ à pH $7{,}5$.

::: corrige
1. Le changement a lieu à $\text{pH} = 9{,}2$ :

<figure class="fig"><svg viewBox="0 0 440 94" width="440" height="94" font-family="Inter"><line x1="20.0" y1="62.0" x2="415.0" y2="62.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="418.0,62.0 411.6,59.1 411.6,64.9" fill="#0A0F1F"/><text x="416.0" y="84.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">pH</text><rect x="20.0" y="22" width="249.7" height="40" fill="#FFE1D6"/><text x="144.9" y="47.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">NH<tspan dy="4" font-size="74%">4</tspan><tspan dy="-4">​</tspan><tspan dy="-5" font-size="74%">+</tspan><tspan dy="5">​</tspan></text><rect x="269.7" y="22" width="130.3" height="40" fill="#DCE9FF"/><text x="334.9" y="47.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">NH<tspan dy="4" font-size="74%">3</tspan><tspan dy="-4">​</tspan></text><line x1="269.7" y1="14.0" x2="269.7" y2="68.0" stroke="#FF5A4E" stroke-width="2.2"/><text x="269.7" y="84.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">9,2</text><line x1="20.0" y1="58.0" x2="20.0" y2="66.0" stroke="#0A0F1F" stroke-width="1.6"/><text x="20.0" y="84.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="400.0" y1="58.0" x2="400.0" y2="66.0" stroke="#0A0F1F" stroke-width="1.6"/><text x="396.0" y="84.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">14</text></svg></figure>


2. À $7{,}5 < 9{,}2$ : $\ce{NH4+}$. À $11 > 9{,}2$ : $\ce{NH3}$.
3. $10^{\text{pH} - \text{p}K_A} = 10^{7{,}5 - 9{,}2} = 10^{-1{,}7} \approx 0{,}020$ : il y a environ $50$ fois plus d’ions $\ce{NH4+}$.
:::

### Niveau 3 · Approfondir

#### Exercice Composition d’une solution d’acide faible
On considère une solution d’acide méthanoïque ($\text{p}K_A = 3{,}8$) de concentration apportée $c = 1{,}0 \times 10^{-2}$ mol·L⁻¹.
1. Calculer $K_A$.
2. Montrer que $h = [\ce{H3O+}]_f$, en mol·L⁻¹, vérifie $h^2 + K_A\,h - K_A\,c = 0$.
3. Résoudre cette équation.
4. En déduire le pH et le taux d’avancement final.

::: corrige
1. $K_A = 10^{-3{,}8} \approx 1{,}6 \times 10^{-4}$.
2. $K_A = \dfrac{h \times h}{c - h}$, donc $h^2 = K_A (c - h)$, soit $h^2 + K_A\,h - K_A\,c = 0$.
3. $\Delta = K_A^2 + 4 K_A\,c \approx 6{,}4 \times 10^{-6}$. La solution positive est $h = \dfrac{-K_A + \sqrt{\Delta}}{2} \approx 1{,}2 \times 10^{-3}$ mol·L⁻¹.
4. $\text{pH} = -\log(1{,}2 \times 10^{-3}) \approx 2{,}9$ ; $\tau = \dfrac{1{,}2 \times 10^{-3}}{1{,}0 \times 10^{-2}} = 0{,}12$.
:::

#### Exercice Choisir un indicateur coloré
On titre de l’acide éthanoïque par de la soude. Le pH à l’équivalence est $8{,}6$.

| Indicateur | hélianthine | bleu de bromothymol | phénolphtaléine |
|---|---|---|---|
| **Zone de virage** | 3,1 à 4,4 | 6,0 à 7,6 | 8,2 à 10,0 |
| **Couleur de l’acide** | rouge | jaune | incolore |
| **Couleur de la base** | jaune | bleu | rose |

1. Pourquoi le pH à l’équivalence est-il supérieur à $7$ ?
2. Quel indicateur choisir ? Justifier.
3. Quel changement de couleur observe-t-on ?
4. Que se passerait-il avec l’hélianthine ?

::: corrige
1. À l’équivalence, la solution contient des ions éthanoate, qui sont une base faible.
2. La phénolphtaléine : sa zone de virage contient $8{,}6$.
3. La solution passe de l’incolore au rose.
4. Elle changerait de couleur trop tôt, bien avant l’équivalence : le volume lu serait trop petit.
:::

#### Exercice La glycine
Les $\text{p}K_A$ de la glycine sont $2{,}3$ et $9{,}6$.
1. Le cation a pour formule $\ce{H3N+-CH2-COOH}$. Donner les formules de l’amphion et de l’anion.
2. Quelle forme prédomine dans l’estomac ($\text{pH} = 1{,}5$) ? Dans le sang ($\text{pH} = 7{,}4$) ?
3. Dans quel domaine de pH l’anion prédomine-t-il ?
4. L’amphion est globalement neutre. Migre-t-il si on le place entre deux plaques chargées ?

::: corrige
1. Amphion $\ce{H3N+-CH2-COO-}$ ; anion $\ce{H2N-CH2-COO-}$.
2. Dans l’estomac : le cation ($1{,}5 < 2{,}3$). Dans le sang : l’amphion ($2{,}3 < 7{,}4 < 9{,}6$).
3. $\text{pH} > 9{,}6$.
4. Non : sa charge totale est nulle.
:::

#### Exercice Exploiter un diagramme de distribution
Voici le diagramme de distribution du couple de l’acide lactique, noté $\ce{AH}/\ce{A-}$.

<figure class="fig"><svg viewBox="0 0 420 224" width="420" height="224" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="59.7" y1="34.0" x2="59.7" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="59.7" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1</text><line x1="85.4" y1="34.0" x2="85.4" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="85.4" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="111.1" y1="34.0" x2="111.1" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="111.1" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">3</text><line x1="136.9" y1="34.0" x2="136.9" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="136.9" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="162.6" y1="34.0" x2="162.6" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="162.6" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">5</text><line x1="188.3" y1="34.0" x2="188.3" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="188.3" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="214.0" y1="34.0" x2="214.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">7</text><line x1="239.7" y1="34.0" x2="239.7" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="239.7" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="265.4" y1="34.0" x2="265.4" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="265.4" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">9</text><line x1="291.1" y1="34.0" x2="291.1" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="291.1" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="316.9" y1="34.0" x2="316.9" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="316.9" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">11</text><line x1="342.6" y1="34.0" x2="342.6" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="342.6" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">12</text><line x1="368.3" y1="34.0" x2="368.3" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="368.3" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">13</text><line x1="394.0" y1="34.0" x2="394.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">14</text><line x1="34.0" y1="184.0" x2="394.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="188.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="154.0" x2="394.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="158.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">20</text><line x1="34.0" y1="124.0" x2="394.0" y2="124.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="128.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">40</text><line x1="34.0" y1="94.0" x2="394.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="98.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">60</text><line x1="34.0" y1="64.0" x2="394.0" y2="64.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="68.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">80</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">100</text><line x1="34.0" y1="184.0" x2="405.0" y2="184.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,184.0 401.6,181.1 401.6,186.9" fill="#0A0F1F"/><line x1="34.0" y1="184.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">pourcentage</text><text x="404.0" y="217.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">pH</text><path d="M34.0 34.0L37.0 34.0L40.0 34.0L43.0 34.1L46.0 34.1L49.0 34.1L52.0 34.1L55.0 34.2L58.0 34.2L61.0 34.3L64.0 34.3L67.0 34.5L70.0 34.6L73.0 34.8L76.0 35.0L79.0 35.3L82.0 35.7L85.0 36.3L88.0 36.9L91.0 37.8L94.0 39.0L97.0 40.4L100.0 42.3L103.0 44.7L106.0 47.6L109.0 51.4L112.0 55.9L115.0 61.4L118.0 68.0L121.0 75.5L124.0 84.1L127.0 93.4L130.0 103.3L133.0 113.3L136.0 123.2L139.0 132.6L142.0 141.3L145.0 149.0L148.0 155.7L151.0 161.4L154.0 166.0L157.0 169.9L160.0 173.0L163.0 175.4L166.0 177.3L169.0 178.9L172.0 180.0L175.0 181.0L178.0 181.7L181.0 182.2L184.0 182.6L187.0 182.9L190.0 183.2L193.0 183.4L196.0 183.5L199.0 183.6L202.0 183.7L205.0 183.8L208.0 183.8L211.0 183.9L214.0 183.9L217.0 183.9L220.0 183.9L223.0 184.0L226.0 184.0L229.0 184.0L232.0 184.0L235.0 184.0L238.0 184.0L241.0 184.0L244.0 184.0L247.0 184.0L250.0 184.0L253.0 184.0L256.0 184.0L259.0 184.0L262.0 184.0L265.0 184.0L268.0 184.0L271.0 184.0L274.0 184.0L277.0 184.0L280.0 184.0L283.0 184.0L286.0 184.0L289.0 184.0L292.0 184.0L295.0 184.0L298.0 184.0L301.0 184.0L304.0 184.0L307.0 184.0L310.0 184.0L313.0 184.0L316.0 184.0L319.0 184.0L322.0 184.0L325.0 184.0L328.0 184.0L331.0 184.0L334.0 184.0L337.0 184.0L340.0 184.0L343.0 184.0L346.0 184.0L349.0 184.0L352.0 184.0L355.0 184.0L358.0 184.0L361.0 184.0L364.0 184.0L367.0 184.0L370.0 184.0L373.0 184.0L376.0 184.0L379.0 184.0L382.0 184.0L385.0 184.0L388.0 184.0L391.0 184.0L394.0 184.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 184.0L37.0 184.0L40.0 184.0L43.0 183.9L46.0 183.9L49.0 183.9L52.0 183.9L55.0 183.8L58.0 183.8L61.0 183.7L64.0 183.7L67.0 183.5L70.0 183.4L73.0 183.2L76.0 183.0L79.0 182.7L82.0 182.3L85.0 181.7L88.0 181.1L91.0 180.2L94.0 179.0L97.0 177.6L100.0 175.7L103.0 173.3L106.0 170.4L109.0 166.6L112.0 162.1L115.0 156.6L118.0 150.0L121.0 142.5L124.0 133.9L127.0 124.6L130.0 114.7L133.0 104.7L136.0 94.8L139.0 85.4L142.0 76.7L145.0 69.0L148.0 62.3L151.0 56.6L154.0 52.0L157.0 48.1L160.0 45.0L163.0 42.6L166.0 40.7L169.0 39.1L172.0 38.0L175.0 37.0L178.0 36.3L181.0 35.8L184.0 35.4L187.0 35.1L190.0 34.8L193.0 34.6L196.0 34.5L199.0 34.4L202.0 34.3L205.0 34.2L208.0 34.2L211.0 34.1L214.0 34.1L217.0 34.1L220.0 34.1L223.0 34.0L226.0 34.0L229.0 34.0L232.0 34.0L235.0 34.0L238.0 34.0L241.0 34.0L244.0 34.0L247.0 34.0L250.0 34.0L253.0 34.0L256.0 34.0L259.0 34.0L262.0 34.0L265.0 34.0L268.0 34.0L271.0 34.0L274.0 34.0L277.0 34.0L280.0 34.0L283.0 34.0L286.0 34.0L289.0 34.0L292.0 34.0L295.0 34.0L298.0 34.0L301.0 34.0L304.0 34.0L307.0 34.0L310.0 34.0L313.0 34.0L316.0 34.0L319.0 34.0L322.0 34.0L325.0 34.0L328.0 34.0L331.0 34.0L334.0 34.0L337.0 34.0L340.0 34.0L343.0 34.0L346.0 34.0L349.0 34.0L352.0 34.0L355.0 34.0L358.0 34.0L361.0 34.0L364.0 34.0L367.0 34.0L370.0 34.0L373.0 34.0L376.0 34.0L379.0 34.0L382.0 34.0L385.0 34.0L388.0 34.0L391.0 34.0L394.0 34.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="75.1" y="52.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">AH</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="198.6" y="52.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">A<tspan dy="-5" font-size="74%">−</tspan><tspan dy="5">​</tspan></text></svg></figure>


1. Lire le $\text{p}K_A$ du couple. Justifier.
2. Dans une solution de pH $5$, quels sont les pourcentages approximatifs des deux espèces ?
3. Vérifier par le calcul.

::: corrige
1. Les courbes se croisent pour $\text{pH} = \text{p}K_A \approx 3{,}8$ : les deux espèces ont alors la même concentration.
2. Environ $94$ % de $\ce{A-}$ et $6$ % de $\ce{AH}$.
3. $\dfrac{[\ce{A-}]}{[\ce{AH}]} = 10^{5 - 3{,}8} \approx 15{,}8$ ; $\dfrac{15{,}8}{1 + 15{,}8} \approx 0{,}94$, soit $94$ %.
:::

### Niveau 4 · Problèmes

#### Exercice Le sang, une solution tampon
Dans le sang, le couple $\ce{CO2,H2O}/\ce{HCO3-}$ a pour $\text{p}K_A$ $6{,}1$ à $37$ °C. Le pH normal est $7{,}4$.
1. Écrire la relation entre le pH, le $\text{p}K_A$ et les concentrations.
2. Calculer $\dfrac{[\ce{HCO3-}]}{[\ce{CO2,H2O}]}$.
3. $[\ce{HCO3-}] = 24$ mmol·L⁻¹. En déduire $[\ce{CO2,H2O}]$.
4. Lors d’un effort, de l’acide lactique apporte des ions $\ce{H3O+}$. Avec quelle espèce réagissent-ils ? Écrire l’équation.
5. Quel est l’intérêt d’un système tampon pour l’organisme ?

::: corrige
1. $\text{pH} = \text{p}K_A + \log\left(\dfrac{[\ce{HCO3-}]}{[\ce{CO2,H2O}]}\right)$
2. $10^{7{,}4 - 6{,}1} = 10^{1{,}3} \approx 20$.
3. $\dfrac{24}{20} = 1{,}2$ mmol·L⁻¹.
4. Avec les ions hydrogénocarbonate : $\ce{HCO3- + H3O+ -> CO2 + 2 H2O}$.
5. Il limite les variations du pH du sang.
:::

#### Exercice Préparer une solution tampon
On veut une solution tampon de pH $5{,}0$ avec le couple $\ce{CH3COOH}/\ce{CH3COO-}$. On mélange $V_1$ d’acide éthanoïque et $V_2$ d’éthanoate de sodium, tous deux à $0{,}10$ mol·L⁻¹. Le volume total est $100$ mL. On admet que les quantités apportées ne sont pratiquement pas modifiées par la réaction avec l’eau.
1. Montrer que $\dfrac{[\ce{CH3COO-}]}{[\ce{CH3COOH}]} = \dfrac{V_2}{V_1}$.
2. Calculer ce rapport.
3. En déduire $V_1$ et $V_2$.

::: corrige
1. Les deux solutions ont la même concentration et les espèces sont dans le même volume final : le rapport des concentrations est celui des volumes.
2. $10^{5{,}0 - 4{,}8} = 10^{0{,}2} \approx 1{,}58$.
3. $V_2 = 1{,}58\,V_1$ et $V_1 + V_2 = 100$, donc $V_1 = \dfrac{100}{2{,}58} \approx 39$ mL et $V_2 \approx 61$ mL.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
L’acide fluorhydrique $\ce{HF}$ est utilisé pour graver le verre. Une solution de concentration $1{,}0 \times 10^{-2}$ mol·L⁻¹ a un pH de $2{,}6$.
1. Montrer que $\ce{HF}$ est un acide faible.
2. Écrire l’équation de la réaction avec l’eau et l’expression de $K_A$.
3. Calculer les concentrations à l’équilibre, puis $K_A$ et $\text{p}K_A$. Comparer à la valeur donnée.
4. Tracer le diagramme de prédominance du couple. Quelle espèce prédomine dans la solution ?
5. L’acide éthanoïque est-il plus fort ou plus faible que $\ce{HF}$ ? Justifier.

::: corrige
1. Un acide fort à la même concentration donnerait $\text{pH} = 2{,}0$. Le pH est plus grand : l’acide est faible.
2. $\ce{HF + H2O <=> F- + H3O+}$ ; $K_A = \dfrac{[\ce{F-}] \times [\ce{H3O+}]}{[\ce{HF}] \times c^\circ}$.
3. $[\ce{H3O+}] = [\ce{F-}] = 10^{-2{,}6} \approx 2{,}5 \times 10^{-3}$ mol·L⁻¹ ; $[\ce{HF}] \approx 7{,}5 \times 10^{-3}$ mol·L⁻¹. $K_A \approx 8{,}4 \times 10^{-4}$ ($8{,}3 \times 10^{-4}$ avec les valeurs arrondies) et $\text{p}K_A \approx 3{,}1$ : proche de $3{,}2$.
4. $\ce{HF}$ prédomine si $\text{pH} < 3{,}2$, $\ce{F-}$ si $\text{pH} > 3{,}2$. À $2{,}6$, c’est $\ce{HF}$.
5. Plus faible : son $\text{p}K_A$ est plus grand ($4{,}8 > 3{,}2$).
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Une solution d’ammoniac a pour concentration apportée $1{,}0 \times 10^{-2}$ mol·L⁻¹. Son pH est $10{,}6$ à $25$ °C.
1. Écrire l’équation de la réaction de l’ammoniac avec l’eau.
2. Calculer $[\ce{H3O+}]$, puis $[\ce{HO-}]$.
3. Calculer le taux d’avancement final. L’ammoniac est-il une base forte ?
4. Calculer $[\ce{NH4+}]$ et $[\ce{NH3}]$ à l’équilibre, puis retrouver le $\text{p}K_A$ du couple.
5. Comparer la force de la base $\ce{NH3}$ et celle de la base $\ce{CH3COO-}$.

::: corrige
1. $\ce{NH3 + H2O <=> NH4+ + HO-}$
2. $[\ce{H3O+}] = 10^{-10{,}6} \approx 2{,}5 \times 10^{-11}$ mol·L⁻¹ ; $[\ce{HO-}] = 10^{-14 + 10{,}6} = 10^{-3{,}4} \approx 4{,}0 \times 10^{-4}$ mol·L⁻¹.
3. $\tau = \dfrac{4{,}0 \times 10^{-4}}{1{,}0 \times 10^{-2}} = 0{,}040$ : non, c’est une base faible.
4. $[\ce{NH4+}] = 4{,}0 \times 10^{-4}$ et $[\ce{NH3}] = 9{,}6 \times 10^{-3}$ mol·L⁻¹. $\text{p}K_A = \text{pH} - \log\left(\dfrac{[\ce{NH3}]}{[\ce{NH4+}]}\right) = 10{,}6 - \log(24) \approx 9{,}2$.
5. $9{,}2 > 4{,}8$ : l’ammoniac est une base plus forte.
:::

#### Exercice Défi : calculer une constante d’équilibre {Approfondissement}
On mélange de l’acide éthanoïque et de l’ammoniac : $\ce{CH3COOH + NH3 <=> CH3COO- + NH4+}$.
1. Écrire la constante d’équilibre $K$ avec les concentrations.
2. Montrer que $K = \dfrac{K_{A1}}{K_{A2}}$, où $K_{A1}$ est la constante du couple $\ce{CH3COOH}/\ce{CH3COO-}$ et $K_{A2}$ celle du couple $\ce{NH4+}/\ce{NH3}$.
3. Calculer $K$. La transformation est-elle très avancée ?

::: corrige
1. $K = \dfrac{[\ce{CH3COO-}] \times [\ce{NH4+}]}{[\ce{CH3COOH}] \times [\ce{NH3}]}$
2. On multiplie en haut et en bas par $[\ce{H3O+}]$ : $K = \dfrac{[\ce{CH3COO-}] \times [\ce{H3O+}]}{[\ce{CH3COOH}]} \times \dfrac{[\ce{NH4+}]}{[\ce{NH3}] \times [\ce{H3O+}]} = \dfrac{K_{A1}}{K_{A2}}$.
3. $K = 10^{9{,}2 - 4{,}8} = 10^{4{,}4} \approx 2{,}5 \times 10^4$ : $K$ est grande, la transformation est quasi totale pour des quantités voisines de réactifs.
:::
