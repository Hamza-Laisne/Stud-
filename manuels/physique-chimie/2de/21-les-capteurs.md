---
titre: Les capteurs électriques
niveau: 2de
matiere: physique-chimie
numero: 21
objectifs: Citer des capteurs du quotidien | Tracer une courbe d’étalonnage | Utiliser une courbe d’étalonnage | Comprendre un montage avec microcontrôleur
---

## Le cours

### 1. Qu’est-ce qu’un capteur ?

::: def
Un **capteur électrique** transforme une **grandeur physique** (température, éclairement, pression…) en une **grandeur électrique** (tension, intensité ou résistance) facile à mesurer.
:::

| Objet | Grandeur mesurée | Capteur |
|---|---|---|
| Thermomètre électronique | température | thermistance |
| Éclairage automatique | éclairement | photorésistance |
| Pèse-personne | force | jauge de contrainte |
| Téléphone | éclairement, son, mouvement | capteur de lumière, microphone, accéléromètre |

### 2. Les capteurs résistifs

::: def
Un **capteur résistif** est un dipôle dont la **résistance varie** avec la grandeur à mesurer.
- **Thermistance** : sa résistance dépend de la **température**. Le plus souvent, elle **diminue** quand la température augmente (thermistance CTN).
- **Photorésistance** : sa résistance **diminue** quand l’**éclairement** augmente. L’éclairement se mesure en **lux** (lx).
:::

::: prop
À chaque instant, on obtient la résistance avec la loi d’Ohm : $R = \dfrac{U}{I}$. On peut aussi la mesurer directement avec un **ohmmètre**, le capteur étant débranché du circuit.
:::

### 3. La courbe d’étalonnage

::: def
La **courbe d’étalonnage** d’un capteur donne la grandeur électrique mesurée en fonction de la grandeur physique, pour des valeurs connues.
:::

::: methode Construire et utiliser une courbe d’étalonnage
1. Placer le capteur dans plusieurs situations où la grandeur est **connue** (par exemple, de l’eau à $10$ °C, $20$ °C, $30$ °C…).
2. Mesurer la résistance à chaque fois.
3. Placer les points et tracer la **courbe lissée**.
4. Pour une situation **inconnue** : mesurer $R$, la reporter sur l’axe vertical, puis lire la grandeur sur l’axe horizontal.
:::

<figure class="fig"><svg viewBox="0 0 390 274" width="390" height="274" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="250.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="100.0" y1="34.0" x2="100.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="100.0" y="250.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="166.0" y1="34.0" x2="166.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="166.0" y="250.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="232.0" y1="34.0" x2="232.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="232.0" y="250.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">30</text><line x1="298.0" y1="34.0" x2="298.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="298.0" y="250.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="364.0" y1="34.0" x2="364.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="364.0" y="250.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">50</text><line x1="34.0" y1="234.0" x2="364.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="238.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="211.8" x2="364.0" y2="211.8" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="215.8" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="189.6" x2="364.0" y2="189.6" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="193.6" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">8</text><line x1="34.0" y1="167.3" x2="364.0" y2="167.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="171.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">12</text><line x1="34.0" y1="145.1" x2="364.0" y2="145.1" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="149.1" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">16</text><line x1="34.0" y1="122.9" x2="364.0" y2="122.9" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="126.9" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">20</text><line x1="34.0" y1="100.7" x2="364.0" y2="100.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="104.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">24</text><line x1="34.0" y1="78.4" x2="364.0" y2="78.4" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="82.4" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">28</text><line x1="34.0" y1="56.2" x2="364.0" y2="56.2" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="60.2" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">32</text><line x1="34.0" y1="34.0" x2="364.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">36</text><line x1="34.0" y1="234.0" x2="375.0" y2="234.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="378.0,234.0 371.6,231.1 371.6,236.9" fill="#0A0F1F"/><line x1="34.0" y1="234.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">R (kΩ)</text><text x="374.0" y="267.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">température (°C)</text><path d="M34.0 47.2L40.6 56.8L47.2 65.9L53.8 74.4L60.4 82.4L67.0 90.0L73.6 97.1L80.2 103.9L86.8 110.2L93.4 116.2L100.0 121.9L106.6 127.3L113.2 132.4L119.8 137.2L126.4 141.7L133.0 146.0L139.6 150.1L146.2 153.9L152.8 157.6L159.4 161.1L166.0 164.4L172.6 167.5L179.2 170.4L185.8 173.2L192.4 175.9L199.0 178.4L205.6 180.9L212.2 183.1L218.8 185.3L225.4 187.4L232.0 189.3L238.6 191.2L245.2 193.0L251.8 194.7L258.4 196.3L265.0 197.9L271.6 199.3L278.2 200.7L284.8 202.1L291.4 203.3L298.0 204.5L304.6 205.7L311.2 206.8L317.8 207.9L324.4 208.9L331.0 209.8L337.6 210.8L344.2 211.6L350.8 212.5L357.4 213.3L364.0 214.1" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="34.0" cy="47.3" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="100.0" cy="121.8" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="166.0" cy="164.6" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="232.0" cy="189.6" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="298.0" cy="204.6" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="364.0" cy="214.0" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><path d="M34.0 145.1L132.0 145.1L132.0 234.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 4"/></svg><figcaption>Étalonnage d’une thermistance. Pour R = 16 kΩ, on lit environ 15 °C.</figcaption></figure>


