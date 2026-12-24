---
titre: Réflexion, réfraction et dispersion
niveau: 2de
matiere: physique-chimie
numero: 18
objectifs: Utiliser les lois de Snell-Descartes | Calculer un angle de réfraction | Déterminer un indice de réfraction | Expliquer la dispersion par un prisme
---

## Le cours

### 1. Réflexion et réfraction

::: def
Quand un rayon arrive sur la surface qui sépare deux milieux transparents :
- une partie de la lumière est renvoyée dans le premier milieu : c’est la **réflexion** ;
- une autre partie passe dans le second milieu et **change de direction** : c’est la **réfraction**.

La **normale** est la droite perpendiculaire à la surface, au point d’incidence I. Tous les angles se mesurent **par rapport à la normale**.
:::

<figure class="fig"><svg viewBox="0 0 260 204" width="260" height="204" font-family="Inter"><rect x="10" y="104" width="240" height="94" fill="#DCEBEA"/><line x1="10.0" y1="104.0" x2="250.0" y2="104.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="130.0" y1="10.0" x2="130.0" y2="196.0" stroke="#0A0F1F" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="59.5" y1="44.9" x2="130.0" y2="104.0" stroke="#F28C28" stroke-width="2"/><polygon points="98.3,77.4 94.2,69.4 89.7,74.7" fill="#F28C28"/><path d="M104.0 82.1A34 34 0 0 1 130.0 70.0" fill="none" stroke="#2F5BFF" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><text x="110.1" y="65.4" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">i₁</text><line x1="130.0" y1="104.0" x2="177.0" y2="183.1" stroke="#F28C28" stroke-width="2"/><polygon points="155.8,147.5 154.6,138.6 148.6,142.2" fill="#F28C28"/><path d="M150.4 138.4A40 40 0 0 1 130.0 144.0" fill="none" stroke="#2F5BFF" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><text x="146.3" y="160.1" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">i₂</text><line x1="130.0" y1="104.0" x2="200.5" y2="44.9" stroke="#F28C28" stroke-width="2"/><polygon points="168.8,71.5 160.2,74.1 164.7,79.5" fill="#F28C28"/><text x="20.0" y="26.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="700">air</text><text x="20.0" y="188.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="700">verre</text></svg><figcaption>i₁ : angle d’incidence. i₂ : angle de réfraction. La normale est en pointillés.</figcaption></figure>


::: def L’indice de réfraction
L’**indice de réfraction** $n$ d’un milieu transparent est un nombre sans unité, supérieur ou égal à $1$.
:::

| Milieu | Vide ou air | Eau | Plexiglas | Verre |
|---|---|---|---|---|
| **Indice $n$** | $1{,}00$ | $1{,}33$ | $1{,}49$ | $1{,}5$ environ |

### 2. Les lois de Snell-Descartes

::: formule Loi de la réflexion
Le rayon réfléchi est dans le plan formé par le rayon incident et la normale. L’angle de réflexion $r$ est égal à l’angle d’incidence :
$$r = i_{1}$$
:::

::: formule Loi de la réfraction
Le rayon réfracté est dans le même plan, et
$$n_{1} \times \sin i_{1} = n_{2} \times \sin i_{2}$$
$n_{1}$ et $i_{1}$ : milieu de départ. $n_{2}$ et $i_{2}$ : second milieu.
:::

::: prop Prévoir la déviation
- Si $n_{2} > n_{1}$ (air vers eau), le rayon se **rapproche** de la normale.
- Si $n_{2} < n_{1}$ (eau vers air), le rayon **s’écarte** de la normale.
- Si $i_{1} = 0^\circ$, le rayon n’est **pas dévié**.
:::

::: methode Calculer un angle de réfraction
1. Écrire la loi : $n_{1} \times \sin i_{1} = n_{2} \times \sin i_{2}$.
2. Isoler le sinus : $\sin i_{2} = \dfrac{n_{1} \times \sin i_{1}}{n_{2}}$.
3. Calculer l’angle avec la touche $\sin^{-1}$ (ou arcsin) de la calculatrice, réglée en **degrés**.
:::

::: exemple
Un rayon passe de l’air dans l’eau avec $i_{1} = 40^\circ$. $\sin i_{2} = \dfrac{1{,}00 \times \sin 40^\circ}{1{,}33} \approx 0{,}483$, donc $i_{2} \approx 29^\circ$.
:::

