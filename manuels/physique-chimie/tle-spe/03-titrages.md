---
titre: Titrages pH-métrique et conductimétrique
niveau: Terminale spécialité
matiere: physique-chimie
numero: 3
objectifs: Préparer une solution à partir du titre massique et de la densité | Exploiter une courbe de titrage pH-métrique | Expliquer et exploiter une courbe de titrage conductimétrique | Établir la composition d’un système au cours d’un titrage
---

## Le cours

### 1. Titre massique et densité

::: def
- Le **titre massique** $w$ (ou pourcentage massique) est le quotient de la masse de soluté par la masse de solution : $w = \dfrac{m_{\text{soluté}}}{m_{\text{solution}}}$.
- La **densité** $d$ est le quotient de la masse volumique de la solution par celle de l’eau : $d = \dfrac{\rho}{\rho_{\text{eau}}}$, avec $\rho_{\text{eau}} = 1\,000$ g·L⁻¹. Ces deux grandeurs n’ont pas d’unité.
:::

::: formule Concentration d’une solution commerciale
$$c = \dfrac{w \times d \times \rho_{\text{eau}}}{M}$$

avec $c$ en mol·L⁻¹ si $\rho_{\text{eau}}$ est en g·L⁻¹ et $M$ en g·mol⁻¹.
:::

::: exemple
Un acide chlorhydrique commercial a pour titre massique $37$ % et pour densité $1{,}19$. $M(\ce{HCl}) = 36{,}5$ g·mol⁻¹.

$c = \dfrac{0{,}37 \times 1{,}19 \times 1\,000}{36{,}5} \approx 12$ mol·L⁻¹.
:::

### 2. Principe d’un titrage

::: rappel
Au cours d’un titrage, une réaction **totale**, **rapide** et **unique** a lieu entre le réactif **titré** (becher) et le réactif **titrant** (burette). À l’**équivalence**, ils ont été introduits dans les **proportions stœchiométriques**.
:::

Pour une réaction support $\ce{AH + HO- -> A- + H2O}$, à l’équivalence $n_i(\ce{AH}) = n_E(\ce{HO-})$, donc :

$$c_A \times V_A = c_B \times V_E$$

### 3. Titrage avec suivi pH-métrique

<figure class="fig"><svg viewBox="0 0 390 270" width="390" height="270" font-family="Inter"><line x1="28.0" y1="14.0" x2="28.0" y2="262.0" stroke="#D9DEEA" stroke-width="5"/><line x1="10.0" y1="263.0" x2="330.0" y2="263.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="28.0" y1="60.0" x2="162.0" y2="60.0" stroke="#0A0F1F" stroke-width="2"/><rect x="163" y="34" width="14" height="86" fill="#C9A2E8"/><path d="M163 14V122L168 130V154H172V130L177 122V14" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><line x1="163.0" y1="34.0" x2="170.0" y2="34.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="42.0" x2="167.0" y2="42.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="50.0" x2="167.0" y2="50.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="58.0" x2="170.0" y2="58.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="66.0" x2="167.0" y2="66.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="74.0" x2="167.0" y2="74.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="82.0" x2="170.0" y2="82.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="90.0" x2="167.0" y2="90.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="98.0" x2="167.0" y2="98.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="106.0" x2="170.0" y2="106.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="114.0" x2="167.0" y2="114.0" stroke="#0A0F1F" stroke-width="1"/><rect x="161.0" y="133.0" width="18.0" height="6.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><rect x="124" y="196" width="92" height="40" fill="#EAF3FF"/><path d="M124 170V236H216V170" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><rect x="161" y="229" width="18" height="5" rx="2.5" fill="#FF5A4E"/><rect x="116.0" y="238.0" width="108.0" height="24.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="208.0" cy="250.0" r="4.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><rect x="138.0" y="156.0" width="11.0" height="62.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><rect x="138.0" y="208.0" width="11.0" height="10.0" fill="#9FB4D8" stroke="#0A0F1F" stroke-width="1.7"/><path d="M143.5 156V146Q143.5 136 130 136H112V150" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><rect x="74.0" y="150.0" width="44.0" height="30.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="96.0" y="170.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">pH</text><text x="120.0" y="196.0" fill="#0A0F1F" font-size="11.5" text-anchor="end" font-weight="600">pH-mètre</text><text x="252.0" y="28.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">burette graduée</text><line x1="178.0" y1="24.0" x2="246.0" y2="24.0" stroke="#C9CFDF" stroke-width="1.2"/><text x="252.0" y="88.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">solution titrante</text><line x1="178.0" y1="84.0" x2="246.0" y2="84.0" stroke="#C9CFDF" stroke-width="1.2"/><text x="252.0" y="184.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">becher</text><line x1="217.0" y1="180.0" x2="246.0" y2="180.0" stroke="#C9CFDF" stroke-width="1.2"/><text x="252.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">solution à titrer</text><line x1="200.0" y1="216.0" x2="246.0" y2="216.0" stroke="#C9CFDF" stroke-width="1.2"/><text x="252.0" y="254.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">agitateur magnétique</text><line x1="225.0" y1="250.0" x2="246.0" y2="250.0" stroke="#C9CFDF" stroke-width="1.2"/></svg></figure>


::: prop
On mesure le pH après chaque ajout. La courbe présente un **saut de pH** : l’équivalence E se trouve dans ce saut.
:::

