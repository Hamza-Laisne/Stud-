---
titre: Valeur absolue et encadrements
niveau: 2de
matiere: maths
numero: 3
objectifs: Calculer une distance avec une valeur absolue | Résoudre une inéquation avec une valeur absolue | Encadrer et arrondir un nombre réel | Choisir le bon nombre de chiffres significatifs
---

## Le cours

### 1. Valeur absolue

::: def
La **valeur absolue** d’un nombre réel $a$, notée $|a|$, est la **distance** entre $a$ et $0$ sur la droite graduée.
- Si $a \geqslant 0$, alors $|a| = a$.
- Si $a < 0$, alors $|a| = -a$.
:::

::: exemple
$|7| = 7$ ; $|-4| = 4$ ; $|0| = 0$ ; $|2 - 9| = |-7| = 7$.
:::

::: prop Distance entre deux nombres
La distance entre deux nombres réels $a$ et $b$ est $|a - b|$. Elle est aussi égale à $|b - a|$.
:::

::: exemple
La distance entre $-3$ et $5$ est $|-3 - 5| = |-8| = 8$.
:::

::: attention
$\sqrt{a^2} = |a|$. Par exemple, $\sqrt{(-5)^2} = \sqrt{25} = 5$, et non $-5$.
:::

### 2. Intervalle centré

::: prop
$a$ est un réel et $r$ un réel strictement positif. $|x - a| \leqslant r$ signifie que la distance entre $x$ et $a$ est inférieure ou égale à $r$ :
$$|x - a| \leqslant r \quad \text{équivaut à} \quad x \in [a - r \,;\, a + r]$$
$a$ est le **centre** de l’intervalle.
:::

::: exemple Résoudre $|x - 2| \leqslant 3$
On cherche les nombres situés à une distance d’au plus $3$ du nombre $2$.

<figure class="fig"><svg viewBox="0 0 360 68" width="360" height="68" font-family="Inter"><line x1="8.0" y1="26.0" x2="350.0" y2="26.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M344.0 21L353.0 26L344.0 31" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="26.0" y1="22.0" x2="26.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="56.0" y1="22.0" x2="56.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="86.0" y1="22.0" x2="86.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="116.0" y1="22.0" x2="116.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="146.0" y1="22.0" x2="146.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="176.0" y1="22.0" x2="176.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="206.0" y1="22.0" x2="206.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="236.0" y1="22.0" x2="236.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="266.0" y1="22.0" x2="266.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="296.0" y1="22.0" x2="296.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="326.0" y1="22.0" x2="326.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="86.0" y1="26.0" x2="266.0" y2="26.0" stroke="#2F5BFF" stroke-width="4.5"/><path d="M92.0 15H86.0V37H92.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><path d="M260.0 15H266.0V37H260.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><text x="26.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−3</text><text x="56.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−2</text><text x="86.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−1</text><text x="116.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">0</text><text x="146.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">1</text><text x="176.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">2</text><text x="206.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">3</text><text x="236.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">4</text><text x="266.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">5</text><text x="296.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">6</text><text x="326.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">7</text></svg></figure>


$2 - 3 = -1$ et $2 + 3 = 5$. L’ensemble des solutions est $[-1 \,;\, 5]$.
:::

::: methode Reconnaître une distance
- $|x + 4| = |x - (-4)|$ : c’est la distance entre $x$ et $-4$.
- $|x| = |x - 0|$ : c’est la distance entre $x$ et $0$.
:::

::: methode Passer d’un intervalle à une valeur absolue
Pour $[3 \,;\, 11]$ : le centre est $\dfrac{3 + 11}{2} = 7$ et la distance du centre au bord est $11 - 7 = 4$.
Donc $x \in [3 \,;\, 11]$ équivaut à $|x - 7| \leqslant 4$.
:::

### 3. Encadrer et arrondir

::: def
Encadrer un réel $x$ à $10^{-n}$ près, c’est trouver deux nombres décimaux $d$ et $d'$ tels que $d \leqslant x \leqslant d'$ et $d' - d = 10^{-n}$.
La différence $d' - d$ est l’**amplitude** de l’encadrement.
:::

