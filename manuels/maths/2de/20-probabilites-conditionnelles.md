---
titre: Probabilités conditionnelles
niveau: 2de
matiere: maths
numero: 20
objectifs: Calculer une probabilité conditionnelle dans un tableau | Distinguer « B sachant A » et « A sachant B » | Construire et lire un arbre pondéré | Interpréter un test de dépistage
---

## Le cours

### 1. Probabilité conditionnelle

::: def
On choisit au hasard un élément dans une population : il y a équiprobabilité. $A$ et $B$ sont deux évènements, et $A$ n’est pas vide. La **probabilité de $B$ sachant $A$** est :
$$P_A(B) = \dfrac{\text{Card}(A \cap B)}{\text{Card}(A)}$$
$\text{Card}(A)$ est le nombre d’éléments de $A$. On calcule donc une proportion **parmi les éléments de $A$** seulement.
:::

::: exemple
On choisit au hasard un élève parmi $200$ élèves de 2de.

| | Fait du sport ($S$) | Ne fait pas de sport | Total |
|:-:|:-:|:-:|:-:|
| Interne ($I$) | $36$ | $24$ | $60$ |
| Externe | $70$ | $70$ | $140$ |
| Total | $106$ | $94$ | $200$ |

- La probabilité qu’un **interne** fasse du sport : $P_I(S) = \dfrac{36}{60} = 0{,}6$.
- La probabilité qu’un **sportif** soit interne : $P_S(I) = \dfrac{36}{106} \approx 0{,}34$.
- La probabilité qu’un élève soit interne **et** fasse du sport : $P(I \cap S) = \dfrac{36}{200} = 0{,}18$.
:::

::: attention
$P_A(B)$ et $P_B(A)$ sont en général **différentes** : la population de référence n’est pas la même. L’évènement écrit en indice est celui que l’on sait réalisé.
:::

### 2. Arbre pondéré

::: methode Construire un arbre
- Les premières branches portent $P(A)$ et $P\left(\overline{A}\right)$.
- Les branches suivantes portent les probabilités conditionnelles.

<figure class="fig"><svg viewBox="0 0 362 172" width="362" height="172" font-family="Inter"><line x1="14.0" y1="86.0" x2="154.0" y2="42.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="71.4" y="49.2" width="36.5" height="21" fill="#fff"/><text x="75.4" y="66.2" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">P</text><text x="84.4" y="66.2" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">(</text><text x="89.4" y="66.2" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">A</text><text x="98.9" y="66.2" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">)</text><line x1="14.0" y1="86.0" x2="154.0" y2="130.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="71.4" y="96.8" width="36.5" height="21" fill="#fff"/><text x="75.4" y="113.8" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">P</text><text x="84.4" y="113.8" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">(</text><text x="89.4" y="113.8" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">A</text><line x1="89.4" y1="101.8" x2="98.4" y2="101.8" stroke="#2F5BFF" stroke-width="1.2"/><text x="98.9" y="113.8" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">)</text><line x1="182.0" y1="42.0" x2="332.0" y2="20.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="240.8" y="17.1" width="44.5" height="21" fill="#fff"/><text x="244.8" y="34.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">P</text><text x="253.8" y="37.6" fill="#2F5BFF" font-size="9.5" text-anchor="start" font-weight="700">A</text><text x="261.8" y="34.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">(</text><text x="266.8" y="34.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">B</text><text x="276.2" y="34.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">)</text><line x1="182.0" y1="42.0" x2="332.0" y2="64.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="240.8" y="40.9" width="44.5" height="21" fill="#fff"/><text x="244.8" y="57.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">P</text><text x="253.8" y="61.4" fill="#2F5BFF" font-size="9.5" text-anchor="start" font-weight="700">A</text><text x="261.8" y="57.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">(</text><text x="266.8" y="57.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">B</text><line x1="266.8" y1="45.9" x2="275.8" y2="45.9" stroke="#2F5BFF" stroke-width="1.2"/><text x="276.2" y="57.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">)</text><line x1="182.0" y1="130.0" x2="332.0" y2="108.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="240.8" y="105.1" width="44.5" height="21" fill="#fff"/><text x="244.8" y="122.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">P</text><text x="253.8" y="125.6" fill="#2F5BFF" font-size="9.5" text-anchor="start" font-weight="700">A</text><line x1="253.8" y1="116.1" x2="260.6" y2="116.1" stroke="#2F5BFF" stroke-width="1.1"/><text x="261.8" y="122.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">(</text><text x="266.8" y="122.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">B</text><text x="276.2" y="122.1" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">)</text><line x1="182.0" y1="130.0" x2="332.0" y2="152.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="240.8" y="128.9" width="44.5" height="21" fill="#fff"/><text x="244.8" y="145.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">P</text><text x="253.8" y="149.4" fill="#2F5BFF" font-size="9.5" text-anchor="start" font-weight="700">A</text><line x1="253.8" y1="139.9" x2="260.6" y2="139.9" stroke="#2F5BFF" stroke-width="1.1"/><text x="261.8" y="145.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">(</text><text x="266.8" y="145.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">B</text><line x1="266.8" y1="133.9" x2="275.8" y2="133.9" stroke="#2F5BFF" stroke-width="1.2"/><text x="276.2" y="145.9" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">)</text><text x="160.0" y="47.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="160.0" y="135.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><line x1="160.0" y1="121.0" x2="169.6" y2="121.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="338.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="338.0" y="69.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="338.0" y1="55.0" x2="347.6" y2="55.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="338.0" y="113.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="338.0" y="157.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="338.0" y1="143.0" x2="347.6" y2="143.0" stroke="#0A0F1F" stroke-width="1.4"/></svg></figure>


