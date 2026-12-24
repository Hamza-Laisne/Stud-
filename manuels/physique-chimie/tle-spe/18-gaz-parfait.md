---
titre: Le modèle du gaz parfait
niveau: Terminale spécialité
matiere: physique-chimie
numero: 18
objectifs: Relier grandeurs macroscopiques et échelle microscopique | Utiliser l’équation d’état du gaz parfait | Calculer une masse volumique de gaz | Connaître les limites du modèle
---

## Le cours

### 1. Des grandeurs macroscopiques, une explication microscopique

::: def
Un **système thermodynamique** contient un très grand nombre d’entités. On le décrit par des grandeurs **macroscopiques** : pression, température, volume, masse volumique, quantité de matière.
:::

| Grandeur macroscopique | À l’échelle microscopique |
|---|---|
| **Température** | elle augmente avec l’**agitation** des entités |
| **Pression** | elle est due aux **chocs** des entités sur les parois : plus ils sont fréquents et violents, plus elle est grande |
| **Masse volumique** | elle augmente avec le **nombre d’entités** par unité de volume (et avec leur masse) |

::: def Température thermodynamique
Elle s’exprime en **kelvins** (K) : $T(\text{K}) = \theta(^\circ\text{C}) + 273$. À $0$ K, le zéro absolu, l’agitation est minimale.
:::

### 2. Le modèle du gaz parfait

::: def
Un gaz est **parfait** si :
- la **taille** des entités est négligeable devant la distance qui les sépare ;
- les **interactions** entre les entités sont négligeables, sauf pendant les chocs.
:::

::: formule Équation d’état du gaz parfait
$$P \times V = n \times R \times T$$

$P$ en pascals (Pa), $V$ en **m³**, $n$ en mol, $T$ en **kelvins** (K).

$R = 8{,}314$ Pa·m³·mol⁻¹·K⁻¹ (ou J·mol⁻¹·K⁻¹) est la **constante des gaz parfaits**.
:::

::: attention
Les erreurs classiques : oublier de convertir les °C en K, les L en m³ ($1$ L $= 10^{-3}$ m³), les bars ou les hPa en Pa ($1$ bar $= 10^5$ Pa ; $1$ hPa $= 100$ Pa).
:::

::: methode Comparer deux états
Pour une quantité de gaz constante, $\dfrac{P V}{T}$ ne change pas :

$$\dfrac{P_1 V_1}{T_1} = \dfrac{P_2 V_2}{T_2}$$

Si la **température** est constante, on retrouve la loi de Mariotte : $P_1 V_1 = P_2 V_2$.
:::

### 3. Masse volumique d’un gaz parfait

::: formule
Avec $n = \dfrac{m}{M}$ et $\rho = \dfrac{m}{V}$, l’équation d’état donne :

$$\rho = \dfrac{P \times M}{R \times T} \qquad (M \text{ en kg/mol, } \rho \text{ en kg/m}^3)$$
:::

::: exemple
Air à $20$ °C sous $1{,}013 \times 10^5$ Pa ($M = 29{,}0 \times 10^{-3}$ kg·mol⁻¹) :

$\rho = \dfrac{1{,}013 \times 10^5 \times 29{,}0 \times 10^{-3}}{8{,}314 \times 293} \approx 1{,}21$ kg·m⁻³.

L’air chaud est moins dense que l’air froid : il monte.
:::

### 4. Les limites du modèle

::: prop
Le modèle convient bien aux gaz à **faible pression** (quelques bars au plus). Il n’est plus valable :
- à **haute pression** : les entités sont proches, leur taille et leurs interactions ne sont plus négligeables ;
- à **basse température**, près de la **liquéfaction** : les interactions deviennent importantes.
:::

## Exercices

*$R = 8{,}314$ Pa·m³·mol⁻¹·K⁻¹. $T(\text{K}) = \theta(^\circ\text{C}) + 273$. Masses molaires (g·mol⁻¹) : <span style="white-space:nowrap">He : 4,0</span> ; <span style="white-space:nowrap">$\ce{N2}$ : 28,0</span> ; <span style="white-space:nowrap">$\ce{O2}$ : 32,0</span> ; <span style="white-space:nowrap">$\ce{CO2}$ : 44,0</span> ; <span style="white-space:nowrap">air : 29,0</span>. Les gaz sont supposés parfaits.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. L’équation d’état du gaz parfait est $P V = $ …
2. Dans cette équation, la température est en … et le volume en …
3. La pression est due aux … des entités sur les parois.
4. Quand la température augmente, l’… des entités augmente.

