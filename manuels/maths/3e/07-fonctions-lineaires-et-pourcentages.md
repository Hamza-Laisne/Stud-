---
titre: Fonctions linéaires et pourcentages
niveau: 3e
matiere: maths
numero: 7
objectifs: Reconnaître et utiliser une fonction linéaire | Représenter une fonction linéaire et lire son coefficient | Traduire un pourcentage d’évolution par une multiplication
---

## Le cours

### 1. Fonctions linéaires

::: def
$a$ est un nombre fixé. La **fonction linéaire de coefficient $a$** est la fonction :
$$f : x \longmapsto ax$$
Elle traduit une situation de **proportionnalité** : on multiplie toujours par le même nombre $a$.
:::

::: exemple
L’essence coûte $1{,}80$ € le litre. Le prix de $x$ litres est donné par $p : x \longmapsto 1{,}8x$. $p$ est une fonction linéaire de coefficient $1{,}8$.
- $p(25) = 1{,}8 \times 25 = 45$ : $25$ L coûtent $45$ €.
- $1{,}8x = 63$ donne $x = 35$ : avec $63$ €, on a $35$ L.
:::

::: methode Trouver le coefficient
Si $f$ est linéaire et si on connaît un nombre $x$ non nul et son image, alors $a = \dfrac{f(x)}{x}$.
:::

::: exemple
$f$ est linéaire et $f(4) = -10$. Alors $a = \dfrac{-10}{4} = -2{,}5$ et $f(x) = -2{,}5x$.
:::

### 2. Représentation graphique

::: prop
La représentation graphique d’une fonction linéaire est une **droite qui passe par l’origine** du repère. $a$ est le **coefficient directeur** de cette droite.
- Si $a > 0$, la droite monte. Si $a < 0$, elle descend.
- Quand on avance de $1$ en abscisse, l’ordonnée varie de $a$.
:::

<figure class="fig"><svg viewBox="0 0 200 260" width="200" height="260" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="42.0" y1="12.0" x2="42.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="70.0" y1="12.0" x2="70.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="98.0" y1="12.0" x2="98.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="126.0" y1="12.0" x2="126.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="154.0" y1="12.0" x2="154.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="12.0" x2="182.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="236.0" x2="182.0" y2="236.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="208.0" x2="182.0" y2="208.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="180.0" x2="182.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="152.0" x2="182.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="124.0" x2="182.0" y2="124.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="96.0" x2="182.0" y2="96.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="68.0" x2="182.0" y2="68.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="40.0" x2="182.0" y2="40.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="182.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="124.0" x2="191.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="98.0" y1="236.0" x2="98.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M186.0 120.0L192.0 124.0L186.0 128.0M94.0 8.0L98.0 2.0L102.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="42.0,236.0 154.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><polyline points="14.0,82.0 182.0,166.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="42.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="70.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="126.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="154.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="138.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="212.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="100.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="44.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="138.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><text x="169.4" y="37.2" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">y = 2x</text><text x="142.8" y="182.8" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">y = −0,5x</text></svg></figure>


::: methode Tracer la droite
On calcule l’image d’un seul nombre non nul, on place le point, puis on trace la droite qui passe par l’origine et par ce point.
Pour $f : x \longmapsto 2x$ : $f(2) = 4$, donc la droite passe par le point $(2 \,;\, 4)$.
:::

### 3. Pourcentages d’évolution

::: prop
- **Augmenter** un nombre de $t$ %, c’est le multiplier par $1 + \dfrac{t}{100}$.
- **Diminuer** un nombre de $t$ %, c’est le multiplier par $1 - \dfrac{t}{100}$.

Ce nombre s’appelle le **coefficient multiplicateur**.
:::

::: exemple
- Augmenter de $5$ %, c’est multiplier par $1{,}05$ : fonction $x \longmapsto 1{,}05x$.
- Diminuer de $20$ %, c’est multiplier par $0{,}8$ : fonction $x \longmapsto 0{,}8x$.
- Multiplier par $1{,}3$, c’est augmenter de $30$ %. Multiplier par $0{,}65$, c’est diminuer de $35$ %.
:::