### 4. Capteur et microcontrôleur

::: prop
Un **microcontrôleur** est une petite carte programmable. Il lit une tension, la convertit en **nombre**, calcule la grandeur physique, puis commande un appareil (afficheur, lampe, alarme).
:::

::: methode Le montage
Le microcontrôleur mesure une tension, pas une résistance. On place le capteur $R_{C}$ en série avec une résistance connue $R_{0}$, sous une tension $E$.
1. Le microcontrôleur mesure $U_{0}$, la tension aux bornes de $R_{0}$.
2. Loi d’Ohm : $I = \dfrac{U_{0}}{R_{0}}$.
3. Loi des mailles : $U_{C} = E - U_{0}$.
4. Loi d’Ohm : $R_{C} = \dfrac{U_{C}}{I}$.
5. La courbe d’étalonnage donne la grandeur physique.
:::

<figure class="fig"><svg viewBox="0 0 318 176" width="318" height="176" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="145.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="159.0" cy="34.0" r="14.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="159.0" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text x="159.0" y="14.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">E</text><line x1="173.0" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="98.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="98.3" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="117.3" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R<tspan dy="3" font-size="74%">C</tspan></text><line x1="136.3" y1="100.0" x2="181.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="181.7" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="200.7" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₀</text><line x1="219.7" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M170.7 100V140H187.7M213.7 140H230.7V100" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="200.7" cy="140.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="200.7" y="145.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="170.7" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="230.7" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="235.7" y="144.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">U₀</text></svg></figure>


## Exercices

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Un capteur transforme une grandeur physique en une grandeur …
2. La résistance d’une thermistance dépend de la …
3. La résistance d’une photorésistance dépend de l’…
4. On utilise un capteur grâce à sa courbe d’…

::: corrige
1. électrique
2. température
3. éclairement
4. étalonnage
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Un microphone est un capteur.
2. Quand l’éclairement augmente, la résistance d’une photorésistance augmente.
3. On étalonne un capteur avec des valeurs connues de la grandeur à mesurer.
4. Une ampoule est un capteur de lumière.

::: corrige
1. **Vrai** : il transforme un son en signal électrique.
2. **Faux.** Elle **diminue**.
3. **Vrai.**
4. **Faux.** Elle **émet** de la lumière, elle ne la mesure pas.
:::

#### Exercice Associer {Échauffement}
Associer chaque objet à la grandeur que mesure son capteur : température, éclairement, force, son.
1. un réfrigérateur qui se met en marche tout seul
2. un lampadaire qui s’allume à la tombée de la nuit
3. une balance de cuisine électronique
4. une enceinte commandée par la voix

::: corrige
1. La température.
2. L’éclairement.
3. La force (le poids).
4. Le son.
:::

