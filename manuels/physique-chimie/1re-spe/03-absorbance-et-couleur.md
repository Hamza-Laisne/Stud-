---
titre: Absorbance et couleur d’une solution
niveau: 1re spé
matiere: physique-chimie
numero: 3
objectifs: Lire un spectre d’absorption | Prévoir la couleur d’une solution | Utiliser la loi de Beer-Lambert | Doser par étalonnage
---

## Le cours

### 1. La couleur d’une solution

::: def
Une solution est **colorée** quand elle **absorbe** une partie de la lumière blanche. Sa couleur est la couleur **complémentaire** de celle qui est la plus absorbée.
:::

<figure class="fig"><svg viewBox="0 0 300 232" width="300" height="232" font-family="Inter"><path d="M150 112L104.0 32.3A92 92 0 0 1 196.0 32.3Z" fill="#E8231A" stroke="#fff" stroke-width="2"/><path d="M150 112L196.0 32.3A92 92 0 0 1 242.0 112.0Z" fill="#FFE600" stroke="#fff" stroke-width="2"/><path d="M150 112L242.0 112.0A92 92 0 0 1 196.0 191.7Z" fill="#12A84B" stroke="#fff" stroke-width="2"/><path d="M150 112L196.0 191.7A92 92 0 0 1 104.0 191.7Z" fill="#19C8F0" stroke="#fff" stroke-width="2"/><path d="M150 112L104.0 191.7A92 92 0 0 1 58.0 112.0Z" fill="#2340E0" stroke="#fff" stroke-width="2"/><path d="M150 112L58.0 112.0A92 92 0 0 1 104.0 32.3Z" fill="#E61CB4" stroke="#fff" stroke-width="2"/><text x="150.0" y="56.0" fill="#fff" font-size="11.5" text-anchor="middle" font-weight="700">rouge</text><text x="202.0" y="86.0" fill="#111" font-size="11.5" text-anchor="middle" font-weight="700">jaune</text><text x="202.0" y="146.0" fill="#fff" font-size="11.5" text-anchor="middle" font-weight="700">vert</text><text x="150.0" y="176.0" fill="#111" font-size="11.5" text-anchor="middle" font-weight="700">cyan</text><text x="98.0" y="146.0" fill="#fff" font-size="11.5" text-anchor="middle" font-weight="700">bleu</text><text x="98.0" y="86.0" fill="#fff" font-size="11.5" text-anchor="middle" font-weight="700">magenta</text></svg><figcaption>Cercle chromatique : deux couleurs opposées sont complémentaires.</figcaption></figure>


::: exemple
Une solution de sulfate de cuivre absorbe surtout le rouge et l’orangé : elle apparaît **cyan** (bleu-vert).
:::

### 2. L’absorbance

::: def
L’**absorbance** $A$ d’une solution mesure sa capacité à absorber une radiation de longueur d’onde donnée. Elle n’a **pas d’unité** et se mesure avec un **spectrophotomètre**. Plus la radiation est absorbée, plus $A$ est grande.
:::

::: def Le spectre d’absorption
C’est la courbe qui donne l’absorbance $A$ en fonction de la longueur d’onde $\lambda$. La longueur d’onde du **maximum d’absorption** se note $\lambda_{\text{max}}$ : c’est la radiation la plus absorbée.
:::

