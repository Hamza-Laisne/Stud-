---
titre: Pensée informatique
niveau: 6e
matiere: maths
numero: 20
objectifs: Identifier une instruction | Exécuter un programme de calcul | Écrire une séquence de déplacements | Repérer et utiliser une répétition
---

## Le cours

### 1. Instructions et programmes

::: def
- Une **instruction** est un ordre simple et précis : « avancer de $1$ case », « tourner à droite », « ajouter $3$ »…
- Un **programme** (ou **algorithme**) est une **suite d’instructions** effectuées **dans l’ordre**, l’une après l’autre.
:::

::: attention
L’ordre des instructions compte : « multiplier par $2$ puis ajouter $1$ » ne donne pas le même résultat que « ajouter $1$ puis multiplier par $2$ ».
:::

### 2. Les programmes de calcul

::: exemple
Programme :
1. Choisir un nombre.
2. Le multiplier par $2$.
3. Ajouter $1$ au résultat.
4. Multiplier par $3$ le nouveau résultat.

Avec $5$ en entrée : $5 \to 10 \to 11 \to 33$. Le programme donne $33$ en sortie.
:::

::: methode Exécuter un programme de calcul
On écrit chaque étape sur une ligne, en notant le résultat intermédiaire. On peut aussi l’écrire en une seule ligne : $(5 \times 2 + 1) \times 3 = 33$.
:::

::: methode Remonter un programme
Pour retrouver le nombre de départ à partir du résultat, on fait les **opérations contraires** dans l’**ordre inverse** : si on a obtenu $33$, on divise par $3$ ($11$), on enlève $1$ ($10$), on divise par $2$ ($5$).
:::

### 3. Se déplacer sur une grille

::: def
Sur une grille, un personnage peut recevoir les instructions : **avancer** (d’une case, dans la direction où il regarde), **tourner à gauche**, **tourner à droite** (sur place, d’un quart de tour).
:::

<figure class="fig"><svg viewBox="0 0 200 140" width="200" height="140"><g stroke="#C9CDD6" stroke-width="1"><line x1="10" y1="10" x2="190" y2="10"/><line x1="10" y1="40" x2="190" y2="40"/><line x1="10" y1="70" x2="190" y2="70"/><line x1="10" y1="100" x2="190" y2="100"/><line x1="10" y1="130" x2="190" y2="130"/><line x1="10" y1="10" x2="10" y2="130"/><line x1="40" y1="10" x2="40" y2="130"/><line x1="70" y1="10" x2="70" y2="130"/><line x1="100" y1="10" x2="100" y2="130"/><line x1="130" y1="10" x2="130" y2="130"/><line x1="160" y1="10" x2="160" y2="130"/><line x1="190" y1="10" x2="190" y2="130"/></g><polyline points="25,115 25,55 115,55 115,25" fill="none" stroke="#E5484D" stroke-width="3"/><circle cx="25" cy="115" r="8" fill="#2F5BFF"/><path d="M25 106 L20 113 L30 113 Z" fill="#fff"/><rect x="105" y="15" width="20" height="20" fill="#FFC531" stroke="#0A0F1F"/></svg><figcaption>Le personnage bleu regarde vers le haut. Trajet : avancer de $2$, tourner à droite, avancer de $3$, tourner à gauche, avancer de $1$.</figcaption></figure>

### 4. Les répétitions (boucles)

::: def Boucle
Quand une même suite d’instructions doit être faite plusieurs fois, on utilise une **répétition** (ou **boucle**) : « **répéter $4$ fois** : avancer de $5$ cm, tourner à droite ». Cela rend le programme plus court.
:::

::: exemple Tracer un carré
**Répéter $4$ fois :**
- avancer de $5$ cm ;
- tourner de $90°$ à droite.

Pour un triangle équilatéral : **répéter $3$ fois** : avancer de $5$ cm, tourner de $120°$.
:::

::: attention Pourquoi $120°$ et pas $60°$ ?
Le crayon tourne de l’angle **extérieur** : à chaque sommet, il fait demi-tour moins l’angle du triangle, soit $180° - 60° = 120°$. Après $3$ sommets, il a fait un tour complet : $3 \times 120° = 360°$.
:::

## Exercices

### Niveau 1 · Programmes de calcul

#### Exercice {Échauffement}
Programme A : choisir un nombre ; ajouter $4$ ; multiplier par $3$.
Calculer le résultat avec :
1. $2$
2. $0$
3. $10$
4. $1{,}5$

::: corrige
1. $(2 + 4) \times 3 = 18$
2. $(0 + 4) \times 3 = 12$
3. $(10 + 4) \times 3 = 42$
4. $(1{,}5 + 4) \times 3 = 16{,}5$
:::

#### Exercice L’ordre compte
Programme B : choisir un nombre ; multiplier par $3$ ; ajouter $4$.
1. Calculer le résultat avec $2$, puis avec $10$.
2. Comparer avec le programme A de l’exercice précédent. Les deux programmes donnent-ils le même résultat ?

