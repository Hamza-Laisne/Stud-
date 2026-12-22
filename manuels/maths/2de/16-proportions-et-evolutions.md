---
titre: Proportions et évolutions
niveau: 2de
matiere: maths
numero: 16
objectifs: Calculer une proportion, un pourcentage de pourcentage | Calculer une variation absolue et une variation relative | Utiliser un coefficient multiplicateur | Étudier des évolutions successives et réciproques
---

## Le cours

### 1. Proportions

::: def
Dans une **population** de $N$ éléments, une **sous-population** de $n$ éléments représente la proportion $p = \dfrac{n}{N}$. C’est un nombre compris entre $0$ et $1$, que l’on peut écrire en pourcentage.
:::

::: prop Pourcentage de pourcentage
Si $A$ représente une proportion $p_1$ de $B$, et si $B$ représente une proportion $p_2$ de $C$, alors $A$ représente une proportion $p_1 \times p_2$ de $C$.
:::

::: exemple
Dans un lycée, $40$ % des élèves sont en 2de, et $55$ % des élèves de 2de sont des filles.

$0{,}55 \times 0{,}40 = 0{,}22$ : les filles de 2de représentent $22$ % des élèves du lycée.
:::

::: attention
On ne peut multiplier ces pourcentages que si chacun porte sur la bonne population : $55$ % **des élèves de 2de**, qui forment $40$ % **du lycée**.
:::

### 2. Variation absolue, variation relative

::: def
Une quantité passe d’une valeur initiale $V_I$ à une valeur finale $V_F$ (strictement positives).
- La **variation absolue** est $V_F - V_I$. Elle a une unité.
- La **variation relative**, ou **taux d’évolution**, est $t = \dfrac{V_F - V_I}{V_I}$. Elle n’a pas d’unité et s’écrit souvent en pourcentage.
:::

::: exemple
Un prix passe de $80$ € à $92$ €. Variation absolue : $+12$ €. Taux d’évolution : $\dfrac{92 - 80}{80} = \dfrac{12}{80} = 0{,}15$, soit $+15$ %.
:::

### 3. Coefficient multiplicateur

::: prop
Si une quantité évolue avec un taux $t$, alors $V_F = (1 + t) \times V_I$. Le nombre $CM = 1 + t$ est le **coefficient multiplicateur**. On a :
$$CM = \dfrac{V_F}{V_I} \quad \text{et} \quad t = CM - 1$$
- Si $CM > 1$, c’est une hausse. Si $CM < 1$, c’est une baisse.
:::

::: exemple
- Augmenter de $5$ %, c’est multiplier par $1{,}05$.
- Baisser de $30$ %, c’est multiplier par $0{,}70$.
- Multiplier par $0{,}88$, c’est baisser de $12$ %, car $0{,}88 - 1 = -0{,}12$.
:::

### 4. Évolutions successives, évolution réciproque

::: prop
- **Évolutions successives** : le coefficient multiplicateur global est le **produit** des coefficients multiplicateurs.
- **Évolution réciproque** : pour revenir à la valeur de départ, on multiplie par $\dfrac{1}{CM}$.
:::

::: exemple Hausse de $20$ %, puis baisse de $20$ %
$1{,}20 \times 0{,}80 = 0{,}96$ : c’est une baisse globale de $4$ %. On ne revient pas à la valeur de départ.
:::

::: exemple Taux réciproque
Un prix augmente de $25$ %. Pour revenir au prix de départ, on multiplie par $\dfrac{1}{1{,}25} = 0{,}8$. Il faut donc une baisse de $20$ %.
:::

::: attention
On n’ajoute jamais des pourcentages d’évolution successifs : deux hausses de $10$ % donnent $1{,}1 \times 1{,}1 = 1{,}21$, soit $+21$ % et non $+20$ %.
:::

## Exercices

### Niveau 1 · Proportions

#### Exercice {Échauffement}
1. Dans un club de $240$ adhérents, $84$ sont mineurs. Quelle est la proportion de mineurs ? L’écrire en pourcentage.
2. Un village compte $1\,500$ habitants, dont $18$ % de plus de $70$ ans. Combien d’habitants ont plus de $70$ ans ?
3. $36$ élèves d’un lycée font du latin. Ils représentent $4$ % des élèves. Combien d’élèves y a-t-il dans ce lycée ?

