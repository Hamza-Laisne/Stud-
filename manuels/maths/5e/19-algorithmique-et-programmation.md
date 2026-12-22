---
titre: Algorithmique et programmation
niveau: 5e
matiere: maths
numero: 19
objectifs: Lire et écrire une suite d’instructions | Identifier les entrées et les sorties d’un programme | Traduire une formule en blocs | Prévoir le résultat d’un programme | Utiliser une boucle « répéter »
---

## Le cours

### 1. Algorithme et programme

::: def
- Un **algorithme** est une suite d’instructions à exécuter dans l’ordre pour obtenir un résultat. Une recette de cuisine ou un programme de calcul en sont des exemples.
- Un **programme** est un algorithme écrit dans un langage que l’ordinateur comprend. Au collège, on utilise souvent un langage **par blocs**, comme Scratch.
:::

::: prop
L’ordinateur exécute les blocs **un par un, de haut en bas**. Changer l’ordre des blocs peut changer le résultat.
:::

### 2. Entrées et sorties

::: def
- Une **entrée** est une information donnée au programme (par exemple, un nombre tapé au clavier).
- Une **sortie** est un résultat fourni par le programme (par exemple, un message affiché).
:::

::: exemple
<figure class="fig"><svg viewBox="0 0 335 96" width="335" height="96" font-family="Inter"><rect x="6" y="6" width="153" height="27" rx="11" fill="#FFBF00" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="600">quand ⚑ est cliqué</text><rect x="6" y="34" width="321" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander  Longueur du côté ?  et attendre</text><rect x="6" y="62" width="175" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire  ( 4 * réponse )</text></svg></figure>

- **Entrée** : le nombre tapé, conservé dans le bloc « réponse ».
- **Sortie** : le nombre $4 \times \text{réponse}$, affiché par le lutin.

Si l’on tape $7$, le programme affiche $28$. Il calcule le périmètre d’un carré.
:::

### 3. Écrire une formule en blocs

::: prop
En informatique, les opérations s’écrivent avec des signes particuliers :

| En maths | $+$ | $-$ | $\times$ | $\div$ |
|---|---|---|---|---|
| En informatique | `+` | `-` | `*` | `/` |

Chaque bloc d’opération joue le rôle d’une **parenthèse** : on calcule d’abord ce qui est à l’intérieur.
:::

::: exemple
- $2 \times (x + 3)$ s’écrit `( 2 * ( x + 3 ) )`.
- $2 \times x + 3$ s’écrit `( ( 2 * x ) + 3 )`.
- L’aire d’un triangle s’écrit `( ( base * hauteur ) / 2 )`.
:::

### 4. La boucle « répéter »

::: def
Une **boucle** permet de répéter une suite d’instructions un nombre précis de fois. Seules les instructions placées **à l’intérieur** du bloc « répéter » sont répétées.
:::

::: exemple
Pour tracer un carré de côté $80$, on répète $4$ fois « avancer, tourner » au lieu d’écrire huit blocs :

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 240 169" width="240" height="169" font-family="Inter"><rect x="6" y="6" width="153" height="27" rx="11" fill="#FFBF00" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="600">quand ⚑ est cliqué</text><rect x="6" y="34" width="226" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">stylo en position d’écriture</text><path d="M6 66q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v56h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 4 fois</text><rect x="20" y="90" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 80 pas</text><rect x="20" y="118" width="183" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner ↻ de 90 degrés</text></svg></figure><figure class="fig"><svg viewBox="0 0 120 120" width="120" height="120" font-family="Inter"><rect x="20" y="20" width="80" height="80" fill="none" stroke="#2F5BFF" stroke-width="3"/><path d="M50 14l12 6l-12 6z" fill="#FF5A4E"/><circle cx="20" cy="20" r="4" fill="#0A0F1F"/></svg><figcaption>Le tracé obtenu</figcaption></figure></div>

:::

::: prop Polygones réguliers
Pour tracer un polygone régulier, le lutin fait un tour complet : il tourne en tout de $360°$. L’angle à programmer est donc $360 \div \text{nombre de côtés}$.
- Triangle équilatéral : $360 \div 3 = 120$.
- Hexagone régulier : $360 \div 6 = 60$.
:::

::: attention
L’angle programmé est l’angle dont le lutin **tourne**, pas l’angle de la figure. Pour un triangle équilatéral, on programme $120°$, alors que les angles du triangle mesurent $60°$.
:::

### 5. Prévoir et corriger

