---
titre: Le principe d’inertie
niveau: 2de
matiere: physique-chimie
numero: 15
objectifs: Énoncer le principe d’inertie et sa contraposée | Déduire des forces à partir d’un mouvement | Prévoir un mouvement à partir des forces | Étudier une chute libre verticale
---

## Le cours

### 1. Le principe d’inertie

::: def
- Le **point matériel** est un point auquel on associe toute la masse du système.
- Des forces **se compensent** quand leur somme est nulle : $\sum \vec{F} = \vec{0}$.
:::

::: formule Principe d’inertie (première loi de Newton)
Dans le référentiel terrestre, si les forces exercées sur un point matériel **se compensent**, alors ce point est **immobile** ou en mouvement **rectiligne uniforme**. Réciproquement, s’il est immobile ou en mouvement rectiligne uniforme, alors les forces se compensent.
$$\sum \vec{F} = \vec{0} \iff \vec{v} \text{ est constant}$$
:::

::: attention Une idée fausse
Il ne faut **pas** de force pour maintenir un mouvement rectiligne uniforme. Un palet lancé sur une glace parfaite continuerait tout droit, à vitesse constante. S’il s’arrête, c’est à cause des **frottements**.
:::

### 2. La contraposée

::: formule Contraposée du principe d’inertie
Si le vecteur vitesse **varie** (en direction, en sens ou en norme), alors les forces **ne se compensent pas**. Réciproquement, si elles ne se compensent pas, le vecteur vitesse varie.
:::

| Mouvement | Vecteur vitesse | Forces |
|---|---|---|
| Immobile | nul | se compensent |
| Rectiligne uniforme | constant | se compensent |
| Rectiligne accéléré ou ralenti | la norme varie | ne se compensent pas |
| Circulaire uniforme | la direction varie | ne se compensent pas |

### 3. Variation du vecteur vitesse et somme des forces

::: def
Entre deux instants voisins, la **variation du vecteur vitesse** est
$$\Delta \vec{v} = \vec{v}_{i+1} - \vec{v}_{i}$$
:::

::: prop
Le vecteur $\Delta \vec{v}$ a la **même direction** et le **même sens** que la somme des forces $\sum \vec{F}$ exercées sur le système.
:::

::: exemple
Une voiture freine en ligne droite : $\Delta \vec{v}$ est dirigé vers l’**arrière**, donc la somme des forces aussi.
:::

### 4. La chute libre verticale

::: def
Un système est en **chute libre** s’il n’est soumis qu’à son **poids**.
:::

::: prop
Le poids n’est compensé par aucune force : le vecteur vitesse varie. $\Delta \vec{v}$ est **vertical**, vers le **bas**, comme le poids.
- **Sans vitesse initiale** : l’objet descend, son mouvement est rectiligne **accéléré**.
- **Lancé vers le haut** : il monte en **ralentissant**, sa vitesse s’annule, puis il redescend en **accélérant**.
:::

