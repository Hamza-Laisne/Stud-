---
titre: Métropole 2026, jour 1
niveau: Bac spécialité
matiere: physique-chimie
numero: 1
type: sujet
epreuve: bac
compte: 3 h 30 · 20 points · 3 exercices · calculatrice autorisée
objectifs: Gaz parfait et statique des fluides | Circuit RC | Transferts thermiques | Cinétique et synthèse | Mécanisme et titrage
---

<p class="src">Baccalauréat général, épreuve de spécialité physique-chimie, session 2026, sujet officiel 26-PYCJ1ME1.</p>

#### Exercice Étude d’un lave-linge {11 points}
La maitrise de la durée des différentes étapes du cycle de lavage d’un lave-linge permet de garantir un nettoyage efficace tout en préservant les vêtements. Chaque phase - lavage, rinçage, essorage - est ainsi optimisée, en fonction du type de linge, en termes de consommation d’eau, d’énergie consommée et de durabilité de la machine.
L’objectif de cet exercice est d’étudier les premières phases du fonctionnement d’un lave-linge, le remplissage de la cuve et le chauffage de l’eau, lors de tests effectués en l’absence de linge.


**1. Remplissage de la cuve**

Le lave-linge peut être assimilé à un tambour tournant dans une cuve de forme cubique et de côté $a$. Pour réguler le niveau d’eau dans la cuve d’un lave-linge, un pressostat mesure la pression de l’air dans une chambre de compression cylindrique reliée au bas de la cuve : lorsque le niveau d’eau monte dans la cuve, une partie de cette eau entre dans la chambre de compression et l’air enfermé à l’intérieur est comprimé. Quand la pression atteint une valeur seuil, le pressostat envoie un signal et interrompt le remplissage.
Dans cette partie, on s’intéresse à un test de la machine : le pressostat est alors réglé pour permettre le remplissage de la moitié de la cuve.

<figure class="fig off"><svg viewBox="0 0 349.3 201.3" style="width:321pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:01-cuve.png" width="349.3" height="201.3"/></svg><figcaption>Figure 1. Schéma de la cuve et du pressostat d’un lave-linge</figcaption></figure>



**Données** :

- volume d’un cylindre de rayon $R$ et de hauteur $H$ : $V = π \cdot R^{2} \cdot H$ ;
- intensité de la pesanteur : $g = 9{,}81$ N·kg⁻¹ ;
- masse volumique de l’eau : $ρ_{\mathrm{eau}} = 1{,}0\times 10^{3}$ kg·m⁻³ ;
- paramètres associés au lave-linge étudié :
  - la cuve est un cube de côté $a = 60{,}0$ cm et de volume $V_{c} = a^{3}$ ;
  - la chambre de compression est assimilée à un cylindre de rayon $r = 3{,}0$ cm ;
  - la pression de l’air dans la cuve reste constamment égale à la pression atmosphérique $P_{0} = 1{,}01\times 10^{5}$ Pa ;
  - durant le remplissage, l’air et l’eau sont supposés à la même température $θ_{0} = 20$ °C ;
  - le débit volumique $D_{v}$ d’arrivée d’eau dans le lave-linge vaut $12\times 10^{-3}$ m³·min⁻¹.


**Q1.** Exprimer la durée $\Delta t_{1}$ permettant de remplir à moitié la cuve en fonction du débit volumique de l’eau $D_{v}$ et de la longueur $a$ du côté du cube. Calculer numériquement $\Delta t_{1}$, exprimé en minutes.
La quantité d’air présente dans la chambre de compression reste constante, ainsi que sa température. Avant le remplissage, l’air occupe un volume $V_{0} = 0{,}50$ L et la pression dans le pressostat est telle que $P = P_{0}$. Après le remplissage, la hauteur d’eau dans la chambre de compression est $h = 5{,}0$ mm et la pression dans le pressostat est telle que $P = P_{2}$. On considère que l’air se comporte comme un gaz parfait.

**Q2.** Justifier que la pression augmente dans la chambre de compression lors du remplissage.

**Q3.** Exprimer le volume $V_{2}$ occupé par l’air dans la chambre de compression à l’arrêt du remplissage, en fonction de $V_{0}$, $r$ et $h$.

**Q4.** Exprimer $P_{2}$ en fonction des données, puis montrer que la surpression $\Delta P = P_{2} - P_{0}$ entre la pression qui a provoqué l’arrêt du remplissage et la pression initiale, peut s’écrire :

$$\Delta P = P_0 \times \dfrac{\pi \cdot r^2 \cdot h}{V_0 - \pi \cdot r^2 \cdot h}$$

On rappelle que, dans les conditions du test, la hauteur d’eau dans la chambre de compression est $h = 5{,}0$ mm.

**Q5.** Calculer la valeur de la surpression $\Delta P$ lors du test dans lequel le remplissage s’arrête lorsque la machine est à moitié remplie. Commenter la valeur obtenue par rapport à celle d’un cycle normal hors test, pour lequel $\Delta P = 150$ Pa.
On rappelle la loi fondamentale de la statique des fluides : dans un fluide incompressible au repos de masse volumique $ρ$, la pression $P$ à l’altitude $z$, $P(z)$, vérifie la relation $P(z) + ρ \cdot g \cdot z$ = constante.

**Q6.** Retrouver la valeur de la surpression $\Delta P$ lors du test à l’aide de la loi fondamentale de la statique des fluides appliquée entre les points A et B de la figure 1.
Lorsque la machine n’est plus en phase de test mais en fonctionnement normal et sans linge, la surpression $\Delta P$ vaut 150 Pa. On considère alors que la hauteur d’eau dans la chambre de compression, $h$, est négligeable devant la hauteur d’eau dans la cuve.

**Q7.** Déterminer le volume d’eau contenu dans la cuve en fonctionnement normal et sans linge.


**2. Durée de temporisation**

La minuterie d’un lave-linge utilise des circuits électroniques pour activer et désactiver les différentes fonctions du lave-linge. Il est nécessaire d’ajouter une durée de temporisation entre deux étapes d’un cycle pour laisser le temps à la machine de se stabiliser, éviter les chocs mécaniques et garantir que chaque phase démarre dans de bonnes conditions.
L’objectif de cette partie est d’étudier une modélisation simple d’un temporisateur de lave-linge à l’aide du montage de la figure 2.

