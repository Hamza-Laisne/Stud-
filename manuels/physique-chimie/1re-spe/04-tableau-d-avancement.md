---
titre: Évolution d’un système et avancement
niveau: 1re spé
matiere: physique-chimie
numero: 4
objectifs: Dresser un tableau d’avancement | Trouver l’avancement maximal | Décrire l’état final | Reconnaître une transformation non totale
---

## Le cours

### 1. L’avancement

::: rappel
Au cours d’une transformation chimique, les quantités de matière des **réactifs diminuent** et celles des **produits augmentent**. Le réactif limitant est celui qui est entièrement consommé en premier.
:::

::: def
L’**avancement** $x$, en **mol**, permet de suivre l’évolution du système. Il vaut $0$ à l’état initial et augmente au cours du temps.

Pour une espèce de nombre stœchiométrique $a$ :

- réactif : la quantité de matière **consommée** est $a \times x$ ;
- produit : la quantité de matière **formée** est $a \times x$.
:::

### 2. Le tableau d’avancement

::: methode
1. Écrire l’équation de réaction **ajustée**.
2. Calculer les quantités de matière **initiales** et les écrire sur la première ligne.
3. Écrire l’état intermédiaire : $n_{i} - a\,x$ pour un réactif, $n_{i} + a\,x$ pour un produit.
4. Écrire l’état final en remplaçant $x$ par $x_{f}$.
:::

::: exemple Combustion du méthane
On fait réagir $3{,}0$ mol de $\ce{CH4}$ et $4{,}0$ mol de $\ce{O2}$. Quantités de matière en mol :

| $\ce{CH4 + 2 O2 -> CO2 + 2 H2O}$ | $\ce{CH4}$ | $\ce{O2}$ | $\ce{CO2}$ | $\ce{H2O}$ |
|---|---|---|---|---|
| **État initial** ($x = 0$) | $3{,}0$ | $4{,}0$ | $0$ | $0$ |
| **En cours** ($x$) | $3{,}0 - x$ | $4{,}0 - 2x$ | $x$ | $2x$ |
| **État final** ($x_{f} = 2{,}0$) | $1{,}0$ | $0$ | $2{,}0$ | $4{,}0$ |
:::

### 3. L’avancement maximal

::: def
L’**avancement maximal** $x_{\text{max}}$ est la valeur de $x$ pour laquelle le **réactif limitant** serait entièrement consommé.
:::

::: methode Trouver $x_{\text{max}}$
1. Pour chaque réactif, supposer qu’il est limitant : $n_{i} - a\,x_{\text{max}} = 0$, donc $x_{\text{max}} = \dfrac{n_{i}}{a}$.
2. Garder la **plus petite** valeur : le réactif correspondant est limitant.

Dans l’exemple : $3{,}0 - x_{\text{max}} = 0$ donne $3{,}0$ ; $4{,}0 - 2x_{\text{max}} = 0$ donne $2{,}0$. Donc $x_{\text{max}} = 2{,}0$ mol et $\ce{O2}$ est limitant.
:::

<figure class="fig"><svg viewBox="0 0 420 214" width="420" height="214" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="94.0" y1="34.0" x2="94.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="94.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,5</text><line x1="154.0" y1="34.0" x2="154.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="154.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1</text><line x1="214.0" y1="34.0" x2="214.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1,5</text><line x1="274.0" y1="34.0" x2="274.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="274.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="334.0" y1="34.0" x2="334.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="334.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2,5</text><line x1="394.0" y1="34.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">3</text><line x1="34.0" y1="174.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="178.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="139.0" x2="394.0" y2="139.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="143.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="104.0" x2="394.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="69.0" x2="394.0" y2="69.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="73.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="174.0" x2="405.0" y2="174.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,174.0 401.6,171.1 401.6,176.9" fill="#0A0F1F"/><line x1="34.0" y1="174.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">n (mol)</text><text x="404.0" y="207.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">avancement x (mol)</text><path d="M34.0 69.0L274.0 139.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 34.0L274.0 174.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 174.0L274.0 104.0" fill="none" stroke="#0E8F70" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M274.0 174.0L274.0 34.0" fill="none" stroke="#8A93A8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="288.4" y="139.0" fill="#2F5BFF" font-size="12.5" text-anchor="start" font-weight="700">CH₄</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="108.4" y="62.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">O₂</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="288.4" y="104.0" fill="#0E8F70" font-size="12.5" text-anchor="start" font-weight="700">CO₂</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="283.6" y="55.0" fill="#5B6478" font-size="12.5" text-anchor="start" font-weight="700">x = 2,0 mol</text></svg><figcaption>Quand x augmente, les réactifs diminuent et les produits augmentent. La transformation s’arrête quand O₂ a disparu.</figcaption></figure>


