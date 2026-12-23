---
titre: Mesures et incertitudes
niveau: 1re spé
matiere: physique-chimie
numero: 22
objectifs: Exploiter une série de mesures | Évaluer une incertitude de type A | Évaluer une incertitude de type B | Écrire et comparer un résultat
---

## Le cours

### 1. La variabilité de la mesure

::: rappel
Quand on répète une mesure, on ne trouve pas toujours la même valeur. Pour $N$ mesures indépendantes :

- la **moyenne** $\bar{x}$ est la meilleure estimation de la grandeur ;
- l’**écart-type** $s$ mesure la **dispersion** des valeurs.
:::

::: prop D’où vient la dispersion ?
De l’**instrument** (graduations, qualité), du **protocole** (façon de lire, de déclencher), de l’**opérateur** et des conditions (température, vent…). Un bon instrument et un protocole soigné donnent des valeurs resserrées.
:::

::: methode Un histogramme au tableur
1. Entrer les mesures dans une colonne, par exemple de A1 à A24.
2. Calculer `=MOYENNE(A1:A24)` et `=ECARTYPE.STANDARD(A1:A24)`.
3. Choisir des classes de même largeur et compter les mesures dans chaque classe.
4. Sélectionner les mesures et insérer un graphique de type **histogramme**.
:::

<figure class="fig"><svg viewBox="0 0 300 144" width="300" height="144" font-family="Inter"><line x1="44.0" y1="106.0" x2="282.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="110.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0</text><line x1="44.0" y1="90.0" x2="282.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">2</text><line x1="44.0" y1="74.0" x2="282.0" y2="74.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="78.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><line x1="44.0" y1="58.0" x2="282.0" y2="58.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="62.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">6</text><line x1="44.0" y1="42.0" x2="282.0" y2="42.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="46.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">8</text><line x1="44.0" y1="26.0" x2="282.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">10</text><rect x="44" y="82.0" width="46" height="24.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="90" y="50.0" width="46" height="56.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="136" y="34.0" width="46" height="72.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="182" y="74.0" width="46" height="32.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="228" y="98.0" width="46" height="8.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><text x="44.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">337</text><text x="90.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">339</text><text x="136.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">341</text><text x="182.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">343</text><text x="228.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">345</text><text x="274.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">347</text><line x1="44.0" y1="106.0" x2="286.0" y2="106.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="44.0" y1="106.0" x2="44.0" y2="18.0" stroke="#0A0F1F" stroke-width="1.7"/><text x="6.0" y="11.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">nombre de mesures</text><text x="159.0" y="137.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="600">célérité (m·s⁻¹)</text></svg><figcaption>24 mesures de la célérité du son dans l’air.</figcaption></figure>


### 2. L’incertitude-type

::: def
L’**incertitude-type** $u(x)$ estime l’étendue des valeurs que l’on peut raisonnablement attribuer à la grandeur $x$. Elle a la même unité que $x$.
:::

| | Évaluation de **type A** | Évaluation de **type B** |
|---|---|---|
| **Quand ?** | on a une **série** de mesures | on n’a qu’**une seule** mesure |
| **Comment ?** | par un calcul **statistique** | avec les caractéristiques de l’**instrument** |

::: formule Type A
Le résultat est la moyenne de $N$ mesures indépendantes d’écart-type $s$ :

$$u(\bar{x}) = \dfrac{s}{\sqrt{N}}$$
:::

::: formule Type B : deux cas courants
- **Lecture sur une graduation** (règle, éprouvette, thermomètre à liquide…), où $d$ est la valeur d’une graduation :

$$u(x) = \dfrac{d}{\sqrt{12}}$$

- **Tolérance donnée par le fabricant** : « $\pm\,t$ » sur l’instrument ou dans sa notice :

$$u(x) = \dfrac{t}{\sqrt{3}}$$
:::

::: astuce
Ces formules sont en général rappelées dans l’énoncé. Il faut surtout savoir laquelle choisir.
:::

