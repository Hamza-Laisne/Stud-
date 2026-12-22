---
titre: Vecteurs
niveau: 2de
matiere: maths
numero: 13
objectifs: Reconnaître des vecteurs égaux | Construire une somme de vecteurs | Utiliser la relation de Chasles | Reconnaître des vecteurs colinéaires
---

## Le cours

### 1. Translation et vecteur

::: def
$A$ et $B$ sont deux points distincts. La **translation** qui transforme $A$ en $B$ fait glisser toute la figure de $A$ vers $B$. On lui associe le **vecteur** $\overrightarrow{AB}$. Il est défini par :
- sa **direction** : celle de la droite $(AB)$ ;
- son **sens** : de $A$ vers $B$ ;
- sa **norme** : la longueur $AB$, notée $\left\lVert \overrightarrow{AB}\right\rVert $.

$A$ est l’origine du vecteur et $B$ son extrémité.
:::

::: def Vecteurs égaux
Deux vecteurs sont **égaux** s’ils ont la même direction, le même sens et la même norme. On peut dessiner un même vecteur $\vec{u}$ à plusieurs endroits : chaque dessin est un **représentant** de $\vec{u}$.
:::

::: prop
$\overrightarrow{AB} = \overrightarrow{CD}$ équivaut à : $ABDC$ est un parallélogramme (éventuellement aplati).
:::

::: exemple
<figure class="fig"><svg viewBox="0 0 280 150" width="280" height="150" font-family="Inter"><line x1="10.0" y1="140.0" x2="10.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="140.0" x2="36.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="140.0" x2="62.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="88.0" y1="140.0" x2="88.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="114.0" y1="140.0" x2="114.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="140.0" y1="140.0" x2="140.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="166.0" y1="140.0" x2="166.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="192.0" y1="140.0" x2="192.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="140.0" x2="218.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="244.0" y1="140.0" x2="244.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="270.0" y1="140.0" x2="270.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="140.0" x2="270.0" y2="140.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="114.0" x2="270.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="88.0" x2="270.0" y2="88.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="62.0" x2="270.0" y2="62.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="36.0" x2="270.0" y2="36.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="10.0" x2="270.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="62.0" x2="62.0" y2="114.0" stroke="#C9CFDF" stroke-width="1.7"/><line x1="114.0" y1="36.0" x2="140.0" y2="88.0" stroke="#C9CFDF" stroke-width="1.7"/><line x1="36.0" y1="62.0" x2="111.2" y2="36.9" stroke="#2F5BFF" stroke-width="2.2"/><polygon points="114.0,36.0 105.0,35.1 107.4,42.1" fill="#2F5BFF"/><line x1="62.0" y1="114.0" x2="137.2" y2="88.9" stroke="#2F5BFF" stroke-width="2.2"/><polygon points="140.0,88.0 131.0,87.1 133.4,94.1" fill="#2F5BFF"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="71.0" y="42.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">AB</text><path d="M61.3 28.5H80.7M76.7 25.5L80.7 28.5L76.7 31.5" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="105.0" y="120.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">CD</text><path d="M95.3 106.5H114.7M110.7 103.5L114.7 106.5L110.7 109.5" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><circle cx="36.0" cy="62.0" r="3.2" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="27.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><circle cx="114.0" cy="36.0" r="3.2" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="123.0" y="31.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">B</text><circle cx="140.0" cy="88.0" r="3.2" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="150.0" y="98.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">D</text><circle cx="62.0" cy="114.0" r="3.2" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="53.0" y="127.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">C</text></svg></figure>


$\overrightarrow{AB} = \overrightarrow{CD}$ : pour aller de $A$ à $B$ comme de $C$ à $D$, on avance de $3$ carreaux vers la droite et de $1$ vers le haut.
:::

::: attention
L’ordre des lettres compte : c’est $ABDC$ qui est un parallélogramme, et non $ABCD$.
:::

::: def Vecteur nul, vecteur opposé
- Le **vecteur nul**, noté $\vec{0}$, est le vecteur $\overrightarrow{AA}$. Il n’a ni direction ni sens, et sa norme est $0$.
- L’**opposé** de $\overrightarrow{AB}$ est $\overrightarrow{BA}$ : $\overrightarrow{BA} = -\overrightarrow{AB}$. Il a la même direction, la même norme, mais le sens contraire.
:::

### 2. Somme de vecteurs

::: prop Relation de Chasles
Pour tous points $A$, $B$ et $C$ :
$$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$$
:::

::: methode Construire $\vec{u} + \vec{v}$
- **Bout à bout** : on trace $\vec{u}$, puis $\vec{v}$ à partir de l’extrémité de $\vec{u}$. La somme va du départ de $\vec{u}$ à l’arrivée de $\vec{v}$.
- **Même origine** : si $\vec{u} = \overrightarrow{AB}$ et $\vec{v} = \overrightarrow{AC}$, alors $\vec{u} + \vec{v} = \overrightarrow{AD}$, où $ABDC$ est un parallélogramme.

