---
titre: Modéliser une action par une force
niveau: 2de
matiere: physique-chimie
numero: 14
objectifs: Identifier les actions exercées sur un système | Représenter une force par un vecteur | Exploiter le principe des actions réciproques | Calculer une force de gravitation et un poids
---

## Le cours

### 1. Action et force

::: def
- Une **action mécanique** est exercée par un objet (l’acteur) sur le système étudié (le receveur). Elle peut mettre le système en mouvement, modifier son mouvement ou le déformer.
- Une action est **de contact** (support, fil, air) ou **à distance** (gravitation, action d’un aimant).
:::

::: def La force
On modélise une action par une **force**. C’est un **vecteur**, caractérisé par :
- sa **direction** ;
- son **sens** ;
- sa **norme**, en **newtons** (N).

La force exercée par A sur B se note $\vec{F}_{\text{A/B}}$. On la représente par une flèche qui part du point modélisant le système.
:::

::: methode Faire le bilan des forces
1. Choisir le système.
2. Chercher tous les objets **en contact** avec lui.
3. Chercher les actions **à distance** : à la surface de la Terre, il y a toujours le poids.
4. Représenter chaque force par un vecteur, en respectant l’échelle si elle est donnée.
:::

### 2. Le principe des actions réciproques

::: formule Troisième loi de Newton
Si A exerce sur B la force $\vec{F}_{\text{A/B}}$, alors B exerce sur A la force $\vec{F}_{\text{B/A}}$, telle que
$$\vec{F}_{\text{A/B}} = -\vec{F}_{\text{B/A}}$$
Ces deux forces ont la **même direction**, la **même norme** et des **sens opposés**, que les objets soient immobiles ou en mouvement.
:::

::: attention
Ces deux forces s’exercent sur des systèmes **différents** : elles ne se compensent pas.
:::

### 3. La force d’interaction gravitationnelle

::: formule La loi de la gravitation universelle
Deux corps A et B, de masses $m_{\text{A}}$ et $m_{\text{B}}$, dont les centres sont séparés d’une distance $d$, s’attirent. Soit $\vec{u}$ le vecteur de norme $1$, dirigé de A vers B :
$$\vec{F}_{\text{A/B}} = -G \times \dfrac{m_{\text{A}} \times m_{\text{B}}}{d^{2}}\,\vec{u}$$
Norme : $F = G \times \dfrac{m_{\text{A}} \times m_{\text{B}}}{d^{2}}$, avec les masses en kg, $d$ en m et $G = 6{,}67 \times 10^{-11}$ N·m²·kg⁻².
:::

<figure class="fig"><svg viewBox="0 0 460 156" width="460" height="156" font-family="Inter"><circle cx="80.0" cy="74.0" r="36.0" fill="#8FC1FF" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="370.0" cy="74.0" r="20.0" fill="#D9DCE5" stroke="#0A0F1F" stroke-width="1.7"/><line x1="80.0" y1="74.0" x2="173.0" y2="74.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="176.0,74.0 166.9,69.9 166.9,78.1" fill="#2F5BFF"/><circle cx="80.0" cy="74.0" r="3.0" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><text x="142.0" y="62.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">F<tspan dy="4" font-size="74%">B/A</tspan></text><path d="M141.0 49.0H153.0M149.5 46.0L153.0 49.0L149.5 52.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="370.0" y1="74.0" x2="277.0" y2="74.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="274.0,74.0 283.1,78.1 283.1,69.9" fill="#FF5A4E"/><circle cx="370.0" cy="74.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="276.0" y="62.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">F<tspan dy="4" font-size="74%">A/B</tspan></text><path d="M275.0 49.0H287.0M283.5 46.0L287.0 49.0L283.5 52.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="200.0" y1="116.0" x2="237.0" y2="116.0" stroke="#0A0F1F" stroke-width="2.6"/><polygon points="240.0,116.0 230.9,111.9 230.9,120.1" fill="#0A0F1F"/><circle cx="200.0" cy="116.0" r="3.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="246.0" y="121.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">u</text><path d="M245.0 108.0H257.0M253.5 105.0L257.0 108.0L253.5 111.0" fill="none" stroke="#0A0F1F" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="80.0" y="132.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="370.0" y="132.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text></svg><figcaption>Le signe « − » signifie que la force exercée par A sur B est dirigée vers A : elle est attractive.</figcaption></figure>