::: corrige
1. $n R T$
2. kelvins ; mètres cubes
3. chocs
4. agitation
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Dans un gaz parfait, les entités n’ont pas d’interactions, sauf lors des chocs.
2. Si la température passe de $20$ °C à $40$ °C, la température en kelvins double.
3. À volume et quantité constants, la pression d’un gaz augmente avec la température.
4. Le modèle du gaz parfait est très bon à haute pression.

::: corrige
1. **Vrai.**
2. **Faux.** Elle passe de $293$ K à $313$ K.
3. **Vrai.**
4. **Faux.** Il est bon à **basse** pression.
:::

#### Exercice Convertir {Échauffement}
Convertir dans l’unité demandée.
1. $25$ °C en K
2. $350$ K en °C
3. $5{,}0$ L en m³
4. $1\,013$ hPa en Pa
5. $2{,}5$ bar en Pa

::: corrige
1. $298$ K
2. $77$ °C
3. $5{,}0 \times 10^{-3}$ m³
4. $1{,}013 \times 10^5$ Pa
5. $2{,}5 \times 10^5$ Pa
:::

#### Exercice Expliquer à l’échelle microscopique
Expliquer chaque observation avec le comportement des molécules.
1. On pousse le piston d’une seringue bouchée remplie d’air : la pression augmente (la température est constante).
2. Un ballon fermé laissé au soleil devient plus dur.
3. On ajoute de l’air dans un pneu : la pression augmente.

::: corrige
1. Le volume diminue : les molécules frappent les parois plus souvent.
2. La température augmente : les molécules sont plus agitées, les chocs sont plus fréquents et plus violents.
3. Il y a plus de molécules dans le même volume : les chocs sur les parois sont plus fréquents.
:::

### Niveau 2 · Appliquer

#### Exercice Calculer une quantité de matière
Une bouteille de plongée de $12$ L contient de l’air sous $2{,}00 \times 10^7$ Pa à $20$ °C.
1. Convertir le volume et la température.
2. Calculer la quantité de matière d’air.
3. En déduire la masse d’air.
4. Pourquoi ce résultat n’est-il qu’une approximation ?

::: corrige
1. $1{,}2 \times 10^{-2}$ m³ et $293$ K.
2. $n = \dfrac{P V}{R T} = \dfrac{2{,}00 \times 10^7 \times 1{,}2 \times 10^{-2}}{8{,}314 \times 293} \approx 99$ mol.
3. $m = 98{,}5 \times 29{,}0 \approx 2{,}9 \times 10^3$ g, soit $2{,}9$ kg.
4. La pression est très élevée ($200$ bar) : le modèle du gaz parfait n’est plus très bon.
:::

#### Exercice Retrouver le volume molaire
1. Calculer le volume occupé par $1{,}00$ mol de gaz parfait à $20$ °C sous $1{,}013 \times 10^5$ Pa. Donner le résultat en litres.
2. Même question à $0$ °C.
3. Ce volume dépend-il de la nature du gaz ?

::: corrige
1. $V = \dfrac{n R T}{P} = \dfrac{1{,}00 \times 8{,}314 \times 293}{1{,}013 \times 10^5} \approx 2{,}40 \times 10^{-2}$ m³, soit $24{,}0$ L.
2. $\dfrac{8{,}314 \times 273}{1{,}013 \times 10^5} \approx 2{,}24 \times 10^{-2}$ m³, soit $22{,}4$ L.
3. Non : l’équation d’état ne fait intervenir que $n$.
:::

#### Exercice La pression d’un pneu
Un pneu est gonflé à $2{,}50 \times 10^5$ Pa (pression totale) à $20$ °C. Après un long trajet, l’air du pneu est à $50$ °C. Le volume ne change pas.
1. Montrer que $\dfrac{P}{T}$ est constant.
2. Calculer la nouvelle pression.
3. Pourquoi faut-il vérifier la pression des pneus à froid ?