::: def Mélange stœchiométrique
Les réactifs sont introduits dans les **proportions stœchiométriques** si tous les quotients $\dfrac{n_{i}}{a}$ sont égaux. Les réactifs sont alors tous entièrement consommés si la transformation est totale.
:::

### 4. Transformation totale ou non totale

::: def
On compare l’**avancement final** $x_{f}$, mesuré, à l’avancement maximal $x_{\text{max}}$, calculé.

- $x_{f} = x_{\text{max}}$ : la transformation est **totale**. Le réactif limitant a disparu.
- $x_{f} < x_{\text{max}}$ : la transformation est **non totale**. Tous les réactifs sont encore présents à l’état final.
:::

### 5. Avec Python

::: methode Composition de l’état final d’une transformation totale
```
# a A + b B -> c C + d D
a, b, c, d = 1, 2, 1, 2
nA, nB = 3.0, 4.0
xmax = min(nA / a, nB / b)
print("xmax =", xmax, "mol")
print("A :", nA - a * xmax)
print("B :", nB - b * xmax)
print("C :", c * xmax)
print("D :", d * xmax)
```
La fonction `min` choisit le plus petit des deux quotients.
:::

## Exercices

*Masses molaires (g·mol⁻¹) : <span style="white-space:nowrap">H 1,0</span> ; <span style="white-space:nowrap">C 12,0</span> ; <span style="white-space:nowrap">N 14,0</span> ; <span style="white-space:nowrap">O 16,0</span> ; <span style="white-space:nowrap">Mg 24,3</span> ; <span style="white-space:nowrap">Al 27,0</span> ; <span style="white-space:nowrap">Cl 35,5</span> ; <span style="white-space:nowrap">Ca 40,1</span> ; <span style="white-space:nowrap">Fe 55,8</span>. Volume molaire : 24,0 L·mol⁻¹.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. L’avancement s’exprime en …
2. À l’état initial, $x =$ …
3. Le réactif limitant est celui qui donne la plus … valeur de $x_{\text{max}}$.
4. Si $x_{f} = x_{\text{max}}$, la transformation est …

::: corrige
1. mol
2. $0$
3. petite
4. totale
:::

#### Exercice Écrire les lignes du tableau {Échauffement}
On étudie la réaction $\ce{N2 + 3 H2 -> 2 NH3}$. Initialement, il y a $2{,}0$ mol de $\ce{N2}$, $3{,}0$ mol de $\ce{H2}$ et pas d’ammoniac.
1. Exprimer la quantité de matière de chaque espèce en fonction de $x$.
2. Calculer ces quantités pour $x = 0{,}50$ mol.
3. L’avancement peut-il atteindre $1{,}5$ mol ? Justifier.

::: corrige
1. $n(\ce{N2}) = 2{,}0 - x$ ; $n(\ce{H2}) = 3{,}0 - 3x$ ; $n(\ce{NH3}) = 2x$ (en mol).
2. $1{,}5$ mol de $\ce{N2}$, $1{,}5$ mol de $\ce{H2}$ et $1{,}0$ mol de $\ce{NH3}$.
3. Non : $3{,}0 - 3 \times 1{,}5 = -1{,}5$, et une quantité de matière ne peut pas être négative.
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Le réactif limitant est toujours celui qui a la plus petite quantité de matière initiale.
2. L’avancement a la même valeur pour toutes les espèces d’une réaction.
3. Dans une transformation non totale, le réactif limitant a disparu à l’état final.
4. Si le mélange est stœchiométrique et la transformation totale, il ne reste aucun réactif.