::: exemple Une pipette jaugée
Sur une pipette, on lit « $20$ mL $\pm\,0{,}03$ mL ». $u(V) = \dfrac{0{,}03}{\sqrt{3}} \approx 0{,}017$ mL. On écrit : $V = 20{,}00$ mL, avec $u(V) = 0{,}02$ mL.
:::

### 3. Écrire le résultat

::: methode
1. Arrondir l’incertitude-type à **un** chiffre significatif.
2. Arrondir la valeur au **même rang décimal**.
3. Écrire l’unité.
:::

::: exemple
$\bar{c} = 341{,}42$ m·s⁻¹ et $u(c) = 0{,}425$ m·s⁻¹. On écrit : $c = 341{,}4$ m·s⁻¹, avec $u(c) = 0{,}4$ m·s⁻¹.
:::

### 4. Comparer à une valeur de référence

::: prop
On compare l’**écart** entre le résultat et la valeur de référence à l’**incertitude-type**.

- Écart du même ordre que $u(x)$, ou plus petit : le résultat est **compatible** avec la référence.
- Écart beaucoup plus grand que $u(x)$ : il n’est **pas compatible**. Il faut chercher la cause (protocole, instrument mal réglé, modèle trop simple).
:::

::: attention
Une petite incertitude-type ne garantit pas un résultat juste : une balance mal réglée donne des valeurs très resserrées, mais toutes fausses.
:::

## Exercices

*Lecture sur une graduation $d$ : $u = \dfrac{d}{\sqrt{12}}$. Tolérance $\pm\,t$ : $u = \dfrac{t}{\sqrt{3}}$. Moyenne de $N$ mesures : $u = \dfrac{s}{\sqrt{N}}$.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. L’écart-type mesure la … des valeurs.
2. Une évaluation de type A s’appuie sur une … de mesures.
3. Une évaluation de type B s’appuie sur les caractéristiques de l’…
4. On arrondit l’incertitude-type à … chiffre significatif.

::: corrige
1. dispersion
2. série
3. instrument
4. un
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Avec une seule mesure, on ne peut pas évaluer d’incertitude.
2. Si on prend quatre fois plus de mesures, l’incertitude-type sur la moyenne est divisée par $2$ (à écart-type égal).
3. L’incertitude-type n’a pas d’unité.
4. Une série très resserrée peut donner un résultat faux.

::: corrige
1. **Faux.** On fait une évaluation de **type B**, avec les caractéristiques de l’instrument.
2. **Vrai**, car $\sqrt{4} = 2$.
3. **Faux.** Elle a la même **unité** que la grandeur.
4. **Vrai**, par exemple si l’instrument est mal réglé.
:::

#### Exercice Type A ou type B ? {Échauffement}
Pour chaque situation, dire quel type d’évaluation convient.
1. On lit une fois la température d’un bain sur un thermomètre.
2. Dix groupes mesurent la même distance focale et mettent leurs résultats en commun.
3. On prélève une fois un volume avec une pipette jaugée.
4. On chronomètre vingt fois la chute d’une bille.

::: corrige
1. Type B.
2. Type A.
3. Type B.
4. Type A.
:::

#### Exercice Écrire correctement un résultat {Échauffement}
Écrire chaque résultat avec le bon nombre de chiffres.
1. $m = 12{,}347$ g et $u(m) = 0{,}023$ g
2. $T = 1{,}9862$ s et $u(T) = 0{,}0061$ s
3. $d = 152{,}7$ cm et $u(d) = 1{,}2$ cm
4. $c = 0{,}10438$ mol·L⁻¹ et $u(c) = 0{,}00038$ mol·L⁻¹

::: corrige
1. $m = 12{,}35$ g, avec $u(m) = 0{,}02$ g.
2. $T = 1{,}986$ s, avec $u(T) = 0{,}006$ s.
3. $d = 153$ cm, avec $u(d) = 1$ cm.
4. $c = 0{,}1044$ mol·L⁻¹, avec $u(c) = 0{,}0004$ mol·L⁻¹.
:::

