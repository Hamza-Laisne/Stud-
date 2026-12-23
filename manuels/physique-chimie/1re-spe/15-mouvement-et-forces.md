---
titre: Mouvement d’un système et forces
niveau: 1re spé
matiere: physique-chimie
numero: 15
objectifs: Construire un vecteur variation de vitesse | Faire le bilan des forces | Relier variation de vitesse et forces | Comprendre le rôle de la masse
---

## Le cours

### 1. Le vecteur vitesse

::: rappel
On repère les positions $M_{1}$, $M_{2}$, $M_{3}$… d’un point à intervalles de temps égaux $\Delta t$. Le vecteur vitesse au point $M_{i}$ est approché par :

$$\vec{v}_{i} = \dfrac{\overrightarrow{M_{i}M_{i+1}}}{\Delta t}$$

Il a la direction et le sens du mouvement. Sa valeur est en m·s⁻¹.
:::

### 2. Le vecteur variation de vitesse

::: def
Entre deux instants voisins, le **vecteur variation de vitesse** est :

$$\Delta \vec{v} = \vec{v}_{i+1} - \vec{v}_{i}$$

Il n’est pas nul dès que la **direction**, le **sens** ou la **valeur** de la vitesse change.
:::

::: methode Construire $\Delta \vec{v}$
1. Tracer $\vec{v}_{i}$ et $\vec{v}_{i+1}$ avec la même échelle.
2. Reporter les deux vecteurs **à partir du même point**.
3. $\Delta \vec{v}$ va de la **pointe** de $\vec{v}_{i}$ à la **pointe** de $\vec{v}_{i+1}$.
4. Mesurer sa longueur et utiliser l’échelle pour trouver sa valeur.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 310 222" width="310" height="222" font-family="Inter"><line x1="12.0" y1="210.0" x2="12.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="34.0" y1="210.0" x2="34.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="56.0" y1="210.0" x2="56.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="78.0" y1="210.0" x2="78.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="100.0" y1="210.0" x2="100.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="122.0" y1="210.0" x2="122.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="144.0" y1="210.0" x2="144.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="166.0" y1="210.0" x2="166.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="188.0" y1="210.0" x2="188.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="210.0" y1="210.0" x2="210.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="232.0" y1="210.0" x2="232.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="254.0" y1="210.0" x2="254.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="276.0" y1="210.0" x2="276.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="298.0" y1="210.0" x2="298.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="210.0" x2="298.0" y2="210.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="188.0" x2="298.0" y2="188.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="166.0" x2="298.0" y2="166.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="144.0" x2="298.0" y2="144.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="122.0" x2="298.0" y2="122.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="100.0" x2="298.0" y2="100.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="78.0" x2="298.0" y2="78.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="56.0" x2="298.0" y2="56.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="34.0" x2="298.0" y2="34.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="12.0" x2="298.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><circle cx="34.0" cy="188.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="78.0" cy="122.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="122.0" cy="78.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="166.0" cy="56.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="210.0" cy="56.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="254.0" cy="78.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="78.0" y1="122.0" x2="108.9" y2="91.1" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="111.0,89.0 101.7,92.6 107.4,98.3" fill="#2F5BFF"/><text x="75.0" y="95.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">2</tspan></text><path d="M74.0 82.0H86.0M82.5 79.0L86.0 82.0L82.5 85.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="122.0" y1="78.0" x2="152.3" y2="62.8" stroke="#0E8F70" stroke-width="2.6"/><polygon points="155.0,61.5 145.0,61.9 148.7,69.2" fill="#0E8F70"/><text x="129.0" y="55.5" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">3</tspan></text><path d="M128.0 42.5H140.0M136.5 39.5L140.0 42.5L136.5 45.5" fill="none" stroke="#0E8F70" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="50.0" y="192.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₁</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="94.0" y="130.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₂</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="136.0" y="92.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₃</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="174.0" y="74.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₄</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="220.0" y="46.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₅</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="264.0" y="68.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₆</text></svg></figure><figure class="fig"><svg viewBox="0 0 190 178" width="190" height="178" font-family="Inter"><circle cx="30.0" cy="150.0" r="3.5" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="30.0" y1="150.0" x2="137.9" y2="42.1" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="140.0,40.0 130.7,43.6 136.4,49.3" fill="#2F5BFF"/><line x1="30.0" y1="150.0" x2="137.3" y2="96.3" stroke="#0E8F70" stroke-width="2.6"/><polygon points="140.0,95.0 130.0,95.4 133.7,102.7" fill="#0E8F70"/><line x1="140.0" y1="40.0" x2="140.0" y2="92.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="140.0,95.0 144.1,85.9 135.9,85.9" fill="#FF5A4E"/><text x="62.0" y="82.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">2</tspan></text><path d="M61.0 69.0H73.0M69.5 66.0L73.0 69.0L69.5 72.0" fill="none" stroke="#2F5BFF" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><text x="90.0" y="142.0" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">3</tspan></text><path d="M89.0 129.0H101.0M97.5 126.0L101.0 129.0L97.5 132.0" fill="none" stroke="#0E8F70" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><text x="153.0" y="74.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">Δv</text><path d="M152.0 61.0H164.0M160.5 58.0L164.0 61.0L160.5 64.0" fill="none" stroke="#FF5A4E" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure></div>