::: corrige
1. $\dfrac{P}{T} = \dfrac{n R}{V}$ : $n$ et $V$ sont constants.
2. $P_2 = 2{,}50 \times 10^5 \times \dfrac{323}{293} \approx 2{,}76 \times 10^5$ Pa.
3. À chaud, la pression est plus élevée : on croirait à tort le pneu assez gonflé.
:::

#### Exercice Masse volumique de deux gaz
On étudie des gaz à $20$ °C, sous $1{,}013 \times 10^5$ Pa.
1. Calculer la masse volumique de l’hélium.
2. Calculer celle du dioxyde de carbone.
3. Celle de l’air est $1{,}21$ kg·m⁻³. Pourquoi un ballon d’hélium s’élève-t-il ? Pourquoi le dioxyde de carbone s’accumule-t-il au fond d’une cave ?

::: corrige
1. $\rho = \dfrac{1{,}013 \times 10^5 \times 4{,}0 \times 10^{-3}}{8{,}314 \times 293} \approx 0{,}17$ kg·m⁻³.
2. $\rho = \dfrac{1{,}013 \times 10^5 \times 44{,}0 \times 10^{-3}}{8{,}314 \times 293} \approx 1{,}83$ kg·m⁻³.
3. L’hélium est moins dense que l’air ; le dioxyde de carbone est plus dense que l’air.
:::

### Niveau 3 · Approfondir

#### Exercice Un ballon-sonde
Au sol, un ballon-sonde contient $5{,}0$ m³ d’hélium à $15$ °C, sous $1{,}01 \times 10^5$ Pa. À $20$ km d’altitude, la température est $-55$ °C et la pression $5{,}5 \times 10^3$ Pa. L’enveloppe se dilate librement et la pression intérieure est toujours égale à la pression extérieure.
1. Calculer la quantité de matière d’hélium.
2. Calculer le volume du ballon à $20$ km d’altitude.
3. Le ballon éclate quand son volume atteint $80$ m³. Atteint-il $20$ km ?
4. Pourquoi ne gonfle-t-on pas complètement le ballon au départ ?

::: corrige
1. $n = \dfrac{1{,}01 \times 10^5 \times 5{,}0}{8{,}314 \times 288} \approx 2{,}1 \times 10^2$ mol.
2. $V_2 = V_1 \times \dfrac{P_1}{P_2} \times \dfrac{T_2}{T_1} = 5{,}0 \times \dfrac{1{,}01 \times 10^5}{5{,}5 \times 10^3} \times \dfrac{218}{288} \approx 70$ m³.
3. Oui : $70$ m³ est inférieur à $80$ m³.
4. Son volume augmente beaucoup pendant la montée : il éclaterait à basse altitude.
:::

#### Exercice Tester le modèle
On mesure la pression de $1{,}00$ mol de dioxyde de carbone à $300$ K pour différents volumes.

| $V$ (L) | 25,0 | 5,00 | 1,00 | 0,20 |
|---|---|---|---|---|
| $P$ mesurée ($10^5$ Pa) | 0,993 | 4,86 | 21,8 | 74 |

1. Calculer la pression prévue par le modèle du gaz parfait pour chaque volume.
2. Calculer l’écart relatif entre le modèle et la mesure pour $V = 25{,}0$ L et pour $V = 0{,}20$ L.
3. Conclure sur les limites du modèle. Donner une explication microscopique.

::: corrige
1. $P = \dfrac{8{,}314 \times 300}{V}$ : $0{,}998 \times 10^5$ ; $4{,}99 \times 10^5$ ; $24{,}9 \times 10^5$ ; $125 \times 10^5$ Pa.
2. $\dfrac{0{,}998 - 0{,}993}{0{,}993} \approx 0{,}005$, soit $0{,}5$ % ; $\dfrac{125 - 74}{74} \approx 0{,}69$, soit $69$ %.
3. Le modèle est bon à basse pression et mauvais à haute pression. Quand le volume est petit, les molécules sont proches : elles s’attirent et leur taille n’est plus négligeable.
:::

#### Exercice Une fuite
Une bouteille de $50$ L contient du diazote sous $1{,}50 \times 10^6$ Pa à $20$ °C. Quelques jours plus tard, la pression est $1{,}20 \times 10^6$ Pa, à $10$ °C.
1. Montrer que la baisse de température ne suffit pas à expliquer la baisse de pression.
2. Calculer les quantités de matière avant et après.
3. En déduire la masse de diazote perdue.