::: methode
- **Prix final** = prix de départ $\times$ coefficient multiplicateur.
- **Prix de départ** = prix final $\div$ coefficient multiplicateur.
- **Coefficient multiplicateur** = valeur finale $\div$ valeur de départ.
:::

::: exemple
- Une veste à $80$ € est soldée à $-30$ % : $80 \times 0{,}7 = 56$. Elle coûte $56$ €.
- Après une hausse de $10$ %, un abonnement coûte $44$ €. Avant : $44 \div 1{,}1 = 40$ €.
- Une population passe de $250$ à $285$ : $285 \div 250 = 1{,}14$, donc une hausse de $14$ %.
:::

::: attention Plusieurs évolutions
On multiplie les coefficients, on n’ajoute pas les pourcentages.
Une hausse de $20$ % suivie d’une baisse de $20$ % : $1{,}2 \times 0{,}8 = 0{,}96$. C’est une baisse de $4$ %.
:::

## Exercices

### Niveau 1 · Fonctions linéaires

#### Exercice {Échauffement}
Parmi ces fonctions, lesquelles sont linéaires ? Donner leur coefficient.
1. $f(x) = 7x$
2. $g(x) = 3x + 1$
3. $h(x) = -\dfrac{x}{4}$
4. $k(x) = 2x^2$
5. $m(x) = 5x - 2x$

::: corrige
1. Oui, de coefficient $7$.
2. Non, à cause du $+ 1$.
3. Oui : $h(x) = -\dfrac{1}{4}x$, de coefficient $-\dfrac{1}{4}$.
4. Non, à cause du carré.
5. Oui : $m(x) = 3x$, de coefficient $3$.
:::

#### Exercice Images et antécédents
$f$ est la fonction linéaire de coefficient $-3$.
1. Donner l’expression de $f(x)$.
2. Calculer l’image de $5$ et celle de $-\dfrac{2}{3}$.
3. Calculer l’antécédent de $12$.

::: corrige
1. $f(x) = -3x$
2. $f(5) = -15$ et $f\left(-\dfrac{2}{3}\right) = -3 \times \left(-\dfrac{2}{3}\right) = 2$.
3. $-3x = 12$, donc $x = -4$.
:::

#### Exercice Tableaux
Dans chaque cas, dire si le tableau peut être celui d’une fonction linéaire. Si oui, donner son expression.

**Tableau A**

| $x$ | $2$ | $5$ | $8$ |
|:-:|:-:|:-:|:-:|
| $f(x)$ | $3$ | $7{,}5$ | $12$ |

**Tableau B**

| $x$ | $1$ | $3$ | $6$ |
|:-:|:-:|:-:|:-:|
| $g(x)$ | $4$ | $12$ | $20$ |

::: corrige
- Tableau A : $\dfrac{3}{2} = \dfrac{7{,}5}{5} = \dfrac{12}{8} = 1{,}5$. Oui : $f(x) = 1{,}5x$.
- Tableau B : $\dfrac{4}{1} = 4$ et $\dfrac{12}{3} = 4$, mais $\dfrac{20}{6} \neq 4$. Non.
:::

#### Exercice Trouver la fonction
Déterminer la fonction linéaire $f$ dans chaque cas.
1. $f(6) = 18$
2. $f(-2) = 5$
3. $f(9) = 6$

::: corrige
1. $a = \dfrac{18}{6} = 3$, donc $f(x) = 3x$.
2. $a = \dfrac{5}{-2} = -2{,}5$, donc $f(x) = -2{,}5x$.
3. $a = \dfrac{6}{9} = \dfrac{2}{3}$, donc $f(x) = \dfrac{2}{3}x$.
:::

### Niveau 2 · Représentation graphique

#### Exercice Lire un coefficient {Échauffement}