<figure class="fig"><svg viewBox="0 0 358 176" width="358" height="176" font-family="Inter"><line x1="10.0" y1="166.0" x2="10.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="166.0" x2="36.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="166.0" x2="62.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="88.0" y1="166.0" x2="88.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="114.0" y1="166.0" x2="114.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="140.0" y1="166.0" x2="140.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="166.0" y1="166.0" x2="166.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="192.0" y1="166.0" x2="192.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="166.0" x2="218.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="244.0" y1="166.0" x2="244.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="270.0" y1="166.0" x2="270.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="296.0" y1="166.0" x2="296.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="322.0" y1="166.0" x2="322.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="348.0" y1="166.0" x2="348.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="166.0" x2="348.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="140.0" x2="348.0" y2="140.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="114.0" x2="348.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="88.0" x2="348.0" y2="88.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="62.0" x2="348.0" y2="62.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="36.0" x2="348.0" y2="36.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="10.0" x2="348.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="270.0" y1="114.0" x2="296.0" y2="36.0" stroke="#C9CFDF" stroke-width="1.7"/><line x1="218.0" y1="62.0" x2="296.0" y2="36.0" stroke="#C9CFDF" stroke-width="1.7"/><line x1="36.0" y1="140.0" x2="111.2" y2="114.9" stroke="#2F5BFF" stroke-width="2.2"/><polygon points="114.0,114.0 105.0,113.1 107.4,120.1" fill="#2F5BFF"/><line x1="114.0" y1="114.0" x2="139.1" y2="38.8" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="140.0,36.0 133.9,42.6 140.9,45.0" fill="#FF5A4E"/><line x1="36.0" y1="140.0" x2="137.9" y2="38.1" stroke="#17A884" stroke-width="2.2"/><polygon points="140.0,36.0 131.6,39.2 136.8,44.4" fill="#17A884"/><line x1="192.0" y1="140.0" x2="267.2" y2="114.9" stroke="#2F5BFF" stroke-width="2.2"/><polygon points="270.0,114.0 261.0,113.1 263.4,120.1" fill="#2F5BFF"/><line x1="192.0" y1="140.0" x2="217.1" y2="64.8" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="218.0,62.0 211.9,68.6 218.9,71.0" fill="#FF5A4E"/><line x1="192.0" y1="140.0" x2="293.9" y2="38.1" stroke="#17A884" stroke-width="2.2"/><polygon points="296.0,36.0 287.6,39.2 292.8,44.4" fill="#17A884"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="77.0" y="147.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">u</text><path d="M71.4 133.5H82.6M78.6 130.5L82.6 133.5L78.6 136.5" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="142.0" y="84.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">v</text><path d="M136.4 70.5H147.6M143.6 67.5L147.6 70.5L143.6 73.5" fill="none" stroke="#FF5A4E" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="62.0" y="89.0" fill="#17A884" font-size="13" text-anchor="middle" font-weight="700">u + v</text><path d="M40.0 75.5H84.0M80.0 72.5L84.0 75.5L80.0 78.5" fill="none" stroke="#17A884" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="233.0" y="147.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">u</text><path d="M227.4 133.5H238.6M234.6 130.5L238.6 133.5L234.6 136.5" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="191.0" y="106.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">v</text><path d="M185.4 92.5H196.6M192.6 89.5L196.6 92.5L192.6 95.5" fill="none" stroke="#FF5A4E" stroke-width="1.2"/></svg></figure>


À gauche, bout à bout. À droite, avec la même origine : la somme est la diagonale du parallélogramme.
:::

::: exemple
- $\overrightarrow{MN} + \overrightarrow{NP} = \overrightarrow{MP}$
- $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{CA} = \overrightarrow{CA} + \overrightarrow{AB} = \overrightarrow{CB}$
:::

### 3. Produit d’un vecteur par un réel

::: def
$\vec{u}$ est un vecteur non nul et $k$ un réel non nul. Le vecteur $k\vec{u}$ a :
- la même direction que $\vec{u}$ ;
- le même sens que $\vec{u}$ si $k > 0$, le sens contraire si $k < 0$ ;
- pour norme $|k| \times \left\lVert \vec{u}\right\rVert $.

Si $k = 0$ ou $\vec{u} = \vec{0}$, alors $k\vec{u} = \vec{0}$.
:::

::: exemple
<figure class="fig"><svg viewBox="0 0 332 124" width="332" height="124" font-family="Inter"><line x1="10.0" y1="114.0" x2="10.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="114.0" x2="36.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="114.0" x2="62.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="88.0" y1="114.0" x2="88.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="114.0" y1="114.0" x2="114.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="140.0" y1="114.0" x2="140.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="166.0" y1="114.0" x2="166.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="192.0" y1="114.0" x2="192.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="114.0" x2="218.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="244.0" y1="114.0" x2="244.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="270.0" y1="114.0" x2="270.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="296.0" y1="114.0" x2="296.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="322.0" y1="114.0" x2="322.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="114.0" x2="322.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="88.0" x2="322.0" y2="88.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="62.0" x2="322.0" y2="62.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="36.0" x2="322.0" y2="36.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="10.0" x2="322.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="88.0" x2="85.3" y2="63.3" stroke="#2F5BFF" stroke-width="2.2"/><polygon points="88.0,62.0 79.0,62.4 82.3,69.0" fill="#2F5BFF"/><line x1="114.0" y1="88.0" x2="215.3" y2="37.3" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="218.0,36.0 209.0,36.4 212.3,43.0" fill="#FF5A4E"/><line x1="296.0" y1="49.0" x2="246.7" y2="73.7" stroke="#17A884" stroke-width="2.2"/><polygon points="244.0,75.0 253.0,74.6 249.7,68.0" fill="#17A884"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="58.0" y="67.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">u</text><path d="M52.4 53.5H63.6M59.6 50.5L63.6 53.5L59.6 56.5" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="160.0" y="54.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">2u</text><path d="M150.3 40.5H169.7M165.7 37.5L169.7 40.5L165.7 43.5" fill="none" stroke="#FF5A4E" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="265.0" y="54.0" fill="#17A884" font-size="13" text-anchor="middle" font-weight="700">−u</text><path d="M255.3 40.5H274.7M270.7 37.5L274.7 40.5L270.7 43.5" fill="none" stroke="#17A884" stroke-width="1.2"/></svg></figure>