### 4. Le poids

::: formule
Le **poids** d’un objet de masse $m$ est
$$\vec{P} = m \times \vec{g}$$
$\vec{g}$ est l’**intensité de la pesanteur** : vertical, vers le bas. Sur Terre, $g = 9{,}81$ N·kg⁻¹.
- direction : verticale ;
- sens : vers le bas ;
- norme : $P = m \times g$ ($P$ en N, $m$ en kg).
:::

::: prop Poids et gravitation
À la surface d’une planète de masse $M$ et de rayon $R$, le poids est à peu près égal à la force de gravitation exercée par la planète :
$$g = G \times \dfrac{M}{R^{2}}$$
:::

### 5. La force exercée par un support ou par un fil

::: prop
- La force exercée par un **support** (sans frottement) est **perpendiculaire** au support et dirigée vers le système. On l’appelle souvent la **réaction** du support, $\vec{R}$.
- La force exercée par un **fil** tendu a la **direction du fil** ; elle est dirigée du système vers le fil. On l’appelle la **tension** du fil, $\vec{T}$.
:::

<figure class="fig"><svg viewBox="0 0 480 170" width="480" height="170" font-family="Inter"><line x1="16.0" y1="100.0" x2="150.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="100.0" x2="18.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><line x1="33.0" y1="100.0" x2="27.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><line x1="42.0" y1="100.0" x2="36.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><line x1="51.0" y1="100.0" x2="45.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><line x1="60.0" y1="100.0" x2="54.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><line x1="69.0" y1="100.0" x2="63.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><line x1="78.0" y1="100.0" x2="72.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><line x1="87.0" y1="100.0" x2="81.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><line x1="96.0" y1="100.0" x2="90.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><line x1="105.0" y1="100.0" x2="99.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><line x1="114.0" y1="100.0" x2="108.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><line x1="123.0" y1="100.0" x2="117.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><line x1="132.0" y1="100.0" x2="126.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><line x1="141.0" y1="100.0" x2="135.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><line x1="150.0" y1="100.0" x2="144.0" y2="107.0" stroke="#0A0F1F" stroke-width="1"/><rect x="60.0" y="64.0" width="50.0" height="36.0" fill="#FFE9B8" stroke="#0A0F1F" stroke-width="1.7"/><line x1="85.0" y1="82.0" x2="85.0" y2="135.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="85.0,138.0 89.1,128.9 80.9,128.9" fill="#2F5BFF"/><circle cx="85.0" cy="82.0" r="3.0" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><text x="93.0" y="138.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">P</text><path d="M92.0 125.0H104.0M100.5 122.0L104.0 125.0L100.5 128.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="85.0" y1="82.0" x2="85.0" y2="29.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="85.0,26.0 80.9,35.1 89.1,35.1" fill="#FF5A4E"/><circle cx="85.0" cy="82.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="93.0" y="36.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">R</text><path d="M92.0 23.0H104.0M100.5 20.0L104.0 23.0L100.5 26.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="200.0" y1="20.0" x2="280.0" y2="20.0" stroke="#0A0F1F" stroke-width="3"/><line x1="240.0" y1="20.0" x2="240.0" y2="76.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="240.0" cy="88.0" r="12.0" fill="#FFE9B8" stroke="#0A0F1F" stroke-width="1.7"/><line x1="240.0" y1="88.0" x2="240.0" y2="137.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="240.0,140.0 244.1,130.9 235.9,130.9" fill="#2F5BFF"/><circle cx="240.0" cy="88.0" r="3.0" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><text x="248.0" y="140.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">P</text><path d="M247.0 127.0H259.0M255.5 124.0L259.0 127.0L255.5 130.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="240.0" y1="88.0" x2="240.0" y2="39.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="240.0,36.0 235.9,45.1 244.1,45.1" fill="#FF5A4E"/><circle cx="240.0" cy="88.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="248.0" y="46.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">T</text><path d="M247.0 33.0H259.0M255.5 30.0L259.0 33.0L255.5 36.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="320.0" y1="120.0" x2="460.0" y2="60.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="320.0" y1="120.0" x2="460.0" y2="120.0" stroke="#0A0F1F" stroke-width="1.2"/><polygon points="366,100 402,85 392,61 356,76" fill="#FFE9B8" stroke="#0A0F1F" stroke-width="1.7"/><line x1="379.0" y1="81.0" x2="379.0" y2="138.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="379.0,141.0 383.1,131.9 374.9,131.9" fill="#2F5BFF"/><circle cx="379.0" cy="81.0" r="3.0" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><text x="387.0" y="141.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">P</text><path d="M386.0 128.0H398.0M394.5 125.0L398.0 128.0L394.5 131.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="379.0" y1="81.0" x2="359.2" y2="34.8" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="358.0,32.0 357.8,42.0 365.3,38.8" fill="#FF5A4E"/><circle cx="379.0" cy="81.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="366.0" y="40.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">R</text><path d="M365.0 27.0H377.0M373.5 24.0L377.0 27.0L373.5 30.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="85.0" y="164.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">support horizontal</text><text x="240.0" y="164.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">fil</text><text x="390.0" y="164.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">plan incliné</text></svg></figure>


