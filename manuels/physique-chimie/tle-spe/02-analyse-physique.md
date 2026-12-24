---
titre: Analyser un système par des méthodes physiques
niveau: Terminale spécialité
matiere: physique-chimie
numero: 2
objectifs: Relier le pH et la concentration en ions oxonium | Exploiter les lois de Beer-Lambert et de Kohlrausch | Utiliser l’équation d’état du gaz parfait | Exploiter un spectre infrarouge ou UV-visible
---

## Le cours

### 1. Le pH d’une solution

::: formule
$$\text{pH} = -\log\left(\dfrac{[\ce{H3O+}]}{c^\circ}\right) \qquad \text{et} \qquad [\ce{H3O+}] = c^\circ \times 10^{-\text{pH}}$$

$[\ce{H3O+}]$ en mol·L⁻¹ ; $c^\circ = 1$ mol·L⁻¹ est la **concentration standard**. Le pH n’a pas d’unité.
:::

::: exemple
- $[\ce{H3O+}] = 2{,}0 \times 10^{-3}$ mol·L⁻¹ : $\text{pH} = -\log(2{,}0 \times 10^{-3}) \approx 2{,}7$.
- $\text{pH} = 5{,}2$ : $[\ce{H3O+}] = 10^{-5{,}2} \approx 6{,}3 \times 10^{-6}$ mol·L⁻¹.
:::

::: prop
- Plus $[\ce{H3O+}]$ est **grande**, plus le pH est **petit**.
- Si $[\ce{H3O+}]$ est divisée par $10$, le pH **augmente de** $1$.
:::

::: attention
Un pH est mesuré avec une à deux décimales. Une petite erreur sur le pH donne une grande erreur sur la concentration : on garde **deux** chiffres significatifs au plus pour $[\ce{H3O+}]$.
:::

### 2. L’absorbance : loi de Beer-Lambert

::: formule
$$A = \varepsilon_\lambda \times \ell \times c$$

$A$ : absorbance (sans unité) ; $\varepsilon_\lambda$ : coefficient d’absorption molaire, en L·mol⁻¹·cm⁻¹ ; $\ell$ : épaisseur de solution traversée, en cm ; $c$ : concentration, en mol·L⁻¹.
:::

La loi est valable pour une solution **homogène** et **assez diluée** (en général $c < 10^{-2}$ mol·L⁻¹), éclairée par une lumière **monochromatique**.

### 3. La conductivité : loi de Kohlrausch

::: def
Une solution **ionique** (électrolyte) conduit le courant. Entre deux plaques d’aire $S$ distantes de $L$, sa **conductance** est $G = \dfrac{I}{U}$, en siemens (S), et :

$$G = \sigma \times \dfrac{S}{L}$$

$\sigma$ est la **conductivité** de la solution, en S·m⁻¹.
:::

::: formule Loi de Kohlrausch
$$\sigma = \lambda_1 \times [\text{X}_1] + \lambda_2 \times [\text{X}_2] + \ldots$$

La somme porte sur **tous les ions** présents. $\lambda_i$ : **conductivité ionique molaire** de l’ion, en S·m²·mol⁻¹. Les concentrations sont en **mol·m⁻³** ($1$ mol·L⁻¹ $= 1\,000$ mol·m⁻³).
:::

Pour une seule espèce ionique dissoute de concentration $c$, on obtient $\sigma = k \times c$ : la conductivité est **proportionnelle** à la concentration. La loi est valable pour une solution **diluée** (en général $c < 10^{-2}$ mol·L⁻¹).

::: exemple Une solution de chlorure de sodium
$c = 5{,}0 \times 10^{-3}$ mol·L⁻¹ $= 5{,}0$ mol·m⁻³ ; $\lambda(\ce{Na+}) = 5{,}0 \times 10^{-3}$ et $\lambda(\ce{Cl-}) = 7{,}6 \times 10^{-3}$ S·m²·mol⁻¹.

$\sigma = 5{,}0 \times 10^{-3} \times 5{,}0 + 7{,}6 \times 10^{-3} \times 5{,}0 = 6{,}3 \times 10^{-2}$ S·m⁻¹.
:::

### 4. Les gaz : équation d’état du gaz parfait

::: formule
$$P \times V = n \times R \times T$$

$P$ en pascals (Pa) ; $V$ en m³ ; $n$ en mol ; $T$ en kelvins (K), avec $T(\text{K}) = \theta(^\circ\text{C}) + 273$ ; $R = 8{,}31$ J·mol⁻¹·K⁻¹.
:::

Elle est valable pour un gaz à **basse pression** (pression atmosphérique et en dessous, en pratique quelques bars au plus).

### 5. Les spectres

::: prop
- **Spectre UV-visible** : absorbance en fonction de la longueur d’onde $\lambda$ (en nm). La valeur $\lambda_{\text{max}}$ du maximum aide à **identifier une espèce**.
- **Spectre infrarouge** : transmittance en fonction du nombre d’onde $\sigma$ (en cm⁻¹). Chaque bande correspond à une **liaison** : elle permet d’identifier un **groupe caractéristique**.
:::

