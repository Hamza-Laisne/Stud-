---
titre: Métropole 2026, jour 2
niveau: Bac spécialité
matiere: physique-chimie
numero: 2
type: sujet
epreuve: bac
compte: 3 h 30 · 20 points · 3 exercices · calculatrice autorisée
objectifs: Titrage conductimétrique | Cinétique d’ordre 1 | Extraction et chromatographie | Transferts thermiques | Lois de Kepler
---

<p class="src">Baccalauréat général, épreuve de spécialité physique-chimie, session 2026, sujet officiel 26-PYCJ2ME1.</p>

#### Exercice Le kéfir de fruit {9 points}
Le kéfir de fruit est une boisson fermentée, naturellement pétillante et peu sucrée, obtenue par la fermentation à l’aide de grains de kéfir. Ces grains sont constitués de levures et de bactéries, micro-organismes responsables du processus de fermentation.
L’objectif de cet exercice est d’étudier différents paramètres de la préparation du kéfir susceptibles d’influencer ses caractéristiques gustatives, en particulier les paramètres liés à la fermentation.
On peut trouver sur internet une recette permettant de produire 1 litre de kéfir de fruit :


- ingrédients :
  - 20 g de grains de kéfir ;
  - 20 g de sucre ;
  - 2 tranches de citron ;
  - 1 figue sèche ;
  - quantité suffisante d’eau du robinet pour obtenir 1 L de boisson ;
- recette :
  - introduire tous les ingrédients dans un grand bocal fermé ;
  - laisser fermenter à température ambiante dans un endroit sec, à l’abri de la lumière, durant au moins 24 h.


**1. Détermination de la concentration des ions chlorure présents dans l’eau du robinet**

La teneur en ions chlorure de l’eau du robinet doit être contrôlée car une concentration trop élevée détruit les bactéries, empêchant ainsi les transformations chimiques qui se produisent lors de la fermentation.
On réalise le titrage par conductimétrie d’un volume $V_{1} = 250{,}0$ mL d’eau du robinet par une solution aqueuse de nitrate d’argent (Ag⁺(aq) ; NO₃⁻(aq)) de concentration $C = 1{,}00 \times 10^{-2}$ mol·L⁻¹.
L’équation de réaction modélisant la transformation support de ce titrage est :

$$\ce{Ag+(aq) + C\ell^-(aq) -> AgC\ell(s)}$$

**Données :**

- masse molaire atomique du chlore :
  - $M$(Cℓ) = 35,5 g·mol⁻¹ ;
- conductivités ioniques molaires à 25 °C de quelques ions :
  - $λ$(Cℓ⁻) = 7,6 mS·m²·mol⁻¹ ;
  - $λ$(NO₃⁻) = 7,1 mS·m²·mol⁻¹ ;
  - $λ$(Ag⁺) = 6,2 mS·m²·mol⁻¹.


**Q1.** Schématiser le dispositif du titrage et légender le matériel et la verrerie, en identifiant clairement où se situent la solution titrante et la solution titrée.
On souhaite étudier l’évolution des quantités de matière des espèces Cℓ⁻, Na⁺, et AgCℓ présentes dans le milieu au cours du titrage et prévoir l’allure de la courbe de titrage. Un programme en langage Python permet de simuler le titrage réalisé, en prenant une valeur de concentration de la solution titrée proche de celle attendue. Un extrait de ce programme est fourni sur la figure 1.

<figure class="fig off"><svg viewBox="0 0 438.1 224.8" style="width:372pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:02-python.png" width="438.1" height="224.8"/></svg><figcaption>Figure 1. Extrait du programme en langage Python</figcaption></figure>




**Q2.** Recopier sur la copie les lignes de code 4 et 5 et les compléter par une valeur numérique.

**Q3.** Recopier sur la copie la ligne de code 7 et la compléter par l’expression du volume à l’équivalence en fonction des données définies dans le programme Python.
Les lignes de code 11, 13 et 15 permettent de calculer les quantités de matière pour les espèces chimiques mentionnées sur la simulation. La ligne de code 15 donne les expressions des quantités de matière du chlorure d’argent formé pour trois volumes versés différents de solution titrante : V = 0 ; V = VE et V = Vmax.

**Q4.** Recopier puis compléter la ligne 15 du programme sur la copie, en utilisant les paramètres C et VE, sur le même modèle que les lignes 11 et 13.
L’ion nitrate NO₃⁻ est une autre espèce ionique présente dans le milieu réactionnel : cette espèce ne participe pas à la transformation chimique mise en jeu.
Après exécution, le programme de simulation fournit la figure de l’**ANNEXE 1 À RENDRE AVEC LA** **COPIE** représentant l’évolution, au cours du titrage, des quantités de matière des espèces qui interviennent dans la réaction support du titrage : Ag⁺, Cℓ⁻ et AgCℓ.

**Q5.** Tracer sur la figure de l’**ANNEXE 1 À RENDRE AVEC LA COPIE** l’évolution de la quantité de matière des ions nitrate en fonction du volume $V$ de solution titrante ajouté.

**Q6**. À l’aide des courbes fournies par le programme de simulation et présentées sur l’**ANNEXE 1 À** **RENDRE AVEC LA COPIE**, interpréter qualitativement l’évolution de la conductivité au cours du titrage.
Une fois le titrage réalisé, on trace l’évolution de la conductivité du mélange, notée $σ$, en fonction du volume $V$ de solution titrante ajouté. On obtient les résultats expérimentaux fournis en figure 2.

<figure class="fig off"><svg viewBox="0 0 356.0 209.3" style="width:303pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:02-conducti.png" width="356.0" height="209.3"/></svg><figcaption>Figure 2. Suivi conductimétrique du titrage de l’eau du robinet</figcaption></figure>



La teneur maximale en ions chlorure permettant l’activité fermentaire des bactéries contenues dans les grains de kéfir est de 2 g·L⁻¹.

**Q7.** Déterminer la concentration en masse en ions chlorure de cette eau du robinet et conclure sur son utilisation pour réaliser du kéfir.
*Le candidat est invité à prendre des initiatives et à présenter sa démarche même si elle n’a pas* *abouti. La démarche suivie est évaluée et nécessite donc d’être correctement présentée.*


**2. Évolution de la cinétique de la réaction de fermentation**

Lors du processus de fermentation, le glucose apporté par le sucre est transformé en éthanol et en dioxyde de carbone : le dégagement gazeux qui en résulte est responsable de l’aspect pétillant de cette boisson.
On se propose d’étudier la cinétique de cette fermentation, qu’on modélise par l’équation de réaction suivante :

