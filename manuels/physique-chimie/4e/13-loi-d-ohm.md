---
titre: La résistance et la loi d’Ohm
niveau: 4e
matiere: physique-chimie
numero: 13
objectifs: Connaître l’effet d’une résistance | Tracer et lire une caractéristique | Utiliser la loi d’Ohm | Choisir une résistance de protection
---

## Le cours

::: classe 4e ou 3e ?
Selon les professeurs, la loi d’Ohm est étudiée en 4e ou en 3e.
:::

### 1. La résistance

::: def Résistance
Un **conducteur ohmique** est un dipôle qui s’oppose plus ou moins au passage du courant. La grandeur qui le caractérise est sa **résistance**, notée $R$. Son unité est l’**ohm**, de symbole $\Omega$ (lettre grecque « oméga »).
:::

On utilise aussi le kilo-ohm : $1$ kΩ, c’est $1\,000$ Ω.

::: attention Deux sens pour un mot
Dans la vie courante, et souvent en classe, on appelle « résistance » le dipôle lui-même. C’est aussi le nom de la grandeur, en ohms.
:::

::: prop Effet dans un circuit
Dans un circuit en série, **plus la résistance est grande, plus l’intensité est petite**. La place de la résistance dans le circuit en série ne change rien.
:::

<figure class="fig"><svg viewBox="0 0 348 136" width="348" height="136" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="314.0" y1="34.0" x2="314.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="122.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="122.3" y1="19.0" x2="122.3" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="132.3" y1="26.0" x2="132.3" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="112.3" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="142.3" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="132.3" y1="34.0" x2="205.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="205.7" y1="34.0" x2="235.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="207.7" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="233.7" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="235.7" y1="34.0" x2="314.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="108.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="108.3" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="127.3" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R</text><line x1="146.3" y1="100.0" x2="207.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="220.7" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="211.5" y1="90.8" x2="229.9" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="211.5" y1="109.2" x2="229.9" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="220.7" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L</text><line x1="233.7" y1="100.0" x2="314.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/></svg><figcaption>Le symbole d’un conducteur ohmique est un rectangle.</figcaption></figure>


::: methode Mesurer une résistance
On utilise un **ohmmètre** (symbole Ω dans un cercle). On le branche aux bornes du dipôle **seul, hors du circuit**.
:::

### 2. La loi d’Ohm

::: thm Loi d’Ohm
La tension $U$ aux bornes d’un conducteur ohmique est **proportionnelle** à l’intensité $I$ du courant qui le traverse. Le coefficient de proportionnalité est la résistance $R$ :
$$U = R \times I$$
avec $U$ en volts (V), $R$ en ohms (Ω) et $I$ en **ampères** (A).
:::

::: formule
$$R = \dfrac{U}{I} \qquad\qquad I = \dfrac{U}{R}$$
:::

::: exemple
Une résistance de $150$ Ω est traversée par un courant de $40$ mA.

$40$ mA, c’est $0{,}04$ A. $U = 150 \times 0{,}04 = 6$ : la tension à ses bornes est $6$ V.
:::

::: attention
L’intensité doit être en **ampères**. On convertit les milliampères avant de calculer.
:::

### 3. La caractéristique

::: def
La **caractéristique** d’un dipôle est la courbe qui montre le lien entre la tension $U$ à ses bornes et l’intensité $I$ qui le traverse.
:::

::: prop
La caractéristique d’un conducteur ohmique est une **droite qui passe par l’origine**. Plus sa résistance est grande, plus la droite de $U$ en fonction de $I$ est inclinée.
:::

<figure class="fig"><svg viewBox="0 0 390 264" width="390" height="264" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="100.0" y1="34.0" x2="100.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="100.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,02</text><line x1="166.0" y1="34.0" x2="166.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="166.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,04</text><line x1="232.0" y1="34.0" x2="232.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="232.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,06</text><line x1="298.0" y1="34.0" x2="298.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="298.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,08</text><line x1="364.0" y1="34.0" x2="364.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="364.0" y="240.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,1</text><line x1="34.0" y1="224.0" x2="364.0" y2="224.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="228.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="186.0" x2="364.0" y2="186.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="148.0" x2="364.0" y2="148.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="152.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="110.0" x2="364.0" y2="110.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="114.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="72.0" x2="364.0" y2="72.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="76.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">8</text><line x1="34.0" y1="34.0" x2="364.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">10</text><line x1="34.0" y1="224.0" x2="375.0" y2="224.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="378.0,224.0 371.6,221.1 371.6,226.9" fill="#0A0F1F"/><line x1="34.0" y1="224.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">U (V)</text><text x="374.0" y="257.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">I (A)</text><path d="M34.0 224.0L364.0 34.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="360.0" y="25.0" fill="#2F5BFF" font-size="12.5" text-anchor="end" font-weight="700">R = 100 Ω</text><path d="M34.0 224.0L364.0 129.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="360.0" y="120.0" fill="#FF5A4E" font-size="12.5" text-anchor="end" font-weight="700">R = 50 Ω</text></svg></figure>


