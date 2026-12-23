---
titre: Aspects énergétiques des phénomènes électriques
niveau: 1re spé
matiere: physique-chimie
numero: 16
objectifs: Relier intensité et charge | Modéliser une source réelle de tension | Calculer puissance et énergie | Calculer un rendement
---

## Le cours

### 1. Le courant électrique

::: def
- Un **porteur de charge** est une particule chargée qui se déplace : un **électron** dans un métal, un **ion** dans une solution.
- Le courant continu est un déplacement d’ensemble de ces porteurs. Son **intensité** est le débit de charges :

$$I = \dfrac{Q}{\Delta t}$$

$I$ en ampère (A), $Q$ en coulomb (C), $\Delta t$ en seconde (s).
:::

::: attention
Le sens conventionnel du courant va de la borne $+$ à la borne $-$ à l’extérieur du générateur. Les électrons se déplacent dans le sens **opposé**.
:::

### 2. La source réelle de tension continue

::: def
- Une source **idéale** de tension maintient la même tension $E$ à ses bornes, quelle que soit l’intensité.
- Une source **réelle** (une pile, par exemple) se modélise par une source idéale de tension $E$, en série avec une **résistance interne** $r$.
:::

<figure class="fig"><svg viewBox="0 0 352 150" width="352" height="150" font-family="Inter"><path d="M60 40H112M136 40H176M236 40H276V120H60V40" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><line x1="116.0" y1="26.0" x2="116.0" y2="54.0" stroke="#0A0F1F" stroke-width="2.2"/><line x1="128.0" y1="32.0" x2="128.0" y2="48.0" stroke="#0A0F1F" stroke-width="4.5"/><path d="M112 40H116M128 40H140" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><rect x="176.0" y="30.0" width="60.0" height="20.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><rect x="138.0" y="110.0" width="60.0" height="20.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="122.0" y="20.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text x="206.0" y="22.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">r</text><text x="168.0" y="146.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">R</text><rect x="92" y="4" width="158" height="58" rx="8" fill="none" stroke="#2F5BFF" stroke-width="1.6" stroke-dasharray="5 4"/><text x="258.0" y="20.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">source réelle</text><line x1="84.0" y1="40.0" x2="73.0" y2="40.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="70.0,40.0 78.2,43.7 78.2,36.3" fill="#FF5A4E"/><text x="76.0" y="30.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">I</text></svg></figure>


::: formule Caractéristique d’une source réelle
La tension aux bornes de la source diminue quand l’intensité augmente :

$$U = E - r \times I$$

$U$ et $E$ en V, $r$ en Ω, $I$ en A. $E$ est la tension à vide (pour $I = 0$).
:::

<figure class="fig"><svg viewBox="0 0 420 214" width="420" height="214" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="124.0" y1="34.0" x2="124.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="124.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,5</text><line x1="214.0" y1="34.0" x2="214.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1</text><line x1="304.0" y1="34.0" x2="304.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="304.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1,5</text><line x1="394.0" y1="34.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2</text><line x1="34.0" y1="174.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="178.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="146.0" x2="394.0" y2="146.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="150.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="118.0" x2="394.0" y2="118.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="122.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="90.0" x2="394.0" y2="90.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="94.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="62.0" x2="394.0" y2="62.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="66.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">5</text><line x1="34.0" y1="174.0" x2="405.0" y2="174.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,174.0 401.6,171.1 401.6,176.9" fill="#0A0F1F"/><line x1="34.0" y1="174.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">U (V)</text><text x="404.0" y="207.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">I (A)</text><path d="M34.0 48.0L394.0 132.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="34.0" cy="48.0" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="106.0" cy="64.8" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="178.0" cy="81.6" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="250.0" cy="98.4" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="322.0" cy="115.2" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/></svg><figcaption>Pile : E = 4,5 V se lit à l’origine ; r est l’opposé du coefficient directeur, ici 1,5 Ω.</figcaption></figure>


