---
titre: Problèmes et motifs
niveau: 6e
matiere: maths
numero: 8
objectifs: Modéliser un problème par un schéma en barres | Écrire un calcul en une ligne | Étudier un motif qui évolue | Trouver une règle et la tester
---

## Le cours

### 1. Modéliser un problème avec des barres

::: methode Le schéma en barres
Pour comprendre un problème, on représente les quantités par des **barres** dont les longueurs se comparent. On voit alors quel calcul faire.
:::

<figure class="fig"><svg viewBox="0 0 330 110" width="330" height="110"><g font-family="Inter" font-size="12"><text x="0" y="24">Léa</text><text x="0" y="69">Tom</text></g><g stroke="#0A0F1F" stroke-width="2"><rect x="40" y="8" width="80" height="26" fill="#FFC531"/><rect x="40" y="53" width="80" height="26" fill="#FFC531"/><rect x="120" y="53" width="80" height="26" fill="#FFC531"/><rect x="200" y="53" width="80" height="26" fill="#FFC531"/></g><g font-family="Inter" font-size="12" text-anchor="middle"><text x="80" y="25">?</text><text x="80" y="70">?</text><text x="160" y="70">?</text><text x="240" y="70">?</text><text x="200" y="102">en tout pour les deux : 60 billes</text></g></svg><figcaption>Tom a trois fois plus de billes que Léa ; ensemble, ils en ont $60$.</figcaption></figure>

::: exemple
Sur le schéma, il y a $4$ barres identiques pour $60$ billes : une barre vaut $60 \div 4 = 15$. Léa a $15$ billes et Tom $45$.
:::

::: methode Comparer : « de plus » ou « fois plus » ?
- « Tom a $8$ billes **de plus** que Léa » : on **ajoute** $8$.
- « Tom a $3$ **fois plus** de billes que Léa » : on **multiplie** par $3$.
:::

### 2. Pour aller plus loin : écrire un calcul en une ligne

Cette partie prépare la 5ᵉ, où les priorités de calcul sont étudiées en détail.

::: prop Priorités opératoires
Dans un calcul sans parenthèses, on effectue **d’abord** les multiplications et les divisions, **ensuite** les additions et les soustractions. Les calculs entre **parenthèses** sont prioritaires.
:::

::: exemple
- $5 + 3 \times 4 = 5 + 12 = 17$.
- $(5 + 3) \times 4 = 8 \times 4 = 32$.
- $20 - 12 \div 4 = 20 - 3 = 17$.
:::

::: methode Traduire un problème par un calcul en ligne
« J’achète $3$ cahiers à $2$ € et un stylo à $1{,}50$ €. Je paie avec $10$ €. Combien me rend-on ? »
$$10 - (3 \times 2 + 1{,}5) = 10 - 7{,}5 = 2{,}5.$$
On me rend $2{,}50$ €.
:::

### 3. Les motifs qui évoluent

::: def Motif évolutif
Un **motif évolutif** est une suite de figures qui changent d’une étape à l’autre en suivant une **règle**. On cherche à prévoir le nombre d’éléments à n’importe quelle étape.
:::

<figure class="fig"><svg viewBox="0 0 330 70" width="330" height="70"><g fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.5"><rect x="10" y="30" width="14" height="14"/><rect x="24" y="30" width="14" height="14"/><rect x="38" y="30" width="14" height="14"/><rect x="24" y="16" width="14" height="14"/><rect x="100" y="30" width="14" height="14"/><rect x="114" y="30" width="14" height="14"/><rect x="128" y="30" width="14" height="14"/><rect x="142" y="30" width="14" height="14"/><rect x="156" y="30" width="14" height="14"/><rect x="114" y="16" width="14" height="14"/><rect x="142" y="16" width="14" height="14"/><rect x="216" y="30" width="14" height="14"/><rect x="230" y="30" width="14" height="14"/><rect x="244" y="30" width="14" height="14"/><rect x="258" y="30" width="14" height="14"/><rect x="272" y="30" width="14" height="14"/><rect x="286" y="30" width="14" height="14"/><rect x="300" y="30" width="14" height="14"/><rect x="230" y="16" width="14" height="14"/><rect x="258" y="16" width="14" height="14"/><rect x="286" y="16" width="14" height="14"/></g><g font-family="Inter" font-size="11"><text x="16" y="62">étape 1</text><text x="116" y="62">étape 2</text><text x="244" y="62">étape 3</text></g></svg><figcaption>Étape 1 : $4$ carrés ; étape 2 : $7$ carrés ; étape 3 : $10$ carrés.</figcaption></figure>