::: corrige
1. $\dfrac{84}{240} = 0{,}35$, soit $35$ %.
2. $0{,}18 \times 1\,500 = 270$ habitants
3. $\dfrac{36}{0{,}04} = 900$ élèves
:::

#### Exercice Pourcentage de pourcentage
1. $60$ % des clients d’un magasin ont une carte de fidélité. Parmi eux, $25$ % achètent en ligne. Quel pourcentage des clients a une carte et achète en ligne ?
2. $45$ % des livres d’une bibliothèque sont des romans. Les romans policiers représentent $9$ % de tous les livres. Quel pourcentage des romans représentent-ils ?

::: corrige
1. $0{,}25 \times 0{,}60 = 0{,}15$, soit $15$ %.
2. On cherche $p$ tel que $p \times 0{,}45 = 0{,}09$ : $p = \dfrac{0{,}09}{0{,}45} = 0{,}2$, soit $20$ %.
:::

#### Exercice Bonne ou mauvaise lecture ?
Dans une entreprise de $200$ salariés, $30$ % des femmes et $20$ % des hommes sont cadres. Il y a $120$ femmes.
1. Un journaliste écrit : « $50$ % des salariés sont cadres. » Pourquoi est-ce faux ?
2. Calculer la proportion de cadres dans l’entreprise.

::: corrige
1. Les deux pourcentages ne portent pas sur la même population : on ne peut pas les ajouter.
2. $0{,}30 \times 120 = 36$ femmes cadres et $0{,}20 \times 80 = 16$ hommes cadres. $\dfrac{36 + 16}{200} = \dfrac{52}{200} = 0{,}26$, soit $26$ %.
:::

### Niveau 2 · Taux d’évolution et coefficient multiplicateur

#### Exercice {Échauffement}
Recopier et compléter le tableau.

| Évolution | $+8$ % | $-35$ % | | | $+150$ % | |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Coefficient multiplicateur | | | $1{,}4$ | $0{,}93$ | | $0{,}5$ |

::: corrige
Dans l’ordre des colonnes : $+8$ % et $1{,}08$ ; $-35$ % et $0{,}65$ ; $+40$ % et $1{,}4$ ; $-7$ % et $0{,}93$ ; $+150$ % et $2{,}5$ ; $-50$ % et $0{,}5$.
:::

#### Exercice Calculer un taux
Calculer la variation absolue, puis le taux d’évolution en pourcentage. Arrondir à $0{,}1$ % si nécessaire.
1. Un loyer passe de $650$ € à $676$ €.
2. La population d’une ville passe de $48\,000$ à $45\,600$ habitants.
3. Une action passe de $12$ € à $30$ €.
4. Un temps de course passe de $54$ min à $51$ min.

::: corrige
1. $+26$ € ; $\dfrac{26}{650} = 0{,}04$, soit $+4$ %.
2. $-2\,400$ habitants ; $\dfrac{-2\,400}{48\,000} = -0{,}05$, soit $-5$ %.
3. $+18$ € ; $\dfrac{18}{12} = 1{,}5$, soit $+150$ %.
4. $-3$ min ; $\dfrac{-3}{54} \approx -0{,}056$, soit environ $-5{,}6$ %.
:::

#### Exercice Valeur finale, valeur initiale
1. Un vélo coûte $420$ €. Son prix baisse de $15$ %. Quel est le nouveau prix ?
2. Après une hausse de $12$ %, un abonnement coûte $50{,}40$ €. Quel était son prix avant la hausse ?
3. Après une remise de $30$ %, un manteau est vendu $84$ €. Quel était son prix avant la remise ?

::: corrige
1. $420 \times 0{,}85 = 357$ : $357$ €.
2. $\dfrac{50{,}40}{1{,}12} = 45$ : $45$ €.
3. $\dfrac{84}{0{,}70} = 120$ : $120$ €.
:::

### Niveau 3 · Évolutions successives et réciproques

