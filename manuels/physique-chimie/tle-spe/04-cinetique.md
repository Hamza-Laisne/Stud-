---
titre: Suivi temporel et cinétique chimique
niveau: Terminale spécialité
matiere: physique-chimie
numero: 4
objectifs: Choisir un capteur de suivi | Identifier des facteurs cinétiques et un catalyseur | Déterminer une vitesse volumique et un temps de demi-réaction | Reconnaître une loi de vitesse d’ordre 1
---

## Le cours

### 1. Transformation lente ou rapide

::: def
- Une transformation est **rapide** si elle semble terminée dès que les réactifs sont mis en contact.
- Elle est **lente** si on peut suivre son évolution avec les instruments dont on dispose.
:::

::: methode Choisir un capteur
| Au cours de la transformation… | Capteur adapté |
|---|---|
| une espèce **colorée** apparaît ou disparaît | spectrophotomètre (absorbance) |
| la quantité d’**ions** change, ou leur nature | conductimètre |
| la quantité d’ions $\ce{H3O+}$ change | pH-mètre |
| un **gaz** se forme ou disparaît | capteur de pression |

Le capteur doit répondre bien plus vite que la transformation.
:::

### 2. Les facteurs cinétiques

::: def
Un **facteur cinétique** est une grandeur qui modifie la durée d’une transformation sans changer sa nature.
:::

::: prop
- **Température** : en général, plus elle est élevée, plus la transformation est rapide.
- **Concentration des réactifs** : en général, plus elle est grande, plus la transformation est rapide.
:::

::: exemple
Conserver des aliments au réfrigérateur ralentit les réactions qui les dégradent. Refroidir brusquement un prélèvement (**trempe**) bloque presque la réaction, le temps de l’analyser.
:::

::: def Catalyseur
Un **catalyseur** est une espèce qui **accélère** une transformation **sans apparaître dans l’équation** de la réaction : il est consommé puis régénéré. Il ne change pas l’état final.
:::

La catalyse est **homogène** (catalyseur dans la même phase que les réactifs), **hétérogène** (phases différentes, par exemple un métal solide) ou **enzymatique** (le catalyseur est une enzyme).

### 3. Vitesse volumique

::: formule
Pour un réactif R et un produit P, dans un volume constant :

$$v_{\text{disp}}(\text{R}) = -\dfrac{\text{d}[\text{R}]}{\text{d}t} \qquad \qquad v_{\text{app}}(\text{P}) = \dfrac{\text{d}[\text{P}]}{\text{d}t}$$

Unité : mol·L⁻¹·s⁻¹ (ou mol·L⁻¹·min⁻¹…). Une vitesse volumique est **positive**.
:::

::: methode Déterminer une vitesse sur un graphique
1. Tracer la **tangente** à la courbe $[\text{X}] = f(t)$ à l’instant choisi.
2. Calculer son **coefficient directeur** avec deux points de la tangente.
3. Pour un produit, la vitesse est ce coefficient. Pour un réactif, c’est son **opposé**.
:::

