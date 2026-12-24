---
titre: Le photon et l’effet photoélectrique
niveau: Terminale spécialité
matiere: physique-chimie
numero: 24
objectifs: Calculer l’énergie d’un photon | Décrire et expliquer l’effet photoélectrique | Établir le bilan d’énergie d’un électron | Calculer le rendement d’une cellule photovoltaïque
---

## Le cours

### 1. Le photon

::: def
La lumière peut être décrite comme un flux de particules, les **photons**. Un photon :
- a une **masse nulle** ;
- se déplace dans le vide à la **vitesse** $c = 3{,}00 \times 10^8$ m·s⁻¹ ;
- transporte une **énergie** qui dépend seulement de la fréquence de la lumière.
:::

::: formule
$$E = h\nu = \dfrac{h c}{\lambda}$$

$E$ en joules, $\nu$ (fréquence) en hertz, $\lambda$ en mètres. $h = 6{,}63 \times 10^{-34}$ J·s est la **constante de Planck**. On utilise souvent l’électronvolt : $1$ eV $= 1{,}60 \times 10^{-19}$ J.
:::

### 2. L’effet photoélectrique

::: def
L’**effet photoélectrique** est l’émission d’électrons par un **métal éclairé** par une lumière de fréquence assez grande.
:::

<figure class="fig"><svg viewBox="0 0 320 160" width="320" height="160" font-family="Inter"><rect x="40.0" y="110.0" width="240.0" height="40.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><text x="160.0" y="135.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">métal</text><path d="M60.0 24.0L61.2 27.6L62.5 30.7L63.7 32.9L65.0 34.0L66.2 34.0L67.4 33.3L68.7 32.3L69.9 31.5L71.2 31.3L72.4 32.2L73.6 34.2L74.9 37.1L76.1 40.7L77.4 44.4L78.6 47.6L79.8 50.0L81.1 51.3L82.3 51.5L83.6 50.9L84.8 49.9L86.0 49.0L87.3 48.7L88.5 49.4L89.8 51.1L91.0 53.9L92.2 57.4L93.5 61.1L94.7 64.4L96.0 67.0L97.2 68.5L98.4 69.0L99.7 68.5L100.9 67.5L102.2 66.6L103.4 66.1L104.6 66.6L105.9 68.1L107.1 70.7L108.4 74.1L109.6 77.8L110.8 81.2L112.1 84.0L113.3 85.8L114.6 86.4L115.8 86.1L117.0 85.2L118.3 84.1L119.5 83.6L120.8 83.8L122.0 85.2L123.2 87.6L124.5 90.8L125.7 94.5L127.0 98.0L128.2 101.0L129.4 102.9L130.7 103.8L131.9 103.6L133.2 101.9L134.4 103.2" fill="none" stroke="#FF5A4E" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><line x1="133.0" y1="102.0" x2="136.9" y2="105.9" stroke="#FF5A4E" stroke-width="2"/><polygon points="139.0,108.0 135.8,99.6 130.6,104.8" fill="#FF5A4E"/><text x="52.0" y="20.0" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">photon (énergie hν)</text><line x1="172.0" y1="104.0" x2="220.0" y2="48.3" stroke="#2F5BFF" stroke-width="2.4"/><polygon points="222.0,46.0 212.9,50.3 219.1,55.6" fill="#2F5BFF"/><circle cx="172.0" cy="104.0" r="7.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.7"/><text x="172.0" y="108.0" fill="#fff" font-size="12" text-anchor="middle" font-weight="700">−</text><text x="232.0" y="48.0" fill="#2F5BFF" font-size="12.5" text-anchor="start" font-weight="700">électron</text><text x="232.0" y="65.0" fill="#2F5BFF" font-size="12.5" text-anchor="start" font-weight="600">(énergie E<tspan dy="4" font-size="74%">c</tspan><tspan dy="-4">​</tspan>)</text></svg></figure>