### 3. Déterminer un indice

::: methode Avec une série de mesures
1. Envoyer un rayon de l’air vers le milieu et mesurer $i_{2}$ pour plusieurs valeurs de $i_{1}$.
2. Calculer $\sin i_{1}$ et $\sin i_{2}$, puis tracer $\sin i_{1}$ en fonction de $\sin i_{2}$.
3. Si les points sont alignés avec l’origine, la loi est vérifiée : $\sin i_{1} = n \times \sin i_{2}$.
4. Le **coefficient directeur** de la droite est l’indice $n$ du milieu.
:::

### 4. La dispersion

::: def
La **dispersion** est la séparation des radiations d’une lumière polychromatique. On l’obtient avec un **prisme** ou un **réseau**.
:::

::: prop L’explication
L’indice du verre **dépend de la longueur d’onde** : il est un peu plus grand pour le violet que pour le rouge. Chaque radiation est donc réfractée avec un angle différent. Avec un prisme, le **violet** est le **plus dévié** et le **rouge** le **moins dévié**.
:::

<figure class="fig"><svg viewBox="0 0 460 226" width="460" height="226" font-family="Inter"><polygon points="170,30 110,150 230,150" fill="#DCEBEA" stroke="#0A0F1F" stroke-width="1.8"/><line x1="14.0" y1="118.0" x2="137.0" y2="96.0" stroke="#8A93A8" stroke-width="3"/><polygon points="81.7,105.9 72.9,103.9 74.1,110.8" fill="#8A93A8"/><text x="52.0" y="92.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">lumière blanche</text><line x1="137.0" y1="96.0" x2="204.2" y2="98.5" stroke="#F0140A" stroke-width="1.6"/><line x1="204.2" y1="98.5" x2="380.0" y2="159.0" stroke="#F0140A" stroke-width="2.4"/><text x="394.0" y="163.0" fill="#F0140A" font-size="12.5" text-anchor="start" font-weight="700">rouge</text><line x1="137.0" y1="96.0" x2="204.8" y2="99.6" stroke="#FFA600" stroke-width="1.6"/><line x1="204.8" y1="99.6" x2="380.0" y2="166.9" stroke="#FFA600" stroke-width="2.4"/><line x1="137.0" y1="96.0" x2="205.3" y2="100.7" stroke="#EADD00" stroke-width="1.6"/><line x1="205.3" y1="100.7" x2="380.0" y2="174.8" stroke="#EADD00" stroke-width="2.4"/><line x1="137.0" y1="96.0" x2="205.9" y2="101.8" stroke="#1ECD48" stroke-width="1.6"/><line x1="205.9" y1="101.8" x2="380.0" y2="183.0" stroke="#1ECD48" stroke-width="2.4"/><line x1="137.0" y1="96.0" x2="206.4" y2="102.9" stroke="#0A78EE" stroke-width="1.6"/><line x1="206.4" y1="102.9" x2="380.0" y2="191.3" stroke="#0A78EE" stroke-width="2.4"/><line x1="137.0" y1="96.0" x2="207.0" y2="104.0" stroke="#4F08AA" stroke-width="1.6"/><line x1="207.0" y1="104.0" x2="380.0" y2="199.9" stroke="#4F08AA" stroke-width="2.4"/><text x="394.0" y="203.9" fill="#4F08AA" font-size="12.5" text-anchor="start" font-weight="700">violet</text><line x1="384.0" y1="140.0" x2="384.0" y2="216.0" stroke="#0A0F1F" stroke-width="3"/><text x="170.0" y="170.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">prisme</text><text x="394.0" y="142.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">écran</text></svg></figure>


::: exemple
L’arc-en-ciel est dû à la dispersion de la lumière du Soleil par les gouttes d’eau.
:::

## Exercices

*Indices : air $1{,}00$ ; eau $1{,}33$ ; plexiglas $1{,}49$ ; verre $1{,}50$.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Le changement de direction de la lumière quand elle change de milieu s’appelle la …
2. Les angles se mesurent par rapport à la …
3. Loi de la réfraction : $n_{1} \times \sin i_{1} =$ …
4. Un prisme sépare les radiations de la lumière blanche : c’est la …