Sur la branche qui va de $A$ à $B$, on écrit $P_A(B)$, et non $P(B)$ ni $P(A \cap B)$.
:::

::: prop Règles de l’arbre
- La somme des probabilités des branches issues d’un même nœud est égale à $1$.
- La probabilité d’un chemin est le **produit** des probabilités de ses branches :
$$P(A \cap B) = P(A) \times P_A(B)$$
:::

::: exemple Avec le tableau précédent
$P(I) = \dfrac{60}{200} = 0{,}3$ et $P_I(S) = 0{,}6$. Chez les externes, $P_{\overline{I}}(S) = \dfrac{70}{140} = 0{,}5$.

<figure class="fig"><svg viewBox="0 0 300 146" width="300" height="146" font-family="Inter"><text x="265.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="265.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><line x1="265.0" y1="47.0" x2="274.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">I</text><text x="265.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="265.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><line x1="265.0" y1="115.0" x2="274.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">I</text><line x1="129.0" y1="98.0" x2="138.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="123.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,3</text><line x1="14.0" y1="73.0" x2="123.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,7</text><line x1="150.0" y1="39.0" x2="259.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="150.0" y1="39.0" x2="259.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="150.0" y1="107.0" x2="259.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,5</text><line x1="150.0" y1="107.0" x2="259.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,5</text></svg></figure>


$P(I \cap S) = 0{,}3 \times 0{,}6 = 0{,}18$ : on retrouve le résultat du tableau.
:::

### 3. Tests de dépistage

::: def
Un test de dépistage n’est pas parfait. On note $M$ : « la personne est malade » et $T$ : « le test est positif ».
- Un **faux positif** est une personne non malade dont le test est positif.
- Un **faux négatif** est une personne malade dont le test est négatif.
- La **sensibilité** du test est $P_M(T)$ : la probabilité que le test soit positif pour une personne malade.
- La **spécificité** du test est $P_{\overline{M}}\left(\overline{T}\right)$ : la probabilité que le test soit négatif pour une personne non malade.
:::

::: exemple
Dans une population de $10\,000$ personnes, $1$ % sont malades. Le test a une sensibilité de $90$ % et une spécificité de $95$ %.

| | $T$ : positif | $\overline{T}$ : négatif | Total |
|:-:|:-:|:-:|:-:|
| $M$ : malade | $90$ | $10$ | $100$ |
| $\overline{M}$ : non malade | $495$ | $9\,405$ | $9\,900$ |
| Total | $585$ | $9\,415$ | $10\,000$ |

Une personne a un test positif. La probabilité qu’elle soit malade est $P_T(M) = \dfrac{90}{585} \approx 0{,}15$.
:::

::: attention
Le test est bon, et pourtant un test positif ne correspond à une vraie maladie que dans $15$ % des cas environ. C’est parce que la maladie est rare : les faux positifs sont plus nombreux que les vrais positifs. Il ne faut pas confondre $P_M(T) = 0{,}9$ et $P_T(M) \approx 0{,}15$.
:::