::: prop Les observations
- L’effet n’existe que si la fréquence de la lumière dépasse une **fréquence seuil** $\nu_s$, qui dépend du métal.
- En dessous du seuil, **aucun** électron n’est émis, même avec une lumière très intense.
- Au-dessus du seuil, une lumière plus **intense** arrache **plus** d’électrons, mais ne leur donne pas plus d’énergie.
- L’énergie cinétique maximale des électrons augmente avec la **fréquence**.
:::

::: prop L’explication (modèle particulaire)
Un électron absorbe **un seul photon à la fois**. Il quitte le métal seulement si l’énergie $h\nu$ de ce photon est au moins égale au **travail d’extraction** $W_{ext}$, l’énergie minimale qu’il faut fournir pour l’arracher.
:::

::: formule Bilan d’énergie
L’énergie du photon sert à extraire l’électron ; le reste devient son énergie cinétique :

$$h\nu = W_{ext} + E_{c,max} \qquad \text{donc} \qquad E_{c,max} = h\nu - W_{ext}$$

Au seuil, $E_{c,max} = 0$ : $\quad \nu_s = \dfrac{W_{ext}}{h}$.
:::

<figure class="fig"><svg viewBox="0 0 420 224" width="420" height="224" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="64.0" y1="34.0" x2="64.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="64.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1</text><line x1="94.0" y1="34.0" x2="94.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="94.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="124.0" y1="34.0" x2="124.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="124.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">3</text><line x1="154.0" y1="34.0" x2="154.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="154.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="184.0" y1="34.0" x2="184.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="184.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">5</text><line x1="214.0" y1="34.0" x2="214.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="244.0" y1="34.0" x2="244.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="244.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">7</text><line x1="274.0" y1="34.0" x2="274.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="274.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="304.0" y1="34.0" x2="304.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="304.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">9</text><line x1="334.0" y1="34.0" x2="334.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="334.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="364.0" y1="34.0" x2="364.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="364.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">11</text><line x1="394.0" y1="34.0" x2="394.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">12</text><line x1="34.0" y1="184.0" x2="394.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="188.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="134.0" x2="394.0" y2="134.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="138.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="84.0" x2="394.0" y2="84.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="88.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="184.0" x2="405.0" y2="184.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,184.0 401.6,181.1 401.6,186.9" fill="#0A0F1F"/><line x1="34.0" y1="184.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">E<tspan dy="4" font-size="74%">c,max</tspan><tspan dy="-4">​</tspan> (eV)</text><text x="404.0" y="217.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">ν (10¹⁴ Hz)</text><path d="M34.0 184.0L199.0 184.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M199.0 184.0L394.0 49.5" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="166.0" y="159.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">ν seuil</text></svg><figcaption>Énergie cinétique maximale des électrons en fonction de la fréquence.</figcaption></figure>


::: histoire Une importance historique
Le modèle ondulatoire ne peut pas expliquer l’existence d’un seuil. En 1905, Albert Einstein l’explique avec des « grains » de lumière. Il reçoit pour cela le prix Nobel de physique 1921. La lumière a donc deux aspects : **ondulatoire** (diffraction, interférences) et **particulaire** (effet photoélectrique).
:::

::: exemple La cellule photoélectrique
Dans une cellule à vide, la lumière arrache des électrons à une plaque de métal (la cathode). Ils sont attirés par une autre électrode (l’anode), de potentiel plus élevé : un **courant** circule. Il est d’autant plus grand que la lumière est intense. C’est un capteur de lumière.
:::

### 3. Des applications de l’interaction photon-matière

::: prop
- **Absorption** de photons : capteurs de lumière (photodiodes, appareils photo), cellules photovoltaïques, spectroscopies UV-visible et IR.
- **Émission** de photons : diodes électroluminescentes (DEL), lasers.
:::

::: formule Rendement d’une cellule photovoltaïque
La cellule convertit une partie de l’énergie lumineuse en énergie électrique :

$$\eta = \dfrac{P_{\text{électrique}}}{P_{\text{lumineuse}}} = \dfrac{U \times I}{\varphi \times S}$$

$\varphi$ : éclairement, puissance lumineuse reçue par unité de surface (W·m⁻²) ; $S$ : surface de la cellule (m²).
:::

## Exercices