<figure class="fig off"><svg viewBox="0 0 258.9 114.7" style="width:220pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:01-tempo.png" width="258.9" height="114.7"/></svg><figcaption>Figure 2. Schéma du montage modélisant un temporisateur</figcaption></figure>



Le montage est constitué :

- d’un générateur de tension idéal de force électromotrice $E = 4{,}5$ V ;
- d’un conducteur ohmique de résistance $R$ ;
- d’un condensateur de capacité $C$ ;
- d’un interrupteur K ayant deux positions : position 1 pour la charge du condensateur et position 2 pour la décharge du condensateur ;
- d’un comparateur configuré pour envoyer un signal mettant fin à la temporisation à l’instant $t_{\mathrm{seuil}}$ pour lequel la tension $u_{R}$ aux bornes de la résistance atteint un tiers de la tension d’alimentation :

$$u_R(t_{\mathrm{seuil}}) = \dfrac{E}{3}$$

On admet que le comparateur ne perturbe pas le fonctionnement du circuit. Celui-ci peut donc être étudié comme si le comparateur était absent.
À l’instant initial ($t = 0$), le condensateur étant déchargé, on place l’interrupteur K en position 1.

**Q8.** Montrer que l’équation différentielle donnant les variations de la tension $u_{C}(t)$ aux bornes du condensateur en fonction du temps est de la forme :

$$u_C(t) + R \cdot C \cdot \dfrac{\mathrm{d}u_C}{\mathrm{d}t}(t) = E$$

Les solutions de l’équation différentielle précédente sont des fonctions du temps de la forme $u_{C}(t)$ = A ($1 - e^{-t/τ}$), avec $τ = R \cdot C$.

**Q9.** Déterminer l’expression de la constante A dans la situation étudiée.

**Q10.** En déduire que l’expression de la tension aux bornes du conducteur ohmique au cours du temps est $u_{R}(t) = E \cdot e^{-t/τ}$.

**Q11.** Montrer que la date de fin de temporisation $t_{\mathrm{seuil}}$, date à laquelle le comparateur envoie un signal, s’exprime comme $t_{\mathrm{seuil}} = τ \cdot \ln 3$.
La durée de temporisation, notée $\Delta t_{2}$, est définie par $\Delta t_{2} = t_{\mathrm{seuil}}$. Pour étudier expérimentalement cette durée de temporisation, on réalise au laboratoire le circuit précédent en remplaçant le comparateur par un système d’acquisition. On souhaite obtenir une durée de temporisation $\Delta t_{2}$ voisine de 30 s. On utilise un condensateur de capacité $C = 4{,}70$ mF alimenté par un générateur de tension $E = 4{,}5$ V. On dispose par ailleurs de plusieurs conducteurs ohmiques de résistances $R_{1} = 470$ Ω, $R_{2} = 5{,}0$ kΩ et $R_{3} = 100$ kΩ.

**Q12.** Parmi les valeurs proposées, déterminer la valeur de la résistance du conducteur ohmique à utiliser pour obtenir une durée de temporisation voisine de celle souhaitée.
On réalise le circuit électrique avec la valeur de la résistance trouvée à la question

**Q12**. On charge le condensateur et on bascule l’interrupteur en position 2, puis on suit l’évolution de la tension aux bornes de la résistance lors de la décharge. Le graphique correspondant est présenté sur la figure 3.

<figure class="fig off"><svg viewBox="0 0 410.4 265.6" style="width:328pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:01-decharge.png" width="410.4" height="265.6"/></svg><figcaption>Figure 3. Évolution de la tension <i>u</i><sub>R</sub>(<i>t</i>) aux bornes de la résistance en fonction du temps</figcaption></figure>




**Q13.** Déterminer graphiquement la valeur initiale $u_{R}(t = 0)$ de la tension aux bornes du conducteur ohmique après avoir basculé l’interrupteur en position 2 et vérifier qu’elle est en accord avec la valeur de $u_{R}(t = 0)$ obtenue en appliquant la loi des mailles.

**Q14.** Déterminer, à l’aide du graphique de la figure 3, la valeur expérimentale $τ_{\mathrm{exp}}$ de la constante de temps du circuit RC. Commenter.


**3. Chauffage de l’eau**

Après le remplissage de la cuve et un temps de temporisation, l’eau est chauffée par une résistance électrique, appelée thermoplongeur, parcourue par un courant électrique. On s’intéresse, dans cette partie, au chauffage de l’eau contenue dans la cuve, de la température ambiante $θ_{0} = 20$ °C jusqu’à la température $θ_{f} = 30$ °C.
Afin de modéliser les échanges thermiques ayant lieu lors du chauffage, on considère que :

- la cuve est isolée thermiquement du milieu extérieur ;
- la température de l’eau est uniforme.

**Données :**

- volume d’eau dans la cuve : $V_{\mathrm{eau}} = 5{,}7$ L ;
- masse volumique de l’eau : $ρ_{\mathrm{eau}} = 1{,}0\times 10^{3}$ kg·m⁻³ ;
- capacité thermique massique de l’eau : $c_{\mathrm{eau}} = 4{,}18\times 10^{3}$ J·kg⁻¹·K⁻¹ ;
- puissance électrique fournie au thermoplongeur : $P_{\mathrm{él}} = 2$ kW, supposée constante.


**Q15.** Nommer les trois modes possibles de transferts thermiques et indiquer celui qui peut être négligé lors du chauffage de l’eau.

**Q16.** Montrer que la valeur du transfert thermique $Q$ nécessaire pour chauffer l’eau de $θ_{0}$ à $θ_{f}$ est d’environ 0,24 MJ.
On fait l’hypothèse que la puissance électrique fournie au thermoplongeur est intégralement transmise à l’eau sous la forme d’un flux thermique $Φ$ de valeur constante : $P_{\mathrm{él}} = Φ$.