<figure class="fig"><svg viewBox="0 0 420 234" width="420" height="234" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="70.0" y1="34.0" x2="70.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="70.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">5</text><line x1="106.0" y1="34.0" x2="106.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="142.0" y1="34.0" x2="142.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="142.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">15</text><line x1="178.0" y1="34.0" x2="178.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="214.0" y1="34.0" x2="214.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">25</text><line x1="250.0" y1="34.0" x2="250.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">30</text><line x1="286.0" y1="34.0" x2="286.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="286.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">35</text><line x1="322.0" y1="34.0" x2="322.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="358.0" y1="34.0" x2="358.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="358.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">45</text><line x1="394.0" y1="34.0" x2="394.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">50</text><line x1="34.0" y1="194.0" x2="394.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="198.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="162.0" x2="394.0" y2="162.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="166.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="130.0" x2="394.0" y2="130.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="134.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">8</text><line x1="34.0" y1="98.0" x2="394.0" y2="98.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="102.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">12</text><line x1="34.0" y1="66.0" x2="394.0" y2="66.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="70.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">16</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">20</text><line x1="34.0" y1="194.0" x2="405.0" y2="194.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,194.0 401.6,191.1 401.6,196.9" fill="#0A0F1F"/><line x1="34.0" y1="194.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">[R] (mmol·L⁻¹)</text><text x="404.0" y="227.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">t (min)</text><path d="M34.0 34.0L37.0 38.6L40.0 43.0L43.0 47.3L46.0 51.5L49.0 55.5L52.0 59.5L55.0 63.3L58.0 67.0L61.0 70.6L64.0 74.1L67.0 77.5L70.0 80.9L73.0 84.1L76.0 87.2L79.0 90.2L82.0 93.2L85.0 96.1L88.0 98.9L91.0 101.6L94.0 104.2L97.0 106.7L100.0 109.2L103.0 111.6L106.0 114.0L109.0 116.3L112.0 118.5L115.0 120.6L118.0 122.7L121.0 124.7L124.0 126.7L127.0 128.6L130.0 130.5L133.0 132.3L136.0 134.1L139.0 135.8L142.0 137.4L145.0 139.0L148.0 140.6L151.0 142.1L154.0 143.6L157.0 145.0L160.0 146.4L163.0 147.8L166.0 149.1L169.0 150.4L172.0 151.6L175.0 152.8L178.0 154.0L181.0 155.1L184.0 156.2L187.0 157.3L190.0 158.4L193.0 159.4L196.0 160.4L199.0 161.3L202.0 162.2L205.0 163.1L208.0 164.0L211.0 164.9L214.0 165.7L217.0 166.5L220.0 167.3L223.0 168.1L226.0 168.8L229.0 169.5L232.0 170.2L235.0 170.9L238.0 171.5L241.0 172.2L244.0 172.8L247.0 173.4L250.0 174.0L253.0 174.6L256.0 175.1L259.0 175.7L262.0 176.2L265.0 176.7L268.0 177.2L271.0 177.7L274.0 178.1L277.0 178.6L280.0 179.0L283.0 179.4L286.0 179.9L289.0 180.3L292.0 180.6L295.0 181.0L298.0 181.4L301.0 181.8L304.0 182.1L307.0 182.4L310.0 182.8L313.0 183.1L316.0 183.4L319.0 183.7L322.0 184.0L325.0 184.3L328.0 184.6L331.0 184.8L334.0 185.1L337.0 185.3L340.0 185.6L343.0 185.8L346.0 186.1L349.0 186.3L352.0 186.5L355.0 186.7L358.0 186.9L361.0 187.1L364.0 187.3L367.0 187.5L370.0 187.7L373.0 187.9L376.0 188.0L379.0 188.2L382.0 188.4L385.0 188.5L388.0 188.7L391.0 188.8L394.0 189.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 34.0L137.9 194.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="6 4"/><path d="M34.0 114.0L106.0 114.0L106.0 194.0" fill="none" stroke="#0E8F70" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="3 3"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="84.4" y="54.8" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">tangente à t = 0</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="130.5" y="109.2" fill="#0E8F70" font-size="12.5" text-anchor="middle" font-weight="700">t½</text></svg><figcaption>La vitesse diminue au cours du temps : la tangente est de moins en moins inclinée.</figcaption></figure>


::: prop
La vitesse volumique de disparition d’un réactif **diminue** en général au cours du temps, car la concentration des réactifs diminue.
:::

### 4. Temps de demi-réaction

::: def
Le **temps de demi-réaction** $t_{1/2}$ est la durée au bout de laquelle l’avancement atteint la **moitié** de sa valeur finale : $x(t_{1/2}) = \dfrac{x_f}{2}$.
:::

Si le réactif R est limitant et la transformation totale, alors $[\text{R}](t_{1/2}) = \dfrac{[\text{R}]_0}{2}$. Pour un produit P, $[\text{P}](t_{1/2}) = \dfrac{[\text{P}]_f}{2}$.

### 5. Loi de vitesse d’ordre 1

::: formule
La réaction suit une **loi de vitesse d’ordre 1** par rapport au réactif R si la vitesse est **proportionnelle** à sa concentration :

$$v_{\text{disp}}(\text{R}) = k \times [\text{R}] \qquad \text{soit} \qquad -\dfrac{\text{d}[\text{R}]}{\text{d}t} = k \times [\text{R}]$$

$k$ est la **constante de vitesse**, en s⁻¹ (ou min⁻¹…). La solution de cette équation différentielle est :

$$[\text{R}](t) = [\text{R}]_0 \times e^{-k t} \qquad \text{et} \qquad t_{1/2} = \dfrac{\ln 2}{k}$$
:::

::: exemple D’où vient $t_{1/2} = \dfrac{\ln 2}{k}$ ?
$[\text{R}]_0 \times e^{-k t_{1/2}} = \dfrac{[\text{R}]_0}{2}$, donc $e^{-k t_{1/2}} = \dfrac{1}{2}$ et $k t_{1/2} = \ln 2$.
:::

::: methode Tester une loi d’ordre 1
Un seul de ces tests suffit.
- La courbe $v = f([\text{R}])$ est une droite passant par l’**origine**.
- La courbe $\ln([\text{R}]) = f(t)$ est une **droite** décroissante, de coefficient directeur $-k$.
- Le temps de demi-réaction **ne dépend pas** de la concentration initiale.
:::