<figure class="fig"><svg viewBox="0 0 470 248" width="470" height="248" font-family="Inter"><circle cx="70.0" cy="22.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="70.0" cy="34.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="70.0" cy="70.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="70.0" cy="130.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="70.0" cy="214.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><line x1="70.0" y1="34.0" x2="70.0" y2="57.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="70.0,60.0 74.1,50.9 65.9,50.9" fill="#2F5BFF"/><circle cx="70.0" cy="34.0" r="3.0" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><text x="80.0" y="58.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">1</tspan></text><path d="M79.0 45.0H91.0M87.5 42.0L91.0 45.0L87.5 48.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="70.0" y1="70.0" x2="70.0" y2="111.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="70.0,114.0 74.1,104.9 65.9,104.9" fill="#2F5BFF"/><circle cx="70.0" cy="70.0" r="3.0" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><text x="80.0" y="110.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">2</tspan></text><path d="M79.0 97.0H91.0M87.5 94.0L91.0 97.0L87.5 100.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="70.0" y1="130.0" x2="70.0" y2="189.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="70.0,192.0 74.1,182.9 65.9,182.9" fill="#2F5BFF"/><circle cx="70.0" cy="130.0" r="3.0" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><text x="80.0" y="188.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">3</tspan></text><path d="M79.0 175.0H91.0M87.5 172.0L91.0 175.0L87.5 178.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="150.0" y1="90.0" x2="150.0" y2="131.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="150.0,134.0 154.1,124.9 145.9,124.9" fill="#FF5A4E"/><circle cx="150.0" cy="90.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="160.0" y="130.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">P</text><path d="M159.0 117.0H171.0M167.5 114.0L171.0 117.0L167.5 120.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="110.0" y="242.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">lâché sans vitesse</text><circle cx="330.0" cy="214.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="330.0" cy="130.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="330.0" cy="70.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="330.0" cy="34.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="330.0" cy="22.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><line x1="330.0" y1="214.0" x2="330.0" y2="155.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="330.0,152.0 325.9,161.1 334.1,161.1" fill="#2F5BFF"/><circle cx="330.0" cy="214.0" r="3.0" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><text x="340.0" y="164.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">0</tspan></text><path d="M339.0 151.0H351.0M347.5 148.0L351.0 151.0L347.5 154.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="330.0" y1="130.0" x2="330.0" y2="89.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="330.0,86.0 325.9,95.1 334.1,95.1" fill="#2F5BFF"/><circle cx="330.0" cy="130.0" r="3.0" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><text x="340.0" y="98.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">1</tspan></text><path d="M339.0 85.0H351.0M347.5 82.0L351.0 85.0L347.5 88.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="330.0" y1="70.0" x2="330.0" y2="47.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="330.0,44.0 325.9,53.1 334.1,53.1" fill="#2F5BFF"/><circle cx="330.0" cy="70.0" r="3.0" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><text x="340.0" y="56.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">2</tspan></text><path d="M339.0 43.0H351.0M347.5 40.0L351.0 43.0L347.5 46.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="410.0" y1="90.0" x2="410.0" y2="131.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="410.0,134.0 414.1,124.9 405.9,124.9" fill="#FF5A4E"/><circle cx="410.0" cy="90.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="420.0" y="130.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">P</text><path d="M419.0 117.0H431.0M427.5 114.0L431.0 117.0L427.5 120.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="370.0" y="242.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">lancé vers le haut</text></svg></figure>


::: histoire
Sur la Lune, il n’y a pas d’air : en $1971$, l’astronaute David Scott a lâché un marteau et une plume. Ils ont touché le sol en même temps. En chute libre, le mouvement ne dépend pas de la masse.
:::

## Exercices

*On néglige l’action de l’air sauf si l’énoncé en parle. $g = 9{,}81$ N·kg⁻¹.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Si les forces se compensent, le système est immobile ou en mouvement …
2. Si le vecteur vitesse varie, les forces …
3. Un système en chute libre n’est soumis qu’à son …
4. $\Delta \vec{v}$ a la même direction et le même sens que la … des forces.

::: corrige
1. rectiligne uniforme
2. ne se compensent pas
3. poids
4. somme
:::

#### Exercice Se compensent ou non ? {Échauffement}
Dire si les forces exercées sur le système se compensent. Justifier.
1. un livre immobile sur une étagère
2. une voiture qui roule tout droit à $90$ km·h⁻¹ constants
3. une voiture qui prend un virage à vitesse constante
4. un skieur qui descend tout droit, de plus en plus vite
5. un ascenseur qui monte à vitesse constante

::: corrige
1. Oui : il est immobile.
2. Oui : le mouvement est rectiligne uniforme.
3. Non : la direction du vecteur vitesse change.
4. Non : la norme du vecteur vitesse augmente.
5. Oui : le mouvement est rectiligne uniforme.
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Un objet en mouvement est forcément soumis à des forces qui ne se compensent pas.
2. Si un objet est immobile, aucune force ne s’exerce sur lui.
3. Dans un mouvement circulaire uniforme, les forces ne se compensent pas.
4. Au sommet de sa trajectoire, une balle lancée verticalement n’est soumise à aucune force.

::: corrige
1. **Faux.** Si le mouvement est rectiligne uniforme, elles **se compensent**.
2. **Faux.** Des forces peuvent s’exercer, mais elles **se compensent**.
3. **Vrai** : la direction du vecteur vitesse varie.
4. **Faux.** Elle est toujours soumise à son **poids**.
:::

### Niveau 2 · Du mouvement aux forces