$$\ce{C6H12O6(aq) -> 2 CH3CH2OH(aq) + 2 CO2(g)}$$

**Données :**

- masse molaire moléculaire : $M$(C₆H₁₂O₆) = 180,0 g·mol⁻¹.

La méthode étudiée consiste à suivre l’évolution de la concentration en éthanol au cours du temps dans le milieu réactionnel, à l’aide d’une sonde spécifique.
Pour cela, on prépare au laboratoire un litre de kéfir de fruit et on mesure la concentration en éthanol dissous dans le milieu réactionnel à l’aide d’une acquisition informatisée. La recette utilisée est celle proposée en début d’énoncé, les 20 g de sucre de la recette étant remplacés par 20 g de glucose. Pour la suite de l’exercice, on note $V_{\mathrm{Boisson}}$ le volume de boisson préparé.

**Q8.** Citer une autre méthode envisageable pour suivre la cinétique de cette réaction de fermentation.
Afin de suivre la cinétique de la réaction de fermentation par la méthode choisie, il est nécessaire de relier la concentration en glucose à la concentration d’éthanol dans le milieu réactionnel.

**Q9**. Montrer que l’évolution de la quantité de matière de glucose au cours du temps peut être définie à partir de la quantité de matière d’éthanol selon l’expression littérale :

$$n_{\mathrm{glu}}(t) = n_{\mathrm{glu}}(t_0) - \dfrac{C_{\mathrm{éth}}(t) \cdot V_{\mathrm{Boisson}}}{2}$$

où $n_{\mathrm{glu}}(t)$ et $n_{\mathrm{glu}}(t_{0})$ sont les quantités de matière de glucose respectivement à la date $t$ et à l’instant initial $t_{0} = 0$ et $C_{\mathrm{éth}}$(t) est la concentration en quantité de matière d’éthanol à la date $t$.
On pourra s’aider d’un tableau d’avancement.
On se propose de vérifier que l’évolution de la concentration en glucose suit une loi de vitesse d’ordre 1.

**Q10**. À partir de la définition de la vitesse de disparition du glucose et en supposant que cette vitesse suit une loi d’ordre 1, montrer que :

$$\dfrac{\mathrm{d}C_{\mathrm{glu}}(t)}{\mathrm{d}t} + k \cdot C_{\mathrm{glu}}(t) = 0$$


**Q11**. Justifier que cette équation différentielle admet pour solution une fonction d’expression :

$$C_{\mathrm{glu}}(t) = C_{\mathrm{glu}}(0) \cdot e^{-k \cdot t}$$

À partir des résultats expérimentaux, on trace l’évolution temporelle du logarithme népérien de la concentration en quantité de matière de glucose, en mol·L⁻¹. Le graphique obtenu est fourni en figure 3.

<figure class="fig off"><svg viewBox="0 0 365.3 223.2" style="width:311pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:02-ln.png" width="365.3" height="223.2"/></svg><figcaption>Figure 3. Évolution temporelle du logarithme népérien de la concentration en glucose</figcaption></figure>




**Q12**. Justifier que ce tracé permet de confirmer que la vitesse de disparition du glucose lors de la fermentation suit bien une loi de vitesse d’ordre 1.

**Q13**. À partir de l’équation de la modélisation, calculer la masse de glucose initialement introduite pour réaliser cette expérience de fermentation. Commenter.
Le temps de demi-réaction peut se calculer à l’aide de l’expression suivante :

$$t_{1/2} = \dfrac{\ln 2}{k}$$


**Q14.** Déterminer la valeur du temps de demi-réaction à l’aide des résultats expérimentaux. Conclure quant à la recette fournie en début d’énoncé, sachant que la boisson doit encore contenir du sucre pour être agréable au goût.


**3. Arôme de la boisson végétale de kéfir**

La recette étudiée propose d’ajouter quelques tranches de citron pour donner un goût acidulé. Cet agrume contient dans son écorce des espèces chimiques telles que le limonène et le citral ; son jus est riche en acide citrique.
On se propose dans cette partie d’identifier les espèces présentes dans la boisson préparée et qui pourraient alors être responsables du goût acidulé de la boisson.

<figure class="fig off"><svg viewBox="0 0 358.9 83.2" style="width:287pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:02-formules.png" width="358.9" height="83.2"/></svg><figcaption>Figure 4. Formules topologiques du citral et de l’acide citrique</figcaption></figure>



**Données :**

- données de spectroscopie infrarouge :

<table class="tab "><tr><th>Liaison</th><th>O–H</th><th>C–H</th><th>C=C</th><th>C=O</th></tr><tr><td>Nombre d’onde (en cm⁻¹)</td><td>3200 – 3700</td><td>2850 – 3100</td><td>1620 – 1680</td><td>1650 – 1730</td></tr><tr><td>Allure de la bande caractéristique</td><td>Forte et large</td><td>Forte</td><td>Faible et fine</td><td>Forte et fine</td></tr></table>


- données de solubilité de différents composés présents dans le citron :

<table class="tab "><tr><th>Espèce chimique</th><th>Solubilité dans l’eau</th><th>Solubilité dans l’acétate d’éthyle</th><th>Solubilité dans le cyclohexane</th></tr><tr><td>Limonène</td><td>Faible</td><td>Convenable</td><td>Grande</td></tr><tr><td>Citral</td><td>Très faible</td><td>Convenable</td><td>Grande</td></tr><tr><td>Acide citrique</td><td>Grande</td><td>Grande</td><td>Nulle</td></tr></table>


- miscibilité des différents solvants avec l’eau :

<table class="tab "><tr><th>acétate d’éthyle</th><th>cyclohexane</th></tr><tr><td>faible</td><td>nulle</td></tr></table>


<figure class="fig off"><svg viewBox="0 0 440.5 224.3" style="width:317pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:02-irA.png" width="440.5" height="224.3"/></svg></figure>




<figure class="fig off"><svg viewBox="0 0 436.8 226.4" style="width:314pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:02-irB.png" width="436.8" height="226.4"/></svg><figcaption>Figure 5. Spectres d’absorption de deux espèces présentes dans un citron</figcaption></figure>




**Q15**. Attribuer chacun des deux spectres présentés au citral et à l’acide citrique. Justifier.
On souhaite identifier les espèces présentes dans le kéfir préparé. Pour cela, on réalise leur extraction à l’aide d’un solvant.