::: exemple Avec Python : vitesses approchées et test
```
import matplotlib.pyplot as plt
t = [0, 5, 10, 15, 20]               # min
c = [20.0, 14.1, 10.0, 7.1, 5.0]     # mmol/L
for i in range(4):
    v = -(c[i+1] - c[i]) / (t[i+1] - t[i])
    m = (c[i] + c[i+1]) / 2
    print(round(m, 2), round(v, 2), round(v / m, 3))
    plt.plot(m, v, "bo")
plt.show()
```

Le rapport $\dfrac{v}{[\text{R}]}$ affiché reste voisin de $0{,}069$ min⁻¹ : il est constant, l’ordre 1 est vérifié. Sur le graphique, qui donne la vitesse en fonction de la concentration, les points sont alignés avec l’origine. Pour tracer l’évolution de la concentration au cours du temps, on écrit `plt.plot(t, c)`.
:::

## Exercices

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. La température et la concentration des réactifs sont des … cinétiques.
2. Une espèce qui accélère une réaction sans figurer dans son équation est un …
3. La vitesse volumique d’apparition d’un produit est la … de sa concentration par rapport au temps.
4. Pour une loi d’ordre 1, la vitesse est … à la concentration du réactif.

::: corrige
1. facteurs
2. catalyseur
3. dérivée
4. proportionnelle
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Un catalyseur augmente la quantité de produit formée à l’état final.
2. Le temps de demi-réaction est la moitié de la durée totale de la réaction.
3. La vitesse de disparition d’un réactif diminue en général au cours du temps.
4. Pour une loi d’ordre 1, $t_{1/2}$ double si on double la concentration initiale.

::: corrige
1. **Faux.** Il accélère la réaction sans changer l’état final.
2. **Faux.** C’est la durée pour que l’avancement atteigne la moitié de sa valeur finale.
3. **Vrai.**
4. **Faux.** Il ne dépend pas de la concentration initiale.
:::

#### Exercice Choisir un capteur {Échauffement}
Pour chaque transformation, proposer un capteur de suivi. Justifier.
1. $\ce{H2O2 + 2 I- + 2 H3O+ -> I2 + 4 H2O}$ (le diiode est jaune-brun)
2. $\ce{Mg + 2 H3O+ -> Mg^2+ + H2 + 2 H2O}$
3. $\ce{CH3COOC2H5 + HO- -> CH3COO- + C2H5OH}$

::: corrige
1. Un spectrophotomètre : $\ce{I2}$ est la seule espèce colorée.
2. Un capteur de pression, car un gaz se forme. (Un pH-mètre convient aussi : $\ce{H3O+}$ est consommé.)
3. Un conductimètre : l’ion $\ce{HO-}$ est remplacé par un ion $\ce{CH3COO-}$ bien moins conducteur. (Un pH-mètre convient aussi.)
:::

#### Exercice Identifier les facteurs
On fait réagir les mêmes espèces dans trois expériences et on mesure la durée nécessaire pour atteindre la même couleur.

| Expérience | 1 | 2 | 3 |
|---|---|---|---|
| **Température (°C)** | 20 | 40 | 20 |
| **Concentration du réactif A (mol·L⁻¹)** | 0,10 | 0,10 | 0,20 |
| **Durée (s)** | 120 | 32 | 61 |

1. Quelles expériences montrent l’influence de la température ? Conclure.
2. Quelles expériences montrent l’influence de la concentration ? Conclure.
3. Pourquoi ne peut-on rien conclure en comparant les expériences 2 et 3 ?

::: corrige
1. Les expériences 1 et 2 : seule la température change. Plus elle est élevée, plus la transformation est rapide.
2. Les expériences 1 et 3 : seule la concentration de A change. Plus elle est grande, plus la transformation est rapide.
3. Deux facteurs changent à la fois.
:::

### Niveau 2 · Appliquer

#### Exercice Lire une courbe
La concentration d’un produit P évolue ainsi.

