---
titre: Structure et optimisation en chimie organique
niveau: Terminale spécialité
matiere: physique-chimie
numero: 11
objectifs: Écrire et lire une formule topologique | Reconnaître les familles fonctionnelles | Représenter des isomères de constitution et un motif de polymère | Optimiser la vitesse et le rendement d’une synthèse
---

## Le cours

### 1. La formule topologique

::: def
Dans une **formule topologique** :
- la chaîne carbonée est dessinée en **zigzag** : chaque extrémité et chaque sommet représente un **atome de carbone** ;
- les atomes d’hydrogène liés aux carbones ne sont **pas** écrits ;
- les autres atomes (O, N, Cl…) sont écrits, avec les hydrogènes qu’ils portent.
:::

<figure class="fig"><svg viewBox="0 0 423 145" width="423" height="145" font-family="Inter"><line x1="18.0" y1="62.5" x2="41.4" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="41.4" y1="49.0" x2="64.8" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="64.8" y1="62.5" x2="79.5" y2="54.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="82.6" y="54.2" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">OH</text><text x="55.5" y="135.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">propan-1-ol</text><line x1="136.2" y1="62.5" x2="159.5" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="157.1" y1="49.0" x2="157.1" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="161.9" y1="49.0" x2="161.9" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="159.5" y1="49.0" x2="182.9" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><text x="159.5" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="159.5" y="135.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">propanone</text><line x1="226.1" y1="62.5" x2="249.5" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="250.7" y1="46.9" x2="274.1" y2="60.4" stroke="#0A0F1F" stroke-width="2.1"/><line x1="248.3" y1="51.1" x2="271.7" y2="64.6" stroke="#0A0F1F" stroke-width="2.1"/><line x1="272.9" y1="62.5" x2="296.3" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="261.2" y="135.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">but-2-ène</text><line x1="369.7" y1="49.0" x2="393.1" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="393.1" y1="62.5" x2="393.1" y2="89.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="393.1" y1="89.5" x2="369.7" y2="103.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="369.7" y1="103.0" x2="346.3" y2="89.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="346.3" y1="89.5" x2="346.3" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="346.3" y1="62.5" x2="369.7" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="369.7" y="135.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">cyclohexane</text></svg><figcaption>Chaque carbone forme quatre liaisons : on retrouve le nombre d’atomes d’hydrogène non écrits.</figcaption></figure>


::: methode Retrouver la formule brute
1. Compter les carbones (extrémités et sommets).
2. Compléter chaque carbone avec des hydrogènes pour arriver à **4 liaisons**.
3. Ajouter les autres atomes.
:::

### 2. Squelettes carbonés

