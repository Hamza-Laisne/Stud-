---
titre: Combustions et énergie
niveau: 1re spé
matiere: physique-chimie
numero: 12
objectifs: Écrire une équation de combustion | Calculer une énergie de réaction | Utiliser un pouvoir calorifique | Discuter de l’impact des combustibles
---

## Le cours

### 1. La combustion

::: def
Une **combustion** est une réaction d’oxydoréduction entre un **combustible** (le réducteur) et un **comburant** (l’oxydant, le plus souvent $\ce{O2}$). Elle est **exothermique** : elle libère de l’énergie.

La combustion **complète** d’un alcane ou d’un alcool ne forme que du dioxyde de carbone et de l’eau.
:::

::: methode Ajuster une équation de combustion
1. Ajuster le carbone avec $\ce{CO2}$.
2. Ajuster l’hydrogène avec $\ce{H2O}$.
3. Ajuster l’oxygène avec $\ce{O2}$, sans oublier l’atome O du combustible.

Propane : $\ce{C3H8 + 5 O2 -> 3 CO2 + 4 H2O}$. Éthanol : $\ce{C2H6O + 3 O2 -> 2 CO2 + 3 H2O}$.
:::

::: attention
Si le dioxygène manque, la combustion est **incomplète** : elle forme aussi du monoxyde de carbone $\ce{CO}$, gaz mortel et inodore, et du carbone (suie).
:::

### 2. L’énergie molaire de réaction

::: def
L’**énergie molaire de réaction** $E_{r}$ est l’énergie échangée quand la réaction se produit pour un avancement de $1$ mol. Elle s’exprime en J·mol⁻¹ ou en kJ·mol⁻¹. Elle est **négative** pour une combustion : le système **cède** de l’énergie.
:::

::: formule Énergie libérée
Pour une quantité de matière $n$ de combustible brûlée (nombre stœchiométrique $1$) :

$$E = n \times |E_{r}|$$
:::

### 3. Du côté des liaisons

::: def
L’**énergie de liaison** est l’énergie qu’il faut fournir, en phase gazeuse, pour rompre une mole de cette liaison. Elle est positive.
:::

::: formule
Au cours d’une réaction en phase gazeuse, des liaisons des réactifs sont **rompues** (il faut fournir de l’énergie) et des liaisons des produits sont **formées** (de l’énergie est libérée) :

$$E_{r} = \sum E(\text{liaisons rompues}) - \sum E(\text{liaisons formées})$$
:::

| Liaison | H–H | C–H | C–C | C–O | O–H | O=O | C=O (dans $\ce{CO2}$) |
|---|---|---|---|---|---|---|---|
| **Énergie** (kJ·mol⁻¹) | $436$ | $413$ | $348$ | $360$ | $463$ | $498$ | $804$ |

::: exemple Combustion du méthane : $\ce{CH4 + 2 O2 -> CO2 + 2 H2O}$
- Rompues : $4$ liaisons C–H et $2$ liaisons O=O : $4 \times 413 + 2 \times 498 = 2\,648$ kJ·mol⁻¹.
- Formées : $2$ liaisons C=O et $4$ liaisons O–H : $2 \times 804 + 4 \times 463 = 3\,460$ kJ·mol⁻¹.

$E_{r} = 2\,648 - 3\,460 = -812$ kJ·mol⁻¹.
:::

<figure class="fig"><svg viewBox="0 0 420 206" width="420" height="206" font-family="Inter"><line x1="30.0" y1="190.0" x2="30.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.4"/><polygon points="30.0,14.0 27.1,20.4 32.9,20.4" fill="#0A0F1F"/><text x="38.0" y="18.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">énergie</text><line x1="50.0" y1="120.0" x2="140.0" y2="120.0" stroke="#2F5BFF" stroke-width="2.4"/><text x="95.0" y="138.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">CH₄ + 2 O₂</text><line x1="150.0" y1="36.0" x2="250.0" y2="36.0" stroke="#2F5BFF" stroke-width="2.4"/><text x="200.0" y="26.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">atomes séparés</text><line x1="260.0" y1="168.0" x2="370.0" y2="168.0" stroke="#2F5BFF" stroke-width="2.4"/><text x="315.0" y="186.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">CO₂ + 2 H₂O</text><line x1="165.0" y1="118.0" x2="165.0" y2="43.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="165.0,40.0 162.1,46.4 167.9,46.4" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="172.0" y="84.0" fill="#FF5A4E" font-size="12" text-anchor="start" font-weight="700">+2 648</text><line x1="275.0" y1="38.0" x2="275.0" y2="161.0" stroke="#0E8F70" stroke-width="2"/><polygon points="275.0,164.0 277.9,157.6 272.1,157.6" fill="#0E8F70"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="282.0" y="84.0" fill="#0E8F70" font-size="12" text-anchor="start" font-weight="700">−3 460</text><line x1="140.0" y1="120.0" x2="400.0" y2="120.0" stroke="#C9CFDF" stroke-width="1.2"/><line x1="350.0" y1="122.0" x2="350.0" y2="162.0" stroke="#0A0F1F" stroke-width="2"/><polygon points="350.0,165.0 352.9,158.6 347.1,158.6" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="357.0" y="148.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="700">−812</text></svg><figcaption>Énergies en kJ pour une mole de méthane : on rompt toutes les liaisons, puis on en forme de nouvelles.</figcaption></figure>


