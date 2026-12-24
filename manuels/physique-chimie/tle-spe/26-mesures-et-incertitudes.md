---
titre: Mesures et incertitudes
niveau: Terminale spécialité
matiere: physique-chimie
numero: 26
objectifs: Évaluer une incertitude-type | Calculer une incertitude composée | Écrire correctement un résultat | Comparer un résultat à une valeur de référence
---

## Le cours

Ce chapitre rassemble les outils utilisés toute l’année dans les activités expérimentales.

### 1. La variabilité d’une mesure

::: def
Quand on répète une mesure dans les mêmes conditions, on n’obtient pas toujours la même valeur : c’est la **variabilité** de la mesure. L’**incertitude-type** $u(x)$ estime l’étendue des valeurs que l’on peut raisonnablement attribuer à la grandeur $x$. Elle a la **même unité** que $x$.
:::

::: def Histogramme et dispersion
Un **histogramme** représente une série de mesures : on range les valeurs dans des intervalles de même largeur (les **classes**) et chaque rectangle a pour hauteur le nombre de mesures de la classe. Plus l’histogramme est **étalé**, plus la série est **dispersée**.
:::

::: prop D’où vient la dispersion ?
- De l’**instrument** : un appareil plus précis donne des valeurs plus resserrées.
- Du **protocole** : par exemple, un chronomètre déclenché à la main dépend du temps de réaction de la personne qui mesure.
:::

::: exemple Avec Python : tracer un histogramme
Vingt mesures de la distance focale d’une lentille, en millimètres :

```
import matplotlib.pyplot as plt
from statistics import mean, stdev
f = [193, 196, 198, 199, 201, 202, 202, 203, 203, 204,
     204, 206, 206, 207, 208, 209, 211, 212, 213, 216]
print(round(mean(f), 1), round(stdev(f), 1))
plt.hist(f, bins=[190, 195, 200, 205, 210, 215, 220])
plt.xlabel("distance focale (mm)")
plt.ylabel("nombre de mesures")
plt.show()
```

Le programme affiche la moyenne, $204{,}7$ mm, et l’écart-type, $5{,}9$ mm.

<figure class="fig"><svg viewBox="0 0 346 155" width="346" height="155" font-family="Inter"><line x1="44.0" y1="117.0" x2="328.0" y2="117.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="121.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0</text><line x1="44.0" y1="104.0" x2="328.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="108.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">1</text><line x1="44.0" y1="91.0" x2="328.0" y2="91.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="95.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">2</text><line x1="44.0" y1="78.0" x2="328.0" y2="78.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="82.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">3</text><line x1="44.0" y1="65.0" x2="328.0" y2="65.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="69.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><line x1="44.0" y1="52.0" x2="328.0" y2="52.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="56.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">5</text><line x1="44.0" y1="39.0" x2="328.0" y2="39.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="43.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">6</text><line x1="44.0" y1="26.0" x2="328.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">7</text><rect x="44" y="104.0" width="46" height="13.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="90" y="78.0" width="46" height="39.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="136" y="26.0" width="46" height="91.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="182" y="52.0" width="46" height="65.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="228" y="78.0" width="46" height="39.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="274" y="104.0" width="46" height="13.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><text x="44.0" y="132.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">190</text><text x="90.0" y="132.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">195</text><text x="136.0" y="132.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">200</text><text x="182.0" y="132.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">205</text><text x="228.0" y="132.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">210</text><text x="274.0" y="132.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">215</text><text x="320.0" y="132.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">220</text><line x1="44.0" y1="117.0" x2="332.0" y2="117.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="44.0" y1="117.0" x2="44.0" y2="18.0" stroke="#0A0F1F" stroke-width="1.7"/><text x="6.0" y="11.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">nombre de mesures</text><text x="182.0" y="148.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="600">distance focale (mm)</text></svg></figure>

:::

### 2. Évaluation de type A : plusieurs mesures

::: formule
On fait $n$ mesures indépendantes $x_1$, …, $x_n$. La meilleure estimation est la **moyenne** $\overline{x}$. L’incertitude-type sur cette moyenne est :