::: methode
Avant de lancer un programme, on l’exécute **à la main** : on suit les blocs un par un et on note ce qui change. Si le résultat ne correspond pas à ce que l’on attendait, on cherche le premier bloc où les deux diffèrent.
:::

## Exercices

### Niveau 1 · Suivre des instructions

#### Exercice {Échauffement}
Un robot est sur la case de départ, tourné vers la **droite**. Il exécute : avancer de $3$ cases ; tourner d’un quart de tour à gauche ; avancer de $2$ cases ; tourner d’un quart de tour à gauche ; avancer de $1$ case.
1. Dans quelle direction est-il tourné à la fin ?
2. Où se trouve-t-il par rapport au départ ?

::: corrige
1. Il est tourné vers la **gauche** (droite, puis haut, puis gauche).
2. Il a avancé de $3$ cases à droite, $2$ vers le haut, puis $1$ à gauche : il est à $2$ cases à droite et $2$ cases au-dessus du départ.
:::

#### Exercice Entrées et sorties
Pour chaque programme, donner la ou les entrées et la sortie.
1. Un programme demande un prix et un pourcentage de réduction, puis affiche le nouveau prix.
2. Un programme demande une température en degrés Celsius et l’affiche en degrés Fahrenheit.
3. Un programme demande le rayon d’un disque et affiche son aire.

::: corrige
1. Entrées : le prix et le pourcentage. Sortie : le nouveau prix.
2. Entrée : la température en °C. Sortie : la température en °F.
3. Entrée : le rayon. Sortie : l’aire.
:::

#### Exercice Que fait ce programme ?
<figure class="fig"><svg viewBox="0 0 335 96" width="335" height="96" font-family="Inter"><rect x="6" y="6" width="153" height="27" rx="11" fill="#FFBF00" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="600">quand ⚑ est cliqué</text><rect x="6" y="34" width="321" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander  Choisis un nombre.  et attendre</text><rect x="6" y="62" width="234" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire  ( ( réponse * 3 ) + 5 )</text></svg></figure>

1. Qu’affiche-t-il si l’on tape $4$ ? et $10$ ?
2. On a obtenu $26$. Quel nombre avait-on tapé ?

::: corrige
1. $4 \times 3 + 5 = 17$ ; $10 \times 3 + 5 = 35$.
2. On remonte les calculs : $26 - 5 = 21$ et $21 \div 3 = 7$. On avait tapé $7$.
:::

### Niveau 2 · Formules en blocs

#### Exercice {Échauffement}
Calculer la valeur de chaque expression pour $x = 5$.
1. `( ( 3 * x ) + 2 )`
2. `( 3 * ( x + 2 ) )`
3. `( ( x * x ) - 1 )`
4. `( ( x + 7 ) / 4 )`

::: corrige
1. $3 \times 5 + 2 = 17$
2. $3 \times (5 + 2) = 21$
3. $5 \times 5 - 1 = 24$
4. $(5 + 7) \div 4 = 3$
:::

#### Exercice Traduire
Écrire chaque formule sous forme d’expression informatique.
1. $4x - 7$
2. $5(x - 2)$
3. Le périmètre d’un rectangle : $2 \times (\text{longueur} + \text{largeur})$
4. La moyenne de trois nombres $a$, $b$ et $c$

::: corrige
1. `( ( 4 * x ) - 7 )`
2. `( 5 * ( x - 2 ) )`
3. `( 2 * ( longueur + largeur ) )`
4. `( ( ( a + b ) + c ) / 3 )`
:::

#### Exercice Trouver l’erreur
Sami veut calculer la moyenne de deux nombres $a$ et $b$. Il écrit `( a + ( b / 2 ) )`. Tester avec $a = 10$ et $b = 14$, puis corriger.

::: corrige
Son programme calcule $10 + 14 \div 2 = 17$, alors que la moyenne est $(10 + 14) \div 2 = 12$. Il divise seulement $b$ par $2$. Il faut d’abord faire la somme : `( ( a + b ) / 2 )`.
:::

#### Exercice Programme de calcul
Voici un programme de calcul : « choisir un nombre ; soustraire $4$ ; multiplier par $6$ ».
1. Compléter le dernier bloc : dire `( … * … )`.
2. Que s’affiche-t-il si l’on tape $9$ ? et $4{,}5$ ?

::: corrige
1. dire `( ( réponse - 4 ) * 6 )`
2. $(9 - 4) \times 6 = 30$ ; $(4{,}5 - 4) \times 6 = 0{,}5 \times 6 = 3$.
:::

### Niveau 3 · Les boucles

