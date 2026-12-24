---
titre: Électrolyse et stockage d’énergie
niveau: Terminale spécialité
matiere: physique-chimie
numero: 10
objectifs: Comprendre une transformation forcée | Écrire les réactions aux électrodes d’un électrolyseur | Relier durée, intensité et quantités de matière | Citer des dispositifs de stockage d’énergie chimique
---

## Le cours

### 1. Transformation spontanée, transformation forcée

::: def
Une transformation est **forcée** quand le système évolue dans le sens **opposé** au sens spontané. Il faut pour cela lui apporter de l’**énergie**.
:::

::: prop
Un **générateur** impose un courant électrique dans la solution : c’est l’**électrolyse**. Le quotient de réaction $Q_r$ **s’éloigne** alors de la constante d’équilibre $K$.
:::

| | Pile | Électrolyseur |
|---|---|---|
| **Transformation** | spontanée | forcée |
| **Rôle dans le circuit** | générateur | récepteur |
| **Conversion d’énergie** | chimique → électrique | électrique → chimique |

### 2. L’électrolyseur

::: def
Un électrolyseur est formé de deux électrodes plongées dans une solution conductrice (ou un solide ionique fondu) et reliées à un générateur de courant continu.
:::

<figure class="fig"><svg viewBox="0 0 380 222" width="380" height="222" font-family="Inter"><line x1="130.0" y1="34.0" x2="172.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="208.0" y1="34.0" x2="250.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="130.0" y1="34.0" x2="130.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="250.0" y1="34.0" x2="250.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.8"/><circle cx="190.0" cy="34.0" r="18.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="190.0" y="39.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700">G</text><text x="160.0" y="26.0" fill="#2F5BFF" font-size="18" text-anchor="middle" font-weight="700">−</text><text x="220.0" y="26.0" fill="#FF5A4E" font-size="18" text-anchor="middle" font-weight="700">+</text><rect x="92" y="120" width="196" height="72" fill="#CFE4FF"/><path d="M92 100V192H288V100" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><rect x="124.0" y="88.0" width="12.0" height="88.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><rect x="244.0" y="88.0" width="12.0" height="88.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><text x="190.0" y="212.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">solution conductrice</text><text x="82.0" y="150.0" fill="#0A0F1F" font-size="12.5" text-anchor="end" font-weight="700">cathode</text><text x="298.0" y="150.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="700">anode</text><text x="82.0" y="168.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">réduction</text><text x="298.0" y="168.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">oxydation</text><line x1="130.0" y1="48.0" x2="130.0" y2="75.0" stroke="#2F5BFF" stroke-width="2"/><polygon points="130.0,78.0 133.7,69.8 126.3,69.8" fill="#2F5BFF"/><text x="116.0" y="68.0" fill="#2F5BFF" font-size="13" text-anchor="end" font-weight="700">e<tspan dy="-5" font-size="74%">−</tspan><tspan dy="5">​</tspan></text><line x1="250.0" y1="78.0" x2="250.0" y2="51.0" stroke="#2F5BFF" stroke-width="2"/><polygon points="250.0,48.0 246.3,56.2 253.7,56.2" fill="#2F5BFF"/><text x="264.0" y="68.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">e<tspan dy="-5" font-size="74%">−</tspan><tspan dy="5">​</tspan></text></svg><figcaption>Le générateur impose le sens de déplacement des électrons.</figcaption></figure>


::: formule Réactions aux électrodes
- L’électrode reliée à la borne $-$ du générateur **reçoit** des électrons : une espèce y est **réduite**. C’est la **cathode**.
- L’électrode reliée à la borne $+$ **perd** des électrons : une espèce y est **oxydée**. C’est l’**anode**.
:::

::: attention
La règle « oxydation à l’anode, réduction à la cathode » est vraie pour une pile et pour un électrolyseur. C’est le **signe** qui change : l’anode est la borne $-$ d’une pile, mais elle est reliée à la borne $+$ dans un électrolyseur.
:::

::: exemple Électrolyse d’une solution de bromure de cuivre(II)
On observe un dépôt rouge de cuivre à la cathode et une coloration jaune-orangé, due au dibrome, à l’anode.
- Cathode : $\ce{Cu^2+ + 2 e- -> Cu}$
- Anode : $\ce{2 Br- -> Br2 + 2 e-}$
- Bilan : $\ce{Cu^2+ + 2 Br- -> Cu + Br2}$ (sens non spontané)
:::