De gauche à droite : $\vec{u}$, $2\vec{u}$ et $-\vec{u}$.
:::

### 4. Vecteurs colinéaires

::: def
Deux vecteurs non nuls $\vec{u}$ et $\vec{v}$ sont **colinéaires** s’il existe un réel $k$ tel que $\vec{v} = k\vec{u}$. Ils ont alors la même direction. Le vecteur nul est colinéaire à tous les vecteurs.
:::

::: prop
- Les droites $(AB)$ et $(CD)$ sont **parallèles** si, et seulement si, $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires.
- Les points $A$, $B$ et $C$ sont **alignés** si, et seulement si, $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.
- $I$ est le **milieu** de $[AB]$ si, et seulement si, $\overrightarrow{AI} = \overrightarrow{IB}$, ou encore $\overrightarrow{AI} = \dfrac{1}{2}\overrightarrow{AB}$.
:::

::: exemple
Si $\overrightarrow{AC} = -3\overrightarrow{AB}$, alors $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires : $A$, $B$ et $C$ sont alignés. $B$ et $C$ sont de part et d’autre de $A$, et $AC = 3AB$.
:::

## Exercices

### Niveau 1 · Égalité de vecteurs

#### Exercice {Échauffement}
$ABCD$ est un parallélogramme de centre $O$. Recopier et compléter avec une lettre.
1. $\overrightarrow{AB} = \overrightarrow{D\ldots}$
2. $\overrightarrow{BC} = \overrightarrow{\ldots D}$
3. $\overrightarrow{AO} = \overrightarrow{O\ldots}$
4. $\overrightarrow{DO} = \overrightarrow{\ldots B}$
5. $\overrightarrow{CD} = \overrightarrow{B\ldots}$

::: corrige
1. $\overrightarrow{AB} = \overrightarrow{DC}$
2. $\overrightarrow{BC} = \overrightarrow{AD}$
3. $\overrightarrow{AO} = \overrightarrow{OC}$, car $O$ est le milieu de $[AC]$.
4. $\overrightarrow{DO} = \overrightarrow{OB}$, car $O$ est le milieu de $[BD]$.
5. $\overrightarrow{CD} = \overrightarrow{BA}$
:::

#### Exercice Observer
On utilise les vecteurs de la figure.

<figure class="fig"><svg viewBox="0 0 384 202" width="384" height="202" font-family="Inter"><line x1="10.0" y1="192.0" x2="10.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="192.0" x2="36.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="192.0" x2="62.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="88.0" y1="192.0" x2="88.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="114.0" y1="192.0" x2="114.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="140.0" y1="192.0" x2="140.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="166.0" y1="192.0" x2="166.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="192.0" y1="192.0" x2="192.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="192.0" x2="218.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="244.0" y1="192.0" x2="244.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="270.0" y1="192.0" x2="270.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="296.0" y1="192.0" x2="296.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="322.0" y1="192.0" x2="322.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="348.0" y1="192.0" x2="348.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="374.0" y1="192.0" x2="374.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="192.0" x2="374.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="166.0" x2="374.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="140.0" x2="374.0" y2="140.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="114.0" x2="374.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="88.0" x2="374.0" y2="88.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="62.0" x2="374.0" y2="62.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="36.0" x2="374.0" y2="36.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="10.0" x2="374.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="62.0" x2="111.2" y2="36.9" stroke="#2F5BFF" stroke-width="2.2"/><polygon points="114.0,36.0 105.0,35.1 107.4,42.1" fill="#2F5BFF"/><line x1="166.0" y1="88.0" x2="241.2" y2="62.9" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="244.0,62.0 235.0,61.1 237.4,68.1" fill="#FF5A4E"/><line x1="348.0" y1="36.0" x2="272.8" y2="61.1" stroke="#17A884" stroke-width="2.2"/><polygon points="270.0,62.0 279.0,62.9 276.6,55.9" fill="#17A884"/><line x1="36.0" y1="166.0" x2="85.9" y2="116.1" stroke="#2F5BFF" stroke-width="2.2"/><polygon points="88.0,114.0 79.6,117.2 84.8,122.4" fill="#2F5BFF"/><line x1="140.0" y1="166.0" x2="215.2" y2="191.1" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="218.0,192.0 211.4,185.9 209.0,192.9" fill="#FF5A4E"/><line x1="348.0" y1="114.0" x2="246.7" y2="164.7" stroke="#17A884" stroke-width="2.2"/><polygon points="244.0,166.0 253.0,165.6 249.7,159.0" fill="#17A884"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="75.0" y="41.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">a</text><path d="M69.4 27.5H80.6M76.6 24.5L80.6 27.5L76.6 30.5" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="205.0" y="67.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">b</text><path d="M199.4 53.5H210.6M206.6 50.5L210.6 53.5L206.6 56.5" fill="none" stroke="#FF5A4E" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="309.0" y="41.0" fill="#17A884" font-size="13" text-anchor="middle" font-weight="700">c</text><path d="M303.4 27.5H314.6M310.6 24.5L314.6 27.5L310.6 30.5" fill="none" stroke="#17A884" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="50.0" y="139.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">d</text><path d="M44.4 125.5H55.6M51.6 122.5L55.6 125.5L51.6 128.5" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="181.0" y="171.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">e</text><path d="M175.4 157.5H186.6M182.6 154.5L186.6 157.5L182.6 160.5" fill="none" stroke="#FF5A4E" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="292.0" y="131.0" fill="#17A884" font-size="13" text-anchor="middle" font-weight="700">f</text><path d="M286.4 117.5H297.6M293.6 114.5L297.6 117.5L293.6 120.5" fill="none" stroke="#17A884" stroke-width="1.2"/></svg></figure>