À gauche, les vecteurs vitesse d’un ballon en l’air. À droite, on les reporte à partir du même point, à une échelle plus grande : $\Delta \vec{v}$ joint les deux pointes, de $\vec{v}_{2}$ vers $\vec{v}_{3}$.

### 3. Le bilan des forces

::: methode
1. Choisir le **système** et le référentiel.
2. Faire la liste des forces extérieures : à distance (poids, force électrostatique…), puis de contact (réaction du support, tension, frottements, poussée…).
3. Les représenter à partir du point qui modélise le système.
4. Construire ou calculer la somme vectorielle $\sum \vec{F}$.
:::

### 4. Le lien entre forces et variation de vitesse

::: formule
Pour un système de masse $m$ constante, entre deux instants voisins séparés de $\Delta t$ :

$$m \times \dfrac{\Delta \vec{v}}{\Delta t} \approx \sum \vec{F}$$

$m$ en kg, $\Delta v$ en m·s⁻¹, $\Delta t$ en s, $F$ en N.
:::

::: prop À retenir
- $\Delta \vec{v}$ a la **même direction** et le **même sens** que la somme des forces.
- Si $\sum \vec{F} = \vec{0}$, alors $\Delta \vec{v} = \vec{0}$ : le mouvement est rectiligne uniforme ou le système est immobile (principe d’inertie).
- **Rôle de la masse** : pour une même somme des forces et une même durée, plus la masse est grande, plus la variation de vitesse est petite.
:::

::: exemple La chute libre
Un système en chute libre n’est soumis qu’à son poids : $m \times \dfrac{\Delta \vec{v}}{\Delta t} \approx m \times \vec{g}$, donc $\Delta \vec{v} \approx \vec{g} \times \Delta t$. La masse se simplifie : tous les corps tombent de la même façon si l’air ne les freine pas.
:::

::: attention
C’est $\Delta \vec{v}$ qui a la direction de $\sum \vec{F}$, et **non** la vitesse $\vec{v}$. Un ballon qui monte a une vitesse vers le haut, mais $\Delta \vec{v}$ est dirigé vers le bas, comme le poids.
:::

### 5. Avec Python

::: methode Tester la relation sur des positions mesurées
```
dt = 0.10                          # en s
m = 0.50                           # en kg
x = [0.0, 0.20, 0.40, 0.60, 0.80]  # en m
y = [0.0, 0.30, 0.50, 0.60, 0.60]
vx = [(x[i+1] - x[i]) / dt for i in range(4)]
vy = [(y[i+1] - y[i]) / dt for i in range(4)]
for i in range(3):
    Fx = m * (vx[i+1] - vx[i]) / dt
    Fy = m * (vy[i+1] - vy[i]) / dt
    print(round(Fx, 1), round(Fy, 1))
```
Le programme affiche les coordonnées de la somme des forces : ici, `0.0 -5.0` à chaque ligne (Python peut écrire `-0.0`, qui vaut $0$). On compare avec le poids : $0{,}50 \times 9{,}81 \approx 4{,}9$ N, vers le bas.
:::

