---
titre: Vecteurs, droites et plans de l’espace
niveau: Terminale spécialité
matiere: maths
numero: 14
objectifs: Calculer avec des vecteurs de l’espace | Étudier des positions relatives de droites et de plans | Reconnaître des vecteurs coplanaires | Utiliser une base et un repère
---

## Le cours

### 1. Vecteurs de l’espace

::: def
$A$ et $B$ sont deux points de l’espace. La **translation** qui transforme $A$ en $B$ associe à tout point $M$ le point $N$ tel que $ABNM$ est un parallélogramme (éventuellement aplati). On note $\overrightarrow{MN} = \overrightarrow{AB}$.
:::

Les règles de calcul du plan restent vraies dans l’espace :
- **relation de Chasles** : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ ;
- **règle du parallélogramme** : si $ABDC$ est un parallélogramme, $\overrightarrow{AB} + \overrightarrow{AC} = \overrightarrow{AD}$ ;
- $\vec{u}$ et $\vec{v}$, non nuls, sont **colinéaires** s’il existe un réel $k$ tel que $\vec{v} = k\vec{u}$. Le vecteur nul est colinéaire à tous les vecteurs.

::: def Combinaison linéaire
Une **combinaison linéaire** des vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ est un vecteur de la forme $x\vec{u} + y\vec{v} + z\vec{w}$, où $x$, $y$ et $z$ sont des réels.
:::

<figure class="fig"><svg viewBox="0 0 201 191" width="201" height="191" font-family="Inter"><line x1="26.0" y1="164.6" x2="70.1" y2="131.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="70.1" y1="131.0" x2="175.1" y2="131.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="70.1" y1="131.0" x2="70.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="164.6" x2="131.0" y2="164.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="131.0" y1="164.6" x2="175.1" y2="131.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="59.6" x2="131.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="131.0" y1="59.6" x2="175.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="175.1" y1="26.0" x2="70.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="70.1" y1="26.0" x2="26.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="164.6" x2="26.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="131.0" y1="164.6" x2="131.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="175.1" y1="131.0" x2="175.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="164.6" x2="128.0" y2="164.6" stroke="#2F5BFF" stroke-width="2.3"/><polygon points="131.0,164.6 122.8,160.9 122.8,168.3" fill="#2F5BFF"/><line x1="26.0" y1="164.6" x2="67.7" y2="132.8" stroke="#0E8F70" stroke-width="2.3"/><polygon points="70.1,131.0 61.3,133.1 65.8,138.9" fill="#0E8F70"/><line x1="26.0" y1="164.6" x2="26.0" y2="62.6" stroke="#FFC531" stroke-width="2.3"/><polygon points="26.0,59.6 22.3,67.8 29.7,67.8" fill="#FFC531"/><line x1="26.0" y1="164.6" x2="172.9" y2="28.0" stroke="#FF5A4E" stroke-width="2.3"/><polygon points="175.1,26.0 166.6,28.9 171.6,34.3" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="78.5" y="186.6" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">AB</text><path d="M68.8 173.1H88.2M84.2 170.1L88.2 173.1L84.2 176.1" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="76.0" y="158.8" fill="#0E8F70" font-size="13" text-anchor="middle" font-weight="700">AD</text><path d="M66.3 145.3H85.8M81.8 142.3L85.8 145.3L81.8 148.3" fill="none" stroke="#0E8F70" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="43.0" y="117.1" fill="#FFC531" font-size="13" text-anchor="middle" font-weight="700">AE</text><path d="M33.3 103.6H52.7M48.7 100.6L52.7 103.6L48.7 106.6" fill="none" stroke="#FFC531" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="114.5" y="120.3" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">AG</text><path d="M104.8 106.8H124.2M120.2 103.8L124.2 106.8L120.2 109.8" fill="none" stroke="#FF5A4E" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="16.5" y="178.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="136.2" y="181.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="186.8" y="141.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="58.1" y="128.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.3" y="59.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="122.0" y="53.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="184.6" y="22.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="64.9" y="19.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text></svg><figcaption>Dans un cube : AB + AD + AE = AG (vecteurs)</figcaption></figure>


::: exemple
$ABCDEFGH$ est un cube. $\overrightarrow{AD} = \overrightarrow{BC}$ et $\overrightarrow{AE} = \overrightarrow{CG}$, donc $\overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE} = \overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CG} = \overrightarrow{AG}$.
:::

### 2. Droites et plans

::: def Droite
$A$ est un point et $\vec{u}$ est un vecteur non nul. La **droite** passant par $A$ et de **vecteur directeur** $\vec{u}$ est l’ensemble des points $M$ tels que $\overrightarrow{AM} = t\vec{u}$, où $t$ est un réel.
:::

::: def Plan
$A$ est un point ; $\vec{u}$ et $\vec{v}$ sont deux vecteurs **non colinéaires**. Le **plan** passant par $A$ et **dirigé** par $\vec{u}$ et $\vec{v}$ est l’ensemble des points $M$ tels que $\overrightarrow{AM} = x\vec{u} + y\vec{v}$, où $x$ et $y$ sont des réels.
:::

Trois points $A$, $B$ et $C$ **non alignés** définissent un seul plan, noté $(ABC)$. Il est dirigé par $\overrightarrow{AB}$ et $\overrightarrow{AC}$.

::: def Vecteurs coplanaires
Trois vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ sont **coplanaires** si l’un d’eux est une combinaison linéaire des deux autres.
:::

::: prop
- Si $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires : $\vec{u}$, $\vec{v}$ et $\vec{w}$ sont coplanaires si, et seulement si, il existe des réels $x$ et $y$ tels que $\vec{w} = x\vec{u} + y\vec{v}$.
- Quatre points $A$, $B$, $C$ et $D$ sont coplanaires si, et seulement si, $\overrightarrow{AB}$, $\overrightarrow{AC}$ et $\overrightarrow{AD}$ sont coplanaires.
:::

### 3. Positions relatives

::: prop Deux droites
- **Coplanaires** : elles sont sécantes (un seul point commun) ou parallèles (vecteurs directeurs colinéaires).
- **Non coplanaires** : elles n’ont aucun point commun et ne sont pas parallèles.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 163 155" width="163" height="155" font-family="Inter"><line x1="26.0" y1="129.0" x2="58.8" y2="104.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="58.8" y1="104.0" x2="136.8" y2="104.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="58.8" y1="104.0" x2="58.8" y2="26.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="129.0" x2="104.0" y2="129.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="104.0" y1="129.0" x2="136.8" y2="104.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="51.0" x2="104.0" y2="51.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="104.0" y1="51.0" x2="136.8" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="136.8" y1="26.0" x2="58.8" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="58.8" y1="26.0" x2="26.0" y2="51.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="129.0" x2="26.0" y2="51.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="104.0" y1="129.0" x2="104.0" y2="51.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="136.8" y1="104.0" x2="136.8" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="129.0" x2="104.0" y2="129.0" stroke="#FF5A4E" stroke-width="2.2"/><line x1="58.8" y1="26.0" x2="136.8" y2="26.0" stroke="#FF5A4E" stroke-width="2.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="16.5" y="142.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="109.2" y="145.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="148.5" y="114.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="46.8" y="101.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.3" y="50.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="95.0" y="45.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="146.3" y="22.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="53.5" y="19.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text></svg><figcaption>(AB) et (HG) : parallèles</figcaption></figure><figure class="fig"><svg viewBox="0 0 163 155" width="163" height="155" font-family="Inter"><line x1="26.0" y1="129.0" x2="58.8" y2="104.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="58.8" y1="104.0" x2="136.8" y2="104.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="58.8" y1="104.0" x2="58.8" y2="26.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="129.0" x2="104.0" y2="129.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="104.0" y1="129.0" x2="136.8" y2="104.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="51.0" x2="104.0" y2="51.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="104.0" y1="51.0" x2="136.8" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="136.8" y1="26.0" x2="58.8" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="58.8" y1="26.0" x2="26.0" y2="51.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="129.0" x2="26.0" y2="51.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="104.0" y1="129.0" x2="104.0" y2="51.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="136.8" y1="104.0" x2="136.8" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="129.0" x2="104.0" y2="51.0" stroke="#FF5A4E" stroke-width="2.2"/><line x1="104.0" y1="129.0" x2="26.0" y2="51.0" stroke="#FF5A4E" stroke-width="2.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="16.5" y="142.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="109.2" y="145.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="148.5" y="114.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="46.8" y="101.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.3" y="50.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="95.0" y="45.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="146.3" y="22.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="53.5" y="19.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text></svg><figcaption>(AF) et (BE) : sécantes</figcaption></figure><figure class="fig"><svg viewBox="0 0 163 155" width="163" height="155" font-family="Inter"><line x1="26.0" y1="129.0" x2="58.8" y2="104.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="58.8" y1="104.0" x2="136.8" y2="104.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="58.8" y1="104.0" x2="58.8" y2="26.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="129.0" x2="104.0" y2="129.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="104.0" y1="129.0" x2="136.8" y2="104.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="51.0" x2="104.0" y2="51.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="104.0" y1="51.0" x2="136.8" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="136.8" y1="26.0" x2="58.8" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="58.8" y1="26.0" x2="26.0" y2="51.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="129.0" x2="26.0" y2="51.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="104.0" y1="129.0" x2="104.0" y2="51.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="136.8" y1="104.0" x2="136.8" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="129.0" x2="104.0" y2="129.0" stroke="#FF5A4E" stroke-width="2.2"/><line x1="136.8" y1="104.0" x2="136.8" y2="26.0" stroke="#FF5A4E" stroke-width="2.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="16.5" y="142.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="109.2" y="145.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="148.5" y="114.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="46.8" y="101.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.3" y="50.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="95.0" y="45.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="146.3" y="22.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="53.5" y="19.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text></svg><figcaption>(AB) et (CG) : non coplanaires</figcaption></figure></div>