::: methode Trouver la règle
1. On compte les éléments aux premières étapes et on les range dans un **tableau**.
2. On regarde comment on passe d’une étape à la suivante (ici : on ajoute $3$ carrés).
3. On cherche une règle qui donne directement le nombre d’éléments à partir du numéro de l’étape : ici $3 \times \text{étape} + 1$.
4. On **vérifie** la règle sur les étapes connues : $3 \times 1 + 1 = 4$ ✓, $3 \times 2 + 1 = 7$ ✓, $3 \times 3 + 1 = 10$ ✓.
:::

| Étape | $1$ | $2$ | $3$ | $4$ | $10$ | $100$ |
|---|---|---|---|---|---|---|
| Nombre de carrés | $4$ | $7$ | $10$ | $13$ | $31$ | $301$ |

## Exercices

### Niveau 1 · Calculs en ligne (pour aller plus loin)

#### Exercice {Échauffement}
Calculer en respectant les priorités :
1. $7 + 2 \times 5$
2. $(7 + 2) \times 5$
3. $30 - 4 \times 6$
4. $18 \div 3 + 6$
5. $18 \div (3 + 6)$
6. $2 \times 8 - 3 \times 4$

::: corrige
1. $7 + 10 = 17$
2. $9 \times 5 = 45$
3. $30 - 24 = 6$
4. $6 + 6 = 12$
5. $18 \div 9 = 2$
6. $16 - 12 = 4$
:::

#### Exercice
Calculer :
1. $100 - (25 + 15) \times 2$
2. $4 \times (12 - 7) + 3$
3. $(45 - 5) \div (6 + 2)$
4. $3{,}5 + 2 \times 1{,}5$
5. $10 - 0{,}5 \times 6$

::: corrige
1. $100 - 40 \times 2 = 100 - 80 = 20$
2. $4 \times 5 + 3 = 23$
3. $40 \div 8 = 5$
4. $3{,}5 + 3 = 6{,}5$
5. $10 - 3 = 7$
:::

#### Exercice Placer des parenthèses
Ajouter des parenthèses pour que l’égalité soit vraie :
1. $3 + 4 \times 5 = 35$
2. $20 - 8 - 2 = 14$
3. $6 \times 2 + 3 = 30$
4. $24 \div 4 + 2 = 4$

::: corrige
1. $(3 + 4) \times 5 = 35$
2. $20 - (8 - 2) = 14$
3. $6 \times (2 + 3) = 30$
4. $24 \div (4 + 2) = 4$
:::

#### Exercice Un calcul pour un problème
Écrire un calcul en une ligne, puis le calculer.
1. Sami achète $4$ croissants à $1{,}20$ € et une baguette à $1{,}10$ €. Combien paie-t-il ?
2. Une salle a $12$ rangées de $15$ places. $37$ places sont occupées. Combien sont libres ?
3. On partage $3$ paquets de $24$ bonbons entre $8$ enfants. Combien chacun en reçoit-il ?

::: corrige
1. $4 \times 1{,}20 + 1{,}10 = 4{,}80 + 1{,}10 = 5{,}90$ €.
2. $12 \times 15 - 37 = 180 - 37 = 143$ places.
3. $3 \times 24 \div 8 = 72 \div 8 = 9$ bonbons.
:::

#### Exercice Inventer un problème
Inventer un problème qui se résout avec le calcul $50 - 3 \times 12$, puis le résoudre.

