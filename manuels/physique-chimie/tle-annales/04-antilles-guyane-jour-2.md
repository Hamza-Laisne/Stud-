---
titre: Antilles-Guyane 2026, jour 2
niveau: Bac spécialité
matiere: physique-chimie
numero: 4
type: sujet
epreuve: bac
compte: 3 h 30 · 20 points · 3 exercices · calculatrice autorisée
objectifs: Son et atténuation | Loi de Newton | Écoulement et chute | Titrage et cinétique | Électrolyse
---

<p class="src">Baccalauréat général, épreuve de spécialité physique-chimie, session 2026, sujet officiel 26-PYCJ2AG1.</p>

#### Exercice Sécurité incendie {11 points}
Dans les établissements recevant du public, comme les supermarchés, les entrepôts ou encore les parkings souterrains, la sécurité incendie est une priorité. Il est donc essentiel de mettre en place des dispositifs de prévention et de protection des occupants et des biens.
Le but de cet exercice est d’étudier :

- une sirène d’alarme incendie, qui assure une alerte rapide des occupants ;
- un sprinkler, qui est un dispositif d’extinction automatique d’un incendie ;
- une lance à incendie, qui permet de maîtriser totalement le sinistre.


**1. La sirène d’alarme incendie**

L’installation de sirènes d’alarme incendie est obligatoire dans les établissements recevant du public.
En accord avec la norme NFS32-001, le signal sonore émis par une sirène est constitué :

- d’un son n° 1 de fréquence $f_{1} = 544$ Hz, pendant 100 ms ;
- d’un son n° 2 de fréquence $f_{2}$, pendant 400 ms.

L’analyse du son n° 2 permet d’obtenir une représentation de l’évolution de son amplitude en fonction du temps, donnée sur la figure 1. On considère que ce signal est périodique.

<figure class="fig off"><svg viewBox="0 0 430.1 239.5" style="width:344pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-son.png" width="430.1" height="239.5"/></svg><figcaption>Figure 1. Évolution de l’amplitude du son n° 2 en fonction du temps</figcaption></figure>




**Q1.** Déterminer la fréquence $f_{2}$ du son n° 2 et préciser si cette fréquence est associée à un son plus grave ou plus aigu que le son n° 1.
La figure 2 montre une partie du bâtiment étudié. Une sirène est fixée sur un mur et on mesure le niveau d’intensité sonore en deux points M et N, situés à une même distance $d = 5{,}0$ m de la sirène, de part et d’autre d’une cloison non isolée.

<figure class="fig off"><svg viewBox="0 0 187.7 137.1" style="width:178pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-batiment1.png" width="187.7" height="137.1"/></svg><figcaption>Figure 2. Schéma de la partie du bâtiment étudié</figcaption></figure>



Les niveaux d’intensité sonore mesurés aux points M et N ont pour valeurs respectives $L_{\mathrm{M}} = 92$ dB et $L_{\mathrm{N}} = 67$ dB.

**Q2.** Déterminer la valeur de l’atténuation par absorption du niveau d’intensité sonore entre les points M et N, notée $A$, en décibels.

Cette partie du bâtiment va bénéficier de travaux d’isolation phonique, comme indiqué sur la figure 3. Le son de la sirène se trouvera donc davantage atténué dans certaines salles. Il sera alors nécessaire de remplacer la sirène par une autre plus puissante afin que la valeur du niveau d’intensité sonore au point N, notée $L^\prime_{\mathrm{N}}$, soit la même qu’avant les travaux : $L^\prime_{\mathrm{N}} = L_{\mathrm{N}} = 67$ dB. Le son émis par la nouvelle sirène devra alors avoir un niveau d’intensité sonore $L^\prime_{\mathrm{M}} = 104$ dB au point M.


<figure class="fig off"><svg viewBox="0 0 187.7 137.1" style="width:178pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-batiment2.png" width="187.7" height="137.1"/></svg><figcaption>Figure 3. Schéma de la partie du bâtiment étudié avec l’isolation phonique et la nouvelle sirène</figcaption></figure>



D’après la norme NFS32-001, les sirènes sont réparties par classe, selon leur niveau d’intensité sonore mesuré à 2,0 mètres, comme indiqué sur le tableau de la figure 4.

<table class="tab "><tr><th>Classe de la sirène</th><th>A</th><th>B</th><th>C</th><th>D</th></tr><tr><td>Niveau d’intensité sonore mesuré à 2,0 m</td><td>&lt; 90 dB</td><td>de 90 dB à 105 dB</td><td>de 105 dB à 115 dB</td><td>&gt; 115 dB</td></tr></table>

<p class="fleg">Figure 4. Niveau d’intensité sonore du son émis par une sirène selon sa classe</p>


**Donnée**

Niveaux d’intensité sonore : $L_2 = L_1 - 20 \log\left(\dfrac{d_2}{d_1}\right)$.


- $L_{1}$ : niveau d’intensité sonore, en dB, à la distance $d_{1}$, en m, de la source ;
- $L_{2}$ : niveau d’intensité sonore, en dB, à la distance $d_{2}$, en m, de la source.


**Q3.** Calculer la valeur du niveau d’intensité sonore, noté $L$, mesuré à 2,0 m, du son émis par la sirène à installer, puis déterminer sa classe.


**2. Le sprinkler, un dispositif d’extinction automatique**

Un sprinkler est un système fixe d’extinction automatique à eau. Il est constitué d’une ampoule qui obstrue la sortie d’eau d’une canalisation, comme l’indique la photographie de la figure 5.

<figure class="fig off"><svg viewBox="0 0 338.1 138.7" style="width:270pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-sprinkler.png" width="338.1" height="138.7"/></svg><figcaption>Figure 5. Photographie d’un sprinkler</figcaption></figure>



Lors d’un incendie, l’augmentation de la température provoque la dilatation de l’ampoule puis sa rupture, déclenchant ainsi la projection de l’eau sur la zone à protéger.
Le but de cette partie est de déterminer la durée nécessaire pour qu’un sprinkler se déclenche après que l’incendie s’est déclaré. Cette durée est liée aux conditions ambiantes présentes lors de l’incendie et aux caractéristiques propres du sprinkler. Parmi ces dernières, deux sont essentielles :

- la température de rupture de l’ampoule ;
- l’indice de temps de réponse, noté $R_{\mathrm{TI}}$ (Response Time Index) : plus il est faible, plus l’ampoule du sprinkler se rompt rapidement lors d’un départ de feu.

Afin de déterminer l’indice de temps de réponse $R_{\mathrm{TI}}$ du sprinkler étudié, on réalise au laboratoire l’expérience suivante :

- on mesure la valeur de la température initiale $θ_{0}$ du sprinkler, à l’aide d’un thermomètre infrarouge : $θ_{0} = 22$ °C ;
- on place le sprinkler dans un courant d’air chaud de température $θ_{\mathrm{ext}} = 54$ °C et

  de vitesse $v = 5{,}0$ m·s⁻¹ et on déclenche simultanément un chronomètre ;


- on relève la température $θ$ de l’ampoule du sprinkler toutes les 5 secondes, à l’aide d’un thermomètre infrarouge pour tracer la courbe de la figure 6.