::: prop Une droite et un plan
$d$ a pour vecteur directeur $\vec{w}$, et $\mathcal{P}$ est dirigé par $\vec{u}$ et $\vec{v}$.
- Si $\vec{w}$ est une combinaison linéaire de $\vec{u}$ et $\vec{v}$, alors $d$ est **parallèle** à $\mathcal{P}$ : elle est contenue dans $\mathcal{P}$, ou n’a aucun point commun avec lui.
- Sinon, $d$ et $\mathcal{P}$ sont **sécants** en un seul point.
:::

::: prop Deux plans
- Deux plans sont **parallèles** si deux vecteurs non colinéaires qui dirigent l’un dirigent aussi l’autre. Ils sont alors confondus, ou n’ont aucun point commun.
- Sinon, ils sont **sécants** : leur intersection est une droite.
:::

::: attention
Dans l’espace, deux droites sans point commun ne sont pas forcément parallèles.
:::

### 4. Bases et repères

::: def
Une **base** de l’espace est formée de trois vecteurs $\vec{i}$, $\vec{j}$ et $\vec{k}$ **non coplanaires**. Un **repère** $(O \,;\, \vec{i} \,;\, \vec{j} \,;\, \vec{k})$ est formé d’un point $O$ et d’une base.
:::

::: thm
Dans une base $(\vec{i} \,;\, \vec{j} \,;\, \vec{k})$, tout vecteur $\vec{u}$ s’écrit d’une seule façon $\vec{u} = x\vec{i} + y\vec{j} + z\vec{k}$. Les réels $x$, $y$ et $z$ sont les **coordonnées** de $\vec{u}$. Les coordonnées d’un point $M$ sont celles de $\overrightarrow{OM}$ : abscisse, ordonnée et **cote**.
:::

::: formule Coordonnées
Dans un repère, $A(x_A \,;\, y_A \,;\, z_A)$ et $B(x_B \,;\, y_B \,;\, z_B)$ :
- $\overrightarrow{AB}\begin{pmatrix} x_B - x_A \\ y_B - y_A \\ z_B - z_A \end{pmatrix}$
- milieu de $[AB]$ : $\left(\dfrac{x_A + x_B}{2} \,;\, \dfrac{y_A + y_B}{2} \,;\, \dfrac{z_A + z_B}{2}\right)$
- $\vec{u} + \vec{v}$ et $k\vec{u}$ se calculent coordonnée par coordonnée.
:::

<figure class="fig"><svg viewBox="0 0 257 189" width="257" height="189" font-family="Inter"><polygon points="36.0,157.8 172.0,157.8 172.0,55.8 36.0,55.8" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" fill-opacity=".75"/><polygon points="172.0,157.8 206.0,132.0 206.0,30.0 172.0,55.8" fill="#DCE5FF" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" fill-opacity=".75"/><polygon points="36.0,55.8 172.0,55.8 206.0,30.0 70.0,30.0" fill="#F7F9FF" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" fill-opacity=".75"/><line x1="70.0" y1="132.0" x2="36.0" y2="157.8" stroke="#0A0F1F" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="70.0" y1="132.0" x2="206.0" y2="132.0" stroke="#0A0F1F" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="70.0" y1="132.0" x2="70.0" y2="30.0" stroke="#0A0F1F" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="36.0" y1="157.8" x2="20.7" y2="169.5" stroke="#2F5BFF" stroke-width="1.8"/><text x="11.7" y="178.5" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700" font-style="italic">x</text><line x1="206.0" y1="132.0" x2="233.2" y2="132.0" stroke="#2F5BFF" stroke-width="1.8"/><text x="239.2" y="125.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700" font-style="italic">y</text><line x1="70.0" y1="30.0" x2="70.0" y2="9.6" stroke="#2F5BFF" stroke-width="1.8"/><text x="80.0" y="11.6" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700" font-style="italic">z</text><circle cx="53.0" cy="144.9" r="2.1" fill="#2F5BFF"/><text x="44.0" y="144.9" fill="#2F5BFF" font-size="10.5" text-anchor="middle" font-weight="400">1</text><circle cx="36.0" cy="157.8" r="2.1" fill="#2F5BFF"/><text x="27.0" y="157.8" fill="#2F5BFF" font-size="10.5" text-anchor="middle" font-weight="400">2</text><circle cx="104.0" cy="132.0" r="2.1" fill="#2F5BFF"/><text x="97.0" y="146.0" fill="#2F5BFF" font-size="10.5" text-anchor="middle" font-weight="400">1</text><circle cx="138.0" cy="132.0" r="2.1" fill="#2F5BFF"/><text x="131.0" y="146.0" fill="#2F5BFF" font-size="10.5" text-anchor="middle" font-weight="400">2</text><circle cx="172.0" cy="132.0" r="2.1" fill="#2F5BFF"/><text x="165.0" y="146.0" fill="#2F5BFF" font-size="10.5" text-anchor="middle" font-weight="400">3</text><circle cx="206.0" cy="132.0" r="2.1" fill="#2F5BFF"/><text x="209.0" y="146.0" fill="#2F5BFF" font-size="10.5" text-anchor="middle" font-weight="400">4</text><circle cx="70.0" cy="98.0" r="2.1" fill="#2F5BFF"/><text x="62.0" y="102.0" fill="#2F5BFF" font-size="10.5" text-anchor="middle" font-weight="400">1</text><circle cx="70.0" cy="64.0" r="2.1" fill="#2F5BFF"/><text x="62.0" y="68.0" fill="#2F5BFF" font-size="10.5" text-anchor="middle" font-weight="400">2</text><circle cx="70.0" cy="30.0" r="2.1" fill="#2F5BFF"/><text x="62.0" y="34.0" fill="#2F5BFF" font-size="10.5" text-anchor="middle" font-weight="400">3</text><text x="62.0" y="127.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">O</text><circle cx="172.0" cy="55.8" r="3.6" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="159.0" y="73.8" fill="#FF5A4E" font-size="13.5" text-anchor="middle" font-weight="700">M</text></svg><figcaption>M a pour coordonnées (2 ; 4 ; 3)</figcaption></figure>


::: methode Montrer que des vecteurs sont coplanaires, ou non
Exemple : $\vec{u}\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$, $\vec{v}\begin{pmatrix} 0 \\ 1 \\ 2 \end{pmatrix}$ et $\vec{w}\begin{pmatrix} 3 \\ 1 \\ -4 \end{pmatrix}$.
1. On vérifie que $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires : l’abscisse de $\vec{v}$ est nulle, pas celle de $\vec{u}$.
2. On cherche $x$ et $y$ tels que $\vec{w} = x\vec{u} + y\vec{v}$ : $\begin{cases} x = 3 \\ x + y = 1 \\ 2y = -4 \end{cases}$
3. On résout avec deux équations, puis on **vérifie la troisième** : $x = 3$ et $y = -2$, et $3 + (-2) = 1$ est vrai. Donc $\vec{w} = 3\vec{u} - 2\vec{v}$ : les vecteurs sont coplanaires.
4. Si la troisième équation est fausse, les vecteurs ne sont pas coplanaires : ils forment une base.
:::