**Q17.** Calculer la durée nécessaire de fonctionnement du thermoplongeur $\Delta t_{3}$, en minutes, pour que l’eau contenue dans la cuve passe de la température $θ_{0} = 20$ °C à la température $θ_{f} = 30$ °C.
On peut modéliser le flux thermique $Φ$ du thermoplongeur vers l’eau par la relation $Φ = h_{c} \cdot S$·($θ_{\mathrm{thermo}} - θ_{\mathrm{eau}}$), avec :

- $h_{c}$ : coefficient de transfert thermique entre le thermoplongeur et l’eau ;
- $S$ : surface du thermoplongeur ;
- $θ_{\mathrm{thermo}}$ et $θ_{\mathrm{eau}}$ : températures respectives du thermoplongeur et de l’eau.

**Données :**

- coefficients de transfert thermique typiques entre le thermoplongeur et l’eau :
  - sans brassage de l’eau : $h_{c}$,₀ = $1{,}0\times 10^{3}$ W·m⁻²·K⁻¹ ;
  - avec brassage de l’eau : $h_{c}$,₀’ = $4{,}0\times 10^{3}$ W·m⁻²·K⁻¹.
- surface de contact thermoplongeur-eau : $S = 0{,}020$ m².


**Q18.** Déterminer les températures du thermoplongeur avec et sans brassage de l’eau quand l’eau a atteint la température $θ_{f}$.
Lors de l’utilisation du lave-linge, une mince couche de tartre peut se déposer sur le thermoplongeur. Afin d’étudier son impact sur le chauffage, une modélisation plus poussée simule l’évolution de la température de l’eau et du thermoplongeur en fonction du temps de chauffage.
La modélisation est réalisée en considérant un brassage efficace de l’eau. Les résultats de cette modélisation sont donnés en figures 4 et 5 ci-dessous.




<figure class="fig off"><svg viewBox="0 0 510.1 170.7" style="width:485pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:01-chauffe.png" width="510.1" height="170.7"/></svg><figcaption>Figure 4 (à gauche). Simulation de la température de l’eau pendant le chauffage<br>Figure 5 (à droite). Simulation de la température du thermoplongeur pendant le chauffage<br>D’après Pezzin A., Giansetti M., Ferri A., Comsol Conference Proceedings, 2013</figcaption></figure>



*Note : sur l’axe des temps de la figure 4, la graduation « 20 » est une erreur du sujet officiel. Il faut lire 50.*

**Q19.** En utilisant les figures 4 et 5, déterminer la durée nécessaire au chauffage de l’eau dans le cas où il n’y a pas de tartre sur le thermoplongeur et en déduire la température atteinte par le thermoplongeur à la fin du chauffage. Comparer à la valeur obtenue à la question

**Q18.**
L’ADEME (Agence De l’Environnement et de la Maitrise de l’Énergie) recommande de détartrer régulièrement son lave-linge pour éviter une surconsommation énergétique.

**Q20.** En utilisant la figure 4, montrer que la présence de tartre sur le thermoplongeur augmente la consommation énergétique d’environ 15 % lors du cycle de chauffage de l’eau, par rapport à une situation où le tartre est absent.

::: corrige
**Q1.** La moitié de la cuve a pour volume $\dfrac{a^3}{2}$. Le débit volumique est $D_v = \dfrac{V}{\Delta t}$, donc $\Delta t_1 = \dfrac{a^3}{2D_v}$.
$\Delta t_1 = \dfrac{0{,}600^3}{2 \times 12 \times 10^{-3}} = 9{,}0$ min

**Q2.** La quantité d’air $n$ et la température $T$ sont constantes. D’après la loi du gaz parfait, $P \cdot V = n \cdot R \cdot T$ est donc constant.
L’eau qui entre dans la chambre diminue le volume $V$ de l’air : la pression $P$ augmente.

**Q3.** L’eau occupe un cylindre de rayon $r$ et de hauteur $h$ : $V_2 = V_0 - \pi \cdot r^2 \cdot h$.

**Q4.** $P_0 \cdot V_0 = P_2 \cdot V_2$, donc $P_2 = \dfrac{P_0 \cdot V_0}{V_2} = \dfrac{P_0 \cdot V_0}{V_0 - \pi \cdot r^2 \cdot h}$.
$\Delta P = P_2 - P_0 = P_0 \times \left(\dfrac{V_0}{V_0 - \pi \cdot r^2 \cdot h} - 1\right) = P_0 \times \dfrac{V_0 - (V_0 - \pi \cdot r^2 \cdot h)}{V_0 - \pi \cdot r^2 \cdot h} = P_0 \times \dfrac{\pi \cdot r^2 \cdot h}{V_0 - \pi \cdot r^2 \cdot h}$

**Q5.** On convertit : $V_0 = 0{,}50$ L $= 5{,}0 \times 10^{-4}$ m³, $r = 0{,}030$ m et $h = 5{,}0 \times 10^{-3}$ m.
$\pi \cdot r^2 \cdot h = \pi \times 0{,}030^2 \times 5{,}0 \times 10^{-3} \approx 1{,}41 \times 10^{-5}$ m³
$\Delta P = 1{,}01 \times 10^5 \times \dfrac{1{,}41 \times 10^{-5}}{5{,}0 \times 10^{-4} - 1{,}41 \times 10^{-5}} \approx 2{,}9 \times 10^3$ Pa
Cette surpression est environ $20$ fois plus grande que les $150$ Pa d’un cycle normal : pendant le test, on met beaucoup plus d’eau dans la cuve.

**Q6.** On prend l’origine des altitudes au fond de la cuve. En A, à la surface de l’eau de la cuve : $P_A = P_0$ et $z_A = \dfrac{a}{2}$. En B, à la surface de l’eau de la chambre : $P_B = P_2$ et $z_B = h$.
$P_0 + \rho_{\text{eau}} \cdot g \cdot \dfrac{a}{2} = P_2 + \rho_{\text{eau}} \cdot g \cdot h$, donc $\Delta P = P_2 - P_0 = \rho_{\text{eau}} \cdot g \cdot \left(\dfrac{a}{2} - h\right)$.
$\Delta P = 1{,}0 \times 10^3 \times 9{,}81 \times (0{,}300 - 0{,}0050) \approx 2{,}9 \times 10^3$ Pa
On retrouve la valeur de la question Q5.