**Q16.** Choisir, en justifiant, parmi l’eau, l’acétate d’éthyle et le cyclohexane, le solvant le plus approprié pour extraire simultanément le citral, l’acide citrique et le limonène présents dans le kéfir.
Après l’extraction, on réalise une chromatographie sur couche mince pour analyser l’extrait, noté K. Après révélation avec une solution de permanganate de potassium, on obtient un chromatogramme dont une représentation est donnée en figure 6.

<figure class="fig off"><svg viewBox="0 0 374.9 142.1" style="width:300pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:02-ccm.png" width="374.9" height="142.1"/></svg><figcaption>Figure 6. Schéma du chromatogramme obtenu</figcaption></figure>




**Q17.** En analysant le chromatogramme obtenu, déterminer l’espèce issue du citron que l’on retrouve dans la boisson et qui pourrait être responsable du goût acidulé du kéfir.

**Annexe 1**

<figure class="fig off"><svg viewBox="0 0 425.6 301.9" style="width:298pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:02-annexe.png" width="425.6" height="301.9"/></svg><figcaption>Résultats obtenus après exécution du programme Python</figcaption></figure>


::: corrige
**Q1.** La burette contient la solution titrante de nitrate d’argent, de concentration $C$. Le bécher contient la solution titrée : $V_1 = 250{,}0$ mL d’eau du robinet.

<figure class="fig"><svg viewBox="0 0 390 270" width="390" height="270" font-family="Inter"><line x1="28.0" y1="14.0" x2="28.0" y2="262.0" stroke="#D9DEEA" stroke-width="5"/><line x1="10.0" y1="263.0" x2="330.0" y2="263.0" stroke="#0A0F1F" stroke-width="1.7"/><line x1="28.0" y1="60.0" x2="162.0" y2="60.0" stroke="#0A0F1F" stroke-width="2"/><rect x="163" y="34" width="14" height="86" fill="#C9A2E8"/><path d="M163 14V122L168 130V154H172V130L177 122V14" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><line x1="163.0" y1="34.0" x2="170.0" y2="34.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="42.0" x2="167.0" y2="42.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="50.0" x2="167.0" y2="50.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="58.0" x2="170.0" y2="58.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="66.0" x2="167.0" y2="66.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="74.0" x2="167.0" y2="74.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="82.0" x2="170.0" y2="82.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="90.0" x2="167.0" y2="90.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="98.0" x2="167.0" y2="98.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="106.0" x2="170.0" y2="106.0" stroke="#0A0F1F" stroke-width="1"/><line x1="163.0" y1="114.0" x2="167.0" y2="114.0" stroke="#0A0F1F" stroke-width="1"/><rect x="161.0" y="133.0" width="18.0" height="6.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><rect x="124" y="196" width="92" height="40" fill="#EAF3FF"/><path d="M124 170V236H216V170" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><rect x="161" y="229" width="18" height="5" rx="2.5" fill="#FF5A4E"/><rect x="116.0" y="238.0" width="108.0" height="24.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="208.0" cy="250.0" r="4.0" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><rect x="138.0" y="156.0" width="11.0" height="62.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><rect x="138.0" y="208.0" width="11.0" height="10.0" fill="#9FB4D8" stroke="#0A0F1F" stroke-width="1.7"/><path d="M143.5 156V146Q143.5 136 130 136H112V150" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><rect x="74.0" y="150.0" width="44.0" height="30.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="96.0" y="170.0" fill="#2F5BFF" font-size="14" text-anchor="middle" font-weight="700">σ</text><text x="120.0" y="196.0" fill="#0A0F1F" font-size="11.5" text-anchor="end" font-weight="600">conductimètre</text><text x="252.0" y="28.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">burette graduée</text><line x1="178.0" y1="24.0" x2="246.0" y2="24.0" stroke="#C9CFDF" stroke-width="1.2"/><text x="252.0" y="88.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">solution titrante</text><line x1="178.0" y1="84.0" x2="246.0" y2="84.0" stroke="#C9CFDF" stroke-width="1.2"/><text x="252.0" y="184.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">bécher</text><line x1="217.0" y1="180.0" x2="246.0" y2="180.0" stroke="#C9CFDF" stroke-width="1.2"/><text x="252.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">solution titrée</text><line x1="200.0" y1="216.0" x2="246.0" y2="216.0" stroke="#C9CFDF" stroke-width="1.2"/><text x="252.0" y="254.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">agitateur magnétique</text><line x1="225.0" y1="250.0" x2="246.0" y2="250.0" stroke="#C9CFDF" stroke-width="1.2"/></svg></figure>



**Q2.** Ligne 4 : <code>V1=250</code> et ligne 5 : <code>C=1.00E-2</code>

**Q3.** À l’équivalence, les réactifs sont introduits dans les proportions de l’équation : $C_1 \cdot V_1 = C \cdot V_E$, donc $V_E = \dfrac{C_1 \cdot V_1}{C}$.
Ligne 7 : <code>VE=C1&#42;V1/C</code>