<figure class="fig off"><svg viewBox="0 0 414.9 228.8" style="width:353pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-courbe.png" width="414.9" height="228.8"/></svg><figcaption>Figure 6. Évolution de la température θ de l’ampoule du sprinkler au cours du temps (mesures réalisées au laboratoire)</figcaption></figure>




**Q4.** Indiquer dans quel sens s’effectue le transfert thermique entre l’ampoule du sprinkler et l’air extérieur dans l’expérience réalisée au laboratoire. Justifier.
L’ampoule du sprinkler à la température $\theta(t)$ (en °C) échange de l’énergie par transfert thermique avec l’air extérieur à la température $\theta_{\mathrm{ext}}$ (en °C). Ce transfert thermique est modélisé par la loi phénoménologique de Newton :

$$\varphi = \varepsilon \cdot S \cdot \sqrt{v} \cdot (\theta_{\mathrm{ext}} - \theta(t))$$


- $\varphi$ est le flux thermique entre l’air extérieur et l’ampoule en watt (W) ;
- $\varepsilon$ est une constante en W·m<sup>−5/2</sup>·s<sup>1/2</sup>·°C⁻¹ ;
- $v$ est la vitesse de l’air en mètre par seconde (m·s⁻¹) ;
- $S$ la surface extérieure de l’ampoule en mètre carré (m²).

La variation d’énergie interne $\Delta U$ (en J) de l’ampoule de capacité thermique $C$ (en J·K⁻¹) qui subit une variation de température $\Delta θ$ (en °C) est donnée par la relation : $\Delta U = C$·$\Delta θ$.
On négligera les autres transferts d’énergie entre l’ampoule et l’extérieur.

**Q5.** En appliquant le premier principe de la thermodynamique à l’ampoule pendant une durée $\Delta t$, montrer que :

$$\dfrac{\Delta\theta}{\Delta t} = \dfrac{\varepsilon \cdot S \cdot \sqrt{v}}{C} \cdot (\theta_{\mathrm{ext}} - \theta(t))$$

La relation précédente conduit à l’équation différentielle suivante :

$$\dfrac{\mathrm{d}\theta(t)}{\mathrm{d}t} = -\dfrac{1}{\tau}\theta(t) + \dfrac{\theta_{\mathrm{ext}}}{\tau}, \quad \text{avec} \quad \tau = \dfrac{C}{\varepsilon \cdot S \cdot \sqrt{v}}$$


**Q6.** Résoudre l’équation différentielle pour établir que l’expression de la température $\theta(t)$ de l’ampoule en fonction du temps est :

$$\theta(t) = \theta_{\mathrm{ext}} + (\theta_0 - \theta_{\mathrm{ext}}) \, e^{-\frac{t}{\tau}}$$

On suppose que la température initiale de l’ampoule est $θ_{0} = 22$ °C et qu’elle est placée dans un courant d’air chaud de température $θ_{\mathrm{ext}} = 54$ °C.

**Q7.** À la date $t = τ$, calculer la valeur $\theta$($τ$ ) de la température de l’ampoule.

**Q8.** En déduire, à partir d’une lecture graphique sur la courbe de la figure 6, la valeur du temps caractéristique $\tau$.
Le temps caractéristique $\tau$ (en s) est propre à l’expérience réalisée au laboratoire. Il permet de déterminer l’indice de temps de réponse du sprinkler, noté $R_{\mathrm{TI}}$ (en m<sup>1/2</sup>·s<sup>1/2</sup>). Ces deux grandeurs sont liées entre elles par la relation :

$$\tau = \dfrac{R_{\mathrm{TI}}}{\sqrt{v}}$$

où $v$ est la vitesse du courant d’air chaud, exprimée en m·s⁻¹. Dans l’expérience réalisée au laboratoire, on rappelle que $v = 5{,}0$ m·s⁻¹.

**Q9.** Calculer la valeur de l’indice de temps de réponse $R_{\mathrm{TI}}$ du sprinkler étudié.
Le sprinkler étudié est installé dans un entrepôt à la température de 15 °C. Ses caractéristiques sont les suivantes :

- température de rupture : $θ_{\mathrm{rupt}} = 68$ °C ;
- indice de temps de réponse : $R_{\mathrm{TI}} = 90$ m<sup>1/2</sup>·s<sup>1/2</sup>.

Quelques dizaines de secondes après le début d’un violent incendie, des fumées à la température de 200 °C s’écoulent autour du sprinkler à la vitesse $v_{\mathrm{fumée}} = 3{,}0$ m·s⁻¹.


**Q10.** En utilisant la solution $\theta(t) = \theta_{\mathrm{ext}} + (\theta_0 - \theta_{\mathrm{ext}}) \cdot e^{-\frac{t}{\tau}}$ de l’équation différentielle, déterminer l’expression de la durée nécessaire, notée $t_{\mathrm{rupt}}$, pour que le sprinkler se déclenche à partir du moment où les fumées arrivent à son contact. On exprimera $t_{\mathrm{rupt}}$ en fonction de $\theta_{\mathrm{rupt}}$, $\theta_0$, $\theta_{\mathrm{ext}}$ et $\tau$. Calculer la valeur de $t_{\mathrm{rupt}}$.

*Le candidat est invité à prendre des initiatives et à présenter correctement sa* *démarche, même non aboutie, car elle sera évaluée.*


**3. La lance à incendie**

Le but de cette partie est d’étudier la portée d’une lance à incendie dont les caractéristiques principales sont données dans la documentation présentée figure 7.

<table class="tab "><tr><td>Débit volumique maximal</td><td>500 L·min⁻¹ (réglable par bague tournante)</td></tr><tr><td>Portée maximale</td><td>40 m pour une pression d’entrée de 8 bar</td></tr><tr><td>Masse</td><td>1,9 kg</td></tr><tr><td>Matériaux</td><td>aluminium anodisé, nylon, caoutchouc</td></tr></table>