1. Quel vecteur est égal à $\vec{a}$ ?
2. Quel vecteur est l’opposé de $\vec{a}$ ?
3. $\vec{a}$ et $\vec{e}$ ont-ils la même norme ? Sont-ils égaux ?

::: corrige
$\vec{a}$ avance de $3$ carreaux vers la droite et de $1$ vers le haut.
1. $\vec{b}$ : même déplacement.
2. $\vec{c}$ : $3$ carreaux vers la gauche et $1$ vers le bas.
3. $\vec{e}$ avance de $3$ vers la droite et de $1$ vers le bas. Les deux vecteurs ont la même norme, $\sqrt{3^2 + 1^2} = \sqrt{10}$ carreaux. Mais ils n’ont pas la même direction : ils ne sont pas égaux.
:::

#### Exercice Parallélogrammes
Dans chaque cas, nommer le parallélogramme (éventuellement aplati) que l’on peut déduire de l’égalité.
1. $\overrightarrow{EF} = \overrightarrow{HG}$
2. $\overrightarrow{RS} = \overrightarrow{TU}$
3. $\overrightarrow{MA} = \overrightarrow{BN}$

::: corrige
On applique la propriété : $\overrightarrow{AB} = \overrightarrow{CD}$ équivaut à « $ABDC$ est un parallélogramme ».
1. $EFGH$
2. $RSUT$
3. $MANB$
:::

### Niveau 2 · Sommes

#### Exercice Relation de Chasles {Échauffement}
Écrire chaque somme sous la forme d’un seul vecteur.
1. $\overrightarrow{AM} + \overrightarrow{MB}$
2. $\overrightarrow{CD} + \overrightarrow{BC}$
3. $\overrightarrow{EF} + \overrightarrow{FE}$
4. $\overrightarrow{AB} - \overrightarrow{CB}$
5. $\overrightarrow{PQ} + \overrightarrow{RP} + \overrightarrow{QS}$

::: corrige
1. $\overrightarrow{AB}$
2. $\overrightarrow{BC} + \overrightarrow{CD} = \overrightarrow{BD}$
3. $\overrightarrow{EE} = \vec{0}$
4. $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$
5. $\overrightarrow{RP} + \overrightarrow{PQ} + \overrightarrow{QS} = \overrightarrow{RS}$
:::

#### Exercice Compléter
Recopier et compléter avec la relation de Chasles.
1. $\overrightarrow{AB} = \overrightarrow{A\ldots} + \overrightarrow{K\ldots}$
2. $\overrightarrow{\ldots F} + \overrightarrow{F\ldots} = \overrightarrow{EG}$
3. $\overrightarrow{MN} = \overrightarrow{MP} + \overrightarrow{\ldots\ldots}$
4. $\overrightarrow{RS} + \overrightarrow{\ldots\ldots} = \vec{0}$

::: corrige
1. $\overrightarrow{AB} = \overrightarrow{AK} + \overrightarrow{KB}$
2. $\overrightarrow{EF} + \overrightarrow{FG} = \overrightarrow{EG}$
3. $\overrightarrow{MN} = \overrightarrow{MP} + \overrightarrow{PN}$
4. $\overrightarrow{RS} + \overrightarrow{SR} = \vec{0}$
:::

#### Exercice Construire
Reproduire la figure sur un quadrillage, puis construire :
1. le point $D$ tel que $\overrightarrow{CD} = \overrightarrow{AB}$ ;
2. le point $E$ tel que $\overrightarrow{AE} = \overrightarrow{AB} + \overrightarrow{AC}$ ;
3. le point $F$ tel que $\overrightarrow{BF} = \overrightarrow{AC} - \overrightarrow{AB}$.

<figure class="fig"><svg viewBox="0 0 280 176" width="280" height="176" font-family="Inter"><line x1="10.0" y1="166.0" x2="10.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="166.0" x2="36.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="166.0" x2="62.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="88.0" y1="166.0" x2="88.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="114.0" y1="166.0" x2="114.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="140.0" y1="166.0" x2="140.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="166.0" y1="166.0" x2="166.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="192.0" y1="166.0" x2="192.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="166.0" x2="218.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="244.0" y1="166.0" x2="244.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="270.0" y1="166.0" x2="270.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="166.0" x2="270.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="140.0" x2="270.0" y2="140.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="114.0" x2="270.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="88.0" x2="270.0" y2="88.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="62.0" x2="270.0" y2="62.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="36.0" x2="270.0" y2="36.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="10.0" x2="270.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><circle cx="62.0" cy="140.0" r="3.2" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="53.0" y="153.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><circle cx="140.0" cy="114.0" r="3.2" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="150.0" y="124.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">B</text><circle cx="88.0" cy="62.0" r="3.2" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="79.0" y="56.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">C</text></svg></figure>


::: corrige
On compte les carreaux. $\overrightarrow{AB}$ : $3$ vers la droite et $1$ vers le haut. $\overrightarrow{AC}$ : $1$ vers la droite et $3$ vers le haut.
1. $D$ est $3$ carreaux à droite et $1$ au-dessus de $C$.
2. $\overrightarrow{AB} + \overrightarrow{AC}$ : $4$ vers la droite et $4$ vers le haut, à partir de $A$. On retrouve le même point : $E = D$, car $ABDC$ est un parallélogramme.
3. $\overrightarrow{AC} - \overrightarrow{AB} = \overrightarrow{BA} + \overrightarrow{AC} = \overrightarrow{BC}$, donc $F = C$.

