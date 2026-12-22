---
titre: Probabilités conditionnelles et indépendance
niveau: 1re spécialité
matiere: maths
numero: 13
objectifs: Utiliser un arbre pondéré | Appliquer la formule des probabilités totales | Reconnaître des évènements indépendants | Étudier une succession d’épreuves indépendantes
---

## Le cours

### 1. Rappel : probabilité conditionnelle

::: rappel
$A$ et $B$ sont deux évènements, avec $P(A) \neq 0$. La **probabilité de $B$ sachant $A$** est :
$$P_A(B) = \frac{P(A \cap B)}{P(A)}$$
On en déduit $P(A \cap B) = P(A) \times P_A(B)$.
:::

::: attention
$P_A(B)$ et $P_B(A)$ sont en général différentes. Et $P_A(B)$ n’est pas $P(A \cap B)$ : « parmi les élèves internes, $30$ % sont des filles » est une probabilité conditionnelle ; « $30$ % des élèves sont des filles internes » est une probabilité d’intersection.
:::

### 2. Arbres pondérés

<figure class="fig"><svg viewBox="0 0 362 172" width="362" height="172" font-family="Inter"><line x1="14.0" y1="86.0" x2="154.0" y2="42.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="71.4" y="49.2" width="36.5" height="21" fill="#fff"/><text x="75.4" y="66.2" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">P</text><text x="84.4" y="66.2" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">(</text><text x="89.4" y="66.2" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">A</text><text x="98.9" y="66.2" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">)</text><line x1="14.0" y1="86.0" x2="154.0" y2="130.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="71.4" y="96.8" width="36.5" height="21" fill="#fff"/><text x="75.4" y="113.8" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">P</text><text x="84.4" y="113.8" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">(</text><text x="89.4" y="113.8" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">A</text><line x1="89.4" y1="101.8" x2="98.4" y2="101.8" stroke="#2F5BFF" stroke-width="1.2"/><text x="98.9" y="113.8" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">)</text><line x1="182.0" y1="42.0" x2="332.0" y2="20.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="240.8" y="17.1" width="44.5" height="21" fill="#fff"/><text x="244.8" y="34.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">P</text><text x="253.8" y="37.6" fill="#2F5BFF" font-size="9.5" text-anchor="start" font-weight="700">A</text><text x="261.8" y="34.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">(</text><text x="266.8" y="34.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">B</text><text x="276.2" y="34.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">)</text><line x1="182.0" y1="42.0" x2="332.0" y2="64.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="240.8" y="40.9" width="44.5" height="21" fill="#fff"/><text x="244.8" y="57.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">P</text><text x="253.8" y="61.4" fill="#2F5BFF" font-size="9.5" text-anchor="start" font-weight="700">A</text><text x="261.8" y="57.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">(</text><text x="266.8" y="57.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">B</text><line x1="266.8" y1="45.9" x2="275.8" y2="45.9" stroke="#2F5BFF" stroke-width="1.2"/><text x="276.2" y="57.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">)</text><line x1="182.0" y1="130.0" x2="332.0" y2="108.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="240.8" y="105.1" width="44.5" height="21" fill="#fff"/><text x="244.8" y="122.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">P</text><text x="253.8" y="125.6" fill="#2F5BFF" font-size="9.5" text-anchor="start" font-weight="700">A</text><line x1="253.8" y1="116.1" x2="260.6" y2="116.1" stroke="#2F5BFF" stroke-width="1.1"/><text x="261.8" y="122.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">(</text><text x="266.8" y="122.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">B</text><text x="276.2" y="122.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">)</text><line x1="182.0" y1="130.0" x2="332.0" y2="152.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="240.8" y="128.9" width="44.5" height="21" fill="#fff"/><text x="244.8" y="145.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">P</text><text x="253.8" y="149.4" fill="#2F5BFF" font-size="9.5" text-anchor="start" font-weight="700">A</text><line x1="253.8" y1="139.9" x2="260.6" y2="139.9" stroke="#2F5BFF" stroke-width="1.1"/><text x="261.8" y="145.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">(</text><text x="266.8" y="145.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">B</text><line x1="266.8" y1="133.9" x2="275.8" y2="133.9" stroke="#2F5BFF" stroke-width="1.2"/><text x="276.2" y="145.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">)</text><text x="160.0" y="47.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="160.0" y="135.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><line x1="160.0" y1="121.0" x2="169.6" y2="121.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="338.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="338.0" y="69.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="338.0" y1="55.0" x2="347.6" y2="55.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="338.0" y="113.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="338.0" y="157.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="338.0" y1="143.0" x2="347.6" y2="143.0" stroke="#0A0F1F" stroke-width="1.4"/></svg></figure>


::: prop Règles de calcul dans un arbre
- La somme des probabilités des branches qui partent d’un même nœud est $1$.
- La probabilité d’un chemin est le **produit** des probabilités de ses branches.
- La probabilité d’un évènement est la **somme** des probabilités des chemins qui y mènent.
:::

### 3. Partition et probabilités totales

::: def
Des évènements $A_1$, $A_2$, …, $A_n$, de probabilités non nulles, forment une **partition** de l’univers $\Omega$ s’ils sont deux à deux disjoints et si leur réunion est $\Omega$.
:::

Un évènement $A$ et son contraire $\overline{A}$ forment la partition la plus simple, si leurs probabilités ne sont pas nulles.

::: thm Formule des probabilités totales
Si $A_1$, $A_2$, …, $A_n$ forment une partition de $\Omega$, alors pour tout évènement $B$ :
$$P(B) = P(A_1 \cap B) + P(A_2 \cap B) + \dots + P(A_n \cap B)$$
En particulier : $P(B) = P(A) \times P_A(B) + P(\overline{A}) \times P_{\overline{A}}(B)$.
:::