::: astuce Bien choisir son repère
Dans un cube $ABCDEFGH$, on utilise souvent le repère $(A \,;\, \overrightarrow{AB} \,;\, \overrightarrow{AD} \,;\, \overrightarrow{AE})$. Alors $B(1 \,;\, 0 \,;\, 0)$, $D(0 \,;\, 1 \,;\, 0)$, $E(0 \,;\, 0 \,;\, 1)$ et $G(1 \,;\, 1 \,;\, 1)$.
:::

## Exercices

### Niveau 1 · Se repérer dans l’espace

#### Exercice Vecteurs dans un cube {Échauffement}
$ABCDEFGH$ est un cube.

<figure class="fig"><svg viewBox="0 0 201 191" width="201" height="191" font-family="Inter"><line x1="26.0" y1="164.6" x2="70.1" y2="131.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="70.1" y1="131.0" x2="175.1" y2="131.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="70.1" y1="131.0" x2="70.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="164.6" x2="131.0" y2="164.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="131.0" y1="164.6" x2="175.1" y2="131.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="59.6" x2="131.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="131.0" y1="59.6" x2="175.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="175.1" y1="26.0" x2="70.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="70.1" y1="26.0" x2="26.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="164.6" x2="26.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="131.0" y1="164.6" x2="131.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="175.1" y1="131.0" x2="175.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="16.5" y="178.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="136.2" y="181.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="186.8" y="141.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="58.1" y="128.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.3" y="59.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="122.0" y="53.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="184.6" y="22.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="64.9" y="19.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text></svg></figure>


Compléter chaque égalité avec un vecteur d’origine $A$ ou $E$.
1. $\overrightarrow{AB} + \overrightarrow{BC} = \dots$
2. $\overrightarrow{AB} + \overrightarrow{CG} = \dots$
3. $\overrightarrow{AD} + \overrightarrow{AE} = \dots$
4. $\overrightarrow{AG} - \overrightarrow{AE} = \dots$ (origine $E$)
5. $\overrightarrow{HG} + \overrightarrow{BC} + \overrightarrow{DH} = \dots$ (origine $A$)

::: corrige
1. $\overrightarrow{AC}$ (relation de Chasles)
2. $\overrightarrow{CG} = \overrightarrow{BF}$ : la somme est $\overrightarrow{AB} + \overrightarrow{BF} = \overrightarrow{AF}$.
3. $ADHE$ est un carré : la somme est $\overrightarrow{AH}$.
4. $\overrightarrow{AG} - \overrightarrow{AE} = \overrightarrow{EA} + \overrightarrow{AG} = \overrightarrow{EG}$
5. $\overrightarrow{HG} = \overrightarrow{AB}$ et $\overrightarrow{DH} = \overrightarrow{CG}$ : la somme est $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CG} = \overrightarrow{AG}$.
:::

#### Exercice Positions relatives {Échauffement}
Dans le cube $ABCDEFGH$ de l’exercice précédent, donner la position relative :
1. des droites $(AB)$ et $(HG)$ ;
2. des droites $(AD)$ et $(BF)$ ;
3. des droites $(AG)$ et $(BH)$ ;
4. de la droite $(EF)$ et du plan $(BCG)$ ;
5. de la droite $(EG)$ et du plan $(ABC)$ ;
6. des plans $(ABF)$ et $(DCG)$ ;
7. des plans $(ACG)$ et $(ABC)$.

::: corrige
1. Parallèles : $\overrightarrow{AB} = \overrightarrow{HG}$.
2. Non coplanaires : elles ne sont ni parallèles, ni sécantes.
3. Sécantes, au centre du cube : $ABGH$ est un parallélogramme et ce sont ses diagonales.
4. Sécants en $F$.
5. Parallèles : $\overrightarrow{EG} = \overrightarrow{AC}$. $E$ n’est pas dans $(ABC)$, donc ils n’ont aucun point commun.
6. Parallèles : ce sont deux faces opposées.
7. Sécants suivant la droite $(AC)$.
:::

#### Exercice Coordonnées dans un cube {Échauffement}
$ABCDEFGH$ est un cube. On utilise le repère $(A \,;\, \overrightarrow{AB} \,;\, \overrightarrow{AD} \,;\, \overrightarrow{AE})$. $I$ est le milieu de $[FG]$ et $J$ est le centre de la face $ABCD$.

<figure class="fig"><svg viewBox="0 0 201 191" width="201" height="191" font-family="Inter"><line x1="26.0" y1="164.6" x2="70.1" y2="131.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="70.1" y1="131.0" x2="175.1" y2="131.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="70.1" y1="131.0" x2="70.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="164.6" x2="131.0" y2="164.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="131.0" y1="164.6" x2="175.1" y2="131.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="59.6" x2="131.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="131.0" y1="59.6" x2="175.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="175.1" y1="26.0" x2="70.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="70.1" y1="26.0" x2="26.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="164.6" x2="26.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="131.0" y1="164.6" x2="131.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="175.1" y1="131.0" x2="175.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="153.1" y1="42.8" x2="100.5" y2="147.8" stroke="#FF5A4E" stroke-width="2.2"/><circle cx="100.5" cy="147.8" r="3.2" fill="#FF5A4E"/><circle cx="153.1" cy="42.8" r="3.2" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="16.2" y="178.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="135.4" y="181.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="186.7" y="142.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="58.1" y="128.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.1" y="59.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="122.0" y="53.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="184.3" y="21.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="64.1" y="19.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="167.1" y="49.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">I</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="88.5" y="158.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">J</text></svg></figure>


1. Donner les coordonnées des huit sommets.
2. Donner les coordonnées de $I$ et de $J$.
3. Calculer les coordonnées de $\overrightarrow{IJ}$.

::: corrige
1. $A(0 \,;\, 0 \,;\, 0)$, $B(1 \,;\, 0 \,;\, 0)$, $C(1 \,;\, 1 \,;\, 0)$, $D(0 \,;\, 1 \,;\, 0)$, $E(0 \,;\, 0 \,;\, 1)$, $F(1 \,;\, 0 \,;\, 1)$, $G(1 \,;\, 1 \,;\, 1)$, $H(0 \,;\, 1 \,;\, 1)$
2. $I\left(1 \,;\, \dfrac{1}{2} \,;\, 1\right)$ et $J\left(\dfrac{1}{2} \,;\, \dfrac{1}{2} \,;\, 0\right)$ ($J$ est le milieu de $[AC]$)
3. $\overrightarrow{IJ}$ a pour coordonnées $\left(-\dfrac{1}{2} \,;\, 0 \,;\, -1\right)$.
:::

#### Exercice Calculer avec des coordonnées {Échauffement}
Dans un repère de l’espace, $A(1 \,;\, 2 \,;\, -1)$, $B(3 \,;\, 0 \,;\, 4)$ et $C(-1 \,;\, 4 \,;\, 2)$.
1. Calculer les coordonnées de $\overrightarrow{AB}$, $\overrightarrow{AC}$ et $2\overrightarrow{AB} - \overrightarrow{AC}$.
2. Calculer les coordonnées du milieu de $[AB]$.
3. Déterminer les coordonnées du point $D$ tel que $ABCD$ est un parallélogramme.

::: corrige
1. $\overrightarrow{AB}\begin{pmatrix} 2 \\ -2 \\ 5 \end{pmatrix}$, $\overrightarrow{AC}\begin{pmatrix} -2 \\ 2 \\ 3 \end{pmatrix}$ et $2\overrightarrow{AB} - \overrightarrow{AC}\begin{pmatrix} 6 \\ -6 \\ 7 \end{pmatrix}$
2. $\left(2 \,;\, 1 \,;\, \dfrac{3}{2}\right)$
3. $\overrightarrow{AD} = \overrightarrow{BC}$, de coordonnées $\begin{pmatrix} -4 \\ 4 \\ -2 \end{pmatrix}$. Donc $D(-3 \,;\, 6 \,;\, -3)$.
:::