<figure class="fig"><svg viewBox="0 0 280 176" width="280" height="176" font-family="Inter"><line x1="10.0" y1="166.0" x2="10.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="166.0" x2="36.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="166.0" x2="62.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="88.0" y1="166.0" x2="88.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="114.0" y1="166.0" x2="114.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="140.0" y1="166.0" x2="140.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="166.0" y1="166.0" x2="166.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="192.0" y1="166.0" x2="192.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="166.0" x2="218.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="244.0" y1="166.0" x2="244.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="270.0" y1="166.0" x2="270.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="166.0" x2="270.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="140.0" x2="270.0" y2="140.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="114.0" x2="270.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="88.0" x2="270.0" y2="88.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="62.0" x2="270.0" y2="62.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="36.0" x2="270.0" y2="36.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="10.0" x2="270.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="140.0" x2="140.0" y2="114.0" stroke="#2F5BFF" stroke-width="1.7"/><line x1="88.0" y1="62.0" x2="166.0" y2="36.0" stroke="#2F5BFF" stroke-width="1.7"/><line x1="62.0" y1="140.0" x2="88.0" y2="62.0" stroke="#C9CFDF" stroke-width="1.7"/><line x1="140.0" y1="114.0" x2="166.0" y2="36.0" stroke="#C9CFDF" stroke-width="1.7"/><line x1="62.0" y1="140.0" x2="163.9" y2="38.1" stroke="#17A884" stroke-width="2.2"/><polygon points="166.0,36.0 157.6,39.2 162.8,44.4" fill="#17A884"/><circle cx="62.0" cy="140.0" r="3.2" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="53.0" y="153.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><circle cx="140.0" cy="114.0" r="3.2" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="150.0" y="124.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">B</text><circle cx="88.0" cy="62.0" r="3.2" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="79.0" y="56.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">C</text><circle cx="166.0" cy="36.0" r="3.2" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="192.0" y="36.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">D = E</text></svg></figure>

:::

### Niveau 3 · Produit par un réel et colinéarité

#### Exercice Sur une droite graduée {Échauffement}
Les points sont régulièrement espacés sur la droite.

<figure class="fig"><svg viewBox="0 0 330 58" width="330" height="58" font-family="Inter"><line x1="8.0" y1="24.0" x2="322.0" y2="24.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="25.0" y1="18.0" x2="25.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="65.0" y1="18.0" x2="65.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="105.0" y1="18.0" x2="105.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="145.0" y1="18.0" x2="145.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="185.0" y1="18.0" x2="185.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="225.0" y1="18.0" x2="225.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="265.0" y1="18.0" x2="265.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="305.0" y1="18.0" x2="305.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="25.0" y="50.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="65.0" y="50.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="105.0" y="50.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="145.0" y="50.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="185.0" y="50.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text x="225.0" y="50.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text x="265.0" y="50.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text x="305.0" y="50.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text></svg></figure>


Recopier et compléter avec un nombre.
1. $\overrightarrow{AD} = \ldots\,\overrightarrow{AB}$
2. $\overrightarrow{CB} = \ldots\,\overrightarrow{AB}$
3. $\overrightarrow{GC} = \ldots\,\overrightarrow{AB}$
4. $\overrightarrow{AB} = \ldots\,\overrightarrow{CH}$
5. $\overrightarrow{DB} = \ldots\,\overrightarrow{EH}$

::: corrige
1. $\overrightarrow{AD} = 3\overrightarrow{AB}$
2. $\overrightarrow{CB} = -\overrightarrow{AB}$ : le nombre est $-1$.
3. $\overrightarrow{GC} = -4\overrightarrow{AB}$
4. $\overrightarrow{CH} = 5\overrightarrow{AB}$, donc $\overrightarrow{AB} = \dfrac{1}{5}\overrightarrow{CH}$.
5. $\overrightarrow{DB} = -2\overrightarrow{AB}$ et $\overrightarrow{EH} = 3\overrightarrow{AB}$, donc $\overrightarrow{DB} = -\dfrac{2}{3}\overrightarrow{EH}$.
:::

#### Exercice Simplifier
Écrire chaque expression en fonction de $\vec{u}$ et $\vec{v}$, sous la forme $a\vec{u} + b\vec{v}$.
1. $2\vec{u} + 5\vec{u} - \vec{v}$
2. $3(\vec{u} - 2\vec{v}) + 4\vec{v}$
3. $-(\vec{u} + \vec{v}) + 2(\vec{u} - \vec{v})$

::: corrige
1. $7\vec{u} - \vec{v}$
2. $3\vec{u} - 6\vec{v} + 4\vec{v} = 3\vec{u} - 2\vec{v}$
3. $-\vec{u} - \vec{v} + 2\vec{u} - 2\vec{v} = \vec{u} - 3\vec{v}$
:::

#### Exercice Colinéaires ?
$\vec{u}$ et $\vec{v}$ sont deux vecteurs non nuls. Dans chaque cas, dire si l’égalité permet d’affirmer qu’ils sont colinéaires. Si oui, donner $k$ tel que $\vec{v} = k\vec{u}$.
1. $\vec{v} = -7\vec{u}$
2. $2\vec{u} + 3\vec{v} = \vec{0}$
3. $\left\lVert \vec{u}\right\rVert  = \left\lVert \vec{v}\right\rVert $

::: corrige
1. Oui, avec $k = -7$.
2. Oui : $3\vec{v} = -2\vec{u}$, donc $\vec{v} = -\dfrac{2}{3}\vec{u}$ et $k = -\dfrac{2}{3}$.
3. Non : deux vecteurs peuvent avoir la même norme et des directions différentes.
:::