::: prop À l’équilibre
Un système **immobile** soumis à deux forces : elles ont la même direction, la même norme et des sens opposés. Pour un livre posé sur une table, $\vec{R} = -\vec{P}$.
:::

## Exercices

*Données : $g = 9{,}81$ N·kg⁻¹ ; $G = 6{,}67 \times 10^{-11}$ N·m²·kg⁻².*

### Niveau 1 · Connaître

#### Exercice Contact ou distance ? {Échauffement}
Dire si l’action est de contact ou à distance.
1. l’action de la Terre sur la Lune
2. l’action d’une raquette sur une balle
3. l’action de l’air sur un parachute
4. l’action d’un aimant sur un clou placé à $2$ cm

::: corrige
1. À distance.
2. De contact.
3. De contact.
4. À distance.
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. La Terre attire la Lune plus fort que la Lune n’attire la Terre.
2. Le poids est vertical et dirigé vers le bas.
3. La force exercée par un support sans frottement est toujours verticale.
4. Le kilogramme est l’unité de poids.

::: corrige
1. **Faux.** Les deux forces ont la **même norme** (actions réciproques).
2. **Vrai.**
3. **Faux.** Elle est **perpendiculaire au support** : sur un plan incliné, elle n’est pas verticale.
4. **Faux.** C’est l’unité de **masse** ; le poids s’exprime en **newtons**.
:::

#### Exercice Bilan des forces {Échauffement}
Faire la liste des forces exercées sur le système.
1. un livre posé sur une table
2. une lampe suspendue à un fil
3. une balle en chute, si on néglige l’action de l’air
4. un parachutiste qui descend, parachute ouvert (système : parachutiste et parachute)

::: corrige
1. Son poids et la force exercée par la table.
2. Son poids et la force exercée par le fil.
3. Son poids seulement.
4. Son poids et la force exercée par l’air.
:::

#### Exercice Calculer un poids {Échauffement}
1. Calculer le poids d’un sac de $8{,}0$ kg. Arrondir à l’unité.
2. Calculer le poids d’une pomme de $150$ g. Arrondir au centième.
3. Un objet a un poids de $49$ N. Calculer sa masse. Arrondir au dixième.