::: exemple
$\sqrt{2} = 1{,}414\,213\ldots$
- $1{,}4 \leqslant \sqrt{2} \leqslant 1{,}5$ : encadrement d’amplitude $10^{-1}$.
- $1{,}414 \leqslant \sqrt{2} \leqslant 1{,}415$ : encadrement d’amplitude $10^{-3}$.
- L’arrondi au centième de $\sqrt{2}$ est $1{,}41$.
:::

::: def Chiffres significatifs
Les **chiffres significatifs** d’un nombre décimal sont tous ses chiffres, à partir du premier chiffre non nul en partant de la gauche.
- $20{,}5$ a $3$ chiffres significatifs.
- $0{,}0047$ a $2$ chiffres significatifs.
- $3{,}20$ a $3$ chiffres significatifs : le zéro final indique la précision de la mesure.
:::

::: astuce Choisir la précision
Le résultat d’un problème ne peut pas être plus précis que les données. Si les mesures ont $2$ chiffres significatifs, on arrondit en général le résultat à $2$ chiffres significatifs.
:::

### 4. Un algorithme : le balayage

::: exemple Encadrer $\sqrt{2}$
On part de $1$ et on avance par pas de $0{,}01$ tant que le carré ne dépasse pas $2$.

```
def balayage(pas):
    x = 1
    while (x + pas) ** 2 <= 2:
        x = x + pas
    return x, x + pas
```

`balayage(0.01)` renvoie deux nombres proches de $1{,}41$ et $1{,}42$ : $1{,}41 \leqslant \sqrt{2} \leqslant 1{,}42$.
:::

## Exercices

### Niveau 1 · Valeurs absolues et distances

#### Exercice {Échauffement}
Calculer.
1. $|-12|$
2. $|3{,}5|$
3. $|4 - 10|$
4. $|-2 - 6|$
5. $|-7| + |3|$
6. $|5| - |-9|$
7. $\left|\dfrac{1}{2} - \dfrac{3}{4}\right|$
8. $|{-3} \times 2 + 1|$

::: corrige
1. $12$
2. $3{,}5$
3. $|-6| = 6$
4. $|-8| = 8$
5. $7 + 3 = 10$
6. $5 - 9 = -4$
7. $\left|-\dfrac{1}{4}\right| = \dfrac{1}{4}$
8. $|-5| = 5$
:::

#### Exercice Distance entre deux nombres
Écrire la distance entre les deux nombres avec une valeur absolue, puis la calculer.
1. $8$ et $3$
2. $-2$ et $6$
3. $-9$ et $-4$
4. $0$ et $-1{,}7$
5. $\dfrac{1}{3}$ et $1$

::: corrige
1. $|8 - 3| = 5$
2. $|-2 - 6| = 8$
3. $|-9 - (-4)| = |-5| = 5$
4. $|0 - (-1{,}7)| = 1{,}7$
5. $\left|\dfrac{1}{3} - 1\right| = \left|-\dfrac{2}{3}\right| = \dfrac{2}{3}$
:::

#### Exercice Sans les barres
Écrire chaque nombre sans valeur absolue. On ne demande pas de valeur approchée.
1. $|\pi - 3|$
2. $|\pi - 4|$
3. $|\sqrt{2} - 2|$
4. $|1 - \sqrt{3}|$
5. $\sqrt{(-11)^2}$

::: corrige
1. $\pi > 3$, donc $\pi - 3 > 0$ et $|\pi - 3| = \pi - 3$.
2. $\pi < 4$, donc $\pi - 4 < 0$ et $|\pi - 4| = 4 - \pi$.
3. $\sqrt{2} < 2$, donc $|\sqrt{2} - 2| = 2 - \sqrt{2}$.
4. $\sqrt{3} > 1$, donc $|1 - \sqrt{3}| = \sqrt{3} - 1$.
5. $\sqrt{(-11)^2} = |-11| = 11$
:::

#### Exercice À une distance donnée
Trouver tous les nombres $x$ qui vérifient l’égalité. On pourra s’aider d’une droite graduée.
1. $|x| = 6$
2. $|x - 5| = 2$
3. $|x + 1| = 4$
4. $|x - 3| = 0$
5. $|x| = -2$

