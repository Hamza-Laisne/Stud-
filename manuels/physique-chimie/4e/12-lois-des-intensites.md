---
titre: L’intensité et ses lois
niveau: 4e
matiere: physique-chimie
numero: 12
objectifs: Mesurer une intensité | Utiliser la loi d’unicité en série | Utiliser la loi d’additivité en dérivation | Expliquer une surintensité
---

## Le cours

### 1. Mesurer une intensité

::: rappel
- L’**intensité** $I$ du courant se mesure en **ampères** (A). $1$ A, c’est $1\,000$ mA.
- On utilise un **ampèremètre**, branché **en série** : le courant entre par la borne « A » (ou « mA ») et sort par la borne « COM ».
- Le courant va de la borne + à la borne − à l’extérieur du générateur.
:::

::: attention
Un ampèremètre branché en dérivation aux bornes d’une pile provoque un **court-circuit** : il peut être détruit.
:::

### 2. En série : une seule intensité

::: thm Loi d’unicité de l’intensité
Dans un circuit en **série**, l’intensité du courant est **la même partout**.
:::

<figure class="fig"><svg viewBox="0 0 398 136" width="398" height="136" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="364.0" y1="34.0" x2="364.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="139.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="139.0" y1="19.0" x2="139.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="149.0" y1="26.0" x2="149.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="129.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="159.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="149.0" y1="34.0" x2="239.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="239.0" y1="34.0" x2="269.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="241.0" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="267.0" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="269.0" y1="34.0" x2="364.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="50.0,34 61.0,28 61.0,40" fill="#FF5A4E"/><text x="56.0" y="23.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">0,2 A</text><line x1="34.0" y1="100.0" x2="131.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="144.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="134.8" y1="90.8" x2="153.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="134.8" y1="109.2" x2="153.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="144.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="157.0" y1="100.0" x2="241.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="254.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="244.8" y1="90.8" x2="263.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="244.8" y1="109.2" x2="263.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="254.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="267.0" y1="100.0" x2="364.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,100 51.0,94 51.0,106" fill="#FF5A4E"/><text x="56.0" y="89.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">0,2 A</text><polygon points="348.0,100 337.0,94 337.0,106" fill="#FF5A4E"/><text x="342.0" y="89.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">0,2 A</text></svg><figcaption>En série, l’intensité est la même en tout point.</figcaption></figure>


::: prop
- L’ordre des dipôles ne change pas l’intensité.
- Si on **ajoute** une lampe en série, l’intensité **diminue** : les lampes brillent moins.
:::

### 3. En dérivation : les intensités s’ajoutent

::: def Nœud et branches
- Un **nœud** est un point où se rejoignent au moins trois fils.
- La **branche principale** contient le générateur. Les autres branches sont les **branches dérivées**.
:::

::: thm Loi d’additivité des intensités
Dans un circuit en **dérivation**, l’intensité dans la branche principale est égale à la **somme** des intensités dans les branches dérivées :
$$I = I_{1} + I_{2}$$
:::

<figure class="fig"><svg viewBox="0 0 368 202" width="368" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="334.0" y1="34.0" x2="334.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="179.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="179.0" y1="19.0" x2="179.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="189.0" y1="26.0" x2="189.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="169.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="199.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="189.0" y1="34.0" x2="334.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="50.0,34 61.0,28 61.0,40" fill="#FF5A4E"/><text x="41.0" y="23.0" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">I = 0,5 A</text><line x1="34.0" y1="100.0" x2="171.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="184.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="174.8" y1="90.8" x2="193.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="174.8" y1="109.2" x2="193.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="184.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="197.0" y1="100.0" x2="334.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,100 51.0,94 51.0,106" fill="#FF5A4E"/><text x="41.0" y="89.0" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">I₁ = 0,3 A</text><line x1="34.0" y1="166.0" x2="171.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="184.0" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="174.8" y1="156.8" x2="193.2" y2="175.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="174.8" y1="175.2" x2="193.2" y2="156.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="184.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="197.0" y1="166.0" x2="334.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,166 51.0,160 51.0,172" fill="#FF5A4E"/><text x="41.0" y="155.0" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">I₂ = 0,2 A</text><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="334.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="end" font-weight="700">A</text><text x="343.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">B</text></svg><figcaption>Au nœud A, le courant se partage : 0,5 = 0,3 + 0,2. Il se rassemble au nœud B.</figcaption></figure>