::: methode Utiliser un arbre
Exemple : une usine a deux machines. La machine $A$ produit $60$ % des pièces, et $2$ % de ses pièces ont un défaut. La machine $B$ produit le reste, avec $5$ % de pièces défectueuses. On choisit une pièce au hasard et on note $D$ : « la pièce a un défaut ».

<figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,02</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,98</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,05</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,95</text></svg></figure>


1. Probabilités totales : $P(D) = 0{,}6 \times 0{,}02 + 0{,}4 \times 0{,}05 = 0{,}012 + 0{,}02 = 0{,}032$.
2. Remonter l’arbre : si la pièce a un défaut, la probabilité qu’elle vienne de $A$ est $P_D(A) = \dfrac{P(A \cap D)}{P(D)} = \dfrac{0{,}012}{0{,}032} = 0{,}375$.
:::

### 4. Indépendance

::: def
Deux évènements $A$ et $B$ sont **indépendants** si $P(A \cap B) = P(A) \times P(B)$.
:::

::: prop
- Si $P(A) \neq 0$, alors $A$ et $B$ sont indépendants si, et seulement si, $P_A(B) = P(B)$ : savoir que $A$ est réalisé ne change pas la probabilité de $B$.
- Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $B$ le sont aussi.
:::

::: exemple Démonstration du second point
$A$ et $B$ sont indépendants. $P(B) = P(A \cap B) + P(\overline{A} \cap B)$, donc $P(\overline{A} \cap B) = P(B) - P(A)P(B) = (1 - P(A))P(B) = P(\overline{A}) \times P(B)$.
:::

::: attention
Ne pas confondre « indépendants » et « incompatibles ». Si $A$ et $B$ sont incompatibles, alors $P(A \cap B) = 0$ : si leurs probabilités ne sont pas nulles, ils ne sont pas indépendants.
:::

### 5. Succession d’épreuves indépendantes

::: def
Des épreuves sont **indépendantes** si le résultat de chacune ne dépend pas des résultats des autres. Une **épreuve de Bernoulli** est une épreuve qui a deux issues : le succès, de probabilité $p$, et l’échec, de probabilité $1 - p$.
:::

::: prop
Quand on répète des épreuves indépendantes, la probabilité d’une suite de résultats est le **produit** des probabilités de chaque résultat.
:::

::: methode Répéter une épreuve de Bernoulli
Exemple : un joueur réussit un tir sur quatre. Il tire trois fois, de façon indépendante. On note $S$ le succès et $E$ l’échec. Quelle est la probabilité d’avoir exactement un succès ?

<figure class="fig"><svg viewBox="0 0 406 394" width="406" height="394" font-family="Inter"><text x="371.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="371.0" y="77.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">E</text><text x="245.0" y="52.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="371.0" y="127.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="371.0" y="177.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">E</text><text x="245.0" y="152.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">E</text><text x="119.0" y="102.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="371.0" y="227.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="371.0" y="277.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">E</text><text x="245.0" y="252.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="371.0" y="327.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="371.0" y="377.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">E</text><text x="245.0" y="352.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">E</text><text x="119.0" y="302.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">E</text><line x1="14.0" y1="197.0" x2="113.0" y2="97.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="75.0" y="112.0" width="18" height="30" fill="#fff"/><text x="84.0" y="124.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">1</text><line x1="78.8" y1="127.0" x2="89.2" y2="127.0" stroke="#2F5BFF" stroke-width="1.1"/><text x="84.0" y="139.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="14.0" y1="197.0" x2="113.0" y2="297.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="75.0" y="252.0" width="18" height="30" fill="#fff"/><text x="84.0" y="264.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text><line x1="78.8" y1="267.0" x2="89.2" y2="267.0" stroke="#2F5BFF" stroke-width="1.1"/><text x="84.0" y="279.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="266.0" y1="47.0" x2="365.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="327.0" y="14.5" width="18" height="30" fill="#fff"/><text x="336.0" y="26.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">1</text><line x1="330.8" y1="29.5" x2="341.2" y2="29.5" stroke="#2F5BFF" stroke-width="1.1"/><text x="336.0" y="42.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="266.0" y1="47.0" x2="365.0" y2="72.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="327.0" y="49.5" width="18" height="30" fill="#fff"/><text x="336.0" y="61.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text><line x1="330.8" y1="64.5" x2="341.2" y2="64.5" stroke="#2F5BFF" stroke-width="1.1"/><text x="336.0" y="77.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="266.0" y1="147.0" x2="365.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="327.0" y="114.5" width="18" height="30" fill="#fff"/><text x="336.0" y="126.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">1</text><line x1="330.8" y1="129.5" x2="341.2" y2="129.5" stroke="#2F5BFF" stroke-width="1.1"/><text x="336.0" y="142.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="266.0" y1="147.0" x2="365.0" y2="172.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="327.0" y="149.5" width="18" height="30" fill="#fff"/><text x="336.0" y="161.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text><line x1="330.8" y1="164.5" x2="341.2" y2="164.5" stroke="#2F5BFF" stroke-width="1.1"/><text x="336.0" y="177.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="140.0" y1="97.0" x2="239.0" y2="47.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="201.0" y="47.0" width="18" height="30" fill="#fff"/><text x="210.0" y="59.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">1</text><line x1="204.8" y1="62.0" x2="215.2" y2="62.0" stroke="#2F5BFF" stroke-width="1.1"/><text x="210.0" y="74.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="140.0" y1="97.0" x2="239.0" y2="147.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="201.0" y="117.0" width="18" height="30" fill="#fff"/><text x="210.0" y="129.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text><line x1="204.8" y1="132.0" x2="215.2" y2="132.0" stroke="#2F5BFF" stroke-width="1.1"/><text x="210.0" y="144.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="266.0" y1="247.0" x2="365.0" y2="222.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="327.0" y="214.5" width="18" height="30" fill="#fff"/><text x="336.0" y="226.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">1</text><line x1="330.8" y1="229.5" x2="341.2" y2="229.5" stroke="#2F5BFF" stroke-width="1.1"/><text x="336.0" y="242.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="266.0" y1="247.0" x2="365.0" y2="272.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="327.0" y="249.5" width="18" height="30" fill="#fff"/><text x="336.0" y="261.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text><line x1="330.8" y1="264.5" x2="341.2" y2="264.5" stroke="#2F5BFF" stroke-width="1.1"/><text x="336.0" y="277.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="266.0" y1="347.0" x2="365.0" y2="322.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="327.0" y="314.5" width="18" height="30" fill="#fff"/><text x="336.0" y="326.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">1</text><line x1="330.8" y1="329.5" x2="341.2" y2="329.5" stroke="#2F5BFF" stroke-width="1.1"/><text x="336.0" y="342.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="266.0" y1="347.0" x2="365.0" y2="372.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="327.0" y="349.5" width="18" height="30" fill="#fff"/><text x="336.0" y="361.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text><line x1="330.8" y1="364.5" x2="341.2" y2="364.5" stroke="#2F5BFF" stroke-width="1.1"/><text x="336.0" y="377.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="140.0" y1="297.0" x2="239.0" y2="247.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="201.0" y="247.0" width="18" height="30" fill="#fff"/><text x="210.0" y="259.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">1</text><line x1="204.8" y1="262.0" x2="215.2" y2="262.0" stroke="#2F5BFF" stroke-width="1.1"/><text x="210.0" y="274.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="140.0" y1="297.0" x2="239.0" y2="347.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="201.0" y="317.0" width="18" height="30" fill="#fff"/><text x="210.0" y="329.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text><line x1="204.8" y1="332.0" x2="215.2" y2="332.0" stroke="#2F5BFF" stroke-width="1.1"/><text x="210.0" y="344.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text></svg></figure>




