---
titre: Les lois de l’électricité
niveau: 3e
matiere: physique-chimie
numero: 13
objectifs: Utiliser les lois des tensions | Utiliser les lois des intensités | Appliquer la loi d’Ohm | Résoudre un problème de circuit étape par étape
---

## Le cours

### 1. Mesurer

::: rappel
| Grandeur | Unité | Appareil | Branchement |
|---|---|---|---|
| Tension $U$ | volt (V) | voltmètre | en **dérivation** |
| Intensité $I$ | ampère (A) | ampèremètre | en **série** |
| Résistance $R$ | ohm (Ω) | ohmmètre | sur le dipôle **seul**, hors du circuit |
:::

### 2. Dans un circuit en série

::: prop
- L’**intensité** est la **même** en tout point du circuit.
- **Additivité des tensions** : la tension aux bornes du générateur est égale à la **somme** des tensions aux bornes des autres dipôles.
:::

<figure class="fig"><svg viewBox="0 0 398 176" width="398" height="176" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="364.0" y1="34.0" x2="364.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="185.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="199.0" cy="34.0" r="14.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="199.0" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><line x1="213.0" y1="34.0" x2="364.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="125.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="125.0" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="144.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R</text><line x1="163.0" y1="100.0" x2="241.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="254.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="244.8" y1="90.8" x2="263.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="244.8" y1="109.2" x2="263.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="254.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L</text><line x1="267.0" y1="100.0" x2="364.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M114.0 100V140H131.0M157.0 140H174.0V100" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="144.0" cy="140.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="144.0" y="145.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="114.0" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="174.0" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="179.0" y="144.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">U₁</text><path d="M224.0 100V140H241.0M267.0 140H284.0V100" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="254.0" cy="140.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="254.0" y="145.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="224.0" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="284.0" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="289.0" y="144.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">U₂</text></svg><figcaption>U = U₁ + U₂. L’intensité est la même dans R et dans L.</figcaption></figure>


### 3. Dans un circuit avec des dérivations

::: prop
- **Unicité des tensions** : les tensions aux bornes de dipôles branchés en dérivation sont **égales**.
- **Additivité des intensités** : l’intensité dans la branche du générateur est égale à la **somme** des intensités dans les autres branches.
:::

<figure class="fig"><svg viewBox="0 0 368 202" width="368" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="334.0" y1="34.0" x2="334.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="170.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="184.0" cy="34.0" r="14.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="184.0" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><line x1="198.0" y1="34.0" x2="334.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="50.0,34 61.0,28 61.0,40" fill="#FF5A4E"/><text x="56.0" y="23.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I</text><line x1="34.0" y1="100.0" x2="171.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="184.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="174.8" y1="90.8" x2="193.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="174.8" y1="109.2" x2="193.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="184.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="197.0" y1="100.0" x2="334.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,100 51.0,94 51.0,106" fill="#FF5A4E"/><text x="56.0" y="89.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₁</text><line x1="34.0" y1="166.0" x2="171.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="184.0" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="174.8" y1="156.8" x2="193.2" y2="175.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="174.8" y1="175.2" x2="193.2" y2="156.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="184.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="197.0" y1="166.0" x2="334.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,166 51.0,160 51.0,172" fill="#FF5A4E"/><text x="56.0" y="155.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₂</text><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="334.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="end" font-weight="700">A</text><text x="343.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">B</text></svg><figcaption>I = I₁ + I₂. Les deux lampes ont la même tension.</figcaption></figure>


### 4. La loi d’Ohm

::: thm Loi d’Ohm
La tension aux bornes d’un conducteur ohmique est **proportionnelle** à l’intensité du courant qui le traverse :
$$U = R \times I \qquad\qquad I = \dfrac{U}{R} \qquad\qquad R = \dfrac{U}{I}$$
$U$ en volts (V), $R$ en ohms (Ω), $I$ en ampères (A).
:::

::: attention
- On convertit toujours les **milliampères** : $1$ mA $= 0{,}001$ A.
- $U$ est la tension aux bornes **de ce conducteur**, pas forcément celle du générateur.
:::

### 5. Résoudre un problème