::: methode Tracer une caractéristique
1. Monter en série un générateur réglable, le conducteur ohmique et un ampèremètre. Brancher un voltmètre en dérivation aux bornes du conducteur ohmique.
2. Faire varier la tension et relever chaque fois $U$ et $I$.
3. Placer les points dans un repère et tracer la droite.
:::

### 4. À quoi sert une résistance ?

::: prop
- **Protéger** : placée en série, elle limite l’intensité dans un composant fragile, comme une diode électroluminescente (DEL).
- **Chauffer** : traversée par un courant, elle convertit l’énergie électrique en énergie thermique. C’est l’**effet Joule** : grille-pain, radiateur, bouilloire.
:::

::: attention Le corps humain conduit
Mouillée, la peau a une résistance bien plus faible : pour la même tension, le courant qui traverse le corps est plus grand. C’est pourquoi l’électricité est encore plus dangereuse dans une salle de bains.
:::

## Exercices

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. L’unité de la résistance est l’…, de symbole …
2. On mesure une résistance avec un …
3. Dans un circuit en série, si on augmente la résistance, l’intensité …
4. La loi d’Ohm s’écrit $U =$ …

::: corrige
1. ohm ; Ω
2. ohmmètre
3. diminue
4. $U = R \times I$
:::

#### Exercice Convertir {Échauffement}
Recopier et compléter.
1. $2{,}2$ kΩ = … Ω
2. $470$ Ω = … kΩ
3. $35$ mA = … A
4. $0{,}008$ A = … mA

::: corrige
1. $2\,200$ Ω
2. $0{,}47$ kΩ
3. $0{,}035$ A
4. $8$ mA
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. On mesure une résistance avec un ohmmètre sans la sortir du circuit alimenté.
2. Si la tension aux bornes d’un conducteur ohmique double, l’intensité double.
3. Dans la loi d’Ohm, l’intensité est en milliampères.
4. La caractéristique d’un conducteur ohmique est une droite qui passe par l’origine.

::: corrige
1. **Faux.** Il faut le mesurer seul, **hors** du circuit.
2. **Vrai** : elles sont proportionnelles.
3. **Faux.** Elle est en **ampères**.
4. **Vrai.**
:::

#### Exercice Plus ou moins de courant
Une lampe est en série avec une pile et une résistance. Dire si la lampe brille plus, moins ou autant quand :
1. on remplace la résistance de $10$ Ω par une résistance de $47$ Ω
2. on remplace la résistance par un fil
3. on place la résistance de l’autre côté de la lampe

::: corrige
1. Elle brille **moins** : l’intensité diminue.
2. Elle brille **plus** : l’intensité augmente.
3. Elle brille **autant** : la place ne change rien dans un circuit en série.
:::

### Niveau 2 · Utiliser la loi d’Ohm

#### Exercice Calculer une tension {Échauffement}
Calculer la tension aux bornes du conducteur ohmique.
1. $R = 20$ Ω et $I = 0{,}3$ A
2. $R = 220$ Ω et $I = 50$ mA
3. $R = 1{,}5$ kΩ et $I = 4$ mA

::: corrige
1. $U = 20 \times 0{,}3 = 6$ : $6$ V.
2. $50$ mA, c’est $0{,}05$ A. $U = 220 \times 0{,}05 = 11$ : $11$ V.
3. $U = 1\,500 \times 0{,}004 = 6$ : $6$ V.
:::

#### Exercice Calculer une intensité {Échauffement}
Calculer l’intensité, en ampères puis en milliampères.
1. $U = 12$ V et $R = 60$ Ω
2. $U = 4{,}5$ V et $R = 150$ Ω
3. $U = 9$ V et $R = 1\,000$ Ω