### 4. Le pouvoir calorifique

::: def
Le **pouvoir calorifique massique** $PC$ d’un combustible est l’énergie libérée par la combustion complète de $1$ kg de ce combustible. Il s’exprime en J·kg⁻¹ (ou MJ·kg⁻¹).
:::

::: formule
$$E = m \times PC \qquad PC = \dfrac{|E_{r}|}{M}$$

$E$ en J, $m$ en kg, $PC$ en J·kg⁻¹, $E_{r}$ en J·mol⁻¹, $M$ en **kg·mol⁻¹**.
:::

### 5. Combustions et développement durable

::: prop
- **Applications** : chauffage, cuisson, moteurs des véhicules, centrales électriques thermiques.
- **Combustibles fossiles** (pétrole, gaz naturel, charbon) : leurs réserves sont limitées. Leur combustion rejette du $\ce{CO2}$, gaz à effet de serre, stocké sous terre depuis des millions d’années.
- **Biomasse et agrocarburants** (bois, bioéthanol, biogaz) : le $\ce{CO2}$ rejeté a été capté récemment par les plantes, mais leur production utilise des terres, de l’eau et de l’énergie.
- **Risques** : incendie, explosion, intoxication au monoxyde de carbone. Il faut aérer et faire entretenir les appareils.
- **Pistes de recherche** : agrocarburants issus de déchets ou d’algues, méthanisation des déchets organiques, capture du $\ce{CO2}$.
:::

## Exercices

*Énergies de liaison : tableau du cours. Masses molaires (g·mol⁻¹) : <span style="white-space:nowrap">H 1,0</span> ; <span style="white-space:nowrap">C 12,0</span> ; <span style="white-space:nowrap">O 16,0</span>. Volume molaire : 24,0 L·mol⁻¹.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Dans une combustion, le dioxygène est … (l’oxydant ou le réducteur).
2. Une réaction qui libère de l’énergie est …
3. Rompre une liaison demande de … de l’énergie.
4. Le pouvoir calorifique massique s’exprime en …

::: corrige
1. l’oxydant
2. exothermique
3. fournir
4. J·kg⁻¹ (ou MJ·kg⁻¹)
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. L’énergie molaire d’une réaction de combustion est positive.
2. Une combustion complète d’alcane produit du dioxyde de carbone et de l’eau.
3. Le monoxyde de carbone a une odeur forte qui prévient du danger.
4. La formation d’une liaison libère de l’énergie.

::: corrige
1. **Faux.** Elle est **négative** : le système cède de l’énergie.
2. **Vrai.**
3. **Faux.** Il est **inodore**, d’où l’intérêt d’un détecteur.
4. **Vrai.**
:::

#### Exercice Ajuster des équations {Échauffement}
Écrire l’équation de la combustion complète de chaque espèce.
1. éthane $\ce{C2H6}$
2. méthanol $\ce{CH4O}$
3. pentane $\ce{C5H12}$
4. butan-1-ol $\ce{C4H10O}$

::: corrige
1. $\ce{2 C2H6 + 7 O2 -> 4 CO2 + 6 H2O}$
2. $\ce{2 CH4O + 3 O2 -> 2 CO2 + 4 H2O}$
3. $\ce{C5H12 + 8 O2 -> 5 CO2 + 6 H2O}$
4. $\ce{C4H10O + 6 O2 -> 4 CO2 + 5 H2O}$
:::

#### Exercice Utiliser le pouvoir calorifique {Échauffement}
On donne les pouvoirs calorifiques : essence $44$ MJ·kg⁻¹ ; bois sec $18$ MJ·kg⁻¹ ; méthane $50$ MJ·kg⁻¹.
1. Quelle énergie libère la combustion de $5{,}0$ kg de bois sec ?
2. Quelle masse de méthane faut-il brûler pour obtenir $200$ MJ ?
3. Quelle masse de bois sec libère la même énergie que $1{,}0$ kg d’essence ?