::: corrige
1. $x$ est à la distance $6$ de $0$ : $x = 6$ ou $x = -6$.
2. $x$ est à la distance $2$ de $5$ : $x = 3$ ou $x = 7$.
3. $x$ est à la distance $4$ de $-1$ : $x = -5$ ou $x = 3$.
4. $x = 3$
5. Aucune solution : une distance n’est jamais négative.
:::

### Niveau 2 · Intervalles centrés

#### Exercice Résoudre {Échauffement}
Donner l’ensemble des solutions sous forme d’intervalle.
1. $|x - 4| \leqslant 1$
2. $|x| \leqslant 5$
3. $|x - 10| \leqslant 2{,}5$
4. $|x + 3| \leqslant 2$
5. $|x + 1| \leqslant 7$
6. $|x - 0{,}5| \leqslant 0{,}1$

::: corrige
1. $[3 \,;\, 5]$
2. $[-5 \,;\, 5]$
3. $[7{,}5 \,;\, 12{,}5]$
4. Le centre est $-3$ : $[-5 \,;\, -1]$.
5. Le centre est $-1$ : $[-8 \,;\, 6]$.
6. $[0{,}4 \,;\, 0{,}6]$
:::

#### Exercice Représenter
Représenter sur une droite graduée l’ensemble des solutions de chaque inéquation.
1. $|x - 1| \leqslant 3$
2. $|x + 2| \leqslant 2$

::: corrige
En haut, $[-2 \,;\, 4]$ pour la première. En bas, $[-4 \,;\, 0]$ pour la seconde.

<figure class="fig"><svg viewBox="0 0 360 124" width="360" height="124" font-family="Inter"><line x1="8.0" y1="26.0" x2="350.0" y2="26.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M344.0 21L353.0 26L344.0 31" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="26.0" y1="22.0" x2="26.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="56.0" y1="22.0" x2="56.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="86.0" y1="22.0" x2="86.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="116.0" y1="22.0" x2="116.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="146.0" y1="22.0" x2="146.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="176.0" y1="22.0" x2="176.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="206.0" y1="22.0" x2="206.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="236.0" y1="22.0" x2="236.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="266.0" y1="22.0" x2="266.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="296.0" y1="22.0" x2="296.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="326.0" y1="22.0" x2="326.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="116.0" y1="26.0" x2="296.0" y2="26.0" stroke="#2F5BFF" stroke-width="4.5"/><path d="M122.0 15H116.0V37H122.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><path d="M290.0 15H296.0V37H290.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><text x="26.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−5</text><text x="56.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−4</text><text x="86.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−3</text><text x="116.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−2</text><text x="146.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−1</text><text x="176.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">0</text><text x="206.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">1</text><text x="236.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">2</text><text x="266.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">3</text><text x="296.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">4</text><text x="326.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">5</text><line x1="8.0" y1="82.0" x2="350.0" y2="82.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M344.0 77L353.0 82L344.0 87" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="26.0" y1="78.0" x2="26.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="56.0" y1="78.0" x2="56.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="86.0" y1="78.0" x2="86.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="116.0" y1="78.0" x2="116.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="146.0" y1="78.0" x2="146.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="176.0" y1="78.0" x2="176.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="206.0" y1="78.0" x2="206.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="236.0" y1="78.0" x2="236.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="266.0" y1="78.0" x2="266.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="296.0" y1="78.0" x2="296.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="326.0" y1="78.0" x2="326.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="56.0" y1="82.0" x2="176.0" y2="82.0" stroke="#2F5BFF" stroke-width="4.5"/><path d="M62.0 71H56.0V93H62.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><path d="M170.0 71H176.0V93H170.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><text x="26.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−5</text><text x="56.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−4</text><text x="86.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−3</text><text x="116.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−2</text><text x="146.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−1</text><text x="176.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">0</text><text x="206.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">1</text><text x="236.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">2</text><text x="266.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">3</text><text x="296.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">4</text><text x="326.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">5</text></svg></figure>

:::

