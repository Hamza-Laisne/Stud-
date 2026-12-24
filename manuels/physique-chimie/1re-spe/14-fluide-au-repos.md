---
titre: Description d’un fluide au repos
niveau: 1re spé
matiere: physique-chimie
numero: 14
objectifs: Relier le macroscopique au microscopique | Utiliser la loi de Mariotte | Calculer une force pressante | Utiliser la loi de la statique des fluides
---

## Le cours

### 1. Du microscopique au macroscopique

::: def
Un **fluide** est un liquide ou un gaz. Il est formé d’entités qui bougent en permanence. À notre échelle, on le décrit par trois grandeurs **macroscopiques**.
:::

| Grandeur macroscopique | Unité | Lien avec les entités |
|---|---|---|
| Masse volumique $\rho$ | kg·m⁻³ | Elle est grande si les entités sont proches (et lourdes). |
| Température $T$ ou $\theta$ | K ou °C | Elle augmente avec l’**agitation** des entités. |
| Pression $P$ | Pa | Elle est due aux **chocs** des entités sur les parois. |

::: exemple
Si on chauffe un gaz dans un récipient fermé, les entités vont plus vite : les chocs contre les parois sont plus fréquents et plus violents. La pression augmente.
:::

::: rappel Unités de pression
$1$ bar $= 10^{5}$ Pa ; $1$ hPa $= 100$ Pa. La pression atmosphérique au niveau de la mer vaut environ $1{,}013 \times 10^{5}$ Pa.
:::

### 2. La loi de Mariotte

::: formule Loi de Mariotte
À **température constante** et pour une **quantité de matière donnée** de gaz, le produit de la pression par le volume est constant :

$$P \times V = \text{constante} \qquad P_{1} \times V_{1} = P_{2} \times V_{2}$$

Les pressions sont dans la même unité, les volumes aussi.
:::

::: astuce Interprétation
Si on divise le volume par $2$, les entités heurtent les parois deux fois plus souvent : la pression est multipliée par $2$.
:::

<figure class="fig"><svg viewBox="0 0 420 214" width="420" height="214" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="106.0" y1="34.0" x2="106.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10</text><line x1="178.0" y1="34.0" x2="178.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="250.0" y1="34.0" x2="250.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">30</text><line x1="322.0" y1="34.0" x2="322.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="394.0" y1="34.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="190.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">50</text><line x1="34.0" y1="174.0" x2="394.0" y2="174.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="178.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="139.0" x2="394.0" y2="139.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="143.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="104.0" x2="394.0" y2="104.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="69.0" x2="394.0" y2="69.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="73.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="174.0" x2="405.0" y2="174.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,174.0 401.6,171.1 401.6,176.9" fill="#0A0F1F"/><line x1="34.0" y1="174.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">pression P (bar)</text><text x="404.0" y="207.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">volume V (mL)</text><path d="M120.4 28.2L127.6 39.4L134.8 49.0L142.0 57.3L149.2 64.6L156.4 71.1L163.6 76.8L170.8 81.9L178.0 86.5L185.2 90.7L192.4 94.5L199.6 97.9L206.8 101.1L214.0 104.0L221.2 106.7L228.4 109.2L235.6 111.5L242.8 113.7L250.0 115.7L257.2 117.5L264.4 119.3L271.6 121.0L278.8 122.5L286.0 124.0L293.2 125.4L300.4 126.7L307.6 127.9L314.8 129.1L322.0 130.2L329.2 131.3L336.4 132.3L343.6 133.3L350.8 134.2L358.0 135.1L365.2 136.0L372.4 136.8L379.6 137.5" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="124.0" cy="34.0" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="178.0" cy="86.5" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="214.0" cy="104.0" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="322.0" cy="130.2" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/></svg><figcaption>Pression d’un gaz en fonction de son volume, à température constante.</figcaption></figure>


::: attention Limites du modèle
La loi de Mariotte est un **modèle** : elle décrit bien les gaz à des pressions pas trop élevées.
:::

### 3. La force pressante

::: formule
Un fluide exerce sur une surface plane une **force pressante** $\vec{F}$, **perpendiculaire** à la surface et dirigée du fluide **vers la surface**. Sa valeur est :

$$F = P \times S$$

$F$ en N, $P$ en Pa, $S$ en m².
:::

