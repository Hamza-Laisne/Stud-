---
titre: Deuxième loi de Newton
niveau: Terminale spécialité
matiere: physique-chimie
numero: 14
objectifs: Situer le centre de masse d’un système | Discuter du caractère galiléen d’un référentiel | Déduire l’accélération des forces | Déduire les forces du mouvement
---

## Le cours

### 1. Le centre de masse

::: def
Le **centre de masse** G d’un système est le point où l’on peut considérer que toute sa **masse est concentrée**. C’est le point dont le mouvement est le plus simple à étudier.
:::

::: prop Position de G
- Pour un objet **homogène** qui a un centre de symétrie (boule, cube, disque), G est ce centre.
- Sinon, G est plus proche des parties **les plus lourdes**.
- G peut se trouver **en dehors** de la matière (un anneau, par exemple).
:::

<figure class="fig"><svg viewBox="0 0 440 112" width="440" height="112" font-family="Inter"><circle cx="60.0" cy="52.0" r="34.0" fill="#DCE9FF" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="60.0" cy="52.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="74.0" y="48.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text x="60.0" y="106.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">boule homogène</text><circle cx="196.0" cy="52.0" r="34.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="196.0" cy="52.0" r="22.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="196.0" cy="52.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="207.0" y="49.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">G</text><text x="196.0" y="106.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">anneau</text><rect x="300.0" y="48.0" width="92.0" height="8.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="292.0" cy="52.0" r="24.0" fill="#9FB4D8" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="400.0" cy="52.0" r="12.0" fill="#9FB4D8" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="312.0" cy="52.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="330.0" y="40.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text x="346.0" y="106.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">haltère dissymétrique</text></svg></figure>


### 2. Référentiel galiléen

::: def
Un référentiel est **galiléen** si le **principe d’inertie** y est vérifié : un point soumis à des forces qui se compensent y est immobile ou en mouvement rectiligne uniforme.
:::

| Référentiel | Peut être considéré comme galiléen pour… |
|---|---|
| **terrestre** | des mouvements **courts** (quelques minutes) au voisinage du sol |
| **géocentrique** | les satellites de la Terre |
| **héliocentrique** | les planètes, les sondes spatiales |

::: exemple
Un référentiel lié à un bus qui freine n’est pas galiléen : un sac posé sur le sol peut se mettre à glisser vers l’avant sans qu’aucune force ne le pousse.
:::

### 3. La deuxième loi de Newton

::: formule
Dans un référentiel **galiléen**, pour un système de masse $m$ **constante**, la somme vectorielle des forces extérieures est égale au produit de la masse par l’accélération du **centre de masse** :

$$\sum \vec{F}_{\text{ext}} = m\,\vec{a}_G$$

Les forces sont en newtons (N), $m$ en kg et $a_G$ en m·s⁻².
:::

::: prop Conséquences
- $\vec{a}_G$ et $\sum \vec{F}_{\text{ext}}$ ont la même direction et le même sens.
- Pour une même somme des forces, l’accélération est d’autant plus **petite** que la masse est **grande**.
:::

::: methode Appliquer la deuxième loi de Newton
1. Choisir le **système** et le **référentiel** (galiléen).
2. Faire le **bilan des forces** extérieures et un schéma.
3. Écrire $\sum \vec{F}_{\text{ext}} = m\,\vec{a}_G$.
4. **Projeter** sur les axes d’un repère bien choisi.
5. Calculer l’inconnue (accélération ou force).
:::

### 4. Équilibre d’un système

::: prop
Un système **immobile** a une accélération nulle : la somme des forces est nulle.

$$\sum \vec{F}_{\text{ext}} = \vec{0}$$
:::

### 5. Exemple : descente sur un plan incliné

::: exemple
Un palet de masse $m$ glisse sans frottement sur un plan incliné d’un angle $\alpha$. Il est soumis à son poids $\vec{P}$ et à la réaction du support $\vec{R}$, perpendiculaire au plan.