#### Exercice De l’intervalle à l’inéquation
Écrire chaque condition sous la forme $|x - a| \leqslant r$.
1. $x \in [2 \,;\, 8]$
2. $x \in [-1 \,;\, 5]$
3. $x \in [-10 \,;\, -4]$
4. $x \in [1{,}2 \,;\, 1{,}6]$

::: corrige
1. Centre $5$ et rayon $3$ : $|x - 5| \leqslant 3$.
2. Centre $2$ et rayon $3$ : $|x - 2| \leqslant 3$.
3. Centre $-7$ et rayon $3$ : $|x - (-7)| \leqslant 3$, soit $|x + 7| \leqslant 3$.
4. Centre $1{,}4$ et rayon $0{,}2$ : $|x - 1{,}4| \leqslant 0{,}2$.
:::

#### Exercice Relier
Associer chaque condition à l’ensemble qui lui correspond.
Conditions : A. $|x - 3| \leqslant 2$ ; B. $|x + 3| \leqslant 2$ ; C. $|x - 2| \leqslant 3$ ; D. $|x + 2| \leqslant 3$
Ensembles : 1. $[-1 \,;\, 5]$ ; 2. $[-5 \,;\, -1]$ ; 3. $[1 \,;\, 5]$ ; 4. $[-5 \,;\, 1]$

::: corrige
A et 3 ; B et 2 ; C et 1 ; D et 4.
:::

### Niveau 3 · Encadrer, arrondir

#### Exercice Avec la calculatrice {Échauffement}
Donner un encadrement d’amplitude $10^{-2}$ par deux nombres décimaux, puis l’arrondi au centième.
1. $\sqrt{7}$
2. $\pi^2$
3. $\dfrac{22}{7}$
4. $-\sqrt{3}$

::: corrige
1. $\sqrt{7} \approx 2{,}645\,75$, donc $2{,}64 \leqslant \sqrt{7} \leqslant 2{,}65$. Arrondi : $2{,}65$.
2. $\pi^2 \approx 9{,}869\,60$, donc $9{,}86 \leqslant \pi^2 \leqslant 9{,}87$. Arrondi : $9{,}87$.
3. $\dfrac{22}{7} \approx 3{,}142\,86$, donc $3{,}14 \leqslant \dfrac{22}{7} \leqslant 3{,}15$. Arrondi : $3{,}14$.
4. $-\sqrt{3} \approx -1{,}732\,05$, donc $-1{,}74 \leqslant -\sqrt{3} \leqslant -1{,}73$. Arrondi : $-1{,}73$.
:::

#### Exercice Chiffres significatifs
1. Combien de chiffres significatifs ont ces nombres ? $4{,}05$ ; $0{,}012$ ; $150{,}0$ ; $6{,}02 \times 10^{23}$
2. Arrondir à $3$ chiffres significatifs : $12{,}748$ ; $0{,}050\,66$ ; $3\,141{,}59$

::: corrige
1. $4{,}05$ en a $3$ ; $0{,}012$ en a $2$ ; $150{,}0$ en a $4$ ; $6{,}02 \times 10^{23}$ en a $3$.
2. $12{,}7$ ; $0{,}050\,7$ ; $3\,140$, ou mieux $3{,}14 \times 10^3$
:::

#### Exercice Le terrain
Un terrain rectangulaire mesure $18{,}4$ m sur $7{,}6$ m. Ces longueurs ont été mesurées au décimètre près.
1. Calculer l’aire du terrain.
2. Un élève affirme : « L’aire est exactement $139{,}84$ m². » Encadrer chaque dimension, puis l’aire, et expliquer pourquoi il a tort.
3. Donner l’aire avec un nombre de chiffres significatifs adapté.

::: corrige
1. Avec ces mesures : $18{,}4 \times 7{,}6 = 139{,}84$ m².
2. La longueur est comprise entre $18{,}35$ m et $18{,}45$ m, la largeur entre $7{,}55$ m et $7{,}65$ m. L’aire est comprise entre $18{,}35 \times 7{,}55 \approx 138{,}5$ m² et $18{,}45 \times 7{,}65 \approx 141{,}1$ m². On ne connaît donc même pas le chiffre des unités avec certitude.
3. La largeur a $2$ chiffres significatifs. On donne l’aire avec $2$ chiffres significatifs : environ $1{,}4 \times 10^2$ m², soit $140$ m².
:::