::: corrige
1. $2 \times 3 + 4 = 10$ ; $10 \times 3 + 4 = 34$.
2. Non : avec $2$, A donne $18$ et B donne $10$. L’ordre des instructions change le résultat.
:::

#### Exercice Remonter le programme
Avec le programme : « choisir un nombre ; multiplier par $2$ ; ajouter $1$ ; multiplier par $3$ », Léo obtient $45$. Quel nombre avait-il choisi ?

::: corrige
$45 \div 3 = 15$ ; $15 - 1 = 14$ ; $14 \div 2 = 7$. Il avait choisi $7$. Vérification : $(7 \times 2 + 1) \times 3 = 45$ ✓.
:::

#### Exercice Écrire le programme
Écrire un programme de calcul avec les cartes « ajouter $1$ », « multiplier par $2$ », « multiplier par $3$ » (chacune une seule fois) qui transforme $4$ en :
1. $30$
2. $27$
3. $25$

::: corrige
1. Ajouter $1$, multiplier par $2$, multiplier par $3$ : $4 + 1 = 5$ ; $5 \times 2 = 10$ ; $10 \times 3 = 30$ ✓.
2. Multiplier par $2$, ajouter $1$, multiplier par $3$ : $4 \times 2 = 8$ ; $8 + 1 = 9$ ; $9 \times 3 = 27$ ✓.
3. Multiplier par $2$, multiplier par $3$, ajouter $1$ : $4 \times 2 = 8$ ; $8 \times 3 = 24$ ; $24 + 1 = 25$ ✓.
:::

#### Exercice Le nombre magique {Approfondissement}
Programme : choisir un nombre ; ajouter $5$ ; multiplier par $2$ ; soustraire $10$ ; diviser par $2$.
1. Tester avec $3$, $8$ et $20$.
2. Que remarque-t-on ?

::: corrige
1. $3 \to 8 \to 16 \to 6 \to 3$ ; $8 \to 13 \to 26 \to 16 \to 8$ ; $20 \to 25 \to 50 \to 40 \to 20$.
2. On retrouve toujours le nombre de départ.
:::

### Niveau 2 · Déplacements

#### Exercice {Échauffement}
Un robot est sur une grille et regarde vers le **haut**. Il exécute : avancer de $3$ ; tourner à droite ; avancer de $2$ ; tourner à droite ; avancer de $3$.
1. Dans quelle direction regarde-t-il à la fin ?
2. Où est-il par rapport à son point de départ ?

::: corrige
1. Vers le bas.
2. Il est revenu à la hauteur de départ, $2$ cases à droite de son point de départ.
:::

#### Exercice Écrire le trajet
Le robot regarde vers la droite. Il doit aller $4$ cases à droite puis $2$ cases vers le haut. Écrire le programme.

::: corrige
Avancer de $4$ ; tourner à gauche ; avancer de $2$.
:::

#### Exercice Le bus
Un bus part de la gare et va vers le nord. Il fait : aller jusqu’à la mairie (au nord) ; tourner vers l’est ; aller jusqu’au stade ; tourner vers le sud ; aller jusqu’à l’école. Écrire ce trajet avec les instructions « Aller à … » et « Tourner vers … ».

::: corrige
Aller à la mairie ; tourner vers l’est ; aller au stade ; tourner vers le sud ; aller à l’école.
:::

#### Exercice La somme des cases
Sur cette grille, le robot part de la case en haut à gauche (valeur $3$) et regarde vers la droite. Il additionne les nombres de toutes les cases où il passe, y compris celle de départ.

| $3$ | $5$ | $2$ |
|---|---|---|
| $1$ | $4$ | $6$ |
| $7$ | $2$ | $8$ |

Programme : avancer de $1$ ; tourner à droite ; avancer de $2$ ; tourner à gauche ; avancer de $1$.
1. Par quelles cases passe-t-il ?
2. Quelle somme obtient-il ?

::: corrige
1. $3$ (départ) ; $5$ ; puis vers le bas : $4$, $2$ ; puis vers la droite : $8$.
2. $3 + 5 + 4 + 2 + 8 = 22$.
:::

### Niveau 3 · Répétitions

#### Exercice {Échauffement}
Quelle figure trace chaque programme ?
1. Répéter $4$ fois : avancer de $3$ cm, tourner de $90°$.
2. Répéter $3$ fois : avancer de $4$ cm, tourner de $120°$.
3. Répéter $2$ fois : avancer de $6$ cm, tourner de $90°$, avancer de $2$ cm, tourner de $90°$.

::: corrige
1. Un carré de $3$ cm de côté.
2. Un triangle équilatéral de $4$ cm de côté.
3. Un rectangle de $6$ cm sur $2$ cm.
:::

#### Exercice Raccourcir un programme
Réécrire ce programme avec une répétition :
« avancer de $2$ ; tourner à gauche ; avancer de $2$ ; tourner à gauche ; avancer de $2$ ; tourner à gauche ; avancer de $2$ ; tourner à gauche ».