## Exercices

### Niveau 1 · Dans un tableau

#### Exercice {Échauffement}
On choisit au hasard une voiture dans un garage qui en contient $80$.

| | Électrique ($E$) | Essence | Total |
|:-:|:-:|:-:|:-:|
| Neuve ($N$) | $15$ | $25$ | $40$ |
| Occasion | $5$ | $35$ | $40$ |
| Total | $20$ | $60$ | $80$ |

1. Calculer $P(E)$ et $P(N \cap E)$.
2. Calculer $P_N(E)$.
3. Calculer $P_E(N)$.
4. Écrire une phrase qui explique la différence entre $P_N(E)$ et $P_E(N)$.

::: corrige
1. $P(E) = \dfrac{20}{80} = 0{,}25$ et $P(N \cap E) = \dfrac{15}{80} = 0{,}187\,5$.
2. $P_N(E) = \dfrac{15}{40} = 0{,}375$
3. $P_E(N) = \dfrac{15}{20} = 0{,}75$
4. $P_N(E)$ est la proportion de voitures électriques parmi les voitures neuves. $P_E(N)$ est la proportion de voitures neuves parmi les voitures électriques.
:::

#### Exercice Traduire
Dans un lycée, on choisit un élève au hasard. $C$ : « il déjeune à la cantine » ; $V$ : « il vient à vélo ». Traduire chaque phrase par une égalité avec $P(\ldots)$, $P_C(\ldots)$, etc.
1. $65$ % des élèves déjeunent à la cantine.
2. Parmi ceux qui déjeunent à la cantine, $12$ % viennent à vélo.
3. $40$ % des élèves qui viennent à vélo déjeunent à la cantine.
4. $5$ % des élèves viennent à vélo et ne déjeunent pas à la cantine.

::: corrige
1. $P(C) = 0{,}65$
2. $P_C(V) = 0{,}12$
3. $P_V(C) = 0{,}4$
4. $P\left(V \cap \overline{C}\right) = 0{,}05$
:::

#### Exercice Avec un dé
On lance un dé équilibré à six faces. $A$ : « obtenir un nombre pair » ; $B$ : « obtenir au moins $4$ ».
1. Écrire les issues de $A$, de $B$ et de $A \cap B$.
2. Calculer $P_A(B)$ et $P_B(A)$.
3. On sait que le résultat est un nombre impair. Quelle est la probabilité qu’il soit supérieur ou égal à $4$ ?

::: corrige
1. $A = \{2 \,;\, 4 \,;\, 6\}$ ; $B = \{4 \,;\, 5 \,;\, 6\}$ ; $A \cap B = \{4 \,;\, 6\}$.
2. $P_A(B) = \dfrac{2}{3}$ et $P_B(A) = \dfrac{2}{3}$. Ici, les deux probabilités sont égales, car $A$ et $B$ ont le même nombre d’éléments.
3. $\overline{A} = \{1 \,;\, 3 \,;\, 5\}$, et seul $5$ convient : $P_{\overline{A}}(B) = \dfrac{1}{3}$.
:::

### Niveau 2 · Arbres pondérés

#### Exercice Compléter un arbre {Échauffement}
1. Recopier et compléter l’arbre.
2. Calculer $P(A \cap B)$, $P\left(A \cap \overline{B}\right)$ et $P\left(\overline{A} \cap B\right)$.

<figure class="fig"><svg viewBox="0 0 300 146" width="300" height="146" font-family="Inter"><text x="265.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="265.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="265.0" y1="47.0" x2="274.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="265.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="265.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="265.0" y1="115.0" x2="274.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><line x1="129.0" y1="98.0" x2="138.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="123.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="14.0" y1="73.0" x2="123.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">?</text><line x1="150.0" y1="39.0" x2="259.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,7</text><line x1="150.0" y1="39.0" x2="259.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">?</text><line x1="150.0" y1="107.0" x2="259.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,2</text><line x1="150.0" y1="107.0" x2="259.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">?</text></svg></figure>


::: corrige
1. L’arbre complété :

<figure class="fig"><svg viewBox="0 0 300 146" width="300" height="146" font-family="Inter"><text x="265.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="265.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="265.0" y1="47.0" x2="274.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="265.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="265.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="265.0" y1="115.0" x2="274.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><line x1="129.0" y1="98.0" x2="138.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="123.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="14.0" y1="73.0" x2="123.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="150.0" y1="39.0" x2="259.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,7</text><line x1="150.0" y1="39.0" x2="259.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,3</text><line x1="150.0" y1="107.0" x2="259.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,2</text><line x1="150.0" y1="107.0" x2="259.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,8</text></svg></figure>