*$h = 6{,}63 \times 10^{-34}$ J·s ; $c = 3{,}00 \times 10^8$ m·s⁻¹ ; $1$ eV $= 1{,}60 \times 10^{-19}$ J ; masse de l’électron : ${m_e = 9{,}11 \times 10^{-31}}$ kg. Garder les valeurs non arrondies dans les calculs.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. La particule de lumière s’appelle le …
2. Sa masse est …
3. L’énergie minimale pour arracher un électron à un métal est le … d’extraction.
4. L’effet photoélectrique n’existe que si la … de la lumière dépasse une valeur seuil.

::: corrige
1. photon
2. nulle
3. travail
4. fréquence
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Un photon bleu a plus d’énergie qu’un photon rouge.
2. En dessous de la fréquence seuil, il suffit d’augmenter l’intensité de la lumière pour arracher des électrons.
3. Au-dessus du seuil, l’énergie cinétique maximale des électrons augmente avec la fréquence.
4. L’effet photoélectrique s’explique avec le modèle ondulatoire de la lumière.

::: corrige
1. **Vrai** : sa fréquence est plus grande.
2. **Faux.** Aucun électron n’est émis, quelle que soit l’intensité.
3. **Vrai.**
4. **Faux.** Il s’explique avec le modèle **particulaire**.
:::

#### Exercice Énergie d’un photon {Échauffement}
Calculer l’énergie d’un photon, en joules puis en électronvolts.
1. Lumière rouge de fréquence $4{,}5 \times 10^{14}$ Hz
2. Lumière bleue de longueur d’onde $450$ nm
3. Rayonnement ultraviolet de longueur d’onde $200$ nm

::: corrige
1. $E = 6{,}63 \times 10^{-34} \times 4{,}5 \times 10^{14} \approx 3{,}0 \times 10^{-19}$ J, soit $1{,}9$ eV.
2. $E = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{450 \times 10^{-9}} = 4{,}42 \times 10^{-19}$ J, soit $2{,}76$ eV.
3. $E = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{200 \times 10^{-9}} \approx 9{,}95 \times 10^{-19}$ J, soit $6{,}22$ eV.
:::

#### Exercice Absorption ou émission ? {Échauffement}
Dire si l’appareil fonctionne grâce à l’absorption ou à l’émission de photons.
1. Une diode électroluminescente
2. Un panneau photovoltaïque
3. Un pointeur laser
4. Le capteur d’un appareil photo
5. Un spectrophotomètre qui mesure une absorbance

::: corrige
1. Émission.
2. Absorption.
3. Émission.
4. Absorption.
5. Absorption (par la solution étudiée, puis par le capteur).
:::

### Niveau 2 · Appliquer

#### Exercice Un métal éclairé
Le travail d’extraction du sodium est $2{,}28$ eV.
1. Calculer la fréquence seuil du sodium.
2. Calculer la longueur d’onde correspondante.
3. Une lumière de longueur d’onde $450$ nm arrache-t-elle des électrons au sodium ? Et une lumière de $650$ nm ?

::: corrige
1. $\nu_s = \dfrac{2{,}28 \times 1{,}60 \times 10^{-19}}{6{,}63 \times 10^{-34}} \approx 5{,}50 \times 10^{14}$ Hz.
2. $\lambda_s = \dfrac{3{,}00 \times 10^8}{5{,}50 \times 10^{14}} \approx 5{,}45 \times 10^{-7}$ m, soit $545$ nm.
3. $450$ nm : oui, la longueur d’onde est plus petite que $545$ nm, donc le photon a assez d’énergie. $650$ nm : non.
:::

#### Exercice La vitesse des électrons
On éclaire du sodium ($W_{ext} = 2{,}28$ eV) avec un rayonnement de longueur d’onde $400$ nm.
1. Calculer l’énergie d’un photon en eV.
2. Avec un bilan d’énergie, calculer l’énergie cinétique maximale d’un électron, en eV puis en joules.
3. Calculer la vitesse maximale des électrons.