**Q7.** On note $H$ la hauteur d’eau dans la cuve. Comme $h$ est négligeable devant $H$ : $\Delta P = \rho_{\text{eau}} \cdot g \cdot H$.
$H = \dfrac{\Delta P}{\rho_{\text{eau}} \cdot g} = \dfrac{150}{1{,}0 \times 10^3 \times 9{,}81} \approx 1{,}53 \times 10^{-2}$ m
$V = a^2 \cdot H = 0{,}600^2 \times 1{,}53 \times 10^{-2} \approx 5{,}5 \times 10^{-3}$ m³, soit environ $5{,}5$ L.

**Q8.** D’après la loi des mailles, $E = u_R(t) + u_C(t)$. D’après la loi d’Ohm, $u_R(t) = R \cdot i(t)$. Pour le condensateur, $i(t) = C \cdot \dfrac{\mathrm{d}u_C}{\mathrm{d}t}(t)$.
On obtient $u_C(t) + R \cdot C \cdot \dfrac{\mathrm{d}u_C}{\mathrm{d}t}(t) = E$.

**Q9.** Avec $u_C(t) = A(1 - e^{-t/\tau})$, on a $\dfrac{\mathrm{d}u_C}{\mathrm{d}t}(t) = \dfrac{A}{\tau} \cdot e^{-t/\tau}$. On remplace dans l’équation, avec $R \cdot C = \tau$ :
$A(1 - e^{-t/\tau}) + \tau \cdot \dfrac{A}{\tau} \cdot e^{-t/\tau} = E$, soit $A = E$.

**Q10.** $u_R(t) = E - u_C(t) = E - E(1 - e^{-t/\tau}) = E \cdot e^{-t/\tau}$

**Q11.** $u_R(t_{\text{seuil}}) = \dfrac{E}{3}$ donne $e^{-t_{\text{seuil}}/\tau} = \dfrac{1}{3}$, donc $-\dfrac{t_{\text{seuil}}}{\tau} = \ln\left(\dfrac{1}{3}\right) = -\ln 3$. Ainsi $t_{\text{seuil}} = \tau \cdot \ln 3$.

**Q12.** $\Delta t_2 = R \cdot C \cdot \ln 3$, donc $R = \dfrac{\Delta t_2}{C \cdot \ln 3} = \dfrac{30}{4{,}70 \times 10^{-3} \times \ln 3} \approx 5{,}8 \times 10^3$ Ω.
La résistance la plus proche est $R_2 = 5{,}0$ kΩ. Elle donne $\Delta t_2 = 5{,}0 \times 10^3 \times 4{,}70 \times 10^{-3} \times \ln 3 \approx 26$ s, une durée voisine de $30$ s.

**Q13.** Sur le graphique, $u_R(t = 0) = 4{,}5$ V.
En position 2, le générateur n’est plus dans la maille. Il reste le condensateur et la résistance : d’après la loi des mailles, leurs tensions sont égales en valeur absolue. Le condensateur chargé a pour tension $E = 4{,}5$ V et cette tension ne varie pas brusquement. On a donc bien $4{,}5$ V au début de la décharge.
(Avec la flèche de la figure 2, $u_R$ serait négative pendant la décharge, car le courant a changé de sens. Le graphique donne sa valeur absolue.)

**Q14.** À la date $t = \tau_{\text{exp}}$, il reste $37$ % de la tension initiale : $0{,}37 \times 4{,}5 \approx 1{,}7$ V. On lit $\tau_{\text{exp}} \approx 24$ s.
En théorie, $\tau = R_2 \cdot C = 5{,}0 \times 10^3 \times 4{,}70 \times 10^{-3} = 23{,}5$ s. Les deux valeurs sont très proches : l’expérience confirme le modèle.

**Q15.** Les trois modes sont la conduction, la convection et le rayonnement. On peut négliger le rayonnement.

**Q16.** $Q = m \cdot c_{\text{eau}} \cdot \Delta\theta = \rho_{\text{eau}} \cdot V_{\text{eau}} \cdot c_{\text{eau}} \cdot (\theta_f - \theta_0)$
$Q = 1{,}0 \times 10^3 \times 5{,}7 \times 10^{-3} \times 4{,}18 \times 10^3 \times (30 - 20) \approx 2{,}4 \times 10^5$ J, soit $0{,}24$ MJ.

**Q17.** $\Delta t_3 = \dfrac{Q}{P_{\text{él}}} = \dfrac{2{,}4 \times 10^5}{2 \times 10^3} = 120$ s, soit $2$ min.

**Q18.** $\Phi = h_c \cdot S \cdot (\theta_{\text{thermo}} - \theta_{\text{eau}})$, donc $\theta_{\text{thermo}} = \theta_{\text{eau}} + \dfrac{\Phi}{h_c \cdot S}$, avec $\theta_{\text{eau}} = 30$ °C et $\Phi = 2 \times 10^3$ W.
Sans brassage : $\theta_{\text{thermo}} = 30 + \dfrac{2 \times 10^3}{1{,}0 \times 10^3 \times 0{,}020} = 130$ °C.
Avec brassage : $\theta_{\text{thermo}} = 30 + \dfrac{2 \times 10^3}{4{,}0 \times 10^3 \times 0{,}020} = 55$ °C.

**Q19.** Sur la figure 4, la droite « sans tartre » atteint $30$ °C à $t = 120$ s. Sur la figure 5, à cette date, le thermoplongeur sans tartre est à environ $57$ °C.
La valeur est proche des $55$ °C calculés à la question Q18 avec brassage, ce qui est normal : la simulation suppose un brassage efficace.

**Q20.** Avec $2$ mm de tartre, l’eau atteint $30$ °C à $t \approx 138$ s au lieu de $120$ s. La puissance électrique est la même, donc l’énergie consommée $E = P_{\text{él}} \cdot \Delta t$ est proportionnelle à la durée.
$\dfrac{138 - 120}{120} = 0{,}15$ : la consommation augmente bien d’environ $15$ %.