2. $P(A \cap B) = 0{,}4 \times 0{,}7 = 0{,}28$ ; $P\left(A \cap \overline{B}\right) = 0{,}4 \times 0{,}3 = 0{,}12$ ; $P\left(\overline{A} \cap B\right) = 0{,}6 \times 0{,}2 = 0{,}12$.
:::

#### Exercice Du texte à l’arbre
Une usine fabrique des ampoules avec deux machines. La machine 1 fabrique $60$ % des ampoules, et $2$ % de ses ampoules sont défectueuses. La machine 2 fabrique le reste, et $5$ % de ses ampoules sont défectueuses. On choisit une ampoule au hasard. $A$ : « elle vient de la machine 1 » ; $D$ : « elle est défectueuse ».
1. Construire un arbre pondéré.
2. Calculer la probabilité que l’ampoule vienne de la machine 1 et soit défectueuse.
3. Calculer la probabilité que l’ampoule vienne de la machine 2 et ne soit pas défectueuse.

::: corrige
1. L’arbre :

<figure class="fig"><svg viewBox="0 0 300 146" width="300" height="146" font-family="Inter"><text x="265.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><text x="265.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><line x1="265.0" y1="47.0" x2="274.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="265.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><text x="265.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><line x1="265.0" y1="115.0" x2="274.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><line x1="129.0" y1="98.0" x2="138.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="123.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="14.0" y1="73.0" x2="123.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="150.0" y1="39.0" x2="259.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,02</text><line x1="150.0" y1="39.0" x2="259.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,98</text><line x1="150.0" y1="107.0" x2="259.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,05</text><line x1="150.0" y1="107.0" x2="259.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,95</text></svg></figure>


2. $P(A \cap D) = 0{,}6 \times 0{,}02 = 0{,}012$
3. $P\left(\overline{A} \cap \overline{D}\right) = 0{,}4 \times 0{,}95 = 0{,}38$
:::

#### Exercice Du tableau à l’arbre
On choisit au hasard un livre parmi les $500$ livres d’une bibliothèque. $300$ sont des romans. $120$ des romans et $50$ des autres livres sont en anglais. $R$ : « le livre est un roman » ; $E$ : « le livre est en anglais ».
1. Construire un tableau croisé d’effectifs.
2. Construire l’arbre pondéré qui commence par $R$ et $\overline{R}$.
3. Vérifier avec l’arbre que $P(R \cap E) = 0{,}24$.

::: corrige
1. Le tableau :

| | $E$ | $\overline{E}$ | Total |
|:-:|:-:|:-:|:-:|
| $R$ | $120$ | $180$ | $300$ |
| $\overline{R}$ | $50$ | $150$ | $200$ |
| Total | $170$ | $330$ | $500$ |

2. $P(R) = \dfrac{300}{500} = 0{,}6$ ; $P_R(E) = \dfrac{120}{300} = 0{,}4$ ; $P_{\overline{R}}(E) = \dfrac{50}{200} = 0{,}25$.

<figure class="fig"><svg viewBox="0 0 300 146" width="300" height="146" font-family="Inter"><text x="265.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">E</text><text x="265.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">E</text><line x1="265.0" y1="47.0" x2="274.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="265.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">E</text><text x="265.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">E</text><line x1="265.0" y1="115.0" x2="274.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><line x1="129.0" y1="98.0" x2="138.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="123.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="14.0" y1="73.0" x2="123.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="150.0" y1="39.0" x2="259.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="150.0" y1="39.0" x2="259.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="150.0" y1="107.0" x2="259.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,25</text><line x1="150.0" y1="107.0" x2="259.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,75</text></svg></figure>


3. $P(R \cap E) = 0{,}6 \times 0{,}4 = 0{,}24$. Avec le tableau : $\dfrac{120}{500} = 0{,}24$.
:::

### Niveau 3 · Tests de dépistage

#### Exercice Le vocabulaire {Échauffement}
On a testé $1\,000$ personnes.

