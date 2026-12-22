---
titre: Triangles
niveau: 5e
matiere: maths
numero: 13
objectifs: Démontrer et utiliser la somme des angles d’un triangle | Construire un triangle | Utiliser les médiatrices et le cercle circonscrit | Tracer les hauteurs et les médianes | Calculer l’aire d’un triangle
---

## Le cours

### 1. La somme des angles

::: prop
Dans un triangle, la somme des mesures des trois angles est égale à $180°$.
:::

::: methode La démonstration
On trace la droite $(DE)$, parallèle à $(BC)$ passant par $A$.
<figure class="fig"><svg viewBox="0 0 276 166" width="276" height="166" font-family="Inter"><polygon points="154.0,24.0 46.8,142.3 236.8,142.3" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M46.8 142.3L60.2 127.5A20 20 0 0 1 66.8 142.3Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><path d="M154.0 24.0L134.0 24.0A20 20 0 0 0 140.5 38.8Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><path d="M236.8 142.3L216.8 142.3A20 20 0 0 1 225.3 125.9Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><path d="M154.0 24.0L174.0 24.0A20 20 0 0 1 165.4 40.4Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><path d="M154.0 24.0L140.5 38.8A20 20 0 0 0 165.4 40.4Z" fill="#FFC531" fill-opacity=".28" stroke="#FFC531" stroke-width="1.4"/><line x1="24.0" y1="24.0" x2="252.0" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="154.0" y="15.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="36.3" y="155.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="247.2" y="155.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="14.0" y="21.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="262.0" y="21.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text></svg></figure>

- $\widehat{DAB}$ et $\widehat{ABC}$ sont alternes-internes, et $(DE)$ est parallèle à $(BC)$ : ils ont la même mesure.
- De même, $\widehat{EAC}$ et $\widehat{ACB}$ ont la même mesure.
- L’angle $\widehat{DAE}$ est plat : $\widehat{DAB} + \widehat{BAC} + \widehat{EAC} = 180°$.

Donc $\widehat{ABC} + \widehat{BAC} + \widehat{ACB} = 180°$.
:::

::: exemple
Dans un triangle, deux angles mesurent $48°$ et $75°$. Le troisième mesure $180 - 48 - 75 = 57$, soit $57°$.
:::

::: prop Triangles particuliers
- Dans un triangle **rectangle**, la somme des deux angles aigus est $90°$.
- Dans un triangle **isocèle**, les deux angles à la base ont la même mesure. Réciproquement, un triangle qui a deux angles de même mesure est isocèle.
- Dans un triangle **équilatéral**, les trois angles mesurent $60°$.
:::

### 2. Construire un triangle

::: methode Trois cas à connaître
- **On connaît les trois côtés** : on trace un côté, puis deux arcs de cercle au compas.
- **On connaît deux côtés et l’angle qu’ils forment** : on trace un côté, puis l’angle au rapporteur, puis on reporte le second côté.
- **On connaît un côté et les deux angles à ses extrémités** : on trace le côté, puis les deux angles ; le troisième sommet est à l’intersection.
:::

::: attention
Avec trois longueurs, le triangle n’existe que si la plus grande est **inférieure** à la somme des deux autres. Avec $3$ cm, $4$ cm et $9$ cm, c’est impossible : $3 + 4 = 7$ et $7 < 9$.
:::

### 3. Médiatrices et cercle circonscrit

::: prop Rappel
Les trois médiatrices d’un triangle se coupent en un même point : le **centre du cercle circonscrit**, qui passe par les trois sommets.
:::