::: corrige
1. À quantité constante, la pression serait $1{,}50 \times 10^6 \times \dfrac{283}{293} \approx 1{,}45 \times 10^6$ Pa. Elle est plus basse : du gaz s’est échappé.
2. Avant : $\dfrac{1{,}50 \times 10^6 \times 0{,}050}{8{,}314 \times 293} \approx 30{,}8$ mol. Après : $\dfrac{1{,}20 \times 10^6 \times 0{,}050}{8{,}314 \times 283} \approx 25{,}5$ mol.
3. $(30{,}8 - 25{,}5) \times 28{,}0 \approx 1{,}5 \times 10^2$ g.
:::

### Niveau 4 · Problèmes

#### Exercice L’airbag
Un airbag conducteur se gonfle grâce à la réaction $\ce{2 NaN3(s) -> 2 Na(s) + 3 N2(g)}$. Son volume est $60$ L. On veut une pression de $1{,}30 \times 10^5$ Pa à $25$ °C. Masse molaire de $\ce{NaN3}$ : $65{,}0$ g·mol⁻¹.
1. Calculer la quantité de matière de diazote nécessaire.
2. En déduire la quantité, puis la masse d’azoture de sodium $\ce{NaN3}$.
3. En réalité, le gaz formé est chaud. Pour la même quantité de gaz, la pression est-elle plus grande ou plus petite ?
4. Le gonflage dure $40$ ms. Calculer le débit volumique moyen de gaz en m³·s⁻¹.

::: corrige
1. $n = \dfrac{1{,}30 \times 10^5 \times 60 \times 10^{-3}}{8{,}314 \times 298} \approx 3{,}15$ mol.
2. $n(\ce{NaN3}) = \dfrac{2}{3} \times 3{,}15 \approx 2{,}10$ mol ; $m = 2{,}10 \times 65{,}0 \approx 1{,}4 \times 10^2$ g.
3. Plus grande : $P = \dfrac{n R T}{V}$ augmente avec $T$.
4. $\dfrac{0{,}060}{0{,}040} = 1{,}5$ m³·s⁻¹.
:::

#### Exercice L’air chaud d’une montgolfière
Une montgolfière contient $2{,}0 \times 10^3$ m³ d’air chaud à $90$ °C. L’air extérieur est à $15$ °C. La pression est $1{,}013 \times 10^5$ Pa dedans comme dehors.
1. Calculer la masse volumique de l’air extérieur.
2. Calculer la masse volumique de l’air chaud.
3. L’enveloppe est ouverte en bas. Que se passe-t-il quand on chauffe l’air ?
4. Calculer la masse que la montgolfière peut soulever (enveloppe et nacelle comprises), c’est-à-dire la différence entre la masse d’air extérieur déplacé et la masse d’air chaud.
5. Vole-t-on mieux un matin d’hiver ou un après-midi d’été ? Justifier.

::: corrige
1. $\rho = \dfrac{P M}{R T} = \dfrac{1{,}013 \times 10^5 \times 29{,}0 \times 10^{-3}}{8{,}314 \times 288} \approx 1{,}23$ kg·m⁻³.
2. $\dfrac{1{,}013 \times 10^5 \times 29{,}0 \times 10^{-3}}{8{,}314 \times 363} \approx 0{,}973$ kg·m⁻³.
3. À pression et volume constants, $n T$ est constant : quand $T$ augmente, de l’air sort par le bas.
4. $(1{,}227 - 0{,}973) \times 2{,}0 \times 10^3 \approx 5{,}1 \times 10^2$ kg.
5. Un matin d’hiver : l’air extérieur est froid, donc plus dense ; la poussée d’Archimède est plus grande.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Un flacon rigide de $1{,}50$ L est fermé à $20$ °C sous $1{,}013 \times 10^5$ Pa. Il contient de l’air.
1. Quelles sont les deux hypothèses du modèle du gaz parfait ?
2. Écrire l’équation d’état, avec les unités.
3. Calculer la quantité de matière d’air dans le flacon.
4. On chauffe le flacon à $80$ °C. Calculer la nouvelle pression.
5. Expliquer cette variation à l’échelle microscopique.
6. Le bouchon a une surface de $4{,}0$ cm². Calculer la force pressante résultante exercée sur le bouchon à $80$ °C, la pression extérieure étant restée la même.