::: astuce Comme une rivière
Quand une rivière se sépare en deux bras, l’eau se partage entre les deux. Quand les bras se rejoignent, on retrouve toute l’eau.
:::

::: attention
Le courant ne se partage pas toujours en deux parts égales : c’est seulement le cas si les deux branches sont **identiques**.
:::

### 4. La sécurité

::: def Surintensité
Il y a **surintensité** quand l’intensité dans un fil est **trop grande**. Le fil chauffe et peut provoquer un **incendie**.
:::

::: prop Deux causes de surintensité
- Trop d’appareils en dérivation sur la **même prise** (multiprise surchargée) : les intensités s’ajoutent.
- Un **court-circuit** : les deux bornes du générateur, ou d’un appareil, sont reliées directement par un fil.
:::

::: def Se protéger
Un **fusible** fond et ouvre le circuit si l’intensité dépasse une valeur limite. Un **disjoncteur** ouvre aussi le circuit, mais on peut le réenclencher.
:::

## Exercices

### Niveau 1 · Connaître les lois

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. L’unité de l’intensité est l’…
2. Un ampèremètre se branche en …
3. Dans un circuit en série, l’intensité est … partout.
4. Dans un circuit en dérivation, l’intensité dans la branche principale est égale à la … des intensités des branches dérivées.

::: corrige
1. ampère
2. série
3. la même
4. somme
:::

#### Exercice Convertir {Échauffement}
Recopier et compléter.
1. $0{,}25$ A = … mA
2. $80$ mA = … A
3. $1{,}4$ A = … mA
4. $5$ mA = … A

::: corrige
1. $250$ mA
2. $0{,}08$ A
3. $1\,400$ mA
4. $0{,}005$ A
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Dans un circuit en série, l’intensité est plus petite après la lampe qu’avant.
2. Un nœud est un point où se rejoignent au moins trois fils.
3. En dérivation, le courant se partage toujours en parts égales.
4. Un fusible protège les fils contre une surintensité.

::: corrige
1. **Faux.** Elle est **la même** partout.
2. **Vrai.**
3. **Faux.** Seulement si les branches sont **identiques**.
4. **Vrai.**
:::

#### Exercice Nœuds et branches
On étudie le circuit suivant.

<figure class="fig"><svg viewBox="0 0 348 202" width="348" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="314.0" y1="34.0" x2="314.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="169.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="169.0" y1="19.0" x2="169.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="179.0" y1="26.0" x2="179.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="159.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="189.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><text x="174.0" y="14.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">G</text><line x1="179.0" y1="34.0" x2="314.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="161.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="174.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="164.8" y1="90.8" x2="183.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="164.8" y1="109.2" x2="183.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="174.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="187.0" y1="100.0" x2="314.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="166.0" x2="114.3" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="127.3" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="118.1" y1="156.8" x2="136.5" y2="175.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="118.1" y1="175.2" x2="136.5" y2="156.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="127.3" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="140.3" y1="166.0" x2="207.7" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="220.7" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="220.7" y="171.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="220.7" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">M</text><line x1="233.7" y1="166.0" x2="314.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="314.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="end" font-weight="700">A</text><text x="323.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">B</text></svg></figure>


1. Combien y a-t-il de nœuds ? Les nommer.
2. Quels dipôles sont dans la branche principale ? Dans chaque branche dérivée ?
3. Quels dipôles sont traversés par la même intensité ?

::: corrige
1. Deux nœuds : A et B.
2. Branche principale : la pile. Première branche dérivée : L₁. Deuxième branche dérivée : L₂ et le moteur.
3. L₂ et le moteur M : ils sont en série dans la même branche.
:::

### Niveau 2 · Appliquer une loi

#### Exercice En série {Échauffement}
Une pile, une lampe et un moteur sont en série. Un ampèremètre placé entre la pile et la lampe indique $180$ mA.
1. Qu’indique-t-il si on le place entre la lampe et le moteur ? Quelle loi utilise-t-on ?
2. Qu’indique-t-il entre le moteur et la pile ?
3. On échange la lampe et le moteur. Que devient l’intensité ?

::: corrige
1. $180$ mA : loi d’unicité de l’intensité dans un circuit en série.
2. $180$ mA.
3. Elle ne change pas : $180$ mA.
:::

#### Exercice En dérivation {Échauffement}
On étudie le circuit suivant.