::: corrige
1. réfraction
2. normale
3. $n_{2} \times \sin i_{2}$
4. dispersion
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. L’angle de réflexion est égal à l’angle d’incidence.
2. De l’air vers l’eau, le rayon s’écarte de la normale.
3. Un rayon perpendiculaire à la surface n’est pas dévié.
4. Un prisme dévie plus le rouge que le violet.
5. L’indice de réfraction s’exprime en degrés.

::: corrige
1. **Vrai.**
2. **Faux.** Il **se rapproche** de la normale.
3. **Vrai** : $i_{1} = 0^\circ$, donc $i_{2} = 0^\circ$.
4. **Faux.** C’est le **violet** qui est le plus dévié.
5. **Faux.** Il n’a **pas d’unité**.
:::

#### Exercice Lire un schéma {Échauffement}
Un rayon arrive sur la surface d’un bloc de plexiglas.

<figure class="fig"><svg viewBox="0 0 260 204" width="260" height="204" font-family="Inter"><rect x="10" y="104" width="240" height="94" fill="#DCEBEA"/><line x1="10.0" y1="104.0" x2="250.0" y2="104.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="130.0" y1="10.0" x2="130.0" y2="196.0" stroke="#0A0F1F" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="54.6" y1="51.2" x2="130.0" y2="104.0" stroke="#F28C28" stroke-width="2"/><polygon points="96.1,80.3 91.3,72.6 87.3,78.4" fill="#F28C28"/><path d="M102.1 84.5A34 34 0 0 1 130.0 70.0" fill="none" stroke="#2F5BFF" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><text x="108.3" y="66.3" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">α</text><line x1="130.0" y1="104.0" x2="180.6" y2="180.8" stroke="#F28C28" stroke-width="2"/><polygon points="157.8,146.3 156.2,137.4 150.3,141.3" fill="#F28C28"/><path d="M152.0 137.4A40 40 0 0 1 130.0 144.0" fill="none" stroke="#2F5BFF" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><text x="147.5" y="159.7" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">β</text><line x1="130.0" y1="104.0" x2="205.4" y2="51.2" stroke="#F28C28" stroke-width="2"/><polygon points="171.4,75.0 162.6,76.9 166.7,82.6" fill="#F28C28"/><text x="20.0" y="26.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="700">air</text><text x="20.0" y="188.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="700">plexiglas</text></svg></figure>


1. Quel est l’angle d’incidence, $\alpha$ ou $\beta$ ? Et l’angle de réfraction ?
2. L’angle $\alpha$ mesure $55^\circ$. Combien mesure l’angle entre la normale et le rayon réfléchi ?
3. Quel angle le rayon incident fait-il avec la surface ?

::: corrige
1. L’angle d’incidence est $\alpha$, l’angle de réfraction est $\beta$.
2. $55^\circ$ (loi de la réflexion).
3. $90 - 55 = 35$ : $35^\circ$.
:::

#### Exercice Utiliser la calculatrice {Échauffement}
Vérifier que la calculatrice est en degrés.
1. Calculer $\sin 25^\circ$ et $\sin 70^\circ$. Arrondir au millième.
2. Trouver l’angle $i$ tel que $\sin i = 0{,}50$.
3. Trouver l’angle $i$ tel que $\sin i = 0{,}720$. Arrondir au degré.

::: corrige
1. $\sin 25^\circ \approx 0{,}423$ et $\sin 70^\circ \approx 0{,}940$.
2. $i = 30^\circ$
3. $i \approx 46^\circ$
:::

### Niveau 2 · Calculer un angle

#### Exercice De l’air vers l’eau {Échauffement}
Un rayon passe de l’air dans l’eau. Calculer l’angle de réfraction, arrondi au degré, pour chaque angle d’incidence.
1. $i_{1} = 30^\circ$
2. $i_{1} = 60^\circ$
3. $i_{1} = 0^\circ$

::: corrige
1. $\sin i_{2} = \dfrac{\sin 30^\circ}{1{,}33} \approx 0{,}376$, donc $i_{2} \approx 22^\circ$.
2. $\sin i_{2} = \dfrac{\sin 60^\circ}{1{,}33} \approx 0{,}651$, donc $i_{2} \approx 41^\circ$.
3. $i_{2} = 0^\circ$ : le rayon n’est pas dévié.
:::

