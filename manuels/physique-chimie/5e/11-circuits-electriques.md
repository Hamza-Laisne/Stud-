---
titre: Circuits en série et en dérivation
niveau: 5e
matiere: physique-chimie
numero: 11
objectifs: Schématiser un circuit | Reconnaître série et dérivation | Prévoir le fonctionnement des lampes | Éviter le court-circuit et l’électrisation
---

## Le cours

### 1. Le circuit et ses symboles

::: rappel
Pour qu’un courant circule, il faut un **générateur** (pile, batterie) et un circuit **fermé**. Les appareils qui reçoivent l’énergie électrique (lampe, moteur) sont des **récepteurs**.
:::

::: def Dipôle
Un **dipôle** est un composant électrique qui possède **deux bornes** : pile, lampe, moteur, interrupteur…
:::

<figure class="fig"><svg viewBox="0 0 586 170" width="586" height="170" font-family="Inter"><line x1="34.0" y1="40.0" x2="69.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="79.0" y1="40.0" x2="114.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="69.0" y1="25.0" x2="69.0" y2="55.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="79.0" y1="32.0" x2="79.0" y2="48.0" stroke="#0A0F1F" stroke-width="4"/><text x="59.0" y="32.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="89.0" y="32.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><text x="74.0" y="77.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">pile</text><line x1="180.0" y1="40.0" x2="207.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="233.0" y1="40.0" x2="260.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="220.0" cy="40.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="210.8" y1="30.8" x2="229.2" y2="49.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="210.8" y1="49.2" x2="229.2" y2="30.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="220.0" y="77.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">lampe</text><line x1="326.0" y1="40.0" x2="353.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="379.0" y1="40.0" x2="406.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="366.0" cy="40.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="366.0" y="45.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="366.0" y="77.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">moteur</text><line x1="472.0" y1="40.0" x2="497.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="527.0" y1="40.0" x2="552.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="499.0" y1="40.0" x2="522.0" y2="26.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="499.0" cy="40.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="525.0" cy="40.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="512.0" y="77.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">interrupteur ouvert</text><line x1="34.0" y1="122.0" x2="59.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="89.0" y1="122.0" x2="114.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="59.0" y1="122.0" x2="89.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="61.0" cy="122.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="87.0" cy="122.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="74.0" y="159.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">interrupteur fermé</text><line x1="180.0" y1="122.0" x2="211.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="229.0" y1="122.0" x2="260.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="211.0" y1="122.0" x2="229.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="211.0,113.0 211.0,131.0 229.0,122.0" fill="#0A0F1F" stroke="#0A0F1F"/><line x1="229.0" y1="112.0" x2="229.0" y2="132.0" stroke="#0A0F1F" stroke-width="2.2"/><text x="220.0" y="159.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">diode</text><line x1="326.0" y1="122.0" x2="357.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="375.0" y1="122.0" x2="406.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="357.0" y1="122.0" x2="375.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="357.0,113.0 357.0,131.0 375.0,122.0" fill="#0A0F1F" stroke="#0A0F1F"/><line x1="375.0" y1="112.0" x2="375.0" y2="132.0" stroke="#0A0F1F" stroke-width="2.2"/><line x1="367.0" y1="109.0" x2="372.4" y2="100.5" stroke="#0A0F1F" stroke-width="1.3"/><polygon points="374.0,98.0 369.8,100.8 373.3,102.9" fill="#0A0F1F"/><line x1="375.0" y1="109.0" x2="380.4" y2="100.5" stroke="#0A0F1F" stroke-width="1.3"/><polygon points="382.0,98.0 377.8,100.8 381.3,102.9" fill="#0A0F1F"/><text x="366.0" y="159.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">DEL</text><line x1="472.0" y1="122.0" x2="493.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="531.0" y1="122.0" x2="552.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="493.0" y="114.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="512.0" y="159.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">résistance</text></svg></figure>


::: prop Conducteurs et isolants
- Un **conducteur** laisse passer le courant : les métaux, le graphite, l’eau salée (et l’eau du robinet, un peu).
- Un **isolant** ne laisse pas passer le courant : le plastique, le verre, le bois sec, l’air.
:::

### 2. Le sens du courant

::: prop
Dans le circuit, à l’extérieur du générateur, le courant circule de la borne **+** vers la borne **−**. C’est le **sens conventionnel** du courant.
:::

<figure class="fig"><svg viewBox="0 0 318 136" width="318" height="136" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="112.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="112.3" y1="19.0" x2="112.3" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="122.3" y1="26.0" x2="122.3" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="102.3" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="132.3" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="122.3" y1="34.0" x2="185.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="185.7" y1="34.0" x2="215.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="187.7" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="213.7" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="215.7" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="50.0,34 61.0,28 61.0,40" fill="#FF5A4E"/><text x="56.0" y="23.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">courant</text><line x1="34.0" y1="100.0" x2="146.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="159.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="149.8" y1="90.8" x2="168.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="149.8" y1="109.2" x2="168.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="159.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L</text><line x1="172.0" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/></svg><figcaption>Le courant sort par la borne + de la pile.</figcaption></figure>