1. Trois chemins donnent exactement un succès : $SEE$, $ESE$ et $EES$.
2. Chacun a pour probabilité $\dfrac{1}{4} \times \dfrac{3}{4} \times \dfrac{3}{4} = \dfrac{9}{64}$.
3. La probabilité cherchée est $3 \times \dfrac{9}{64} = \dfrac{27}{64}$.
:::

::: astuce « Au moins un »
L’évènement contraire de « au moins un succès » est « aucun succès ». Dans l’exemple, la probabilité d’avoir au moins un succès est $1 - \left(\dfrac{3}{4}\right)^3 = 1 - \dfrac{27}{64} = \dfrac{37}{64}$.
:::

## Exercices

### Niveau 1 · Probabilités conditionnelles

#### Exercice Lire un tableau {Échauffement}
Dans un lycée, on interroge $200$ élèves de première.

| | Fille | Garçon | Total |
|---|---|---|---|
| Interne | $24$ | $16$ | $40$ |
| Externe ou demi-pensionnaire | $86$ | $74$ | $160$ |
| Total | $110$ | $90$ | $200$ |

On choisit un élève au hasard. On note $F$ : « c’est une fille » et $I$ : « l’élève est interne ».
1. Calculer $P(F)$, $P(I)$ et $P(F \cap I)$.
2. Calculer $P_I(F)$ et $P_F(I)$. Traduire chacune par une phrase.

::: corrige
1. $P(F) = \dfrac{110}{200} = 0{,}55$ ; $P(I) = \dfrac{40}{200} = 0{,}2$ ; $P(F \cap I) = \dfrac{24}{200} = 0{,}12$.
2. $P_I(F) = \dfrac{24}{40} = 0{,}6$ : parmi les internes, $60$ % sont des filles. $P_F(I) = \dfrac{24}{110} = \dfrac{12}{55} \approx 0{,}22$ : parmi les filles, environ $22$ % sont internes.
:::

#### Exercice Avec les formules {Échauffement}
1. $P(A) = 0{,}4$ et $P(A \cap B) = 0{,}1$. Calculer $P_A(B)$.
2. $P(A) = 0{,}7$ et $P_A(B) = 0{,}3$. Calculer $P(A \cap B)$.
3. $P(A \cap B) = 0{,}18$ et $P_B(A) = 0{,}6$. Calculer $P(B)$.

::: corrige
1. $\dfrac{0{,}1}{0{,}4} = 0{,}25$
2. $0{,}7 \times 0{,}3 = 0{,}21$
3. $P(B) = \dfrac{0{,}18}{0{,}6} = 0{,}3$
:::

#### Exercice Compléter un arbre
1. Recopier l’arbre et le compléter.

<figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><line x1="119.0" y1="98.0" x2="128.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,3</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,8</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,9</text></svg></figure>


2. Calculer $P(A \cap B)$ et $P(\overline{A} \cap B)$.
3. En déduire $P(B)$.

::: corrige
1. $P_A(\overline{B}) = 0{,}2$ ; $P(\overline{A}) = 0{,}7$ ; $P_{\overline{A}}(B) = 0{,}1$.
2. $P(A \cap B) = 0{,}3 \times 0{,}8 = 0{,}24$ et $P(\overline{A} \cap B) = 0{,}7 \times 0{,}1 = 0{,}07$.
3. $P(B) = 0{,}24 + 0{,}07 = 0{,}31$
:::

