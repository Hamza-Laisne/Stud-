---
titre: Ensembles de nombres et intervalles
niveau: 2de
matiere: maths
numero: 2
objectifs: Connaître les ensembles de nombres | Utiliser les notations des ensembles | Représenter et écrire un intervalle | Trouver une réunion ou une intersection
---

## Le cours

### 1. Les ensembles de nombres

::: def
- $\mathbb{N}$ : les **entiers naturels** ($0$ ; $1$ ; $2$ ; …).
- $\mathbb{Z}$ : les **entiers relatifs** (… ; $-2$ ; $-1$ ; $0$ ; $1$ ; …).
- $\mathbb{D}$ : les **nombres décimaux**. Ils s’écrivent $\dfrac{a}{10^n}$, avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$. Leur écriture à virgule s’arrête.
- $\mathbb{Q}$ : les **nombres rationnels**. Ils s’écrivent $\dfrac{a}{b}$, avec $a \in \mathbb{Z}$, $b \in \mathbb{Z}$ et $b \neq 0$.
- $\mathbb{R}$ : les **nombres réels**. Ce sont toutes les abscisses des points d’une droite graduée.

Un nombre réel qui n’est pas rationnel est **irrationnel** : par exemple $\sqrt{2}$ ou $\pi$.
:::

::: prop
Chaque ensemble est inclus dans le suivant :
$$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$$
:::

::: exemple
- $-\dfrac{12}{4} = -3$ : c’est un entier relatif. Il est donc aussi décimal, rationnel et réel.
- $\dfrac{7}{4} = 1{,}75$ : c’est un décimal, mais pas un entier.
- $\dfrac{1}{3} = 0{,}333\ldots$ : c’est un rationnel, mais pas un décimal.
- $\sqrt{9} = 3$ : c’est un entier naturel, même s’il est écrit avec une racine carrée.
:::

::: methode Démonstration : $\dfrac{1}{3}$ n’est pas décimal
On raisonne par l’absurde : on suppose que $\dfrac{1}{3}$ est décimal.

Alors $\dfrac{1}{3} = \dfrac{a}{10^n}$, avec $a$ et $n$ entiers. Donc $10^n = 3a$ : $10^n$ est un multiple de $3$.

Or la somme des chiffres de $10^n$ est $1$, donc $10^n$ n’est pas un multiple de $3$. C’est impossible. La supposition est fausse : $\dfrac{1}{3}$ n’est pas décimal.
:::

::: methode Démonstration : $\sqrt{2}$ est irrationnel
On suppose que $\sqrt{2} = \dfrac{p}{q}$, où $\dfrac{p}{q}$ est une fraction irréductible.

En élevant au carré : $2 = \dfrac{p^2}{q^2}$, donc $p^2 = 2q^2$. Ainsi $p^2$ est pair, donc $p$ est pair : $p = 2k$.

On remplace : $4k^2 = 2q^2$, donc $q^2 = 2k^2$. Ainsi $q^2$ est pair, donc $q$ est pair.

$p$ et $q$ sont tous les deux pairs : la fraction n’est pas irréductible. C’est impossible, donc $\sqrt{2}$ est irrationnel.
:::

### 2. Intervalles

::: def
$a$ et $b$ sont deux réels tels que $a < b$. Un **intervalle** est l’ensemble des réels compris entre deux nombres, ou situés d’un côté d’un nombre.