## Exercices

*$g = 9{,}81$ N·kg⁻¹.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. $\Delta \vec{v} = \vec{v}_{i+1}$ …
2. $\Delta \vec{v}$ a la même direction et le même sens que la … des forces.
3. Si la somme des forces est nulle, le vecteur vitesse est …
4. À somme des forces égale, plus la masse est grande, plus la variation de vitesse est …

::: corrige
1. $- \vec{v}_{i}$
2. somme
3. constant
4. petite
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Si la valeur de la vitesse est constante, $\Delta \vec{v}$ est toujours nul.
2. Au sommet de sa trajectoire, une balle lancée en l’air n’est plus soumise à aucune force.
3. Quand une voiture freine en ligne droite, $\Delta \vec{v}$ est de sens opposé à $\vec{v}$.
4. En chute libre, une bille de $10$ g et une bille de $100$ g ont la même variation de vitesse pendant une même durée.

::: corrige
1. **Faux.** Dans un virage, la **direction** de $\vec{v}$ change : $\Delta \vec{v}$ n’est pas nul.
2. **Faux.** Son **poids** agit toujours.
3. **Vrai.**
4. **Vrai.**
:::

#### Exercice Calculer une somme des forces {Échauffement}
Un chariot de $2{,}0$ kg avance en ligne droite. En $0{,}10$ s, sa vitesse passe de $1{,}2$ m·s⁻¹ à $1{,}7$ m·s⁻¹.
1. Calculer la valeur de $\Delta \vec{v}$.
2. Calculer la valeur de la somme des forces.
3. Quel est son sens ?

::: corrige
1. $1{,}7 - 1{,}2 = 0{,}5$ : $0{,}5$ m·s⁻¹ (même direction et même sens que la vitesse).
2. $2{,}0 \times \dfrac{0{,}5}{0{,}10} = 10$ : $10$ N.
3. Celui du mouvement : le chariot accélère.
:::

#### Exercice Calculer une variation de vitesse {Échauffement}
La somme des forces exercées sur un système vaut $30$ N pendant $0{,}20$ s. Calculer la valeur de $\Delta \vec{v}$ pour chaque masse.
1. $m = 1{,}0$ kg
2. $m = 3{,}0$ kg
3. $m = 60$ kg
4. Quel est le rôle de la masse ?

::: corrige
1. $\Delta v = \dfrac{30 \times 0{,}20}{1{,}0} = 6{,}0$ m·s⁻¹
2. $\Delta v = \dfrac{30 \times 0{,}20}{3{,}0} = 2{,}0$ m·s⁻¹
3. $\Delta v = \dfrac{30 \times 0{,}20}{60} = 0{,}10$ m·s⁻¹
4. Plus la masse est grande, plus il est difficile de modifier la vitesse du système.
:::

### Niveau 2 · Exploiter des positions

#### Exercice Une balle qui tombe {Échauffement}
On lâche une balle de $50$ g sans vitesse initiale. On mesure sa vitesse.

| $t$ (s) | $0$ | $0{,}10$ | $0{,}20$ | $0{,}30$ | $0{,}40$ |
|---|---|---|---|---|---|
| $v$ (m·s⁻¹) | $0$ | $0{,}98$ | $1{,}96$ | $2{,}94$ | $3{,}92$ |

1. Calculer la valeur de $\Delta \vec{v}$ entre deux instants voisins. Est-elle constante ?
2. Calculer la valeur de $m \times \dfrac{\Delta v}{\Delta t}$.
3. La comparer au poids de la balle. Conclure.

::: corrige
1. $0{,}98$ m·s⁻¹ à chaque fois : elle est constante.
2. $0{,}050 \times \dfrac{0{,}98}{0{,}10} = 0{,}49$ N.
3. $P = 0{,}050 \times 9{,}81 \approx 0{,}49$ N. Les deux valeurs sont égales : la balle n’est soumise qu’à son poids, c’est une chute libre.
:::