| Liaison | Nombre d’onde (cm⁻¹) | Allure de la bande |
|---|---|---|
| **O—H (alcool)** | $3\,200$ à $3\,400$ | forte et large |
| **O—H (acide carboxylique)** | $2\,500$ à $3\,200$ | forte et très large |
| **N—H (amine, amide)** | $3\,100$ à $3\,500$ | moyenne (une ou deux pointes) |
| **C—H** | $2\,850$ à $3\,000$ | forte |
| **C=O** | $1\,650$ à $1\,750$ | forte et fine |

::: methode Trouver une concentration par étalonnage
1. Préparer des solutions de concentrations connues (échelle).
2. Mesurer l’absorbance (ou la conductivité) de chacune et tracer la droite d’étalonnage.
3. Mesurer celle de la solution inconnue dans les mêmes conditions.
4. Lire la concentration sur la droite, ou la calculer avec le coefficient directeur.
:::

## Exercices

*Conductivités ioniques molaires, en mS·m²·mol⁻¹ (c’est-à-dire $10^{-3}$ S·m²·mol⁻¹) : <span style="white-space:nowrap">$\ce{H3O+}$ : 35,0</span> ; <span style="white-space:nowrap">$\ce{HO-}$ : 19,9</span> ; <span style="white-space:nowrap">$\ce{Na+}$ : 5,0</span> ; <span style="white-space:nowrap">$\ce{K+}$ : 7,4</span> ; <span style="white-space:nowrap">$\ce{Cl-}$ : 7,6</span> ; <span style="white-space:nowrap">$\ce{Ca^2+}$ : 11,9</span>. $R = 8{,}31$ J·mol⁻¹·K⁻¹.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Plus la concentration en ions oxonium est grande, plus le pH est …
2. La loi de Beer-Lambert relie l’absorbance et la …
3. Dans la loi de Kohlrausch, les concentrations sont en …
4. Dans l’équation d’état du gaz parfait, la température est en …

::: corrige
1. petit
2. concentration
3. mol·m⁻³
4. kelvins (K)
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Une solution de pH $3$ contient trois fois plus d’ions oxonium qu’une solution de pH $1$.
2. On peut utiliser la conductivité pour doser le glucose dissous dans l’eau.
3. Un spectre infrarouge permet de repérer un groupe caractéristique.
4. La loi de Beer-Lambert est valable pour n’importe quelle concentration.

::: corrige
1. **Faux.** Elle en contient $100$ fois **moins** : $10^{-3}$ contre $10^{-1}$ mol·L⁻¹.
2. **Faux.** Le glucose est une molécule : sa solution ne contient pas d’ions qui viennent de lui.
3. **Vrai.**
4. **Faux.** Il faut une solution assez **diluée**.
:::

#### Exercice Du pH à la concentration {Échauffement}
1. Calculer le pH pour $[\ce{H3O+}] = 1{,}0 \times 10^{-4}$ mol·L⁻¹, puis pour $[\ce{H3O+}] = 3{,}5 \times 10^{-3}$ mol·L⁻¹.
2. Calculer la concentration en ions oxonium pour $\text{pH} = 7{,}0$, puis pour $\text{pH} = 2{,}4$.

::: corrige
1. $\text{pH} = 4{,}0$ ; $\text{pH} = -\log(3{,}5 \times 10^{-3}) \approx 2{,}5$.
2. $1{,}0 \times 10^{-7}$ mol·L⁻¹ ; $10^{-2{,}4} \approx 4{,}0 \times 10^{-3}$ mol·L⁻¹.
:::

#### Exercice Convertir {Échauffement}
1. Convertir $2{,}0 \times 10^{-3}$ mol·L⁻¹ en mol·m⁻³.
2. Convertir $25$ °C en kelvins.
3. Convertir $1{,}2$ L en m³.
4. Convertir $1\,013$ hPa en pascals.

::: corrige
1. $2{,}0 \times 10^{-3} \times 1\,000 = 2{,}0$ mol·m⁻³.
2. $25 + 273 = 298$ K.
3. $1{,}2 \times 10^{-3}$ m³.
4. $1{,}013 \times 10^5$ Pa.
:::

### Niveau 2 · Appliquer

#### Exercice Des dilutions successives
Une solution d’acide chlorhydrique a une concentration en ions $\ce{H3O+}$ de $1{,}0 \times 10^{-2}$ mol·L⁻¹. On la dilue $10$ fois, puis on dilue encore $10$ fois la solution obtenue.
1. Calculer le pH des trois solutions.
2. De combien varie le pH à chaque dilution ?
3. On mesure $2{,}1$ ; $3{,}1$ et $4{,}0$. Ces mesures sont-elles en accord avec la relation, si le pH-mètre donne le pH à $0{,}1$ près ?

::: corrige
1. $2{,}0$ ; $3{,}0$ ; $4{,}0$.
2. Il augmente de $1$.
3. Oui : les écarts valent au plus $0{,}1$.
:::

#### Exercice Conductivité d’une solution
Une solution de chlorure de calcium $(\ce{Ca^2+}, 2\,\ce{Cl-})$ a une concentration en soluté apporté de $2{,}0 \times 10^{-3}$ mol·L⁻¹.
1. Donner les concentrations des ions en mol·m⁻³.
2. Calculer la conductivité de la solution.
3. Entre les plaques de la cellule, $\dfrac{S}{L} = 1{,}0 \times 10^{-2}$ m. Calculer la conductance.