| Intervalle | Ensemble des réels $x$ tels que |
|:-:|:-:|
| $[a \,;\, b]$ | $a \leqslant x \leqslant b$ |
| $]a \,;\, b[$ | $a < x < b$ |
| $[a \,;\, b[$ | $a \leqslant x < b$ |
| $]a \,;\, b]$ | $a < x \leqslant b$ |
| $[a \,;\, +\infty[$ | $x \geqslant a$ |
| $]a \,;\, +\infty[$ | $x > a$ |
| $]-\infty \,;\, b]$ | $x \leqslant b$ |
| $]-\infty \,;\, b[$ | $x < b$ |
:::

::: astuce Le sens du crochet
Le crochet est tourné vers l’intervalle quand le nombre est **compris**. Il est tourné vers l’extérieur quand le nombre est **exclu**. Du côté de $-\infty$ et de $+\infty$, le crochet est toujours tourné vers l’extérieur.
:::

::: exemple
En haut, l’intervalle $[-2 \,;\, 3[$ : $-2$ est compris, $3$ est exclu. En bas, l’intervalle $]-\infty \,;\, 1]$.

<figure class="fig"><svg viewBox="0 0 330 124" width="330" height="124" font-family="Inter"><line x1="8.0" y1="26.0" x2="320.0" y2="26.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M314.0 21L323.0 26L314.0 31" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="26.0" y1="22.0" x2="26.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="56.0" y1="22.0" x2="56.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="86.0" y1="22.0" x2="86.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="116.0" y1="22.0" x2="116.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="146.0" y1="22.0" x2="146.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="176.0" y1="22.0" x2="176.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="206.0" y1="22.0" x2="206.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="236.0" y1="22.0" x2="236.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="266.0" y1="22.0" x2="266.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="296.0" y1="22.0" x2="296.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="86.0" y1="26.0" x2="236.0" y2="26.0" stroke="#2F5BFF" stroke-width="4.5"/><path d="M92.0 15H86.0V37H92.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><path d="M242.0 15H236.0V37H242.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><text x="26.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−4</text><text x="56.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−3</text><text x="86.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−2</text><text x="116.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−1</text><text x="146.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">0</text><text x="176.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">1</text><text x="206.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">2</text><text x="236.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">3</text><text x="266.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">4</text><text x="296.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">5</text><line x1="8.0" y1="82.0" x2="320.0" y2="82.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M314.0 77L323.0 82L314.0 87" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="26.0" y1="78.0" x2="26.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="56.0" y1="78.0" x2="56.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="86.0" y1="78.0" x2="86.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="116.0" y1="78.0" x2="116.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="146.0" y1="78.0" x2="146.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="176.0" y1="78.0" x2="176.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="206.0" y1="78.0" x2="206.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="236.0" y1="78.0" x2="236.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="266.0" y1="78.0" x2="266.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="296.0" y1="78.0" x2="296.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="8.0" y1="82.0" x2="176.0" y2="82.0" stroke="#2F5BFF" stroke-width="4.5"/><path d="M170.0 71H176.0V93H170.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><text x="26.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−4</text><text x="56.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−3</text><text x="86.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−2</text><text x="116.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−1</text><text x="146.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">0</text><text x="176.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">1</text><text x="206.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">2</text><text x="236.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">3</text><text x="266.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">4</text><text x="296.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">5</text></svg></figure>

:::

::: attention
$[2 \,;\, 5]$ contient tous les **réels** de $2$ à $5$, par exemple $2{,}7$ ou $\pi$. $\{2 \,;\, 5\}$ ne contient que deux nombres : $2$ et $5$.
:::

### 3. Réunion et intersection

::: def
$A$ et $B$ sont deux ensembles.
- L’**intersection** $A \cap B$ contient les éléments qui sont dans $A$ **et** dans $B$.
- La **réunion** $A \cup B$ contient les éléments qui sont dans $A$ **ou** dans $B$ (ou dans les deux).
- L’**ensemble vide**, noté $\varnothing$, ne contient aucun élément.
:::

::: exemple
$I = [-3 \,;\, 2]$ (en haut) et $J = ]0 \,;\, 5[$ (en bas).

<figure class="fig"><svg viewBox="0 0 360 124" width="360" height="124" font-family="Inter"><line x1="8.0" y1="26.0" x2="350.0" y2="26.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M344.0 21L353.0 26L344.0 31" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="26.0" y1="22.0" x2="26.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="56.0" y1="22.0" x2="56.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="86.0" y1="22.0" x2="86.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="116.0" y1="22.0" x2="116.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="146.0" y1="22.0" x2="146.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="176.0" y1="22.0" x2="176.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="206.0" y1="22.0" x2="206.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="236.0" y1="22.0" x2="236.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="266.0" y1="22.0" x2="266.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="296.0" y1="22.0" x2="296.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="326.0" y1="22.0" x2="326.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="56.0" y1="26.0" x2="206.0" y2="26.0" stroke="#2F5BFF" stroke-width="4.5"/><path d="M62.0 15H56.0V37H62.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><path d="M200.0 15H206.0V37H200.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><text x="26.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−4</text><text x="56.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−3</text><text x="86.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−2</text><text x="116.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−1</text><text x="146.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">0</text><text x="176.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">1</text><text x="206.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">2</text><text x="236.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">3</text><text x="266.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">4</text><text x="296.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">5</text><text x="326.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">6</text><line x1="8.0" y1="82.0" x2="350.0" y2="82.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M344.0 77L353.0 82L344.0 87" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="26.0" y1="78.0" x2="26.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="56.0" y1="78.0" x2="56.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="86.0" y1="78.0" x2="86.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="116.0" y1="78.0" x2="116.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="146.0" y1="78.0" x2="146.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="176.0" y1="78.0" x2="176.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="206.0" y1="78.0" x2="206.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="236.0" y1="78.0" x2="236.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="266.0" y1="78.0" x2="266.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="296.0" y1="78.0" x2="296.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="326.0" y1="78.0" x2="326.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="146.0" y1="82.0" x2="296.0" y2="82.0" stroke="#2F5BFF" stroke-width="4.5"/><path d="M140.0 71H146.0V93H140.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><path d="M302.0 71H296.0V93H302.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><text x="26.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−4</text><text x="56.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−3</text><text x="86.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−2</text><text x="116.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−1</text><text x="146.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">0</text><text x="176.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">1</text><text x="206.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">2</text><text x="236.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">3</text><text x="266.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">4</text><text x="296.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">5</text><text x="326.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">6</text></svg></figure>


- $I \cap J = ]0 \,;\, 2]$ : c’est la partie commune.
- $I \cup J = [-3 \,;\, 5[$ : c’est tout ce qui est colorié sur au moins une des deux droites.
:::

## Exercices

### Niveau 1 · Les ensembles de nombres

#### Exercice {Échauffement}
Pour chaque nombre, donner le plus petit ensemble auquel il appartient parmi $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{D}$, $\mathbb{Q}$ et $\mathbb{R}$.
1. $-8$
2. $3{,}14$
3. $\pi$
4. $\dfrac{5}{6}$
5. $\sqrt{49}$
6. $\dfrac{9}{5}$
7. $-\dfrac{20}{5}$
8. $\sqrt{2}$

::: corrige
1. $\mathbb{Z}$
2. $\mathbb{D}$
3. $\mathbb{R}$
4. $\mathbb{Q}$, car $5 \div 6 = 0{,}8333\ldots$
5. $\mathbb{N}$, car $\sqrt{49} = 7$
6. $\mathbb{D}$, car $\dfrac{9}{5} = 1{,}8$
7. $\mathbb{Z}$, car $-\dfrac{20}{5} = -4$
8. $\mathbb{R}$
:::

#### Exercice Compléter
Recopier et compléter avec $\in$, $\notin$, $\subset$ ou $\not\subset$.
1. $-5 \;\ldots\; \mathbb{N}$
2. $\dfrac{1}{4} \;\ldots\; \mathbb{D}$
3. $\mathbb{Z} \;\ldots\; \mathbb{Q}$
4. $\dfrac{2}{3} \;\ldots\; \mathbb{D}$
5. $\{-1 \,;\, 0 \,;\, 7\} \;\ldots\; \mathbb{N}$
6. $\sqrt{16} \;\ldots\; \mathbb{Q}$

::: corrige
1. $-5 \notin \mathbb{N}$
2. $\dfrac{1}{4} \in \mathbb{D}$, car $\dfrac{1}{4} = 0{,}25$
3. $\mathbb{Z} \subset \mathbb{Q}$
4. $\dfrac{2}{3} \notin \mathbb{D}$, car $2 \div 3 = 0{,}666\ldots$
5. $\{-1 \,;\, 0 \,;\, 7\} \not\subset \mathbb{N}$, car $-1 \notin \mathbb{N}$
6. $\sqrt{16} \in \mathbb{Q}$, car $\sqrt{16} = 4$
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. Tout nombre entier est un nombre décimal.
2. Tout nombre rationnel est un nombre décimal.
3. Le quotient de deux nombres décimaux non nuls est toujours un nombre décimal.
4. Un nombre réel peut être un entier naturel.
5. Le produit de deux nombres irrationnels est toujours irrationnel.

::: corrige
1. Vrai : un entier $a$ s’écrit $\dfrac{a}{10^0}$.
2. Faux : $\dfrac{1}{3}$ est rationnel, mais pas décimal.
3. Faux : $1$ et $3$ sont décimaux, mais $\dfrac{1}{3}$ ne l’est pas.
4. Vrai : par exemple, $7$ est à la fois réel et entier naturel.
5. Faux : $\sqrt{2} \times \sqrt{2} = 2$, qui est un entier.
:::

### Niveau 2 · Intervalles

#### Exercice Inégalités et intervalles {Échauffement}
Écrire l’intervalle qui correspond à l’ensemble des réels $x$ tels que :
1. $2 \leqslant x \leqslant 7$
2. $-3 < x \leqslant 4$
3. $x > 6$
4. $x \leqslant -1$
5. $0 < x < 1$
6. $x \geqslant \dfrac{1}{2}$
7. $5 > x$
8. $4 \geqslant x \geqslant -2$

::: corrige
1. $[2 \,;\, 7]$
2. $]-3 \,;\, 4]$
3. $]6 \,;\, +\infty[$
4. $]-\infty \,;\, -1]$
5. $]0 \,;\, 1[$
6. $\left[\dfrac{1}{2} \,;\, +\infty\right[$
7. $]-\infty \,;\, 5[$, car $5 > x$ signifie $x < 5$
8. $[-2 \,;\, 4]$
:::

#### Exercice Des intervalles aux inégalités
Traduire chaque appartenance par une inégalité ou un encadrement.
1. $x \in [-5 \,;\, 3[$
2. $x \in ]-\infty \,;\, 8]$
3. $x \in ]10 \,;\, +\infty[$
4. $x \in ]-1 \,;\, 1[$

::: corrige
1. $-5 \leqslant x < 3$
2. $x \leqslant 8$
3. $x > 10$
4. $-1 < x < 1$
:::

#### Exercice Lire
Écrire l’intervalle représenté sur chaque droite.

<figure class="fig"><svg viewBox="0 0 330 236" width="330" height="236" font-family="Inter"><line x1="8.0" y1="26.0" x2="320.0" y2="26.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M314.0 21L323.0 26L314.0 31" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="26.0" y1="22.0" x2="26.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="56.0" y1="22.0" x2="56.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="86.0" y1="22.0" x2="86.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="116.0" y1="22.0" x2="116.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="146.0" y1="22.0" x2="146.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="176.0" y1="22.0" x2="176.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="206.0" y1="22.0" x2="206.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="236.0" y1="22.0" x2="236.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="266.0" y1="22.0" x2="266.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="296.0" y1="22.0" x2="296.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="56.0" y1="26.0" x2="176.0" y2="26.0" stroke="#2F5BFF" stroke-width="4.5"/><path d="M50.0 15H56.0V37H50.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><path d="M170.0 15H176.0V37H170.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><text x="26.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−4</text><text x="56.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−3</text><text x="86.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−2</text><text x="116.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−1</text><text x="146.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">0</text><text x="176.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">1</text><text x="206.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">2</text><text x="236.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">3</text><text x="266.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">4</text><text x="296.0" y="53.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">5</text><line x1="8.0" y1="82.0" x2="320.0" y2="82.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M314.0 77L323.0 82L314.0 87" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="26.0" y1="78.0" x2="26.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="56.0" y1="78.0" x2="56.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="86.0" y1="78.0" x2="86.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="116.0" y1="78.0" x2="116.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="146.0" y1="78.0" x2="146.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="176.0" y1="78.0" x2="176.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="206.0" y1="78.0" x2="206.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="236.0" y1="78.0" x2="236.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="266.0" y1="78.0" x2="266.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="296.0" y1="78.0" x2="296.0" y2="86.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="206.0" y1="82.0" x2="320.0" y2="82.0" stroke="#2F5BFF" stroke-width="4.5"/><path d="M212.0 71H206.0V93H212.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><text x="26.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−4</text><text x="56.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−3</text><text x="86.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−2</text><text x="116.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−1</text><text x="146.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">0</text><text x="176.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">1</text><text x="206.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">2</text><text x="236.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">3</text><text x="266.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">4</text><text x="296.0" y="109.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">5</text><line x1="8.0" y1="138.0" x2="320.0" y2="138.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M314.0 133L323.0 138L314.0 143" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="26.0" y1="134.0" x2="26.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="56.0" y1="134.0" x2="56.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="86.0" y1="134.0" x2="86.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="116.0" y1="134.0" x2="116.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="146.0" y1="134.0" x2="146.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="176.0" y1="134.0" x2="176.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="206.0" y1="134.0" x2="206.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="236.0" y1="134.0" x2="236.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="266.0" y1="134.0" x2="266.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="296.0" y1="134.0" x2="296.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="8.0" y1="138.0" x2="146.0" y2="138.0" stroke="#2F5BFF" stroke-width="4.5"/><path d="M152.0 127H146.0V149H152.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><text x="26.0" y="165.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−4</text><text x="56.0" y="165.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−3</text><text x="86.0" y="165.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−2</text><text x="116.0" y="165.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−1</text><text x="146.0" y="165.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">0</text><text x="176.0" y="165.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">1</text><text x="206.0" y="165.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">2</text><text x="236.0" y="165.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">3</text><text x="266.0" y="165.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">4</text><text x="296.0" y="165.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">5</text><line x1="8.0" y1="194.0" x2="320.0" y2="194.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M314.0 189L323.0 194L314.0 199" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="26.0" y1="190.0" x2="26.0" y2="198.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="56.0" y1="190.0" x2="56.0" y2="198.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="86.0" y1="190.0" x2="86.0" y2="198.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="116.0" y1="190.0" x2="116.0" y2="198.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="146.0" y1="190.0" x2="146.0" y2="198.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="176.0" y1="190.0" x2="176.0" y2="198.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="206.0" y1="190.0" x2="206.0" y2="198.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="236.0" y1="190.0" x2="236.0" y2="198.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="266.0" y1="190.0" x2="266.0" y2="198.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="296.0" y1="190.0" x2="296.0" y2="198.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="116.0" y1="194.0" x2="266.0" y2="194.0" stroke="#2F5BFF" stroke-width="4.5"/><path d="M110.0 183H116.0V205H110.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><path d="M272.0 183H266.0V205H272.0" fill="none" stroke="#FF5A4E" stroke-width="2.6"/><text x="26.0" y="221.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−4</text><text x="56.0" y="221.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−3</text><text x="86.0" y="221.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−2</text><text x="116.0" y="221.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">−1</text><text x="146.0" y="221.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">0</text><text x="176.0" y="221.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">1</text><text x="206.0" y="221.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">2</text><text x="236.0" y="221.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">3</text><text x="266.0" y="221.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">4</text><text x="296.0" y="221.0" fill="#0A0F1F" font-size="11.5" text-anchor="middle" font-weight="500">5</text></svg></figure>


::: corrige
De haut en bas : $]-3 \,;\, 1]$ ; $[2 \,;\, +\infty[$ ; $]-\infty \,;\, 0[$ ; $]-1 \,;\, 4[$.
:::

#### Exercice Appartenir ou pas
Dire si chaque affirmation est vraie ou fausse.
1. $3 \in ]3 \,;\, 8]$
2. $-2{,}5 \in [-3 \,;\, -2]$
3. $\pi \in [3{,}14 \,;\, 3{,}15]$
4. $\dfrac{1}{3} \in [0 \,;\, 0{,}33]$
5. $0 \in ]-\infty \,;\, 0[$
6. $\sqrt{2} \in ]1{,}4 \,;\, 1{,}5[$

::: corrige
1. Faux : $3$ est exclu.
2. Vrai : $-3 \leqslant -2{,}5 \leqslant -2$.
3. Vrai : $\pi \approx 3{,}141\,6$.
4. Faux : $\dfrac{1}{3} = 0{,}333\ldots$ est plus grand que $0{,}33$.
5. Faux : $0$ est exclu.
6. Vrai : $\sqrt{2} \approx 1{,}414$.
:::

#### Exercice Les entiers d’un intervalle
Écrire la liste des entiers relatifs qui appartiennent à chaque intervalle.
1. $]-3 \,;\, 2]$
2. $[-1{,}5 \,;\, 3{,}2]$
3. $]4 \,;\, 5[$
4. $[\pi \,;\, 7[$

::: corrige
1. $-2$ ; $-1$ ; $0$ ; $1$ ; $2$
2. $-1$ ; $0$ ; $1$ ; $2$ ; $3$
3. Il n’y en a aucun.
4. $4$ ; $5$ ; $6$
:::

### Niveau 3 · Réunion et intersection

#### Exercice {Échauffement}
On donne $A = \{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 6 \,;\, 12\}$ et $B = \{1 \,;\, 2 \,;\, 4 \,;\, 5 \,;\, 10 \,;\, 20\}$.
1. Écrire $A \cap B$ et $A \cup B$.
2. $A$ est l’ensemble des diviseurs positifs d’un nombre, et $B$ celui d’un autre nombre. Lesquels ?
3. Que représente alors $A \cap B$ ?

::: corrige
1. $A \cap B = \{1 \,;\, 2 \,;\, 4\}$ et $A \cup B = \{1 \,;\, 2 \,;\, 3 \,;\, 4 \,;\, 5 \,;\, 6 \,;\, 10 \,;\, 12 \,;\, 20\}$.
2. $A$ contient les diviseurs positifs de $12$ et $B$ ceux de $20$.
3. $A \cap B$ est l’ensemble des diviseurs positifs communs à $12$ et $20$.
:::

#### Exercice Avec des intervalles
Dans chaque cas, déterminer $I \cap J$ et $I \cup J$. On pourra s’aider d’une droite graduée.
1. $I = [1 \,;\, 6]$ et $J = [4 \,;\, 9]$
2. $I = ]-2 \,;\, 3]$ et $J = [0 \,;\, 5[$
3. $I = ]-\infty \,;\, 4]$ et $J = ]1 \,;\, +\infty[$
4. $I = [-5 \,;\, 5]$ et $J = ]-1 \,;\, 2[$
5. $I = [0 \,;\, 2[$ et $J = [3 \,;\, 4]$

::: corrige
1. $I \cap J = [4 \,;\, 6]$ et $I \cup J = [1 \,;\, 9]$
2. $I \cap J = [0 \,;\, 3]$ et $I \cup J = ]-2 \,;\, 5[$
3. $I \cap J = ]1 \,;\, 4]$ et $I \cup J = \mathbb{R}$
4. $J$ est inclus dans $I$, donc $I \cap J = J = ]-1 \,;\, 2[$ et $I \cup J = I = [-5 \,;\, 5]$.
5. $I \cap J = \varnothing$. La réunion ne se simplifie pas : $I \cup J = [0 \,;\, 2[ \,\cup\, [3 \,;\, 4]$.
:::

#### Exercice Traduire « et », « ou »
Écrire l’ensemble des réels $x$ qui vérifient chaque condition, à l’aide d’un intervalle ou d’une réunion d’intervalles.
1. $x > -1$ et $x \leqslant 6$
2. $x < 2$ ou $x > 5$
3. $x \geqslant 3$ et $x > 7$
4. $x \geqslant 3$ ou $x > 7$
5. $x < 0$ et $x > 1$

::: corrige
1. $]-1 \,;\, 6]$
2. $]-\infty \,;\, 2[ \,\cup\, ]5 \,;\, +\infty[$
3. $]7 \,;\, +\infty[$ : il faut vérifier les deux conditions.
4. $[3 \,;\, +\infty[$ : il suffit de vérifier l’une des deux.
5. $\varnothing$ : aucun nombre n’est à la fois négatif et plus grand que $1$.
:::

#### Exercice Le diagramme
Dans une classe $E$ de $34$ élèves, $A$ est l’ensemble des élèves qui font de l’anglais renforcé et $B$ l’ensemble des élèves inscrits au club de théâtre. Les nombres indiquent les effectifs.

<figure class="fig"><svg viewBox="0 0 280 158" width="280" height="158" font-family="Inter"><rect x="4" y="4" width="272" height="150" rx="10" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><text x="20.0" y="24.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">E</text><circle cx="112" cy="84" r="52" fill="#2F5BFF" fill-opacity=".13" stroke="#2F5BFF" stroke-width="1.8"/><text x="68.0" y="38.0" fill="#2F5BFF" font-size="15" text-anchor="middle" font-weight="700">A</text><circle cx="168" cy="84" r="52" fill="#FF5A4E" fill-opacity=".13" stroke="#FF5A4E" stroke-width="1.8"/><text x="212.0" y="38.0" fill="#FF5A4E" font-size="15" text-anchor="middle" font-weight="700">B</text><text x="86.0" y="89.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">11</text><text x="140.0" y="89.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">4</text><text x="194.0" y="89.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">7</text><text x="252.0" y="142.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">12</text></svg></figure>


1. Combien d’élèves y a-t-il dans $A$ ? dans $B$ ?
2. Calculer $\text{Card}(A \cap B)$ et $\text{Card}(A \cup B)$, c’est-à-dire le nombre d’éléments de ces ensembles.
3. Combien d’élèves ne sont pas dans $A$ ? On note $\overline{A}$ cet ensemble : c’est le **complémentaire** de $A$.

::: corrige
1. $A$ contient $11 + 4 = 15$ élèves. $B$ contient $4 + 7 = 11$ élèves.
2. $\text{Card}(A \cap B) = 4$ et $\text{Card}(A \cup B) = 11 + 4 + 7 = 22$.
3. $\text{Card}(\overline{A}) = 34 - 15 = 19$. On vérifie : $7 + 12 = 19$.
:::

### Niveau 4 · Problèmes

#### Exercice La bonne température
Une plante supporte les températures de l’intervalle $[8 \,;\, 27]$, en °C. Une autre supporte celles de l’intervalle $[15 \,;\, 35]$.
1. Dans quel intervalle doit se trouver la température d’une serre qui contient les deux plantes ?
2. La nuit, la température de la serre est de $13$ °C. Quelle plante est en danger ?

::: corrige
1. La température doit convenir aux deux plantes : $[8 \,;\, 27] \cap [15 \,;\, 35] = [15 \,;\, 27]$.
2. $13 \in [8 \,;\, 27]$, mais $13 \notin [15 \,;\, 35]$ : c’est la seconde plante.
:::

#### Exercice Écriture périodique {Approfondissement}
On pose $x = 0{,}272727\ldots$, où les chiffres $27$ se répètent sans fin.
1. Écrire $100x$, puis calculer $100x - x$.
2. En déduire une fraction irréductible égale à $x$.
3. Avec la même méthode, écrire $0{,}444\ldots$ sous forme de fraction.

::: corrige
1. $100x = 27{,}272727\ldots$, donc $100x - x = 27$.
2. $99x = 27$, donc $x = \dfrac{27}{99} = \dfrac{3}{11}$.
3. Si $y = 0{,}444\ldots$, alors $10y - y = 4$, donc $9y = 4$ et $y = \dfrac{4}{9}$.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Donner le plus petit ensemble de nombres qui contient : $\dfrac{21}{7}$ ; $-\dfrac{3}{8}$ ; $\dfrac{4}{11}$ ; $\sqrt{25}$ ; $2\pi$.
2. Traduire par un intervalle : $-4 \leqslant x < 9$, puis $x > -2$.
3. $I = [-4 \,;\, 9[$ et $J = ]-2 \,;\, +\infty[$. Déterminer $I \cap J$ et $I \cup J$.
4. Écrire la liste des entiers naturels qui appartiennent à $I$.

::: corrige
1. $\dfrac{21}{7} = 3$ : $\mathbb{N}$. $-\dfrac{3}{8} = -0{,}375$ : $\mathbb{D}$. $\dfrac{4}{11} = 0{,}3636\ldots$ : $\mathbb{Q}$. $\sqrt{25} = 5$ : $\mathbb{N}$. $2\pi$ : $\mathbb{R}$.
2. $[-4 \,;\, 9[$ et $]-2 \,;\, +\infty[$.
3. $I \cap J = ]-2 \,;\, 9[$ et $I \cup J = [-4 \,;\, +\infty[$.
4. $0$ ; $1$ ; $2$ ; $3$ ; $4$ ; $5$ ; $6$ ; $7$ ; $8$
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Donner le plus petit ensemble de nombres qui contient : $-\dfrac{18}{6}$ ; $\dfrac{7}{20}$ ; $\sqrt{49}$ ; $\dfrac{5}{3}$ ; $\sqrt{3}$.
2. Traduire par un intervalle : $-1 < x \leqslant 6$, puis $x \leqslant 4$.
3. $I = ]-1 \,;\, 6]$ et $J = ]-\infty \,;\, 4]$. Déterminer $I \cap J$ et $I \cup J$.
4. Vrai ou faux ? $6 \in I$ ; $-1 \in I$ ; $[0 \,;\, 4] \subset I$.
5. Écrire la liste des entiers relatifs qui appartiennent à $I \cap J$.

::: corrige
1. $-\dfrac{18}{6} = -3$ : $\mathbb{Z}$. $\dfrac{7}{20} = 0{,}35$ : $\mathbb{D}$. $\sqrt{49} = 7$ : $\mathbb{N}$. $\dfrac{5}{3} = 1{,}666\ldots$ : $\mathbb{Q}$. $\sqrt{3}$ : $\mathbb{R}$.
2. $]-1 \,;\, 6]$ et $]-\infty \,;\, 4]$.
3. $I \cap J = ]-1 \,;\, 4]$ et $I \cup J = ]-\infty \,;\, 6]$.
4. $6 \in I$ : vrai. $-1 \in I$ : faux, car le crochet est ouvert en $-1$. $[0 \,;\, 4] \subset I$ : vrai, tous les nombres de $[0 \,;\, 4]$ sont dans $I$.
5. $0$ ; $1$ ; $2$ ; $3$ ; $4$
:::