<figure class="fig"><svg viewBox="0 0 420 254" width="420" height="254" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="70.0" y1="34.0" x2="70.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="70.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="106.0" y1="34.0" x2="106.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="142.0" y1="34.0" x2="142.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="142.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="178.0" y1="34.0" x2="178.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="214.0" y1="34.0" x2="214.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="250.0" y1="34.0" x2="250.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">12</text><line x1="286.0" y1="34.0" x2="286.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="286.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">14</text><line x1="322.0" y1="34.0" x2="322.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">16</text><line x1="358.0" y1="34.0" x2="358.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="358.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">18</text><line x1="394.0" y1="34.0" x2="394.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="34.0" y1="214.0" x2="394.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="218.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="188.3" x2="394.0" y2="188.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="192.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="162.6" x2="394.0" y2="162.6" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="166.6" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="136.9" x2="394.0" y2="136.9" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="140.9" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="111.1" x2="394.0" y2="111.1" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="115.1" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">8</text><line x1="34.0" y1="85.4" x2="394.0" y2="85.4" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="89.4" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">10</text><line x1="34.0" y1="59.7" x2="394.0" y2="59.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="63.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">12</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">14</text><line x1="34.0" y1="214.0" x2="405.0" y2="214.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,214.0 401.6,211.1 401.6,216.9" fill="#0A0F1F"/><line x1="34.0" y1="214.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">pH</text><text x="404.0" y="247.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">volume versé (mL)</text><path d="M34.0 176.7L35.8 174.5L37.6 172.5L39.4 170.9L41.2 169.5L43.0 168.4L44.8 167.4L46.6 166.5L48.4 165.8L50.2 165.1L52.0 164.5L53.8 163.9L55.6 163.3L57.4 162.8L59.2 162.4L61.0 161.9L62.8 161.5L64.6 161.1L66.4 160.7L68.2 160.4L70.0 160.0L71.8 159.7L73.6 159.3L75.4 159.0L77.2 158.7L79.0 158.4L80.8 158.1L82.6 157.8L84.4 157.5L86.2 157.3L88.0 157.0L89.8 156.7L91.6 156.5L93.4 156.2L95.2 156.0L97.0 155.7L98.8 155.5L100.6 155.2L102.4 155.0L104.2 154.8L106.0 154.5L107.8 154.3L109.6 154.1L111.4 153.9L113.2 153.6L115.0 153.4L116.8 153.2L118.6 153.0L120.4 152.7L122.2 152.5L124.0 152.3L125.8 152.1L127.6 151.8L129.4 151.6L131.2 151.4L133.0 151.2L134.8 150.9L136.6 150.7L138.4 150.5L140.2 150.2L142.0 150.0L143.8 149.8L145.6 149.5L147.4 149.3L149.2 149.1L151.0 148.8L152.8 148.6L154.6 148.3L156.4 148.1L158.2 147.8L160.0 147.6L161.8 147.3L163.6 147.0L165.4 146.7L167.2 146.4L169.0 146.1L170.8 145.8L172.6 145.5L174.4 145.2L176.2 144.9L178.0 144.5L179.8 144.2L181.6 143.8L183.4 143.4L185.2 143.0L187.0 142.6L188.8 142.1L190.6 141.7L192.4 141.2L194.2 140.6L196.0 140.0L197.8 139.4L199.6 138.6L201.4 137.8L203.2 136.9L205.0 135.8L206.8 134.5L208.6 132.9L210.4 130.6L212.2 126.6L214.0 101.5L215.8 76.5L217.6 72.6L219.4 70.4L221.2 68.8L223.0 67.6L224.8 66.6L226.6 65.8L228.4 65.0L230.2 64.4L232.0 63.9L233.8 63.4L235.6 62.9L237.4 62.5L239.2 62.1L241.0 61.7L242.8 61.4L244.6 61.1L246.4 60.8L248.2 60.5L250.0 60.2L251.8 60.0L253.6 59.8L255.4 59.5L257.2 59.3L259.0 59.1L260.8 58.9L262.6 58.7L264.4 58.6L266.2 58.4L268.0 58.2L269.8 58.1L271.6 57.9L273.4 57.8L275.2 57.6L277.0 57.5L278.8 57.4L280.6 57.2L282.4 57.1L284.2 57.0L286.0 56.9L287.8 56.7L289.6 56.6L291.4 56.5L293.2 56.4L295.0 56.3L296.8 56.2L298.6 56.1L300.4 56.0L302.2 55.9L304.0 55.8L305.8 55.8L307.6 55.7L309.4 55.6L311.2 55.5L313.0 55.4L314.8 55.3L316.6 55.3L318.4 55.2L320.2 55.1L322.0 55.0L323.8 55.0L325.6 54.9L327.4 54.8L329.2 54.8L331.0 54.7L332.8 54.6L334.6 54.6L336.4 54.5L338.2 54.5L340.0 54.4L341.8 54.3L343.6 54.3L345.4 54.2L347.2 54.2L349.0 54.1L350.8 54.1L352.6 54.0L354.4 54.0L356.2 53.9L358.0 53.9L359.8 53.8L361.6 53.8L363.4 53.7L365.2 53.7L367.0 53.6L368.8 53.6L370.6 53.5L372.4 53.5L374.2 53.4L376.0 53.4L377.8 53.3L379.6 53.3L381.4 53.3L383.2 53.2L385.0 53.2L386.8 53.1L388.6 53.1L390.4 53.1L392.2 53.0L394.0 53.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M214.0 214.0L214.0 102.1" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="226.6" y="109.9" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="224.8" y="205.0" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">10,0 mL</text></svg><figcaption>Titrage d’un acide faible par la soude : le volume équivalent est 10,0 mL.</figcaption></figure>


::: methode Repérer l’équivalence
- **Méthode des tangentes** : on trace deux tangentes parallèles de part et d’autre du saut, puis la droite parallèle située à égale distance des deux. Elle coupe la courbe au point E.
- **Méthode de la dérivée** : le volume équivalent est l’abscisse de l’**extremum** de la courbe $\dfrac{\text{dpH}}{\text{d}V}$ (un maximum si le pH augmente, un minimum s’il diminue).
:::

### 4. Titrage avec suivi conductimétrique

::: prop
On mesure la conductivité $\sigma$ après chaque ajout. La courbe est formée de **deux portions de droite** ; l’équivalence est à leur **intersection**.
:::

::: exemple Acide chlorhydrique titré par la soude
Réaction support : $\ce{H3O+ + HO- -> 2 H2O}$. Les ions $\ce{Cl-}$ et $\ce{Na+}$ sont spectateurs.

| Ion | Avant l’équivalence | Après l’équivalence |
|---|---|---|
| **$\ce{H3O+}$** (très conducteur) | diminue | $\approx 0$ |
| **$\ce{HO-}$** (très conducteur) | $\approx 0$ | augmente |
| **$\ce{Na+}$** | augmente | augmente |
| **$\ce{Cl-}$** | constant | constant |
| **Conductivité** | **diminue** | **augmente** |