<p class="fleg">Figure 7. Caractéristiques de la lance à mains EFE-EUROJET-500 (d’après https://www.motopompe-incendie.com)</p>



<figure class="fig off"><svg viewBox="0 0 284.3 181.3" style="width:242pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-lance.png" width="284.3" height="181.3"/></svg><figcaption>Figure 8. Schéma de la lance à incendie montée à l’extrémité du tuyau</figcaption></figure>



**Données**

- le débit volumique d’écoulement d’un fluide dans un tube, noté $D_{\mathrm{V}}$, exprimé en m³·s⁻¹, est lié à la vitesse du fluide, notée $v$, exprimée en m·s⁻¹, et à la section, notée $S$, exprimée en m², du tube d’écoulement par la relation $D_{\mathrm{V}} = S \cdot v$ ;
- 1 bar = $10^{5}$ Pa ;
- la lance à incendie est fixée à l’extrémité d’un tuyau cylindrique de 45 mm de diamètre et dont la section au point A (figure 8) vaut : $S_{\mathrm{A}} = 1{,}6\times 10^{-3}$ m² ;
- lors de l’écoulement permanent et incompressible d’un fluide, la relation de Bernoulli sur une ligne de courant entre deux points A et B s’écrit :

$$\dfrac{1}{2}\rho \cdot v_{\mathrm{A}}^2 + \rho \cdot g \cdot z_{\mathrm{A}} + P_{\mathrm{A}} = \dfrac{1}{2}\rho \cdot v_{\mathrm{B}}^2 + \rho \cdot g \cdot z_{\mathrm{B}} + P_{\mathrm{B}}$$


- $z_{\mathrm{A}}$ et $z_{\mathrm{B}}$ sont les altitudes (en m) respectivement aux points A et B ;
- $v_{\mathrm{A}}$ et $v_{\mathrm{B}}$ sont les vitesses (en m·s⁻¹) respectivement aux points A et B ;
- $P_{\mathrm{A}}$ et $P_{\mathrm{B}}$ sont les pressions (en Pa) respectivement aux points A et B ;
- $\rho$ est la masse volumique du fluide en kg·m⁻³ ;
- $g$ est l’intensité de la pesanteur terrestre : $g = 9{,}81$ m·s⁻² ;
- masse volumique de l’eau : $\rho_{\mathrm{eau}} = 1\,000$ kg·m⁻³.




**Q11.** En utilisant l’expression du débit volumique, montrer que la valeur de la vitesse de l’eau dans le tuyau au point A est $v_{\mathrm{A}} = 5{,}2$ m·s⁻¹ , lorsque le débit volumique de la lance est maximal.

**Q12.** En utilisant la relation de Bernoulli et les valeurs des pressions données figure 8, montrer que la valeur de la vitesse de l’eau à la sortie de la lance au point B est $v_{\mathrm{B}} = 38$ m·s⁻¹.
On étudie le mouvement du centre de masse M d’une goutte d’eau de masse $m$ dans le référentiel terrestre supposé galiléen, muni d’un repère (O, $\vec{i}$, $\vec{k}$) où $\vec{i}$ est un vecteur unitaire horizontal orienté vers la droite et $\vec{k}$ un vecteur unitaire vertical orienté vers le haut, comme l’indique le schéma de la figure 9. On suppose que la trajectoire de cette goutte est la même que celle du jet d’eau.
Le vecteur vitesse initiale $\vec{v}_{\mathrm{B}}$ de la goutte d’eau forme un angle $α$ avec l’horizontale.
Lorsque la lance est inclinée, les points A et B ne sont plus à la même altitude : on ne tient pas compte de cet effet et on considère que la vitesse de l’eau au point B vaut $v_{\mathrm{B}} = 38$ m·s⁻¹ quelle que soit l’inclinaison de la lance.
L’extrémité B de la lance est maintenue à une hauteur $z_{\mathrm{B}} = 1{,}30$ m au-dessus du sol.

<figure class="fig off"><svg viewBox="0 0 440.0 163.7" style="width:396pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-pompier.png" width="440.0" height="163.7"/></svg><figcaption>Figure 9. Schéma de la situation</figcaption></figure>



**Données**

- à la date $t = 0$ s, le centre de masse M de la goutte d’eau est situé au point B ;
- on néglige les frottements de l’air sur la goutte d’eau.


**Q13.** En appliquant la deuxième loi de Newton, déterminer les coordonnées $a_{x}(t)$ et $a_{z}(t)$ du vecteur accélération $\vec{a}$ du point M.

**Q14.** Montrer que les équations horaires $x(t)$ et $z(t)$ du centre de masse M au cours de son mouvement sont :

$$x(t) = v_{\mathrm{B}} \cdot \cos(\alpha) \cdot t$$

$$z(t) = -\dfrac{1}{2} g \cdot t^2 + v_{\mathrm{B}} \cdot \sin(\alpha) \cdot t + z_{\mathrm{B}}$$

On en déduit l’équation de la trajectoire du point M :

$$z(x) = -\dfrac{g}{2 \, v_{\mathrm{B}}^2 \cdot \cos^2(\alpha)} x^2 + \tan(\alpha) \cdot x + z_{\mathrm{B}}$$

La portée correspond à la distance OP sur le schéma de la figure 9. Elle dépend de la valeur de l’angle $\alpha$. On admettra que, dans la situation étudiée, la portée est maximale pour un angle $\alpha = 44{,}7$°.

L’équation de la trajectoire s’écrit alors $z(x) = -6{,}72 \times 10^{-3} x^2 + 0{,}990 x + 1{,}30$.


**Q15.** Déterminer la valeur de la portée maximale, notée $x_{\mathrm{max}}$. Interpréter l’écart observé avec la valeur fournie dans la documentation donnée dans la figure 7.

::: corrige
**Q1.** On mesure plusieurs périodes pour être plus précis. Le signal coupe l’axe en montant à $1{,}2414$ s, puis, deux périodes plus tard, à $1{,}2460$ s.
$2T_2 \approx 1{,}2460 - 1{,}2414 = 4{,}6 \times 10^{-3}$ s, donc $T_2 \approx 2{,}3 \times 10^{-3}$ s.
$f_2 = \dfrac{1}{T_2} = \dfrac{1}{2{,}3 \times 10^{-3}} \approx 4{,}3 \times 10^2$ Hz
$f_2 < f_1 = 544$ Hz : le son n° 2 est plus **grave** que le son n° 1.

**Q2.** Les points M et N sont à la même distance de la sirène. L’écart vient donc seulement de la cloison.
$A = L_{\mathrm{M}} - L_{\mathrm{N}} = 92 - 67 = 25$ dB

**Q3.** On connaît le niveau à $d_1 = 5{,}0$ m : $L^\prime_{\mathrm{M}} = 104$ dB. On cherche le niveau à $d_2 = 2{,}0$ m.
$L = 104 - 20 \log\left(\dfrac{2{,}0}{5{,}0}\right) \approx 112$ dB
$L$ est compris entre $105$ dB et $115$ dB : il faut une sirène de **classe C**.

**Q4.** Le transfert thermique se fait spontanément du corps chaud vers le corps froid. L’air est à $54$ °C et l’ampoule est au départ à $22$ °C : le transfert va de l’air extérieur vers l’ampoule.

**Q5.** On applique le premier principe à l’ampoule : $\Delta U = W + Q$. Il n’y a pas de travail, donc $\Delta U = Q = \varphi \cdot \Delta t$.
De plus $\Delta U = C \cdot \Delta\theta$, donc $C \cdot \Delta\theta = \varepsilon \cdot S \cdot \sqrt{v} \cdot (\theta_{\mathrm{ext}} - \theta(t)) \cdot \Delta t$.
On divise par $C \cdot \Delta t$ : $\dfrac{\Delta\theta}{\Delta t} = \dfrac{\varepsilon \cdot S \cdot \sqrt{v}}{C} \cdot (\theta_{\mathrm{ext}} - \theta(t))$.

**Q6.** L’équation est de la forme $y^\prime = ay + b$, avec $a = -\dfrac{1}{\tau}$ et $b = \dfrac{\theta_{\mathrm{ext}}}{\tau}$. Ses solutions sont $\theta(t) = K e^{-\frac{t}{\tau}} - \dfrac{b}{a} = K e^{-\frac{t}{\tau}} + \theta_{\mathrm{ext}}$, où $K$ est une constante.
À $t = 0$ : $\theta(0) = K + \theta_{\mathrm{ext}} = \theta_0$, donc $K = \theta_0 - \theta_{\mathrm{ext}}$.
On obtient $\theta(t) = \theta_{\mathrm{ext}} + (\theta_0 - \theta_{\mathrm{ext}}) \, e^{-\frac{t}{\tau}}$.

**Q7.** $\theta(\tau) = 54 + (22 - 54) \times e^{-1} \approx 42$ °C

**Q8.** Sur la figure 6, la température atteint $42$ °C un peu après $40$ s : on lit $\tau \approx 43$ s.

**Q9.** $\tau = \dfrac{R_{\mathrm{TI}}}{\sqrt{v}}$, donc $R_{\mathrm{TI}} = \tau \cdot \sqrt{v} = 43 \times \sqrt{5{,}0} \approx 96$ m<sup>1/2</sup>·s<sup>1/2</sup>.

**Q10.** *Expression.* À la date $t_{\mathrm{rupt}}$, on a $\theta = \theta_{\mathrm{rupt}}$, donc $\theta_{\mathrm{rupt}} - \theta_{\mathrm{ext}} = (\theta_0 - \theta_{\mathrm{ext}}) \, e^{-\frac{t_{\mathrm{rupt}}}{\tau}}$.
$e^{-\frac{t_{\mathrm{rupt}}}{\tau}} = \dfrac{\theta_{\mathrm{rupt}} - \theta_{\mathrm{ext}}}{\theta_0 - \theta_{\mathrm{ext}}}$, donc $t_{\mathrm{rupt}} = -\tau \cdot \ln\left(\dfrac{\theta_{\mathrm{rupt}} - \theta_{\mathrm{ext}}}{\theta_0 - \theta_{\mathrm{ext}}}\right)$.
*Temps caractéristique.* Il dépend de la vitesse des fumées : $\tau = \dfrac{R_{\mathrm{TI}}}{\sqrt{v_{\mathrm{fumée}}}} = \dfrac{90}{\sqrt{3{,}0}} \approx 52$ s.
*Calcul.* Ici $\theta_0 = 15$ °C et $\theta_{\mathrm{ext}} = 200$ °C.
$t_{\mathrm{rupt}} = -52 \times \ln\left(\dfrac{68 - 200}{15 - 200}\right) \approx 18$ s
Le sprinkler se déclenche environ $18$ s après l’arrivée des fumées.

**Q11.** On convertit le débit : $D_{\mathrm{V}} = 500$ L·min⁻¹ $= \dfrac{0{,}500}{60} \approx 8{,}33 \times 10^{-3}$ m³·s⁻¹.
$v_{\mathrm{A}} = \dfrac{D_{\mathrm{V}}}{S_{\mathrm{A}}} = \dfrac{8{,}33 \times 10^{-3}}{1{,}6 \times 10^{-3}} \approx 5{,}2$ m·s⁻¹

**Q12.** Sur la figure 8, A et B sont à la même altitude : $z_{\mathrm{A}} = z_{\mathrm{B}}$. La relation de Bernoulli devient $\dfrac{1}{2}\rho_{\mathrm{eau}} \cdot v_{\mathrm{A}}^2 + P_{\mathrm{A}} = \dfrac{1}{2}\rho_{\mathrm{eau}} \cdot v_{\mathrm{B}}^2 + P_{\mathrm{B}}$.
$v_{\mathrm{B}} = \sqrt{v_{\mathrm{A}}^2 + \dfrac{2(P_{\mathrm{A}} - P_{\mathrm{B}})}{\rho_{\mathrm{eau}}}} = \sqrt{5{,}2^2 + \dfrac{2 \times (8{,}0 - 1{,}0) \times 10^5}{1\,000}} \approx 38$ m·s⁻¹

**Q13.** Système : la goutte d’eau, dans le référentiel terrestre supposé galiléen. Elle n’est soumise qu’à son poids. D’après la deuxième loi de Newton, $m\vec{g} = m\vec{a}$, donc $\vec{a} = \vec{g}$.
$\vec{g}$ est vertical et dirigé vers le bas : $a_x(t) = 0$ et $a_z(t) = -g$.

**Q14.** On cherche les primitives. Les constantes sont données par la vitesse initiale, de coordonnées $v_{\mathrm{B}} \cdot \cos(\alpha)$ et $v_{\mathrm{B}} \cdot \sin(\alpha)$.
$v_x(t) = v_{\mathrm{B}} \cdot \cos(\alpha)$ et $v_z(t) = -g \cdot t + v_{\mathrm{B}} \cdot \sin(\alpha)$
On cherche encore les primitives. À $t = 0$, la goutte est en B : $x(0) = 0$ et $z(0) = z_{\mathrm{B}}$.
$x(t) = v_{\mathrm{B}} \cdot \cos(\alpha) \cdot t$ et $z(t) = -\dfrac{1}{2} g \cdot t^2 + v_{\mathrm{B}} \cdot \sin(\alpha) \cdot t + z_{\mathrm{B}}$

**Q15.** Au point P, la goutte touche le sol : $z(x_{\mathrm{max}}) = 0$. On résout $-6{,}72 \times 10^{-3} x^2 + 0{,}990 x + 1{,}30 = 0$.
$\Delta = 0{,}990^2 + 4 \times 6{,}72 \times 10^{-3} \times 1{,}30 \approx 1{,}015$
On garde la solution positive : $x_{\mathrm{max}} = \dfrac{0{,}990 + \sqrt{1{,}015}}{2 \times 6{,}72 \times 10^{-3}} \approx 149$ m.
La documentation annonce $40$ m, presque quatre fois moins. Le modèle néglige les frottements de l’air, qui freinent beaucoup les gouttes, et le jet se disperse en fines gouttelettes. La portée réelle est donc bien plus petite.

*À revoir : Terminale, chapitre 21 (intensité sonore), chapitre 20 (loi de Newton), chapitre 17 (écoulement d’un fluide) et chapitres 14 et 15 (deuxième loi de Newton, champ uniforme).*
:::

#### Exercice Le paracétamol {5 points}
Le paracétamol a été synthétisé pour la première fois par Harmon Northrop Morse en 1878.
D’après une étude de l’Assurance Maladie, entre juin 2023 et juin 2024, les deux médicaments les plus consommés en France ont pour principe actif le paracétamol. Utilisé pour diminuer les douleurs d’intensité légère à modérée (antalgique) ou faire chuter la fièvre (antipyrétique), le paracétamol peut être conditionné sous diverses formes : comprimés, poudre en sachets, etc.

Le but de cet exercice est de contrôler la teneur de ce principe actif dans un sachet, puis d’étudier la cinétique de sa disparition dans l’organisme.

**Données**

- masse molaire du paracétamol : $M$(C₈H₉NO₂) = 151 g·mol⁻¹ ;
- conductivités ioniques molaires $λ$ de quelques ions à 25 °C :

<table class="tab "><tr><th>Ion</th><th>Na⁺</th><th>OH⁻</th><th>C₈H₈NO₂⁻</th></tr><tr><td>$\lambda$ (S·m²·mol⁻¹)</td><td>$5{,}01 \times 10^{-3}$</td><td>$19{,}8 \times 10^{-3}$</td><td>$1{,}7 \times 10^{-3}$</td></tr></table>


- formule topologique du paracétamol :

<figure class="fig off"><svg viewBox="0 0 158.1 58.9" style="width:134pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-paracetamol.png" width="158.1" height="58.9"/></svg></figure>




**1. Contrôle de la teneur en principe actif**


**Q1.** Écrire la formule semi-développée du paracétamol, puis entourer et nommer les groupes caractéristiques présents dans cette molécule.
On souhaite contrôler la teneur en paracétamol dans un sachet dont la notice indique qu’il contient 500 mg de paracétamol. On réalise pour cela un titrage avec suivi conductimétrique :

- on dissout le contenu d’un sachet de paracétamol, de formule chimique brute C₈H₉NO₂, dans un grand volume d’eau distillée ;
- on titre la solution obtenue par une solution titrante d’hydroxyde de sodium (Na⁺(aq)+OH⁻(aq)) dont la concentration en quantité de matière apportée, notée $C$, a pour valeur $C = 0{,}250$ mol·L⁻¹.

La transformation chimique mise en jeu lors du titrage peut être modélisée par la réaction d’équation :
C₈H₉NO₂(aq) + OH⁻(aq) → C₈H₈NO₂⁻(aq) + H₂O(ℓ)
L’évolution de la conductivité $σ$ de la solution en fonction du volume $V$ de solution d’hydroxyde de sodium versé est donnée dans l’**ANNEXE 1 À RENDRE AVEC LA** **COPIE**.

**Q2.** À l’aide des données sur les conductivités ioniques molaires et en négligeant l’effet de la dilution lors de l’ajout de la solution titrante, justifier qualitativement l’évolution de la pente de la courbe au cours du titrage, avant et après l’équivalence.

**Q3.** En faisant figurer la construction graphique sur la courbe de l’**ANNEXE 1 À** **RENDRE AVEC LA COPIE**, vérifier que la quantité de matière $n_{\mathrm{p}}$ de paracétamol contenu dans le sachet vaut $n_{\mathrm{p}} = 3{,}43\times 10^{-3}$ mol.
L’incertitude-type $u(m)$ associée à la valeur de la masse $m$ de paracétamol est donnée par la relation :

$$u(m) = m \cdot \sqrt{\left(\dfrac{u(C)}{C}\right)^2 + \left(\dfrac{u(V_{\mathrm{E}})}{V_{\mathrm{E}}}\right)^2}$$


- $u(C)$ est l’incertitude-type de la concentration $C$ en quantité de matière d’hydroxyde de sodium apportée ; $u(C) = 0{,}010$ mol·L⁻¹ ;
- $u(V_{\mathrm{E}})$ est l’incertitude-type du volume de solution titrante versée pour atteindre l’équivalence ; $u(V_{\mathrm{E}}) = 0{,}29$ mL.


**Q4.** Déterminer la valeur de la masse de paracétamol, notée $m_{\mathrm{mes}}$, contenue dans le sachet et son incertitude-type associée, notée $u(m_{\mathrm{mes}})$. Écrire le résultat de la mesure avec un nombre adapté de chiffres significatifs. On exprimera le résultat en milligramme.

Le quotient $z = \dfrac{|m_{\mathrm{mes}} - m_{\mathrm{ref}}|}{u(m_{\mathrm{mes}})}$ permet de comparer la valeur mesurée expérimentalement,

notée $m_{\mathrm{mes}}$, à la valeur de référence, notée $m_{\mathrm{ref}}$. Si le quotient $z$ est supérieur à 2, on considère que la valeur mesurée n’est pas compatible avec la valeur de référence.

**Q5.** Discuter de la compatibilité entre la valeur de la masse de paracétamol mesurée, notée $m_{\mathrm{mes}}$, et la valeur de référence, notée $m_{\mathrm{ref}}$, indiquée sur la notice du médicament.


**2. Étude cinétique**

L’efficacité du paracétamol dépend de sa concentration dans le sang qui diminue progressivement au cours du temps car le paracétamol est transformé en différents produits. L’un d’eux est toxique et ne doit pas être présent de façon excessive dans l’organisme. Il est donc recommandé de ne pas dépasser un gramme de paracétamol par prise, en respectant un intervalle d’au moins six heures entre deux prises.
On se propose de vérifier si l’on peut expliquer ces recommandations à partir de l’évolution de la concentration de paracétamol dans le sang à la suite de la prise d’un comprimé en contenant 1 g. On considère que :

- la valeur maximale de la concentration du paracétamol dans le sang est égale à 132 µmol·L⁻¹ ;
- l’évolution de la concentration en paracétamol dans le sang suit ensuite une loi de vitesse d’ordre 1.


**Q6.** Écrire l’expression de la vitesse volumique de disparition $v_{\mathrm{P}}$ du paracétamol en fonction de sa concentration [C₈H₉NO₂].

**Q7.** En utilisant la réponse précédente et sachant que l’évolution de la concentration en paracétamol dans le sang suit une loi de vitesse d’ordre 1, montrer que :

$$\dfrac{\mathrm{d}[\ce{C8H9NO2}]}{\mathrm{d}t} = -k \cdot [\ce{C8H9NO2}]$$

$k$ représente la constante de vitesse.
La solution de l’équation différentielle précédente est de la forme :

$$[\ce{C8H9NO2}](t) = [\ce{C8H9NO2}]_0 \cdot e^{-k \cdot t}$$

avec [C₈H₉NO₂]₀ la concentration de paracétamol à $t = 0$ s et $k = 0{,}28$ h⁻¹.
L’évolution temporelle de la concentration en quantité de matière de paracétamol [C₈H₉NO₂] ($t$) dans le sang, en $μ$mol·L⁻¹, est représentée par la courbe de la figure 1.

<figure class="fig off"><svg viewBox="0 0 444.8 255.5" style="width:356pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-sang.png" width="444.8" height="255.5"/></svg><figcaption>Figure 1. Évolution de la concentration en quantité de matière de paracétamol en fonction du temps</figcaption></figure>




**Q8.** En utilisant la courbe de la figure 1, montrer sans calcul que la vitesse de disparition du paracétamol diminue au cours du temps.
La date $t = 0$ h correspond au pic de concentration en quantité de matière de paracétamol dans le sang. On considère que ce pic est atteint 30 minutes après la prise unique de 1 g de paracétamol et que l’effet antalgique du paracétamol sur un individu s’atténue fortement lorsque sa concentration en masse dans le sang devient inférieure à $c_{\mathrm{lim}} = 8$ mg·L⁻¹.

**Q9.** Déterminer la valeur de la durée nécessaire pour que la valeur limite $c_{\mathrm{lim}}$ soit atteinte depuis la prise du médicament. Expliquer l’écart avec les recommandations indiquées sur la notice.
*Le candidat est invité à prendre des initiatives et à présenter correctement sa* *démarche, même non aboutie, car elle sera évaluée.*

**Annexe 1 (question Q3)**

<figure class="fig off"><svg viewBox="0 0 444.8 252.3" style="width:378pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-annexe1.png" width="444.8" height="252.3"/></svg></figure>


::: corrige
**Q1.** Le paracétamol a deux groupes caractéristiques, entourés ci-dessous.

<figure class="fig"><svg viewBox="0 0 430 150" width="430" height="150" font-family="Inter"><path d="M64.0 75.0L94.7 75.0" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M111.0 63.3L127.8 44.1" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M115.8 67.5L132.6 48.3" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M154.8 35.0L180.2 35.0" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M207.2 44.1L224.0 63.3" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M202.4 48.3L219.2 67.5" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M221.6 84.6L204.8 103.8" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M180.2 118.3L154.8 118.3" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M180.2 111.7L154.8 111.7" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M130.2 103.8L113.4 84.6" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M239.9 75.0L270.7 75.0" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M299.9 75.0L330.1 75.0" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M337.3 62.9L337.3 43.5" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M342.7 62.9L342.7 43.5" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M351.0 75.0L378.5 75.0" fill="none" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><text x="48.0" y="80.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700">HO</text><text x="105.0" y="80.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700">C</text><text x="140.0" y="40.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700">CH</text><text x="195.0" y="40.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700">CH</text><text x="230.0" y="80.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700">C</text><text x="195.0" y="120.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700">CH</text><text x="140.0" y="120.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700">CH</text><text x="285.0" y="80.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700">NH</text><text x="340.0" y="80.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700">C</text><text x="340.0" y="35.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700">O</text><text x="395.0" y="80.0" fill="#0A0F1F" font-size="15" text-anchor="middle" font-weight="700">CH₃</text><rect x="24" y="56" width="46" height="38" rx="17" fill="none" stroke="#E4572E" stroke-width="2"/><path d="M268 56H318V10H362V96H268Z" fill="none" stroke="#2454FF" stroke-width="2" stroke-linejoin="round"/><text x="47.0" y="118.0" fill="#E4572E" font-size="12" text-anchor="middle" font-weight="700">groupe hydroxyle</text><text x="315.0" y="118.0" fill="#2454FF" font-size="12" text-anchor="middle" font-weight="700">groupe amide</text></svg></figure>



**Q2.** *Avant l’équivalence*, les ions $\ce{OH-}$ versés sont entièrement consommés. À chaque ajout, il apparaît des ions $\ce{Na+}$ et autant d’ions $\ce{C8H8NO2-}$. La conductivité augmente, mais peu, car $\lambda(\ce{C8H8NO2-})$ est faible.
*Après l’équivalence*, il n’y a plus de paracétamol. À chaque ajout, il s’accumule des ions $\ce{Na+}$ et des ions $\ce{OH-}$. Comme $\lambda(\ce{OH-})$ est très supérieure à $\lambda(\ce{C8H8NO2-})$, la conductivité augmente plus vite : la pente est plus forte.

**Q3.** On trace les deux droites qui passent par les points éloignés du changement de pente. L’abscisse de leur intersection est le volume équivalent : $V_{\mathrm{E}} \approx 13{,}7$ mL.

<figure class="fig off"><svg viewBox="0 0 444.8 252.3" style="width:320pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-annexe1.png" width="444.8" height="252.3"/><path d="M41.2 223.5L303.0 147.9" fill="none" stroke="#2454FF" stroke-width="1.8"/><path d="M213.2 190.7L419.7 25.7" fill="none" stroke="#E4572E" stroke-width="1.8"/><path d="M246.1 164.3L246.1 225.4" fill="none" stroke="#C026D3" stroke-width="1.8" stroke-dasharray="5 3"/><text x="250.1" y="219.0" text-anchor="start" font-size="11" font-weight="700" fill="#C026D3" stroke="#fff" stroke-width="3.5" paint-order="stroke">V<tspan dy="3" font-size="8">E</tspan><tspan dy="-3"> ≈ 13,7 mL</tspan></text></svg></figure>



À l’équivalence, $n_{\mathrm{p}} = C \cdot V_{\mathrm{E}} = 0{,}250 \times 13{,}7 \times 10^{-3} \approx 3{,}43 \times 10^{-3}$ mol.

**Q4.** $m_{\mathrm{mes}} = n_{\mathrm{p}} \cdot M = 3{,}43 \times 10^{-3} \times 151 \approx 0{,}518$ g, soit $518$ mg.
$u(m_{\mathrm{mes}}) = 518 \times \sqrt{\left(\dfrac{0{,}010}{0{,}250}\right)^2 + \left(\dfrac{0{,}29}{13{,}7}\right)^2} \approx 23$ mg
On écrit : $m_{\mathrm{mes}} = 518$ mg avec $u(m_{\mathrm{mes}}) = 23$ mg.

**Q5.** $z = \dfrac{|518 - 500|}{23} \approx 0{,}78$
$z < 2$ : la masse mesurée est compatible avec les $500$ mg indiqués sur la notice.

**Q6.** $v_{\mathrm{P}} = -\dfrac{\mathrm{d}[\ce{C8H9NO2}]}{\mathrm{d}t}$

**Q7.** La loi de vitesse est d’ordre 1 : $v_{\mathrm{P}} = k \cdot [\ce{C8H9NO2}]$.
Donc $-\dfrac{\mathrm{d}[\ce{C8H9NO2}]}{\mathrm{d}t} = k \cdot [\ce{C8H9NO2}]$, soit $\dfrac{\mathrm{d}[\ce{C8H9NO2}]}{\mathrm{d}t} = -k \cdot [\ce{C8H9NO2}]$.

**Q8.** La vitesse de disparition à une date $t$ est l’opposé du coefficient directeur de la tangente à la courbe à cette date. Au cours du temps, la courbe descend de moins en moins vite : ses tangentes se rapprochent de l’horizontale. La vitesse de disparition diminue donc.

**Q9.** *Concentration limite en quantité de matière.* $\dfrac{c_{\mathrm{lim}}}{M} = \dfrac{8 \times 10^{-3}}{151} \approx 5{,}3 \times 10^{-5}$ mol·L⁻¹, soit $53$ µmol·L⁻¹.
*Durée après le pic.* On résout $132 \times e^{-0{,}28 \times t} = 53$, donc $t = \dfrac{1}{0{,}28} \times \ln\left(\dfrac{132}{53}\right) \approx 3{,}3$ h. La lecture sur la figure 1 donne la même valeur.
*Durée depuis la prise.* Le pic a lieu $0{,}5$ h après la prise : $3{,}3 + 0{,}5 = 3{,}8$ h, soit un peu moins de $4$ heures.
*Commentaire.* L’effet du médicament s’atténue avant les $6$ heures recommandées. On demande pourtant d’attendre, car il reste du paracétamol dans le sang et l’un des produits formés est toxique. Une prise trop rapprochée ferait monter les concentrations à un niveau dangereux.

*À revoir : Terminale, chapitre 3 (titrages), chapitre 4 (cinétique) et chapitre 26 (incertitudes) ; 1re, chapitre 10 (structure des molécules organiques).*
:::

#### Exercice Traitement de l’eau d’une piscine {4 points}
Une piscine nécessite une désinfection continue pour empêcher la croissance des algues et éliminer les bactéries pathogènes. La méthode de désinfection la plus couramment utilisée consiste à introduire dans l’eau de la piscine des ions hypochlorite CℓO⁻(aq) formés par électrolyse. Ces ions coexistent alors avec l’acide hypochloreux HCℓO(aq).
Dans cet exercice, on souhaite déterminer la durée nécessaire de l’électrolyse pour produire la quantité optimale d’ions hypochlorite.


**1. Formation des chloramines**

Les matières biologiques d’origine humaine conduisent à la formation d’ammoniaque NH₃(aq) qui réagit avec l’acide hypochloreux HCℓO(aq) pour former des chloramines à l’origine de l’odeur « de chlore » et des irritations des yeux. Le mécanisme réactionnel de cette transformation se décompose en plusieurs actes élémentaires figurant dans l’**ANNEXE 2 À RENDRE AVEC LA COPIE**.

**Q1.** Sur l’**ANNEXE 2 À RENDRE AVEC LA COPIE**, représenter les flèches courbes pour l’acte élémentaire n° 1. Indiquer, en justifiant, s’il s’agit d’une substitution, d’une addition ou d’une élimination.

**Q2.** Établir l’équation de la réaction modélisée par le mécanisme réactionnel fourni.


**2. L’ion hypochlorite au service de la désinfection**

L’AFSSET (agence française de sécurité sanitaire environnementale et du travail) est chargée d’assurer la sécurité sanitaire des usagers des piscines. Elle recommande une concentration en masse en « chlore libre » comprise entre 2 et 4 mg·L⁻¹.

**Données**

- masses molaires : $M$(HCℓO) = 52,5 g·mol⁻¹ ; $M$(CℓO⁻) = 51,5 g·mol⁻¹ ;
- couple acide-base associé à l’ion hypochlorite : HCℓO(aq) / CℓO⁻(aq) ;
- p$K_{\mathrm{A}}$ du couple HCℓO(aq) / CℓO⁻(aq) : p$K_{\mathrm{A}} = 7{,}5$ à 25 °C ;
- concentration standard : $c$° = 1 mol·L⁻¹.

L’acide hypochloreux est un acide au sens de Brönsted.

**Q3.** Donner la définition d’un acide au sens de Brönsted.

**Q4.** Exprimer la constante d’acidité $K_{\mathrm{A}}$ du couple acide hypochloreux / ion hypochlorite en fonction des concentrations en quantité de matière à l’équilibre [HCℓO]<sub>éq</sub>, [CℓO⁻]<sub>éq</sub>, [H₃O⁺]<sub>éq</sub> et de la concentration standard $c$°.


**Q5.** Calculer le rapport des concentrations en quantité de matière $\dfrac{[\ce{C\ell O-}]_{\text{éq}}}{[\ce{HC\ell O}]_{\text{éq}}}$ lorsque la valeur du pH de l’eau de piscine est égale à 7,4.

La concentration en masse $c_{\mathrm{m}}$ (en g·L⁻¹) de « chlore libre » recommandée par l’AFSSET est liée aux concentrations en quantité de matière [HCℓO]<sub>éq</sub> (en mol·L⁻¹) d’acide hypochloreux et [CℓO⁻]<sub>éq</sub> (en mol·L⁻¹) d’ions hypochlorite par la relation suivante :

$$c_{\mathrm{m}} = [\ce{HC\ell O}]_{\text{éq}} \cdot M(\ce{HC\ell O}) + [\ce{C\ell O-}]_{\text{éq}} \cdot M(\ce{C\ell O-})$$


Dans l’eau de la piscine, à la température de 25 °C, le rapport des concentrations en quantité de matière d’ions hypochlorite et d’acide hypochloreux est $\dfrac{[\ce{C\ell O-}]_{\text{éq}}}{[\ce{HC\ell O}]_{\text{éq}}} = 0{,}79$.


**Q6.** Montrer que pour atteindre le seuil $c_{\mathrm{m seuil}} = 2$ mg·L⁻¹ de « chlore libre », il est nécessaire que la concentration en quantité de matière en ions hypochlorite [CℓO⁻]<sub>éq</sub> dans l’eau de piscine étudiée soit égale à $1{,}7\times 10^{-5}$ mol·L⁻¹.


**3. Obtention des ions hypochlorite par électrolyse**

Pour éliminer les bactéries et maintenir un état sanitaire optimal de l’eau de la piscine, les ions hypochlorite doivent être générés de façon continue. L’une des solutions consiste à dissoudre dans l’eau de la piscine du chlorure de sodium solide, de formule chimique NaCℓ(s), puis d’électrolyser la solution obtenue.
Afin d’étudier au laboratoire le principe de l’électrolyse de l’eau d’une piscine, on met en place le dispositif schématisé dans l’**ANNEXE 3 À RENDRE AVEC LA COPIE**.
Le tube en U est rempli avec une solution aqueuse de chlorure de sodium (Na⁺(aq)+Cℓ⁻(aq)) dans laquelle on plonge deux électrodes en graphite reliées à un générateur de tension continue.
Les transformations chimiques qui se déroulent aux électrodes sont forcées et peuvent être modélisées par des réactions électrochimiques dont les équations s’écrivent :

- à l’électrode n° 1 : 2 H₂O(ℓ) + 2 $e^{-}$→H₂(g) + 2 OH⁻(aq) ;
- à l’électrode n° 2 : 2 Cℓ⁻(aq) →Cℓ₂(g) + 2 $e^{-}$.


**Q7.** En s’appuyant sur ces équations, indiquer sur le schéma de l’**ANNEXE 3 À** **RENDRE AVEC LA COPIE** :

- le sens de circulation des électrons dans les fils conducteurs ;
- le sens du courant d’intensité $I$ ;
- la polarité du générateur.

L’équation de la réaction modélisant la transformation chimique qui se produit lors de l’électrolyse s’écrit :

$$\ce{2 C\ell^-(aq) + 2 H2O(\ell) -> C\ell_2(g) + H2(g) + 2 OH^-(aq)}$$

Les ions hydroxyde OH⁻(aq) et le dichlore Cℓ₂(g) formés réagissent entre eux pour produire des ions hypochlorite CℓO⁻(aq) qui participent à la désinfection de l’eau de la piscine. Cette transformation chimique est modélisée par la réaction d’équation :

$$\ce{C\ell_2(g) + 2 OH^-(aq) -> C\ell O^-(aq) + C\ell^-(aq) + H2O(\ell)}$$

Une piscine neuve est équipée d’un électrolyseur fonctionnant sur le même principe que dans le dispositif réalisé au laboratoire. Après le remplissage de la piscine et la dissolution de la quantité adéquate de chlorure de sodium, l’installateur met en fonctionnement l’électrolyseur.

**Données**

- la quantité d’électricité $Q$ (en C) traversant une portion de circuit parcourue par un courant d’intensité constante $I$ (en A) pendant une durée de fonctionnement $\Delta t$ (en s) est donnée par la relation : $Q = I$∙$\Delta t$ ;
- la quantité d’électricité $Q$ (en C) est proportionnelle à la quantité de matière d’électrons échangés $n(e^{-})$ (en mol), à la constante d’Avogadro $N_{A}$ et à la charge électrique élémentaire $e$ (en C) : $Q = n(e^{-}) \cdot N_{A} \cdot e$ ;
- constante d’Avogadro : $N_{A} = 6{,}02\times 10^{23}$ mol⁻¹;
- charge électrique élémentaire : $e = 1{,}6\times 10^{-19}$ C ;
- intensité du courant fourni par l’électrolyseur : $I = 5{,}0$ A ;
- masses molaires : $M$(HCℓO) = 52,5 g·mol⁻¹ ; $M$(CℓO⁻) = 51,5 g·mol⁻¹ ;
- volume de la piscine : $V = 50$ m³.


**Q8.** Sachant que la concentration en quantité de matière en ions hypochlorite dans l’eau de piscine étudiée doit être égale à $1{,}7\times 10^{-5}$ mol·L⁻¹ pour atteindre le seuil de la norme définie par l’AFSSET en chlore libre, calculer la durée $\Delta t$ nécessaire de l’électrolyse pour atteindre ce seuil.
*Le candidat est invité à prendre des initiatives et à présenter correctement sa* *démarche, même non aboutie, car elle sera évaluée.*

**Annexe 2 (question Q1)**

Acte élémentaire n° 1 (en haut) et acte élémentaire n° 2 (en bas) :

<figure class="fig off"><svg viewBox="0 0 235.5 67.7" style="width:224pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-actes.png" width="235.5" height="67.7"/></svg></figure>


**Annexe 3 (question Q7)**

<figure class="fig off"><svg viewBox="0 0 372.5 221.9" style="width:298pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-electrolyse.png" width="372.5" height="221.9"/></svg></figure>


::: corrige
**Q1.** Une flèche part du doublet non liant de l’azote, site donneur, et va vers l’atome de chlore, site accepteur. L’autre part du doublet de la liaison O–Cℓ et va vers l’atome d’oxygène, plus électronégatif que le chlore.

<figure class="fig off"><svg viewBox="0 0 235.5 67.7" style="width:224pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-actes.png" width="235.5" height="67.7"/><defs><marker id="fa4" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#C026D3"/></marker></defs><path d="M20.4 4.5Q56.4 -18.5 88.4 4.5" fill="none" stroke="#C026D3" stroke-width="1.5" marker-end="url(#fa4)"/><path d="M78.4 18.5Q78.4 39.5 69.9 26.5" fill="none" stroke="#C026D3" stroke-width="1.5" marker-end="url(#fa4)"/></svg></figure>



Sur l’atome de chlore, le groupe –OH est remplacé par $\ce{NH3}$ : c’est une **substitution**.

**Q2.** On additionne les deux actes élémentaires et on simplifie les espèces qui apparaissent des deux côtés, $\ce{C\ell NH3+}$ et $\ce{HO-}$.
$\ce{NH3(aq) + HC\ell O(aq) -> NH2C\ell(aq) + H2O(\ell)}$

**Q3.** Un acide au sens de Brönsted est une espèce chimique capable de céder un ou plusieurs ions $\ce{H+}$.

**Q4.** $\ce{HC\ell O(aq) + H2O(\ell) <=> C\ell O^-(aq) + H3O^+(aq)}$
$K_{\mathrm{A}} = \dfrac{[\ce{C\ell O-}]_{\text{éq}} \cdot [\ce{H3O+}]_{\text{éq}}}{[\ce{HC\ell O}]_{\text{éq}} \cdot c^\circ}$

**Q5.** On a $\mathrm{pH} = \mathrm{p}K_{\mathrm{A}} + \log\left(\dfrac{[\ce{C\ell O-}]_{\text{éq}}}{[\ce{HC\ell O}]_{\text{éq}}}\right)$, donc $\dfrac{[\ce{C\ell O-}]_{\text{éq}}}{[\ce{HC\ell O}]_{\text{éq}}} = 10^{\mathrm{pH} - \mathrm{p}K_{\mathrm{A}}} = 10^{7{,}4 - 7{,}5} \approx 0{,}79$.

**Q6.** On a $[\ce{HC\ell O}]_{\text{éq}} = \dfrac{[\ce{C\ell O-}]_{\text{éq}}}{0{,}79}$. On remplace dans la relation : $c_{\mathrm{m}} = [\ce{C\ell O-}]_{\text{éq}} \cdot \left(\dfrac{M(\ce{HC\ell O})}{0{,}79} + M(\ce{C\ell O-})\right)$.
$[\ce{C\ell O-}]_{\text{éq}} = \dfrac{2 \times 10^{-3}}{\dfrac{52{,}5}{0{,}79} + 51{,}5} \approx 1{,}7 \times 10^{-5}$ mol·L⁻¹

**Q7.** À l’électrode n° 1, l’eau capte des électrons : le générateur les y envoie, donc cette électrode est reliée à la borne négative. À l’électrode n° 2, les ions $\ce{C\ell^-}$ cèdent des électrons, qui repartent vers la borne positive.
Dans les fils, les électrons vont de l’électrode n° 2 vers le générateur, puis du générateur vers l’électrode n° 1. Le courant $I$ a le sens contraire.

<figure class="fig off"><svg viewBox="0 0 372.5 221.9" style="width:279pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:04-electrolyse.png" width="372.5" height="221.9"/><defs><marker id="fb4" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#2454FF"/></marker><marker id="fr4" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#E4572E"/></marker></defs><path d="M157.1 24.3L131.1 24.3" stroke="#2454FF" stroke-width="1.8" marker-end="url(#fb4)"/><text x="144.1" y="38.3" text-anchor="middle" font-size="12" font-weight="700" fill="#2454FF" stroke="#fff" stroke-width="3.5" paint-order="stroke">e⁻</text><path d="M235.1 24.3L209.1 24.3" stroke="#2454FF" stroke-width="1.8" marker-end="url(#fb4)"/><text x="222.1" y="38.3" text-anchor="middle" font-size="12" font-weight="700" fill="#2454FF" stroke="#fff" stroke-width="3.5" paint-order="stroke">e⁻</text><path d="M209.1 7.3L235.1 7.3" stroke="#E4572E" stroke-width="1.8" marker-end="url(#fr4)"/><text x="222.1" y="2.3" text-anchor="middle" font-size="12" font-weight="700" fill="#E4572E" stroke="#fff" stroke-width="3.5" paint-order="stroke">I</text><path d="M131.1 7.3L157.1 7.3" stroke="#E4572E" stroke-width="1.8" marker-end="url(#fr4)"/><text x="144.1" y="2.3" text-anchor="middle" font-size="12" font-weight="700" fill="#E4572E" stroke="#fff" stroke-width="3.5" paint-order="stroke">I</text><text x="164.1" y="10.3" text-anchor="middle" font-size="15" font-weight="700" fill="#111" stroke="#fff" stroke-width="3.5" paint-order="stroke">−</text><text x="202.1" y="10.3" text-anchor="middle" font-size="15" font-weight="700" fill="#111" stroke="#fff" stroke-width="3.5" paint-order="stroke">+</text></svg></figure>




**Q8.** *Quantité d’ions hypochlorite.* $V = 50$ m³ $= 5{,}0 \times 10^4$ L, donc $n(\ce{C\ell O-}) = 1{,}7 \times 10^{-5} \times 5{,}0 \times 10^4 = 0{,}85$ mol.
*Quantité d’électrons.* Un ion $\ce{C\ell O-}$ est formé à partir d’une molécule $\ce{C\ell_2}$, et une molécule $\ce{C\ell_2}$ est formée quand $2$ électrons sont échangés. Donc $n(e^-) = 2 \times 0{,}85 = 1{,}7$ mol.
*Durée.* $Q = I \cdot \Delta t = n(e^-) \cdot N_{\mathrm{A}} \cdot e$
$\Delta t = \dfrac{1{,}7 \times 6{,}02 \times 10^{23} \times 1{,}6 \times 10^{-19}}{5{,}0} \approx 3{,}3 \times 10^4$ s, soit environ $9{,}1$ h.

*À revoir : Terminale, chapitre 5 (mécanismes), chapitre 9 (force des acides et des bases) et chapitre 10 (électrolyse).*
:::