<figure class="fig"><svg viewBox="0 0 368 202" width="368" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="334.0" y1="34.0" x2="334.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="179.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="179.0" y1="19.0" x2="179.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="189.0" y1="26.0" x2="189.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="169.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="199.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="189.0" y1="34.0" x2="334.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="50.0,34 61.0,28 61.0,40" fill="#FF5A4E"/><text x="56.0" y="23.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I = ?</text><line x1="34.0" y1="100.0" x2="171.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="184.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="174.8" y1="90.8" x2="193.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="174.8" y1="109.2" x2="193.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="184.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="197.0" y1="100.0" x2="334.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,100 51.0,94 51.0,106" fill="#FF5A4E"/><text x="41.0" y="89.0" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">0,15 A</text><line x1="34.0" y1="166.0" x2="171.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="184.0" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="174.8" y1="156.8" x2="193.2" y2="175.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="174.8" y1="175.2" x2="193.2" y2="156.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="184.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="197.0" y1="166.0" x2="334.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,166 51.0,160 51.0,172" fill="#FF5A4E"/><text x="41.0" y="155.0" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">0,35 A</text><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="334.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="end" font-weight="700">A</text><text x="343.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">B</text></svg></figure>


1. Calculer l’intensité dans la branche principale.
2. Quelle lampe est traversée par le courant le plus intense ?
3. Quelle est l’intensité du courant qui revient à la pile après le nœud B ?

::: corrige
1. $0{,}15 + 0{,}35 = 0{,}5$ : $0{,}5$ A.
2. L₂.
3. $0{,}5$ A.
:::

#### Exercice Trouver l’intensité qui manque
Un circuit a deux branches dérivées. Calculer l’intensité qui manque.
1. $I = 0{,}8$ A et $I_{1} = 0{,}55$ A
2. $I_{1} = 120$ mA et $I_{2} = 0{,}3$ A
3. $I = 640$ mA et les deux branches sont identiques

::: corrige
1. $I_{2} = 0{,}8 - 0{,}55 = 0{,}25$ : $0{,}25$ A.
2. $120$ mA, c’est $0{,}12$ A. $I = 0{,}12 + 0{,}3 = 0{,}42$ : $0{,}42$ A.
3. $I_{1} = I_{2} = \dfrac{640}{2} = 320$ : $320$ mA.
:::

#### Exercice Série ou dérivation ?
On mesure l’intensité dans une pile et dans deux lampes. Dire si les lampes sont en série ou en dérivation. Justifier.
1. Pile : $0{,}22$ A ; L₁ : $0{,}22$ A ; L₂ : $0{,}22$ A
2. Pile : $0{,}45$ A ; L₁ : $0{,}25$ A ; L₂ : $0{,}2$ A

::: corrige
1. En **série** : l’intensité est la même partout.
2. En **dérivation** : $0{,}25 + 0{,}2 = 0{,}45$.
:::

#### Exercice Trois branches
Un générateur alimente trois appareils en dérivation : une lampe ($0{,}3$ A), un moteur ($0{,}7$ A) et une sonnerie.
1. L’intensité dans la branche principale est $1{,}2$ A. Calculer l’intensité dans la sonnerie.
2. On débranche le moteur. Quelle est la nouvelle intensité dans la branche principale ? (Les autres intensités ne changent pas.)

::: corrige
1. $1{,}2 - 0{,}3 - 0{,}7 = 0{,}2$ : $0{,}2$ A.
2. $0{,}3 + 0{,}2 = 0{,}5$ : $0{,}5$ A.
:::

### Niveau 3 · Expériences

#### Exercice Ajouter une lampe {Échauffement}
Une lampe est branchée sur une pile. L’intensité est $0{,}3$ A. On ajoute une deuxième lampe identique.
1. On l’ajoute en **série**. L’intensité augmente-t-elle ou diminue-t-elle ? Comment brillent les lampes ?
2. On l’ajoute en **dérivation**. La tension de la pile ne change pas. Quelle est l’intensité dans chaque lampe ? Et dans la pile ?
3. Dans quel cas la pile s’use-t-elle le plus vite ?

::: corrige
1. Elle **diminue** : les deux lampes brillent moins que la lampe seule.
2. $0{,}3$ A dans chaque lampe et $0{,}3 + 0{,}3 = 0{,}6$, soit $0{,}6$ A dans la pile.
3. En dérivation : la pile fournit une intensité plus grande.
:::