::: corrige
1. $5{,}0 \times 18 = 90$ : $90$ MJ.
2. $\dfrac{200}{50} = 4{,}0$ : $4{,}0$ kg.
3. $\dfrac{44}{18} \approx 2{,}4$ : environ $2{,}4$ kg.
:::

### Niveau 2 · Énergies de liaison

#### Exercice Compter les liaisons {Échauffement}
Compter les liaisons de chaque type dans les molécules suivantes.
1. propane $\ce{CH3-CH2-CH3}$
2. éthanol $\ce{CH3-CH2-OH}$
3. dioxyde de carbone
4. eau

::: corrige
1. $2$ liaisons C–C et $8$ liaisons C–H.
2. $1$ liaison C–C, $5$ liaisons C–H, $1$ liaison C–O et $1$ liaison O–H.
3. $2$ liaisons C=O.
4. $2$ liaisons O–H.
:::

#### Exercice La combustion du propane
On étudie $\ce{C3H8 + 5 O2 -> 3 CO2 + 4 H2O}$ en phase gazeuse.
1. Calculer l’énergie des liaisons rompues.
2. Calculer l’énergie des liaisons formées.
3. En déduire l’énergie molaire de réaction.
4. La réaction est-elle exothermique ? Justifier.

::: corrige
1. $2 \times 348 + 8 \times 413 + 5 \times 498 = 696 + 3\,304 + 2\,490 = 6\,490$ kJ·mol⁻¹.
2. $6 \times 804 + 8 \times 463 = 4\,824 + 3\,704 = 8\,528$ kJ·mol⁻¹.
3. $E_{r} = 6\,490 - 8\,528 = -2\,038$ kJ·mol⁻¹.
4. Oui : $E_{r}$ est négative.
:::

#### Exercice La combustion de l’éthanol
On étudie $\ce{C2H6O + 3 O2 -> 2 CO2 + 3 H2O}$ en phase gazeuse.
1. Calculer l’énergie molaire de réaction.
2. Calculer le pouvoir calorifique massique de l’éthanol.
3. Le comparer à celui de l’essence, $44$ MJ·kg⁻¹.

::: corrige
1. Rompues : $348 + 5 \times 413 + 360 + 463 + 3 \times 498 = 4\,730$ kJ·mol⁻¹. Formées : $4 \times 804 + 6 \times 463 = 5\,994$ kJ·mol⁻¹. $E_{r} = 4\,730 - 5\,994 = -1\,264$ kJ·mol⁻¹.
2. $M = 46{,}0$ g·mol⁻¹ $= 0{,}0460$ kg·mol⁻¹. $PC = \dfrac{1\,264}{0{,}0460} \approx 27\,500$ kJ·kg⁻¹, soit $27{,}5$ MJ·kg⁻¹.
3. Il est plus petit, d’environ un tiers : il faut brûler plus d’éthanol que d’essence pour obtenir la même énergie.
:::

### Niveau 3 · Bilans

#### Exercice Un réchaud à gaz {Échauffement}
Une cartouche contient $230$ g de butane $\ce{C4H10}$. L’énergie molaire de combustion est $-2\,650$ kJ·mol⁻¹ (pour une mole de butane).
1. Écrire l’équation de combustion complète.
2. Calculer la quantité de matière de butane.
3. Calculer l’énergie libérée par la combustion de toute la cartouche.
4. Pour faire bouillir un litre d’eau, il faut $335$ kJ. Seulement $40$ % de l’énergie du réchaud sert à chauffer l’eau. Combien de litres entiers d’eau peut-on faire bouillir ?

::: corrige
1. $\ce{2 C4H10 + 13 O2 -> 8 CO2 + 10 H2O}$
2. $\dfrac{230}{58{,}0} \approx 3{,}97$ mol.
3. $3{,}97 \times 2\,650 \approx 10\,500$ kJ, soit $10{,}5$ MJ.
4. Énergie utile : $0{,}40 \times 10\,500 = 4\,200$ kJ. $\dfrac{4\,200}{335} \approx 12{,}5$ : on peut faire bouillir $12$ litres entiers.
:::

#### Exercice Les rejets d’une voiture
On assimile l’essence à de l’octane $\ce{C8H18}$ ($M = 114{,}0$ g·mol⁻¹ ; $\rho = 0{,}75$ kg·L⁻¹). Une voiture consomme $6{,}0$ L pour $100$ km.
1. Écrire l’équation de combustion complète de l’octane.
2. Calculer la masse, puis la quantité de matière, d’octane brûlée sur $100$ km.
3. Calculer la masse de $\ce{CO2}$ rejetée sur $100$ km.
4. En déduire la masse de $\ce{CO2}$ rejetée par kilomètre.