$$u(\overline{x}) = \dfrac{s}{\sqrt{n}}$$

$s$ est l’**écart-type** de l’échantillon (touche $s_x$ ou $\sigma_{n-1}$ de la calculatrice).
:::

### 3. Évaluation de type B : une seule mesure

::: formule
L’incertitude vient alors de l’instrument. Elle est donnée par la notice ou estimée avec :
- un appareil **gradué**, une graduation : $u = \dfrac{\text{graduation}}{\sqrt{12}}$ ;
- une **tolérance** $\pm t$ indiquée par le fabricant : $u = \dfrac{t}{\sqrt{3}}$.
:::

::: attention
Ces formules sont fournies dans les énoncés. Si une longueur est repérée par **deux** lectures (le zéro et l’extrémité), il faut composer les deux incertitudes.
:::

### 4. Incertitude composée

::: formule Formules usuelles (fournies dans les énoncés)
- Somme ou différence $y = a \pm b$ : $\quad u(y) = \sqrt{u(a)^2 + u(b)^2}$
- Produit ou quotient $y = \dfrac{a \times b}{c}$ : $\quad \dfrac{u(y)}{y} = \sqrt{\left(\dfrac{u(a)}{a}\right)^2 + \left(\dfrac{u(b)}{b}\right)^2 + \left(\dfrac{u(c)}{c}\right)^2}$
:::

::: def
$\dfrac{u(x)}{x}$ est l’**incertitude relative**, souvent donnée en pourcentage. Plus elle est petite, plus la mesure est précise.
:::

::: exemple Simulation de Monte-Carlo
On peut aussi **simuler** l’expérience : un programme tire au hasard un grand nombre de valeurs de $a$, $b$ et $c$ dans les limites de leurs incertitudes, calcule $y$ à chaque fois, puis donne la moyenne et l’écart-type des résultats. Cet écart-type est l’incertitude-type $u(y)$.
:::

### 5. Écrire et valider un résultat

::: methode Écrire un résultat
1. Arrondir l’incertitude-type à **un** ou **deux** chiffres significatifs (en général par excès).
2. Donner la valeur avec le **même nombre de décimales** que l’incertitude.

Exemple : $c = 0{,}1023$ mol·L⁻¹ avec $u(c) = 0{,}0014$ mol·L⁻¹.
:::

::: methode Comparer à une valeur de référence
On calcule le quotient :

$$z = \dfrac{\left|x_{\text{mes}} - x_{\text{réf}}\right|}{u(x)}$$

- Si $z \leqslant 2$, le résultat est **compatible** avec la valeur de référence.
- Si $z > 2$, il n’est **pas compatible** : il faut chercher une source d’erreur ou une incertitude oubliée.
:::

## Exercices

*Formules : type A : $u(\overline{x}) = \dfrac{s}{\sqrt{n}}$ ; graduation : $u = \dfrac{\text{graduation}}{\sqrt{12}}$ ; tolérance $\pm t$ : $u = \dfrac{t}{\sqrt{3}}$ ; formules composées du cours. Garder les valeurs non arrondies dans les calculs.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. L’évaluation de type A utilise … mesures de la même grandeur.
2. L’incertitude-type a la même … que la grandeur mesurée.
3. $\dfrac{u(x)}{x}$ est l’incertitude …
4. Si le quotient $z$ est inférieur ou égal à $2$, le résultat est … avec la valeur de référence.

::: corrige
1. plusieurs
2. unité
3. relative
4. compatible
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Quand on augmente le nombre de mesures, l’incertitude-type sur la moyenne diminue.
2. Une incertitude-type nulle est possible avec un très bon appareil.
3. Une incertitude relative de $1$ % est meilleure qu’une incertitude relative de $5$ %.
4. On peut écrire : $m = 12{,}3456$ g avec $u(m) = 0{,}2$ g.

::: corrige
1. **Vrai** : on divise par $\sqrt{n}$.
2. **Faux.** Toute mesure a une incertitude.
3. **Vrai.**
4. **Faux.** Il faut écrire $m = 12{,}3$ g, avec le même nombre de décimales que l’incertitude.
:::