::: corrige
1. $E = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{400 \times 10^{-9}} \approx 4{,}97 \times 10^{-19}$ J, soit $3{,}11$ eV.
2. $E_{c,max} = 3{,}11 - 2{,}28 = 0{,}83$ eV, soit $1{,}3 \times 10^{-19}$ J.
3. $v = \sqrt{\dfrac{2E_{c,max}}{m_e}} = \sqrt{\dfrac{2 \times 1{,}33 \times 10^{-19}}{9{,}11 \times 10^{-31}}} \approx 5{,}4 \times 10^5$ m·s⁻¹.
:::

#### Exercice Rendement d’un panneau
Un panneau photovoltaïque de $1{,}7$ m² reçoit un éclairement de $1{,}0 \times 10^3$ W·m⁻². Il délivre une tension de $34$ V et une intensité de $9{,}5$ A.
1. Calculer la puissance lumineuse reçue.
2. Calculer la puissance électrique fournie.
3. Calculer le rendement.
4. Que devient l’énergie qui n’est pas convertie ?

::: corrige
1. $1{,}0 \times 10^3 \times 1{,}7 = 1{,}7 \times 10^3$ W.
2. $P = 34 \times 9{,}5 \approx 3{,}2 \times 10^2$ W.
3. $\eta = \dfrac{323}{1\,700} \approx 0{,}19$, soit $19$ %.
4. Elle est réfléchie ou transmise au panneau et à l’air par transfert thermique.
:::

#### Exercice Interpréter un graphique
On mesure l’énergie cinétique maximale des électrons arrachés au potassium en fonction de la fréquence de la lumière.

<figure class="fig"><svg viewBox="0 0 420 244" width="420" height="244" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="64.0" y1="34.0" x2="64.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="64.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1</text><line x1="94.0" y1="34.0" x2="94.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="94.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="124.0" y1="34.0" x2="124.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="124.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">3</text><line x1="154.0" y1="34.0" x2="154.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="154.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="184.0" y1="34.0" x2="184.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="184.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">5</text><line x1="214.0" y1="34.0" x2="214.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="244.0" y1="34.0" x2="244.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="244.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">7</text><line x1="274.0" y1="34.0" x2="274.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="274.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="304.0" y1="34.0" x2="304.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="304.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">9</text><line x1="334.0" y1="34.0" x2="334.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="334.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="364.0" y1="34.0" x2="364.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="364.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">11</text><line x1="394.0" y1="34.0" x2="394.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">12</text><line x1="34.0" y1="204.0" x2="394.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="208.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="147.3" x2="394.0" y2="147.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="151.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="90.7" x2="394.0" y2="90.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="94.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="204.0" x2="405.0" y2="204.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,204.0 401.6,201.1 401.6,206.9" fill="#0A0F1F"/><line x1="34.0" y1="204.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">E<tspan dy="4" font-size="74%">c,max</tspan><tspan dy="-4">​</tspan> (eV)</text><text x="404.0" y="237.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">ν (10¹⁴ Hz)</text><path d="M34.0 204.0L200.5 204.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M200.5 204.0L394.0 52.5" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. Lire la fréquence seuil.
2. En déduire le travail d’extraction en eV.
3. Que représente le coefficient directeur de la partie inclinée ?
4. Lire l’énergie cinétique maximale pour $\nu = 10 \times 10^{14}$ Hz, puis la vérifier par le calcul.

::: corrige
1. $\nu_s \approx 5{,}5 \times 10^{14}$ Hz.
2. $W_{ext} = h\nu_s = 6{,}63 \times 10^{-34} \times 5{,}5 \times 10^{14} \approx 3{,}6 \times 10^{-19}$ J, soit environ $2{,}3$ eV.
3. La constante de Planck $h$, car $E_{c,max} = h\nu - W_{ext}$.
4. Environ $1{,}8$ eV. Calcul : $\dfrac{6{,}63 \times 10^{-34} \times 10 \times 10^{14}}{1{,}60 \times 10^{-19}} - 2{,}3 \approx 1{,}8$ eV.
:::

### Niveau 3 · Approfondir