Avant l’équivalence, chaque ion $\ce{H3O+}$ consommé est remplacé par un ion $\ce{Na+}$, bien moins conducteur : la pente est négative. Après, on ajoute des ions $\ce{Na+}$ et $\ce{HO-}$ : la pente est positive.
:::

<figure class="fig"><svg viewBox="0 0 420 214" width="420" height="214" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="70.0" y1="34.0" x2="70.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="70.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="106.0" y1="34.0" x2="106.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="142.0" y1="34.0" x2="142.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="142.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="178.0" y1="34.0" x2="178.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="214.0" y1="34.0" x2="214.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="250.0" y1="34.0" x2="250.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">12</text><line x1="286.0" y1="34.0" x2="286.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="286.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">14</text><line x1="322.0" y1="34.0" x2="322.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">16</text><line x1="358.0" y1="34.0" x2="358.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="358.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">18</text><line x1="394.0" y1="34.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="34.0" y1="174.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="178.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="146.0" x2="394.0" y2="146.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="150.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="118.0" x2="394.0" y2="118.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="122.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="90.0" x2="394.0" y2="90.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="94.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="62.0" x2="394.0" y2="62.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="66.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">5</text><line x1="34.0" y1="174.0" x2="405.0" y2="174.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,174.0 401.6,171.1 401.6,176.9" fill="#0A0F1F"/><line x1="34.0" y1="174.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">σ (S·m⁻¹)</text><text x="404.0" y="207.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">volume versé (mL)</text><path d="M34.0 54.7L214.0 138.7" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M214.0 138.7L394.0 69.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M214.0 174.0L214.0 138.7" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="214.0" y="120.8" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">E</text></svg></figure>


::: attention
Pour obtenir des segments de droite, on ajoute au départ un **grand volume d’eau distillée** : la dilution due aux ajouts est alors négligeable. Cette eau ne change pas les quantités de matière, donc pas le volume équivalent.
:::

### 5. Composition du système

::: methode
Pour un volume versé $V$, la réaction $\ce{AH + HO- -> A- + H2O}$ est totale.
- **Avant l’équivalence** ($V < V_E$) : $\ce{HO-}$ est limitant. $n(\ce{AH}) = c_A V_A - c_B V$ et $n(\ce{A-}) = c_B V$.
- **À l’équivalence** : $n(\ce{AH}) \approx 0$ et $n(\ce{A-}) = c_A V_A$.
- **Après** ($V > V_E$) : $\ce{AH}$ a disparu. $n(\ce{A-}) = c_A V_A$ et $n(\ce{HO-}) = c_B (V - V_E)$.
:::

::: exemple Avec Python
Quantités de matière, en mmol, pour $c_A V_A = 1{,}0$ mmol et $c_B = 0{,}10$ mol·L⁻¹.

```
import matplotlib.pyplot as plt
cb, na, ve = 0.10, 1.0, 10.0
volume = list(range(0, 21))
acide, base, ho = [], [], []
for V in volume:
    if V <= ve:
        acide.append(na - cb*V)
        base.append(cb*V)
        ho.append(0)
    else:
        acide.append(0)
        base.append(na)
        ho.append(cb*(V - ve))
plt.plot(volume, acide, label="AH")
plt.plot(volume, base, label="A-")
plt.plot(volume, ho, label="HO-")
plt.legend()
plt.show()
```

Les courbes changent de pente au volume équivalent, $10{,}0$ mL.
:::

## Exercices

*Conductivités ioniques molaires, en mS·m²·mol⁻¹ : <span style="white-space:nowrap">$\ce{H3O+}$ : 35,0</span> ; <span style="white-space:nowrap">$\ce{HO-}$ : 19,9</span> ; <span style="white-space:nowrap">$\ce{Na+}$ : 5,0</span> ; <span style="white-space:nowrap">$\ce{Cl-}$ : 7,6</span> ; <span style="white-space:nowrap">$\ce{Ag+}$ : 6,2</span> ; <span style="white-space:nowrap">$\ce{NO3-}$ : 7,1</span> ; <span style="white-space:nowrap">$\ce{CH3COO-}$ : 4,1</span>.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Sur une courbe pH-métrique, l’équivalence se trouve dans le … de pH.
2. Sur une courbe conductimétrique, l’équivalence est à l’… des deux droites.
3. Avant l’équivalence, le réactif limitant est le réactif …
4. Le titre massique est le quotient de la masse de … par la masse de solution.

::: corrige
1. saut
2. intersection
3. titrant
4. soluté
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. À l’équivalence d’un titrage, le pH vaut toujours $7$.
2. Ajouter de l’eau distillée dans le becher ne change pas le volume équivalent.
3. Un titrage conductimétrique est possible même sans aucun ion dans le becher ni dans la burette.
4. Une solution de densité $1{,}20$ a une masse volumique de $1\,200$ g·L⁻¹.

::: corrige
1. **Faux.** Il vaut $7$ (à 25 °C) pour un acide fort titré par une base forte, mais plus de $7$ pour un acide faible comme l’acide éthanoïque.
2. **Vrai.** La quantité de matière titrée ne change pas.
3. **Faux.** La conductivité doit varier : il faut donc des **ions**.
4. **Vrai.**
:::

#### Exercice Le montage {Échauffement}
Voici un montage de titrage.