#### Exercice Résistance d’un capteur {Échauffement}
1. Un capteur est traversé par un courant de $0{,}50$ mA sous une tension de $4{,}0$ V. Calculer sa résistance, en k$\Omega$.
2. Sous la même tension, l’intensité devient $2{,}0$ mA. Calculer la nouvelle résistance.
3. C’est une photorésistance. L’éclairement a-t-il augmenté ou diminué ?

::: corrige
1. $\dfrac{4{,}0}{0{,}50 \times 10^{-3}} = 8\,000$ : $8\,000\ \Omega$, soit $8{,}0$ k$\Omega$.
2. $\dfrac{4{,}0}{2{,}0 \times 10^{-3}} = 2\,000$ : $2{,}0$ k$\Omega$.
3. La résistance a diminué, donc l’éclairement a augmenté.
:::

### Niveau 2 · Courbes d’étalonnage

#### Exercice Lire une courbe {Échauffement}
Voici la courbe d’étalonnage d’une sonde de température. On mesure $R$ en ohms.

<figure class="fig"><svg viewBox="0 0 380 244" width="380" height="244" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="98.0" y1="34.0" x2="98.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="98.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="162.0" y1="34.0" x2="162.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="162.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="226.0" y1="34.0" x2="226.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="226.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">60</text><line x1="290.0" y1="34.0" x2="290.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="290.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">80</text><line x1="354.0" y1="34.0" x2="354.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="354.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">100</text><line x1="34.0" y1="204.0" x2="354.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="208.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">100</text><line x1="34.0" y1="161.5" x2="354.0" y2="161.5" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="165.5" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">110</text><line x1="34.0" y1="119.0" x2="354.0" y2="119.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="123.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">120</text><line x1="34.0" y1="76.5" x2="354.0" y2="76.5" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="80.5" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">130</text><line x1="34.0" y1="34.0" x2="354.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">140</text><line x1="34.0" y1="204.0" x2="365.0" y2="204.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="368.0,204.0 361.6,201.1 361.6,206.9" fill="#0A0F1F"/><line x1="34.0" y1="204.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">R (Ω)</text><text x="364.0" y="237.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">température (°C)</text><path d="M34.0 204.0L354.0 34.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. Quelle est la résistance de la sonde à $50$ °C ?
2. On mesure $R = 110\ \Omega$. Quelle est la température ?
3. La résistance augmente-t-elle ou diminue-t-elle quand la température augmente ?
4. De combien $R$ augmente-t-elle quand la température augmente de $1$ °C ?

::: corrige
1. $120\ \Omega$
2. $25$ °C
3. Elle augmente.
4. $\dfrac{140 - 100}{100} = 0{,}4$ : $0{,}4\ \Omega$.
:::

#### Exercice Étalonner une photorésistance
On mesure la résistance d’une photorésistance pour plusieurs éclairements $E$.

| $E$ (lx) | $100$ | $200$ | $300$ | $400$ | $600$ | $800$ |
|---|---|---|---|---|---|---|
| $R$ (k$\Omega$) | $12$ | $6{,}0$ | $4{,}0$ | $3{,}0$ | $2{,}0$ | $1{,}5$ |

1. Tracer la courbe d’étalonnage.
2. Comment $R$ varie-t-elle avec l’éclairement ?
3. Calculer $R \times E$ pour chaque colonne. Que remarque-t-on ?
4. En déduire l’éclairement pour $R = 2{,}4$ k$\Omega$.

::: corrige
1. La courbe :