### 3. Puissance et énergie

::: formule
Un dipôle de tension $U$, traversé par un courant d’intensité $I$, reçoit ou fournit la puissance :

$$P = U \times I \qquad E = P \times \Delta t$$

$P$ en watt (W), $E$ en joule (J), $\Delta t$ en seconde. $1$ kWh $= 3{,}6 \times 10^{6}$ J.
:::

| Ordres de grandeur | Puissance |
|---|---|
| lampe à DEL | $10$ W |
| ordinateur portable | $50$ W |
| télévision | $100$ W |
| four, plaque de cuisson | $2\,000$ W |

### 4. L’effet Joule

::: formule
Un conducteur ohmique de résistance $R$ convertit toute l’énergie électrique qu’il reçoit en chaleur : c’est l’**effet Joule**.

$$P_{J} = R \times I^{2}$$

En effet, $P = U \times I$ et, d’après la loi d’Ohm, $U = R \times I$, donc $P = R \times I \times I = R \times I^{2}$.
:::

### 5. Bilan de puissance et rendement

::: formule Bilan d’une source réelle
En multipliant $U = E - r \times I$ par $I$ :

$$\underbrace{E \times I}_{\text{puissance totale}} = \underbrace{U \times I}_{\text{puissance utile}} + \underbrace{r \times I^{2}}_{\text{effet Joule}}$$
:::

::: formule Rendement d’un convertisseur
$$\eta = \dfrac{P_{\text{utile}}}{P_{\text{reçue}}} = \dfrac{E_{\text{utile}}}{E_{\text{reçue}}}$$

Le rendement est un nombre sans unité, compris entre $0$ et $1$.
:::

<figure class="fig"><svg viewBox="0 0 210 123" width="210" height="123" font-family="Inter"><line x1="11.0" y1="38.0" x2="66.0" y2="38.0" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="69.0,38.0 60.8,34.3 60.8,41.7" fill="#FF5A4E"/><text x="38.0" y="30.0" fill="#FF5A4E" font-size="11" text-anchor="middle" font-weight="600">P reçue</text><rect x="72.0" y="16.0" width="66.0" height="44" rx="5" fill="#E3F8F1" stroke="#0A0F1F" stroke-width="1.7"/><text x="105.0" y="42.4" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">moteur</text><line x1="105.0" y1="62.0" x2="105.0" y2="91.0" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="105.0,94.0 108.7,85.8 101.3,85.8" fill="#FF5A4E"/><text x="105.0" y="109.0" fill="#FF5A4E" font-size="11" text-anchor="middle" font-weight="600">P perdue (effet Joule)</text><line x1="141.0" y1="38.0" x2="196.0" y2="38.0" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="199.0,38.0 190.8,34.3 190.8,41.7" fill="#FF5A4E"/><text x="168.0" y="30.0" fill="#FF5A4E" font-size="11" text-anchor="middle" font-weight="600">P utile</text></svg></figure>


## Exercices

*$e = 1{,}60 \times 10^{-19}$ C.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Dans un métal, les porteurs de charge sont les …
2. L’intensité est le débit de …
3. La tension aux bornes d’une pile … quand l’intensité augmente.
4. La conversion d’énergie électrique en chaleur dans une résistance est l’effet …

::: corrige
1. électrons
2. charges
3. diminue
4. Joule
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Dans un circuit, les électrons se déplacent dans le sens conventionnel du courant.
2. Si l’intensité double dans une résistance, la puissance dissipée par effet Joule double.
3. Un rendement peut valoir $1{,}2$.
4. Une source idéale de tension a une résistance interne nulle.

::: corrige
1. **Faux.** Ils se déplacent dans le sens **opposé**.
2. **Faux.** Elle est multipliée par $4$, car $P_{J} = R \times I^{2}$.
3. **Faux.** Il est toujours compris entre $0$ et $1$.
4. **Vrai.**
:::

