---
titre: Premier principe et transferts thermiques
niveau: Terminale spécialité
matiere: physique-chimie
numero: 19
objectifs: Définir l’énergie interne | Appliquer le premier principe de la thermodynamique | Faire un bilan avec une capacité thermique | Utiliser flux et résistance thermiques
---

## Le cours

### 1. L’énergie interne

::: def
L’**énergie interne** $U$ d’un système est la somme des énergies de toutes ses entités à l’échelle **microscopique** :
- leurs **énergies cinétiques**, dues à l’agitation thermique ;
- leurs **énergies potentielles**, dues aux interactions entre elles.
:::

::: rappel
L’énergie totale d’un système est $E = E_c + E_p + U$. Si le système est globalement immobile et que son altitude ne change pas, sa variation est $\Delta E = \Delta U$.
:::

### 2. Le premier principe

::: def Deux façons d’échanger de l’énergie
- Le **travail** $W$ : transfert dû à des forces (comprimer un gaz, par exemple) ou transfert électrique.
- Le **transfert thermique** $Q$ : transfert dû à une différence de température. Il se fait spontanément du corps le plus **chaud** vers le corps le plus **froid**.
:::

::: formule Premier principe de la thermodynamique
Pour un système **fermé**, immobile à l’échelle macroscopique, entre un état initial et un état final :

$$\Delta U = U_f - U_i = W + Q$$

$\Delta U$, $W$ et $Q$ en joules (J). $W$ et $Q$ sont comptés **positifs** s’ils sont **reçus** par le système, **négatifs** s’ils sont **cédés**.
:::

<figure class="fig"><svg viewBox="0 0 360 92" width="360" height="92" font-family="Inter"><ellipse cx="180" cy="50" rx="66" ry="32" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><text x="180.0" y="55.0" fill="#0A0F1F" font-size="13.5" text-anchor="middle" font-weight="700">système</text><line x1="40.0" y1="50.0" x2="107.0" y2="50.0" stroke="#FF5A4E" stroke-width="2.8"/><polygon points="110.0,50.0 100.9,45.9 100.9,54.1" fill="#FF5A4E"/><text x="74.0" y="40.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">Q</text><line x1="320.0" y1="50.0" x2="253.0" y2="50.0" stroke="#2F5BFF" stroke-width="2.8"/><polygon points="250.0,50.0 259.1,54.1 259.1,45.9" fill="#2F5BFF"/><text x="286.0" y="40.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">W</text></svg></figure>


::: attention
$\Delta U$ est la **variation** d’une énergie que le système possède. $W$ et $Q$ sont des **transferts** : un système ne « contient » ni travail ni transfert thermique.
:::

### 3. Capacité thermique d’un système incompressible

::: formule
Pour un système **incompressible** (solide ou liquide) de masse $m$, sans changement d’état :

$$\Delta U = C \times \Delta T = m \times c \times \Delta T$$

$C$ : **capacité thermique** (J·K⁻¹) ; $c$ : **capacité thermique massique** (J·kg⁻¹·K⁻¹) ; $\Delta T = T_f - T_i$, qui a la même valeur en K et en °C.
:::

::: exemple
Chauffer $1{,}5$ kg d’eau de $20$ °C à $100$ °C ($c = 4{,}18 \times 10^3$ J·kg⁻¹·K⁻¹) : ${\Delta U = 1{,}5 \times 4{,}18 \times 10^3 \times 80 \approx 5{,}0 \times 10^5}$ J.
:::

::: methode Faire un bilan d’énergie
1. Définir le **système**.
2. Identifier l’état **initial** et l’état **final**.
3. Lister les transferts $W$ et $Q$, avec leur **signe**.
4. Écrire $\Delta U = W + Q$ et remplacer $\Delta U$ par $m c\,\Delta T$ si le système est incompressible.
:::

### 4. Les trois modes de transfert thermique

::: def
- **Conduction** : l’agitation se transmet de proche en proche, **sans** déplacement de matière (solides surtout).
- **Convection** : l’énergie est transportée par un **mouvement** de matière (liquides et gaz).
- **Rayonnement** : l’énergie est transportée par des **ondes électromagnétiques** ; il existe même dans le vide.
:::

### 5. Flux et résistance thermiques