::: corrige
1. $I = \dfrac{12}{60} = 0{,}2$ : $0{,}2$ A, soit $200$ mA.
2. $I = \dfrac{4{,}5}{150} = 0{,}03$ : $0{,}03$ A, soit $30$ mA.
3. $I = \dfrac{9}{1\,000} = 0{,}009$ : $0{,}009$ A, soit $9$ mA.
:::

#### Exercice Calculer une résistance {Échauffement}
Calculer la résistance.
1. $U = 6$ V et $I = 0{,}25$ A
2. $U = 9$ V et $I = 45$ mA
3. $U = 230$ V et $I = 5$ A

::: corrige
1. $R = \dfrac{6}{0{,}25} = 24$ : $24$ Ω.
2. $45$ mA, c’est $0{,}045$ A. $R = \dfrac{9}{0{,}045} = 200$ : $200$ Ω.
3. $R = \dfrac{230}{5} = 46$ : $46$ Ω.
:::

#### Exercice Compléter un tableau
Le tableau concerne le même conducteur ohmique. Le compléter.

| $U$ (V) | $2$ | $5$ | … | $12$ |
|---|---|---|---|---|
| $I$ (A) | … | $0{,}1$ | $0{,}16$ | … |

::: corrige
On calcule d’abord la résistance : $R = \dfrac{5}{0{,}1} = 50$, soit $50$ Ω.

- Pour $2$ V : $I = \dfrac{2}{50} = 0{,}04$, soit $0{,}04$ A.
- Pour $0{,}16$ A : $U = 50 \times 0{,}16 = 8$, soit $8$ V.
- Pour $12$ V : $I = \dfrac{12}{50} = 0{,}24$, soit $0{,}24$ A.
:::

### Niveau 3 · La caractéristique

#### Exercice Lire un graphique {Échauffement}
Voici les caractéristiques de deux conducteurs ohmiques A et B.

<figure class="fig"><svg viewBox="0 0 400 274" width="400" height="274" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="250.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="102.0" y1="34.0" x2="102.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="102.0" y="250.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,02</text><line x1="170.0" y1="34.0" x2="170.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="170.0" y="250.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,04</text><line x1="238.0" y1="34.0" x2="238.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="238.0" y="250.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,06</text><line x1="306.0" y1="34.0" x2="306.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="306.0" y="250.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,08</text><line x1="374.0" y1="34.0" x2="374.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="374.0" y="250.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,1</text><line x1="34.0" y1="234.0" x2="374.0" y2="234.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="238.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="200.7" x2="374.0" y2="200.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="204.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="167.3" x2="374.0" y2="167.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="171.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="134.0" x2="374.0" y2="134.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="138.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="100.7" x2="374.0" y2="100.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="104.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">8</text><line x1="34.0" y1="67.3" x2="374.0" y2="67.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="71.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">10</text><line x1="34.0" y1="34.0" x2="374.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">12</text><line x1="34.0" y1="234.0" x2="385.0" y2="234.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="388.0,234.0 381.6,231.1 381.6,236.9" fill="#0A0F1F"/><line x1="34.0" y1="234.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">U (V)</text><text x="384.0" y="267.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">I (A)</text><path d="M34.0 234.0L374.0 34.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="370.0" y="25.0" fill="#2F5BFF" font-size="12.5" text-anchor="end" font-weight="700">A</text><path d="M34.0 234.0L374.0 167.3" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="370.0" y="158.3" fill="#FF5A4E" font-size="12.5" text-anchor="end" font-weight="700">B</text></svg></figure>


1. Lire la tension aux bornes de chacun pour $I = 0{,}1$ A.
2. Calculer la résistance de A et celle de B.
3. On applique la même tension aux deux. Lequel est traversé par le courant le plus intense ? Justifier.

::: corrige
1. A : $12$ V. B : $4$ V.
2. A : $\dfrac{12}{0{,}1} = 120$, soit $120$ Ω. B : $\dfrac{4}{0{,}1} = 40$, soit $40$ Ω.
3. **B** : sa résistance est plus petite.
:::

#### Exercice Exploiter des mesures
Une élève relève la tension et l’intensité pour un conducteur ohmique.