::: corrige
Exemple : « J’ai $50$ €. J’achète $3$ livres à $12$ € chacun. Combien me reste-t-il ? » Réponse : $50 - 36 = 14$ €.
:::

### Niveau 2 · Schémas en barres

#### Exercice {Échauffement}
Nina a $25$ € et Hugo a $9$ € de plus qu’elle. Combien ont-ils à eux deux ?

::: corrige
Hugo a $25 + 9 = 34$ €. Ensemble : $25 + 34 = 59$ €.
:::

#### Exercice Fois plus
Un vélo coûte $4$ fois plus cher qu’une trottinette. Ensemble, ils coûtent $350$ €. Combien coûte chaque objet ? (Faire un schéma en barres.)

::: corrige
Trottinette : $1$ barre ; vélo : $4$ barres. $5$ barres valent $350$ €, donc une barre vaut $70$ €. Trottinette : $70$ € ; vélo : $280$ €.
:::

#### Exercice De plus
Deux frères ont ensemble $48$ billes. Le grand en a $10$ de plus que le petit. Combien chacun en a-t-il ?

::: corrige
Si on enlève les $10$ billes en plus, il reste $38$ billes partagées en deux parts égales : $19$. Le petit a $19$ billes, le grand $29$. Vérification : $19 + 29 = 48$ ✓.
:::

#### Exercice Trois personnes
Inès, Yanis et Chloé se partagent $90$ €. Yanis reçoit le double d’Inès, et Chloé reçoit le triple d’Inès. Combien reçoit chacun ?

::: corrige
Inès : $1$ barre ; Yanis : $2$ ; Chloé : $3$. Total : $6$ barres $= 90$ €, une barre $= 15$ €. Inès $15$ €, Yanis $30$ €, Chloé $45$ €.
:::

#### Exercice Les âges
Aujourd’hui, Malo a $11$ ans et sa mère $38$ ans. Quel âge aura la mère quand Malo aura $20$ ans ?

::: corrige
L’écart d’âge ne change pas : $38 - 11 = 27$ ans. Quand Malo aura $20$ ans, sa mère aura $47$ ans.
:::

#### Exercice Le ruban
On coupe un ruban de $1{,}5$ m en deux morceaux. L’un est deux fois plus long que l’autre. Quelle est la longueur de chaque morceau ?

::: corrige
$3$ barres $= 1{,}5$ m, une barre $= 0{,}5$ m. Les morceaux mesurent $0{,}5$ m et $1$ m.
:::

#### Exercice Les fruits
Un melon et deux ananas coûtent $7$ €. Un melon et un ananas coûtent $4{,}50$ €. Quel est le prix d’un ananas ? D’un melon ? (Faire un schéma en barres.)

::: corrige
La différence entre les deux achats est un ananas : $7 - 4{,}5 = 2{,}5$. Un ananas coûte $2{,}50$ €, donc un melon coûte $4{,}50 - 2{,}50 = 2$ €. Vérification : $2 + 2 \times 2{,}5 = 7$ ✓.
:::

#### Exercice Les primes
Une prime de $300$ € est partagée entre trois gagnants. Le premier reçoit $60$ € de plus que le deuxième, et le troisième reçoit $30$ € de moins que le deuxième. Combien reçoit chacun ?

::: corrige
Schéma : deuxième $= 1$ barre ; premier $= 1$ barre $+ 60$ ; troisième $= 1$ barre $- 30$. Total : $3$ barres $+ 30 = 300$, donc $3$ barres $= 270$ et une barre $= 90$ €. Premier : $150$ € ; deuxième : $90$ € ; troisième : $60$ €. Vérification : $150 + 90 + 60 = 300$ ✓.
:::

### Niveau 3 · Motifs évolutifs