#### Exercice Un débit de charges {Échauffement}
1. Une lampe est traversée par un courant de $0{,}25$ A pendant $2{,}0$ min. Calculer la charge qui la traverse.
2. Combien d’électrons cela représente-t-il ?
3. Une batterie fournit une charge de $7{,}2 \times 10^{3}$ C en $1{,}0$ h. Calculer l’intensité.

::: corrige
1. $Q = 0{,}25 \times 120 = 30$ : $30$ C.
2. $\dfrac{30}{1{,}60 \times 10^{-19}} \approx 1{,}9 \times 10^{20}$ électrons.
3. $\dfrac{7{,}2 \times 10^{3}}{3\,600} = 2{,}0$ : $2{,}0$ A.
:::

#### Exercice Puissance et énergie {Échauffement}
1. Un grille-pain sous $230$ V est traversé par un courant de $4{,}0$ A. Calculer sa puissance.
2. Il fonctionne $3{,}0$ min. Calculer l’énergie reçue, en joules.
3. Un radiateur de $1{,}5$ kW fonctionne $4{,}0$ h. Calculer l’énergie reçue, en kWh puis en joules.

::: corrige
1. $230 \times 4{,}0 = 920$ : $920$ W.
2. $920 \times 180 = 165\,600$ J : environ $1{,}7 \times 10^{5}$ J.
3. $1{,}5 \times 4{,}0 = 6{,}0$ kWh, soit $6{,}0 \times 3{,}6 \times 10^{6} = 2{,}16 \times 10^{7}$ J : environ $2{,}2 \times 10^{7}$ J.
:::

### Niveau 2 · La source réelle

#### Exercice Une pile {Échauffement}
Une pile a une tension à vide $E = 9{,}0$ V et une résistance interne $r = 2{,}0$ Ω.
1. Calculer la tension à ses bornes pour $I = 0{,}50$ A.
2. Pour quelle intensité la tension vaut-elle $6{,}0$ V ?
3. Calculer l’intensité de court-circuit (quand $U = 0$).
4. Pourquoi ne faut-il jamais relier directement les deux bornes d’une pile ?

::: corrige
1. $U = 9{,}0 - 2{,}0 \times 0{,}50 = 8{,}0$ V.
2. $I = \dfrac{9{,}0 - 6{,}0}{2{,}0} = 1{,}5$ A.
3. $I = \dfrac{9{,}0}{2{,}0} = 4{,}5$ A.
4. L’intensité est très grande : la pile chauffe par effet Joule. Elle s’use très vite et peut provoquer une brûlure ou un incendie.
:::

#### Exercice Exploiter une caractéristique
On a tracé la tension aux bornes d’un générateur en fonction de l’intensité.

<figure class="fig"><svg viewBox="0 0 420 234" width="420" height="234" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="106.0" y1="34.0" x2="106.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,2</text><line x1="178.0" y1="34.0" x2="178.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,4</text><line x1="250.0" y1="34.0" x2="250.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,6</text><line x1="322.0" y1="34.0" x2="322.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,8</text><line x1="394.0" y1="34.0" x2="394.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="210.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1</text><line x1="34.0" y1="194.0" x2="394.0" y2="194.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="198.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="171.1" x2="394.0" y2="171.1" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="175.1" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="148.3" x2="394.0" y2="148.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="152.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="125.4" x2="394.0" y2="125.4" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="129.4" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="102.6" x2="394.0" y2="102.6" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="106.6" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="79.7" x2="394.0" y2="79.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="83.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">5</text><line x1="34.0" y1="56.9" x2="394.0" y2="56.9" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="60.9" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">7</text><line x1="34.0" y1="194.0" x2="405.0" y2="194.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,194.0 401.6,191.1 401.6,196.9" fill="#0A0F1F"/><line x1="34.0" y1="194.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">U (V)</text><text x="404.0" y="227.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">I (A)</text><path d="M34.0 56.9L394.0 114.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="106.0" cy="68.3" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="178.0" cy="79.7" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="250.0" cy="91.1" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="322.0" cy="102.6" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/></svg></figure>