<figure class="fig"><svg viewBox="0 0 420 244" width="420" height="244" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="64.0" y1="34.0" x2="64.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="64.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">5</text><line x1="94.0" y1="34.0" x2="94.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="94.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="124.0" y1="34.0" x2="124.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="124.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">15</text><line x1="154.0" y1="34.0" x2="154.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="154.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="184.0" y1="34.0" x2="184.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="184.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">25</text><line x1="214.0" y1="34.0" x2="214.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">30</text><line x1="244.0" y1="34.0" x2="244.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="244.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">35</text><line x1="274.0" y1="34.0" x2="274.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="274.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="304.0" y1="34.0" x2="304.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="304.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">45</text><line x1="334.0" y1="34.0" x2="334.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="334.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">50</text><line x1="364.0" y1="34.0" x2="364.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="364.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">55</text><line x1="394.0" y1="34.0" x2="394.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">60</text><line x1="34.0" y1="204.0" x2="394.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="208.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="170.0" x2="394.0" y2="170.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="174.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="136.0" x2="394.0" y2="136.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="140.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="102.0" x2="394.0" y2="102.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="106.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="68.0" x2="394.0" y2="68.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="72.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">8</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">10</text><line x1="34.0" y1="204.0" x2="405.0" y2="204.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,204.0 401.6,201.1 401.6,206.9" fill="#0A0F1F"/><line x1="34.0" y1="204.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">[P] (mmol·L⁻¹)</text><text x="404.0" y="237.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">t (s)</text><path d="M34.0 204.0L37.0 199.4L40.0 194.9L43.0 190.6L46.0 186.4L49.0 182.4L52.0 178.5L55.0 174.7L58.0 171.1L61.0 167.6L64.0 164.2L67.0 160.9L70.0 157.7L73.0 154.7L76.0 151.7L79.0 148.9L82.0 146.1L85.0 143.5L88.0 140.9L91.0 138.4L94.0 136.0L97.0 133.7L100.0 131.4L103.0 129.3L106.0 127.2L109.0 125.2L112.0 123.2L115.0 121.4L118.0 119.5L121.0 117.8L124.0 116.1L127.0 114.4L130.0 112.9L133.0 111.3L136.0 109.9L139.0 108.4L142.0 107.1L145.0 105.7L148.0 104.4L151.0 103.2L154.0 102.0L157.0 100.8L160.0 99.7L163.0 98.6L166.0 97.6L169.0 96.6L172.0 95.6L175.0 94.7L178.0 93.8L181.0 92.9L184.0 92.0L187.0 91.2L190.0 90.4L193.0 89.7L196.0 88.9L199.0 88.2L202.0 87.5L205.0 86.9L208.0 86.2L211.0 85.6L214.0 85.0L217.0 84.4L220.0 83.9L223.0 83.3L226.0 82.8L229.0 82.3L232.0 81.8L235.0 81.3L238.0 80.9L241.0 80.4L244.0 80.0L247.0 79.6L250.0 79.2L253.0 78.8L256.0 78.5L259.0 78.1L262.0 77.8L265.0 77.4L268.0 77.1L271.0 76.8L274.0 76.5L277.0 76.2L280.0 75.9L283.0 75.7L286.0 75.4L289.0 75.1L292.0 74.9L295.0 74.7L298.0 74.4L301.0 74.2L304.0 74.0L307.0 73.8L310.0 73.6L313.0 73.4L316.0 73.2L319.0 73.1L322.0 72.9L325.0 72.7L328.0 72.6L331.0 72.4L334.0 72.2L337.0 72.1L340.0 72.0L343.0 71.8L346.0 71.7L349.0 71.6L352.0 71.5L355.0 71.3L358.0 71.2L361.0 71.1L364.0 71.0L367.0 70.9L370.0 70.8L373.0 70.7L376.0 70.6L379.0 70.5L382.0 70.4L385.0 70.4L388.0 70.3L391.0 70.2L394.0 70.1" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 204.0L120.6 68.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="6 4"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="124.0" y="56.1" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">tangente à t = 0</text></svg></figure>


1. Vers quelle valeur la concentration en P tend-elle ?
2. Déterminer le temps de demi-réaction.
3. Calculer la vitesse volumique d’apparition de P à $t = 0$. La tangente passe par l’origine et par le point d’abscisse $14{,}4$ s et d’ordonnée $8{,}0$ mmol·L⁻¹.
4. La vitesse à $t = 30$ s est-elle plus grande ou plus petite ? Justifier avec le graphique.

::: corrige
1. La courbe se rapproche de $8{,}0$ mmol·L⁻¹ : c’est la concentration finale.
2. $[\text{P}] = 4{,}0$ mmol·L⁻¹ pour $t_{1/2} = 10$ s.
3. $v = \dfrac{8{,}0}{14{,}4} \approx 0{,}56$ mmol·L⁻¹·s⁻¹.
4. Plus petite : la tangente à la courbe est moins inclinée.
:::

#### Exercice Des vitesses moyennes
On mesure la concentration d’un réactif R.

| $t$ (min) | 0 | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|
| **[R] (mmol·L⁻¹)** | 50,0 | 36,0 | 26,0 | 18,8 | 13,6 |

1. Calculer la vitesse volumique de disparition moyenne sur chacun des quatre intervalles.
2. Comment évolue-t-elle ? Quel facteur cinétique l’explique ?
3. Encadrer le temps de demi-réaction, le réactif R étant totalement consommé à la fin.