#### Exercice Construire les vecteurs
On filme un ballon de $0{,}50$ kg. Ses positions sont repérées toutes les $0{,}10$ s. Un carreau représente $10$ cm.

<figure class="fig"><svg viewBox="0 0 354 222" width="354" height="222" font-family="Inter"><line x1="12.0" y1="210.0" x2="12.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="34.0" y1="210.0" x2="34.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="56.0" y1="210.0" x2="56.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="78.0" y1="210.0" x2="78.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="100.0" y1="210.0" x2="100.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="122.0" y1="210.0" x2="122.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="144.0" y1="210.0" x2="144.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="166.0" y1="210.0" x2="166.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="188.0" y1="210.0" x2="188.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="210.0" y1="210.0" x2="210.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="232.0" y1="210.0" x2="232.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="254.0" y1="210.0" x2="254.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="276.0" y1="210.0" x2="276.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="298.0" y1="210.0" x2="298.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="320.0" y1="210.0" x2="320.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="342.0" y1="210.0" x2="342.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="210.0" x2="342.0" y2="210.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="188.0" x2="342.0" y2="188.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="166.0" x2="342.0" y2="166.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="144.0" x2="342.0" y2="144.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="122.0" x2="342.0" y2="122.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="100.0" x2="342.0" y2="100.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="78.0" x2="342.0" y2="78.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="56.0" x2="342.0" y2="56.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="34.0" x2="342.0" y2="34.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="12.0" x2="342.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><circle cx="34.0" cy="188.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="78.0" cy="122.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="122.0" cy="78.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="166.0" cy="56.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="210.0" cy="56.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="254.0" cy="78.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="298.0" cy="122.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="50.0" y="192.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₁</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="94.0" y="130.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₂</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="136.0" y="94.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₃</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="170.0" y="46.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₄</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="214.0" y="46.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₅</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="266.0" y="70.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₆</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="310.0" y="114.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₇</text></svg></figure>


1. Calculer les deux coordonnées de $\vec{v}_{4}$ et de $\vec{v}_{5}$, en m·s⁻¹ (axe horizontal vers la droite, axe vertical vers le haut).
2. En déduire les coordonnées de $\Delta \vec{v} = \vec{v}_{5} - \vec{v}_{4}$.
3. Recopier la figure et construire $\vec{v}_{4}$, $\vec{v}_{5}$ et $\Delta \vec{v}$ à l’échelle $1$ carreau pour $1$ m·s⁻¹.
4. Calculer la valeur de la somme des forces. Quelle est sa direction ? Son sens ?
5. Comparer au poids du ballon.

::: corrige
1. De $M_{4}$ à $M_{5}$ : $2$ carreaux à droite, $0$ vers le haut. $\vec{v}_{4}\,(2{,}0\,;\,0)$. De $M_{5}$ à $M_{6}$ : $2$ carreaux à droite, $1$ vers le bas. $\vec{v}_{5}\,(2{,}0\,;\,-1{,}0)$.
2. $\Delta \vec{v}\,(0\,;\,-1{,}0)$
3. $\vec{v}_{4}$ part de $M_{4}$ ($2$ carreaux à droite), $\vec{v}_{5}$ part de $M_{5}$ ($2$ à droite, $1$ vers le bas), $\Delta \vec{v}$ mesure $1$ carreau, vers le bas.
4. $0{,}50 \times \dfrac{1{,}0}{0{,}10} = 5{,}0$ N. Elle est verticale, vers le bas.
5. $P = 0{,}50 \times 9{,}81 \approx 4{,}9$ N : à la précision des mesures, la somme des forces est égale au poids.
:::

#### Exercice Trouver la direction de Δv
Pour chaque situation, donner la direction et le sens de $\Delta \vec{v}$ et de la somme des forces.
1. Un train démarre sur une voie rectiligne.
2. Un ballon monte verticalement ; on néglige l’action de l’air.
3. Un satellite est en mouvement circulaire uniforme autour de la Terre.
4. Un palet glisse sans frottement, en ligne droite, à vitesse constante.