#### Exercice Combien de photons ?
Un laser de puissance $1{,}0$ mW émet une lumière de longueur d’onde $633$ nm.
1. Calculer l’énergie d’un photon.
2. Calculer le nombre de photons émis chaque seconde.
3. On double la puissance du laser. Que devient l’énergie d’un photon ? le nombre de photons par seconde ?
4. Ce laser éclaire une plaque de zinc ($W_{ext} = 4{,}3$ eV). Des électrons sont-ils émis ? La réponse change-t-elle avec un laser de même couleur, mille fois plus puissant ?

::: corrige
1. $E = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{633 \times 10^{-9}} \approx 3{,}14 \times 10^{-19}$ J.
2. $\dfrac{1{,}0 \times 10^{-3}}{3{,}14 \times 10^{-19}} \approx 3{,}2 \times 10^{15}$ photons par seconde.
3. L’énergie d’un photon ne change pas ; le nombre de photons double.
4. Non : un photon a une énergie de $1{,}96$ eV, inférieure à $4{,}3$ eV. Un laser plus puissant n’y change rien : chaque photon a toujours la même énergie.
:::

#### Exercice L’expérience de Hertz
Une plaque de zinc ($W_{ext} = 4{,}3$ eV), chargée négativement, est reliée à un électroscope, dont l’aiguille indique la charge. On l’éclaire avec une lampe à vapeur de mercure, qui émet de la lumière visible et des ultraviolets : la plaque se décharge. Si on place une vitre entre la lampe et la plaque, rien ne se passe.
1. Expliquer la décharge de la plaque.
2. Calculer la longueur d’onde seuil du zinc. À quel domaine appartient-elle ?
3. Quel est le rôle de la vitre ?
4. On approche la lampe, avec la vitre. La plaque se décharge-t-elle ? Justifier.

::: corrige
1. Des photons arrachent des électrons au zinc : la plaque perd sa charge négative.
2. $\lambda_s = \dfrac{h c}{W_{ext}} = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{4{,}3 \times 1{,}60 \times 10^{-19}} \approx 2{,}9 \times 10^{-7}$ m, soit $290$ nm : ultraviolet.
3. Elle absorbe les ultraviolets nécessaires et laisse passer la lumière visible.
4. Non : la lumière est plus intense, mais les photons qui traversent la vitre n’ont toujours pas assez d’énergie.
:::

#### Exercice Établir la relation
On éclaire un métal avec une lumière de fréquence $\nu$, supérieure à la fréquence seuil $\nu_s$.
1. Écrire le bilan d’énergie lors de l’absorption d’un photon par un électron.
2. En déduire que $E_{c,max} = h(\nu - \nu_s)$.
3. Pour deux fréquences $\nu_1 = 7{,}0 \times 10^{14}$ Hz et $\nu_2 = 9{,}0 \times 10^{14}$ Hz, on mesure $E_{c,1} = 1{,}20 \times 10^{-19}$ J et $E_{c,2} = 2{,}53 \times 10^{-19}$ J. En déduire une valeur expérimentale de $h$.
4. Calculer le travail d’extraction du métal, en eV.

::: corrige
1. $h\nu = W_{ext} + E_{c,max}$.
2. Au seuil, $h\nu_s = W_{ext}$, donc $E_{c,max} = h\nu - h\nu_s = h(\nu - \nu_s)$.
3. $h = \dfrac{E_{c,2} - E_{c,1}}{\nu_2 - \nu_1} = \dfrac{1{,}33 \times 10^{-19}}{2{,}0 \times 10^{14}} \approx 6{,}7 \times 10^{-34}$ J·s.
4. $W_{ext} = 6{,}65 \times 10^{-34} \times 7{,}0 \times 10^{14} - 1{,}20 \times 10^{-19} \approx 3{,}46 \times 10^{-19}$ J, soit environ $2{,}2$ eV.
:::

### Niveau 4 · Problèmes