<figure class="fig"><svg viewBox="0 0 390 270" width="390" height="270" font-family="Inter"><line x1="28.0" y1="14.0" x2="28.0" y2="262.0" stroke="#D9DEEA" stroke-width="5"/><line x1="10.0" y1="263.0" x2="330.0" y2="263.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="28.0" y1="60.0" x2="162.0" y2="60.0" stroke="#0A0F1F" stroke-width="2"/><rect x="163" y="34" width="14" height="86" fill="#C9A2E8"/><path d="M163 14V122L168 130V154H172V130L177 122V14" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><line x1="163.0" y1="34.0" x2="170.0" y2="34.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="42.0" x2="167.0" y2="42.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="50.0" x2="167.0" y2="50.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="58.0" x2="170.0" y2="58.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="66.0" x2="167.0" y2="66.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="74.0" x2="167.0" y2="74.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="82.0" x2="170.0" y2="82.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="90.0" x2="167.0" y2="90.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="98.0" x2="167.0" y2="98.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="106.0" x2="170.0" y2="106.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="114.0" x2="167.0" y2="114.0" stroke="#0A0F1F" stroke-width="1"/><rect x="161.0" y="133.0" width="18.0" height="6.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><rect x="124" y="196" width="92" height="40" fill="#EAF3FF"/><path d="M124 170V236H216V170" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><rect x="161" y="229" width="18" height="5" rx="2.5" fill="#FF5A4E"/><rect x="116.0" y="238.0" width="108.0" height="24.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="208.0" cy="250.0" r="4.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><rect x="138.0" y="156.0" width="11.0" height="62.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><rect x="138.0" y="208.0" width="11.0" height="10.0" fill="#9FB4D8" stroke="#0A0F1F" stroke-width="1.7"/><path d="M143.5 156V146Q143.5 136 130 136H112V150" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><rect x="74.0" y="150.0" width="44.0" height="30.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="96.0" y="170.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">σ</text><text x="120.0" y="196.0" fill="#0A0F1F" font-size="11.5" text-anchor="end" font-weight="600">conductimètre</text><text x="252.0" y="28.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">1</text><line x1="178.0" y1="24.0" x2="246.0" y2="24.0" stroke="#C9CFDF" stroke-width="1.2"/><text x="252.0" y="88.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">2</text><line x1="178.0" y1="84.0" x2="246.0" y2="84.0" stroke="#C9CFDF" stroke-width="1.2"/><text x="252.0" y="184.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">3</text><line x1="217.0" y1="180.0" x2="246.0" y2="180.0" stroke="#C9CFDF" stroke-width="1.2"/><text x="252.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">4</text><line x1="200.0" y1="216.0" x2="246.0" y2="216.0" stroke="#C9CFDF" stroke-width="1.2"/><text x="252.0" y="254.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">5</text><line x1="225.0" y1="250.0" x2="246.0" y2="250.0" stroke="#C9CFDF" stroke-width="1.2"/></svg></figure>


1. Nommer les éléments numérotés de 1 à 5.
2. S’agit-il d’un suivi pH-métrique ou conductimétrique ? Justifier.

::: corrige
1. 1 : burette graduée. 2 : solution titrante. 3 : becher. 4 : solution à titrer. 5 : agitateur magnétique.
2. Conductimétrique : l’appareil est un conductimètre, il mesure $\sigma$.
:::

#### Exercice Une solution commerciale
Une solution commerciale d’ammoniac $\ce{NH3}$ a pour titre massique $28$ % et pour densité $0{,}90$. ($M = 17{,}0$ g·mol⁻¹)
1. Calculer la masse d’un litre de solution.
2. Calculer la masse d’ammoniac contenue dans ce litre.
3. En déduire la concentration en quantité de matière.

::: corrige
1. $0{,}90 \times 1\,000 = 900$ g.
2. $0{,}28 \times 900 = 252$ g.
3. $\dfrac{252}{17{,}0} \approx 14{,}8$ : environ $15$ mol·L⁻¹.
:::

### Niveau 2 · Appliquer

#### Exercice Lire une courbe pH-métrique
On titre $10{,}0$ mL d’acide chlorhydrique par de la soude à $0{,}050$ mol·L⁻¹.

<figure class="fig"><svg viewBox="0 0 420 254" width="420" height="254" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="70.0" y1="34.0" x2="70.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="70.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="106.0" y1="34.0" x2="106.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="142.0" y1="34.0" x2="142.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="142.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="178.0" y1="34.0" x2="178.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="214.0" y1="34.0" x2="214.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="250.0" y1="34.0" x2="250.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">12</text><line x1="286.0" y1="34.0" x2="286.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="286.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">14</text><line x1="322.0" y1="34.0" x2="322.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">16</text><line x1="358.0" y1="34.0" x2="358.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="358.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">18</text><line x1="394.0" y1="34.0" x2="394.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="34.0" y1="214.0" x2="394.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="218.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="188.3" x2="394.0" y2="188.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="192.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="162.6" x2="394.0" y2="162.6" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="166.6" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="136.9" x2="394.0" y2="136.9" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="140.9" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="111.1" x2="394.0" y2="111.1" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="115.1" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">8</text><line x1="34.0" y1="85.4" x2="394.0" y2="85.4" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="89.4" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">10</text><line x1="34.0" y1="59.7" x2="394.0" y2="59.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="63.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">12</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">14</text><line x1="34.0" y1="214.0" x2="405.0" y2="214.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,214.0 401.6,211.1 401.6,216.9" fill="#0A0F1F"/><line x1="34.0" y1="214.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">pH</text><text x="404.0" y="247.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">volume versé (mL)</text><path d="M34.0 196.0L35.8 195.9L37.6 195.8L39.4 195.6L41.2 195.5L43.0 195.4L44.8 195.3L46.6 195.1L48.4 195.0L50.2 194.9L52.0 194.7L53.8 194.6L55.6 194.5L57.4 194.4L59.2 194.2L61.0 194.1L62.8 194.0L64.6 193.8L66.4 193.7L68.2 193.5L70.0 193.4L71.8 193.3L73.6 193.1L75.4 193.0L77.2 192.8L79.0 192.7L80.8 192.5L82.6 192.4L84.4 192.2L86.2 192.1L88.0 191.9L89.8 191.8L91.6 191.6L93.4 191.5L95.2 191.3L97.0 191.1L98.8 191.0L100.6 190.8L102.4 190.6L104.2 190.5L106.0 190.3L107.8 190.1L109.6 189.9L111.4 189.7L113.2 189.5L115.0 189.3L116.8 189.1L118.6 188.9L120.4 188.7L122.2 188.5L124.0 188.3L125.8 188.1L127.6 187.8L129.4 187.6L131.2 187.3L133.0 187.1L134.8 186.8L136.6 186.5L138.4 186.3L140.2 186.0L142.0 185.7L143.8 185.3L145.6 185.0L147.4 184.7L149.2 184.3L151.0 183.9L152.8 183.5L154.6 183.0L156.4 182.5L158.2 182.0L160.0 181.5L161.8 180.8L163.6 180.1L165.4 179.4L167.2 178.5L169.0 177.4L170.8 176.1L172.6 174.5L174.4 172.2L176.2 168.3L178.0 124.0L179.8 79.8L181.6 75.9L183.4 73.7L185.2 72.1L187.0 70.9L188.8 69.9L190.6 69.1L192.4 68.4L194.2 67.7L196.0 67.2L197.8 66.7L199.6 66.2L201.4 65.8L203.2 65.4L205.0 65.0L206.8 64.7L208.6 64.4L210.4 64.1L212.2 63.8L214.0 63.6L215.8 63.3L217.6 63.1L219.4 62.9L221.2 62.7L223.0 62.5L224.8 62.3L226.6 62.1L228.4 61.9L230.2 61.8L232.0 61.6L233.8 61.4L235.6 61.3L237.4 61.1L239.2 61.0L241.0 60.9L242.8 60.7L244.6 60.6L246.4 60.5L248.2 60.4L250.0 60.2L251.8 60.1L253.6 60.0L255.4 59.9L257.2 59.8L259.0 59.7L260.8 59.6L262.6 59.5L264.4 59.4L266.2 59.3L268.0 59.2L269.8 59.2L271.6 59.1L273.4 59.0L275.2 58.9L277.0 58.8L278.8 58.8L280.6 58.7L282.4 58.6L284.2 58.5L286.0 58.5L287.8 58.4L289.6 58.3L291.4 58.3L293.2 58.2L295.0 58.1L296.8 58.1L298.6 58.0L300.4 58.0L302.2 57.9L304.0 57.8L305.8 57.8L307.6 57.7L309.4 57.7L311.2 57.6L313.0 57.6L314.8 57.5L316.6 57.5L318.4 57.4L320.2 57.4L322.0 57.3L323.8 57.3L325.6 57.2L327.4 57.2L329.2 57.1L331.0 57.1L332.8 57.0L334.6 57.0L336.4 56.9L338.2 56.9L340.0 56.9L341.8 56.8L343.6 56.8L345.4 56.7L347.2 56.7L349.0 56.7L350.8 56.6L352.6 56.6L354.4 56.5L356.2 56.5L358.0 56.5L359.8 56.4L361.6 56.4L363.4 56.4L365.2 56.3L367.0 56.3L368.8 56.3L370.6 56.2L372.4 56.2L374.2 56.2L376.0 56.1L377.8 56.1L379.6 56.1L381.4 56.0L383.2 56.0L385.0 56.0L386.8 56.0L388.6 55.9L390.4 55.9L392.2 55.9L394.0 55.8" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. Écrire l’équation de la réaction support.
2. Lire le volume équivalent et le pH à l’équivalence.
3. Calculer la concentration de l’acide.