### Niveau 2 · Probabilités totales

#### Exercice Le trajet du lycée {Échauffement}
Yanis prend le bus $70$ % du temps et son vélo sinon. Quand il prend le bus, il est en retard une fois sur dix. À vélo, il est en retard une fois sur vingt. On choisit un jour au hasard. On note $B$ : « il prend le bus » et $R$ : « il est en retard ».
1. Traduire la situation par un arbre pondéré.
2. Calculer la probabilité qu’il soit en retard.
3. Il est en retard. Quelle est la probabilité qu’il ait pris le bus ? Arrondir au centième.

::: corrige
1. Voici l’arbre pondéré.

<figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="119.0" y1="98.0" x2="128.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,7</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,3</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,1</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,9</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,05</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,95</text></svg></figure>


2. $P(R) = 0{,}7 \times 0{,}1 + 0{,}3 \times 0{,}05 = 0{,}07 + 0{,}015 = 0{,}085$
3. $P_R(B) = \dfrac{0{,}07}{0{,}085} \approx 0{,}82$
:::

#### Exercice Trois fournisseurs
Un magasin de téléphones a trois fournisseurs. Le premier livre $50$ % des téléphones, le deuxième $30$ % et le troisième $20$ %. La proportion de téléphones reconditionnés est $10$ % chez le premier, $20$ % chez le deuxième et $40$ % chez le troisième. On choisit un téléphone au hasard. On note $A_1$, $A_2$ et $A_3$ les évènements « le téléphone vient du fournisseur $1$, $2$, $3$ » et $R$ : « le téléphone est reconditionné ».
1. Pourquoi $A_1$, $A_2$ et $A_3$ forment-ils une partition de l’univers ?
2. Calculer $P(R)$.
3. Le téléphone est reconditionné. De quel fournisseur vient-il le plus probablement ?

::: corrige
1. Chaque téléphone vient d’un fournisseur et d’un seul.
2. $P(R) = 0{,}5 \times 0{,}1 + 0{,}3 \times 0{,}2 + 0{,}2 \times 0{,}4 = 0{,}05 + 0{,}06 + 0{,}08 = 0{,}19$
3. $P_R(A_1) = \dfrac{0{,}05}{0{,}19}$, $P_R(A_2) = \dfrac{0{,}06}{0{,}19}$ et $P_R(A_3) = \dfrac{0{,}08}{0{,}19}$. La plus grande est la troisième, environ $0{,}42$ : il vient le plus probablement du fournisseur $3$.
:::

#### Exercice Deux tirages sans remise
Un sac contient $5$ jetons rouges et $3$ jetons bleus. On tire successivement deux jetons, sans remettre le premier dans le sac.
1. Construire un arbre pondéré. On note $R_1$ : « le premier jeton est rouge » et $R_2$ : « le second jeton est rouge ».
2. Calculer la probabilité de tirer deux jetons rouges.
3. Calculer la probabilité que le second jeton soit rouge.
4. Calculer la probabilité de tirer deux jetons de couleurs différentes.

::: corrige
1. Voici l’arbre pondéré.

<figure class="fig"><svg viewBox="0 0 280 200" width="280" height="200" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R₂</text><text x="245.0" y="79.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R₂</text><line x1="245.0" y1="65.0" x2="264.2" y2="65.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="53.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R₁</text><text x="245.0" y="131.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R₂</text><text x="245.0" y="183.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R₂</text><line x1="245.0" y1="169.0" x2="264.2" y2="169.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="157.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R₁</text><line x1="119.0" y1="143.0" x2="138.2" y2="143.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="100.0" x2="113.0" y2="48.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="61.0" y="55.9" width="18" height="30" fill="#fff"/><text x="70.0" y="67.9" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">5</text><line x1="64.8" y1="70.9" x2="75.2" y2="70.9" stroke="#2F5BFF" stroke-width="1.1"/><text x="70.0" y="83.4" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">8</text><line x1="14.0" y1="100.0" x2="113.0" y2="152.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="61.0" y="114.1" width="18" height="30" fill="#fff"/><text x="70.0" y="126.1" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text><line x1="64.8" y1="129.1" x2="75.2" y2="129.1" stroke="#2F5BFF" stroke-width="1.1"/><text x="70.0" y="141.6" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">8</text><line x1="140.0" y1="48.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="187.0" y="18.4" width="18" height="30" fill="#fff"/><text x="196.0" y="30.4" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="190.8" y1="33.4" x2="201.2" y2="33.4" stroke="#2F5BFF" stroke-width="1.1"/><text x="196.0" y="45.9" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">7</text><line x1="140.0" y1="48.0" x2="239.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="187.0" y="47.6" width="18" height="30" fill="#fff"/><text x="196.0" y="59.6" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text><line x1="190.8" y1="62.6" x2="201.2" y2="62.6" stroke="#2F5BFF" stroke-width="1.1"/><text x="196.0" y="75.1" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">7</text><line x1="140.0" y1="152.0" x2="239.0" y2="126.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="187.0" y="122.4" width="18" height="30" fill="#fff"/><text x="196.0" y="134.4" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">5</text><line x1="190.8" y1="137.4" x2="201.2" y2="137.4" stroke="#2F5BFF" stroke-width="1.1"/><text x="196.0" y="149.9" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">7</text><line x1="140.0" y1="152.0" x2="239.0" y2="178.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="187.0" y="151.6" width="18" height="30" fill="#fff"/><text x="196.0" y="163.6" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">2</text><line x1="190.8" y1="166.6" x2="201.2" y2="166.6" stroke="#2F5BFF" stroke-width="1.1"/><text x="196.0" y="179.1" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">7</text></svg></figure>