<figure class="fig"><svg viewBox="0 0 360 190" width="360" height="190" font-family="Inter"><path d="M30 165H330L30 45Z" fill="#EEF1F8" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><text x="276.0" y="159.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700">α</text><path d="M250 165A80 80 0 0 1 255.7 135.3" fill="none" stroke="#0A0F1F" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><g transform="translate(150,93) rotate(21.8)"><rect x="-18" y="-20" width="36" height="20" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.6"/></g><line x1="154.0" y1="84.0" x2="154.0" y2="151.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="154.0,154.0 158.1,144.9 149.9,144.9" fill="#FF5A4E"/><circle cx="154.0" cy="84.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="162.0" y="154.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">P</text><path d="M161.0 141.0H173.0M169.5 138.0L173.0 141.0L169.5 144.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="154.0" y1="84.0" x2="177.0" y2="26.5" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="178.1,23.7 170.9,30.7 178.5,33.7" fill="#2F5BFF"/><circle cx="154.0" cy="84.0" r="3.0" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><text x="186.1" y="29.7" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">R</text><path d="M185.1 16.7H197.1M193.6 13.7L197.1 16.7L193.6 19.7" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="246.0" y1="60.0" x2="291.2" y2="78.1" stroke="#0A0F1F" stroke-width="1.8"/><polygon points="294.0,79.2 288.4,73.5 286.0,79.5" fill="#0A0F1F"/><text x="302.0" y="86.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">x</text><line x1="246.0" y1="60.0" x2="263.9" y2="15.3" stroke="#0A0F1F" stroke-width="1.8"/><polygon points="265.0,12.5 259.3,18.1 265.3,20.5" fill="#0A0F1F"/><text x="278.0" y="18.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">y</text></svg></figure>


$\vec{P} + \vec{R} = m\,\vec{a}_G$. Le mouvement est rectiligne : $\vec{a}_G$ est parallèle à la pente.
- Sur $(Ox)$ : $m g \sin\alpha = m\,a_x$, donc $a_x = g\sin\alpha$.
- Sur $(Oy)$ : $R - m g\cos\alpha = 0$, donc $R = m g \cos\alpha$.
:::

::: rappel Forces usuelles
- **Poids** : $\vec{P} = m\,\vec{g}$, vertical, vers le bas.
- **Réaction normale** d’un support : perpendiculaire au support.
- **Tension** d’un fil : dans la direction du fil, de l’objet vers le fil.
- **Frottements** : opposés au mouvement.
:::

## Exercices

*Le référentiel terrestre est supposé galiléen. $g = 9{,}81$ m·s⁻².*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. La deuxième loi de Newton s’écrit $\sum \vec{F}_{\text{ext}} = $ …
2. Elle s’applique dans un référentiel …
3. Un système immobile a une accélération …
4. L’accélération et la somme des forces ont la même direction et le même …

::: corrige
1. $m\,\vec{a}_G$
2. galiléen
3. nulle
4. sens
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Le centre de masse est toujours situé dans la matière de l’objet.
2. Si la somme des forces est nulle, l’objet est forcément immobile.
3. À forces égales, un objet plus lourd a une accélération plus petite.
4. Le référentiel géocentrique convient pour étudier un satellite de la Terre.

::: corrige
1. **Faux.** Il peut être **en dehors**, comme pour un anneau.
2. **Faux.** Il peut aussi être en mouvement **rectiligne uniforme**.
3. **Vrai.**
4. **Vrai.**
:::

#### Exercice Placer le centre de masse
Trois positions du centre de masse G d’un marteau (tête en acier, manche en bois) sont proposées.