::: corrige
1. $\ce{H3O+ + HO- -> 2 H2O}$
2. Le milieu du saut est à $V_E = 8{,}0$ mL, pour un pH de $7$.
3. $c_A = \dfrac{c_B \times V_E}{V_A} = \dfrac{0{,}050 \times 8{,}0}{10{,}0} = 0{,}040$ mol·L⁻¹.
:::

#### Exercice Lire une courbe conductimétrique
On titre $100$ mL d’une solution diluée d’acide chlorhydrique par de la soude à $0{,}10$ mol·L⁻¹.

<figure class="fig"><svg viewBox="0 0 420 234" width="420" height="234" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="70.0" y1="34.0" x2="70.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="70.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="106.0" y1="34.0" x2="106.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="142.0" y1="34.0" x2="142.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="142.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="178.0" y1="34.0" x2="178.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="214.0" y1="34.0" x2="214.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="250.0" y1="34.0" x2="250.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">12</text><line x1="286.0" y1="34.0" x2="286.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="286.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">14</text><line x1="322.0" y1="34.0" x2="322.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">16</text><line x1="358.0" y1="34.0" x2="358.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="358.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">18</text><line x1="394.0" y1="34.0" x2="394.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="34.0" y1="194.0" x2="394.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="198.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="167.3" x2="394.0" y2="167.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="171.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">100</text><line x1="34.0" y1="140.7" x2="394.0" y2="140.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="144.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">200</text><line x1="34.0" y1="114.0" x2="394.0" y2="114.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="118.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">300</text><line x1="34.0" y1="87.3" x2="394.0" y2="87.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="91.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">400</text><line x1="34.0" y1="60.7" x2="394.0" y2="60.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="64.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">500</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">600</text><line x1="34.0" y1="194.0" x2="405.0" y2="194.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,194.0 401.6,191.1 401.6,196.9" fill="#0A0F1F"/><line x1="34.0" y1="194.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">σ (mS·m⁻¹)</text><text x="404.0" y="227.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">volume versé (mL)</text><circle cx="34.0" cy="57.7" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="70.0" cy="73.7" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="106.0" cy="89.7" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="142.0" cy="105.7" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="178.0" cy="121.7" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="214.0" cy="137.7" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="286.0" cy="140.4" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="322.0" cy="127.1" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="358.0" cy="113.8" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="394.0" cy="100.6" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><path d="M34.0 57.7L250.0 153.7" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M250.0 153.7L394.0 100.6" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. Lire le volume équivalent.
2. Pourquoi la conductivité diminue-t-elle avant l’équivalence ?
3. Pourquoi augmente-t-elle après ?
4. Calculer la concentration de la solution titrée.

::: corrige
1. $V_E = 12$ mL (intersection des deux droites).
2. Les ions $\ce{H3O+}$ ($35{,}0$ mS·m²·mol⁻¹) sont remplacés par des ions $\ce{Na+}$ ($5{,}0$ mS·m²·mol⁻¹), moins conducteurs.
3. On ajoute des ions $\ce{Na+}$ et $\ce{HO-}$ qui ne sont plus consommés.
4. $c_A = \dfrac{0{,}10 \times 12}{100} = 0{,}012$ mol·L⁻¹.
:::

#### Exercice Préparer une solution diluée
On dispose d’un acide chlorhydrique de titre massique $37$ % et de densité $1{,}19$. On veut préparer $500$ mL de solution à $0{,}10$ mol·L⁻¹. ($M(\ce{HCl}) = 36{,}5$ g·mol⁻¹)
1. Calculer la concentration de la solution commerciale.
2. Calculer le volume à prélever.
3. Décrire le protocole en citant la verrerie et les précautions.