::: corrige
1. Direction de la voie, dans le sens du mouvement.
2. Verticale, vers le bas (la seule force est le poids).
3. Vers le centre de la Terre : la seule force est l’attraction gravitationnelle.
4. $\Delta \vec{v} = \vec{0}$ : la somme des forces est nulle.
:::

### Niveau 3 · Raisonner

#### Exercice Une luge qui freine {Échauffement}
Sur une piste horizontale, une luge et son passager (masse totale $80$ kg) sont freinés par des frottements. La vitesse passe de $6{,}0$ m·s⁻¹ à $4{,}5$ m·s⁻¹ en $1{,}5$ s.
1. Faire le bilan des forces.
2. Pourquoi la somme des forces est-elle égale à la force de frottement ?
3. Calculer la valeur de cette force.
4. Si elle reste constante, combien de temps faut-il encore pour que la luge s’arrête ?

::: corrige
1. Le poids $\vec{P}$, vertical vers le bas ; la réaction normale $\vec{R}$ de la piste, verticale vers le haut ; la force de frottement $\vec{f}$, horizontale, de sens opposé au mouvement.
2. Verticalement, la vitesse ne varie pas : $\vec{P}$ et $\vec{R}$ se compensent.
3. $f = 80 \times \dfrac{6{,}0 - 4{,}5}{1{,}5} = 80$ N.
4. La vitesse diminue de $1{,}0$ m·s⁻¹ chaque seconde : il faut encore $4{,}5$ s.
:::

#### Exercice Pousser une voiture
Deux personnes poussent une voiture en panne sur une route horizontale. Chacune exerce une force horizontale de $300$ N. Les frottements valent $150$ N. La voiture ($1{,}20 \times 10^{3}$ kg) est d’abord immobile.
1. Calculer la valeur de la somme des forces.
2. Quelle vitesse la voiture atteint-elle au bout de $5{,}0$ s ?
3. Avec une petite voiture de $800$ kg, quelle vitesse atteindrait-on dans les mêmes conditions ?
4. Que se passe-t-il quand les deux personnes cessent de pousser ?

::: corrige
1. $2 \times 300 - 150 = 450$ : $450$ N, dans le sens de la poussée.
2. $\Delta v = \dfrac{450 \times 5{,}0}{1\,200} = 1{,}875$ : environ $1{,}9$ m·s⁻¹.
3. $\Delta v = \dfrac{450 \times 5{,}0}{800} \approx 2{,}8$ : environ $2{,}8$ m·s⁻¹.
4. Il ne reste que les frottements, de sens opposé au mouvement : la voiture ralentit et finit par s’arrêter.
:::

#### Exercice Lire un programme {Algorithmique}
Ce programme étudie un palet de $0{,}20$ kg sur une table horizontale. Les vitesses, en m·s⁻¹, sont mesurées toutes les $0{,}050$ s le long de sa trajectoire rectiligne.
```
m = 0.20
dt = 0.050
v = [1.50, 1.46, 1.42, 1.38]
for i in range(len(v) - 1):
    F = m * (v[i+1] - v[i]) / dt
    print(round(F, 2))
```
1. Combien de valeurs le programme affiche-t-il ?
2. Calculer la première valeur affichée.
3. Que représente-t-elle ? Expliquer son signe.
4. Quelle force est responsable de cette variation de vitesse ?

::: corrige
1. Trois : `len(v) - 1` vaut $3$.
2. $0{,}20 \times \dfrac{1{,}46 - 1{,}50}{0{,}050} = -0{,}16$ : le programme affiche `-0.16`.
3. La coordonnée de la somme des forces le long du mouvement, en newtons. Elle est négative : la somme des forces est de sens opposé au mouvement.
4. La force de frottement.
:::

### Niveau 4 · Problèmes