#### Exercice Les erreurs de branchement
Trouver l’erreur dans chaque cas.
1. Pour mesurer l’intensité dans une lampe, Ali branche l’ampèremètre aux bornes de la lampe.
2. L’ampèremètre d’Emma affiche « $-0{,}21$ » A.
3. Nino utilise le calibre $200$ mA pour mesurer environ $0{,}45$ A.

::: corrige
1. L’ampèremètre se branche en **série**, pas en dérivation.
2. Les bornes « A » et « COM » sont **inversées** : le courant entre par la borne « COM ».
3. $0{,}45$ A, c’est $450$ mA : le calibre $200$ mA est **trop petit**.
:::

#### Exercice Le circuit complet
On étudie le circuit suivant.

<figure class="fig"><svg viewBox="0 0 368 202" width="368" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="334.0" y1="34.0" x2="334.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="129.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="129.0" y1="19.0" x2="129.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="139.0" y1="26.0" x2="139.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="119.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="149.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="139.0" y1="34.0" x2="221.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="234.0" cy="34.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="224.8" y1="24.8" x2="243.2" y2="43.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="224.8" y1="43.2" x2="243.2" y2="24.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="234.0" y="14.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="247.0" y1="34.0" x2="334.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="50.0,34 61.0,28 61.0,40" fill="#FF5A4E"/><text x="56.0" y="23.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">0,4 A</text><line x1="34.0" y1="100.0" x2="171.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="184.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="174.8" y1="90.8" x2="193.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="174.8" y1="109.2" x2="193.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="184.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="197.0" y1="100.0" x2="334.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,100 51.0,94 51.0,106" fill="#FF5A4E"/><text x="56.0" y="89.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">0,1 A</text><line x1="34.0" y1="166.0" x2="171.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="184.0" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="174.8" y1="156.8" x2="193.2" y2="175.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="174.8" y1="175.2" x2="193.2" y2="156.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="184.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₃</text><line x1="197.0" y1="166.0" x2="334.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,166 51.0,160 51.0,172" fill="#FF5A4E"/><text x="56.0" y="155.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₃</text><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="334.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="end" font-weight="700">A</text><text x="343.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">B</text></svg></figure>


1. Quelle intensité traverse la lampe L₁ ? Justifier.
2. Calculer l’intensité $I_{3}$.
3. La lampe L₂ grille. La lampe L₁ peut-elle encore briller ? Et si c’est L₁ qui grille, que se passe-t-il ?

::: corrige
1. $0{,}4$ A : L₁ est en série avec la pile, dans la branche principale.
2. $0{,}4 - 0{,}1 = 0{,}3$ : $0{,}3$ A.
3. Oui : le courant passe encore par L₃. Si L₁ grille, la branche principale est ouverte : tout s’éteint.
:::

### Niveau 4 · La sécurité

#### Exercice La multiprise
Une multiprise supporte au maximum $16$ A. On y branche une bouilloire ($9$ A), un grille-pain ($4$ A) et une cafetière ($4{,}5$ A).
1. Ces appareils sont-ils en série ou en dérivation ?
2. Calculer l’intensité totale quand tout fonctionne.
3. Y a-t-il un danger ? Lequel ?
4. Quels appareils peut-on utiliser en même temps ? Donner toutes les paires possibles.

::: corrige
1. En dérivation.
2. $9 + 4 + 4{,}5 = 17{,}5$ : $17{,}5$ A.
3. Oui : $17{,}5 > 16$. Les fils chauffent et peuvent provoquer un incendie.
4. Toutes les paires sont possibles : bouilloire et grille-pain ($13$ A), bouilloire et cafetière ($13{,}5$ A), grille-pain et cafetière ($8{,}5$ A).
:::

#### Exercice Le court-circuit
Une pile alimente une lampe. Un élève relie les deux bornes de la **lampe** par un fil.
1. La lampe brille-t-elle encore ? Pourquoi ?
2. Que devient l’intensité dans la pile ?
3. Quel est le danger ?
4. Dans une maison, quel appareil réagit dans ce cas ?

::: corrige
1. Non : presque tout le courant passe par le fil. La lampe est en court-circuit.
2. Elle devient très grande.
3. La pile et les fils chauffent fortement : risque de brûlure et d’incendie.
4. Le disjoncteur (ou le fusible) ouvre le circuit.
:::