### Niveau 2 · Colinéaires, coplanaires

#### Exercice Points alignés
Dans un repère, $A(1 \,;\, -1 \,;\, 2)$, $B(3 \,;\, 2 \,;\, 1)$, $C(7 \,;\, 8 \,;\, -1)$ et $D(5 \,;\, 5 \,;\, 1)$.
1. Les points $A$, $B$ et $C$ sont-ils alignés ?
2. Les points $A$, $B$ et $D$ sont-ils alignés ?
3. Déterminer les réels $m$ et $p$ tels que $E(-3 \,;\, m \,;\, p)$ est sur la droite $(AB)$.

::: corrige
1. $\overrightarrow{AB}\begin{pmatrix} 2 \\ 3 \\ -1 \end{pmatrix}$ et $\overrightarrow{AC}\begin{pmatrix} 6 \\ 9 \\ -3 \end{pmatrix}$ : $\overrightarrow{AC} = 3\overrightarrow{AB}$. Oui, ils sont alignés.
2. $\overrightarrow{AD}\begin{pmatrix} 4 \\ 6 \\ -1 \end{pmatrix}$. $4 = 2 \times 2$ et $6 = 2 \times 3$, mais $-1 \neq 2 \times (-1)$ : non.
3. $\overrightarrow{AE}$ a pour abscisse $-4 = -2 \times 2$, donc $\overrightarrow{AE} = -2\overrightarrow{AB}$. $m + 1 = -6$ et $p - 2 = 2$ : $m = -7$ et $p = 4$.
:::

#### Exercice Les milieux d’un tétraèdre
$ABCD$ est un tétraèdre. $I$, $J$, $K$ et $L$ sont les milieux de $[AB]$, $[BC]$, $[CD]$ et $[DA]$.

<figure class="fig"><svg viewBox="0 0 329 247" width="329" height="247" font-family="Inter"><line x1="26.0" y1="206.8" x2="302.9" y2="176.8" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="101.2" y1="213.8" x2="239.6" y2="198.8" stroke="#FF5A4E" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="231.7" y1="101.4" x2="93.2" y2="116.4" stroke="#FF5A4E" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="160.5" y1="26.0" x2="26.0" y2="206.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="206.8" x2="176.4" y2="220.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="176.4" y1="220.8" x2="302.9" y2="176.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="160.5" y1="26.0" x2="176.4" y2="220.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="160.5" y1="26.0" x2="302.9" y2="176.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="93.2" y1="116.4" x2="101.2" y2="213.8" stroke="#FF5A4E" stroke-width="2.2"/><line x1="239.6" y1="198.8" x2="231.7" y2="101.4" stroke="#FF5A4E" stroke-width="2.2"/><circle cx="231.7" cy="101.4" r="3.2" fill="#FF5A4E"/><circle cx="239.6" cy="198.8" r="3.2" fill="#FF5A4E"/><circle cx="101.2" cy="213.8" r="3.2" fill="#FF5A4E"/><circle cx="93.2" cy="116.4" r="3.2" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="13.7" y="216.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="178.4" y="238.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="315.7" y="183.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="159.9" y="18.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="81.2" y="115.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">I</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="97.2" y="233.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">J</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="253.6" y="211.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">K</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="244.7" y="100.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">L</text></svg></figure>


1. Exprimer $\overrightarrow{IJ}$, puis $\overrightarrow{LK}$, en fonction de $\overrightarrow{AC}$.
2. Quelle est la nature de $IJKL$ ?
3. Montrer que la droite $(IL)$ est parallèle au plan $(BCD)$.

::: corrige
1. $\overrightarrow{IJ} = \overrightarrow{IB} + \overrightarrow{BJ} = \dfrac{1}{2}\overrightarrow{AB} + \dfrac{1}{2}\overrightarrow{BC} = \dfrac{1}{2}\overrightarrow{AC}$. De même, $\overrightarrow{LK} = \overrightarrow{LD} + \overrightarrow{DK} = \dfrac{1}{2}\overrightarrow{AD} + \dfrac{1}{2}\overrightarrow{DC} = \dfrac{1}{2}\overrightarrow{AC}$.
2. $\overrightarrow{IJ} = \overrightarrow{LK}$ : $IJKL$ est un parallélogramme.
3. $\overrightarrow{IL} = \overrightarrow{IA} + \overrightarrow{AL} = \dfrac{1}{2}\overrightarrow{BA} + \dfrac{1}{2}\overrightarrow{AD} = \dfrac{1}{2}\overrightarrow{BD}$. $\overrightarrow{BD}$ est un vecteur du plan $(BCD)$, donc $(IL)$ est parallèle à ce plan.
:::

#### Exercice Placer des points
$ABCDEFGH$ est un cube. Décrire la position de chaque point.
1. $\overrightarrow{AM} = \dfrac{1}{2}\overrightarrow{AB} + \dfrac{1}{2}\overrightarrow{AD} + \overrightarrow{AE}$
2. $\overrightarrow{BP} = \overrightarrow{BC} + \overrightarrow{BF}$
3. $\overrightarrow{AQ} = \overrightarrow{AB} + \dfrac{1}{2}\overrightarrow{AE}$
4. $\overrightarrow{AN} = \dfrac{1}{3}\left(\overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE}\right)$

::: corrige
1. $\overrightarrow{AM} = \overrightarrow{AE} + \dfrac{1}{2}\overrightarrow{AC} = \overrightarrow{AE} + \dfrac{1}{2}\overrightarrow{EG}$ : $M$ est le centre de la face $EFGH$.
2. $BCGF$ est un carré : $\overrightarrow{BP} = \overrightarrow{BG}$, donc $P = G$.
3. $\overrightarrow{AE} = \overrightarrow{BF}$, donc $\overrightarrow{BQ} = \dfrac{1}{2}\overrightarrow{BF}$ : $Q$ est le milieu de $[BF]$.
4. $\overrightarrow{AN} = \dfrac{1}{3}\overrightarrow{AG}$ : $N$ est sur le segment $[AG]$, au tiers à partir de $A$.
:::

#### Exercice Décomposer un vecteur
$\vec{u}\begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}$, $\vec{v}\begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}$, $\vec{w}\begin{pmatrix} 4 \\ 3 \\ 1 \end{pmatrix}$ et $\vec{s}\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$.
1. Montrer que $\vec{u}$, $\vec{v}$ et $\vec{w}$ sont coplanaires.
2. Montrer que $(\vec{u} \,;\, \vec{v} \,;\, \vec{s})$ est une base de l’espace.
3. Vérifier que le vecteur $\vec{a}\begin{pmatrix} 5 \\ 3 \\ 4 \end{pmatrix}$ a pour coordonnées $(1 \,;\, 1 \,;\, 2)$ dans cette base.

::: corrige
1. $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires. On cherche $\vec{w} = x\vec{u} + y\vec{v}$ : $\begin{cases} x + 2y = 4 \\ 2x - y = 3 \\ -x + 3y = 1 \end{cases}$ Les deux premières équations donnent $x = 2$ et $y = 1$. La troisième est vérifiée : $-2 + 3 = 1$. $\vec{w} = 2\vec{u} + \vec{v}$.
2. On cherche $\vec{s} = x\vec{u} + y\vec{v}$ : $\begin{cases} x + 2y = 1 \\ 2x - y = 1 \\ -x + 3y = 1 \end{cases}$ Les deux premières équations donnent $x = \dfrac{3}{5}$ et $y = \dfrac{1}{5}$. Mais $-\dfrac{3}{5} + \dfrac{3}{5} = 0 \neq 1$. Les trois vecteurs ne sont pas coplanaires : ils forment une base.
3. $\vec{u} + \vec{v} + 2\vec{s}$ a pour coordonnées $1 + 2 + 2 = 5$, $2 - 1 + 2 = 3$ et $-1 + 3 + 2 = 4$ : c’est $\vec{a}$.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse. On peut utiliser un cube $ABCDEFGH$ comme contre-exemple.
1. Deux droites de l’espace sans point commun sont parallèles.
2. Deux plans non parallèles se coupent suivant une droite.
3. Trois vecteurs non colinéaires deux à deux forment une base de l’espace.
4. Si une droite $d$ est parallèle à un plan $\mathcal{P}$, alors $d$ est parallèle à toutes les droites de $\mathcal{P}$.
5. Si les droites $(AB)$ et $(CD)$ sont sécantes, alors les points $A$, $B$, $C$ et $D$ sont coplanaires.