| | Test positif | Test négatif | Total |
|:-:|:-:|:-:|:-:|
| Malade | $76$ | $4$ | $80$ |
| Non malade | $46$ | $874$ | $920$ |
| Total | $122$ | $878$ | $1\,000$ |

1. Quel est le nombre de faux positifs ? de faux négatifs ?
2. Calculer la sensibilité et la spécificité du test.
3. Une personne a un test positif. Quelle est la probabilité qu’elle soit malade ? Arrondir au centième.
4. Une personne a un test négatif. Quelle est la probabilité qu’elle ne soit pas malade ? Arrondir au millième.

::: corrige
1. $46$ faux positifs et $4$ faux négatifs.
2. Sensibilité : $\dfrac{76}{80} = 0{,}95$. Spécificité : $\dfrac{874}{920} = 0{,}95$.
3. $\dfrac{76}{122} \approx 0{,}62$
4. $\dfrac{874}{878} \approx 0{,}995$
:::

#### Exercice Un filtre anti-spam
Un filtre classe les courriels. Sur $2\,000$ courriels reçus, $400$ sont des spams. Le filtre bloque $95$ % des spams, mais aussi $3$ % des courriels normaux.
1. Construire un tableau croisé d’effectifs.
2. Un courriel est bloqué. Quelle est la probabilité que ce soit un courriel normal ? Arrondir au centième.
3. Quels sont ici les « faux positifs » ? Pourquoi sont-ils gênants ?

::: corrige
1. Spams bloqués : $0{,}95 \times 400 = 380$. Courriels normaux bloqués : $0{,}03 \times 1\,600 = 48$.

| | Bloqué | Non bloqué | Total |
|:-:|:-:|:-:|:-:|
| Spam | $380$ | $20$ | $400$ |
| Normal | $48$ | $1\,552$ | $1\,600$ |
| Total | $428$ | $1\,572$ | $2\,000$ |

2. $\dfrac{48}{428} \approx 0{,}11$
3. Ce sont les courriels normaux bloqués par erreur. Ils sont gênants, car on risque de ne pas voir un message important.
:::

### Niveau 4 · Problèmes

#### Exercice L’effet de la rareté
Un test a une sensibilité de $98$ % et une spécificité de $96$ %. On l’utilise dans deux villes de $10\,000$ habitants. Dans la ville A, $20$ % des habitants sont malades. Dans la ville B, $0{,}5$ % des habitants sont malades.
1. Construire un tableau croisé d’effectifs pour chaque ville.
2. Dans chaque ville, calculer la probabilité qu’une personne dont le test est positif soit malade. Arrondir au centième.
3. Commenter.

::: corrige
1. Ville A : $2\,000$ malades, dont $0{,}98 \times 2\,000 = 1\,960$ positifs ; $8\,000$ non malades, dont $0{,}04 \times 8\,000 = 320$ positifs.

| Ville A | Positif | Négatif | Total |
|:-:|:-:|:-:|:-:|
| Malade | $1\,960$ | $40$ | $2\,000$ |
| Non malade | $320$ | $7\,680$ | $8\,000$ |
| Total | $2\,280$ | $7\,720$ | $10\,000$ |

   Ville B : $50$ malades, dont $0{,}98 \times 50 = 49$ positifs ; $9\,950$ non malades, dont $0{,}04 \times 9\,950 = 398$ positifs.

| Ville B | Positif | Négatif | Total |
|:-:|:-:|:-:|:-:|
| Malade | $49$ | $1$ | $50$ |
| Non malade | $398$ | $9\,552$ | $9\,950$ |
| Total | $447$ | $9\,553$ | $10\,000$ |

2. Ville A : $\dfrac{1\,960}{2\,280} \approx 0{,}86$. Ville B : $\dfrac{49}{447} \approx 0{,}11$.
3. Le test est le même, mais un résultat positif n’a pas la même signification. Quand la maladie est rare, la plupart des tests positifs sont des faux positifs.
:::

#### Exercice Deux tirages
Une urne contient $3$ boules rouges et $2$ boules bleues. On tire une boule au hasard, on ne la remet pas, puis on en tire une seconde. $R_1$ : « la première boule est rouge » ; $R_2$ : « la seconde boule est rouge ».
1. Expliquer pourquoi $P_{R_1}(R_2) = \dfrac{1}{2}$.
2. Construire un arbre pondéré.
3. Calculer la probabilité de tirer deux boules rouges.
4. Calculer la probabilité de tirer deux boules bleues.