### Niveau 5 · Entraînement intensif

#### Exercice De l’inégalité à l’intervalle
Écrire l’intervalle qui correspond à chaque condition.
1. $0 < x \leqslant 1$
2. $-12 \leqslant x < -1$
3. $-11 < x < 0$
4. $5 < x \leqslant 16$
5. $5 < x \leqslant 7$
6. $x > 8$
7. $x \geqslant 6$
8. $7 \leqslant x < 12$
9. $-3 \leqslant x < -2$
10. $8 \leqslant x < 19$

::: corrige
1. $]0 \,;\, 1]$
2. $[-12 \,;\, -1[$
3. $]-11 \,;\, 0[$
4. $]5 \,;\, 16]$
5. $]5 \,;\, 7]$
6. $]8 \,;\, +\infty[$
7. $[6 \,;\, +\infty[$
8. $[7 \,;\, 12[$
9. $[-3 \,;\, -2[$
10. $[8 \,;\, 19[$
:::

#### Exercice Intersection et réunion 1
Déterminer $I \cap J$ et $I \cup J$.
1. $I = [-3 \,;\, 5[$ et $J = ]2 \,;\, 6[$
2. $I = ]2 \,;\, 7[$ et $J = ]1 \,;\, 8]$
3. $I = [2 \,;\, 5[$ et $J = ]-2 \,;\, 6[$
4. $I = ]-8 \,;\, 0]$ et $J = [-6 \,;\, 3]$
5. $I = [1 \,;\, 7]$ et $J = [4 \,;\, 8[$
6. $I = ]4 \,;\, 6]$ et $J = [-1 \,;\, 5[$

::: corrige
1. $I \cap J = ]2 \,;\, 5[$ et $I \cup J = [-3 \,;\, 6[$
2. $I \cap J = ]2 \,;\, 7[$ et $I \cup J = ]1 \,;\, 8]$
3. $I \cap J = [2 \,;\, 5[$ et $I \cup J = ]-2 \,;\, 6[$
4. $I \cap J = [-6 \,;\, 0]$ et $I \cup J = ]-8 \,;\, 3]$
5. $I \cap J = [4 \,;\, 7]$ et $I \cup J = [1 \,;\, 8[$
6. $I \cap J = ]4 \,;\, 5[$ et $I \cup J = [-1 \,;\, 6]$
:::

#### Exercice Intersection et réunion 2
Déterminer $I \cap J$ et $I \cup J$.
1. $I = ]-2 \,;\, 4[$ et $J = [-6 \,;\, 0[$
2. $I = [-2 \,;\, 3]$ et $J = ]-6 \,;\, 1]$
3. $I = [-9 \,;\, -1[$ et $J = ]-4 \,;\, 3[$
4. $I = [0 \,;\, 7]$ et $J = ]2 \,;\, 8]$
5. $I = [-6 \,;\, 0]$ et $J = ]-5 \,;\, -3[$
6. $I = ]1 \,;\, 10]$ et $J = [-1 \,;\, 3[$

::: corrige
1. $I \cap J = ]-2 \,;\, 0[$ et $I \cup J = [-6 \,;\, 4[$
2. $I \cap J = [-2 \,;\, 1]$ et $I \cup J = ]-6 \,;\, 3]$
3. $I \cap J = ]-4 \,;\, -1[$ et $I \cup J = [-9 \,;\, 3[$
4. $I \cap J = ]2 \,;\, 7]$ et $I \cup J = [0 \,;\, 8]$
5. $I \cap J = ]-5 \,;\, -3[$ et $I \cup J = [-6 \,;\, 0]$
6. $I \cap J = ]1 \,;\, 3[$ et $I \cup J = [-1 \,;\, 10]$
:::