<figure class="fig"><svg viewBox="0 0 420 224" width="420" height="224" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">400</text><line x1="79.0" y1="34.0" x2="79.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="79.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">450</text><line x1="124.0" y1="34.0" x2="124.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="124.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">500</text><line x1="169.0" y1="34.0" x2="169.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="169.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">550</text><line x1="214.0" y1="34.0" x2="214.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">600</text><line x1="259.0" y1="34.0" x2="259.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="259.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">650</text><line x1="304.0" y1="34.0" x2="304.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="304.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">700</text><line x1="349.0" y1="34.0" x2="349.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="349.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">750</text><line x1="394.0" y1="34.0" x2="394.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">800</text><line x1="34.0" y1="184.0" x2="394.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="188.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="154.0" x2="394.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="158.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,2</text><line x1="34.0" y1="124.0" x2="394.0" y2="124.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="128.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,4</text><line x1="34.0" y1="94.0" x2="394.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="98.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,6</text><line x1="34.0" y1="64.0" x2="394.0" y2="64.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="68.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,8</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="184.0" x2="405.0" y2="184.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,184.0 401.6,181.1 401.6,186.9" fill="#0A0F1F"/><line x1="34.0" y1="184.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">absorbance A</text><text x="404.0" y="217.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">longueur d’onde λ (nm)</text><path d="M34.0 183.9L37.6 183.9L41.2 183.8L44.8 183.7L48.4 183.5L52.0 183.3L55.6 182.9L59.2 182.4L62.8 181.7L66.4 180.8L70.0 179.6L73.6 177.9L77.2 175.8L80.8 173.1L84.4 169.8L88.0 165.7L91.6 160.7L95.2 154.9L98.8 148.2L102.4 140.6L106.0 132.2L109.6 123.0L113.2 113.3L116.8 103.3L120.4 93.3L124.0 83.5L127.6 74.4L131.2 66.2L134.8 59.4L138.4 54.1L142.0 50.6L145.6 49.1L149.2 49.6L152.8 52.1L156.4 56.5L160.0 62.6L163.6 70.2L167.2 78.9L170.8 88.3L174.4 98.3L178.0 108.3L181.6 118.2L185.2 127.7L188.8 136.5L192.4 144.5L196.0 151.7L199.6 157.9L203.2 163.3L206.8 167.8L210.4 171.5L214.0 174.5L217.6 176.9L221.2 178.8L224.8 180.2L228.4 181.3L232.0 182.1L235.6 182.7L239.2 183.1L242.8 183.4L246.4 183.6L250.0 183.7L253.6 183.8L257.2 183.9L260.8 183.9L264.4 184.0L268.0 184.0L271.6 184.0L275.2 184.0L278.8 184.0L282.4 184.0L286.0 184.0L289.6 184.0L293.2 184.0L296.8 184.0L300.4 184.0L304.0 184.0L307.6 184.0L311.2 184.0L314.8 184.0L318.4 184.0L322.0 184.0L325.6 184.0L329.2 184.0L332.8 184.0L336.4 184.0L340.0 184.0L343.6 184.0L347.2 184.0L350.8 184.0L354.4 184.0L358.0 184.0L361.6 184.0L365.2 184.0L368.8 184.0L372.4 184.0L376.0 184.0L379.6 184.0L383.2 184.0L386.8 184.0L390.4 184.0L394.0 184.0" fill="none" stroke="#9B2FC9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="146.5" y="44.5" fill="#9B2FC9" font-size="12.5" text-anchor="middle" font-weight="700">λmax = 525 nm</text></svg><figcaption>Spectre d’absorption d’une solution de permanganate de potassium.</figcaption></figure>


::: methode Prévoir la couleur
1. Lire $\lambda_{\text{max}}$ sur le spectre.
2. Trouver la couleur de cette radiation.
3. La solution a la couleur complémentaire. Ici : le vert ($525$ nm) est absorbé, la solution est **magenta** (rose violet).
:::

| $\lambda$ (nm) | 400–490 | 490–500 | 500–570 | 570–590 | 590–750 |
|---|---|---|---|---|---|
| **Couleur** | violet, bleu | cyan | vert | jaune | orangé, rouge |

### 3. La loi de Beer-Lambert

::: formule
Pour une solution **assez diluée**, à une longueur d’onde donnée, l’absorbance d’une espèce colorée est **proportionnelle** à sa concentration :

$$A = k \times C \qquad A = \varepsilon \times \ell \times C$$

$\ell$ est l’épaisseur de solution traversée, en cm. $\varepsilon$ est le **coefficient d’absorption molaire**, en L·mol⁻¹·cm⁻¹. $k = \varepsilon \times \ell$ est en L·mol⁻¹. $C$ est en mol·L⁻¹.
:::

::: attention Les conditions
La loi n’est valable que si la solution n’est pas trop concentrée, si la lumière est monochromatique et si la longueur d’onde et la cuve restent les mêmes.
:::

### 4. Le dosage par étalonnage

::: methode
1. Régler le spectrophotomètre sur $\lambda_{\text{max}}$ : les mesures y sont les plus précises. Faire le « blanc » avec le solvant.
2. Préparer une **gamme** de solutions étalons, par dilution, et mesurer leur absorbance.
3. Tracer $A$ en fonction de $C$ : on obtient une **droite qui passe par l’origine**.
4. Mesurer l’absorbance de la solution inconnue, puis en déduire sa concentration avec la droite ou avec $C = \dfrac{A}{k}$.
:::