::: corrige
1. $c_0 = \dfrac{0{,}37 \times 1{,}19 \times 1\,000}{36{,}5} \approx 12{,}1$ mol·L⁻¹.
2. $V_0 = \dfrac{0{,}10 \times 500}{12{,}1} \approx 4{,}1$ mL.
3. Sous la hotte, avec des gants et des lunettes, prélever $4{,}1$ mL avec une pipette graduée ; verser dans une fiole jaugée de $500$ mL contenant déjà de l’eau distillée ; agiter ; compléter jusqu’au trait de jauge ; boucher et homogénéiser. On verse toujours l’acide **dans** l’eau.
:::

#### Exercice Composition du mélange
On titre $20{,}0$ mL d’acide éthanoïque à $0{,}050$ mol·L⁻¹ par de la soude à $0{,}10$ mol·L⁻¹.
1. Écrire l’équation support et calculer le volume équivalent.
2. Déterminer les quantités de matière de $\ce{CH3COOH}$, $\ce{CH3COO-}$ et $\ce{HO-}$ pour $V = 4{,}0$ mL.
3. Même question pour $V = 12{,}0$ mL.

::: corrige
1. $\ce{CH3COOH + HO- -> CH3COO- + H2O}$ ; $V_E = \dfrac{0{,}050 \times 20{,}0}{0{,}10} = 10{,}0$ mL.
2. On a versé $0{,}40$ mmol de $\ce{HO-}$, entièrement consommé. $n(\ce{CH3COOH}) = 1{,}0 - 0{,}40 = 0{,}60$ mmol ; $n(\ce{CH3COO-}) = 0{,}40$ mmol ; $n(\ce{HO-}) \approx 0$.
3. $n(\ce{CH3COOH}) \approx 0$ ; $n(\ce{CH3COO-}) = 1{,}0$ mmol ; $n(\ce{HO-}) = 0{,}10 \times (12{,}0 - 10{,}0) = 0{,}20$ mmol.
:::

### Niveau 3 · Approfondir

#### Exercice Prévoir l’allure d’une courbe
On titre une solution de chlorure de sodium $(\ce{Na+}, \ce{Cl-})$ par une solution de nitrate d’argent $(\ce{Ag+}, \ce{NO3-})$. La réaction support est $\ce{Ag+ + Cl- -> AgCl}$ ; $\ce{AgCl}$ est un solide.
1. Quels ions sont spectateurs ?
2. Avant l’équivalence, quel ion disparaît ? Par quel ion est-il remplacé ? Comparer leurs conductivités ioniques molaires.
3. En déduire que la conductivité varie peu avant l’équivalence.
4. Comment évolue-t-elle après l’équivalence ?

::: corrige
1. $\ce{Na+}$ et $\ce{NO3-}$.
2. $\ce{Cl-}$ ($7{,}6$) disparaît et $\ce{NO3-}$ ($7{,}1$) arrive : les valeurs sont proches.
3. La conductivité diminue très légèrement : la pente est faible et négative.
4. Les ions $\ce{Ag+}$ et $\ce{NO3-}$ s’accumulent : elle augmente nettement.
:::

#### Exercice Utiliser la dérivée
Voici un extrait des mesures d’un titrage pH-métrique.

| $V$ (mL) | 14,0 | 14,5 | 15,0 | 15,5 | 16,0 | 16,5 |
|---|---|---|---|---|---|---|
| **pH** | 6,3 | 6,7 | 7,6 | 10,4 | 11,2 | 11,5 |

1. Calculer $\dfrac{\Delta\text{pH}}{\Delta V}$ pour chacun des cinq intervalles.
2. Dans quel intervalle se trouve l’équivalence ?
3. Donner une estimation de $V_E$ au milieu de cet intervalle.
4. Comment améliorer la précision ?

::: corrige
1. $\dfrac{0{,}4}{0{,}5} = 0{,}8$ ; $\dfrac{0{,}9}{0{,}5} = 1{,}8$ ; $\dfrac{2{,}8}{0{,}5} = 5{,}6$ ; $\dfrac{0{,}8}{0{,}5} = 1{,}6$ ; $\dfrac{0{,}3}{0{,}5} = 0{,}6$ (en mL⁻¹).
2. Entre $15{,}0$ et $15{,}5$ mL : le rapport y est maximal.
3. $V_E \approx 15{,}25$ mL.
4. En versant la solution titrante par plus petits volumes (par exemple $0{,}1$ mL) autour de l’équivalence.
:::

#### Exercice Le degré d’acidité d’un vinaigre
Le degré d’acidité d’un vinaigre est la masse, en grammes, d’acide éthanoïque dans $100$ g de vinaigre. On dilue le vinaigre $10$ fois, puis on titre $10{,}0$ mL de solution diluée par de la soude à $0{,}100$ mol·L⁻¹ : $V_E = 13{,}5$ mL. Le vinaigre a pour densité $1{,}01$. ($M(\ce{CH3COOH}) = 60{,}0$ g·mol⁻¹)
1. Écrire l’équation de la réaction support.
2. Calculer la concentration en acide de la solution diluée, puis du vinaigre.
3. Calculer la masse d’acide éthanoïque dans un litre de vinaigre.
4. En déduire le degré d’acidité.

::: corrige
1. $\ce{CH3COOH + HO- -> CH3COO- + H2O}$
2. $\dfrac{0{,}100 \times 13{,}5}{10{,}0} = 0{,}135$ mol·L⁻¹, donc $1{,}35$ mol·L⁻¹ pour le vinaigre.
3. $1{,}35 \times 60{,}0 = 81{,}0$ g.
4. Un litre de vinaigre pèse $1\,010$ g : $\dfrac{81{,}0}{1\,010} \approx 0{,}080$. Le degré d’acidité est environ $8{,}0$°.
:::

### Niveau 4 · Problèmes

#### Exercice Titrer une base par un acide
Un produit nettoyant contient de l’ammoniac. On titre $20{,}0$ mL de produit dilué $50$ fois par de l’acide chlorhydrique à $0{,}100$ mol·L⁻¹.