<figure class="fig"><svg viewBox="0 0 240 244" width="240" height="244" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="40.0" y1="12.0" x2="40.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="66.0" y1="12.0" x2="66.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="92.0" y1="12.0" x2="92.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="118.0" y1="12.0" x2="118.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="144.0" y1="12.0" x2="144.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="12.0" x2="170.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="196.0" y1="12.0" x2="196.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="222.0" y1="12.0" x2="222.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="220.0" x2="222.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="194.0" x2="222.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="168.0" x2="222.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="142.0" x2="222.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="222.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="90.0" x2="222.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="64.0" x2="222.0" y2="64.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="38.0" x2="222.0" y2="38.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="222.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="231.0" y2="116.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="118.0" y1="220.0" x2="118.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M226.0 112.0L232.0 116.0L226.0 120.0M114.0 8.0L118.0 2.0L122.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="83.3,220.0 152.7,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><polyline points="14.0,168.0 222.0,64.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round"/><polyline points="66.0,12.0 170.0,220.0" fill="none" stroke="#0E9F7A" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="40.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="66.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="144.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="196.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="222.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="224.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="198.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="172.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="68.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="42.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="130.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><text x="167.4" y="30.2" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">(d₁)</text><text x="198.6" y="58.8" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">(d₂)</text><text x="173.9" y="186.2" fill="#0E9F7A" font-size="13" text-anchor="middle" font-weight="700">(d₃)</text></svg></figure>


Les droites $(d_1)$, $(d_2)$ et $(d_3)$ représentent trois fonctions linéaires. Donner l’expression de chaque fonction.

::: corrige
- $(d_1)$ passe par $(1 \,;\, 3)$ : $f_1(x) = 3x$.
- $(d_2)$ passe par $(2 \,;\, 1)$ : $a = \dfrac{1}{2}$, donc $f_2(x) = \dfrac{1}{2}x$.
- $(d_3)$ passe par $(1 \,;\, -2)$ : $f_3(x) = -2x$.
:::

#### Exercice Tracer
Dans un même repère, tracer les représentations graphiques des fonctions :
1. $f : x \longmapsto 4x$
2. $g : x \longmapsto -x$
3. $h : x \longmapsto \dfrac{2}{3}x$

::: corrige
On trace trois droites qui passent par l’origine et par les points :
1. $(1 \,;\, 4)$, car $f(1) = 4$.
2. $(3 \,;\, -3)$, car $g(3) = -3$.
3. $(3 \,;\, 2)$, car $h(3) = 2$.

<figure class="fig"><svg viewBox="0 0 208 212" width="208" height="212" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="12.0" x2="36.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="58.0" y1="12.0" x2="58.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="80.0" y1="12.0" x2="80.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="102.0" y1="12.0" x2="102.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="124.0" y1="12.0" x2="124.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="146.0" y1="12.0" x2="146.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="168.0" y1="12.0" x2="168.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="190.0" y1="12.0" x2="190.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="188.0" x2="190.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="166.0" x2="190.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="144.0" x2="190.0" y2="144.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="122.0" x2="190.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="100.0" x2="190.0" y2="100.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="78.0" x2="190.0" y2="78.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="56.0" x2="190.0" y2="56.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="34.0" x2="190.0" y2="34.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="190.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="100.0" x2="199.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="102.0" y1="188.0" x2="102.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M194.0 96.0L200.0 100.0L194.0 104.0M98.0 8.0L102.0 2.0L106.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="80.0,188.0 124.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><polyline points="14.0,12.0 190.0,188.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round"/><polyline points="14.0,158.7 190.0,41.3" fill="none" stroke="#0E9F7A" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="36.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="58.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="80.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="124.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="146.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="190.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="192.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="148.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="82.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="60.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="38.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="114.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><text x="132.8" y="25.2" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">f</text><text x="152.6" y="170.4" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">g</text><text x="176.8" y="69.2" fill="#0E9F7A" font-size="13" text-anchor="middle" font-weight="700">h</text></svg></figure>

:::

#### Exercice Point et droite
$f$ est la fonction linéaire de coefficient $1{,}5$. Sa représentation graphique est la droite $(d)$.
1. Le point $A(4 \,;\, 6)$ est-il sur $(d)$ ?
2. Le point $B(-2 \,;\, 3)$ est-il sur $(d)$ ?
3. $C$ est le point de $(d)$ d’ordonnée $9$. Quelle est son abscisse ?