<figure class="fig"><svg viewBox="0 0 420 214" width="420" height="214" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="106.0" y1="34.0" x2="106.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="178.0" y1="34.0" x2="178.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="250.0" y1="34.0" x2="250.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="322.0" y1="34.0" x2="322.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="394.0" y1="34.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="34.0" y1="174.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="178.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="146.0" x2="394.0" y2="146.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="150.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,2</text><line x1="34.0" y1="118.0" x2="394.0" y2="118.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="122.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,4</text><line x1="34.0" y1="90.0" x2="394.0" y2="90.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="94.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,6</text><line x1="34.0" y1="62.0" x2="394.0" y2="62.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="66.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,8</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="174.0" x2="405.0" y2="174.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,174.0 401.6,171.1 401.6,176.9" fill="#0A0F1F"/><line x1="34.0" y1="174.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">A</text><text x="404.0" y="207.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">C (mmol·L⁻¹)</text><path d="M34.0 174.0L394.0 34.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="106.0" cy="146.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="178.0" cy="118.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="250.0" cy="90.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="322.0" cy="62.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><path d="M34.0 104.0L214.0 104.0L214.0 174.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 4"/></svg><figcaption>Une solution d’absorbance 0,50 a une concentration de 5,0 mmol·L⁻¹.</figcaption></figure>


## Exercices

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. L’absorbance se mesure avec un …
2. Elle n’a pas d’…
3. Une solution a la couleur … de celle qu’elle absorbe le plus.
4. D’après la loi de Beer-Lambert, l’absorbance est … à la concentration.

::: corrige
1. spectrophotomètre
2. unité
3. complémentaire
4. proportionnelle
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Une solution bleue absorbe surtout la lumière bleue.
2. On règle en général le spectrophotomètre sur $\lambda_{\text{max}}$.
3. La loi de Beer-Lambert est valable pour toutes les concentrations.
4. Si on dilue deux fois une solution, son absorbance est divisée par deux (loi de Beer-Lambert valable).

::: corrige
1. **Faux.** Elle absorbe surtout la couleur complémentaire, le **jaune** ; elle laisse passer le bleu.
2. **Vrai.**
3. **Faux.** Elle n’est valable que pour des solutions **assez diluées**.
4. **Vrai.**
:::

#### Exercice Couleurs complémentaires {Échauffement}
Avec le cercle chromatique du cours, donner la couleur d’une solution qui absorbe surtout :
1. le bleu
2. le rouge
3. le vert
4. aucune radiation visible

::: corrige
1. jaune
2. cyan
3. magenta
4. Elle est incolore.
:::

#### Exercice Utiliser la loi {Échauffement}
Une espèce vérifie la loi $A = k \times C$, avec $k = 150$ L·mol⁻¹.
1. Calculer l’absorbance d’une solution à $4{,}0 \times 10^{-3}$ mol·L⁻¹.
2. Une solution a une absorbance de $0{,}45$. Calculer sa concentration.
3. On dilue cette solution $3$ fois. Quelle est la nouvelle absorbance ?

::: corrige
1. $150 \times 4{,}0 \times 10^{-3} = 0{,}60$ : $A = 0{,}60$.
2. $\dfrac{0{,}45}{150} = 3{,}0 \times 10^{-3}$ : $3{,}0 \times 10^{-3}$ mol·L⁻¹.
3. La concentration est divisée par $3$, donc l’absorbance aussi : $\dfrac{0{,}45}{3} = 0{,}15$.
:::

### Niveau 2 · Spectres et couleurs

#### Exercice Lire un spectre {Échauffement}
Voici le spectre d’absorption d’une solution.