#### Exercice De l’eau vers l’air
Un projecteur placé au fond d’une piscine envoie un rayon vers la surface, avec un angle d’incidence de $35^\circ$.
1. Quel est le premier milieu ? Et le second ?
2. Le rayon va-t-il se rapprocher ou s’écarter de la normale ?
3. Calculer l’angle de réfraction. Arrondir au degré.
4. Faire un schéma avec la normale et les deux angles.

::: corrige
1. L’eau, puis l’air.
2. Il va s’écarter de la normale, car l’air a un indice plus petit.
3. $\sin i_{2} = \dfrac{1{,}33 \times \sin 35^\circ}{1{,}00} \approx 0{,}763$, donc $i_{2} \approx 50^\circ$.
4. Le schéma :

<figure class="fig"><svg viewBox="0 0 260 204" width="260" height="204" font-family="Inter"><rect x="10" y="104" width="240" height="94" fill="#BFDBFF"/><line x1="10.0" y1="104.0" x2="250.0" y2="104.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="130.0" y1="10.0" x2="130.0" y2="196.0" stroke="#0A0F1F" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="77.2" y1="179.4" x2="130.0" y2="104.0" stroke="#F28C28" stroke-width="2"/><polygon points="106.3,137.9 98.6,142.7 104.4,146.7" fill="#F28C28"/><path d="M110.5 131.9A34 34 0 0 0 130.0 138.0" fill="none" stroke="#2F5BFF" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><text x="115.9" y="152.8" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">i₁</text><line x1="130.0" y1="104.0" x2="200.2" y2="44.5" stroke="#F28C28" stroke-width="2"/><polygon points="168.6,71.3 160.0,74.0 164.5,79.3" fill="#F28C28"/><path d="M160.5 78.1A40 40 0 0 0 130.0 64.0" fill="none" stroke="#2F5BFF" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><text x="154.7" y="59.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">i₂</text><text x="20.0" y="26.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="700">air</text><text x="20.0" y="188.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="700">eau</text></svg></figure>

:::

#### Exercice Trouver l’angle d’incidence
Un rayon passe de l’air dans du verre. L’angle de réfraction est $25^\circ$.
1. Écrire la loi de la réfraction avec les données.
2. Calculer $\sin i_{1}$. Arrondir au millième.
3. En déduire l’angle d’incidence. Arrondir au degré.

::: corrige
1. $1{,}00 \times \sin i_{1} = 1{,}50 \times \sin 25^\circ$
2. $\sin i_{1} \approx 0{,}634$
3. $i_{1} \approx 39^\circ$
:::

### Niveau 3 · Indice et dispersion

#### Exercice Identifier un liquide {Échauffement}
Un rayon passe de l’air dans un liquide avec un angle d’incidence de $45{,}0^\circ$. L’angle de réfraction est $31{,}3^\circ$. Indices : eau $1{,}33$ ; éthanol $1{,}36$ ; glycérol $1{,}47$.
1. Exprimer l’indice $n$ du liquide en fonction des angles.
2. Calculer $n$. Arrondir au centième.
3. Quel est ce liquide ?

::: corrige
1. $1{,}00 \times \sin i_{1} = n \times \sin i_{2}$, donc $n = \dfrac{\sin i_{1}}{\sin i_{2}}$.
2. $\dfrac{\sin 45{,}0^\circ}{\sin 31{,}3^\circ} \approx 1{,}36$
3. L’éthanol.
:::

#### Exercice Exploiter des mesures
On envoie un rayon de l’air vers un demi-cylindre transparent. On obtient :

| $i_{1}$ | $0^\circ$ | $20^\circ$ | $40^\circ$ | $60^\circ$ | $80^\circ$ |
|---|---|---|---|---|---|
| $i_{2}$ | $0^\circ$ | $13^\circ$ | $25{,}5^\circ$ | $35{,}5^\circ$ | $41^\circ$ |
| $\sin i_{1}$ | $0$ | $0{,}34$ | … | $0{,}87$ | … |
| $\sin i_{2}$ | $0$ | $0{,}22$ | … | $0{,}58$ | … |

1. Compléter le tableau. Arrondir au centième.
2. Les angles $i_{1}$ et $i_{2}$ sont-ils proportionnels ? Justifier avec deux colonnes.
3. Tracer $\sin i_{1}$ en fonction de $\sin i_{2}$. Que remarque-t-on ?
4. Déterminer l’indice du matériau avec le point de la dernière colonne. Arrondir au dixième.