::: corrige
1. $\ce{2 C8H18 + 25 O2 -> 16 CO2 + 18 H2O}$
2. $6{,}0 \times 0{,}75 = 4{,}5$ kg, puis $n = \dfrac{4\,500}{114{,}0} \approx 39{,}5$ mol.
3. Une mole d’octane donne $8$ mol de $\ce{CO2}$ : $8 \times 39{,}5 = 316$ mol, puis $316 \times 44{,}0 \approx 13\,900$ g, soit environ $13{,}9$ kg.
4. $\dfrac{13\,900}{100} = 139$ : environ $139$ g par kilomètre.
:::

#### Exercice Mesurer un pouvoir calorifique
On chauffe $200$ g d’eau avec une lampe à alcool. La température passe de $20{,}0$ °C à $50{,}0$ °C. La masse de la lampe diminue de $1{,}90$ g. Il faut $4{,}18$ J pour élever de $1$ °C la température de $1$ g d’eau.
1. Calculer l’énergie reçue par l’eau.
2. En déduire une valeur du pouvoir calorifique de l’éthanol.
3. La valeur de référence est environ $27$ MJ·kg⁻¹. Calculer le pourcentage de l’énergie libérée qui a été reçu par l’eau.
4. Où est passée l’énergie manquante ?

::: corrige
1. $200 \times 4{,}18 \times 30{,}0 = 25\,080$ J : environ $25{,}1$ kJ.
2. $\dfrac{25{,}08}{1{,}90 \times 10^{-3}} = 13\,200$ kJ·kg⁻¹, soit $13{,}2$ MJ·kg⁻¹.
3. $\dfrac{13{,}2}{27} \approx 0{,}49$, soit environ $49$ %.
4. Elle a chauffé l’air et le récipient. De plus, la combustion n’est peut-être pas complète.
:::

### Niveau 4 · Problèmes

#### Exercice Dihydrogène ou méthane ?
On compare deux combustibles gazeux.
1. La combustion d’une mole de dihydrogène s’écrit $\ce{H2 + 1/2 O2 -> H2O}$. Calculer son énergie molaire de réaction avec les énergies de liaison.
2. Calculer le pouvoir calorifique massique du dihydrogène et celui du méthane ($E_{r} = -812$ kJ·mol⁻¹).
3. Calculer l’énergie libérée par la combustion de $1{,}0$ L de chaque gaz.
4. Donner un avantage et un inconvénient du dihydrogène comme combustible.

::: corrige
1. $E_{r} = 436 + \dfrac{1}{2} \times 498 - 2 \times 463 = -241$ kJ·mol⁻¹.
2. $\ce{H2}$ : $\dfrac{241}{2{,}0 \times 10^{-3}} \approx 1{,}2 \times 10^{5}$ kJ·kg⁻¹, soit environ $120$ MJ·kg⁻¹. $\ce{CH4}$ : $\dfrac{812}{16{,}0 \times 10^{-3}} \approx 50\,800$ kJ·kg⁻¹, soit environ $51$ MJ·kg⁻¹.
3. $n = \dfrac{1{,}0}{24{,}0} \approx 0{,}042$ mol. $\ce{H2}$ : $\dfrac{241}{24{,}0} \approx 10$ kJ. $\ce{CH4}$ : $\dfrac{812}{24{,}0} \approx 34$ kJ.
4. Avantage : sa combustion ne rejette pas de $\ce{CO2}$ et il libère beaucoup d’énergie par kilogramme. Inconvénient : à volume égal, il libère peu d’énergie ; il faut le comprimer, et il est très inflammable.
:::

#### Exercice Se chauffer au bois
Une maison a besoin de $12\,000$ kWh par an pour le chauffage ($1$ kWh $= 3{,}6$ MJ). Un poêle à bois a un rendement de $75$ %. Le pouvoir calorifique du bois est $15$ MJ·kg⁻¹.
1. Convertir le besoin d’énergie en MJ.
2. Quelle énergie la combustion du bois doit-elle libérer ?
3. En déduire la masse de bois nécessaire.
4. On dit souvent que le bois est « neutre en carbone ». Expliquer cette idée et donner une limite.