::: methode Identifier les produits
1. Lister les espèces présentes : ions, eau, électrodes.
2. Utiliser les **observations** (dépôt, gaz, couleur, tests) pour trouver les produits formés.
3. Écrire les deux réactions, puis le bilan.
:::

### 3. Quantités de matière formées

::: formule
Pendant une durée $\Delta t$, un courant d’intensité constante $I$ fait circuler la charge $Q = I \times \Delta t$. La quantité de matière d’électrons échangés est :

$$n(\ce{e-}) = \dfrac{I \times \Delta t}{F} \qquad F = 96\,500 \text{ C}\,/\,\text{mol}$$

On utilise ensuite les **nombres stœchiométriques** des réactions aux électrodes.
:::

::: exemple
On dépose du cuivre avec $I = 0{,}50$ A pendant $30$ min. $n(\ce{e-}) = \dfrac{0{,}50 \times 30 \times 60}{96\,500} \approx 9{,}3 \times 10^{-3}$ mol. Comme $\ce{Cu^2+ + 2 e- -> Cu}$ :

$$n(\ce{Cu}) = \dfrac{n(\ce{e-})}{2} \approx 4{,}7 \times 10^{-3} \text{ mol, soit } m = 4{,}66 \times 10^{-3} \times 63{,}5 \approx 0{,}30 \text{ g}$$
:::

### 4. Stocker et convertir l’énergie chimique

::: prop
- Une **pile** convertit de l’énergie chimique en énergie électrique. Elle n’est pas rechargeable.
- Un **accumulateur** fonctionne dans les **deux sens** : à la décharge, il se comporte comme une pile ; à la charge, comme un électrolyseur. Exemples : batterie lithium-ion, batterie au plomb.
- Un **organisme chlorophyllien** (plante, algue) réalise la **photosynthèse** : il convertit l’énergie lumineuse du Soleil en énergie chimique, stockée dans des glucides.

$$\ce{6 CO2 + 6 H2O -> C6H12O6 + 6 O2}$$
:::

::: prop Des enjeux de société
- Stocker l’électricité produite de façon **intermittente** par les éoliennes et les panneaux solaires.
- Remplacer les énergies fossiles dans les transports (batteries, dihydrogène).
- Limiter l’impact de l’extraction des métaux (lithium, cobalt, nickel) et **recycler** les batteries.
:::

## Exercices

*$F = 96\,500$ C·mol⁻¹. Masses molaires (g·mol⁻¹) : <span style="white-space:nowrap">H : 1,0</span> ; <span style="white-space:nowrap">C : 12,0</span> ; <span style="white-space:nowrap">O : 16,0</span> ; <span style="white-space:nowrap">Al : 27,0</span> ; <span style="white-space:nowrap">Cl : 35,5</span> ; <span style="white-space:nowrap">Cu : 63,5</span> ; <span style="white-space:nowrap">Zn : 65,4</span> ; <span style="white-space:nowrap">Ag : 107,9</span>.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. L’électrolyse est une transformation …
2. À la cathode a lieu une …
3. L’électrode reliée à la borne $+$ du générateur est l’…
4. Un accumulateur en charge se comporte comme un …

::: corrige
1. forcée
2. réduction
3. anode
4. électrolyseur
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Un électrolyseur convertit de l’énergie chimique en énergie électrique.
2. Pendant une électrolyse, $Q_r$ s’éloigne de $K$.
3. À l’anode d’un électrolyseur a lieu une réduction.
4. Si on double la durée de l’électrolyse à intensité constante, on double la quantité de produit formé.

::: corrige
1. **Faux.** Il convertit de l’énergie **électrique** en énergie **chimique**.
2. **Vrai.**
3. **Faux.** Il y a lieu une **oxydation**.
4. **Vrai.**
:::

#### Exercice Pile ou électrolyseur ? {Échauffement}
Dire si le dispositif fonctionne comme une pile ou comme un électrolyseur.
1. La batterie d’un téléphone utilisé en promenade
2. La batterie d’une voiture électrique branchée à une borne
3. Un appareil relié au secteur qui produit du dihydrogène à partir d’eau
4. L’élément qui alimente une lampe de poche allumée