::: corrige
1. **Faux.** Il faut diviser par les nombres **stœchiométriques** et comparer.
2. **Vrai.**
3. **Faux.** Il **reste** de tous les réactifs.
4. **Vrai.**
:::

#### Exercice Trouver $x_{\text{max}}$ {Échauffement}
Calculer l’avancement maximal et donner le réactif limitant.
1. $\ce{2 H2 + O2 -> 2 H2O}$, avec $5{,}0$ mol de $\ce{H2}$ et $3{,}0$ mol de $\ce{O2}$
2. $\ce{4 Al + 3 O2 -> 2 Al2O3}$, avec $0{,}60$ mol de $\ce{Al}$ et $0{,}30$ mol de $\ce{O2}$
3. $\ce{Fe + 2 H+ -> Fe^2+ + H2}$, avec $0{,}020$ mol de $\ce{Fe}$ et $0{,}040$ mol de $\ce{H+}$

::: corrige
1. $\dfrac{5{,}0}{2} = 2{,}5$ et $\dfrac{3{,}0}{1} = 3{,}0$ : $x_{\text{max}} = 2{,}5$ mol, $\ce{H2}$ est limitant.
2. $\dfrac{0{,}60}{4} = 0{,}15$ et $\dfrac{0{,}30}{3} = 0{,}10$ : $x_{\text{max}} = 0{,}10$ mol, $\ce{O2}$ est limitant.
3. $\dfrac{0{,}020}{1} = 0{,}020$ et $\dfrac{0{,}040}{2} = 0{,}020$ : $x_{\text{max}} = 0{,}020$ mol, le mélange est stœchiométrique.
:::

### Niveau 2 · Dresser un tableau

#### Exercice La combustion de l’éthanol {Échauffement}
On brûle $0{,}20$ mol d’éthanol dans $0{,}90$ mol de dioxygène : $\ce{C2H6O + 3 O2 -> 2 CO2 + 3 H2O}$. La transformation est totale.
1. Dresser le tableau d’avancement.
2. Calculer $x_{\text{max}}$.
3. Donner la composition de l’état final.

::: corrige
1. Quantités de matière en mol :

   | | $\ce{C2H6O}$ | $\ce{O2}$ | $\ce{CO2}$ | $\ce{H2O}$ |
   |---|---|---|---|---|
   | État initial | $0{,}20$ | $0{,}90$ | $0$ | $0$ |
   | En cours | $0{,}20 - x$ | $0{,}90 - 3x$ | $2x$ | $3x$ |
   | État final | $0{,}20 - x_{f}$ | $0{,}90 - 3x_{f}$ | $2x_{f}$ | $3x_{f}$ |

2. $\dfrac{0{,}20}{1} = 0{,}20$ et $\dfrac{0{,}90}{3} = 0{,}30$ : $x_{\text{max}} = 0{,}20$ mol, l’éthanol est limitant.
3. $0$ mol d’éthanol, $0{,}90 - 3 \times 0{,}20 = 0{,}30$ mol de $\ce{O2}$, $0{,}40$ mol de $\ce{CO2}$ et $0{,}60$ mol de $\ce{H2O}$.
:::

#### Exercice Lire un graphique
Le graphique donne les quantités de matière de trois espèces en fonction de l’avancement, pour une transformation totale.