<figure class="fig"><svg viewBox="0 0 330 96" width="330" height="96" font-family="Inter"><rect x="60.0" y="42.0" width="220.0" height="10.0" fill="#E8D9C5" stroke="#0A0F1F" stroke-width="1.7"/><rect x="36.0" y="18.0" width="30.0" height="58.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="80.0" cy="47.0" r="4.0" fill="#FF5A4E" stroke="#0A0F1F" stroke-width="1.7"/><text x="80.0" y="72.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">A</text><circle cx="165.0" cy="47.0" r="4.0" fill="#FF5A4E" stroke="#0A0F1F" stroke-width="1.7"/><text x="165.0" y="72.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">B</text><circle cx="255.0" cy="47.0" r="4.0" fill="#FF5A4E" stroke="#0A0F1F" stroke-width="1.7"/><text x="255.0" y="72.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">C</text></svg></figure>


1. Quel point peut être le centre de masse ? Justifier.
2. Où se trouverait G si le marteau était remplacé par une règle homogène ?
3. On lance le marteau en le faisant tourner. Quel est le point dont le mouvement est le plus simple ?

::: corrige
1. Le point A : la tête en acier est beaucoup plus lourde que le manche en bois, G est donc proche d’elle.
2. Au milieu de la règle.
3. Son centre de masse G, qui décrit une parabole si on néglige l’air.
:::

#### Exercice Quel référentiel ? {Échauffement}
Choisir un référentiel adapté, considéré comme galiléen.
1. La chute d’une bille du haut d’une table
2. Le mouvement de Mars autour du Soleil
3. Le mouvement de la station spatiale internationale
4. Un référentiel lié à un manège qui tourne peut-il convenir ? Justifier.

::: corrige
1. Le référentiel terrestre.
2. Le référentiel héliocentrique.
3. Le référentiel géocentrique.
4. Non : un objet posé sur le manège, sans frottement, ne resterait pas immobile par rapport à lui ; le principe d’inertie n’y est pas vérifié.
:::

### Niveau 2 · Appliquer

#### Exercice De la force à l’accélération
Un chariot de $25$ kg, sans frottement, est poussé horizontalement avec une force de $40$ N.
1. Faire le bilan des forces.
2. Quelles forces se compensent ?
3. Calculer l’accélération du chariot.
4. Le chariot part du repos. Quelle est sa vitesse après $3{,}0$ s ?

::: corrige
1. Le poids $\vec{P}$, la réaction du sol $\vec{R}$ et la force de poussée $\vec{F}$.
2. Le poids et la réaction du sol : le mouvement est horizontal.
3. $a = \dfrac{F}{m} = \dfrac{40}{25} = 1{,}6$ m·s⁻².
4. $v = 1{,}6 \times 3{,}0 = 4{,}8$ m·s⁻¹.
:::

#### Exercice Du mouvement à la force
Une voiture de $1\,200$ kg passe de $0$ à $25$ m·s⁻¹ en $10$ s, sur une route rectiligne et horizontale, avec une accélération constante.
1. Calculer l’accélération.
2. Calculer la somme des forces appliquées à la voiture.
3. Les frottements valent $4{,}0 \times 10^2$ N. Calculer la force motrice.

::: corrige
1. $a = \dfrac{25}{10} = 2{,}5$ m·s⁻².
2. $1\,200 \times 2{,}5 = 3{,}0 \times 10^3$ N, dans le sens du mouvement.
3. $F - f = m a$, donc $F = 3{,}0 \times 10^3 + 4{,}0 \times 10^2 = 3{,}4 \times 10^3$ N.
:::

#### Exercice Une lampe suspendue
Une lampe de $2{,}0$ kg est suspendue au plafond par un fil. Elle est immobile.
1. Faire le bilan des forces appliquées à la lampe.
2. Que vaut son accélération ? En déduire une relation entre les forces.
3. Calculer la tension du fil.
4. Le fil casse. Quelle est l’accélération de la lampe, si on néglige l’air ?

::: corrige
1. Le poids $\vec{P}$ et la tension du fil $\vec{T}$.
2. Elle est nulle, donc $\vec{P} + \vec{T} = \vec{0}$.
3. $T = m g = 2{,}0 \times 9{,}81 \approx 20$ N, vers le haut.
4. $\vec{P} = m\,\vec{a}$, donc $\vec{a} = \vec{g}$ : $9{,}81$ m·s⁻², vers le bas.
:::