#### Exercice Choisir un fusible
Dans une voiture, les deux feux de croisement sont en dérivation sur la batterie. Chacun est traversé par $4{,}6$ A. Le même fusible protège les deux feux. On dispose de fusibles de $5$ A, $10$ A et $30$ A.
1. Quelle intensité traverse le fusible quand les feux sont allumés ?
2. Que se passe-t-il avec le fusible de $5$ A ?
3. Quel fusible faut-il choisir ? Pourquoi pas celui de $30$ A ?

::: corrige
1. $2 \times 4{,}6 = 9{,}2$ : $9{,}2$ A.
2. Il fond dès qu’on allume les feux : $9{,}2 > 5$.
3. Celui de $10$ A : c’est le plus petit qui supporte $9{,}2$ A. Celui de $30$ A laisserait passer une intensité trop grande et ne protégerait pas les fils.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Énoncer la loi d’unicité de l’intensité.
2. Énoncer la loi d’additivité des intensités.
3. Dessiner le schéma d’un circuit avec une pile et deux lampes en dérivation. Ajouter un ampèremètre qui mesure l’intensité dans la branche principale.
4. L’ampèremètre indique $0{,}75$ A. La première lampe est traversée par $0{,}32$ A. Calculer l’intensité dans la seconde.
5. Convertir ce résultat en milliampères.

::: corrige
1. Dans un circuit en série, l’intensité est la même partout.
2. Dans un circuit en dérivation, l’intensité dans la branche principale est égale à la somme des intensités dans les branches dérivées.
3. Le schéma :

   <figure class="fig"><svg viewBox="0 0 318 202" width="318" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="112.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="112.3" y1="19.0" x2="112.3" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="122.3" y1="26.0" x2="122.3" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="102.3" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="132.3" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="122.3" y1="34.0" x2="187.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="200.7" cy="34.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="200.7" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><line x1="213.7" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="146.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="159.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="149.8" y1="90.8" x2="168.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="149.8" y1="109.2" x2="168.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="159.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="172.0" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="166.0" x2="146.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="159.0" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="149.8" y1="156.8" x2="168.2" y2="175.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="149.8" y1="175.2" x2="168.2" y2="156.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="159.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="172.0" y1="166.0" x2="284.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="284.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg></figure>

4. $0{,}75 - 0{,}32 = 0{,}43$ : $0{,}43$ A.
5. $430$ mA.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Un chargeur alimente en dérivation une lampe de bureau et un ventilateur. La tension du chargeur est $5$ V. L’intensité dans la branche principale est $900$ mA. Le ventilateur est traversé par $0{,}5$ A.
1. Quelle est la tension aux bornes de la lampe ? Quelle loi utilise-t-on ?
2. Calculer l’intensité dans la lampe, en milliampères.
3. On éteint la lampe. Quelle est l’intensité dans la branche principale ?
4. Le chargeur peut fournir au maximum $2$ A. Peut-on ajouter en dérivation un haut-parleur qui demande $1{,}2$ A, avec la lampe et le ventilateur allumés ?

::: corrige
1. $5$ V : loi d’unicité des tensions dans un circuit en dérivation.
2. $0{,}5$ A, c’est $500$ mA. $900 - 500 = 400$ : $400$ mA.
3. $500$ mA : seul le ventilateur fonctionne.
4. $0{,}9 + 1{,}2 = 2{,}1$ : $2{,}1$ A. Non : $2{,}1 > 2$.
:::

#### Exercice Défi : le partage du courant {Approfondissement}
Un générateur fournit $1{,}4$ A à trois branches dérivées. La branche 2 est traversée par une intensité deux fois plus grande que la branche 1. La branche 3 est traversée par une intensité quatre fois plus grande que la branche 1.
1. On note $x$ l’intensité dans la branche 1, en ampères. Écrire une équation.
2. Calculer les trois intensités.
3. On ouvre la branche 3. Quelle intensité le générateur fournit-il alors ? (Les autres intensités ne changent pas.)

::: corrige
1. $x + 2x + 4x = 1{,}4$, donc $7x = 1{,}4$.
2. $x = \dfrac{1{,}4}{7} = 0{,}2$. Branche 1 : $0{,}2$ A. Branche 2 : $0{,}4$ A. Branche 3 : $0{,}8$ A.
3. $0{,}2 + 0{,}4 = 0{,}6$ : $0{,}6$ A.
:::