::: prop Diode et DEL
Une **diode** ne laisse passer le courant que dans **un seul sens** : celui de la flèche de son symbole (sens passant). Une **DEL** est une diode qui émet de la lumière. Dans le sens **bloquant**, elle se comporte comme un interrupteur ouvert, et tout le circuit en série s’arrête.
:::

::: attention
On protège toujours une DEL avec une **résistance** placée en série : sans elle, la DEL peut être détruite.
:::

### 3. Circuit en série

::: def Circuit en série
Les dipôles sont **en série** quand ils sont branchés les uns à la suite des autres : ils forment **une seule boucle**.
:::

<figure class="fig"><svg viewBox="0 0 318 136" width="318" height="136" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="112.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="112.3" y1="19.0" x2="112.3" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="122.3" y1="26.0" x2="122.3" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="102.3" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="132.3" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="122.3" y1="34.0" x2="185.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="185.7" y1="34.0" x2="215.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="187.7" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="213.7" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="215.7" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="104.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="117.3" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="108.1" y1="90.8" x2="126.5" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="108.1" y1="109.2" x2="126.5" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="117.3" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="130.3" y1="100.0" x2="187.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="200.7" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="191.5" y1="90.8" x2="209.9" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="191.5" y1="109.2" x2="209.9" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="200.7" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="213.7" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/></svg><figcaption>Deux lampes en série : une seule boucle.</figcaption></figure>


::: prop
Dans un circuit en série :
- si un dipôle est retiré ou grillé, le circuit est ouvert et **tout s’arrête** ;
- plus on ajoute de lampes, **moins** elles brillent (avec la même pile) ;
- l’ordre des dipôles ne change rien.
:::

### 4. Circuit en dérivation

::: def Circuit en dérivation
Les dipôles sont **en dérivation** quand ils sont branchés sur des boucles différentes. Le circuit possède alors des **nœuds** : des points où se rejoignent au moins trois fils. Une portion de circuit entre deux nœuds est une **branche**.
:::

<figure class="fig"><svg viewBox="0 0 318 202" width="318" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="112.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="112.3" y1="19.0" x2="112.3" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="122.3" y1="26.0" x2="122.3" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="102.3" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="132.3" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="122.3" y1="34.0" x2="185.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="185.7" y1="34.0" x2="215.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="187.7" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="213.7" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="215.7" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="146.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="159.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="149.8" y1="90.8" x2="168.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="149.8" y1="109.2" x2="168.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="159.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="172.0" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="166.0" x2="146.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="159.0" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="149.8" y1="156.8" x2="168.2" y2="175.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="149.8" y1="175.2" x2="168.2" y2="156.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="159.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="172.0" y1="166.0" x2="284.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="284.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="end" font-weight="700">A</text><text x="293.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">B</text></svg><figcaption>Deux lampes en dérivation : A et B sont les nœuds. La branche de la pile est la branche principale.</figcaption></figure>


::: prop
Dans un circuit en dérivation :
- si une lampe grille, les autres **continuent de briller** ;
- des lampes identiques branchées en dérivation brillent **normalement**, même si on en ajoute, tant que le générateur le supporte.
:::

::: exemple À la maison
Tous les appareils d’une maison sont branchés **en dérivation** : on peut éteindre le salon sans éteindre la cuisine.
:::

::: methode Série ou dérivation ?
1. Partir de la borne + de la pile et suivre le fil avec le doigt.
2. Si l’on arrive à la borne − **sans jamais avoir à choisir** entre deux chemins : tout est en série.
3. S’il y a un **choix** de chemins (un nœud) : il y a une dérivation.
:::

### 5. Les dangers

::: def Court-circuit
Un dipôle est en **court-circuit** quand ses deux bornes sont reliées par un simple fil. Le courant passe par le fil.
- Court-circuit d’une **lampe** : elle s’éteint.
- Court-circuit du **générateur** : le courant devient très grand, les fils chauffent, il y a un **risque d’incendie**. C’est interdit !
:::

::: attention Protéger les personnes et les installations
- Ne jamais toucher une prise, un fil dénudé ou un appareil électrique avec les mains mouillées. Le corps humain est conducteur : on risque l’**électrisation** et même l’**électrocution** (la mort).
- Couper le courant au **disjoncteur** avant de changer une ampoule ou de réparer.
- Les **fusibles** et les **disjoncteurs** coupent le courant quand il devient trop grand.
- Au collège, on travaille avec des **piles**, jamais avec une prise du secteur.
:::