#### Exercice Un palet sur la glace {Échauffement}
Un palet de $160$ g glisse en ligne droite à vitesse constante sur une glace parfaitement lisse.
1. Faire le bilan des forces.
2. Que peut-on dire de ces forces ? Justifier.
3. Calculer la norme de chacune. Arrondir au centième.
4. Y a-t-il une force dirigée dans le sens du mouvement ?

::: corrige
1. Son poids $\vec{P}$ et la réaction de la glace $\vec{R}$.
2. Elles se compensent, car le mouvement est rectiligne uniforme.
3. $P = 0{,}160 \times 9{,}81 \approx 1{,}57$, soit environ $1{,}57$ N, et $R = P$.
4. Non : aucune force n’est nécessaire pour maintenir ce mouvement.
:::

#### Exercice Le parachutiste
Un parachutiste et son équipement ont une masse de $90$ kg. Parachute ouvert, il descend verticalement à vitesse constante.
1. Faire le bilan des forces exercées sur l’ensemble.
2. Calculer le poids. Arrondir à l’unité.
3. En déduire la norme de la force exercée par l’air. Justifier.
4. Juste après le saut, avant l’ouverture, sa vitesse augmente. La force exercée par l’air est-elle alors plus grande ou plus petite que le poids ?

::: corrige
1. Le poids et la force exercée par l’air.
2. $90 \times 9{,}81 = 882{,}9$ : environ $883$ N.
3. Environ $883$ N : le mouvement est rectiligne uniforme, les forces se compensent.
4. Plus petite : la vitesse augmente vers le bas, donc la somme des forces est dirigée vers le bas.
:::

#### Exercice Tirer un traîneau
Un traîneau est tiré horizontalement sur un sol horizontal, tout droit, à vitesse constante. La force de traction est $150$ N. Le traîneau pèse $400$ N.
1. Citer les quatre forces exercées sur le traîneau (on compte les frottements à part).
2. Quelles forces se compensent deux à deux ?
3. Donner la norme de chaque force.
4. On tire avec une force de $200$ N, sans que les frottements changent. Que devient le mouvement ?

::: corrige
1. Le poids, la réaction verticale du sol, la traction et les frottements.
2. Le poids et la réaction du sol ; la traction et les frottements.
3. Poids et réaction : $400$ N chacun. Traction et frottements : $150$ N chacun.
4. Les forces ne se compensent plus : le mouvement devient accéléré.
:::

#### Exercice La ceinture de sécurité
Un bus roule tout droit à vitesse constante. Le chauffeur freine brusquement. Un passager debout, qui ne se tient pas, est projeté vers l’avant.
1. Quel est le mouvement du passager par rapport au sol juste avant le freinage ?
2. On suppose que le sol du bus n’exerce presque pas de frottement sur ses chaussures. Que devient son mouvement par rapport au sol au début du freinage ?
3. Expliquer pourquoi il semble projeté vers l’avant du bus.
4. Quel est le rôle d’une ceinture de sécurité ?

::: corrige
1. Rectiligne uniforme.
2. Les forces qui s’exercent sur lui se compensent encore : il continue tout droit, à la même vitesse.
3. Le bus ralentit, mais pas lui : il avance donc par rapport au bus.
4. Elle exerce une force dirigée vers l’arrière, qui fait ralentir le passager en même temps que le véhicule.
:::

### Niveau 3 · Variation du vecteur vitesse

#### Exercice Le sens de $\Delta \vec{v}$ {Échauffement}
Un mobile se déplace sur un axe horizontal orienté vers la droite. Pour chaque cas, donner la norme et le sens de $\Delta \vec{v}$, puis le sens de la somme des forces.
1. La vitesse passe de $2$ m·s⁻¹ à $5$ m·s⁻¹, vers la droite.
2. La vitesse passe de $6$ m·s⁻¹ à $1$ m·s⁻¹, vers la droite.
3. La vitesse passe de $3$ m·s⁻¹ vers la droite à $3$ m·s⁻¹ vers la gauche.

::: corrige
1. $5 - 2 = 3$ : $3$ m·s⁻¹, vers la droite. La somme des forces est vers la droite.
2. $1 - 6 = -5$ : $5$ m·s⁻¹, vers la gauche. La somme des forces est vers la gauche.
3. $-3 - 3 = -6$ : $6$ m·s⁻¹, vers la gauche. La somme des forces est vers la gauche.
:::

#### Exercice Une chute libre {Échauffement}
On lâche une bille sans vitesse. On relève la distance parcourue $z$ toutes les $0{,}10$ s.