*À revoir : Terminale, chapitre 17 (fluides), chapitre 18 (gaz parfait), chapitre 19 (transferts thermiques) et chapitre 25 (circuit RC).*
:::

#### Exercice L’odeur de jasmin {4 points}
L’huile essentielle de jasmin est extraite de la fleur de jasmin. Cette dernière contient plusieurs espèces chimiques dont l’éthanoate de benzyle.
L’extraction de cette huile essentielle est difficile et coûteuse. Pour diminuer les prix des produits de consommation comme les désodorisants, les industriels synthétisent des espèces, comme l’éthanoate de benzyle, dont l’odeur est proche de celle de l’huile essentielle de jasmin.

L’objectif de cet exercice est d’étudier la cinétique et le rendement d’une transformation conduisant à la formation de l’éthanoate de benzyle.

**Données :**

- formule semi-développée de l’éthanoate de benzyle :

<figure class="fig off"><svg viewBox="0 0 176.8 107.2" style="width:141pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:01-ester.png" width="176.8" height="107.2"/></svg></figure>




- propriétés physico-chimiques de différentes espèces chimiques :

<table class="tab "><tr><th>Espèce chimique</th><th>Acide éthanoïque</th><th>Alcool benzylique</th><th>Éthanoate de benzyle</th></tr><tr><td>Formule brute</td><td>C₂H₄O₂</td><td>C₇H₈O</td><td>C₉H₁₀O₂</td></tr><tr><td>Masse volumique à 25 °C (g·mL⁻¹)</td><td>1,05</td><td>1,04</td><td>1,05</td></tr><tr><td>Masse molaire (g·mol⁻¹)</td><td>60,1</td><td>108</td><td>150</td></tr></table>

L’éthanoate de benzyle est synthétisé à partir d’acide éthanoïque et d’alcool benzylique. Cette transformation peut être modélisée par une réaction dont l’équation est donnée ci-dessous :

$$\ce{C2H4O2(\ell) + C7H8O(\ell) <=> C9H10O2(\ell) + H2O(\ell)}$$


**Q1.** Recopier la formule semi-développée de l’éthanoate de benzyle, entourer son groupe caractéristique et indiquer la famille fonctionnelle associée.
On étudie l’évolution de la quantité de matière d’éthanoate de benzyle au cours de sa synthèse en fonction du temps. Pour cela on réalise le protocole expérimental décrit ci-dessous :

- **étape A** : dans un bécher, préparer un mélange composé de 75 % en volume d’alcool benzylique et 25 % en volume d’acide éthanoïque, ainsi que quelques gouttes d’acide sulfurique concentré (catalyseur de la réaction). Agiter et déclencher un chronomètre ;
- **étape B** : introduire un volume $V = 2{,}0$ mL de ce mélange dans 8 tubes à essai différents. Fixer un réfrigérant à air et placer ces tubes dans un bain thermostaté ;
- **étape C** : pour 8 dates différentes, verser le contenu d’un tube à essai dans un bécher contenant de l’eau distillée glacée ;
- **étape D** : doser l’acide éthanoïque présent dans chacun des béchers par une solution d’hydroxyde de sodium de concentration $c_{B} = 0{,}20$ mol·L⁻¹.

On obtient les résultats suivants :

<table class="tab "><tr><th>Tube à essai n°</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr><tr><td>Date <i>t</i> du dosage en minute</td><td>2,0</td><td>5,5</td><td>10,5</td><td>15</td><td>20</td><td>30</td><td>40</td><td>60</td></tr><tr><td>Quantité de matière d’acide éthanoïque en mmol</td><td>6,1</td><td>4,1</td><td>3,6</td><td>3,3</td><td>3,2</td><td>3,1</td><td>3,0</td><td>2,9</td></tr></table>


**Q2.** Identifier le rôle de l’étape C du protocole.

**Q3.** Établir que la relation entre la quantité de matière initiale de l’acide éthanoïque $n_{\mathrm{0{,}ac}}$ et les quantités de matière $n_{\mathrm{EB}}(t)$ d’éthanoate de benzyle et $n_{\mathrm{ac}}(t)$ d’acide éthanoïque prises à la date $t$, s’écrit :

$$n_{\mathrm{ac}}(t) = n_{0,\mathrm{ac}} - n_{\mathrm{EB}}(t)$$

Le tracé du graphique représentant l’évolution de la quantité de matière d’éthanoate de benzyle au cours du temps est réalisé à l’aide du programme écrit en langage Python dont un extrait est donné en figure 1. Le résultat du programme complet est présenté en **ANNEXE A1 À RENDRE AVEC LA COPIE.**

<figure class="fig off"><svg viewBox="0 0 506.4 156.8" style="width:466pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:01-python.png" width="506.4" height="156.8"/></svg><figcaption>Figure 1. Extrait du programme</figcaption></figure>




**Q4.** Retrouver par un calcul la valeur <code>n_0ac</code> donnée à la ligne 7 du programme.

**Q5.** Recopier et compléter la ligne 18 du programme sur la copie.
On étudie le temps de demi-réaction à l’aide de la courbe donnée en **ANNEXE A1 À RENDRE AVEC LA** **COPIE.**

**Q6.** Définir le temps de demi-réaction $t_{\mathrm{1/2}}$. Estimer sa valeur à l’aide de la courbe donnée en **ANNEXE A1** **À RENDRE AVEC LA COPIE**, en expliquant la méthode utilisée.
On étudie l’évolution de la vitesse volumique d’apparition de l’éthanoate de benzyle au cours du temps.


**Q7.** Exprimer la vitesse volumique $v_{\mathrm{EB}}$ d’apparition de l’éthanoate de benzyle en fonction du volume $V$ et de $\dfrac{\mathrm{d}n_{\mathrm{EB}}}{\mathrm{d}t}$.


**Q8.** À l’aide d’un tracé sur la courbe donnée en **ANNEXE A1 À RENDRE AVEC LA COPIE**, estimer la valeur de la vitesse volumique d’apparition de l’éthanoate de benzyle à l’instant initial ($t = 0$).
À la date $t = 20$ minutes, la vitesse volumique d’apparition de l’éthanoate de benzyle est estimée à $6{,}7\times 10^{-3}$ mol·L⁻¹·min⁻¹.