## Exercices

### Niveau 1 · Schémas et symboles

#### Exercice Reconnaître les symboles {Échauffement}
Nommer chaque dipôle.

<figure class="fig"><svg viewBox="0 0 586 170" width="586" height="170" font-family="Inter"><line x1="34.0" y1="40.0" x2="61.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="87.0" y1="40.0" x2="114.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="74.0" cy="40.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="74.0" y="45.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="74.0" y="77.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">A</text><line x1="180.0" y1="40.0" x2="211.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="229.0" y1="40.0" x2="260.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="211.0" y1="40.0" x2="229.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="211.0,31.0 211.0,49.0 229.0,40.0" fill="#0A0F1F" stroke="#0A0F1F"/><line x1="229.0" y1="30.0" x2="229.0" y2="50.0" stroke="#0A0F1F" stroke-width="2.2"/><line x1="221.0" y1="27.0" x2="226.4" y2="18.5" stroke="#0A0F1F" stroke-width="1.3"/><polygon points="228.0,16.0 223.8,18.8 227.3,20.9" fill="#0A0F1F"/><line x1="229.0" y1="27.0" x2="234.4" y2="18.5" stroke="#0A0F1F" stroke-width="1.3"/><polygon points="236.0,16.0 231.8,18.8 235.3,20.9" fill="#0A0F1F"/><text x="220.0" y="77.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">B</text><line x1="326.0" y1="40.0" x2="351.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="381.0" y1="40.0" x2="406.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="353.0" y1="40.0" x2="376.0" y2="26.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="353.0" cy="40.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="379.0" cy="40.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="366.0" y="77.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">C</text><line x1="472.0" y1="40.0" x2="493.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="531.0" y1="40.0" x2="552.0" y2="40.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="493.0" y="32.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="512.0" y="77.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">D</text><line x1="34.0" y1="122.0" x2="69.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="79.0" y1="122.0" x2="114.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="69.0" y1="107.0" x2="69.0" y2="137.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="79.0" y1="114.0" x2="79.0" y2="130.0" stroke="#0A0F1F" stroke-width="4"/><text x="59.0" y="114.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="89.0" y="114.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><text x="74.0" y="159.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">E</text><line x1="180.0" y1="122.0" x2="211.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="229.0" y1="122.0" x2="260.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="211.0" y1="122.0" x2="229.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="211.0,113.0 211.0,131.0 229.0,122.0" fill="#0A0F1F" stroke="#0A0F1F"/><line x1="229.0" y1="112.0" x2="229.0" y2="132.0" stroke="#0A0F1F" stroke-width="2.2"/><text x="220.0" y="159.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">F</text><line x1="326.0" y1="122.0" x2="353.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="379.0" y1="122.0" x2="406.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="366.0" cy="122.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="356.8" y1="112.8" x2="375.2" y2="131.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="356.8" y1="131.2" x2="375.2" y2="112.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="366.0" y="159.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">G</text><line x1="472.0" y1="122.0" x2="497.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="527.0" y1="122.0" x2="552.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="497.0" y1="122.0" x2="527.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="499.0" cy="122.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="525.0" cy="122.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="512.0" y="159.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">H</text></svg></figure>


::: corrige
- **A** : moteur ; **B** : DEL ; **C** : interrupteur ouvert ; **D** : résistance.
- **E** : pile ; **F** : diode ; **G** : lampe ; **H** : interrupteur fermé.
:::

#### Exercice Compléter {Échauffement}
Recopier et compléter avec : nœud, dérivation, boucle, dipôle.
1. Une lampe possède deux bornes : c’est un …
2. Un circuit en série forme une seule …
3. Un … est un point où se rejoignent au moins trois fils.
4. Dans une maison, les appareils sont branchés en …

::: corrige
1. Une lampe possède deux bornes : c’est un **dipôle**.
2. Un circuit en série forme une seule **boucle**.
3. Un **nœud** est un point où se rejoignent au moins trois fils.
4. Dans une maison, les appareils sont branchés en **dérivation**.
:::

#### Exercice Conducteur ou isolant ?
Classer : cuivre, plastique, mine de crayon (graphite), verre, eau salée, aluminium, bois sec, air.

::: corrige
- **Conducteurs** : cuivre, mine de crayon, eau salée, aluminium.
- **Isolants** : plastique, verre, bois sec, air.
:::