1. Lire la tension à vide $E$.
2. Déterminer la résistance interne $r$.
3. Écrire la relation entre $U$ et $I$.
4. Calculer la tension pour $I = 0{,}50$ A et vérifier sur le graphique.
5. Quelle serait la caractéristique d’une source idéale de même tension à vide ?

::: corrige
1. $E = 6{,}0$ V.
2. Le coefficient directeur est $\dfrac{4{,}0 - 6{,}0}{0{,}80 - 0} = -2{,}5$, donc $r = 2{,}5$ Ω.
3. $U = 6{,}0 - 2{,}5 \times I$ ($U$ en V, $I$ en A).
4. $U = 6{,}0 - 2{,}5 \times 0{,}50 = 4{,}75$ V : le point est bien sur la droite.
5. Une droite horizontale, $U = 6{,}0$ V.
:::

#### Exercice Une pile et une résistance
On branche une résistance $R = 16$ Ω sur une pile ($E = 4{,}5$ V ; $r = 2{,}0$ Ω).
1. Faire le schéma du circuit en représentant la pile par son modèle.
2. Montrer que $E = (R + r) \times I$.
3. Calculer l’intensité.
4. Calculer la tension aux bornes de la résistance.

::: corrige
1. Une source idéale $E$ en série avec $r$, puis $R$ (voir le schéma du cours).
2. $U = E - r \times I$ aux bornes de la pile et $U = R \times I$ aux bornes de la résistance. Donc $E - r \times I = R \times I$ et $E = (R + r) \times I$.
3. $I = \dfrac{4{,}5}{16 + 2{,}0} = 0{,}25$ A.
4. $U = 16 \times 0{,}25 = 4{,}0$ V.
:::

### Niveau 3 · Bilans

#### Exercice L’effet Joule {Échauffement}
1. Une résistance de $47$ Ω est traversée par un courant de $0{,}20$ A. Calculer la puissance dissipée par effet Joule.
2. Une résistance de $100$ Ω peut dissiper au maximum $0{,}25$ W. Calculer l’intensité maximale.
3. Citer un appareil où l’effet Joule est utile et un appareil où il est gênant.

::: corrige
1. $47 \times 0{,}20^{2} = 1{,}88$ : environ $1{,}9$ W.
2. $I = \sqrt{\dfrac{0{,}25}{100}} = 0{,}050$ : $50$ mA.
3. Utile : radiateur électrique, bouilloire, grille-pain. Gênant : ordinateur, téléphone, lignes électriques.
:::

#### Exercice Le bilan d’une pile
On reprend la pile $E = 4{,}5$ V, $r = 2{,}0$ Ω, qui débite un courant de $0{,}25$ A dans une résistance.
1. Calculer la puissance totale $E \times I$.
2. Calculer la puissance perdue par effet Joule dans la pile.
3. Calculer la puissance fournie au circuit.
4. En déduire le rendement de la pile dans ces conditions.
5. Le rendement augmente-t-il ou diminue-t-il quand l’intensité augmente ? Justifier.

::: corrige
1. $4{,}5 \times 0{,}25 = 1{,}125$ : environ $1{,}1$ W.
2. $2{,}0 \times 0{,}25^{2} = 0{,}125$ : environ $0{,}13$ W.
3. $1{,}125 - 0{,}125 = 1{,}0$ W, ou $U \times I = 4{,}0 \times 0{,}25 = 1{,}0$ W.
4. $\dfrac{1{,}0}{1{,}125} \approx 0{,}89$, soit $89$ %.
5. Il diminue : $\eta = \dfrac{U}{E}$, et $U$ diminue quand $I$ augmente.
:::