::: corrige
1. Pile (décharge).
2. Électrolyseur (charge).
3. Électrolyseur.
4. Pile.
:::

#### Exercice Légender un schéma
On réalise l’électrolyse d’une solution de chlorure de zinc avec deux électrodes en graphite.

<figure class="fig"><svg viewBox="0 0 380 222" width="380" height="222" font-family="Inter"><line x1="130.0" y1="34.0" x2="172.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="208.0" y1="34.0" x2="250.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="130.0" y1="34.0" x2="130.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="250.0" y1="34.0" x2="250.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.8"/><circle cx="190.0" cy="34.0" r="18.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="190.0" y="39.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700">G</text><text x="160.0" y="26.0" fill="#2F5BFF" font-size="18" text-anchor="middle" font-weight="700">−</text><text x="220.0" y="26.0" fill="#FF5A4E" font-size="18" text-anchor="middle" font-weight="700">+</text><rect x="92" y="120" width="196" height="72" fill="#CFE4FF"/><path d="M92 100V192H288V100" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><rect x="124.0" y="88.0" width="12.0" height="88.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><rect x="244.0" y="88.0" width="12.0" height="88.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><text x="190.0" y="212.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">Zn<tspan dy="-5" font-size="74%">2+</tspan><tspan dy="5">​</tspan> + 2 Cl<tspan dy="-5" font-size="74%">−</tspan><tspan dy="5">​</tspan></text><text x="82.0" y="150.0" fill="#0A0F1F" font-size="12.5" text-anchor="end" font-weight="700">électrode A</text><text x="298.0" y="150.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="700">électrode B</text></svg></figure>


1. Dans quel sens les électrons circulent-ils dans les fils ?
2. Quelle électrode est la cathode ? Laquelle est l’anode ?
3. On observe un dépôt métallique sur l’électrode A et un gaz verdâtre sur l’électrode B. Écrire les réactions.
4. Écrire le bilan.

::: corrige
1. Ils sortent de la borne $-$ du générateur, vont vers l’électrode A, et reviennent de l’électrode B vers la borne $+$.
2. L’électrode A est la cathode, l’électrode B est l’anode.
3. Électrode A : $\ce{Zn^2+ + 2 e- -> Zn}$. Électrode B : $\ce{2 Cl- -> Cl2 + 2 e-}$.
4. $\ce{Zn^2+ + 2 Cl- -> Zn + Cl2}$
:::

### Niveau 2 · Appliquer

#### Exercice Argenter une fourchette
On recouvre une fourchette d’argent par électrolyse : $\ce{Ag+ + e- -> Ag}$. L’intensité est $0{,}80$ A pendant $45$ min.
1. La fourchette est-elle l’anode ou la cathode ? À quelle borne du générateur est-elle reliée ?
2. Calculer la charge qui a circulé.
3. Calculer la quantité de matière d’électrons échangés.
4. En déduire la masse d’argent déposée.

::: corrige
1. La cathode : la réduction de $\ce{Ag+}$ y a lieu. Elle est reliée à la borne $-$.
2. $Q = 0{,}80 \times 45 \times 60 = 2\,160$ C.
3. $\dfrac{2\,160}{96\,500} \approx 2{,}24 \times 10^{-2}$ mol.
4. $n(\ce{Ag}) = n(\ce{e-})$, donc $m = 2{,}24 \times 10^{-2} \times 107{,}9 \approx 2{,}4$ g.
:::

#### Exercice Calculer une durée
On veut déposer $5{,}0$ g de zinc sur une pièce en acier avec un courant de $2{,}0$ A. La réaction à la cathode est $\ce{Zn^2+ + 2 e- -> Zn}$.
1. Calculer la quantité de matière de zinc à déposer.
2. En déduire la quantité d’électrons nécessaire.
3. Calculer la durée de l’électrolyse, en secondes puis en heures.

::: corrige
1. $\dfrac{5{,}0}{65{,}4} \approx 7{,}65 \times 10^{-2}$ mol.
2. $2 \times 7{,}65 \times 10^{-2} \approx 0{,}153$ mol.
3. $\Delta t = \dfrac{0{,}153 \times 96\,500}{2{,}0} \approx 7{,}4 \times 10^3$ s, soit environ $2$ h.
:::