<figure class="fig"><svg viewBox="0 0 420 214" width="420" height="214" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">400</text><line x1="79.0" y1="34.0" x2="79.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="79.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">450</text><line x1="124.0" y1="34.0" x2="124.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="124.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">500</text><line x1="169.0" y1="34.0" x2="169.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="169.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">550</text><line x1="214.0" y1="34.0" x2="214.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">600</text><line x1="259.0" y1="34.0" x2="259.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="259.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">650</text><line x1="304.0" y1="34.0" x2="304.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="304.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">700</text><line x1="349.0" y1="34.0" x2="349.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="349.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">750</text><line x1="394.0" y1="34.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">800</text><line x1="34.0" y1="174.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="178.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="146.0" x2="394.0" y2="146.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="150.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,2</text><line x1="34.0" y1="118.0" x2="394.0" y2="118.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="122.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,4</text><line x1="34.0" y1="90.0" x2="394.0" y2="90.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="94.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,6</text><line x1="34.0" y1="62.0" x2="394.0" y2="62.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="66.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,8</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="174.0" x2="405.0" y2="174.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,174.0 401.6,171.1 401.6,176.9" fill="#0A0F1F"/><line x1="34.0" y1="174.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">A</text><text x="404.0" y="207.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">λ (nm)</text><path d="M34.0 150.5L37.6 144.2L41.2 136.8L44.8 128.6L48.4 119.6L52.0 110.2L55.6 100.6L59.2 91.2L62.8 82.5L66.4 74.9L70.0 68.8L73.6 64.5L77.2 62.3L80.8 62.3L84.4 64.5L88.0 68.8L91.6 74.9L95.2 82.5L98.8 91.2L102.4 100.6L106.0 110.2L109.6 119.6L113.2 128.6L116.8 136.8L120.4 144.2L124.0 150.5L127.6 155.9L131.2 160.3L134.8 163.9L138.4 166.6L142.0 168.8L145.6 170.3L149.2 171.5L152.8 172.3L156.4 172.9L160.0 173.3L163.6 173.6L167.2 173.7L170.8 173.8L174.4 173.9L178.0 173.9L181.6 174.0L185.2 174.0L188.8 174.0L192.4 174.0L196.0 174.0L199.6 174.0L203.2 174.0L206.8 174.0L210.4 174.0L214.0 174.0L217.6 174.0L221.2 174.0L224.8 174.0L228.4 174.0L232.0 174.0L235.6 174.0L239.2 174.0L242.8 174.0L246.4 174.0L250.0 174.0L253.6 174.0L257.2 174.0L260.8 174.0L264.4 174.0L268.0 174.0L271.6 174.0L275.2 174.0L278.8 174.0L282.4 174.0L286.0 174.0L289.6 174.0L293.2 174.0L296.8 174.0L300.4 174.0L304.0 174.0L307.6 174.0L311.2 174.0L314.8 174.0L318.4 174.0L322.0 174.0L325.6 174.0L329.2 174.0L332.8 174.0L336.4 174.0L340.0 174.0L343.6 174.0L347.2 174.0L350.8 174.0L354.4 174.0L358.0 174.0L361.6 174.0L365.2 174.0L368.8 174.0L372.4 174.0L376.0 174.0L379.6 174.0L383.2 174.0L386.8 174.0L390.4 174.0L394.0 174.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. Lire $\lambda_{\text{max}}$ et l’absorbance maximale.
2. Quelle est la couleur de cette radiation ?
3. En déduire la couleur de la solution.
4. La solution absorbe-t-elle la lumière rouge ?

::: corrige
1. $\lambda_{\text{max}} = 450$ nm et $A = 0{,}8$.
2. Bleue.
3. Jaune, la couleur complémentaire du bleu.
4. Non : au-delà d’environ $550$ nm, l’absorbance est presque nulle, et le rouge est au-delà de $600$ nm.
:::

#### Exercice Associer spectre et solution
On a tracé les spectres d’absorption de deux solutions, l’une cyan, l’autre magenta.