::: corrige
Répéter $4$ fois : avancer de $2$, tourner à gauche.
:::

#### Exercice L’hexagone {Approfondissement}
On veut tracer un hexagone régulier ($6$ côtés égaux et $6$ angles égaux) de côté $3$ cm. De quel angle le crayon doit-il tourner à chaque sommet ? Écrire le programme.

::: corrige
Après $6$ sommets, le crayon a fait un tour complet : $360 \div 6 = 60°$. Programme : répéter $6$ fois : avancer de $3$ cm, tourner de $60°$.
:::

#### Exercice L’escalier
Écrire un programme court qui fait monter un robot de $4$ marches, chaque marche étant « avancer de $1$, tourner à gauche, avancer de $1$, tourner à droite ».

::: corrige
Répéter $4$ fois : avancer de $1$, tourner à gauche, avancer de $1$, tourner à droite.
:::

### Niveau 4 · Comme au contrôle

#### Exercice Bilan {Contrôle}
Programme : choisir un nombre ; le multiplier par $4$ ; soustraire $6$ ; diviser par $2$.
1. Calculer le résultat avec $5$, puis avec $1{,}5$.
2. Écrire le calcul en une ligne pour le nombre $5$.
3. Quel nombre faut-il choisir pour obtenir $17$ ?

::: corrige
1. $5 \to 20 \to 14 \to 7$ ; $1{,}5 \to 6 \to 0 \to 0$.
2. $(5 \times 4 - 6) \div 2 = 7$.
3. $17 \times 2 = 34$ ; $34 + 6 = 40$ ; $40 \div 4 = 10$. Il faut choisir $10$.
:::

#### Exercice Défi
Un robot regarde vers le haut et exécute : « Répéter $3$ fois : avancer de $2$, tourner à droite ». Où est-il et dans quelle direction regarde-t-il ? Combien d’instructions faut-il ajouter, au minimum, pour qu’il revienne à son point de départ en regardant vers le haut ?

::: corrige
Il a tracé trois côtés d’un carré : il est $2$ cases à droite de son départ, au même niveau, et regarde vers la gauche. Il suffit d’ajouter $2$ instructions : avancer de $2$, tourner à droite (c’est le quatrième passage de la boucle).
:::

### Niveau 5 · Entraînement intensif

#### Exercice Programmes de calcul 1
Exécuter le programme de calcul et donner le résultat :
1. Choisir 4 ; ajouter 6 ; multiplier par 4 ; soustraire 3.
2. Choisir 11 ; soustraire 2 ; multiplier par 5 ; ajouter 4.
3. Choisir 12 ; soustraire 1 ; multiplier par 3 ; ajouter 5.
4. Choisir 7 ; ajouter 6 ; multiplier par 3 ; soustraire 3.
5. Choisir 10 ; multiplier par 4 ; ajouter 9 ; soustraire 1.

::: corrige
1. 37
2. 49
3. 38
4. 36
5. 48
:::

#### Exercice Programmes de calcul 2
Exécuter le programme de calcul et donner le résultat :
1. Choisir 12 ; soustraire 2 ; multiplier par 3 ; ajouter 2.
2. Choisir 10 ; multiplier par 4 ; soustraire 1 ; ajouter 5.
3. Choisir 12 ; multiplier par 2 ; ajouter 6 ; soustraire 3.
4. Choisir 8 ; soustraire 2 ; multiplier par 3 ; ajouter 6.
5. Choisir 11 ; soustraire 2 ; ajouter 6 ; multiplier par 2.

::: corrige
1. 32
2. 44
3. 27
4. 24
5. 30
:::

#### Exercice Programmes de calcul 3
Exécuter le programme de calcul et donner le résultat :
1. Choisir 5 ; ajouter 5 ; multiplier par 2 ; soustraire 3.
2. Choisir 11 ; soustraire 1 ; multiplier par 2 ; ajouter 5.
3. Choisir 12 ; soustraire 2 ; multiplier par 4 ; ajouter 8.
4. Choisir 11 ; ajouter 2 ; soustraire 1 ; multiplier par 3.
5. Choisir 10 ; multiplier par 2 ; ajouter 2 ; soustraire 3.

::: corrige
1. 17
2. 25
3. 48
4. 36
5. 19
:::

#### Exercice Programmes de calcul 4
Exécuter le programme de calcul et donner le résultat :
1. Choisir 12 ; multiplier par 2 ; ajouter 8 ; soustraire 3.
2. Choisir 11 ; ajouter 5 ; soustraire 2 ; multiplier par 3.
3. Choisir 6 ; soustraire 3 ; ajouter 2 ; multiplier par 2.
4. Choisir 6 ; soustraire 2 ; ajouter 7 ; multiplier par 4.
5. Choisir 5 ; ajouter 5 ; soustraire 2 ; multiplier par 4.

::: corrige
1. 29
2. 42
3. 10
4. 44
5. 32
:::