#### Exercice {Échauffement}
Calculer le taux d’évolution global.
1. Une hausse de $10$ %, puis une hausse de $30$ %
2. Une hausse de $50$ %, puis une baisse de $50$ %
3. Une baisse de $20$ %, puis une baisse de $5$ %
4. Trois hausses successives de $2$ % (arrondir à $0{,}01$ %)

::: corrige
1. $1{,}1 \times 1{,}3 = 1{,}43$ : $+43$ %.
2. $1{,}5 \times 0{,}5 = 0{,}75$ : $-25$ %.
3. $0{,}8 \times 0{,}95 = 0{,}76$ : $-24$ %.
4. $1{,}02^3 = 1{,}061\,208$ : environ $+6{,}12$ %.
:::

#### Exercice Revenir au départ
Calculer le taux d’évolution réciproque. Arrondir à $0{,}1$ % si nécessaire.
1. Une baisse de $50$ %
2. Une hausse de $60$ %
3. Une baisse de $20$ %
4. Une hausse de $5$ %

::: corrige
1. $\dfrac{1}{0{,}5} = 2$ : $+100$ %.
2. $\dfrac{1}{1{,}6} = 0{,}625$ : $-37{,}5$ %.
3. $\dfrac{1}{0{,}8} = 1{,}25$ : $+25$ %.
4. $\dfrac{1}{1{,}05} \approx 0{,}952$ : environ $-4{,}8$ %.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. Deux baisses successives de $50$ % donnent un prix nul.
2. Une hausse de $100$ % revient à doubler.
3. L’ordre des évolutions successives change le résultat final.
4. Si un prix baisse de $10$ %, il faut une hausse de $10$ % pour revenir au prix de départ.

::: corrige
1. Faux : $0{,}5 \times 0{,}5 = 0{,}25$. Il reste $25$ % du prix.
2. Vrai : le coefficient multiplicateur est $1 + 1 = 2$.
3. Faux : le produit des coefficients multiplicateurs ne dépend pas de l’ordre.
4. Faux : $0{,}9 \times 1{,}1 = 0{,}99$. Il faut multiplier par $\dfrac{1}{0{,}9} \approx 1{,}111$, soit une hausse d’environ $11{,}1$ %.
:::

### Niveau 4 · Problèmes

#### Exercice Deux magasins
Le même téléphone coûte $500$ € dans deux magasins. Le magasin A fait une remise de $30$ %. Le magasin B fait une remise de $20$ %, puis une remise supplémentaire de $12$ % sur le prix déjà réduit.
1. Calculer le prix final dans chaque magasin.
2. Quel est le taux de remise global dans le magasin B ?

::: corrige
1. A : $500 \times 0{,}7 = 350$ €. B : $500 \times 0{,}8 \times 0{,}88 = 352$ €.
2. $0{,}8 \times 0{,}88 = 0{,}704$ : la remise globale est de $29{,}6$ %.
:::

#### Exercice La fréquentation du musée
Le tableau donne le nombre de visiteurs d’un musée.

| Année | $2022$ | $2023$ | $2024$ | $2025$ |
|:-:|:-:|:-:|:-:|:-:|
| Visiteurs | $25\,000$ | $30\,000$ | $28\,500$ | $34\,200$ |

1. Calculer le taux d’évolution d’une année à la suivante.
2. Calculer le taux d’évolution global entre $2022$ et $2025$.
3. Vérifier ce résultat avec les coefficients multiplicateurs de la question 1.

::: corrige
1. On calcule trois taux :
   - de $2022$ à $2023$ : $\dfrac{5\,000}{25\,000} = +20$ % ;
   - de $2023$ à $2024$ : $\dfrac{-1\,500}{30\,000} = -5$ % ;
   - de $2024$ à $2025$ : $\dfrac{5\,700}{28\,500} = +20$ %.
2. $\dfrac{34\,200 - 25\,000}{25\,000} = 0{,}368$, soit $+36{,}8$ %.
3. $1{,}2 \times 0{,}95 \times 1{,}2 = 1{,}368$ : c’est bien $+36{,}8$ %.
:::