#### Exercice Décomposer
Sur la figure, exprimer chaque vecteur en fonction de $\vec{u}$ et $\vec{v}$.

<figure class="fig"><svg viewBox="0 0 358 202" width="358" height="202" font-family="Inter"><line x1="10.0" y1="192.0" x2="10.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="192.0" x2="36.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="192.0" x2="62.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="88.0" y1="192.0" x2="88.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="114.0" y1="192.0" x2="114.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="140.0" y1="192.0" x2="140.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="166.0" y1="192.0" x2="166.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="192.0" y1="192.0" x2="192.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="192.0" x2="218.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="244.0" y1="192.0" x2="244.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="270.0" y1="192.0" x2="270.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="296.0" y1="192.0" x2="296.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="322.0" y1="192.0" x2="322.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="348.0" y1="192.0" x2="348.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="192.0" x2="348.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="166.0" x2="348.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="140.0" x2="348.0" y2="140.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="114.0" x2="348.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="88.0" x2="348.0" y2="88.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="62.0" x2="348.0" y2="62.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="36.0" x2="348.0" y2="36.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="10.0" y1="10.0" x2="348.0" y2="10.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="166.0" x2="85.0" y2="166.0" stroke="#2F5BFF" stroke-width="2.2"/><polygon points="88.0,166.0 79.8,162.3 79.8,169.7" fill="#2F5BFF"/><line x1="36.0" y1="166.0" x2="60.7" y2="116.7" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="62.0,114.0 55.0,119.7 61.6,123.0" fill="#FF5A4E"/><line x1="114.0" y1="166.0" x2="241.2" y2="115.1" stroke="#0A0F1F" stroke-width="2.2"/><polygon points="244.0,114.0 235.0,113.6 237.7,120.5" fill="#0A0F1F"/><line x1="244.0" y1="88.0" x2="194.1" y2="38.1" stroke="#0A0F1F" stroke-width="2.2"/><polygon points="192.0,36.0 195.2,44.4 200.4,39.2" fill="#0A0F1F"/><line x1="322.0" y1="140.0" x2="322.0" y2="39.0" stroke="#0A0F1F" stroke-width="2.2"/><polygon points="322.0,36.0 318.3,44.2 325.7,44.2" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="62.0" y="158.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">u</text><path d="M56.4 144.5H67.6M63.6 141.5L67.6 144.5L63.6 147.5" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="35.0" y="145.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">v</text><path d="M29.4 131.5H40.6M36.6 128.5L40.6 131.5L36.6 134.5" fill="none" stroke="#FF5A4E" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="183.0" y="132.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">a</text><path d="M177.4 118.5H188.6M184.6 115.5L188.6 118.5L184.6 121.5" fill="none" stroke="#0A0F1F" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="231.0" y="63.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">b</text><path d="M225.4 49.5H236.6M232.6 46.5L236.6 49.5L232.6 52.5" fill="none" stroke="#0A0F1F" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="309.0" y="93.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">c</text><path d="M303.4 79.5H314.6M310.6 76.5L314.6 79.5L310.6 82.5" fill="none" stroke="#0A0F1F" stroke-width="1.2"/></svg></figure>


1. $\vec{a}$
2. $\vec{b}$
3. $\vec{c}$

::: corrige
$\vec{u}$ : $2$ vers la droite. $\vec{v}$ : $1$ vers la droite et $2$ vers le haut.
1. $\vec{a}$ : $5$ vers la droite et $2$ vers le haut. $\vec{a} = 2\vec{u} + \vec{v}$.
2. $\vec{b}$ : $2$ vers la gauche et $2$ vers le haut. Avec $\vec{v}$, on monte de $2$ et on avance de $1$ ; il faut encore reculer de $3$ : $\vec{b} = \vec{v} - \dfrac{3}{2}\vec{u}$.
3. $\vec{c}$ : $4$ vers le haut. $2\vec{v}$ monte de $4$ et avance de $2$ ; il faut reculer de $2$ : $\vec{c} = 2\vec{v} - \vec{u}$.
:::

### Niveau 4 · Problèmes

#### Exercice Points alignés
$ABC$ est un triangle. $M$ et $N$ sont les points tels que $\overrightarrow{AM} = \dfrac{1}{3}\overrightarrow{AB}$ et $\overrightarrow{AN} = \dfrac{1}{3}\overrightarrow{AC}$.
1. Exprimer $\overrightarrow{MN}$ en fonction de $\overrightarrow{AM}$ et $\overrightarrow{AN}$.
2. Démontrer que $\overrightarrow{MN} = \dfrac{1}{3}\overrightarrow{BC}$.
3. Que peut-on dire des droites $(MN)$ et $(BC)$ ?

::: corrige
1. $\overrightarrow{MN} = \overrightarrow{MA} + \overrightarrow{AN} = -\overrightarrow{AM} + \overrightarrow{AN}$
2. $\overrightarrow{MN} = -\dfrac{1}{3}\overrightarrow{AB} + \dfrac{1}{3}\overrightarrow{AC} = \dfrac{1}{3}\left(\overrightarrow{BA} + \overrightarrow{AC}\right) = \dfrac{1}{3}\overrightarrow{BC}$
3. $\overrightarrow{MN}$ et $\overrightarrow{BC}$ sont colinéaires : les droites $(MN)$ et $(BC)$ sont parallèles.
:::

#### Exercice Le point $D$
$ABC$ est un triangle. $D$ est le point tel que $\overrightarrow{BD} = \overrightarrow{AC}$. $E$ est le point tel que $\overrightarrow{CE} = \overrightarrow{AB} + \overrightarrow{AC}$.
1. Quelle est la nature du quadrilatère $ABDC$ ?
2. Démontrer que $\overrightarrow{CE} = \overrightarrow{AD}$.
3. En déduire que $D$ est le milieu de $[BE]$. On pourra exprimer $\overrightarrow{DE}$.