::: corrige
1. $8{,}0 \times 9{,}81 = 78{,}48$ : environ $78$ N.
2. $0{,}150 \times 9{,}81 = 1{,}4715$ : environ $1{,}47$ N.
3. $m = \dfrac{P}{g} = \dfrac{49}{9{,}81} \approx 5{,}0$ : environ $5{,}0$ kg.
:::

### Niveau 2 · Représenter des forces

#### Exercice Lire des vecteurs {Échauffement}
Un carreau représente $2$ N.

<figure class="fig"><svg viewBox="0 0 398 156" width="398" height="156" font-family="Inter"><line x1="12.0" y1="144.0" x2="12.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="34.0" y1="144.0" x2="34.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="56.0" y1="144.0" x2="56.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="78.0" y1="144.0" x2="78.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="100.0" y1="144.0" x2="100.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="122.0" y1="144.0" x2="122.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="144.0" y1="144.0" x2="144.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="166.0" y1="144.0" x2="166.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="188.0" y1="144.0" x2="188.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="210.0" y1="144.0" x2="210.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="232.0" y1="144.0" x2="232.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="254.0" y1="144.0" x2="254.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="276.0" y1="144.0" x2="276.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="298.0" y1="144.0" x2="298.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="320.0" y1="144.0" x2="320.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="342.0" y1="144.0" x2="342.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="364.0" y1="144.0" x2="364.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="386.0" y1="144.0" x2="386.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="144.0" x2="386.0" y2="144.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="122.0" x2="386.0" y2="122.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="100.0" x2="386.0" y2="100.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="78.0" x2="386.0" y2="78.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="56.0" x2="386.0" y2="56.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="34.0" x2="386.0" y2="34.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="12.0" x2="386.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="34.0" y1="34.0" x2="141.0" y2="34.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="144.0,34.0 134.9,29.9 134.9,38.1" fill="#FF5A4E"/><text x="150.0" y="39.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">F<tspan dy="4" font-size="74%">1</tspan></text><path d="M149.0 26.0H161.0M157.5 23.0L161.0 26.0L157.5 29.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="210.0" y1="122.0" x2="210.0" y2="37.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="210.0,34.0 205.9,43.1 214.1,43.1" fill="#2F5BFF"/><text x="218.0" y="42.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">F<tspan dy="4" font-size="74%">2</tspan></text><path d="M217.0 29.0H229.0M225.5 26.0L229.0 29.0L225.5 32.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="276.0" y1="34.0" x2="340.2" y2="119.6" stroke="#0E8F70" stroke-width="2.6"/><polygon points="342.0,122.0 339.8,112.2 333.3,117.1" fill="#0E8F70"/><text x="348.0" y="122.0" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">F<tspan dy="4" font-size="74%">3</tspan></text><path d="M347.0 109.0H359.0M355.5 106.0L359.0 109.0L355.5 112.0" fill="none" stroke="#0E8F70" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. Donner la direction, le sens et la norme de $\vec{F}_{1}$ et de $\vec{F}_{2}$.
2. Calculer la norme de $\vec{F}_{3}$.
3. Quelle force a la plus petite norme ?

::: corrige
1. $\vec{F}_{1}$ : horizontale, vers la droite, $5 \times 2 = 10$ N. $\vec{F}_{2}$ : verticale, vers le haut, $4 \times 2 = 8$ N.
2. $\sqrt{3^{2} + 4^{2}} = 5$ carreaux, soit $5 \times 2 = 10$ N.
3. $\vec{F}_{2}$, avec $8$ N.
:::

#### Exercice Une caisse sur le sol
Une caisse de $20$ kg est immobile sur un sol horizontal.
1. Calculer son poids. Arrondir à la dizaine.
2. Quelle est la norme de la force exercée par le sol sur la caisse ?
3. Représenter les deux forces à l’échelle $1$ cm pour $100$ N, à partir du point qui modélise la caisse.
4. Quelle force la caisse exerce-t-elle sur le sol ? Donner sa norme et son sens.