::: prop Triangles particuliers
- **Isocèle** : la médiatrice de la base passe par le sommet principal. C’est l’axe de symétrie du triangle, et le centre du cercle circonscrit est dessus.
- **Équilatéral** : chaque médiatrice passe par un sommet ; ce sont les trois axes de symétrie.
- **Rectangle** : le centre du cercle circonscrit est le **milieu de l’hypoténuse** (le côté opposé à l’angle droit).
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 173 173" width="173" height="173" font-family="Inter"><polygon points="86.3,24.0 38.3,126.0 134.3,126.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><circle cx="86.3" cy="86.3" r="62.3" fill="none" stroke="#2F5BFF" stroke-width="1.6"/><line x1="86.3" y1="24.0" x2="86.3" y2="144.0" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M86.3 116.0l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><line x1="58.0" y1="72.4" x2="68.7" y2="73.1" stroke="#FF5A4E" stroke-width="1.7"/><line x1="55.9" y1="76.9" x2="66.6" y2="77.6" stroke="#FF5A4E" stroke-width="1.7"/><line x1="105.6" y1="76.7" x2="112.9" y2="68.8" stroke="#FF5A4E" stroke-width="1.7"/><line x1="107.7" y1="81.2" x2="115.0" y2="73.3" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="86.3" cy="86.3" r="3" fill="#0A0F1F"/><text x="86.3" y="14.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="26.3" y="136.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="146.2" y="136.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="98.3" y="87.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">O</text></svg><figcaption>Isocèle en A</figcaption></figure><figure class="fig"><svg viewBox="0 0 168 168" width="168" height="168" font-family="Inter"><polygon points="54.0,32.0 24.0,84.0 144.0,84.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><circle cx="84.0" cy="84.0" r="60.0" fill="none" stroke="#2F5BFF" stroke-width="1.6"/><path d="M49.0 40.7l8.7 5.0l5.0 -8.7" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><line x1="56.0" y1="89.0" x2="52.0" y2="79.0" stroke="#FF5A4E" stroke-width="1.7"/><line x1="116.0" y1="89.0" x2="112.0" y2="79.0" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="84.0" cy="84.0" r="3" fill="#0A0F1F"/><text x="48.0" y="23.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="11.0" y="89.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="157.0" y="89.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="84.0" y="105.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">O</text></svg><figcaption>Rectangle en A</figcaption></figure></div>


### 4. Les hauteurs

::: def
Une **hauteur** d’un triangle est une droite qui passe par un sommet et qui est **perpendiculaire** au côté opposé.
:::

::: prop
Les trois hauteurs d’un triangle se coupent en un même point : on dit qu’elles sont **concourantes**. Ce point s’appelle l’**orthocentre**.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 221 160" width="221" height="160" font-family="Inter"><polygon points="125.2,24.0 24.0,136.3 196.8,136.3" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="125.2" y1="24.0" x2="125.2" y2="136.3" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="24.0" y1="136.3" x2="146.9" y2="58.0" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="196.8" y1="136.3" x2="101.4" y2="50.4" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M125.2 126.3l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><path d="M138.5 63.4l5.4 8.4l8.4 -5.4" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><path d="M108.9 57.1l-6.7 7.4l-7.4 -6.7" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="125.2" y="15.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="12.3" y="147.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="207.9" y="148.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text></svg><figcaption>Les trois hauteurs</figcaption></figure><figure class="fig"><svg viewBox="0 0 214 134" width="214" height="134" font-family="Inter"><polygon points="24.0,24.0 60.0,110.4 189.6,110.4" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="24.0" y1="24.0" x2="24.0" y2="110.4" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="24.0" y1="110.4" x2="60.0" y2="110.4" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M24.0 100.4l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="18.0" y="17.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="60.0" y="129.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="202.4" y="117.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="20.0" y="129.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text></svg><figcaption>Une hauteur peut être hors du triangle</figcaption></figure></div>


### 5. Aire d’un triangle

::: formule
$$\text{Aire} = \frac{\text{base} \times \text{hauteur}}{2}$$
La **base** est un côté quelconque ; la **hauteur** est la distance du sommet opposé à ce côté, mesurée perpendiculairement.
:::

::: exemple
Un triangle a un côté de $8$ cm, et la hauteur relative à ce côté mesure $5$ cm. Son aire est $8 \times 5 \div 2 = 20$ cm².
:::

### 6. Les médianes

::: def
Une **médiane** d’un triangle est une droite qui passe par un sommet et par le **milieu** du côté opposé.
:::

::: prop
Une médiane partage un triangle en deux triangles de **même aire**.
:::

<figure class="fig"><svg viewBox="0 0 238 154" width="238" height="154" font-family="Inter"><polygon points="52.0,24.0 24.0,130.4 214.0,130.4" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="52.0" y1="24.0" x2="119.0" y2="130.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="52.0" y1="24.0" x2="52.0" y2="130.4" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M52.0 120.4l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><line x1="71.0" y1="135.4" x2="67.0" y2="125.4" stroke="#FF5A4E" stroke-width="1.7"/><line x1="76.0" y1="135.4" x2="72.0" y2="125.4" stroke="#FF5A4E" stroke-width="1.7"/><line x1="166.0" y1="135.4" x2="162.0" y2="125.4" stroke="#FF5A4E" stroke-width="1.7"/><line x1="171.0" y1="135.4" x2="167.0" y2="125.4" stroke="#FF5A4E" stroke-width="1.7"/><text x="52.0" y="15.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="11.5" y="138.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="226.8" y="137.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="123.0" y="149.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">I</text><text x="50.0" y="149.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text></svg></figure>