::: corrige
1. $\dfrac{50{,}0 - 36{,}0}{2} = 7{,}0$ ; $\dfrac{36{,}0 - 26{,}0}{2} = 5{,}0$ ; $\dfrac{26{,}0 - 18{,}8}{2} = 3{,}6$ ; $\dfrac{18{,}8 - 13{,}6}{2} = 2{,}6$ (en mmol·L⁻¹·min⁻¹).
2. Elle diminue, car la concentration du réactif diminue.
3. $\dfrac{50{,}0}{2} = 25{,}0$ mmol·L⁻¹ est atteint entre $4$ et $6$ min.
:::

#### Exercice Une loi d’ordre 1
La décomposition d’un médicament dans le sang suit une loi de vitesse d’ordre 1, avec $k = 0{,}116$ h⁻¹. La concentration initiale est $6{,}0$ mg·L⁻¹.
1. Calculer le temps de demi-réaction.
2. Avec l’expression de la concentration en fonction du temps, calculer sa valeur au bout de $6{,}0$ h, de $12$ h et de $24$ h.
3. Le médicament n’est plus efficace en dessous de $1{,}0$ mg·L⁻¹. À quelle date cette valeur est-elle atteinte ?

::: corrige
1. $t_{1/2} = \dfrac{\ln 2}{0{,}116} \approx 6{,}0$ h.
2. $6{,}0 \times e^{-0{,}116 \times 6{,}0} \approx 3{,}0$ mg·L⁻¹ ; $6{,}0 \times e^{-0{,}116 \times 12} \approx 1{,}5$ mg·L⁻¹ ; $6{,}0 \times e^{-0{,}116 \times 24} \approx 0{,}37$ mg·L⁻¹.
3. $e^{-kt} = \dfrac{1{,}0}{6{,}0}$, donc $t = \dfrac{\ln 6{,}0}{0{,}116} \approx 15$ h.
:::

#### Exercice Reconnaître un catalyseur
L’eau oxygénée se décompose très lentement : $\ce{2 H2O2 -> 2 H2O + O2}$. On teste trois ajouts : un fil de platine, des ions $\ce{Fe^3+}$, un morceau de foie (qui contient une enzyme, la catalase). Dans les trois cas, un dégagement gazeux apparaît et l’espèce ajoutée est retrouvée intacte à la fin.
1. Quel est le rôle de ces ajouts ? Justifier.
2. Associer à chacun le type de catalyse : homogène, hétérogène ou enzymatique.
3. Quel capteur permet de suivre la réaction ?

::: corrige
1. Ce sont des catalyseurs : ils accélèrent la réaction, ne figurent pas dans l’équation et sont régénérés.
2. Platine : hétérogène (solide). $\ce{Fe^3+}$ : homogène (en solution). Catalase : enzymatique.
3. Un capteur de pression, car du dioxygène gazeux se forme.
:::

### Niveau 3 · Approfondir

#### Exercice Tester l’ordre 1
Pour une réaction, on trace $\ln([\text{R}])$ en fonction du temps, avec $[\text{R}]$ en mmol·L⁻¹.

<figure class="fig"><svg viewBox="0 0 420 224" width="420" height="224" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="70.0" y1="34.0" x2="70.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="70.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="106.0" y1="34.0" x2="106.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="142.0" y1="34.0" x2="142.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="142.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="178.0" y1="34.0" x2="178.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="214.0" y1="34.0" x2="214.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="250.0" y1="34.0" x2="250.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">12</text><line x1="286.0" y1="34.0" x2="286.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="286.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">14</text><line x1="322.0" y1="34.0" x2="322.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">16</text><line x1="358.0" y1="34.0" x2="358.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="358.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">18</text><line x1="394.0" y1="34.0" x2="394.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="34.0" y1="184.0" x2="394.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="188.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="159.0" x2="394.0" y2="159.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="163.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,5</text><line x1="34.0" y1="134.0" x2="394.0" y2="134.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="138.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="109.0" x2="394.0" y2="109.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="113.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1,5</text><line x1="34.0" y1="84.0" x2="394.0" y2="84.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="88.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="59.0" x2="394.0" y2="59.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="63.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2,5</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="184.0" x2="405.0" y2="184.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,184.0 401.6,181.1 401.6,186.9" fill="#0A0F1F"/><line x1="34.0" y1="184.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">ln([R])</text><text x="404.0" y="217.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">t (min)</text><path d="M34.0 59.0L106.0 79.0L178.0 99.0L250.0 119.0L322.0 139.0L394.0 159.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="34.0" cy="59.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="106.0" cy="79.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="178.0" cy="99.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="250.0" cy="119.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="322.0" cy="139.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="394.0" cy="159.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/></svg></figure>


1. La réaction suit-elle une loi d’ordre 1 ? Justifier.
2. Déterminer la constante de vitesse.
3. Calculer le temps de demi-réaction.
4. Calculer la concentration initiale.