#### Exercice {Échauffement}
Compléter les suites et expliquer la règle :
1. $3$ ; $7$ ; $11$ ; $15$ ; … ; …
2. $50$ ; $45$ ; $40$ ; … ; …
3. $1$ ; $2$ ; $4$ ; $8$ ; … ; …
4. $1$ ; $4$ ; $9$ ; $16$ ; … ; …

::: corrige
1. $19$ ; $23$ (on ajoute $4$).
2. $35$ ; $30$ (on enlève $5$).
3. $16$ ; $32$ (on multiplie par $2$).
4. $25$ ; $36$ (ce sont les carrés : $1 \times 1$, $2 \times 2$, $3 \times 3$…).
:::

#### Exercice Les allumettes
On forme une rangée de carrés avec des allumettes : $1$ carré utilise $4$ allumettes, $2$ carrés côte à côte en utilisent $7$, $3$ carrés en utilisent $10$.
1. Combien faut-il d’allumettes pour $4$ carrés ? Pour $5$ carrés ?
2. Expliquer pourquoi on ajoute $3$ allumettes à chaque nouveau carré.
3. Combien faut-il d’allumettes pour $20$ carrés ?
4. Avec $61$ allumettes, combien de carrés peut-on faire ?

::: corrige
1. $13$ et $16$.
2. Le nouveau carré partage un côté avec le précédent : il ne faut que $3$ allumettes de plus.
3. $3 \times 20 + 1 = 61$ allumettes.
4. $3 \times \text{carrés} + 1 = 61$, donc $3 \times \text{carrés} = 60$ : $20$ carrés.
:::

#### Exercice Les tables
Au restaurant, on met des tables carrées bout à bout. Une table seule accueille $4$ personnes ; $2$ tables accolées accueillent $6$ personnes ; $3$ tables en accueillent $8$.
1. Compléter le tableau :

| Nombre de tables | $1$ | $2$ | $3$ | $4$ | $5$ | $10$ |
|---|---|---|---|---|---|---|
| Nombre de personnes | $4$ | $6$ | $8$ | | | |

2. Trouver une règle pour calculer le nombre de personnes à partir du nombre de tables.
3. Combien de tables faut-il pour un repas de $30$ personnes ?

::: corrige
1. $4$ tables : $10$ ; $5$ tables : $12$ ; $10$ tables : $22$.
2. Personnes $= 2 \times \text{tables} + 2$ (chaque table ajoute deux personnes, une de chaque côté, et on ajoute une personne à chaque bout).
3. $2 \times \text{tables} + 2 = 30$, donc $2 \times \text{tables} = 28$ : $14$ tables.
:::

#### Exercice Le motif des cours
Reprendre le motif de carrés bleus du cours ($4$, $7$, $10$ carrés).
1. Combien de carrés à l’étape $6$ ?
2. Une élève dit : « à l’étape $10$, il y a $40$ carrés, car à l’étape $1$ il y en a $4$ ». A-t-elle raison ?
3. Quelle étape contient $151$ carrés ?

::: corrige
1. $3 \times 6 + 1 = 19$ carrés.
2. Non : le motif n’est pas proportionnel. À l’étape $10$ : $3 \times 10 + 1 = 31$ carrés.
3. $3 \times \text{étape} + 1 = 151$, donc $3 \times \text{étape} = 150$ : étape $50$.
:::

#### Exercice Les pyramides
On empile des boîtes : l’étape $1$ a $1$ boîte, l’étape $2$ a $1 + 2 = 3$ boîtes, l’étape $3$ a $1 + 2 + 3 = 6$ boîtes.
1. Combien de boîtes à l’étape $4$ ? À l’étape $5$ ?
2. Combien de boîtes à l’étape $10$ ?

::: corrige
1. $10$ et $15$.
2. $1 + 2 + \ldots + 10 = 55$ boîtes.
:::

### Niveau 4 · Comme au contrôle

#### Exercice La sortie {Contrôle}
Une classe de $26$ élèves et $3$ adultes va au musée. L’entrée coûte $6$ € par élève et $9$ € par adulte. Le car coûte $250$ €.
1. Écrire en une ligne le calcul du coût total, puis le calculer.
2. Le coût est partagé entre les $26$ élèves. Combien paie chacun ?