#### Exercice Série ou dérivation ? {Échauffement}
Pour chaque circuit, dire si les deux lampes sont en série ou en dérivation.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 238 202" width="186" height="158" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="204.0" y1="34.0" x2="204.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="114.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="114.0" y1="19.0" x2="114.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="124.0" y1="26.0" x2="124.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="104.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="134.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="124.0" y1="34.0" x2="204.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="106.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="119.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="109.8" y1="90.8" x2="128.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="109.8" y1="109.2" x2="128.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><line x1="132.0" y1="100.0" x2="204.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="166.0" x2="106.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="119.0" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="109.8" y1="156.8" x2="128.2" y2="175.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="109.8" y1="175.2" x2="128.2" y2="156.8" stroke="#0A0F1F" stroke-width="1.6"/><line x1="132.0" y1="166.0" x2="204.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="204.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg><figcaption>Circuit A</figcaption></figure><figure class="fig"><svg viewBox="0 0 238 136" width="186" height="106" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="204.0" y1="34.0" x2="204.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="114.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="114.0" y1="19.0" x2="114.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="124.0" y1="26.0" x2="124.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="104.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="134.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="124.0" y1="34.0" x2="204.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="77.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="90.7" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="81.5" y1="90.8" x2="99.9" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="81.5" y1="109.2" x2="99.9" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><line x1="103.7" y1="100.0" x2="134.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="147.3" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="138.1" y1="90.8" x2="156.5" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="138.1" y1="109.2" x2="156.5" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><line x1="160.3" y1="100.0" x2="204.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/></svg><figcaption>Circuit B</figcaption></figure><figure class="fig"><svg viewBox="0 0 238 136" width="186" height="106" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="204.0" y1="34.0" x2="204.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="85.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="85.7" y1="19.0" x2="85.7" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="95.7" y1="26.0" x2="95.7" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="75.7" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="105.7" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="95.7" y1="34.0" x2="134.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="147.3" cy="34.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="138.1" y1="24.8" x2="156.5" y2="43.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="138.1" y1="43.2" x2="156.5" y2="24.8" stroke="#0A0F1F" stroke-width="1.6"/><line x1="160.3" y1="34.0" x2="204.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="106.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="119.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="109.8" y1="90.8" x2="128.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="109.8" y1="109.2" x2="128.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><line x1="132.0" y1="100.0" x2="204.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/></svg><figcaption>Circuit C</figcaption></figure></div>


::: corrige
- **A** : en dérivation (il y a deux nœuds et deux branches pour les lampes).
- **B** : en série (une seule boucle).
- **C** : en série. Les lampes ne sont pas dessinées sur la même ligne, mais il n’y a qu’une seule boucle.
:::

#### Exercice Dessiner
Dessiner le schéma :
1. d’un circuit avec une pile, un interrupteur fermé, une lampe et un moteur en série
2. d’un circuit avec une pile, une lampe et un moteur en dérivation

::: corrige
Voici un schéma possible pour chaque circuit :

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 268 136" width="268" height="136" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="234.0" y1="34.0" x2="234.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="95.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="95.7" y1="19.0" x2="95.7" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="105.7" y1="26.0" x2="105.7" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="85.7" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="115.7" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="105.7" y1="34.0" x2="152.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="152.3" y1="34.0" x2="182.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="154.3" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="180.3" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="182.3" y1="34.0" x2="234.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="87.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="100.7" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="91.5" y1="90.8" x2="109.9" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="91.5" y1="109.2" x2="109.9" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><line x1="113.7" y1="100.0" x2="154.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="167.3" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="167.3" y="105.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><line x1="180.3" y1="100.0" x2="234.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/></svg><figcaption>1. En série</figcaption></figure><figure class="fig"><svg viewBox="0 0 268 202" width="268" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="234.0" y1="34.0" x2="234.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="129.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="129.0" y1="19.0" x2="129.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="139.0" y1="26.0" x2="139.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="119.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="149.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="139.0" y1="34.0" x2="234.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="121.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="134.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="124.8" y1="90.8" x2="143.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="124.8" y1="109.2" x2="143.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><line x1="147.0" y1="100.0" x2="234.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="166.0" x2="121.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="134.0" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="134.0" y="171.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><line x1="147.0" y1="166.0" x2="234.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="234.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg><figcaption>2. En dérivation</figcaption></figure></div>

:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Le courant sort du générateur par la borne −.
2. Dans un circuit en série, si une lampe grille, les autres s’éteignent.
3. Une diode laisse passer le courant dans les deux sens.
4. L’ordre des dipôles d’un circuit en série change l’éclat des lampes.

::: corrige
1. **Faux.** Il sort par la borne **+**.
2. **Vrai.**
3. **Faux.** Elle ne le laisse passer que dans **un seul** sens.
4. **Faux.** L’ordre des dipôles ne change rien.
:::

### Niveau 2 · Prévoir