2. $\dfrac{5}{8} \times \dfrac{4}{7} = \dfrac{20}{56} = \dfrac{5}{14}$
3. $\dfrac{20}{56} + \dfrac{3}{8} \times \dfrac{5}{7} = \dfrac{20}{56} + \dfrac{15}{56} = \dfrac{35}{56} = \dfrac{5}{8}$
4. $\dfrac{5}{8} \times \dfrac{3}{7} + \dfrac{3}{8} \times \dfrac{5}{7} = \dfrac{15}{56} + \dfrac{15}{56} = \dfrac{15}{28}$
:::

#### Exercice Retrouver une probabilité inconnue
$A$ et $B$ sont deux évènements avec $P(A) = 0{,}6$, $P_A(B) = 0{,}5$ et $P(B) = 0{,}42$.
1. Calculer $P(A \cap B)$, puis $P(\overline{A} \cap B)$.
2. En déduire $P_{\overline{A}}(B)$.

::: corrige
1. $P(A \cap B) = 0{,}6 \times 0{,}5 = 0{,}3$. D’après la formule des probabilités totales, $P(\overline{A} \cap B) = 0{,}42 - 0{,}3 = 0{,}12$.
2. $P_{\overline{A}}(B) = \dfrac{0{,}12}{0{,}4} = 0{,}3$
:::

### Niveau 3 · Indépendance et répétition

#### Exercice Indépendants ou non ? {Échauffement}
Dans chaque cas, dire si $A$ et $B$ sont indépendants.
1. $P(A) = 0{,}5$, $P(B) = 0{,}3$ et $P(A \cap B) = 0{,}15$
2. $P(A) = 0{,}2$, $P(B) = 0{,}6$ et $P(A \cap B) = 0{,}1$
3. $P(A) = 0{,}4$, $P(B) = 0{,}25$ et $P(A \cup B) = 0{,}55$

::: corrige
1. $0{,}5 \times 0{,}3 = 0{,}15$ : oui.
2. $0{,}2 \times 0{,}6 = 0{,}12 \neq 0{,}1$ : non.
3. $P(A \cap B) = 0{,}4 + 0{,}25 - 0{,}55 = 0{,}1$ et $0{,}4 \times 0{,}25 = 0{,}1$ : oui.
:::

#### Exercice Avec un jeu de cartes
On tire une carte au hasard dans un jeu de $32$ cartes. On note $R$ : « la carte est un roi », $C$ : « la carte est un cœur » et $F$ : « la carte est une figure », c’est-à-dire un valet, une dame ou un roi.
1. $R$ et $C$ sont-ils indépendants ?
2. $R$ et $F$ sont-ils indépendants ?

::: corrige
1. $P(R) = \dfrac{4}{32} = \dfrac{1}{8}$, $P(C) = \dfrac{8}{32} = \dfrac{1}{4}$ et $P(R \cap C) = \dfrac{1}{32}$. Or $\dfrac{1}{8} \times \dfrac{1}{4} = \dfrac{1}{32}$ : oui.
2. $P(F) = \dfrac{12}{32} = \dfrac{3}{8}$ et $P(R \cap F) = P(R) = \dfrac{1}{8}$. Or $\dfrac{1}{8} \times \dfrac{3}{8} = \dfrac{3}{64} \neq \dfrac{1}{8}$ : non.
:::

#### Exercice Deux épreuves indépendantes
On lance un dé équilibré à six faces, puis une pièce équilibrée.
1. Quelle est la probabilité d’obtenir $6$, puis pile ?
2. Quelle est la probabilité d’obtenir un nombre pair, puis face ?
3. Quelle est la probabilité d’obtenir $6$ au dé ou pile à la pièce ?

::: corrige
Les deux épreuves sont indépendantes.
1. $\dfrac{1}{6} \times \dfrac{1}{2} = \dfrac{1}{12}$
2. $\dfrac{3}{6} \times \dfrac{1}{2} = \dfrac{1}{4}$
3. $\dfrac{1}{6} + \dfrac{1}{2} - \dfrac{1}{12} = \dfrac{2 + 6 - 1}{12} = \dfrac{7}{12}$
:::

#### Exercice Trois feux tricolores
Sur son trajet, Inès rencontre trois feux. Chaque feu est vert avec la probabilité $0{,}6$ quand elle arrive, indépendamment des autres.
1. Représenter la situation par un arbre pondéré.
2. Calculer la probabilité que les trois feux soient verts.
3. Calculer la probabilité qu’exactement deux feux soient verts.
4. Calculer la probabilité qu’au moins un feu ne soit pas vert.

::: corrige
1. On note $V$ : « le feu est vert ».