::: corrige
1. $\overrightarrow{BD} = \overrightarrow{AC}$, donc $BDCA$ est un parallélogramme : c’est le même quadrilatère que $ABDC$.
2. $\overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{BD} = \overrightarrow{AB} + \overrightarrow{AC} = \overrightarrow{CE}$
3. $\overrightarrow{CE} = \overrightarrow{AD}$, donc $CEDA$ est un parallélogramme et $\overrightarrow{DE} = \overrightarrow{AC}$. Or $\overrightarrow{BD} = \overrightarrow{AC}$. Donc $\overrightarrow{BD} = \overrightarrow{DE}$ : $D$ est le milieu de $[BE]$.
:::

#### Exercice Le nageur {Physique}
Un nageur traverse une rivière. Sa vitesse par rapport à l’eau est représentée par $\vec{u}$, perpendiculaire aux rives, de norme $1{,}2$ m/s. La vitesse du courant est représentée par $\vec{v}$, parallèle aux rives, de norme $0{,}5$ m/s. Sa vitesse par rapport à la rive est $\vec{u} + \vec{v}$.

<figure class="fig"><svg viewBox="0 0 260 150" width="260" height="150" font-family="Inter"><rect x="6" y="22" width="248" height="104" fill="#EAF2FF"/><line x1="6.0" y1="22.0" x2="254.0" y2="22.0" stroke="#0A0F1F" stroke-width="2.2"/><line x1="6.0" y1="126.0" x2="254.0" y2="126.0" stroke="#0A0F1F" stroke-width="2.2"/><line x1="90.0" y1="126.0" x2="90.0" y2="43.0" stroke="#2F5BFF" stroke-width="2.4"/><polygon points="90.0,40.0 86.3,48.2 93.7,48.2" fill="#2F5BFF"/><line x1="90.0" y1="126.0" x2="123.0" y2="126.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="126.0,126.0 117.8,122.3 117.8,129.7" fill="#FF5A4E"/><text x="76.0" y="86.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">u</text><path d="M70.4 72.5H81.6M77.6 69.5L81.6 72.5L77.6 75.5" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text x="108.0" y="145.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">v</text><path d="M102.4 131.5H113.6M109.6 128.5L113.6 131.5L109.6 134.5" fill="none" stroke="#FF5A4E" stroke-width="1.2"/></svg></figure>


1. Reproduire la figure et construire $\vec{u} + \vec{v}$.
2. Calculer la norme de $\vec{u} + \vec{v}$.
3. La rivière mesure $60$ m de large. Combien de temps dure la traversée ? De combien de mètres le nageur est-il déporté ?

::: corrige
1. On construit le parallélogramme (ici un rectangle) : la somme est la diagonale.

<figure class="fig"><svg viewBox="0 0 260 150" width="260" height="150" font-family="Inter"><rect x="6" y="22" width="248" height="104" fill="#EAF2FF"/><line x1="6.0" y1="22.0" x2="254.0" y2="22.0" stroke="#0A0F1F" stroke-width="2.2"/><line x1="6.0" y1="126.0" x2="254.0" y2="126.0" stroke="#0A0F1F" stroke-width="2.2"/><line x1="90.0" y1="40.0" x2="126.0" y2="40.0" stroke="#C9CFDF" stroke-width="1.4"/><line x1="126.0" y1="40.0" x2="126.0" y2="126.0" stroke="#C9CFDF" stroke-width="1.4"/><line x1="90.0" y1="126.0" x2="90.0" y2="43.0" stroke="#2F5BFF" stroke-width="2.4"/><polygon points="90.0,40.0 86.3,48.2 93.7,48.2" fill="#2F5BFF"/><line x1="90.0" y1="126.0" x2="123.0" y2="126.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="126.0,126.0 117.8,122.3 117.8,129.7" fill="#FF5A4E"/><line x1="90.0" y1="126.0" x2="124.8" y2="42.8" stroke="#17A884" stroke-width="2.4"/><polygon points="126.0,40.0 119.4,46.2 126.2,49.0" fill="#17A884"/><text x="76.0" y="86.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">u</text><path d="M70.4 72.5H81.6M77.6 69.5L81.6 72.5L77.6 75.5" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text x="108.0" y="145.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">v</text><path d="M102.4 131.5H113.6M109.6 128.5L113.6 131.5L109.6 134.5" fill="none" stroke="#FF5A4E" stroke-width="1.2"/><text x="154.0" y="86.0" fill="#17A884" font-size="13" text-anchor="middle" font-weight="700">u + v</text><path d="M132.0 72.5H176.0M172.0 69.5L176.0 72.5L172.0 75.5" fill="none" stroke="#17A884" stroke-width="1.2"/></svg></figure>


2. Les vecteurs sont perpendiculaires. D’après le théorème de Pythagore, la norme est $\sqrt{1{,}2^2 + 0{,}5^2} = \sqrt{1{,}69} = 1{,}3$ m/s.
3. Il traverse à la vitesse de $1{,}2$ m/s dans la direction perpendiculaire aux rives : $60 \div 1{,}2 = 50$ s. Pendant ce temps, le courant le déporte de $0{,}5 \times 50 = 25$ m.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Écrire sous la forme d’un seul vecteur : $\overrightarrow{BC} + \overrightarrow{AB}$, puis $\overrightarrow{MN} - \overrightarrow{PN}$.
2. $ABCD$ est un parallélogramme. Démontrer que $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$.
3. $I$ est le point tel que $\overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$. Que représente $I$ pour le segment $[AB]$ ?
4. $E$, $F$ et $G$ sont trois points tels que $\overrightarrow{EF} = 4\overrightarrow{EG}$. Démontrer qu’ils sont alignés. Lequel est entre les deux autres ?