<figure class="fig"><svg viewBox="0 0 420 224" width="420" height="224" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="106.0" y1="34.0" x2="106.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,1</text><line x1="178.0" y1="34.0" x2="178.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,2</text><line x1="250.0" y1="34.0" x2="250.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,3</text><line x1="322.0" y1="34.0" x2="322.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,4</text><line x1="394.0" y1="34.0" x2="394.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="200.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,5</text><line x1="34.0" y1="184.0" x2="394.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="188.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="146.5" x2="394.0" y2="146.5" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="150.5" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,2</text><line x1="34.0" y1="109.0" x2="394.0" y2="109.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="113.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,4</text><line x1="34.0" y1="71.5" x2="394.0" y2="71.5" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="75.5" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,6</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,8</text><line x1="34.0" y1="184.0" x2="405.0" y2="184.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,184.0 401.6,181.1 401.6,186.9" fill="#0A0F1F"/><line x1="34.0" y1="184.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">n (mol)</text><text x="404.0" y="217.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">x (mol)</text><path d="M34.0 34.0L322.0 184.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 71.5L322.0 146.5" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 184.0L322.0 34.0" fill="none" stroke="#0E8F70" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="106.0" y="56.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="329.2" y="142.8" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="329.2" y="41.5" fill="#0E8F70" font-size="12.5" text-anchor="start" font-weight="700">C</text></svg></figure>


1. Quelles espèces sont des réactifs ? Un produit ?
2. Lire l’avancement final et le réactif limitant.
3. Quelle quantité de matière du réactif en excès reste-t-il ?
4. Déterminer les nombres stœchiométriques de A, B et C.

::: corrige
1. A et B sont des réactifs : leurs quantités diminuent. C est un produit.
2. $x_{f} = 0{,}4$ mol ; A est limitant, car il a disparu.
3. $0{,}2$ mol de B.
4. A : $\dfrac{0{,}8}{0{,}4} = 2$. B : $\dfrac{0{,}6 - 0{,}2}{0{,}4} = 1$. C : $\dfrac{0{,}8}{0{,}4} = 2$. L’équation est $\ce{2 A + B -> 2 C}$.
:::

#### Exercice Proportions stœchiométriques
On veut brûler $4{,}4$ g de propane selon $\ce{C3H8 + 5 O2 -> 3 CO2 + 4 H2O}$.
1. Calculer la quantité de matière de propane.
2. Quelle quantité de matière de dioxygène faut-il pour que le mélange soit stœchiométrique ?
3. Quel volume de dioxygène cela représente-t-il ?
4. L’air contient environ $20$ % de dioxygène en volume. Quel volume d’air faut-il ?

::: corrige
1. $M = 3 \times 12{,}0 + 8 \times 1{,}0 = 44{,}0$ g·mol⁻¹. $n = \dfrac{4{,}4}{44{,}0} = 0{,}10$ mol.
2. $5 \times 0{,}10 = 0{,}50$ : $0{,}50$ mol.
3. $0{,}50 \times 24{,}0 = 12$ : $12$ L.
4. $\dfrac{12}{0{,}20} = 60$ : $60$ L.
:::

### Niveau 3 · Des masses, des volumes, des concentrations

#### Exercice Du magnésium dans l’acide {Échauffement}
On introduit $0{,}243$ g de magnésium dans $50$ mL d’acide chlorhydrique où $[\ce{H+}] = 1{,}0$ mol·L⁻¹. La réaction $\ce{Mg + 2 H+ -> Mg^2+ + H2}$ est totale.
1. Calculer les quantités de matière initiales.
2. Déterminer $x_{\text{max}}$ et le réactif limitant.
3. Calculer le volume de dihydrogène formé.
4. Calculer la concentration finale en ions $\ce{H+}$ et en ions $\ce{Mg^2+}$. Le volume de la solution reste égal à $50$ mL.

::: corrige
1. $n(\ce{Mg}) = \dfrac{0{,}243}{24{,}3} = 0{,}0100$ mol. $n(\ce{H+}) = 1{,}0 \times 0{,}050 = 0{,}050$ mol.
2. $\dfrac{0{,}0100}{1} = 0{,}0100$ et $\dfrac{0{,}050}{2} = 0{,}025$ : $x_{\text{max}} = 0{,}0100$ mol, le magnésium est limitant.
3. $0{,}0100 \times 24{,}0 = 0{,}240$ : $0{,}240$ L, soit $240$ mL.
4. $n(\ce{H+}) = 0{,}050 - 2 \times 0{,}0100 = 0{,}030$ mol, donc $[\ce{H+}] = \dfrac{0{,}030}{0{,}050} = 0{,}60$ mol·L⁻¹. 

   $[\ce{Mg^2+}] = \dfrac{0{,}0100}{0{,}050} = 0{,}20$ mol·L⁻¹.