**Q9.** Identifier un facteur cinétique responsable de l’évolution de la vitesse volumique d’apparition de l’éthanoate de benzyle.
On admet que, dans les conditions de la synthèse, l’alcool benzylique a été introduit en excès. Le rendement de cette synthèse est de 67 %.

**Q10.** Proposer une modification du protocole expérimental permettant d’optimiser ce rendement.

**Annexe A1**

<figure class="fig off"><svg viewBox="0 0 422.9 304.3" style="width:317pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:01-annexe1.png" width="422.9" height="304.3"/></svg><figcaption>Évolution de la quantité de matière d’éthanoate de benzyle produit au cours du temps</figcaption></figure>


::: corrige
**Q1.** On entoure le groupe $\ce{C-CO-O-C}$ : l’atome de carbone doublement lié à un atome d’oxygène et simplement lié à l’autre atome d’oxygène. C’est le groupe caractéristique de la famille des **esters**.

**Q2.** L’étape C est une **trempe**. Le refroidissement brutal et la dilution arrêtent pratiquement la transformation : la composition ne change plus pendant le dosage.

**Q3.** Quand il se forme $x$ mol d’éthanoate de benzyle, il disparait $x$ mol d’acide éthanoïque, car les coefficients de l’équation valent tous 1.
À la date $t$ : $n_{\text{EB}}(t) = x(t)$ et $n_{\text{ac}}(t) = n_{0,\text{ac}} - x(t)$. Donc $n_{\text{ac}}(t) = n_{0,\text{ac}} - n_{\text{EB}}(t)$.

**Q4.** Un tube contient $2{,}0$ mL de mélange, dont $25$ % d’acide éthanoïque : $V_{\text{ac}} = 0{,}25 \times 2{,}0 = 0{,}50$ mL.
$n_{0,\text{ac}} = \dfrac{\rho \cdot V_{\text{ac}}}{M} = \dfrac{1{,}05 \times 0{,}50}{60{,}1} \approx 8{,}7 \times 10^{-3}$ mol : c’est la valeur $0{,}0087$ du programme.

**Q5.** D’après la question Q3, la ligne 18 est : <code>n&#95;EB[i]=n&#95;0ac-n&#95;ac[i]</code>

**Q6.** Le temps de demi-réaction est la durée au bout de laquelle l’avancement atteint la moitié de sa valeur finale.
On trace la courbe qui passe par les points. La quantité finale d’éthanoate de benzyle est $n_f \approx 5{,}8 \times 10^{-3}$ mol, sa moitié est $2{,}9 \times 10^{-3}$ mol. L’abscisse du point de la courbe d’ordonnée $2{,}9 \times 10^{-3}$ mol donne $t_{1/2} \approx 2{,}5$ min.

<figure class="fig off"><svg viewBox="0 0 422.9 304.3" style="width:317pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:01-annexe1.png" width="422.9" height="304.3"/><path d="M59.8 270.1C63.5 218.5 67.2 181.5 70.9 153.8C77.4 105.2 83.8 79.9 90.3 64.3C99.6 41.9 108.8 47.8 118.1 41.9C126.4 36.5 134.7 31.1 143.0 28.5C152.3 25.5 161.5 25.1 170.8 24.0C189.3 21.7 207.8 21.0 226.3 19.5C244.8 18.0 263.3 16.2 281.8 15.0C318.8 12.6 355.7 11.7 392.7 10.6" fill="none" stroke="#2F5BFF" stroke-width="1.6"/><path d="M59.8 270.1L78.1 14.1" stroke="#E5484D" stroke-width="1.6"/><path d="M59.8 140.3H73.1V270.1" fill="none" stroke="#0A0F1F" stroke-width="1.3" stroke-dasharray="4 3"/><g font-size="11" font-weight="700" stroke="#fff" stroke-width="4" paint-order="stroke"><text x="85.3" y="120.2" fill="#0A0F1F">t½ ≈ 2,5 min</text><text x="94.2" y="95.6" fill="#E5484D">tangente à l’origine</text></g></svg><figcaption>Courbe, tangente à l’origine et temps de demi-réaction</figcaption></figure>




**Q7.** $v_{\text{EB}} = \dfrac{1}{V} \cdot \dfrac{\mathrm{d}n_{\text{EB}}}{\mathrm{d}t}$

**Q8.** À $t = 0$, la dérivée $\dfrac{\mathrm{d}n_{\text{EB}}}{\mathrm{d}t}$ est le coefficient directeur de la tangente à la courbe à l’origine. La tangente tracée passe par l’origine et par le point ($3$ min ; $5{,}2 \times 10^{-3}$ mol).
$v_{\text{EB}}(0) = \dfrac{1}{2{,}0 \times 10^{-3}} \times \dfrac{5{,}2 \times 10^{-3}}{3} \approx 0{,}9$ mol·L⁻¹·min⁻¹
Cette valeur dépend beaucoup du tracé : on attend surtout la méthode et un ordre de grandeur.

**Q9.** La vitesse passe d’environ $0{,}9$ à $6{,}7 \times 10^{-3}$ mol·L⁻¹·min⁻¹. Le facteur cinétique responsable est la **concentration des réactifs**, qui diminue au cours du temps.

**Q10.** On peut mettre un plus grand excès d’alcool benzylique, ou éliminer l’eau (ou l’ester) au fur et à mesure de sa formation, par distillation par exemple. L’équilibre se déplace alors dans le sens de la formation de l’ester.

*À revoir : Terminale, chapitre 4 (cinétique), chapitre 7 (évolution d’un système) et chapitre 11 (optimisation d’une synthèse).*
:::

#### Exercice Coloration de la laine {5 points}
Les premières traces d’utilisation de la laine à usage vestimentaire remontent à plus de 12 000 ans et les premières teintures de la laine apparaissent il y a plus de 5 000 ans.
Les objectifs de cet exercice sont d’étudier la synthèse d’un colorant ainsi que les conditions nécessaires à sa fixation dans la structure de la laine.