| $U$ (V) | $0$ | $1{,}5$ | $3$ | $4{,}5$ | $6$ |
|---|---|---|---|---|---|
| $I$ (mA) | $0$ | $15$ | $30$ | $45$ | $60$ |

1. La tension est-elle proportionnelle à l’intensité ? Justifier.
2. Calculer la résistance.
3. Quelle serait l’intensité pour $8$ V ?
4. Dessiner le schéma du montage qui a permis ces mesures (générateur G réglable).

::: corrige
1. Oui : on passe toujours de $U$ à $I$ en multipliant par $10$.
2. $6$ V correspond à $0{,}06$ A. $R = \dfrac{6}{0{,}06} = 100$ : $100$ Ω.
3. $I = \dfrac{8}{100} = 0{,}08$ : $0{,}08$ A, soit $80$ mA.
4. Le schéma :

   <figure class="fig"><svg viewBox="0 0 328 176" width="328" height="176" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="294.0" y1="34.0" x2="294.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="106.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="120.7" cy="34.0" r="14.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="120.7" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><line x1="134.7" y1="34.0" x2="194.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="207.3" cy="34.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="207.3" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><line x1="220.3" y1="34.0" x2="294.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="145.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="145.0" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="164.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R</text><line x1="183.0" y1="100.0" x2="294.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M134.0 100V140H151.0M177.0 140H194.0V100" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="164.0" cy="140.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="164.0" y="145.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="134.0" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="194.0" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg></figure>

:::

#### Exercice Ohmique ou non ?
On mesure la tension et l’intensité pour une lampe à filament.

| $U$ (V) | $1$ | $2$ | $4$ | $6$ |
|---|---|---|---|---|
| $I$ (A) | $0{,}1$ | $0{,}16$ | $0{,}25$ | $0{,}3$ |

1. Calculer $\dfrac{U}{I}$ pour chaque mesure.
2. La lampe est-elle un conducteur ohmique ? Justifier.
3. Le filament chauffe quand l’intensité augmente. Que devient sa résistance ?

::: corrige
1. $\dfrac{1}{0{,}1} = 10$ ; $\dfrac{2}{0{,}16} = 12{,}5$ ; $\dfrac{4}{0{,}25} = 16$ ; $\dfrac{6}{0{,}3} = 20$ (en Ω).
2. Non : le quotient n’est pas constant, la tension n’est pas proportionnelle à l’intensité.
3. Elle augmente.
:::

### Niveau 4 · Problèmes

#### Exercice Protéger une DEL
Une DEL fonctionne normalement avec une tension de $2$ V et une intensité de $20$ mA. On l’alimente avec une pile de $9$ V. On ajoute une résistance R en série.
1. Quelle doit être la tension aux bornes de la résistance ? Quelle loi utilise-t-on ?
2. Quelle intensité traverse la résistance ? Justifier.
3. Calculer la valeur de R.
4. On dispose de résistances de $100$ Ω, $390$ Ω et $1\,000$ Ω. Laquelle choisir pour que l’intensité soit proche de $20$ mA sans la dépasser ?

::: corrige
1. $9 - 2 = 7$ : $7$ V. Loi d’additivité des tensions dans un circuit en série.
2. $20$ mA : en série, l’intensité est la même partout.
3. $20$ mA, c’est $0{,}02$ A. $R = \dfrac{7}{0{,}02} = 350$ : $350$ Ω.
4. Celle de $390$ Ω : elle est un peu plus grande que $350$ Ω, donc l’intensité est un peu plus petite que $20$ mA.
:::

#### Exercice La salle de bains
Au-delà de $30$ mA, un courant qui traverse le corps peut tuer. La résistance du corps est environ $5\,000$ Ω avec la peau sèche et $1\,000$ Ω avec la peau mouillée.
1. Une personne à la peau sèche touche un fil à $230$ V. Quelle intensité la traverse ? Donner le résultat en mA.
2. Même question avec la peau mouillée.
3. Dans les deux cas, le courant est-il dangereux ?
4. Avec la peau mouillée, à partir de quelle tension atteint-on $30$ mA ?

::: corrige
1. $I = \dfrac{230}{5\,000} = 0{,}046$ : $46$ mA.
2. $I = \dfrac{230}{1\,000} = 0{,}23$ : $230$ mA.
3. Oui, dans les deux cas : $46 > 30$ et $230 > 30$.
4. $U = 1\,000 \times 0{,}03 = 30$ : $30$ V.
:::