#### Exercice Écrire un résultat {Échauffement}
Écrire correctement chaque résultat. Donner l’incertitude avec un chiffre significatif, arrondie par excès.
1. $x = 25{,}3782$ cm et $u(x) = 0{,}0732$ cm
2. $x = 1\,284{,}6$ m et $u(x) = 17{,}3$ m
3. $x = 0{,}050\,617$ mol·L⁻¹ et $u(x) = 0{,}000\,41$ mol·L⁻¹

::: corrige
1. $x = 25{,}38$ cm avec $u(x) = 0{,}08$ cm.
2. $x = 1{,}28 \times 10^3$ m avec $u(x) = 0{,}02 \times 10^3$ m.
3. $x = 0{,}0506$ mol·L⁻¹ avec $u(x) = 0{,}0005$ mol·L⁻¹.
:::

#### Exercice Une seule mesure {Échauffement}
Calculer l’incertitude-type dans chaque cas.
1. Un thermomètre gradué tous les $0{,}5$ °C, lu une fois
2. Une fiole jaugée de $100{,}0$ mL, de tolérance $\pm 0{,}1$ mL
3. Une balance dont la notice indique une tolérance de $\pm 0{,}02$ g

::: corrige
1. $u = \dfrac{0{,}5}{\sqrt{12}} \approx 0{,}14$ °C.
2. $u = \dfrac{0{,}1}{\sqrt{3}} \approx 0{,}058$ mL.
3. $u = \dfrac{0{,}02}{\sqrt{3}} \approx 0{,}012$ g.
:::

### Niveau 2 · Appliquer

#### Exercice Une série de mesures
Huit groupes mesurent la célérité du son dans l’air, en m·s⁻¹ : $338$ ; $345$ ; $341$ ; $336$ ; $343$ ; $347$ ; $340$ ; $342$.
1. Calculer la moyenne.
2. L’écart-type de l’échantillon est $s = 3{,}6$ m·s⁻¹. Le vérifier à la calculatrice.
3. Calculer l’incertitude-type sur la moyenne.
4. Écrire le résultat.
5. Combien de mesures faudrait-il, avec le même écart-type, pour diviser l’incertitude par $2$ ?

::: corrige
1. $\overline{x} = \dfrac{2\,732}{8} = 341{,}5$ m·s⁻¹.
2. La calculatrice affiche $s_x \approx 3{,}59$.
3. $u = \dfrac{3{,}59}{\sqrt{8}} \approx 1{,}3$ m·s⁻¹.
4. $v = 341{,}5$ m·s⁻¹ avec $u(v) = 1{,}3$ m·s⁻¹.
5. $\sqrt{n}$ doit doubler : $n = 4 \times 8 = 32$ mesures.
:::

#### Exercice Deux histogrammes