<figure class="fig"><svg viewBox="0 0 250 122" width="250" height="122" font-family="Inter"><rect x="20.0" y="20.0" width="110.0" height="82.0" fill="#CFE4FF" stroke="#0A0F1F" stroke-width="1.7"/><text x="62.0" y="66.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">fluide</text><rect x="130.0" y="20.0" width="9.0" height="82.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><line x1="130.0" y1="61.0" x2="185.0" y2="61.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="188.0,61.0 178.9,56.9 178.9,65.1" fill="#FF5A4E"/><circle cx="130.0" cy="61.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="194.0" y="66.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">F</text><path d="M193.0 53.0H205.0M201.5 50.0L205.0 53.0L201.5 56.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="134.0" y="116.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">surface S</text></svg></figure>


### 4. La loi de la statique des fluides

::: formule Loi fondamentale de la statique des fluides
Dans un fluide **incompressible** au repos, de masse volumique $\rho$, pour deux points $1$ et $2$ d’altitudes $z_{1}$ et $z_{2}$ :

$$P_{2} - P_{1} = \rho \times g \times (z_{1} - z_{2})$$

$P$ en Pa, $\rho$ en kg·m⁻³, $g = 9{,}81$ N·kg⁻¹, $z$ en m, sur un axe vertical orienté vers le **haut**.
:::

<figure class="fig"><svg viewBox="0 0 344 150" width="344" height="150" font-family="Inter"><rect x="60" y="30" width="130" height="104" fill="#CFE4FF"/><path d="M60 16V134H190V16" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><line x1="60.0" y1="30.0" x2="190.0" y2="30.0" stroke="#2F5BFF" stroke-width="1.5"/><line x1="28.0" y1="138.0" x2="28.0" y2="15.0" stroke="#0A0F1F" stroke-width="1.4"/><polygon points="28.0,12.0 25.1,18.4 30.9,18.4" fill="#0A0F1F"/><text x="18.0" y="18.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">z</text><line x1="24.0" y1="30.0" x2="140.0" y2="30.0" stroke="#C9CFDF" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="24.0" y1="104.0" x2="140.0" y2="104.0" stroke="#C9CFDF" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="140.0" cy="30.0" r="3.5" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><circle cx="140.0" cy="104.0" r="3.5" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="152.0" y="46.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">1</text><text x="152.0" y="109.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">2</text><text x="12.0" y="48.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">z₁</text><text x="12.0" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">z₂</text><text x="206.0" y="34.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">pression P₁</text><text x="206.0" y="108.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">pression P₂ > P₁</text></svg><figcaption>Plus on descend, plus la pression augmente.</figcaption></figure>


::: prop
- La pression ne dépend que de la **profondeur**, pas de la forme du récipient.
- Deux points d’un même fluide au repos, à la même altitude, sont à la **même pression**.
- Dans l’eau, la pression augmente d’environ $1$ bar tous les $10$ m.
:::

::: exemple Sous l’eau
À $20$ m sous la surface de l’eau ($\rho = 1\,000$ kg·m⁻³), $z_{1} - z_{2} = 20$ m :

$P_{2} = 1{,}013 \times 10^{5} + 1\,000 \times 9{,}81 \times 20 \approx 2{,}98 \times 10^{5}$ Pa, soit environ $3$ bar.
:::

## Exercices

*$g = 9{,}81$ N·kg⁻¹ ; pression atmosphérique : $1{,}013 \times 10^{5}$ Pa ; masse volumique de l’eau : $1{,}00 \times 10^{3}$ kg·m⁻³ ; de l’eau de mer : $1{,}03 \times 10^{3}$ kg·m⁻³ ; du mercure : $1{,}36 \times 10^{4}$ kg·m⁻³.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. La pression d’un gaz est due aux … des entités sur les parois.
2. La loi de Mariotte s’applique à … constante.
3. La force pressante est … à la surface.
4. Dans un liquide, la pression … quand la profondeur augmente.

::: corrige
1. chocs
2. température (et à quantité de matière constante)
3. perpendiculaire
4. augmente
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Quand la température d’un gaz augmente, ses entités sont plus agitées.
2. Si on divise le volume d’un gaz par $3$ à température constante, sa pression est divisée par $3$.
3. Au fond de deux récipients de formes différentes, remplis d’eau à la même hauteur, la pression est la même.
4. Un gaz est moins dense qu’un liquide parce que ses entités sont plus petites.