#### Exercice Équiper un toit
Une famille consomme $4{,}5 \times 10^3$ kW·h d’énergie électrique par an. Elle veut installer des panneaux photovoltaïques de rendement $20$ %. Dans sa région, l’énergie solaire reçue est de $1{,}4 \times 10^3$ kW·h par m² et par an, pour l’inclinaison du toit.
1. Quelle énergie électrique $1$ m² de panneau fournit-il par an ?
2. Quelle surface faut-il pour produire autant que la consommation annuelle ?
3. Un panneau mesure $1{,}7$ m². Combien de panneaux faut-il ?
4. La production annuelle est alors égale à la consommation. La famille peut-elle se passer du réseau électrique ? Justifier.

::: corrige
1. $0{,}20 \times 1{,}4 \times 10^3 = 2{,}8 \times 10^2$ kW·h.
2. $\dfrac{4{,}5 \times 10^3}{2{,}8 \times 10^2} \approx 16$ m².
3. $\dfrac{16{,}1}{1{,}7} \approx 9{,}5$ : $10$ panneaux.
4. Non : les panneaux ne produisent pas la nuit et produisent peu en hiver. Il faut le réseau ou un moyen de stockage.
:::

#### Exercice La cellule photoélectrique
Dans une cellule à vide, la cathode est en césium ($W_{ext} = 2{,}1$ eV). Elle est éclairée par une lumière de longueur d’onde $500$ nm et de puissance $2{,}0$ mW. Charge élémentaire : $e = 1{,}60 \times 10^{-19}$ C.
1. Montrer que des électrons sont émis. Calculer leur énergie cinétique maximale en eV.
2. Calculer le nombre de photons reçus chaque seconde.
3. L’intensité du courant dans le circuit est $4{,}0$ µA. Combien d’électrons sont captés chaque seconde ?
4. Quelle proportion des photons donne un électron capté ?
5. On double la puissance de la lumière. Que devient l’intensité du courant ? l’énergie cinétique maximale ?

::: corrige
1. $E = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{500 \times 10^{-9}} \approx 3{,}98 \times 10^{-19}$ J, soit $2{,}49$ eV, supérieur à $2{,}1$ eV. $E_{c,max} \approx 0{,}4$ eV.
2. $\dfrac{2{,}0 \times 10^{-3}}{3{,}98 \times 10^{-19}} \approx 5{,}0 \times 10^{15}$.
3. $\dfrac{4{,}0 \times 10^{-6}}{1{,}60 \times 10^{-19}} = 2{,}5 \times 10^{13}$.
4. $\dfrac{2{,}5 \times 10^{13}}{5{,}0 \times 10^{15}} = 0{,}0050$, soit $0{,}50$ %.
5. L’intensité double : deux fois plus de photons, donc d’électrons. L’énergie cinétique maximale ne change pas.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
On éclaire une plaque de calcium ($W_{ext} = 2{,}9$ eV) avec trois lumières : A ($\lambda = 350$ nm), B ($\lambda = 420$ nm) et C ($\lambda = 600$ nm).
1. Décrire l’effet photoélectrique.
2. Calculer la longueur d’onde seuil du calcium. Quelles lumières provoquent l’effet ?
3. Établir la relation entre l’énergie cinétique maximale des électrons et la fréquence de la lumière.
4. Pour la lumière A, calculer l’énergie cinétique maximale en eV, puis la vitesse maximale des électrons.
5. On augmente l’intensité de la lumière C. Observe-t-on l’effet photoélectrique ? Pourquoi cette observation contredit-elle le modèle ondulatoire ?

::: corrige
1. C’est l’émission d’électrons par un métal éclairé par une lumière de fréquence supérieure à une valeur seuil.
2. $\lambda_s = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{2{,}9 \times 1{,}60 \times 10^{-19}} \approx 4{,}3 \times 10^{-7}$ m, soit $430$ nm environ : A et B.
3. $h\nu = W_{ext} + E_{c,max}$, donc $E_{c,max} = h\nu - W_{ext}$.
4. $E = 5{,}68 \times 10^{-19}$ J, soit $3{,}55$ eV ; $E_{c,max} = 3{,}55 - 2{,}9 \approx 0{,}65$ eV, soit $1{,}0 \times 10^{-19}$ J.

   $v = \sqrt{\dfrac{2 \times 1{,}04 \times 10^{-19}}{9{,}11 \times 10^{-31}}} \approx 4{,}8 \times 10^5$ m·s⁻¹
