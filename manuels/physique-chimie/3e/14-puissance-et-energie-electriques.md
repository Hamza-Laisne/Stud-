---
titre: Puissance et énergie électriques
niveau: 3e
matiere: physique-chimie
numero: 14
objectifs: Calculer une puissance électrique | Calculer une énergie et son coût | Comprendre une surintensité et s’en protéger | Faire des économies d’énergie
---

## Le cours

### 1. La puissance électrique

::: formule
La puissance reçue par un appareil est :
$$P = U \times I \qquad\qquad I = \dfrac{P}{U}$$
$P$ en **watts** (W), $U$ en volts (V), $I$ en ampères (A).
:::

::: rappel Un cas particulier
Pour les appareils branchés sur une prise, cette relation est exacte pour ceux qui servent à **chauffer** et pour les lampes à filament. Pour les autres, on l’utilise au collège comme une bonne approximation.
:::

::: def
La **puissance nominale** est la puissance reçue par l’appareil quand il fonctionne **normalement**, sous sa tension nominale. Elle est écrite sur l’appareil. En France, la tension du secteur est **$230$ V**.
:::

| Appareil | Puissance (ordre de grandeur) |
|---|---|
| Lampe à DEL | $5$ à $15$ W |
| Téléviseur | $100$ W |
| Aspirateur | $700$ W |
| Four, plaque de cuisson | $2\,000$ à $3\,000$ W |

::: exemple
Un sèche-cheveux porte l’indication « $230$ V – $1\,840$ W ». $I = \dfrac{1\,840}{230} = 8$ : il est traversé par $8$ A.
:::

### 2. L’énergie électrique

::: formule
$$E = P \times t$$
- $P$ en watts et $t$ en secondes : $E$ en **joules** (J).
- $P$ en kilowatts et $t$ en heures : $E$ en **kilowattheures** (kWh).
:::

::: methode Calculer un coût
1. Convertir la puissance en kW et la durée en h.
2. Calculer l’énergie en kWh.
3. Multiplier par le prix d’un kWh.
:::

::: exemple
Un four de $2{,}5$ kW fonctionne $2$ h. $E = 2{,}5 \times 2 = 5$ : $5$ kWh. Avec un prix de $0{,}20$ € par kWh : $5 \times 0{,}20 = 1$, soit $1$ €.
:::

### 3. Se protéger

::: prop La surintensité
Dans une maison, les appareils sont branchés en **dérivation**. Les intensités s’**ajoutent** dans les fils communs. Si l’intensité totale est trop grande, les fils chauffent (**effet Joule**) et peuvent provoquer un **incendie** : c’est une **surintensité**. Un **court-circuit** provoque aussi une surintensité.
:::

::: def Coupe-circuit
Un **fusible** ou un **disjoncteur** ouvre le circuit quand l’intensité dépasse une valeur fixée. Il se place **en série** sur le fil de phase, au début de la ligne.
:::

::: attention
- On ne branche pas plusieurs appareils puissants sur la même **multiprise**. L’intensité maximale est en général $16$ A, soit $230 \times 16 = 3\,680$ W.
- On ne touche jamais un appareil branché avec les mains mouillées. Le corps humain conduit le courant : risque d’**électrocution**.
:::

### 4. Économiser

::: prop
- Choisir des appareils bien classés (étiquette **A** plutôt que **G**).
- Éteindre complètement : un appareil en **veille** consomme encore.
- Le numérique consomme aussi : téléphones, box, centres de données.
:::

## Exercices

*Sauf indication contraire, la tension du secteur est $230$ V et $1$ kWh coûte $0{,}20$ €.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. La puissance se mesure en …
2. La tension du secteur est … en France.
3. L’énergie facturée se mesure en …
4. Un fusible se branche en …

::: corrige
1. watts (W)
2. $230$ V
3. kilowattheures (kWh)
4. série
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Le kilowattheure est une unité de puissance.
2. Un appareil de $2\,000$ W utilisé $1$ h consomme $2$ kWh.
3. Dans une multiprise, les intensités s’ajoutent.
4. Un appareil en veille ne consomme rien.

::: corrige
1. **Faux.** C’est une unité d’**énergie**.
2. **Vrai** : $2 \times 1 = 2$.
3. **Vrai** : les appareils sont en dérivation.
4. **Faux.** Il consomme encore un peu d’énergie.
:::

#### Exercice Lire une plaque {Échauffement}
Sur un fer à repasser, on lit « $230$ V – $2\,300$ W ».
1. Que représentent ces deux valeurs ?
2. Quelle intensité le traverse quand il fonctionne normalement ?