::: corrige
1. $12\,000 \times 3{,}6 = 43\,200$ : $43\,200$ MJ.
2. $\dfrac{43\,200}{0{,}75} = 57\,600$ : $57\,600$ MJ.
3. $\dfrac{57\,600}{15} = 3\,840$ : $3\,840$ kg, soit environ $3{,}8$ t.
4. Le $\ce{CO2}$ rejeté a été capté par l’arbre pendant sa croissance. Mais il faut replanter et attendre que les arbres repoussent ; la coupe et le transport rejettent aussi du $\ce{CO2}$.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Le méthanol $\ce{CH3-OH}$ est utilisé comme carburant de compétition. Sa combustion complète s’écrit, pour une mole : $\ce{CH4O + 3/2 O2 -> CO2 + 2 H2O}$.
1. Dans cette réaction, quel est l’oxydant ? Le réducteur ?
2. Faire le bilan des liaisons rompues et des liaisons formées.
3. Calculer l’énergie molaire de réaction.
4. Calculer l’énergie libérée par la combustion de $320$ g de méthanol.
5. Pourquoi une combustion dans une pièce mal aérée est-elle dangereuse ?

::: corrige
1. L’oxydant est $\ce{O2}$, le réducteur est le méthanol.
2. Rompues : $3$ C–H, $1$ C–O, $1$ O–H et $1{,}5$ O=O. Formées : $2$ C=O et $4$ O–H.
3. Rompues : $3 \times 413 + 360 + 463 + 1{,}5 \times 498 = 2\,809$ kJ·mol⁻¹. Formées : $2 \times 804 + 4 \times 463 = 3\,460$ kJ·mol⁻¹. $E_{r} = 2\,809 - 3\,460 = -651$ kJ·mol⁻¹.
4. $n = \dfrac{320}{32{,}0} = 10{,}0$ mol, donc $E = 10{,}0 \times 651 = 6\,510$ kJ, soit $6{,}51$ MJ.
5. Le dioxygène manque : la combustion devient incomplète et produit du monoxyde de carbone, gaz mortel et inodore.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Une chaudière brûle du gaz naturel, assimilé à du méthane ($PC = 50$ MJ·kg⁻¹). Elle doit fournir $90$ MJ par jour, avec un rendement de $90$ %.
1. Écrire l’équation de la combustion complète du méthane.
2. Calculer l’énergie que doit libérer la combustion chaque jour.
3. Calculer la masse, puis la quantité de matière, de méthane brûlée par jour.
4. Calculer le volume de méthane correspondant.
5. Calculer la masse de $\ce{CO2}$ rejetée chaque jour.

::: corrige
1. $\ce{CH4 + 2 O2 -> CO2 + 2 H2O}$
2. $\dfrac{90}{0{,}90} = 100$ : $100$ MJ.
3. $\dfrac{100}{50} = 2{,}0$ kg, puis $n = \dfrac{2\,000}{16{,}0} = 125$ mol.
4. $125 \times 24{,}0 = 3\,000$ L, soit $3{,}0$ m³.
5. $125$ mol de $\ce{CO2}$ : $125 \times 44{,}0 = 5\,500$ g, soit $5{,}5$ kg.
:::

#### Exercice Défi : la régularité des alcanes {Approfondissement}
On note $\ce{C_nH_{2n+2}}$ un alcane linéaire à $n$ atomes de carbone.
1. Combien de liaisons C–C et C–H contient-il ?
2. Écrire l’équation de combustion complète, pour une mole d’alcane, en fonction de $n$.
3. Montrer que l’énergie molaire de réaction, en kJ·mol⁻¹, vaut $E_{r} = -613 \times n - 199$.
4. Vérifier cette formule pour $n = 1$ et $n = 3$.
5. De combien l’énergie libérée augmente-t-elle quand on ajoute un groupe $\ce{CH2}$ ?

::: corrige
1. $n - 1$ liaisons C–C et $2n + 2$ liaisons C–H.
2. $\ce{C_nH_{2n+2}} + \dfrac{3n + 1}{2}\,\ce{O2} \longrightarrow n\,\ce{CO2} + (n + 1)\,\ce{H2O}$
3. Rompues : $348(n - 1) + 413(2n + 2) + 498 \times \dfrac{3n + 1}{2} = 348n - 348 + 826n + 826 + 747n + 249 = 1\,921n + 727$.

   Formées : $804 \times 2n + 463 \times 2(n + 1) = 1\,608n + 926n + 926 = 2\,534n + 926$.

   $E_{r} = 1\,921n + 727 - 2\,534n - 926 = -613n - 199$.
4. $n = 1$ : $-613 - 199 = -812$. $n = 3$ : $-1\,839 - 199 = -2\,038$. Ce sont les valeurs trouvées pour le méthane et le propane.
5. De $613$ kJ par mole.
:::