::: methode La démonstration
$I$ est le milieu de $[BC]$, et $[AH]$ est la hauteur issue de $A$.
- Aire de $ABI$ : $BI \times AH \div 2$.
- Aire de $AIC$ : $IC \times AH \div 2$.

Les deux triangles ont la **même hauteur** $AH$, et $BI = IC$ : ils ont donc la même aire.
:::

::: attention
Ne pas confondre : la **médiatrice** d’un côté (perpendiculaire, passe par le milieu), la **hauteur** (perpendiculaire, passe par le sommet) et la **médiane** (passe par le sommet et le milieu).
Dans un triangle isocèle, pour la base, ces trois droites sont confondues.
:::

## Exercices

### Niveau 1 · Les angles

#### Exercice {Échauffement}
Calculer l’angle manquant de chaque triangle.
1. $62°$ et $53°$
2. $110°$ et $24°$
3. $90°$ et $37°$

::: corrige
1. $180 - 62 - 53 = 65$, soit $65°$
2. $180 - 110 - 24 = 46$, soit $46°$
3. $180 - 90 - 37 = 53$, soit $53°$
:::

#### Exercice Triangles particuliers
1. $ABC$ est isocèle en $A$ et $\widehat{ABC} = 70°$. Calculer $\widehat{BAC}$.
2. $DEF$ est isocèle en $D$ et $\widehat{EDF} = 70°$. Calculer $\widehat{DEF}$.
3. $GHK$ est rectangle et isocèle en $G$. Calculer $\widehat{GHK}$.

::: corrige
1. $\widehat{ACB} = \widehat{ABC} = 70°$ ; $\widehat{BAC} = 180 - 2 \times 70 = 40$, soit $40°$.
2. $180 - 70 = 110$, partagé en deux angles égaux : $110 \div 2 = 55$, soit $55°$.
3. $90 \div 2 = 45$, soit $45°$.
:::

#### Exercice Quelle nature ?
Donner la nature du triangle dont deux angles mesurent :
1. $35°$ et $55°$
2. $40°$ et $100°$
3. $60°$ et $60°$
4. $50°$ et $60°$

::: corrige
1. Le troisième mesure $180 - 35 - 55 = 90$, soit $90°$ : il est **rectangle**.
2. Le troisième mesure $180 - 40 - 100 = 40$, soit $40°$ : il a deux angles égaux, il est **isocèle**.
3. Le troisième mesure $60°$ : il est **équilatéral**.
4. Le troisième mesure $70°$ : il est **quelconque**.
:::

#### Exercice Vrai ou faux
Justifier chaque réponse.
1. Un triangle peut avoir deux angles obtus.
2. Un triangle rectangle peut être isocèle.
3. Un triangle peut avoir trois angles aigus.

::: corrige
1. **Faux** : la somme de deux angles obtus dépasse déjà $180°$.
2. **Vrai** : ses angles mesurent $90°$, $45°$ et $45°$.
3. **Vrai** : par exemple un triangle équilatéral.
:::

### Niveau 2 · Construire

#### Exercice {Échauffement}
Peut-on construire un triangle avec ces longueurs ? Justifier.
1. $5$ cm ; $6$ cm ; $9$ cm
2. $3$ cm ; $4$ cm ; $8$ cm
3. $2{,}5$ cm ; $4$ cm ; $6{,}5$ cm

::: corrige
1. Oui : $9 < 5 + 6 = 11$.
2. Non : $8 > 3 + 4 = 7$.
3. Non : $6{,}5 = 2{,}5 + 4$, les trois points sont alignés (le triangle est aplati).
:::

#### Exercice Trois constructions
Construire en vraie grandeur :
1. $ABC$ tel que $AB = 6$ cm, $AC = 5$ cm et $BC = 7$ cm ;
2. $DEF$ tel que $DE = 5$ cm, $DF = 4$ cm et $\widehat{EDF} = 110°$ ;
3. $GHK$ tel que $GH = 6$ cm, $\widehat{HGK} = 40°$ et $\widehat{GHK} = 65°$.

Pour le triangle $GHK$, calculer $\widehat{GKH}$, puis vérifier au rapporteur.