#### Exercice Un encadrement par des carrés
Répondre sans utiliser la touche racine carrée de la calculatrice.
1. Entre quels entiers consécutifs se trouve $\sqrt{30}$ ?
2. Calculer $5{,}4^2$ et $5{,}5^2$. En déduire un encadrement de $\sqrt{30}$ d’amplitude $0{,}1$.
3. Calculer $5{,}47^2$ et $5{,}48^2$. En déduire un encadrement de $\sqrt{30}$ d’amplitude $0{,}01$.

::: corrige
1. $5^2 = 25$ et $6^2 = 36$, donc $5 < \sqrt{30} < 6$.
2. $5{,}4^2 = 29{,}16$ et $5{,}5^2 = 30{,}25$, donc $5{,}4 < \sqrt{30} < 5{,}5$.
3. $5{,}47^2 = 29{,}920\,9$ et $5{,}48^2 = 30{,}030\,4$, donc $5{,}47 < \sqrt{30} < 5{,}48$.
:::

### Niveau 4 · Problèmes

#### Exercice Contrôle de qualité
Une machine remplit des paquets de $500$ g de riz. Un paquet est accepté si sa masse $m$, en grammes, vérifie $|m - 500| \leqslant 6$.
1. Dans quel intervalle doit se trouver la masse d’un paquet accepté ?
2. Les paquets suivants sont-ils acceptés : $495$ g ; $506{,}5$ g ; $494$ g ?
3. Une autre machine accepte les masses de l’intervalle $[985 \,;\, 1\,015]$. Écrire cette condition avec une valeur absolue.

::: corrige
1. $[494 \,;\, 506]$
2. $495$ g : oui. $506{,}5$ g : non. $494$ g : oui, car $494$ est compris dans l’intervalle.
3. Centre : $\dfrac{985 + 1\,015}{2} = 1\,000$. Rayon : $15$. La condition est $|m - 1\,000| \leqslant 15$.
:::

#### Exercice Balayage {Algorithmique}
On veut encadrer $\sqrt{10}$ avec la fonction suivante.

```
def encadrer(pas):
    x = 3
    while (x + pas) ** 2 <= ...:
        x = ...
    return x, x + pas
```

1. Pourquoi peut-on partir de $x = 3$ ?
2. Recopier et compléter les deux lignes à trous.
3. On exécute `encadrer(0.1)`. Quelles sont les valeurs successives de `x` ? Quel encadrement obtient-on ?

::: corrige
1. $3^2 = 9$ et $9 \leqslant 10$, donc $3 \leqslant \sqrt{10}$.
2. `while (x + pas) ** 2 <= 10:` et `x = x + pas`
3. $3{,}1^2 = 9{,}61 \leqslant 10$, donc `x` passe de $3$ à $3{,}1$. $3{,}2^2 = 10{,}24 > 10$ : la boucle s’arrête. On obtient $3{,}1 \leqslant \sqrt{10} \leqslant 3{,}2$. À l’écran, les nombres peuvent s’afficher avec une toute petite erreur d’arrondi.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Calculer $|3 - 11|$ et $|-6| - |2|$.
2. Donner l’ensemble des solutions de $|x - 7| \leqslant 3$ et de $|x + 5| \leqslant 1$.
3. Écrire $x \in [-3 \,;\, 9]$ avec une valeur absolue.
4. Sans la touche racine carrée, donner un encadrement de $\sqrt{45}$ par deux entiers consécutifs, puis un encadrement d’amplitude $0{,}1$.