On prélève 20 fois un volume de 10 mL d’eau avec un instrument A, puis 20 fois avec un instrument B. On mesure à chaque fois le volume obtenu.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 298 130" width="292" height="127" font-family="Inter"><line x1="44.0" y1="92.0" x2="280.0" y2="92.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="96.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0</text><line x1="44.0" y1="81.0" x2="280.0" y2="81.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="85.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">1</text><line x1="44.0" y1="70.0" x2="280.0" y2="70.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="74.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">2</text><line x1="44.0" y1="59.0" x2="280.0" y2="59.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="63.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">3</text><line x1="44.0" y1="48.0" x2="280.0" y2="48.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="52.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><line x1="44.0" y1="37.0" x2="280.0" y2="37.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="41.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">5</text><line x1="44.0" y1="26.0" x2="280.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">6</text><rect x="44" y="81.0" width="38" height="11.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="82" y="59.0" width="38" height="33.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="120" y="26.0" width="38" height="66.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="158" y="37.0" width="38" height="55.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="196" y="59.0" width="38" height="33.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="234" y="70.0" width="38" height="22.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><text x="44.0" y="107.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">9,7</text><text x="82.0" y="107.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">9,8</text><text x="120.0" y="107.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">9,9</text><text x="158.0" y="107.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">10</text><text x="196.0" y="107.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">10,1</text><text x="234.0" y="107.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">10,2</text><text x="272.0" y="107.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">10,3</text><line x1="44.0" y1="92.0" x2="284.0" y2="92.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="44.0" y1="92.0" x2="44.0" y2="18.0" stroke="#0A0F1F" stroke-width="1.7"/><text x="6.0" y="11.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">nombre de mesures</text><text x="158.0" y="123.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="600">volume (mL)</text></svg><figcaption>Instrument A</figcaption></figure><figure class="fig"><svg viewBox="0 0 298 163" width="292" height="160" font-family="Inter"><line x1="44.0" y1="125.0" x2="280.0" y2="125.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="129.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0</text><line x1="44.0" y1="114.0" x2="280.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">1</text><line x1="44.0" y1="103.0" x2="280.0" y2="103.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="107.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">2</text><line x1="44.0" y1="92.0" x2="280.0" y2="92.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="96.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">3</text><line x1="44.0" y1="81.0" x2="280.0" y2="81.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="85.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><line x1="44.0" y1="70.0" x2="280.0" y2="70.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="74.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">5</text><line x1="44.0" y1="59.0" x2="280.0" y2="59.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="63.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">6</text><line x1="44.0" y1="48.0" x2="280.0" y2="48.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="52.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">7</text><line x1="44.0" y1="37.0" x2="280.0" y2="37.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="41.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">8</text><line x1="44.0" y1="26.0" x2="280.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="38.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">9</text><rect x="44" y="125.0" width="38" height="0.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="82" y="114.0" width="38" height="11.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="120" y="26.0" width="38" height="99.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="158" y="26.0" width="38" height="99.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="196" y="114.0" width="38" height="11.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><rect x="234" y="125.0" width="38" height="0.0" fill="#C9D6FF" stroke="#0A0F1F" stroke-width="1.5"/><text x="44.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">9,7</text><text x="82.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">9,8</text><text x="120.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">9,9</text><text x="158.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">10</text><text x="196.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">10,1</text><text x="234.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">10,2</text><text x="272.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">10,3</text><line x1="44.0" y1="125.0" x2="284.0" y2="125.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="44.0" y1="125.0" x2="44.0" y2="18.0" stroke="#0A0F1F" stroke-width="1.7"/><text x="6.0" y="11.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">nombre de mesures</text><text x="158.0" y="156.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="600">volume (mL)</text></svg><figcaption>Instrument B</figcaption></figure></div>


1. Combien de mesures de la série A sont comprises entre 9,9 mL et 10,1 mL ? Même question pour la série B.
2. Quelle série est la plus dispersée ?
3. L’un des instruments est une éprouvette graduée, l’autre une pipette jaugée. Les identifier. Justifier.
4. Les écarts-types des deux séries sont 0,07 mL et 0,13 mL. Attribuer chaque valeur à sa série, puis calculer l’incertitude-type sur la moyenne pour chacune.

::: corrige
1. Série A : $6 + 5 = 11$ mesures. Série B : $9 + 9 = 18$ mesures.
2. La série A : son histogramme est plus étalé.
3. L’éprouvette graduée est l’instrument A, la pipette jaugée l’instrument B : la pipette est plus précise, ses valeurs sont plus resserrées.
4. Série A : $s = 0{,}13$ mL et $u = \dfrac{0{,}13}{\sqrt{20}} \approx 0{,}029$ mL. Série B : $s = 0{,}07$ mL et $u = \dfrac{0{,}07}{\sqrt{20}} \approx 0{,}016$ mL.
:::

#### Exercice Compatible ou non ?
Pour chaque mesure, calculer le quotient $z$ et conclure.
1. $g = 9{,}72$ m·s⁻², $u(g) = 0{,}06$ m·s⁻² ; valeur de référence : $9{,}81$ m·s⁻²
2. $\text{p}K_A = 4{,}65$, $u(\text{p}K_A) = 0{,}03$ ; valeur de référence : $4{,}76$
3. $\lambda = 648$ nm, $u(\lambda) = 5$ nm ; valeur de référence : $650$ nm