::: corrige
1. $20 \times 9{,}81 = 196{,}2$ : environ $200$ N.
2. $200$ N environ : la caisse est immobile, la réaction du sol est opposée au poids.
3. Chaque flèche mesure $\dfrac{200}{100} = 2$ cm : l’une est verticale vers le bas ($\vec{P}$), l’autre est verticale vers le haut ($\vec{R}$).
4. D’après le principe des actions réciproques : environ $200$ N, vers le bas.
:::

#### Exercice Actions réciproques
Un patineur A de $80$ kg pousse une patineuse B de $50$ kg avec une force de $120$ N, horizontale, vers la droite.
1. Donner les caractéristiques de la force exercée par B sur A.
2. Dans quel sens A part-il ?
3. Un élève dit : « Les deux forces se compensent, donc personne ne bouge. » Expliquer son erreur.

::: corrige
1. Horizontale, vers la gauche, $120$ N.
2. Vers la gauche.
3. Les deux forces s’exercent sur deux systèmes différents : l’une sur A, l’autre sur B. Elles ne peuvent pas se compenser.
:::

#### Exercice Sur un plan incliné
Un palet est posé sur une piste inclinée très glissante (frottements négligés).

<figure class="fig"><svg viewBox="0 0 330 140" width="330" height="140" font-family="Inter"><line x1="20.0" y1="120.0" x2="310.0" y2="120.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="20.0" y1="120.0" x2="310.0" y2="36.0" stroke="#0A0F1F" stroke-width="2"/><polygon points="140,85 188,71 183,54 135,68" fill="#FFE9B8" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="161.0" cy="69.0" r="3.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg></figure>


1. Quelles forces s’exercent sur le palet ?
2. Donner la direction et le sens de chacune.
3. Ces deux forces peuvent-elles se compenser ? Justifier.
4. Que va faire le palet, lâché sans vitesse ?

::: corrige
1. Son poids et la force exercée par la piste.
2. Poids : vertical, vers le bas. Force de la piste : perpendiculaire à la piste, vers le haut (de la piste vers le palet).
3. Non : elles n’ont pas la même direction.
4. Il descend le long de la piste.
:::

### Niveau 3 · Gravitation

#### Exercice La Terre et la Lune {Échauffement}
Masse de la Terre : $5{,}97 \times 10^{24}$ kg. Masse de la Lune : $7{,}35 \times 10^{22}$ kg. Distance entre leurs centres : $3{,}84 \times 10^{8}$ m.
1. Calculer la norme de la force exercée par la Terre sur la Lune, avec trois chiffres significatifs.
2. Donner la norme et le sens de la force exercée par la Lune sur la Terre.
3. Représenter les deux forces sur un schéma, sans souci d’échelle.

::: corrige
1. $6{,}67 \times 10^{-11} \times \dfrac{5{,}97 \times 10^{24} \times 7{,}35 \times 10^{22}}{(3{,}84 \times 10^{8})^{2}} \approx 1{,}98 \times 10^{20}$ : environ $1{,}98 \times 10^{20}$ N.
2. La même norme, environ $1{,}98 \times 10^{20}$ N, dirigée de la Terre vers la Lune.
3. Les deux flèches ont la même longueur et des sens opposés :

<figure class="fig"><svg viewBox="0 0 420 120" width="420" height="120" font-family="Inter"><circle cx="70.0" cy="54.0" r="32.0" fill="#8FC1FF" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="340.0" cy="54.0" r="15.0" fill="#D9DCE5" stroke="#0A0F1F" stroke-width="1.7"/><line x1="70.0" y1="54.0" x2="157.0" y2="54.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="160.0,54.0 150.9,49.9 150.9,58.1" fill="#2F5BFF"/><circle cx="70.0" cy="54.0" r="3.0" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><text x="124.0" y="42.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">F<tspan dy="4" font-size="74%">L/T</tspan></text><path d="M123.0 29.0H135.0M131.5 26.0L135.0 29.0L131.5 32.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="340.0" y1="54.0" x2="253.0" y2="54.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="250.0,54.0 259.1,58.1 259.1,49.9" fill="#FF5A4E"/><circle cx="340.0" cy="54.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="252.0" y="42.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">F<tspan dy="4" font-size="74%">T/L</tspan></text><path d="M251.0 29.0H263.0M259.5 26.0L263.0 29.0L259.5 32.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="70.0" y="106.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">Terre (T)</text><text x="340.0" y="106.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="700">Lune (L)</text></svg></figure>