<figure class="fig"><svg viewBox="0 0 390 254" width="390" height="254" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="75.2" y1="34.0" x2="75.2" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="75.2" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">100</text><line x1="116.5" y1="34.0" x2="116.5" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="116.5" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">200</text><line x1="157.8" y1="34.0" x2="157.8" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="157.8" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">300</text><line x1="199.0" y1="34.0" x2="199.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="199.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">400</text><line x1="240.2" y1="34.0" x2="240.2" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="240.2" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">500</text><line x1="281.5" y1="34.0" x2="281.5" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="281.5" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">600</text><line x1="322.8" y1="34.0" x2="322.8" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.8" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">700</text><line x1="364.0" y1="34.0" x2="364.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="364.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">800</text><line x1="34.0" y1="214.0" x2="364.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="218.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="188.3" x2="364.0" y2="188.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="192.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="162.6" x2="364.0" y2="162.6" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="166.6" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="136.9" x2="364.0" y2="136.9" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="140.9" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="111.1" x2="364.0" y2="111.1" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="115.1" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">8</text><line x1="34.0" y1="85.4" x2="364.0" y2="85.4" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="89.4" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">10</text><line x1="34.0" y1="59.7" x2="364.0" y2="59.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="63.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">12</text><line x1="34.0" y1="34.0" x2="364.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">14</text><line x1="34.0" y1="214.0" x2="375.0" y2="214.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="378.0,214.0 371.6,211.1 371.6,216.9" fill="#0A0F1F"/><line x1="34.0" y1="214.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">R (kΩ)</text><text x="374.0" y="247.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">E (lx)</text><path d="M75.2 59.7L79.4 73.7L83.5 85.4L87.6 95.3L91.8 103.8L95.9 111.1L100.0 117.6L104.1 123.2L108.2 128.3L112.4 132.8L116.5 136.9L120.6 140.5L124.8 143.9L128.9 146.9L133.0 149.7L137.1 152.3L141.2 154.7L145.4 156.9L149.5 158.9L153.6 160.8L157.8 162.6L161.9 164.2L166.0 165.8L170.1 167.2L174.2 168.6L178.4 169.9L182.5 171.1L186.6 172.3L190.8 173.4L194.9 174.4L199.0 175.4L203.1 176.4L207.2 177.3L211.4 178.1L215.5 178.9L219.6 179.7L223.8 180.5L227.9 181.2L232.0 181.9L236.1 182.5L240.2 183.1L244.4 183.7L248.5 184.3L252.6 184.9L256.8 185.4L260.9 185.9L265.0 186.4L269.1 186.9L273.2 187.4L277.4 187.8L281.5 188.3L285.6 188.7L289.8 189.1L293.9 189.5L298.0 189.9L302.1 190.3L306.2 190.6L310.4 191.0L314.5 191.3L318.6 191.6L322.8 192.0L326.9 192.3L331.0 192.6L335.1 192.9L339.2 193.2L343.4 193.4L347.5 193.7L351.6 194.0L355.8 194.2L359.9 194.5L364.0 194.7" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="75.2" cy="59.7" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="116.5" cy="136.9" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="157.8" cy="162.6" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="199.0" cy="175.4" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="281.5" cy="188.3" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="364.0" cy="194.7" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/></svg></figure>


2. Elle diminue quand l’éclairement augmente.
3. Le produit est toujours $1\,200$ : $12 \times 100$, $6{,}0 \times 200$, etc.
4. $\dfrac{1\,200}{2{,}4} = 500$ : $500$ lx.
:::

#### Exercice Un capteur de pression
La tension $U$ aux bornes d’un capteur est proportionnelle à la pression $p$ mesurée. Pour $p = 1\,000$ hPa, $U = 2{,}50$ V.
1. Calculer le coefficient de proportionnalité, en V·hPa⁻¹. Donner le résultat en notation scientifique.
2. Quelle tension mesure-t-on pour $p = 1\,020$ hPa ?
3. On mesure $U = 2{,}00$ V au sommet d’une montagne. Quelle est la pression ?
4. Quelle est l’allure de la courbe d’étalonnage ?

::: corrige
1. $\dfrac{2{,}50}{1\,000} = 2{,}50 \times 10^{-3}$ : $2{,}50 \times 10^{-3}$ V·hPa⁻¹.
2. $1\,020 \times 2{,}50 \times 10^{-3} = 2{,}55$ : $2{,}55$ V.
3. $\dfrac{2{,}00}{2{,}50 \times 10^{-3}} = 800$ : $800$ hPa.
4. Une droite qui passe par l’origine.
:::

### Niveau 3 · Avec un microcontrôleur

#### Exercice De la tension à la température {Échauffement}
Une thermistance $R_{C}$ est en série avec une résistance $R_{0} = 10$ k$\Omega$. L’ensemble est alimenté sous $5{,}0$ V. Le microcontrôleur mesure $U_{0} = 2{,}0$ V aux bornes de $R_{0}$.
1. Calculer l’intensité dans le circuit, en mA.
2. Calculer la tension aux bornes de la thermistance.
3. Calculer $R_{C}$, en k$\Omega$.
4. En utilisant la courbe d’étalonnage du cours, donner la température approximative.