::: corrige
1. $[\ce{Ca^2+}] = 2{,}0$ mol·m⁻³ et $[\ce{Cl-}] = 4{,}0$ mol·m⁻³.
2. $\sigma = 11{,}9 \times 10^{-3} \times 2{,}0 + 7{,}6 \times 10^{-3} \times 4{,}0 = 5{,}42 \times 10^{-2}$ S·m⁻¹, soit environ $54$ mS·m⁻¹.
3. $G = 5{,}42 \times 10^{-2} \times 1{,}0 \times 10^{-2} = 5{,}4 \times 10^{-4}$ S.
:::

#### Exercice Combien de gaz ?
Un ballon de volume $5{,}0$ L contient de l’hélium à $20$ °C, sous une pression de $1{,}05 \times 10^5$ Pa.
1. Convertir le volume et la température dans les unités de la formule.
2. Calculer la quantité de matière d’hélium.
3. Calculer la masse d’hélium, au dixième de gramme. ($M = 4{,}0$ g·mol⁻¹)

::: corrige
1. $V = 5{,}0 \times 10^{-3}$ m³ ; $T = 293$ K.
2. $n = \dfrac{P \times V}{R \times T} = \dfrac{1{,}05 \times 10^5 \times 5{,}0 \times 10^{-3}}{8{,}31 \times 293} \approx 0{,}22$ mol.
3. $0{,}216 \times 4{,}0 \approx 0{,}9$ g.
:::

#### Exercice Une droite d’étalonnage
On mesure la conductivité de solutions de chlorure de sodium de concentrations connues.

<figure class="fig"><svg viewBox="0 0 420 234" width="420" height="234" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="70.0" y1="34.0" x2="70.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="70.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1</text><line x1="106.0" y1="34.0" x2="106.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="142.0" y1="34.0" x2="142.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="142.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">3</text><line x1="178.0" y1="34.0" x2="178.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="214.0" y1="34.0" x2="214.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">5</text><line x1="250.0" y1="34.0" x2="250.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="286.0" y1="34.0" x2="286.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="286.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">7</text><line x1="322.0" y1="34.0" x2="322.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="358.0" y1="34.0" x2="358.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="358.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">9</text><line x1="394.0" y1="34.0" x2="394.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="34.0" y1="194.0" x2="394.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="198.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="171.1" x2="394.0" y2="171.1" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="175.1" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">20</text><line x1="34.0" y1="148.3" x2="394.0" y2="148.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="152.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">40</text><line x1="34.0" y1="125.4" x2="394.0" y2="125.4" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="129.4" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">60</text><line x1="34.0" y1="102.6" x2="394.0" y2="102.6" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="106.6" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">80</text><line x1="34.0" y1="79.7" x2="394.0" y2="79.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="83.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">100</text><line x1="34.0" y1="56.9" x2="394.0" y2="56.9" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="60.9" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">120</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">140</text><line x1="34.0" y1="194.0" x2="405.0" y2="194.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,194.0 401.6,191.1 401.6,196.9" fill="#0A0F1F"/><line x1="34.0" y1="194.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">σ (mS·m⁻¹)</text><text x="404.0" y="227.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">c (mmol·L⁻¹)</text><path d="M34.0 194.0L106.0 165.4L178.0 136.9L250.0 107.1L322.0 78.6L394.0 50.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="34.0" cy="194.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="106.0" cy="165.4" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="178.0" cy="136.9" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="250.0" cy="107.1" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="322.0" cy="78.6" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="394.0" cy="50.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/></svg></figure>


1. Que peut-on dire de $\sigma$ et de $c$ ?
2. Calculer le coefficient directeur de la droite, en mS·m⁻¹ par mmol·L⁻¹.
3. Un sérum physiologique est dilué $20$ fois. La conductivité de la solution diluée est $97$ mS·m⁻¹. En déduire sa concentration.
4. En déduire la concentration du sérum physiologique.
5. Pourquoi a-t-on dilué le sérum ?

::: corrige
1. Elles sont proportionnelles : la droite passe par l’origine.
2. $\dfrac{126}{10} = 12{,}6$ mS·m⁻¹ par mmol·L⁻¹.
3. $\dfrac{97}{12{,}6} \approx 7{,}7$ mmol·L⁻¹.
4. $20 \times 7{,}7 = 154$ mmol·L⁻¹, soit environ $0{,}15$ mol·L⁻¹.
5. Pour rester dans le domaine où la conductivité est proportionnelle à la concentration (solution assez diluée) et dans l’intervalle de la droite d’étalonnage.
:::

### Niveau 3 · Approfondir

#### Exercice Choisir la méthode
Pour chaque dosage, choisir la méthode la plus adaptée : absorbance, conductivité ou pression d’un gaz. Justifier.
1. Les ions permanganate $\ce{MnO4-}$ (violets) dans un désinfectant
2. Les ions sodium et chlorure (incolores) dans un sérum physiologique
3. Le dihydrogène formé dans un flacon fermé

::: corrige
1. L’absorbance : l’espèce est colorée.
2. La conductivité : les espèces sont incolores mais ioniques.
3. La pression : avec l’équation d’état du gaz parfait, on en déduit la quantité de matière de gaz.
:::

#### Exercice Un spectre infrarouge
Voici le spectre infrarouge d’une espèce qui est soit l’éthanol, soit l’acide éthanoïque, soit l’éthanal.