::: formule Flux thermique
Le **flux thermique** $\Phi$ est l’énergie transférée par unité de temps, en **watts** (W) :

$$\Phi = \dfrac{Q}{\Delta t}$$
:::

<figure class="fig"><svg viewBox="0 0 312 166" width="312" height="166" font-family="Inter"><rect x="130.0" y="20.0" width="56.0" height="110.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><rect x="130.0" y="20.0" width="56.0" height="110.0" fill="#E9DCC8" stroke="#0A0F1F" stroke-width="1.7"/><text x="60.0" y="60.0" fill="#FF5A4E" font-size="15" text-anchor="middle" font-weight="700">T<tspan dy="4" font-size="74%">1</tspan><tspan dy="-4">​</tspan></text><text x="60.0" y="122.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">intérieur</text><text x="256.0" y="60.0" fill="#2F5BFF" font-size="15" text-anchor="middle" font-weight="700">T<tspan dy="4" font-size="74%">2</tspan><tspan dy="-4">​</tspan></text><text x="256.0" y="122.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">extérieur</text><line x1="94.0" y1="88.0" x2="225.0" y2="88.0" stroke="#FF5A4E" stroke-width="3"/><polygon points="228.0,88.0 218.0,83.5 218.0,92.5" fill="#FF5A4E"/><text x="104.0" y="80.0" fill="#FF5A4E" font-size="15" text-anchor="middle" font-weight="700">Φ</text><line x1="130.0" y1="142.0" x2="186.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.3"/><text x="158.0" y="158.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">e</text></svg></figure>


::: formule Résistance thermique
Pour une paroi plane dont les deux faces sont aux températures $T_1 > T_2$ :

$$\Phi = \dfrac{T_1 - T_2}{R_{th}} \qquad\qquad R_{th} = \dfrac{e}{\lambda \times S}$$

$R_{th}$ : **résistance thermique** (K·W⁻¹) ; $e$ : épaisseur (m) ; $S$ : surface (m²) ; $\lambda$ : conductivité thermique du matériau (W·m⁻¹·K⁻¹).
:::

::: prop
- Une paroi isole d’autant mieux que $R_{th}$ est **grande** : paroi épaisse, matériau de **faible** conductivité.
- Pour des couches superposées, les résistances thermiques **s’ajoutent**.
:::

<div style="break-before:page"></div>

## Exercices

*Capacités thermiques massiques (J·kg⁻¹·K⁻¹) : eau : $4{,}18 \times 10^3$ ; aluminium : $9{,}0 \times 10^2$ ; cuivre : $3{,}9 \times 10^2$ ; fer : $4{,}5 \times 10^2$. Les systèmes sont fermés et immobiles. Garder les valeurs non arrondies dans les calculs.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Le premier principe s’écrit $\Delta U = $ …
2. Un transfert thermique se fait spontanément du corps le plus … vers le corps le plus …
3. Le flux thermique s’exprime en …
4. Le rayonnement peut se propager dans le …

::: corrige
1. $W + Q$
2. chaud ; froid
3. watts
4. vide
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. L’énergie interne d’un système comprend l’énergie cinétique microscopique de ses entités.
2. Si un système cède de l’énergie par transfert thermique, $Q$ est positif.
3. Plus la résistance thermique d’un mur est grande, plus les pertes sont grandes.
4. Une variation de $10$ °C est égale à une variation de $10$ K.

::: corrige
1. **Vrai.**
2. **Faux.** $Q$ est **négatif**.
3. **Faux.** Les pertes sont plus **petites**.
4. **Vrai.**
:::

#### Exercice Quel mode de transfert ? {Échauffement}
Donner le mode de transfert thermique principal.
1. Le Soleil chauffe la Terre.
2. Le manche d’une cuillère en métal plongée dans une soupe chaude devient chaud.
3. L’air chaud au-dessus d’un radiateur monte et chauffe la pièce.
4. On se réchauffe les mains devant un feu de cheminée, sur le côté.

::: corrige
1. Rayonnement.
2. Conduction.
3. Convection.
4. Rayonnement.
:::

#### Exercice Donner les signes {Échauffement}
Pour chaque système, donner le signe de $W$ et de $Q$ (positif, négatif ou nul).
1. L’eau d’une casserole posée sur une plaque chaude
2. Une boisson chaude qui refroidit
3. Un gaz comprimé très vite par un piston, sans transfert thermique avec l’extérieur
4. La résistance d’un grille-pain en fonctionnement, qui reste à température constante