**Q4.** La quantité de chlorure d’argent formé est nulle au départ. Elle est égale à la quantité d’ions argent versée jusqu’à l’équivalence, puis elle ne change plus.
Ligne 15 : <code>nproduit=[0,C&#42;VE&#42;0.001,C&#42;VE&#42;0.001]</code>

**Q5.** Les ions nitrate ne réagissent pas : $n(\ce{NO3-}) = C \cdot V$. C’est une droite qui passe par l’origine. Pour $V = 25$ mL, $n = 1{,}00 \times 10^{-2} \times 25 \times 10^{-3} = 2{,}5 \times 10^{-4}$ mol.

<figure class="fig off"><svg viewBox="0 0 425.6 301.9" style="width:298pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:02-annexe.png" width="425.6" height="301.9"/><path d="M64.5 267.9L418.0 5.1" stroke="#C026D3" stroke-width="2"/><text x="296.4" y="72.4" text-anchor="end" font-size="12" font-weight="700" fill="#C026D3" stroke="#fff" stroke-width="4" paint-order="stroke">ions nitrate</text></svg></figure>




**Q6.** Avant l’équivalence, les ions $\ce{C\ell^-}$ disparaissent et sont remplacés par autant d’ions $\ce{NO3-}$. Comme $\lambda(\ce{NO3-}) < \lambda(\ce{C\ell^-})$, la conductivité diminue légèrement.
Après l’équivalence, les ions $\ce{Ag+}$ ne sont plus consommés : les quantités d’ions $\ce{Ag+}$ et $\ce{NO3-}$ augmentent, donc la conductivité augmente.
Les autres ions, comme $\ce{Na+}$, ne réagissent pas. Le volume versé est petit devant $250$ mL : on néglige la dilution.

**Q7.** On trace les deux droites de la figure 2. Elles se coupent à l’équivalence : $V_E \approx 11{,}0$ mL.
$C_1 = \dfrac{C \cdot V_E}{V_1} = \dfrac{1{,}00 \times 10^{-2} \times 11{,}0}{250{,}0} = 4{,}40 \times 10^{-4}$ mol·L⁻¹
$C_m = C_1 \cdot M(\text{Cℓ}) = 4{,}40 \times 10^{-4} \times 35{,}5 \approx 1{,}56 \times 10^{-2}$ g·L⁻¹, soit environ $16$ mg·L⁻¹.
Cette concentration est très inférieure à $2$ g·L⁻¹ : on peut utiliser cette eau pour faire du kéfir.

**Q8.** On peut suivre le dégagement de dioxyde de carbone, en mesurant le volume de gaz formé, ou la pression dans un récipient fermé. (On peut aussi suivre la masse du mélange, qui diminue quand le gaz s’échappe.)

**Q9.** On dresse le tableau d’avancement, sans éthanol au départ.

<table class="tab "><tr><th>Équation</th><th>C₆H₁₂O₆(aq) →</th><th>2 CH₃CH₂OH(aq) +</th><th>2 CO₂(g)</th></tr><tr><td>À $t_0 = 0$</td><td>$n_{\text{glu}}(t_0)$</td><td>$0$</td><td>$0$</td></tr><tr><td>À la date $t$</td><td>$n_{\text{glu}}(t_0) - x(t)$</td><td>$2x(t)$</td><td>$2x(t)$</td></tr></table>

$C_{\text{éth}}(t) \cdot V_{\text{Boisson}} = 2x(t)$, donc $x(t) = \dfrac{C_{\text{éth}}(t) \cdot V_{\text{Boisson}}}{2}$ et $n_{\text{glu}}(t) = n_{\text{glu}}(t_0) - \dfrac{C_{\text{éth}}(t) \cdot V_{\text{Boisson}}}{2}$.

**Q10.** Par définition, la vitesse volumique de disparition du glucose est $v(t) = -\dfrac{\mathrm{d}C_{\text{glu}}(t)}{\mathrm{d}t}$. Pour une loi d’ordre 1, $v(t) = k \cdot C_{\text{glu}}(t)$.
Donc $-\dfrac{\mathrm{d}C_{\text{glu}}(t)}{\mathrm{d}t} = k \cdot C_{\text{glu}}(t)$, soit $\dfrac{\mathrm{d}C_{\text{glu}}(t)}{\mathrm{d}t} + k \cdot C_{\text{glu}}(t) = 0$.

**Q11.** On dérive $C_{\text{glu}}(t) = C_{\text{glu}}(0) \cdot e^{-k \cdot t}$ : $\dfrac{\mathrm{d}C_{\text{glu}}(t)}{\mathrm{d}t} = -k \cdot C_{\text{glu}}(0) \cdot e^{-k \cdot t} = -k \cdot C_{\text{glu}}(t)$.
La somme $\dfrac{\mathrm{d}C_{\text{glu}}(t)}{\mathrm{d}t} + k \cdot C_{\text{glu}}(t)$ est bien nulle : cette fonction est solution. À $t = 0$, elle vaut bien $C_{\text{glu}}(0)$.

**Q12.** Si la loi est d’ordre 1, alors $\ln C_{\text{glu}}(t) = \ln C_{\text{glu}}(0) - k \cdot t$ : c’est une fonction affine du temps. Sur la figure 3, les points sont bien alignés sur une droite décroissante. La loi de vitesse d’ordre 1 est confirmée.

**Q13.** À $t = 0$, le modèle donne $\ln C_{\text{glu}}(0) = -2{,}22$, donc $C_{\text{glu}}(0) = e^{-2{,}22} \approx 0{,}109$ mol·L⁻¹.
$m = C_{\text{glu}}(0) \cdot V_{\text{Boisson}} \cdot M = 0{,}109 \times 1 \times 180{,}0 \approx 20$ g
On retrouve les $20$ g de glucose de la recette : le modèle est cohérent.

**Q14.** Par identification avec l’équation de la droite, $k = 5{,}34 \times 10^{-6}$ s⁻¹.
$t_{1/2} = \dfrac{\ln 2}{5{,}34 \times 10^{-6}} \approx 1{,}30 \times 10^5$ s, soit environ $36$ h.
La recette conseille de laisser fermenter au moins $24$ h. Cette durée est inférieure au temps de demi-réaction : il reste alors plus de la moitié du sucre, et la boisson est encore agréable au goût. La recette convient, à condition de ne pas prolonger la fermentation pendant plusieurs jours.

**Q15.** Le spectre B a une bande forte et large entre $3200$ et $3700$ cm⁻¹, caractéristique de la liaison O–H. L’acide citrique a des liaisons O–H, le citral n’en a pas : le **spectre B est celui de l’acide citrique**.
Le spectre A n’a pas cette bande. Il a des bandes C–H vers $2900$ cm⁻¹ et une bande forte et fine C=O vers $1680$ cm⁻¹ : le **spectre A est celui du citral**.

**Q16.** Le solvant doit dissoudre les trois espèces et être peu ou pas miscible avec l’eau, qui est le solvant du kéfir.
L’eau est exclue. Le cyclohexane ne dissout pas l’acide citrique. L’**acétate d’éthyle** convient : la solubilité des trois espèces y est convenable ou grande, et sa miscibilité avec l’eau est faible.

**Q17.** Le dépôt K donne une seule tache, à la même hauteur que celle de l’acide citrique (A). Le kéfir contient donc de l’**acide citrique**, qui peut être responsable de son goût acidulé. On n’y détecte ni citral ni limonène.

*À revoir : Terminale, chapitre 3 (titrages), chapitre 4 (cinétique) et chapitre 2 (méthodes physiques) ; 1re, chapitre 9 (extraction) et chapitre 10 (spectres infrarouges).*
:::

#### Exercice La yaourtière {5,5 points}
La préparation de yaourt « maison » à partir de lait est une pratique de plus en plus courante. Cette préparation repose sur une prise en masse progressive du lait sous l’action de ferments lactiques pendant environ 8 heures, à la température de 43 °C, qui est maintenue automatiquement dans la yaourtière. Il faut encore attendre 2 heures pour que les yaourts ainsi préparés refroidissent, à l’air libre puis au réfrigérateur.

Les objectifs de cet exercice sont d’étudier quelques aspects de la fabrication d’un yaourt maison, d’estimer son coût puis de modéliser l’étape finale de refroidissement des yaourts dans le réfrigérateur.


**1. Fabrication des yaourts dans la yaourtière**

Certains ferments lactiques utilisés pour la fabrication des yaourts maison contiennent des bactéries alimentaires qui présentent un optimum de croissance à la température de 43 °C.
La yaourtière utilisée permet la préparation de 7 yaourts. On utilise la recette suivante :

- verser 700 mL de lait à la température ambiante dans un récipient ;
- ajouter un sachet de 2 g de ferments lactiques puis mélanger ;
- répartir la préparation dans les 7 pots en verre de la yaourtière et les fermer à l’aide d’un couvercle ;
- phase de chauffage : mettre les 7 pots dans la yaourtière, fermer la yaourtière, la démarrer et la faire fonctionner pendant 8 heures ;
- phase de refroidissement : laisser refroidir les pots puis les mettre au réfrigérateur pendant 2 heures.

Afin d’effectuer des bilans d’énergie, on définit le système étudié, noté {S}, constitué de la yaourtière contenant les 7 pots en verre fermés et remplis. On admet que tous les composants du système {S} sont à la même température.
Lors de la phase de chauffage de 8 heures, il est possible de distinguer deux étapes :

- étape A : chauffage du système {S} de la température ambiante à la température de 43 °C pendant une durée $\Delta t_{A}$ ;
- étape B : maintien en continu du système {S} à la température de 43 °C pendant une durée $\Delta t_{B}$.

**Données :**

- conversion d’une énergie en wattheure (Wh) en une énergie en joule (J) : 1 kWh = 3 600 kJ ;
- puissance électrique moyenne consommée par la yaourtière durant l’étape A : $P_{A} = 150$ W ;
- puissance électrique moyenne consommée par la yaourtière durant l’étape B : $P_{B} = 20$ W ;
- estimation de la capacité thermique du système {S} : $C = 4{,}0\times 10^{3}$ J·K⁻¹ ;
- température de fabrication d’un yaourt : $θ_{\mathrm{fab}} = 43$ °C ;
- température de l’air ambiant : $θ_{\mathrm{amb}} = 20$ °C.


**Q1.** Montrer que la valeur de l’énergie thermique $Q_{\mathrm{chauffage}}$ qui doit être transférée au système {S} lors de l’étape A est voisine de $9{,}2\times 10^{4}$ J.

**Q2.** Calculer la durée $\Delta t_{A}$ de l’étape A, en supposant que, pendant cette étape, 85 % de l’énergie électrique consommée par la yaourtière est fournie par transfert thermique au système {S}. En déduire que la durée $\Delta t_{B}$ de l’étape B est de l’ordre de 7 heures et 50 minutes.
Un des arguments souvent avancés qui encouragent à faire ses yaourts soi-même est le prix : à qualité égale, ils coûteraient moins cher que ceux achetés directement dans la grande distribution.
On donne des coûts approximatifs ci-dessous :

<table class="tab "><tr><th>1 kWh électrique</th><th>1 L de lait</th><th>2 g de ferments lactiques</th><th>1 pot de yaourt nature de grande distribution et de qualité comparable à celui fait maison</th></tr><tr><td>0,20 €</td><td>1,05 €</td><td>0,64 €</td><td>0,35 €</td></tr></table>


**Q3.** Estimer le prix de fabrication d’un yaourt fait maison. Discuter si l’argument lié au coût des yaourts maison est vérifié.


**2. Refroidissement des yaourts dans le réfrigérateur**

Dans cette partie, on étudie le refroidissement d’un seul pot de yaourt.
Après avoir passé 8 h dans la yaourtière, le pot de yaourt, avec son couvercle, est d’abord refroidi à l’air jusqu’à atteindre la température de 30 °C. On étudie dans cette partie la seconde phase de refroidissement à partir de l’instant initial où le pot de yaourt est placé dans le réfrigérateur.
Le système d’étude est noté {P} ; il comprend le pot en verre, le couvercle et le yaourt qu’il contient. On admet que tous ses composants sont à la même température.

**Données :**

- loi de Newton donnant l’expression du flux thermique $Φ$, en watt, cédé par le système {P} de température $θ$, en contact avec l’air intérieur du réfrigérateur de température $θ_{\mathrm{réfri}}$ :

$$\Phi = h \cdot S \cdot (\theta - \theta_{\mathrm{réfri}})$$

avec :

- $h$, coefficient de transfert thermique surfacique : $h = 10$ W·m⁻²·K⁻¹ ;
- $S$, surface d’échange entre l’air de l’intérieur du réfrigérateur et le système {P} : $S = 0{,}019$ m² ;



- masse du système {P} : $m = 0{,}19$ kg ;
- température, considérée constante, de l’intérieur du réfrigérateur : $θ_{\mathrm{réfri}} = 4{,}0$ °C ;
- température initiale du système {P} : $θ_{0} = 30$ °C ;
- capacité thermique massique du système {P} : $c_{Y} = 2{,}5\times 10^{3}$ J·kg⁻¹·K⁻¹.


**Q4.** Nommer les trois modes de transfert thermique permettant le refroidissement du système {P}.

**Q5.** Calculer la valeur du flux thermique initial $Φ_{0}$ cédé par le système {P} à l’instant initial $t = 0$ et indiquer, en justifiant, comment varie le flux thermique au cours du temps.

**Q6.** Indiquer la température du système {P} après un temps très long. Montrer que la valeur de l’énergie thermique perdue par le système {P} durant la phase de refroidissement est voisine de 12 kJ.

**Q7.** Calculer la durée $\Delta t_{0}$ qui serait nécessaire pour effectuer un transfert thermique de 12 kJ à la puissance $Φ_{0}$.
En tenant compte de la variation du flux thermique au cours du temps, on montre que l’évolution de la température du système {P} peut être modélisée par la fonction :

$$\theta(t) = (\theta_0 - \theta_{\mathrm{réfri}}) \, e^{-\frac{t}{\tau}} + \theta_{\mathrm{réfri}} \quad \text{où} \quad \tau = \dfrac{m \, c_Y}{h \, S}$$


**Q8.** Tracer l’allure de l’évolution de la température $θ$ en fonction du temps en indiquant les températures initiale et finale ; faire apparaître une méthode graphique de détermination du temps caractéristique $\tau$.

**Q9.** Comparer la valeur de $\tau$ à celle de $\Delta t_{0}$ obtenue en

**Q7**. Commenter.

::: corrige
**Q1.** $Q_{\text{chauffage}} = C \cdot (\theta_{\text{fab}} - \theta_{\text{amb}}) = 4{,}0 \times 10^3 \times (43 - 20) = 9{,}2 \times 10^4$ J

**Q2.** L’énergie électrique consommée est $E_A = P_A \cdot \Delta t_A$. Le système en reçoit $85$ % : $Q_{\text{chauffage}} = 0{,}85 \times P_A \cdot \Delta t_A$.
$\Delta t_A = \dfrac{Q_{\text{chauffage}}}{0{,}85 \times P_A} = \dfrac{9{,}2 \times 10^4}{0{,}85 \times 150} \approx 7{,}2 \times 10^2$ s, soit environ $12$ min.
$\Delta t_B = 8$ h $- 12$ min $= 7$ h $48$ min, ce qui est bien de l’ordre de $7$ h $50$ min.

**Q3.** On calcule le prix de la recette complète, pour $7$ yaourts.
Énergie de l’étape A : $E_A = 150 \times 0{,}20 = 30$ Wh, car $12$ min $= 0{,}20$ h.
Énergie de l’étape B : $E_B = 20 \times 7{,}8 = 156$ Wh, car $7$ h $48$ min $= 7{,}8$ h.
Total : $30 + 156 = 186$ Wh $= 0{,}186$ kWh. Coût de l’électricité : $0{,}186 \times 0{,}20 \approx 0{,}04$ €.
Lait : $0{,}700 \times 1{,}05 \approx 0{,}74$ €. Ferments : $0{,}64$ €.
Pour les $7$ yaourts : $0{,}04 + 0{,}74 + 0{,}64 = 1{,}42$ €. Pour un yaourt : $\dfrac{1{,}42}{7} \approx 0{,}20$ €.
C’est moins que les $0{,}35$ € du commerce : l’argument est vérifié. On n’a pas compté le prix de la yaourtière ni l’énergie du réfrigérateur.

**Q4.** Les trois modes de transfert thermique sont la conduction, la convection et le rayonnement.

**Q5.** $\Phi_0 = h \cdot S \cdot (\theta_0 - \theta_{\text{réfri}}) = 10 \times 0{,}019 \times (30 - 4{,}0) \approx 4{,}9$ W
Quand le yaourt refroidit, $\theta$ se rapproche de $\theta_{\text{réfri}}$. L’écart de température diminue, donc le flux thermique diminue et tend vers zéro.

**Q6.** Après un temps très long, le système {P} est à la température du réfrigérateur : $4{,}0$ °C.
$Q = m \cdot c_Y \cdot (\theta_0 - \theta_{\text{réfri}}) = 0{,}19 \times 2{,}5 \times 10^3 \times (30 - 4{,}0) \approx 1{,}2 \times 10^4$ J, soit $12$ kJ.

**Q7.** $\Delta t_0 = \dfrac{Q}{\Phi_0} = \dfrac{12 \times 10^3}{4{,}9} \approx 2{,}4 \times 10^3$ s, soit environ $41$ min.

**Q8.** La courbe part de $30$ °C et tend vers $4{,}0$ °C. La tangente à l’origine coupe l’asymptote $\theta = \theta_{\text{réfri}}$ à la date $t = \tau$.

<figure class="fig"><svg viewBox="0 0 420 254" width="420" height="254" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="70.0" y1="34.0" x2="70.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="70.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">1000</text><line x1="106.0" y1="34.0" x2="106.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="106.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">2000</text><line x1="142.0" y1="34.0" x2="142.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="142.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">3000</text><line x1="178.0" y1="34.0" x2="178.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="178.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">4000</text><line x1="214.0" y1="34.0" x2="214.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="214.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">5000</text><line x1="250.0" y1="34.0" x2="250.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="250.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">6000</text><line x1="286.0" y1="34.0" x2="286.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="286.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">7000</text><line x1="322.0" y1="34.0" x2="322.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="322.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">8000</text><line x1="358.0" y1="34.0" x2="358.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="358.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">9000</text><line x1="394.0" y1="34.0" x2="394.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="394.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">10000</text><line x1="34.0" y1="214.0" x2="394.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="218.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="188.3" x2="394.0" y2="188.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="192.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">5</text><line x1="34.0" y1="162.6" x2="394.0" y2="162.6" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="166.6" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">10</text><line x1="34.0" y1="136.9" x2="394.0" y2="136.9" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="140.9" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">15</text><line x1="34.0" y1="111.1" x2="394.0" y2="111.1" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="115.1" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">20</text><line x1="34.0" y1="85.4" x2="394.0" y2="85.4" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="89.4" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">25</text><line x1="34.0" y1="59.7" x2="394.0" y2="59.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="63.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">30</text><line x1="34.0" y1="34.0" x2="394.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">35</text><line x1="34.0" y1="214.0" x2="405.0" y2="214.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="408.0,214.0 401.6,211.1 401.6,216.9" fill="#0A0F1F"/><line x1="34.0" y1="214.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">θ (°C)</text><text x="404.0" y="247.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">t (s)</text><path d="M34.0 59.7L37.0 64.1L40.0 68.3L43.0 72.4L46.0 76.4L49.0 80.2L52.0 84.0L55.0 87.5L58.0 91.0L61.0 94.4L64.0 97.6L67.0 100.8L70.0 103.8L73.0 106.7L76.0 109.6L79.0 112.3L82.0 115.0L85.0 117.6L88.0 120.0L91.0 122.5L94.0 124.8L97.0 127.0L100.0 129.2L103.0 131.3L106.0 133.3L109.0 135.3L112.0 137.2L115.0 139.1L118.0 140.8L121.0 142.6L124.0 144.2L127.0 145.9L130.0 147.4L133.0 148.9L136.0 150.4L139.0 151.8L142.0 153.2L145.0 154.5L148.0 155.8L151.0 157.0L154.0 158.2L157.0 159.3L160.0 160.5L163.0 161.5L166.0 162.6L169.0 163.6L172.0 164.6L175.0 165.5L178.0 166.4L181.0 167.3L184.0 168.2L187.0 169.0L190.0 169.8L193.0 170.6L196.0 171.3L199.0 172.1L202.0 172.8L205.0 173.4L208.0 174.1L211.0 174.7L214.0 175.3L217.0 175.9L220.0 176.5L223.0 177.1L226.0 177.6L229.0 178.1L232.0 178.6L235.0 179.1L238.0 179.6L241.0 180.0L244.0 180.5L247.0 180.9L250.0 181.3L253.0 181.7L256.0 182.1L259.0 182.5L262.0 182.8L265.0 183.2L268.0 183.5L271.0 183.8L274.0 184.1L277.0 184.4L280.0 184.7L283.0 185.0L286.0 185.3L289.0 185.6L292.0 185.8L295.0 186.1L298.0 186.3L301.0 186.5L304.0 186.8L307.0 187.0L310.0 187.2L313.0 187.4L316.0 187.6L319.0 187.8L322.0 188.0L325.0 188.2L328.0 188.3L331.0 188.5L334.0 188.7L337.0 188.8L340.0 189.0L343.0 189.1L346.0 189.3L349.0 189.4L352.0 189.5L355.0 189.7L358.0 189.8L361.0 189.9L364.0 190.0L367.0 190.1L370.0 190.2L373.0 190.3L376.0 190.4L379.0 190.5L382.0 190.6L385.0 190.7L388.0 190.8L391.0 190.9L394.0 191.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 59.7L124.0 193.4" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 3"/><path d="M34.0 193.4L394.0 193.4" fill="none" stroke="#0E8F70" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="6 4"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="390.4" y="183.1" fill="#0E8F70" font-size="12.5" text-anchor="end" font-weight="700">4,0 °C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="129.4" y="208.9" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">τ</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="163.6" y="144.6" fill="#2F5BFF" font-size="12.5" text-anchor="start" font-weight="700">θ(t)</text></svg></figure>


On peut aussi lire $\tau$ à l’ordonnée $4{,}0 + 0{,}37 \times 26 \approx 13{,}6$ °C.

**Q9.** $\tau = \dfrac{m \cdot c_Y}{h \cdot S} = \dfrac{0{,}19 \times 2{,}5 \times 10^3}{10 \times 0{,}019} = 2{,}5 \times 10^3$ s
On trouve pratiquement $\tau = \Delta t_0$. C’est logique : si le flux gardait sa valeur initiale $\Phi_0$, la température suivrait la tangente à l’origine et atteindrait $4{,}0$ °C à la date $\tau$.
En réalité le flux diminue, donc le refroidissement est plus long. Les $2$ heures de la recette ($7\,200$ s, presque $3\tau$) sont bien utiles.

*À revoir : Terminale, chapitre 19 (premier principe et transferts thermiques) et chapitre 20 (loi de Newton).*
:::

#### Exercice Le satellite TESS {5,5 points}
Les exoplanètes sont des planètes en orbite autour d’une étoile autre que le Soleil. Les physiciens Michel Mayor et Didier Queloz ont reçu en 2019 le prix Nobel de physique pour la première détection d’une exoplanète.
Le satellite TESS « Transiting Exoplanet Survey Satellite » est à la recherche de nouvelles exoplanètes depuis le 18 avril 2018. En juillet 2019, le satellite TESS a permis la découverte du système planétaire « TOI 270 », composé entre autres de deux exoplanètes, que l’on appellera exoplanète 1 et exoplanète 2, en orbite autour de l’étoile E.
*D’après https://www.sciencesetavenir.fr*

L’objectif de cet exercice est d’étudier le système planétaire « TOI 270 » pour lequel on supposera que les mouvements des exoplanètes 1 et 2 autour de l’étoile E sont circulaires uniformes.
L’interaction entre les deux exoplanètes est négligée.

**Données :**

- constante de gravitation universelle : $G = 6{,}67\times 10^{-11}$ m³∙kg⁻¹∙s⁻² ;
- approximations dans le cas de petits angles ($α$ << 1 rad) : sin $α = α$ ; tan $α = α$.
- données relatives au système « TOI 270 » :

<table class="tab "><tr><th>Objet</th><th>Étoile E</th><th>Exoplanète 1</th><th>Exoplanète 2</th></tr><tr><td>Rayon de l’orbite<br>autour de E en km</td><td></td><td>$R_1 = 6{,}77 \times 10^6$</td><td>$R_2 = 1{,}08 \times 10^7$</td></tr><tr><td>Période de révolution<br>autour de E en<br>jours terrestres</td><td></td><td>$T_1$</td><td>$T_2 = 11{,}4$</td></tr><tr><td>Rayon de l’objet en km</td><td>$r_E = 2{,}63 \times 10^5$</td><td>$r_1$</td><td></td></tr><tr><td>Masse de l’objet en kg</td><td>$M_E = 7{,}68 \times 10^{29}$</td><td></td><td>$M_2$</td></tr></table>


**1. Étude du système « TOI 270 »**

On étudie le mouvement de l’exoplanète 2, de masse $M_2$, en orbite circulaire autour de l’étoile E. L’étude est conduite dans un référentiel dont l’origine est prise au centre de l’étoile E et dont les axes pointent vers des étoiles lointaines ; il est supposé galiléen. On travaille dans le repère de Frenet $(P, \vec{u_T}, \vec{u_N})$.


<figure class="fig off"><svg viewBox="0 0 213.9 137.3" style="width:182pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:02-orbite.png" width="213.9" height="137.3"/></svg><figcaption>Figure 1. Trajectoire de l’exoplanète 2 autour de l’étoile E</figcaption></figure>





**Q1.** Exprimer la force d’attraction gravitationnelle, notée $\vec{F}$, exercée par l’étoile E sur l’exoplanète 2, en fonction de $M_2$, $M_E$, $G$, $R_2$ et $\vec{u_N}$.


**Q2.** En utilisant la deuxième loi de Newton, établir l’expression de la vitesse $v_{2}$ de l’exoplanète 2 en fonction de $G$, $M_{E}$ et $R_{2}$.


**Q3.** Établir que la masse $M_E$ de l’étoile est donnée par la relation $M_E = \dfrac{4\pi^2 \cdot R_2^3}{G \cdot T_2^2}$.


**Q4.** Vérifier que la valeur de la masse $M_{E}$ déduite de cette relation est voisine de celle indiquée dans le tableau de données.

**Q5.** En utilisant la troisième loi de Kepler et les données $R_{1}$, $R_{2}$ et $T_{2}$ relatives aux exoplanètes, déterminer la valeur de la période $T_{1}$ exprimée en jours terrestres.


**2. Mesure expérimentale de la période de révolution T₁ de l’exoplanète 1**

Le satellite TESS utilise une caméra pour détecter des exoplanètes. Lorsqu’une exoplanète passe entre l’étoile et la caméra, la puissance lumineuse reçue par la caméra diminue. Ce phénomène est appelé transit planétaire et indique la présence d’une exoplanète en orbite autour de l’étoile pointée par la caméra.
On se propose de déterminer la valeur de la période $T_{1}$ de révolution de l’exoplanète 1 autour de l’étoile E en exploitant les relevés envoyés par le satellite TESS. Lors du transit de l’exoplanète 1 devant l’étoile E (schématisé sur la figure 2), on mesure la puissance lumineuse relative&#42; $P_{\mathrm{lum}}$ reçue par la caméra en fonction du temps (figure 3). L’origine des dates ($t = 0$) est prise au milieu du transit.
&#42; *La puissance lumineuse relative est définie comme le rapport de la puissance lumineuse reçue par* *la caméra à un instant donné sur la valeur moyenne de cette puissance. C’est une grandeur sans* *dimension.*

<figure class="fig off"><svg viewBox="0 0 503.7 327.7" style="width:479pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:02-transit.png" width="503.7" height="327.7"/></svg></figure>



On admet que le rayon $r_{1}$ de l’exoplanète 1, le rayon $r_{E}$ de l’étoile E et la diminution $\Delta P_{\mathrm{lum}}$ de la puissance lumineuse relative reçue par la caméra pendant le transit de l’exoplanète 1 vérifient la relation suivante :

$$\Delta P_{\mathrm{lum}} = \left(\dfrac{r_1}{r_E}\right)^2$$


**Q6.** Indiquer qualitativement l’influence de la taille de l’exoplanète sur la diminution $\Delta P_{\mathrm{lum}}$ de la puissance lumineuse relative reçue par la caméra au cours d’un transit.

**Q7.** Vérifier que le rayon $r_{1}$ de l’exoplanète 1 vaut environ $1{,}7\times 10^{4}$ km.

**Q8.** En utilisant les figures 2 et 3, et sachant que l’angle $α$ est très petit devant 1 rad, estimer la valeur de la période $T_{1}$ de révolution de l’exoplanète 1 que l’on peut déduire des observations. Commenter.
*Le candidat est invité à prendre des initiatives et à présenter la démarche suivie même si elle n’a* *pas abouti. La démarche suivie est évaluée et nécessite donc d'être correctement présentée.*

::: corrige
**Q1.** $\vec{F} = G \cdot \dfrac{M_2 \cdot M_E}{R_2^2} \, \vec{u_N}$. La force est attractive : elle est dirigée vers E, comme $\vec{u_N}$.

**Q2.** Système : l’exoplanète 2, dans le référentiel supposé galiléen lié à E. Elle n’est soumise qu’à $\vec{F}$. D’après la deuxième loi de Newton, $\vec{F} = M_2 \cdot \vec{a}$, donc $\vec{a} = \dfrac{G \cdot M_E}{R_2^2} \, \vec{u_N}$.
Le mouvement est circulaire et uniforme : $\vec{a} = \dfrac{v_2^2}{R_2} \, \vec{u_N}$.
$\dfrac{v_2^2}{R_2} = \dfrac{G \cdot M_E}{R_2^2}$, donc $v_2 = \sqrt{\dfrac{G \cdot M_E}{R_2}}$.

**Q3.** En une période $T_2$, l’exoplanète parcourt un cercle de longueur $2\pi R_2$ : $v_2 = \dfrac{2\pi \cdot R_2}{T_2}$.
$v_2^2 = \dfrac{4\pi^2 \cdot R_2^2}{T_2^2} = \dfrac{G \cdot M_E}{R_2}$, donc $M_E = \dfrac{4\pi^2 \cdot R_2^3}{G \cdot T_2^2}$.

**Q4.** On convertit : $R_2 = 1{,}08 \times 10^{10}$ m et $T_2 = 11{,}4 \times 24 \times 3\,600 \approx 9{,}85 \times 10^5$ s.
$M_E = \dfrac{4\pi^2 \times (1{,}08 \times 10^{10})^3}{6{,}67 \times 10^{-11} \times (9{,}85 \times 10^5)^2} \approx 7{,}68 \times 10^{29}$ kg : c’est la valeur du tableau.

**Q5.** D’après la troisième loi de Kepler, $\dfrac{T_1^2}{R_1^3} = \dfrac{T_2^2}{R_2^3}$, donc $T_1 = T_2 \times \sqrt{\left(\dfrac{R_1}{R_2}\right)^3}$.
$T_1 = 11{,}4 \times \sqrt{\left(\dfrac{6{,}77 \times 10^6}{1{,}08 \times 10^7}\right)^3} \approx 5{,}66$ jours terrestres

**Q6.** $\Delta P_{\text{lum}}$ est proportionnelle au carré du rayon $r_1$. Plus l’exoplanète est grande, plus elle cache une grande partie de l’étoile et plus la diminution de puissance est importante.

**Q7.** Sur la figure 3, la puissance passe de $1$ à environ $0{,}996$ : $\Delta P_{\text{lum}} \approx 0{,}004$.
$r_1 = r_E \times \sqrt{\Delta P_{\text{lum}}} = 2{,}63 \times 10^5 \times \sqrt{0{,}004} \approx 1{,}7 \times 10^4$ km

**Q8.** *Angle.* Au début du transit, d’après la figure 2, $\sin \alpha = \dfrac{r_E + r_1}{R_1}$. Comme $\alpha$ est petit, $\sin \alpha = \alpha$.
$\alpha = \dfrac{2{,}63 \times 10^5 + 1{,}7 \times 10^4}{6{,}77 \times 10^6} \approx 4{,}14 \times 10^{-2}$ rad
*Durée.* Sur la figure 3, $t_i \approx -0{,}8$ h et $t_f \approx 0{,}8$ h : le transit dure $\Delta t \approx 1{,}6$ h.
*Période.* Pendant $\Delta t$, l’exoplanète tourne d’un angle $2\alpha$. Pendant $T_1$, elle tourne de $2\pi$ rad. Le mouvement est uniforme, donc l’angle est proportionnel à la durée : $\dfrac{T_1}{\Delta t} = \dfrac{2\pi}{2\alpha}$.
$T_1 = \dfrac{\pi \cdot \Delta t}{\alpha} = \dfrac{\pi \times 1{,}6}{4{,}14 \times 10^{-2}} \approx 1{,}2 \times 10^2$ h, soit environ $5{,}1$ jours.
Cette valeur est du même ordre que les $5{,}66$ jours de la question Q5, avec un écart d’environ $10$ %. Il s’explique surtout par la lecture peu précise de la durée du transit sur le graphique.

*À revoir : Terminale, chapitre 14 (deuxième loi de Newton) et chapitre 16 (champ de gravitation, lois de Kepler).*
:::