::: corrige
1. $f(4) = 1{,}5 \times 4 = 6$ : oui.
2. $f(-2) = -3$, et $-3 \neq 3$ : non.
3. $1{,}5x = 9$, donc $x = 6$.
:::

### Niveau 3 · Pourcentages d’évolution

#### Exercice Coefficients {Échauffement}
Donner le coefficient multiplicateur.
1. Augmenter de $12$ %.
2. Diminuer de $5$ %.
3. Augmenter de $100$ %.
4. Diminuer de $0{,}5$ %.

::: corrige
1. $1 + \dfrac{12}{100} = 1{,}12$
2. $1 - \dfrac{5}{100} = 0{,}95$
3. $1 + \dfrac{100}{100} = 2$
4. $1 - \dfrac{0{,}5}{100} = 0{,}995$
:::

#### Exercice Les soldes
Un magasin affiche $-35$ % sur tous les articles.
1. Un jean coûtait $60$ €. Combien coûte-t-il maintenant ?
2. Une paire de baskets est vendue $52$ €. Quel était son prix avant les soldes ?
3. Exprimer le nouveau prix $f(x)$ en fonction de l’ancien prix $x$. Quelle est la nature de $f$ ?

::: corrige
1. $60 \times 0{,}65 = 39$ : le jean coûte $39$ €.
2. $52 \div 0{,}65 = 80$ : les baskets coûtaient $80$ €.
3. $f(x) = 0{,}65x$ : c’est une fonction linéaire de coefficient $0{,}65$.
:::

#### Exercice Quel pourcentage ?
Calculer le pourcentage d’évolution.
1. Un loyer passe de $600$ € à $621$ €.
2. Un village passe de $1\,250$ à $1\,100$ habitants.
3. Un prix passe de $45$ € à $36$ €.

::: corrige
1. $621 \div 600 = 1{,}035$ : hausse de $3{,}5$ %.
2. $1\,100 \div 1\,250 = 0{,}88$ : baisse de $12$ %.
3. $36 \div 45 = 0{,}8$ : baisse de $20$ %.
:::

#### Exercice Deux évolutions
Le prix d’un vélo est de $400$ €. Il augmente de $10$ %, puis baisse de $15$ %.
1. Calculer le prix final.
2. Quel est le pourcentage d’évolution global ?
3. Le prix final serait-il différent si la baisse avait lieu en premier ?

::: corrige
1. $400 \times 1{,}1 \times 0{,}85 = 440 \times 0{,}85 = 374$ €
2. $1{,}1 \times 0{,}85 = 0{,}935$ : le prix a baissé de $6{,}5$ %.
3. Non : $0{,}85 \times 1{,}1 = 1{,}1 \times 0{,}85$. L’ordre ne change rien.
:::

### Niveau 4 · Comme au brevet

#### Exercice Automatismes {Brevet}
Répondre sans calculatrice.
1. Un objet coûte $15$ €. Quel est son prix après une augmentation de $20$ % ?
2. Par quel nombre multiplie-t-on un prix qui baisse de $8$ % ?
3. $f$ est linéaire et $f(3) = 21$. Calculer $f(5)$.
4. Multiplier par $1{,}4$ revient à augmenter de combien ?
5. $30$ % des $50$ élèves d’un club sont des filles. Combien de garçons y a-t-il ?

::: corrige
1. $15 \times 1{,}2 = 18$ €
2. $0{,}92$
3. $a = 21 \div 3 = 7$, donc $f(5) = 35$.
4. De $40$ %.
5. $70$ % de $50$ : $0{,}7 \times 50 = 35$ garçons.
:::

#### Exercice Les pommes {Brevet}
Un producteur vend ses pommes $2{,}40$ € le kilo. Le graphique donne le prix payé en fonction de la masse achetée.