#### Exercice Le décollage d’une fusée
Une fusée de masse $7{,}8 \times 10^{5}$ kg décolle verticalement. La force de poussée de ses moteurs vaut $1{,}2 \times 10^{7}$ N.
1. Calculer la valeur du poids de la fusée. On néglige l’action de l’air.
2. Calculer la valeur de la somme des forces et préciser son sens.
3. Calculer la vitesse atteinte $2{,}0$ s après le décollage. On suppose la masse constante.
4. En réalité, la masse diminue rapidement. Quelle est la conséquence sur la variation de vitesse, à poussée constante ?

::: corrige
1. $P = 7{,}8 \times 10^{5} \times 9{,}81 \approx 7{,}7 \times 10^{6}$ N.
2. $1{,}2 \times 10^{7} - 0{,}77 \times 10^{7} = 4{,}3 \times 10^{6}$ N, vers le haut.
3. $\Delta v = \dfrac{4{,}3 \times 10^{6} \times 2{,}0}{7{,}8 \times 10^{5}} \approx 11$ : environ $11$ m·s⁻¹.
4. Le poids diminue, donc la somme des forces augmente ; de plus, la masse est plus petite. La variation de vitesse par seconde est de plus en plus grande.
:::

#### Exercice Le parachutiste
Un parachutiste et son équipement ont une masse de $90$ kg. À un instant donné, sa vitesse verticale est $30$ m·s⁻¹ et l’air exerce une force de frottement de $400$ N vers le haut.
1. Calculer la valeur du poids, puis de la somme des forces.
2. Estimer la variation de sa vitesse pendant $0{,}50$ s. Quelle est alors sa vitesse ?
3. Quand la vitesse augmente, la force de frottement augmente aussi. Expliquer pourquoi la vitesse finit par ne plus varier.
4. Il ouvre son parachute : la force de l’air devient $1\,500$ N. Que devient la vitesse juste après ? Justifier.

::: corrige
1. $P = 90 \times 9{,}81 \approx 883$ N. $\sum F = 883 - 400 = 483$ N, vers le bas.
2. $\Delta v = \dfrac{483 \times 0{,}50}{90} \approx 2{,}7$ m·s⁻¹. Sa vitesse est d’environ $32{,}7$ m·s⁻¹.
3. Quand la force de frottement devient égale au poids, la somme des forces est nulle : la vitesse est constante (principe d’inertie).
4. La somme des forces vaut $1\,500 - 883 = 617$ N, vers le **haut**. $\Delta \vec{v}$ est vers le haut, opposé à la vitesse : le parachutiste ralentit (mais il descend toujours).
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Une bille de $20$ g est lancée horizontalement depuis le bord d’une table. On repère ses positions toutes les $0{,}050$ s, dans un repère où l’axe $y$ est orienté vers le haut.

| Position | $M_{0}$ | $M_{1}$ | $M_{2}$ | $M_{3}$ | $M_{4}$ |
|---|---|---|---|---|---|
| $x$ (cm) | $0$ | $10{,}0$ | $20{,}0$ | $30{,}0$ | $40{,}0$ |
| $y$ (cm) | $0$ | $-1{,}2$ | $-4{,}9$ | $-11{,}0$ | $-19{,}6$ |

1. Calculer les coordonnées de $\vec{v}_{1}$ et $\vec{v}_{2}$.
2. En déduire les coordonnées de $\Delta \vec{v} = \vec{v}_{2} - \vec{v}_{1}$.
3. Calculer la valeur de $m \times \dfrac{\Delta v}{\Delta t}$.
4. Faire le bilan des forces, en négligeant l’action de l’air, et comparer.

::: corrige
1. $\vec{v}_{1}$ : $v_{x} = \dfrac{0{,}100}{0{,}050} = 2{,}0$ m·s⁻¹ et $v_{y} = \dfrac{-0{,}049 + 0{,}012}{0{,}050} = -0{,}74$ m·s⁻¹.

   $\vec{v}_{2}$ : $v_{x} = 2{,}0$ m·s⁻¹ et $v_{y} = \dfrac{-0{,}110 + 0{,}049}{0{,}050} = -1{,}22$ m·s⁻¹.