<figure class="fig"><svg viewBox="0 0 406 282" width="406" height="282" font-family="Inter"><text x="371.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><text x="371.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><line x1="371.0" y1="47.0" x2="380.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="245.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><text x="371.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><text x="371.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><line x1="371.0" y1="115.0" x2="380.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="245.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><line x1="245.0" y1="98.0" x2="254.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="78.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><text x="371.0" y="163.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><text x="371.0" y="197.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><line x1="371.0" y1="183.0" x2="380.6" y2="183.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="245.0" y="180.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><text x="371.0" y="231.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><text x="371.0" y="265.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><line x1="371.0" y1="251.0" x2="380.6" y2="251.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="245.0" y="248.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><line x1="245.0" y1="234.0" x2="254.6" y2="234.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="214.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><line x1="119.0" y1="200.0" x2="128.6" y2="200.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="141.0" x2="113.0" y2="73.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="106.9" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="14.0" y1="141.0" x2="113.0" y2="209.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="183.1" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="266.0" y1="39.0" x2="365.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="322.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="266.0" y1="39.0" x2="365.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="322.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="266.0" y1="107.0" x2="365.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="322.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="266.0" y1="107.0" x2="365.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="322.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="140.0" y1="73.0" x2="239.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="140.0" y1="73.0" x2="239.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="266.0" y1="175.0" x2="365.0" y2="158.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="322.0" y="169.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="266.0" y1="175.0" x2="365.0" y2="192.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="322.0" y="188.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="266.0" y1="243.0" x2="365.0" y2="226.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="322.0" y="237.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="266.0" y1="243.0" x2="365.0" y2="260.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="322.0" y="256.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="140.0" y1="209.0" x2="239.0" y2="175.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="194.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="140.0" y1="209.0" x2="239.0" y2="243.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="232.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text></svg></figure>




2. $0{,}6^3 = 0{,}216$
3. Trois chemins ont exactement deux feux verts : $3 \times 0{,}6^2 \times 0{,}4 = 0{,}432$.
4. $1 - 0{,}216 = 0{,}784$
:::

### Niveau 4 · Problèmes

#### Exercice Un test de dépistage {Bac}
Une maladie touche $2$ % d’une population. Un test donne un résultat positif pour $95$ % des personnes malades, et pour $4$ % des personnes non malades. On choisit une personne au hasard. On note $M$ : « la personne est malade » et $T$ : « le test est positif ».
1. Construire un arbre pondéré.
2. Montrer que $P(T) = 0{,}0582$.
3. Le test est positif. Quelle est la probabilité que la personne soit malade ? Arrondir au centième. Commenter.
4. Le test est négatif. Quelle est la probabilité que la personne soit malade ? Donner l’arrondi à $10^{-4}$.

::: corrige
1. Voici l’arbre pondéré.

<figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">M</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">M</text><line x1="119.0" y1="98.0" x2="128.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,02</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,98</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,95</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,05</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,04</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,96</text></svg></figure>


2. $P(T) = 0{,}02 \times 0{,}95 + 0{,}98 \times 0{,}04 = 0{,}019 + 0{,}0392 = 0{,}0582$
3. $P_T(M) = \dfrac{0{,}019}{0{,}0582} \approx 0{,}33$. Seule une personne sur trois environ est malade parmi celles dont le test est positif : comme la maladie est rare, il y a beaucoup de « faux positifs ». Un second examen est nécessaire.
4. $P(\overline{T}) = 1 - 0{,}0582 = 0{,}9418$ et $P(M \cap \overline{T}) = 0{,}02 \times 0{,}05 = 0{,}001$. $P_{\overline{T}}(M) = \dfrac{0{,}001}{0{,}9418} \approx 0{,}0011$.
:::

#### Exercice Un QCM au hasard
Un QCM comporte quatre questions. Pour chacune, trois réponses sont proposées et une seule est exacte. Nour répond au hasard aux quatre questions, de façon indépendante.
1. Quelle est la probabilité d’avoir quatre réponses exactes ?
2. Quelle est la probabilité de n’avoir aucune réponse exacte ?
3. Combien de chemins de l’arbre contiennent exactement une réponse exacte ? En déduire la probabilité d’avoir exactement une réponse exacte.
4. En déduire la probabilité d’avoir au moins deux réponses exactes.

::: corrige
1. $\left(\dfrac{1}{3}\right)^4 = \dfrac{1}{81}$
2. $\left(\dfrac{2}{3}\right)^4 = \dfrac{16}{81}$
3. La réponse exacte peut être à la question $1$, $2$, $3$ ou $4$ : il y a $4$ chemins. La probabilité est $4 \times \dfrac{1}{3} \times \left(\dfrac{2}{3}\right)^3 = \dfrac{32}{81}$.
4. $1 - \dfrac{16}{81} - \dfrac{32}{81} = \dfrac{33}{81} = \dfrac{11}{27}$
:::

#### Exercice La valeur de $p$
Un site web tire au sort des clients. Un client gagne avec la probabilité $p$, avec $0 < p < 1$. Il joue deux fois, de façon indépendante.
1. Exprimer en fonction de $p$ la probabilité $f(p)$ de gagner exactement une fois.
2. Pour quelle valeur de $p$ cette probabilité est-elle maximale ? Que vaut alors $f(p)$ ?
3. Pour quelles valeurs de $p$ a-t-on $f(p) = 0{,}32$ ?

::: corrige
1. Deux chemins : $p(1 - p) + (1 - p)p = 2p(1 - p)$, donc $f(p) = -2p^2 + 2p$.
2. C’est un trinôme avec $a = -2 < 0$ : son maximum est atteint en $p = -\dfrac{2}{2 \times (-2)} = \dfrac{1}{2}$, et $f\left(\dfrac{1}{2}\right) = \dfrac{1}{2}$.
3. $-2p^2 + 2p - 0{,}32 = 0$, soit $p^2 - p + 0{,}16 = 0$. $\Delta = 1 - 0{,}64 = 0{,}36$ : $p = \dfrac{1 - 0{,}6}{2} = 0{,}2$ ou $p = \dfrac{1 + 0{,}6}{2} = 0{,}8$.
:::