#### Exercice Quelle lampe s’éteint ? {Échauffement}
On dévisse la lampe L₁. Que devient L₂ dans chaque circuit ?

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 258 136" width="258" height="136" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="224.0" y1="34.0" x2="224.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="124.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="124.0" y1="19.0" x2="124.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="134.0" y1="26.0" x2="134.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="114.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="144.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="134.0" y1="34.0" x2="224.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="84.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="97.3" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="88.1" y1="90.8" x2="106.5" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="88.1" y1="109.2" x2="106.5" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="97.3" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="110.3" y1="100.0" x2="147.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="160.7" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="151.5" y1="90.8" x2="169.9" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="151.5" y1="109.2" x2="169.9" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="160.7" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="173.7" y1="100.0" x2="224.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/></svg><figcaption>Circuit 1</figcaption></figure><figure class="fig"><svg viewBox="0 0 258 202" width="258" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="224.0" y1="34.0" x2="224.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="124.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="124.0" y1="19.0" x2="124.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="134.0" y1="26.0" x2="134.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="114.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="144.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="134.0" y1="34.0" x2="224.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="116.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="129.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="119.8" y1="90.8" x2="138.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="119.8" y1="109.2" x2="138.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="129.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="142.0" y1="100.0" x2="224.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="166.0" x2="116.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="129.0" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="119.8" y1="156.8" x2="138.2" y2="175.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="119.8" y1="175.2" x2="138.2" y2="156.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="129.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="142.0" y1="166.0" x2="224.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="224.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg><figcaption>Circuit 2</figcaption></figure></div>


::: corrige
- **Circuit 1** (série) : L₂ **s’éteint**, car le circuit est ouvert.
- **Circuit 2** (dérivation) : L₂ **continue de briller**, car sa boucle avec la pile est toujours fermée.
:::

#### Exercice Quel interrupteur ?
Dans ce circuit, K₁ et K₂ sont des interrupteurs.

<figure class="fig"><svg viewBox="0 0 338 202" width="338" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="304.0" y1="34.0" x2="304.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="119.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="119.0" y1="19.0" x2="119.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="129.0" y1="26.0" x2="129.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="109.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="139.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="129.0" y1="34.0" x2="199.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="201.0" y1="34.0" x2="224.0" y2="20.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="201.0" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="227.0" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="214.0" y="14.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">K₁</text><line x1="229.0" y1="34.0" x2="304.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="156.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="169.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="159.8" y1="90.8" x2="178.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="159.8" y1="109.2" x2="178.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="169.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="182.0" y1="100.0" x2="304.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="166.0" x2="109.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="111.0" y1="166.0" x2="134.0" y2="152.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="111.0" cy="166.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="137.0" cy="166.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="124.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">K₂</text><line x1="139.0" y1="166.0" x2="201.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="214.0" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="204.8" y1="156.8" x2="223.2" y2="175.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="204.8" y1="175.2" x2="223.2" y2="156.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="214.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="227.0" y1="166.0" x2="304.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="304.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg></figure>


Quelles lampes brillent si :
1. K₁ et K₂ sont ouverts ?
2. K₁ est fermé et K₂ est ouvert ?
3. K₁ et K₂ sont fermés ?
4. K₁ est ouvert et K₂ est fermé ?

::: corrige
1. Aucune.
2. Seulement L₁.
3. L₁ et L₂.
4. Aucune : K₁ est dans la branche de la pile, il coupe tout le circuit.
:::

#### Exercice Passant ou bloquant ?
Le circuit 1 contient une DEL et une résistance. Le circuit 2 contient une diode et une lampe.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 268 136" width="268" height="136" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="234.0" y1="34.0" x2="234.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="95.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="95.7" y1="19.0" x2="95.7" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="105.7" y1="26.0" x2="105.7" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="85.7" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="115.7" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="105.7" y1="34.0" x2="152.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="152.3" y1="34.0" x2="182.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="154.3" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="180.3" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="182.3" y1="34.0" x2="234.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="81.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="81.7" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="119.7" y1="100.0" x2="158.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="158.3" y1="100.0" x2="176.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="158.3,91.0 158.3,109.0 176.3,100.0" fill="#0A0F1F" stroke="#0A0F1F"/><line x1="176.3" y1="90.0" x2="176.3" y2="110.0" stroke="#0A0F1F" stroke-width="2.2"/><line x1="168.3" y1="87.0" x2="173.7" y2="78.5" stroke="#0A0F1F" stroke-width="1.3"/><polygon points="175.3,76.0 171.2,78.8 174.6,80.9" fill="#0A0F1F"/><line x1="176.3" y1="87.0" x2="181.7" y2="78.5" stroke="#0A0F1F" stroke-width="1.3"/><polygon points="183.3,76.0 179.2,78.8 182.6,80.9" fill="#0A0F1F"/><line x1="176.3" y1="100.0" x2="234.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/></svg><figcaption>Circuit 1</figcaption></figure><figure class="fig"><svg viewBox="0 0 268 136" width="268" height="136" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="234.0" y1="34.0" x2="234.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="95.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="95.7" y1="19.0" x2="95.7" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="105.7" y1="26.0" x2="105.7" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="85.7" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="115.7" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="105.7" y1="34.0" x2="152.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="152.3" y1="34.0" x2="182.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="154.3" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="180.3" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="182.3" y1="34.0" x2="234.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="91.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="91.7" y1="100.0" x2="109.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="109.7,91.0 109.7,109.0 91.7,100.0" fill="#0A0F1F" stroke="#0A0F1F"/><line x1="91.7" y1="90.0" x2="91.7" y2="110.0" stroke="#0A0F1F" stroke-width="2.2"/><line x1="109.7" y1="100.0" x2="154.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="167.3" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="158.1" y1="90.8" x2="176.5" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="158.1" y1="109.2" x2="176.5" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><line x1="180.3" y1="100.0" x2="234.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/></svg><figcaption>Circuit 2</figcaption></figure></div>