#### Exercice Un moteur qui soulève
Un moteur électrique est alimenté sous $12$ V et traversé par un courant de $2{,}5$ A. Il soulève une charge de $10$ kg de $2{,}0$ m en $8{,}0$ s, à vitesse constante. L’énergie utile est $m \times g \times h$, avec $g = 9{,}81$ N·kg⁻¹.
1. Calculer l’énergie électrique reçue par le moteur.
2. Calculer l’énergie utile.
3. Calculer le rendement.
4. Où passe le reste de l’énergie ?

::: corrige
1. $12 \times 2{,}5 \times 8{,}0 = 240$ : $240$ J.
2. $10 \times 9{,}81 \times 2{,}0 \approx 196$ : environ $196$ J.
3. $\dfrac{196}{240} \approx 0{,}82$, soit $82$ %.
4. Il est perdu sous forme de chaleur, par effet Joule dans les fils du moteur et par frottements.
:::

### Niveau 4 · Problèmes

#### Exercice Les lignes à haute tension
Une centrale fournit une puissance de $10$ MW à une ville par une ligne de résistance $5{,}0$ Ω. On néglige les pertes dans le calcul de l’intensité ($P = U \times I$).
1. Calculer l’intensité si la tension est $U = 20$ kV.
2. Calculer la puissance perdue par effet Joule. Quel pourcentage de la puissance cela représente-t-il ?
3. Reprendre les questions 1 et 2 avec $U = 200$ kV.
4. Pourquoi transporte-t-on l’électricité sous haute tension ?

::: corrige
1. $I = \dfrac{10 \times 10^{6}}{20 \times 10^{3}} = 500$ A.
2. $P_{J} = 5{,}0 \times 500^{2} = 1{,}25 \times 10^{6}$ W, soit $1{,}25$ MW. $\dfrac{1{,}25}{10} = 0{,}125$ : environ $13$ % de la puissance.
3. $I = 50$ A et $P_{J} = 5{,}0 \times 50^{2} = 1{,}25 \times 10^{4}$ W, soit $0{,}125$ % de la puissance.
4. À puissance égale, une tension $10$ fois plus grande donne une intensité $10$ fois plus petite et des pertes $100$ fois plus faibles.
:::

#### Exercice Recharger un téléphone
La batterie d’un téléphone a une tension de $3{,}8$ V et une capacité de $4\,000$ mA·h : elle peut fournir $4\,000$ mA pendant une heure.
1. Calculer la charge totale, en coulomb.
2. Calculer l’énergie stockée, en joule puis en Wh.
3. Le chargeur fournit $5{,}0$ V et $2{,}0$ A. Calculer la durée minimale de la recharge, si toute l’énergie est stockée.
4. En réalité, il faut $2{,}0$ h. Calculer le rendement de la recharge, si le chargeur fournit toujours la même puissance.

::: corrige
1. $4{,}0 \times 3\,600 = 14\,400$ : $1{,}44 \times 10^{4}$ C.
2. $E = U \times Q = 3{,}8 \times 14\,400 = 54\,720$ J : environ $5{,}5 \times 10^{4}$ J. $\dfrac{54\,720}{3\,600} = 15{,}2$ : environ $15$ Wh.
3. Puissance : $5{,}0 \times 2{,}0 = 10$ W. $\dfrac{15{,}2}{10} = 1{,}52$ h, soit environ $1$ h $31$ min.
4. Énergie fournie : $10 \times 2{,}0 = 20$ Wh. $\dfrac{15{,}2}{20} = 0{,}76$, soit $76$ %.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
On étudie une pile. On mesure la tension $U$ à ses bornes pour différentes intensités.

| $I$ (A) | $0$ | $0{,}10$ | $0{,}20$ | $0{,}30$ | $0{,}40$ |
|---|---|---|---|---|---|
| $U$ (V) | $4{,}60$ | $4{,}45$ | $4{,}30$ | $4{,}15$ | $4{,}00$ |

1. Dessiner le schéma du montage qui permet ces mesures.
2. Quelle est l’allure du graphique de $U$ en fonction de $I$ ?
3. Déterminer $E$ et $r$, puis écrire la relation entre $U$ et $I$.
4. Dessiner le modèle de la pile.
5. Pour $I = 0{,}40$ A, calculer la puissance fournie au circuit, la puissance perdue par effet Joule dans la pile et le rendement.