::: corrige
1. Faux : $(AB)$ et $(CG)$ n’ont aucun point commun et ne sont pas parallèles.
2. Vrai : c’est une propriété du cours.
3. Faux : $\overrightarrow{AB}$, $\overrightarrow{AD}$ et $\overrightarrow{AC}$ ne sont pas colinéaires deux à deux, mais $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{AD}$ : ils sont coplanaires.
4. Faux : $(EF)$ est parallèle au plan $(ABC)$, mais pas à la droite $(AD)$.
5. Vrai : deux droites sécantes sont dans un même plan, qui contient les quatre points.
:::

### Niveau 3 · Démontrer

#### Exercice Dans le plan (BDE)
$ABCDEFGH$ est un cube et $I$ est le point tel que $\overrightarrow{AI} = \dfrac{1}{3}\overrightarrow{AG}$. On utilise le repère $(A \,;\, \overrightarrow{AB} \,;\, \overrightarrow{AD} \,;\, \overrightarrow{AE})$.

<figure class="fig"><svg viewBox="0 0 237 224" width="237" height="224" font-family="Inter"><polygon points="156.0,197.6 80.6,156.0 26.0,67.6" fill="#DCE5FF" fill-opacity=".55"/><line x1="26.0" y1="197.6" x2="80.6" y2="156.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="80.6" y1="156.0" x2="210.6" y2="156.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="80.6" y1="156.0" x2="80.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="156.0" y1="197.6" x2="80.6" y2="156.0" stroke="#2F5BFF" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="80.6" y1="156.0" x2="26.0" y2="67.6" stroke="#2F5BFF" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="197.6" x2="210.6" y2="26.0" stroke="#FF5A4E" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="197.6" x2="156.0" y2="197.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="156.0" y1="197.6" x2="210.6" y2="156.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="67.6" x2="156.0" y2="67.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="156.0" y1="67.6" x2="210.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="210.6" y1="26.0" x2="80.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="80.6" y1="26.0" x2="26.0" y2="67.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="197.6" x2="26.0" y2="67.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="156.0" y1="197.6" x2="156.0" y2="67.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="210.6" y1="156.0" x2="210.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="156.0" y1="197.6" x2="26.0" y2="67.6" stroke="#2F5BFF" stroke-width="2.2"/><circle cx="87.5" cy="140.4" r="3.2" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="16.5" y="211.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="161.8" y="214.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="222.5" y="166.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="68.6" y="153.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.5" y="66.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="147.0" y="61.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="220.1" y="22.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="75.9" y="18.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="93.5" y="154.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">I</text></svg></figure>


1. Donner les coordonnées de $B$, $D$, $E$ et $I$.
2. Montrer que $\overrightarrow{BI} = \dfrac{1}{3}\overrightarrow{BD} + \dfrac{1}{3}\overrightarrow{BE}$. Que peut-on en déduire ?
3. Montrer que $\overrightarrow{IB} + \overrightarrow{ID} + \overrightarrow{IE} = \vec{0}$. Que représente $I$ pour le triangle $BDE$ ?

::: corrige
1. $B(1 \,;\, 0 \,;\, 0)$, $D(0 \,;\, 1 \,;\, 0)$, $E(0 \,;\, 0 \,;\, 1)$ et $I\left(\dfrac{1}{3} \,;\, \dfrac{1}{3} \,;\, \dfrac{1}{3}\right)$
2. $\overrightarrow{BD}\begin{pmatrix} -1 \\ 1 \\ 0 \end{pmatrix}$ et $\overrightarrow{BE}\begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}$ : le tiers de leur somme a pour coordonnées $\left(-\dfrac{2}{3} \,;\, \dfrac{1}{3} \,;\, \dfrac{1}{3}\right)$, comme $\overrightarrow{BI}$. Donc $I$ est dans le plan $(BDE)$ : c’est le point d’intersection de ce plan et de la droite $(AG)$, car $G$ n’est pas dans ce plan.
3. $\overrightarrow{IB}\left(\dfrac{2}{3} \,;\, -\dfrac{1}{3} \,;\, -\dfrac{1}{3}\right)$, $\overrightarrow{ID}\left(-\dfrac{1}{3} \,;\, \dfrac{2}{3} \,;\, -\dfrac{1}{3}\right)$ et $\overrightarrow{IE}\left(-\dfrac{1}{3} \,;\, -\dfrac{1}{3} \,;\, \dfrac{2}{3}\right)$ : la somme est nulle. $I$ est le centre de gravité du triangle $BDE$.
:::

#### Exercice Deux plans parallèles
$ABCDEFGH$ est un cube. $K$ est le milieu de $[BF]$, $L$ est le centre de la face $ADHE$ et $M$ est le milieu de $[CG]$.
1. Donner les coordonnées de $K$, $L$ et $M$ dans le repère $(A \,;\, \overrightarrow{AB} \,;\, \overrightarrow{AD} \,;\, \overrightarrow{AE})$.
2. Exprimer $\overrightarrow{KL}$ et $\overrightarrow{KM}$ en fonction de $\overrightarrow{AB}$ et $\overrightarrow{AD}$.
3. En déduire que les plans $(KLM)$ et $(ABC)$ sont parallèles. Sont-ils confondus ?

::: corrige
1. $K\left(1 \,;\, 0 \,;\, \dfrac{1}{2}\right)$, $L\left(0 \,;\, \dfrac{1}{2} \,;\, \dfrac{1}{2}\right)$ et $M\left(1 \,;\, 1 \,;\, \dfrac{1}{2}\right)$
2. $\overrightarrow{KL}$ a pour coordonnées $\left(-1 \,;\, \dfrac{1}{2} \,;\, 0\right)$ : $\overrightarrow{KL} = -\overrightarrow{AB} + \dfrac{1}{2}\overrightarrow{AD}$. $\overrightarrow{KM}$ a pour coordonnées $(0 \,;\, 1 \,;\, 0)$ : $\overrightarrow{KM} = \overrightarrow{AD}$.
3. $\overrightarrow{KL}$ et $\overrightarrow{KM}$ ne sont pas colinéaires et dirigent $(KLM)$. Ce sont aussi des vecteurs du plan $(ABC)$ : les deux plans sont parallèles. $K$ n’est pas dans $(ABC)$, car sa cote n’est pas nulle : ils ne sont pas confondus.
:::

#### Exercice Percer un plan
$ABCDEFGH$ est un cube. $I$ est le point de $[BF]$ tel que $\overrightarrow{BI} = \dfrac{1}{4}\overrightarrow{BF}$ et $J$ est le milieu de $[DH]$. On utilise le repère $(A \,;\, \overrightarrow{AB} \,;\, \overrightarrow{AD} \,;\, \overrightarrow{AE})$.
1. Donner les coordonnées de $I$ et de $J$.
2. Montrer que la droite $(IJ)$ n’est pas parallèle au plan $(ABC)$.
3. $K$ est le point défini par $\overrightarrow{AK} = 2\overrightarrow{AB} - \overrightarrow{AD}$. Montrer que $K$ est dans le plan $(ABC)$.
4. Montrer que $I$ est le milieu de $[KJ]$. Conclure.

::: corrige
1. $I\left(1 \,;\, 0 \,;\, \dfrac{1}{4}\right)$ et $J\left(0 \,;\, 1 \,;\, \dfrac{1}{2}\right)$
2. $\overrightarrow{IJ}$ a pour coordonnées $\left(-1 \,;\, 1 \,;\, \dfrac{1}{4}\right)$. Les combinaisons linéaires de $\overrightarrow{AB}$ et $\overrightarrow{AD}$ ont une cote nulle : $\overrightarrow{IJ}$ n’en est pas une.
3. $\overrightarrow{AK}$ est une combinaison linéaire de $\overrightarrow{AB}$ et $\overrightarrow{AD}$, qui dirigent $(ABC)$, et $A$ est dans ce plan.
4. $K(2 \,;\, -1 \,;\, 0)$. Le milieu de $[KJ]$ a pour coordonnées $\left(\dfrac{2 + 0}{2} \,;\, \dfrac{-1 + 1}{2} \,;\, \dfrac{0 + \frac{1}{2}}{2}\right)$, soit $\left(1 \,;\, 0 \,;\, \dfrac{1}{4}\right)$ : c’est $I$. Donc $K$ est sur $(IJ)$ et dans $(ABC)$ : c’est leur point d’intersection.
:::