::: corrige
1. $Q > 0$, $W = 0$.
2. $Q < 0$, $W = 0$.
3. $W > 0$, $Q = 0$.
4. $W > 0$ (travail électrique reçu), $Q < 0$ (transfert thermique cédé au pain et à l’air).
:::

### Niveau 2 · Appliquer

#### Exercice Appliquer le premier principe
Calculer la grandeur manquante. Dire si l’énergie interne augmente ou diminue.
1. Un gaz reçoit un travail de $150$ J et cède $60$ J par transfert thermique.
2. Un gaz reçoit $200$ J par transfert thermique et sa variation d’énergie interne est $120$ J. Calculer $W$.
3. Un système isolé n’échange rien avec l’extérieur.

::: corrige
1. $\Delta U = 150 - 60 = 90$ J : elle augmente.
2. $W = \Delta U - Q = 120 - 200 = -80$ J : le gaz cède un travail de $80$ J ; son énergie interne augmente.
3. $W = 0$ et $Q = 0$, donc $\Delta U = 0$ : elle est constante.
:::

#### Exercice La bouilloire
Une bouilloire de puissance $2{,}2$ kW chauffe $1{,}0$ L d’eau de $18$ °C à $100$ °C. Masse volumique de l’eau : $1{,}0$ kg·L⁻¹.
1. Calculer la variation d’énergie interne de l’eau.
2. En supposant que toute l’énergie électrique est transmise à l’eau, calculer la durée du chauffage.
3. En réalité, il faut $2$ min $55$ s. Calculer l’énergie électrique reçue, puis le rendement.

::: corrige
1. $\Delta U = 1{,}0 \times 4{,}18 \times 10^3 \times (100 - 18) \approx 3{,}4 \times 10^5$ J.
2. $\Delta t = \dfrac{3{,}43 \times 10^5}{2{,}2 \times 10^3} \approx 1{,}6 \times 10^2$ s, soit $2$ min $36$ s.
3. $E = 2{,}2 \times 10^3 \times 175 = 3{,}85 \times 10^5$ J ; rendement : $\dfrac{3{,}43 \times 10^5}{3{,}85 \times 10^5} \approx 0{,}89$, soit $89$ %.
:::

#### Exercice Le flux à travers une vitre
Une vitre simple de $1{,}5$ m² et d’épaisseur $4{,}0$ mm sépare une pièce de l’extérieur. La face intérieure est à $15$ °C et la face extérieure à $13$ °C. Conductivité du verre : $\lambda = 1{,}0$ W·m⁻¹·K⁻¹. On donne $R_{th} = \dfrac{e}{\lambda S}$.
1. Calculer la résistance thermique de la vitre.
2. Dans quel sens se fait le transfert thermique ?
3. Calculer le flux thermique.
4. Quelle énergie est perdue en $1{,}0$ h ?

::: corrige
1. $R_{th} = \dfrac{4{,}0 \times 10^{-3}}{1{,}0 \times 1{,}5} \approx 2{,}7 \times 10^{-3}$ K·W⁻¹.
2. De l’intérieur vers l’extérieur, du chaud vers le froid.
3. $\Phi = \dfrac{15 - 13}{2{,}67 \times 10^{-3}} \approx 7{,}5 \times 10^2$ W.
4. $Q = 750 \times 3\,600 = 2{,}7 \times 10^6$ J.
:::

#### Exercice Isoler un mur
Un mur de $20$ m² est formé d’une couche de béton de $15$ cm ($\lambda = 1{,}5$ W·m⁻¹·K⁻¹). La différence de température entre ses faces est $12$ °C. On donne $R_{th} = \dfrac{e}{\lambda S}$.
1. Calculer la résistance thermique du béton et le flux.
2. On ajoute $10$ cm de laine de verre ($\lambda = 0{,}040$ W·m⁻¹·K⁻¹). Calculer la résistance de cette couche.
3. Calculer la résistance totale, puis le nouveau flux pour la même différence de température.
4. Par combien les pertes ont-elles été divisées ?