::: methode
1. Repérer si les dipôles sont en série ou en dérivation.
2. Écrire la loi des tensions ou des intensités qui convient.
3. Appliquer la loi d’Ohm au conducteur dont on connaît deux grandeurs.
:::

::: exemple
Un générateur de $9$ V alimente en série une lampe de $6$ V et un conducteur ohmique de $30$ Ω.
- Loi des tensions : $U_{R} = 9 - 6 = 3$ V.
- Loi d’Ohm : $I = \dfrac{3}{30} = 0{,}1$, soit $0{,}1$ A.
- Le circuit est en série : la lampe est aussi traversée par $0{,}1$ A.
:::

## Exercices

### Niveau 1 · Connaître les lois

#### Exercice Quelle loi ? {Échauffement}
Recopier et compléter avec « tension » ou « intensité », au pluriel si nécessaire.
1. Grandeur qui est la même partout dans un circuit en série : …
2. Grandeur qui est la même aux bornes de deux lampes en dérivation : …
3. Grandeurs qui s’additionnent dans un circuit en série : les …
4. Grandeurs qui s’additionnent dans un circuit en dérivation : les …

::: corrige
1. intensité
2. tension
3. tensions
4. intensités
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Un ampèremètre se branche en dérivation.
2. Dans un conducteur ohmique, si la tension double, l’intensité double.
3. $250$ mA, c’est $2{,}5$ A.
4. À la même tension, plus la résistance est grande, plus l’intensité est petite.

::: corrige
1. **Faux.** Il se branche en **série**.
2. **Vrai** : elles sont proportionnelles.
3. **Faux.** C’est $0{,}25$ A.
4. **Vrai.**
:::

#### Exercice Lire un schéma {Échauffement}
On étudie le circuit suivant.

<figure class="fig"><svg viewBox="0 0 368 202" width="368" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="334.0" y1="34.0" x2="334.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="129.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="129.0" y1="19.0" x2="129.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="139.0" y1="26.0" x2="139.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="119.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="149.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="139.0" y1="34.0" x2="219.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="219.0" y1="34.0" x2="249.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="221.0" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="247.0" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="249.0" y1="34.0" x2="334.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="171.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="184.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="174.8" y1="90.8" x2="193.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="174.8" y1="109.2" x2="193.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="184.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L</text><line x1="197.0" y1="100.0" x2="334.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="166.0" x2="121.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="134.0" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="134.0" y="171.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="134.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">M</text><line x1="147.0" y1="166.0" x2="215.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="215.0" y="158.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="234.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R</text><line x1="253.0" y1="166.0" x2="334.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="334.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="end" font-weight="700">A</text><text x="343.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">B</text></svg></figure>


1. Combien de branches relient A et B, en comptant celle de la pile ?
2. Quel dipôle est en série avec le moteur dans sa branche ?
3. L’interrupteur s’ouvre. Que se passe-t-il ?
4. La lampe est débranchée. Le moteur peut-il encore tourner ?

::: corrige
1. $3$ branches.
2. Le conducteur ohmique R.
3. Tout s’arrête : l’interrupteur est dans la branche de la pile.
4. Oui : il est dans une autre branche, qui forme encore une boucle fermée avec la pile.
:::

### Niveau 2 · Appliquer

#### Exercice Tensions {Échauffement}
1. Un générateur de $12$ V alimente en série une lampe ($7{,}5$ V) et un moteur. Quelle est la tension aux bornes du moteur ?
2. Trois lampes identiques sont en série avec une pile de $4{,}5$ V. Quelle est la tension aux bornes de chacune ?
3. Deux lampes sont en dérivation aux bornes d’une pile de $4{,}5$ V. Quelle est la tension aux bornes de chacune ?

::: corrige
1. $12 - 7{,}5 = 4{,}5$ : $4{,}5$ V.
2. $\dfrac{4{,}5}{3} = 1{,}5$ : $1{,}5$ V.
3. $4{,}5$ V.
:::