:::

#### Exercice Un précipité bleu
On mélange $20$ mL d’une solution contenant des ions $\ce{Cu^2+}$ à $0{,}10$ mol·L⁻¹ et $30$ mL d’une solution contenant des ions $\ce{HO-}$ à $0{,}10$ mol·L⁻¹. Il se forme un solide bleu : $\ce{Cu^2+ + 2 HO- -> Cu(OH)2}$. La transformation est totale.
1. Calculer les quantités de matière initiales.
2. Déterminer le réactif limitant.
3. La solution finale est-elle encore bleue ? Justifier.
4. Calculer la masse de solide formé. ($M = 97{,}5$ g·mol⁻¹)

::: corrige
1. $n(\ce{Cu^2+}) = 0{,}10 \times 0{,}020 = 2{,}0 \times 10^{-3}$ mol. $n(\ce{HO-}) = 0{,}10 \times 0{,}030 = 3{,}0 \times 10^{-3}$ mol.
2. $\dfrac{2{,}0 \times 10^{-3}}{1} = 2{,}0 \times 10^{-3}$ et $\dfrac{3{,}0 \times 10^{-3}}{2} = 1{,}5 \times 10^{-3}$ : $\ce{HO-}$ est limitant.
3. Oui : il reste $2{,}0 \times 10^{-3} - 1{,}5 \times 10^{-3} = 5{,}0 \times 10^{-4}$ mol d’ions $\ce{Cu^2+}$, qui colorent la solution en bleu.
4. $1{,}5 \times 10^{-3} \times 97{,}5 \approx 0{,}15$ : environ $0{,}15$ g.
:::

#### Exercice Totale ou non totale ?
On mélange $0{,}10$ mol d’acide éthanoïque et $0{,}10$ mol d’éthanol. Il se forme un ester et de l’eau : $\ce{C2H4O2 + C2H6O -> C4H8O2 + H2O}$. À l’état final, on mesure $0{,}067$ mol d’ester.
1. Calculer $x_{\text{max}}$.
2. Donner la valeur de $x_{f}$.
3. La transformation est-elle totale ? Justifier.
4. Donner la composition de l’état final.

::: corrige
1. Les deux quotients valent $0{,}10$ : $x_{\text{max}} = 0{,}10$ mol.
2. $n(\text{ester}) = x_{f}$, donc $x_{f} = 0{,}067$ mol.
3. Non : $x_{f} < x_{\text{max}}$.
4. $0{,}10 - 0{,}067 = 0{,}033$ mol de chaque réactif et $0{,}067$ mol de chaque produit.
:::

#### Exercice Programmer {Algorithmique}
Voici un programme en Python.
```
a, b, c = 2, 1, 2
nA, nB = 0.50, 0.40
xmax = min(nA / a, nB / b)
print(xmax)
print(nA - a * xmax, nB - b * xmax, c * xmax)
```
1. Écrire l’équation de la réaction étudiée, avec les lettres A, B et C.
2. Quelle valeur la première instruction `print` affiche-t-elle ?
3. Quel est le réactif limitant ?
4. Que représentent les trois nombres affichés ensuite ? Donner leurs valeurs.

::: corrige
1. $\ce{2 A + B -> 2 C}$
2. $\dfrac{0{,}50}{2} = 0{,}25$ et $\dfrac{0{,}40}{1} = 0{,}40$ : le programme affiche `0.25`.
3. A
4. Les quantités de matière finales de A, B et C, en mol : $0$, environ $0{,}15$ et $0{,}5$.
:::

### Niveau 4 · Problèmes