::: corrige
1. $\sin 40^\circ \approx 0{,}64$ ; $\sin 80^\circ \approx 0{,}98$ ; $\sin 25{,}5^\circ \approx 0{,}43$ ; $\sin 41^\circ \approx 0{,}66$.
2. Non : $\dfrac{20}{13} \approx 1{,}54$ mais $\dfrac{80}{41} \approx 1{,}95$.
3. Les points sont presque alignés avec l’origine : $\sin i_{1}$ est proportionnel à $\sin i_{2}$.

<figure class="fig"><svg viewBox="0 0 360 254" width="360" height="254" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="109.0" y1="34.0" x2="109.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="109.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,2</text><line x1="184.0" y1="34.0" x2="184.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="184.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,4</text><line x1="259.0" y1="34.0" x2="259.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="259.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,6</text><line x1="334.0" y1="34.0" x2="334.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="334.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,8</text><line x1="34.0" y1="214.0" x2="334.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="218.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="184.0" x2="334.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="188.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,2</text><line x1="34.0" y1="154.0" x2="334.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="158.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,4</text><line x1="34.0" y1="124.0" x2="334.0" y2="124.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="128.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,6</text><line x1="34.0" y1="94.0" x2="334.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="98.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,8</text><line x1="34.0" y1="64.0" x2="334.0" y2="64.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="68.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="34.0" x2="334.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1,2</text><line x1="34.0" y1="214.0" x2="345.0" y2="214.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="348.0,214.0 341.6,211.1 341.6,216.9" fill="#0A0F1F"/><line x1="34.0" y1="214.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">sin i₁</text><text x="344.0" y="247.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">sin i₂</text><circle cx="34.0" cy="214.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="116.5" cy="163.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="195.2" cy="118.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="251.5" cy="83.5" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="281.5" cy="67.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><path d="M34.0 214.0L319.0 43.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


4. $\dfrac{0{,}98}{0{,}66} \approx 1{,}5$ : l’indice est environ $1{,}5$.
:::

#### Exercice Un prisme et deux couleurs
L’indice d’un verre est $1{,}51$ pour le rouge et $1{,}53$ pour le violet. Un rayon de lumière blanche arrive de l’air sur ce verre avec un angle d’incidence de $60{,}0^\circ$.
1. Calculer l’angle de réfraction pour le rouge. Arrondir au dixième.
2. Calculer l’angle de réfraction pour le violet. Arrondir au dixième.
3. Quelle radiation est la plus déviée ?
4. Pourquoi une vitre à faces parallèles ne donne-t-elle pas d’arc-en-ciel visible ?

::: corrige
1. $\sin i_{2} = \dfrac{\sin 60{,}0^\circ}{1{,}51} \approx 0{,}5735$, donc $i_{2} \approx 35{,}0^\circ$.
2. $\sin i_{2} = \dfrac{\sin 60{,}0^\circ}{1{,}53} \approx 0{,}5660$, donc $i_{2} \approx 34{,}5^\circ$.
3. Le violet : il se rapproche davantage de la normale.
4. À la sortie, toutes les radiations reprennent la direction du rayon incident : elles sont parallèles et presque confondues.
:::

### Niveau 4 · Problèmes

#### Exercice La pièce au fond du bol
On pose une pièce au fond d’un bol rempli d’eau. Un rayon part de la pièce et arrive à la surface avec un angle d’incidence de $30^\circ$.
1. Calculer l’angle de réfraction dans l’air. Arrondir au degré.
2. Faire un schéma. Prolonger en pointillés le rayon qui sort de l’eau.
3. L’œil croit que la lumière vient en ligne droite. La pièce semble-t-elle plus près ou plus loin de la surface ?

::: corrige
1. $\sin i_{2} = 1{,}33 \times \sin 30^\circ = 0{,}665$, donc $i_{2} \approx 42^\circ$.
2. Le rayon sort en s’écartant de la normale.