#### Exercice Le livret {Algorithmique}
On place $1\,000$ € sur un livret. Chaque année, la somme augmente de $2$ %.

```
def annees(objectif):
    s = 1000
    n = 0
    while s < objectif:
        s = s * 1.02
        n = n + 1
    return n
```

1. Pourquoi multiplie-t-on `s` par $1{,}02$ ?
2. Quelle somme a-t-on au bout de $1$ an ? de $2$ ans ? de $3$ ans ?
3. Que renvoie `annees(1060)` ? Interpréter le résultat.

::: corrige
1. Augmenter de $2$ %, c’est multiplier par $1 + 0{,}02 = 1{,}02$.
2. $1\,020$ € ; $1\,040{,}40$ € ; environ $1\,061{,}21$ €.
3. Après $2$ ans, la somme est inférieure à $1\,060$ €. Après $3$ ans, elle dépasse $1\,060$ €. La fonction renvoie $3$ : il faut $3$ ans pour atteindre $1\,060$ €.
:::

#### Exercice Points et pourcentages
Le taux de réussite à un concours était de $40$ % en $2024$ et de $46$ % en $2025$.
1. De combien de points de pourcentage a-t-il augmenté ?
2. Quel est le taux d’évolution du taux de réussite ?
3. En $2024$, il y avait $500$ candidats. En $2025$, il y en avait $400$. Le nombre de reçus a-t-il augmenté ?

::: corrige
1. $46 - 40 = 6$ : il a augmenté de $6$ points de pourcentage.
2. $\dfrac{46 - 40}{40} = 0{,}15$, soit $+15$ %.
3. $2024$ : $0{,}40 \times 500 = 200$ reçus. $2025$ : $0{,}46 \times 400 = 184$ reçus. Non, il a baissé.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. $70$ % des élèves d’un lycée déjeunent à la cantine. Parmi eux, $20$ % sont végétariens. Quel pourcentage des élèves du lycée représentent les végétariens de la cantine ?
2. Le prix d’un billet de train passe de $64$ € à $72$ €. Calculer le taux d’évolution.
3. Il baisse ensuite de $10$ %. Calculer le nouveau prix et le taux d’évolution global depuis le prix de $64$ €.
4. Quelle évolution, en pourcentage, permettrait de revenir exactement à $64$ € ? Arrondir à $0{,}1$ %.

::: corrige
1. $0{,}20 \times 0{,}70 = 0{,}14$, soit $14$ %.
2. $\dfrac{8}{64} = 0{,}125$, soit $+12{,}5$ %.
3. $72 \times 0{,}9 = 64{,}80$ €. $\dfrac{64{,}80}{64} = 1{,}012\,5$, soit $+1{,}25$ %.
4. $\dfrac{1}{1{,}012\,5} \approx 0{,}988$ : une baisse d’environ $1{,}2$ %.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Parmi les $1\,200$ spectateurs d’un concert, $420$ ont un tarif réduit. Quel pourcentage des spectateurs cela représente-t-il ?
2. Le chiffre d’affaires d’un magasin passe de $80\,000$ € à $74\,000$ €. Calculer la variation absolue et le taux d’évolution.
3. Un loyer de $600$ € augmente de $4$ %, puis de $2{,}5$ %. Calculer le taux d’évolution global et le loyer final.
4. Après une baisse de $20$ %, une veste coûte $68$ €. Quel était son prix avant la baisse ?
5. Le nombre d’abonnés d’une chaîne baisse de $20$ %. Quel taux d’évolution permettrait de revenir au nombre de départ ?

::: corrige
1. $\dfrac{420}{1\,200} = 0{,}35$, soit $35$ %.
2. Variation absolue : $74\,000 - 80\,000 = -6\,000$ €. Taux d’évolution : $\dfrac{-6\,000}{80\,000} = -0{,}075$, soit $-7{,}5$ %.
3. $1{,}04 \times 1{,}025 = 1{,}066$ : une hausse globale de $6{,}6$ %. Le loyer final est $600 \times 1{,}066 = 639{,}60$ €.
4. $\dfrac{68}{0{,}8} = 85$ : la veste coûtait $85$ €.
5. $\dfrac{1}{0{,}8} = 1{,}25$ : une hausse de $25$ %.
:::