#### Exercice L’électrolyse de l’eau
Dans un électrolyseur en milieu acide, on recueille du dihydrogène à une électrode et du dioxygène à l’autre. Les couples sont $\ce{H+}/\ce{H2}$ et $\ce{O2}/\ce{H2O}$.
1. Écrire la réaction à la cathode.
2. Écrire la réaction à l’anode.
3. Écrire le bilan.
4. Quel gaz a le plus grand volume ? Dans quel rapport ?
5. Comment identifier chacun des gaz ?

::: corrige
1. $\ce{2 H+ + 2 e- -> H2}$
2. $\ce{2 H2O -> O2 + 4 H+ + 4 e-}$
3. $\ce{2 H2O -> 2 H2 + O2}$
4. Le dihydrogène : il se forme deux fois plus de moles de $\ce{H2}$ que de $\ce{O2}$, donc un volume double.
5. $\ce{H2}$ détone au contact d’une flamme ; $\ce{O2}$ ravive une bûchette incandescente.
:::

#### Exercice Des conversions d’énergie
Pour les questions 1 à 3, recopier et compléter la phrase avec : chimique, électrique, lumineuse.
1. Une feuille d’arbre convertit de l’énergie … en énergie …
2. Une pile qui débite convertit de l’énergie … en énergie …
3. Un accumulateur en charge convertit de l’énergie … en énergie …
4. Citer un enjeu de société lié au stockage de l’énergie.

::: corrige
1. lumineuse ; chimique
2. chimique ; électrique
3. électrique ; chimique
4. Par exemple : stocker l’électricité produite de façon intermittente par les éoliennes et les panneaux solaires.
:::

### Niveau 3 · Approfondir

#### Exercice Dihydrogène vert
Un électrolyseur industriel fonctionne sous une intensité de $4{,}0 \times 10^3$ A. La réaction à la cathode est $\ce{2 H+ + 2 e- -> H2}$. Le volume molaire est $24{,}0$ L·mol⁻¹.
1. Calculer la quantité de matière de dihydrogène produite en $1{,}0$ h.
2. Calculer sa masse et son volume.
3. Une voiture à pile à combustible consomme $1{,}0$ kg de dihydrogène pour $100$ km. Combien de temps l’électrolyseur met-il à produire de quoi parcourir $100$ km ?
4. À quelle condition ce dihydrogène est-il dit « vert » ?

::: corrige
1. $n(\ce{e-}) = \dfrac{4{,}0 \times 10^3 \times 3\,600}{96\,500} \approx 149{,}2$ mol ; $n(\ce{H2}) = \dfrac{149{,}2}{2} = 74{,}6$ mol.
2. $m = 74{,}6 \times 2{,}0 \approx 1{,}5 \times 10^2$ g ; $V = 74{,}6 \times 24{,}0 \approx 1{,}8 \times 10^3$ L.
3. $\dfrac{1\,000}{149} \approx 6{,}7$ h.
4. Si l’électricité utilisée est d’origine renouvelable.
:::

#### Exercice Purifier le cuivre
On purifie le cuivre par électrolyse. L’anode est une plaque de cuivre impur, la cathode une plaque fine de cuivre pur ; la solution contient des ions $\ce{Cu^2+}$.
1. Écrire les réactions aux deux électrodes.
2. Montrer que la concentration en ions $\ce{Cu^2+}$ reste constante.
3. L’intensité est $200$ A. Calculer la masse de cuivre pur déposée en $24$ h.
4. Que deviennent les impuretés qui ne sont pas oxydées, comme l’or et l’argent ?

::: corrige
1. Anode : $\ce{Cu -> Cu^2+ + 2 e-}$. Cathode : $\ce{Cu^2+ + 2 e- -> Cu}$.
2. Pour un même nombre d’électrons échangés, il se forme autant d’ions $\ce{Cu^2+}$ à l’anode qu’il en disparaît à la cathode.
3. $n(\ce{e-}) = \dfrac{200 \times 24 \times 3\,600}{96\,500} \approx 179$ mol ; $n(\ce{Cu}) \approx 89{,}5$ mol ; $m \approx 5{,}7 \times 10^3$ g, soit $5{,}7$ kg.
4. Elles tombent au fond de la cuve quand le cuivre qui les entoure est oxydé : on les récupère.
:::