::: corrige
1. $\dfrac{2{,}0}{10 \times 10^{3}} = 2{,}0 \times 10^{-4}$ : $2{,}0 \times 10^{-4}$ A, soit $0{,}20$ mA.
2. $5{,}0 - 2{,}0 = 3{,}0$ : $3{,}0$ V.
3. $\dfrac{3{,}0}{2{,}0 \times 10^{-4}} = 15\,000$ : $15\,000\ \Omega$, soit $15$ k$\Omega$.
4. Environ $16$ °C.
:::

#### Exercice Du nombre à la tension
Un microcontrôleur convertit une tension comprise entre $0$ et $5{,}0$ V en un nombre entier $N$ compris entre $0$ et $1\,023$. $N$ est proportionnel à la tension.
1. Quel nombre correspond à $5{,}0$ V ?
2. Exprimer la tension $U$ en fonction de $N$.
3. Calculer $U$ pour $N = 614$. Arrondir au dixième.
4. Quel nombre obtient-on pour $U = 1{,}5$ V ? Arrondir à l’unité.

::: corrige
1. $1\,023$
2. $U = \dfrac{5{,}0 \times N}{1\,023}$
3. $\dfrac{5{,}0 \times 614}{1\,023} \approx 3{,}0$ : environ $3{,}0$ V.
4. $\dfrac{1{,}5 \times 1\,023}{5{,}0} \approx 307$ : environ $307$.
:::

#### Exercice Lire un programme
Ce programme en Python reproduit le calcul fait par un thermomètre. `U0` est la tension mesurée, en volts.
```
E = 5.0
R0 = 10000
U0 = 2.5
I = U0 / R0
RC = (E - U0) / I
print(RC)
if RC < 8000:
    print("trop chaud")
else:
    print("correct")
```

1. Quelle loi utilise la ligne `I = U0 / R0` ?
2. Quelles lois utilise la ligne `RC = (E - U0) / I` ?
3. Quelle valeur de `RC` le programme affiche-t-il ? Quel message affiche-t-il ensuite ?
4. Le capteur est la thermistance du cours. À partir de quelle température environ le message change-t-il ?

::: corrige
1. La loi d’Ohm pour $R_{0}$.
2. La loi des mailles (`E - U0`), puis la loi d’Ohm pour le capteur.
3. $I = \dfrac{2{,}5}{10\,000} = 2{,}5 \times 10^{-4}$ A et $R_{C} = \dfrac{5{,}0 - 2{,}5}{2{,}5 \times 10^{-4}} = 10\,000$ : il affiche `10000.0`, puis `correct`.
4. $R_{C} = 8$ k$\Omega$ correspond à $30$ °C environ. Au-dessus, la résistance est plus petite et le message devient `trop chaud`.
:::

### Niveau 4 · Problèmes

#### Exercice L’éclairage automatique
Un lampadaire contient une photorésistance $R_{C}$ en série avec $R_{0} = 2{,}0$ k$\Omega$, sous $6{,}0$ V. En plein jour, $R_{C} = 0{,}40$ k$\Omega$. La nuit, $R_{C} = 10$ k$\Omega$.
1. Appliquer la loi des mailles et la loi d’Ohm pour montrer que $I = \dfrac{6{,}0}{R_{0} + R_{C}}$ (résistances en ohms).
2. Calculer $I$ en plein jour, puis la nuit, en mA.
3. Calculer la tension $U_{0}$ aux bornes de $R_{0}$ dans les deux cas.
4. La lampe doit s’allumer la nuit. Doit-elle s’allumer quand $U_{0}$ est au-dessus ou au-dessous de $3$ V ?