<figure class="fig"><svg viewBox="0 0 330 190" width="330" height="190" font-family="Inter"><rect x="20" y="70" width="280" height="100" fill="#BFDBFF"/><line x1="20.0" y1="70.0" x2="300.0" y2="70.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="150.0" y1="14.0" x2="150.0" y2="150.0" stroke="#0A0F1F" stroke-width="1.2" stroke-dasharray="5 4"/><ellipse cx="103.8" cy="152" rx="15" ry="4" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.6"/><line x1="103.8" y1="150.0" x2="150.0" y2="70.0" stroke="#F28C28" stroke-width="2"/><polygon points="129.2,106.0 122.0,111.4 128.1,114.9" fill="#F28C28"/><line x1="150.0" y1="70.0" x2="199.6" y2="14.9" stroke="#F28C28" stroke-width="2"/><polygon points="177.3,39.7 169.1,43.5 174.3,48.2" fill="#F28C28"/><line x1="150.0" y1="70.0" x2="103.8" y2="121.3" stroke="#F28C28" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="103.8" cy="121.3" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="92.0" y="124.0" fill="#FF5A4E" font-size="12" text-anchor="end" font-weight="700">pièce vue ici</text><text x="262.0" y="60.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">air</text><text x="262.0" y="160.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">eau</text><text x="62.0" y="162.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">pièce</text></svg></figure>


3. Plus près de la surface : on la voit dans le prolongement du rayon réfracté.
:::

#### Exercice Une vitre
Un rayon arrive de l’air sur une vitre à faces parallèles, avec un angle d’incidence de $50^\circ$.
1. Calculer l’angle de réfraction dans le verre. Arrondir au dixième.
2. Avec quel angle le rayon arrive-t-il sur la seconde face ? (Utiliser les angles alternes-internes.)
3. Calculer l’angle avec lequel il ressort dans l’air. Que remarque-t-on ?

::: corrige
1. $\sin i_{2} = \dfrac{\sin 50^\circ}{1{,}50} \approx 0{,}511$, donc $i_{2} \approx 30{,}7^\circ$.
2. $30{,}7^\circ$ : les deux normales sont parallèles, les angles alternes-internes sont égaux.
3. $1{,}50 \times \sin 30{,}7^\circ \approx 0{,}766$, donc l’angle est environ $50^\circ$. Le rayon ressort parallèle au rayon incident.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Un rayon laser passe de l’air dans du plexiglas avec un angle d’incidence de $42^\circ$.
1. Faire un schéma avec la normale, le rayon incident, le rayon réfléchi et le rayon réfracté.
2. Donner l’angle de réflexion.
3. Écrire la loi de Snell-Descartes pour la réfraction.
4. Calculer l’angle de réfraction. Arrondir au degré.
5. On remplace le plexiglas par de l’eau. Le rayon est-il plus ou moins dévié ? Justifier.

::: corrige
1. Le schéma :

<figure class="fig"><svg viewBox="0 0 260 204" width="260" height="204" font-family="Inter"><rect x="10" y="104" width="240" height="94" fill="#DCEBEA"/><line x1="10.0" y1="104.0" x2="250.0" y2="104.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="130.0" y1="10.0" x2="130.0" y2="196.0" stroke="#0A0F1F" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="68.4" y1="35.6" x2="130.0" y2="104.0" stroke="#F28C28" stroke-width="2"/><polygon points="102.3,73.2 99.4,64.7 94.1,69.4" fill="#F28C28"/><path d="M107.2 78.7A34 34 0 0 1 130.0 70.0" fill="none" stroke="#2F5BFF" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><text x="113.2" y="64.1" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">i₁</text><line x1="130.0" y1="104.0" x2="171.3" y2="186.2" stroke="#F28C28" stroke-width="2"/><polygon points="152.7,149.2 152.1,140.2 145.9,143.4" fill="#F28C28"/><path d="M148.0 139.7A40 40 0 0 1 130.0 144.0" fill="none" stroke="#2F5BFF" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><text x="148.5" y="160.5" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">i₂</text><line x1="130.0" y1="104.0" x2="191.6" y2="35.6" stroke="#F28C28" stroke-width="2"/><polygon points="163.9,66.4 155.7,70.2 160.9,74.9" fill="#F28C28"/><text x="20.0" y="26.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="700">air</text><text x="20.0" y="188.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="700">plexiglas</text></svg></figure>


2. $42^\circ$
3. $n_{1} \times \sin i_{1} = n_{2} \times \sin i_{2}$
4. $\sin i_{2} = \dfrac{\sin 42^\circ}{1{,}49} \approx 0{,}449$, donc $i_{2} \approx 27^\circ$.
5. Moins dévié. $\sin i_{2} = \dfrac{\sin 42^\circ}{1{,}33} \approx 0{,}503$, donc $i_{2} \approx 30^\circ$ : cet angle est plus proche de $42^\circ$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
On veut connaître l’indice d’un verre. On trace $\sin i_{1}$ en fonction de $\sin i_{2}$ pour un rayon qui passe de l’air dans ce verre.