::: corrige
1. On trace $[BC]$ de $7$ cm, puis un arc de centre $B$ de rayon $6$ cm et un arc de centre $C$ de rayon $5$ cm. Ils se coupent en $A$.
2. On trace $[DE]$ de $5$ cm, puis un angle de $110°$ de sommet $D$ et de côté $[DE)$. On place $F$ à $4$ cm de $D$ sur l’autre côté.
3. On trace $[GH]$ de $6$ cm, un angle de $40°$ en $G$ et un angle de $65°$ en $H$, du même côté de $[GH]$. Les deux demi-droites se coupent en $K$.

$\widehat{GKH} = 180 - 40 - 65 = 75$, soit $75°$.
:::

#### Exercice Isocèle à construire
Construire un triangle $RST$ isocèle en $R$ tel que $ST = 5$ cm et $\widehat{SRT} = 50°$. (Indice : calculer d’abord les angles à la base.)

::: corrige
Angles à la base : $(180 - 50) \div 2 = 65$, soit $65°$ chacun. On trace $[ST]$ de $5$ cm, puis un angle de $65°$ en $S$ et un autre en $T$, du même côté. Leurs côtés se coupent en $R$.
:::

### Niveau 3 · Droites remarquables

#### Exercice {Échauffement}
Dans chaque triangle, la droite bleue en pointillés est-elle une hauteur, une médiane ou la médiatrice d’un côté ?

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 168 126" width="168" height="126" font-family="Inter"><polygon points="60.0,24.0 24.0,102.0 144.0,102.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="60.0" y1="24.0" x2="60.0" y2="102.0" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M60.0 92.0l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="57.4" y="16.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="12.0" y="111.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="156.5" y="110.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text></svg><figcaption>Figure 1</figcaption></figure><figure class="fig"><svg viewBox="0 0 168 126" width="168" height="126" font-family="Inter"><polygon points="60.0,24.0 24.0,102.0 144.0,102.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="60.0" y1="24.0" x2="84.0" y2="102.0" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="56.0" y1="107.0" x2="52.0" y2="97.0" stroke="#FF5A4E" stroke-width="1.7"/><line x1="116.0" y1="107.0" x2="112.0" y2="97.0" stroke="#FF5A4E" stroke-width="1.7"/><text x="56.2" y="16.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="11.8" y="111.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="156.5" y="110.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text></svg><figcaption>Figure 2</figcaption></figure><figure class="fig"><svg viewBox="0 0 168 156" width="168" height="156" font-family="Inter"><polygon points="60.0,36.0 24.0,114.0 144.0,114.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="84.0" y1="24.0" x2="84.0" y2="132.0" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M84.0 104.0l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><line x1="56.0" y1="119.0" x2="52.0" y2="109.0" stroke="#FF5A4E" stroke-width="1.7"/><line x1="116.0" y1="119.0" x2="112.0" y2="109.0" stroke="#FF5A4E" stroke-width="1.7"/><text x="55.4" y="28.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="12.1" y="124.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="156.1" y="123.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text></svg><figcaption>Figure 3</figcaption></figure></div>


::: corrige
1. La hauteur issue de $A$ : elle passe par $A$ et est perpendiculaire à $(BC)$.
2. La médiane issue de $A$ : elle passe par $A$ et par le milieu de $[BC]$.
3. La médiatrice de $[BC]$ : elle est perpendiculaire à $[BC]$ en son milieu.
:::

#### Exercice Les trois hauteurs
1. Construire un triangle $ABC$ tel que $AB = 6$ cm, $BC = 7$ cm et $AC = 5$ cm, puis tracer ses trois hauteurs. Que constate-t-on ?
2. Dans un triangle rectangle en $A$, quelles sont les hauteurs issues de $B$ et de $C$ ? Où se trouve l’orthocentre ?

::: corrige
1. Les trois hauteurs se coupent en un même point, l’orthocentre, situé ici à l’intérieur du triangle.
2. La hauteur issue de $B$ est $(AB)$, car elle est perpendiculaire à $(AC)$ ; celle issue de $C$ est $(AC)$. Elles se coupent en $A$ : l’orthocentre est le sommet de l’angle droit.
:::

#### Exercice Le cercle circonscrit
$ABC$ est un triangle rectangle en $A$ et $BC = 9$ cm.
1. Où se trouve le centre de son cercle circonscrit ?
2. Quel est le rayon de ce cercle ?
3. $I$ est le milieu de $[BC]$. Quelle est la longueur $AI$ ?