::: corrige
1. La tension nominale et la puissance nominale.
2. $\dfrac{2\,300}{230} = 10$ : $10$ A.
:::

### Niveau 2 · Calculer

#### Exercice Puissances et intensités {Échauffement}
1. Une lampe est traversée par $0{,}5$ A sous $12$ V. Calculer sa puissance.
2. Un chargeur fournit $2$ A sous $5$ V. Calculer sa puissance.
3. Un radiateur a une puissance de $1\,150$ W sous $230$ V. Calculer l’intensité.
4. Un appareil de $36$ W est traversé par $3$ A. Quelle est sa tension ?

::: corrige
1. $12 \times 0{,}5 = 6$ : $6$ W.
2. $5 \times 2 = 10$ : $10$ W.
3. $\dfrac{1\,150}{230} = 5$ : $5$ A.
4. $\dfrac{36}{3} = 12$ : $12$ V.
:::

#### Exercice Énergies {Échauffement}
Calculer l’énergie en kWh.
1. un four de $3$ kW pendant $1$ h $30$ min
2. un téléviseur de $120$ W pendant $5$ h
3. une bouilloire de $2\,000$ W pendant $6$ min

::: corrige
1. $3 \times 1{,}5 = 4{,}5$ : $4{,}5$ kWh.
2. $0{,}12 \times 5 = 0{,}6$ : $0{,}6$ kWh.
3. $6$ min, c’est $0{,}1$ h. $2 \times 0{,}1 = 0{,}2$ : $0{,}2$ kWh.
:::

#### Exercice Joules ou kilowattheures
Un aspirateur de $800$ W fonctionne pendant $15$ min.
1. Calculer l’énergie reçue en joules.
2. Calculer l’énergie reçue en kWh.
3. Vérifier que les deux résultats correspondent. ($1$ kWh $= 3\,600\,000$ J.)
4. Quel est le coût de cette utilisation ?

::: corrige
1. $15$ min, c’est $900$ s. $800 \times 900 = 720\,000$ : $720\,000$ J.
2. $0{,}8 \times 0{,}25 = 0{,}2$ : $0{,}2$ kWh.
3. $0{,}2 \times 3\,600\,000 = 720\,000$. C’est bien le même résultat.
4. $0{,}2 \times 0{,}20 = 0{,}04$ : $0{,}04$ €, soit $4$ centimes.
:::

#### Exercice Une facture
Au début du mois, le compteur d’un logement indique $12\,480$ kWh. À la fin du mois ($30$ jours), il indique $12\,780$ kWh.
1. Quelle énergie a été consommée ?
2. Quel est son coût ?
3. Calculer la consommation moyenne par jour.
4. En déduire la puissance moyenne utilisée, en watts. Arrondir à l’unité.

::: corrige
1. $12\,780 - 12\,480 = 300$ : $300$ kWh.
2. $300 \times 0{,}20 = 60$ : $60$ €.
3. $\dfrac{300}{30} = 10$ : $10$ kWh par jour.
4. $\dfrac{10}{24} \approx 0{,}417$ kW, soit environ $417$ W.
:::

### Niveau 3 · Sécurité et graphiques

#### Exercice La multiprise {Échauffement}
Une multiprise supporte $16$ A au maximum. On y branche une bouilloire ($2\,200$ W), un grille-pain ($900$ W) et un micro-ondes ($1\,200$ W).
1. Quelle est la puissance totale si tout fonctionne ?
2. Calculer l’intensité totale. Arrondir au dixième.
3. Quel est le danger ?
4. Quels appareils peut-on utiliser ensemble sans danger ? Donner une possibilité.

::: corrige
1. $2\,200 + 900 + 1\,200 = 4\,300$ : $4\,300$ W.
2. $\dfrac{4\,300}{230} \approx 18{,}7$ : environ $18{,}7$ A.
3. L’intensité dépasse $16$ A : c’est une surintensité, les fils chauffent et peuvent provoquer un incendie.
4. Par exemple la bouilloire et le grille-pain : $3\,100$ W, soit environ $13{,}5$ A. (Deux appareils au choix conviennent toujours ici : leur puissance totale est inférieure à $3\,680$ W.)
:::

#### Exercice Choisir un disjoncteur
On installe un chauffe-eau de $2\,990$ W sur une ligne séparée.
1. Calculer l’intensité qui le traverse.
2. On dispose de disjoncteurs de $10$ A, $16$ A et $32$ A. Lequel est trop petit ?
3. Les fils de la ligne supportent $20$ A. Lequel faut-il choisir ? Expliquer pourquoi celui de $32$ A est dangereux.