<figure class="fig"><svg viewBox="0 0 420 214" width="420" height="214" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">400</text><line x1="79.0" y1="34.0" x2="79.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="79.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">450</text><line x1="124.0" y1="34.0" x2="124.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="124.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">500</text><line x1="169.0" y1="34.0" x2="169.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="169.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">550</text><line x1="214.0" y1="34.0" x2="214.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">600</text><line x1="259.0" y1="34.0" x2="259.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="259.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">650</text><line x1="304.0" y1="34.0" x2="304.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="304.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">700</text><line x1="349.0" y1="34.0" x2="349.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="349.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">750</text><line x1="394.0" y1="34.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">800</text><line x1="34.0" y1="174.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="178.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="146.0" x2="394.0" y2="146.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="150.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,2</text><line x1="34.0" y1="118.0" x2="394.0" y2="118.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="122.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,4</text><line x1="34.0" y1="90.0" x2="394.0" y2="90.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="94.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,6</text><line x1="34.0" y1="62.0" x2="394.0" y2="62.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="66.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,8</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="174.0" x2="405.0" y2="174.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,174.0 401.6,171.1 401.6,176.9" fill="#0A0F1F"/><line x1="34.0" y1="174.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">A</text><text x="404.0" y="207.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">λ (nm)</text><path d="M34.0 174.0L37.6 174.0L41.2 174.0L44.8 174.0L48.4 174.0L52.0 174.0L55.6 174.0L59.2 174.0L62.8 174.0L66.4 173.9L70.0 173.9L73.6 173.8L77.2 173.7L80.8 173.5L84.4 173.3L88.0 172.8L91.6 172.2L95.2 171.3L98.8 170.0L102.4 168.3L106.0 165.9L109.6 162.8L113.2 158.9L116.8 154.1L120.4 148.4L124.0 141.6L127.6 134.1L131.2 125.8L134.8 117.1L138.4 108.2L142.0 99.7L145.6 91.9L149.2 85.3L152.8 80.2L156.4 77.1L160.0 76.0L163.6 77.1L167.2 80.2L170.8 85.3L174.4 91.9L178.0 99.7L181.6 108.2L185.2 117.1L188.8 125.8L192.4 134.1L196.0 141.6L199.6 148.4L203.2 154.1L206.8 158.9L210.4 162.8L214.0 165.9L217.6 168.3L221.2 170.0L224.8 171.3L228.4 172.2L232.0 172.8L235.6 173.3L239.2 173.5L242.8 173.7L246.4 173.8L250.0 173.9L253.6 173.9L257.2 174.0L260.8 174.0L264.4 174.0L268.0 174.0L271.6 174.0L275.2 174.0L278.8 174.0L282.4 174.0L286.0 174.0L289.6 174.0L293.2 174.0L296.8 174.0L300.4 174.0L304.0 174.0L307.6 174.0L311.2 174.0L314.8 174.0L318.4 174.0L322.0 174.0L325.6 174.0L329.2 174.0L332.8 174.0L336.4 174.0L340.0 174.0L343.6 174.0L347.2 174.0L350.8 174.0L354.4 174.0L358.0 174.0L361.6 174.0L365.2 174.0L368.8 174.0L372.4 174.0L376.0 174.0L379.6 174.0L383.2 174.0L386.8 174.0L390.4 174.0L394.0 174.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 174.0L37.6 174.0L41.2 174.0L44.8 174.0L48.4 174.0L52.0 174.0L55.6 174.0L59.2 174.0L62.8 174.0L66.4 174.0L70.0 174.0L73.6 174.0L77.2 174.0L80.8 174.0L84.4 174.0L88.0 174.0L91.6 174.0L95.2 174.0L98.8 174.0L102.4 174.0L106.0 174.0L109.6 174.0L113.2 174.0L116.8 174.0L120.4 174.0L124.0 174.0L127.6 174.0L131.2 174.0L134.8 174.0L138.4 174.0L142.0 174.0L145.6 174.0L149.2 174.0L152.8 174.0L156.4 173.9L160.0 173.9L163.6 173.8L167.2 173.7L170.8 173.6L174.4 173.4L178.0 173.1L181.6 172.7L185.2 172.1L188.8 171.2L192.4 170.1L196.0 168.7L199.6 166.7L203.2 164.3L206.8 161.2L210.4 157.3L214.0 152.7L217.6 147.2L221.2 140.9L224.8 133.6L228.4 125.6L232.0 116.8L235.6 107.6L239.2 98.0L242.8 88.4L246.4 79.2L250.0 70.6L253.6 63.0L257.2 56.6L260.8 51.9L264.4 49.0L268.0 48.0L271.6 49.0L275.2 51.9L278.8 56.6L282.4 63.0L286.0 70.6L289.6 79.2L293.2 88.4L296.8 98.0L300.4 107.6L304.0 116.8L307.6 125.6L311.2 133.6L314.8 140.9L318.4 147.2L322.0 152.7L325.6 157.3L329.2 161.2L332.8 164.3L336.4 166.7L340.0 168.7L343.6 170.1L347.2 171.2L350.8 172.1L354.4 172.7L358.0 173.1L361.6 173.4L365.2 173.6L368.8 173.7L372.4 173.8L376.0 173.9L379.6 173.9L383.2 174.0L386.8 174.0L390.4 174.0L394.0 174.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="160.0" y="70.4" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">spectre 1</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="268.0" y="43.8" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">spectre 2</text></svg></figure>


1. Lire $\lambda_{\text{max}}$ pour chaque spectre.
2. Associer chaque solution à son spectre. Justifier.
3. Pour doser la solution cyan, quelle longueur d’onde faut-il choisir ? Pourquoi ?