#### Exercice Dans un ascenseur
Une personne de $60$ kg est debout sur le sol d’un ascenseur. On note $R$ la valeur de la réaction du sol. L’axe vertical est orienté vers le haut.
1. L’ascenseur est immobile. Calculer $R$.
2. Il démarre vers le haut avec une accélération de $1{,}2$ m·s⁻². Calculer $R$.
3. Il monte ensuite à vitesse constante. Calculer $R$.
4. Il ralentit en arrivant, avec une accélération de $1{,}2$ m·s⁻² vers le bas. Calculer $R$. Que ressent la personne ?

::: corrige
1. $R = m g = 60 \times 9{,}81 \approx 5{,}9 \times 10^2$ N.
2. $R - m g = m a$, donc $R = 60 \times (9{,}81 + 1{,}2) \approx 6{,}6 \times 10^2$ N.
3. L’accélération est nulle : $R \approx 5{,}9 \times 10^2$ N.
4. $R = 60 \times (9{,}81 - 1{,}2) \approx 5{,}2 \times 10^2$ N : elle se sent plus légère.
:::

### Niveau 3 · Approfondir

#### Exercice La luge
Une luge de masse totale $70$ kg glisse sans frottement sur une piste rectiligne inclinée de $\alpha = 12^\circ$ par rapport à l’horizontale. Elle part du repos.
1. Faire le bilan des forces et un schéma. Choisir un axe $(Ox)$ parallèle à la pente, vers le bas.
2. Projeter la deuxième loi de Newton sur $(Ox)$. En déduire l’accélération.
3. La masse de la luge a-t-elle une influence sur l’accélération ?
4. Calculer la vitesse après $5{,}0$ s et la distance parcourue.

::: corrige
1. Le poids $\vec{P}$ et la réaction $\vec{R}$, perpendiculaire à la piste. Même schéma que dans le cours.
2. $m g\sin\alpha = m a$, donc $a = g\sin\alpha = 9{,}81 \times \sin(12^\circ) \approx 2{,}0$ m·s⁻².
3. Non : $m$ se simplifie.
4. $v = 2{,}04 \times 5{,}0 \approx 10$ m·s⁻¹ ; $d = \dfrac{1}{2} \times 2{,}04 \times 5{,}0^2 \approx 25$ m.
:::

#### Exercice Équilibre sur un plan incliné
Un livre de $1{,}5$ kg est posé, immobile, sur un pupitre incliné de $20^\circ$. Il est soumis à son poids, à la réaction normale $\vec{R}_N$ et à une force de frottement $\vec{f}$ parallèle au pupitre.
1. Quelle relation vérifient les trois forces ?
2. Quel est le sens de $\vec{f}$ ?
3. Calculer les valeurs de $f$ et de $R_N$.

::: corrige
1. $\vec{P} + \vec{R}_N + \vec{f} = \vec{0}$, car le livre est immobile.
2. Vers le haut du pupitre : elle empêche le livre de glisser.
3. $f = m g\sin(20^\circ) = 1{,}5 \times 9{,}81 \times \sin(20^\circ) \approx 5{,}0$ N ; $R_N = m g\cos(20^\circ) \approx 14$ N.
:::

#### Exercice Un pendule en voiture
Un petit objet est suspendu par un fil au rétroviseur d’une voiture. Quand la voiture accélère en ligne droite sur une route horizontale, le fil s’incline d’un angle $\alpha = 15^\circ$ par rapport à la verticale et l’objet reste immobile par rapport à la voiture.
1. Quelle est l’accélération de l’objet dans le référentiel terrestre, comparée à celle de la voiture ?
2. Projeter la deuxième loi de Newton sur un axe horizontal et sur un axe vertical.
3. Montrer que $a = g\tan\alpha$.
4. Calculer $a$.