2. $\Delta v_{x} = 0$ et $\Delta v_{y} = -1{,}22 + 0{,}74 = -0{,}48$ m·s⁻¹.
3. $0{,}020 \times \dfrac{0{,}48}{0{,}050} \approx 0{,}19$ N.
4. La bille n’est soumise qu’à son poids : $P = 0{,}020 \times 9{,}81 \approx 0{,}20$ N, vertical vers le bas. $\Delta \vec{v}$ est bien vertical vers le bas et les valeurs sont proches : la relation est vérifiée.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Un cycliste et son vélo ($m = 75$ kg) roulent en ligne droite sur une route horizontale à $5{,}0$ m·s⁻¹. Pendant $4{,}0$ s, la route exerce sur le vélo une force motrice de $60$ N. Les frottements valent $30$ N.
1. Représenter les forces sur un schéma, sans souci d’échelle.
2. Calculer la valeur de la somme des forces.
3. Calculer la variation de vitesse pendant ces $4{,}0$ s, puis la vitesse finale.
4. Quelle force motrice faut-il ensuite pour garder une vitesse constante, si les frottements valent maintenant $38$ N ?
5. Le cycliste transporte un enfant ($15$ kg). Avec les mêmes forces, la variation de vitesse est-elle plus grande ou plus petite ? Justifier.

::: corrige
1. Poids vers le bas et réaction de la route vers le haut, de même longueur ; force motrice vers l’avant ; frottements vers l’arrière, deux fois plus courts.
2. $60 - 30 = 30$ : $30$ N, vers l’avant.
3. $\Delta v = \dfrac{30 \times 4{,}0}{75} = 1{,}6$ m·s⁻¹. La vitesse finale est $6{,}6$ m·s⁻¹.
4. $38$ N : la somme des forces doit être nulle.
5. Plus petite : la masse est plus grande ($90$ kg), $\Delta v = \dfrac{30 \times 4{,}0}{90} \approx 1{,}3$ m·s⁻¹.
:::

#### Exercice Défi : prévoir la suite d’un mouvement {Approfondissement}
Un objet est lancé horizontalement à $3{,}0$ m·s⁻¹. Il n’est soumis qu’à son poids. On prend $g = 10$ N·kg⁻¹ et $\Delta t = 0{,}10$ s. À l’instant $t = 0$, il est à l’origine, et $\vec{v}_{0}\,(3{,}0\,;\,0)$ en m·s⁻¹ (axe vertical vers le haut).
1. Calculer les coordonnées de $\Delta \vec{v}$ pendant $\Delta t$.
2. En déduire les coordonnées de $\vec{v}_{1}$, $\vec{v}_{2}$ et $\vec{v}_{3}$.
3. En utilisant $\overrightarrow{M_{i}M_{i+1}} = \vec{v}_{i} \times \Delta t$, calculer les coordonnées des positions $M_{1}$, $M_{2}$, $M_{3}$ et $M_{4}$.
4. Placer ces points sur un graphique. Quelle est la forme de la trajectoire ?
5. Pourquoi la masse de l’objet n’est-elle pas donnée ?

::: corrige
1. $\Delta \vec{v} = \vec{g} \times \Delta t$ : $\Delta \vec{v}\,(0\,;\,-1{,}0)$, en m·s⁻¹.
2. $\vec{v}_{1}\,(3{,}0\,;\,-1{,}0)$, $\vec{v}_{2}\,(3{,}0\,;\,-2{,}0)$, $\vec{v}_{3}\,(3{,}0\,;\,-3{,}0)$.
3. En mètres : $M_{1}\,(0{,}30\,;\,0)$, $M_{2}\,(0{,}60\,;\,-0{,}10)$, $M_{3}\,(0{,}90\,;\,-0{,}30)$, $M_{4}\,(1{,}20\,;\,-0{,}60)$.
4. Une courbe de plus en plus inclinée vers le bas : une parabole (approchée).
5. Elle se simplifie : $m \times \dfrac{\Delta \vec{v}}{\Delta t} = m \times \vec{g}$.
:::