::: corrige
1. **Vrai.**
2. **Faux.** Elle est **multipliée** par $3$.
3. **Vrai.** Elle ne dépend que de la profondeur.
4. **Faux.** C’est parce que ses entités sont très **éloignées** les unes des autres.
:::

#### Exercice Utiliser la loi de Mariotte {Échauffement}
Une seringue bouchée contient $40$ mL d’air à $1\,013$ hPa. La température reste constante.
1. On pousse le piston jusqu’à $25$ mL. Calculer la nouvelle pression.
2. On tire le piston jusqu’à $60$ mL. Calculer la nouvelle pression.
3. À quel volume la pression vaut-elle $2\,026$ hPa ?

::: corrige
1. $\dfrac{1\,013 \times 40}{25} \approx 1\,621$ : environ $1{,}6 \times 10^{3}$ hPa.
2. $\dfrac{1\,013 \times 40}{60} \approx 675$ : environ $6{,}8 \times 10^{2}$ hPa.
3. La pression est doublée, le volume est divisé par $2$ : $20$ mL.
:::

#### Exercice Calculer une force pressante {Échauffement}
1. L’air exerce une pression de $1{,}013 \times 10^{5}$ Pa sur une vitre de $1{,}2$ m². Calculer la force pressante sur une face.
2. Pourquoi la vitre ne casse-t-elle pas ?
3. Une ventouse a une surface de $20$ cm². Calculer la force pressante exercée par l’air.

::: corrige
1. $1{,}013 \times 10^{5} \times 1{,}2 \approx 1{,}2 \times 10^{5}$ N.
2. L’air exerce la même force sur l’autre face, dans le sens opposé : les deux forces se compensent.
3. $20$ cm² $= 20 \times 10^{-4}$ m². $1{,}013 \times 10^{5} \times 20 \times 10^{-4} \approx 203$ : environ $2{,}0 \times 10^{2}$ N.
:::

### Niveau 2 · Appliquer

#### Exercice En plongée {Échauffement}
Un plongeur descend à $30$ m sous la surface de la mer.
1. Calculer la pression de l’eau à cette profondeur.
2. Calculer la force pressante exercée par l’eau sur la vitre de son masque, de surface $1{,}5 \times 10^{-2}$ m².
3. Pourquoi l’air contenu dans le masque doit-il être à la même pression que l’eau ?

::: corrige
1. $P = 1{,}013 \times 10^{5} + 1{,}03 \times 10^{3} \times 9{,}81 \times 30 \approx 4{,}04 \times 10^{5}$ Pa.
2. $F = 4{,}04 \times 10^{5} \times 1{,}5 \times 10^{-2} \approx 6{,}1 \times 10^{3}$ N.
3. Pour que les forces pressantes sur les deux faces de la vitre se compensent. Sinon, le masque est écrasé sur le visage.
:::

#### Exercice Tester la loi de Mariotte
On mesure la pression d’un gaz enfermé dans une seringue, à température constante.

| $V$ (mL) | $20$ | $30$ | $40$ | $50$ | $60$ |
|---|---|---|---|---|---|
| $P$ (hPa) | $1\,995$ | $1\,340$ | $1\,002$ | $798$ | $668$ |

1. Calculer le produit $P \times V$ pour chaque mesure, en hPa·mL.
2. La loi de Mariotte est-elle vérifiée ?
3. On trace $P$ en fonction de $\dfrac{1}{V}$. Quelle allure attend-on ?
4. Prévoir la pression pour $V = 25$ mL.

::: corrige
1. $39\,900$ ; $40\,200$ ; $40\,080$ ; $39\,900$ ; $40\,080$.
2. Oui : les produits sont égaux à moins de $1$ % près. La moyenne est $40\,032$ hPa·mL.
3. Une droite qui passe par l’origine, puisque $P = \text{constante} \times \dfrac{1}{V}$.
4. $\dfrac{40\,032}{25} \approx 1\,600$ : environ $1{,}60 \times 10^{3}$ hPa.
:::

#### Exercice Expliquer avec les entités
Interpréter chaque observation à l’échelle des entités.
1. Un pneu gonflé laissé au soleil voit sa pression augmenter.
2. L’air est facilement compressible, pas l’eau.
3. Un ballon plein d’air rétrécit quand on le met au congélateur.

::: corrige
1. La température augmente : les entités vont plus vite, leurs chocs sur les parois sont plus fréquents et plus violents.
2. Dans l’air, les entités sont très éloignées : on peut les rapprocher. Dans l’eau, elles sont déjà presque au contact.
3. Les entités sont moins agitées, les chocs sur la paroi sont moins fréquents et moins violents : la pression intérieure baisse. L’air extérieur comprime alors le ballon.
:::