::: corrige
1. $z = \dfrac{|9{,}72 - 9{,}81|}{0{,}06} = 1{,}5$ : compatible.
2. $z = \dfrac{|4{,}65 - 4{,}76|}{0{,}03} \approx 3{,}7$ : non compatible.
3. $z = \dfrac{|648 - 650|}{5} = 0{,}4$ : compatible.
:::

#### Exercice Volume versé à la burette
Une burette est graduée tous les $0{,}1$ mL. Le volume équivalent est la différence de deux lectures : $V_E = V_2 - V_1$, avec $V_1 = 0{,}0$ mL et $V_2 = 14{,}3$ mL.
1. Calculer l’incertitude-type d’une lecture.
2. Avec la formule de la différence, calculer $u(V_E)$.
3. Calculer l’incertitude relative sur $V_E$.
4. À l’équivalence, le changement de couleur est repéré à une goutte près : $u_{\text{goutte}} = 0{,}03$ mL. Calculer la nouvelle incertitude-type $\sqrt{u(V_E)^2 + u_{\text{goutte}}^2}$.

::: corrige
1. $u = \dfrac{0{,}1}{\sqrt{12}} \approx 0{,}029$ mL.
2. $u(V_E) = \sqrt{0{,}029^2 + 0{,}029^2} \approx 0{,}041$ mL.
3. $\dfrac{0{,}041}{14{,}3} \approx 0{,}0029$, soit $0{,}3$ %.
4. $\sqrt{0{,}041^2 + 0{,}03^2} \approx 0{,}05$ mL.
:::

#### Exercice Une masse volumique
On mesure la masse et le volume d’un liquide : $m = 78{,}9$ g avec $u(m) = 0{,}1$ g ; $V = 100{,}0$ mL avec $u(V) = 0{,}5$ mL.
1. Calculer la masse volumique $\rho = \dfrac{m}{V}$ en g·mL⁻¹.
2. Calculer les incertitudes relatives sur $m$ et sur $V$. Laquelle est la plus grande ?
3. Avec la formule du quotient, calculer $u(\rho)$.
4. L’éthanol a une masse volumique de $0{,}789$ g·mL⁻¹ et l’acétone de $0{,}784$ g·mL⁻¹. Peut-on distinguer les deux liquides avec cette mesure ? Quel instrument changer ?

::: corrige
1. $\rho = \dfrac{78{,}9}{100{,}0} = 0{,}789$ g·mL⁻¹.
2. $\dfrac{0{,}1}{78{,}9} \approx 0{,}0013$ et $\dfrac{0{,}5}{100{,}0} = 0{,}0050$ : celle sur le volume.
3. $u(\rho) = 0{,}789 \times \sqrt{0{,}0013^2 + 0{,}0050^2} \approx 0{,}004$ g·mL⁻¹.
4. Non : l’écart avec l’acétone est $0{,}005$ g·mL⁻¹, soit $z \approx 1{,}2$ ; les deux sont compatibles. Il faut mesurer le volume avec plus de précision (une fiole jaugée, par exemple).
:::

### Niveau 3 · Approfondir

#### Exercice L’incertitude sur un titrage
On titre $V_A = 10{,}0$ mL d’un acide par une solution de soude. À l’équivalence, $c_A = \dfrac{c_B \times V_E}{V_A}$. On donne : $c_B = 0{,}100$ mol·L⁻¹, $u(c_B) = 0{,}001$ mol·L⁻¹ ; $V_E = 12{,}4$ mL, $u(V_E) = 0{,}1$ mL ; $u(V_A) = 0{,}02$ mL.
1. Calculer $c_A$.
2. Calculer les trois incertitudes relatives.
3. Avec la formule du produit et du quotient, calculer $u(c_A)$.
4. Écrire le résultat.
5. Quelle mesure améliorer en priorité ?