::: corrige
1. $R_1 = \dfrac{0{,}15}{1{,}5 \times 20} = 5{,}0 \times 10^{-3}$ K·W⁻¹ ; $\Phi = \dfrac{12}{5{,}0 \times 10^{-3}} = 2{,}4 \times 10^3$ W.
2. $R_2 = \dfrac{0{,}10}{0{,}040 \times 20} = 0{,}125$ K·W⁻¹.
3. $R = 0{,}005 + 0{,}125 = 0{,}130$ K·W⁻¹ ; $\Phi' = \dfrac{12}{0{,}130} \approx 92$ W.
4. $\dfrac{2\,400}{92{,}3} = 26$ : par $26$.
:::

### Niveau 3 · Approfondir

#### Exercice Un mélange
On verse $200$ g d’eau à $70$ °C dans un calorimètre qui contient $300$ g d’eau à $20$ °C. On néglige la capacité thermique du calorimètre et les pertes. Le système est l’ensemble de l’eau.
1. Que vaut la variation d’énergie interne du système ? Justifier.
2. Exprimer cette variation en fonction de la température finale $T_f$.
3. Calculer $T_f$.
4. On mesure $38{,}5$ °C. Proposer une explication.

::: corrige
1. Elle est nulle : le système n’échange ni travail ni transfert thermique avec l’extérieur.
2. $0{,}200 \times c \times (T_f - 70) + 0{,}300 \times c \times (T_f - 20) = 0$
3. $c$ se simplifie : $0{,}500\,T_f = 14 + 6{,}0 = 20$, donc $T_f = 40$ °C.
4. Le calorimètre a lui aussi reçu de l’énergie, et il y a eu des pertes vers l’extérieur.
:::

#### Exercice Mesurer une capacité thermique
On chauffe un bloc de métal de $1{,}00$ kg avec une résistance électrique de $50{,}0$ W pendant $5{,}0$ min. Le bloc, bien isolé, passe de $20{,}0$ °C à $36{,}4$ °C.
1. Calculer l’énergie électrique reçue par la résistance.
2. On suppose que toute cette énergie est transmise au bloc. Écrire le bilan d’énergie du bloc.
3. Calculer la capacité thermique massique du métal. L’identifier.
4. S’il y a des pertes, la valeur trouvée est-elle trop grande ou trop petite ?

::: corrige
1. $E = 50{,}0 \times 300 = 1{,}50 \times 10^4$ J.
2. $\Delta U = Q = 1{,}50 \times 10^4$ J et $\Delta U = m c\,\Delta T$.
3. $c = \dfrac{1{,}50 \times 10^4}{1{,}00 \times 16{,}4} \approx 9{,}1 \times 10^2$ J·kg⁻¹·K⁻¹ : c’est l’aluminium.
4. Trop grande : le bloc a reçu en réalité moins d’énergie que $1{,}50 \times 10^4$ J.
:::

#### Exercice Le double vitrage
Un double vitrage de $1{,}5$ m² est formé de deux vitres de $4{,}0$ mm ($\lambda = 1{,}0$ W·m⁻¹·K⁻¹) séparées par $16$ mm d’argon immobile ($\lambda = 0{,}017$ W·m⁻¹·K⁻¹). On donne $R_{th} = \dfrac{e}{\lambda S}$.

<figure class="fig"><svg viewBox="0 0 392 166" width="392" height="166" font-family="Inter"><rect x="130.0" y="20.0" width="136.0" height="110.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><rect x="130.0" y="20.0" width="45.3" height="110.0" fill="#DCE9F7" stroke="#0A0F1F" stroke-width="1.7"/><rect x="175.3" y="20.0" width="45.3" height="110.0" fill="#FFF0B0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="220.7" y="20.0" width="45.3" height="110.0" fill="#DCE9F7" stroke="#0A0F1F" stroke-width="1.7"/><text x="60.0" y="60.0" fill="#FF5A4E" font-size="15" text-anchor="middle" font-weight="700">T<tspan dy="4" font-size="74%">1</tspan><tspan dy="-4">​</tspan></text><text x="60.0" y="122.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">intérieur</text><text x="336.0" y="60.0" fill="#2F5BFF" font-size="15" text-anchor="middle" font-weight="700">T<tspan dy="4" font-size="74%">2</tspan><tspan dy="-4">​</tspan></text><text x="336.0" y="122.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">extérieur</text><line x1="94.0" y1="88.0" x2="305.0" y2="88.0" stroke="#FF5A4E" stroke-width="3"/><polygon points="308.0,88.0 298.0,83.5 298.0,92.5" fill="#FF5A4E"/><text x="104.0" y="80.0" fill="#FF5A4E" font-size="15" text-anchor="middle" font-weight="700">Φ</text><line x1="130.0" y1="142.0" x2="266.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.3"/><text x="198.0" y="158.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">e</text></svg></figure>