1. Dans le circuit 1, dans quel sens le courant circule-t-il sur la ligne du bas : vers la droite ou vers la gauche ?
2. La DEL du circuit 1 brille-t-elle ?
3. La lampe du circuit 2 brille-t-elle ? Justifier.
4. À quoi sert la résistance du circuit 1 ?

::: corrige
1. Vers la droite : le courant sort par la borne + de la pile (à gauche), descend, puis va vers la droite sur la ligne du bas.
2. Oui : la flèche de son symbole est dans le sens du courant (sens passant).
3. Non : la diode est dans le sens bloquant. Elle se comporte comme un interrupteur ouvert, donc aucun courant ne circule.
4. Elle protège la DEL.
:::

#### Exercice L’éclat des lampes
On utilise la même pile et des lampes identiques. Avec une seule lampe, l’éclat est normal.
1. On branche deux lampes en série. Comment brillent-elles ?
2. On branche deux lampes en dérivation. Comment brillent-elles ?
3. Pour laquelle de ces deux installations la pile s’use-t-elle le plus vite ? Pourquoi ?

::: corrige
1. Elles brillent toutes les deux **faiblement**, avec le même éclat.
2. Elles brillent toutes les deux **normalement**.
3. En **dérivation** : la pile fait briller normalement deux lampes, elle fournit plus d’énergie dans le même temps.
:::

#### Exercice La guirlande
Une guirlande compte $20$ petites lampes. Quand une lampe est retirée, toute la guirlande s’éteint.
1. Les lampes sont-elles en série ou en dérivation ?
2. Comment trouver la lampe grillée, si l’on a une lampe neuve ?
3. Dans une autre guirlande, les $20$ lampes restent allumées quand on en retire une. Comment sont-elles branchées ?

::: corrige
1. En **série**.
2. On remplace les lampes une par une par la lampe neuve. Quand la guirlande s’allume, on a trouvé la lampe grillée.
3. En **dérivation**.
:::

### Niveau 3 · Court-circuit et sécurité

#### Exercice Repérer le danger {Échauffement}
Dans l’un de ces circuits, la pile est en court-circuit.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 238 202" width="186" height="158" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="204.0" y1="34.0" x2="204.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="114.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="114.0" y1="19.0" x2="114.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="124.0" y1="26.0" x2="124.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="104.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="134.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="124.0" y1="34.0" x2="204.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="106.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="119.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="109.8" y1="90.8" x2="128.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="109.8" y1="109.2" x2="128.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><line x1="132.0" y1="100.0" x2="204.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="166.0" x2="106.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="119.0" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="119.0" y="171.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><line x1="132.0" y1="166.0" x2="204.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="204.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg><figcaption>Circuit A</figcaption></figure><figure class="fig"><svg viewBox="0 0 238 202" width="186" height="158" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="204.0" y1="34.0" x2="204.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="114.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="114.0" y1="19.0" x2="114.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="124.0" y1="26.0" x2="124.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="104.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="134.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="124.0" y1="34.0" x2="204.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="106.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="119.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="109.8" y1="90.8" x2="128.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="109.8" y1="109.2" x2="128.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><line x1="132.0" y1="100.0" x2="204.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="166.0" x2="119.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="119.0" y1="166.0" x2="204.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="204.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg><figcaption>Circuit B</figcaption></figure><figure class="fig"><svg viewBox="0 0 238 136" width="186" height="106" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="204.0" y1="34.0" x2="204.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="114.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="114.0" y1="19.0" x2="114.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="124.0" y1="26.0" x2="124.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="104.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="134.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="124.0" y1="34.0" x2="204.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="77.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="90.7" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="81.5" y1="90.8" x2="99.9" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="81.5" y1="109.2" x2="99.9" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><line x1="103.7" y1="100.0" x2="134.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="147.3" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="147.3" y="105.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><line x1="160.3" y1="100.0" x2="204.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/></svg><figcaption>Circuit C</figcaption></figure></div>