::: corrige
1. $c_A = \dfrac{0{,}100 \times 12{,}4}{10{,}0} = 0{,}124$ mol·L⁻¹.
2. $\dfrac{u(c_B)}{c_B} = 0{,}010$ ; $\dfrac{u(V_E)}{V_E} \approx 0{,}0081$ ; $\dfrac{u(V_A)}{V_A} = 0{,}0020$.
3. $u(c_A) = 0{,}124 \times \sqrt{0{,}010^2 + 0{,}0081^2 + 0{,}0020^2} \approx 0{,}0016$ mol·L⁻¹.
4. $c_A = 0{,}1240$ mol·L⁻¹ avec $u(c_A) = 0{,}0016$ mol·L⁻¹.
5. La concentration de la soude, qui a la plus grande incertitude relative (puis le volume équivalent).
:::

#### Exercice Simulation de Monte-Carlo {Algorithmique}
On reprend le titrage précédent avec un programme Python. La fonction `normal(m, u)` du module `numpy.random` tire une valeur au hasard autour de `m` avec l’écart-type `u`.

```
import numpy as np

N = 100000
cB = np.random.normal(0.100, 0.001, N)   # mol/L
VE = np.random.normal(12.4, 0.1, N)      # mL
VA = np.random.normal(10.0, 0.02, N)     # mL

cA = cB * VE / VA
print(np.mean(cA), np.std(cA, ddof=1))
```

1. Combien d’expériences le programme simule-t-il ?
2. Que contient la variable `cA` ?
3. Que représentent les deux nombres affichés ?
4. Le programme affiche environ $0{,}1240$ et $0{,}0016$. Comparer au calcul de l’exercice précédent.
5. On relance le programme. Obtient-on exactement les mêmes valeurs ? Pourquoi ?

::: corrige
1. $100\,000$.
2. Les $100\,000$ valeurs simulées de la concentration de l’acide.
3. La moyenne des valeurs de $c_A$ et leur écart-type, c’est-à-dire l’incertitude-type sur $c_A$.
4. C’est le même résultat : $0{,}1240$ mol·L⁻¹ et $0{,}0016$ mol·L⁻¹.
5. Non, les tirages sont aléatoires ; mais les valeurs sont très proches, car leur nombre est grand.
:::

#### Exercice Un appareil plus précis ou plus de mesures ?
On mesure la période d’un pendule avec un chronomètre. Une mesure isolée a un écart-type de $0{,}20$ s, dû au temps de réaction. La période est voisine de $2$ s.
1. On mesure $25$ fois une seule période. Calculer l’incertitude-type sur la moyenne, puis l’incertitude relative.
2. On mesure une seule fois la durée de $20$ périodes. L’incertitude-type sur cette durée est $0{,}20$ s. Calculer l’incertitude-type sur la période.
3. Quelle méthode est la plus précise ? la plus rapide ?
4. Combien de mesures d’une seule période faudrait-il pour obtenir la même incertitude qu’avec la seconde méthode ?

::: corrige
1. $\dfrac{0{,}20}{\sqrt{25}} = 0{,}040$ s, soit une incertitude relative d’environ $2$ %.
2. $\dfrac{0{,}20}{20} = 0{,}010$ s.
3. La seconde est plus précise, et plus rapide ($40$ s au lieu de $25$ manipulations).
4. $\dfrac{0{,}20}{\sqrt{n}} = 0{,}010$, donc $\sqrt{n} = 20$ et $n = 400$ mesures.
:::

### Niveau 4 · Problèmes

#### Exercice Une dilution
On prépare une solution fille en prélevant $V_0 = 10{,}0$ mL d’une solution mère ($c_0 = 0{,}200$ mol·L⁻¹, $u(c_0) = 0{,}002$ mol·L⁻¹) dans une fiole de $V = 100{,}0$ mL (tolérance $\pm 0{,}1$ mL). On dispose d’une pipette jaugée (tolérance $\pm 0{,}02$ mL) et d’une éprouvette graduée (tolérance $\pm 0{,}5$ mL).
1. Calculer la concentration $c$ de la solution fille.
2. Calculer $u(V)$, puis $u(V_0)$ avec la pipette et avec l’éprouvette.
3. Avec la formule du produit et du quotient, calculer $u(c)$ avec la pipette.
4. Même question avec l’éprouvette.
5. Conclure sur le choix de la verrerie.