::: corrige
1. Spectre 1 : environ $540$ nm. Spectre 2 : environ $660$ nm.
2. Le spectre 1 montre une absorption dans le vert : c’est la solution magenta. Le spectre 2 montre une absorption dans le rouge : c’est la solution cyan.
3. Environ $660$ nm : c’est le maximum d’absorption, les mesures y sont les plus précises.
:::

#### Exercice Le sirop vert
Un sirop de menthe contient un colorant jaune ($\lambda_{\text{max}} = 430$ nm) et un colorant bleu ($\lambda_{\text{max}} = 640$ nm).
1. Combien de maximums voit-on sur le spectre du sirop ?
2. Quelles couleurs sont absorbées ?
3. Pourquoi le sirop est-il vert ?
4. À quelle longueur d’onde faut-il mesurer l’absorbance pour doser le colorant bleu ?

::: corrige
1. Deux, vers $430$ nm et vers $640$ nm.
2. Le violet et le bleu ; l’orangé et le rouge.
3. Le vert est peu absorbé : il traverse la solution.
4. À $640$ nm : le colorant bleu y absorbe beaucoup et le colorant jaune presque pas.
:::

### Niveau 3 · Dosages

#### Exercice Avec une droite d’étalonnage {Échauffement}
On mesure l’absorbance de solutions de diiode à une longueur d’onde donnée.

| $C$ (mmol·L⁻¹) | $0{,}20$ | $0{,}40$ | $0{,}60$ | $0{,}80$ |
|---|---|---|---|---|
| $A$ | $0{,}19$ | $0{,}38$ | $0{,}57$ | $0{,}76$ |

1. Montrer que $A$ est proportionnelle à $C$. Quelle loi est vérifiée ?
2. Calculer le coefficient $k$, en L·mmol⁻¹.
3. Une solution inconnue a une absorbance de $0{,}48$. Calculer sa concentration.

::: corrige
1. $\dfrac{0{,}19}{0{,}20} = \dfrac{0{,}38}{0{,}40} = \dfrac{0{,}57}{0{,}60} = \dfrac{0{,}76}{0{,}80} = 0{,}95$. Le quotient est constant : la loi de Beer-Lambert est vérifiée.
2. $k = 0{,}95$ L·mmol⁻¹
3. $C = \dfrac{0{,}48}{0{,}95} \approx 0{,}51$ : environ $0{,}51$ mmol·L⁻¹.
:::

#### Exercice Le coefficient d’absorption molaire
Une solution de permanganate de potassium à $2{,}0 \times 10^{-4}$ mol·L⁻¹ est placée dans une cuve de $1{,}0$ cm. À $525$ nm, son absorbance est $0{,}44$.
1. Calculer le coefficient d’absorption molaire $\varepsilon$ à cette longueur d’onde.
2. Quelle serait l’absorbance dans une cuve de $2{,}0$ cm ?
3. À $650$ nm, l’absorbance est presque nulle. Que peut-on dire de $\varepsilon$ à cette longueur d’onde ?

::: corrige
1. $\varepsilon = \dfrac{A}{\ell \times C} = \dfrac{0{,}44}{1{,}0 \times 2{,}0 \times 10^{-4}} = 2{,}2 \times 10^{3}$ L·mol⁻¹·cm⁻¹.
2. L’épaisseur est doublée, l’absorbance aussi : $0{,}88$.
3. Il est presque nul : $\varepsilon$ dépend de la longueur d’onde.
:::

#### Exercice Les limites de la loi
On mesure l’absorbance de six solutions de concentration croissante.

<figure class="fig"><svg viewBox="0 0 420 214" width="420" height="214" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="94.0" y1="34.0" x2="94.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="94.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="154.0" y1="34.0" x2="154.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="154.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="214.0" y1="34.0" x2="214.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">30</text><line x1="274.0" y1="34.0" x2="274.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="274.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="334.0" y1="34.0" x2="334.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="334.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">50</text><line x1="394.0" y1="34.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">60</text><line x1="34.0" y1="174.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="178.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="146.0" x2="394.0" y2="146.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="150.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,5</text><line x1="34.0" y1="118.0" x2="394.0" y2="118.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="122.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="90.0" x2="394.0" y2="90.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="94.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1,5</text><line x1="34.0" y1="62.0" x2="394.0" y2="62.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="66.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2,5</text><line x1="34.0" y1="174.0" x2="405.0" y2="174.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,174.0 401.6,171.1 401.6,176.9" fill="#0A0F1F"/><line x1="34.0" y1="174.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">A</text><text x="404.0" y="207.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">C (mmol·L⁻¹)</text><path d="M34.0 174.0L94.0 151.6L154.0 129.2L214.0 106.8L274.0 87.2L334.0 73.2L394.0 64.8" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="94.0" cy="151.6" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="154.0" cy="129.2" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="214.0" cy="106.8" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="274.0" cy="87.2" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="334.0" cy="73.2" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="394.0" cy="64.8" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/></svg></figure>