1. Calculer la résistance thermique d’une vitre et celle de la couche d’argon.
2. En déduire la résistance totale.
3. Calculer le flux pour une différence de température de $10$ °C entre les deux faces du double vitrage.
4. Quelle couche joue le rôle principal ? Pourquoi la couche de gaz doit-elle être immobile ?

::: corrige
1. Vitre : $\dfrac{4{,}0 \times 10^{-3}}{1{,}0 \times 1{,}5} \approx 2{,}7 \times 10^{-3}$ K·W⁻¹. Argon : $\dfrac{0{,}016}{0{,}017 \times 1{,}5} \approx 0{,}63$ K·W⁻¹.
2. $R = 2 \times 2{,}67 \times 10^{-3} + 0{,}627 \approx 0{,}63$ K·W⁻¹.
3. $\Phi = \dfrac{10}{0{,}633} \approx 16$ W.
4. L’argon, dont la conductivité est très faible. S’il était en mouvement, il transporterait de l’énergie par convection.
:::

### Niveau 4 · Problèmes

#### Exercice Chauffer une maison
Une maison perd de l’énergie par ses parois, dont la résistance thermique totale est $6{,}0 \times 10^{-3}$ K·W⁻¹. La température intérieure est maintenue à $19$ °C ; il fait $4$ °C dehors.
1. Calculer le flux thermique perdu.
2. Quelle doit être la puissance du chauffage pour garder la température constante ? Justifier avec le premier principe.
3. Calculer l’énergie consommée en $24$ h, en kW·h.
4. On baisse la température intérieure à $18$ °C. Quel pourcentage d’énergie économise-t-on ?
5. Des travaux d’isolation doublent la résistance thermique. Que devient la consommation ?

::: corrige
1. $\Phi = \dfrac{19 - 4}{6{,}0 \times 10^{-3}} = 2{,}5 \times 10^3$ W.
2. $2{,}5 \times 10^3$ W : la température est constante, donc $\Delta U = 0$ ; l’énergie reçue du chauffage compense l’énergie perdue.
3. $2{,}5 \times 24 = 60$ kW·h.
4. Le flux est proportionnel à l’écart de température, qui passe de $15$ à $14$ °C : on économise $\dfrac{1}{15} \approx 0{,}067$, soit environ $7$ %.
5. Elle est divisée par $2$.
:::

#### Exercice Les freins d’une voiture
Une voiture de $1\,200$ kg roule à $90$ km·h⁻¹. Elle freine jusqu’à l’arrêt. On suppose que toute son énergie cinétique est transférée à ses quatre disques de frein en fer, de $6{,}0$ kg chacun, initialement à $25$ °C.
1. Calculer l’énergie cinétique perdue.
2. Écrire le bilan d’énergie du système formé par les quatre disques.
3. Calculer l’élévation de température des disques, puis leur température finale.
4. Après le freinage, par quels modes de transfert les disques refroidissent-ils ?
5. Pourquoi les disques de frein sont-ils percés et ventilés ?

::: corrige
1. $v = 25$ m·s⁻¹ ; $E_c = \dfrac{1}{2} \times 1\,200 \times 25^2 = 3{,}75 \times 10^5$ J.
2. $\Delta U = W = 3{,}75 \times 10^5$ J : ils reçoivent l’énergie par le travail des forces de frottement. $\Delta U = m c\,\Delta T$ avec $m = 24$ kg.
3. $\Delta T = \dfrac{3{,}75 \times 10^5}{24 \times 4{,}5 \times 10^2} \approx 35$ °C ; température finale : environ $60$ °C.
4. Par convection (air), par rayonnement et par conduction vers les pièces voisines.
5. Pour augmenter la surface en contact avec l’air et la circulation de l’air, donc refroidir plus vite.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Un chauffe-eau électrique contient $150$ L d’eau. L’eau passe de $15$ °C à $60$ °C. Masse volumique de l’eau : $1{,}0$ kg·L⁻¹.
1. Quelles sont les contributions microscopiques à l’énergie interne de l’eau ?
2. Énoncer le premier principe de la thermodynamique.
3. Calculer la variation d’énergie interne de l’eau en joules, puis en kW·h.
4. La résistance a une puissance de $2{,}0$ kW. Calculer la durée du chauffage si on néglige les pertes.
5. Le chauffage arrêté, l’eau perd en moyenne $60$ W à travers la cuve. Calculer la baisse de température en $12$ h.