::: corrige
1. $c = \dfrac{c_0 V_0}{V} = \dfrac{0{,}200 \times 10{,}0}{100{,}0} = 2{,}00 \times 10^{-2}$ mol·L⁻¹.
2. $u(V) = \dfrac{0{,}1}{\sqrt{3}} \approx 0{,}058$ mL ; pipette : $\dfrac{0{,}02}{\sqrt{3}} \approx 0{,}012$ mL ; éprouvette : $\dfrac{0{,}5}{\sqrt{3}} \approx 0{,}29$ mL.
3. $\dfrac{u(c)}{c} = \sqrt{0{,}010^2 + 0{,}0012^2 + 0{,}00058^2} \approx 0{,}010$, donc $u(c) \approx 2{,}0 \times 10^{-4}$ mol·L⁻¹.
4. $\dfrac{u(c)}{c} = \sqrt{0{,}010^2 + 0{,}029^2 + 0{,}00058^2} \approx 0{,}0306$, donc $u(c) \approx 6{,}1 \times 10^{-4}$ mol·L⁻¹.
5. Avec l’éprouvette, l’incertitude est trois fois plus grande : il faut une pipette jaugée.
:::

#### Exercice Mesurer une longueur d’onde
Avec des fentes d’Young, $\lambda = \dfrac{i \times b}{D}$. On mesure : $10$ interfranges sur $63{,}5$ mm, avec une incertitude-type de $0{,}5$ mm sur cette distance ; $D = 2{,}00$ m, $u(D) = 0{,}01$ m ; $b = 0{,}200$ mm, $u(b) = 0{,}005$ mm. Le fabricant du laser indique $650$ nm.
1. Calculer $i$ et $u(i)$.
2. Calculer $\lambda$ en nanomètres.
3. Calculer les incertitudes relatives, puis $u(\lambda)$.
4. Le résultat est-il compatible avec la valeur du fabricant ?
5. Quelle grandeur limite la précision ? Est-il utile de mesurer $D$ au millimètre près ?

::: corrige
1. $i = 6{,}35$ mm ; $u(i) = \dfrac{0{,}5}{10} = 0{,}05$ mm.
2. $\lambda = \dfrac{6{,}35 \times 10^{-3} \times 0{,}200 \times 10^{-3}}{2{,}00} = 6{,}35 \times 10^{-7}$ m, soit $635$ nm.
3. $i$ : $0{,}0079$ ; $b$ : $0{,}025$ ; $D$ : $0{,}0050$. $u(\lambda) = 635 \times \sqrt{0{,}0079^2 + 0{,}025^2 + 0{,}0050^2} \approx 17$ nm.
4. $z = \dfrac{|635 - 650|}{17} \approx 0{,}9$ : oui.
5. La distance $b$ entre les fentes. Non : l’incertitude sur $D$ a déjà très peu d’effet.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Dix binômes titrent le même vinaigre et trouvent sa concentration en acide éthanoïque, en mol·L⁻¹ : $1{,}32$ ; $1{,}35$ ; $1{,}30$ ; $1{,}34$ ; $1{,}36$ ; $1{,}33$ ; $1{,}31$ ; $1{,}35$ ; $1{,}33$ ; $1{,}31$.
1. De quel type d’évaluation de l’incertitude s’agit-il ?
2. Calculer la moyenne.
3. L’écart-type de l’échantillon est $s = 0{,}020$ mol·L⁻¹. Calculer l’incertitude-type sur la moyenne.
4. Écrire le résultat.
5. L’étiquette correspond à $1{,}36$ mol·L⁻¹. Calculer le quotient $z$ et conclure.
6. Proposer une cause possible de l’écart.