### Niveau 2 · Évaluer une incertitude-type

#### Exercice Lire une graduation {Échauffement}
Calculer l’incertitude-type sur une lecture unique, puis l’arrondir.
1. Règle graduée en millimètres.
2. Éprouvette graduée tous les $2$ mL.
3. Burette graduée tous les $0{,}1$ mL.
4. Thermomètre gradué tous les $0{,}5$ °C.

::: corrige
1. $\dfrac{1}{\sqrt{12}} \approx 0{,}29$ : $0{,}3$ mm.
2. $\dfrac{2}{\sqrt{12}} \approx 0{,}58$ : $0{,}6$ mL.
3. $\dfrac{0{,}1}{\sqrt{12}} \approx 0{,}029$ : $0{,}03$ mL.
4. $\dfrac{0{,}5}{\sqrt{12}} \approx 0{,}14$ : $0{,}1$ °C.
:::

#### Exercice Utiliser une tolérance
Calculer l’incertitude-type, puis écrire le résultat.
1. Fiole jaugée : $100$ mL $\pm\,0{,}1$ mL.
2. Balance : masse lue $5{,}482$ g, tolérance $\pm\,0{,}002$ g.
3. Conducteur ohmique : $220$ Ω, tolérance $5$ %.
4. Voltmètre : tension lue $4{,}53$ V. La notice indique une tolérance égale à $0{,}5$ % de la valeur lue plus $0{,}02$ V.

::: corrige
1. $u(V) = \dfrac{0{,}1}{\sqrt{3}} \approx 0{,}06$ mL. $V = 100{,}00$ mL, avec $u(V) = 0{,}06$ mL.
2. $u(m) = \dfrac{0{,}002}{\sqrt{3}} \approx 0{,}001$ g. $m = 5{,}482$ g, avec $u(m) = 0{,}001$ g.
3. $t = 0{,}05 \times 220 = 11$ Ω et $u(R) = \dfrac{11}{\sqrt{3}} \approx 6$ Ω. $R = 220$ Ω, avec $u(R) = 6$ Ω.
4. $t = 0{,}005 \times 4{,}53 + 0{,}02 \approx 0{,}043$ V et $u(U) = \dfrac{0{,}043}{\sqrt{3}} \approx 0{,}02$ V. $U = 4{,}53$ V, avec $u(U) = 0{,}02$ V.
:::

#### Exercice Une distance focale
Huit groupes mesurent la distance focale d’une même lentille, en cm :

$19{,}8$ ; $20{,}1$ ; $20{,}4$ ; $19{,}9$ ; $20{,}2$ ; $20{,}0$ ; $20{,}3$ ; $19{,}7$

1. Calculer la moyenne.
2. Donner l’écart-type $s$ avec la calculatrice.
3. Calculer l’incertitude-type sur la moyenne.
4. Écrire le résultat.
5. Le fabricant indique $f' = 20{,}0$ cm. Le résultat est-il compatible ?