::: corrige
1. $26 \times 6 + 3 \times 9 + 250 = 156 + 27 + 250 = 433$ €.
2. $433 \div 26 \approx 16{,}65$ €. Chaque élève paie environ $16{,}65$ € (en pratique, on arrondit un peu au-dessus, par exemple $16{,}70$ €, pour être sûr de tout payer).
:::

#### Exercice Les jetons {Contrôle}
On place des jetons pour former un « L » : à l’étape $1$, il y a $3$ jetons ; à l’étape $2$, $5$ jetons ; à l’étape $3$, $7$ jetons.
1. Combien de jetons à l’étape $4$ ?
2. Écrire une règle donnant le nombre de jetons en fonction du numéro de l’étape, et la vérifier.
3. Peut-on obtenir exactement $50$ jetons ? Expliquer.

::: corrige
1. $9$ jetons.
2. Jetons $= 2 \times \text{étape} + 1$. Vérification : $3$, $5$, $7$ ✓.
3. Non : $2 \times \text{étape} + 1$ est toujours un nombre impair, or $50$ est pair.
:::

#### Exercice Défi
Dans une ferme, il y a des poules et des lapins. On compte $10$ têtes et $28$ pattes. Combien y a-t-il de lapins ?

::: corrige
Si tous les animaux étaient des poules : $10 \times 2 = 20$ pattes. Il manque $8$ pattes ; chaque lapin apporte $2$ pattes de plus qu’une poule : $8 \div 2 = 4$ lapins (et $6$ poules). Vérification : $4 \times 4 + 6 \times 2 = 28$ ✓.
:::

### Niveau 5 · Entraînement intensif (pour aller plus loin)

#### Exercice Priorités opératoires 1
Calculer en respectant les priorités :
1. $225 \div (18 + 7)$
2. $19 \times (17 - 9)$
3. $8 \div 4 + 4$
4. $7 \times 6 - 7 + 2$
5. $5 \times 6 - 5 + 13$
6. $33 \div (6 + 5)$
7. $(11 + 4) \times 7$
8. $(14 + 5) \times 9$

::: corrige
1. $9$
2. $152$
3. $6$
4. $37$
5. $38$
6. $3$
7. $105$
8. $171$
:::

#### Exercice Priorités opératoires 2
Calculer en respectant les priorités :
1. $144 - 2 \times 8$
2. $119 \div (11 + 6)$
3. $13 + 3 \times 4$
4. $15 \times (12 - 6)$
5. $7 + 5 \times 9$
6. $(9 + 5) \times 3$
7. $11 + 8 \times 2$
8. $14 + 4 \times 4$

::: corrige
1. $128$
2. $7$
3. $25$
4. $90$
5. $52$
6. $42$
7. $27$
8. $30$
:::

#### Exercice Priorités opératoires 3
Calculer en respectant les priorités :
1. $14 + 8 \times 5$
2. $7 \times 2 - 7 + 20$
3. $63 \div 7 + 9$
4. $3 \times 8 - 3 + 11$
5. $3 + 8 \times 5$
6. $55 - 9 \times 5$
7. $11 \times (11 - 9)$
8. $(18 + 8) \times 7$

::: corrige
1. $54$
2. $27$
3. $18$
4. $32$
5. $43$
6. $10$
7. $22$
8. $182$
:::

#### Exercice Priorités opératoires 4
Calculer en respectant les priorités :
1. $80 \div 8 + 6$
2. $84 \div (19 + 2)$
3. $(3 + 4) \times 3$
4. $32 \div (10 + 6)$
5. $(8 + 4) \times 9$
6. $72 - 5 \times 8$
7. $(13 + 5) \times 5$
8. $57 - 7 \times 3$

::: corrige
1. $16$
2. $4$
3. $21$
4. $2$
5. $108$
6. $32$
7. $90$
8. $36$
:::