<figure class="fig"><svg viewBox="0 0 360 254" width="360" height="254" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="84.0" y1="34.0" x2="84.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="84.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,1</text><line x1="134.0" y1="34.0" x2="134.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="134.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,2</text><line x1="184.0" y1="34.0" x2="184.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="184.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,3</text><line x1="234.0" y1="34.0" x2="234.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="234.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,4</text><line x1="284.0" y1="34.0" x2="284.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="284.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,5</text><line x1="334.0" y1="34.0" x2="334.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="334.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,6</text><line x1="34.0" y1="214.0" x2="334.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="218.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="178.0" x2="334.0" y2="178.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="182.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,2</text><line x1="34.0" y1="142.0" x2="334.0" y2="142.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="146.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,4</text><line x1="34.0" y1="106.0" x2="334.0" y2="106.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="110.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,6</text><line x1="34.0" y1="70.0" x2="334.0" y2="70.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="74.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,8</text><line x1="34.0" y1="34.0" x2="334.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="214.0" x2="345.0" y2="214.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="348.0,214.0 341.6,211.1 341.6,216.9" fill="#0A0F1F"/><line x1="34.0" y1="214.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">sin i₁</text><text x="344.0" y="247.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">sin i₂</text><path d="M34.0 214.0L84.0 185.2L134.0 156.4L184.0 127.6L234.0 98.8L284.0 70.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="34.0" cy="214.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="84.0" cy="185.2" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="134.0" cy="156.4" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="184.0" cy="127.6" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="234.0" cy="98.8" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="284.0" cy="70.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/></svg></figure>


1. Quelle est la nature de la courbe ? Que peut-on en déduire ?
2. Montrer que le coefficient directeur est l’indice du verre.
3. Calculer cet indice avec le point d’abscisse $0{,}5$.
4. Calculer l’angle de réfraction pour $i_{1} = 30^\circ$. Arrondir au degré.
5. Un prisme fait de ce verre reçoit de la lumière blanche. Décrire ce qu’on observe sur un écran et donner l’explication.

::: corrige
1. Une droite qui passe par l’origine : $\sin i_{1}$ est proportionnel à $\sin i_{2}$.
2. $1{,}00 \times \sin i_{1} = n \times \sin i_{2}$ : le coefficient de proportionnalité est $n$.
3. $\dfrac{0{,}8}{0{,}5} = 1{,}6$ : l’indice est $1{,}6$.
4. $\sin i_{2} = \dfrac{0{,}5}{1{,}6} = 0{,}3125$, donc $i_{2} \approx 18^\circ$.
5. On observe un spectre continu, du rouge au violet. L’indice du verre dépend de la longueur d’onde : chaque radiation est déviée différemment.
:::

#### Exercice Défi : quand le rayon ne sort plus {Approfondissement}
Un rayon se propage dans l’eau et arrive à la surface qui le sépare de l’air avec un angle d’incidence $i_{1}$.
1. Calculer l’angle de réfraction pour $i_{1} = 45^\circ$. Arrondir au degré.
2. Essayer avec $i_{1} = 55^\circ$. Que dit la calculatrice ? Pourquoi ?
3. Quel est l’angle d’incidence pour lequel $i_{2} = 90^\circ$ ? Arrondir au dixième.
4. Que devient la lumière quand l’angle d’incidence dépasse cette valeur ?

::: corrige
1. $\sin i_{2} = 1{,}33 \times \sin 45^\circ \approx 0{,}940$, donc $i_{2} \approx 70^\circ$.
2. $1{,}33 \times \sin 55^\circ \approx 1{,}09$ : la calculatrice affiche une erreur, car un sinus ne dépasse pas $1$. Il n’y a pas de rayon réfracté.
3. $\sin i_{1} = \dfrac{1{,}00 \times \sin 90^\circ}{1{,}33} \approx 0{,}752$, donc $i_{1} \approx 48{,}8^\circ$.
4. Toute la lumière est réfléchie dans l’eau : c’est la **réflexion totale**, utilisée dans les fibres optiques.
:::