#### Exercice Estimer $\pi$ au hasard {Algorithmique}
On choisit au hasard un point $M(x \,;\, y)$ dans le carré formé par les points dont les coordonnées sont comprises entre $0$ et $1$. On admet que la probabilité que $M$ soit dans une partie du carré est égale à l’aire de cette partie.
1. Quelle est l’aire du quart de disque de centre $O$ et de rayon $1$ situé dans ce carré ?
2. À quelle condition sur $x$ et $y$ le point $M$ est-il dans ce quart de disque ?
3. La fonction suivante place $n$ points au hasard. Expliquer ce qu’elle renvoie.
```
from random import random

def estimation(n):
    c = 0
    for k in range(n):
        x = random()
        y = random()
        if x ** 2 + y ** 2 <= 1:
            c = c + 1
    return 4 * c / n
```
4. Modifier cette fonction pour estimer l’aire de la partie du carré située sous la parabole d’équation $y = x^2$.

::: corrige
1. $\dfrac{\pi \times 1^2}{4} = \dfrac{\pi}{4}$
2. $OM \leqslant 1$, c’est-à-dire $x^2 + y^2 \leqslant 1$.
3. $\dfrac{c}{n}$ est la fréquence des points tombés dans le quart de disque. Quand $n$ est grand, elle est proche de $\dfrac{\pi}{4}$. La fonction renvoie donc une valeur approchée de $\pi$.
4. On remplace le test par `if y <= x ** 2:` et la dernière ligne par `return c / n`.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
Une salle de sport propose deux abonnements. $65$ % des adhérents ont l’abonnement « Liberté » et les autres l’abonnement « Matin ». $40$ % des abonnés « Liberté » et $80$ % des abonnés « Matin » viennent au moins deux fois par semaine. On choisit un adhérent au hasard. On note $L$ : « il a l’abonnement Liberté » et $S$ : « il vient au moins deux fois par semaine ».
1. Construire un arbre pondéré.
2. Calculer $P(L \cap S)$ et interpréter.
3. Montrer que $P(S) = 0{,}54$.
4. L’adhérent vient au moins deux fois par semaine. Calculer la probabilité qu’il ait l’abonnement « Liberté », arrondie au centième.
5. $L$ et $S$ sont-ils indépendants ?

::: corrige
1. Voici l’arbre pondéré.

<figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">L</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">L</text><line x1="119.0" y1="98.0" x2="128.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,65</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,35</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,8</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,2</text></svg></figure>


2. $0{,}65 \times 0{,}4 = 0{,}26$ : $26$ % des adhérents ont l’abonnement « Liberté » et viennent au moins deux fois par semaine.
3. $P(S) = 0{,}26 + 0{,}35 \times 0{,}8 = 0{,}26 + 0{,}28 = 0{,}54$
4. $P_S(L) = \dfrac{0{,}26}{0{,}54} \approx 0{,}48$
5. $P_L(S) = 0{,}4$ et $P(S) = 0{,}54$ sont différents : non.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
**Partie A.** $A$ et $B$ sont deux évènements indépendants, avec $P(A) = 0{,}3$ et $P(B) = 0{,}5$.
1. Calculer $P(A \cap B)$ et $P(A \cup B)$.
2. Donner $P_A(B)$ et $P_{\overline{A}}(B)$.

**Partie B.** Une archère touche le centre de la cible avec la probabilité $0{,}8$. Elle tire trois flèches, de façon indépendante.
1. Représenter la situation par un arbre pondéré.
2. Calculer la probabilité qu’elle touche le centre trois fois.
3. Calculer la probabilité qu’elle touche le centre exactement une fois.
4. Calculer la probabilité qu’elle touche le centre au moins une fois.

::: corrige
**Partie A.**
1. $P(A \cap B) = 0{,}3 \times 0{,}5 = 0{,}15$ et $P(A \cup B) = 0{,}3 + 0{,}5 - 0{,}15 = 0{,}65$.
2. Par indépendance, $P_A(B) = P(B) = 0{,}5$. $\overline{A}$ et $B$ sont aussi indépendants, donc $P_{\overline{A}}(B) = 0{,}5$.

**Partie B.** On note $C$ : « la flèche touche le centre ».
1. L’arbre a trois niveaux. À chaque nœud partent une branche $C$ de probabilité $0{,}8$ et une branche $\overline{C}$ de probabilité $0{,}2$.
2. $0{,}8^3 = 0{,}512$
3. $3 \times 0{,}8 \times 0{,}2^2 = 0{,}096$
4. $1 - 0{,}2^3 = 1 - 0{,}008 = 0{,}992$
:::

#### Exercice Défi : une marche au hasard {Approfondissement}
Un robot est sur une droite graduée, à l’abscisse $0$. À chaque étape, il avance d’une unité vers la droite avec la probabilité $\dfrac{2}{3}$, ou d’une unité vers la gauche avec la probabilité $\dfrac{1}{3}$. Les déplacements sont indépendants.
1. Quelles sont les abscisses possibles après $2$ étapes ? Calculer la probabilité de chacune.
2. Peut-il revenir à l’abscisse $0$ après $3$ étapes ? Justifier.
3. Calculer la probabilité qu’il soit à l’abscisse $0$ après $4$ étapes.