<figure class="fig"><svg viewBox="0 0 376 250" width="376" height="250" font-family="Inter"><line x1="38.0" y1="26.0" x2="38.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="74.0" y1="26.0" x2="74.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="110.0" y1="26.0" x2="110.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="146.0" y1="26.0" x2="146.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="26.0" x2="182.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="26.0" x2="218.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="254.0" y1="26.0" x2="254.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="290.0" y1="26.0" x2="290.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="326.0" y1="26.0" x2="326.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="226.0" x2="326.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="206.0" x2="326.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="186.0" x2="326.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="166.0" x2="326.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="146.0" x2="326.0" y2="146.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="126.0" x2="326.0" y2="126.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="106.0" x2="326.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="86.0" x2="326.0" y2="86.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="66.0" x2="326.0" y2="66.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="46.0" x2="326.0" y2="46.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="26.0" x2="326.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="226.0" x2="335.0" y2="226.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="226.0" x2="38.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M330.0 222.0L336.0 226.0L330.0 230.0M34.0 22.0L38.0 16.0L42.0 22.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,226.0 326.0,34.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="74.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="146.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="218.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="254.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="290.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="326.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="190.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="150.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="110.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">12</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="90.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">14</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="70.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">16</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="50.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">18</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">20</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="374.0" y="219.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="600">Masse (kg)</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="12.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">Prix (€)</text></svg></figure>


1. Le prix est-il proportionnel à la masse ? Justifier avec le graphique.
2. Lire une valeur approchée du prix de $3$ kg. Donner ensuite la valeur exacte par le calcul.
3. On note $p(x)$ le prix, en euros, de $x$ kilos. Exprimer $p(x)$.
4. Quelle masse peut-on acheter avec $15$ € ?
5. À partir de $5$ kg achetés, le producteur fait une remise de $10$ %. Combien paie-t-on pour $6$ kg ?

::: corrige
1. Oui : la représentation graphique est une droite qui passe par l’origine.
2. On lit environ $7$ €. Le prix exact est $3 \times 2{,}40 = 7{,}20$ €.
3. $p(x) = 2{,}4x$
4. $2{,}4x = 15$, donc $x = 6{,}25$ : on peut acheter $6{,}25$ kg (sans remise).
5. $6 \times 2{,}4 \times 0{,}9 = 12{,}96$ €
:::

#### Exercice Le livret d’épargne {Brevet}
Sami place $500$ € sur un livret. Chaque année, la somme disponible augmente de $3$ %.
1. Quelle somme a-t-il au bout d’un an ?
2. Montrer qu’au bout de deux ans, il a $530{,}45$ €.
3. Sami pense qu’au bout de $5$ ans, son argent aura augmenté de $15$ %. A-t-il raison ?

::: corrige
1. $500 \times 1{,}03 = 515$ €
2. $515 \times 1{,}03 = 530{,}45$ €
3. En $5$ ans, on multiplie par $1{,}03^5 \approx 1{,}159$ : l’augmentation est d’environ $15{,}9$ %. Il a tort, c’est un peu plus.
:::

#### Exercice Vrai ou faux {Contrôle}
Dire si chaque affirmation est vraie ou fausse. Justifier.
1. Si un prix augmente de $50$ % puis baisse de $50$ %, il revient à sa valeur de départ.
2. Le périmètre d’un carré est une fonction linéaire de son côté.
3. L’aire d’un carré est une fonction linéaire de son côté.
4. Une baisse de $25$ % puis une nouvelle baisse de $25$ % font une baisse de $50$ %.

::: corrige
1. Faux : $1{,}5 \times 0{,}5 = 0{,}75$, donc le prix a baissé de $25$ %.
2. Vrai : le périmètre est $4x$, de coefficient $4$.
3. Faux : l’aire est $x^2$. Quand le côté double, l’aire est multipliée par $4$.
4. Faux : $0{,}75 \times 0{,}75 = 0{,}5625$, soit une baisse de $43{,}75$ %.
:::

#### Exercice Défi
Un commerçant augmente ses prix de $25$ %. De quel pourcentage doit-il ensuite les baisser pour revenir aux prix de départ ?

::: corrige
On cherche le nombre $k$ tel que $1{,}25 \times k = 1$ : $k = 1 \div 1{,}25 = 0{,}8$.
Il doit baisser ses prix de $20$ %.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Trouver le coefficient
$f$ est une fonction linéaire. Trouver son expression.
1. $f(-2) = -4$
2. $f(-8) = -72$
3. $f(4) = 20$
4. $f(6) = -18$
5. $f(-4) = 28$
6. $f(2) = 14$
7. $f(5) = 15$
8. $f(-5) = 25$