::: corrige
1. $6{,}0 - U_{0} - U_{C} = 0$, avec $U_{0} = R_{0} \times I$ et $U_{C} = R_{C} \times I$. Donc $6{,}0 = (R_{0} + R_{C}) \times I$.
2. Jour : $\dfrac{6{,}0}{2\,400} = 2{,}5 \times 10^{-3}$ A, soit $2{,}5$ mA. Nuit : $\dfrac{6{,}0}{12\,000} = 5{,}0 \times 10^{-4}$ A, soit $0{,}50$ mA.
3. Jour : $2\,000 \times 2{,}5 \times 10^{-3} = 5{,}0$ : $5{,}0$ V. Nuit : $2\,000 \times 5{,}0 \times 10^{-4} = 1{,}0$ : $1{,}0$ V.
4. Au-dessous de $3$ V.
:::

#### Exercice La balance électronique
Un capteur de force donne une tension proportionnelle à la masse posée. On fait trois mesures d’étalonnage.

| $m$ (g) | $200$ | $500$ | $800$ |
|---|---|---|---|
| $U$ (mV) | $5{,}0$ | $12{,}5$ | $20{,}0$ |

1. Vérifier que $U$ est proportionnelle à $m$.
2. Exprimer $U$ en fonction de $m$ ($U$ en mV, $m$ en g).
3. On pose un fruit : $U = 8{,}5$ mV. Quelle est sa masse ?
4. Le voltmètre affiche au dixième de millivolt. Quelle est la plus petite variation de masse visible ?

::: corrige
1. $\dfrac{5{,}0}{200} = 0{,}025$ ; $\dfrac{12{,}5}{500} = 0{,}025$ ; $\dfrac{20{,}0}{800} = 0{,}025$ : les quotients sont égaux.
2. $U = 0{,}025 \times m$
3. $\dfrac{8{,}5}{0{,}025} = 340$ : $340$ g.
4. $\dfrac{0{,}1}{0{,}025} = 4$ : $4$ g.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
On étalonne une thermistance.

| Température (°C) | $10$ | $20$ | $30$ | $40$ | $50$ |
|---|---|---|---|---|---|
| $R$ ($\Omega$) | $500$ | $320$ | $210$ | $140$ | $100$ |

1. Qu’est-ce qu’un capteur ? Citer un objet de la vie quotidienne qui contient une thermistance.
2. Décrire l’expérience qui permet d’obtenir ces mesures.
3. Tracer la courbe d’étalonnage.
4. On place le capteur dans un aquarium : $R = 260\ \Omega$. Estimer la température.
5. La résistance est-elle proportionnelle à la température ? Justifier.

::: corrige
1. Un dispositif qui transforme une grandeur physique en grandeur électrique. Exemple : un thermomètre électronique.
2. On plonge la thermistance et un thermomètre dans de l’eau. On change la température et, à chaque fois, on mesure la résistance avec un ohmmètre.
3. La courbe :

<figure class="fig"><svg viewBox="0 0 380 254" width="380" height="254" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="87.3" y1="34.0" x2="87.3" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="87.3" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="140.7" y1="34.0" x2="140.7" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="140.7" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="194.0" y1="34.0" x2="194.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="194.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">30</text><line x1="247.3" y1="34.0" x2="247.3" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="247.3" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="300.7" y1="34.0" x2="300.7" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="300.7" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">50</text><line x1="354.0" y1="34.0" x2="354.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="354.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">60</text><line x1="34.0" y1="214.0" x2="354.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="218.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="184.0" x2="354.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="188.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">100</text><line x1="34.0" y1="154.0" x2="354.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="158.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">200</text><line x1="34.0" y1="124.0" x2="354.0" y2="124.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="128.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">300</text><line x1="34.0" y1="94.0" x2="354.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="98.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">400</text><line x1="34.0" y1="64.0" x2="354.0" y2="64.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="68.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">500</text><line x1="34.0" y1="34.0" x2="354.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">600</text><line x1="34.0" y1="214.0" x2="365.0" y2="214.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="368.0,214.0 361.6,211.1 361.6,216.9" fill="#0A0F1F"/><line x1="34.0" y1="214.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">R (Ω)</text><text x="364.0" y="247.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">température (°C)</text><path d="M87.3 64.0L140.7 118.0L194.0 151.0L247.3 172.0L300.7 184.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="87.3" cy="64.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="140.7" cy="118.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="194.0" cy="151.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="247.3" cy="172.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="300.7" cy="184.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><path d="M34.0 136.0L169.7 136.0L169.7 214.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 4"/></svg></figure>