::: corrige
1. Si la première boule est rouge, il reste $4$ boules dont $2$ rouges : $\dfrac{2}{4} = \dfrac{1}{2}$.
2. Si la première boule est bleue, il reste $3$ rouges et $1$ bleue. Dans l’arbre, R signifie « rouge » et B « bleue ».

<figure class="fig"><svg viewBox="0 0 340 230" width="340" height="230" font-family="Inter"><text x="305.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="305.0" y="89.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="149.0" y="58.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="305.0" y="151.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="305.0" y="213.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="149.0" y="182.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="14.0" y1="115.0" x2="143.0" y2="53.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="77.8" y="65.3" width="18" height="30" fill="#fff"/><text x="86.8" y="77.3" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text><line x1="81.6" y1="80.3" x2="92.0" y2="80.3" stroke="#2F5BFF" stroke-width="1.1"/><text x="86.8" y="92.8" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">5</text><line x1="14.0" y1="115.0" x2="143.0" y2="177.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="77.8" y="134.7" width="18" height="30" fill="#fff"/><text x="86.8" y="146.7" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">2</text><line x1="81.6" y1="149.7" x2="92.0" y2="149.7" stroke="#2F5BFF" stroke-width="1.1"/><text x="86.8" y="162.2" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">5</text><line x1="170.0" y1="53.0" x2="299.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="233.8" y="20.6" width="18" height="30" fill="#fff"/><text x="242.8" y="32.6" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">1</text><line x1="237.6" y1="35.6" x2="248.0" y2="35.6" stroke="#2F5BFF" stroke-width="1.1"/><text x="242.8" y="48.1" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">2</text><line x1="170.0" y1="53.0" x2="299.0" y2="84.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="233.8" y="55.4" width="18" height="30" fill="#fff"/><text x="242.8" y="67.4" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">1</text><line x1="237.6" y1="70.4" x2="248.0" y2="70.4" stroke="#2F5BFF" stroke-width="1.1"/><text x="242.8" y="82.9" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">2</text><line x1="170.0" y1="177.0" x2="299.0" y2="146.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="233.8" y="144.6" width="18" height="30" fill="#fff"/><text x="242.8" y="156.6" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text><line x1="237.6" y1="159.6" x2="248.0" y2="159.6" stroke="#2F5BFF" stroke-width="1.1"/><text x="242.8" y="172.1" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="170.0" y1="177.0" x2="299.0" y2="208.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="233.8" y="179.4" width="18" height="30" fill="#fff"/><text x="242.8" y="191.4" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">1</text><line x1="237.6" y1="194.4" x2="248.0" y2="194.4" stroke="#2F5BFF" stroke-width="1.1"/><text x="242.8" y="206.9" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text></svg></figure>


3. $\dfrac{3}{5} \times \dfrac{1}{2} = \dfrac{3}{10}$
4. $\dfrac{2}{5} \times \dfrac{1}{4} = \dfrac{1}{10}$
:::

#### Exercice Une simulation {Algorithmique}
On reprend l’urne de l’exercice précédent. Les boules rouges sont numérotées $1$, $2$, $3$ et les bleues $4$, $5$.

```
from random import randint

def deux_rouges(n):
    c = 0
    for i in range(n):
        a = randint(1, 5)
        b = randint(1, 5)
        while b == a:
            b = randint(1, 5)
        if a <= 3 and b <= 3:
            c = c + 1
    return c / n
```

1. À quoi sert la boucle `while` ?
2. Que compte la variable `c` ?
3. De quelle valeur le résultat de `deux_rouges(100000)` est-il proche ?

::: corrige
1. La première boule n’est pas remise : la seconde doit être différente. On recommence le tirage de `b` tant qu’il est égal à `a`.
2. Le nombre de fois où les deux boules sont rouges.
3. De la probabilité de tirer deux boules rouges, $\dfrac{3}{10} = 0{,}3$ (loi des grands nombres).
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
Un club compte $120$ membres. $45$ sont des adultes et les autres sont des jeunes. $27$ adultes et $30$ jeunes participent à des compétitions. On choisit un membre au hasard. $A$ : « c’est un adulte » ; $C$ : « il participe à des compétitions ».
1. Construire un tableau croisé d’effectifs.
2. Calculer $P(A)$, $P_A(C)$ et $P_{\overline{A}}(C)$.
3. Construire l’arbre pondéré.
4. Calculer $P(A \cap C)$ de deux façons.
5. Calculer $P_C(A)$, arrondi au centième, et interpréter le résultat.