::: corrige
1. $2$ avec la probabilité $\left(\dfrac{2}{3}\right)^2 = \dfrac{4}{9}$ ; $0$ avec la probabilité $2 \times \dfrac{2}{3} \times \dfrac{1}{3} = \dfrac{4}{9}$ ; $-2$ avec la probabilité $\left(\dfrac{1}{3}\right)^2 = \dfrac{1}{9}$.
2. Non : il faut autant de déplacements vers la droite que vers la gauche, donc un nombre pair d’étapes.
3. Il faut exactement deux déplacements vers la droite (D) et deux vers la gauche (G) : DDGG, DGDG, DGGD, GDDG, GDGD et GGDD, soit $6$ chemins. La probabilité est $6 \times \left(\dfrac{2}{3}\right)^2 \times \left(\dfrac{1}{3}\right)^2 = \dfrac{24}{81} = \dfrac{8}{27}$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Probabilités totales
Calculer $P(B)$.
1. $P(A) = 0{,}6$, $P_A(B) = 0{,}6$ et $P_{\overline{A}}(B) = 0{,}9$
2. $P(A) = 0{,}2$, $P_A(B) = 0{,}7$ et $P_{\overline{A}}(B) = 0{,}5$
3. $P(A) = 0{,}1$, $P_A(B) = 0{,}7$ et $P_{\overline{A}}(B) = 0{,}2$
4. $P(A) = 0{,}6$, $P_A(B) = 0{,}2$ et $P_{\overline{A}}(B) = 0{,}3$
5. $P(A) = 0{,}4$, $P_A(B) = 0{,}9$ et $P_{\overline{A}}(B) = 0{,}8$
6. $P(A) = 0{,}8$, $P_A(B) = 0{,}4$ et $P_{\overline{A}}(B) = 0{,}5$
7. $P(A) = 0{,}9$, $P_A(B) = 0{,}1$ et $P_{\overline{A}}(B) = 0{,}3$
8. $P(A) = 0{,}8$, $P_A(B) = 0{,}4$ et $P_{\overline{A}}(B) = 0{,}7$

::: corrige
1. $0{,}6 \times 0{,}6 + 0{,}4 \times 0{,}9 = 0{,}72$
2. $0{,}2 \times 0{,}7 + 0{,}8 \times 0{,}5 = 0{,}54$
3. $0{,}1 \times 0{,}7 + 0{,}9 \times 0{,}2 = 0{,}25$
4. $0{,}6 \times 0{,}2 + 0{,}4 \times 0{,}3 = 0{,}24$
5. $0{,}4 \times 0{,}9 + 0{,}6 \times 0{,}8 = 0{,}84$
6. $0{,}8 \times 0{,}4 + 0{,}2 \times 0{,}5 = 0{,}42$
7. $0{,}9 \times 0{,}1 + 0{,}1 \times 0{,}3 = 0{,}12$
8. $0{,}8 \times 0{,}4 + 0{,}2 \times 0{,}7 = 0{,}46$
:::

#### Exercice Indépendants ?
$A$ et $B$ sont-ils indépendants ?
1. $P(A) = 0{,}7$, $P(B) = 0{,}3$ et $P(A \cap B) = 0{,}21$
2. $P(A) = 0{,}3$, $P(B) = 0{,}1$ et $P(A \cap B) = 0{,}03$
3. $P(A) = 0{,}9$, $P(B) = 0{,}1$ et $P(A \cap B) = 0{,}09$
4. $P(A) = 0{,}8$, $P(B) = 0{,}5$ et $P(A \cap B) = 0{,}4$
5. $P(A) = 0{,}8$, $P(B) = 0{,}3$ et $P(A \cap B) = 0{,}26$
6. $P(A) = 0{,}8$, $P(B) = 0{,}9$ et $P(A \cap B) = 0{,}76$
7. $P(A) = 0{,}6$, $P(B) = 0{,}4$ et $P(A \cap B) = 0{,}23$
8. $P(A) = 0{,}6$, $P(B) = 0{,}9$ et $P(A \cap B) = 0{,}51$

::: corrige
1. $0{,}7 \times 0{,}3 = 0{,}21$ : oui.
2. $0{,}3 \times 0{,}1 = 0{,}03$ : oui.
3. $0{,}9 \times 0{,}1 = 0{,}09$ : oui.
4. $0{,}8 \times 0{,}5 = 0{,}4$ : oui.
5. $0{,}8 \times 0{,}3 = 0{,}24$ : non.
6. $0{,}8 \times 0{,}9 = 0{,}72$ : non.
7. $0{,}6 \times 0{,}4 = 0{,}24$ : non.
8. $0{,}6 \times 0{,}9 = 0{,}54$ : non.
:::

#### Exercice Répétitions
On répète $n$ fois, de façon indépendante, une épreuve de Bernoulli de probabilité de succès $p$. Calculer la probabilité demandée.
1. $n = 4$ et $p = \dfrac{1}{4}$ : probabilité d’avoir au moins un succès
2. $n = 3$ et $p = \dfrac{2}{3}$ : probabilité d’avoir exactement un succès
3. $n = 3$ et $p = \dfrac{2}{5}$ : probabilité d’avoir exactement un succès
4. $n = 2$ et $p = \dfrac{3}{4}$ : probabilité d’avoir 2 succès
5. $n = 3$ et $p = \dfrac{3}{4}$ : probabilité d’avoir au moins un succès
6. $n = 3$ et $p = \dfrac{1}{3}$ : probabilité d’avoir 3 succès
7. $n = 4$ et $p = \dfrac{2}{5}$ : probabilité d’avoir au moins un succès
8. $n = 3$ et $p = \dfrac{1}{2}$ : probabilité d’avoir au moins un succès

::: corrige
1. $\dfrac{175}{256}$
2. $\dfrac{2}{9}$
3. $\dfrac{54}{125}$
4. $\dfrac{9}{16}$
5. $\dfrac{63}{64}$
6. $\dfrac{1}{27}$
7. $\dfrac{544}{625}$
8. $\dfrac{7}{8}$
:::