**1. Synthèse d’un « colorant acide »**

Certains colorants utilisés pour teindre la laine sont appelés « colorants acides » car leur fixation est optimisée par un bain de teinture acide. On s’intéresse ici à la synthèse de l’un d’entre eux, largement utilisé dans l’industrie textile.

**Données :**

- masse molaire de l’acide sulfanilique : $M$(acide sulfanilique) = 173,2 g·mol⁻¹ ;
- masse molaire $β$-naphtol : $M$($β$-naphtol) = 144,2 g·mol⁻¹ ;
- masse molaire du colorant : $M$(colorant) = 328,3 g·mol⁻¹ ;
- cercle chromatique :

<figure class="fig off"><svg viewBox="0 0 172.5 145.6" style="width:129pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:01-cercle.png" width="172.5" height="145.6"/></svg></figure>



Le mécanisme de la synthèse du colorant débute par les étapes présentées dans le mécanisme réactionnel fourni en **ANNEXE A2 À RENDRE AVEC LA COPIE**, mettant en jeu l’acide nitreux de formule HNO₂.

**Q1.** Définir un intermédiaire réactionnel.

**Q2.** Souligner les deux intermédiaires réactionnels présents dans les étapes du mécanisme réactionnel de la synthèse, fournies en **ANNEXE A2 À RENDRE AVEC LA COPIE.**

**Q3.** Identifier les sites donneur et accepteur d’électrons dans l’étape 1 en justifiant votre réponse sur la copie.

**Q4.** Dessiner les flèches courbes schématisant les transferts électroniques pour chacune des étapes du mécanisme sur l’**ANNEXE A2 À RENDRE AVEC LA COPIE**.
On réalise la synthèse du colorant en faisant réagir 0,87 g d’acide sulfanilique et 0,72 g de $β$–naphtol avec un excès d’acide nitreux. La transformation est modélisée par l’équation de réaction :

<figure class="fig off"><svg viewBox="0 0 500.5 162.4" style="width:475pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:01-synthese.png" width="500.5" height="162.4"/></svg></figure>



Expérimentalement, on obtient une masse $m = 1{,}53$ g de colorant.

**Q5.** Déterminer, en justifiant, la masse maximale de colorant qui aurait pu être obtenue.

**Q6.** Déterminer le rendement de cette synthèse.
Après la synthèse, on réalise le spectre d’absorption du produit obtenu à l’aide d’un spectrophotomètre UV-visible. Ce spectre est présenté ci-dessous :

<figure class="fig off"><svg viewBox="0 0 478.9 305.9" style="width:345pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:01-spectre.png" width="478.9" height="305.9"/></svg><figcaption>Figure 2. Spectre d’absorption d’une solution du colorant synthétisé</figcaption></figure>




**Q7.** En utilisant le spectre ci-dessus, déterminer la couleur de ce colorant.


**2. Étude du bain de teinture**

Pour une fixation optimale du colorant, on abaisse le pH du bain de teinture en utilisant de l’acide citrique ou du vinaigre.
Les vinaigres sont des solutions aqueuses contenant de l’acide éthanoïque (ou acide acétique), de formule CH₃COOH. On se propose, dans cette partie, de doser du vinaigre commercial étiqueté à 8°, ce qui correspond à une concentration attendue en acide éthanoïque $C_{0} = 1{,}360$ mol·L⁻¹.
On dose un volume $V_{A} = 10{,}0$ mL de vinaigre dilué dix fois par une solution aqueuse d’hydroxyde de sodium de concentration $C_{B} = 0{,}10$ mol·L⁻¹. Le volume à l’équivalence $V_{E}$ est déterminé grâce au virage du bleu de thymol.
On réalise le titrage douze fois, les mesures des volumes $V_{E}$ obtenus à l’équivalence sont fournies dans le tableau ci-dessous, ainsi que la concentration $C$ en acide éthanoïque du vinaigre commercial qui en est déduite :

<table class="tab "><tr><th>N°</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td><i>V</i><sub>E</sub> (mL)</td><td>13,50</td><td>13,70</td><td>13,70</td><td>13,65</td><td>13,70</td><td>13,60</td></tr><tr><td><i>C</i> (mol·L⁻¹)</td><td>1,350</td><td>1,370</td><td>1,370</td><td>1,365</td><td>1,370</td><td>1,360</td></tr></table>

<table class="tab "><tr><th>N°</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr><tr><td><i>V</i><sub>E</sub> (mL)</td><td>13,65</td><td>13,60</td><td>13,75</td><td>13,50</td><td>13,60</td><td>13,50</td></tr><tr><td><i>C</i> (mol·L⁻¹)</td><td>1,365</td><td>1,360</td><td>1,375</td><td>1,350</td><td>1,360</td><td>1,350</td></tr></table>


**Q8.** Démontrer comment obtenir la valeur de la concentration $C$ en acide éthanoïque pour le titrage **N°1** à partir de la mesure de $V_{\mathrm{E1}}$.

**Q9.** Parmi les valeurs suivantes, choisir et recopier sur la copie la valeur moyenne $C_{\mathrm{moy}}$ et l’écart-type $σ$ de la série de mesures :

<table class="tab "><tr><th>Moyenne <i>C</i><sub>moy</sub> (mol·L⁻¹)</th><td>1,9155</td><td>1,3750</td><td>1,3621</td></tr><tr><th>Écart-type σ (mol·L⁻¹)</th><td>0,009</td><td>0,237</td><td>1,370</td></tr></table>

On rappelle que, si un opérateur calcule la valeur moyenne de $n$ mesures effectuées dans les mêmes conditions, l’incertitude-type u($C_{\mathrm{moy}}$) associée à cette valeur moyenne est donnée par l’expression suivante :

$$u(C_{\mathrm{moy}}) = \dfrac{\sigma}{\sqrt{n}}$$


**Q10.** Montrer que l’incertitude-type associée à $C_{\mathrm{moy}}$, exprimée avec un chiffre significatif, vaut u($C_{\mathrm{moy}}$) = 0,003 mol/L. Écrire la valeur expérimentale de la concentration avec le nombre de chiffres significatifs adapté.