#### Exercice {Échauffement}
Quelle figure chaque programme trace-t-il ? Quel est son périmètre, en pas ?

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 218 113" width="218" height="113" font-family="Inter"><path d="M6 10q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v56h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 3 fois</text><rect x="20" y="34" width="153" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 100 pas</text><rect x="20" y="62" width="190" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner ↻ de 120 degrés</text></svg><figcaption>Programme A</figcaption></figure><figure class="fig"><svg viewBox="0 0 211 113" width="211" height="113" font-family="Inter"><path d="M6 10q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v56h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 6 fois</text><rect x="20" y="34" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 50 pas</text><rect x="20" y="62" width="183" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner ↻ de 60 degrés</text></svg><figcaption>Programme B</figcaption></figure></div>


::: corrige
- **A** : un triangle équilatéral de côté $100$ ; périmètre $3 \times 100 = 300$ pas.
- **B** : un hexagone régulier de côté $50$ ; périmètre $6 \times 50 = 300$ pas.
:::

#### Exercice Modifier un programme
On part du programme qui trace un carré de côté $80$. Que faut-il modifier pour tracer :
1. un carré de côté $120$ ?
2. un pentagone régulier de côté $80$ ?
3. un octogone régulier ($8$ côtés) de côté $40$ ?

::: corrige
1. Remplacer « avancer de $80$ » par « avancer de $120$ ».
2. Répéter $5$ fois et tourner de $360 \div 5 = 72$ degrés.
3. Répéter $8$ fois, avancer de $40$ et tourner de $360 \div 8 = 45$ degrés.
:::

#### Exercice Le rectangle
Écrire, avec une boucle, un programme qui trace un rectangle de $150$ pas sur $60$ pas.

::: corrige
On répète $2$ fois la suite « longueur, quart de tour, largeur, quart de tour ».

<figure class="fig"><svg viewBox="0 0 240 225" width="240" height="225" font-family="Inter"><rect x="6" y="6" width="153" height="27" rx="11" fill="#FFBF00" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="600">quand ⚑ est cliqué</text><rect x="6" y="34" width="226" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">stylo en position d’écriture</text><path d="M6 66q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v112h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 2 fois</text><rect x="20" y="90" width="153" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 150 pas</text><rect x="20" y="118" width="183" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner ↻ de 90 degrés</text><rect x="20" y="146" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="164.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 60 pas</text><rect x="20" y="174" width="183" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="192.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner ↻ de 90 degrés</text></svg></figure>

:::

#### Exercice Dedans ou dehors ?
Combien de fois le lutin dit-il « Bravo » dans chaque programme ?

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 174 113" width="174" height="113" font-family="Inter"><path d="M6 10q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v56h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 5 fois</text><rect x="20" y="34" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 10 pas</text><rect x="20" y="62" width="102" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire  Bravo</text></svg><figcaption>Programme A</figcaption></figure><figure class="fig"><svg viewBox="0 0 174 113" width="174" height="113" font-family="Inter"><path d="M6 10q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v28h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 5 fois</text><rect x="20" y="34" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 10 pas</text><rect x="6" y="79" width="102" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="97.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire  Bravo</text></svg><figcaption>Programme B</figcaption></figure></div>


::: corrige
- **A** : $5$ fois, car le bloc « dire » est à l’intérieur de la boucle.
- **B** : $1$ fois, car il est placé après la boucle.
:::

### Niveau 4 · Comme au contrôle

#### Exercice L’escalier {Contrôle}
<figure class="fig"><svg viewBox="0 0 240 225" width="240" height="225" font-family="Inter"><rect x="6" y="6" width="153" height="27" rx="11" fill="#FFBF00" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="600">quand ⚑ est cliqué</text><rect x="6" y="34" width="226" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">stylo en position d’écriture</text><path d="M6 66q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v112h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 4 fois</text><rect x="20" y="90" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 30 pas</text><rect x="20" y="118" width="183" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner ↺ de 90 degrés</text><rect x="20" y="146" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="164.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 20 pas</text><rect x="20" y="174" width="183" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="192.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner ↻ de 90 degrés</text></svg></figure>

Au départ, le lutin est tourné vers la droite. ↺ signifie « vers la gauche » et ↻ « vers la droite ».
1. Dessiner le tracé obtenu ($1$ cm pour $20$ pas).
2. De combien de pas le lutin s’est-il déplacé vers la droite ? vers le haut ?
3. Quelle est la longueur totale du tracé ?
4. Que faut-il modifier pour obtenir un escalier de $10$ marches ?