::: corrige
1. $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$. $\overrightarrow{MN} + \overrightarrow{NP} = \overrightarrow{MP}$.
2. $ABCD$ est un parallélogramme, donc $\overrightarrow{AD} = \overrightarrow{BC}$. $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.
3. $\overrightarrow{IB} = -\overrightarrow{IA} = \overrightarrow{AI}$ : $I$ est le milieu de $[AB]$.
4. $\overrightarrow{EF}$ et $\overrightarrow{EG}$ sont colinéaires et ont le point $E$ en commun : $E$, $F$ et $G$ sont alignés. $\overrightarrow{EG} = \dfrac{1}{4}\overrightarrow{EF}$ : $G$ est entre $E$ et $F$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Écrire sous la forme d’un seul vecteur : $\overrightarrow{AB} + \overrightarrow{CA}$, puis $\overrightarrow{EF} - \overrightarrow{GF} + \overrightarrow{GH}$.
2. $ABC$ est un triangle et $D$ est le point tel que $\overrightarrow{BD} = \overrightarrow{AC}$. Quelle est la nature du quadrilatère $ABDC$ ? Justifier.
3. $I$ est le milieu de $[BC]$. Démontrer que $\overrightarrow{AB} + \overrightarrow{AC} = 2\overrightarrow{AI}$.
4. $M$ est le point tel que $\overrightarrow{AM} = -2\overrightarrow{AB}$. Démontrer que $A$, $B$ et $M$ sont alignés. Lequel est entre les deux autres ?

::: corrige
1. $\overrightarrow{CA} + \overrightarrow{AB} = \overrightarrow{CB}$. $\overrightarrow{EF} + \overrightarrow{FG} + \overrightarrow{GH} = \overrightarrow{EH}$.
2. $\overrightarrow{AC} = \overrightarrow{BD}$, donc $ABDC$ est un parallélogramme.
3. $\overrightarrow{AB} + \overrightarrow{AC} = \overrightarrow{AI} + \overrightarrow{IB} + \overrightarrow{AI} + \overrightarrow{IC} = 2\overrightarrow{AI} + \overrightarrow{IB} + \overrightarrow{IC}$. $I$ est le milieu de $[BC]$, donc $\overrightarrow{IB} + \overrightarrow{IC} = \vec{0}$. On obtient $\overrightarrow{AB} + \overrightarrow{AC} = 2\overrightarrow{AI}$.
4. $\overrightarrow{AM}$ et $\overrightarrow{AB}$ sont colinéaires et ont le point $A$ en commun : $A$, $B$ et $M$ sont alignés. Les deux vecteurs sont de sens contraires : $A$ est entre $B$ et $M$.
:::

#### Exercice Défi {Approfondissement}
$ABCD$ est un quadrilatère quelconque. $I$, $J$, $K$ et $L$ sont les milieux respectifs de $[AB]$, $[BC]$, $[CD]$ et $[DA]$. Démontrer que $IJKL$ est un parallélogramme. On pourra exprimer $\overrightarrow{IJ}$ et $\overrightarrow{LK}$ en fonction de $\overrightarrow{AC}$.

::: corrige
$\overrightarrow{IJ} = \overrightarrow{IB} + \overrightarrow{BJ} = \dfrac{1}{2}\overrightarrow{AB} + \dfrac{1}{2}\overrightarrow{BC} = \dfrac{1}{2}\overrightarrow{AC}$

$\overrightarrow{LK} = \overrightarrow{LD} + \overrightarrow{DK} = \dfrac{1}{2}\overrightarrow{AD} + \dfrac{1}{2}\overrightarrow{DC} = \dfrac{1}{2}\overrightarrow{AC}$

Donc $\overrightarrow{IJ} = \overrightarrow{LK}$ : $IJKL$ est un parallélogramme (éventuellement aplati).
:::

### Niveau 5 · Entraînement intensif

#### Exercice Relation de Chasles
Écrire sous la forme d’un seul vecteur.
1. $\overrightarrow{MF} - \overrightarrow{MS}$
2. $\overrightarrow{TC} + \overrightarrow{MT}$
3. $\overrightarrow{GF} - \overrightarrow{SF}$
4. $\overrightarrow{DB} + \overrightarrow{ND}$
5. $\overrightarrow{BE} + \overrightarrow{PB}$
6. $\overrightarrow{EM} + \overrightarrow{KE}$
7. $\overrightarrow{BR} - \overrightarrow{SR}$
8. $\overrightarrow{SG} + \overrightarrow{RS}$
9. $\overrightarrow{MS} - \overrightarrow{MC}$
10. $\overrightarrow{ME} - \overrightarrow{MN}$

::: corrige
1. $\overrightarrow{SM} + \overrightarrow{MF} = \overrightarrow{SF}$
2. $\overrightarrow{MC}$
3. $\overrightarrow{GF} + \overrightarrow{FS} = \overrightarrow{GS}$
4. $\overrightarrow{NB}$
5. $\overrightarrow{PE}$
6. $\overrightarrow{KM}$
7. $\overrightarrow{BR} + \overrightarrow{RS} = \overrightarrow{BS}$
8. $\overrightarrow{RG}$
9. $\overrightarrow{CM} + \overrightarrow{MS} = \overrightarrow{CS}$
10. $\overrightarrow{NM} + \overrightarrow{ME} = \overrightarrow{NE}$
:::