<figure class="fig"><svg viewBox="0 0 490 224" width="490" height="224" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4000</text><line x1="95.4" y1="34.0" x2="95.4" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="95.4" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">3500</text><line x1="156.9" y1="34.0" x2="156.9" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="156.9" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">3000</text><line x1="218.3" y1="34.0" x2="218.3" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="218.3" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2500</text><line x1="279.7" y1="34.0" x2="279.7" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="279.7" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2000</text><line x1="341.1" y1="34.0" x2="341.1" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="341.1" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1500</text><line x1="402.6" y1="34.0" x2="402.6" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="402.6" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1000</text><line x1="464.0" y1="34.0" x2="464.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="464.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">500</text><line x1="34.0" y1="184.0" x2="464.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="188.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="154.0" x2="464.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="158.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">20</text><line x1="34.0" y1="124.0" x2="464.0" y2="124.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="128.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">40</text><line x1="34.0" y1="94.0" x2="464.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="98.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">60</text><line x1="34.0" y1="64.0" x2="464.0" y2="64.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="68.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">80</text><line x1="34.0" y1="34.0" x2="464.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">100</text><line x1="34.0" y1="184.0" x2="475.0" y2="184.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="478.0,184.0 471.6,181.1 471.6,186.9" fill="#0A0F1F"/><line x1="34.0" y1="184.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">transmittance (%)</text><text x="474.0" y="217.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">nombre d’onde σ (cm⁻¹)</text><path d="M34.0 41.5L34.6 41.5L35.2 41.5L35.8 41.5L36.5 41.5L37.1 41.5L37.7 41.5L38.3 41.5L38.9 41.5L39.5 41.5L40.1 41.5L40.8 41.5L41.4 41.5L42.0 41.5L42.6 41.5L43.2 41.5L43.8 41.5L44.4 41.5L45.1 41.5L45.7 41.5L46.3 41.5L46.9 41.5L47.5 41.5L48.1 41.5L48.7 41.5L49.4 41.5L50.0 41.5L50.6 41.5L51.2 41.5L51.8 41.5L52.4 41.5L53.0 41.5L53.7 41.5L54.3 41.5L54.9 41.5L55.5 41.5L56.1 41.5L56.7 41.5L57.3 41.5L58.0 41.5L58.6 41.5L59.2 41.6L59.8 41.6L60.4 41.6L61.0 41.6L61.6 41.6L62.3 41.6L62.9 41.6L63.5 41.7L64.1 41.7L64.7 41.7L65.3 41.7L65.9 41.8L66.6 41.8L67.2 41.9L67.8 41.9L68.4 42.0L69.0 42.1L69.6 42.1L70.2 42.2L70.9 42.3L71.5 42.4L72.1 42.5L72.7 42.7L73.3 42.8L73.9 43.0L74.5 43.2L75.2 43.4L75.8 43.6L76.4 43.9L77.0 44.2L77.6 44.5L78.2 44.8L78.8 45.2L79.5 45.6L80.1 46.1L80.7 46.6L81.3 47.1L81.9 47.7L82.5 48.3L83.1 49.0L83.8 49.7L84.4 50.5L85.0 51.3L85.6 52.2L86.2 53.2L86.8 54.2L87.4 55.3L88.1 56.4L88.7 57.6L89.3 58.9L89.9 60.3L90.5 61.7L91.1 63.2L91.7 64.8L92.4 66.4L93.0 68.2L93.6 70.0L94.2 71.8L94.8 73.7L95.4 75.7L96.0 77.8L96.7 79.9L97.3 82.0L97.9 84.2L98.5 86.4L99.1 88.7L99.7 91.0L100.3 93.3L101.0 95.7L101.6 98.0L102.2 100.3L102.8 102.7L103.4 105.0L104.0 107.3L104.6 109.6L105.3 111.8L105.9 113.9L106.5 116.0L107.1 118.1L107.7 120.0L108.3 121.9L108.9 123.6L109.6 125.3L110.2 126.8L110.8 128.2L111.4 129.5L112.0 130.6L112.6 131.6L113.2 132.5L113.9 133.2L114.5 133.8L115.1 134.2L115.7 134.4L116.3 134.5L116.9 134.4L117.5 134.2L118.2 133.8L118.8 133.2L119.4 132.5L120.0 131.6L120.6 130.6L121.2 129.5L121.8 128.2L122.5 126.8L123.1 125.3L123.7 123.6L124.3 121.9L124.9 120.0L125.5 118.1L126.1 116.0L126.8 113.9L127.4 111.8L128.0 109.6L128.6 107.3L129.2 105.0L129.8 102.7L130.4 100.3L131.1 98.0L131.7 95.7L132.3 93.3L132.9 91.0L133.5 88.7L134.1 86.4L134.7 84.2L135.4 82.0L136.0 79.9L136.6 77.8L137.2 75.7L137.8 73.7L138.4 71.8L139.0 70.0L139.7 68.2L140.3 66.4L140.9 64.8L141.5 63.2L142.1 61.7L142.7 60.3L143.3 58.9L144.0 57.6L144.6 56.4L145.2 55.3L145.8 54.2L146.4 53.2L147.0 52.2L147.6 51.3L148.3 50.5L148.9 49.7L149.5 49.0L150.1 48.3L150.7 47.7L151.3 48.2L151.9 50.2L152.6 52.6L153.2 55.4L153.8 58.8L154.4 62.7L155.0 67.0L155.6 71.9L156.2 77.1L156.9 82.7L157.5 88.5L158.1 94.4L158.7 100.2L159.3 105.8L159.9 110.9L160.5 115.3L161.2 119.0L161.8 121.7L162.4 123.4L163.0 124.0L163.6 123.4L164.2 121.7L164.8 119.0L165.5 115.3L166.1 110.9L166.7 105.8L167.3 100.2L167.9 94.4L168.5 88.5L169.1 82.7L169.8 77.1L170.4 71.9L171.0 67.0L171.6 62.7L172.2 58.8L172.8 55.4L173.4 52.6L174.1 50.2L174.7 48.2L175.3 46.6L175.9 45.4L176.5 44.4L177.1 43.6L177.7 43.0L178.4 42.6L179.0 42.3L179.6 42.0L180.2 41.9L180.8 41.7L181.4 41.7L182.0 41.6L182.7 41.6L183.3 41.5L183.9 41.5L184.5 41.5L185.1 41.5L185.7 41.5L186.3 41.5L187.0 41.5L187.6 41.5L188.2 41.5L188.8 41.5L189.4 41.5L190.0 41.5L190.6 41.5L191.3 41.5L191.9 41.5L192.5 41.5L193.1 41.5L193.7 41.5L194.3 41.5L194.9 41.5L195.6 41.5L196.2 41.5L196.8 41.5L197.4 41.5L198.0 41.5L198.6 41.5L199.2 41.5L199.9 41.5L200.5 41.5L201.1 41.5L201.7 41.5L202.3 41.5L202.9 41.5L203.5 41.5L204.2 41.5L204.8 41.5L205.4 41.5L206.0 41.5L206.6 41.5L207.2 41.5L207.8 41.5L208.5 41.5L209.1 41.5L209.7 41.5L210.3 41.5L210.9 41.5L211.5 41.5L212.1 41.5L212.8 41.5L213.4 41.5L214.0 41.5L214.6 41.5L215.2 41.5L215.8 41.5L216.4 41.5L217.1 41.5L217.7 41.5L218.3 41.5L218.9 41.5L219.5 41.5L220.1 41.5L220.7 41.5L221.4 41.5L222.0 41.5L222.6 41.5L223.2 41.5L223.8 41.5L224.4 41.5L225.0 41.5L225.7 41.5L226.3 41.5L226.9 41.5L227.5 41.5L228.1 41.5L228.7 41.5L229.3 41.5L230.0 41.5L230.6 41.5L231.2 41.5L231.8 41.5L232.4 41.5L233.0 41.5L233.6 41.5L234.3 41.5L234.9 41.5L235.5 41.5L236.1 41.5L236.7 41.5L237.3 41.5L237.9 41.5L238.6 41.5L239.2 41.5L239.8 41.5L240.4 41.5L241.0 41.5L241.6 41.5L242.2 41.5L242.9 41.5L243.5 41.5L244.1 41.5L244.7 41.5L245.3 41.5L245.9 41.5L246.5 41.5L247.2 41.5L247.8 41.5L248.4 41.5L249.0 41.5L249.6 41.5L250.2 41.5L250.8 41.5L251.5 41.5L252.1 41.5L252.7 41.5L253.3 41.5L253.9 41.5L254.5 41.5L255.1 41.5L255.8 41.5L256.4 41.5L257.0 41.5L257.6 41.5L258.2 41.5L258.8 41.5L259.4 41.5L260.1 41.5L260.7 41.5L261.3 41.5L261.9 41.5L262.5 41.5L263.1 41.5L263.7 41.5L264.4 41.5L265.0 41.5L265.6 41.5L266.2 41.5L266.8 41.5L267.4 41.5L268.0 41.5L268.7 41.5L269.3 41.5L269.9 41.5L270.5 41.5L271.1 41.5L271.7 41.5L272.3 41.5L273.0 41.5L273.6 41.5L274.2 41.5L274.8 41.5L275.4 41.5L276.0 41.5L276.6 41.5L277.3 41.5L277.9 41.5L278.5 41.5L279.1 41.5L279.7 41.5L280.3 41.5L280.9 41.5L281.6 41.5L282.2 41.5L282.8 41.5L283.4 41.5L284.0 41.5L284.6 41.5L285.2 41.5L285.9 41.5L286.5 41.5L287.1 41.5L287.7 41.5L288.3 41.5L288.9 41.5L289.5 41.5L290.2 41.5L290.8 41.5L291.4 41.5L292.0 41.5L292.6 41.5L293.2 41.5L293.8 41.5L294.5 41.5L295.1 41.5L295.7 41.5L296.3 41.5L296.9 41.5L297.5 41.5L298.1 41.5L298.8 41.5L299.4 41.5L300.0 41.5L300.6 41.5L301.2 41.5L301.8 41.5L302.4 41.5L303.1 41.5L303.7 41.5L304.3 41.5L304.9 41.5L305.5 41.5L306.1 41.5L306.7 41.5L307.4 41.5L308.0 41.5L308.6 41.5L309.2 41.5L309.8 41.5L310.4 41.5L311.0 41.5L311.7 41.5L312.3 41.5L312.9 41.5L313.5 41.5L314.1 41.5L314.7 41.5L315.3 41.5L316.0 41.5L316.6 41.5L317.2 41.5L317.8 41.5L318.4 41.5L319.0 41.5L319.6 41.5L320.3 41.5L320.9 41.5L321.5 41.5L322.1 41.5L322.7 41.5L323.3 41.5L323.9 41.5L324.6 41.5L325.2 41.5L325.8 41.5L326.4 41.5L327.0 41.5L327.6 41.5L328.2 41.5L328.9 41.5L329.5 41.5L330.1 41.5L330.7 41.5L331.3 41.5L331.9 41.5L332.5 41.5L333.2 41.5L333.8 41.5L334.4 41.5L335.0 41.5L335.6 41.5L336.2 41.5L336.8 41.5L337.5 41.5L338.1 41.5L338.7 41.5L339.3 41.5L339.9 41.5L340.5 41.5L341.1 41.5L341.8 41.5L342.4 41.5L343.0 41.5L343.6 41.5L344.2 41.5L344.8 41.5L345.4 41.5L346.1 41.5L346.7 41.5L347.3 41.5L347.9 41.5L348.5 41.5L349.1 41.5L349.7 41.5L350.4 41.5L351.0 41.5L351.6 41.5L352.2 41.5L352.8 41.5L353.4 41.5L354.0 41.5L354.7 41.5L355.3 41.5L355.9 41.5L356.5 41.5L357.1 41.5L357.7 41.5L358.3 41.5L359.0 41.5L359.6 41.5L360.2 41.5L360.8 41.5L361.4 41.5L362.0 41.5L362.6 41.5L363.3 41.5L363.9 41.5L364.5 41.5L365.1 41.5L365.7 41.5L366.3 41.5L366.9 41.5L367.6 41.5L368.2 41.5L368.8 41.5L369.4 41.5L370.0 41.5L370.6 41.5L371.2 41.5L371.9 41.5L372.5 41.5L373.1 41.5L373.7 41.5L374.3 41.5L374.9 41.5L375.5 41.5L376.2 41.5L376.8 41.5L377.4 41.5L378.0 41.5L378.6 41.5L379.2 41.5L379.8 41.5L380.5 41.5L381.1 41.5L381.7 41.5L382.3 41.5L382.9 41.6L383.5 41.6L384.1 41.7L384.8 41.9L385.4 42.2L386.0 42.6L386.6 43.4L387.2 44.6L387.8 46.4L388.4 49.0L389.1 52.6L389.7 57.4L390.3 63.5L390.9 71.1L391.5 80.1L392.1 90.3L392.7 101.3L393.4 112.5L394.0 123.3L394.6 132.7L395.2 140.1L395.8 144.9L396.4 146.5L397.0 144.9L397.7 140.1L398.3 132.7L398.9 123.3L399.5 112.5L400.1 101.3L400.7 90.3L401.3 80.1L402.0 71.1L402.6 63.5L403.2 57.4L403.8 52.6L404.4 49.0L405.0 46.4L405.6 44.6L406.3 43.4L406.9 42.6L407.5 42.2L408.1 41.9L408.7 41.7L409.3 41.6L409.9 41.6L410.6 41.5L411.2 41.5L411.8 41.5L412.4 41.5L413.0 41.5L413.6 41.5L414.2 41.5L414.9 41.5L415.5 41.5L416.1 41.5L416.7 41.5L417.3 41.5L417.9 41.5L418.5 41.5L419.2 41.5L419.8 41.5L420.4 41.5L421.0 41.5L421.6 41.5L422.2 41.5L422.8 41.5L423.5 41.5L424.1 41.5L424.7 41.5L425.3 41.5L425.9 41.5L426.5 41.5L427.1 41.5L427.8 41.5L428.4 41.5L429.0 41.5L429.6 41.5L430.2 41.5L430.8 41.5L431.4 41.5L432.1 41.5L432.7 41.5L433.3 41.5L433.9 41.5L434.5 41.5L435.1 41.5L435.7 41.5L436.4 41.5L437.0 41.5L437.6 41.5L438.2 41.5L438.8 41.5L439.4 41.5L440.0 41.5L440.7 41.5L441.3 41.5L441.9 41.5L442.5 41.5L443.1 41.5L443.7 41.5L444.3 41.5L445.0 41.5L445.6 41.5L446.2 41.5L446.8 41.5L447.4 41.5L448.0 41.5L448.6 41.5L449.3 41.5L449.9 41.5L450.5 41.5L451.1 41.5L451.7 41.5L452.3 41.5L452.9 41.5L453.6 41.5L454.2 41.5L454.8 41.5L455.4 41.5L456.0 41.5L456.6 41.5L457.2 41.5L457.9 41.5L458.5 41.5L459.1 41.5L459.7 41.5L460.3 41.5L460.9 41.5L461.5 41.5L462.2 41.5L462.8 41.5L463.4 41.5L464.0 41.5" fill="none" stroke="#0A0F1F" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. Quelles liaisons font apparaître les bandes vers $3\,330$ cm⁻¹ et $2\,950$ cm⁻¹ ?
2. Y a-t-il une bande vers $1\,700$ cm⁻¹ ? Que peut-on en conclure ?
3. Identifier l’espèce.