::: corrige
1. Les énergies cinétiques microscopiques (agitation) et les énergies potentielles d’interaction des molécules.
2. Pour un système fermé et immobile, la variation d’énergie interne est la somme du travail et du transfert thermique reçus : $\Delta U = W + Q$.
3. $\Delta U = 150 \times 4{,}18 \times 10^3 \times 45 \approx 2{,}82 \times 10^7$ J, soit $\dfrac{2{,}82 \times 10^7}{3{,}6 \times 10^6} \approx 7{,}8$ kW·h.
4. $\dfrac{7{,}84}{2{,}0} \approx 3{,}9$ h.
5. $Q = -60 \times 12 \times 3\,600 \approx -2{,}59 \times 10^6$ J ; $\Delta T = \dfrac{-2{,}59 \times 10^6}{150 \times 4{,}18 \times 10^3} \approx -4{,}1$ °C.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Une glacière contient des aliments à $4{,}0$ °C. L’air extérieur est à $29{,}0$ °C. Ses parois en polystyrène ont une épaisseur de $3{,}0$ cm, une surface totale de $0{,}90$ m² et une conductivité $\lambda = 0{,}036$ W·m⁻¹·K⁻¹. On donne $R_{th} = \dfrac{e}{\lambda S}$ et on suppose que les faces des parois sont à $4{,}0$ °C et $29{,}0$ °C.
1. Dans quel sens se fait le transfert thermique ? Citer le mode de transfert dans la paroi.
2. Calculer la résistance thermique des parois.
3. Calculer le flux thermique.
4. Les aliments et les boissons ont une capacité thermique totale de $2{,}5 \times 10^4$ J·K⁻¹. En supposant le flux constant, au bout de combien de temps leur température augmente-t-elle de $3{,}0$ °C ?
5. En réalité, le flux diminue un peu au cours du temps. Pourquoi ?

::: corrige
1. De l’extérieur vers l’intérieur ; la conduction.
2. $R_{th} = \dfrac{0{,}030}{0{,}036 \times 0{,}90} \approx 0{,}93$ K·W⁻¹.
3. $\Phi = \dfrac{29{,}0 - 4{,}0}{0{,}926} = 27$ W.
4. $Q = C\,\Delta T = 2{,}5 \times 10^4 \times 3{,}0 = 7{,}5 \times 10^4$ J ; $\Delta t = \dfrac{7{,}5 \times 10^4}{27} \approx 2{,}8 \times 10^3$ s, soit environ $46$ min.
5. La température intérieure augmente : l’écart de température diminue, donc le flux aussi.
:::

#### Exercice Défi : la température entre deux couches {Approfondissement}
Un mur est formé de brique ($R_1 = 0{,}010$ K·W⁻¹), côté intérieur, et d’un isolant ($R_2 = 0{,}090$ K·W⁻¹), côté extérieur. Les faces extrêmes sont à $18$ °C et à $-2$ °C. Le flux est le même dans les deux couches, car les températures sont constantes au cours du temps.
1. Calculer le flux.
2. Calculer la température $T_i$ à la jonction entre la brique et l’isolant.
3. Que devient $T_i$ si on place l’isolant côté intérieur ?
4. Dans quel cas la brique risque-t-elle de geler ?

::: corrige
1. $\Phi = \dfrac{18 - (-2)}{0{,}010 + 0{,}090} = 200$ W.
2. $T_i = 18 - R_1\,\Phi = 18 - 0{,}010 \times 200 = 16$ °C.
3. $T_i = 18 - 0{,}090 \times 200 = 0$ °C.
4. Avec l’isolant à l’intérieur : la brique est alors entre $0$ °C et $-2$ °C.
:::