::: def
- **Saturé** : toutes les liaisons entre carbones sont simples. **Insaturé** : au moins une liaison $\ce{C=C}$ ou $\ce{C#C}$.
- **Cyclique** : la chaîne se referme sur elle-même. Une chaîne non cyclique peut être **linéaire** ou **ramifiée**.
:::

### 3. Familles fonctionnelles

| Famille | Groupe caractéristique | Terminaison ou préfixe | Exemple |
|---|---|---|---|
| **alcool** | $\ce{-OH}$ hydroxyle | -ol | éthanol |
| **aldéhyde** | $\ce{-CHO}$ carbonyle | -al | éthanal |
| **cétone** | $\ce{-CO}{-}$ carbonyle | -one | propanone |
| **acide carboxylique** | $\ce{-COOH}$ carboxyle | acide …oïque | acide éthanoïque |
| **ester** | $\ce{-CO-O}{-}$ ester | …oate de …yle | éthanoate d’éthyle |
| **amine** | $\ce{-NH2}$ amino | -amine | éthanamine |
| **amide** | $\ce{-CO-NH2}$ amide | -amide | éthanamide |
| **halogénoalcane** | $\ce{-X}$ (F, Cl, Br, I) | fluoro-, chloro-, bromo-, iodo- | 2-chloropropane |

<figure class="fig"><svg viewBox="0 0 486 104" width="486" height="104" font-family="Inter"><line x1="28.4" y1="62.5" x2="51.8" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="49.4" y1="49.0" x2="49.4" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="54.2" y1="49.0" x2="54.2" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="51.8" y1="49.0" x2="66.5" y2="57.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="83.9" y1="57.5" x2="98.6" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="98.6" y1="49.0" x2="122.0" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><text x="51.8" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="75.2" y="67.7" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="75.2" y="94.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">éthanoate d’éthyle</text><line x1="174.4" y1="62.5" x2="197.8" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="197.8" y1="49.0" x2="212.5" y2="57.5" stroke="#0A0F1F" stroke-width="2.1"/><text x="215.7" y="67.7" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">NH<tspan dy="4" font-size="72%">2</tspan><tspan dy="-4">​</tspan></text><text x="202.4" y="94.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">éthanamine</text><line x1="274.4" y1="62.5" x2="297.8" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="295.4" y1="49.0" x2="295.4" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="300.2" y1="49.0" x2="300.2" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="297.8" y1="49.0" x2="312.5" y2="57.5" stroke="#0A0F1F" stroke-width="2.1"/><text x="297.8" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="315.7" y="67.7" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">NH<tspan dy="4" font-size="72%">2</tspan><tspan dy="-4">​</tspan></text><text x="302.4" y="94.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">éthanamide</text><line x1="396.0" y1="62.5" x2="419.4" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="419.4" y1="49.0" x2="419.4" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="419.4" y1="49.0" x2="442.8" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><text x="419.4" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">Cl</text><text x="419.4" y="94.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">2-chloropropane</text></svg></figure>


::: methode Nommer un ester
L’ester $\ce{R-CO-O-R'}$ a un nom en deux parties.
1. La partie qui contient $\ce{C=O}$ : on compte ses carbones, terminaison **-oate**.
2. La partie liée à l’oxygène par une liaison simple : terminaison **-yle**.

Exemple : $\ce{CH3-CH2-CO-O-CH3}$ est le **propanoate de méthyle**.
:::

### 4. Isomérie de constitution

::: def
Deux **isomères de constitution** ont la **même formule brute**, mais des **enchaînements d’atomes différents**.
:::

::: exemple Les alcools de formule $\ce{C4H10O}$
<figure class="fig"><svg viewBox="0 0 569 118" width="569" height="118" font-family="Inter"><line x1="18.0" y1="62.5" x2="41.4" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="41.4" y1="49.0" x2="64.8" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="64.8" y1="62.5" x2="88.1" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="88.1" y1="49.0" x2="102.9" y2="57.5" stroke="#0A0F1F" stroke-width="2.1"/><text x="106.0" y="67.7" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">OH</text><text x="67.2" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">butan-1-ol</text><line x1="156.3" y1="62.5" x2="179.7" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="179.7" y1="49.0" x2="179.7" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="179.7" y1="49.0" x2="203.1" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="203.1" y1="62.5" x2="226.5" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="174.2" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">OH</text><text x="191.4" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">butan-2-ol</text><line x1="289.6" y1="62.5" x2="313.0" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="313.0" y1="49.0" x2="313.0" y2="22.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="313.0" y1="49.0" x2="336.4" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="336.4" y1="62.5" x2="351.1" y2="54.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="354.2" y="54.2" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">OH</text><text x="327.1" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">2-méthylpropan-1-ol</text><line x1="464.9" y1="62.5" x2="488.3" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="488.3" y1="49.0" x2="488.3" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="488.3" y1="49.0" x2="511.7" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="488.3" y1="49.0" x2="488.3" y2="76.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="482.8" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">OH</text><text x="488.3" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">2-méthylpropan-2-ol</text></svg></figure>

:::

### 5. Les polymères

::: def
Un **polymère** est une macromolécule formée d’un **motif** qui se répète un grand nombre de fois. Il est obtenu à partir de petites molécules, les **monomères**. On le note $\ce{-(motif)_{n}}{-}$.
:::

::: exemple
L’éthène $\ce{CH2=CH2}$ donne le **polyéthylène** : $\ce{n CH2=CH2 -> -(CH2-CH2)_{n}}{-}$. Le motif est $\ce{-CH2-CH2}{-}$.
:::

| Polymères naturels | Polymères synthétiques |
|---|---|
| cellulose (papier, coton) | polyéthylène (sacs, bouteilles) |
| amidon (aliments) | polystyrène (emballages) |
| protéines : soie, laine | polyester, nylon (textiles) |
| caoutchouc naturel (pneus) | PVC (tuyaux, fenêtres) |

### 6. Optimiser une étape de synthèse

::: prop Aller plus vite
- **Chauffer** (chauffage à reflux) : la température est un facteur cinétique.
- Augmenter la **concentration** des réactifs.
- Utiliser un **catalyseur**.
:::

::: prop Augmenter le rendement
Quand la transformation est limitée par un équilibre, on **déplace** l’équilibre dans le sens direct :
- en mettant un **réactif en excès** (de préférence le moins cher et le moins polluant) ;
- en **éliminant un produit** du milieu au fur et à mesure (par distillation, par exemple).

Dans les deux cas, $Q_r$ devient plus petit que $K$ : le système évolue dans le sens direct.
:::

::: attention
Un catalyseur et un chauffage agissent sur la **vitesse**. Un catalyseur ne change **pas** le rendement à l’équilibre.
:::

::: rappel
$$\text{rendement} = \dfrac{n(\text{produit obtenu})}{n(\text{produit maximal})}$$
:::

## Exercices

*Masses molaires (g·mol⁻¹) : <span style="white-space:nowrap">H : 1,0</span> ; <span style="white-space:nowrap">C : 12,0</span> ; <span style="white-space:nowrap">N : 14,0</span> ; <span style="white-space:nowrap">O : 16,0</span> ; <span style="white-space:nowrap">Cl : 35,5</span>.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Deux molécules de même formule brute mais d’enchaînements différents sont des …
2. Une chaîne qui contient une liaison $\ce{C=C}$ est …
3. Le groupe $\ce{-CO-NH2}$ caractérise la famille des …
4. Un polymère est formé d’un … qui se répète.

::: corrige
1. isomères de constitution
2. insaturée
3. amides
4. motif
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Dans une formule topologique, on écrit tous les atomes d’hydrogène.
2. La cellulose est un polymère naturel.
3. Un catalyseur augmente le rendement à l’équilibre.
4. L’éthanoate de méthyle est un ester.

::: corrige
1. **Faux.** On n’écrit que ceux qui sont portés par des atomes **autres que le carbone**.
2. **Vrai.**
3. **Faux.** Il augmente la **vitesse** seulement.
4. **Vrai.**
:::

#### Exercice Reconnaître les familles {Échauffement}
Donner la famille fonctionnelle de chaque molécule.

<figure class="fig"><svg viewBox="0 0 521 132" width="521" height="132" font-family="Inter"><line x1="18.0" y1="62.5" x2="41.4" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="39.0" y1="49.0" x2="39.0" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="43.8" y1="49.0" x2="43.8" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="41.4" y1="49.0" x2="56.1" y2="57.5" stroke="#0A0F1F" stroke-width="2.1"/><text x="41.4" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="59.3" y="67.7" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">NH<tspan dy="4" font-size="72%">2</tspan><tspan dy="-4">​</tspan></text><text x="46.0" y="121.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">A</text><line x1="114.0" y1="62.5" x2="137.3" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="137.3" y1="49.0" x2="160.7" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="160.7" y1="62.5" x2="175.4" y2="54.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="184.1" y="54.2" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">Br</text><text x="151.4" y="121.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">B</text><line x1="228.9" y1="62.5" x2="252.3" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="249.9" y1="49.0" x2="249.9" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="254.7" y1="49.0" x2="254.7" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="252.3" y1="49.0" x2="267.0" y2="57.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="284.3" y1="57.5" x2="299.1" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="252.3" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="275.7" y="67.7" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="264.0" y="121.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">C</text><line x1="339.1" y1="62.5" x2="362.4" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="362.4" y1="49.0" x2="362.4" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="362.4" y1="49.0" x2="385.8" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><text x="356.9" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">NH<tspan dy="4" font-size="72%">2</tspan><tspan dy="-4">​</tspan></text><text x="362.4" y="121.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">D</text><line x1="425.8" y1="62.5" x2="449.2" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="449.2" y1="49.0" x2="472.6" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="475.0" y1="62.5" x2="475.0" y2="79.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="470.2" y1="62.5" x2="470.2" y2="79.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="472.6" y1="62.5" x2="487.3" y2="54.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="472.6" y="94.7" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="490.5" y="54.2" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">OH</text><text x="463.3" y="121.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">E</text></svg></figure>


::: corrige
- A : amide
- B : halogénoalcane
- C : ester
- D : amine
- E : acide carboxylique
:::

#### Exercice De la topologique à la brute {Échauffement}
Donner la formule brute de chaque molécule.

<figure class="fig"><svg viewBox="0 0 369 145" width="369" height="145" font-family="Inter"><line x1="18.0" y1="62.5" x2="41.4" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="41.4" y1="49.0" x2="64.8" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="64.8" y1="62.5" x2="88.1" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="88.1" y1="49.0" x2="111.5" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><text x="64.8" y="135.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">a. pentane</text><line x1="196.3" y1="46.9" x2="219.7" y2="60.4" stroke="#0A0F1F" stroke-width="2.1"/><line x1="193.9" y1="51.1" x2="217.3" y2="64.6" stroke="#0A0F1F" stroke-width="2.1"/><line x1="218.5" y1="62.5" x2="218.5" y2="89.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="218.5" y1="89.5" x2="195.1" y2="103.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="195.1" y1="103.0" x2="171.7" y2="89.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="171.7" y1="89.5" x2="171.7" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="171.7" y1="62.5" x2="195.1" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="195.1" y="135.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">b. cyclohexène</text><line x1="278.7" y1="62.5" x2="302.1" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="299.7" y1="49.0" x2="299.7" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="304.5" y1="49.0" x2="304.5" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="302.1" y1="49.0" x2="325.5" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="325.5" y1="62.5" x2="348.9" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="302.1" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="313.8" y="135.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">c. butanone</text></svg></figure>


::: corrige
- a. $\ce{C5H12}$
- b. $\ce{C6H10}$
- c. $\ce{C4H8O}$
:::

### Niveau 2 · Appliquer

#### Exercice Passer à la formule topologique
Représenter la formule topologique de chaque molécule.
1. $\ce{CH3-CH2-CH2-CH2-OH}$
2. $\ce{CH3-CH2-COOH}$
3. $\ce{CH3-CHCl-CH2-CH3}$
4. $\ce{CH3-CH=CH-CH2-CH3}$

::: corrige
On obtient les formules suivantes.

<figure class="fig"><svg viewBox="0 0 585 132" width="585" height="132" font-family="Inter"><line x1="18.0" y1="62.5" x2="41.4" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="41.4" y1="49.0" x2="64.8" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="64.8" y1="62.5" x2="88.1" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="88.1" y1="49.0" x2="102.9" y2="57.5" stroke="#0A0F1F" stroke-width="2.1"/><text x="106.0" y="67.7" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">OH</text><text x="67.2" y="121.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">1. butan-1-ol</text><line x1="182.9" y1="62.5" x2="206.2" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="206.2" y1="49.0" x2="229.6" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="232.0" y1="62.5" x2="232.0" y2="79.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="227.2" y1="62.5" x2="227.2" y2="79.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="229.6" y1="62.5" x2="244.3" y2="54.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="229.6" y="94.7" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="247.5" y="54.2" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">OH</text><text x="220.3" y="121.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">2. acide propanoïque</text><line x1="343.1" y1="62.5" x2="366.4" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="366.4" y1="49.0" x2="366.4" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="366.4" y1="49.0" x2="389.8" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="389.8" y1="62.5" x2="413.2" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="366.4" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">Cl</text><text x="378.1" y="121.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">3. 2-chlorobutane</text><line x1="471.9" y1="62.5" x2="495.3" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="496.5" y1="46.9" x2="519.9" y2="60.4" stroke="#0A0F1F" stroke-width="2.1"/><line x1="494.1" y1="51.1" x2="517.5" y2="64.6" stroke="#0A0F1F" stroke-width="2.1"/><line x1="518.7" y1="62.5" x2="542.1" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="542.1" y1="49.0" x2="565.5" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><text x="518.7" y="121.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">4. pent-2-ène</text></svg></figure>

:::

#### Exercice Nommer des esters
Nommer chaque ester.
1. $\ce{H-CO-O-CH2-CH3}$
2. $\ce{CH3-CO-O-CH3}$
3. $\ce{CH3-CH2-CH2-CO-O-CH2-CH3}$

Écrire la formule semi-développée de chaque ester.

4. propanoate d’éthyle
5. éthanoate de propyle

::: corrige
1. méthanoate d’éthyle
2. éthanoate de méthyle
3. butanoate d’éthyle
4. $\ce{CH3-CH2-CO-O-CH2-CH3}$
5. $\ce{CH3-CO-O-CH2-CH2-CH3}$
:::

#### Exercice Trouver des isomères
On étudie la formule brute $\ce{C3H6O2}$.
1. Écrire la formule semi-développée d’un acide carboxylique ayant cette formule brute. Le nommer.
2. Écrire les formules semi-développées de deux esters ayant cette formule brute. Les nommer.
3. Représenter les trois formules topologiques.

::: corrige
1. $\ce{CH3-CH2-COOH}$ : acide propanoïque.
2. $\ce{CH3-CO-O-CH3}$ : éthanoate de méthyle ; $\ce{H-CO-O-CH2-CH3}$ : méthanoate d’éthyle.
3. Formules topologiques :

<figure class="fig"><svg viewBox="0 0 475 132" width="475" height="132" font-family="Inter"><line x1="34.3" y1="62.5" x2="57.7" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="57.7" y1="49.0" x2="81.1" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="83.5" y1="62.5" x2="83.5" y2="79.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="78.7" y1="62.5" x2="78.7" y2="79.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="81.1" y1="62.5" x2="95.8" y2="54.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="81.1" y="94.7" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="99.0" y="54.2" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">OH</text><text x="71.8" y="121.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">acide propanoïque</text><line x1="194.5" y1="62.5" x2="217.9" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="215.5" y1="49.0" x2="215.5" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="220.3" y1="49.0" x2="220.3" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="217.9" y1="49.0" x2="232.6" y2="57.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="250.0" y1="57.5" x2="264.7" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="217.9" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="241.3" y="67.7" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="229.6" y="121.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">éthanoate de méthyle</text><line x1="355.1" y1="55.4" x2="369.8" y2="46.9" stroke="#0A0F1F" stroke-width="2.1"/><line x1="357.5" y1="59.6" x2="372.2" y2="51.1" stroke="#0A0F1F" stroke-width="2.1"/><line x1="371.0" y1="49.0" x2="385.7" y2="57.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="403.1" y1="57.5" x2="417.8" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="417.8" y1="49.0" x2="441.2" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><text x="347.6" y="67.7" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="394.4" y="67.7" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="394.2" y="121.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">méthanoate d’éthyle</text></svg></figure>

:::

#### Exercice Motif d’un polymère
Pour chaque polymère, donner le motif et la formule du monomère, qui contient une liaison $\ce{C=C}$.
1. Polyéthylène : $\ce{…-CH2-CH2-CH2-CH2-CH2-CH2-…}$
2. PVC : $\ce{…-CH2-CHCl-CH2-CHCl-CH2-CHCl-…}$
3. Polypropylène : $\ce{-(CH2-CH(CH3))_{n}}{-}$

Citer ensuite une utilisation de chacun.

::: corrige
1. Motif $\ce{-CH2-CH2}{-}$ ; monomère $\ce{CH2=CH2}$ ; par exemple des sacs.
2. Motif $\ce{-CH2-CHCl}{-}$ ; monomère $\ce{CH2=CHCl}$ ; par exemple des tuyaux.
3. Motif $\ce{-CH2-CH(CH3)}{-}$ ; monomère $\ce{CH2=CH-CH3}$ ; par exemple des boîtes alimentaires, des pare-chocs.
:::

### Niveau 3 · Approfondir

#### Exercice Influence d’un excès
On fait réagir un acide et un alcool : $\ce{acide + alcool <=> ester + eau}$, avec $K = 4{,}0$. On part de $1{,}0$ mol d’acide. L’eau n’est pas le solvant.

| $n(\text{alcool})$ initial (mol) | 1,0 | 2,0 | 5,0 |
|---|---|---|---|
| $n(\text{ester})$ final (mol) | 0,67 | 0,85 | 0,95 |

1. Quel est le réactif limitant dans les deux derniers cas ? Calculer le rendement dans les trois cas.
2. Quel est l’effet de l’excès d’alcool ?
3. Pour $2{,}0$ mol d’alcool, vérifier que $Q_r$ est proche de $K$ dans l’état final.
4. Expliquer l’effet de l’excès avec $Q_r$ et $K$.

::: corrige
1. L’acide. Le maximum est $1{,}0$ mol d’ester dans les trois cas : les rendements sont $67$ %, $85$ % et $95$ %.
2. Il augmente le rendement.
3. $Q_r = \dfrac{0{,}85 \times 0{,}85}{(1{,}0 - 0{,}85) \times (2{,}0 - 0{,}85)} = \dfrac{0{,}7225}{0{,}15 \times 1{,}15} \approx 4{,}2$ : c’est proche de $4{,}0$, aux arrondis près.
4. Ajouter de l’alcool augmente le dénominateur de $Q_r$ : $Q_r < K$, le système évolue dans le sens direct et forme davantage d’ester.
:::

#### Exercice Éliminer un produit
On prépare le méthanoate d’éthyle à partir d’acide méthanoïque et d’éthanol, en présence d’acide sulfurique. On chauffe et on distille l’ester au fur et à mesure.

| Espèce | acide méthanoïque | éthanol | méthanoate d’éthyle | eau |
|---|---|---|---|---|
| **Température d’ébullition (°C)** | 101 | 78 | 54 | 100 |

1. Écrire l’équation de la réaction.
2. Quel est le rôle de l’acide sulfurique ?
3. Pourquoi l’ester est-il le premier à distiller ?
4. Expliquer pourquoi le rendement augmente.

::: corrige
1. $\ce{HCOOH + C2H5OH <=> HCOOC2H5 + H2O}$
2. C’est un catalyseur : il augmente la vitesse.
3. Il a la température d’ébullition la plus basse.
4. L’ester quitte le milieu : $Q_r$ diminue et reste inférieur à $K$, le système évolue donc dans le sens direct.
:::

#### Exercice Vitesse ou rendement ?
Pour chaque modification, dire si elle agit sur la vitesse, sur le rendement d’une réaction limitée par un équilibre, ou sur les deux.
1. Ajouter un catalyseur.
2. Mettre un des réactifs en large excès.
3. Retirer l’eau formée avec un appareil adapté.
4. Diluer le mélange réactionnel dans un solvant inerte. (Donner seulement l’effet sur la vitesse.)

::: corrige
1. La vitesse seulement.
2. Le rendement ; la vitesse aussi, car la concentration de ce réactif est plus grande.
3. Le rendement.
4. La vitesse diminue, car les concentrations sont plus petites.
:::

### Niveau 4 · Problèmes

#### Exercice L’arôme de banane
L’éthanoate de 3-méthylbutyle a une odeur de banane. On chauffe à reflux $16{,}3$ g d’alcool isoamylique $\ce{C5H12O}$ et $30{,}0$ g d’acide éthanoïque $\ce{C2H4O2}$, avec un peu d’acide sulfurique. Après purification, on obtient $19{,}5$ g d’ester $\ce{C7H14O2}$. La réaction est $\ce{C2H4O2 + C5H12O <=> C7H14O2 + H2O}$.

<figure class="fig"><svg viewBox="0 0 214 104" width="214" height="104" font-family="Inter"><line x1="35.7" y1="62.5" x2="59.0" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="56.6" y1="49.0" x2="56.6" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="61.4" y1="49.0" x2="61.4" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="59.0" y1="49.0" x2="73.8" y2="57.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="91.1" y1="57.5" x2="105.8" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="105.8" y1="49.0" x2="129.2" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="129.2" y1="62.5" x2="152.6" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="152.6" y1="49.0" x2="175.9" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="152.6" y1="49.0" x2="152.6" y2="22.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="59.0" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="82.4" y="67.7" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="105.8" y="94.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">éthanoate de 3-méthylbutyle</text></svg></figure>


1. Vérifier avec la formule topologique que la formule brute est $\ce{C7H14O2}$.
2. Calculer les quantités de matière des réactifs. Quel est le réactif limitant ?
3. Calculer la masse maximale d’ester, puis le rendement.
4. Citer les deux choix du protocole qui accélèrent la réaction, et celui qui augmente le rendement.

::: corrige
1. On compte $7$ carbones et $2$ oxygènes. Hydrogènes : $3 + 2 + 2 + 1 + 3 + 3 = 14$ (le premier $3$ est celui du $\ce{CH3}$ lié au $\ce{C=O}$).
2. Alcool : $\dfrac{16{,}3}{88{,}0} \approx 0{,}185$ mol. Acide : $\dfrac{30{,}0}{60{,}0} = 0{,}500$ mol. L’alcool est limitant.
3. $m_{\text{max}} = 0{,}1852 \times 130{,}0 \approx 24{,}1$ g. Rendement : $\dfrac{19{,}5}{24{,}1} \approx 0{,}81$, soit $81$ %.
4. Le chauffage et l’acide sulfurique (catalyseur) accélèrent ; l’excès d’acide éthanoïque augmente le rendement.
:::

#### Exercice Un plastique biosourcé
L’acide polylactique (PLA) est fabriqué à partir de l’amidon de maïs. Il a pour formule $\ce{-(O-CH(CH3)-CO)_{n}}{-}$.
1. Écrire le motif et calculer sa masse molaire.
2. Quel groupe caractéristique se répète le long de la chaîne ? À quelle famille de polymères appartient le PLA ?
3. Une macromolécule de PLA a une masse molaire de $1{,}44 \times 10^5$ g·mol⁻¹. Calculer le nombre $n$ de motifs.
4. L’amidon est-il un polymère naturel ou synthétique ? Et le PLA ?
5. Quel est l’intérêt du PLA par rapport au polyéthylène, issu du pétrole ?

::: corrige
1. $\ce{-O-CH(CH3)-CO}{-}$, soit $\ce{C3H4O2}$ : $3 \times 12{,}0 + 4 \times 1{,}0 + 2 \times 16{,}0 = 72{,}0$ g·mol⁻¹.
2. Le groupe ester : c’est un polyester.
3. $n = \dfrac{1{,}44 \times 10^5}{72{,}0} = 2{,}00 \times 10^3$.
4. L’amidon est naturel ; le PLA est synthétique (même si sa matière première est végétale).
5. Sa matière première est renouvelable, et il est compostable dans des installations industrielles.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
On étudie la molécule de l’acide lactique, $\ce{CH3-CH(OH)-COOH}$.
1. Représenter sa formule topologique.
2. Nommer ses groupes caractéristiques.
3. Écrire sa formule brute.
4. Le glycéraldéhyde $\ce{HO-CH2-CH(OH)-CHO}$ est-il un isomère de constitution de l’acide lactique ? Justifier.
5. On fait réagir l’acide lactique avec l’éthanol. Écrire la formule semi-développée de l’ester obtenu.
6. Citer deux moyens d’augmenter le rendement de cette réaction limitée.

::: corrige
1. Formule topologique :

<figure class="fig"><svg viewBox="0 0 125 132" width="125" height="132" font-family="Inter"><line x1="24.1" y1="62.5" x2="47.5" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="47.5" y1="49.0" x2="47.5" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="47.5" y1="49.0" x2="70.9" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="73.3" y1="62.5" x2="73.3" y2="79.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="68.5" y1="62.5" x2="68.5" y2="79.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="70.9" y1="62.5" x2="85.6" y2="54.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="42.0" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">OH</text><text x="70.9" y="94.7" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="88.8" y="54.2" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">OH</text><text x="61.6" y="121.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">acide lactique</text></svg></figure>


2. Hydroxyle ($\ce{-OH}$) et carboxyle ($\ce{-COOH}$).
3. $\ce{C3H6O3}$
4. Oui : sa formule brute est aussi $\ce{C3H6O3}$, mais l’enchaînement des atomes est différent.
5. $\ce{CH3-CH(OH)-CO-O-CH2-CH3}$
6. Mettre un réactif (l’éthanol) en excès ; éliminer un produit (l’eau ou l’ester) du milieu.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
L’acétanilide $\ce{C8H9NO}$ est préparé à partir d’aniline $\ce{C6H7N}$ et d’anhydride éthanoïque $\ce{C4H6O3}$. La réaction, totale, est $\ce{C6H7N + C4H6O3 -> C8H9NO + C2H4O2}$. On chauffe à reflux $9{,}3$ g d’aniline et $15{,}3$ g d’anhydride. On obtient $10{,}8$ g d’acétanilide.

<figure class="fig"><svg viewBox="0 0 242 145" width="242" height="145" font-family="Inter"><line x1="42.6" y1="46.9" x2="66.0" y2="60.4" stroke="#0A0F1F" stroke-width="2.1"/><line x1="40.2" y1="51.1" x2="63.6" y2="64.6" stroke="#0A0F1F" stroke-width="2.1"/><line x1="64.8" y1="62.5" x2="64.8" y2="89.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="66.0" y1="91.6" x2="42.6" y2="105.1" stroke="#0A0F1F" stroke-width="2.1"/><line x1="63.6" y1="87.4" x2="40.2" y2="100.9" stroke="#0A0F1F" stroke-width="2.1"/><line x1="41.4" y1="103.0" x2="18.0" y2="89.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="15.6" y1="89.5" x2="15.6" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="20.4" y1="89.5" x2="20.4" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="18.0" y1="62.5" x2="41.4" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="41.4" y1="49.0" x2="41.4" y2="32.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="35.9" y="27.2" fill="#0A0F1F" font-size="14.5" text-anchor="start" font-weight="700">NH<tspan dy="4" font-size="72%">2</tspan><tspan dy="-4">​</tspan></text><text x="41.4" y="135.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">aniline</text><line x1="129.3" y1="46.9" x2="152.7" y2="60.4" stroke="#0A0F1F" stroke-width="2.1"/><line x1="126.9" y1="51.1" x2="150.3" y2="64.6" stroke="#0A0F1F" stroke-width="2.1"/><line x1="151.5" y1="62.5" x2="151.5" y2="89.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="152.7" y1="91.6" x2="129.3" y2="105.1" stroke="#0A0F1F" stroke-width="2.1"/><line x1="150.3" y1="87.4" x2="126.9" y2="100.9" stroke="#0A0F1F" stroke-width="2.1"/><line x1="128.1" y1="103.0" x2="104.8" y2="89.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="102.4" y1="89.5" x2="102.4" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="107.2" y1="89.5" x2="107.2" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="104.8" y1="62.5" x2="128.1" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="151.5" y1="62.5" x2="166.2" y2="54.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="183.6" y1="54.0" x2="198.3" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="200.7" y1="62.5" x2="200.7" y2="79.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="195.9" y1="62.5" x2="195.9" y2="79.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="198.3" y1="62.5" x2="221.7" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="174.9" y="54.2" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">N</text><text x="174.9" y="40.0" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">H</text><text x="198.3" y="94.7" fill="#0A0F1F" font-size="14.5" text-anchor="middle" font-weight="700">O</text><text x="163.2" y="135.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">acétanilide</text></svg></figure>


1. À quelle famille appartient l’aniline ? Et l’acétanilide ?
2. Vérifier la formule brute de l’acétanilide avec sa formule topologique.
3. Quel est l’intérêt du chauffage à reflux ?
4. Déterminer le réactif limitant.
5. Calculer le rendement.

::: corrige
1. L’aniline est une amine, l’acétanilide un amide.
2. Carbones : $6 + 2 = 8$. Hydrogènes : $5 + 1 + 3 = 9$ (cycle, $\ce{NH}$, $\ce{CH3}$). Un azote, un oxygène.
3. Il accélère la réaction sans perte de matière, car les vapeurs se condensent et retombent.
4. $n(\text{aniline}) = \dfrac{9{,}3}{93{,}0} = 0{,}10$ mol ; $n(\text{anhydride}) = \dfrac{15{,}3}{102{,}0} = 0{,}150$ mol. L’aniline est limitante.
5. $m_{\text{max}} = 0{,}10 \times 135{,}0 = 13{,}5$ g ; rendement : $\dfrac{10{,}8}{13{,}5} = 0{,}80$, soit $80$ %.
:::

#### Exercice Défi : tous les isomères {Approfondissement}
On cherche les molécules de formule brute $\ce{C4H8}$.
1. Représenter en formule topologique les trois alcènes à chaîne ouverte qui ont des enchaînements différents.
2. Un squelette cyclique est aussi possible. Représenter le cyclobutane.
3. Expliquer pourquoi une molécule à chaîne ouverte et saturée ne convient pas.

::: corrige
1. Ce sont les trois premières formules ci-dessous.
2. C’est la dernière formule ci-dessous.

<figure class="fig"><svg viewBox="0 0 459 118" width="459" height="118" font-family="Inter"><line x1="16.8" y1="60.4" x2="40.2" y2="46.9" stroke="#0A0F1F" stroke-width="2.1"/><line x1="19.2" y1="64.6" x2="42.6" y2="51.1" stroke="#0A0F1F" stroke-width="2.1"/><line x1="41.4" y1="49.0" x2="64.8" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><line x1="64.8" y1="62.5" x2="88.1" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="53.1" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">but-1-ène</text><line x1="128.1" y1="62.5" x2="151.5" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="152.7" y1="46.9" x2="176.1" y2="60.4" stroke="#0A0F1F" stroke-width="2.1"/><line x1="150.3" y1="51.1" x2="173.7" y2="64.6" stroke="#0A0F1F" stroke-width="2.1"/><line x1="174.9" y1="62.5" x2="198.3" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="163.2" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">but-2-ène</text><line x1="261.9" y1="62.5" x2="285.3" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="282.9" y1="49.0" x2="282.9" y2="22.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="287.7" y1="49.0" x2="287.7" y2="22.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="285.3" y1="49.0" x2="308.7" y2="62.5" stroke="#0A0F1F" stroke-width="2.1"/><text x="285.3" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">2-méthylpropène</text><line x1="392.2" y1="49.0" x2="419.1" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="419.1" y1="49.0" x2="419.1" y2="76.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="419.1" y1="76.0" x2="392.2" y2="76.0" stroke="#0A0F1F" stroke-width="2.1"/><line x1="392.2" y1="76.0" x2="392.2" y2="49.0" stroke="#0A0F1F" stroke-width="2.1"/><text x="405.7" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">cyclobutane</text></svg></figure>


3. Un alcane à $4$ carbones a pour formule $\ce{C4H10}$ : il a deux hydrogènes de plus. Il faut donc une double liaison ou un cycle.
:::