#### Exercice Vérifier la constante de Faraday
On réalise l’électrolyse d’une solution de sulfate de cuivre pendant $20{,}0$ min avec $I = 0{,}400$ A. La cathode a gagné $0{,}155$ g de cuivre.
1. Calculer la quantité de matière de cuivre déposée.
2. En déduire la quantité de matière d’électrons échangés.
3. Calculer la charge qui a circulé, puis la constante de Faraday mesurée.
4. Calculer l’écart relatif avec la valeur de référence, arrondi à l’unité (en %).

::: corrige
1. $\dfrac{0{,}155}{63{,}5} \approx 2{,}44 \times 10^{-3}$ mol.
2. $2 \times 2{,}441 \times 10^{-3} \approx 4{,}88 \times 10^{-3}$ mol.
3. $Q = 0{,}400 \times 20{,}0 \times 60 = 480$ C ; $\dfrac{480}{4{,}882 \times 10^{-3}} \approx 9{,}83 \times 10^4$ C·mol⁻¹.
4. $\dfrac{9{,}83 \times 10^4 - 9{,}65 \times 10^4}{9{,}65 \times 10^4} \approx 0{,}02$, soit $2$ %.
:::

### Niveau 4 · Problèmes

#### Exercice La batterie au plomb
La batterie d’une voiture met en jeu les couples $\ce{PbO2}/\ce{Pb^2+}$ et $\ce{Pb^2+}/\ce{Pb}$. À la décharge, le bilan est $\ce{Pb + PbO2 + 4 H+ -> 2 Pb^2+ + 2 H2O}$.
1. À la décharge, quelle espèce est oxydée ? Laquelle est réduite ? Écrire les deux réactions aux électrodes.
2. Écrire le bilan de la charge. Cette transformation est-elle spontanée ?
3. La batterie a une capacité de $50$ A·h. Combien de temps faut-il pour la charger complètement avec un courant de $5{,}0$ A ?
4. Quelle quantité d’électrons est alors échangée ?
5. Pourquoi le recyclage de ces batteries est-il obligatoire ?

::: corrige
1. $\ce{Pb}$ est oxydé : $\ce{Pb -> Pb^2+ + 2 e-}$. $\ce{PbO2}$ est réduit : $\ce{PbO2 + 4 H+ + 2 e- -> Pb^2+ + 2 H2O}$.
2. $\ce{2 Pb^2+ + 2 H2O -> Pb + PbO2 + 4 H+}$. Non, elle est forcée par le chargeur.
3. $\dfrac{50}{5{,}0} = 10$ h.
4. $\dfrac{50 \times 3\,600}{96\,500} \approx 1{,}9$ mol.
5. Le plomb est toxique pour l’organisme et l’environnement ; le recycler évite aussi d’en extraire.
:::

#### Exercice Produire de l’aluminium
L’aluminium est produit par électrolyse de l’alumine fondue : $\ce{2 Al2O3 -> 4 Al + 3 O2}$. À la cathode : $\ce{Al^3+ + 3 e- -> Al}$. Une cuve fonctionne sous $4{,}0$ V avec une intensité de $3{,}0 \times 10^5$ A.
1. Pourquoi l’alumine doit-elle être fondue ?
2. Calculer la quantité d’électrons échangés en $24$ h.
3. En déduire la masse d’aluminium produite en $24$ h.
4. Calculer l’énergie électrique consommée en kW·h.
5. Recycler l’aluminium demande environ $5$ % de cette énergie. Quel est l’intérêt ?

::: corrige
1. Pour que les ions puissent se déplacer et laisser passer le courant.
2. $\dfrac{3{,}0 \times 10^5 \times 24 \times 3\,600}{96\,500} \approx 2{,}686 \times 10^5$ mol.
3. $n(\ce{Al}) = \dfrac{2{,}686 \times 10^5}{3} \approx 8{,}95 \times 10^4$ mol ; $m \approx 2{,}4 \times 10^6$ g, soit $2{,}4$ tonnes.
4. $E = U \times I \times \Delta t = 4{,}0 \times 3{,}0 \times 10^5 \times 24 = 2{,}88 \times 10^7$ W·h, soit $2{,}9 \times 10^4$ kW·h.
5. Le recyclage économise beaucoup d’énergie et de minerai.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
On fait l’électrolyse d’une solution de chlorure de cuivre(II) $(\ce{Cu^2+}, \ce{2 Cl-})$ avec des électrodes en graphite. Il se forme un dépôt rouge sur une électrode et du dichlore sur l’autre. L’intensité vaut $0{,}60$ A pendant $25$ min.
1. Écrire la réaction à chaque électrode en précisant son nom.
2. Écrire le bilan.
3. La constante d’équilibre de cette réaction est $K \approx 10^{-35}$. Dès qu’il s’est formé un peu de dichlore, $Q_r$ est supérieur à $K$. Justifier que la transformation est forcée.
4. Calculer la quantité d’électrons échangés.
5. Calculer la masse de cuivre déposée et le volume de dichlore formé. ($V_m = 24{,}0$ L·mol⁻¹)
6. Pourquoi faut-il travailler sous une hotte ?