<figure class="fig"><svg viewBox="0 0 420 254" width="420" height="254" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="70.0" y1="34.0" x2="70.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="70.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="106.0" y1="34.0" x2="106.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="142.0" y1="34.0" x2="142.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="142.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="178.0" y1="34.0" x2="178.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="214.0" y1="34.0" x2="214.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="250.0" y1="34.0" x2="250.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">12</text><line x1="286.0" y1="34.0" x2="286.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="286.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">14</text><line x1="322.0" y1="34.0" x2="322.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">16</text><line x1="358.0" y1="34.0" x2="358.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="358.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">18</text><line x1="394.0" y1="34.0" x2="394.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="34.0" y1="214.0" x2="394.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="218.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="188.3" x2="394.0" y2="188.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="192.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="162.6" x2="394.0" y2="162.6" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="166.6" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="136.9" x2="394.0" y2="136.9" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="140.9" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="111.1" x2="394.0" y2="111.1" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="115.1" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">8</text><line x1="34.0" y1="85.4" x2="394.0" y2="85.4" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="89.4" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">10</text><line x1="34.0" y1="59.7" x2="394.0" y2="59.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="63.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">12</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">14</text><line x1="34.0" y1="214.0" x2="405.0" y2="214.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,214.0 401.6,211.1 401.6,216.9" fill="#0A0F1F"/><line x1="34.0" y1="214.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">pH</text><text x="404.0" y="247.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">volume versé (mL)</text><path d="M34.0 72.8L35.8 74.2L37.6 75.6L39.4 76.8L41.2 77.9L43.0 78.9L44.8 79.8L46.6 80.6L48.4 81.3L50.2 81.9L52.0 82.5L53.8 83.1L55.6 83.6L57.4 84.1L59.2 84.5L61.0 84.9L62.8 85.4L64.6 85.7L66.4 86.1L68.2 86.4L70.0 86.8L71.8 87.1L73.6 87.4L75.4 87.7L77.2 88.0L79.0 88.3L80.8 88.6L82.6 88.8L84.4 89.1L86.2 89.4L88.0 89.6L89.8 89.9L91.6 90.1L93.4 90.3L95.2 90.6L97.0 90.8L98.8 91.0L100.6 91.2L102.4 91.4L104.2 91.6L106.0 91.9L107.8 92.1L109.6 92.3L111.4 92.5L113.2 92.7L115.0 92.9L116.8 93.1L118.6 93.3L120.4 93.5L122.2 93.7L124.0 93.8L125.8 94.0L127.6 94.2L129.4 94.4L131.2 94.6L133.0 94.8L134.8 95.0L136.6 95.2L138.4 95.4L140.2 95.5L142.0 95.7L143.8 95.9L145.6 96.1L147.4 96.3L149.2 96.5L151.0 96.7L152.8 96.8L154.6 97.0L156.4 97.2L158.2 97.4L160.0 97.6L161.8 97.8L163.6 98.0L165.4 98.2L167.2 98.4L169.0 98.6L170.8 98.8L172.6 99.0L174.4 99.2L176.2 99.4L178.0 99.6L179.8 99.8L181.6 100.0L183.4 100.2L185.2 100.4L187.0 100.7L188.8 100.9L190.6 101.1L192.4 101.4L194.2 101.6L196.0 101.9L197.8 102.1L199.6 102.4L201.4 102.6L203.2 102.9L205.0 103.2L206.8 103.5L208.6 103.8L210.4 104.1L212.2 104.4L214.0 104.7L215.8 105.0L217.6 105.4L219.4 105.8L221.2 106.2L223.0 106.6L224.8 107.0L226.6 107.5L228.4 108.0L230.2 108.5L232.0 109.1L233.8 109.7L235.6 110.5L237.4 111.2L239.2 112.2L241.0 113.2L242.8 114.5L244.6 116.2L246.4 118.5L248.2 122.4L250.0 145.7L251.8 168.9L253.6 172.8L255.4 175.0L257.2 176.6L259.0 177.8L260.8 178.8L262.6 179.7L264.4 180.4L266.2 181.0L268.0 181.6L269.8 182.1L271.6 182.6L273.4 183.0L275.2 183.4L277.0 183.8L278.8 184.1L280.6 184.5L282.4 184.8L284.2 185.1L286.0 185.3L287.8 185.6L289.6 185.8L291.4 186.1L293.2 186.3L295.0 186.5L296.8 186.7L298.6 186.9L300.4 187.1L302.2 187.3L304.0 187.4L305.8 187.6L307.6 187.8L309.4 187.9L311.2 188.1L313.0 188.2L314.8 188.3L316.6 188.5L318.4 188.6L320.2 188.7L322.0 188.9L323.8 189.0L325.6 189.1L327.4 189.2L329.2 189.3L331.0 189.5L332.8 189.6L334.6 189.7L336.4 189.8L338.2 189.9L340.0 190.0L341.8 190.1L343.6 190.2L345.4 190.2L347.2 190.3L349.0 190.4L350.8 190.5L352.6 190.6L354.4 190.7L356.2 190.8L358.0 190.8L359.8 190.9L361.6 191.0L363.4 191.1L365.2 191.1L367.0 191.2L368.8 191.3L370.6 191.4L372.4 191.4L374.2 191.5L376.0 191.6L377.8 191.6L379.6 191.7L381.4 191.7L383.2 191.8L385.0 191.9L386.8 191.9L388.6 192.0L390.4 192.0L392.2 192.1L394.0 192.2" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. Pourquoi le pH diminue-t-il au cours du titrage ?
2. Écrire l’équation de la réaction support.
3. Lire le volume équivalent.
4. Calculer la concentration en ammoniac de la solution diluée, puis celle du produit.
5. Le pH à l’équivalence est-il supérieur, égal ou inférieur à $7$ ? Quelle espèce l’explique ?

::: corrige
1. On ajoute un acide à une solution basique.
2. $\ce{NH3 + H3O+ -> NH4+ + H2O}$
3. $V_E = 12{,}0$ mL.
4. $c = \dfrac{0{,}100 \times 12{,}0}{20{,}0} = 0{,}0600$ mol·L⁻¹ ; produit : $50 \times 0{,}0600 = 3{,}00$ mol·L⁻¹.
5. Inférieur à $7$ (environ $5$) : la solution contient alors l’acide $\ce{NH4+}$.
:::