::: corrige
1. Oui : les points sont alignés sur une droite décroissante, comme le prévoit $\ln([\text{R}]) = \ln([\text{R}]_0) - k t$.
2. Le coefficient directeur est $\dfrac{0{,}5 - 2{,}5}{20 - 0} = -0{,}10$, donc $k = 0{,}10$ min⁻¹.
3. $t_{1/2} = \dfrac{\ln 2}{0{,}10} \approx 6{,}9$ min.
4. $\ln([\text{R}]_0) = 2{,}5$, donc $[\text{R}]_0 = e^{2{,}5} \approx 12$ mmol·L⁻¹.
:::

#### Exercice Ordre 1 ou non ?
On mesure les temps de demi-réaction de deux réactions pour deux concentrations initiales du réactif.

| $[\text{R}]_0$ (mol·L⁻¹) | 0,10 | 0,20 |
|---|---|---|
| **Réaction A : $t_{1/2}$ (s)** | 35 | 35 |
| **Réaction B : $t_{1/2}$ (s)** | 80 | 40 |

1. Laquelle peut suivre une loi d’ordre 1 ? Justifier.
2. Calculer sa constante de vitesse.
3. Pour cette réaction, avec $[\text{R}]_0 = 0{,}20$ mol·L⁻¹, calculer la vitesse volumique de disparition à $t = 0$.

::: corrige
1. La réaction A : son temps de demi-réaction ne dépend pas de la concentration initiale.
2. $k = \dfrac{\ln 2}{35} \approx 2{,}0 \times 10^{-2}$ s⁻¹.
3. $v = k \times [\text{R}]_0 = 2{,}0 \times 10^{-2} \times 0{,}20 = 4{,}0 \times 10^{-3}$ mol·L⁻¹·s⁻¹.
:::

#### Exercice Établir la solution
Une réaction suit la loi $-\dfrac{\text{d}[\text{R}]}{\text{d}t} = k \times [\text{R}]$.
1. Montrer que la fonction $[\text{R}](t) = C \times e^{-kt}$, où $C$ est une constante, est solution de l’équation.
2. Déterminer $C$ avec la condition initiale $[\text{R}](0) = [\text{R}]_0$.
3. Établir l’expression du temps de demi-réaction.
4. Quelle fraction du réactif reste-t-il au bout de $3\,t_{1/2}$ ?

::: corrige
1. $\dfrac{\text{d}[\text{R}]}{\text{d}t} = -k \times C \times e^{-kt} = -k \times [\text{R}]$ : l’équation est vérifiée.
2. $[\text{R}](0) = C \times e^0 = C$, donc $C = [\text{R}]_0$.
3. $[\text{R}]_0 \times e^{-k t_{1/2}} = \dfrac{[\text{R}]_0}{2}$, donc $-k t_{1/2} = -\ln 2$ et $t_{1/2} = \dfrac{\ln 2}{k}$.
4. $e^{-3 \ln 2} = \dfrac{1}{2^3} = \dfrac{1}{8}$, soit $12{,}5$ %.
:::

### Niveau 4 · Problèmes

#### Exercice Suivi par spectrophotométrie
On étudie la réaction $\ce{S2O8^2- + 2 I- -> 2 SO4^2- + I2}$. Le diiode est la seule espèce colorée. On mesure l’absorbance avec une cuve de $1{,}0$ cm ; $\varepsilon = 1{,}5 \times 10^3$ L·mol⁻¹·cm⁻¹. Les ions $\ce{S2O8^2-}$ sont limitants.