::: corrige
1. Le tableau :

| | $C$ | $\overline{C}$ | Total |
|:-:|:-:|:-:|:-:|
| $A$ | $27$ | $18$ | $45$ |
| $\overline{A}$ | $30$ | $45$ | $75$ |
| Total | $57$ | $63$ | $120$ |

2. $P(A) = \dfrac{45}{120} = 0{,}375$ ; $P_A(C) = \dfrac{27}{45} = 0{,}6$ ; $P_{\overline{A}}(C) = \dfrac{30}{75} = 0{,}4$.
3. L’arbre :

<figure class="fig"><svg viewBox="0 0 320 146" width="320" height="146" font-family="Inter"><text x="285.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="285.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="285.0" y1="47.0" x2="294.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="139.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="285.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="285.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="285.0" y1="115.0" x2="294.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="139.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><line x1="139.0" y1="98.0" x2="148.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="133.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="81.2" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,375</text><line x1="14.0" y1="73.0" x2="133.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="81.2" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,625</text><line x1="160.0" y1="39.0" x2="279.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="227.2" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="160.0" y1="39.0" x2="279.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="227.2" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="160.0" y1="107.0" x2="279.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="227.2" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="160.0" y1="107.0" x2="279.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="227.2" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text></svg></figure>


4. Avec le tableau : $\dfrac{27}{120} = 0{,}225$. Avec l’arbre : $0{,}375 \times 0{,}6 = 0{,}225$.
5. $P_C(A) = \dfrac{27}{57} \approx 0{,}47$. Parmi les membres qui participent à des compétitions, environ $47$ % sont des adultes.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Un primeur reçoit ses pêches de deux producteurs. $70$ % des pêches viennent du producteur 1, et $5$ % d’entre elles sont abîmées. Les autres viennent du producteur 2, et $10$ % d’entre elles sont abîmées. On choisit une pêche au hasard. $A$ : « elle vient du producteur 1 » ; $D$ : « elle est abîmée ».
1. Construire l’arbre pondéré.
2. Calculer $P(A \cap D)$ et $P\left(\overline{A} \cap D\right)$.
3. Construire le tableau croisé d’effectifs pour $1\,000$ pêches.
4. On choisit une pêche abîmée. Quelle est la probabilité qu’elle vienne du producteur 1 ? Arrondir au centième.
5. Les pêches du producteur 1 sont moins souvent abîmées. Comment expliquer le résultat de la question 4 ?

::: corrige
1. L’arbre :

<figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><line x1="119.0" y1="98.0" x2="128.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,7</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,3</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,05</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,95</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,1</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,9</text></svg></figure>


2. $P(A \cap D) = 0{,}7 \times 0{,}05 = 0{,}035$ et $P\left(\overline{A} \cap D\right) = 0{,}3 \times 0{,}1 = 0{,}03$.
3. Le tableau :

| | $D$ | $\overline{D}$ | Total |
|:-:|:-:|:-:|:-:|
| $A$ | $35$ | $665$ | $700$ |
| $\overline{A}$ | $30$ | $270$ | $300$ |
| Total | $65$ | $935$ | $1\,000$ |

4. $P_D(A) = \dfrac{35}{65} \approx 0{,}54$
5. Le producteur 1 fournit beaucoup plus de pêches que le producteur 2. Même avec un pourcentage plus faible, il fournit donc un peu plus de la moitié des pêches abîmées.
:::

#### Exercice Défi {Approfondissement}
Un jeu contient trois cartes. La première a deux faces rouges, la deuxième a deux faces blanches, la troisième a une face rouge et une face blanche. On choisit une carte au hasard et on la pose sur la table : on voit une face rouge. Quelle est la probabilité que l’autre face soit rouge aussi ?

::: corrige
On raisonne sur les $6$ faces : chacune a la même probabilité d’être visible. Il y a $3$ faces rouges : $2$ sur la première carte et $1$ sur la troisième.