::: corrige
1. C’est la même : l’objet est immobile par rapport à la voiture.
2. Horizontal : $T\sin\alpha = m a$. Vertical : $T\cos\alpha - m g = 0$.
3. En divisant la première relation par $T\cos\alpha = m g$ : $\tan\alpha = \dfrac{a}{g}$, donc $a = g\tan\alpha$.
4. $9{,}81 \times \tan(15^\circ) \approx 2{,}6$ m·s⁻².
:::

### Niveau 4 · Problèmes

#### Exercice Décollage d’une fusée
Au décollage, une fusée a une masse de $7{,}8 \times 10^5$ kg. La poussée de ses moteurs vaut $1{,}15 \times 10^7$ N. On étudie les premiers instants et on néglige l’air.
1. Calculer le poids de la fusée.
2. Calculer l’accélération au décollage.
3. Quelques dizaines de secondes plus tard, la poussée est la même, mais la fusée a brûlé $2{,}0 \times 10^5$ kg de propergol. Calculer la nouvelle accélération, le champ de pesanteur étant presque inchangé.
4. Expliquer pourquoi l’accélération augmente.

::: corrige
1. $P = 7{,}8 \times 10^5 \times 9{,}81 \approx 7{,}7 \times 10^6$ N.
2. $a = \dfrac{F - P}{m} = \dfrac{1{,}15 \times 10^7 - 7{,}65 \times 10^6}{7{,}8 \times 10^5} \approx 4{,}9$ m·s⁻².
3. $m' = 5{,}8 \times 10^5$ kg : $a' = \dfrac{1{,}15 \times 10^7}{5{,}8 \times 10^5} - 9{,}81 \approx 10$ m·s⁻².
4. La masse diminue alors que la poussée est constante.
:::

#### Exercice Un virage sur route plate
Une voiture de $1\,000$ kg prend un virage circulaire de rayon $50$ m, sur une route horizontale, à la vitesse constante de $15$ m·s⁻¹.
1. Donner la direction, le sens et la norme de l’accélération.
2. Quelles forces s’exercent sur la voiture ? Laquelle permet de tourner ? (On néglige les frottements de l’air et la force motrice.)
3. Calculer la valeur de cette force.
4. Sur route mouillée, les frottements des pneus ne peuvent pas dépasser $4{,}0 \times 10^3$ N. La voiture peut-elle prendre ce virage à cette vitesse ?
5. Calculer la vitesse maximale sur route mouillée.

::: corrige
1. Mouvement circulaire uniforme : accélération dirigée vers le centre du virage. Sa norme est :

   $a = \dfrac{15^2}{50} = 4{,}5$ m·s⁻²
2. Le poids, la réaction normale et la force de frottement de la route sur les pneus, dirigée vers le centre. C’est cette dernière qui permet de tourner ; les deux autres se compensent.
3. $f = m a = 1\,000 \times 4{,}5 = 4{,}5 \times 10^3$ N.
4. Non : il faudrait $4{,}5 \times 10^3$ N, plus que le maximum. La voiture dérape.
5. $v = \sqrt{\dfrac{f_{\text{max}} \times R}{m}} = \sqrt{\dfrac{4{,}0 \times 10^3 \times 50}{1\,000}} \approx 14$ m·s⁻¹, soit environ $51$ km·h⁻¹.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Un skieur de masse $80$ kg avec son équipement est tiré par la perche d’un téléski, sur une piste rectiligne inclinée de $15^\circ$. La perche exerce une force $\vec{F}$ parallèle à la piste. Les frottements valent $f = 50$ N.
1. Énoncer la deuxième loi de Newton.
2. Faire le bilan des quatre forces et un schéma.
3. Le skieur monte à vitesse constante. Que vaut la somme des forces ?
4. Calculer $F$ dans ce cas.
5. Au départ, l’accélération est de $0{,}50$ m·s⁻² vers le haut de la pente. Calculer $F$.