::: corrige
1. $\bar{f'} = 20{,}05$ cm
2. $s \approx 0{,}245$ cm
3. $u(f') = \dfrac{0{,}245}{\sqrt{8}} \approx 0{,}087$ cm, arrondie à $0{,}09$ cm.
4. $f' = 20{,}05$ cm, avec $u(f') = 0{,}09$ cm.
5. L’écart est $0{,}05$ cm, plus petit que l’incertitude-type : le résultat est compatible avec la valeur du fabricant.
:::

### Niveau 3 · Exploiter

#### Exercice Lire un histogramme {Échauffement}
Une classe mesure la période d’un pendule. Voici l’histogramme des résultats.

<figure class="fig"><svg viewBox="0 0 300 144" width="300" height="144" font-family="Inter"><line x1="44.0" y1="106.0" x2="282.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="110.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0</text><line x1="44.0" y1="90.0" x2="282.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">2</text><line x1="44.0" y1="74.0" x2="282.0" y2="74.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="78.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><line x1="44.0" y1="58.0" x2="282.0" y2="58.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="62.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">6</text><line x1="44.0" y1="42.0" x2="282.0" y2="42.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="46.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">8</text><line x1="44.0" y1="26.0" x2="282.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">10</text><rect x="44" y="90.0" width="46" height="16.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="90" y="58.0" width="46" height="48.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="136" y="34.0" width="46" height="72.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="182" y="66.0" width="46" height="40.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="228" y="90.0" width="46" height="16.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><text x="44.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">1,92</text><text x="90.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">1,96</text><text x="136.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">2</text><text x="182.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">2,04</text><text x="228.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">2,08</text><text x="274.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">2,12</text><line x1="44.0" y1="106.0" x2="286.0" y2="106.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="44.0" y1="106.0" x2="44.0" y2="18.0" stroke="#0A0F1F" stroke-width="1.7"/><text x="6.0" y="11.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">nombre de mesures</text><text x="159.0" y="137.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="600">période (s)</text></svg></figure>


1. Combien de mesures a-t-on réalisées ?
2. Dans quelle classe y a-t-il le plus de mesures ?
3. La moyenne est $2{,}018$ s et l’écart-type $0{,}044$ s. Calculer l’incertitude-type sur la moyenne et écrire le résultat.
4. Une autre classe obtient un histogramme deux fois plus étalé. Citer deux causes possibles.

::: corrige
1. $2 + 6 + 9 + 5 + 2 = 24$ mesures.
2. Entre $2{,}00$ s et $2{,}04$ s.
3. $u(T) = \dfrac{0{,}044}{\sqrt{24}} \approx 0{,}009$ s. $T = 2{,}018$ s, avec $u(T) = 0{,}009$ s.
4. Par exemple : un chronomètre déclenché à la main au lieu d’un capteur, ou la mesure d’une seule période au lieu de dix.
:::

#### Exercice Deux instruments
On mesure plusieurs fois le même volume d’eau avec deux instruments.

| | Moyenne (mL) | Écart-type (mL) | Nombre de mesures |
|---|---|---|---|
| **Éprouvette** | $49{,}6$ | $0{,}80$ | $16$ |
| **Fiole jaugée** | $50{,}02$ | $0{,}06$ | $16$ |

1. Quel instrument donne les mesures les moins dispersées ?
2. Calculer l’incertitude-type sur la moyenne pour chaque instrument.
3. Le volume de référence est $50{,}00$ mL. Les deux résultats sont-ils compatibles avec cette valeur ?
4. Combien de mesures faudrait-il faire avec l’éprouvette pour obtenir une incertitude-type de $0{,}10$ mL ?

::: corrige
1. La fiole jaugée : son écart-type est beaucoup plus petit.
2. Éprouvette : $\dfrac{0{,}80}{\sqrt{16}} = 0{,}20$ mL. Fiole : $\dfrac{0{,}06}{\sqrt{16}} = 0{,}015$ mL, soit $0{,}02$ mL.
3. Éprouvette : l’écart est $0{,}4$ mL, soit $2$ fois l’incertitude-type : il est du même ordre, le résultat reste compatible. Fiole : l’écart est $0{,}02$ mL, du même ordre que l’incertitude-type : compatible.
4. $\sqrt{N} = \dfrac{0{,}80}{0{,}10} = 8$, donc $N = 64$ mesures.
:::

#### Exercice Compatible ou non ?
Quatre groupes mesurent la célérité du son dans l’air à $20$ °C. La valeur de référence est $343$ m·s⁻¹.

| Groupe | $c$ (m·s⁻¹) | $u(c)$ (m·s⁻¹) |
|---|---|---|
| A | $341$ | $3$ |
| B | $318$ | $4$ |
| C | $343{,}5$ | $0{,}6$ |
| D | $350$ | $10$ |

1. Calculer l’écart à la valeur de référence pour chaque groupe.
2. Quels résultats sont compatibles avec la référence ?
3. Quel groupe a obtenu la mesure la plus précise ?
4. Proposer une cause possible pour le résultat du groupe B.

::: corrige
1. A : $2$ m·s⁻¹ ; B : $25$ m·s⁻¹ ; C : $0{,}5$ m·s⁻¹ ; D : $7$ m·s⁻¹.
2. A, C et D : l’écart est plus petit que l’incertitude-type. Pour B, l’écart est environ $6$ fois l’incertitude-type : le résultat n’est pas compatible.
3. Le groupe C : son incertitude-type est la plus petite.
4. Par exemple une distance mal mesurée entre les deux micros (toujours la même erreur).
:::

### Niveau 4 · Problèmes

#### Exercice Mesurer g
Un groupe mesure l’intensité de la pesanteur, en N·kg⁻¹ :

$9{,}74$ ; $9{,}86$ ; $9{,}79$ ; $9{,}83$ ; $9{,}90$ ; $9{,}77$ ; $9{,}81$ ; $9{,}85$ ; $9{,}72$

1. Quelles formules de tableur faut-il écrire pour calculer la moyenne et l’écart-type, si les valeurs sont dans les cellules A1 à A9 ?
2. Calculer la moyenne et l’écart-type.
3. Quelle formule de tableur donne l’incertitude-type sur la moyenne ? La calculer.
4. Écrire le résultat et le comparer à la valeur de référence, $9{,}81$ N·kg⁻¹.

::: corrige
1. `=MOYENNE(A1:A9)` et `=ECARTYPE.STANDARD(A1:A9)`
2. $\bar{g} \approx 9{,}808$ N·kg⁻¹ et $s \approx 0{,}059$ N·kg⁻¹.
3. `=ECARTYPE.STANDARD(A1:A9)/RACINE(9)`. On trouve $u(g) = \dfrac{0{,}059}{\sqrt{9}} \approx 0{,}02$ N·kg⁻¹.
4. $g = 9{,}81$ N·kg⁻¹, avec $u(g) = 0{,}02$ N·kg⁻¹. Le résultat est compatible avec la référence.
:::

#### Exercice Choisir son matériel
Pour préparer une solution, on doit prélever $20{,}0$ mL. On dispose d’une éprouvette de $25$ mL graduée tous les $0{,}5$ mL, d’une burette graduée tous les $0{,}1$ mL et d’une pipette jaugée de $20$ mL ($\pm\,0{,}03$ mL).
1. Calculer l’incertitude-type sur le volume pour chaque instrument (une seule lecture).
2. Classer les instruments du plus précis au moins précis.
3. Pour la burette, on lit le zéro, puis le volume final. Pourquoi l’incertitude réelle est-elle plus grande que celle calculée ?
4. Quel instrument choisir pour une dilution ? Et pour ajouter un réactif en excès ?

::: corrige
1. Éprouvette : $\dfrac{0{,}5}{\sqrt{12}} \approx 0{,}14$ mL. Burette : $\dfrac{0{,}1}{\sqrt{12}} \approx 0{,}029$ mL. Pipette : $\dfrac{0{,}03}{\sqrt{3}} \approx 0{,}017$ mL.
2. Pipette jaugée, burette, éprouvette.
3. Il y a deux lectures : chacune apporte une incertitude.
4. La pipette jaugée pour une dilution, car le volume doit être précis. L’éprouvette suffit pour un réactif en excès.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Six groupes réalisent le même titrage. Les volumes à l’équivalence sont, en mL :

$12{,}4$ ; $12{,}6$ ; $12{,}5$ ; $12{,}3$ ; $12{,}7$ ; $12{,}5$

1. Définir qualitativement une incertitude-type.
2. Calculer la moyenne et l’écart-type.
3. Calculer l’incertitude-type sur la moyenne et écrire le résultat.
4. Un groupe n’a fait qu’une mesure, avec une burette graduée tous les $0{,}1$ mL. Quel type d’évaluation peut-il faire ? Calculer l’incertitude-type.
5. L’incertitude-type de la question 4 est plus petite que l’écart-type de la question 2. Quelle autre cause de dispersion n’a-t-elle pas prise en compte ?

::: corrige
1. C’est une estimation de l’étendue des valeurs que l’on peut raisonnablement attribuer à la grandeur mesurée.
2. $\bar{V} = 12{,}5$ mL et $s \approx 0{,}14$ mL.
3. $u(V) = \dfrac{0{,}14}{\sqrt{6}} \approx 0{,}06$ mL. $V = 12{,}50$ mL, avec $u(V) = 0{,}06$ mL.
4. Type B : $u(V) = \dfrac{0{,}1}{\sqrt{12}} \approx 0{,}03$ mL.
5. Le repérage du changement de couleur à l’équivalence, qui dépend de l’opérateur (et la taille des gouttes).
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
On mesure la résistance $R$ d’un conducteur ohmique de deux façons.
1. Méthode 1 : on lit une fois $R = 98{,}6$ Ω sur un ohmmètre. La notice indique une tolérance de $\pm\,1{,}0$ Ω. Calculer l’incertitude-type et écrire le résultat.
2. Méthode 2 : on calcule $R = \dfrac{U}{I}$ pour $25$ couples de mesures. La moyenne est $99{,}42$ Ω et l’écart-type $1{,}8$ Ω. Calculer l’incertitude-type et écrire le résultat.
3. Nommer le type d’évaluation dans chaque cas.
4. Quelle méthode est la plus précise ?
5. L’anneau de couleur du composant indique $100$ Ω à $5$ %. Les deux résultats sont-ils cohérents avec cette indication ?

::: corrige
1. $u(R) = \dfrac{1{,}0}{\sqrt{3}} \approx 0{,}6$ Ω. $R = 98{,}6$ Ω, avec $u(R) = 0{,}6$ Ω.
2. $u(R) = \dfrac{1{,}8}{\sqrt{25}} = 0{,}36$ Ω, arrondie à $0{,}4$ Ω. $R = 99{,}4$ Ω, avec $u(R) = 0{,}4$ Ω.
3. Méthode 1 : type B. Méthode 2 : type A.
4. La méthode 2 : son incertitude-type est plus petite.
5. Oui : la tolérance est $0{,}05 \times 100 = 5$ Ω. Les deux valeurs sont bien entre $95$ Ω et $105$ Ω.
:::

#### Exercice Défi : combien de mesures ? {Approfondissement}
Pour mesurer une durée, on peut utiliser un capteur, une seule fois, avec une incertitude-type de $0{,}010$ s. On peut aussi chronométrer à la main : une série de mesures a alors un écart-type $s = 0{,}12$ s.
1. Calculer l’incertitude-type sur la moyenne de $9$ mesures à la main, puis de $36$ mesures.
2. Combien de mesures à la main faut-il pour être aussi précis que le capteur ?
3. On chronomètre maintenant la durée de $10$ périodes d’un pendule, puis on divise par $10$. L’écart-type sur la durée totale est toujours $0{,}12$ s. Quel est l’écart-type sur une période ?
4. Combien de mesures faut-il alors pour égaler le capteur ? Conclure.

::: corrige
1. $\dfrac{0{,}12}{\sqrt{9}} = 0{,}040$ s et $\dfrac{0{,}12}{\sqrt{36}} = 0{,}020$ s.
2. $\sqrt{N} = \dfrac{0{,}12}{0{,}010} = 12$, donc $N = 144$ mesures.
3. $\dfrac{0{,}12}{10} = 0{,}012$ s.
4. $\sqrt{N} = \dfrac{0{,}012}{0{,}010} = 1{,}2$, donc $N = 1{,}44$ : $2$ mesures suffisent. Améliorer le protocole est bien plus efficace que répéter un mauvais protocole.
:::