1. Lequel ? Justifier.
2. La lampe de ce circuit brille-t-elle ?
3. Quel est le danger ?

::: corrige
1. Le circuit **B** : un simple fil relie directement les deux bornes de la pile.
2. Non : le courant passe par le fil.
3. Le courant devient très grand : la pile et les fils chauffent, on risque une brûlure ou un incendie.
:::

#### Exercice La lampe en court-circuit
Une pile et deux lampes L₁ et L₂ sont branchées en série. On relie par un fil les deux bornes de L₁.
1. L₁ brille-t-elle ?
2. L₂ brille-t-elle ? Comment son éclat change-t-il ?
3. La pile est-elle en court-circuit ?

::: corrige
1. Non : elle est en court-circuit, le courant passe par le fil.
2. Oui, et **plus fort** qu’avant : tout se passe comme si L₂ était seule avec la pile.
3. Non : le courant traverse encore L₂.
:::

#### Exercice Les bons gestes
Expliquer pourquoi chaque comportement est dangereux et dire ce qu’il faut faire.
1. Utiliser un sèche-cheveux dans la baignoire.
2. Brancher un radiateur, un four et une bouilloire sur la même multiprise.
3. Changer une ampoule sans couper le courant.
4. Tirer à la main une personne qui touche un fil électrique.

::: corrige
1. L’eau du bain conduit le courant et les appareils électriques sont dangereux près de l’eau : risque d’électrocution. On l’utilise loin de l’eau, les mains sèches.
2. Le courant total est trop grand : la multiprise chauffe et peut prendre feu. On branche ces appareils sur des prises différentes.
3. On peut toucher une partie métallique sous tension. On coupe d’abord le courant au disjoncteur.
4. On risque d’être électrisé à son tour. On coupe d’abord le courant au disjoncteur, puis on appelle les secours ($15$, $18$ ou $112$).
:::

#### Exercice Fusible et disjoncteur
1. Quel est le rôle d’un disjoncteur ?
2. Un fusible contient un fil fin qui fond si le courant est trop grand. Doit-il être placé en série ou en dérivation avec les appareils à protéger ? Pourquoi ?

::: corrige
1. Il coupe le circuit quand le courant devient trop grand (surcharge ou court-circuit).
2. En **série** : quand il fond, le circuit s’ouvre et le courant s’arrête dans les appareils.
:::

### Niveau 4 · Concevoir un circuit

#### Exercice Le passage piéton
On veut fabriquer une maquette avec une pile, une lampe rouge, une lampe verte et deux interrupteurs. Chaque lampe doit avoir son propre interrupteur.
1. Les lampes doivent-elles être en série ou en dérivation ?
2. Dessiner le schéma, avec l’interrupteur de la lampe rouge fermé et celui de la lampe verte ouvert.
3. Quelle lampe brille ?

::: corrige
1. En **dérivation** : chaque lampe doit fonctionner sans l’autre.
2. On place un interrupteur dans la branche de chaque lampe :

<figure class="fig"><svg viewBox="0 0 318 202" width="318" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="154.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="154.0" y1="19.0" x2="154.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="164.0" y1="26.0" x2="164.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="144.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="174.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="164.0" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="102.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="102.3" y1="100.0" x2="132.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="104.3" cy="100.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="130.3" cy="100.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="132.3" y1="100.0" x2="187.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="200.7" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="191.5" y1="90.8" x2="209.9" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="191.5" y1="109.2" x2="209.9" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="200.7" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">rouge</text><line x1="213.7" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="166.0" x2="102.3" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="104.3" y1="166.0" x2="127.3" y2="152.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="104.3" cy="166.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="130.3" cy="166.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="132.3" y1="166.0" x2="187.7" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="200.7" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="191.5" y1="156.8" x2="209.9" y2="175.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="191.5" y1="175.2" x2="209.9" y2="156.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="200.7" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">verte</text><line x1="213.7" y1="166.0" x2="284.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="284.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg></figure>


3. La lampe **rouge**.
:::

#### Exercice La lampe du réfrigérateur
Dans un réfrigérateur, la lampe s’allume seulement quand la porte est ouverte. Le moteur, lui, peut fonctionner porte ouverte ou fermée.
1. Un interrupteur est commandé par la porte. Quand la porte est ouverte, doit-il être ouvert ou fermé, au sens électrique ?
2. La lampe et le moteur sont-ils en série ou en dérivation ? Justifier.
3. L’interrupteur de la porte doit-il être en série avec la lampe, ou placé dans la branche principale ? Justifier.