::: corrige
1. La taille des entités est négligeable devant la distance qui les sépare ; leurs interactions sont négligeables, sauf pendant les chocs.
2. $P V = n R T$ : $P$ en Pa, $V$ en m³, $n$ en mol, $T$ en K.
3. $n = \dfrac{1{,}013 \times 10^5 \times 1{,}50 \times 10^{-3}}{8{,}314 \times 293} \approx 6{,}24 \times 10^{-2}$ mol.
4. $P_2 = 1{,}013 \times 10^5 \times \dfrac{353}{293} \approx 1{,}22 \times 10^5$ Pa.
5. Les molécules sont plus agitées : leurs chocs sur les parois sont plus fréquents et plus violents.
6. $F = (P_2 - P_{\text{ext}}) \times S = (1{,}220 \times 10^5 - 1{,}013 \times 10^5) \times 4{,}0 \times 10^{-4} \approx 8{,}3$ N, vers l’extérieur.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Un plongeur respire de l’air. À $30$ m de profondeur, la pression est $4{,}0 \times 10^5$ Pa ; à la surface, elle vaut $1{,}0 \times 10^5$ Pa. On suppose la température constante, égale à $15$ °C.
1. Le plongeur libère une bulle de $2{,}0$ cm³ au fond. Calculer son volume quand elle arrive à la surface.
2. Calculer la quantité de matière de gaz dans la bulle.
3. Pourquoi le plongeur ne doit-il pas bloquer sa respiration en remontant ?
4. Au fond, l’eau est en réalité plus froide ($8$ °C) qu’à la surface ($18$ °C). Calculer le volume de la bulle à la surface dans ce cas.
5. La loi de Mariotte s’applique-t-elle dans la question 4 ? Justifier.

::: corrige
1. $P_1 V_1 = P_2 V_2$ : $V_2 = 2{,}0 \times \dfrac{4{,}0 \times 10^5}{1{,}0 \times 10^5} = 8{,}0$ cm³.
2. $n = \dfrac{4{,}0 \times 10^5 \times 2{,}0 \times 10^{-6}}{8{,}314 \times 288} \approx 3{,}3 \times 10^{-4}$ mol.
3. L’air de ses poumons se dilaterait et pourrait les blesser gravement.
4. $V_2 = 2{,}0 \times \dfrac{4{,}0 \times 10^5}{1{,}0 \times 10^5} \times \dfrac{291}{281} \approx 8{,}3$ cm³.
5. Non : elle suppose une température constante.
:::

#### Exercice Défi : un mélange de deux gaz {Approfondissement}
Deux ballons rigides sont reliés par un robinet fermé. Le ballon A ($2{,}0$ L) contient du diazote sous $3{,}0 \times 10^5$ Pa. Le ballon B ($4{,}0$ L) contient du dioxygène sous $1{,}5 \times 10^5$ Pa. La température est la même partout et reste constante.
1. Montrer que les deux ballons contiennent la même quantité de gaz.
2. On ouvre le robinet. Exprimer la pression finale en fonction de $P_A$, $V_A$, $P_B$ et $V_B$.
3. Calculer cette pression.
4. Calculer la masse molaire moyenne du mélange.

::: corrige
1. $n_A = \dfrac{P_A V_A}{R T}$ et $n_B = \dfrac{P_B V_B}{R T}$, avec $P_A V_A = 3{,}0 \times 10^5 \times 2{,}0 \times 10^{-3} = 6{,}0 \times 10^2$ et $P_B V_B = 1{,}5 \times 10^5 \times 4{,}0 \times 10^{-3} = 6{,}0 \times 10^2$ : ils sont égaux.
2. $P_f (V_A + V_B) = (n_A + n_B) R T$, donc $P_f = \dfrac{P_A V_A + P_B V_B}{V_A + V_B}$.
3. $P_f = \dfrac{1{,}2 \times 10^3}{6{,}0 \times 10^{-3}} = 2{,}0 \times 10^5$ Pa.
4. $\dfrac{28{,}0 + 32{,}0}{2} = 30{,}0$ g·mol⁻¹, car les quantités sont égales.
:::