#### Exercice Intensités {Échauffement}
1. Deux lampes sont en dérivation. Elles sont traversées par $180$ mA et $240$ mA. Quelle intensité le générateur fournit-il ?
2. Un générateur fournit $0{,}9$ A à trois lampes identiques en dérivation. Quelle intensité traverse chacune ?
3. Une lampe et un moteur sont en série. L’intensité dans la lampe est $0{,}35$ A. Quelle est celle dans le moteur ?

::: corrige
1. $180 + 240 = 420$ : $420$ mA, soit $0{,}42$ A.
2. $\dfrac{0{,}9}{3} = 0{,}3$ : $0{,}3$ A.
3. $0{,}35$ A.
:::

#### Exercice Loi d’Ohm {Échauffement}
1. $R = 150$ Ω et $I = 40$ mA. Calculer $U$.
2. $U = 24$ V et $R = 480$ Ω. Calculer $I$, en mA.
3. $U = 5$ V et $I = 20$ mA. Calculer $R$.

::: corrige
1. $40$ mA, c’est $0{,}04$ A. $150 \times 0{,}04 = 6$ : $6$ V.
2. $\dfrac{24}{480} = 0{,}05$ : $0{,}05$ A, soit $50$ mA.
3. $20$ mA, c’est $0{,}02$ A. $\dfrac{5}{0{,}02} = 250$ : $250$ Ω.
:::

#### Exercice Trouver les erreurs
Emma a écrit trois calculs pour un conducteur ohmique de $200$ Ω traversé par $30$ mA. Dire s’ils sont justes. Sinon, corriger.
1. $U = 200 \times 30 = 6\,000$ V
2. $U = 200 \div 0{,}03 \approx 6\,667$ V
3. $U = 200 \times 0{,}03 = 6$ V

::: corrige
1. **Faux** : l’intensité n’est pas convertie en ampères.
2. **Faux** : il faut multiplier, car $U = R \times I$.
3. **Juste** : $6$ V.
:::

### Niveau 3 · Mesures et graphiques

#### Exercice Identifier des conducteurs {Échauffement}
Le graphique donne les caractéristiques de deux conducteurs ohmiques A et B.

<figure class="fig"><svg viewBox="0 0 410 314" width="410" height="314" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="274.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="290.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="92.3" y1="34.0" x2="92.3" y2="274.0" stroke="#C9CFDF" stroke-width="1"/><text x="92.3" y="290.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="150.7" y1="34.0" x2="150.7" y2="274.0" stroke="#C9CFDF" stroke-width="1"/><text x="150.7" y="290.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="209.0" y1="34.0" x2="209.0" y2="274.0" stroke="#C9CFDF" stroke-width="1"/><text x="209.0" y="290.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">30</text><line x1="267.3" y1="34.0" x2="267.3" y2="274.0" stroke="#C9CFDF" stroke-width="1"/><text x="267.3" y="290.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="325.7" y1="34.0" x2="325.7" y2="274.0" stroke="#C9CFDF" stroke-width="1"/><text x="325.7" y="290.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">50</text><line x1="384.0" y1="34.0" x2="384.0" y2="274.0" stroke="#C9CFDF" stroke-width="1"/><text x="384.0" y="290.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">60</text><line x1="34.0" y1="274.0" x2="384.0" y2="274.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="278.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="254.0" x2="384.0" y2="254.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="258.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="234.0" x2="384.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="238.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="214.0" x2="384.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="218.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="194.0" x2="384.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="198.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="174.0" x2="384.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="178.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">5</text><line x1="34.0" y1="154.0" x2="384.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="158.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="134.0" x2="384.0" y2="134.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="138.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">7</text><line x1="34.0" y1="114.0" x2="384.0" y2="114.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="118.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">8</text><line x1="34.0" y1="94.0" x2="384.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="98.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">9</text><line x1="34.0" y1="74.0" x2="384.0" y2="74.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="78.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">10</text><line x1="34.0" y1="54.0" x2="384.0" y2="54.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="58.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">11</text><line x1="34.0" y1="34.0" x2="384.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">12</text><line x1="34.0" y1="274.0" x2="395.0" y2="274.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="398.0,274.0 391.6,271.1 391.6,276.9" fill="#0A0F1F"/><line x1="34.0" y1="274.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">tension (V)</text><text x="394.0" y="307.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">intensité (mA)</text><path d="M34.0 274.0L384.0 34.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="380.0" y="25.0" fill="#2F5BFF" font-size="12.5" text-anchor="end" font-weight="700">A</text><path d="M34.0 274.0L384.0 154.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="380.0" y="145.0" fill="#FF5A4E" font-size="12.5" text-anchor="end" font-weight="700">B</text></svg></figure>