::: corrige
1. $\dfrac{2\,990}{230} = 13$ : $13$ A.
2. Celui de $10$ A : il couperait dès la mise en marche.
3. Celui de $16$ A. Avec celui de $32$ A, l’intensité pourrait dépasser $20$ A sans coupure : les fils chaufferaient trop.
:::

#### Exercice Lire un graphique
Le graphique donne la puissance consommée par un logement pendant une journée.

<figure class="fig"><svg viewBox="0 0 420 254" width="420" height="254" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="64.0" y1="34.0" x2="64.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="64.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="94.0" y1="34.0" x2="94.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="94.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4</text><line x1="124.0" y1="34.0" x2="124.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="124.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6</text><line x1="154.0" y1="34.0" x2="154.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="154.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8</text><line x1="184.0" y1="34.0" x2="184.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="184.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="214.0" y1="34.0" x2="214.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">12</text><line x1="244.0" y1="34.0" x2="244.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="244.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">14</text><line x1="274.0" y1="34.0" x2="274.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="274.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">16</text><line x1="304.0" y1="34.0" x2="304.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="304.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">18</text><line x1="334.0" y1="34.0" x2="334.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="334.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="364.0" y1="34.0" x2="364.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="364.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">22</text><line x1="394.0" y1="34.0" x2="394.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">24</text><line x1="34.0" y1="214.0" x2="394.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="218.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="184.0" x2="394.0" y2="184.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="188.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0,5</text><line x1="34.0" y1="154.0" x2="394.0" y2="154.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="158.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="124.0" x2="394.0" y2="124.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="128.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1,5</text><line x1="34.0" y1="94.0" x2="394.0" y2="94.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="98.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="64.0" x2="394.0" y2="64.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="68.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2,5</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="214.0" x2="405.0" y2="214.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,214.0 401.6,211.1 401.6,216.9" fill="#0A0F1F"/><line x1="34.0" y1="214.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">puissance (kW)</text><text x="404.0" y="247.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">heure</text><path d="M34.0 184.0L124.0 184.0L124.0 94.0L154.0 94.0L154.0 184.0L304.0 184.0L304.0 64.0L364.0 64.0L364.0 184.0L394.0 184.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. À quels moments la puissance est-elle la plus grande ? Donner une explication.
2. Calculer l’énergie consommée entre $18$ h et $22$ h.
3. Calculer l’énergie consommée entre $6$ h et $8$ h.
4. Calculer l’énergie consommée pendant toute la journée.

::: corrige
1. Entre $18$ h et $22$ h : les habitants sont rentrés (cuisine, éclairage, chauffage…).
2. $2{,}5 \times 4 = 10$ : $10$ kWh.
3. $2 \times 2 = 4$ : $4$ kWh.
4. Le reste du temps, soit $24 - 4 - 2 = 18$ h, la puissance est $0{,}5$ kW : $0{,}5 \times 18 = 9$ kWh. $10 + 4 + 9 = 23$ : $23$ kWh.
:::

#### Exercice Le court-circuit
Les deux fils d’une rallonge abîmée se touchent.
1. Comment appelle-t-on cette situation ?
2. Comment l’intensité varie-t-elle ?
3. Quel appareil protège l’installation ? Que fait-il ?
4. Que faut-il faire avant de remettre le courant ?

::: corrige
1. Un court-circuit.
2. Elle devient très grande : c’est une surintensité.
3. Le disjoncteur (ou le fusible) : il ouvre le circuit.
4. Débrancher la rallonge et la remplacer.
:::

### Niveau 4 · Problèmes

#### Exercice La veille
Une box internet consomme $10$ W en permanence. Un téléviseur en veille consomme $1$ W pendant $20$ h par jour.
1. Calculer l’énergie consommée par la box en un an ($365$ jours), en kWh.
2. Calculer celle du téléviseur en veille en un an.
3. Quel est le coût annuel de la box ? Arrondir au dixième d’euro.
4. Quelle énergie économise-t-on si on éteint la box $8$ h par nuit pendant un an ?

::: corrige
1. $0{,}01 \times 24 \times 365 = 87{,}6$ : $87{,}6$ kWh.
2. $0{,}001 \times 20 \times 365 = 7{,}3$ : $7{,}3$ kWh.
3. $87{,}6 \times 0{,}20 = 17{,}52$ : environ $17{,}50$ €.
4. $\dfrac{8}{24} \times 87{,}6 = 29{,}2$ : $29{,}2$ kWh.
:::

#### Exercice Remplacer ses ampoules
Un logement utilise $10$ lampes halogènes de $50$ W, allumées $3$ h par jour. On les remplace par des DEL de $6$ W qui éclairent autant.
1. Calculer l’énergie économisée chaque jour, en kWh.
2. Calculer l’économie d’argent en un an ($365$ jours). Arrondir à l’euro.
3. Les $10$ DEL coûtent $40$ €. Au bout de combien de mois sont-elles remboursées ? Arrondir à l’unité.