::: corrige
1. Dans un référentiel galiléen, la somme des forces extérieures appliquées à un système de masse constante est égale au produit de sa masse par l’accélération de son centre de masse.
2. Le poids $\vec{P}$, la réaction normale $\vec{R}$ perpendiculaire à la piste, la force $\vec{F}$ vers le haut de la pente et les frottements $\vec{f}$ vers le bas de la pente.
3. Elle est nulle : le mouvement est rectiligne uniforme.
4. $F = m g\sin(15^\circ) + f = 80 \times 9{,}81 \times \sin(15^\circ) + 50 \approx 2{,}5 \times 10^2$ N.
5. $F - f - m g\sin(15^\circ) = m a$, donc $F \approx 253 + 80 \times 0{,}50 \approx 2{,}9 \times 10^2$ N.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Un parachutiste de masse totale $90$ kg tombe verticalement. L’axe $(Oz)$ est vertical, orienté vers le bas. L’air exerce une force de frottement de valeur $f$.
1. Juste après le saut, la vitesse est presque nulle et $f$ est négligeable. Que vaut l’accélération ?
2. À un instant donné, $f = 5{,}0 \times 10^2$ N. Calculer l’accélération.
3. La vitesse devient constante. Que vaut $f$ ?
4. Le parachute s’ouvre et $f$ atteint brusquement $2{,}4 \times 10^3$ N. Calculer l’accélération. Que devient la vitesse ?
5. Pourquoi le référentiel terrestre peut-il être considéré comme galiléen ici ?

::: corrige
1. $a = g = 9{,}81$ m·s⁻².
2. $a = g - \dfrac{f}{m} = 9{,}81 - \dfrac{500}{90} \approx 4{,}3$ m·s⁻², vers le bas.
3. $a = 0$, donc $f = P = 90 \times 9{,}81 \approx 8{,}8 \times 10^2$ N.
4. $a = 9{,}81 - \dfrac{2\,400}{90} \approx -17$ m·s⁻² : elle est dirigée vers le haut, la vitesse diminue.
5. La chute dure peu de temps devant la durée de rotation de la Terre.
:::

#### Exercice Défi : deux masses et une poulie {Approfondissement}
Deux masses $m_1 = 0{,}50$ kg et $m_2 = 0{,}30$ kg sont reliées par un fil qui passe sur une poulie. La poulie et le fil ont des masses négligeables et il n’y a pas de frottement : la tension $T$ est la même des deux côtés. On lâche le tout sans vitesse.

<figure class="fig"><svg viewBox="0 0 200 190" width="200" height="190" font-family="Inter"><line x1="50.0" y1="14.0" x2="150.0" y2="14.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="100.0" y1="14.0" x2="100.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="100.0" cy="40.0" r="24.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="100.0" cy="40.0" r="3.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="76.0" y1="40.0" x2="76.0" y2="130.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="124.0" y1="40.0" x2="124.0" y2="96.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="58.0" y="130.0" width="36.0" height="36.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><text x="76.0" y="153.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">m₁</text><rect x="109.0" y="96.0" width="30.0" height="30.0" fill="#DCE9FF" stroke="#0A0F1F" stroke-width="1.7"/><text x="124.0" y="116.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">m₂</text></svg></figure>


1. Dans quel sens chaque masse se déplace-t-elle ?
2. Écrire la deuxième loi de Newton pour chaque masse, en projetant sur un axe vertical dans le sens de son mouvement.
3. Montrer que $a = \dfrac{m_1 - m_2}{m_1 + m_2}\,g$.
4. Calculer $a$ et $T$.

::: corrige
1. $m_1$, la plus lourde, descend ; $m_2$ monte.
2. $m_1 g - T = m_1 a$ et $T - m_2 g = m_2 a$ : les deux accélérations ont la même valeur, car le fil est tendu.
3. En ajoutant : $(m_1 - m_2)\,g = (m_1 + m_2)\,a$.
4. $a = \dfrac{0{,}20}{0{,}80} \times 9{,}81 \approx 2{,}5$ m·s⁻² ; $T = m_2(g + a) = 0{,}30 \times (9{,}81 + 2{,}45) \approx 3{,}7$ N.
:::