#### Exercice Deux résistances en série
On étudie le circuit suivant.

<figure class="fig"><svg viewBox="0 0 358 136" width="358" height="136" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="324.0" y1="34.0" x2="324.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="174.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="174.0" y1="19.0" x2="174.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="184.0" y1="26.0" x2="184.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="164.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="194.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="184.0" y1="34.0" x2="324.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="111.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="111.7" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="130.7" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₁</text><line x1="149.7" y1="100.0" x2="208.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="208.3" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="227.3" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₂</text><line x1="246.3" y1="100.0" x2="324.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/></svg></figure>


La tension de la pile est $12$ V. $R_{1} = 100$ Ω. On mesure $4$ V aux bornes de $R_{1}$.
1. Calculer l’intensité dans $R_{1}$.
2. Quelle intensité traverse $R_{2}$ ?
3. Calculer la tension aux bornes de $R_{2}$.
4. En déduire la valeur de $R_{2}$.

::: corrige
1. $I = \dfrac{4}{100} = 0{,}04$ : $0{,}04$ A, soit $40$ mA.
2. $0{,}04$ A : même intensité partout en série.
3. $12 - 4 = 8$ : $8$ V.
4. $R_{2} = \dfrac{8}{0{,}04} = 200$ : $200$ Ω.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Énoncer la loi d’Ohm. Préciser les unités.
2. Un conducteur ohmique de $330$ Ω est traversé par un courant de $20$ mA. Calculer la tension à ses bornes.
3. On applique $9{,}9$ V à ce conducteur ohmique. Calculer l’intensité.
4. Quelle est l’allure de sa caractéristique ?
5. Avec quel appareil peut-on vérifier la valeur de sa résistance ?

::: corrige
1. $U = R \times I$, avec $U$ en volts, $R$ en ohms et $I$ en ampères.
2. $20$ mA, c’est $0{,}02$ A. $330 \times 0{,}02 = 6{,}6$ : $6{,}6$ V.
3. $\dfrac{9{,}9}{330} = 0{,}03$ : $0{,}03$ A, soit $30$ mA.
4. Une droite qui passe par l’origine.
5. Avec un ohmmètre.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Un grille-pain contient un fil chauffant de résistance $46$ Ω. Il est branché sur le secteur ($230$ V).
1. Calculer l’intensité qui traverse le fil chauffant.
2. En quelle forme d’énergie l’énergie électrique est-elle convertie ? Quel est le nom de cet effet ?
3. Le grille-pain et une bouilloire ($9$ A) sont branchés sur la même multiprise, qui supporte $16$ A. Est-ce sans danger ?
4. Dans un pays où la tension du secteur est $115$ V, quelle intensité traverserait ce fil ? Le pain grillerait-il aussi vite ?

::: corrige
1. $I = \dfrac{230}{46} = 5$ : $5$ A.
2. En énergie thermique : c’est l’effet Joule.
3. $5 + 9 = 14$ : $14$ A. Oui, car $14 < 16$.
4. $I = \dfrac{115}{46} = 2{,}5$ : $2{,}5$ A. Non : le courant est plus faible, le fil chaufferait beaucoup moins.
:::

#### Exercice Défi : deux branches {Approfondissement}
Une pile de $6$ V alimente en dérivation deux conducteurs ohmiques : $R_{1} = 30$ Ω et $R_{2} = 60$ Ω.
1. Quelle est la tension aux bornes de chacun ?
2. Calculer l’intensité dans chacun.
3. Calculer l’intensité fournie par la pile.
4. On veut remplacer les deux conducteurs ohmiques par un seul, sans changer l’intensité fournie par la pile. Quelle doit être sa résistance ? Que remarque-t-on ?

::: corrige
1. $6$ V : en dérivation, la tension est la même.
2. $I_{1} = \dfrac{6}{30} = 0{,}2$, soit $0{,}2$ A. $I_{2} = \dfrac{6}{60} = 0{,}1$, soit $0{,}1$ A.
3. $0{,}2 + 0{,}1 = 0{,}3$ : $0{,}3$ A.
4. $R = \dfrac{6}{0{,}3} = 20$ : $20$ Ω. Elle est plus petite que chacune des deux résistances.
:::