:::

#### Exercice Retrouver $g$
Le rayon de la Terre est $6{,}37 \times 10^{6}$ m et sa masse est $5{,}97 \times 10^{24}$ kg.
1. Calculer la norme de la force de gravitation exercée par la Terre sur une personne de $60$ kg placée à sa surface. Arrondir à l’unité.
2. Calculer le poids de cette personne avec $g$. Arrondir à l’unité.
3. Comparer les deux résultats.

::: corrige
1. $6{,}67 \times 10^{-11} \times \dfrac{5{,}97 \times 10^{24} \times 60}{(6{,}37 \times 10^{6})^{2}} \approx 589$ : environ $589$ N.
2. $60 \times 9{,}81 = 588{,}6$ : environ $589$ N.
3. Ils sont égaux : le poids est à peu près la force de gravitation exercée par la Terre.
:::

#### Exercice Quand la distance change
Deux corps s’attirent avec une force de norme $F$. Dire par combien $F$ est multipliée ou divisée.
1. On double la masse de l’un des corps.
2. On double la distance.
3. On triple la distance.
4. On double les deux masses et la distance.

::: corrige
1. Elle est multipliée par $2$.
2. Elle est divisée par $2^{2} = 4$.
3. Elle est divisée par $3^{2} = 9$.
4. $\dfrac{2 \times 2}{2^{2}} = 1$ : elle ne change pas.
:::

### Niveau 4 · Problèmes

#### Exercice Marcher sur Mars
Mars a une masse de $6{,}42 \times 10^{23}$ kg et un rayon de $3{,}39 \times 10^{6}$ m. Un robot a une masse de $1\,025$ kg.
1. Calculer l’intensité de la pesanteur à la surface de Mars. Arrondir au centième.
2. Quelle est la masse du robot sur Mars ?
3. Calculer son poids sur Terre et sur Mars. Arrondir à la dizaine.
4. Calculer le quotient des deux poids. Arrondir au dixième.

::: corrige
1. $g_{\text{M}} = 6{,}67 \times 10^{-11} \times \dfrac{6{,}42 \times 10^{23}}{(3{,}39 \times 10^{6})^{2}} \approx 3{,}73$ : environ $3{,}73$ N·kg⁻¹.
2. $1\,025$ kg : la masse ne change pas.
3. Terre : $1\,025 \times 9{,}81 \approx 10\,055$, soit environ $10\,060$ N. Mars : $1\,025 \times 3{,}73 \approx 3\,823$, soit environ $3\,820$ N.
4. $\dfrac{10\,060}{3\,820} \approx 2{,}6$ : il est environ $2{,}6$ fois plus lourd sur Terre.
:::

#### Exercice Un tableau accroché
Un tableau de $3{,}0$ kg est accroché à un mur par un fil vertical.
1. Faire le bilan des forces exercées sur le tableau (on néglige l’action du mur).
2. Calculer la norme de chacune. Arrondir à l’unité.
3. Représenter ces forces à l’échelle $1$ cm pour $10$ N : quelle est la longueur de chaque flèche ? Arrondir au dixième.
4. Le fil casse si la force dépasse $50$ N. Quelle masse maximale peut-il porter ? Arrondir au dixième.