::: corrige
1. Une évaluation de type A.
2. $\dfrac{13{,}30}{10} = 1{,}330$ mol·L⁻¹.
3. $u = \dfrac{0{,}020}{\sqrt{10}} \approx 0{,}0063$ mol·L⁻¹.
4. $c = 1{,}330$ mol·L⁻¹ avec $u(c) = 0{,}007$ mol·L⁻¹.
5. $z = \dfrac{|1{,}330 - 1{,}36|}{0{,}0063} \approx 4{,}7$ : le résultat n’est pas compatible avec l’étiquette.
6. Une erreur commune à tous les binômes : par exemple, une solution de soude dont la concentration n’est pas exactement celle indiquée.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
On détermine la capacité thermique massique de l’eau en la chauffant : $c = \dfrac{P \times \Delta t}{m \times \Delta T}$. Mesures : $P = 500$ W, $u(P) = 5$ W ; $\Delta t = 125$ s, $u(\Delta t) = 1$ s ; $m = 0{,}500$ kg, $u(m) = 0{,}001$ kg ; température initiale $20{,}0$ °C et finale $49{,}0$ °C, chacune avec une incertitude-type de $0{,}3$ °C.
1. Calculer $\Delta T$ et $u(\Delta T)$.
2. Calculer $c$.
3. Calculer les quatre incertitudes relatives. Laquelle est la plus grande ?
4. L’incertitude relative sur $c$ est la racine carrée de la somme des carrés des quatre incertitudes relatives. En déduire $u(c)$.
5. La valeur de référence est $4{,}18 \times 10^3$ J·kg⁻¹·K⁻¹. Le résultat est-il compatible ?

::: corrige
1. $\Delta T = 29{,}0$ °C ; $u(\Delta T) = \sqrt{0{,}3^2 + 0{,}3^2} \approx 0{,}42$ °C.
2. $c = \dfrac{500 \times 125}{0{,}500 \times 29{,}0} \approx 4{,}31 \times 10^3$ J·kg⁻¹·K⁻¹.
3. $P$ : $0{,}010$ ; $\Delta t$ : $0{,}0080$ ; $m$ : $0{,}0020$ ; $\Delta T$ : $0{,}015$. C’est celle sur $\Delta T$.
4. $\dfrac{u(c)}{c} = \sqrt{0{,}010^2 + 0{,}0080^2 + 0{,}0020^2 + 0{,}015^2} \approx 0{,}020$, donc $u(c) \approx 0{,}09 \times 10^3$ J·kg⁻¹·K⁻¹.
5. $z = \dfrac{|4{,}31 - 4{,}18|}{0{,}09} \approx 1{,}4$ : oui.
:::

#### Exercice Défi : la bonne combinaison {Approfondissement}
On mesure le champ de pesanteur avec un pendule de longueur $\ell$ et de période $T$ : $g = \dfrac{4\pi^2\ell}{T^2}$. On donne : $\dfrac{u(g)}{g} = \sqrt{\left(\dfrac{u(\ell)}{\ell}\right)^2 + \left(2 \times \dfrac{u(T)}{T}\right)^2}$. Mesures : $\ell = 1{,}000$ m, $u(\ell) = 0{,}002$ m ; $T = 2{,}012$ s, $u(T) = 0{,}010$ s.
1. Calculer $g$.
2. Calculer $u(g)$ et écrire le résultat.
3. Le résultat est-il compatible avec $9{,}81$ m·s⁻² ?
4. On veut $u(g) = 0{,}03$ m·s⁻². En gardant la même mesure de $\ell$, quelle incertitude $u(T)$ faut-il atteindre ?
5. Proposer une méthode pour y parvenir avec le même chronomètre.

::: corrige
1. $g = \dfrac{4\pi^2 \times 1{,}000}{2{,}012^2} \approx 9{,}752$ m·s⁻².
2. $u(g) = 9{,}752 \times \sqrt{0{,}0020^2 + (2 \times 0{,}00497)^2} \approx 0{,}10$ m·s⁻² : $g = 9{,}75$ m·s⁻² avec $u(g) = 0{,}10$ m·s⁻².
3. $z = \dfrac{|9{,}752 - 9{,}81|}{0{,}10} \approx 0{,}6$ : oui.
4. $\dfrac{0{,}03}{9{,}752} \approx 0{,}00308$ ; $2 \times \dfrac{u(T)}{T} = \sqrt{0{,}00308^2 - 0{,}0020^2} \approx 0{,}0023$, donc $u(T) \approx 0{,}0024$ s.
5. Mesurer la durée de plusieurs périodes (au moins $5$ fois plus que dans la première mesure), puis diviser par leur nombre.
:::