::: corrige
1. Vers $3\,330$ cm⁻¹, bande large : O—H d’alcool. Vers $2\,950$ cm⁻¹ : C—H.
2. Non : l’espèce ne contient pas de liaison C=O.
3. L’acide éthanoïque et l’éthanal contiennent une liaison C=O : l’espèce est l’éthanol.
:::

#### Exercice Un colorant alimentaire
Le spectre d’absorption d’une solution d’un colorant, de concentration $1{,}5 \times 10^{-5}$ mol·L⁻¹, est tracé avec une cuve de $1{,}0$ cm.

<figure class="fig"><svg viewBox="0 0 420 214" width="420" height="214" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">400</text><line x1="79.0" y1="34.0" x2="79.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="79.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">450</text><line x1="124.0" y1="34.0" x2="124.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="124.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">500</text><line x1="169.0" y1="34.0" x2="169.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="169.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">550</text><line x1="214.0" y1="34.0" x2="214.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">600</text><line x1="259.0" y1="34.0" x2="259.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="259.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">650</text><line x1="304.0" y1="34.0" x2="304.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="304.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">700</text><line x1="349.0" y1="34.0" x2="349.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="349.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">750</text><line x1="394.0" y1="34.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">800</text><line x1="34.0" y1="174.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="178.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="139.0" x2="394.0" y2="139.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="143.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,5</text><line x1="34.0" y1="104.0" x2="394.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="69.0" x2="394.0" y2="69.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="73.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1,5</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="174.0" x2="405.0" y2="174.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,174.0 401.6,171.1 401.6,176.9" fill="#0A0F1F"/><line x1="34.0" y1="174.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">A</text><text x="404.0" y="207.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">longueur d’onde (nm)</text><path d="M34.0 155.5L37.6 153.9L41.2 153.1L44.8 153.1L48.4 153.9L52.0 155.5L55.6 157.6L59.2 160.1L62.8 162.7L66.4 165.1L70.0 167.3L73.6 169.2L77.2 170.7L80.8 171.8L84.4 172.6L88.0 173.1L91.6 173.5L95.2 173.7L98.8 173.8L102.4 173.9L106.0 174.0L109.6 174.0L113.2 174.0L116.8 174.0L120.4 174.0L124.0 174.0L127.6 174.0L131.2 174.0L134.8 174.0L138.4 174.0L142.0 174.0L145.6 174.0L149.2 174.0L152.8 174.0L156.4 174.0L160.0 174.0L163.6 173.9L167.2 173.8L170.8 173.7L174.4 173.4L178.0 172.9L181.6 172.2L185.2 171.0L188.8 169.3L192.4 166.7L196.0 163.0L199.6 158.0L203.2 151.5L206.8 143.2L210.4 133.3L214.0 121.7L217.6 108.9L221.2 95.5L224.8 82.2L228.4 69.9L232.0 59.7L235.6 52.4L239.2 48.5L242.8 48.5L246.4 52.4L250.0 59.7L253.6 69.9L257.2 82.2L260.8 95.5L264.4 108.9L268.0 121.7L271.6 133.3L275.2 143.2L278.8 151.5L282.4 158.0L286.0 163.0L289.6 166.7L293.2 169.3L296.8 171.0L300.4 172.2L304.0 172.9L307.6 173.4L311.2 173.7L314.8 173.8L318.4 173.9L322.0 174.0L325.6 174.0L329.2 174.0L332.8 174.0L336.4 174.0L340.0 174.0L343.6 174.0L347.2 174.0L350.8 174.0L354.4 174.0L358.0 174.0L361.6 174.0L365.2 174.0L368.8 174.0L372.4 174.0L376.0 174.0L379.6 174.0L383.2 174.0L386.8 174.0L390.4 174.0L394.0 174.0" fill="none" stroke="#0A0F1F" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. Lire $\lambda_{\text{max}}$ et l’absorbance maximale.
2. Calculer le coefficient d’absorption molaire à cette longueur d’onde.
3. Avec le tableau, identifier le colorant.