Pour discuter de l’accord du résultat d’une mesure avec une valeur de référence, on peut utiliser le quotient $\dfrac{|x - x_{\mathrm{ref}}|}{u(x)}$ avec $x$ la valeur mesurée, $x_{\mathrm{ref}}$ la valeur de référence et $u(x)$ l’incertitude-type associée à la valeur mesurée $x$.


**Q11.** Conclure sur l’accord entre la concentration en acide éthanoïque figurant sur l’étiquette et celle trouvée expérimentalement.

**Annexe A2**

<figure class="fig off"><svg viewBox="0 0 500.8 184.3" style="width:426pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:01-annexe2.png" width="500.8" height="184.3"/></svg></figure>


::: corrige
**Q1.** Un intermédiaire réactionnel est une espèce chimique formée dans une étape du mécanisme, puis consommée dans une étape suivante. Il n’apparait pas dans l’équation de la réaction.

**Q2.** On souligne l’acide nitreux $\ce{HNO2}$ (formé à l’étape 1, consommé à l’étape 2) et l’ion $\ce{H2NO2+}$ (formé à l’étape 2, consommé à l’étape 3).

**Q3.** Dans l’étape 1, le site **donneur** d’électrons est l’atome d’oxygène qui porte la charge négative : il a des doublets non liants. Le site **accepteur** est l’ion $\ce{H+}$ : il porte une charge positive et il lui manque des électrons.

**Q4.** Une flèche courbe part toujours d’un doublet d’électrons (site donneur) et arrive sur le site accepteur.

<figure class="fig off"><svg viewBox="0 0 500.8 184.3" style="width:451pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:01-annexe2.png" width="500.8" height="184.3"/><defs><marker id="ptm" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L8 4L0 8z" fill="#E5484D"/></marker></defs><path d="M130 10Q198 -3 257 24" fill="none" stroke="#E5484D" stroke-width="1.4" marker-end="url(#ptm)"/><path d="M133 84Q200 68 259 97" fill="none" stroke="#E5484D" stroke-width="1.4" marker-end="url(#ptm)"/><path d="M228 171C224 186 210 186 214 173" fill="none" stroke="#E5484D" stroke-width="1.4" marker-end="url(#ptm)"/><path d="M267 168C271 183 256 185 252 174" fill="none" stroke="#E5484D" stroke-width="1.4" marker-end="url(#ptm)"/><path d="M388 62H466" stroke="#2F5BFF" stroke-width="2"/><path d="M362 121H443" stroke="#2F5BFF" stroke-width="2"/></svg><figcaption>En rouge, les flèches courbes ; en bleu, les intermédiaires réactionnels soulignés</figcaption></figure>



Étape 1 : un doublet non liant de $\ce{O-}$ forme une liaison avec $\ce{H+}$.
Étape 2 : un doublet non liant de l’oxygène du groupe $\ce{OH}$ forme une liaison avec $\ce{H+}$.
Étape 3 : le doublet de la liaison $\ce{O-N}$ part sur l’oxygène chargé positivement, ce qui libère $\ce{H2O}$. Un doublet non liant de l’autre oxygène forme la troisième liaison $\ce{N#O}$.


**Q5.** $n(\text{acide}) = \dfrac{0{,}87}{173{,}2} \approx 5{,}02 \times 10^{-3}$ mol et $n(\text{β-naphtol}) = \dfrac{0{,}72}{144{,}2} \approx 4{,}99 \times 10^{-3}$ mol.
Les coefficients valent tous 1 et l’acide nitreux est en excès : le réactif limitant est le β-naphtol. On peut donc former au maximum $4{,}99 \times 10^{-3}$ mol de colorant.
$m_{\max} = 4{,}99 \times 10^{-3} \times 328{,}3 \approx 1{,}64$ g

**Q6.** $\eta = \dfrac{m}{m_{\max}} = \dfrac{1{,}53}{1{,}64} \approx 0{,}93$ : le rendement est de $93$ %.

**Q7.** Le colorant absorbe surtout vers $480$ à $510$ nm, dans le bleu. La couleur perçue est la couleur complémentaire, diamétralement opposée sur le cercle chromatique : ce colorant est **orange**.

**Q8.** L’équation du titrage est $\ce{CH3COOH(aq) + HO-(aq) -> CH3COO-(aq) + H2O(\ell)}$. À l’équivalence, les réactifs ont été introduits dans les proportions de l’équation : $C_{\text{dilué}} \cdot V_A = C_B \cdot V_{E1}$.
$C_{\text{dilué}} = \dfrac{C_B \cdot V_{E1}}{V_A} = \dfrac{0{,}10 \times 13{,}50}{10{,}0} = 0{,}1350$ mol·L⁻¹
Le vinaigre a été dilué dix fois : $C = 10 \times 0{,}1350 = 1{,}350$ mol·L⁻¹.

**Q9.** Les valeurs de $C$ sont comprises entre $1{,}350$ et $1{,}375$ mol·L⁻¹, donc $C_{\text{moy}} = 1{,}3621$ mol·L⁻¹. Elles sont très proches les unes des autres : $\sigma = 0{,}009$ mol·L⁻¹.

**Q10.** $u(C_{\text{moy}}) = \dfrac{0{,}009}{\sqrt{12}} \approx 0{,}0026$ mol·L⁻¹, soit $0{,}003$ mol·L⁻¹ avec un chiffre significatif.
La dernière décimale utile est donc la troisième : $C_{\text{moy}} = 1{,}362$ mol·L⁻¹, avec $u(C_{\text{moy}}) = 0{,}003$ mol·L⁻¹.

**Q11.** $\dfrac{|1{,}362 - 1{,}360|}{0{,}003} \approx 0{,}7$. Ce quotient est inférieur à $2$ : la concentration mesurée est en accord avec celle de l’étiquette.

*À revoir : 1re, chapitre 3 (absorbance et couleur) ; Terminale, chapitre 3 (titrages), chapitre 5 (mécanismes), chapitre 11 (rendement) et chapitre 26 (incertitudes).*
:::