1. Pourquoi peut-on dire que A et B suivent la loi d’Ohm ?
2. Lire la tension aux bornes de A quand il est traversé par $40$ mA.
3. Calculer la résistance de A et celle de B.
4. Pour une tension de $5$ V, quelle est l’intensité dans B ?

::: corrige
1. Leurs caractéristiques sont des droites qui passent par l’origine : $U$ est proportionnelle à $I$.
2. $8$ V.
3. A : $\dfrac{12}{0{,}06} = 200$, soit $200$ Ω. B : $\dfrac{6}{0{,}06} = 100$, soit $100$ Ω.
4. $\dfrac{5}{100} = 0{,}05$ : $0{,}05$ A, soit $50$ mA.
:::

#### Exercice Des mesures à exploiter
On mesure la tension et l’intensité pour un conducteur ohmique.

| $I$ (mA) | $0$ | $10$ | $25$ | $40$ | $50$ |
|---|---|---|---|---|---|
| $U$ (V) | $0$ | $3{,}3$ | $8{,}2$ | $13{,}2$ | $16{,}5$ |

1. Calculer $\dfrac{U}{I}$ pour chaque mesure, avec $I$ en ampères (sauf la première). Arrondir à l’unité.
2. Le fabricant annonce $330$ Ω. Est-ce cohérent ?
3. Prévoir la tension pour $I = 30$ mA.

::: corrige
1. $\dfrac{3{,}3}{0{,}01} = 330$ ; $\dfrac{8{,}2}{0{,}025} = 328$ ; $\dfrac{13{,}2}{0{,}04} = 330$ ; $\dfrac{16{,}5}{0{,}05} = 330$.
2. Oui : les valeurs sont toutes proches de $330$ Ω. Le petit écart vient de la mesure.
3. $330 \times 0{,}03 = 9{,}9$ : $9{,}9$ V.
:::

#### Exercice Un schéma à tracer
On veut mesurer la résistance d’un conducteur ohmique R avec un générateur, un ampèremètre et un voltmètre.
1. Faire le schéma du circuit.
2. On lit $U = 6{,}4$ V et $I = 80$ mA. Calculer $R$.
3. Quel appareil donnerait directement cette valeur ? Quelle précaution faut-il prendre ?

::: corrige
1. L’ampèremètre est en série, le voltmètre en dérivation aux bornes de R.

   <figure class="fig"><svg viewBox="0 0 328 176" width="328" height="176" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="294.0" y1="34.0" x2="294.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="106.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="120.7" cy="34.0" r="14.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="120.7" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><line x1="134.7" y1="34.0" x2="194.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="207.3" cy="34.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="207.3" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><line x1="220.3" y1="34.0" x2="294.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="145.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="145.0" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="164.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R</text><line x1="183.0" y1="100.0" x2="294.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M134.0 100V140H151.0M177.0 140H194.0V100" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="164.0" cy="140.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="164.0" y="145.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="134.0" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="194.0" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg></figure>

2. $80$ mA, c’est $0{,}08$ A. $\dfrac{6{,}4}{0{,}08} = 80$ : $80$ Ω.
3. Un ohmmètre. Il faut débrancher R du circuit avant de mesurer.
:::

### Niveau 4 · Problèmes

#### Exercice Une guirlande réparée
Une guirlande comporte $20$ lampes identiques en série, branchées sur une prise de $230$ V.
1. Quelle est la tension aux bornes de chaque lampe ?
2. Une lampe grille. Que se passe-t-il ?
3. On la retire et on relie directement les deux fils. Quelle est maintenant la tension aux bornes de chaque lampe ? Arrondir au dixième.
4. Quel est le risque si on répète cette « réparation » ?