::: corrige
1. Son poids $\vec{P}$ et la tension du fil $\vec{T}$.
2. $P = 3{,}0 \times 9{,}81 = 29{,}43$, soit environ $29$ N. Le tableau est immobile, donc $T = P$, environ $29$ N.
3. $\dfrac{29}{10} = 2{,}9$ : $2{,}9$ cm. $\vec{P}$ est vers le bas, $\vec{T}$ vers le haut.
4. $\dfrac{50}{9{,}81} \approx 5{,}1$ : environ $5{,}1$ kg.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Une boule de $600$ g est suspendue à un fil vertical. Elle est immobile.
1. Quelles sont les trois caractéristiques d’une force ?
2. Faire le bilan des forces exercées sur la boule. Préciser si l’action est de contact ou à distance.
3. Calculer le poids de la boule. Arrondir au dixième.
4. En déduire la norme de la force exercée par le fil. Justifier.
5. Donner les caractéristiques de la force exercée par la boule sur le fil.

::: corrige
1. Sa direction, son sens et sa norme.
2. Le poids (à distance) et la force exercée par le fil (de contact).
3. $0{,}600 \times 9{,}81 = 5{,}886$ : environ $5{,}9$ N.
4. $5{,}9$ N : la boule est immobile, les deux forces sont opposées et de même norme.
5. D’après le principe des actions réciproques : verticale, vers le bas, environ $5{,}9$ N.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Le télescope Hubble, de masse $1{,}1 \times 10^{4}$ kg, tourne autour de la Terre à $6{,}9 \times 10^{6}$ m de son centre. Masse de la Terre : $5{,}97 \times 10^{24}$ kg.
1. Quelle force s’exerce sur le télescope ? Est-ce une action de contact ?
2. Écrire l’expression vectorielle de cette force. Définir le vecteur $\vec{u}$ utilisé.
3. Calculer sa norme, avec deux chiffres significatifs.
4. Faire un schéma et représenter la force, sans souci d’échelle.
5. Le télescope attire-t-il la Terre ? Avec quelle force ?

::: corrige
1. La force de gravitation exercée par la Terre : c’est une action à distance.
2. $\vec{F}_{\text{T/H}} = -G \times \dfrac{m_{\text{T}} \times m_{\text{H}}}{d^{2}}\,\vec{u}$, où $\vec{u}$ est le vecteur de norme $1$ dirigé de la Terre vers le télescope.
3. $6{,}67 \times 10^{-11} \times \dfrac{5{,}97 \times 10^{24} \times 1{,}1 \times 10^{4}}{(6{,}9 \times 10^{6})^{2}} \approx 9{,}2 \times 10^{4}$ : environ $9{,}2 \times 10^{4}$ N.
4. On trace une flèche qui part du télescope et se dirige vers le centre de la Terre.
5. Oui : avec une force de même norme, environ $9{,}2 \times 10^{4}$ N, de même direction et de sens opposé.
:::

#### Exercice Défi : le point d’équilibre {Approfondissement}
Sur la droite qui joint la Terre et la Lune, il existe un point où les forces de gravitation exercées par la Terre et par la Lune sur un objet ont la même norme. La Terre est $81$ fois plus lourde que la Lune. On note $x$ la distance entre l’objet et la Terre, $y$ la distance entre l’objet et la Lune ; $x + y = 3{,}84 \times 10^{8}$ m.
1. Écrire l’égalité des deux forces. Montrer que $\dfrac{81}{x^{2}} = \dfrac{1}{y^{2}}$.
2. En déduire que $x = 9y$.
3. Calculer $y$, puis $x$.

::: corrige
1. $G \times \dfrac{m_{\text{T}} \times m}{x^{2}} = G \times \dfrac{m_{\text{L}} \times m}{y^{2}}$ avec $m_{\text{T}} = 81\,m_{\text{L}}$. On simplifie par $G$, $m$ et $m_{\text{L}}$ : $\dfrac{81}{x^{2}} = \dfrac{1}{y^{2}}$.
2. $x^{2} = 81y^{2}$ et les distances sont positives, donc $x = 9y$.
3. $9y + y = 10y = 3{,}84 \times 10^{8}$, donc $y = 3{,}84 \times 10^{7}$ m et $x = 9 \times 3{,}84 \times 10^{7} \approx 3{,}46 \times 10^{8}$ m.
:::