### Niveau 3 · Raisonner

#### Exercice La bulle qui remonte {Échauffement}
Un plongeur relâche une bulle de $2{,}0$ mL à $40$ m de profondeur dans la mer. On suppose que la température est constante.
1. Calculer la pression à $40$ m.
2. Calculer le volume de la bulle quand elle arrive à la surface.
3. Pourquoi un plongeur ne doit-il jamais bloquer sa respiration en remontant ?

::: corrige
1. $P = 1{,}013 \times 10^{5} + 1{,}03 \times 10^{3} \times 9{,}81 \times 40 \approx 5{,}05 \times 10^{5}$ Pa.
2. $V = \dfrac{5{,}05 \times 10^{5} \times 2{,}0}{1{,}013 \times 10^{5}} \approx 10$ : environ $10$ mL.
3. L’air de ses poumons se dilate quand la pression diminue : ses poumons pourraient être gravement blessés.
:::

#### Exercice Le château d’eau
La surface de l’eau d’un château d’eau est à $45$ m au-dessus du sol. L’eau est au contact de l’air. Un robinet fermé est au troisième étage, à $9{,}0$ m du sol.
1. Calculer la pression de l’eau dans le robinet fermé.
2. Calculer la pression au niveau d’un robinet au rez-de-chaussée ($z = 0$ m).
3. Jusqu’à quelle hauteur l’eau peut-elle monter dans un immeuble sans pompe ?

::: corrige
1. $P = 1{,}013 \times 10^{5} + 1{,}00 \times 10^{3} \times 9{,}81 \times (45 - 9{,}0) \approx 4{,}5 \times 10^{5}$ Pa.
2. $P = 1{,}013 \times 10^{5} + 1{,}00 \times 10^{3} \times 9{,}81 \times 45 \approx 5{,}4 \times 10^{5}$ Pa.
3. Jusqu’à $45$ m, le niveau de l’eau dans le réservoir : à cette hauteur, la pression de l’eau est égale à la pression atmosphérique.
:::

#### Exercice La presse hydraulique
Une presse contient un liquide au repos. Le petit piston a une surface de $5{,}0$ cm², le grand une surface de $200$ cm². Les deux pistons sont à la même hauteur. On néglige leur poids.

<figure class="fig"><svg viewBox="0 0 330 172" width="330" height="172" font-family="Inter"><path d="M40 74H72V122H200V74H296V150H40Z" fill="#CFE4FF"/><path d="M40 40V150H296V40M72 40V122H200V40" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><rect x="41.0" y="64.0" width="30.0" height="10.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><rect x="201.0" y="64.0" width="94.0" height="10.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><line x1="56.0" y1="28.0" x2="56.0" y2="61.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="56.0,64.0 60.1,54.9 51.9,54.9" fill="#FF5A4E"/><text x="10.0" y="50.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">F<tspan dy="4" font-size="74%">1</tspan></text><path d="M9.0 37.0H21.0M17.5 34.0L21.0 37.0L17.5 40.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="248.0" y1="64.0" x2="248.0" y2="23.0" stroke="#2F5BFF" stroke-width="2.6"/><polygon points="248.0,20.0 243.9,29.1 252.1,29.1" fill="#2F5BFF"/><text x="256.0" y="34.0" fill="#2F5BFF" font-size="14" text-anchor="start" font-weight="700">F<tspan dy="4" font-size="74%">2</tspan></text><path d="M255.0 21.0H267.0M263.5 18.0L267.0 21.0L263.5 24.0" fill="none" stroke="#2F5BFF" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="56.0" y="92.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">S₁</text><text x="248.0" y="98.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="700">S₂</text></svg></figure>


1. On exerce une force $F_{1} = 100$ N sur le petit piston. Calculer l’augmentation de pression dans le liquide.
2. Pourquoi cette augmentation est-elle la même sous le grand piston ?
3. Calculer la force $F_{2}$ exercée par le liquide sur le grand piston, due à cette augmentation.
4. Par quel nombre la force est-elle multipliée ?