#### Exercice Défi {Approfondissement}
Un prix subit une hausse de $t$ %, puis une baisse de $t$ %, avec $0 < t \leqslant 100$. Démontrer que le prix final est toujours inférieur au prix initial. Pour quelle valeur de $t$ la baisse globale est-elle de $9$ % ?

::: corrige
Le coefficient multiplicateur global est $\left(1 + \dfrac{t}{100}\right)\left(1 - \dfrac{t}{100}\right) = 1 - \left(\dfrac{t}{100}\right)^2$. Comme $t > 0$, il est strictement inférieur à $1$ : le prix a baissé.

Une baisse de $9$ % correspond à $\left(\dfrac{t}{100}\right)^2 = 0{,}09$, donc $\dfrac{t}{100} = 0{,}3$ et $t = 30$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Évolutions successives
Calculer le taux d’évolution global.
1. Une hausse de $10$ %, puis une hausse de $40$ %
2. Une baisse de $30$ %, puis une hausse de $20$ %
3. Une hausse de $15$ %, puis une hausse de $40$ %
4. Une hausse de $60$ %, puis une hausse de $60$ %
5. Une hausse de $5$ %, puis une baisse de $50$ %
6. Une hausse de $20$ %, puis une baisse de $50$ %
7. Une hausse de $60$ %, puis une baisse de $50$ %
8. Une baisse de $25$ %, puis une hausse de $5$ %
9. Une hausse de $25$ %, puis une baisse de $50$ %
10. Une baisse de $60$ %, puis une hausse de $60$ %

::: corrige
1. $1{,}1 \times 1{,}4 = 1{,}54$ : $+54$ %
2. $0{,}7 \times 1{,}2 = 0{,}84$ : $-16$ %
3. $1{,}15 \times 1{,}4 = 1{,}61$ : $+61$ %
4. $1{,}6 \times 1{,}6 = 2{,}56$ : $+156$ %
5. $1{,}05 \times 0{,}5 = 0{,}525$ : $-47{,}5$ %
6. $1{,}2 \times 0{,}5 = 0{,}6$ : $-40$ %
7. $1{,}6 \times 0{,}5 = 0{,}8$ : $-20$ %
8. $0{,}75 \times 1{,}05 = 0{,}787\,5$ : $-21{,}25$ %
9. $1{,}25 \times 0{,}5 = 0{,}625$ : $-37{,}5$ %
10. $0{,}4 \times 1{,}6 = 0{,}64$ : $-36$ %
:::

#### Exercice Valeur initiale ou finale
Calculer la valeur demandée.
1. Un prix de $300$ € augmente de $15$ %. Prix final ?
2. Un prix de $240$ € baisse de $5$ %. Prix final ?
3. Après une baisse de $15$ %, un prix est de $204$ €. Prix initial ?
4. Un prix de $80$ € baisse de $40$ %. Prix final ?
5. Après une baisse de $15$ %, un prix est de $127{,}50$ €. Prix initial ?
6. Après une hausse de $40$ %, un prix est de $210$ €. Prix initial ?
7. Un prix de $75$ € augmente de $40$ %. Prix final ?
8. Après une baisse de $30$ %, un prix est de $140$ €. Prix initial ?
9. Un prix de $150$ € augmente de $25$ %. Prix final ?
10. Après une hausse de $20$ %, un prix est de $360$ €. Prix initial ?

::: corrige
1. $300 \times 1{,}15 = 345$ €
2. $240 \times 0{,}95 = 228$ €
3. $\dfrac{204}{0{,}85} = 240$ €
4. $80 \times 0{,}6 = 48$ €
5. $\dfrac{127{,}50}{0{,}85} = 150$ €
6. $\dfrac{210}{1{,}4} = 150$ €
7. $75 \times 1{,}4 = 105$ €
8. $\dfrac{140}{0{,}7} = 200$ €
9. $150 \times 1{,}25 = 187{,}50$ €
10. $\dfrac{360}{1{,}2} = 300$ €
:::