::: corrige
1. Pile, résistance variable et ampèremètre en série ; voltmètre en dérivation aux bornes de la pile.
2. Une droite qui descend : $U$ diminue de $0{,}15$ V chaque fois que $I$ augmente de $0{,}10$ A.
3. $E = 4{,}60$ V. $r = \dfrac{0{,}15}{0{,}10} = 1{,}5$ Ω. $U = 4{,}60 - 1{,}5 \times I$.
4. Une source idéale de tension $E = 4{,}60$ V en série avec une résistance $r = 1{,}5$ Ω.
5. $P = 4{,}00 \times 0{,}40 = 1{,}6$ W ; $P_{J} = 1{,}5 \times 0{,}40^{2} = 0{,}24$ W ; $\eta = \dfrac{1{,}6}{1{,}6 + 0{,}24} \approx 0{,}87$, soit $87$ %.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Une bouilloire porte l’indication « $230$ V ; $2\,000$ W ». Elle fait passer $1{,}0$ L d’eau de $20$ °C à $100$ °C. L’eau doit pour cela recevoir $3{,}3 \times 10^{5}$ J.
1. Calculer l’intensité du courant.
2. Calculer la résistance de l’élément chauffant.
3. L’eau est à $100$ °C au bout de $3{,}0$ min. Calculer l’énergie électrique reçue.
4. Calculer le rendement de la bouilloire.
5. Pendant ces $3{,}0$ min, combien de coulombs ont traversé l’élément chauffant ?

::: corrige
1. $I = \dfrac{2\,000}{230} \approx 8{,}7$ A.
2. $R = \dfrac{230}{8{,}7} \approx 26$ Ω.
3. $2\,000 \times 180 = 3{,}6 \times 10^{5}$ J.
4. $\dfrac{3{,}3 \times 10^{5}}{3{,}6 \times 10^{5}} \approx 0{,}92$, soit $92$ %.
5. $Q = 8{,}7 \times 180 \approx 1\,566$ C : environ $1{,}6 \times 10^{3}$ C.
:::

#### Exercice Défi : la puissance maximale d’une pile {Approfondissement}
Une pile ($E = 6{,}0$ V ; $r = 1{,}0$ Ω) alimente une résistance $R$ que l’on peut faire varier.
1. Exprimer l’intensité $I$ en fonction de $E$, $r$ et $R$.
2. Montrer que la puissance reçue par $R$ est $P = \dfrac{R \times E^{2}}{(R + r)^{2}}$.
3. Calculer $P$ pour $R = 0{,}50$ Ω ; $1{,}0$ Ω ; $2{,}0$ Ω et $5{,}0$ Ω.
4. Pour laquelle de ces valeurs la puissance est-elle maximale ? Comparer $R$ et $r$.
5. Quel est alors le rendement de la pile ? Commenter.

::: corrige
1. $I = \dfrac{E}{R + r}$
2. $P = R \times I^{2} = R \times \dfrac{E^{2}}{(R + r)^{2}}$
3. $\dfrac{0{,}50 \times 36}{1{,}5^{2}} = 8{,}0$ W ; $\dfrac{1{,}0 \times 36}{2{,}0^{2}} = 9{,}0$ W ; $\dfrac{2{,}0 \times 36}{3{,}0^{2}} = 8{,}0$ W ; $\dfrac{5{,}0 \times 36}{6{,}0^{2}} = 5{,}0$ W.
4. Pour $R = 1{,}0$ Ω, c’est-à-dire $R = r$.
5. $I = 3{,}0$ A et $U = 3{,}0$ V, donc $\eta = \dfrac{U}{E} = 0{,}50$ : la moitié de l’énergie est perdue dans la pile. La puissance maximale ne correspond pas au meilleur rendement.
:::