::: corrige
1. $\dfrac{100}{5{,}0 \times 10^{-4}} = 2{,}0 \times 10^{5}$ Pa.
2. Deux points d’un même liquide au repos, à la même altitude, sont à la même pression.
3. $F_{2} = 2{,}0 \times 10^{5} \times 200 \times 10^{-4} = 4{,}0 \times 10^{3}$ N.
4. Par $\dfrac{4{,}0 \times 10^{3}}{100} = 40$, le quotient des surfaces.
:::

### Niveau 4 · Problèmes

#### Exercice Le baromètre de Torricelli
Un tube rempli de mercure est retourné dans une cuve de mercure. Le niveau descend et se stabilise à la hauteur $h$ au-dessus de la cuve. En haut du tube, il y a du vide : la pression y est nulle.

<figure class="fig"><svg viewBox="0 0 264 190" width="264" height="190" font-family="Inter"><path d="M50 140H190V172H50Z" fill="#C9CED9"/><path d="M112 48H128V160H112Z" fill="#C9CED9"/><path d="M50 126V172H190V126" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M112 160V16Q120 6 128 16V160" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><line x1="50.0" y1="140.0" x2="112.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.3"/><line x1="128.0" y1="140.0" x2="190.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.3"/><line x1="112.0" y1="48.0" x2="128.0" y2="48.0" stroke="#0A0F1F" stroke-width="1.3"/><line x1="152.0" y1="94.0" x2="152.0" y2="53.0" stroke="#0A0F1F" stroke-width="1.4"/><polygon points="152.0,50.0 149.1,56.4 154.9,56.4" fill="#0A0F1F"/><line x1="152.0" y1="94.0" x2="152.0" y2="135.0" stroke="#0A0F1F" stroke-width="1.4"/><polygon points="152.0,138.0 154.9,131.6 149.1,131.6" fill="#0A0F1F"/><text x="164.0" y="98.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">h</text><text x="142.0" y="30.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">vide</text><text x="200.0" y="160.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">mercure</text></svg></figure>


1. Quelle est la pression à la surface libre du mercure dans la cuve ?
2. Quelle est la pression dans le tube, au même niveau que cette surface ?
3. Appliquer la loi de la statique des fluides et exprimer $h$.
4. Calculer $h$ pour la pression atmosphérique normale.
5. Quelle hauteur trouverait-on avec de l’eau ? Pourquoi utilisait-on du mercure ?

::: corrige
1. La pression atmosphérique, $1{,}013 \times 10^{5}$ Pa.
2. La même : c’est le même liquide au repos, à la même altitude.
3. $P_{\text{atm}} - 0 = \rho \times g \times h$, donc $h = \dfrac{P_{\text{atm}}}{\rho \times g}$.
4. $h = \dfrac{1{,}013 \times 10^{5}}{1{,}36 \times 10^{4} \times 9{,}81} \approx 0{,}759$ m, soit environ $76$ cm.
5. $h = \dfrac{1{,}013 \times 10^{5}}{1{,}00 \times 10^{3} \times 9{,}81} \approx 10{,}3$ m : un tube d’eau serait beaucoup trop grand.
:::

#### Exercice Un sous-marin
Un sous-marin est à $300$ m de profondeur. Son écoutille est un disque de $60$ cm de diamètre. L’air à l’intérieur est à la pression atmosphérique.
1. Calculer la surface de l’écoutille.
2. Calculer la pression de l’eau de mer à cette profondeur.
3. Calculer la valeur des deux forces pressantes qui s’exercent sur l’écoutille.
4. En déduire la valeur de leur somme. Quelle masse aurait un poids de même valeur ? Arrondir à la dizaine de tonnes.

::: corrige
1. $S = \pi \times 0{,}30^{2} \approx 0{,}283$ m².
2. $P = 1{,}013 \times 10^{5} + 1{,}03 \times 10^{3} \times 9{,}81 \times 300 \approx 3{,}13 \times 10^{6}$ Pa.
3. Eau : $3{,}13 \times 10^{6} \times 0{,}283 \approx 8{,}9 \times 10^{5}$ N, vers l’intérieur. Air : $1{,}013 \times 10^{5} \times 0{,}283 \approx 2{,}9 \times 10^{4}$ N, vers l’extérieur.
4. $8{,}9 \times 10^{5} - 0{,}29 \times 10^{5} \approx 8{,}6 \times 10^{5}$ N, vers l’intérieur. $m = \dfrac{8{,}6 \times 10^{5}}{9{,}81} \approx 8{,}8 \times 10^{4}$ kg, soit environ $90$ t.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Une bouteille de plongée de $12{,}0$ L contient de l’air à $200$ bar.
1. Énoncer la loi de Mariotte et ses conditions d’application.
2. Quel volume cet air occuperait-il à $1{,}00$ bar, à la même température ?
3. Un plongeur est à $20{,}0$ m de profondeur dans la mer. Calculer la pression, en bar.
4. À cette profondeur, le plongeur respire de l’air à la pression de l’eau. Quel volume d’air, mesuré à cette pression, la bouteille pleine peut-elle fournir ? On néglige l’air qui reste dans la bouteille.
5. Il consomme $20$ L d’air par minute à cette pression. Combien de temps peut-il rester ? Pourquoi doit-il remonter avant ?