::: corrige
1. $\dfrac{230}{20} = 11{,}5$ : $11{,}5$ V.
2. Toute la guirlande s’éteint : le circuit est ouvert.
3. $\dfrac{230}{19} \approx 12{,}1$ : environ $12{,}1$ V.
4. Les lampes restantes reçoivent une tension de plus en plus grande : elles chauffent et peuvent griller ou provoquer un incendie. (Il ne faut jamais ouvrir une guirlande branchée.)
:::

#### Exercice Choisir une résistance
Une DEL fonctionne avec une tension de $2$ V et une intensité de $20$ mA. On l’alimente avec un générateur de $5$ V, en série avec un conducteur ohmique.
1. Quelle tension doit-il y avoir aux bornes du conducteur ohmique ?
2. Quelle intensité le traverse ? Justifier.
3. Calculer la résistance nécessaire.
4. On ne trouve que des conducteurs de $100$ Ω, $180$ Ω et $1\,000$ Ω. Lequel choisir pour ne pas dépasser $20$ mA, avec la DEL la plus brillante possible ?

::: corrige
1. $5 - 2 = 3$ : $3$ V (loi d’additivité des tensions).
2. $20$ mA : l’intensité est la même dans tout le circuit en série.
3. $\dfrac{3}{0{,}02} = 150$ : $150$ Ω.
4. $180$ Ω : avec $100$ Ω, l’intensité serait trop grande ; avec $1\,000$ Ω, la DEL brillerait très peu.
:::

#### Exercice Deux branches
Un générateur de $12$ V alimente en dérivation deux conducteurs ohmiques : $R_{1} = 60$ Ω et $R_{2} = 40$ Ω.

<figure class="fig"><svg viewBox="0 0 368 202" width="368" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="334.0" y1="34.0" x2="334.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="170.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="184.0" cy="34.0" r="14.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="184.0" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><line x1="198.0" y1="34.0" x2="334.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="50.0,34 61.0,28 61.0,40" fill="#FF5A4E"/><text x="56.0" y="23.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I</text><line x1="34.0" y1="100.0" x2="165.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="165.0" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="184.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₁</text><line x1="203.0" y1="100.0" x2="334.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,100 51.0,94 51.0,106" fill="#FF5A4E"/><text x="56.0" y="89.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₁</text><line x1="34.0" y1="166.0" x2="165.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="165.0" y="158.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="184.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₂</text><line x1="203.0" y1="166.0" x2="334.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,166 51.0,160 51.0,172" fill="#FF5A4E"/><text x="56.0" y="155.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₂</text><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="334.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="end" font-weight="700">A</text><text x="343.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">B</text></svg></figure>


1. Quelle est la tension aux bornes de chaque conducteur ?
2. Calculer $I_{1}$ et $I_{2}$.
3. Calculer $I$.
4. Par quel conducteur unique pourrait-on remplacer les deux, pour que le générateur fournisse la même intensité ?

::: corrige
1. $12$ V pour chacun (unicité des tensions).
2. $I_{1} = \dfrac{12}{60} = 0{,}2$, soit $0{,}2$ A. $I_{2} = \dfrac{12}{40} = 0{,}3$, soit $0{,}3$ A.
3. $0{,}2 + 0{,}3 = 0{,}5$ : $0{,}5$ A.
4. $\dfrac{12}{0{,}5} = 24$ : un conducteur de $24$ Ω.
:::

#### Exercice Le capteur de température
La résistance d’un capteur, appelé thermistance, dépend de la température.

| Température (°C) | $0$ | $20$ | $40$ | $60$ |
|---|---|---|---|---|
| Résistance (Ω) | $300$ | $120$ | $60$ | $30$ |

On l’alimente avec une tension de $6$ V.
1. Comment la résistance varie-t-elle quand la température augmente ?
2. Calculer l’intensité à $20$ °C et à $60$ °C.
3. L’ampèremètre indique $100$ mA. Quelle est la température ?
4. Citer un appareil de la maison qui peut utiliser ce capteur.