#### Exercice Quatre points, un plan ?
Dans un repère, $A(1 \,;\, 0 \,;\, 2)$, $B(2 \,;\, 1 \,;\, 1)$, $C(0 \,;\, 3 \,;\, 1)$, $D(2 \,;\, 5 \,;\, -1)$ et $E(3 \,;\, 1 \,;\, 0)$.
1. Montrer que $A$, $B$ et $C$ définissent un plan.
2. Montrer que $\overrightarrow{CD} = 2\overrightarrow{AB}$. Que peut-on dire des points $A$, $B$, $C$ et $D$ ? Quelle est la nature du quadrilatère $ABDC$ ?
3. Le point $E$ est-il dans le plan $(ABC)$ ?

::: corrige
1. $\overrightarrow{AB}\begin{pmatrix} 1 \\ 1 \\ -1 \end{pmatrix}$ et $\overrightarrow{AC}\begin{pmatrix} -1 \\ 3 \\ -1 \end{pmatrix}$ ne sont pas colinéaires : les trois points ne sont pas alignés.
2. $\overrightarrow{CD}\begin{pmatrix} 2 \\ 2 \\ -2 \end{pmatrix} = 2\overrightarrow{AB}$. $(AB)$ et $(CD)$ sont parallèles, donc les quatre points sont coplanaires. $ABDC$ est un trapèze de bases $[AB]$ et $[CD]$.
3. $\overrightarrow{AE}\begin{pmatrix} 2 \\ 1 \\ -2 \end{pmatrix}$. On cherche $x$ et $y$ : $\begin{cases} x - y = 2 \\ x + 3y = 1 \\ -x - y = -2 \end{cases}$ Les deux premières équations donnent $y = -\dfrac{1}{4}$ et $x = \dfrac{7}{4}$. Mais $-\dfrac{7}{4} + \dfrac{1}{4} = -\dfrac{3}{2} \neq -2$. Non, $E$ n’est pas dans ce plan.
:::

### Niveau 4 · Problèmes

#### Exercice Une pyramide {Bac}
$SABCD$ est une pyramide dont la base $ABCD$ est un parallélogramme de centre $O$. $I$ est le milieu de $[SC]$ et $G$ est le point tel que $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AI}$. On utilise le repère $(A \,;\, \overrightarrow{AB} \,;\, \overrightarrow{AD} \,;\, \overrightarrow{AS})$.

<figure class="fig"><svg viewBox="0 0 315 251" width="315" height="251" font-family="Inter"><line x1="26.0" y1="225.2" x2="96.6" y2="171.4" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="96.6" y1="171.4" x2="288.6" y2="171.4" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="111.2" y1="26.0" x2="96.6" y2="171.4" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="225.2" x2="199.9" y2="98.7" stroke="#FF5A4E" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="111.2" y1="26.0" x2="157.3" y2="198.3" stroke="#2F5BFF" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="225.2" x2="218.0" y2="225.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="218.0" y1="225.2" x2="288.6" y2="171.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="111.2" y1="26.0" x2="26.0" y2="225.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="111.2" y1="26.0" x2="218.0" y2="225.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="111.2" y1="26.0" x2="288.6" y2="171.4" stroke="#0A0F1F" stroke-width="1.8"/><circle cx="141.9" cy="140.9" r="3.2" fill="#FF5A4E"/><circle cx="199.9" cy="98.7" r="3.2" fill="#FF5A4E"/><circle cx="157.3" cy="198.3" r="3.2" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.5" y="236.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="226.8" y="239.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="301.5" y="177.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="83.9" y="179.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="107.1" y="18.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">S</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="169.3" y="210.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="213.9" y="98.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">I</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="128.9" y="141.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text></svg></figure>


1. Donner les coordonnées de $B$, $D$, $S$, $C$, $O$ et $I$.
2. Montrer que $G$ a pour coordonnées $\left(\dfrac{1}{3} \,;\, \dfrac{1}{3} \,;\, \dfrac{1}{3}\right)$.
3. Montrer que $G$ est dans le plan $(SBD)$.
4. Montrer que les points $S$, $G$ et $O$ sont alignés.
5. Que représente $G$ pour le triangle $SAC$ ? et pour le triangle $SBD$ ?

::: corrige
1. $B(1 \,;\, 0 \,;\, 0)$, $D(0 \,;\, 1 \,;\, 0)$, $S(0 \,;\, 0 \,;\, 1)$, $C(1 \,;\, 1 \,;\, 0)$, $O\left(\dfrac{1}{2} \,;\, \dfrac{1}{2} \,;\, 0\right)$ et $I\left(\dfrac{1}{2} \,;\, \dfrac{1}{2} \,;\, \dfrac{1}{2}\right)$
2. $\dfrac{2}{3} \times \dfrac{1}{2} = \dfrac{1}{3}$ pour chaque coordonnée.
3. $\overrightarrow{SG}$ a pour coordonnées $\left(\dfrac{1}{3} \,;\, \dfrac{1}{3} \,;\, -\dfrac{2}{3}\right)$. $\overrightarrow{SB}(1 \,;\, 0 \,;\, -1)$ et $\overrightarrow{SD}(0 \,;\, 1 \,;\, -1)$ : $\overrightarrow{SG} = \dfrac{1}{3}\overrightarrow{SB} + \dfrac{1}{3}\overrightarrow{SD}$. Donc $G$ est dans le plan $(SBD)$.
4. $\overrightarrow{SO}\left(\dfrac{1}{2} \,;\, \dfrac{1}{2} \,;\, -1\right)$ : $\overrightarrow{SG} = \dfrac{2}{3}\overrightarrow{SO}$.
5. $O$ est le milieu de $[AC]$ et de $[BD]$. $[SO]$ est donc une médiane de chacun des deux triangles, et $G$ est aux deux tiers à partir du sommet $S$ : c’est le centre de gravité des deux triangles.
:::

#### Exercice Trois droites concourantes {Bac}
$ABCD$ est un tétraèdre. $E$ est le milieu de $[AB]$, $H$ est le milieu de $[AD]$, et $F$ et $G$ sont définis par $\overrightarrow{BF} = \dfrac{2}{3}\overrightarrow{BC}$ et $\overrightarrow{DG} = \dfrac{2}{3}\overrightarrow{DC}$. On utilise le repère $(A \,;\, \overrightarrow{AB} \,;\, \overrightarrow{AC} \,;\, \overrightarrow{AD})$.
1. Montrer que $F$ a pour coordonnées $\left(\dfrac{1}{3} \,;\, \dfrac{2}{3} \,;\, 0\right)$. Donner de même celles de $E$, $G$ et $H$.
2. Montrer que $\overrightarrow{FG} = \dfrac{2}{3}\overrightarrow{EH}$. En déduire que $E$, $F$, $G$ et $H$ sont coplanaires.
3. $L$ est le point défini par $\overrightarrow{AL} = 2\overrightarrow{AC}$. Montrer que $L$ est sur la droite $(EF)$ et sur la droite $(HG)$.
4. Que peut-on dire des droites $(EF)$, $(HG)$ et $(AC)$ ?