1. Jusqu’à quelle concentration les points sont-ils alignés avec l’origine ?
2. Calculer $k$ dans ce domaine.
3. Une solution a une absorbance de $1{,}9$. Peut-on calculer sa concentration avec la loi de Beer-Lambert ?
4. Que faut-il faire pour la doser ?

::: corrige
1. Jusqu’à $30$ mmol·L⁻¹.
2. $k = \dfrac{1{,}2}{30} = 0{,}040$ L·mmol⁻¹.
3. Non : on est en dehors du domaine où $A$ est proportionnelle à $C$.
4. La **diluer** pour que son absorbance soit inférieure à $1{,}2$, la mesurer, puis multiplier la concentration trouvée par le facteur de dilution.
:::

### Niveau 4 · Problèmes

#### Exercice Un collyre
Un collyre contient un colorant, le bleu de méthylène ($M = 320$ g·mol⁻¹). Trop concentré, il est dilué $50$ fois. À $660$ nm, l’absorbance de la solution diluée est $0{,}63$. À cette longueur d’onde, dans la même cuve, $k = 7{,}0 \times 10^{4}$ L·mol⁻¹.
1. Calculer la concentration de la solution diluée.
2. En déduire celle du collyre.
3. Calculer sa concentration en masse.
4. L’étiquette annonce $0{,}15$ g·L⁻¹. Le résultat est-il cohérent ?

::: corrige
1. $C = \dfrac{0{,}63}{7{,}0 \times 10^{4}} = 9{,}0 \times 10^{-6}$ mol·L⁻¹.
2. $50 \times 9{,}0 \times 10^{-6} = 4{,}5 \times 10^{-4}$ mol·L⁻¹.
3. $4{,}5 \times 10^{-4} \times 320 = 0{,}144$ : environ $0{,}14$ g·L⁻¹.
4. Oui : $0{,}14$ g·L⁻¹ est très proche de $0{,}15$ g·L⁻¹. L’écart, $0{,}01$ g·L⁻¹, est faible.
:::

#### Exercice Préparer la gamme
On dispose d’une solution mère de sulfate de cuivre à $0{,}10$ mol·L⁻¹. On veut $50{,}0$ mL de chaque solution étalon.

| Solution | $S_{1}$ | $S_{2}$ | $S_{3}$ | $S_{4}$ |
|---|---|---|---|---|
| $C$ (mol·L⁻¹) | $0{,}010$ | $0{,}020$ | $0{,}040$ | $0{,}050$ |

1. Calculer le volume de solution mère à prélever pour chaque solution.
2. L’absorbance de $S_{4}$ est $0{,}65$. Prévoir celle des trois autres.
3. Une bouillie anticalcaire diluée $10$ fois a une absorbance de $0{,}39$. Calculer la concentration en ions cuivre de la bouillie.

::: corrige
1. $V_{0} = \dfrac{C \times 50{,}0}{0{,}10}$ : $5{,}0$ mL ; $10{,}0$ mL ; $20{,}0$ mL ; $25{,}0$ mL.
2. $k = \dfrac{0{,}65}{0{,}050} = 13$ L·mol⁻¹. On trouve $0{,}13$ ; $0{,}26$ ; $0{,}52$.
3. $\dfrac{0{,}39}{13} = 0{,}030$ mol·L⁻¹ pour la solution diluée, donc $10 \times 0{,}030 = 0{,}30$ mol·L⁻¹ pour la bouillie.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
On dose le colorant E133, un bleu alimentaire ($M = 793$ g·mol⁻¹), dans une boisson.