::: corrige
1. Elle diminue.
2. À $20$ °C : $\dfrac{6}{120} = 0{,}05$, soit $50$ mA. À $60$ °C : $\dfrac{6}{30} = 0{,}2$, soit $200$ mA.
3. $\dfrac{6}{0{,}1} = 60$ : $60$ Ω, donc $40$ °C.
4. Par exemple : un thermomètre électronique, un four, un chauffage.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Un générateur de $9$ V est en série avec une lampe et un conducteur ohmique de $50$ Ω. La tension aux bornes de la lampe est $5$ V.
1. Faire le schéma du circuit.
2. Calculer la tension aux bornes du conducteur ohmique. Nommer la loi utilisée.
3. Calculer l’intensité dans ce conducteur.
4. Quelle intensité traverse la lampe ? Justifier.

::: corrige
1. Le schéma est le suivant.

   <figure class="fig"><svg viewBox="0 0 358 136" width="358" height="136" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="324.0" y1="34.0" x2="324.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="165.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="179.0" cy="34.0" r="14.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="179.0" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><line x1="193.0" y1="34.0" x2="324.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="117.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="130.7" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="121.5" y1="90.8" x2="139.9" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="121.5" y1="109.2" x2="139.9" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="130.7" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L</text><line x1="143.7" y1="100.0" x2="208.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="208.3" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="227.3" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R</text><line x1="246.3" y1="100.0" x2="324.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/></svg></figure>

2. $9 - 5 = 4$ : $4$ V (loi d’additivité des tensions dans un circuit en série).
3. $\dfrac{4}{50} = 0{,}08$ : $0{,}08$ A, soit $80$ mA (loi d’Ohm).
4. $80$ mA : dans un circuit en série, l’intensité est la même partout.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Dans une voiture, deux phares identiques sont branchés en dérivation aux bornes de la batterie de $12$ V. La batterie fournit $9$ A.
1. Quelle est la tension aux bornes de chaque phare ?
2. Quelle intensité traverse chaque phare ?
3. Un phare grille. L’autre fonctionne-t-il encore ? Pourquoi ce montage est-il choisi ?
4. Quelle intensité la batterie fournit-elle alors ?

::: corrige
1. $12$ V (unicité des tensions en dérivation).
2. $\dfrac{9}{2} = 4{,}5$ : $4{,}5$ A.
3. Oui : il est dans une autre branche. Pour la sécurité, il reste toujours un phare allumé.
4. $4{,}5$ A.
:::

#### Exercice Défi : le circuit mixte {Approfondissement}
Un générateur de $10$ V alimente un conducteur $R_{1} = 20$ Ω en série avec deux conducteurs identiques $R_{2}$ et $R_{3}$ branchés en dérivation. La tension aux bornes de $R_{1}$ est $4$ V.

<figure class="fig"><svg viewBox="0 0 368 202" width="368" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="334.0" y1="34.0" x2="334.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="120.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="134.0" cy="34.0" r="14.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="134.0" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><line x1="148.0" y1="34.0" x2="215.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="215.0" y="26.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="234.0" y="14.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₁</text><line x1="253.0" y1="34.0" x2="334.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="50.0,34 61.0,28 61.0,40" fill="#FF5A4E"/><text x="56.0" y="23.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I</text><line x1="34.0" y1="100.0" x2="165.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="165.0" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="184.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₂</text><line x1="203.0" y1="100.0" x2="334.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="166.0" x2="165.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="165.0" y="158.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="184.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₃</text><line x1="203.0" y1="166.0" x2="334.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="334.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="end" font-weight="700">A</text><text x="343.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">B</text></svg></figure>


1. Calculer l’intensité $I$ fournie par le générateur.
2. Quelle est la tension aux bornes de $R_{2}$ ?
3. Quelle intensité traverse $R_{2}$ ?
4. En déduire la valeur de $R_{2}$.

::: corrige
1. $\dfrac{4}{20} = 0{,}2$ : $0{,}2$ A.
2. $10 - 4 = 6$ : $6$ V.
3. $R_{2}$ et $R_{3}$ sont identiques et ont la même tension : $\dfrac{0{,}2}{2} = 0{,}1$, soit $0{,}1$ A.
4. $\dfrac{6}{0{,}1} = 60$ : $60$ Ω.
:::