::: corrige
1. Au milieu de l’hypoténuse $[BC]$.
2. $9 \div 2 = 4{,}5$ cm.
3. $A$ est sur le cercle et $I$ est son centre : $AI = 4{,}5$ cm.
:::

#### Exercice Trouver l’erreur
Lola dit : « Dans ce triangle, la droite passe par le milieu du côté $[BC]$, donc c’est une hauteur. » Expliquer son erreur.

::: corrige
Passer par le milieu d’un côté ne suffit pas : une hauteur passe par un **sommet** et est **perpendiculaire** au côté opposé. Une droite qui passe par un sommet et le milieu du côté opposé est une **médiane**.
:::

### Niveau 4 · Les aires

#### Exercice {Échauffement}
Calculer l’aire de chaque triangle.
1. Base $10$ cm, hauteur $6$ cm
2. Base $7$ cm, hauteur $3$ cm
3. Triangle rectangle dont les côtés de l’angle droit mesurent $4{,}5$ cm et $8$ cm

::: corrige
1. $10 \times 6 \div 2 = 30$ cm²
2. $7 \times 3 \div 2 = 10{,}5$ cm²
3. $4{,}5 \times 8 \div 2 = 18$ cm²
:::

#### Exercice Retrouver une longueur
1. Un triangle a une aire de $24$ cm² et une base de $8$ cm. Quelle est la hauteur correspondante ?
2. Un triangle a une aire de $15$ cm² et une hauteur de $4$ cm. Quelle est la base correspondante ?

::: corrige
1. $8 \times \text{hauteur} = 2 \times 24 = 48$, donc la hauteur mesure $48 \div 8 = 6$ cm.
2. $\text{base} \times 4 = 2 \times 15 = 30$, donc la base mesure $30 \div 4 = 7{,}5$ cm.
:::

#### Exercice Une médiane
$ABC$ a une aire de $36$ cm². $I$ est le milieu de $[BC]$ et $J$ est le milieu de $[AI]$.
1. Quelle est l’aire de $ABI$ ?
2. Quelle est l’aire de $BIJ$ ?

::: corrige
1. $(AI)$ est une médiane de $ABC$ : elle le partage en deux triangles de même aire. Aire de $ABI$ : $36 \div 2 = 18$ cm².
2. $(BJ)$ passe par le sommet $B$ et le milieu de $[AI]$ : c’est une médiane de $ABI$. Aire de $BIJ$ : $18 \div 2 = 9$ cm².
:::

### Niveau 5 · Comme au contrôle

#### Exercice Bilan {Contrôle}
$ABC$ est un triangle tel que $BC = 8$ cm, $\widehat{ABC} = 50°$ et $\widehat{ACB} = 65°$.
1. Calculer $\widehat{BAC}$.
2. Démontrer que $ABC$ est isocèle et préciser en quel point.
3. En déduire la longueur $AB$.
4. Construire le triangle en vraie grandeur, puis mesurer la hauteur issue de $A$. En déduire une valeur approchée de l’aire du triangle.

::: corrige
1. $180 - 50 - 65 = 65$, soit $65°$.
2. $\widehat{BAC} = \widehat{ACB} = 65°$ : le triangle a deux angles égaux, il est isocèle en $B$.
3. $BA = BC = 8$ cm.
4. On mesure environ $6{,}1$ cm. L’aire est environ $8 \times 6{,}1 \div 2 = 24{,}4$ cm².
:::

#### Exercice Le toit {Contrôle}
Le pignon d’une maison est un triangle isocèle dont l’angle au sommet mesure $120°$. Sa base mesure $9$ m et sa hauteur $2{,}6$ m.
1. Calculer les angles à la base.
2. Calculer l’aire du pignon.
3. Un pot de peinture couvre $5$ m². Combien de pots faut-il ?

::: corrige
1. $(180 - 120) \div 2 = 30$, soit $30°$ chacun.
2. $9 \times 2{,}6 \div 2 = 11{,}7$ m².
3. $11{,}7 \div 5 = 2{,}34$ : il faut $3$ pots.
:::

#### Exercice Défi
$ABC$ est un triangle. $M$ est un point de $[BC]$ tel que $AM = BM = CM$. Démontrer que $ABC$ est rectangle en $A$. (Indice : regarder les triangles $AMB$ et $AMC$.)