::: corrige
1. $B(1 \,;\, 0 \,;\, 0)$ et $\overrightarrow{BC}(-1 \,;\, 1 \,;\, 0)$ : $F\left(1 - \dfrac{2}{3} \,;\, \dfrac{2}{3} \,;\, 0\right)$, soit $F\left(\dfrac{1}{3} \,;\, \dfrac{2}{3} \,;\, 0\right)$. De même, $G\left(0 \,;\, \dfrac{2}{3} \,;\, \dfrac{1}{3}\right)$. $E\left(\dfrac{1}{2} \,;\, 0 \,;\, 0\right)$ et $H\left(0 \,;\, 0 \,;\, \dfrac{1}{2}\right)$.
2. $\overrightarrow{EH}\left(-\dfrac{1}{2} \,;\, 0 \,;\, \dfrac{1}{2}\right)$ et $\overrightarrow{FG}\left(-\dfrac{1}{3} \,;\, 0 \,;\, \dfrac{1}{3}\right)$ : $\overrightarrow{FG} = \dfrac{2}{3}\overrightarrow{EH}$. Les droites $(FG)$ et $(EH)$ sont parallèles, donc les quatre points sont coplanaires.
3. $L(0 \,;\, 2 \,;\, 0)$. $\overrightarrow{EF}\left(-\dfrac{1}{6} \,;\, \dfrac{2}{3} \,;\, 0\right)$ et $\overrightarrow{EL}\left(-\dfrac{1}{2} \,;\, 2 \,;\, 0\right)$ : $\overrightarrow{EL} = 3\overrightarrow{EF}$. $\overrightarrow{HG}\left(0 \,;\, \dfrac{2}{3} \,;\, -\dfrac{1}{6}\right)$ et $\overrightarrow{HL}\left(0 \,;\, 2 \,;\, -\dfrac{1}{2}\right)$ : $\overrightarrow{HL} = 3\overrightarrow{HG}$.
4. $L$ est aussi sur $(AC)$ : les trois droites passent par $L$, elles sont concourantes.
:::

#### Exercice Tester l’alignement {Algorithmique}
On représente un point ou un vecteur par la liste de ses trois coordonnées.
1. Compléter les fonctions `vecteur`, qui renvoie $\overrightarrow{AB}$, et `colineaires`, qui teste si $\vec{u}$ et $\vec{v}$ sont colinéaires.

```
def vecteur(A, B):
    return [B[0] - A[0], ..., ...]

def colineaires(u, v):
    a = u[0] * v[1] - u[1] * v[0]
    b = u[0] * v[2] - u[2] * v[0]
    c = ...
    return a == 0 and b == 0 and c == 0
```

2. Que renvoie `colineaires([1, 2, 3], [2, 4, 5])` ? Détailler.
3. Écrire une fonction `alignes(A, B, C)` qui teste si trois points sont alignés.
4. Les coordonnées sont entières. Pourquoi ce test peut-il échouer avec des nombres décimaux ?

::: corrige
1. Fonctions complétées :

```
def vecteur(A, B):
    return [B[0] - A[0], B[1] - A[1], B[2] - A[2]]

def colineaires(u, v):
    a = u[0] * v[1] - u[1] * v[0]
    b = u[0] * v[2] - u[2] * v[0]
    c = u[1] * v[2] - u[2] * v[1]
    return a == 0 and b == 0 and c == 0
```

2. $a = 1 \times 4 - 2 \times 2 = 0$ et $b = 1 \times 5 - 3 \times 2 = -1$ : elle renvoie `False`.
3. On compare $\overrightarrow{AB}$ et $\overrightarrow{AC}$ :

```
def alignes(A, B, C):
    return colineaires(vecteur(A, B), vecteur(A, C))
```

4. Python calcule avec des valeurs approchées des nombres décimaux : une différence qui devrait être nulle peut donner un nombre très petit, mais différent de $0$.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. $ABCDEFGH$ est un cube. Écrire chaque somme avec un seul vecteur.
   a. $\overrightarrow{AB} + \overrightarrow{DH} + \overrightarrow{FG}$
   b. $\overrightarrow{EB} + \overrightarrow{DH}$
2. $A(2 \,;\, 1 \,;\, 0)$, $B(3 \,;\, 3 \,;\, -1)$, $C(5 \,;\, 7 \,;\, -3)$ et $D(0 \,;\, -3 \,;\, 1)$. Les points $A$, $B$ et $C$ sont-ils alignés ? et les points $A$, $B$ et $D$ ?
3. Montrer que $\vec{u}\begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix}$, $\vec{v}\begin{pmatrix} -1 \\ 1 \\ 1 \end{pmatrix}$ et $\vec{w}\begin{pmatrix} 1 \\ 2 \\ 8 \end{pmatrix}$ sont coplanaires.
4. Citer les positions relatives possibles de deux droites de l’espace.

::: corrige
1. a. $\overrightarrow{DH} = \overrightarrow{CG}$ et $\overrightarrow{FG} = \overrightarrow{BC}$ : la somme est $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CG} = \overrightarrow{AG}$.
   b. $\overrightarrow{DH} = \overrightarrow{BF}$ : la somme est $\overrightarrow{EB} + \overrightarrow{BF} = \overrightarrow{EF}$.
2. $\overrightarrow{AB}(1 \,;\, 2 \,;\, -1)$ et $\overrightarrow{AC}(3 \,;\, 6 \,;\, -3)$ : $\overrightarrow{AC} = 3\overrightarrow{AB}$, donc $A$, $B$ et $C$ sont alignés. $\overrightarrow{AD}(-2 \,;\, -4 \,;\, 1)$ n’est pas colinéaire à $\overrightarrow{AB}$, car $1 \neq -2 \times (-1)$ : $A$, $B$ et $D$ ne sont pas alignés.
3. On cherche $\vec{w} = x\vec{u} + y\vec{v}$ : $\begin{cases} x - y = 1 \\ y = 2 \\ 2x + y = 8 \end{cases}$ $y = 2$ et $x = 3$, et la troisième équation est vérifiée : $6 + 2 = 8$. $\vec{w} = 3\vec{u} + 2\vec{v}$.
4. Coplanaires (sécantes ou parallèles) ou non coplanaires.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Quand dit-on que trois vecteurs forment une base de l’espace ?
2. $ABCD$ est un tétraèdre. $I$ est le milieu de $[AB]$, $J$ est le milieu de $[CD]$ et $K$ est le milieu de $[IJ]$.
   a. Montrer que $\overrightarrow{AJ} = \dfrac{1}{2}\overrightarrow{AC} + \dfrac{1}{2}\overrightarrow{AD}$.
   b. En déduire les coordonnées de $K$ dans le repère $(A \,;\, \overrightarrow{AB} \,;\, \overrightarrow{AC} \,;\, \overrightarrow{AD})$.
3. Dans un repère, $A(0 \,;\, 1 \,;\, 1)$, $B(1 \,;\, 3 \,;\, 0)$, $C(2 \,;\, 0 \,;\, 2)$, $D(1 \,;\, -2 \,;\, 3)$ et $E(1 \,;\, 1 \,;\, 1)$.
   a. Montrer que $ABCD$ est un parallélogramme.
   b. Le point $E$ est-il dans le plan $(ABC)$ ?

::: corrige
1. Quand ils ne sont pas coplanaires.
2. a. $\overrightarrow{AJ} = \overrightarrow{AC} + \dfrac{1}{2}\overrightarrow{CD} = \overrightarrow{AC} + \dfrac{1}{2}\left(\overrightarrow{AD} - \overrightarrow{AC}\right) = \dfrac{1}{2}\overrightarrow{AC} + \dfrac{1}{2}\overrightarrow{AD}$
   b. $I\left(\dfrac{1}{2} \,;\, 0 \,;\, 0\right)$ et $J\left(0 \,;\, \dfrac{1}{2} \,;\, \dfrac{1}{2}\right)$, donc $K\left(\dfrac{1}{4} \,;\, \dfrac{1}{4} \,;\, \dfrac{1}{4}\right)$.
3. a. $\overrightarrow{AB}(1 \,;\, 2 \,;\, -1)$ et $\overrightarrow{DC}(1 \,;\, 2 \,;\, -1)$ sont égaux.
   b. $\overrightarrow{AC}(2 \,;\, -1 \,;\, 1)$ et $\overrightarrow{AE}(1 \,;\, 0 \,;\, 0)$. On cherche $\overrightarrow{AE} = x\overrightarrow{AB} + y\overrightarrow{AC}$ : $\begin{cases} x + 2y = 1 \\ 2x - y = 0 \\ -x + y = 0 \end{cases}$ Les deux premières équations donnent $x = \dfrac{1}{5}$ et $y = \dfrac{2}{5}$, mais $-\dfrac{1}{5} + \dfrac{2}{5} \neq 0$ : non.
:::