::: corrige
1. À température constante et pour une quantité de matière de gaz donnée, $P \times V$ est constant.
2. $\dfrac{200 \times 12{,}0}{1{,}00} = 2\,400$ : $2{,}40 \times 10^{3}$ L.
3. $P = 1{,}013 \times 10^{5} + 1{,}03 \times 10^{3} \times 9{,}81 \times 20{,}0 \approx 3{,}03 \times 10^{5}$ Pa, soit $3{,}03$ bar.
4. $\dfrac{200 \times 12{,}0}{3{,}03} \approx 7{,}9 \times 10^{2}$ : environ $7{,}9 \times 10^{2}$ L.
5. $\dfrac{7{,}9 \times 10^{2}}{20} \approx 40$ : environ $40$ minutes. Il faut garder de l’air pour la remontée, les paliers et la sécurité.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Un barrage retient de l’eau sur une hauteur de $80$ m. Une vanne carrée de $2{,}0$ m de côté est placée au pied du barrage. On suppose que la pression sur la vanne est celle qui règne à $80$ m de profondeur.
1. Écrire la loi fondamentale de la statique des fluides et nommer chaque grandeur.
2. Calculer la pression de l’eau sur la vanne.
3. Calculer la force pressante exercée par l’eau sur la vanne.
4. Représenter cette force. L’échelle est $1$ cm pour $1 \times 10^{6}$ N.
5. Pourquoi un barrage est-il plus épais à la base qu’au sommet ?

::: corrige
1. $P_{2} - P_{1} = \rho \times g \times (z_{1} - z_{2})$ : pressions (Pa) aux points $1$ et $2$, masse volumique (kg·m⁻³), intensité de la pesanteur (N·kg⁻¹), altitudes (m).
2. $P = 1{,}013 \times 10^{5} + 1{,}00 \times 10^{3} \times 9{,}81 \times 80 \approx 8{,}86 \times 10^{5}$ Pa.
3. $F = 8{,}86 \times 10^{5} \times 2{,}0^{2} \approx 3{,}5 \times 10^{6}$ N.
4. Une flèche horizontale (perpendiculaire à la vanne) de $3{,}5$ cm, dirigée de l’eau vers la vanne.
5. La pression augmente avec la profondeur : les forces pressantes sont plus grandes à la base.
:::

#### Exercice Défi : le tonneau de Pascal {Approfondissement}
Un tonneau fermé, plein d’eau, est surmonté d’un tube fin vertical de section $0{,}50$ cm². On verse de l’eau dans le tube jusqu’à une hauteur de $10$ m au-dessus du tonneau. Le couvercle du tonneau est un disque de $0{,}25$ m².
1. Quelle masse d’eau a-t-on versée dans le tube ?
2. De combien la pression a-t-elle augmenté sous le couvercle ?
3. Calculer la force pressante supplémentaire exercée sur le couvercle.
4. Comparer cette force au poids de l’eau versée. Pourquoi ce résultat est-il surprenant ?

::: corrige
1. $V = 0{,}50 \times 10^{-4} \times 10 = 5{,}0 \times 10^{-4}$ m³, soit $0{,}50$ L : la masse est $0{,}50$ kg.
2. $1{,}00 \times 10^{3} \times 9{,}81 \times 10 = 9{,}81 \times 10^{4}$ Pa.
3. $9{,}81 \times 10^{4} \times 0{,}25 \approx 2{,}5 \times 10^{4}$ N.
4. Le poids de l’eau est $0{,}50 \times 9{,}81 \approx 4{,}9$ N : la force est environ $5\,000$ fois plus grande. Un demi-litre d’eau peut faire éclater le tonneau, car la pression ne dépend que de la **hauteur** d’eau et non de sa quantité.
:::