::: corrige
1. $|3 - 11| = |-8| = 8$ et $|-6| - |2| = 6 - 2 = 4$.
2. $[4 \,;\, 10]$ et $[-6 \,;\, -4]$.
3. Centre $3$ et rayon $6$ : $|x - 3| \leqslant 6$.
4. $6^2 = 36$ et $7^2 = 49$, donc $6 < \sqrt{45} < 7$. $6{,}7^2 = 44{,}89$ et $6{,}8^2 = 46{,}24$, donc $6{,}7 < \sqrt{45} < 6{,}8$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Calculer $|5 - 12|$ et $|-9| + |4|$. Écrire $|2 - \sqrt{5}|$ sans valeur absolue.
2. Donner l’ensemble des solutions de $|x - 2| \leqslant 5$ et de $|x + 4| \leqslant 2$.
3. Écrire $x \in [5 \,;\, 11]$ avec une valeur absolue.
4. Quels sont les nombres dont la distance à $3$ est égale à $4$ ?
5. Avec la calculatrice, donner un encadrement décimal de $\sqrt{30}$ d’amplitude $0{,}01$, puis l’arrondi de $\sqrt{30}$ à $0{,}1$.

::: corrige
1. $|5 - 12| = |-7| = 7$ et $|-9| + |4| = 9 + 4 = 13$. $\sqrt{5} > 2$, donc $2 - \sqrt{5}$ est négatif et $|2 - \sqrt{5}| = \sqrt{5} - 2$.
2. $[-3 \,;\, 7]$ et $[-6 \,;\, -2]$.
3. Centre $8$ et rayon $3$ : $|x - 8| \leqslant 3$.
4. $3 - 4 = -1$ et $3 + 4 = 7$.
5. $\sqrt{30} \approx 5{,}477$, donc $5{,}47 \leqslant \sqrt{30} \leqslant 5{,}48$. L’arrondi à $0{,}1$ est $5{,}5$.
:::

#### Exercice Défi {Approfondissement}
Pour chaque question, on pourra raisonner avec des distances sur une droite graduée.
1. Trouver le nombre $x$ tel que $|x - 2| = |x - 8|$.
2. Donner l’ensemble des réels $x$ tels que $|x - 3| > 2$.

::: corrige
1. $x$ est à la même distance de $2$ et de $8$ : c’est le milieu, $x = 5$.
2. $x$ est à une distance de $3$ strictement supérieure à $2$. Il est donc avant $1$ ou après $5$ : $]-\infty \,;\, 1[ \,\cup\, ]5 \,;\, +\infty[$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Inéquations avec valeur absolue
Donner l’ensemble des solutions.
1. $|x - 11| \leqslant 4$
2. $|x - 2| \leqslant 5$
3. $|x - 11| \leqslant 7$
4. $|x - 1| \leqslant 8$
5. $|x + 6| \leqslant 6$
6. $|x + 5| \leqslant 8$
7. $|x + 7| \leqslant 7$
8. $|x + 1| \leqslant 7$
9. $|x - 6| \leqslant 4$
10. $|x + 12| \leqslant 2$

::: corrige
1. $[7 \,;\, 15]$
2. $[-3 \,;\, 7]$
3. $[4 \,;\, 18]$
4. $[-7 \,;\, 9]$
5. $[-12 \,;\, 0]$
6. $[-13 \,;\, 3]$
7. $[-14 \,;\, 0]$
8. $[-8 \,;\, 6]$
9. $[2 \,;\, 10]$
10. $[-14 \,;\, -10]$
:::

#### Exercice Écrire avec une valeur absolue
Écrire sous la forme $|x - a| \leqslant r$.
1. $x \in [-12 \,;\, 2]$
2. $x \in [-18 \,;\, -2]$
3. $x \in [-13 \,;\, 5]$
4. $x \in [8 \,;\, 16]$
5. $x \in [6 \,;\, 18]$
6. $x \in [-3 \,;\, 13]$
7. $x \in [6 \,;\, 10]$
8. $x \in [-16 \,;\, -6]$
9. $x \in [-7 \,;\, -1]$
10. $x \in [-7 \,;\, 9]$

::: corrige
1. $|x + 5| \leqslant 7$
2. $|x + 10| \leqslant 8$
3. $|x + 4| \leqslant 9$
4. $|x - 12| \leqslant 4$
5. $|x - 12| \leqslant 6$
6. $|x - 5| \leqslant 8$
7. $|x - 8| \leqslant 2$
8. $|x + 11| \leqslant 5$
9. $|x + 4| \leqslant 3$
10. $|x - 1| \leqslant 8$
:::