| Position | $M_{0}$ | $M_{1}$ | $M_{2}$ | $M_{3}$ | $M_{4}$ |
|---|---|---|---|---|---|
| $z$ (m) | $0$ | $0{,}049$ | $0{,}196$ | $0{,}441$ | $0{,}784$ |

1. Calculer les vitesses $v_{0}$, $v_{1}$, $v_{2}$ et $v_{3}$, avec $v_{i} = \dfrac{M_{i}M_{i+1}}{\Delta t}$.
2. Le mouvement est-il uniforme ? Que peut-on en déduire sur les forces ?
3. Calculer la norme de $\Delta \vec{v}$ entre deux instants successifs. Que remarque-t-on ?
4. Donner la direction et le sens de $\Delta \vec{v}$. Quelle force en est la cause ?

::: corrige
1. $v_{0} = \dfrac{0{,}049}{0{,}10} = 0{,}49$ ; $v_{1} = \dfrac{0{,}196 - 0{,}049}{0{,}10} = 1{,}47$ ; $v_{2} = \dfrac{0{,}441 - 0{,}196}{0{,}10} = 2{,}45$ ; $v_{3} = \dfrac{0{,}784 - 0{,}441}{0{,}10} = 3{,}43$. Les vitesses sont en m·s⁻¹.
2. Non, la vitesse augmente : les forces ne se compensent pas.
3. $1{,}47 - 0{,}49 = 0{,}98$ ; $2{,}45 - 1{,}47 = 0{,}98$ ; $3{,}43 - 2{,}45 = 0{,}98$. Elle est constante : $0{,}98$ m·s⁻¹.
4. $\Delta \vec{v}$ est vertical, vers le bas. La cause est le poids.
:::

#### Exercice Lancer vers le haut
Une balle est lancée verticalement vers le haut. Voici sa vitesse sur un axe vertical orienté vers le haut.

| $t$ (s) | $0$ | $0{,}10$ | $0{,}20$ | $0{,}30$ | $0{,}40$ | $0{,}50$ |
|---|---|---|---|---|---|---|
| $v_{z}$ (m·s⁻¹) | $2{,}94$ | $1{,}96$ | $0{,}98$ | $0$ | $-0{,}98$ | $-1{,}96$ |

1. À quel instant la balle est-elle au point le plus haut ?
2. Que signifie une valeur négative de $v_{z}$ ?
3. Calculer la variation de $v_{z}$ entre deux instants successifs.
4. Donner le sens de $\Delta \vec{v}$ pendant la montée, puis pendant la descente. Est-ce cohérent avec les forces ?

::: corrige
1. À $t = 0{,}30$ s : sa vitesse est nulle.
2. La balle descend.
3. $1{,}96 - 2{,}94 = -0{,}98$ ; c’est la même variation à chaque fois : $-0{,}98$ m·s⁻¹.
4. Vers le bas dans les deux cas. C’est cohérent : la seule force est le poids, toujours vers le bas.
:::

### Niveau 4 · Problèmes

#### Exercice La plume et le marteau
Sur Terre, on lâche en même temps une plume et un marteau. Le marteau arrive le premier.
1. Quelles forces s’exercent sur la plume ? Et sur le marteau ?
2. La plume atteint très vite une vitesse constante. Que peut-on dire des forces à ce moment ?
3. La plume a une masse de $2{,}0$ g. Quelle est alors la norme de la force exercée par l’air ? Arrondir au millième.
4. Pourquoi arrivent-ils en même temps sur la Lune ?

::: corrige
1. Le poids et la force exercée par l’air, dans les deux cas. Pour le marteau, la force de l’air est négligeable devant le poids.
2. Elles se compensent : le mouvement est rectiligne uniforme.
3. $0{,}0020 \times 9{,}81 = 0{,}01962$ : environ $0{,}020$ N.
4. Il n’y a pas d’air : les deux sont en chute libre, et le mouvement ne dépend pas de la masse.
:::

#### Exercice La sonde Voyager
La sonde Voyager 1, lancée en $1977$, est aujourd’hui très loin de tout astre. Ses moteurs ne fonctionnent plus pour la propulser. Sa vitesse est d’environ $17$ km·s⁻¹ dans le référentiel héliocentrique.
1. Que peut-on dire des forces exercées sur la sonde ?
2. Décrire son mouvement. Citer le principe utilisé.
3. Quelle distance parcourt-elle en un an ($3{,}2 \times 10^{7}$ s) ? Donner le résultat avec deux chiffres significatifs.
4. Un ami affirme : « Sans moteur, elle va finir par s’arrêter. » Que lui répondre ?