#### Exercice Détartrer un robinet
Un dépôt de calcaire contient $1{,}00$ g de carbonate de calcium. On verse un acide où $[\ce{H+}] = 0{,}50$ mol·L⁻¹. La réaction totale est $\ce{CaCO3 + 2 H+ -> Ca^2+ + CO2 + H2O}$.
1. Calculer la quantité de matière de $\ce{CaCO3}$. ($M = 100{,}1$ g·mol⁻¹)
2. Quel volume minimal de solution acide faut-il pour faire disparaître tout le calcaire ?
3. Quel volume de dioxyde de carbone se dégage alors ?
4. On ne verse que $25$ mL. Quelle masse de calcaire reste-t-il ?

::: corrige
1. $\dfrac{1{,}00}{100{,}1} \approx 9{,}99 \times 10^{-3}$ mol.
2. Il faut $2 \times 9{,}99 \times 10^{-3} \approx 0{,}0200$ mol d’ions $\ce{H+}$, donc $V = \dfrac{0{,}0200}{0{,}50} = 0{,}040$ L : $40$ mL.
3. $9{,}99 \times 10^{-3} \times 24{,}0 \approx 0{,}24$ : environ $0{,}24$ L.
4. $n(\ce{H+}) = 0{,}50 \times 0{,}025 = 0{,}0125$ mol, donc $x_{\text{max}} = \dfrac{0{,}0125}{2} = 6{,}25 \times 10^{-3}$ mol. Il reste $9{,}99 \times 10^{-3} - 6{,}25 \times 10^{-3} = 3{,}74 \times 10^{-3}$ mol, soit $3{,}74 \times 10^{-3} \times 100{,}1 \approx 0{,}37$ g.
:::

#### Exercice L’aluminothermie
Pour souder des rails, on fait réagir de l’oxyde de fer et de l’aluminium : $\ce{Fe2O3 + 2 Al -> 2 Fe + Al2O3}$. On utilise $1{,}00$ kg d’oxyde de fer et $300$ g d’aluminium. La transformation est totale.
1. Calculer les quantités de matière initiales.
2. Quel est le réactif limitant ?
3. Calculer la masse de fer obtenue. Arrondir à la dizaine de grammes.
4. Quelle masse d’aluminium faudrait-il pour consommer tout l’oxyde de fer ? Arrondir à la dizaine de grammes.

::: corrige
1. $M(\ce{Fe2O3}) = 2 \times 55{,}8 + 3 \times 16{,}0 = 159{,}6$ g·mol⁻¹. $n(\ce{Fe2O3}) = \dfrac{1\,000}{159{,}6} \approx 6{,}27$ mol.

   $n(\ce{Al}) = \dfrac{300}{27{,}0} \approx 11{,}1$ mol.
2. $\dfrac{6{,}27}{1} = 6{,}27$ et $\dfrac{11{,}1}{2} = 5{,}55$ : l’aluminium est limitant et $x_{\text{max}} = 5{,}55$ mol.
3. $n(\ce{Fe}) = 2 \times 5{,}55 = 11{,}1$ mol, puis $11{,}1 \times 55{,}8 \approx 619$ g : environ $620$ g.
4. Il en faut $2 \times 6{,}27 = 12{,}54$ mol, soit $12{,}54 \times 27{,}0 \approx 339$ g : environ $340$ g.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
On brûle du fer dans un flacon contenant $1{,}2$ L de dioxygène. On introduit $2{,}23$ g de fer. La réaction, totale, est $\ce{3 Fe + 2 O2 -> Fe3O4}$.
1. Calculer les quantités de matière initiales.
2. Dresser le tableau d’avancement.
3. Calculer $x_{\text{max}}$ et donner le réactif limitant.
4. Donner la composition de l’état final, en mol.
5. Calculer la masse d’oxyde $\ce{Fe3O4}$ formé.