#### Exercice Défi : le centre d’un tétraèdre {Approfondissement}
$ABCD$ est un tétraèdre. $G$ est le point tel que $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} + \overrightarrow{GD} = \vec{0}$.
1. Montrer que $\overrightarrow{AG} = \dfrac{1}{4}\left(\overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}\right)$.
2. $A'$ est le centre de gravité du triangle $BCD$ : $\overrightarrow{A'B} + \overrightarrow{A'C} + \overrightarrow{A'D} = \vec{0}$. Montrer que $\overrightarrow{AA'} = \dfrac{1}{3}\left(\overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}\right)$.
3. En déduire que $G$ est sur le segment $[AA']$ et préciser sa position.
4. Montrer que les quatre segments qui joignent un sommet au centre de gravité de la face opposée ont un point commun.

::: corrige
1. On écrit $\overrightarrow{GB} = \overrightarrow{GA} + \overrightarrow{AB}$, et de même pour $C$ et $D$ : $4\overrightarrow{GA} + \overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD} = \vec{0}$. Donc $4\overrightarrow{AG} = \overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}$.
2. De la même façon, $3\overrightarrow{A'A} + \overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD} = \vec{0}$, donc $3\overrightarrow{AA'} = \overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}$.
3. $4\overrightarrow{AG} = 3\overrightarrow{AA'}$, donc $\overrightarrow{AG} = \dfrac{3}{4}\overrightarrow{AA'}$ : $G$ est aux trois quarts du segment à partir de $A$.
4. La définition de $G$ donne le même rôle aux quatre sommets. Le même calcul à partir de $B$, $C$ ou $D$ montre que $G$ est aussi sur les trois autres segments.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Vecteurs et milieux
Calculer les coordonnées de $\overrightarrow{AB}$ et du milieu de $[AB]$.
1. $A(5 \,;\, 1 \,;\, -6)$ et $B(10 \,;\, -3 \,;\, -5)$
2. $A(0 \,;\, 6 \,;\, 3)$ et $B(1 \,;\, 7 \,;\, 2)$
3. $A(6 \,;\, -2 \,;\, 4)$ et $B(8 \,;\, -7 \,;\, 3)$
4. $A(-3 \,;\, 0 \,;\, 6)$ et $B(-1 \,;\, 4 \,;\, 11)$
5. $A(0 \,;\, 6 \,;\, 1)$ et $B(-4 \,;\, 5 \,;\, 0)$
6. $A(1 \,;\, -5 \,;\, 2)$ et $B(5 \,;\, 1 \,;\, -3)$
7. $A(6 \,;\, 0 \,;\, 0)$ et $B(8 \,;\, 6 \,;\, -1)$
8. $A(5 \,;\, 1 \,;\, 2)$ et $B(0 \,;\, 7 \,;\, 2)$
9. $A(-5 \,;\, 0 \,;\, 1)$ et $B(1 \,;\, -5 \,;\, 7)$
10. $A(-6 \,;\, 2 \,;\, -5)$ et $B(-4 \,;\, 1 \,;\, -1)$

::: corrige
1. $\overrightarrow{AB} \begin{pmatrix} 5 \\ -4 \\ 1 \end{pmatrix}$ ; milieu $\left(\dfrac{15}{2} \,;\, -1 \,;\, -\dfrac{11}{2}\right)$
2. $\overrightarrow{AB} \begin{pmatrix} 1 \\ 1 \\ -1 \end{pmatrix}$ ; milieu $\left(\dfrac{1}{2} \,;\, \dfrac{13}{2} \,;\, \dfrac{5}{2}\right)$
3. $\overrightarrow{AB} \begin{pmatrix} 2 \\ -5 \\ -1 \end{pmatrix}$ ; milieu $\left(7 \,;\, -\dfrac{9}{2} \,;\, \dfrac{7}{2}\right)$
4. $\overrightarrow{AB} \begin{pmatrix} 2 \\ 4 \\ 5 \end{pmatrix}$ ; milieu $\left(-2 \,;\, 2 \,;\, \dfrac{17}{2}\right)$
5. $\overrightarrow{AB} \begin{pmatrix} -4 \\ -1 \\ -1 \end{pmatrix}$ ; milieu $\left(-2 \,;\, \dfrac{11}{2} \,;\, \dfrac{1}{2}\right)$
6. $\overrightarrow{AB} \begin{pmatrix} 4 \\ 6 \\ -5 \end{pmatrix}$ ; milieu $\left(3 \,;\, -2 \,;\, -\dfrac{1}{2}\right)$
7. $\overrightarrow{AB} \begin{pmatrix} 2 \\ 6 \\ -1 \end{pmatrix}$ ; milieu $\left(7 \,;\, 3 \,;\, -\dfrac{1}{2}\right)$
8. $\overrightarrow{AB} \begin{pmatrix} -5 \\ 6 \\ 0 \end{pmatrix}$ ; milieu $\left(\dfrac{5}{2} \,;\, 4 \,;\, 2\right)$
9. $\overrightarrow{AB} \begin{pmatrix} 6 \\ -5 \\ 6 \end{pmatrix}$ ; milieu $\left(-2 \,;\, -\dfrac{5}{2} \,;\, 4\right)$
10. $\overrightarrow{AB} \begin{pmatrix} 2 \\ -1 \\ 4 \end{pmatrix}$ ; milieu $\left(-5 \,;\, \dfrac{3}{2} \,;\, -3\right)$
:::

#### Exercice Coplanaires ou non ?
Dire si les trois vecteurs sont coplanaires. Si oui, exprimer $\vec{w}$ en fonction de $\vec{u}$ et $\vec{v}$.
1. $\vec{u} \begin{pmatrix} 1 \\ 2 \\ -3 \end{pmatrix}$, $\vec{v} \begin{pmatrix} 1 \\ -3 \\ -1 \end{pmatrix}$ et $\vec{w} \begin{pmatrix} 4 \\ 5 \\ -10 \end{pmatrix}$
2. $\vec{u} \begin{pmatrix} -1 \\ -2 \\ 1 \end{pmatrix}$, $\vec{v} \begin{pmatrix} 2 \\ -3 \\ -3 \end{pmatrix}$ et $\vec{w} \begin{pmatrix} -6 \\ 2 \\ 8 \end{pmatrix}$
3. $\vec{u} \begin{pmatrix} 1 \\ 3 \\ -2 \end{pmatrix}$, $\vec{v} \begin{pmatrix} 3 \\ 1 \\ 0 \end{pmatrix}$ et $\vec{w} \begin{pmatrix} 2 \\ 0 \\ 2 \end{pmatrix}$
4. $\vec{u} \begin{pmatrix} 3 \\ 2 \\ -2 \end{pmatrix}$, $\vec{v} \begin{pmatrix} 1 \\ 3 \\ 0 \end{pmatrix}$ et $\vec{w} \begin{pmatrix} -6 \\ 5 \\ 6 \end{pmatrix}$
5. $\vec{u} \begin{pmatrix} 1 \\ -2 \\ 0 \end{pmatrix}$, $\vec{v} \begin{pmatrix} 1 \\ -2 \\ -3 \end{pmatrix}$ et $\vec{w} \begin{pmatrix} 2 \\ 0 \\ -3 \end{pmatrix}$
6. $\vec{u} \begin{pmatrix} -1 \\ 2 \\ 1 \end{pmatrix}$, $\vec{v} \begin{pmatrix} 3 \\ -3 \\ -1 \end{pmatrix}$ et $\vec{w} \begin{pmatrix} 6 \\ -9 \\ -4 \end{pmatrix}$
7. $\vec{u} \begin{pmatrix} 3 \\ 2 \\ 0 \end{pmatrix}$, $\vec{v} \begin{pmatrix} -2 \\ 3 \\ -3 \end{pmatrix}$ et $\vec{w} \begin{pmatrix} -1 \\ -5 \\ 3 \end{pmatrix}$
8. $\vec{u} \begin{pmatrix} -2 \\ -2 \\ 3 \end{pmatrix}$, $\vec{v} \begin{pmatrix} 1 \\ -3 \\ 2 \end{pmatrix}$ et $\vec{w} \begin{pmatrix} 9 \\ -3 \\ -1 \end{pmatrix}$

::: corrige
1. non coplanaires
2. coplanaires : $\vec{w} = 2\vec{u} - 2\vec{v}$
3. non coplanaires
4. non coplanaires
5. non coplanaires
6. coplanaires : $\vec{w} = -3\vec{u} + \vec{v}$
7. coplanaires : $\vec{w} = -\vec{u} - \vec{v}$
8. non coplanaires
:::