::: corrige
1. Elles sont presque nulles : la sonde est très loin de tout astre et il n’y a pas d’air.
2. D’après le principe d’inertie, son mouvement est rectiligne uniforme (à peu près).
3. $17 \times 3{,}2 \times 10^{7} \approx 5{,}4 \times 10^{8}$ : environ $5{,}4 \times 10^{8}$ km.
4. Il ne faut pas de force pour maintenir un mouvement rectiligne uniforme : sans frottement, rien ne la freine.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Énoncer le principe d’inertie.
2. Une montgolfière monte verticalement à vitesse constante. Que peut-on dire des forces qui s’exercent sur elle ?
3. Sa masse totale est $700$ kg. Calculer son poids. Arrondir à la dizaine.
4. L’air exerce sur elle une force verticale vers le haut (poussée de l’air et frottements compris). Donner sa norme.
5. On jette du lest : la masse diminue, mais la force exercée par l’air reste d’abord la même. Que devient le mouvement ?

::: corrige
1. Si les forces exercées sur un point matériel se compensent, il est immobile ou en mouvement rectiligne uniforme, et réciproquement.
2. Elles se compensent, car le mouvement est rectiligne uniforme.
3. $700 \times 9{,}81 = 6\,867$ : environ $6\,870$ N.
4. Environ $6\,870$ N.
5. Le poids devient plus petit que la force exercée par l’air : la somme des forces est vers le haut, la montgolfière accélère vers le haut.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
On étudie une balle lancée verticalement vers le haut, puis qui retombe. L’action de l’air est négligeable.
1. Quelle force s’exerce sur la balle après le lancer ? Comment appelle-t-on ce mouvement ?
2. Le principe d’inertie permet-il de dire que son mouvement est uniforme ? Justifier.
3. Décrire le mouvement pendant la montée, puis pendant la descente.
4. À deux instants séparés de $0{,}10$ s, la vitesse est $4{,}90$ m·s⁻¹ puis $3{,}92$ m·s⁻¹, vers le haut. Donner la norme, la direction et le sens de $\Delta \vec{v}$.
5. Représenter $\Delta \vec{v}$ et le poids au même point. Que remarque-t-on ?

::: corrige
1. Son poids seulement : c’est une chute libre.
2. Non : le poids n’est pas compensé, donc le vecteur vitesse varie.
3. Montée : rectiligne ralenti. Descente : rectiligne accéléré.
4. $3{,}92 - 4{,}90 = -0{,}98$ : norme $0{,}98$ m·s⁻¹, direction verticale, sens vers le bas.
5. Les deux flèches ont la même direction et le même sens.
:::

#### Exercice Défi : dans l’ascenseur {Approfondissement}
Léa, de masse $55$ kg, se tient sur une balance dans un ascenseur. La balance mesure la force $R$ que Léa exerce sur elle, puis affiche $\dfrac{R}{g}$ en kilogrammes.
1. L’ascenseur est immobile. Que valent $R$ et la valeur affichée ? Arrondir $R$ à l’unité.
2. L’ascenseur monte à vitesse constante. La valeur affichée change-t-elle ?
3. L’ascenseur démarre vers le haut. Quel est le sens de $\Delta \vec{v}$ ? La valeur affichée est-elle plus grande ou plus petite que $55$ kg ?
4. L’ascenseur monte et freine pour s’arrêter. Même question.

::: corrige
1. Léa est immobile : la force exercée par la balance compense son poids, $55 \times 9{,}81 = 539{,}55$, soit environ $540$ N. D’après le principe des actions réciproques, $R \approx 540$ N, et la balance affiche $55$ kg.
2. Non : le mouvement est rectiligne uniforme, les forces se compensent encore.
3. $\Delta \vec{v}$ est vers le haut, donc la somme des forces aussi : la force de la balance est plus grande que le poids. La valeur affichée est plus grande que $55$ kg.
4. $\Delta \vec{v}$ est vers le bas : la force de la balance est plus petite que le poids. La valeur affichée est plus petite que $55$ kg.
:::