::: corrige
1. $n(\ce{Fe}) = \dfrac{2{,}23}{55{,}8} \approx 0{,}0400$ mol. $n(\ce{O2}) = \dfrac{1{,}2}{24{,}0} = 0{,}050$ mol.
2. Quantités de matière en mol :

   | | $\ce{Fe}$ | $\ce{O2}$ | $\ce{Fe3O4}$ |
   |---|---|---|---|
   | État initial | $0{,}0400$ | $0{,}050$ | $0$ |
   | En cours | $0{,}0400 - 3x$ | $0{,}050 - 2x$ | $x$ |
   | État final | $0{,}0400 - 3x_{f}$ | $0{,}050 - 2x_{f}$ | $x_{f}$ |

3. $\dfrac{0{,}0400}{3} \approx 0{,}0133$ et $\dfrac{0{,}050}{2} = 0{,}025$ : $x_{\text{max}} \approx 0{,}0133$ mol, le fer est limitant.
4. $0$ mol de fer, $0{,}050 - 2 \times 0{,}0133 \approx 0{,}023$ mol de $\ce{O2}$ et $0{,}0133$ mol de $\ce{Fe3O4}$.
5. $M = 3 \times 55{,}8 + 4 \times 16{,}0 = 231{,}4$ g·mol⁻¹. $0{,}0133 \times 231{,}4 \approx 3{,}1$ : environ $3{,}1$ g.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Du bicarbonate de sodium réagit avec l’acide éthanoïque du vinaigre : $\ce{NaHCO3 + C2H4O2 -> C2H3O2Na + CO2 + H2O}$. On mélange $2{,}1$ g de bicarbonate ($M = 84{,}0$ g·mol⁻¹) et $50$ mL de vinaigre à $1{,}3$ mol·L⁻¹.
1. Calculer les quantités de matière initiales.
2. Déterminer l’avancement maximal.
3. On recueille $0{,}60$ L de dioxyde de carbone. Calculer l’avancement final.
4. La transformation est-elle totale ?
5. Quel volume de gaz obtient-on si on double le volume de vinaigre, sans rien changer d’autre ?

::: corrige
1. $n(\ce{NaHCO3}) = \dfrac{2{,}1}{84{,}0} = 0{,}025$ mol. $n(\ce{C2H4O2}) = 1{,}3 \times 0{,}050 = 0{,}065$ mol.
2. Le bicarbonate est limitant : $x_{\text{max}} = 0{,}025$ mol.
3. $x_{f} = n(\ce{CO2}) = \dfrac{0{,}60}{24{,}0} = 0{,}025$ mol.
4. Oui : $x_{f} = x_{\text{max}}$.
5. Toujours $0{,}60$ L : le bicarbonate reste le réactif limitant.
:::

#### Exercice Défi : le mélange inconnu {Approfondissement}
Un mélange gazeux contient du méthane $\ce{CH4}$ et de l’éthane $\ce{C2H6}$ : $0{,}50$ mol de gaz au total. On le brûle complètement et on recueille $0{,}80$ mol de dioxyde de carbone. On note $y$ la quantité de matière de méthane dans le mélange.
1. Écrire les équations de combustion du méthane et de l’éthane.
2. Exprimer la quantité de matière de $\ce{CO2}$ formée en fonction de $y$.
3. En déduire la composition du mélange.
4. Quelle quantité de matière de dioxygène a été consommée ?

::: corrige
1. $\ce{CH4 + 2 O2 -> CO2 + 2 H2O}$ et $\ce{2 C2H6 + 7 O2 -> 4 CO2 + 6 H2O}$
2. Une mole de méthane donne $1$ mol de $\ce{CO2}$ ; une mole d’éthane en donne $2$. $n(\ce{CO2}) = y + 2(0{,}50 - y) = 1{,}0 - y$.
3. $1{,}0 - y = 0{,}80$, donc $y = 0{,}20$ : $0{,}20$ mol de méthane et $0{,}30$ mol d’éthane.
4. $2 \times 0{,}20 + \dfrac{7}{2} \times 0{,}30 = 0{,}40 + 1{,}05 = 1{,}45$ : $1{,}45$ mol.
:::