| Colorant | tartrazine | azorubine | bleu brillant |
|---|---|---|---|
| **$\lambda_{\text{max}}$ (nm)** | $425$ | $516$ | $630$ |

::: corrige
1. $\lambda_{\text{max}} \approx 630$ nm ; $A \approx 1{,}8$.
2. $\varepsilon = \dfrac{A}{\ell \times c} = \dfrac{1{,}8}{1{,}0 \times 1{,}5 \times 10^{-5}} = 1{,}2 \times 10^5$ L·mol⁻¹·cm⁻¹.
3. Le bleu brillant.
:::

### Niveau 4 · Problèmes

#### Exercice Le calcaire d’une coquille d’œuf
On introduit $0{,}50$ g de coquille d’œuf broyée dans un flacon fermé contenant un excès d’acide chlorhydrique. Le carbonate de calcium réagit : $\ce{CaCO3 + 2 H3O+ -> Ca^2+ + CO2 + 3 H2O}$. Le volume de gaz dans le flacon est $1{,}10$ L, la température $25$ °C. La pression augmente de $1{,}00 \times 10^4$ Pa.
1. Calculer la quantité de matière de dioxyde de carbone formée.
2. En déduire la quantité de matière de carbonate de calcium.
3. Calculer sa masse. ($M = 100{,}1$ g·mol⁻¹)
4. Calculer le pourcentage massique de carbonate de calcium dans la coquille.