<figure class="fig"><svg viewBox="0 0 420 214" width="420" height="214" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="79.0" y1="34.0" x2="79.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="79.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1</text><line x1="124.0" y1="34.0" x2="124.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="124.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="169.0" y1="34.0" x2="169.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="169.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">3</text><line x1="214.0" y1="34.0" x2="214.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="259.0" y1="34.0" x2="259.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="259.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">5</text><line x1="304.0" y1="34.0" x2="304.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="304.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="349.0" y1="34.0" x2="349.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="349.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">7</text><line x1="394.0" y1="34.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="34.0" y1="174.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="178.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="146.0" x2="394.0" y2="146.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="150.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,2</text><line x1="34.0" y1="118.0" x2="394.0" y2="118.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="122.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,4</text><line x1="34.0" y1="90.0" x2="394.0" y2="90.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="94.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,6</text><line x1="34.0" y1="62.0" x2="394.0" y2="62.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="66.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,8</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="174.0" x2="405.0" y2="174.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,174.0 401.6,171.1 401.6,176.9" fill="#0A0F1F"/><line x1="34.0" y1="174.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">A</text><text x="404.0" y="207.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">C (µmol·L⁻¹)</text><path d="M34.0 174.0L394.0 39.6" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="124.0" cy="140.4" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="214.0" cy="106.8" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="304.0" cy="73.2" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="394.0" cy="39.6" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/></svg></figure>


1. Le maximum d’absorption du E133 est vers $630$ nm. Justifier sa couleur.
2. Quelle loi le graphique illustre-t-il ? Justifier.
3. Calculer le coefficient $k$, en L·µmol⁻¹.
4. L’absorbance de la boisson est $0{,}60$. Déterminer la concentration en E133.
5. Calculer la masse de colorant contenue dans une canette de $330$ mL.

::: corrige
1. Il absorbe l’orangé et le rouge : il apparaît bleu-cyan.
2. La loi de Beer-Lambert : les points sont alignés avec l’origine.
3. $k = \dfrac{0{,}96}{8} = 0{,}12$ L·µmol⁻¹.
4. $C = \dfrac{0{,}60}{0{,}12} = 5{,}0$ µmol·L⁻¹.
5. $n = 5{,}0 \times 10^{-6} \times 0{,}330 = 1{,}65 \times 10^{-6}$ mol, puis $m = 1{,}65 \times 10^{-6} \times 793 \approx 1{,}3 \times 10^{-3}$ g : environ $1{,}3$ mg.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
On veut déterminer la concentration en diiode $\ce{I2}$ d’un antiseptique. Le diiode en solution absorbe surtout le violet et le bleu.
1. De quelle couleur est la solution ? Justifier.
2. Décrire le protocole d’un dosage par étalonnage.
3. L’antiseptique est dilué $100$ fois. L’absorbance de la solution diluée est $0{,}78$. Avec la même cuve, une solution étalon à $4{,}0 \times 10^{-4}$ mol·L⁻¹ a une absorbance de $0{,}80$. Calculer la concentration de la solution diluée.
4. En déduire la concentration de l’antiseptique.

::: corrige
1. Jaune orangé : c’est la couleur complémentaire du bleu et du violet.
2. Préparer une gamme de solutions de diiode par dilution, mesurer leur absorbance à $\lambda_{\text{max}}$, tracer $A$ en fonction de $C$, mesurer l’absorbance de la solution inconnue et lire sa concentration sur la droite.
3. $C = \dfrac{0{,}78}{0{,}80} \times 4{,}0 \times 10^{-4} = 3{,}9 \times 10^{-4}$ mol·L⁻¹.
4. $100 \times 3{,}9 \times 10^{-4} = 3{,}9 \times 10^{-2}$ mol·L⁻¹.
:::

#### Exercice Défi : deux colorants à la fois {Approfondissement}
Une solution contient un colorant jaune J et un colorant bleu B. Les absorbances s’ajoutent. Les coefficients $k$ (en L·mmol⁻¹) sont :

| | À $430$ nm | À $630$ nm |
|---|---|---|
| **J** | $20$ | $0$ |
| **B** | $5$ | $50$ |

On mesure $A_{430} = 0{,}70$ et $A_{630} = 0{,}40$.
1. Pourquoi la mesure à $630$ nm suffit-elle pour trouver la concentration de B ?
2. Calculer la concentration de B.
3. Quelle part de l’absorbance à $430$ nm est due à B ?
4. En déduire la concentration de J.

::: corrige
1. Le colorant J n’absorbe pas à $630$ nm.
2. $C_{\text{B}} = \dfrac{0{,}40}{50} = 8{,}0 \times 10^{-3}$ mmol·L⁻¹.
3. $5 \times 8{,}0 \times 10^{-3} = 0{,}040$
4. $C_{\text{J}} = \dfrac{0{,}70 - 0{,}040}{20} = 0{,}033$ mmol·L⁻¹.
:::