::: corrige
1. On obtient un escalier de $4$ marches : chaque marche est un trait horizontal de $1{,}5$ cm suivi d’un trait vertical de $1$ cm.

<figure class="fig"><svg viewBox="0 0 170 110" width="170" height="110" font-family="Inter"><polyline points="16,96 46,96 46,76 76,76 76,56 106,56 106,36 136,36 136,16" fill="none" stroke="#2F5BFF" stroke-width="3" stroke-linejoin="round"/><circle cx="16" cy="96" r="4" fill="#0A0F1F"/></svg></figure>


2. Vers la droite : $4 \times 30 = 120$ pas. Vers le haut : $4 \times 20 = 80$ pas.
3. $120 + 80 = 200$ pas.
4. Remplacer « répéter $4$ fois » par « répéter $10$ fois ».
:::

#### Exercice Le tarif {Contrôle}
Un parc de loisirs fait payer $12$ € l’entrée, plus $3$ € par attraction.

<figure class="fig"><svg viewBox="0 0 372 96" width="372" height="96" font-family="Inter"><rect x="6" y="6" width="153" height="27" rx="11" fill="#FFBF00" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="600">quand ⚑ est cliqué</text><rect x="6" y="34" width="358" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander  Combien d’attractions ?  et attendre</text><rect x="6" y="62" width="241" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire  ( 12 + ( 3 * réponse ) )</text></svg></figure>

1. Quelle est l’entrée du programme ? Quelle est la sortie ?
2. Qu’affiche-t-il pour $5$ attractions ?
3. Le prix d’entrée passe à $15$ € et une attraction coûte maintenant $2{,}50$ €. Écrire la nouvelle expression.
4. Avec le nouveau tarif, combien paie-t-on pour $5$ attractions ?

::: corrige
1. Entrée : le nombre d’attractions. Sortie : le prix à payer, en euros.
2. $12 + 3 \times 5 = 27$.
3. `( 15 + ( 2.5 * réponse ) )` (dans un programme, la virgule s’écrit avec un point).
4. $15 + 2{,}5 \times 5 = 27{,}5$, soit $27{,}50$ €.
:::

#### Exercice Défi
Un lutin exécute « répéter … fois : avancer de $60$ pas, tourner de $40$ degrés ».
1. Combien de fois faut-il répéter pour que la figure se referme ?
2. Quelle figure obtient-on ? Quel est son périmètre ?

::: corrige
1. Il doit tourner de $360°$ en tout : $360 \div 40 = 9$ fois.
2. Un polygone régulier à $9$ côtés (un ennéagone). Son périmètre est $9 \times 60 = 540$ pas.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Prévoir le résultat 1
Calculer la valeur de chaque expression pour $x = 4$ et $y = 10$.
1. `( x * y )`
2. `( ( 2 * x ) + y )`
3. `( 2 * ( x + y ) )`
4. `( ( y - x ) * 3 )`
5. `( ( y * y ) / x )`
6. `( ( x * x ) - y )`

::: corrige
1. $4 \times 10 = 40$
2. $2 \times 4 + 10 = 18$
3. $2 \times (4 + 10) = 28$
4. $(10 - 4) \times 3 = 18$
5. $10 \times 10 \div 4 = 25$
6. $4 \times 4 - 10 = 6$
:::

#### Exercice Prévoir le résultat 2
Le score vaut $0$ au départ. Que vaut-il après chaque programme ?
1. Répéter $6$ fois : ajouter $5$ au score.
2. Ajouter $10$ au score, puis répéter $4$ fois : ajouter $-3$ au score.
3. Répéter $3$ fois : ajouter $7$ au score, ajouter $-2$ au score.

::: corrige
1. $6 \times 5 = 30$
2. $10 - 4 \times 3 = -2$
3. À chaque tour, le score augmente de $7 - 2 = 5$ : $3 \times 5 = 15$.
:::

#### Exercice Polygones réguliers
Compléter le tableau des programmes « répéter … fois : avancer, tourner de … degrés ».

| Nombre de côtés | $3$ | $4$ | $5$ | $6$ | $8$ | $10$ | $12$ |
|---|---|---|---|---|---|---|---|
| Angle (degrés) | | | | | | | |

::: corrige
| Nombre de côtés | $3$ | $4$ | $5$ | $6$ | $8$ | $10$ | $12$ |
|---|---|---|---|---|---|---|---|
| Angle (degrés) | $120$ | $90$ | $72$ | $60$ | $45$ | $36$ | $30$ |
:::