::: corrige
1. $n = \dfrac{\Delta P \times V}{R \times T} = \dfrac{1{,}00 \times 10^4 \times 1{,}10 \times 10^{-3}}{8{,}31 \times 298} \approx 4{,}44 \times 10^{-3}$ mol.
2. La même : $4{,}44 \times 10^{-3}$ mol.
3. $4{,}44 \times 10^{-3} \times 100{,}1 \approx 0{,}444$ g.
4. $\dfrac{0{,}444}{0{,}50} \approx 0{,}89$, soit $89$ %.
:::

#### Exercice Contrôler un déboucheur
Un déboucheur est une solution d’hydroxyde de sodium $(\ce{Na+}, \ce{HO-})$. On la dilue $2\,000$ fois. La conductivité de la solution diluée est $0{,}075$ S·m⁻¹.
1. Exprimer la conductivité en fonction de la concentration $c$ de la solution diluée.
2. Calculer $c$ en mol·m⁻³, puis en mol·L⁻¹.
3. En déduire la concentration $c_0$ du déboucheur.
4. Pourquoi ne peut-on pas mesurer directement la conductivité du déboucheur pour trouver $c_0$ ?

::: corrige
1. $\sigma = (\lambda(\ce{Na+}) + \lambda(\ce{HO-})) \times c$
2. $c = \dfrac{0{,}075}{(5{,}0 + 19{,}9) \times 10^{-3}} \approx 3{,}0$ mol·m⁻³, soit $3{,}0 \times 10^{-3}$ mol·L⁻¹.
3. $c_0 = 2\,000 \times 3{,}0 \times 10^{-3} = 6{,}0$ mol·L⁻¹.
4. La loi de Kohlrausch n’est valable que pour des solutions diluées.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
On veut déterminer la concentration d’un acide chlorhydrique $(\ce{H3O+}, \ce{Cl-})$ de deux façons.
1. On mesure $\text{pH} = 2{,}3$. Calculer la concentration en ions oxonium.
2. On mesure la conductivité : $\sigma = 0{,}213$ S·m⁻¹. Exprimer $\sigma$ en fonction de $c$, puis calculer $c$ en mol·L⁻¹.
3. Comparer les deux résultats.
4. On dilue la solution $10$ fois. Quel sera le nouveau pH ? La nouvelle conductivité ?