::: corrige
- $AM = BM$ : $AMB$ est isocèle en $M$, donc $\widehat{MAB} = \widehat{ABC}$.
- $AM = CM$ : $AMC$ est isocèle en $M$, donc $\widehat{MAC} = \widehat{ACB}$.

$\widehat{BAC} = \widehat{MAB} + \widehat{MAC} = \widehat{ABC} + \widehat{ACB}$.
La somme des trois angles vaut $180°$, et $\widehat{BAC}$ est égal à la somme des deux autres : il en vaut donc la moitié. $\widehat{BAC} = 180 \div 2 = 90$, soit $90°$ : $ABC$ est rectangle en $A$.
:::

### Niveau 6 · Entraînement intensif

#### Exercice Angles d’un triangle 1
Calculer l’angle manquant :
1. Triangle isocèle ; un angle à la base mesure $41°$. Angle au sommet ?
2. Triangle rectangle ; un angle aigu mesure $34°$.
3. Triangle rectangle ; un angle aigu mesure $39°$.
4. Triangle isocèle ; un angle à la base mesure $75°$. Angle au sommet ?
5. Triangle rectangle ; un angle aigu mesure $31°$.
6. Triangle isocèle ; un angle à la base mesure $68°$. Angle au sommet ?

::: corrige
1. $180 - 2 \times 41 = 98$, soit $98°$
2. $90 - 34 = 56$, soit $56°$
3. $90 - 39 = 51$, soit $51°$
4. $180 - 2 \times 75 = 30$, soit $30°$
5. $90 - 31 = 59$, soit $59°$
6. $180 - 2 \times 68 = 44$, soit $44°$
:::

#### Exercice Angles d’un triangle 2
Calculer l’angle manquant :
1. Triangle rectangle ; un angle aigu mesure $22°$.
2. Deux angles mesurent $42°$ et $63°$.
3. Triangle isocèle ; un angle à la base mesure $54°$. Angle au sommet ?
4. Deux angles mesurent $38°$ et $114°$.
5. Deux angles mesurent $72°$ et $40°$.
6. Deux angles mesurent $29°$ et $61°$.

::: corrige
1. $90 - 22 = 68$, soit $68°$
2. $180 - 42 - 63 = 75$, soit $75°$
3. $180 - 2 \times 54 = 72$, soit $72°$
4. $180 - 38 - 114 = 28$, soit $28°$
5. $180 - 72 - 40 = 68$, soit $68°$
6. $180 - 29 - 61 = 90$, soit $90°$
:::

#### Exercice Angles d’un triangle 3
Calculer l’angle manquant :
1. Triangle isocèle ; l’angle au sommet mesure $138°$. Angle à la base ?
2. Triangle isocèle ; l’angle au sommet mesure $62°$. Angle à la base ?
3. Deux angles mesurent $80°$ et $67°$.
4. Triangle isocèle ; un angle à la base mesure $53°$. Angle au sommet ?
5. Triangle isocèle ; un angle à la base mesure $51°$. Angle au sommet ?
6. Triangle rectangle ; un angle aigu mesure $76°$.

::: corrige
1. $(180 - 138) \div 2 = 21$, soit $21°$
2. $(180 - 62) \div 2 = 59$, soit $59°$
3. $180 - 80 - 67 = 33$, soit $33°$
4. $180 - 2 \times 53 = 74$, soit $74°$
5. $180 - 2 \times 51 = 78$, soit $78°$
6. $90 - 76 = 14$, soit $14°$
:::

#### Exercice Aires de triangles
Calculer l’aire de chaque triangle.
1. Base $12$ cm, hauteur $5$ cm
2. Base $9$ cm, hauteur $4$ cm
3. Base $6{,}4$ cm, hauteur $5$ cm
4. Base $11$ m, hauteur $7$ m
5. Base $2{,}5$ dm, hauteur $8$ dm
6. Base $0{,}6$ m, hauteur $50$ cm (réponse en cm²)

::: corrige
1. $12 \times 5 \div 2 = 30$ cm²
2. $9 \times 4 \div 2 = 18$ cm²
3. $6{,}4 \times 5 \div 2 = 16$ cm²
4. $11 \times 7 \div 2 = 38{,}5$ m²
5. $2{,}5 \times 8 \div 2 = 10$ dm²
6. $0{,}6$ m $= 60$ cm : $60 \times 50 \div 2 = 1\,500$ cm²
:::