::: corrige
1. $10 \times (50 - 6) = 440$ : $440$ W, soit $0{,}44$ kW. $0{,}44 \times 3 = 1{,}32$ : $1{,}32$ kWh.
2. $1{,}32 \times 365 \times 0{,}20 = 96{,}36$ : environ $96$ €.
3. $\dfrac{96}{12} = 8$ : l’économie est d’environ $8$ € par mois. $\dfrac{40}{8} = 5$ : au bout d’environ $5$ mois.
:::

#### Exercice Recharger une voiture
La batterie d’une voiture électrique peut stocker $50$ kWh. La voiture consomme $16$ kWh pour $100$ km.
1. Quelle distance parcourt-elle avec une batterie pleine ? Arrondir à la dizaine de kilomètres.
2. Combien de temps faut-il pour la recharger complètement sur une prise de $2{,}3$ kW ? Arrondir à l’heure.
3. Et sur une borne rapide de $100$ kW ? Donner le résultat en minutes.
4. Quel est le coût d’un trajet de $100$ km ?

::: corrige
1. $\dfrac{50}{16} \times 100 = 312{,}5$ : environ $310$ km.
2. $\dfrac{50}{2{,}3} \approx 22$ : environ $22$ h.
3. $\dfrac{50}{100} = 0{,}5$ : $0{,}5$ h, soit $30$ min.
4. $16 \times 0{,}20 = 3{,}20$ : $3{,}20$ €.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Un radiateur porte l’indication « $230$ V – $1\,610$ W ».
1. Donner la signification de $1\,610$ W.
2. Calculer l’intensité qui le traverse en fonctionnement normal.
3. Calculer l’énergie consommée en $5$ h, en kWh.
4. Calculer le coût.
5. Peut-on le brancher avec un four de $2\,500$ W sur une même multiprise de $16$ A ? Justifier.

::: corrige
1. C’est la puissance nominale, reçue sous $230$ V.
2. $\dfrac{1\,610}{230} = 7$ : $7$ A.
3. $1{,}61 \times 5 = 8{,}05$ : $8{,}05$ kWh.
4. $8{,}05 \times 0{,}20 = 1{,}61$ : $1{,}61$ €.
5. Non : $1\,610 + 2\,500 = 4\,110$ W et $\dfrac{4\,110}{230} \approx 17{,}9$ : environ $17{,}9$ A, plus que $16$ A.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Une lampe de poche fonctionne avec une pile de $4{,}5$ V. L’intensité est $0{,}2$ A. La pile contient $16\,200$ J.
1. Calculer la puissance de la lampe.
2. Calculer l’énergie consommée en $10$ min, en joules.
3. Combien d’heures la pile peut-elle durer ?
4. On remplace la lampe par une DEL de $0{,}3$ W qui éclaire autant. Combien d’heures la pile dure-t-elle alors ?

::: corrige
1. $4{,}5 \times 0{,}2 = 0{,}9$ : $0{,}9$ W.
2. $10$ min, c’est $600$ s. $0{,}9 \times 600 = 540$ : $540$ J.
3. $\dfrac{16\,200}{0{,}9} = 18\,000$ : $18\,000$ s, soit $5$ h.
4. $\dfrac{16\,200}{0{,}3} = 54\,000$ : $54\,000$ s, soit $15$ h.
:::

#### Exercice Défi : un conducteur qui chauffe {Approfondissement}
Un radiateur est un conducteur ohmique de $46$ Ω branché sur $230$ V.
1. Calculer l’intensité qui le traverse, puis sa puissance.
2. Montrer que, pour un conducteur ohmique, $P = R \times I^{2}$. Vérifier avec les valeurs.
3. L’intensité dans un fil de rallonge est multipliée par $2$. Par combien la puissance perdue dans ce fil est-elle multipliée ?
4. En déduire pourquoi il faut dérouler entièrement une rallonge quand on branche un appareil puissant.

::: corrige
1. $\dfrac{230}{46} = 5$ : $5$ A. $230 \times 5 = 1\,150$ : $1\,150$ W.
2. $P = U \times I$ et $U = R \times I$, donc $P = R \times I \times I = R \times I^{2}$. $46 \times 5^{2} = 1\,150$ : c’est bien le même résultat.
3. Par $2^{2} = 4$.
4. Avec un appareil puissant, l’intensité est grande et le fil chauffe beaucoup. S’il est enroulé, l’énergie thermique ne s’échappe pas bien : le fil peut fondre.
:::