::: corrige
1. $[\ce{H3O+}] = 10^{-2{,}3} \approx 5{,}0 \times 10^{-3}$ mol·L⁻¹.
2. $\sigma = (\lambda(\ce{H3O+}) + \lambda(\ce{Cl-})) \times c$, donc $c = \dfrac{0{,}213}{42{,}6 \times 10^{-3}} = 5{,}0$ mol·m⁻³, soit $5{,}0 \times 10^{-3}$ mol·L⁻¹.
3. Ils sont identiques.
4. $\text{pH} = 3{,}3$ et $\sigma = 0{,}0213$ S·m⁻¹.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Un flacon fermé de $250$ mL contient de l’air à $20$ °C sous $1{,}00 \times 10^5$ Pa. Par une réaction chimique, on y produit $2{,}0 \times 10^{-3}$ mol de dihydrogène. La température est maintenue constante et le volume de gaz ne change pas.
1. Rappeler l’équation d’état du gaz parfait et les unités.
2. Calculer la quantité de matière de gaz avant la réaction.
3. Calculer la quantité de matière totale de gaz après la réaction, puis la pression finale.
4. Le bouchon saute si la pression dépasse $1{,}3 \times 10^5$ Pa. Va-t-il sauter ?

::: corrige
1. $P \times V = n \times R \times T$ : $P$ en Pa, $V$ en m³, $n$ en mol, $T$ en K.
2. $n_0 = \dfrac{1{,}00 \times 10^5 \times 250 \times 10^{-6}}{8{,}31 \times 293} \approx 1{,}03 \times 10^{-2}$ mol.
3. $1{,}03 \times 10^{-2} + 0{,}20 \times 10^{-2} = 1{,}23 \times 10^{-2}$ mol. $P = \dfrac{1{,}23 \times 10^{-2} \times 8{,}31 \times 293}{250 \times 10^{-6}} \approx 1{,}2 \times 10^5$ Pa.
4. Non : $1{,}2 \times 10^5 < 1{,}3 \times 10^5$.
:::

#### Exercice Défi : l’effet d’une petite erreur de pH {Approfondissement}
Un pH-mètre affiche $\text{pH} = 3{,}50$, avec une incertitude-type de $0{,}05$.
1. Calculer la concentration en ions oxonium correspondant à $3{,}50$.
2. Calculer les concentrations correspondant à $3{,}45$ et à $3{,}55$.
3. En déduire l’écart relatif sur la concentration, en pourcentage.
4. Avec combien de chiffres significatifs est-il raisonnable de donner cette concentration ?

::: corrige
1. $10^{-3{,}50} \approx 3{,}16 \times 10^{-4}$ mol·L⁻¹.
2. $10^{-3{,}45} \approx 3{,}55 \times 10^{-4}$ mol·L⁻¹ et $10^{-3{,}55} \approx 2{,}82 \times 10^{-4}$ mol·L⁻¹.
3. $\dfrac{3{,}55 - 3{,}16}{3{,}16} \approx 0{,}12$ et $\dfrac{3{,}16 - 2{,}82}{3{,}16} \approx 0{,}11$ : l’écart est de $11$ à $12$ %.
4. Un ou deux au plus : $3{,}2 \times 10^{-4}$ mol·L⁻¹.
:::