::: corrige
1. $a = \dfrac{-4}{-2} = 2$, donc $f(x) = 2x$
2. $a = \dfrac{-72}{-8} = 9$, donc $f(x) = 9x$
3. $a = \dfrac{20}{4} = 5$, donc $f(x) = 5x$
4. $a = \dfrac{-18}{6} = -3$, donc $f(x) = -3x$
5. $a = \dfrac{28}{-4} = -7$, donc $f(x) = -7x$
6. $a = \dfrac{14}{2} = 7$, donc $f(x) = 7x$
7. $a = \dfrac{15}{5} = 3$, donc $f(x) = 3x$
8. $a = \dfrac{25}{-5} = -5$, donc $f(x) = -5x$
:::

#### Exercice Coefficient multiplicateur
Donner le coefficient multiplicateur.
1. Augmenter de $3$ %
2. Diminuer de $20$ %
3. Augmenter de $15$ %
4. Diminuer de $7{,}5$ %
5. Diminuer de $10$ %
6. Augmenter de $5$ %
7. Augmenter de $7{,}5$ %
8. Augmenter de $35$ %
9. Augmenter de $120$ %
10. Diminuer de $3$ %

::: corrige
1. $1{,}03$
2. $0{,}8$
3. $1{,}15$
4. $0{,}925$
5. $0{,}9$
6. $1{,}05$
7. $1{,}075$
8. $1{,}35$
9. $2{,}2$
10. $0{,}97$
:::

#### Exercice Retrouver l’évolution
Quel pourcentage d’évolution correspond à une multiplication par ce nombre ?
1. $0{,}97$
2. $1{,}2$
3. $0{,}995$
4. $0{,}98$
5. $3$
6. $1{,}5$
7. $0{,}2$
8. $0{,}9$
9. $1{,}12$
10. $0{,}75$

::: corrige
1. baisse de $3$ %
2. hausse de $20$ %
3. baisse de $0{,}5$ %
4. baisse de $2$ %
5. hausse de $200$ %
6. hausse de $50$ %
7. baisse de $80$ %
8. baisse de $10$ %
9. hausse de $12$ %
10. baisse de $25$ %
:::

#### Exercice Prix avant, prix après 1
Calculer le prix demandé.
1. Un prix de $640$ € augmente de $25$ %. Nouveau prix ?
2. Un prix baisse de $40$ % et devient $18$ €. Ancien prix ?
3. Un prix baisse de $10$ % et devient $576$ €. Ancien prix ?
4. Un prix de $120$ € baisse de $40$ %. Nouveau prix ?
5. Un prix de $120$ € baisse de $10$ %. Nouveau prix ?
6. Un prix augmente de $25$ % et devient $187{,}50$ €. Ancien prix ?

::: corrige
1. $640 \times 1{,}25 = 800$ €
2. $18 \div 0{,}6 = 30$ €
3. $576 \div 0{,}9 = 640$ €
4. $120 \times 0{,}6 = 72$ €
5. $120 \times 0{,}9 = 108$ €
6. $187{,}50 \div 1{,}25 = 150$ €
:::

#### Exercice Prix avant, prix après 2
Calculer le prix demandé.
1. Un prix de $40$ € augmente de $40$ %. Nouveau prix ?
2. Un prix baisse de $25$ % et devient $30$ €. Ancien prix ?
3. Un prix baisse de $15$ % et devient $51$ €. Ancien prix ?
4. Un prix augmente de $10$ % et devient $165$ €. Ancien prix ?
5. Un prix baisse de $10$ % et devient $270$ €. Ancien prix ?
6. Un prix de $20$ € augmente de $5$ %. Nouveau prix ?

::: corrige
1. $40 \times 1{,}4 = 56$ €
2. $30 \div 0{,}75 = 40$ €
3. $51 \div 0{,}85 = 60$ €
4. $165 \div 1{,}1 = 150$ €
5. $270 \div 0{,}9 = 300$ €
6. $20 \times 1{,}05 = 21$ €
:::