4. Environ $25$ °C.
5. Non : elle diminue quand la température augmente. La courbe n’est pas une droite qui passe par l’origine.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Une serre est équipée d’une photorésistance $R_{C}$, en série avec $R_{0} = 1{,}0$ k$\Omega$, sous une tension de $5{,}0$ V. Un microcontrôleur mesure la tension $U_{0}$ aux bornes de $R_{0}$.

<figure class="fig"><svg viewBox="0 0 318 176" width="318" height="176" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="145.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="159.0" cy="34.0" r="14.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="159.0" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text x="159.0" y="14.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">5,0 V</text><line x1="173.0" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="98.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="98.3" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="117.3" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R<tspan dy="3" font-size="74%">C</tspan></text><line x1="136.3" y1="100.0" x2="181.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="181.7" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="200.7" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₀</text><line x1="219.7" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M170.7 100V140H187.7M213.7 140H230.7V100" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="200.7" cy="140.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="200.7" y="145.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="170.7" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="230.7" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="235.7" y="144.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">U₀</text></svg></figure>


1. Quel est le rôle du microcontrôleur ?
2. Il mesure $U_{0} = 1{,}0$ V. Calculer l’intensité.
3. Calculer la tension aux bornes de la photorésistance, puis sa résistance.
4. Le ciel se dégage. Comment varie $R_{C}$ ?
5. On mesure alors $U_{0} = 4{,}0$ V. Calculer la nouvelle valeur de $R_{C}$. Est-ce cohérent ?

::: corrige
1. Il mesure la tension, calcule la grandeur physique et peut commander un appareil (un store, une lampe).
2. $\dfrac{1{,}0}{1\,000} = 1{,}0 \times 10^{-3}$ : $1{,}0 \times 10^{-3}$ A, soit $1{,}0$ mA.
3. $5{,}0 - 1{,}0 = 4{,}0$ V, puis $\dfrac{4{,}0}{1{,}0 \times 10^{-3}} = 4\,000$ : $4{,}0$ k$\Omega$.
4. L’éclairement augmente, donc $R_{C}$ diminue.
5. $I = \dfrac{4{,}0}{1\,000} = 4{,}0 \times 10^{-3}$ A ; $R_{C} = \dfrac{5{,}0 - 4{,}0}{4{,}0 \times 10^{-3}} = 250$ : $250\ \Omega$. C’est cohérent : la résistance a diminué.
:::

#### Exercice Défi : choisir la bonne résistance {Approfondissement}
Un capteur a une résistance $R_{C}$ qui varie entre $1{,}0$ k$\Omega$ et $4{,}0$ k$\Omega$. Il est en série avec $R_{0}$, sous $5{,}0$ V. La tension mesurée est $U_{0} = \dfrac{5{,}0 \times R_{0}}{R_{0} + R_{C}}$. On veut que $U_{0}$ varie le plus possible.
1. Calculer $U_{0}$ pour les deux valeurs extrêmes de $R_{C}$ quand $R_{0} = 1{,}0$ k$\Omega$. Quel est l’écart ?
2. Même question pour $R_{0} = 2{,}0$ k$\Omega$. Arrondir au centième.
3. Même question pour $R_{0} = 4{,}0$ k$\Omega$.
4. Parmi ces trois valeurs, laquelle choisir ?

::: corrige
1. $\dfrac{5{,}0 \times 1{,}0}{2{,}0} = 2{,}5$ et $\dfrac{5{,}0 \times 1{,}0}{5{,}0} = 1{,}0$ : l’écart est $1{,}5$ V.
2. $\dfrac{5{,}0 \times 2{,}0}{3{,}0} \approx 3{,}33$ et $\dfrac{5{,}0 \times 2{,}0}{6{,}0} \approx 1{,}67$ : l’écart est environ $1{,}67$ V.
3. $\dfrac{5{,}0 \times 4{,}0}{5{,}0} = 4{,}0$ et $\dfrac{5{,}0 \times 4{,}0}{8{,}0} = 2{,}5$ : l’écart est $1{,}5$ V.
4. $2{,}0$ k$\Omega$ : c’est elle qui donne le plus grand écart.
:::