<figure class="fig"><svg viewBox="0 0 420 244" width="420" height="244" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="64.0" y1="34.0" x2="64.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="64.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">5</text><line x1="94.0" y1="34.0" x2="94.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="94.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="124.0" y1="34.0" x2="124.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="124.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">15</text><line x1="154.0" y1="34.0" x2="154.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="154.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="184.0" y1="34.0" x2="184.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="184.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">25</text><line x1="214.0" y1="34.0" x2="214.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">30</text><line x1="244.0" y1="34.0" x2="244.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="244.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">35</text><line x1="274.0" y1="34.0" x2="274.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="274.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="304.0" y1="34.0" x2="304.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="304.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">45</text><line x1="334.0" y1="34.0" x2="334.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="334.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">50</text><line x1="364.0" y1="34.0" x2="364.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="364.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">55</text><line x1="394.0" y1="34.0" x2="394.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">60</text><line x1="34.0" y1="204.0" x2="394.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="208.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="182.8" x2="394.0" y2="182.8" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="186.8" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,2</text><line x1="34.0" y1="161.5" x2="394.0" y2="161.5" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="165.5" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,4</text><line x1="34.0" y1="140.2" x2="394.0" y2="140.2" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="144.2" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,6</text><line x1="34.0" y1="119.0" x2="394.0" y2="119.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="123.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,8</text><line x1="34.0" y1="97.8" x2="394.0" y2="97.8" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="101.8" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="76.5" x2="394.0" y2="76.5" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="80.5" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1,2</text><line x1="34.0" y1="55.3" x2="394.0" y2="55.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="59.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1,4</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1,6</text><line x1="34.0" y1="204.0" x2="405.0" y2="204.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,204.0 401.6,201.1 401.6,206.9" fill="#0A0F1F"/><line x1="34.0" y1="204.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">A</text><text x="404.0" y="237.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">t (min)</text><path d="M34.0 204.0L37.0 199.5L40.0 195.1L43.0 190.8L46.0 186.6L49.0 182.6L52.0 178.6L55.0 174.8L58.0 171.1L61.0 167.5L64.0 164.0L67.0 160.6L70.0 157.3L73.0 154.1L76.0 151.0L79.0 148.0L82.0 145.0L85.0 142.2L88.0 139.4L91.0 136.7L94.0 134.1L97.0 131.5L100.0 129.1L103.0 126.6L106.0 124.3L109.0 122.0L112.0 119.8L115.0 117.7L118.0 115.6L121.0 113.6L124.0 111.6L127.0 109.7L130.0 107.9L133.0 106.1L136.0 104.3L139.0 102.6L142.0 101.0L145.0 99.4L148.0 97.8L151.0 96.3L154.0 94.8L157.0 93.4L160.0 92.0L163.0 90.7L166.0 89.3L169.0 88.1L172.0 86.8L175.0 85.6L178.0 84.5L181.0 83.3L184.0 82.2L187.0 81.2L190.0 80.1L193.0 79.1L196.0 78.1L199.0 77.2L202.0 76.2L205.0 75.3L208.0 74.5L211.0 73.6L214.0 72.8L217.0 72.0L220.0 71.2L223.0 70.5L226.0 69.7L229.0 69.0L232.0 68.3L235.0 67.6L238.0 67.0L241.0 66.3L244.0 65.7L247.0 65.1L250.0 64.5L253.0 64.0L256.0 63.4L259.0 62.9L262.0 62.4L265.0 61.9L268.0 61.4L271.0 60.9L274.0 60.4L277.0 60.0L280.0 59.5L283.0 59.1L286.0 58.7L289.0 58.3L292.0 57.9L295.0 57.5L298.0 57.2L301.0 56.8L304.0 56.5L307.0 56.1L310.0 55.8L313.0 55.5L316.0 55.2L319.0 54.9L322.0 54.6L325.0 54.3L328.0 54.0L331.0 53.8L334.0 53.5L337.0 53.2L340.0 53.0L343.0 52.8L346.0 52.5L349.0 52.3L352.0 52.1L355.0 51.9L358.0 51.7L361.0 51.5L364.0 51.3L367.0 51.1L370.0 50.9L373.0 50.7L376.0 50.5L379.0 50.4L382.0 50.2L385.0 50.1L388.0 49.9L391.0 49.8L394.0 49.6" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 44.6L394.0 44.6" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="82.0" y="59.5" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">A finale</text></svg></figure>


1. Exprimer $[\ce{I2}]$ en fonction de l’absorbance.
2. Calculer la concentration finale en diiode.
3. En déduire la concentration initiale en ions $\ce{S2O8^2-}$ dans le mélange.
4. Déterminer le temps de demi-réaction.

::: corrige
1. $[\ce{I2}] = \dfrac{A}{\varepsilon \times \ell}$
2. $\dfrac{1{,}5}{1{,}5 \times 10^3 \times 1{,}0} = 1{,}0 \times 10^{-3}$ mol·L⁻¹.
3. Un ion $\ce{S2O8^2-}$ donne une molécule $\ce{I2}$ : $1{,}0 \times 10^{-3}$ mol·L⁻¹.
4. $A$ est proportionnelle à $[\ce{I2}]$. $A = \dfrac{1{,}5}{2} = 0{,}75$ est atteinte pour $t_{1/2} = 12$ min.
:::

#### Exercice Suivi par la pression
Dans un flacon fermé contenant $0{,}50$ L de gaz, à $25$ °C, on introduit du magnésium et un excès d’acide : $\ce{Mg + 2 H3O+ -> Mg^2+ + H2 + 2 H2O}$. La pression augmente de $\Delta P$ au cours du temps. À la fin, $\Delta P_f = 1{,}00 \times 10^4$ Pa. On prend $R = 8{,}31$ J·mol⁻¹·K⁻¹.
1. Exprimer $n(\ce{H2})$ en fonction de $\Delta P$.
2. Calculer la quantité finale de dihydrogène, puis la masse initiale de magnésium. ($M = 24{,}3$ g·mol⁻¹)
3. Au bout de $40$ s, $\Delta P = 5{,}0 \times 10^3$ Pa. Que représente cette durée ?