#### Exercice L’aspirine d’un comprimé
On dissout un comprimé d’aspirine « $500$ mg » dans de l’eau pour obtenir $500{,}0$ mL de solution. On titre $100{,}0$ mL de cette solution par de la soude à $2{,}50 \times 10^{-2}$ mol·L⁻¹, avec un suivi conductimétrique. $V_E = 21{,}8$ mL. On note l’aspirine $\ce{AH}$. ($M = 180$ g·mol⁻¹)
1. Écrire l’équation de la réaction support.
2. Calculer la quantité de matière d’aspirine dans la prise d’essai, puis dans le comprimé.
3. En déduire la masse d’aspirine, puis l’écart relatif avec l’étiquette, arrondi à l’unité.
4. Avant l’équivalence, la conductivité augmente. Expliquer, sachant que l’acide $\ce{AH}$ réagit peu avec l’eau.

::: corrige
1. $\ce{AH + HO- -> A- + H2O}$
2. $2{,}50 \times 10^{-2} \times 21{,}8 \times 10^{-3} = 5{,}45 \times 10^{-4}$ mol ; comprimé : $5 \times 5{,}45 \times 10^{-4} = 2{,}73 \times 10^{-3}$ mol.
3. $2{,}725 \times 10^{-3} \times 180 \approx 0{,}491$ g, soit $491$ mg. Écart : $\dfrac{500 - 491}{500} \approx 0{,}02$, soit $2$ %.
4. L’acide $\ce{AH}$, moléculaire, ne conduit pas. En réagissant, il est remplacé par des ions $\ce{A-}$, et des ions $\ce{Na+}$ sont apportés : le nombre d’ions augmente.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
L’acide lactique, noté $\ce{AH}$, se forme dans le lait. On titre $20{,}0$ mL de lait par de la soude à $5{,}00 \times 10^{-2}$ mol·L⁻¹, avec un suivi pH-métrique. $V_E = 8{,}4$ mL. ($M = 90{,}0$ g·mol⁻¹)
1. Faire un schéma légendé du montage.
2. Écrire l’équation de la réaction support et donner ses qualités.
3. Définir l’équivalence et écrire la relation entre les quantités de matière.
4. Calculer la concentration en acide lactique, puis la concentration en masse.
5. Un lait est frais s’il contient moins de $1{,}8$ g·L⁻¹ d’acide lactique. Conclure.

::: corrige
1. Voir le schéma du cours : soude dans la burette, lait dans le becher avec la sonde du pH-mètre, agitateur magnétique.
2. $\ce{AH + HO- -> A- + H2O}$. Elle doit être totale, rapide et unique.
3. Les réactifs ont été introduits dans les proportions stœchiométriques : $n_i(\ce{AH}) = n_E(\ce{HO-})$.
4. $c = \dfrac{5{,}00 \times 10^{-2} \times 8{,}4}{20{,}0} = 2{,}1 \times 10^{-2}$ mol·L⁻¹ ; $2{,}1 \times 10^{-2} \times 90{,}0 \approx 1{,}9$ g·L⁻¹.
5. $1{,}9 > 1{,}8$ : le lait n’est plus frais.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Une lessive de soude a pour densité $1{,}33$. On la dilue $1\,000$ fois. On titre $100{,}0$ mL de solution diluée par de l’acide chlorhydrique à $0{,}100$ mol·L⁻¹ avec un suivi conductimétrique. $V_E = 10{,}0$ mL.
1. Écrire l’équation support.
2. Justifier le signe des deux pentes de la courbe $\sigma = f(V)$.
3. Calculer la concentration de la solution diluée, puis celle de la lessive.
4. En déduire le titre massique de la lessive en hydroxyde de sodium. ($M(\ce{NaOH}) = 40{,}0$ g·mol⁻¹)

::: corrige
1. $\ce{HO- + H3O+ -> 2 H2O}$
2. Avant l’équivalence, les ions $\ce{HO-}$ ($19{,}9$) sont remplacés par des ions $\ce{Cl-}$ ($7{,}6$), moins conducteurs : pente négative. Après, on ajoute $\ce{H3O+}$ et $\ce{Cl-}$ qui ne sont pas consommés : pente positive.
3. $\dfrac{0{,}100 \times 10{,}0}{100{,}0} = 0{,}0100$ mol·L⁻¹ ; lessive : $10{,}0$ mol·L⁻¹.
4. Un litre contient $10{,}0 \times 40{,}0 = 400$ g de $\ce{NaOH}$ et pèse $1\,330$ g : $w = \dfrac{400}{1\,330} \approx 0{,}30$, soit $30$ %.
:::

#### Exercice Défi : programmer un titrage {Approfondissement}
On titre $n_A = 2{,}0$ mmol d’un acide $\ce{AH}$ par de la soude à $c_B = 0{,}20$ mol·L⁻¹. Un élève écrit la fonction suivante, qui renvoie la quantité restante de $\ce{AH}$ en mmol, pour un volume $V$ en mL.

```
def reste(V):
    n = 2.0 - 0.20*V
    if n > 0:
        return n
    else:
        return 0
```

1. Calculer le volume équivalent.
2. Que renvoient `reste(4)` et `reste(15)` ?
3. Expliquer le rôle du test `if`.
4. Écrire une fonction `hydroxyde(V)` qui renvoie la quantité d’ions $\ce{HO-}$ présente dans le becher.

::: corrige
1. $V_E = \dfrac{2{,}0}{0{,}20} = 10$ mL.
2. `reste(4)` renvoie $2{,}0 - 0{,}80 = 1{,}2$ mmol. `reste(15)` renvoie $0$, car $2{,}0 - 3{,}0 < 0$.
3. Une quantité de matière ne peut pas être négative : après l’équivalence, l’acide a disparu.
4. Avant l’équivalence, il n’y a pas d’ions $\ce{HO-}$ ; après, on a $c_B (V - V_E)$.

```
def hydroxyde(V):
    n = 0.20*V - 2.0
    if n > 0:
        return n
    else:
        return 0
```
:::