::: corrige
1. Il doit être **fermé** : le courant passe et la lampe brille.
2. En **dérivation** : le moteur fonctionne même quand la lampe est éteinte.
3. En série **avec la lampe**, dans sa branche. Dans la branche principale, il arrêterait aussi le moteur quand la porte est fermée.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
On considère ce circuit :

<figure class="fig"><svg viewBox="0 0 298 202" width="298" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="264.0" y1="34.0" x2="264.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="105.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="105.7" y1="19.0" x2="105.7" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="115.7" y1="26.0" x2="115.7" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="95.7" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="125.7" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="115.7" y1="34.0" x2="172.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="172.3" y1="34.0" x2="202.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="174.3" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="200.3" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="187.3" y="14.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">K</text><line x1="202.3" y1="34.0" x2="264.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="136.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="149.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="139.8" y1="90.8" x2="158.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="139.8" y1="109.2" x2="158.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="149.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L</text><line x1="162.0" y1="100.0" x2="264.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="166.0" x2="136.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="149.0" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="149.0" y="171.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><line x1="162.0" y1="166.0" x2="264.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="264.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="end" font-weight="700">A</text><text x="273.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">B</text></svg></figure>


1. Nommer tous les dipôles du circuit.
2. La lampe et le moteur sont-ils en série ou en dérivation ? Justifier.
3. Combien y a-t-il de nœuds ?
4. La lampe grille. Le moteur tourne-t-il encore ? Pourquoi ?
5. On ouvre l’interrupteur K. Que se passe-t-il ?
6. Que se passerait-il si on reliait A et B par un simple fil ? Pourquoi est-ce interdit ?

::: corrige
1. Une pile, un interrupteur (fermé), une lampe et un moteur.
2. En **dérivation** : ils sont sur deux branches différentes, entre les nœuds A et B.
3. $2$ nœuds : A et B.
4. Oui : la boucle de la pile, de l’interrupteur et du moteur est toujours fermée.
5. La lampe s’éteint et le moteur s’arrête : K est dans la branche principale.
6. La pile serait en **court-circuit** : le courant deviendrait très grand, et les fils et la pile chaufferaient. Il y a un risque de brûlure ou d’incendie.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Dessiner un circuit en série avec une pile, un interrupteur fermé, une lampe L₁ et une lampe L₂. Indiquer par une flèche le sens du courant.
2. On ajoute une troisième lampe en série. Comment l’éclat des lampes change-t-il ?
3. On échange la place de l’interrupteur et de L₁. Que se passe-t-il ?
4. Citer deux règles de sécurité à respecter à la maison avec l’électricité.

::: corrige
1. Le courant sort par la borne + :

<figure class="fig"><svg viewBox="0 0 318 136" width="318" height="136" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="112.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="112.3" y1="19.0" x2="112.3" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="122.3" y1="26.0" x2="122.3" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="102.3" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="132.3" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="122.3" y1="34.0" x2="185.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="185.7" y1="34.0" x2="215.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="187.7" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="213.7" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="215.7" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="50.0,34 61.0,28 61.0,40" fill="#FF5A4E"/><text x="56.0" y="23.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">courant</text><line x1="34.0" y1="100.0" x2="104.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="117.3" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="108.1" y1="90.8" x2="126.5" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="108.1" y1="109.2" x2="126.5" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="117.3" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="130.3" y1="100.0" x2="187.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="200.7" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="191.5" y1="90.8" x2="209.9" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="191.5" y1="109.2" x2="209.9" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="200.7" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="213.7" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/></svg></figure>


2. Toutes les lampes brillent **moins fort**.
3. Rien ne change : dans un circuit en série, l’ordre des dipôles n’a pas d’importance.
4. Par exemple : ne pas utiliser d’appareil électrique près de l’eau ; couper le courant avant de changer une ampoule ; ne pas surcharger une multiprise.
:::

#### Exercice Défi : la boîte noire {Approfondissement}
Une boîte fermée a trois bornes A, B et C. Elle contient deux lampes identiques. On branche la même pile entre deux bornes et on observe :
- entre A et B : une lampe brille normalement ;
- entre B et C : une lampe brille normalement ;
- entre A et C : les deux lampes brillent faiblement.

1. Entre A et C, les lampes sont-elles en série ou en dérivation ? Justifier.
2. Entre quelles bornes chaque lampe est-elle branchée ?
3. On relie A et C par un fil et on branche la pile entre A et B. Que voit-on ?

::: corrige
1. En **série** : elles brillent toutes les deux, mais faiblement.
2. Une lampe est branchée entre A et B, l’autre entre B et C.
3. Les deux lampes sont alors en **dérivation** aux bornes de la pile : elles brillent toutes les deux **normalement**.
:::