On sait que la face visible est rouge. Dans $2$ cas sur $3$, c’est une face de la première carte, et l’autre face est rouge. La probabilité est $\dfrac{2}{3}$, et non $\dfrac{1}{2}$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Probabilités conditionnelles
On choisit un élément au hasard dans une population. Calculer $P_A(B)$ et $P_B(A)$ sous forme de fractions irréductibles.
1. $A$ a $14$ éléments, $B$ a $21$ éléments et $A \cap B$ a $7$ éléments.
2. $A$ a $22$ éléments, $B$ a $50$ éléments et $A \cap B$ a $10$ éléments.
3. $A$ a $8$ éléments, $B$ a $10$ éléments et $A \cap B$ a $5$ éléments.
4. $A$ a $14$ éléments, $B$ a $36$ éléments et $A \cap B$ a $8$ éléments.
5. $A$ a $76$ éléments, $B$ a $57$ éléments et $A \cap B$ a $38$ éléments.
6. $A$ a $28$ éléments, $B$ a $44$ éléments et $A \cap B$ a $16$ éléments.
7. $A$ a $60$ éléments, $B$ a $32$ éléments et $A \cap B$ a $20$ éléments.
8. $A$ a $64$ éléments, $B$ a $44$ éléments et $A \cap B$ a $32$ éléments.

::: corrige
1. $P_A(B) = \dfrac{1}{2}$ et $P_B(A) = \dfrac{1}{3}$
2. $P_A(B) = \dfrac{5}{11}$ et $P_B(A) = \dfrac{1}{5}$
3. $P_A(B) = \dfrac{5}{8}$ et $P_B(A) = \dfrac{1}{2}$
4. $P_A(B) = \dfrac{4}{7}$ et $P_B(A) = \dfrac{2}{9}$
5. $P_A(B) = \dfrac{1}{2}$ et $P_B(A) = \dfrac{2}{3}$
6. $P_A(B) = \dfrac{4}{7}$ et $P_B(A) = \dfrac{4}{11}$
7. $P_A(B) = \dfrac{1}{3}$ et $P_B(A) = \dfrac{5}{8}$
8. $P_A(B) = \dfrac{1}{2}$ et $P_B(A) = \dfrac{8}{11}$
:::

#### Exercice Avec un arbre
Dans chaque cas, calculer $P(A \cap B)$ et $P\left(\overline{A} \cap B\right)$. On pourra construire un arbre.
1. $P(A) = 0{,}5$, $P_A(B) = 0{,}5$ et $P_{\overline{A}}(B) = 0{,}7$
2. $P(A) = 0{,}7$, $P_A(B) = 0{,}5$ et $P_{\overline{A}}(B) = 0{,}2$
3. $P(A) = 0{,}4$, $P_A(B) = 0{,}6$ et $P_{\overline{A}}(B) = 0{,}1$
4. $P(A) = 0{,}4$, $P_A(B) = 0{,}5$ et $P_{\overline{A}}(B) = 0{,}5$
5. $P(A) = 0{,}4$, $P_A(B) = 0{,}5$ et $P_{\overline{A}}(B) = 0{,}35$
6. $P(A) = 0{,}7$, $P_A(B) = 0{,}5$ et $P_{\overline{A}}(B) = 0{,}1$
7. $P(A) = 0{,}2$, $P_A(B) = 0{,}3$ et $P_{\overline{A}}(B) = 0{,}35$
8. $P(A) = 0{,}4$, $P_A(B) = 0{,}8$ et $P_{\overline{A}}(B) = 0{,}1$

::: corrige
1. $0{,}5 \times 0{,}5 = 0{,}25$ et $0{,}5 \times 0{,}7 = 0{,}35$
2. $0{,}7 \times 0{,}5 = 0{,}35$ et $0{,}3 \times 0{,}2 = 0{,}06$
3. $0{,}4 \times 0{,}6 = 0{,}24$ et $0{,}6 \times 0{,}1 = 0{,}06$
4. $0{,}4 \times 0{,}5 = 0{,}2$ et $0{,}6 \times 0{,}5 = 0{,}3$
5. $0{,}4 \times 0{,}5 = 0{,}2$ et $0{,}6 \times 0{,}35 = 0{,}21$
6. $0{,}7 \times 0{,}5 = 0{,}35$ et $0{,}3 \times 0{,}1 = 0{,}03$
7. $0{,}2 \times 0{,}3 = 0{,}06$ et $0{,}8 \times 0{,}35 = 0{,}28$
8. $0{,}4 \times 0{,}8 = 0{,}32$ et $0{,}6 \times 0{,}1 = 0{,}06$
:::