5. Non. Dans le modèle ondulatoire, une onde plus intense apporte plus d’énergie et devrait finir par arracher des électrons.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
On étudie une cellule photovoltaïque de $25$ cm², éclairée par une lampe. L’éclairement est $800$ W·m⁻². On mesure la tension et l’intensité pour différentes résistances.

| $U$ (V) | 0,20 | 0,40 | 0,48 | 0,52 | 0,56 |
|---|---|---|---|---|---|
| $I$ (mA) | 680 | 670 | 640 | 550 | 300 |

1. Quelle conversion d’énergie la cellule réalise-t-elle ?
2. Calculer la puissance électrique pour chaque mesure.
3. Pour quelle mesure la puissance est-elle maximale ?
4. Calculer la puissance lumineuse reçue, puis le rendement maximal de la cellule.
5. Le matériau absorbe seulement les photons d’énergie supérieure à $1{,}12$ eV. Calculer la longueur d’onde maximale absorbée. À quel domaine appartient-elle ?

::: corrige
1. L’énergie lumineuse est convertie en énergie électrique (et en énergie thermique).
2. $0{,}136$ W ; $0{,}268$ W ; $0{,}307$ W ; $0{,}286$ W ; $0{,}168$ W.
3. Pour $U = 0{,}48$ V.
4. $P = 800 \times 25 \times 10^{-4} = 2{,}0$ W ; $\eta = \dfrac{0{,}307}{2{,}0} \approx 0{,}15$, soit $15$ %.
5. $\lambda = \dfrac{h c}{E} = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{1{,}12 \times 1{,}60 \times 10^{-19}} \approx 1{,}11 \times 10^{-6}$ m, soit $1{,}11$ µm : infrarouge.
:::

#### Exercice Défi : la tension d’arrêt {Approfondissement}
Dans une cellule à vide, on applique entre les deux électrodes une tension qui freine les électrons. Le courant s’annule quand cette tension atteint la valeur $U_0$, appelée tension d’arrêt : l’électron le plus rapide perd alors toute son énergie cinétique, et $e\,U_0 = E_{c,max}$. Charge élémentaire : $e = 1{,}60 \times 10^{-19}$ C.

| $\lambda$ (nm) | 300 | 400 |
|---|---|---|
| $U_0$ (V) | 1,84 | 0,81 |

1. Exprimer $U_0$ en fonction de $h$, $c$, $\lambda$, $e$ et $W_{ext}$.
2. Avec les deux mesures, calculer une valeur expérimentale de $h$.
3. Comparer à la valeur de référence par un écart relatif.
4. En déduire le travail d’extraction du métal, en eV.

::: corrige
1. $e\,U_0 = \dfrac{h c}{\lambda} - W_{ext}$, donc $U_0 = \dfrac{h c}{e\lambda} - \dfrac{W_{ext}}{e}$.
2. $e(U_{0,1} - U_{0,2}) = h c\left(\dfrac{1}{\lambda_1} - \dfrac{1}{\lambda_2}\right)$, avec $\dfrac{1}{\lambda_1} - \dfrac{1}{\lambda_2} \approx 8{,}33 \times 10^5$ m⁻¹. Donc :

   $h = \dfrac{1{,}60 \times 10^{-19} \times 1{,}03}{3{,}00 \times 10^8 \times 8{,}33 \times 10^5} \approx 6{,}59 \times 10^{-34}$ J·s
3. $\dfrac{6{,}63 - 6{,}59}{6{,}63} \approx 0{,}006$, soit $0{,}6$ %.
4. $W_{ext} = \dfrac{h c}{\lambda_1} - e\,U_{0,1}$ : $\dfrac{6{,}59 \times 10^{-34} \times 3{,}00 \times 10^8}{300 \times 10^{-9} \times 1{,}60 \times 10^{-19}} - 1{,}84 \approx 4{,}12 - 1{,}84 = 2{,}28$ eV.
:::