::: corrige
1. Cathode : $\ce{Cu^2+ + 2 e- -> Cu}$. Anode : $\ce{2 Cl- -> Cl2 + 2 e-}$.
2. $\ce{Cu^2+ + 2 Cl- -> Cu + Cl2}$
3. $Q_r > K$ : le sens spontané est le sens inverse. La réaction observée a lieu dans le sens direct : elle est forcée par le générateur.
4. $\dfrac{0{,}60 \times 25 \times 60}{96\,500} \approx 9{,}33 \times 10^{-3}$ mol.
5. $n(\ce{Cu}) = n(\ce{Cl2}) = \dfrac{9{,}33 \times 10^{-3}}{2} \approx 4{,}66 \times 10^{-3}$ mol ; $m \approx 0{,}30$ g ; $V \approx 0{,}11$ L.
6. Le dichlore est un gaz toxique.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Une batterie lithium-ion de voiture électrique a une capacité de $150$ A·h sous une tension de $350$ V.
1. Quelle conversion d’énergie a lieu à la charge ? À la décharge ?
2. Calculer la charge électrique en coulombs, puis la quantité d’électrons échangés.
3. Calculer l’énergie stockée en kW·h.
4. La voiture consomme $15$ kW·h pour $100$ km. Calculer son autonomie.
5. La borne de recharge délivre une puissance de $7{,}0$ kW. Calculer la durée de la charge complète, en négligeant les pertes.
6. Citer un avantage et un inconvénient de ces batteries pour l’environnement.

::: corrige
1. Charge : électrique → chimique. Décharge : chimique → électrique.
2. $150 \times 3\,600 = 5{,}40 \times 10^5$ C ; $n(\ce{e-}) = \dfrac{5{,}40 \times 10^5}{96\,500} \approx 5{,}60$ mol. (Dans la vraie batterie, de nombreuses cellules en série échangent chacune cette quantité.)
3. $E = 350 \times 150 = 5{,}25 \times 10^4$ W·h, soit $52{,}5$ kW·h.
4. $\dfrac{52{,}5}{15} \times 100 = 350$ km.
5. $\dfrac{52{,}5}{7{,}0} = 7{,}5$ h.
6. Avantage : la voiture n’émet pas de $\ce{CO2}$ quand elle roule. Inconvénient : l’extraction des métaux (lithium, cobalt) consomme de l’eau et pollue.
:::

#### Exercice Défi : la photosynthèse {Approfondissement}
La photosynthèse forme du glucose : $\ce{6 CO2 + 6 H2O -> C6H12O6 + 6 O2}$. Cette transformation demande $2{,}8 \times 10^3$ kJ par mole de glucose formé.
1. La transformation est-elle spontanée ? D’où vient l’énergie ?
2. En une journée, un arbre absorbe $50$ g de $\ce{CO2}$. Calculer la quantité de glucose formée.
3. Calculer l’énergie stockée.
4. Pendant ce temps, l’arbre a reçu $6{,}0 \times 10^4$ kJ d’énergie lumineuse. Calculer le rendement de la conversion.

::: corrige
1. Non, elle est forcée : l’énergie vient de la lumière du Soleil.
2. $n(\ce{CO2}) = \dfrac{50}{44{,}0} \approx 1{,}14$ mol ; $n(\text{glucose}) = \dfrac{1{,}14}{6} \approx 0{,}19$ mol.
3. $0{,}189 \times 2{,}8 \times 10^3 \approx 5{,}3 \times 10^2$ kJ.
4. $\dfrac{530}{6{,}0 \times 10^4} \approx 0{,}0088$, soit environ $0{,}9$ %.
:::