::: corrige
1. $n(\ce{H2}) = \dfrac{\Delta P \times V}{R \times T}$
2. $n = \dfrac{1{,}00 \times 10^4 \times 0{,}50 \times 10^{-3}}{8{,}31 \times 298} \approx 2{,}0 \times 10^{-3}$ mol. $n(\ce{Mg})$ est égale : $m = 2{,}02 \times 10^{-3} \times 24{,}3 \approx 0{,}049$ g, soit $49$ mg.
3. $\Delta P$ vaut la moitié de sa valeur finale : c’est le temps de demi-réaction.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
L’eau oxygénée se décompose en présence d’un catalyseur : $\ce{2 H2O2 -> 2 H2O + O2}$. On mesure sa concentration.

| $t$ (min) | 0 | 10 | 20 | 30 | 40 |
|---|---|---|---|---|---|
| **$[\ce{H2O2}]$ (mmol·L⁻¹)** | 80,0 | 56,6 | 40,0 | 28,3 | 20,0 |

1. Déterminer le temps de demi-réaction avec le tableau.
2. Combien de temps faut-il pour passer de $40{,}0$ à $20{,}0$ mmol·L⁻¹ ? Qu’en déduire sur l’ordre ?
3. Calculer la constante de vitesse.
4. Exprimer $[\ce{H2O2}](t)$, puis prévoir la concentration à $t = 60$ min.
5. On recommence à une température plus élevée. Comment évolue $t_{1/2}$ ?

::: corrige
1. $[\ce{H2O2}]$ est divisée par $2$ à $t_{1/2} = 20$ min.
2. $20$ min encore : le temps de demi-réaction ne dépend pas de la concentration de départ, ce qui est en accord avec une loi d’ordre 1.
3. $k = \dfrac{\ln 2}{20} \approx 3{,}5 \times 10^{-2}$ min⁻¹.
4. $[\ce{H2O2}](t) = 80{,}0 \times e^{-0{,}0347\,t}$ ; à $60$ min, soit $3\,t_{1/2}$ : $\dfrac{80{,}0}{8} = 10{,}0$ mmol·L⁻¹.
5. Il diminue : la transformation est plus rapide.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
On suit la disparition d’un colorant E, seule espèce colorée du mélange, en présence d’eau de Javel en excès. On calcule la vitesse volumique de disparition à plusieurs dates.

| $[\text{E}]$ (µmol·L⁻¹) | 8,0 | 6,0 | 4,0 | 2,0 |
|---|---|---|---|---|
| **$v$ (µmol·L⁻¹·s⁻¹)** | 0,160 | 0,120 | 0,081 | 0,040 |

1. Quel appareil permet de suivre la réaction ? Pourquoi ?
2. Donner la définition de la vitesse volumique de disparition de E.
3. Calculer $\dfrac{v}{[\text{E}]}$ pour chaque colonne. Conclure sur l’ordre.
4. En déduire la constante de vitesse et le temps de demi-réaction.

::: corrige
1. Un spectrophotomètre, car le colorant est la seule espèce colorée.
2. $v = -\dfrac{\text{d}[\text{E}]}{\text{d}t}$
3. $0{,}020$ ; $0{,}020$ ; $0{,}020$ ; $0{,}020$ s⁻¹ : la vitesse est proportionnelle à $[\text{E}]$, la loi est d’ordre 1.
4. $k = 0{,}020$ s⁻¹ ; $t_{1/2} = \dfrac{\ln 2}{0{,}020} \approx 35$ s.
:::

#### Exercice Défi : la règle des dix degrés {Approfondissement}
Pour beaucoup de réactions, la vitesse est multipliée par $2$ environ quand la température augmente de $10$ °C.
1. Par combien est multipliée la vitesse entre $20$ °C et $60$ °C ?
2. Un lait se conserve $3$ jours à $6$ °C. Avec cette règle, combien de temps se conserverait-il à $26$ °C ?
3. Une réaction d’ordre 1 a un temps de demi-réaction de $16$ min à $20$ °C. Que devient-il à $50$ °C ?

::: corrige
1. $4$ fois $10$ °C : $2^4 = 16$.
2. $20$ °C de plus : les réactions sont $2^2 = 4$ fois plus rapides, donc $\dfrac{3 \times 24}{4} = 18$ h.
3. $30$ °C de plus : $k$ est multipliée par $2^3 = 8$ et $t_{1/2} = \dfrac{\ln 2}{k}$ est divisé par $8$ : $2$ min.
:::
